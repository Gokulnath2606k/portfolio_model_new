import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { WORKSHOPS, WorkshopData, WorkshopId } from '../data/portfolioData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { renderWorkshopIcon } from './WorkshopDoorsSection';

interface WorkshopDetailViewProps {
  workshop: WorkshopData;
  onBack: () => void;
  onSwitchWorkshop: (workshop: WorkshopData) => void;
}

export function WorkshopDetailView({
  workshop,
  onBack,
  onSwitchWorkshop,
}: WorkshopDetailViewProps) {
  const currentIndex = WORKSHOPS.findIndex((w) => w.id === workshop.id);
  const nextWorkshop = WORKSHOPS[(currentIndex + 1) % WORKSHOPS.length];

  const handleTabSelect = (id: WorkshopId) => {
    const found = WORKSHOPS.find((w) => w.id === id);
    if (found && found.id !== workshop.id) {
      onSwitchWorkshop(found);
    }
  };

  return (
    <motion.section
      key={workshop.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[82vh] pb-24"
    >
      {/* Top Workshop Bar */}
      <div className="border-b border-zinc-200/80 bg-white/70 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-[#0D1017]/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-zinc-300 dark:hover:text-white whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all doors</span>
          </button>

          {/* Segmented Workshop Switcher */}
          <div
            role="tablist"
            aria-label="Switch workshop"
            className="flex items-center gap-1 overflow-x-auto rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900"
          >
            {WORKSHOPS.map((w) => {
              const active = w.id === workshop.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabSelect(w.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {w.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Workshop Intro Header */}
      <div className="mx-auto max-w-6xl px-6 pt-12 lg:pt-16">
        <div className="flex flex-col gap-6 border-b border-zinc-200/80 pb-12 dark:border-zinc-800/80 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm shrink-0"
                style={{ backgroundColor: workshop.color }}
              >
                {renderWorkshopIcon(workshop.iconKey, 'h-5 w-5')}
              </span>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Workshop 0{currentIndex + 1} of 0{WORKSHOPS.length}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.1] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
              {workshop.doorTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {workshop.summary}
            </p>
          </div>

          <div className="text-left lg:text-right">
            <p className="font-mono-tabular text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {workshop.projects.length} Featured Showcases · {workshop.skillGroups.reduce((sum, g) => sum + g.items.length, 0)} Core Topics
            </p>
          </div>
        </div>

        {/* Alternating Showcase Cards (matching video frames 00:06–00:13) */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {workshop.projects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Project Narrative Column */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {project.roleContext} · <span className="font-mono-tabular">{project.year}</span>
                  </p>

                  <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[1.75rem]">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: workshop.color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Clean unboxed tech metadata separated by typographic dots (zero pills) */}
                  <p className="mt-6 border-t border-zinc-200/80 pt-4 text-xs leading-relaxed text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                    {project.stack.join(' · ')}
                  </p>

                  {project.repoUrl && (
                    <div className="mt-5">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap"
                      >
                        <span>{project.repoLabel ?? 'View Repository'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Bespoke Interactive Visual Preview Column */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ProjectPreviewVisual
                    type={project.previewType}
                    accentColor={workshop.color}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Workshop Skills & Topics Matrix */}
        <div className="mt-20 border-t border-zinc-200/80 pt-14 dark:border-zinc-800/80">
          <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Skills &amp; Topics Covered in This Workshop
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {workshop.skillGroups.map((group) => (
              <div key={group.label}>
                <p className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  {group.label}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border-b border-zinc-200/60 pb-2 last:border-b-0 dark:border-zinc-800/60"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation: Back to All Doors + Next Workshop Card (matching video frame 00:08 & 00:13) */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all doors</span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchWorkshop(nextWorkshop)}
            className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-left shadow-xs transition-all duration-200 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-[#131722] dark:hover:border-zinc-700 cursor-pointer"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white shrink-0"
              style={{ backgroundColor: nextWorkshop.color }}
            >
              {renderWorkshopIcon(nextWorkshop.iconKey, 'h-5 w-5')}
            </span>
            <div>
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Next workshop
              </span>
              <span className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                {nextWorkshop.doorTitle}
              </span>
            </div>
            <ArrowRight
              className="ml-2 h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-zinc-900 dark:group-hover:text-white"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
