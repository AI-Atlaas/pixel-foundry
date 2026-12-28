import { createRoot, hydrateRoot } from 'react-dom/client';
import '@ai-atlaas/pixel-foundry/styles.css';
import '@ai-atlaas/pixel-foundry/base.css';
import '@ai-atlaas/pixel-foundry/themes/night-garden.css';
import './site.css';
import { App } from './App';
import type { Messages } from './locales/en';

/** Starts the page in one language. Each language has its own entry file, so it loads only its own text and fonts. */
export function start(text: Messages) {
  const root = document.getElementById('root')!;
  // The built page is prerendered. The dev server starts with an empty root.
  if (root.hasChildNodes()) hydrateRoot(root, <App text={text} />);
  else createRoot(root).render(<App text={text} />);
}
