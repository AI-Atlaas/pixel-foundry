export type CopyResult = 'copied' | 'blocked';

/** Puts text on the clipboard. If the browser blocks that, selects `fallback` so it can be copied by hand. */
export async function copyText(text: string, fallback?: Element | null): Promise<CopyResult> {
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    if (fallback) {
      window.getSelection()?.selectAllChildren(fallback);
      fallback.scrollIntoView({ block: 'nearest' });
    }
    return 'blocked';
  }
}

export const blockedMessage = (selected: boolean) => (selected ? 'Copying is blocked. The text is selected instead.' : 'Copying is blocked.');

/** How long a copy button shows its result. */
export const resultDuration = 2000;
