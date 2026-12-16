import { useEffect, useRef } from 'react';

export default function ScrollSlide({
  children,
  className = '',
}) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      track.style.transform = 'translate3d(0px, 0px, 0px)';
      return undefined;
    }

    let rafId = 0;

    const update = () => {
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // 0 when entering bottom of viewport -> 1 when reaching upper-middle
      const rawProgress = (vh - rect.top) / (vh * 0.68);
      const progress = Math.max(0, Math.min(1, rawProgress));

      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);

      // Measure full available horizontal travel across the container (black left -> purple right)
      const maxTravel = Math.max(0, wrapper.clientWidth - track.offsetWidth);
      const x = maxTravel * eased;

      track.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0px)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`w-full overflow-visible ${className}`}>
      <div
        ref={trackRef}
        className="inline-block transform-gpu will-change-transform"
        style={{ transform: 'translate3d(0px, 0px, 0px)' }}
      >
        {children}
      </div>
    </div>
  );
}