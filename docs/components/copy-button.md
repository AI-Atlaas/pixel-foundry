---
description: A button that copies text to the clipboard.
---

# Copy button

{% @pixel-foundry/demo demo="copy-button" %}

A button that copies text and says so for two seconds, on screen and to screen readers. Its width doesn't change.

## Import

```tsx
import { PixelCopyButton } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelCopyButton text="npm install react">Copy command</PixelCopyButton>
```

If the browser blocks clipboard access, the element in `fallbackRef` is selected instead.

## Without React on the page

If you render your pages to HTML and don't load React in the browser, call `enableCopyButtons()` once in the page's script. It makes every copy button and [code block](code-block.md) on the page work. It has no dependencies.

```ts
import { enableCopyButtons } from '@ai-atlaas/pixel-foundry/copy';

enableCopyButtons();
```

* It needs the HTML from React's server rendering, such as `renderToStaticMarkup`.
* `onClick` and `fallbackRef` need React, so they do nothing here. A code block still selects its code when copying is blocked.
* On pages where React runs for some parts, it leaves those buttons to React.

## Props

Accepts every [Button](button.md) prop, plus:

| Prop | Type | Default |
| --- | --- | --- |
| `text` | `string` | |
| `children` | `ReactNode` | `'Copy'` |
| `copiedLabel` | `string` | `'Copied'` |
| `fallbackRef` | `RefObject<HTMLElement \| null>` | |
