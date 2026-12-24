import { useEffect, useRef } from 'react';
import type { ThemeId } from '../types';

interface BlueTubeSceneProps {
  variant: 'hello' | 'social-links';
  theme: ThemeId;
  className?: string;
}

// Smooth vector Bezier paths with zero caterpillar banding and zero per-frame CPU rasterization.
// GPU-accelerated CSS 3D transform provides silky 120fps mouse parallax with 0% lag.
const HELLO_MAIN_PATH =
  'M 95 455 C 155 425, 225 320, 295 165 C 335 78, 398 92, 362 195 C 325 300, 250 435, 232 490 C 260 390, 320 295, 392 318 C 435 332, 412 435, 428 485 C 452 500, 520 435, 578 360 C 618 308, 608 258, 560 258 C 498 258, 468 338, 488 422 C 508 498, 600 502, 668 408 C 722 332, 790 158, 845 96 C 895 40, 910 120, 862 212 C 805 322, 725 452, 748 486 C 778 525, 865 442, 922 340 C 972 252, 1030 132, 1068 92 C 1108 50, 1118 128, 1072 220 C 1018 326, 945 452, 968 486 C 998 522, 1085 450, 1138 352 C 1178 278, 1245 256, 1272 308 C 1300 362, 1265 466, 1192 482 C 1122 498, 1098 418, 1142 356 C 1185 294, 1288 308, 1348 332 C 1392 350, 1435 344, 1475 325';

// Specular white highlight segments hugging curved upper ridges of h, e, l, l, o
const HELLO_SPECULAR_SEGMENTS = [
  'M 218 300 C 250 232, 275 182, 300 132 C 318 96, 355 96, 368 125',
  'M 285 372 C 312 328, 345 304, 384 312',
  'M 506 278 C 538 248, 594 252, 608 296',
  'M 758 290 C 792 222, 824 152, 856 102 C 874 74, 892 78, 896 102',
  'M 978 286 C 1010 218, 1044 146, 1076 98 C 1092 74, 1108 78, 1110 100',
  'M 1138 332 C 1166 286, 1222 268, 1264 298',
  'M 1166 472 C 1198 486, 1244 468, 1268 424',
  'M 1318 318 C 1364 334, 1412 340, 1458 324',
];

const SOCIAL_LINKS_PATHS = [
  // Top row: SOCIAL
  // S
  'M 230 132 C 210 100, 145 96, 118 128 C 90 160, 120 190, 174 202 C 228 214, 250 242, 224 274 C 198 302, 134 298, 110 266',
  // O
  'M 345 106 C 300 106, 276 144, 276 198 C 276 252, 300 290, 345 290 C 390 290, 414 252, 414 198 C 414 144, 390 106, 345 106 Z',
  // C
  'M 588 134 C 556 96, 488 102, 468 158 C 448 214, 468 278, 524 288 C 556 294, 578 282, 592 260',
  // I
  'M 646 108 L 646 288',
  // A
  'M 706 288 L 776 108 L 846 288 M 734 228 L 818 228',
  // L
  'M 896 108 L 896 288 L 1018 288',
  // Bottom row: LINKS
  // L
  'M 175 358 L 175 538 L 290 538',
  // I
  'M 355 358 L 355 538',
  // N
  'M 425 538 L 425 358 L 555 538 L 555 358',
  // K
  'M 630 358 L 630 538 M 752 358 L 636 450 L 760 538',
  // S
  'M 962 384 C 942 352, 878 348, 848 380 C 820 412, 850 442, 904 454 C 958 466, 982 494, 956 524 C 930 552, 864 548, 838 516',
];

const HELLO_STARS: [number, number, number][] = [
  [335, 108, 16],
  [364, 314, 18],
  [578, 258, 15],
  [872, 92, 18],
  [1092, 92, 16],
  [1246, 286, 17],
  [1446, 326, 14],
];

const SOCIAL_LINKS_STARS: [number, number, number][] = [
  [142, 114, 15],
  [345, 108, 15],
  [526, 108, 14],
  [776, 112, 16],
  [896, 112, 15],
  [425, 362, 14],
  [630, 362, 15],
  [930, 364, 15],
];

function getPalette(theme: ThemeId) {
  if (theme === 'B') {
    return {
      glow: 'rgba(105, 120, 200, 0.26)',
      shadow: '#090c1a',
      base: '#1e2545',
      mid: '#394885',
      rim: '#93a6ff',
      spec: '#f8fafc',
    };
  }
  if (theme === 'C') {
    return {
      glow: 'rgba(37, 99, 235, 0.2)',
      shadow: '#0d1d78',
      base: '#1b3bff',
      mid: '#4d6bff',
      rim: '#b0c6ff',
      spec: '#ffffff',
    };
  }
  return {
    glow: 'rgba(62, 78, 255, 0.28)',
    shadow: '#0f1052',
    base: '#2328b8',
    mid: '#434dff',
    rim: '#a6b8ff',
    spec: '#ffffff',
  };
}

function StarPin({ x, y, r, delay }: { x: number; y: number; r: number; delay: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className="animate-pulse"
      style={{ animationDuration: `${2.8 + (delay % 3) * 0.7}s`, animationDelay: `${delay * 0.35}s` }}
    >
      <path
        d={`M 0 ${-r} L ${r * 0.14} ${-r * 0.14} L ${r} 0 L ${r * 0.14} ${r * 0.14} L 0 ${r} L ${-r * 0.14} ${r * 0.14} L ${-r} 0 L ${-r * 0.14} ${-r * 0.14} Z`}
        fill="#ffffff"
        opacity="0.92"
      />
      <circle cx="0" cy="0" r={r * 0.18} fill="#ffffff" />
    </g>
  );
}

export function BlueTubeScene({ variant, theme, className = '' }: BlueTubeSceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let tgtX = 0;
    let tgtY = 0;
    let running = false;

    const tick = () => {
      curX += (tgtX - curX) * 0.08;
      curY += (tgtY - curY) * 0.08;
      el.style.transform = `perspective(1200px) rotateX(${(-curY * 6).toFixed(2)}deg) rotateY(${(curX * 8).toFixed(2)}deg)`;
      if (Math.abs(tgtX - curX) > 0.002 || Math.abs(tgtY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      tgtX = (e.clientX / window.innerWidth - 0.5) * 2;
      tgtY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const pal = getPalette(theme);

  if (variant === 'hello') {
    return (
      <div
        ref={wrapRef}
        className={`pointer-events-none select-none w-full h-full flex items-center justify-center will-change-transform ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1560 620"
          className="w-[70%] max-w-[980px] h-auto overflow-visible translate-y-[6%]"
          fill="none"
        >
          <defs>
            <linearGradient id={`tubeGrad-hello-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={pal.mid} />
              <stop offset="48%" stopColor={pal.base} />
              <stop offset="100%" stopColor={pal.shadow} />
            </linearGradient>
            <linearGradient id={`rimGrad-hello-${theme}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={pal.rim} stopOpacity="0.82" />
              <stop offset="100%" stopColor={pal.base} stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Soft atmospheric cobalt halo (pure GPU stroke, zero blur filter lag) */}
          <path
            d={HELLO_MAIN_PATH}
            stroke={pal.glow}
            strokeWidth="104"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.65"
          />

          {/* Outer deep velvety cylindrical shell */}
          <path
            d={HELLO_MAIN_PATH}
            stroke={pal.shadow}
            strokeWidth="92"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Smooth core glossy cobalt body */}
          <path
            d={HELLO_MAIN_PATH}
            stroke={`url(#tubeGrad-hello-${theme})`}
            strokeWidth="78"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Shifted upper inner cylindrical highlight for true 3D volume */}
          <path
            d={HELLO_MAIN_PATH}
            stroke={`url(#rimGrad-hello-${theme})`}
            strokeWidth="44"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-10 -12)"
            opacity="0.72"
          />

          {/* Tight royal-violet glossy core reflection */}
          <path
            d={HELLO_MAIN_PATH}
            stroke={pal.mid}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-14 -16)"
            opacity="0.58"
          />

          {/* Razor-sharp curved white studio specular highlight strips */}
          {HELLO_SPECULAR_SEGMENTS.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke={pal.spec}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
            />
          ))}

          {/* Crisp pinpoint starburst flares */}
          {HELLO_STARS.map(([x, y, r], i) => (
            <StarPin key={i} x={x} y={y} r={r} delay={i} />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none select-none w-full h-full flex items-center justify-center will-change-transform ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1160 620"
        className="w-[92%] max-w-[1120px] h-auto overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id={`tubeGrad-social-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pal.mid} />
            <stop offset="50%" stopColor={pal.base} />
            <stop offset="100%" stopColor={pal.shadow} />
          </linearGradient>
        </defs>

        {/* Bold glossy cobalt tube layer: SOCIAL / LINKS */}
        {SOCIAL_LINKS_PATHS.map((d, i) => (
          <g key={i}>
            <path d={d} stroke={pal.glow} strokeWidth="92" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={pal.shadow} strokeWidth="72" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={`url(#tubeGrad-social-${theme})`} strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={pal.rim} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" transform="translate(-8 -9)" opacity="0.58" />
            <path d={d} stroke={pal.spec} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(-14 -15)" opacity="0.72" />
          </g>
        ))}

        {SOCIAL_LINKS_STARS.map(([x, y, r], i) => (
          <StarPin key={i} x={x} y={y} r={r} delay={i} />
        ))}
      </svg>
    </div>
  );
}
