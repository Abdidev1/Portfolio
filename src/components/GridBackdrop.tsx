export function GridBackdrop({ showHalftones = true }: { showHalftones?: boolean }) {
  // Exact 3-column architectural hairline grid with + crosshairs matching hero.jpg & work1.jpg
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Vertical hairlines at 4.16%, 34.7%, 65.2%, 95.8% */}
      <div className="absolute top-0 bottom-0 left-[4.16%] w-px" style={{ background: 'var(--grid-line)' }} />
      <div className="absolute top-0 bottom-0 left-[34.72%] w-px" style={{ background: 'var(--grid-line)' }} />
      <div className="absolute top-0 bottom-0 left-[65.28%] w-px" style={{ background: 'var(--grid-line)' }} />
      <div className="absolute top-0 bottom-0 left-[95.84%] w-px" style={{ background: 'var(--grid-line)' }} />

      {/* Horizontal guide hairlines */}
      {[33.3, 66.6].map((pct) => (
        <div
          key={pct}
          className="absolute left-0 right-0 h-px"
          style={{ top: `${pct}%`, background: 'var(--grid-line)' }}
        />
      ))}

      {/* Crisp + crosshair markers at intersections */}
      {[4.16, 34.72, 65.28, 95.84].map((x) =>
        [33.3, 66.6].map((y) => (
          <div
            key={`${x}-${y}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[13px] h-[13px]"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: 'var(--grid-cross)' }} />
            <span className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2" style={{ background: 'var(--grid-cross)' }} />
          </div>
        ))
      )}

      {/* Subtle ambient halftone dot patches */}
      {showHalftones && (
        <>
          <div
            className="halftone-patch absolute left-[22%] top-[18%] w-16 h-24 rotate-[18deg] opacity-15"
            style={{ color: '#f87171', borderRadius: '20px' }}
          />
          <div
            className="halftone-patch absolute left-[46%] top-[42%] w-20 h-20 rounded-full opacity-15"
            style={{ color: '#fbbf24' }}
          />
          <div
            className="halftone-patch absolute left-[72%] top-[24%] w-24 h-16 -rotate-[12deg] opacity-10"
            style={{ color: '#94a3b8', borderRadius: '14px' }}
          />
          <div
            className="halftone-patch absolute left-[10%] top-[74%] w-14 h-20 rotate-[12deg] opacity-15"
            style={{ color: '#93c5fd', borderRadius: '12px' }}
          />
        </>
      )}
    </div>
  );
}
