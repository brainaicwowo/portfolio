import { useEffect, useRef, useState } from 'react';

const VARIANTS = {
  // Snappy comic panel pop-in (default for cards & boxes)
  'comic-pop': {
    hidden: 'opacity-0 translate-y-7 scale-[0.97]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  // Clean editorial slide-up (for headings, eyebrows & text blocks)
  'slide-up': {
    hidden: 'opacity-0 translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  // Horizontal slide from left (for left-column cards)
  'slide-left': {
    hidden: 'opacity-0 -translate-x-7',
    visible: 'opacity-100 translate-x-0',
  },
  // Horizontal slide from right (for right-column cards)
  'slide-right': {
    hidden: 'opacity-0 translate-x-7',
    visible: 'opacity-100 translate-x-0',
  },
};

export default function Reveal({
  children,
  variant = 'comic-pop',
  delay = 0,
  duration = 520,
  threshold = 0.12,
  once = false,
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    if (shown && once) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setShown(false);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, shown]);

  const preset = VARIANTS[variant] || VARIANTS['comic-pop'];

  return (
    <Tag
      ref={ref}
      className={`transform-gpu transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
        shown ? preset.visible : preset.hidden
      } ${className}`}
      style={{
        transitionDuration: `${shown ? duration : 280}ms`,
        transitionDelay: `${shown ? delay : 0}ms`,
      }}
    >
      {children}
    </Tag>
  );
}