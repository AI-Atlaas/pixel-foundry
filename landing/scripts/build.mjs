// Builds the page into dist/, then renders it to HTML so the copy is readable
// without JavaScript.
//
// Set SITE_URL (for example https://example.com/) to add the canonical link and
// the social image. Both need a full address, so they are left out without it.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const root = new URL('..', import.meta.url);
const serverDir = new URL('node_modules/.prerender/', root);

await build();
await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: 'node_modules/.prerender', emptyOutDir: true, copyPublicDir: false },
  ssr: { noExternal: true },
});

const { render } = await import(new URL('entry-server.js', serverDir).href);
const page = new URL('dist/index.html', root);
let html = await readFile(page, 'utf8');

const head = (await readdir(new URL('dist/assets/', root)))
  .filter((file) => /^geist-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="./assets/${file}" as="font" type="font/woff2" crossorigin>`);

if (process.env.SITE_URL) {
  const site = new URL(process.env.SITE_URL).href;
  const image = new URL('social.png', site).href;
  head.push(
    `<link rel="canonical" href="${site}">`,
    `<meta property="og:url" content="${site}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="The Pixel Foundry logo and the words Pixel-art components for React, beside a settings panel and a class picker made with its components, and its crucible character in a wizard hat">',
    '<meta name="twitter:card" content="summary_large_image">',
  );
}

html = html
  .replace('</head>', () => `  ${head.join('\n  ')}\n</head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
await writeFile(page, html);
await rm(serverDir, { recursive: true, force: true });
console.log('Prerendered dist/index.html');
