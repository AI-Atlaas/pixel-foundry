// The crucible and its hats, as rows of pixels: f foreground, b background, p primary.
export const crucible = [
  '................',
  '.....pppppp.....',
  '..pppppppppppp..',
  '.ffffffffffffff.',
  '.ffffffffffffff.',
  '..ffffffffffff..',
  '..ffffffffffff..',
  '..ffffffffffff..',
  '..ffffffffffff..',
  '...pffffffffp...',
  '...ffffbbffff...',
  '....ffffffff....',
];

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
