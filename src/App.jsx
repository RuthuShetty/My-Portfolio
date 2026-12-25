import React, { useEffect, useRef, useState } from 'react';
import { audioManager } from './utils/audioManager';
import { applyTheme, getInitialTheme } from './utils/themeManager';
import { AboutSection } from './components/AboutSection';
import { AchievementModal } from './components/AchievementModal';
import { AchievementsCard } from './components/AchievementsCard';
import { EducationCard } from './components/EducationCard';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfileCard } from './components/ProfileCard';
import { ProjectsCard } from './components/ProjectsCard';
import { ResumeModal } from './components/ResumeModal';
import { SecretCatSection } from './components/SecretCatSection';
import { SideQuestModal } from './components/SideQuestModal';
import { SkillsCard } from './components/SkillsCard';
import { TodoCard } from './components/TodoCard';
import { ToolkitCard } from './components/ToolkitCard';

export default function App() {
  const [theme, setTheme] = useState(() => getInitialTheme());
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };
  const [activeSection, setActiveSection] = useState('');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState(null);
  const [activeAchievement, setActiveAchievement] = useState(null);
  const resumeTriggerRef = useRef(null);
  const questTriggerRef = useRef(null);
  const achievementTriggerRef = useRef(null);

  const handleSelectQuest = (questKey, triggerEl) => {
    questTriggerRef.current = triggerEl || null;
    setActiveQuest(questKey);
  };

  const handleSelectAchievement = (achievementItem, triggerEl) => {
    achievementTriggerRef.current = triggerEl || null;
    setActiveAchievement(achievementItem);
  };

  // Track which anchor section is currently in view for active nav indicator
  useEffect(() => {
    const ids = secretUnlocked ? ['about-me', 'secret-cat'] : ['about-me'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          } else {
            setActiveSection((prev) => (prev === entry.target.id ? '' : prev));
          }
        });
      },
      { threshold: 0.35 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [secretUnlocked]);

  const handleRevealSecret = () => {
    if (!secretUnlocked) {
      setSecretUnlocked(true);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById('secret-cat');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      const el = document.getElementById('secret-cat');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleShellClick = (e) => {
    const selectedText = window.getSelection?.()?.toString()?.trim();
    if (selectedText) {
      return;
    }

    const interactive = e.target.closest('a, button, [role="button"]');
    if (!interactive || interactive.dataset.sfxSkip === 'true') {
      return;
    }

    audioManager.playClick();
  };

  return (
    <div className="portfolio-shell" onClick={handleShellClick}>
      <Hero />

      <Navbar
        activeSection={activeSection}
        secretUnlocked={secretUnlocked}
        onRevealSecret={handleRevealSecret}
        onSelectSection={setActiveSection}
        resumeOpen={resumeOpen}
        onOpenResume={() => setResumeOpen(true)}
        resumeTriggerRef={resumeTriggerRef}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="dashboard-container dashboard-grid">
        {/* Row 1: Hello, Trainer!! (col 1) + Skill Tree (col 2) */}
        <ProfileCard />
        <SkillsCard />

        {/* Row 2: My Toolkit (col 1) + Player Records (col 2) */}
        <ToolkitCard />
        <EducationCard />

        {/* Row 3: Pokédex (Projects) (col 1) + To-Do-List (col 2) */}
        <ProjectsCard />
        <TodoCard />

        {/* Dedicated About Me section */}
        <AboutSection activeQuest={activeQuest} onSelectQuest={handleSelectQuest} />

        {/* Trainer Achievements collectible badge collection */}
        <AchievementsCard
          activeAchievement={activeAchievement}
          onSelectAchievement={handleSelectAchievement}
        />

        {/* Easter egg Secret Cat section */}
        <SecretCatSection
          isVisible={secretUnlocked}
          onHide={() => setSecretUnlocked(false)}
        />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        triggerRef={resumeTriggerRef}
      />

      <SideQuestModal
        activeQuest={activeQuest}
        theme={theme}
        onClose={() => setActiveQuest(null)}
        triggerRef={questTriggerRef}
      />

      <AchievementModal
        achievement={activeAchievement}
        onClose={() => setActiveAchievement(null)}
        triggerRef={achievementTriggerRef}
      />
    </div>
  );
}
