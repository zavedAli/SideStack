import { useEffect, useRef, useState } from 'react';

function ParallaxImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  strength = 30,
  loading
}) {
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;

    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const center = rect.top + rect.height / 2;
      const progress = (center - viewportHeight / 2) / (viewportHeight / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      setOffset(clamped * strength);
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
  }, [strength]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`w-full h-full object-cover object-top scale-[1.12] will-change-transform ${className}`}
        style={{ transform: `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.12)` }}
      />
    </div>
  );
}

export default ParallaxImage;
