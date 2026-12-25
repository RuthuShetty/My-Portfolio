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
});
