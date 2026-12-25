import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import StarfieldCanvas from './components/StarfieldCanvas';
import LaunchIntro from './components/LaunchIntro';
import Navbar from './components/Navbar';
import MissionLaunch from './components/MissionLaunch';

const loadAnimatedSections = () => import('./components/AnimatedSections');
const AnimatedSections = lazy(loadAnimatedSections);

function SectionsFallback() {
  return (
    <div aria-hidden="true">
      <div id="explorer" className="min-h-[360px]" />
      <div id="equipment" className="min-h-[360px]" />
      <div id="missions" className="min-h-[360px]" />
      <div id="community" className="min-h-[360px]" />
      <div id="destinations" className="min-h-[360px]" />
      <div id="mission-control" className="min-h-[360px]" />
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    let prefetched = false;
    const prefetch = () => {
      if (prefetched) return;
      prefetched = true;
      loadAnimatedSections();
    };
    window.addEventListener('scroll', prefetch, { once: true, passive: true });
    window.addEventListener('pointerdown', prefetch, { once: true, passive: true });
    const timer = window.setTimeout(prefetch, 1600);
    return () => {
      window.removeEventListener('scroll', prefetch);
      window.removeEventListener('pointerdown', prefetch);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050510] text-white nebula-backdrop">
      <StarfieldCanvas />

      {showIntro && <LaunchIntro onComplete={handleIntroComplete} />}

      <Navbar />

      <main id="main-content" className="relative z-10">
        <MissionLaunch />
        <Suspense fallback={<SectionsFallback />}>
          <AnimatedSections />
        </Suspense>
      </main>
    </div>
  );
}
