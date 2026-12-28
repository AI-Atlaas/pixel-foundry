import { createContext, useContext } from 'react';
import type { Messages } from './locales/en';

/** The page's languages. Each is built as its own page: `path` is its folder, from the site's root. */
export const locales = [
  { tag: 'en', name: 'English', path: '', rtl: false },
  { tag: 'fr', name: 'Français', path: 'fr/', rtl: false },
  { tag: 'ar', name: 'العربية', path: 'ar/', rtl: true },
  { tag: 'he', name: 'עברית', path: 'he/', rtl: true },
  { tag: 'fa', name: 'فارسی', path: 'fa/', rtl: true },
  { tag: 'ja', name: '日本語', path: 'ja/', rtl: false },
  { tag: 'zh-Hans', name: '简体中文', path: 'zh/', rtl: false },
];

/** Where the visitor's choice of language is kept in localStorage. */
export const languageKey = 'pixel-foundry-language';

export const localeOf = (tag: string) => locales.find((locale) => locale.tag === tag)!;

/** A relative link from one language's page to another's, so the site works in any subfolder. */
export const linkTo = (from: string, to: string) => (localeOf(from).path ? '../' : './') + localeOf(to).path;

export const MessagesContext = createContext<Messages | null>(null);

/** The page's text, in its language. */
export function useText() {
  return useContext(MessagesContext)!;
}
