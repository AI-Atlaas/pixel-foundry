---
description: A text input with a label.
---

# Input

{% @pixel-foundry/demo demo="input" %}

A text input with a label above it.

## Import

```tsx
import { PixelInput } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelInput label="Player name" placeholder="e.g. pixel_pioneer" />
<PixelInput label="Email" type="email" name="email" required />
<PixelInput label="Player name" defaultValue="??" aria-invalid="true" />
```

`aria-invalid="true"` switches the input to the error style. `disabled` fades it.

For a different layout, such as a `<textarea>`, use the classes: `field-label` on the label and `px-input` on the field.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | | Visible label |
| `id` | `string` | Generated | The input's `id`, which the label points to |
| `className` | `string` | | Extra classes for the input |
| …rest | Base UI `Input` props | | `value`, `onValueChange`, `type`, `placeholder`, `disabled`, … |
