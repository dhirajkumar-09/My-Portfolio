import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function FlightPathProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const activeProgress = shouldReduceMotion ? scrollYProgress : smoothProgress;
  const shipTop = useTransform(activeProgress, [0, 1], ['0%', '92%']);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-0.5 bg-white/5 lg:hidden"
      >
        <m.div
          className="h-full origin-left bg-gradient-to-r from-[#792BFF] via-[#19BFFF] to-[#D65BFF]"
          style={{ scaleX: activeProgress }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden h-72 w-9 -translate-y-1/2 lg:flex lg:justify-center"
      >
        <svg
          width="36"
          height="288"
          viewBox="0 0 36 288"
          fill="none"
          className="h-full w-full"
        >
          <path
            d="M18 10 C8 70, 28 130, 18 180 C10 225, 24 255, 18 278"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <m.path
            d="M18 10 C8 70, 28 130, 18 180 C10 225, 24 255, 18 278"
            stroke="url(#flightGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: activeProgress }}
          />
          <defs>
            <linearGradient id="flightGrad" x1="18" y1="10" x2="18" y2="278" gradientUnits="userSpaceOnUse">
              <stop stopColor="#792BFF" />
              <stop offset="0.5" stopColor="#19BFFF" />
              <stop offset="1" stopColor="#D65BFF" />
            </linearGradient>
          </defs>
        </svg>

        <m.div
          style={{ top: shipTop }}
          className="absolute left-1/2 -translate-x-1/2 drop-shadow-[0_0_10px_rgba(25,191,255,0.9)]"
        >
          <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
            <path d="M12 2 L9 14 L15 14 Z" fill="url(#shipTrail)" />
            <path
              d="M12 27 L6.5 16 L12 18.5 L17.5 16 L12 27 Z"
              fill="#FFFFFF"
              stroke="#19BFFF"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="21" r="1.8" fill="#D65BFF" />
            <defs>
              <linearGradient id="shipTrail" x1="12" y1="2" x2="12" y2="14" gradientUnits="userSpaceOnUse">
                <stop stopColor="#792BFF" stopOpacity="0" />
                <stop offset="1" stopColor="#19BFFF" stopOpacity="0.85" />
              </linearGradient>
            </defs>
          </svg>
        </m.div>
      </div>
    </>
  );
}
