import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  onExploreWorkshops: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  isDark,
  onToggleTheme,
  onExploreWorkshops,
  onOpenContact,
}: HeroSectionProps) {
  const [buildIndex, setBuildIndex] = useState(0);
  const [cordPulling, setCordPulling] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBuildIndex((prev) => (prev + 1) % PROFILE.rotatingBuilds.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const handleCordPull = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCordPulling(true);
    onToggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.bottom - 14,
    });
    window.setTimeout(() => setCordPulling(false), 420);
  };

  const currentBuild = PROFILE.rotatingBuilds[buildIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      {/* Signature Interactive Hanging Pull-Cord Light/Dark Switch (from reference video) */}
      <div className="pointer-events-none absolute top-0 right-5 z-20 hidden sm:block lg:right-12">
        <button
          type="button"
          onClick={handleCordPull}
          title={isDark ? 'Pull cord to switch to Light mode' : 'Pull cord to switch to Dark mode'}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="group pointer-events-auto relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 cursor-pointer"
        >
          {/* Ceiling mount */}
          <span className="h-1.5 w-6 rounded-b-sm bg-zinc-400 dark:bg-zinc-600" />
          {/* Animated hanging string + knob */}
          <motion.span
            className="animate-cord-sway flex flex-col items-center"
            animate={
              cordPulling
                ? { y: [0, 26, -5, 0] }
                : { y: 0 }
            }
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block h-36 w-[2px] bg-zinc-400 transition-colors group-hover:bg-zinc-600 dark:bg-zinc-600 dark:group-hover:bg-zinc-400 lg:h-44" />
            <span className="relative flex h-9 w-5 items-center justify-center rounded-full border border-zinc-300 bg-zinc-100 shadow-sm transition-transform duration-200 group-hover:translate-y-1 dark:border-zinc-700 dark:bg-zinc-800">
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  isDark ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]' : 'bg-zinc-700'
                }`}
              />
            </span>
          </motion.span>
          <span className="mt-2 text-[11px] font-medium tracking-tight text-zinc-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:text-zinc-400 whitespace-nowrap">
            {isDark ? 'Pull for light' : 'Pull for dark'}
          </span>
        </button>
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typographic Hierarchy & Rotating Build Box */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {PROFILE.kicker}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.6rem,5.2vw,4.35rem)] font-extrabold leading-[1.04] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
              Hi, I&apos;m {PROFILE.shortName}.
              <br />
              <span className="text-zinc-400 dark:text-zinc-500">I build</span>
            </h1>

            {/* Signature Elevated Rotating Specialty Box */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() =>
                  setBuildIndex((prev) => (prev + 1) % PROFILE.rotatingBuilds.length)
                }
                aria-label="Cycle through what Gokul builds"
                className="group relative inline-flex min-h-[66px] min-w-[280px] max-w-full items-center justify-between gap-6 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white px-6 py-3.5 text-left shadow-[0_8px_30px_rgba(17,19,24,0.06)] transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_12px_34px_rgba(17,19,24,0.09)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-[#131722] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] dark:hover:border-zinc-700 sm:min-w-[360px] cursor-pointer"
              >
                <div className="relative h-9 flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentBuild}
                      initial={{ y: 22, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -22, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display block text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[1.7rem] leading-9 whitespace-nowrap truncate"
                    >
                      {currentBuild}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Subtle step counter indicator (clean tabular numerals, zero pills) */}
                <span className="font-mono-tabular text-xs font-medium text-zinc-400 transition-colors group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-300 shrink-0">
                  0{buildIndex + 1}/0{PROFILE.rotatingBuilds.length}
                </span>
              </button>
            </div>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {PROFILE.bio}
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWorkshops}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-300 px-5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore workshops</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Portrait Card matching reference video framing */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end lg:pr-10">
            <div className="relative w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-[#CBE3F8] shadow-[0_24px_60px_rgba(17,19,24,0.08)] dark:border-zinc-800 dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:h-full lg:min-h-[430px]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitImage}
                  alt="Portrait of Gokulnath K, OutSystems and AI Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-[380px] w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-[380px] w-full flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200 p-8 text-center dark:from-slate-800 dark:to-slate-900 lg:h-full">
                  <span className="font-display text-5xl font-extrabold text-zinc-800 dark:text-zinc-100">
                    {PROFILE.initials}
                  </span>
                  <span className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {PROFILE.fullName}
                  </span>
                </div>
              )}

              {/* Subtle bottom gradient caption strip with WCAG AA scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/35 to-transparent px-6 pt-14 pb-5">
                <p className="font-display text-sm font-semibold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-0.5 text-xs text-zinc-200">
                  {PROFILE.location} · B.Tech AI &amp; Data Science
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Proof & Focus Strip below hero split (clean unboxed typographic cells) */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-zinc-200/80 pt-8 dark:border-zinc-800/80 sm:grid-cols-4">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              O11 &amp; ODC
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              OutSystems Reactive &amp; Cloud
            </p>
          </div>
          <div>
            <p className="font-display font-mono-tabular text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              8+ Projects
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              SQL, Python Pandas &amp; Power BI
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              RAG &amp; APIs
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              LLM Workflows &amp; REST JSON
            </p>
          </div>
          <div>
            <p className="font-display font-mono-tabular text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              2022–2026
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              B.Tech AI &amp; Data Science
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
