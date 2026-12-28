import { useState } from 'react';
import { Drawer } from '@base-ui/react/drawer';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { LanguageLinks, LanguageMenu } from './LanguageMenu';
import { localeOf, useText } from './locale';
import { Logo } from './Logo';
import { links, minorVersion } from './release';

export function Header() {
  const [open, setOpen] = useState(false);
  const text = useText();
  const t = text.header;
  const sections = [
    { href: '#workshop', label: t.workshop },
    { href: '#components', label: t.components },
    { href: '#worlds', label: t.palettes },
    { href: '#languages', label: t.languages },
    { href: '#faq', label: t.faq },
  ];
  return (
    <>
      <a className="skip-link" href="#main">{text.skip}</a>
      <div className="announce">
        <span className="announce-chip">{t.new}</span>
        <a href={links.changelog}><span>{t.announcement(minorVersion)}</span><Icon name="arrow" size={12} /></a>
      </div>
      <header className="header">
        <div className="container header-row">
          <a className="wordmark" href="#top" aria-label={t.home}><Logo withName /></a>
          <nav aria-label={t.main} className="header-nav">
            {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href={links.docs}>{t.docs}</a>
          </nav>
          <div className="header-actions">
            <a className="header-link" href={links.github}>GitHub</a>
            <LanguageMenu />
            <a className="px-button sm" href="#install">{text.install}</a>
            <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection={localeOf(text.tag).rtl ? 'left' : 'right'}>
              <Drawer.Trigger className="px-icon-control menu-button" aria-label={t.menu}><Icon name="menu" /></Drawer.Trigger>
              <Drawer.Portal>
                <Drawer.Backdrop className="px-backdrop" />
                <Drawer.Viewport className="px-drawer-viewport">
                  <Drawer.Popup className="px-drawer menu-drawer">
                    <Drawer.Content>
                      <div className="px-overlay-heading">
                        <Drawer.Title className="px-overlay-title">Pixel Foundry</Drawer.Title>
                        <Drawer.Close className="px-icon-control" aria-label={t.closeMenu}><Icon name="close" /></Drawer.Close>
                      </div>
                      <nav aria-label={t.menu} className="menu-list" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
                        {sections.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
                        <a href="#install">{text.install}</a>
                        <a href={links.docs}>{t.docs}</a>
                        <a href={links.github}>GitHub</a>
                      </nav>
                      <LanguageLinks className="menu-languages" />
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
