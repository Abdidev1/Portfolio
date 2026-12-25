import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BlueTubeScene } from './components/BlueTubeScene';
import { ContactHud } from './components/ContactHud';
import { GridBackdrop } from './components/GridBackdrop';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceSection } from './components/ExperienceSection';
import { WorkCardVisual } from './components/WorkCardVisuals';
import { PROJECTS } from './data/projects';
import type { ProjectItem, ThemeId } from './types';
import { soundEngine } from './utils/audio';

const THEME_ORDER: ThemeId[] = ['A', 'B', 'C'];

const SOCIAL_LINKS = [
  { name: 'Instagram', handle: '@abdullahmhsin', url: 'https://www.instagram.com/abdullahmhsin/' },
  { name: 'LinkedIn', handle: 'abdullah-mohsin', url: 'https://www.linkedin.com/in/abdullah-mohsin-b677b0426/' },
  { name: 'Facebook', handle: 'abdullahmohsin1824', url: 'https://www.facebook.com/abdullahmohsin1824/' },
  { name: 'Roblox', handle: 'batman1917a', url: 'https://www.roblox.com/users/1492008787/profile' },
  { name: 'GitHub', handle: 'Abdidev1', url: 'https://github.com/Abdidev1' },
  { name: 'X', handle: '@abdullahmhsin', url: 'https://x.com/abdullahmhsin' },
];

export default function App() {
  const [theme, setTheme] = useState<ThemeId>('A');
  const [soundOn, setSoundOn] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const workWarpRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Lightweight scroll-velocity perspective skew that pauses when idle (zero idle CPU lag)
  useEffect(() => {
    let lastY = window.scrollY;
    let currentSkew = 0;
    let targetSkew = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentSkew += (targetSkew - currentSkew) * 0.14;
      targetSkew *= 0.85;
      const absSkew = Math.abs(currentSkew);
      for (const el of workWarpRefs.current) {
        if (!el) continue;
        el.style.transform =
          absSkew > 0.04
            ? `perspective(1200px) skewY(${currentSkew.toFixed(2)}deg) scale(${(1 - absSkew * 0.004).toFixed(3)})`
            : 'none';
      }
      if (absSkew > 0.04 || Math.abs(targetSkew) > 0.04) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      targetSkew = Math.max(-2.4, Math.min(2.4, dy * 0.04));
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleCycleTheme = () => {
    soundEngine.playTick(760, 0.05);
    setTheme((prev) => THEME_ORDER[(THEME_ORDER.indexOf(prev) + 1) % THEME_ORDER.length]);
  };

  const handleToggleSound = () => {
    const nowPlaying = soundEngine.toggle();
    setSoundOn(nowPlaying);
  };

  const handleResetTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) {
      soundEngine.playTick(580, 0.05);
      setActiveProject(found);
    }
  };

  const handleSelectAdjacent = (dir: -1 | 1) => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const next = PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length];
    soundEngine.playTick(620, 0.04);
    setActiveProject(next);
  };

  const renderWorkCard = (projectId: string, refIdx: number, className = '') => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return null;

    return (
      <div
        key={project.id}
        ref={(el) => {
          if (el) workWarpRefs.current[refIdx] = el;
        }}
        className={`scroll-warp-card ${className}`}
      >
        <button
          type="button"
          onClick={() => openProjectById(project.id)}
          className="group relative w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4ff00]"
        >
          {/* Neon lime badge pinned top-right */}
          {(project.badgeLabel || project.isCodingProject) && (
            <span
              className="absolute top-0 right-0 z-20 px-2 py-0.5 font-mono-hud font-bold text-[10px] sm:text-[11px] tracking-wider uppercase"
              style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-fg)' }}
            >
              {project.badgeLabel ?? 'CODING PROJECT'}
            </span>
          )}

          {/* Main artwork frame */}
          <div className="relative overflow-hidden border border-white/5 transition-transform duration-300 group-hover:scale-[1.008]">
            <WorkCardVisual id={project.id} />
          </div>

          {/* Caption metadata line */}
          <div className="flex items-center justify-between pt-2.5 pb-1 font-mono-hud text-[11px] sm:text-[12px] tracking-wider" style={{ color: 'var(--fg-primary)' }}>
            <span className="font-medium group-hover:text-[#d4ff00] transition-colors">
              {project.title}
            </span>
            <span className="text-[var(--fg-secondary)] flex items-center gap-1.5">
              <span>{project.year}</span>
              {project.metaTag && <span>{project.metaTag}</span>}
              {project.externalArrow && <span>↗</span>}
            </span>
          </div>
        </button>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <ContactHud
        theme={theme}
        onCycleTheme={handleCycleTheme}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onResetTop={handleResetTop}
      />

      {/* =========================================================
          SECTION 1: HERO (Deep Cobalt Blue + 3D "hello" + Stickers)
         ========================================================= */}
      <section
        id="hero"
        className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between cobalt-rays"
        style={{ backgroundColor: 'var(--bg-hero)', color: 'var(--fg-primary)' }}
      >
        <GridBackdrop showHalftones={false} />

        {/* Interactive 3D Glossy Refractive Blue "hello" + Optical Physics Stickers */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <BlueTubeScene variant="hello" theme={theme} className="w-full h-full" />
        </div>

        {/* Top 3-column Hero Bio Grid aligned pixel-precisely to vertical grid hairlines (4.16%, 34.72%, 65.28%) */}
        <div className="relative z-30 pt-28 sm:pt-36 pointer-events-none">
          <div className="hidden md:block">
            <h1 className="font-display font-medium text-[clamp(1.9rem,2.75vw,2.65rem)] leading-[1.06] tracking-tight absolute left-[4.8%] top-[18.5vh]">
              <span className="block font-mono-hud text-[11px] lg:text-[12px] tracking-[0.14em] uppercase opacity-75 mb-1.5">
                Abdullah Mohsin
              </span>
              Software
              <br />
              Engineer
            </h1>
            <p className="font-inter-bold text-[15px] lg:text-[16.5px] leading-[1.45] max-w-[260px] absolute left-[35.4%] top-[18.5vh]" style={{ color: 'var(--fg-primary)' }}>
              Building games,
              <br />
              apps, and
              <br />
              cool stuff.
            </p>
            <p className="font-inter-bold text-[14px] lg:text-[15px] leading-[1.52] w-[29vw] max-w-[400px] absolute left-[65.9%] top-[18.5vh]" style={{ color: 'var(--fg-primary)' }}>
              I&apos;m Abdullah Mohsin, a Software Engineer building Apex Realms Studios, Pixel Climb, Splitt, and Creest — working toward a big tech internship soon and eventually Apple.
            </p>
          </div>

          <div className="md:hidden px-[4.16%] space-y-4">
            <h1 className="font-display font-medium text-3xl leading-[1.06] tracking-tight">
              <span className="block font-mono-hud text-[11px] tracking-[0.14em] uppercase opacity-75 mb-1">
                Abdullah Mohsin
              </span>
              Software Engineer
            </h1>
            <p className="font-inter-bold text-sm leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
              Building games, apps, and cool stuff.
            </p>
            <p className="font-inter-bold text-xs leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
              I&apos;m Abdullah Mohsin, a Software Engineer building Apex Realms Studios, Pixel Climb, Splitt, and Creest — working toward a big tech internship soon and eventually Apple.
            </p>
          </div>
        </div>

        {/* Bottom-left Chunky Bold Display Statement */}
        <div className="relative z-30 px-[4.8%] pb-5 sm:pb-7 mt-auto pointer-events-none">
          <h2 className="font-display font-extrabold uppercase tracking-[-0.028em] leading-[0.94] text-[clamp(2.3rem,5.8vw,5.4rem)] drop-shadow-[0_4px_24px_rgba(6,12,45,0.48)]">
            I BRING
            <br />
            CRAFT &amp; TASTE
            <br />
            TO THE STUFF I BUILD.
          </h2>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: ABOUT (Carbon Black + Cyan-Lit Portrait + Statement)
         ========================================================= */}
      <section
        id="about"
        className="relative w-full py-28 sm:py-36 px-[4.16%]"
        style={{ backgroundColor: 'var(--bg-work)', color: 'var(--fg-primary)' }}
      >
        <GridBackdrop showHalftones />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          {/* Left Column: Square Portrait with Animated Lime Cursive Signature */}
          <div className="md:col-span-4 flex justify-start">
            <div className="relative w-[78%] max-w-[380px] aspect-square overflow-visible">
              <div className="relative w-full h-full overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/assets/aistudio/image_dca71581.png"
                  alt="Abdullah Mohsin dramatic cyan-lit editorial portrait"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Bio Statement with Interactive Project Links */}
          <div className="md:col-span-8 space-y-10">
            <p className="font-display font-normal text-[clamp(1.75rem,3.35vw,3.1rem)] leading-[1.1] tracking-[-0.02em]">
              I&apos;m Abdullah Mohsin. I&apos;m trying to get an internship at a big tech company soon and end up at Apple, so I&apos;ve been putting myself in hackathons and game jams just to see how fast I can actually ship.
            </p>

            <p
              className="font-display font-normal text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.14] tracking-[-0.02em]"
              style={{ color: 'var(--fg-muted)' }}
            >
              Right now I&apos;m running{' '}
              <span
                className="underline decoration-2 underline-offset-[6px]"
                style={{ color: 'var(--fg-primary)' }}
              >
                Apex Realms Studios
              </span>
              , working on{' '}
              <span
                className="underline decoration-2 underline-offset-[6px]"
                style={{ color: 'var(--fg-primary)' }}
              >
                Splitt
              </span>
              , and using 48-hour jams like{' '}
              <span
                className="underline decoration-2 underline-offset-[6px]"
                style={{ color: 'var(--fg-primary)' }}
              >
                Campfire Flagship
              </span>{' '}
              and{' '}
              <span
                className="underline decoration-2 underline-offset-[6px]"
                style={{ color: 'var(--fg-primary)' }}
              >
                Haven
              </span>{' '}
              as practice.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: WORK GRID (Exact Asymmetrical 3-Column Rhythm)
         ========================================================= */}
      <section
        id="work"
        className="relative w-full pb-28 sm:pb-36 px-[4.16%] space-y-20 sm:space-y-28"
        style={{ backgroundColor: 'var(--bg-work)', color: 'var(--fg-primary)' }}
      >
        <GridBackdrop showHalftones />

        {/* Row 1: Col 1 breathing room, Col 2-3 DEFLECTO */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="hidden md:block md:col-span-4" />
          <div className="md:col-span-8">
            {renderWorkCard('deflecto', 0)}
          </div>
        </div>

        {/* Row 2: DUNGEON CRAWLER & SPLITT */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-5">
            {renderWorkCard('dungeon-crawler', 1)}
          </div>
          <div className="hidden md:block md:col-span-1" />
          <div className="md:col-span-5">
            {renderWorkCard('splitt', 2)}
          </div>
        </div>

      </section>

      {/* =========================================================
          SECTION 4: EXPERIENCE (Matching Hero Cobalt Theme)
         ========================================================= */}
      <ExperienceSection />

      {/* =========================================================
          SECTION 4B: MORE ABOUT ME
         ========================================================= */}
      <section
        id="more-about"
        className="relative w-full py-28 sm:py-36 px-[4.16%] overflow-hidden"
        style={{ backgroundColor: 'var(--bg-work)', color: 'var(--fg-primary)' }}
      >
        <GridBackdrop showHalftones />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="md:col-span-4">
            <h2 className="font-display font-extrabold uppercase tracking-[-0.028em] leading-[0.94] text-[clamp(2rem,3.6vw,3.2rem)]">
              MORE ABOUT
              <br />
              ME
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="font-display font-extrabold tracking-[-0.02em] leading-[1.2] text-[clamp(1.25rem,2.35vw,2.1rem)]">
              I&rsquo;m Abdullah Mohsin (Abdi), 15, based in Lahore, Pakistan, finishing high school at Allied Schools while prepping for my 2027 Class 9 BISE Lahore boards. I founded Apex Realms Studios in June 2025 1,000+ Roblox community members and 6K+ all-time visits across games like Pixel Climb and I also build 2D jam games in Godot 4 and GameMaker Studio (Dungeon Crawler, Deflecto) plus web app like Splitt with Next.js and Supabase. Through Hack Club&rsquo;s YSWS tracks, Sunbeam outreach, and Aethur, I care about sharp dark UI and zero bloated fluff. Every repo is reps for the real goal: a CS degree, a software engineering internship at a tech giant, and eventually working full-time as an SWE at Apple.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: MY SOCIAL LINKS (Same Cobalt Theme)
         ========================================================= */}
      <footer
        id="contact"
        className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between cobalt-rays"
        style={{ backgroundColor: 'var(--bg-footer)', color: 'var(--fg-primary)' }}
      >
        <GridBackdrop showHalftones={false} />

        {/* 3D Glossy Cobalt "SOCIAL LINKS" Backdrop */}
        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-55">
          <BlueTubeScene variant="social-links" theme={theme} className="w-full h-full" />
        </div>

        {/* Top spacer */}
        <div className="h-24" />

        {/* Center My Social Links Grid */}
        <div className="relative z-30 w-full px-[4.16%] my-auto py-12">
          <h2 className="font-display font-extrabold uppercase tracking-[-0.028em] leading-[0.94] text-[clamp(2.4rem,5.8vw,5.2rem)] drop-shadow-[0_6px_28px_rgba(6,12,45,0.65)] mb-12 sm:mb-16">
            MY SOCIAL LINKS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/25">
            {SOCIAL_LINKS.map((link, idx) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center justify-between gap-4 py-6 sm:py-8 border-b border-white/25 transition-colors duration-200 hover:border-[#d4ff00] ${
                  idx % 2 === 0 ? 'md:pr-10' : 'md:pl-10 md:border-l md:border-white/15'
                }`}
              >
                <div className="space-y-1">
                  <div className="font-display font-bold text-[clamp(1.6rem,2.8vw,2.5rem)] leading-none tracking-[-0.02em] transition-colors duration-200 group-hover:text-[#d4ff00]">
                    {link.name}
                  </div>
                  <div className="font-mono-hud text-[12px] sm:text-[13px] tracking-wider opacity-75">
                    {link.handle}
                  </div>
                </div>
                <ArrowUpRight className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#d4ff00] group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="relative z-30 px-[4.16%] pb-12 sm:pb-14 font-mono-hud text-[12px] sm:text-[13px] tracking-wider">
          <div className="opacity-85">ABDULLAH MOHSIN (C) 2026</div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectAdjacent={handleSelectAdjacent}
      />
    </div>
  );
}
