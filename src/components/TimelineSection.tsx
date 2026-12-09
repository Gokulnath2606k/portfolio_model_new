import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TIMELINE } from '../data/portfolioData';

const UNIQUE_YEARS = Array.from(new Set(TIMELINE.map((t) => t.year)));

export function TimelineSection() {
  const [activeYear, setActiveYear] = useState<string>(TIMELINE[0].year);
  const [activeEntryId, setActiveEntryId] = useState<string>(TIMELINE[0].id);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const entryId = visible[0].target.getAttribute('data-entry-id');
          const matched = TIMELINE.find((item) => item.id === entryId);
          if (matched) {
            setActiveEntryId(matched.id);
            setActiveYear(matched.year);
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.2, 0.5, 0.8],
      }
    );

    TIMELINE.forEach((entry) => {
      const node = itemRefs.current[entry.id];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToYear = (year: string) => {
    const targetEntry = TIMELINE.find((t) => t.year === year);
    if (!targetEntry) return;
    setActiveYear(year);
    setActiveEntryId(targetEntry.id);
    const node = itemRefs.current[targetEntry.id];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="story"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column: "Let's go back in time." + Giant Animated Year (Video Frames 00:15–00:17) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                My story
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
                Let&apos;s go back in time.
              </h2>

              {/* Giant Tabular Year Display */}
              <div className="relative mt-4 h-[5.5rem] overflow-hidden sm:h-[7.2rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeYear}
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -36, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display font-mono-tabular text-[4.5rem] font-extrabold leading-none tracking-tighter text-zinc-950 dark:text-white sm:text-[6.25rem]"
                  >
                    {activeYear}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Year Selector */}
              <div className="mt-6 flex items-center gap-2">
                {UNIQUE_YEARS.map((yr) => {
                  const selected = activeYear === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => jumpToYear(yr)}
                      className={`font-mono-tabular rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                From AI &amp; Data Science foundations in Namakkal to front-end delivery in
                Erode, analytics in Bangalore, and OutSystems engineering in Chennai.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Milestone Cards */}
          <div className="space-y-8 lg:col-span-7">
            {TIMELINE.map((entry) => {
              const isCurrent = activeEntryId === entry.id;
              return (
                <article
                  key={entry.id}
                  data-entry-id={entry.id}
                  ref={(el) => {
                    itemRefs.current[entry.id] = el;
                  }}
                  className={`rounded-2xl border p-6 transition-all duration-300 sm:p-8 ${
                    isCurrent
                      ? 'border-zinc-300 bg-white shadow-[0_14px_38px_rgba(17,19,24,0.06)] dark:border-zinc-700 dark:bg-[#121621] dark:shadow-[0_14px_38px_rgba(0,0,0,0.4)]'
                      : 'border-zinc-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-[#0E111A]/70'
                  }`}
                >
                  {/* Unboxed clean metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>
                      {entry.category} · {entry.organization}
                    </span>
                    <span className="font-mono-tabular">
                      {entry.period} · {entry.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                    {entry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {entry.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-zinc-200/70 pt-4 text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
                    {entry.skills.join(' · ')}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
