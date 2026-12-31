import { useEffect, useRef } from 'react';

function DottedWavesBackground({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 1;
      height = rect.height || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle light base fading smoothly to pure white at the bottom
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#F3F7F6');
      bg.addColorStop(0.65, '#F9FCFB');
      bg.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const cols = 42;
      const rows = 26;
      const spacingX = width / (cols - 3);
      const spacingY = height / (rows - 3);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = (c - 1) * spacingX;
          const baseY = (r - 1) * spacingY;

          // Two interfering rolling waves for authentic crest/trough pockets
          const nx = c * 0.22;
          const ny = r * 0.2;
          const wave1 = Math.sin(nx * 0.9 + t * 0.85 + Math.cos(ny * 0.7) * 1.4);
          const wave2 = Math.cos(ny * 0.95 - t * 0.62 + nx * 0.35);
          const h = (wave1 * 0.6 + wave2 * 0.4 + 1) / 2; // 0..1

          // Vertical displacement gives the 3D rising/falling wave feel
          const x = baseX + Math.sin(ny + t * 0.4) * 3;
          const y = baseY - (h - 0.5) * 34;

          // Smoothly dissolve dots near the bottom edge into white
          const yRatio = Math.max(0, Math.min(1, y / height));
          const bottomFade = yRatio > 0.72 ? 1 - (yRatio - 0.72) / 0.28 : 1;

          // Keep the left side very subtle behind hero copy, ramping up toward the right
          const xRatio = Math.max(0, Math.min(1, x / width));
          const tRight = Math.max(0, Math.min(1, (xRatio - 0.18) / 0.52));
          const rightMask = 0.14 + 0.86 * (tRight * tRight * (3 - 2 * tRight));

          // Dots swell and darken on crests, shrink and fade into troughs
          const radius = 0.7 + Math.pow(h, 2.2) * 3.8;
          const alpha = (0.08 + Math.pow(h, 1.9) * 0.42) * bottomFade * rightMask;
          if (alpha <= 0.01) continue;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (h > 0.72) {
            // Crest: Slate Blue #2F4A63
            ctx.fillStyle = `rgba(47, 74, 99, ${alpha.toFixed(3)})`;
          } else if (h > 0.4) {
            // Mid slope: Steel Teal #5B91A3
            ctx.fillStyle = `rgba(91, 145, 163, ${(alpha * 0.95).toFixed(3)})`;
          } else {
            // Trough: Seafoam Mist #CFEAE0
            ctx.fillStyle = `rgba(207, 234, 224, ${(alpha * 1.2).toFixed(3)})`;
          }

          ctx.fill();
        }
      }
    };

    resize();

    if (prefersReduced) {
      drawFrame(1.4);
    } else {
      const start = performance.now();
      const loop = (now) => {
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      if (prefersReduced) drawFrame(1.4);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
    />
  );
}

export default DottedWavesBackground;
