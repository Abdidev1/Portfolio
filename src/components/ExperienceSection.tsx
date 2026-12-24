import { GridBackdrop } from './GridBackdrop';

interface ExperienceItem {
  org: string;
  role: string;
  since: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    org: 'Hack Club',
    role: 'YSWS Participant',
    since: 'Since February 2026',
  },
  {
    org: 'Apex Realms Studios',
    role: 'Founder & Senior Engineer',
    since: 'Since June 2025',
  },
  {
    org: 'Splitt',
    role: 'Founder',
    since: 'Since November 2026',
  },
  {
    org: 'Aethur',
    role: 'Contributor',
    since: 'Since May 2026',
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full min-h-[82vh] overflow-hidden flex flex-col justify-center py-28 sm:py-36 px-[4.16%] cobalt-rays border-b border-white/15"
      style={{ backgroundColor: 'var(--bg-hero)', color: 'var(--fg-primary)' }}
    >
      <GridBackdrop showHalftones={false} />

      <div className="relative z-10 w-full">
        {/* Section Heading matching Hero Display Scale */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-16 sm:mb-24">
          <div className="md:col-span-8">
            <h2 className="font-display font-extrabold uppercase tracking-[-0.028em] leading-[0.94] text-[clamp(2.6rem,6.4vw,5.8rem)] drop-shadow-[0_4px_24px_rgba(6,12,45,0.48)]">
              EXPERIENCE
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-mono-hud text-[12px] sm:text-[13px] tracking-wider uppercase opacity-75">
              Building, shipping &amp; contributing
            </p>
          </div>
        </div>

        {/* Architectural 3-Column Experience Rows */}
        <div className="border-t border-white/20">
          {EXPERIENCES.map((item) => (
            <div
              key={`${item.org}-${item.role}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline py-9 sm:py-11 border-b border-white/20 transition-colors duration-200 hover:border-[#d4ff00]/80"
            >
              {/* Organization */}
              <div className="md:col-span-4">
                <h3 className="font-display font-semibold text-[clamp(1.6rem,2.6vw,2.45rem)] leading-[1.08] tracking-[-0.02em] transition-colors duration-200 group-hover:text-[#d4ff00]">
                  {item.org}
                </h3>
              </div>

              {/* Role */}
              <div className="md:col-span-5">
                <p className="font-inter-bold text-[16px] sm:text-[19px] leading-[1.35] opacity-95">
                  {item.role}
                </p>
              </div>

              {/* Timeline */}
              <div className="md:col-span-3 md:text-right">
                <span className="font-mono-hud text-[12px] sm:text-[13px] tracking-wider uppercase opacity-80">
                  {item.since}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
