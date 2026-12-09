import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WORKSHOPS, WorkshopData, WorkshopId } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkshopDoorsSection, renderWorkshopIcon } from './components/WorkshopDoorsSection';
import { WorkshopDetailView } from './components/WorkshopDetailView';
import { SkillsOverviewSection } from './components/SkillsOverviewSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooterSection } from './components/ContactFooterSection';

interface ThemeRipple {
  id: number;
  x: number;
  y: number;
  toDark: boolean;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('gk-portfolio-theme') === 'dark';
  });
  const [themeRipple, setThemeRipple] = useState<ThemeRipple | null>(null);

  const [activeWorkshopId, setActiveWorkshopId] = useState<WorkshopId | null>(null);
  const [openingDoorId, setOpeningDoorId] = useState<WorkshopId | null>(null);
  const [portalWorkshop, setPortalWorkshop] = useState<WorkshopData | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('gk-portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Close contact modal on Escape
  useEffect(() => {
    if (!contactModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactModalOpen]);

  const handleToggleTheme = (origin?: { x: number; y: number }) => {
    const nextDark = !isDark;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsDark(nextDark);
      return;
    }

    const x = origin?.x ?? window.innerWidth - 56;
    const y = origin?.y ?? 200;
    const id = Date.now();
    setThemeRipple({ id, x, y, toDark: nextDark });

    window.setTimeout(() => {
      setIsDark(nextDark);
    }, 180);

    window.setTimeout(() => {
      setThemeRipple((prev) => (prev?.id === id ? null : prev));
    }, 620);
  };

  // Cinematic 3D door swing -> glowing dark portal -> Workshop Detail View (Video Frames 00:04–00:11)
  const handleSelectDoor = (workshop: WorkshopData) => {
    if (portalWorkshop) return;
    setOpeningDoorId(workshop.id);

    window.setTimeout(() => {
      setPortalWorkshop(workshop);
    }, 240);

    window.setTimeout(() => {
      setActiveWorkshopId(workshop.id);
      setOpeningDoorId(null);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 760);

    window.setTimeout(() => {
      setPortalWorkshop(null);
    }, 1020);
  };

  const handleSwitchWorkshop = (workshop: WorkshopData) => {
    setPortalWorkshop(workshop);
    window.setTimeout(() => {
      setActiveWorkshopId(workshop.id);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 420);
    window.setTimeout(() => {
      setPortalWorkshop(null);
    }, 680);
  };

  const handleBackToDoors = () => {
    setActiveWorkshopId(null);
    window.setTimeout(() => {
      const el = document.getElementById('workshops');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeWorkshopId !== null) {
      setActiveWorkshopId(null);
      window.setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeWorkshop =
    WORKSHOPS.find((w) => w.id === activeWorkshopId) ?? null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111318] transition-colors duration-300 dark:bg-[#0B0D12] dark:text-[#F4F6FA]">
      {/* Pull-Cord Radial Theme Sweep Wave Overlay */}
      <AnimatePresence>
        {themeRipple && (
          <motion.div
            key={themeRipple.id}
            aria-hidden="true"
            initial={{
              clipPath: `circle(0px at ${themeRipple.x}px ${themeRipple.y}px)`,
              opacity: 0.92,
            }}
            animate={{
              clipPath: `circle(170vmax at ${themeRipple.x}px ${themeRipple.y}px)`,
              opacity: 0,
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-none fixed inset-0 z-50 ${
              themeRipple.toDark ? 'bg-[#0B0D12]' : 'bg-[#FAFAFA]'
            }`}
          />
        )}
      </AnimatePresence>

      {/* Full-Screen Dark Doorway Portal Transition (Video Frames 00:05 & 00:11) */}
      <AnimatePresence>
        {portalWorkshop && (
          <motion.div
            key={`portal-${portalWorkshop.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090E]"
          >
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1.08, opacity: 1 }}
              exit={{ scale: 1.35, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div
                className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/5 text-white"
                style={{
                  boxShadow: `0 0 80px 18px ${portalWorkshop.glowColor}`,
                }}
              >
                {renderWorkshopIcon(portalWorkshop.iconKey, 'h-11 w-11 text-white')}
              </div>
              <p className="mt-6 font-display text-lg font-bold tracking-tight text-white">
                {portalWorkshop.doorTitle}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Opening workshop
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        activeWorkshopId={activeWorkshopId}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <AnimatePresence mode="wait">
          {activeWorkshop ? (
            <WorkshopDetailView
              key={activeWorkshop.id}
              workshop={activeWorkshop}
              onBack={handleBackToDoors}
              onSwitchWorkshop={handleSwitchWorkshop}
            />
          ) : (
            <motion.div
              key="portfolio-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <HeroSection
                isDark={isDark}
                onToggleTheme={handleToggleTheme}
                onExploreWorkshops={() => handleNavigateSection('workshops')}
                onOpenContact={() => setContactModalOpen(true)}
              />

              <WorkshopDoorsSection
                openingDoorId={openingDoorId}
                onSelectDoor={handleSelectDoor}
              />

              <SkillsOverviewSection onOpenWorkshop={handleSelectDoor} />

              <TimelineSection />
            </motion.div>
          )}
        </AnimatePresence>

        <ContactFooterSection
          modalOpen={contactModalOpen}
          onOpenModal={() => setContactModalOpen(true)}
          onCloseModal={() => setContactModalOpen(false)}
        />
      </main>
    </div>
  );
}
