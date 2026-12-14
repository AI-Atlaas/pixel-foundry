---
description: Release history.
---

# Changelog

## 0.5.1 (2026-12-14)

**Fixed**

* Dropdown arrows and check marks are 24px instead of 12px, which was too small to read. This covers the select, combobox, menubar, context menu, navigation menu and collapsible, and the combobox's clear button.

## 0.5.0 (2026-12-06)

**Added**

* `PixelCopyButton` copies text to the clipboard and confirms it on screen and to screen readers.
* `PixelCodeBlock` shows a command or code sample with syntax colours and a copy button. It colours TSX, TypeScript, JavaScript, CSS, HTML, JSON and shell, picking the language from the label's file extension or the `language` prop. The colours come from the theme and can be changed with `--code-*` variables.
* `highlightCode()` and `languageFromName()` split code into coloured tokens, with no extra dependencies.
* `PixelCard` is a bordered panel for grouping content.
* `PixelNumberField` accepts `value` and `onValueChange`, so an app can read and control the number.

**Changed**

* `PixelRadioGroup` option labels accept any React content, not only text.
* In dark mode, hard shadows are a mid-tone: 45% of the ink color (`--foreground`) mixed into the background, at least 3:1 against the page and cards. The old near-black shadow was almost invisible on the dark backgrounds, at 1.02:1 on Night Garden. Light mode still uses the ink color.

**Fixed**

* `PixelSlider` thumbs show the focus ring when the slider has keyboard focus.
* The toast's check mark is 28px, as tall as the title's line, instead of 36px.
* `PixelCheckbox` centres its check mark. It sat low and to one side, because the icon was laid out inline.

## 0.4.0 (2026-12-02)

**Added**

* Bundled **Geist Pixel** and **Geist Mono** fonts (SIL OFL 1.1), about 40 KB together.
* Palettes can set their own fonts. In code, a preset takes optional `fontPixel` and `fontBody`, and the `Preset` type is exported.

**Changed**

* **Night Garden** uses Geist Pixel for headings and display text, and Geist Mono for body text and controls. The other palettes keep Pixelify Sans and IBM Plex Mono.

## 0.3.0 (2026-11-27)

**Changed**

* Controls line up with the button sizes. `--control-height` is now 40px (comfortable) and 32px (compact), down from 42px and 34px, matching `md` and `sm` buttons. This applies to inputs, selects, toggles, number fields, toolbars and menubars.
* Toggles, menubar triggers, inputs and selects use less vertical padding, so they reach exactly 32px in compact mode. A toggle's minimum width now follows the control height too.

## 0.2.0 (2026-11-25)

**Added**

* `PixelButton` has a `size` prop: `sm` (32px), `md` (40px, the default) and `lg` (48px). The matching CSS classes are `px-button sm` and `px-button lg`.

**Changed**

* Buttons no longer follow `--control-height`. The default button is 40px tall at every density, instead of 42px (comfortable) or 34px (compact). This also applies to triggers styled with `px-button`.

## 0.1.2 (2026-11-22)

**Changed**

* Pixel cursors are smaller: 24×24 pixels instead of 32×32. Their click points stay on the arrow tip, the fingertip and the center of the I-beam.

## 0.1.1 (2026-11-22)

No changes to components, styles or themes.

* Releases now publish to npm from GitHub Actions with npm trusted publishing, so each version carries a provenance statement.

## 0.1.0 (2026-11-18)

First release as a standalone npm package, extracted from the Pixel Foundry playground.

**Added**

* 31 React components built on Base UI: 6 core wrappers and 25 extended components.
* `Icon`, with 23 Pixelarticons icons and typed names (`IconName`, `iconNames`).
* `ClickEffects` for decorative click sparks.
* Five palettes with light and dark modes, shipped as `@ai-atlaas/pixel-foundry/themes/*.css`.
* `applyTheme()` for runtime theming and `presetCSS()` for build-time CSS. Both are also exported from the React-free `@ai-atlaas/pixel-foundry/theme` entry.
* Self-hosted Pixelify Sans and IBM Plex Mono fonts.
* A WCAG AA contrast test for every palette.

**Changed (compared with the playground source)**

* `PixelModal`: the hard-coded eyebrow label is now an optional `eyebrow` prop, and `description` is optional.
* `PixelButton`: `variant` is typed as `'primary' | 'secondary' | 'outline' | 'ghost'`.
* `PixelAutocomplete`: new `placeholder` prop.
* `PixelContextMenu`: new `menuLabel` prop for the keyboard-accessible menu button.
* `PixelOTPField`: neutral hint text.
* `styles.css` now sets the page background and text color from the theme.

**Removed**

* Playground-only pieces: the product form demo, the plant illustration and the raw Base UI re-exports. Import Base UI parts from `@base-ui/react` directly.
