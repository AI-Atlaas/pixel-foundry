---
description: A command or code sample with syntax colours and a copy button.
---

# Code block

{% @pixel-foundry/demo demo="code-block" %}

A command or code sample with syntax colours and a copy button.

## Import

```tsx
import { PixelCodeBlock } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelCodeBlock variant="command" label="Install command" code="npm install react" />
<PixelCodeBlock label="App.tsx" code={source} />
<PixelCodeBlock label="Your theme" language="ts" code={themeSource} />
```

`command` is for a single line. It wraps at spaces, so package names stay in one piece. `block` keeps line breaks and scrolls sideways.

If your page doesn't load React, the copy button needs a small script. See [Without React on the page](copy-button.md#without-react-on-the-page).

## Syntax colours

The code is coloured for `tsx`, `ts`, `jsx`, `js`, `css`, `html`, `json` and `bash`. A command is coloured as `bash`. A block takes its language from the file extension in `label`, so `App.tsx` is `tsx`. If the label has no extension, set `language`. Use `text` to turn colouring off.

The colours come from the theme, so every palette in light and dark mode keeps at least 4.5:1 contrast on the card. To change one, set its variable on `.px-code-block` or `.px-code-command`:

| Variable | Colours | Default |
| --- | --- | --- |
| `--code-keyword` | `import`, `const`, `return` | `--destructive` |
| `--code-string` | Strings | Blue mixed with `--foreground` |
| `--code-number` | Numbers, `true`, `null` | `--warning` |
| `--code-function` | Function names, shell commands | Purple mixed with `--foreground` |
| `--code-tag` | JSX and HTML tags, CSS selectors | `--success` |
| `--code-attr` | Attributes, flags, CSS variables | `--warning` |
| `--code-property` | Object keys, CSS properties | `--card-foreground` |
| `--code-comment` | Comments | `--muted-foreground` |

`highlightCode(code, language)` returns the same tokens, if you need them elsewhere.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `code` | `string` | |
| `label` | `string` | |
| `variant` | `'command' \| 'block'` | `'block'` |
| `language` | `'tsx' \| 'ts' \| 'jsx' \| 'js' \| 'css' \| 'html' \| 'json' \| 'bash' \| 'text'` | From `label` |
| `copyLabel` | `string` | `'Copy command'` or `'Copy code'` |
| `codeRef` | `RefObject<HTMLElement \| null>` | |
