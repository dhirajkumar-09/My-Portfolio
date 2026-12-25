import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GitPullRequest,
  Globe,
  Pause,
  Play,
  Puzzle,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolio';

const WAYPOINT_ICONS = {
  'java-dsa': Code2,
  'problem-solving': Puzzle,
  'web-dev': Globe,
  'open-source': GitPullRequest,
  sde: Rocket,
};

const ROUTE_SEGMENTS = [
  'M 22.4 76 C 33.6 68, 40 55, 51.2 55',
  'M 51.2 55 C 62.4 55, 68.8 61, 80 61',
  'M 80 61 C 91.2 61, 97.6 42, 108.8 35',
  'M 108.8 35 C 120 28, 124.8 21, 134.4 21',
];

const FULL_TRAJECTORY =
  'M 22.4 76 C 33.6 68, 40 55, 51.2 55 C 62.4 55, 68.8 61, 80 61 C 91.2 61, 97.6 42, 108.8 35 C 120 28, 124.8 21, 134.4 21';

const CHART_STARS = [
  { x: 16, y: 20, r: 0.55, delay: '0s' },
  { x: 38, y: 14, r: 0.42, delay: '0.7s' },
  { x: 64, y: 26, r: 0.5, delay: '1.2s' },
  { x: 90, y: 16, r: 0.56, delay: '0.4s' },
  { x: 120, y: 12, r: 0.46, delay: '1.6s' },
  { x: 147, y: 38, r: 0.52, delay: '0.9s' },
  { x: 141, y: 74, r: 0.45, delay: '1.9s' },
  { x: 102, y: 80, r: 0.54, delay: '0.3s' },
  { x: 61, y: 82, r: 0.44, delay: '1.4s' },
  { x: 29, y: 44, r: 0.48, delay: '0.8s' },
  { x: 125, y: 60, r: 0.4, delay: '1.1s' },
  { x: 83, y: 40, r: 0.42, delay: '1.7s' },
];

export default function DestinationsSection() {
  const shouldReduceMotion = useReducedMotion();
  const { destinations } = portfolioData;
  const nodes = destinations.nodes;

  const [selectedId, setSelectedId] = useState(nodes[0].id);
  const [autoCruise, setAutoCruise] = useState(true);
  const [isPausedByUser, setIsPausedByUser] = useState(false);

  const activeIndex = Math.max(
    0,
    nodes.findIndex((node) => node.id === selectedId)
  );
  const activeNode = nodes[activeIndex];
  const ActiveIcon = WAYPOINT_ICONS[activeNode.id] || Sparkles;

  useEffect(() => {
    if (shouldReduceMotion || !autoCruise || isPausedByUser) return undefined;
    const timer = window.setInterval(() => {
      setSelectedId((prevId) => {
        const idx = nodes.findIndex((n) => n.id === prevId);
        return nodes[(idx + 1) % nodes.length].id;
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoCruise, isPausedByUser, nodes, shouldReduceMotion]);

  const handleSelectWaypoint = (id, stopAuto = true) => {
    setSelectedId(id);
    if (stopAuto) {
      setAutoCruise(false);
    }
  };

  const handleStep = (delta) => {
    const nextIdx = (activeIndex + delta + nodes.length) % nodes.length;
    handleSelectWaypoint(nodes[nextIdx].id, true);
  };

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title={destinations.title} headingId="destinations-heading" />

        {/* Desktop & Tablet Animated Star-Chart + Waypoint Dock */}
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onMouseEnter={() => setIsPausedByUser(true)}
          onMouseLeave={() => setIsPausedByUser(false)}
          className="studio-panel hidden overflow-hidden rounded-2xl md:grid md:grid-cols-1 lg:grid-cols-12"
        >
          {/* Left / Main Interactive Orbital Ascent Map */}
          <div className="relative h-[370px] overflow-hidden border-b border-white/[0.08] bg-[#050614] lg:col-span-8 lg:h-[420px] lg:border-b-0 lg:border-r">
            {/* Ambient Summit & Launch Nebula Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_14%_78%,rgba(121,43,255,0.2),transparent_70%),radial-gradient(45%_55%_at_84%_22%,rgba(214,91,255,0.22),transparent_70%),radial-gradient(40%_45%_at_50%_55%,rgba(25,191,255,0.12),transparent_72%)]"
            />

            {/* Top-left Flight Telemetry Chip */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-[#090C22]/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#9BB0EA]">
              <Compass className="h-3.5 w-3.5 text-[#19BFFF]" aria-hidden="true" />
              <span>ORBITAL TRAJECTORY</span>
            </div>

            <svg
              viewBox="0 0 160 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              {/* Twinkling Navigation Stars */}
              {CHART_STARS.map((star, idx) => (
                <circle
                  key={`${star.x}-${star.y}`}
                  cx={star.x}
                  cy={star.y}
                  r={star.r}
                  fill={idx % 2 === 0 ? '#7CE0FF' : '#FFFFFF'}
                  className={shouldReduceMotion ? '' : 'animate-star-twinkle'}
                  style={{ animationDelay: star.delay }}
                />
              ))}

              {/* Polar Celestial Arcs centered at Summit (134.4, 21) */}
              <circle
                cx="134.4"
                cy="21"
                r="14"
                stroke="rgba(214, 91, 255, 0.25)"
                strokeWidth="0.32"
                strokeDasharray="1.4 1.6"
                fill="none"
              />
              <circle
                cx="134.4"
                cy="21"
                r="26"
                stroke="rgba(25, 191, 255, 0.16)"
                strokeWidth="0.28"
                fill="none"
              />
              <circle
                cx="22.4"
                cy="76"
                r="20"
                stroke="rgba(121, 43, 255, 0.18)"
                strokeWidth="0.28"
                strokeDasharray="1.4 1.8"
                fill="none"
              />

              {/* Base Dashed Reference Trajectory */}
              <path
                d={FULL_TRAJECTORY}
                fill="none"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="0.6"
                strokeDasharray="1.4 1.6"
              />

              {/* Illuminated Flight Segments up to Active Waypoint */}
              {ROUTE_SEGMENTS.map((segPath, segIdx) => {
                const isLit = segIdx < activeIndex;
                return (
                  <m.path
                    key={segPath}
                    d={segPath}
                    fill="none"
                    stroke="url(#destRouteGrad)"
                    strokeWidth={isLit ? '1.15' : '0.5'}
                    strokeLinecap="round"
                    initial={false}
                    animate={{
                      opacity: isLit ? 1 : 0.25,
                      pathLength: isLit ? 1 : 0.99,
                    }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                );
              })}

              {/* Self-Drawing Flight Path Reveal on Scroll */}
              <m.path
                d={FULL_TRAJECTORY}
                fill="none"
                stroke="url(#destRouteGrad)"
                strokeOpacity="0.35"
                strokeWidth="2.1"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />

              {/* Continuous Cruising Spacecraft Beacon Along Full Trajectory */}
              {!shouldReduceMotion && (
                <g>
                  <circle r="1.7" fill="#19BFFF" fillOpacity="0.45">
                    <animateMotion dur="6.5s" repeatCount="indefinite" path={FULL_TRAJECTORY} />
                  </circle>
                  <circle r="1.05" fill="#FFFFFF">
                    <animateMotion dur="6.5s" repeatCount="indefinite" path={FULL_TRAJECTORY} />
                  </circle>
                </g>
              )}

              <defs>
                <linearGradient id="destRouteGrad" x1="22.4" y1="76" x2="134.4" y2="21" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#792BFF" />
                  <stop offset="0.5" stopColor="#19BFFF" />
                  <stop offset="1" stopColor="#D65BFF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Spring-Animated Magnetic Locking Reticle that glides between waypoints */}
            <m.div
              aria-hidden="true"
              initial={false}
              animate={{ left: `${activeNode.x}%`, top: `${activeNode.y}%` }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 170, damping: 20 }
              }
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <div
                className={`h-20 w-20 rounded-full border border-dashed ${
                  shouldReduceMotion ? '' : 'animate-planet-spin'
                }`}
                style={{ borderColor: `${activeNode.accent}99` }}
              />
            </m.div>

            {/* 5 Interactive Orbital Waypoint Buttons */}
            {nodes.map((node, index) => {
              const isSelected = node.id === selectedId;
              const isReached = index <= activeIndex;
              const isSummit = index === nodes.length - 1;
              const NodeIcon = WAYPOINT_ICONS[node.id] || Sparkles;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectWaypoint(node.id, true)}
                  onFocus={() => handleSelectWaypoint(node.id, false)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  aria-pressed={isSelected}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 text-center focus:outline-none"
                >
                  <span
                    className={`relative mx-auto flex items-center justify-center rounded-full border transition-all duration-300 ${
                      isSummit ? 'h-14 w-14' : 'h-12 w-12'
                    } ${
                      isSelected
                        ? 'scale-110 border-white bg-[#13194A] shadow-[0_0_28px_rgba(25,191,255,0.85)]'
                        : isReached
                          ? 'border-[#19BFFF]/60 bg-[#0D133A] group-hover:scale-105 group-hover:border-white'
                          : 'border-white/25 bg-[#0A0D28]/95 group-hover:scale-105 group-hover:border-[#19BFFF]'
                    }`}
                  >
                    {!shouldReduceMotion && isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-2 animate-ping rounded-full opacity-30"
                        style={{ backgroundColor: node.accent }}
                      />
                    )}
                    <NodeIcon
                      className={`${isSummit ? 'h-5 w-5' : 'h-4.5 w-4.5'} relative transition-transform duration-300 group-hover:scale-110`}
                      style={{ color: isSelected ? '#FFFFFF' : node.accent }}
                      aria-hidden="true"
                    />
                  </span>

                  <span
                    className={`absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide transition-all ${
                      isSelected
                        ? 'border-[#19BFFF]/75 bg-[#101640] text-white shadow-[0_0_16px_-4px_rgba(25,191,255,0.55)]'
                        : 'border-white/15 bg-[#06071A]/95 text-[#C7D0EB] group-hover:border-white/30 group-hover:text-white'
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[10px]" style={{ color: node.accent }}>
                      0{index + 1}
                    </span>
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Waypoint Telemetry Inspector Dock */}
          <div className="flex flex-col justify-between bg-[#07091B]/95 p-6 lg:col-span-4">
            <div>
              {/* Header & Controls */}
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#7CE0FF] uppercase">
                  Waypoint 0{activeIndex + 1} / 0{nodes.length}
                </span>

                <div className="flex items-center gap-1.5">
                  {!shouldReduceMotion && (
                    <button
                      type="button"
                      onClick={() => setAutoCruise((v) => !v)}
                      aria-label={autoCruise ? 'Pause trajectory loop' : 'Play trajectory loop'}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 font-mono text-[11px] text-[#C7D0EB] transition hover:border-[#19BFFF]/60 hover:text-white"
                    >
                      {autoCruise ? (
                        <>
                          <Pause className="h-3 w-3 text-[#19BFFF]" aria-hidden="true" />
                          Orbit
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 text-[#19BFFF]" aria-hidden="true" />
                          Orbit
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous destination"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#C7D0EB] transition hover:border-[#19BFFF]/60 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next destination"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#C7D0EB] transition hover:border-[#19BFFF]/60 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Animated Active Waypoint Spotlight */}
              <div className="mt-5 min-h-[104px]">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeNode.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#090D27]"
                        style={{
                          color: activeNode.accent,
                          boxShadow: `0 0 20px -6px ${activeNode.accent}`,
                        }}
                      >
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-[#95A4D6] uppercase">
                          {activeIndex === nodes.length - 1 ? 'Final Target Orbit' : `Flight Leg 0${activeIndex + 1}`}
                        </p>
                        <h3 className="font-display mt-0.5 text-lg font-bold text-white">
                          {activeNode.label}
                        </h3>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive 5-Leg Flight Selector */}
            <ol className="mt-5 space-y-1.5">
              {nodes.map((node, idx) => {
                const isSelected = node.id === selectedId;
                const isPassed = idx <= activeIndex;

                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectWaypoint(node.id, true)}
                      className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition ${
                        isSelected
                          ? 'border border-[#19BFFF]/45 bg-[#19BFFF]/12 text-white'
                          : 'border border-transparent text-[#B8C0E0] hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{
                            backgroundColor: isPassed ? node.accent : 'rgba(255,255,255,0.22)',
                            boxShadow: isSelected ? `0 0 10px ${node.accent}` : 'none',
                          }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold sm:text-sm">
                          {node.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[#A0ACDA]">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </m.div>

        {/* Mobile Interactive Trajectory Rail (360px+) */}
        <div className="studio-panel rounded-2xl p-5 md:hidden">
          <div className="relative pl-5">
            {/* Background Vertical Track + Illuminated Flight Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[18px] top-4 w-[2px] rounded-full bg-white/10"
            />
            <m.div
              aria-hidden="true"
              initial={false}
              animate={{ height: `${(activeIndex / (nodes.length - 1)) * 84}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="absolute left-[18px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#792BFF] via-[#19BFFF] to-[#D65BFF]"
            />

            <ol className="space-y-3">
              {nodes.map((node, index) => {
                const isSelected = node.id === selectedId;
                const Icon = WAYPOINT_ICONS[node.id] || Sparkles;

                return (
                  <m.li
                    key={node.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectWaypoint(node.id, true)}
                      className={`relative flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition ${
                        isSelected
                          ? 'border-[#19BFFF]/60 bg-[#10153C] shadow-[0_0_24px_-8px_rgba(25,191,255,0.55)]'
                          : 'border-white/[0.08] bg-[#07091B]/90 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                            isSelected
                              ? 'border-white bg-[#151D52]'
                              : 'border-white/20 bg-[#0A0D28]'
                          }`}
                          style={{ color: isSelected ? '#FFFFFF' : node.accent }}
                        >
                          {!shouldReduceMotion && isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute -inset-1 animate-ping rounded-full opacity-35"
                              style={{ backgroundColor: node.accent }}
                            />
                          )}
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-mono text-[10px] tracking-wider text-[#95A4D6] uppercase">
                            0{index + 1}
                          </span>
                          <h3 className="font-display text-sm font-bold text-white">
                            {node.label}
                          </h3>
                        </div>
                      </div>

                      <Sparkles
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isSelected ? 'scale-110' : 'opacity-60'
                        }`}
                        style={{ color: node.accent }}
                        aria-hidden="true"
                      />
                    </button>
                  </m.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
