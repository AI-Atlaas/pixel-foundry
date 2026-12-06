// Every component must be documented: a page with an import line, linked from the navigation and the
// catalog, and a live demo once it has been released.
// See "Adding a component" in docs/contributing/development.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import * as pixelFoundry from '../dist/index.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const components = Object.keys(pixelFoundry).filter((name) => /^Pixel[A-Z]/.test(name) && typeof pixelFoundry[name] === 'function');
const pages = readdirSync(new URL('../docs/components/', import.meta.url))
  .filter((file) => file.endsWith('.md') && file !== 'README.md')
  .map((file) => ({ file, text: read(`docs/components/${file}`) }));
const summary = read('docs/SUMMARY.md');
const catalog = read('docs/components/README.md');
const changelog = read('docs/contributing/changelog.md');
const demoDir = 'gitbook-integration/frame/demos';
const demos = JSON.parse(read(`${demoDir}/demos.json`)).map((demo) => demo.id);

const importsOf = (text) => [...text.matchAll(/import \{([^}]*)\} from '@ai-atlaas\/pixel-foundry'/g)]
  .flatMap((match) => match[1].split(',').map((name) => name.replace(/\btype\b/, '').trim()))
  .filter((name) => components.includes(name));
const demoOf = (text) => /\{% @pixel-foundry\/demo demo="([^"]+)" %\}/.exec(text)?.[1];

// The changelog sections that may still lack a demo: Unreleased, and the latest release, since demos
// build from the published package and can only be added after it's on npm.
const versionHeadings = [...changelog.matchAll(/^## (?!Unreleased).*$/gm)];
const recent = changelog.slice(0, versionHeadings[1]?.index ?? changelog.length);

test('every component has a docs page with an import line', () => {
  const documented = new Set(pages.flatMap((page) => importsOf(page.text)));
  const missing = components.filter((name) => !documented.has(name));
  assert.deepEqual(missing, [], `Add a page in docs/components/ with an "import { … } from '@ai-atlaas/pixel-foundry'" line for: ${missing.join(', ')}`);
});

test('every docs page is in the navigation and every component page is in the catalog', () => {
  for (const { file, text } of pages) {
    assert.ok(summary.includes(`(components/${file})`), `Link docs/components/${file} in docs/SUMMARY.md`);
    if (importsOf(text).length) assert.ok(catalog.includes(`(${file})`), `Link ${file} in the catalog in docs/components/README.md`);
  }
});

test('every released component page has a live demo that exists', () => {
  for (const { file, text } of pages) {
    const demo = demoOf(text);
    if (demo) {
      assert.ok(demos.includes(demo), `${file} embeds demo "${demo}", which isn't in ${demoDir}/demos.json`);
      continue;
    }
    const names = importsOf(text);
    const unreleased = names.length > 0 && names.every((name) => recent.includes(name));
    assert.ok(unreleased, `${file} has no live demo. Add ${demoDir}/<id>.tsx, list it in demos.json and embed it on the page (see "Live demos" in docs/contributing/development.md).`);
  }
});

test('every listed demo has a file', () => {
  for (const id of demos) assert.ok(existsSync(new URL(`../${demoDir}/${id}.tsx`, import.meta.url)), `${demoDir}/demos.json lists "${id}", but ${id}.tsx is missing`);
});
