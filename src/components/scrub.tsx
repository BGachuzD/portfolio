'use client';

import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

type Props = {trace: ReactNode; product: ReactNode; label: string; rest?: number; className?: string};

/** Compara el trazo con el producto. Al aparecer, la línea recorre el trazo una sola vez. */
export default function Scrub({trace, product, label, rest = 28, className = ''}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [x, setX] = useState(50);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const run = (t: number) => {
          if (touched.current) return;
          start ||= t;
          const p = Math.min(1, (t - start) / 1600);
          setX(100 - (100 - rest) * (1 - (1 - p) ** 3));
          if (p < 1) frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
      },
      {threshold: 0.35}
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rest]);

  return (
    <div ref={root} className={`scrub relative ${className}`} style={{'--x': x / 100} as CSSProperties}>
      <div className="scrub-product">{product}</div>
      <div className="scrub-trace absolute inset-0">{trace}</div>
      <div aria-hidden className="scrub-line">
        <span className="scrub-knob">
          <svg viewBox="0 0 24 24" className="size-5.5" fill="none" stroke="var(--color-paper)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(x)}
        onChange={(e) => {
          touched.current = true;
          setX(Number(e.target.value));
        }}
        aria-label={label}
        className="scrub-range absolute inset-0 size-full"
      />
    </div>
  );
}
