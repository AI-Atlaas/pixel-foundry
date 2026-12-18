// The Pixel Foundry logo in plain text characters for the footer, drawn from the brand's logo files:
// the cube from pixel-foundry-symbol.svg, then "Pixel Foundry" on one line in the logo's own letters.
// Each cell is two characters wide, so with a 1.2 line height the cells are square. The cube is drawn
// at half the text size, because its pixels are half the size of the letters' pixels in the logo.

// The cube at its finest pixel: o outline, t top, l lit side, d shaded side.
const CUBE = [
  '............oo............',
  '..........oooooo..........',
  '........oooottoooo........',
  '......oooottttttoooo......',
  '....oooottttttttttoooo....',
  '..oooooooottttttoooooooo..',
  '..oottttoooottoooottttoo..',
  'oottttttttoooooottttttttoo',
  'oottttttttoooooottttttttoo',
  'oooottttoooottoooottttoooo',
  'oooooooooottttttoooooooooo',
  'oolloooottttttttttooooddoo',
  'oolllloooottttttooooddddoo',
  'oolllloooooottooooooddddoo',
  'oolllloollooooooddooddddoo',
  '..oolloollllooddddooddoo..',
  '..oooooollllooddddoooooo..',
  'oottoooollllooddddoooottoo',
  'oottttoooollooddoooottttoo',
  'ooootttooooooooooootttoooo',
  'oooooooottoooooottoooooooo',
  'oolloooottttoottttooooddoo',
  'oolllloooottttttooooddddoo',
  'oolllloooooottooooooddddoo',
  'oolllloollooooooddooddddoo',
  '..oolloollllooddddooddoo..',
  '..oooooollllooddddoooooo..',
  '....oooollllooddddoooo....',
  '......oooollooddoooo......',
  '........oooooooooo........',
  '..........oooooo..........',
  '............oo............',
];

// The two words, one cell per letter pixel. They sit 4 cells apart, as in the logo.
const PIXEL = [
  '######..##.................##',
  '#######....................##',
  '##...##.##.##...##..#####..##',
  '##...##.##.###.###.#######.##',
  '##...##.##..#####..##...##.##',
  '#######.##...###...#######.##',
  '######..##...###...#######.##',
  '##......##..#####..##......##',
  '##......##.###.###.#######.##',
  '##......##.##...##..#####..##',
];
const FOUNDRY = [
  '######..............................##...............',
  '######..............................##...............',
  '##......#####..##...##.##.###...###.##.##.###.##...##',
  '##.....#######.##...##.#######.#######.######.##...##',
  '##.....##...##.##...##.##...##.##...##.##.....##...##',
  '#####..##...##.##...##.##...##.##...##.##.....##...##',
  '#####..##...##.##...##.##...##.##...##.##.....##...##',
  '##.....##...##.##...##.##...##.##...##.##.....##...##',
  '##.....#######.#######.##...##.#######.##.....#######',
  '##......#####...###.##.##...##..###.##.##......######',
  '...................................................##',
  '..............................................#######',
  '...............................................#####.',
];

type Cell = 'ink' | 'accent' | 'shadow' | 'off' | 'edge' | 'top' | 'lit' | 'shade';
const CHARS: Record<Cell, string> = { ink: '##', accent: '##', shadow: '//', off: '. ', edge: '::', top: '##', lit: '##', shade: '##' };
const CUBE_CELLS: Record<string, Cell> = { o: 'edge', t: 'top', l: 'lit', d: 'shade' };

const blank = (width: number, height: number): Cell[][] => Array.from({ length: height }, () => Array<Cell>(width).fill('off'));

/** "Pixel Foundry" on one line, one empty cell above and on the left, with a hard shadow down and to the right. */
function name(): Cell[][] {
  const space = 4;
  const rows = FOUNDRY.length;
  const line = Array.from({ length: rows }, (_, y) => (PIXEL[y] ?? '.'.repeat(PIXEL[0].length)) + '.'.repeat(space) + FOUNDRY[y]);
  const tone = (x: number): Cell => (x < PIXEL[0].length ? 'ink' : 'accent');
  const lit = (x: number, y: number) => line[y]?.[x] === '#';
  const grid = blank(line[0].length + 2, rows + 2);
  grid.forEach((row, y) => row.forEach((_, x) => {
    if (lit(x - 1, y - 1)) row[x] = tone(x - 1);
    else if (lit(x - 2, y - 2)) row[x] = 'shadow';
  }));
  return grid;
}

function cube(): Cell[][] {
  return CUBE.map((row) => [...row].map((ch) => CUBE_CELLS[ch] ?? 'off'));
}

function Art({ grid, className }: { grid: Cell[][]; className: string }) {
  return (
    <pre className={`ascii-art ${className}`}>
      {grid.map((row, y) => {
        const runs: { cell: Cell; n: number }[] = [];
        for (const cell of row) {
          const last = runs[runs.length - 1];
          if (last?.cell === cell) last.n++;
          else runs.push({ cell, n: 1 });
        }
        return (
          <span key={y} className="ascii-row">
            {runs.map((r, i) => <span key={i} className={`ascii-${r.cell}`}>{CHARS[r.cell].repeat(r.n)}</span>)}
          </span>
        );
      })}
    </pre>
  );
}

const cubeGrid = cube();
const nameGrid = name();
// The width in full-size characters: the half-size cube, a gap of three cells, then the name.
// With the name's empty first column, the gap is four cells, as in the logo.
const cols = cubeGrid[0].length + 6 + nameGrid[0].length * 2;

export function AsciiWordmark() {
  return (
    <div className="ascii-wordmark" aria-hidden="true" style={{ '--cols': cols } as React.CSSProperties}>
      <Art grid={cubeGrid} className="ascii-cube" />
      <Art grid={nameGrid} className="ascii-name" />
    </div>
  );
}
