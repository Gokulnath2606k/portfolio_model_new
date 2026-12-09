import { useState } from 'react';
import { BarChart3, Code2, Layers, Sparkles } from 'lucide-react';
import { WORKSHOPS, WorkshopData, WorkshopId } from '../data/portfolioData';

interface WorkshopDoorsSectionProps {
  openingDoorId: WorkshopId | null;
  onSelectDoor: (workshop: WorkshopData) => void;
}

export function renderWorkshopIcon(
  iconKey: WorkshopData['iconKey'],
  className = 'h-8 w-8'
) {
  switch (iconKey) {
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={className} aria-hidden="true" />;
  }
}

export function WorkshopDoorsSection({
  openingDoorId,
  onSelectDoor,
}: WorkshopDoorsSectionProps) {
  const [hoveredId, setHoveredId] = useState<WorkshopId | null>(null);

  const activeWorkshop =
    WORKSHOPS.find((w) => w.id === (openingDoorId ?? hoveredId)) ?? WORKSHOPS[0];

  return (
    <section
      id="workshops"
      className="relative border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Centered Header matching reference video */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
            Interactive Workshops · Click any door to enter
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-white">
            Every door opens a different workshop
          </h2>
        </div>

        {/* 4 Sculpted Arched 3D Doors */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 md:grid-cols-4 lg:mt-16 lg:gap-x-10">
          {WORKSHOPS.map((workshop) => {
            const isOpening = openingDoorId === workshop.id;
            const isHovered = hoveredId === workshop.id;

            return (
              <div key={workshop.id} className="flex flex-col items-center">
                <button
                  type="button"
                  data-opening={isOpening ? 'true' : 'false'}
                  onMouseEnter={() => setHoveredId(workshop.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(workshop.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => onSelectDoor(workshop)}
                  aria-label={`Open ${workshop.doorTitle} workshop`}
                  className="door-group door-stage group relative mx-auto h-[230px] w-full max-w-[175px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-blue-600 sm:h-[260px] sm:max-w-[190px] cursor-pointer"
                >
                  {/* Dark interior portal behind the swinging door */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-lg bg-[#090B11] shadow-[inset_0_12px_36px_rgba(0,0,0,0.85)] ring-1 ring-zinc-300/70 dark:ring-zinc-700/70"
                    style={{
                      boxShadow:
                        isHovered || isOpening
                          ? `inset 0 0 42px ${workshop.glowColor}, 0 22px 42px -12px rgba(0,0,0,0.28)`
                          : 'inset 0 12px 28px rgba(0,0,0,0.85)',
                    }}
                  >
                    {/* Subtle floor light beam inside dark room */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-70 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(ellipse at bottom, ${workshop.glowColor}, transparent 75%)`,
                      }}
                    />

                    {/* Glowing domain icon inside the dark workshop doorway */}
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center transition-all duration-300 ${
                        isHovered || isOpening
                          ? 'scale-105 text-white opacity-100'
                          : 'scale-90 text-zinc-400 opacity-50'
                      }`}
                    >
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs"
                        style={{
                          boxShadow:
                            isHovered || isOpening
                              ? `0 0 28px ${workshop.glowColor}`
                              : 'none',
                        }}
                      >
                        {renderWorkshopIcon(workshop.iconKey, 'h-7 w-7 text-white')}
                      </div>
                      <span className="mt-3 text-[11px] font-medium tracking-wide text-zinc-300">
                        Enter
                      </span>
                    </div>
                  </div>

                  {/* Hinged 3D Colored Arched Door Leaf */}
                  <div
                    className="door-leaf absolute inset-0 rounded-t-[999px] rounded-b-lg p-3.5 text-left"
                    style={{
                      background: `linear-gradient(155deg, ${workshop.color} 0%, ${workshop.colorDark} 100%)`,
                      boxShadow:
                        'inset 0 1px 1px rgba(255,255,255,0.35), inset -3px 0 8px rgba(0,0,0,0.18), 0 14px 28px -10px rgba(0,0,0,0.22)',
                    }}
                  >
                    {/* Top arched decorative molding */}
                    <div className="flex h-full w-full flex-col justify-between rounded-t-[999px] rounded-b-sm border border-white/20 p-3">
                      {/* Door plaque */}
                      <div className="mt-10 flex justify-center sm:mt-12">
                        <span className="rounded-md border border-white/25 bg-black/15 px-2.5 py-1 text-center font-display text-[11px] font-semibold tracking-tight text-white shadow-xs backdrop-blur-xs whitespace-nowrap">
                          {workshop.doorPlaque}
                        </span>
                      </div>

                      {/* Recessed lower panel lines + metallic doorknob */}
                      <div className="relative mb-1.5 h-20 rounded-sm border border-white/15 bg-black/5">
                        {/* Brass / warm metallic doorknob on right side */}
                        <span
                          aria-hidden="true"
                          className="absolute -top-6 right-1.5 h-3.5 w-3.5 rounded-full border border-amber-200/70 bg-gradient-to-br from-amber-100 via-amber-300 to-amber-600 shadow-md"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ground contact shadow under each door */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 left-2 right-2 h-3 rounded-full bg-zinc-950/15 blur-md transition-opacity duration-300 group-hover:opacity-80 dark:bg-black/60"
                  />
                </button>

                {/* Clean unboxed label underneath each door */}
                <p className="mt-6 text-center font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {workshop.shortName}
                </p>
                <p className="mt-0.5 text-center text-xs text-zinc-500 dark:text-zinc-400">
                  {workshop.projects.length} showcases
                </p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Caption Strip responding to hovered door (exact reference video beat!) */}
        <div className="mx-auto mt-14 max-w-xl border-t border-zinc-200/80 pt-7 text-center dark:border-zinc-800/80">
          <p className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
            {activeWorkshop.doorTitle}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {activeWorkshop.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
