export type Controls = {
  bridge: boolean;
  lift: number;
  blocks: string[];
  spring: number;
  cart: string;
};

/** The blocks' ids. The panel shows their names from src/locales/. */
export const blockNames = ['Left', 'Middle', 'Right'];

export const startControls: Controls = { bridge: false, lift: 0, blocks: ['Middle'], spring: 2, cart: 'right' };

export const columns = 26;
export const rows = 11;

/** Names and hints are in src/locales/, under game.machines, in the same order. */
export type Level = {
  /** The palette the page wears on this level. */
  preset: string;
  component: string;
  /** Where the cable from the control panel reaches the machine, in tiles. */
  cable: [x: number, y: number];
  /** # ground, ~ melt, o pixel to collect, S start, M mould, v spikes, J spring */
  map: string[];
};

export const levels: Level[] = [
  {
    preset: 'night-garden',
    component: 'PixelSwitch',
    cable: [10.5, 9],
    map: [
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '......o...................',
      '..........................',
      '.....###.....o............',
      '.S..................o..M..',
      '###########.....##########',
      '###########~~~~~##########',
    ],
  },
  {
    preset: 'parchment',
    component: 'PixelSlider',
    cable: [12.5, 9],
    map: [
      '..........................',
      '..........................',
      '...................o...M..',
      '..............############',
      '......o.......############',
      '.....###......############',
      '..............############',
      '..............############',
      '.S......o.....############',
      '###########...############',
      '##########################',
    ],
  },
  {
    preset: 'pocket',
    component: 'PixelCheckboxGroup',
    cable: [13, 4],
    map: [
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '.............o............',
      '.....o....................',
      '.S..................o..M..',
      '########..........########',
      '########~~~~~~~~~~########',
    ],
  },
  {
    preset: 'arcade',
    component: 'PixelNumberField',
    cable: [9.5, 8.6],
    map: [
      '.....#########............',
      '.....vvvvvvvvv............',
      '..........................',
      '.........o........o....M..',
      '............##############',
      '............##############',
      '............##############',
      '...o........##############',
      '.S.......J..##############',
      '##########################',
      '##########################',
    ],
  },
  {
    preset: 'ocean',
    component: 'PixelToggleGroup',
    cable: [12.5, 8],
    map: [
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '..........................',
      '.........o..o.............',
      '..........................',
      '.S..........#........o.M..',
      '#######.....#......#######',
      '#######~~~~~#~~~~~~#######',
    ],
  },
];

export const pixelsPerLevel = 3;
