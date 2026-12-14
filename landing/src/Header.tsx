import { links } from './release';

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container header-row">
        <a className="wordmark" href="#top">Pixel Foundry</a>
        <nav aria-label="Main" className="header-nav">
          <a className="wide-only" href="#workshop">Workshop</a>
          <a className="wide-only" href="#worlds">Palettes</a>
          <a className="wide-only" href="#install">Install</a>
          <a href={links.docs}>Docs</a>
          <a className="wide-only" href={links.github}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
