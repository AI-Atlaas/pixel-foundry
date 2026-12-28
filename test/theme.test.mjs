import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, presets, tokens, foregroundFor, presetCSS } from '../dist/theme.js';

const lum = (hex) => {
  const [r, g, b] = hex.match(/[a-f0-9]{2}/gi).map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('every preset meets WCAG AA text contrast in light and dark', () => {
  for (const p of presets) for (const dark of [false, true]) {
    const t = tokens({ ...defaults, preset: p.id, dark });
    for (const [fg, bg] of [
      ['--foreground', '--background'], ['--muted-foreground', '--card'],
      ['--muted-foreground', '--background'], ['--primary-foreground', '--primary'],
    ]) {
      const r = ratio(t[fg], t[bg]);
      assert.ok(r >= 4.5, `${p.id} ${dark ? 'dark' : 'light'} ${fg}/${bg} = ${r.toFixed(2)}`);
    }
  }
});

test('custom accents get a readable foreground', () => {
  for (const c of ['#ffffff', '#000000', '#ce4224', '#00ff00', '#eedd99']) assert.ok(ratio(c, foregroundFor(c)) >= 4.5);
});

test('geometry settings map to tokens', () => {
  const t = tokens({ ...defaults, pixel: 3, shadow: 8, density: 'compact' });
  assert.equal(t['--pixel'], '3px');
  assert.equal(t['--pixel-shadow'], '8px');
  assert.equal(t['--control-height'], '32px');
  assert.equal(tokens(defaults)['--control-height'], '40px');
});

test('pixel cursors click on a drawn pixel', () => {
  const t = tokens(defaults);
  for (const name of ['arrow', 'pointer', 'grab']) {
    const [, uri, x, y] = t[`--cursor-${name}`].match(/^url\("data:image\/svg\+xml,([^"]+)"\) (\d+) (\d+), /);
    const svg = decodeURIComponent(uri);
    const scale = Number(svg.match(/width="(\d+)"/)[1]) / 16;
    const [px, py] = [Math.floor(x / scale), Math.floor(y / scale)];
    const runs = [...svg.matchAll(/M(\d+) (\d+)h(\d+)/g)].map((m) => m.slice(1).map(Number));
    assert.ok(runs.every(([left, top, width]) => left + width <= 16 && top < 16), `${name} fits the 16×16 grid`);
    assert.ok(runs.some(([left, top, width]) => top === py && px >= left && px < left + width), `${name} clicks at ${px},${py}`);
  }
});

test('preset CSS has light and dark blocks', () => {
  const css = presetCSS('ocean');
  assert.match(css, /:root \{[\s\S]*color-scheme: light;/);
  assert.match(css, /\.dark, \[data-theme="dark"\] \{[\s\S]*color-scheme: dark;/);
});

test('presets can set their own fonts', () => {
  const night = tokens({ ...defaults, preset: 'night-garden' });
  assert.match(night['--font-pixel'], /^"Geist Pixel"/);
  const parchment = tokens({ ...defaults, preset: 'parchment' });
  assert.equal(parchment['--font-pixel'], '"Pixelify Sans", monospace');
});

test('every preset reads in Geist Sans and shows code in Geist Mono by default', () => {
  for (const p of presets) {
    const t = tokens({ ...defaults, preset: p.id });
    assert.match(t['--font-body'], /^"Geist Sans"/, p.id);
    assert.match(t['--font-mono'], /^"Geist Mono"/, p.id);
  }
});

test('quiet lines sit between the background and the ink', () => {
  for (const p of presets) for (const dark of [false, true]) {
    const t = tokens({ ...defaults, preset: p.id, dark });
    const strong = ratio(t['--border'], t['--background']);
    const line = ratio(t['--line'], t['--background']);
    const faint = ratio(t['--line-faint'], t['--background']);
    assert.ok(strong > line && line > faint && faint > 1, `${p.id} ${dark ? 'dark' : 'light'}: ${strong.toFixed(2)} / ${line.toFixed(2)} / ${faint.toFixed(2)}`);
  }
});
