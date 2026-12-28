import { Menu } from '@base-ui/react/menu';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { languageKey, linkTo, localeOf, locales, useText } from './locale';

/** Remembers the choice, so the main address opens in it next time. See scripts/build.mjs. */
function remember(tag: string) {
  try { localStorage.setItem(languageKey, tag); } catch { /* Storage is blocked. The link still works. */ }
}

/** The footer's language menu. Each language is its own page, so these are links. */
export function LanguageMenu() {
  const { tag, language } = useText();
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className="px-button ghost sm language-button" aria-label={`${language}: ${localeOf(tag).name}`}>
        {localeOf(tag).name} <Icon name="down" size={12} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="px-positioner" side="top" sideOffset={8} align="center">
          <Menu.Popup className="px-popup px-action-popup">
            {locales.map((locale) => (
              <Menu.LinkItem key={locale.tag} className="px-menu-item language-item" href={linkTo(tag, locale.tag)} lang={locale.tag} hrefLang={locale.tag} aria-current={locale.tag === tag ? 'page' : undefined} onClick={() => remember(locale.tag)}>
                {locale.name}{locale.tag === tag && <Icon name="check" size={12} />}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
