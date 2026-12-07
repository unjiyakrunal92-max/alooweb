import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import './AmbientBackdrop.css';

const THEME_PRESETS = {
  vip: {
    particleColors: ['rgba(251, 191, 36, 0.5)', 'rgba(56, 189, 248, 0.42)', 'rgba(129, 140, 248, 0.36)'],
  },
  anarchy: {
    particleColors: ['rgba(255, 107, 26, 0.5)', 'rgba(255, 59, 48, 0.4)', 'rgba(251, 191, 36, 0.32)'],
  },
  default: {
    particleColors: ['rgba(56, 189, 248, 0.45)', 'rgba(37, 137, 255, 0.4)', 'rgba(129, 140, 248, 0.32)'],
  },
};

function getThemeKey(pathname) {
  if (pathname.startsWith('/hosting')) return null;
  if (
    pathname.startsWith('/vote') ||
    pathname.startsWith('/store') ||
    pathname.startsWith('/ranks') ||
    pathname.startsWith('/donators')
  ) {
    return 'vip';
  }
  if (pathname.startsWith('/2b2t')) return 'anarchy';
  return 'default';
}

export const AmbientBackdrop = () => {
  const { pathname } = useLocation();
  const themeKey = getThemeKey(pathname);
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!themeKey || !rootRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.ab-mesh-1', {
        xPercent: 18,
        yPercent: 14,
        scale: 1.16,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.to('.ab-mesh-2', {
        xPercent: -20,
        yPercent: -12,
        scale: 1.14,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.to('.ab-mesh-3', {
        xPercent: 14,
        yPercent: -18,
        scale: 1.18,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.to('.ab-mesh-4', {
        xPercent: -16,
        yPercent: 16,
        scale: 1.12,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });
    }, rootRef);

    return () => ctx.revert();
  }, [themeKey]);

  useEffect(() => {
    if (!themeKey || !canvasRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const preset = THEME_PRESETS[themeKey] || THEME_PRESETS.default;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = width < 768 ? 18 : 32;
    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 1.9,
      vy: -(0.14 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.16,
      alpha: 0.25 + Math.random() * 0.48,
      color: preset.particleColors[idx % preset.particleColors.length],
    }));

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [themeKey]);

  if (!themeKey) return null;

  return (
    <div ref={rootRef} className={`ambient-backdrop ambient-${themeKey}`} aria-hidden="true">
      <div className="ab-mesh ab-mesh-1" />
      <div className="ab-mesh ab-mesh-2" />
      <div className="ab-mesh ab-mesh-3" />
      <div className="ab-mesh ab-mesh-4" />
      <canvas ref={canvasRef} className="ab-canvas" />
      <div className="ab-vignette" />
    </div>
  );
};

export default AmbientBackdrop;
