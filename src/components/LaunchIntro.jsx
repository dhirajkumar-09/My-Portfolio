import { useCallback, useEffect, useState } from 'react';

export default function LaunchIntro({ onComplete }) {
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isExiting, setIsExiting] = useState(false);

  const dismiss = useCallback(() => {
    setIsExiting(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return undefined;
    }

    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 1650);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismiss, onComplete, reducedMotion]);

  useEffect(() => {
    if (!isExiting) return undefined;
    const exitTimer = window.setTimeout(() => {
      onComplete();
    }, 240);
    return () => window.clearTimeout(exitTimer);
  }, [isExiting, onComplete]);

  if (reducedMotion) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome and portfolio launch intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050510] px-4 transition-opacity duration-200 ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(121,43,255,0.28),transparent_56%),radial-gradient(circle_at_50%_32%,rgba(25,191,255,0.2),transparent_48%)]"
      />

      {/* Expanding orbital welcome pulse */}
      <div
        aria-hidden="true"
        className="animate-intro-ring pointer-events-none absolute h-72 w-72 rounded-full border border-[#19BFFF]/25 sm:h-96 sm:w-96"
      />

      <button
        type="button"
        onClick={dismiss}
        className="absolute right-5 top-5 z-20 rounded-full border border-[#19BFFF]/45 bg-[#0C0E24]/90 px-4 py-2 text-xs font-medium tracking-wide text-white transition hover:border-[#19BFFF] hover:bg-[#19BFFF]/15"
      >
        Skip Intro
      </button>

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        {/* Ascending Rocket */}
        <div className="animate-rocket-ascend relative flex flex-col items-center">
          <svg
            width="86"
            height="124"
            viewBox="0 0 92 136"
            fill="none"
            aria-hidden="true"
          >
            <path d="M46 92 C37 104, 41 124, 46 135 C51 124, 55 104, 46 92 Z" fill="url(#rocketFlame)" />
            <path d="M30 68 L16 88 L33 84 Z" fill="#792BFF" />
            <path d="M62 68 L76 88 L59 84 Z" fill="#D65BFF" />
            <path
              d="M46 10 C32 28, 28 54, 32 84 L60 84 C64 54, 60 28, 46 10 Z"
              fill="#F6F8FF"
              stroke="#19BFFF"
              strokeWidth="2"
            />
            <path d="M46 10 C39 20, 36 28, 35 34 L57 34 C56 28, 53 20, 46 10 Z" fill="#792BFF" />
            <circle cx="46" cy="52" r="8" fill="#050510" stroke="#19BFFF" strokeWidth="2.5" />
            <circle cx="44" cy="50" r="2.2" fill="#19BFFF" />
            <defs>
              <linearGradient id="rocketFlame" x1="46" y1="92" x2="46" y2="135" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" />
                <stop offset="0.35" stopColor="#19BFFF" />
                <stop offset="0.75" stopColor="#D65BFF" />
                <stop offset="1" stopColor="#792BFF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Warm English-script Namaste & Welcome Visitor Greeting */}
        <div className="animate-welcome-rise mt-1 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0E2A]/90 px-4 py-1 text-xs font-medium text-[#D7E4FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#19BFFF] shadow-[0_0_8px_#19BFFF]" />
            <span>Glad you&apos;re here</span>
          </div>

          <h2 className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="font-sans font-extrabold text-[#7CE0FF]">
              Namaste
            </span>
            <span className="text-[#D65BFF]" aria-hidden="true">·</span>
            <span className="name-gradient font-sans font-extrabold">
              Welcome!
            </span>
          </h2>

          <p className="font-display mt-3 text-[11px] tracking-[0.26em] text-[#9EB2E8] uppercase">
            Launching Portfolio
          </p>
        </div>
      </div>
    </div>
  );
}
