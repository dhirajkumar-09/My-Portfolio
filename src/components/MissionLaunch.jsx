import { ArrowDownRight, ChevronDown, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function MissionLaunch() {
  const { hero } = portfolioData;

  return (
    <section
      id="launch"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-20 flex-col justify-center overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* Smooth drifting cosmic nebula */}
      <div
        aria-hidden="true"
        className="animate-nebula-drift pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(44%_50%_at_16%_24%,rgba(121,43,255,0.28),transparent_72%),radial-gradient(44%_50%_at_78%_48%,rgba(25,191,255,0.22),transparent_72%),radial-gradient(36%_42%_at_50%_88%,rgba(214,91,255,0.16),transparent_72%)]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-8">
        {/* Left column: Editorial role eyebrow, cohesive headline typography & CTAs */}
        <div className="relative z-10 md:col-span-6 lg:col-span-7">
          <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/12 bg-[#0B0E24]/85 px-4 py-1.5 text-xs font-medium text-[#B8CCFF] shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#19BFFF] shadow-[0_0_8px_#19BFFF]"
            />
            {hero.roles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/30">
                    •
                  </span>
                )}
                <span>{role}</span>
              </span>
            ))}
          </div>

          <h1
            id="hero-heading"
            className="text-white"
          >
            <span className="font-display block text-xl font-semibold tracking-wide text-[#9FE7FF] sm:text-2xl">
              {hero.salute}
            </span>
            <span className="font-sans mt-2 block text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]">
              I&apos;m{' '}
              <span className="name-gradient inline-block pb-1">
                {hero.name}
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EDF2FF] sm:text-lg lg:text-[1.18rem]">
            {hero.tagline}
          </p>

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#A6B6E0]">
            {hero.detail}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="cta-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.03] active:scale-[0.98]"
            >
              {hero.primaryCta.label}
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={hero.secondaryCta.href}
              download="Dhiraj_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0D102C]/90 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_1px_0_0_rgba(255,255,255,0.12)_inset] transition hover:scale-[1.02] hover:border-[#19BFFF]/60 hover:bg-[#141944] active:scale-[0.98]"
            >
              <Download className="h-4 w-4 text-[#19BFFF]" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right column: Unclipped Planet, Space Station, Waving Astronaut ("Hi!") & Floating Symbols */}
        <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[430px] md:col-span-6 md:min-h-[480px] lg:col-span-5">
          {/* Floating code symbols */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
            {hero.floatingSymbols.map((item) => (
              <span
                key={item.symbol}
                style={{
                  left: item.x,
                  top: item.y,
                  animationDelay: `${item.delay}s`,
                }}
                className="animate-float-slow absolute z-30 rounded-xl border border-white/15 bg-[#080A20]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#7CE0FF]"
              >
                {item.symbol}
              </span>
            ))}
          </div>

          {/* Detailed Animated Orbital Satellite */}
          <div
            aria-hidden="true"
            className="animate-float-station absolute right-0 top-0 z-30 sm:right-2 sm:top-1"
          >
            <div className="relative h-[108px] w-[176px]">
              {/* Pulsing orbital telemetry signal ripples radiating from dish antenna */}
              <svg
                width="176"
                height="108"
                viewBox="0 0 176 108"
                fill="none"
                style={{ transformOrigin: '88px 18px' }}
                className="animate-signal-wave pointer-events-none absolute inset-0 overflow-visible"
              >
                <path
                  d="M 74 14 A 18 14 0 0 1 102 14"
                  stroke="#19BFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                width="176"
                height="108"
                viewBox="0 0 176 108"
                fill="none"
                style={{ transformOrigin: '88px 18px' }}
                className="animate-signal-wave-delay pointer-events-none absolute inset-0 overflow-visible"
              >
                <path
                  d="M 67 10 A 26 20 0 0 1 109 10"
                  stroke="#D65BFF"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>

              {/* Sweeping Parabolic High-Gain Dish on its own composited layer */}
              <svg
                width="176"
                height="108"
                viewBox="0 0 176 108"
                fill="none"
                style={{ transformOrigin: '88px 34px' }}
                className="animate-dish-sweep pointer-events-none absolute inset-0 overflow-visible"
              >
                <line x1="88" y1="34" x2="88" y2="25" stroke="#8E9BE0" strokeWidth="2" />
                <path
                  d="M 74 26 Q 88 18 102 26 Z"
                  fill="#172A57"
                  stroke="#19BFFF"
                  strokeWidth="1.4"
                />
                <line x1="88" y1="22" x2="88" y2="15" stroke="#D65BFF" strokeWidth="1.4" />
                <circle cx="88" cy="14" r="2.6" fill="#D65BFF" className="animate-beacon-pulse" />
              </svg>

              {/* Main Satellite Bus, Gold Foil Collar, Dual Articulated Solar Wings & LEDs */}
              <svg width="176" height="108" viewBox="0 0 176 108" fill="none" className="relative overflow-visible">
                {/* Subtle orbital glow behind bus */}
                <circle cx="88" cy="58" r="30" fill="#19BFFF" fillOpacity="0.08" />

                {/* Left Solar Array Wing (top + bottom coupled frame) */}
                <g>
                  <rect x="6" y="34" width="50" height="18" rx="3" fill="url(#solarCellGrad)" stroke="#19BFFF" strokeWidth="1.3" />
                  <rect x="6" y="58" width="50" height="18" rx="3" fill="url(#solarCellGrad)" stroke="#19BFFF" strokeWidth="1.3" />
                  {/* Solar panel grid dividers */}
                  <line x1="22" y1="34" x2="22" y2="52" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="39" y1="34" x2="39" y2="52" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="6" y1="43" x2="56" y2="43" stroke="#7CE0FF" strokeOpacity="0.28" />
                  <line x1="22" y1="58" x2="22" y2="76" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="39" y1="58" x2="39" y2="76" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="6" y1="67" x2="56" y2="67" stroke="#7CE0FF" strokeOpacity="0.28" />
                  {/* Moving light reflection across left wing */}
                  <g clipPath="url(#leftSolarClip)">
                    <g transform="skewX(-18)">
                      <rect x="28" y="32" width="12" height="48" fill="#FFFFFF" fillOpacity="0.2" className="animate-solar-glint" />
                    </g>
                  </g>
                </g>

                {/* Right Solar Array Wing */}
                <g>
                  <rect x="120" y="34" width="50" height="18" rx="3" fill="url(#solarCellGrad)" stroke="#19BFFF" strokeWidth="1.3" />
                  <rect x="120" y="58" width="50" height="18" rx="3" fill="url(#solarCellGrad)" stroke="#19BFFF" strokeWidth="1.3" />
                  <line x1="137" y1="34" x2="137" y2="52" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="154" y1="34" x2="154" y2="52" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="120" y1="43" x2="170" y2="43" stroke="#7CE0FF" strokeOpacity="0.28" />
                  <line x1="137" y1="58" x2="137" y2="76" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="154" y1="58" x2="154" y2="76" stroke="#7CE0FF" strokeOpacity="0.45" />
                  <line x1="120" y1="67" x2="170" y2="67" stroke="#7CE0FF" strokeOpacity="0.28" />
                  <g clipPath="url(#rightSolarClip)">
                    <g transform="skewX(-18)">
                      <rect x="142" y="32" width="12" height="48" fill="#FFFFFF" fillOpacity="0.2" className="animate-solar-glint" style={{ animationDelay: '0.6s' }} />
                    </g>
                  </g>
                </g>

                {/* Truss yoke & rotational joints */}
                <rect x="56" y="52" width="64" height="6" rx="2" fill="#6374B8" />
                <circle cx="58" cy="55" r="3" fill="#0A0E2A" stroke="#19BFFF" strokeWidth="1.2" />
                <circle cx="118" cy="55" r="3" fill="#0A0E2A" stroke="#19BFFF" strokeWidth="1.2" />

                {/* Main Spacecraft Core Bus */}
                <rect x="74" y="33" width="28" height="52" rx="9" fill="url(#stationBody)" stroke="#19BFFF" strokeWidth="1.5" />
                {/* Aerospace Gold Thermal Foil Band */}
                <rect x="75" y="64" width="26" height="9" rx="2" fill="url(#goldFoilGrad)" stroke="#FBBF24" strokeOpacity="0.65" strokeWidth="0.9" />
                {/* Central Optical Telemetry Viewport */}
                <circle cx="88" cy="49" r="7.5" fill="#050510" stroke="#19BFFF" strokeWidth="1.6" />
                <circle cx="88" cy="49" r="3.4" fill="#19BFFF" />
                <circle cx="86.5" cy="47.5" r="1.2" fill="#FFFFFF" />

                {/* Staggered Telemetry LEDs */}
                <circle cx="81" cy="79" r="1.8" fill="#10B981" className="animate-led-stagger" />
                <circle cx="88" cy="79" r="1.8" fill="#19BFFF" className="animate-led-stagger" style={{ animationDelay: '0.5s' }} />
                <circle cx="95" cy="79" r="1.8" fill="#D65BFF" className="animate-led-stagger" style={{ animationDelay: '1.0s' }} />

                {/* Bottom Docking Adapter & Pulsing Ion Attitude Thruster */}
                <path d="M82 85 L94 85 L91 91 L85 91 Z" fill="#4C5897" stroke="#8E9BE0" strokeWidth="1" />
                <ellipse cx="88" cy="96" rx="5.5" ry="3.2" fill="#19BFFF" fillOpacity="0.65" className="animate-thruster-pulse" />

                <defs>
                  <clipPath id="leftSolarClip">
                    <rect x="6" y="34" width="50" height="42" rx="3" />
                  </clipPath>
                  <clipPath id="rightSolarClip">
                    <rect x="120" y="34" width="50" height="42" rx="3" />
                  </clipPath>
                  <linearGradient id="solarCellGrad" x1="0" y1="34" x2="0" y2="76" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#13336D" />
                    <stop offset="0.5" stopColor="#0D224E" />
                    <stop offset="1" stopColor="#102C60" />
                  </linearGradient>
                  <linearGradient id="goldFoilGrad" x1="75" y1="64" x2="101" y2="73" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FDE68A" />
                    <stop offset="0.5" stopColor="#F59E0B" />
                    <stop offset="1" stopColor="#B45309" />
                  </linearGradient>
                  <linearGradient id="stationBody" x1="74" y1="33" x2="102" y2="85" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="0.55" stopColor="#BFC9F5" />
                    <stop offset="1" stopColor="#7C8AD1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Complete, Unclipped Planetary System */}
          <div
            aria-hidden="true"
            className="animate-float-planet relative flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px]"
          >
            <div className="animate-pulse-aura absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(121,43,255,0.44),rgba(25,191,255,0.24)_45%,transparent_72%)]" />

            {/* Counter-rotating outer satellite reticle */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              className="animate-planet-reverse-spin pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <circle
                cx="180"
                cy="180"
                r="164"
                stroke="#D65BFF"
                strokeOpacity="0.3"
                strokeWidth="1.1"
                strokeDasharray="3 10"
              />
              <circle cx="180" cy="16" r="4" fill="#19BFFF" />
              <circle cx="48" cy="276" r="3.2" fill="#FFFFFF" />
            </svg>

            {/* Back half of planetary rings */}
            <svg
              viewBox="0 0 380 380"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <g transform="translate(190, 190) rotate(-16)">
                <path
                  d="M -166 0 A 166 42 0 0 1 166 0"
                  stroke="url(#ringBackGrad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeOpacity="0.52"
                />
                <path
                  d="M -144 0 A 144 30 0 0 1 144 0"
                  stroke="#D65BFF"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                />
              </g>
              <defs>
                <linearGradient id="ringBackGrad" x1="24" y1="190" x2="356" y2="190" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#792BFF" />
                  <stop offset="0.5" stopColor="#19BFFF" />
                  <stop offset="1" stopColor="#D65BFF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Rotating planet sphere & inner reticle */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              className="animate-planet-spin relative z-10 h-full w-full overflow-visible"
            >
              <circle
                cx="180"
                cy="180"
                r="134"
                stroke="url(#orbitReticle)"
                strokeWidth="1.2"
                strokeDasharray="5 9"
              />
              <circle cx="180" cy="46" r="5" fill="#19BFFF" />
              <circle cx="294" cy="252" r="4" fill="#D65BFF" />
              <circle cx="180" cy="180" r="88" fill="url(#planetSphere)" stroke="#7BE2FF" strokeOpacity="0.58" strokeWidth="1.6" />
              <path
                d="M108 152 C146 132, 218 138, 254 160"
                stroke="#7BE2FF"
                strokeOpacity="0.42"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M102 192 C150 214, 218 202, 258 180"
                stroke="#D65BFF"
                strokeOpacity="0.4"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="146" cy="146" r="14" fill="#FFFFFF" fillOpacity="0.14" />
              <circle cx="212" cy="210" r="18" fill="#050510" fillOpacity="0.28" />
              <path
                d="M 180 92 A 88 88 0 0 1 180 268 A 56 88 0 0 0 180 92 Z"
                fill="#050510"
                fillOpacity="0.36"
              />
              <defs>
                <linearGradient id="orbitReticle" x1="46" y1="46" x2="314" y2="314" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#792BFF" stopOpacity="0.8" />
                  <stop offset="0.5" stopColor="#19BFFF" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#D65BFF" stopOpacity="0.6" />
                </linearGradient>
                <radialGradient
                  id="planetSphere"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(140 136) rotate(48) scale(158)"
                >
                  <stop stopColor="#7BE2FF" />
                  <stop offset="0.35" stopColor="#19BFFF" />
                  <stop offset="0.72" stopColor="#792BFF" />
                  <stop offset="1" stopColor="#090724" />
                </radialGradient>
              </defs>
            </svg>

            {/* Front half of planetary rings */}
            <svg
              viewBox="0 0 380 380"
              fill="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            >
              <g transform="translate(190, 190) rotate(-16)">
                <path
                  d="M -166 0 A 166 42 0 0 0 166 0"
                  stroke="url(#ringFrontGrad)"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <path
                  d="M -144 0 A 144 30 0 0 0 144 0"
                  stroke="#D65BFF"
                  strokeOpacity="0.62"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                />
              </g>
              <defs>
                <linearGradient id="ringFrontGrad" x1="24" y1="190" x2="356" y2="190" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#792BFF" stopOpacity="0.75" />
                  <stop offset="0.45" stopColor="#19BFFF" />
                  <stop offset="1" stopColor="#D65BFF" stopOpacity="0.92" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Waving Floating Astronaut saying "Hi!" */}
          <div
            aria-hidden="true"
            className="animate-float-astronaut absolute bottom-0 left-0 z-30 sm:bottom-3 sm:left-2"
          >
            {/* Floating "Hi!" greeting speech bubble */}
            <div className="animate-hi-bob absolute -right-4 -top-5 z-40 rounded-2xl rounded-bl-[4px] border border-[#19BFFF]/60 bg-[#0A0E2A]/95 px-3 py-1 font-sans text-xs font-bold tracking-wide text-white shadow-[0_0_20px_-4px_rgba(25,191,255,0.65)]">
              <span className="text-[#7CE0FF]">Hi!</span>
            </div>

            {/* Articulated Waving Right Arm on its own GPU-composited SVG layer pivoting cleanly at shoulder (72, 56) */}
            <svg
              width="132"
              height="136"
              viewBox="0 0 132 136"
              fill="none"
              style={{ transformOrigin: '72px 56px' }}
              className="animate-astronaut-wave pointer-events-none absolute inset-0 overflow-visible"
            >
              <path
                d="M72 56 Q90 48 98 28"
                stroke="#F4F7FF"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              {/* Wrist cuff */}
              <circle cx="96" cy="31" r="5.5" fill="#792BFF" />
              {/* Gloved waving hand */}
              <path
                d="M95 29 C93 20, 99 16, 104 20 C108 23, 106 31, 100 32 Z"
                fill="#FFFFFF"
                stroke="#19BFFF"
                strokeWidth="1.4"
              />
              {/* Motion wave arcs near hand */}
              <path
                d="M108 16 C112 20, 112 26, 108 30"
                stroke="#19BFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />
              <path
                d="M113 13 C118 19, 118 27, 113 33"
                stroke="#D65BFF"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
            </svg>

            <svg width="132" height="136" viewBox="0 0 132 136" fill="none" className="relative overflow-visible">
              {/* Tether cord */}
              <path
                d="M12 124 C22 108, 30 100, 39 88"
                stroke="#19BFFF"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Jetpack + pulsing cyan thruster mist */}
              <rect x="27" y="48" width="18" height="36" rx="7" fill="#5D24D6" stroke="#D65BFF" strokeOpacity="0.55" />
              <ellipse cx="36" cy="89" rx="6" ry="3.6" fill="#19BFFF" fillOpacity="0.55" className="animate-thruster-pulse" />

              {/* Left arm (relaxed) */}
              <path d="M40 58 Q25 66 22 76" stroke="#E8EEFF" strokeWidth="9.5" strokeLinecap="round" />
              <circle cx="21" cy="78" r="5" fill="#792BFF" stroke="#19BFFF" strokeWidth="1.2" />

              {/* Torso & chest telemetry */}
              <rect x="38" y="49" width="36" height="39" rx="14" fill="url(#suitBody)" stroke="#19BFFF" strokeWidth="1.6" />
              <rect x="46" y="59" width="19" height="12" rx="3.5" fill="#0B0F2E" stroke="#D65BFF" strokeWidth="1.2" />
              <circle cx="51.5" cy="65" r="1.8" fill="#19BFFF" />
              <circle cx="59" cy="65" r="1.8" fill="#D65BFF" />

              {/* Legs & boots */}
              <path d="M47 86 L43 108" stroke="#EEF3FF" strokeWidth="9.5" strokeLinecap="round" />
              <path d="M63 86 L72 106" stroke="#EEF3FF" strokeWidth="9.5" strokeLinecap="round" />
              <rect x="36" y="104" width="13" height="8.5" rx="4.2" fill="#792BFF" />
              <rect x="66" y="102" width="13" height="8.5" rx="4.2" fill="#792BFF" />

              {/* Helmet & reflective visor */}
              <circle cx="56" cy="31" r="20.5" fill="#F8FAFF" stroke="#19BFFF" strokeWidth="1.8" />
              <rect x="42" y="21" width="28" height="19" rx="9.5" fill="url(#visorGlow)" />
              <path d="M47 25.5 C51 23, 57 23, 61 25" stroke="#FFFFFF" strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="63" cy="31" r="1.6" fill="#FFFFFF" fillOpacity="0.6" />

              <defs>
                <linearGradient id="suitBody" x1="38" y1="49" x2="74" y2="88" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#CBD6FF" />
                </linearGradient>
                <linearGradient id="visorGlow" x1="42" y1="21" x2="70" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#19BFFF" />
                  <stop offset="0.52" stopColor="#1A134B" />
                  <stop offset="1" stopColor="#D65BFF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Animated scroll cue */}
      <div aria-hidden="true" className="mt-8 flex justify-center sm:mt-4">
        <a
          href="#explorer"
          tabIndex={-1}
          className="animate-scroll-cue inline-flex flex-col items-center gap-1 text-[#7CE0FF]/75 transition hover:text-[#19BFFF]"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
