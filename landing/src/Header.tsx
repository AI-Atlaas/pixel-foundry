import { useState } from 'react';
import { Drawer } from '@base-ui/react/drawer';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { Logo } from './Logo';
import { links, minorVersion } from './release';

const sections = [
  { href: '#workshop', label: 'Workshop' },
  { href: '#components', label: 'Components' },
  { href: '#worlds', label: 'Palettes' },
  { href: '#languages', label: 'Languages' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announce">
        <span className="announce-chip">New</span>
        <a href={links.changelog}><span>Pixel Foundry {minorVersion} is out. See what's new</span><Icon name="arrow" size={12} /></a>
      </div>
      <header className="header">
        <div className="container header-row">
          <a className="wordmark" href="#top" aria-label="Pixel Foundry home"><Logo withName /></a>
          <nav aria-label="Main" className="header-nav">
            {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href={links.docs}>Docs</a>
          </nav>
          <div className="header-actions">
            <a className="header-link" href={links.github}>GitHub</a>
            <a className="px-button sm" href="#install">Install</a>
            <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection="right">
              <Drawer.Trigger className="px-icon-control menu-button" aria-label="Menu"><Icon name="menu" /></Drawer.Trigger>
              <Drawer.Portal>
                <Drawer.Backdrop className="px-backdrop" />
                <Drawer.Viewport className="px-drawer-viewport">
                  <Drawer.Popup className="px-drawer menu-drawer">
                    <Drawer.Content>
                      <div className="px-overlay-heading">
                        <Drawer.Title className="px-overlay-title">Pixel Foundry</Drawer.Title>
                        <Drawer.Close className="px-icon-control" aria-label="Close menu"><Icon name="close" /></Drawer.Close>
                      </div>
                      <nav aria-label="Menu" className="menu-list" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
                        {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
                        <a href="#install">Install</a>
                        <a href={links.docs}>Docs</a>
                        <a href={links.github}>GitHub</a>
                      </nav>
                    </Drawer.Content>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.Root>
          </div>
        </div>
      </header>
    </>
  );
}
