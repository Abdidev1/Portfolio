import { useEffect, useRef, useState } from 'react';
import { GridBackdrop } from './GridBackdrop';

interface WarpLine {
  angle: number;
  dist: number;
  speed: number;
  length: number;
  width: number;
  color: string;
}

const LINE_COLORS = [
  '#38f8ff', // neon cyan
  '#22d3ee', // bright cyan
  '#2b7fff', // electric blue
  '#7c3aed', // indigo-violet
  '#c026d3', // neon magenta
  '#4ade80', // electric mint
  '#60a5fa', // luminous sky
];

// Renders massive headline lines with smooth per-character left-to-right opacity reveal (matching w2.jpg & w4.jpg!)
function RevealLine({ text, reveal }: { text: string; reveal: number }) {
  const chars = text.split('');
  return (
    <div className="whitespace-nowrap">
      {chars.map((ch, i) => {
        const start = (i / Math.max(1, chars.length)) * 0.72;
        const opacity = Math.max(0.14, Math.min(1, (reveal - start) / 0.28));
        return (
          <span
            key={i}
            style={{
              opacity,
              transition: 'opacity 140ms linear',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </div>
  );
}

export function WarpSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 340 max streaks; rendered count dynamically ramps up across scroll stages (70 -> 160 -> 240 -> 340)
    const lines: WarpLine[] = Array.from({ length: 340 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random() * 0.98 + 0.03,
      speed: 0.0055 + Math.random() * 0.011,
      length: 0.075 + Math.random() * 0.16,
      width: 2.0 + Math.random() * 3.2,
      color: LINE_COLORS[i % LINE_COLORS.length],
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      progressRef.current = raw;
      setProgress(raw);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    const render = () => {
      const p = progressRef.current;
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(cx, cy) * 1.15;

      // Smoothly transition from pure pitch black (w1/w2/w3) -> vivid deep teal-blue at finale (w4.jpg!)
      const finaleBlue = Math.max(0, Math.min(1, (p - 0.72) / 0.22));
      const bgR = Math.round(0 + finaleBlue * 10);
      const bgG = Math.round(0 + finaleBlue * 66);
      const bgB = Math.round(2 + finaleBlue * 104);
      ctx.fillStyle = `rgb(${bgR}, ${bgG}, ${bgB})`;
      ctx.fillRect(0, 0, w, h);

      // Subtle central dark tunnel vanishing core
      const hole = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.22);
      hole.addColorStop(0, finaleBlue > 0.3 ? 'rgba(6, 36, 62, 0.85)' : 'rgba(0, 0, 0, 0.96)');
      hole.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = hole;
      ctx.fillRect(0, 0, w, h);

      // Escalate visible streak count & length as user scrolls deeper (70 -> 160 -> 250 -> 340)
      const activeCount = Math.round(70 + Math.pow(p, 0.85) * 270);
      const speedMult = 0.65 + p * 1.65;
      const lenMult = 0.85 + p * 1.25;

      ctx.lineCap = 'butt';
      for (let i = 0; i < activeCount; i++) {
        const l = lines[i];
        l.dist += l.speed * speedMult;
        if (l.dist > 1.22) {
          l.dist = 0.025 + Math.random() * 0.08;
          l.angle = Math.random() * Math.PI * 2;
        }
        const r0 = l.dist * maxR;
        const r1 = (l.dist + l.length * lenMult * (0.45 + l.dist)) * maxR;
        const x0 = cx + Math.cos(l.angle) * r0;
        const y0 = cy + Math.sin(l.angle) * r0;
        const x1 = cx + Math.cos(l.angle) * r1;
        const y1 = cy + Math.sin(l.angle) * r1;

        const alpha = Math.min(1, l.dist * 2.2) * (l.dist > 1.02 ? (1.22 - l.dist) * 5 : 1);
        ctx.strokeStyle = l.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.lineWidth = l.width * (0.55 + l.dist * 1.05);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Exact scroll stage windows
  const isStage0 = progress < 0.25;
  const isStage1 = progress >= 0.25 && progress < 0.5;
  const isStage2 = progress >= 0.5 && progress < 0.78;
  const isStage3 = progress >= 0.78;

  // Per-character wipe progress inside Stage 1 & Stage 3
  const stage1Reveal = Math.min(1, Math.max(0, (progress - 0.25) / 0.2));
  const stage3Reveal = Math.min(1, Math.max(0, (progress - 0.78) / 0.16));
  const ringRatio = Math.min(1, Math.max(0, (progress - 0.5) / 0.26));

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative w-full h-[380vh] bg-black text-white"
    >
      {/* Top vivid blue diagonal wipe entering the warp section */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-28 z-20"
        style={{
          background: 'linear-gradient(176deg, var(--bg-work) 0%, var(--bg-work) 48%, #0e74bc 48.5%, #0e74bc 100%)',
        }}
        aria-hidden="true"
      />

      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <GridBackdrop showHalftones={false} />

        {/* Stage 0: INNOVATE / WITH / PURPOSE (massive wide crisp white type matching w1.jpg) */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-all duration-300 ${
            isStage0 ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          <h2 className="font-display font-bold uppercase tracking-[0.015em] leading-[0.92] text-[clamp(3rem,9.2vw,8.2rem)] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            <div>INNOVATE</div>
            <div>WITH</div>
            <div>PURPOSE</div>
          </h2>
        </div>

        {/* Stage 1: INNOVATE / WITH A / HUMAN TOUCH (per-character progressive reveal matching w2.jpg!) */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-opacity duration-300 ${
            isStage1 ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <h2 className="font-display font-bold uppercase tracking-[0.015em] leading-[0.92] text-[clamp(2.8rem,8.8vw,7.9rem)] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            <div>INNOVATE</div>
            <RevealLine text="WITH A" reveal={Math.min(1, stage1Reveal * 1.9)} />
            <RevealLine text="HUMAN TOUCH" reveal={Math.max(0, (stage1Reveal - 0.15) * 1.35)} />
          </h2>
        </div>

        {/* Stage 2: Concentric Neon-Lime Perspective Wireframe Ellipses + 4 Crisp Grid-Aligned Statements (matching w3.jpg!) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isStage2 ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <svg
            viewBox="0 0 1200 720"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }, (_, i) => {
              const active = ringRatio >= i * 0.08;
              const rx = 58 + i * 44 + ringRatio * 18;
              const ry = 8 + i * 5.2;
              const cy = 286 + i * 44;
              return (
                <ellipse
                  key={i}
                  cx="600"
                  cy={cy}
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke="#d4ff00"
                  strokeWidth={i < 2 ? '2.6' : '1.7'}
                  opacity={active ? Math.max(0.28, 1 - i * 0.1) : 0}
                  style={{ transition: 'opacity 280ms ease' }}
                />
              );
            })}
          </svg>

          <div className="absolute left-[50.5%] top-[33%] text-[clamp(1.2rem,2.6vw,2.35rem)] font-medium leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
            Building tomorrow&apos;s
            <br />
            digital products.
          </div>

          <div className="absolute left-[65.5%] top-[49%] text-[clamp(1.2rem,2.6vw,2.35rem)] font-medium leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
            Independent by
            <br />
            design &amp; engineering.
          </div>

          <div className="absolute left-[12.5%] top-[64%] text-[clamp(1.2rem,2.6vw,2.35rem)] font-medium leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
            Clarity first.
            <br />
            Delight second.
          </div>

          <div className="absolute left-[27.5%] top-[80%] text-[clamp(1.2rem,2.6vw,2.35rem)] font-medium leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)]">
            Ship in small loops.
            <br />
            Aim for long arcs.
          </div>
        </div>

        {/* Stage 3: FUTURE-FIRST / ALWAYS over deep teal-blue blazing warp tunnel (matching w4.jpg!) */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-opacity duration-300 ${
            isStage3 ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <h2 className="font-display font-bold uppercase tracking-[0.015em] leading-[0.94] text-[clamp(3rem,9.2vw,8.3rem)] text-white drop-shadow-[0_6px_28px_rgba(0,20,40,0.8)]">
            <RevealLine text="FUTURE-FIRST" reveal={Math.min(1, stage3Reveal * 1.45)} />
            <RevealLine text="ALWAYS" reveal={Math.max(0, (stage3Reveal - 0.1) * 1.5)} />
          </h2>
        </div>

        {/* Bottom-right crisp dark diagonal corner wedge matching w4.jpg */}
        <div
          className="pointer-events-none absolute bottom-0 right-0 w-full h-24 z-30"
          style={{
            background: 'linear-gradient(171deg, transparent 0%, transparent 62%, #050507 62.5%, #050507 100%)',
            opacity: isStage3 ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
