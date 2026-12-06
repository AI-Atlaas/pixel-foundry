import test from 'node:test';
import assert from 'node:assert/strict';
import { highlightCode, languageFromName } from '../dist/index.js';

const samples = {
  tsx: `import { PixelButton } from '@ai-atlaas/pixel-foundry';\n// Say hello\nexport function App() {\n  const [n, setN] = useState<number>(0);\n  return <PixelButton size="sm" onClick={() => setN(n + 1)}>Hello</PixelButton>;\n}`,
  css: `.px-card:hover { color: var(--primary); margin: -4px 1.5rem; } /* note */`,
  html: `<!-- note --><button class="px-button" disabled>Go</button>`,
  json: `{"name": "x", "version": 1.2, "private": true}`,
  bash: `npm install @ai-atlaas/pixel-foundry --save # note`,
  text: `const a = 1;`,
};
const typed = (tokens) => tokens.filter(([type]) => type).map(([type, text]) => `${type}:${text}`);

test('joining the tokens gives back the code', () => {
  for (const [language, code] of Object.entries(samples)) {
    assert.equal(highlightCode(code, language).map(([, text]) => text).join(''), code, language);
  }
});

test('colours the main parts of each language', () => {
  const tsx = typed(highlightCode(samples.tsx, 'tsx'));
  for (const part of ['keyword:import', "string:'@ai-atlaas/pixel-foundry'", 'comment:// Say hello', 'function:App', 'function:useState', 'number:0', 'tag:PixelButton', 'attr:size', 'string:"sm"']) {
    assert.ok(tsx.includes(part), part);
  }
  assert.ok(!tsx.includes('tag:number'), 'a generic is not a JSX tag');
  assert.deepEqual(typed(highlightCode(samples.css, 'css')).slice(0, 4), ['tag:.px-card', 'property:color', 'function:var', 'attr:--primary']);
  assert.deepEqual(typed(highlightCode(samples.html, 'html')), ['comment:<!-- note -->', 'tag:button', 'attr:class', 'string:"px-button"', 'attr:disabled', 'tag:button']);
  assert.deepEqual(typed(highlightCode(samples.json, 'json')), ['property:"name"', 'string:"x"', 'property:"version"', 'number:1.2', 'property:"private"', 'number:true']);
  assert.deepEqual(typed(highlightCode(samples.bash, 'bash')), ['function:npm', 'attr:--save', 'comment:# note']);
  assert.deepEqual(typed(highlightCode(samples.text, 'text')), []);
});

test('works out the language from a file name', () => {
  assert.equal(languageFromName('App.tsx'), 'tsx');
  assert.equal(languageFromName('setup.mjs'), 'js');
  assert.equal(languageFromName('install.sh'), 'bash');
  assert.equal(languageFromName('Your theme'), 'text');
});
