/** Copy buttons for pages that are rendered to HTML and don't load React. No React in this file. */
import { blockedMessage, copyText, resultDuration } from './copy-text';

const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();

/**
 * Makes every `PixelCopyButton` and `PixelCodeBlock` in server-rendered HTML work. Call it once per page.
 * Buttons that React has hydrated are left to React.
 */
export function enableCopyButtons(): void {
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button[data-px-copy]') : null;
    if (button) void copy(button);
  });
}

async function copy(button: HTMLButtonElement) {
  const code = button.closest('.px-code-block, .px-code-command')?.querySelector('code');
  const result = await copyText(button.dataset.pxCopy ?? '', code);
  const copied = result === 'copied';
  const copiedLabel = button.querySelector('.px-copy-labels')?.lastElementChild?.textContent ?? '';

  show(button, copied, copied ? copiedLabel : blockedMessage(!!code));
  clearTimeout(timers.get(button));
  timers.set(button, setTimeout(() => show(button, false, ''), resultDuration));
}

/** Makes the same changes to the HTML as PixelCopyButton does in React. */
function show(button: HTMLButtonElement, copied: boolean, message: string) {
  const labels = button.querySelector('.px-copy-labels');
  labels?.firstElementChild?.toggleAttribute('data-hidden', copied);
  labels?.lastElementChild?.toggleAttribute('data-hidden', !copied);
  const status = button.nextElementSibling;
  if (status?.getAttribute('role') === 'status') status.textContent = message;
}
