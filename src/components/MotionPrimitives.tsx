import { useEffect, useRef, useState, type ReactNode } from 'react';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function RevealSection({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref, inView } = useInView(0.12);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CountUpNumber({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const { ref, inView } = useInView(0.2);
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
  const suffix = match ? match[2] : '';
  const hasComma = match ? match[1].includes(',') : false;

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || !match) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  const formatted = hasComma ? display.toLocaleString() : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}

export function AnimatedH3({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const { ref, inView } = useInView(0.2);

  return (
    <h3
      ref={ref}
      className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl ${className}`}
    >
      {text.split('').map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          style={{ transitionDelay: `${Math.min(idx * 18, 500)}ms` }}
          className={`inline-block transition-all duration-500 ease-out ${
            inView
              ? 'translate-y-0 opacity-100 blur-0'
              : 'translate-y-2.5 opacity-0 blur-[4px]'
          }`}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </h3>
  );
}
