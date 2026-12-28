'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from 'next/link';
import {useLocale, useTranslations} from 'next-intl';

type Job = {
  company: string;
  label: string;
  role: string;
  body: string;
  from: number;
  to: number;
  projects: {slug: string; name: string}[];
};

type Props = {
  months: string[];
  firstMonth: number;
  firstYear: number;
  jobs: Job[];
  milestones: {at: number; text: string}[];
  children: ReactNode;
};

const ROW = 46;
const TOP = 34;

export default function Timeline({months, firstMonth, firstYear, jobs, milestones, children}: Props) {
  const t = useTranslations('experience');
  const locale = useLocale();
  const total = months.length;
  const last = total - 1;
  const chart = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  // `month` es lo que se lee abajo; `at` es donde va la línea durante la entrada.
  const [month, setMonth] = useState(last);
  const [at, setAt] = useState(last);

  useEffect(() => {
    if (!chart.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const run = (now: number) => {
          if (held.current) return;
          start ||= now;
          const p = Math.min(1, (now - start) / 1900);
          setAt(Math.round(last * (1 - (1 - p) ** 3)));
          if (p < 1) frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
      },
      {threshold: 0.35}
    );
    observer.observe(chart.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [last]);

  const pct = (n: number) => `${(n / total) * 100}%`;
  const covers = (j: Job, m: number) => m >= j.from && m <= j.to;
  const height = TOP + jobs.length * ROW + 92;
  const years = Array.from({length: Math.ceil((total + firstMonth) / 12)}, (_, i) => ({
    year: firstYear + i,
    at: Math.max(0, i * 12 - firstMonth)
  }));
  const event = milestones.find((m) => m.at === month);

  return (
    <>
      <div ref={chart} className="timeline relative mt-16" style={{height}}>
        <div aria-hidden className="absolute inset-0">
          {years.map((y) => (
            <div key={y.year} className="absolute inset-y-0 border-l border-line pl-1.5 text-[0.94rem] leading-none text-soft" style={{left: pct(y.at)}}>
              {y.year}
            </div>
          ))}
          {months.map((m, i) => (
            <span
              key={m}
              className="timeline-tick"
              style={{
                left: pct(i + 0.5),
                transform: `scaleY(${(0.16 + 0.84 * Math.exp(-((i - at) ** 2) / 14)).toFixed(3)})`,
                background: Math.abs(i - at) < 5 ? 'var(--color-accent)' : '#9aa3af'
              }}
            />
          ))}
          {jobs.map((j, i) => {
            const on = covers(j, at);
            const inside = (j.to - j.from) / total > 0.5;
            return (
              <div key={j.company}>
                <div
                  className={`absolute transition-colors duration-250 ${on ? 'bg-ink' : 'bg-idle'}`}
                  style={{left: pct(j.from), width: pct(j.to - j.from + 1), top: TOP + i * ROW, height: ROW - 10}}
                />
                <span
                  className={`absolute px-1 text-[0.8125rem] font-semibold sm:px-2.5 whitespace-nowrap transition-colors duration-250 sm:text-base ${inside && on ? 'text-paper' : 'text-ink'}`}
                  style={{
                    top: TOP + i * ROW,
                    lineHeight: `${ROW - 10}px`,
                    ...(inside ? {left: pct(j.from)} : {right: pct(total - j.from)})
                  }}
                >
                  {!inside && <span className="bg-paper pl-1">{j.label}</span>}
                  {inside && j.label}
                </span>
              </div>
            );
          })}
          {milestones.map((m) => (
            <span
              key={m.at}
              className={`absolute -ml-1 size-2 border-2 sm:-ml-[7px] sm:size-3.5 border-accent ${m.at === at ? 'bg-accent' : 'bg-paper'}`}
              style={{left: pct(m.at + 0.5), top: TOP + jobs.length * ROW + 10}}
            />
          ))}
          <div className="absolute -top-3.5 bottom-0 w-px bg-accent" style={{left: pct(at + 0.5)}}>
            <span className="timeline-knob absolute -top-3 -left-[11px] size-[23px] rounded-full bg-accent" />
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={last}
          value={month}
          onChange={(e) => {
            held.current = true;
            setMonth(Number(e.target.value));
            setAt(Number(e.target.value));
          }}
          aria-label={t('month')}
          aria-valuetext={months[month]}
          className="timeline-range absolute -top-7 left-0 w-full"
          style={{height: height + 28}}
        />
      </div>

      <div className="mt-16 grid items-start gap-x-20 gap-y-14 lg:grid-cols-[1fr_2fr]">
        <div className="max-w-100 max-lg:order-2">{children}</div>
        <div aria-live="polite" className="lg:min-h-150">
          <p className="display mb-7 text-[clamp(2rem,3.8vw,3.4rem)] text-accent">{months[month]}</p>
          {event && <p className="mb-7 max-w-[34em] bg-cobalt px-5 py-4 font-medium text-white">{event.text}</p>}
          <div className="flex flex-col gap-6.5">
            {jobs.filter((j) => covers(j, month)).map((j) => (
              <div key={j.company}>
                <h3 className="text-[1.4rem] leading-snug font-semibold">{j.company}</h3>
                <p className="text-soft">{j.role}</p>
                <p className="mt-1.5 max-w-[38em]">{j.body}</p>
                <ul className="flex flex-wrap gap-x-5">
                  {j.projects.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/${locale}/projects/${p.slug}`} className="inline-block py-1.5 font-semibold underline underline-offset-4 hover:text-accent">{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
