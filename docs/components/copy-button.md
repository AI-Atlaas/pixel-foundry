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

## Props

Accepts every [Button](button.md) prop, plus:

| Prop | Type | Default |
| --- | --- | --- |
| `text` | `string` | |
| `children` | `ReactNode` | `'Copy'` |
| `copiedLabel` | `string` | `'Copied'` |
| `fallbackRef` | `RefObject<HTMLElement \| null>` | |
