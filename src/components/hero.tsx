'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {useTranslations} from 'next-intl';

import {letters} from '@/content/letters';
import {LineEngine, type Phase} from '@/lib/line-engine';
import {useTheme} from '@/lib/theme';

const phases: {id: Phase; at: number}[] = [
  {id: 'trace', at: 0.93},
  {id: 'code', at: 0.5},
  {id: 'product', at: 0.05}
];

export default function Hero({children}: {children: ReactNode}) {
  const t = useTranslations('hero');
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<LineEngine>(null);
  const theme = useTheme();
  const [value, setValue] = useState(46);
  const [phase, setPhase] = useState<Phase>('code');

  useEffect(() => {
    if (!canvas.current) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const line = new LineEngine(canvas.current, calm, (v, p) => {
      setValue(v);
      setPhase(p);
    });
    engine.current = line;
    return () => line.destroy();
  }, []);

  useEffect(() => engine.current?.refresh(), [theme]);

  return (
    <>
      <div className="hero relative h-[clamp(25rem,46vw,42rem)] overflow-hidden">
        {/* Se ve mientras carga el canvas, o si no hay JavaScript */}
        <svg aria-hidden viewBox={letters.box.join(' ')} className="absolute top-1/2 w-full -translate-y-1/2 fill-ink">
          <path d={letters.d} />
        </svg>
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full touch-pan-y" />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => {
            setValue(Number(e.target.value));
            engine.current?.moveTo(Number(e.target.value) / 100);
          }}
          aria-label={t('slider')}
          className="hero-range pointer-events-none absolute bottom-0 left-0 h-10 w-full opacity-0"
        />
        {children}
      </div>

      <section className="on-dark bg-night text-white">
        <div className="mx-auto grid max-w-324 items-end gap-x-20 gap-y-8 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[2fr_1fr]">
          <h1 className="display text-[clamp(2.25rem,5vw,4.4rem)]">
            {phases.map(({id, at}) => (
              <span key={id}>
                <button
                  type="button"
                  aria-pressed={phase === id}
                  onClick={() => engine.current?.moveTo(at)}
                  className={`cursor-pointer tracking-[inherit] transition-colors duration-300 hover:text-white ${phase === id ? 'text-white' : 'text-faint'}`}
                >
                  {t(id)}
                </button>{' '}
              </span>
            ))}
          </h1>
          <div className="max-w-[34em] text-mist">
            <p className="text-xl">{t('body')}</p>
            <p className="mt-3.5">{t('hint')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
