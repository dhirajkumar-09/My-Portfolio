import { useEffect, useRef } from 'react';

const LAYER_CONFIG = [
  { count: 60, minR: 0.7, maxR: 1.2, parallax: 5, baseAlpha: 0.5 },
  { count: 36, minR: 1.1, maxR: 1.8, parallax: 13, baseAlpha: 0.74 },
  { count: 18, minR: 1.6, maxR: 2.5, parallax: 24, baseAlpha: 0.95 },
];

const STAR_COLORS = ['#FFFFFF', '#FFFFFF', '#DCEEFF', '#19BFFF', '#D65BFF'];

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isRunning = false;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let stars = [];
    let shootingStars = [];
    let nextShootingTime = performance.now() + 2500 + Math.random() * 3500;

    const createStars = () => {
      stars = [];
      LAYER_CONFIG.forEach((layer, layerIndex) => {
        for (let i = 0; i < layer.count; i += 1) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: layer.minR + Math.random() * (layer.maxR - layer.minR),
            layerIndex,
            parallax: layer.parallax,
            baseAlpha: layer.baseAlpha * (0.65 + Math.random() * 0.35),
            twinkleSpeed: 0.0014 + Math.random() * 0.0028,
            twinklePhase: Math.random() * Math.PI * 2,
            driftX: (Math.random() - 0.5) * 0.04 * (layerIndex + 1),
            driftY: (Math.random() - 0.5) * 0.03 * (layerIndex + 1),
            color:
              layerIndex === 2
                ? STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
                : layerIndex === 1 && Math.random() > 0.68
                  ? '#BFEAFF'
                  : '#FFFFFF',
          });
        }
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
      drawFrame(performance.now(), true);
    };

    const spawnShootingStar = () => {
      const startX = width * (0.12 + Math.random() * 0.72);
      const startY = height * (0.04 + Math.random() * 0.32);
      const angle = (Math.PI / 180) * (22 + Math.random() * 20);
      const speed = 11 + Math.random() * 5;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 75,
        life: 0,
        maxLife: 34 + Math.random() * 14,
      });
    };

    const drawFrame = (now, isStatic = false) => {
      ctx.clearRect(0, 0, width, height);

      if (!isStatic) {
        currentMouseX += (targetMouseX - currentMouseX) * 0.07;
        currentMouseY += (targetMouseY - currentMouseY) * 0.07;
      }

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        if (!isStatic) {
          star.x += star.driftX;
          star.y += star.driftY;
        }
        const offsetX = currentMouseX * star.parallax;
        const offsetY = currentMouseY * star.parallax;

        let drawX = (star.x + offsetX) % width;
        let drawY = (star.y + offsetY) % height;
        if (drawX < 0) drawX += width;
        if (drawY < 0) drawY += height;

        const twinkle = isStatic
          ? 1
          : 0.45 + 0.55 * Math.sin(now * star.twinkleSpeed + star.twinklePhase);

        ctx.globalAlpha = star.baseAlpha * twinkle;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!isStatic && !prefersReducedMotion) {
        if (now >= nextShootingTime && shootingStars.length < 2) {
          spawnShootingStar();
          nextShootingTime = now + 3800 + Math.random() * 4500;
        }

        for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
          const meteor = shootingStars[i];
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life += 1;

          const progress = meteor.life / meteor.maxLife;
          const alpha = Math.sin(progress * Math.PI);
          const mag = Math.hypot(meteor.vx, meteor.vy) || 1;
          const tailX = meteor.x - (meteor.vx / mag) * meteor.length;
          const tailY = meteor.y - (meteor.vy / mag) * meteor.length;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.35, `rgba(25, 191, 255, ${alpha * 0.85})`);
          grad.addColorStop(1, 'rgba(121, 43, 255, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) {
            shootingStars.splice(i, 1);
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    let lastDrawTime = 0;

    const tick = (now) => {
      if (!isRunning) return;
      if (now - lastDrawTime >= 30) {
        lastDrawTime = now;
        drawFrame(now, false);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || isRunning) {
        drawFrame(performance.now(), true);
        return;
      }
      isRunning = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      isRunning = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handlePointerMove = (event) => {
      if (prefersReducedMotion || width === 0 || height === 0) return;
      targetMouseX = (event.clientX / width - 0.5) * 2;
      targetMouseY = (event.clientY / height - 0.5) * 2;
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        targetMouseX = 0;
        targetMouseY = 0;
        currentMouseX = 0;
        currentMouseY = 0;
        drawFrame(performance.now(), true);
      } else {
        startLoop();
      }
    };

    const initRaf = window.requestAnimationFrame(() => {
      resize();
    });
    const startDelay = window.setTimeout(() => {
      startLoop();
    }, 380);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.clearTimeout(startDelay);
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
