import { PixelButton } from '@ai-atlaas/pixel-foundry';
import { AsciiWordmark } from './AsciiWordmark';
import { links, version } from './release';

const columns = [
  { title: 'Product', items: [['Components', links.components], ['Palettes', '#worlds'], ['Install', '#install']] },
  { title: 'Docs', items: [['Quick start', links.quickStart], ['Documentation', links.docs], ['Changelog', links.changelog]] },
  { title: 'Project', items: [['GitHub', links.github], ['npm', links.npm], ['License and credits', links.license]] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p>Pixel-art components for React, built on Base UI. Free and open source.</p>
            <div className="row">
              <PixelButton size="sm" nativeButton={false} render={<a href="#install" />}>Install</PixelButton>
              <PixelButton size="sm" variant="outline" nativeButton={false} render={<a href={links.github} />}>GitHub</PixelButton>
            </div>
          </div>
          <div className="footer-links">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="footer-column">
                <h2>{column.title}</h2>
                {column.items.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
              </nav>
            ))}
          </div>
        </div>
        <p className="footer-bottom">
          <span>Pixel Foundry {version}</span>
          <span>Free under the MIT license</span>
        </p>
        <div className="footer-art"><AsciiWordmark /></div>
      </div>
    </footer>
  );
}
