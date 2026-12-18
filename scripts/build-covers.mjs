// Draws the README and docs cover images from scripts/covers/covers.tsx, using the package's own source.
//
//   npm run covers
//
// Writes docs/.gitbook/assets/hero.png and palettes.png at 2x, and landing/public/social.png at 1x. Needs Chrome, Chromium or Edge; set
// CHROME_PATH if it isn't found. Run `npm run build` first (`npm run covers` does), since the page
// uses dist/styles.css and its fonts.
import { build } from 'esbuild';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const assets = join(root, 'docs/.gitbook/assets');
const covers = [
  { view: 'hero', width: 1600, height: 900, out: join(assets, 'hero.png') },
  { view: 'palettes', width: 1600, height: 690, out: join(assets, 'palettes.png') },
  // The landing's share image, at 1x: its size is in the page's og:image tags (landing/scripts/build.mjs).
  { view: 'social', width: 1200, height: 630, scale: 1, out: join(root, 'landing/public/social.png') },
];

const work = mkdtempSync(join(tmpdir(), 'pixel-foundry-covers-'));
let chrome;
try {
  if (!existsSync(join(root, 'dist/styles.css'))) fail('dist/styles.css is missing. Run `npm run build` first.');
  await bundle(work);
  chrome = await launchChrome(work);
  const page = await openPage(chrome.port);
  for (const cover of covers) {
    const png = await shoot(page, pathToFileURL(join(work, 'index.html')).href, cover);
    writeFileSync(cover.out, png);
    const scale = cover.scale ?? 2;
    console.log(`${cover.out.slice(root.length)}  ${cover.width * scale}x${cover.height * scale}`);
  }
  page.close();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  chrome?.process.kill();
  await new Promise((resolve) => setTimeout(resolve, 300));
  rmSync(work, { recursive: true, force: true });
}

async function bundle(out) {
  await build({
    entryPoints: [join(root, 'scripts/covers/covers.tsx')],
    bundle: true,
    outdir: out,
    entryNames: 'covers',
    format: 'iife',
    jsx: 'automatic',
    minify: true,
    logLevel: 'warning',
    define: { 'process.env.NODE_ENV': '"production"' },
    loader: { '.woff2': 'file', '.ttf': 'file' },
  });
  writeFileSync(join(out, 'index.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="covers.css"></head><body><div id="root"></div><script src="covers.js"></script></body></html>\n');
}

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const home = process.env.HOME ?? '';
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ];
  // Puppeteer's download, if there is one.
  const cache = join(home, '.cache/puppeteer/chrome-headless-shell');
  if (existsSync(cache)) {
    for (const version of readdirSync(cache)) {
      for (const dir of readdirSync(join(cache, version))) candidates.push(join(cache, version, dir, 'chrome-headless-shell'));
    }
  }
  return candidates.find((path) => existsSync(path)) ?? fail('Chrome not found. Set CHROME_PATH to Chrome, Chromium or Edge.');
}

async function launchChrome(work) {
  const profile = join(work, 'profile');
  const child = spawn(findChrome(), [
    '--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--allow-file-access-from-files', 'about:blank',
  ], { stdio: 'ignore' });
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  if (!existsSync(portFile)) { child.kill(); fail('Chrome did not start.'); }
  await sleep(100);
  return { process: child, port: Number(readFileSync(portFile, 'utf8').split('\n')[0]) };
}

// A small DevTools Protocol client for one page, so the script needs no extra dependencies.
async function openPage(port) {
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  return { send, close: () => socket.close() };
}

async function shoot(page, url, { view, width, height, scale = 2 }) {
  await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: false });
  await page.send('Page.navigate', { url: `${url}?view=${view}` });
  for (let i = 0; ; i++) {
    const { result } = await page.send('Runtime.evaluate', { expression: "document.body?.hasAttribute('data-ready') ?? false" });
    if (result.value) break;
    if (i === 150) fail(`The ${view} cover did not finish drawing.`);
    await sleep(100);
  }
  const { data } = await page.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height, scale: 1 } });
  return Buffer.from(data, 'base64');
}

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function fail(message) { throw new Error(message); }
