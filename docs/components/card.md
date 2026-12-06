---
description: A bordered panel for grouping content.
---

# Card

{% @pixel-foundry/demo demo="card" %}

A bordered panel for grouping content. Its padding shrinks as the border grows, so changing `--pixel` doesn't move what's inside.

## Import

```tsx
import { PixelCard } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelCard>
  <h2>Storage</h2>
  <p>41 of 100 GB used.</p>
</PixelCard>
```

## Props

Accepts every `<div>` prop.
