const G =
  'M53.7 90.0Q58.1 90.0 63.6 89.1Q69.3 88.1 74.9 85.2Q80.6 82.3 85.1 76.6L85.1 47.5L48.2 47.5L48.2 58.9L71.9 58.9L71.9 71.2Q68.3 75.3 63.2 76.8Q58.2 78.3 53.3 78.3Q44.6 78.3 39.4 74.6Q34.2 71.0 31.9 64.7Q29.5 58.4 29.5 50.6Q29.5 41.8 32.2 35.3Q34.9 28.8 39.9 25.2Q45.0 21.7 52.1 21.7Q59.1 21.7 64.1 25.4Q69.0 29.1 70.7 37.1L85.2 33.6Q83.1 25.6 78.3 20.4Q73.5 15.2 66.8 12.6Q60.0 10.0 52.0 10.0Q40.3 10.0 32.0 15.1Q23.6 20.2 19.2 29.3Q14.8 38.3 14.8 50.3Q14.8 62.0 19.2 70.9Q23.6 79.9 32.2 85.0Q40.9 90.0 53.7 90.0Z';

/** La G del nombre: media letra en trazo, media en sólido, y la línea que las separa. */
export default function Logo({className}: {className?: string}) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor">
      <defs>
        <clipPath id="logo-g"><path d={G} /></clipPath>
        <clipPath id="logo-left"><path d="M0 0H46V100H0z" /></clipPath>
      </defs>
      <g clipPath="url(#logo-g)">
        <path d="M46 0H100V100H46z" fill="currentColor" stroke="none" />
        <path d={G} strokeWidth="7" clipPath="url(#logo-left)" />
      </g>
      <path d="M46 0V100" strokeWidth="2.4" />
    </svg>
  );
}
