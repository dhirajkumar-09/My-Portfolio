import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';

const ORBIT_RADII = [94, 114, 134, 152, 169, 184];
const BASE_ANGLES = [0.4, 1.85, 3.1, 4.35, 5.45, 1.05];
const ANGULAR_SPEEDS = [0.42, 0.31, 0.24, 0.19, 0.15, 0.12];
const PLANET_RADII = [5.2, 5.8, 6.4, 5.4, 6.0, 5.5];

export default function SolarOrbitSystem() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const hoveredIdxRef = useRef(-1);
  const [hoveredSector, setHoveredSector] = useState(null);

  const sectors = portfolioData.navLinks.slice(1); // Explorer -> Mission Control

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReduced = motionQuery.matches;
    let isVisible = true;
    let isHiddenTab = document.hidden;
    let introActive = Boolean(
      document.querySelector('[role="dialog"][aria-label*="launch intro" i]')
    );
    let rafId = 0;
    let elapsed = 0;
    let lastTs = 0;

    // Group asteroids into 3 hue buckets for single-pass fillRect batching
    const asteroidCount = window.innerWidth < 640 ? 64 : 110;
    const asteroidBuckets = ['124, 224, 255', '214, 91, 255', '255, 255, 255'];
    const asteroids = Array.from({ length: asteroidCount }, (_, i) => {
      const seed = (i * 137.508) % 360;
      return {
        angle: (seed * Math.PI) / 180,
        radius: 124 + ((i * 29) % 19) - 9,
        speed: 0.045 + ((i * 13) % 10) * 0.004,
        size: i % 5 === 0 ? 1.7 : 1.15,
        bucket: i % 3,
      };
    });

    const tiltRad = -0.22;
    const cosTilt = Math.cos(tiltRad);
    const sinTilt = Math.sin(tiltRad);
    const flatness = 0.42;

    let logicalSize = 380;
    let scaleRatio = 1;
    let planetPositions = [];

    // Offscreen sprite caches rebuilt only on resize
    let coreSprite = null;
    let backRingSprite = null;
    let frontRingSprite = null;
    let planetSprites = [];

    const createOffscreen = (w, h, dpr) => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.round(w * dpr));
      off.height = Math.max(1, Math.round(h * dpr));
      const octx = off.getContext('2d');
      octx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { off, octx };
    };

    const rebuildSprites = (dpr) => {
      const coreR = 56 * scaleRatio;
      const coreBox = Math.ceil(coreR * 4.6);
      const halfBox = coreBox / 2;
      const { off: cCanvas, octx: cCtx } = createOffscreen(coreBox, coreBox, dpr);
      if (cCtx) {
        const halo = cCtx.createRadialGradient(
          halfBox,
          halfBox,
          coreR * 0.35,
          halfBox,
          halfBox,
          coreR * 2.15
        );
        halo.addColorStop(0, 'rgba(25, 191, 255, 0.38)');
        halo.addColorStop(0.45, 'rgba(121, 43, 255, 0.22)');
        halo.addColorStop(1, 'rgba(5, 5, 16, 0)');
        cCtx.fillStyle = halo;
        cCtx.beginPath();
        cCtx.arc(halfBox, halfBox, coreR * 2.15, 0, Math.PI * 2);
        cCtx.fill();

        const sphereGrad = cCtx.createRadialGradient(
          halfBox - coreR * 0.36,
          halfBox - coreR * 0.36,
          coreR * 0.08,
          halfBox,
          halfBox,
          coreR
        );
        sphereGrad.addColorStop(0, '#DDF9FF');
        sphereGrad.addColorStop(0.28, '#19BFFF');
        sphereGrad.addColorStop(0.72, '#792BFF');
        sphereGrad.addColorStop(1, '#090624');
        cCtx.fillStyle = sphereGrad;
        cCtx.beginPath();
        cCtx.arc(halfBox, halfBox, coreR, 0, Math.PI * 2);
        cCtx.fill();

        cCtx.save();
        cCtx.beginPath();
        cCtx.arc(halfBox, halfBox, coreR, 0, Math.PI * 2);
        cCtx.clip();

        cCtx.strokeStyle = 'rgba(148, 240, 255, 0.42)';
        cCtx.lineWidth = Math.max(2, 3.6 * scaleRatio);
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(halfBox - coreR * 0.85, halfBox - coreR * 0.24);
        cCtx.bezierCurveTo(
          halfBox - coreR * 0.2,
          halfBox - coreR * 0.56,
          halfBox + coreR * 0.45,
          halfBox - coreR * 0.42,
          halfBox + coreR * 0.86,
          halfBox - coreR * 0.14
        );
        cCtx.stroke();

        cCtx.strokeStyle = 'rgba(214, 91, 255, 0.38)';
        cCtx.lineWidth = Math.max(2.5, 4.4 * scaleRatio);
        cCtx.beginPath();
        cCtx.moveTo(halfBox - coreR * 0.88, halfBox + coreR * 0.18);
        cCtx.bezierCurveTo(
          halfBox - coreR * 0.22,
          halfBox + coreR * 0.48,
          halfBox + coreR * 0.48,
          halfBox + coreR * 0.34,
          halfBox + coreR * 0.88,
          halfBox + coreR * 0.06
        );
        cCtx.stroke();

        cCtx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        cCtx.beginPath();
        cCtx.arc(halfBox - coreR * 0.34, halfBox - coreR * 0.32, coreR * 0.16, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.restore();

        cCtx.strokeStyle = 'rgba(123, 226, 255, 0.55)';
        cCtx.lineWidth = 1.2;
        cCtx.beginPath();
        cCtx.arc(halfBox, halfBox, coreR, 0, Math.PI * 2);
        cCtx.stroke();
      }
      coreSprite = { canvas: cCanvas, size: coreBox };

      const makeRingSprite = (front) => {
        const box = logicalSize;
        const { off: rCanvas, octx: rCtx } = createOffscreen(box, box, dpr);
        if (rCtx) {
          const rx = 78 * scaleRatio;
          const ry = 21 * scaleRatio;
          rCtx.save();
          rCtx.translate(box / 2, box / 2);
          rCtx.rotate(tiltRad);
          rCtx.beginPath();
          rCtx.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
          const grad = rCtx.createLinearGradient(-rx, 0, rx, 0);
          grad.addColorStop(0, 'rgba(121, 43, 255, 0.72)');
          grad.addColorStop(0.5, 'rgba(25, 191, 255, 0.92)');
          grad.addColorStop(1, 'rgba(214, 91, 255, 0.85)');
          rCtx.strokeStyle = grad;
          rCtx.lineWidth = Math.max(1.8, 2.8 * scaleRatio);
          rCtx.globalAlpha = front ? 0.95 : 0.42;
          rCtx.stroke();
          rCtx.restore();
        }
        return rCanvas;
      };
      backRingSprite = makeRingSprite(false);
      frontRingSprite = makeRingSprite(true);

      planetSprites = sectors.map((sector, idx) => {
        const r = PLANET_RADII[idx] * scaleRatio;
        const pad = Math.ceil(r * 2.8);
        const box = pad * 2;
        const { off: pCanvas, octx: pCtx } = createOffscreen(box, box, dpr);
        if (pCtx) {
          const glow = pCtx.createRadialGradient(pad, pad, r * 0.2, pad, pad, r * 2.5);
          glow.addColorStop(0, `${sector.accent}99`);
          glow.addColorStop(1, 'rgba(5, 5, 16, 0)');
          pCtx.fillStyle = glow;
          pCtx.beginPath();
          pCtx.arc(pad, pad, r * 2.5, 0, Math.PI * 2);
          pCtx.fill();

          const orb = pCtx.createRadialGradient(pad - r * 0.35, pad - r * 0.35, r * 0.1, pad, pad, r);
          orb.addColorStop(0, '#FFFFFF');
          orb.addColorStop(0.35, sector.accent);
          orb.addColorStop(1, '#090920');
          pCtx.fillStyle = orb;
          pCtx.beginPath();
          pCtx.arc(pad, pad, r, 0, Math.PI * 2);
          pCtx.fill();
        }
        return { canvas: pCanvas, size: box, r };
      });
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      logicalSize = Math.max(280, Math.round(rect.width || 360));
      scaleRatio = logicalSize / 390;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(logicalSize * dpr);
      canvas.height = Math.round(logicalSize * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildSprites(dpr);
    };

    const projectOrbit = (rx, ry, theta, cx, cy) => {
      const lx = rx * Math.cos(theta);
      const ly = ry * Math.sin(theta);
      return {
        x: cx + lx * cosTilt - ly * sinTilt,
        y: cy + lx * sinTilt + ly * cosTilt,
        depth: Math.sin(theta),
      };
    };

    const drawPlanetNode = (p) => {
      const sprite = planetSprites[p.idx];
      if (!sprite) return;
      const isHovered = hoveredIdxRef.current === p.idx;
      const drawSize = isHovered ? sprite.size * 1.3 : sprite.size;
      ctx.drawImage(
        sprite.canvas,
        p.x - drawSize / 2,
        p.y - drawSize / 2,
        drawSize,
        drawSize
      );
      if (isHovered) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, sprite.r * 1.35 + 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (timeSec) => {
      const w = logicalSize;
      const cx = w / 2;
      const cy = w / 2;

      ctx.clearRect(0, 0, w, w);

      if (backRingSprite) ctx.drawImage(backRingSprite, 0, 0, w, w);

      // Orbit rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltRad);
      for (let idx = 0; idx < sectors.length; idx += 1) {
        const rx = ORBIT_RADII[idx] * scaleRatio;
        const ry = rx * flatness;
        const isHovered = hoveredIdxRef.current === idx;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? sectors[idx].accent : 'rgba(255, 255, 255, 0.13)';
        ctx.lineWidth = isHovered ? 1.5 : 0.9;
        ctx.setLineDash(isHovered ? [] : [3, 6]);
        ctx.stroke();
      }
      ctx.restore();

      const backBuckets = [[], [], []];
      const frontBuckets = [[], [], []];
      for (let i = 0; i < asteroids.length; i += 1) {
        const a = asteroids[i];
        const rx = a.radius * scaleRatio;
        const pos = projectOrbit(rx, rx * flatness, a.angle + timeSec * a.speed, cx, cy);
        const item = { x: pos.x, y: pos.y, s: a.size * scaleRatio };
        if (pos.depth < 0) backBuckets[a.bucket].push(item);
        else frontBuckets[a.bucket].push(item);
      }

      const currentPlanets = sectors.map((sector, idx) => {
        const rx = ORBIT_RADII[idx] * scaleRatio;
        const pos = projectOrbit(
          rx,
          rx * flatness,
          BASE_ANGLES[idx] + timeSec * ANGULAR_SPEEDS[idx],
          cx,
          cy
        );
        return { ...pos, sector, idx };
      });
      planetPositions = currentPlanets;

      // Back asteroids (3 fill batches)
      for (let b = 0; b < 3; b += 1) {
        const list = backBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${asteroidBuckets[b]}, 0.34)`;
        for (let i = 0; i < list.length; i += 1) {
          ctx.fillRect(list[i].x, list[i].y, list[i].s, list[i].s);
        }
      }
      for (const p of currentPlanets) {
        if (p.depth < 0) drawPlanetNode(p);
      }

      // Core planet sprite
      if (coreSprite) {
        ctx.drawImage(
          coreSprite.canvas,
          cx - coreSprite.size / 2,
          cy - coreSprite.size / 2,
          coreSprite.size,
          coreSprite.size
        );
      }

      if (frontRingSprite) ctx.drawImage(frontRingSprite, 0, 0, w, w);

      // Front asteroids
      for (let b = 0; b < 3; b += 1) {
        const list = frontBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${asteroidBuckets[b]}, 0.65)`;
        for (let i = 0; i < list.length; i += 1) {
          ctx.fillRect(list[i].x, list[i].y, list[i].s, list[i].s);
        }
      }
      for (const p of currentPlanets) {
        if (p.depth >= 0) drawPlanetNode(p);
      }
    };

    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      elapsed += dt;
      renderFrame(elapsed);
      if (!isReduced && !introActive && isVisible && !isHiddenTab) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startOrRender = () => {
      window.cancelAnimationFrame(rafId);
      lastTs = 0;
      if (isReduced || introActive) {
        renderFrame(0.6);
      } else if (isVisible && !isHiddenTab) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const hitTestPlanet = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let bestIdx = -1;
      let bestDist = Infinity;
      planetPositions.forEach((p) => {
        const dist = Math.hypot(x - p.x, y - p.y);
        if (dist <= 20 && dist < bestDist) {
          bestDist = dist;
          bestIdx = p.idx;
        }
      });
      return bestIdx;
    };

    const handlePointerMove = (e) => {
      const hitIdx = hitTestPlanet(e.clientX, e.clientY);
      if (hitIdx !== hoveredIdxRef.current) {
        hoveredIdxRef.current = hitIdx;
        canvas.style.cursor = hitIdx >= 0 ? 'pointer' : 'default';
        setHoveredSector(hitIdx >= 0 ? sectors[hitIdx] : null);
        if (isReduced || introActive) renderFrame(0.6);
      }
    };

    const handlePointerLeave = () => {
      hoveredIdxRef.current = -1;
      canvas.style.cursor = 'default';
      setHoveredSector(null);
    };

    const handleClick = (e) => {
      const hitIdx = hitTestPlanet(e.clientX, e.clientY);
      if (hitIdx >= 0) {
        const target = document.getElementById(sectors[hitIdx].id);
        target?.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth' });
      }
    };

    // Pause orbiting rAF while launch intro modal covers screen, then auto-resume
    const dialogObserver = new MutationObserver(() => {
      const nowActive = Boolean(
        document.querySelector('[role="dialog"][aria-label*="launch intro" i]')
      );
      if (nowActive !== introActive) {
        introActive = nowActive;
        startOrRender();
      }
    });
    dialogObserver.observe(document.body, { childList: true, subtree: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        startOrRender();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibility = () => {
      isHiddenTab = document.hidden;
      startOrRender();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMotionChange = (ev) => {
      isReduced = ev.matches;
      startOrRender();
    };
    motionQuery.addEventListener('change', onMotionChange);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      renderFrame(elapsed || 0.6);
    });
    resizeObserver.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('click', handleClick);

    resize();
    startOrRender();

    return () => {
      window.cancelAnimationFrame(rafId);
      dialogObserver.disconnect();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, [sectors]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]"
    >
      <div
        aria-hidden="true"
        className="animate-pulse-aura pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(121,43,255,0.28),rgba(25,191,255,0.16)_48%,transparent_72%)]"
      />

      <canvas
        ref={canvasRef}
        aria-label="Interactive multi-planet solar orbit map. Hover or click an orbiting planet to jump to that portfolio section."
        className="relative z-10 h-full w-full"
      />

      {/* Interactive Hover Tooltip for Orbiting Section Planet */}
      {hoveredSector && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute -bottom-3 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#0A0E2A]/95 px-3.5 py-1.5 text-xs font-medium text-white shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
        >
          <span className="mr-1.5 font-mono text-[11px]" style={{ color: hoveredSector.accent }}>
            {hoveredSector.num}
          </span>
          <span className="font-semibold">{hoveredSector.label}</span>
          <span className="ml-1.5 text-[11px] text-[#9EB2E8]">· Click to visit</span>
        </div>
      )}
    </div>
  );
}
