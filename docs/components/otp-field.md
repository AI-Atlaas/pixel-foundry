---
description: A one-time-code input with one box per digit.
---

# OTP field

{% @pixel-foundry/demo demo="otp-field" %}

A one-time-code input with one box per digit. Pasting a whole code fills every box. The boxes run left to right on every page, because codes do.

## Import

```tsx
import { PixelOTPField } from '@ai-atlaas/pixel-foundry';
```

## Usage

```tsx
<PixelOTPField label="Verification code" length={6} />
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | |
| `length` | `number` | `6` |
