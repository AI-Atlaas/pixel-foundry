// enableCopyButtons() finds its buttons by the HTML that PixelCopyButton renders on the server, so these
// tests fail when one changes without the other.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PixelCodeBlock, PixelCopyButton } from '../dist/index.js';

const script = readFileSync(new URL('../dist/copy.js', import.meta.url), 'utf8');
const render = (component, props) => renderToStaticMarkup(createElement(component, props));

test('server-rendered copy buttons carry their text, labels and status', () => {
  const html = render(PixelCopyButton, { text: 'a "quoted" <tag>\nline 2' });
  assert.match(html, /<button[^>]* data-px-copy="a &quot;quoted&quot; &lt;tag&gt;\nline 2"/);
  assert.match(html, /<span class="px-copy-labels"><span>Copy<\/span><span data-hidden="true">Copied<\/span><\/span><\/button><span class="px-visually-hidden" role="status"><\/span>$/);
});

test('code blocks have a copy button and a code element to select', () => {
  for (const variant of ['command', 'block']) {
    const html = render(PixelCodeBlock, { variant, label: 'Install', code: 'npm install react' });
    assert.match(html, new RegExp(`^<div class="px-code-${variant}"`));
    assert.match(html, /<code>/);
    assert.match(html, /data-px-copy="npm install react"/);
  }
});

test('the copy script loads no React', () => {
  assert.doesNotMatch(script, /\bimport\b|\brequire\b/);
});
