---
description: A side panel at the end of the page.
---

# Drawer

{% @pixel-foundry/demo demo="drawer" %}

A side panel that opens on the right and can be swiped closed on touch devices. On [right-to-left pages](../design-system/accessibility.md#right-to-left-pages) it opens on the left. It renders its own trigger button.

## Import

```tsx
import { PixelDrawer } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelDrawer trigger="Filters" title="Filter results" description="Narrow the list.">
  <PixelCheckboxGroup label="Pricing" options={['Free', 'Paid']} />
</PixelDrawer>
```

## Props

| Prop | Type |
| --- | --- |
| `trigger` | `string` |
| `title` | `string` |
| `description` | `string` |
| `children` | `ReactNode` |
