import { ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES, WORKSHOPS, WorkshopData, WorkshopId } from '../data/portfolioData';

interface SkillsOverviewSectionProps {
  onOpenWorkshop: (workshop: WorkshopData) => void;
}

export function SkillsOverviewSection({ onOpenWorkshop }: SkillsOverviewSectionProps) {
  const handleJump = (workshopId?: WorkshopId) => {
    if (!workshopId) return;
    const found = WORKSHOPS.find((w) => w.id === workshopId);
    if (found) onOpenWorkshop(found);
  };

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              Technical Stack
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
              Core skills &amp; engineering toolkit
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every skill below maps directly to hands-on builds across OutSystems 11, ODC,
            RAG workflows, relational SQL, and BI analytics.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              className="flex flex-col justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                    <span className="font-mono-tabular mr-2 text-xs font-medium text-zinc-400 dark:text-zinc-500">
                      0{index + 1}.
                    </span>
                    {category.title}
                  </h3>
                </div>

                {/* Clean unboxed typographic list — zero pill clutter */}
                <p className="mt-3.5 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {category.items.join(' · ')}
                </p>
              </div>

              {category.workshopId && (
                <button
                  type="button"
                  onClick={() => handleJump(category.workshopId)}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-zinc-900 underline-offset-4 transition-colors hover:text-blue-600 hover:underline dark:text-zinc-200 dark:hover:text-blue-400 cursor-pointer"
                >
                  <span>Open related workshop</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
