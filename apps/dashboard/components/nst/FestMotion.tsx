'use client';

import React, { useEffect, useRef, useState } from 'react';

const STARS = [
  { x: 5, y: 8, s: 2, d: '3.2s', dl: '0s' },
  { x: 11, y: 22, s: 3, d: '4.1s', dl: '0.7s' },
  { x: 18, y: 6, s: 2, d: '2.9s', dl: '1.1s' },
  { x: 25, y: 17, s: 2, d: '3.8s', dl: '0.3s' },
  { x: 33, y: 10, s: 3, d: '4.4s', dl: '1.6s' },
  { x: 41, y: 27, s: 2, d: '3.1s', dl: '0.9s' },
  { x: 49, y: 13, s: 2, d: '3.6s', dl: '2.1s' },
  { x: 57, y: 21, s: 3, d: '4.7s', dl: '0.4s' },
  { x: 64, y: 8, s: 2, d: '3.0s', dl: '1.3s' },
  { x: 72, y: 25, s: 2, d: '3.9s', dl: '0.2s' },
  { x: 80, y: 12, s: 3, d: '4.2s', dl: '1.8s' },
  { x: 88, y: 19, s: 2, d: '3.4s', dl: '1.4s' },
  { x: 94, y: 7, s: 2, d: '4.5s', dl: '0.6s' },
  { x: 8, y: 46, s: 2, d: '3.7s', dl: '2.0s' },
  { x: 21, y: 58, s: 2, d: '4.3s', dl: '0.8s' },
  { x: 38, y: 51, s: 2, d: '3.5s', dl: '1.2s' },
  { x: 61, y: 48, s: 2, d: '4.0s', dl: '0.5s' },
  { x: 76, y: 62, s: 2, d: '3.3s', dl: '1.7s' },
  { x: 89, y: 54, s: 2, d: '4.6s', dl: '0.1s' },
  { x: 14, y: 79, s: 2, d: '3.9s', dl: '2.3s' },
  { x: 52, y: 83, s: 2, d: '4.2s', dl: '1.0s' },
  { x: 83, y: 77, s: 2, d: '3.4s', dl: '1.5s' },
];

export function Starfield({ density = 'full', className = '' }: { density?: 'top' | 'full'; className?: string }) {
  const stars = density === 'top' ? STARS.slice(0, 14) : STARS;
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute bg-[#F8FAFC] animate-nst-twinkle"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              '--dur': star.d,
              '--delay': star.dl,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fest-reveal ${visible ? 'fest-reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: delayMs ? `${delayMs}ms` : undefined }}
    >
      {children}
    </div>
  );
}

export function CountUpStat({
  target,
  suffix = '',
  formatted = false,
  className = '',
}: {
  target: number;
  suffix?: string;
  formatted?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!hasAnimatedRef.current && entries.some((e) => e.isIntersecting)) {
          hasAnimatedRef.current = true;
          const duration = 950;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // cubic-bezier-like easeOutQuart matching (0.22, 1, 0.36, 1)
            const eased = 1 - Math.pow(1 - progress, 4);
            setDisplay(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          setDisplay(0);
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const text = formatted ? display.toLocaleString('en-IN') : String(display);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {text}
      {suffix}
    </span>
  );
}
