import { Menu } from '@base-ui/react/menu';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { linkTo, localeOf, locales, useText } from './locale';

/** The header's language menu. Each language is its own page, so these are links. */
export function LanguageMenu() {
  const { tag, language } = useText();
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className="px-button ghost sm language-button" aria-label={`${language}: ${localeOf(tag).name}`}>
        {localeOf(tag).name} <Icon name="down" size={12} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="px-positioner" sideOffset={8} align="end">
          <Menu.Popup className="px-popup px-action-popup">
            {locales.map((locale) => (
              <Menu.LinkItem key={locale.tag} className="px-menu-item language-item" href={linkTo(tag, locale.tag)} lang={locale.tag} hrefLang={locale.tag} aria-current={locale.tag === tag ? 'page' : undefined}>
                {locale.name}{locale.tag === tag && <Icon name="check" size={12} />}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** The same links in a row, for the phone menu and the footer. They work without JavaScript. */
export function LanguageLinks({ className = '' }: { className?: string }) {
  const { tag, language } = useText();
  return (
    <nav className={`language-links ${className}`} aria-label={language}>
      {locales.map((locale) => (
        <a key={locale.tag} href={linkTo(tag, locale.tag)} lang={locale.tag} hrefLang={locale.tag} aria-current={locale.tag === tag ? 'page' : undefined}>{locale.name}</a>
      ))}
    </nav>
  );
}
