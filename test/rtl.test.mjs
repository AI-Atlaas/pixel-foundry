// The styles must work in right-to-left pages, so they use logical properties (inline-start, inline-end)
// instead of left and right. See "Right-to-left pages" in docs/design-system/accessibility.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Rules where left or right is right in both directions, or that have a :dir(rtl) rule beside them.
const allowed = new Set([
  '.px-switch-thumb[data-checked]',
  '.px-switch-thumb[data-checked]:dir(rtl)',
  '.px-progress-indicator',
  '.px-progress-indicator:dir(rtl)',
  '.px-dialog', // centred
  '.px-drawer', // follows the finger
  '.px-code-command code, .px-code-block pre', // code is always left to right
]);

function isOneSided(property, value) {
  if (/^(left|right|float)$/.test(property) || /^(margin|padding|border|scroll-margin|scroll-padding)-(left|right)/.test(property)) return true;
  if (/^border-(top|bottom)-(left|right)-radius$/.test(property)) return true;
  if (property === 'text-align') return /left|right/.test(value);
  if (property === 'transform') return /translateX/.test(value);
  if (/^(margin|padding|inset)$/.test(property)) {
    const sides = value.match(/(?:[^\s(]|\((?:[^()]|\([^()]*\))*\))+/g) ?? [];
    return sides.length === 4 && sides[1] !== sides[3];
  }
  return /gradient\(to (left|right)/.test(value);
}

function oneSidedRules(css) {
  const found = [];
  for (const [, selector, body] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
    for (const declaration of body.split(';')) {
      const colon = declaration.indexOf(':');
      if (colon > 0 && isOneSided(declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim())) {
        found.push({ selector: selector.trim().replace(/\s+/g, ' '), declaration: declaration.trim() });
      }
    }
  }
  return found;
}

test('styles have no one-sided rules that break right-to-left pages', () => {
  for (const file of ['styles.css', 'base.css']) {
    const css = readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8');
    for (const { selector, declaration } of oneSidedRules(css)) {
      assert.ok(allowed.has(selector), `${file}: "${selector}" sets "${declaration}". Use a logical property, or add it to the list in test/rtl.test.mjs.`);
    }
  }
});

test('the check finds one-sided rules', () => {
  const css = '.a{padding:1px 2px 3px 4px}.b{padding:1px 2px 1px 2px}.c{margin-left:1px}.d{text-align:start}@media print{.e{text-align:right}}';
  assert.deepEqual(oneSidedRules(css).map(({ selector }) => selector), ['.a', '.c', '.e']);
});
