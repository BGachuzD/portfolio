'use client';

import {useState, type CSSProperties} from 'react';
import Image from 'next/image';

const REST = 67;

/** La línea sigue al cursor sin subir de los hombros, para no cruzar la cara. */
export default function Portrait({alt}: {alt: string}) {
  const [cut, setCut] = useState(REST);

  return (
    <div
      className="portrait relative aspect-4/5 w-full"
      style={{'--cut': `${cut}%`} as CSSProperties}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        setCut(Math.max(60, Math.min(100, ((e.clientY - box.top) / box.height) * 100)));
      }}
      onPointerLeave={() => setCut(REST)}
    >
      <Image src="/images/retrato-trazo.svg" alt="" fill unoptimized className="portrait-trace" />
      <Image src="/images/retrato.webp" alt={alt} fill sizes="400px" className="portrait-photo" />
      <span aria-hidden className="portrait-line" />
    </div>
  );
}
