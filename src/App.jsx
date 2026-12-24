import React, { useEffect, useRef, useState } from 'react';
import { audioManager } from './utils/audioManager';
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
  const [secretUnlocked, setSecretUnlocked] = useState(false);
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
      />

      <main className="dashboard-container">
        {/* Row 1: Hello, Trainer!! (left) + Skill Tree (right) */}
        <div className="dashboard-row dashboard-row--top">
          <ProfileCard />
          <SkillsCard />
        </div>

        {/* Row 2: My Toolkit (left) + Player Records (right) */}
        <div className="dashboard-row dashboard-row--mid">
          <ToolkitCard />
          <EducationCard />
        </div>

        {/* Row 3: Pokédex (Projects) + To-Do-List side by side */}
        <div className="dashboard-row dashboard-row--projects">
          <ProjectsCard />
          <TodoCard />
        </div>

        {/* Dedicated About Me section */}
        <div className="dashboard-row dashboard-row--full">
          <AboutSection activeQuest={activeQuest} onSelectQuest={handleSelectQuest} />
        </div>

        {/* Trainer Achievements collectible badge collection */}
        <div className="dashboard-row dashboard-row--full">
          <AchievementsCard
            activeAchievement={activeAchievement}
            onSelectAchievement={handleSelectAchievement}
          />
        </div>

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
