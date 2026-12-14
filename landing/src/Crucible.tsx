import type { CSSProperties } from 'react';
import { crucible, eachRun, hats } from './game/sprites';

const colors: Record<string, string> = { f: 'var(--foreground)', b: 'var(--background)', p: 'var(--primary)' };

function Pixels({ rows, y = 0 }: { rows: string[]; y?: number }) {
  const rects: React.ReactNode[] = [];
  eachRun(rows, (px, py, width, color) => rects.push(<rect key={`${px} ${py}`} x={px} y={y + py} width={width} height="1" fill={colors[color]} />));
  return <>{rects}</>;
}

/** The game's character, for use outside the game. `size` is the size of one of its pixels. */
export function Crucible({ hat = 'none', size = 6, eyes = 'open', className = '', style }: {
  hat?: string;
  size?: number;
  eyes?: 'open' | 'shut' | 'wide';
  className?: string;
  style?: CSSProperties;
}) {
  const hatRows = hats[hat]?.rows ?? [];
  return (
    <svg
      aria-hidden="true"
      className={`crucible ${className}`}
      style={style}
      width={16 * size}
      height={22 * size}
      viewBox="0 -8 16 22"
      shapeRendering="crispEdges"
    >
      <rect className="foot" x="4" y="11" width="3" height="3" fill={colors.p} />
      <rect className="foot foot-right" x="9" y="11" width="3" height="3" fill={colors.p} />
      <Pixels rows={crucible} />
      {[5, 9].map((x) => (
        <rect key={x} className="eye" x={x} y={eyes === 'shut' ? 7 : eyes === 'wide' ? 5 : 6} width="2" height={eyes === 'shut' ? 1 : eyes === 'wide' ? 4 : 3} fill={colors.b} />
      ))}
      {hatRows.length > 0 && <g key={hat} className="hat"><Pixels rows={hatRows} y={3 - hatRows.length} /></g>}
    </svg>
  );
}
