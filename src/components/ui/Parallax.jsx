import { useEffect, useRef } from 'react';

function Parallax({ children, speed = 28, speedX = 0, className = '' }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;

    const update = () => {
      if (!outerRef.current || !innerRef.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const center = rect.top + rect.height / 2;
      const progress = (center - viewportHeight / 2) / (viewportHeight / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      const x = clamped * speedX;
      const y = clamped * speed;
      innerRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        update();
        rafId = null;
      });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [speed, speedX]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

export default Parallax;
