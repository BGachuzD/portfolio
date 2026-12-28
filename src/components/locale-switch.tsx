'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

export default function LocaleSwitch() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === 'es' ? 'en' : 'es';

  return (
    <Link
      href={pathname.replace(/^\/(es|en)(?=\/|$)/, `/${target}`)}
      hrefLang={target}
      lang={target}
      className="nav-link py-2.5"
    >
      {t('switch')}
    </Link>
  );
}
