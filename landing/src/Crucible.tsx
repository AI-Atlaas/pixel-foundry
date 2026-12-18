import type { CSSProperties } from 'react';
import { crucibleFace, crucibleOutlined, eachRun, hats } from './game/sprites';

// The same colours as crucibleColors() in the game, as CSS variables so dark mode can change the outline. See site.css.
// Capitals are the outer outline beside that colour: see crucibleOutlined.
const own = { w: 'body', h: 'light', s: 'shade', c: 'shirt', k: 'stripe', r: 'blush', e: 'boot', o: 'outline', p: 'molten', l: 'lit', d: 'deep' };
const colors: Record<string, string> = { f: 'var(--foreground)', b: 'var(--background)' };
for (const [key, name] of Object.entries(own)) {
  colors[key] = `var(--px-${name})`;
  colors[key.toUpperCase()] = `var(--px-${name}-edge, var(--px-outline))`;
}

function Pixels({ rows, y = 0 }: { rows: string[]; y?: number }) {
  const rects: React.ReactNode[] = [];
  eachRun(rows, (px, py, width, color) => rects.push(<rect key={`${px} ${py}`} x={px} y={y + py} width={width} height="1" fill={colors[color]} />));
  return <>{rects}</>;
}

const feetY = crucibleOutlined.length - 1;

/** The game's character, for use outside the game. `size` is the size of one of its pixels. */
export function Crucible({ hat = 'none', size = 6, eyes = 'open', className = '', style }: {
  hat?: string;
  size?: number;
  eyes?: 'open' | 'shut' | 'wide';
  className?: string;
  style?: CSSProperties;
}) {
  const hatRows = hats[hat]?.rows ?? [];
  const [left, right] = crucibleFace.feet;
  const { eyeY } = crucibleFace;
  return (
    <svg
      aria-hidden="true"
      className={`crucible ${className}`}
      style={style}
      width={16 * size}
      height={(feetY + 12) * size}
      viewBox={`0 -8 16 ${feetY + 12}`}
      shapeRendering="crispEdges"
    >
      <rect className="ground" x="2" y={feetY + 3} width="12" height="1" fill="var(--px-ground)" opacity=".3" />
      <rect className="foot" x={left} y={feetY} width="3" height="3" fill={colors.e} />
      <rect className="foot foot-right" x={right} y={feetY} width="3" height="3" fill={colors.e} />
      <Pixels rows={crucibleOutlined} />
      {crucibleFace.eyes.map((x, i) => (
        eyes === 'shut'
          ? <rect key={x} className="eye" x={i === 0 ? x - 1 : x} y={eyeY + 1} width="2" height="1" fill={colors.o} />
          : <rect key={x} className="eye" x={x} y={eyes === 'wide' ? eyeY - 1 : eyeY} width="1" height={eyes === 'wide' ? 3 : 2} fill={colors.o} />
      ))}
      {hatRows.length > 0 && <g key={hat} className="hat"><Pixels rows={hatRows} y={3 - hatRows.length} /></g>}
    </svg>
  );
}
