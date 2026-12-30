---
description: A link that looks like a button.
---

# Link button

{% @pixel-foundry/demo demo="link-button" %}

A link with the look of a [Button](button.md). Use it to go to another page or download a file. Use a button for actions on the page.

## Import

```tsx
import { PixelLinkButton } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
import { PixelLinkButton, Icon } from '@ai-atlaas/pixel-foundry';

<PixelLinkButton href="/start">Start</PixelLinkButton>
<PixelLinkButton href="/logos.zip" download variant="outline" size="sm">
  <Icon name="download" size={12} /> Download
</PixelLinkButton>
```

For a router's own link component, such as the one in Next.js, use the classes: `<Link className="px-button outline sm" href="/start">`.

## Props

Accepts every `<a>` prop, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | | Where the link goes. Required |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height: 32px, 40px or 48px |
