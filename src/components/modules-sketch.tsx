// Una aplicación de una pieza y, del otro lado de la línea, los mismos módulos por separado.
const modules = [
  [0, 0, 296, 150],
  [312, 0, 192, 150],
  [520, 0, 120, 326],
  [0, 166, 192, 160],
  [208, 166, 296, 160],
  [0, 342, 400, 118],
  [416, 342, 224, 118]
];

function Lines({x, y, w}: {x: number; y: number; w: number}) {
  return <path d={`M${x + 20} ${y + 32}h${Math.min(w - 40, 96)}M${x + 20} ${y + 52}h${Math.min(w - 40, 60)}`} />;
}

export function OneApp() {
  return (
    <svg aria-hidden viewBox="-1 -1 642 462" className="h-auto w-full" fill="none" stroke="var(--color-accent)" strokeWidth="1.5">
      <rect width="640" height="460" />
      <g strokeOpacity=".45" strokeDasharray="5 6">
        <path d="M304 0V158M512 0V334M0 158H512M200 158V334M0 334H640M408 334V460" />
      </g>
      {modules.map(([x, y, w]) => <Lines key={`${x}-${y}`} x={x} y={y} w={w} />)}
    </svg>
  );
}

export function SplitApp() {
  return (
    <svg aria-hidden viewBox="-1 -1 642 462" className="h-auto w-full">
      {modules.map(([x, y, w, h], i) => (
        <g key={`${x}-${y}`} stroke={i === 4 ? '#fff' : 'var(--color-paper)'} strokeWidth="1.5">
          <rect x={x} y={y} width={w} height={h} stroke="none" className={i === 4 ? 'fill-cobalt' : 'fill-ink'} />
          <Lines x={x} y={y} w={w} />
        </g>
      ))}
    </svg>
  );
}
