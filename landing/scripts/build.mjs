// Builds one page for each language into dist/, then renders them to HTML so the
// copy is readable without JavaScript.
//
// Set SITE_URL (for example https://example.com/) to add the canonical link,
// the links between languages and the social image. They need a full address, so
// they are left out without it.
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

const { render, locales, linkTo } = await import(new URL('entry-server.js', serverDir).href);
const fonts = await readdir(new URL('dist/assets/', root));
const site = process.env.SITE_URL && new URL(process.env.SITE_URL).href;

for (const { tag, path } of locales) {
  const page = new URL(`dist/${path}index.html`, root);
  const html = await readFile(page, 'utf8');
  const home = linkTo(tag, 'en');
  const names = ['geist', ...(tag === 'ar' || tag === 'fa' ? ['handjet-arabic'] : tag === 'he' ? ['handjet-hebrew'] : [])];
  const head = fonts
    .filter((file) => file.endsWith('.woff2') && names.some((name) => file.startsWith(`${name}-`)))
    .map((file) => `<link rel="preload" href="${home}assets/${file}" as="font" type="font/woff2" crossorigin>`);

  if (site) {
    const image = new URL('social.png', site).href;
    head.push(
      `<link rel="canonical" href="${site}${path}">`,
      ...locales.map((other) => `<link rel="alternate" hreflang="${other.tag}" href="${site}${other.path}">`),
      `<link rel="alternate" hreflang="x-default" href="${site}">`,
      `<meta property="og:url" content="${site}${path}">`,
      `<meta property="og:image" content="${image}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="The Pixel Foundry logo and the words Pixel-art components for React, beside a settings panel and a class picker made with its components, and its crucible character in a wizard hat">',
      '<meta name="twitter:card" content="summary_large_image">',
    );
  }

  await writeFile(page, html
    .replace('</head>', () => `  ${head.join('\n  ')}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(tag)}</div>`));
  console.log(`Prerendered dist/${path}index.html`);
}
await rm(serverDir, { recursive: true, force: true });
