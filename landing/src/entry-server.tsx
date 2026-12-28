import { renderToString } from 'react-dom/server';
import { App } from './App';
import { languageKey, linkTo, locales } from './locale';
import ar from './locales/ar';
import en from './locales/en';
import fa from './locales/fa';
import fr from './locales/fr';
import he from './locales/he';
import ja from './locales/ja';
import zh from './locales/zh';

export { languageKey, linkTo, locales };

const texts = [en, fr, ar, he, fa, ja, zh];
export const render = (tag: string) => renderToString(<App text={texts.find((text) => text.tag === tag)!} />);
