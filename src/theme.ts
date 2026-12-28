/** Pixel Foundry theme engine. No React, safe to import on the server or in build scripts. */
export type Settings = { preset: string; dark: boolean; pixel: number; shadow: number; density: string; grid: boolean; accent: string; pixelCursor: boolean; clickSparks: boolean };
export const defaults: Settings = { preset: 'night-garden', dark: true, pixel: 2, shadow: 3, density: 'comfortable', grid: true, accent: '', pixelCursor: true, clickSparks: true };
/** Fonts for presets that don't set their own `fontPixel` / `fontBody` / `fontMono`. */
const DEFAULT_FONT_PIXEL = '"Pixelify Sans", monospace';
const DEFAULT_FONT_BODY = '"Geist Sans", system-ui, sans-serif';
const DEFAULT_FONT_MONO = '"Geist Mono", "IBM Plex Mono", monospace';

export type Preset = {
  id: string; name: string; note: string; colors: string[]; light: string[]; dark: string[];
  /** CSS font-family for titles and display text. Defaults to Pixelify Sans. */
  fontPixel?: string;
  /** CSS font-family for body text and controls. Defaults to Geist Sans. */
  fontBody?: string;
  /** CSS font-family for code, commands and small labels. Defaults to Geist Mono. */
  fontMono?: string;
};

export const presets: Preset[] = [
  { id: 'night-garden', name: 'Night Garden', note: 'Mint pixels after midnight', fontPixel: '"Geist Pixel", "Pixelify Sans", monospace', colors: ['#150525','#342242','#2cd47d','#c9b8dc'], light: ['#effbf4','#f9fffc','#150525','#62516d','#dcefe4','#187346','#ffffff','#cbf2dd'], dark: ['#150525','#211032','#effbf4','#b6a8c6','#342242','#2cd47d','#150525','#264137'] },
  { id: 'parchment', name: 'Parchment', note: 'Warm & wonderfully analog', colors: ['#f5f2e9','#e5decc','#ce4224','#292820'], light: ['#f5f2e9','#fffdf6','#292820','#746e60','#eae5d9','#ce4224','#ffffff','#f8e5dc'], dark: ['#22211d','#2d2b25','#f4efdf','#b9b29f','#3b382e','#ff9879','#281c16','#50372c'] },
  { id: 'pocket', name: 'Pocket', note: 'A little handheld nostalgia', colors: ['#eef1d8','#b7c994','#3d622e','#253421'], light: ['#eef1d8','#f8fae9','#253421','#5e6d50','#dce5c5','#3d622e','#ffffff','#d3e4bc'], dark: ['#19251c','#233328','#e4efd6','#a9be9e','#324935','#b4d88b','#182517','#3a5131'] },
  { id: 'arcade', name: 'Arcade', note: 'Insert a little imagination', colors: ['#f2edfa','#dfd2f0','#7543c0','#302041'], light: ['#f2edfa','#fffbff','#302041','#705f7e','#e7def0','#7543c0','#ffffff','#e7d9fa'], dark: ['#21192d','#2c223b','#f1e8ff','#baabce','#40324e','#c6a0ff','#281737','#4c3567'] },
  { id: 'ocean', name: 'Ocean', note: 'Fresh from the save point', colors: ['#eaf2f3','#c7dfe2','#206979','#21363c'], light: ['#eaf2f3','#f9fdfd','#21363c','#536a70','#dce8ea','#206979','#ffffff','#d4e8ec'], dark: ['#17272e','#20343c','#e6f5f5','#a0bcc5','#304a53','#8bd4df','#162e33','#31515b'] },
];
/** Blend two #rrggbb colors; `weight` is the share of `a`. */
function mixHex(a: string, b: string, weight: number) {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map(i => Math.round(channel(a, i) * weight + channel(b, i) * (1 - weight)).toString(16).padStart(2, '0')).join('');
}
export function foregroundFor(hex: string) {
  const rgb = hex.match(/[0-9a-f]{2}/gi)?.map(x => parseInt(x,16)/255) ?? [1,1,1];
  const linear = rgb.map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
  const l = .2126*linear[0]+.7152*linear[1]+.0722*linear[2];
  return (l+.05)/.05 > 1.05/(l+.05) ? '#000000' : '#ffffff';
}
export function tokens(s: Settings): Record<string,string> {
  const p = presets.find(p => p.id === s.preset) ?? presets[0];
  const [bg,card,fg,muted,secondary,primary,primaryFg,accent] = s.dark ? p.dark : p.light;
  return { '--background':bg, '--foreground':fg, '--card':card, '--card-foreground':fg, '--popover':card, '--popover-foreground':fg, '--primary':s.accent || primary, '--primary-foreground':s.accent ? foregroundFor(s.accent) : primaryFg, '--secondary':secondary, '--secondary-foreground':fg, '--muted':secondary, '--muted-foreground':muted, '--accent':accent, '--accent-foreground':fg, '--border':fg, '--line':mixHex(fg, bg, 0.18), '--line-faint':mixHex(fg, bg, 0.09), '--input':muted, '--ring':fg, '--destructive':s.dark?'#ff9f99':'#ad2c25', '--destructive-foreground':s.dark?'#311b1a':'#ffffff', '--success':s.dark?'#b7d89a':'#3b6534', '--warning':s.dark?'#efd28b':'#805c13', '--radius':'0px', '--pixel':s.pixel+'px', '--pixel-shadow':s.shadow+'px', '--control-height':s.density==='compact'?'32px':'40px', '--font-pixel':p.fontPixel ?? DEFAULT_FONT_PIXEL, '--font-body':p.fontBody ?? DEFAULT_FONT_BODY, '--font-mono':p.fontMono ?? DEFAULT_FONT_MONO, '--shadow-color':s.dark ? mixHex(fg, bg, 0.45) : fg, '--desktop-font-size':'16px', '--mobile-font-size':'14px', ...cursorTokens(s.pixelCursor,s.accent||primary,fg) };
}
export function exportCSS(s:Settings) { return `/* Pixel Foundry · ${s.preset} · ${s.dark?'dark':'light'}\n * Semantic tokens compatible with shadcn/ui.\n * Add pixel-foundry.css and the React recipes for pixel geometry. */\n:root {\n${Object.entries(tokens(s)).map(([k,v])=>`  ${k}: ${v};`).join('\n')}\n  color-scheme: ${s.dark?'dark':'light'};\n}\n`; }

/** On-screen size of the pixel cursors in CSS pixels. The art is a 16×16 grid. */
const CURSOR_SIZE = 24;

/** Cursors drawn pixel by pixel: `X` is the outline, `.` is the fill, a space is empty. */
const CURSOR_ART: Record<string, string> = {
  arrow: `
X
XX
X.X
X..X
X...X
X....X
X.....X
X......X
X.......X
X........X
X.....XXXXX
X..X..X
X.X X..X
XX  X..X
X    X..X
     XX`,
  pointer: `
     XXXX
     X..X
     X..X
     X..X
     X..XXXX
     X..X..XXXX
 XXX X..X..X..X
X..XXX..X..X..X
X...XX........X
 X...X........X
  X...........X
  X...........X
   X..........X
    X........X
    X........X
    XXXXXXXXXX`,
  grab: `
      XXXXXXX
   XXXX..X..X
   X..X..X..XXXX
   X..X..X..X..X
   X..X..X..X..X
   X..X..X..X..X
   X..X..X..X..X
XXXX..X..X..X..X
X..X...........X
X..............X
 X.............X
  X............X
   X..........X
    X........X
    X........X
    XXXXXXXXXX`,
};

/** One SVG path covering every pixel of `art` marked with `mark`, a row of pixels at a time. */
function pixelPath(art: string, mark: string) {
  return art.slice(1).split('\n').flatMap((row, y) =>
    Array.from(row.matchAll(new RegExp(`[${mark}]+`, 'g')), (run) => `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`)).join('');
}

function cursorTokens(enabled:boolean,fill:string,ink:string):Record<string,string> {
 const shapes:Record<string,string>={text:'M4 1h8v2H9v10h3v2H4v-2h3V3H4z',blocked:'M5 1H11V2H13V3H14V5H15V11H14V13H13V14H11V15H5V14H3V13H2V11H1V5H2V3H3V2H5zM12 4H10V3H6V5H7V6H8V7H9V8H10V9H11V10H13V6H12zM9 10H8V9H7V8H6V7H5V6H3V10H4V12H6V13H10V11H9z'};
 // Click point of each cursor on the 16×16 grid: arrow tip, fingertip, I-beam center, palm, center of the no-entry sign.
 const hotspots:Record<string,[number,number]>={arrow:[0,0],pointer:[7,0],text:[8,8],grab:[8,8],blocked:[8,8]};
 const fallbacks:Record<string,string>={arrow:'auto',pointer:'pointer',text:'text',grab:'grab',blocked:'not-allowed'};
 // The blocked sign draws its outline outside the shape, so the thin ring and slash stay solid accent.
 const outlineOutside=new Set(['blocked']);
 const scale=CURSOR_SIZE/16;
 return Object.fromEntries(Object.keys(fallbacks).map((name)=>{
 const art=CURSOR_ART[name];
 const drawing=art
  ?`<path d="${pixelPath(art,'X')}" fill="${ink}"/><path d="${pixelPath(art,'.')}" fill="${fill}"/>`
  :`<path d="${shapes[name]}" fill="${fill}" fill-rule="evenodd" stroke="${ink}" stroke-width="1" stroke-linejoin="miter"${outlineOutside.has(name)?' paint-order="stroke"':''}/>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${CURSOR_SIZE}" height="${CURSOR_SIZE}" viewBox="0 0 16 16" shape-rendering="crispEdges">${drawing}</svg>`;
 const hotspot=hotspots[name].map((v)=>Math.round(v*scale)).join(' ');
 return [`--cursor-${name}`,enabled?`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot}, ${fallbacks[name]}`:fallbacks[name]];
 }));
}

export type PresetId = typeof presets[number]['id'];

/** Writes the theme tokens as CSS variables on an element (default: <html>). Browser only. */
export function applyTheme(settings: Partial<Settings> = {}, el: HTMLElement = document.documentElement) {
  const s = { ...defaults, ...settings };
  for (const [k, v] of Object.entries(tokens(s))) el.style.setProperty(k, v);
  el.style.colorScheme = s.dark ? 'dark' : 'light';
  el.classList.toggle('dark', s.dark);
}

/** Static stylesheet for one preset: light tokens on :root, dark tokens on .dark / [data-theme="dark"]. */
export function presetCSS(preset: string, settings: Partial<Settings> = {}) {
  const block = (dark: boolean) =>
    Object.entries(tokens({ ...defaults, ...settings, preset, dark })).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `/* Pixel Foundry theme · ${preset} */\n:root {\n${block(false)}\n  color-scheme: light;\n}\n.dark, [data-theme="dark"] {\n${block(true)}\n  color-scheme: dark;\n}\n`;
}
