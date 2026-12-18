// The crucible and its hats, as rows of pixels. Hats use f foreground, b background and p primary.
// The crucible is a little foundry worker whose head is a crucible full of molten metal. It also uses
// o outline (also the eyes and mouth), w the pot, h and s its lit and shaded sides, l and d the lit
// and shaded metal, r blush, c and k its striped shirt, and e its boots. The pot has a pour spout on the right; the hands poke out beside the shirt.
// The game draws its eyes and feet on top, so they can move: see crucibleFace.
export const crucible = [
  '....oooooooo....',
  '...ollppppddo...',
  '.oohhwwwwwwwwsso',
  '..oooooooooooo..',
  '..ohwwwwwwwwso..',
  '..ohwwwwwwwwso..',
  '..ohwwwwwwwwso..',
  '..ohwwwwwwwwso..',
  '..ohrwwoowwrso..',
  '...osshsshsso...',
  '....occcccco....',
  '..ohokkkkkkoho..',
  '..ohoccccccoho..',
  '....oooooooo....',
];

/** Where the game and the toys draw the crucible's eyes (one pixel wide, two tall) and feet. */
export const crucibleFace = { eyes: [5, 10], eyeY: 6, feet: [4, 9] };

export const hats: Record<string, { label: string; rows: string[] }> = {
  none: { label: 'No hat', rows: [] },
  wizard: {
    label: 'Wizard hat',
    rows: ['........fff.....', '.......ffpf.....', '......ffff......', '......fffff.....', '.....ffpfff.....', '.....ffffff.....', '....ffffpfff....', '....pppppppp....', '..ffffffffffff..'],
  },
  beanie: {
    label: 'Beanie',
    rows: ['.......pp.......', '.......pp.......', '.....ffffff.....', '....fpfpfpff....', '...ffpfpfpfff...', '...pppppppppp...'],
  },
  helmet: {
    label: 'Hard hat',
    rows: ['......pppp......', '....ppfppfpp....', '...pppfppfppp...', '...pppfppfppp...', '.ffffffffffffff.'],
  },
  crown: {
    label: 'Crown',
    rows: ['...p...pp...p...', '...pp.pppp.pp...', '...pppppppppp...', '...ppfppppfpp...', '...pppppppppp...'],
  },
};

/** Calls draw for each run of same-coloured pixels. */
export function eachRun(rows: string[], draw: (x: number, y: number, width: number, color: string) => void) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const color = row[x];
      let end = x + 1;
      while (row[end] === color) end++;
      if (color !== '.') draw(x, y, end - x, color);
      x = end;
    }
  });
}

/** Mixes two hex colours: 0 gives a, 1 gives b. Anything that isn't a hex colour comes back as a. */
export function mix(a: string, b: string, amount: number) {
  const parse = (hex: string) => {
    const h = hex.trim().replace('#', '');
    const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
    return /^[0-9a-f]{6}$/i.test(full) ? [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) : null;
  };
  const from = parse(a);
  const to = parse(b);
  if (!from || !to) return a;
  return `#${from.map((v, i) => Math.round(v + (to[i] - v) * amount).toString(16).padStart(2, '0')).join('')}`;
}

// The crucible's own colours: it looks the same in every theme, like a game character would.
// Only its molten metal follows the theme's primary colour.
export const crucibleInk = '#1a0b22';
const cruciblePalette: Record<string, string> = {
  w: '#f3ece0', h: '#ffffff', s: '#c9bfb4', c: '#5b4a6e', k: '#8f7fa3', r: '#fb92aa', e: '#3a2d47', o: crucibleInk,
};

/**
 * The crucible with its outer outline marked for selective outlining: each outline pixel that
 * touches the background takes, in capitals, the letter of the colour beside it inside.
 */
export const crucibleOutlined = crucible.map((row, y) => [...row].map((pixel, x) => {
  if (pixel !== 'o') return pixel;
  const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => crucible[y + dy]?.[x + dx] ?? '.');
  if (!near.includes('.')) return pixel;
  const fill = near.find((p) => p !== '.' && p !== 'o');
  return fill ? fill.toUpperCase() : pixel;
}).join(''));

/**
 * The crucible's colours for a theme. In light mode the whole outline is ink. In dark mode, where
 * ink would vanish into the background, the outer outline is a dark shade of the colour it borders.
 */
export function crucibleColors({ primary }: { primary: string }, dark: boolean): Record<string, string> {
  const colors: Record<string, string> = {
    ...cruciblePalette, p: primary, l: mix(primary, '#ffffff', 0.4), d: mix(primary, '#000000', 0.45),
  };
  for (const [key, value] of Object.entries(colors)) colors[key.toUpperCase()] = dark ? mix(value, '#000000', 0.55) : crucibleInk;
  return colors;
}
