import { readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// Facts about the release, read from the repo when the page builds, so nothing has to be updated by
// hand: the version from package.json (the release pull request bumps it), and the components from
// the docs catalog. A catalog entry counts as a component when its page imports it from the package,
// the same rule test/docs.test.mjs uses. Input and Badge, which are only CSS classes, are left out.
function releaseFacts() {
  const { version } = JSON.parse(read('package.json')) as { version: string };
  const kinds: Record<string, string> = { Actions: 'Action', Forms: 'Input', Overlays: 'Overlay', 'Menus & navigation': 'Menu', Display: 'Display' };
  const components = [...read('docs/components/README.md').matchAll(/^\| ([^|]+) \| (.+) \|$/gm)].flatMap(([, group, cells]) =>
    [...cells.matchAll(/\[([^\]]+)\]\(([a-z0-9-]+)\.md\)/g)]
      .filter(([, , page]) => /import \{[^}]*\bPixel[A-Z][^}]*\} from '@ai-atlaas\/pixel-foundry'/.test(read(`docs/components/${page}.md`)))
      .map(([, name, page]) => ({ name, page, kind: kinds[group.trim()] ?? group.trim() })));
  return { version, components };
}

export default defineConfig({
  // Relative URLs, so the page works at any address or subfolder.
  base: './',
  plugins: [react()],
  define: { __RELEASE__: JSON.stringify(releaseFacts()) },
  // The package is linked from the repo root, which has its own React.
  resolve: { dedupe: ['react', 'react-dom', '@base-ui/react'] },
  // One page for each language in src/locale.tsx.
  build: { rolldownOptions: { input: ['', 'fr/', 'ar/', 'he/', 'fa/', 'ja/', 'zh/'].map((path) => `${path}index.html`) } },
  server: { port: 5190, strictPort: true, fs: { allow: ['..'] } },
  preview: { port: 5191, strictPort: true },
});
