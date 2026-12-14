export type Controls = {
  bridge: boolean;
  lift: number;
  blocks: string[];
  spring: number;
  cart: string;
};

export const startControls: Controls = { bridge: false, lift: 0, blocks: ['Middle'], spring: 2, cart: 'right' };

export const columns = 26;
export const rows = 11;

export type Level = {
  name: string;
  /** The palette the page wears on this level. */
  preset: string;
  component: string;
  /** What the mould makes. */
  casting: string;
  hint: string;
  /** Where the cable from the control panel reaches the machine, in tiles. */
  cable: [x: number, y: number];
  /** # ground, ~ melt, o pixel to collect, S start, M mould, v spikes, J spring */
  map: string[];
};

export const levels: Level[] = [
  {
    name: 'The bridge',
    preset: 'night-garden',
    component: 'PixelSwitch',
    casting: 'switch',
    hint: 'Turn on the bridge, then walk right to the mould.',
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
    name: 'The lift',
    preset: 'parchment',
    component: 'PixelSlider',
    casting: 'slider',
    hint: 'Stand on the lift, then drag the slider to the top.',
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
    name: 'The blocks',
    preset: 'pocket',
    component: 'PixelCheckboxGroup',
    casting: 'checkbox',
    hint: 'Two blocks help you cross. One is in the way.',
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
    name: 'The spring',
    preset: 'arcade',
    component: 'PixelNumberField',
    casting: 'number field',
    hint: 'Set the spring, then step on it. Mind the spikes.',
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
    name: 'The cart',
    preset: 'ocean',
    component: 'PixelToggleGroup',
    casting: 'toggle group',
    hint: 'Call the cart left and hop on. Send it right, and jump the post.',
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
