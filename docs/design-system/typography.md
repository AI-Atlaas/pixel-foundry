---
description: Fonts, sizes, weights and hierarchy.
---

# Typography

## Three typefaces, three jobs

| Token | Used for | Night Garden | Other palettes |
| --- | --- | --- | --- |
| `--font-pixel` | Headings, dialog titles, display text | **Geist Pixel** | **Pixelify Sans** |
| `--font-body` | Body copy, labels, controls | **Geist Sans** | **Geist Sans** |
| `--font-mono` | Code, commands, small labels and metadata | **Geist Mono** | **Geist Mono** |

All five fonts are bundled with the package and load through `@font-face` in `styles.css`. IBM Plex Mono stays as a fallback for `--font-mono`. See [Fonts](../resources/fonts.md) for licenses.

Use the pixel face sparingly. Long paragraphs in a pixel font are hard to read, so keep it for the top of the hierarchy:

```css
h1, h2, .display { font-family: var(--font-pixel); }
```

## Scale

| Role | Desktop | Mobile (≤ 760px) | Token |
| --- | --- | --- | --- |
| Body, paragraphs, main button labels | 16px | 14px | `--text-base` |
| Labels, helper text | 14px | 13px | `--text-label` |
| Small text | 12px | 12px | `--text-small` |
| Metadata | 11px | 10px | `--text-meta` |

For your own layouts, the full scale runs from `--text-2xs` (10px) to `--text-display` (64px). Every step is a whole number of pixels. See [Design tokens](tokens.md#scales).

## Weight and line height

Geist Sans is a variable font, so one file covers every weight.

| Weight | Token | Use it for |
| --- | --- | --- |
| 300 | `--weight-light` | Reading text of 16px and up: paragraphs, descriptions, accordion answers |
| 400 | `--weight-regular` | Text under 16px, fields, menus, and text on busy backgrounds |
| 500 | `--weight-medium` | Buttons, labels, accordion questions, badges |

Light text gets thin at small sizes, so keep it for 16px and up. Reading text uses a line height of 1.6 (`--leading-body`), controls 1.35 (`--leading-snug`) and headings 1.15 (`--leading-tight`).

## Density

`--control-height` sets the height of inputs, selects, toggles, toolbars and menubars:

* **Comfortable** (`40px`, default): roomy and touch-friendly. Matches a default (`md`) button.
* **Compact** (`32px`): for dense desktop tools. Matches a small (`sm`) button.

Compact mode changes controls only, not the page zoom or text size. Keep touch targets large enough on mobile.

Buttons don't change with density. They have three fixed heights on the same scale: 32px (`sm`), 40px (`md`, the default) and 48px (`lg`). In compact mode, use `size="sm"` buttons to line up with the other controls. See [Button](../components/button.md#sizes).

## Using your own fonts

Override the tokens after importing the styles:

```css
:root {
  --font-pixel: "Press Start 2P", monospace;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
```

The bundled `@font-face` rules only download a font when it is actually used, so unused fonts cost nothing.
