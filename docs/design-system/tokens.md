---
description: Every CSS variable Pixel Foundry defines.
---

# Design tokens

All styling reads from CSS custom properties. They're defined by a theme file or by `applyTheme()`, and you can override any of them.

## Color

The color names match [shadcn/ui](https://ui.shadcn.com/docs/theming): each surface has a matching `-foreground` token for text on that surface.

| Token | Used for |
| --- | --- |
| `--background` / `--foreground` | Page background and main text |
| `--card` / `--card-foreground` | Raised surfaces: dialogs, popups, cards |
| `--popover` / `--popover-foreground` | Floating surfaces (same as card) |
| `--primary` / `--primary-foreground` | Main actions, selected states, slider fill |
| `--secondary` / `--secondary-foreground` | Secondary buttons, subtle fills |
| `--muted` / `--muted-foreground` | Disabled fills, helper text |
| `--accent` / `--accent-foreground` | Hover highlights |
| `--border` | Pixel borders on controls (same as foreground, for maximum definition) |
| `--line` | Quiet borders on surfaces: cards, code blocks, toolbars, dividers, the accordion. 18% of the ink mixed into the background |
| `--line-faint` | The quietest rules. 9% of the ink mixed into the background |
| `--input` | Input borders in their resting state |
| `--ring` | Focus outlines |
| `--destructive` / `--destructive-foreground` | Errors and dangerous actions |
| `--success` | Positive status, confirmations |
| `--warning` | Caution status |
| `--shadow-color` | Hard shadow color. The ink color (`--foreground`) in light mode; in dark mode, 45% of the ink mixed into the background |

See [Palettes](palettes.md) for the values in each theme.

## Geometry

| Token | Default | Range | Effect |
| --- | --- | --- | --- |
| `--radius` | `0px` | | Corner radius. Pixels are square |
| `--pixel` | `2px` | `1px`–`3px` | Main border width |
| `--pixel-shadow` | `3px` | `0px`–`8px` | Hard shadow offset, on primary buttons and floating layers |
| `--control-height` | `40px` | `40px` comfortable, `32px` compact | Height of inputs, selects, toggles, toolbars and menubars (buttons use their own sizes) |

## Typography

| Token | Default |
| --- | --- |
| `--font-pixel` | `"Pixelify Sans", monospace` (Night Garden: `"Geist Pixel", "Pixelify Sans", monospace`) |
| `--font-body` | `"Geist Sans", system-ui, sans-serif` |
| `--font-mono` | `"Geist Mono", "IBM Plex Mono", monospace`. Code, commands and small labels |
| `--desktop-font-size` | `16px` |
| `--mobile-font-size` | `14px` (below 760px) |
| `--text-base` | Body size, follows the two values above |
| `--text-label` | `14px` desktop, `13px` mobile |
| `--text-small` | `12px` |
| `--text-meta` | `11px` desktop, `10px` mobile |

The fonts and the two font sizes come from the theme. The rest are defined in `styles.css`.

## Scales

`styles.css` defines these on `:root` with low priority, so you can override any of them. The components use them for every size, gap and timing.

| Group | Tokens |
| --- | --- |
| Type | `--text-2xs` 10px · `--text-xs` 12px · `--text-sm` 14px · `--text-md` 16px · `--text-lg` 18px · `--text-xl` 24px · `--text-2xl` 32px · `--text-3xl` 48px · `--text-display` 64px |
| Line height | `--leading-tight` 1.15 (headings) · `--leading-snug` 1.35 (controls) · `--leading-body` 1.6 (reading text) |
| Weight | `--weight-light` 300 (reading text of 16px and up) · `--weight-regular` 400 (smaller text, fields, menus) · `--weight-medium` 500 (buttons, labels, questions) |
| Space | `--space-1` to `--space-10`: 4, 8, 12, 16, 20, 24, 32, 48, 64 and 96px |
| Control height | `--control-sm` 32px · `--control-md` 40px · `--control-lg` 48px. Buttons use these; fields follow `--control-height` |
| Motion | `--motion-fast` 120ms in 3 steps · `--motion-base` 240ms in 4 steps |
| Focus | `--focus-offset` 3px, the gap between a control and its focus outline |

## Cursors

| Token | Used on | Fallback |
| --- | --- | --- |
| `--cursor-arrow` | Page | `auto` |
| `--cursor-pointer` | Buttons, links, checkable controls | `pointer` |
| `--cursor-text` | Text inputs | `text` |
| `--cursor-grab` | Sliders | `grab` |
| `--cursor-blocked` | Disabled controls | `not-allowed` |

The values are SVG data URIs drawn in the current palette. See [Cursors & effects](cursors-and-effects.md).

## Reading tokens in JavaScript

```ts
import { tokens, defaults } from '@ai-atlaas/pixel-foundry/theme';

const t = tokens({ ...defaults, preset: 'arcade', dark: true });
t['--primary']; // '#c6a0ff'
```
