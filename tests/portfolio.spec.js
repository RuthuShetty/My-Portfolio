import { expect, test } from '@playwright/test';

test.describe('Portfolio smoke, layout & interactive flows', () => {
  test('renders clean without console/page errors or overflow in Light and Dark at 1366px and 390px', async ({
    page,
  }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    for (const width of [1366, 390]) {
      await page.setViewportSize({ width, height: 840 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      for (const theme of ['light', 'dark']) {
        if (theme === 'dark') {
          await page.getByRole('switch', { name: /switch to dark mode/i }).click();
        }
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(0);
      }

      // Reset to light mode for next viewport
      await page.getByRole('switch', { name: /switch to light mode/i }).click();
    }

    expect(errors).toEqual([]);
  });

  test('mobile navigation menu is reachable without overflow across 320..900px', async ({
    page,
  }) => {
    for (const width of [320, 390, 430, 600, 768, 900]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');

      const toggle = page.getByRole('button', { name: /open navigation menu/i });
      await expect(toggle).toBeVisible();

      const preOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(preOverflow).toBeLessThanOrEqual(0);

      await toggle.click();
      const navPanel = page.locator('#primary-nav-links');
      await expect(navPanel).toHaveClass(/is-mobile-open/);

      for (const label of ['About Me', 'Resume', 'GitHub', 'Email', 'LinkedIn', 'My Cat (Secret)']) {
        const link = navPanel.getByText(label, { exact: false });
        await expect(link).toBeVisible();
        const box = await link.boundingBox();
        expect(box).not.toBeNull();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
      }

      await page.getByRole('button', { name: /close navigation menu/i }).click();
      await expect(navPanel).not.toHaveClass(/is-mobile-open/);
    }
  });

  test('handles deep links with hash while keeping root URL at scroll top', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    // Cold load directly onto a hash URL
    await page.goto('about:blank');
    await page.goto('/#about-me');
    await page.waitForLoadState('networkidle');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
    await expect
      .poll(() =>
        page.evaluate(() => Math.abs(document.getElementById('about-me').getBoundingClientRect().top))
      )
      .toBeLessThan(120);
  });

  test('PixelModal traps Tab focus inside dialog and restores focus on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');

    const resumeBtn = page.getByRole('button', { name: /resume/i });
    await resumeBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() =>
        Boolean(document.activeElement?.closest('[role="dialog"]'))
      );
      expect(inside).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(resumeBtn).toBeFocused();
  });

  test('shows mailto fallback if copying email fails', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: () => Promise.reject(new Error('denied')),
        },
        configurable: true,
      });
      document.execCommand = () => false;
    });

    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');
    await page.getByRole('button', { name: /copy email address/i }).click();

    const mailto = page.locator('.nav-copy-mailto');
    await expect(mailto).toBeVisible();
    await expect(mailto).toHaveAttribute('href', 'mailto:ruthusathish@gmail.com');
  });

  test('badges expose their names, music does not preload before Play, and Fragmetrics tags render', async ({
    page,
  }) => {
    const requestedUrls = [];
    page.on('request', (req) => requestedUrls.push(req.url()));

    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Music and popup images must not fetch before user interaction
    expect(requestedUrls.some((u) => u.includes('background-music.mp3'))).toBe(false);
    expect(requestedUrls.some((u) => u.includes('-pokedex'))).toBe(false);

    // Badges have named aria-labels
    await expect(
      page.getByRole('button', { name: /first steps — click to inspect/i })
    ).toBeVisible();

    // Fragmetrics renders all expected technology tags
    const tags = ['Python', 'FastAPI', 'TypeScript', 'React', 'Pandas', 'NumPy', 'PostgreSQL'];
    for (const tag of tags) {
      await expect(page.locator('#projects .project-tags').getByText(tag, { exact: true })).toBeVisible();
    }

    // Pressing Play initiates background-music request
    await page.getByRole('button', { name: /play background music/i }).click();
    await expect
      .poll(() => requestedUrls.some((u) => u.includes('background-music.mp3')))
      .toBe(true);
  });

  test('mobile nav stays open during scroll/drag gestures and closes only on genuine tap/toggle/Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 640 });
    await page.goto('/');

    const toggle = page.getByRole('button', { name: /open navigation menu/i });
    const navPanel = page.locator('#primary-nav-links');

    await toggle.click();
    await expect(navPanel).toHaveClass(/is-mobile-open/);

    // Scroll inside the menu container & dispatch wheel/touch-style drag outside nav
    await navPanel.evaluate((el) => {
      el.scrollTop = 10;
      el.dispatchEvent(new Event('scroll', { bubbles: true }));
    });
    await expect(navPanel).toHaveClass(/is-mobile-open/);

    // Simulated drag/scroll gesture starting outside the navbar (> 10px movement) must NOT close
    await page.mouse.move(195, 420);
    await page.mouse.down();
    await page.mouse.move(195, 340, { steps: 6 });
    await page.mouse.up();
    await expect(navPanel).toHaveClass(/is-mobile-open/);

    // Simulated touch/window scroll gesture between pointerdown and pointerup must NOT close
    await page.evaluate(() => {
      window.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          clientX: 195,
          clientY: 450,
          pointerId: 7,
          pointerType: 'touch',
        })
      );
      window.scrollTo({ top: 180, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll', { bubbles: true }));
      window.dispatchEvent(
        new PointerEvent('pointerup', {
          bubbles: true,
          clientX: 195,
          clientY: 450,
          pointerId: 7,
          pointerType: 'touch',
        })
      );
    });
    await expect(navPanel).toHaveClass(/is-mobile-open/);

    // Genuine stationary tap outside the menu MUST close it
    await page.mouse.click(195, 520);
    await expect(navPanel).not.toHaveClass(/is-mobile-open/);

    // Reopen and verify Escape closes it cleanly
    await toggle.click();
    await expect(navPanel).toHaveClass(/is-mobile-open/);
    await page.keyboard.press('Escape');
    await expect(navPanel).not.toHaveClass(/is-mobile-open/);
  });

  test('MY TOOLKIT, SKILL TREE, Fragmetrics redirect icon, and Dark-only stars match spec', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');

    const toolkit = page.locator('#toolkit');
    await expect(toolkit.getByText('C', { exact: true })).toBeVisible();
    await expect(toolkit.getByText('C++', { exact: true })).toBeVisible();
    await expect(toolkit.getByText('Computer Networking')).toBeVisible();
    await expect(toolkit.getByText('ETL Pipelines')).toHaveCount(0);
    await expect(toolkit.getByText('Database Management')).toHaveCount(0);

    const skills = page.locator('#skills');
    await expect(skills.getByText('ETL Pipelines')).toBeVisible();
    await expect(skills.getByText('Database Management')).toBeVisible();
    await expect(skills.getByText('ETL Workflows')).toHaveCount(0);
    await expect(skills.getByText('Computer Networks')).toHaveCount(0);

    const extLink = page.locator('#projects a.project-ext-link');
    await expect(extLink).toHaveAttribute('href', 'https://fragmetricsgg.vercel.app/');

    const lightImg = page.locator('.project-ext-link-img--light');
    const darkImg = page.locator('.project-ext-link-img--dark');
    const portraitLight = page.locator('.trainer-portrait-img--light');
    const portraitDark = page.locator('.trainer-portrait-img--dark');

    // Light Mode: pink icon, daytime portrait, ZERO visible twinkling stars, ZERO stars in #projects
    await expect(lightImg).toBeVisible();
    await expect(darkImg).toBeHidden();
    await expect(portraitLight).toBeVisible();
    await expect(portraitDark).toBeHidden();
    const lightTwinkling = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.anim-twinkle')).filter((el) => {
        const st = getComputedStyle(el);
        return st.display !== 'none' && el.offsetParent !== null;
      }).length
    );
    expect(lightTwinkling).toBe(0);
    await expect(page.locator('#projects .anim-twinkle')).toHaveCount(0);

    // Dark Mode: blue icon, sleeping portrait, Dark-only twinkling stars appear, #projects still has ZERO stars
    await page.getByRole('switch', { name: /switch to dark mode/i }).click();
    await expect(lightImg).toBeHidden();
    await expect(darkImg).toBeVisible();
    await expect(portraitLight).toBeHidden();
    await expect(portraitDark).toBeVisible();
    const darkTwinkling = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.anim-twinkle')).filter(
        (el) => getComputedStyle(el).display !== 'none'
      ).length
    );
    expect(darkTwinkling).toBeGreaterThan(10);
    await expect(page.locator('#projects .anim-twinkle')).toHaveCount(0);
  });

  test('both top HUD elements match in size, padding, border, and radius across desktop and mobile', async ({
    page,
  }) => {
    for (const width of [1366, 390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);

      const metrics = await page.evaluate(() => {
        const left = document.querySelector('.hud-player-group .hud-pill');
        const right = document.querySelector('.hud-pill--location');
        const lRect = left.getBoundingClientRect();
        const rRect = right.getBoundingClientRect();
        const lCs = getComputedStyle(left);
        const rCs = getComputedStyle(right);
        return {
          widthDiff: Math.abs(lRect.width - rRect.width),
          heightDiff: Math.abs(lRect.height - rRect.height),
          samePadding: lCs.padding === rCs.padding,
          sameBorder: lCs.borderWidth === rCs.borderWidth,
          sameRadius: lCs.borderRadius === rCs.borderRadius,
          rightClipped: right.scrollWidth > right.clientWidth + 1,
        };
      });

      expect(metrics.widthDiff).toBeLessThan(1);
      expect(metrics.heightDiff).toBeLessThan(1);
      expect(metrics.samePadding).toBe(true);
      expect(metrics.sameBorder).toBe(true);
      expect(metrics.sameRadius).toBe(true);
      expect(metrics.rightClipped).toBe(false);
    }
  });

  test('all interactive tooltips, controls, and modals work end-to-end', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 840 });
    await page.goto('/');

    // Hero character focus + Escape dismissal
    const girlWrap = page.locator('.hero-girl-wrap');
    await girlWrap.focus();
    await expect(girlWrap).toHaveClass(/is-tooltip-open/);
    await page.keyboard.press('Escape');
    await expect(girlWrap).not.toHaveClass(/is-tooltip-open/);

    // Todo heart tap/focus + Escape dismissal
    const firstHeart = page.locator('#todo-list .todo-heart-btn').first();
    await firstHeart.focus();
    await expect(firstHeart).toHaveClass(/is-tooltip-open/);
    await page.keyboard.press('Escape');
    await expect(firstHeart).not.toHaveClass(/is-tooltip-open/);

    // Audio play starts cleanly and toggles to Pause immediately
    const playBtn = page.locator('.audio-ctrl-btn--play');
    await playBtn.click();
    await expect(playBtn).toHaveAttribute('aria-pressed', 'true');
    await playBtn.click();
    await expect(playBtn).toHaveAttribute('aria-pressed', 'false');
  });
});
