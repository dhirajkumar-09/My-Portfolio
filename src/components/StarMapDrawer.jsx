import { ArrowUpRight, Compass, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const RADAR_COORDS = [
  { r: 0, angleDeg: 0 },
  { r: 16, angleDeg: -38 },
  { r: 24, angleDeg: 35 },
  { r: 32, angleDeg: 132 },
  { r: 40, angleDeg: -145 },
  { r: 48, angleDeg: 78 },
  { r: 56, angleDeg: -95 },
];

export default function StarMapDrawer({ isOpen, activeId, onClose, onSelectSector }) {
  if (!isOpen) return null;

  const sectors = portfolioData.navLinks;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Star Map sector navigation"
      id="star-map-drawer"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close Star Map"
        className="fixed inset-0 bg-[#050510]/70 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-white/15 bg-[#07091C]/95 p-6 shadow-[-20px_0_60px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#7CE0FF] uppercase">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Star Map
            </p>
            <h2 className="font-display mt-1 text-lg font-bold text-white">
              Explore the Sectors
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Star Map drawer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#C7D0EB] transition hover:border-[#19BFFF] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Live Interactive Mini Orbit Radar */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#050614] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#9FB2DF] uppercase">
            <span>Orbit Radar · Click a Planet</span>
            <span>Keys 1–7</span>
          </div>

          <svg viewBox="0 0 220 132" className="mx-auto h-32 w-full" aria-hidden="true">
            {[16, 24, 32, 40, 48, 56].map((ring) => (
              <ellipse
                key={ring}
                cx="110"
                cy="66"
                rx={ring * 1.65}
                ry={ring * 0.92}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.9"
                strokeDasharray="2 4"
              />
            ))}

            {sectors.map((sector, idx) => {
              const coord = RADAR_COORDS[idx] || { r: 20, angleDeg: idx * 50 };
              const rad = (coord.angleDeg * Math.PI) / 180;
              const px = 110 + coord.r * 1.65 * Math.cos(rad);
              const py = 66 + coord.r * 0.92 * Math.sin(rad);
              const isActive = sector.id === activeId;

              return (
                <g
                  key={sector.id}
                  onClick={() => onSelectSector(sector.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isActive && (
                    <circle
                      cx={px}
                      cy={py}
                      r={idx === 0 ? 12 : 9}
                      fill={sector.accent}
                      fillOpacity="0.24"
                      stroke={sector.accent}
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={px}
                    cy={py}
                    r={idx === 0 ? 7.5 : isActive ? 5.2 : 4.2}
                    fill={sector.accent}
                    stroke="#FFFFFF"
                    strokeOpacity={isActive ? 0.95 : 0.4}
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* 7 Sector Planet Rows */}
        <nav aria-label="Star Map sectors" className="mt-5 flex-1">
          <ul className="space-y-2">
            {sectors.map((sector, idx) => {
              const isActive = sector.id === activeId;

              return (
                <li key={sector.id}>
                  <a
                    href={`#${sector.id}`}
                    onClick={() => onSelectSector(sector.id)}
                    className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition ${
                      isActive
                        ? 'border-[#19BFFF]/60 bg-[#111742] shadow-[0_0_24px_-10px_rgba(25,191,255,0.65)]'
                        : 'border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-8 w-8 shrink-0 rounded-full border border-white/20 shadow-[inset_-3px_-4px_8px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: sector.planetBg,
                          boxShadow: isActive ? `0 0 16px -2px ${sector.accent}` : undefined,
                        }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#95A4D6]">
                            0{idx + 1}
                          </span>
                          <span className="font-display truncate text-xs font-bold text-white sm:text-sm">
                            {sector.label}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[#A4B2DC]">
                          {sector.subtitle}
                        </p>
                      </div>
                    </div>

                    {isActive ? (
                      <span className="shrink-0 rounded-full border border-[#19BFFF]/50 bg-[#19BFFF]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7CE0FF]">
                        OPEN
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 font-mono text-[11px] text-[#8E9DC9] group-hover:text-white">
                        <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px]">
                          {idx + 1}
                        </kbd>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="mt-5 border-t border-white/[0.08] pt-3 text-center font-mono text-[11px] text-[#9FB2DF]">
          Press keys <span className="text-[#7CE0FF]">1–7</span> to warp · <span className="text-[#7CE0FF]">M</span> for Star Map
        </p>
      </aside>
    </div>
  );
}
