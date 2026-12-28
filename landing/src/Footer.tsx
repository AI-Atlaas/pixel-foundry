import { PixelButton } from '@ai-atlaas/pixel-foundry';
import { AsciiWordmark } from './AsciiWordmark';
import { LanguageLinks } from './LanguageMenu';
import { useText } from './locale';
import { links, version } from './release';

export function Footer() {
  const { footer: t, header, install } = useText();
  const columns = [
    { title: t.product, items: [[header.components, links.components], [header.palettes, '#worlds'], [install, '#install']] },
    { title: t.docs, items: [[t.quickStart, links.quickStart], [t.documentation, links.docs], [t.changelog, links.changelog]] },
    { title: t.project, items: [['GitHub', links.github], ['npm', links.npm], [t.license, links.license]] },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p>{t.text}</p>
            <div className="row">
              <PixelButton size="sm" nativeButton={false} render={<a href="#install" />}>{install}</PixelButton>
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
        <div className="footer-bottom">
          <span>Pixel Foundry {version}</span>
          <LanguageLinks />
          <span>{t.free}</span>
        </div>
        <div className="footer-art"><AsciiWordmark /></div>
      </div>
    </footer>
  );
}
