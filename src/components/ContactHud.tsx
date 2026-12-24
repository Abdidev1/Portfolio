import { useEffect, useState } from 'react';
import type { ThemeId } from '../types';
import { soundEngine } from '../utils/audio';

interface ContactHudProps {
  theme: ThemeId;
  onCycleTheme: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onResetTop: () => void;
}

const SPINNER = ['/', '-', '\\', '|'];

export function ContactHud({
  theme,
  onCycleTheme,
  soundOn,
  onToggleSound,
  onResetTop,
}: ContactHudProps) {
  const [spinIdx, setSpinIdx] = useState(0);

  // ASCII spinner for SOUND[/], SOUND[\], SOUND[|], SOUND[-]
  useEffect(() => {
    const id = window.setInterval(() => {
      setSpinIdx((i) => (i + 1) % SPINNER.length);
    }, soundOn ? 240 : 1200);
    return () => window.clearInterval(id);
  }, [soundOn]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-4 px-[4.16%] py-6 pointer-events-none select-none"
      style={{ color: 'var(--hud-fg)' }}
    >
      <button
        type="button"
        onClick={() => {
          soundEngine.playTick(700, 0.04);
          onResetTop();
        }}
        className="font-display font-black uppercase tracking-tight text-sm sm:text-[15px] whitespace-nowrap shrink-0 pointer-events-auto cursor-pointer hover:opacity-75 transition-opacity mix-blend-difference text-white"
      >
        ABDULLAH MOHSIN
      </button>

      <nav className="flex items-center gap-4 sm:gap-7 font-gelasio font-medium text-[12px] sm:text-[14px] tracking-wider pointer-events-auto mix-blend-difference text-white">
        <a
          href="#work"
          onClick={() => soundEngine.playTick(620, 0.04)}
          className="whitespace-nowrap shrink-0 hover:underline underline-offset-4"
        >
          WORK
        </a>
        <a
          href="#contact"
          onClick={() => soundEngine.playTick(620, 0.04)}
          className="whitespace-nowrap shrink-0 hover:underline underline-offset-4"
        >
          CONTACT
        </a>
        <button
          type="button"
          onClick={onCycleTheme}
          className="whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4"
          aria-label="Cycle color theme"
        >
          THEME[{theme}]
        </button>
        <button
          type="button"
          onClick={onToggleSound}
          className="whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4"
          aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
        >
          SOUND[{soundOn ? SPINNER[spinIdx] : ' '}]
        </button>
      </nav>
    </header>
  );
}
