import { Crucible } from './Crucible';
import { links, version } from './release';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="footer-note">
          <Crucible size={3} eyes="shut" />
          <div>
          <p>Pixel Foundry {version}. Free under the MIT license.</p>
          <p className="muted">Built with Pixel Foundry. The crucible is asleep.</p>
          </div>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <a href={links.components}>Components</a>
          <a href={links.docs}>Docs</a>
          <a href={links.github}>GitHub</a>
          <a href={links.npm}>npm</a>
          <a href={links.changelog}>Changelog</a>
          <a href={links.license}>License and credits</a>
        </nav>
      </div>
    </footer>
  );
}
