'use client';

import {useState} from 'react';
import Link from 'next/link';
import {useLocale, useTranslations} from 'next-intl';

type Skill = {name: string; projects: {slug: string; name: string}[]};

export default function SkillPicker({groups}: {groups: {name: string; items: Skill[]}[]}) {
  const t = useTranslations('skills');
  const locale = useLocale();
  const all = groups.flatMap((g) => g.items);
  const [picked, setPicked] = useState(all[0]);

  return (
    <>
      <p aria-live="polite" className="mt-6 min-h-[3.2em] max-w-[44em] text-xl text-mist sm:min-h-[1.6em]">
        {t('usedIn', {skill: picked.name})}{' '}
        {picked.projects.map((p, i) => (
          <span key={p.slug}>
            {i > 0 && ', '}
            <Link href={`/${locale}/projects/${p.slug}`} className="text-white underline underline-offset-4">{p.name}</Link>
          </span>
        ))}
      </p>
      <dl className="mt-12">
        {groups.map((g) => (
          <div key={g.name} className="grid gap-x-18 gap-y-3 border-t border-white/25 py-7 lg:grid-cols-[1fr_3fr]">
            <dt className="pt-1.5 font-semibold text-mist">{g.name}</dt>
            <dd className="flex flex-wrap gap-x-7 gap-y-1">
              {g.items.map((s) =>
                s.projects.length ? (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={s.name === picked.name}
                    onClick={() => setPicked(s)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(s)}
                    className="skill cursor-pointer"
                  >
                    {s.name}
                  </button>
                ) : (
                  <span key={s.name} className="skill">{s.name}</span>
                )
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
