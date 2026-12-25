import { useEffect, useRef } from 'react';
import { WEDDING_DATA } from '../data/wedding';

interface ConfettiPiece {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  speedY: number;
  driftX: number;
  swayPhase: number;
  swaySpeed: number;
  rotation: number;
  rotationSpeed: number;
  flipPhase: number;
  flipSpeed: number;
  opacity: number;
}

const COLORS = [
  '#c9a68a', // warm champagne tan
  '#e6ccb2', // soft cream gold
  '#b5836d', // muted terracotta
  '#d8b4a0', // dusty blush
  '#f0dcc8', // pale gold
  '#9c7a65', // warm bronze
];

function createPiece(width: number, height: number, randomY: boolean): ConfettiPiece {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 40,
    w: 5 + Math.random() * 4.5,
    h: 3 + Math.random() * 3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    speedY: 0.45 + Math.random() * 0.65,
    driftX: (Math.random() - 0.5) * 0.3,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.016,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.03,
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: 0.03 + Math.random() * 0.04,
    opacity: 0.45 + Math.random() * 0.35,
  };
}

export function ConfettiOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!WEDDING_DATA.confetti.enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pieceCount = width < 500 ? 26 : 38;
    const pieces: ConfettiPiece[] = Array.from({ length: pieceCount }, () =>
      createPiece(width, height, true),
    );

    let rafId = 0;
    let paused = document.hidden;

    const tick = () => {
      if (!paused) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < pieces.length; i += 1) {
          const p = pieces[i];
          p.swayPhase += p.swaySpeed;
          p.flipPhase += p.flipSpeed;
          p.rotation += p.rotationSpeed;
          p.y += p.speedY;
          p.x += p.driftX + Math.sin(p.swayPhase) * 0.45;

          if (p.y > height + 16) {
            pieces[i] = createPiece(width, height, false);
            continue;
          }
          if (p.x < -16) p.x = width + 12;
          if (p.x > width + 16) p.x = -12;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          const scaleY = 0.25 + 0.75 * Math.abs(Math.cos(p.flipPhase));
          ctx.scale(1, scaleY);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  if (!WEDDING_DATA.confetti.enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 30,
      }}
    />
  );
}
