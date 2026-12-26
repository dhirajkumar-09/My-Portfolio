import { useEffect, useRef, useState } from 'react';

export default function CosmicCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const fineQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      setEnabled(fineQuery.matches && !motionQuery.matches);
    };
    syncEnabled();

    fineQuery.addEventListener('change', syncEnabled);
    motionQuery.addEventListener('change', syncEnabled);
    return () => {
      fineQuery.removeEventListener('change', syncEnabled);
      motionQuery.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let interactive = false;
    let rafId = 0;

    const step = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;

      const ringScale = interactive ? 1.45 : 1;
      ring.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(step);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      const isTargetInteractive = Boolean(
        e.target?.closest?.('a, button, [role="button"], canvas')
      );
      if (isTargetInteractive !== interactive) {
        interactive = isTargetInteractive;
        ring.style.borderColor = interactive
          ? 'rgba(214, 91, 255, 0.78)'
          : 'rgba(25, 191, 255, 0.45)';
      }
      schedule();
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      <div
        ref={ringRef}
        style={{
          opacity: 0,
          borderColor: 'rgba(25, 191, 255, 0.45)',
          transition: 'opacity 0.2s ease, border-color 0.2s ease',
        }}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border shadow-[0_0_20px_-4px_rgba(25,191,255,0.4)]"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, transition: 'opacity 0.2s ease' }}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#7CE0FF]"
      />
    </div>
  );
}
