---
description: A small status label.
---

# Badge

{% @pixel-foundry/demo demo="badge" %}

A small label for a status or category.

## Import

```tsx
import { PixelBadge } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelBadge>In progress</PixelBadge>
<PixelBadge variant="success">Online</PixelBadge>
<PixelBadge variant="warning">Rare item</PixelBadge>
```

Without React, use the class: `<span class="px-badge success">`.

## Props

Accepts every `<span>` prop, plus:

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'default' \| 'success' \| 'warning'` | `'default'` |
