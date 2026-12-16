import { createRoot, hydrateRoot } from 'react-dom/client';
import '@ai-atlaas/pixel-foundry/styles.css';
import '@ai-atlaas/pixel-foundry/base.css';
import '@ai-atlaas/pixel-foundry/themes/night-garden.css';
import './site.css';
import { App } from './App';

const root = document.getElementById('root')!;
// The built page is prerendered. The dev server starts with an empty root.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
