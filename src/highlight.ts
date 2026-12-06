/** Languages `PixelCodeBlock` can colour. `text` turns colouring off. */
export type CodeLanguage = 'tsx' | 'ts' | 'jsx' | 'js' | 'css' | 'html' | 'json' | 'bash' | 'text';
export type CodeTokenType = 'comment' | 'keyword' | 'string' | 'number' | 'function' | 'tag' | 'attr' | 'property';
export type CodeToken = [type: CodeTokenType | null, text: string];

type Rule = [CodeTokenType | null, RegExp];

const string: Rule = ['string', /'(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?/y];
const number: Rule = ['number', /\b(?:0x[\da-f]+|\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?)\b/iy];

const script: Rule[] = [
  ['comment', /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/y],
  string,
  ['string', /`(?:\\[\s\S]|[^`\\])*`?/y],
  // A JSX tag name: `<` not straight after a name or bracket, so generics such as `useState<string>` stay plain.
  ['tag', /(?<=(?<![\w$)\].])<\/?)[A-Za-z][\w.]*/y],
  ['keyword', /\b(?:import|from|export|default|function|return|const|let|var|if|else|for|while|do|new|class|extends|type|interface|as|async|await|this|typeof|instanceof|of|in|switch|case|break|continue|throw|try|catch|finally|void|yield|enum|implements|readonly|declare|keyof|satisfies|delete)\b/y],
  ['number', /\b(?:true|false|null|undefined|NaN|Infinity)\b/y],
  number,
  ['function', /[A-Za-z_$][\w$]*(?=\s*(?:<[\w\s,.<>[\]|]*>)?\()/y],
  ['attr', /[A-Za-z][\w-]*(?==[{"'])/y],
  ['property', /[A-Za-z_$][\w$]*(?=\??:(?!:))/y],
  [null, /[A-Za-z_$][\w$]*/y],
];

const rules: Record<Exclude<CodeLanguage, 'tsx' | 'ts' | 'jsx' | 'js' | 'text'>, Rule[]> = {
  css: [
    ['comment', /\/\*[\s\S]*?(?:\*\/|$)/y],
    string,
    ['keyword', /@[\w-]+|!important\b/y],
    ['property', /(?<=[{;]\s*)-{0,2}[A-Za-z][\w-]*(?=\s*:)/y],
    ['attr', /--[\w-]+/y],
    ['number', /#[\da-f]{3,8}\b|-?(?:\d*\.)?\d+(?:[a-z]+|%)?/iy],
    ['function', /[\w-]+(?=\()/y],
    ['tag', /[.#][A-Za-z_-][\w-]*/y],
    [null, /[\w-]+/y],
  ],
  html: [
    ['comment', /<!--[\s\S]*?(?:-->|$)/y],
    ['tag', /(?<=<\/?)[A-Za-z][\w-]*/y],
    ['attr', /(?<=\s)[A-Za-z_:][\w:.-]*(?=\s*=|[\s/>])(?=[^<]*>)/y],
    string,
  ],
  json: [
    ['property', /"(?:\\.|[^"\\\n])*"(?=\s*:)/y],
    string,
    ['number', /\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/iy],
  ],
  bash: [
    ['comment', /(?<=^|\s)#[^\n]*/my],
    string,
    ['property', /\$(?:\{[^}\n]*\}|\w+)/y],
    ['attr', /(?<=^|\s)--?[\w-]+/my],
    // The first word of each command.
    ['function', /(?<=(?:^|[|;&(]|&&|\|\|)\s*)[\w./@~-]+/my],
    ['keyword', /\b(?:if|then|else|elif|fi|for|in|do|done|while|case|esac|export|function|return)\b(?=\s|$)/y],
    [null, /[\w./@~:=+-]+/y],
  ],
};

/** Works out the language from a file name such as `App.tsx`, or returns `text`. */
export function languageFromName(name: string): CodeLanguage {
  const extension = /\.([a-z]+)$/i.exec(name)?.[1].toLowerCase();
  switch (extension) {
    case 'tsx': case 'ts': case 'jsx': case 'js': case 'css': case 'html': case 'json': return extension;
    case 'mts': case 'cts': return 'ts';
    case 'mjs': case 'cjs': return 'js';
    case 'htm': return 'html';
    case 'sh': case 'bash': case 'zsh': return 'bash';
    default: return 'text';
  }
}

/** Splits code into coloured tokens. Joining every token's text gives back the code exactly. */
export function highlightCode(code: string, language: CodeLanguage): CodeToken[] {
  const list = language === 'text' ? [] : language in rules ? rules[language as keyof typeof rules] : script;
  const tokens: CodeToken[] = [];
  const push = (type: CodeTokenType | null, text: string) => {
    const last = tokens[tokens.length - 1];
    if (last && last[0] === type) last[1] += text;
    else tokens.push([type, text]);
  };
  let index = 0;
  while (index < code.length) {
    let matched = false;
    for (const [type, pattern] of list) {
      pattern.lastIndex = index;
      const match = pattern.exec(code);
      if (match && match[0]) {
        push(type, match[0]);
        index += match[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) push(null, code[index++]);
  }
  return tokens;
}
