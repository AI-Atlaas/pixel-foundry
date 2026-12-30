---
description: Release history.
---

# Changelog

## 0.8.0 (2026-12-30)

**Added**

* `PixelBadge`, `PixelInput` and `PixelLinkButton`. Until now, badges, text inputs and links that look like buttons were only CSS classes. The classes still work.
* `enableCopyButtons()`, from `@ai-atlaas/pixel-foundry/copy`. It makes the copy button and code block work on pages that are rendered to HTML and don't load React.

**Fixed**

* Disabled text fields are faded, like disabled buttons. Before, only the cursor changed. This includes the combobox, autocomplete, number field and one-time code, with their buttons.

## 0.7.1 (2026-12-28)

**Fixed**

* The arrow, pointer and grab cursors are redrawn on the pixel grid. The arrow has an even diagonal edge and a sharp tip, the pointer's thumb is joined to the hand, and the grab cursor is an open hand that clicks from its palm instead of its empty corner.

## 0.7.0 (2026-12-19)

**Added**

* Handjet, a pixel font for Arabic, Persian, Urdu and Hebrew titles, bundled under the SIL Open Font License. Our copy joins Arabic letters in Safari, which the original doesn't.
* A [Languages](../getting-started/languages.md) guide: right-to-left pages, pixel fonts for Arabic, Persian, Japanese and Chinese titles, and the built-in text that is still in English.

**Changed**

* The arrow on the drawer's button and the icon on the preview card's link are 24px instead of 12px, like the other icons.
* The combobox is the same height as the select, and its arrow lines up with the select's.

**Fixed**

* Right-to-left pages: the switch's thumb stays inside its track, code blocks and one-time codes read left to right, the drawer closes toward its own side, meter and progress stripes start from the right, and accordion rows and scroll areas are mirrored. The `arrow`, `external` and `book` icons turn around.
* On phones, the select is no longer 3px taller than the other fields.

## 0.6.1 (2026-12-18)

**Changed**

* The blocked cursor is now a pixel no-entry sign (a ring with a slash), centered on the pointer, instead of a square. Its outline sits outside the shape so the ring and slash read as solid accent.

**Fixed**

* Disabled checkboxes, switches, radios, tabs, sliders, inputs and accordion and menubar triggers now show the blocked cursor, on the control and on its label. Before, only buttons, toggles and menu items did.

## 0.6.0 (2026-12-18)

**Breaking**

* `styles.css` no longer styles the rest of your page. The `body` background, text and font size, and the pixel cursors on your own links, buttons and fields, moved to a new optional stylesheet, `@ai-atlaas/pixel-foundry/base.css`. To keep the old look, import it after `styles.css`. Pixel Foundry's own controls still get their cursors without it.
* `--type-scale` is gone. Every size now comes from a fixed scale in whole pixels. `--text-base`, `--text-label`, `--text-small` and `--text-meta` still work.

**Added**

* Geist Sans, bundled as a Latin subset under the SIL Open Font License, with its license in `fonts/GeistSans-OFL.txt`.
* `--font-mono` for code, commands and small labels. Presets can set it with `fontMono`.
* `--line` and `--line-faint`: quieter borders for surfaces and dividers, mixed from the ink and the background in every palette.
* Scales in `styles.css` for type (`--text-2xs` to `--text-display`), line height (`--leading-*`), weight (`--weight-*`), space (`--space-1` to `--space-10`), control heights (`--control-sm`, `-md`, `-lg`), motion (`--motion-fast`, `--motion-base`) and `--focus-offset`.

**Changed**

* Every palette now reads in Geist Sans, at a light weight for text of 16px and up. Night Garden used Geist Mono and the other palettes used IBM Plex Mono. Code blocks and commands use Geist Mono.
* A pressed button no longer moves. Its face darkens and its shadow flattens to 1px, so it stays in line with the buttons next to it.
* Only primary and danger buttons and floating layers (popups, menus, dialogs, drawers, toasts) cast a hard shadow. Secondary, outline and ghost buttons, cards, code blocks, avatars, slider thumbs and tooltips are flat.
* The default shadow offset is 3px instead of 4px.
* Cards, code blocks, scroll areas, toolbars, menubars, fieldsets, collapsible panels, separators, tab rows and accordion rows use the quieter `--line` border. Controls keep the strong ink border.
* Sizes, gaps and padding moved onto the new scales. For example, radio buttons are 20px to sit better beside 24px checkboxes, dialog titles are 32px, and accordion rows are at least 56px tall.
* Reading text in the accordion and dialog descriptions uses a line height of 1.6 instead of 1.75 to 1.8.
* Focus outlines sit 3px from the control everywhere, or 4px inside it where the control would clip them.
* Hover colors only apply on devices with a real pointer, so they no longer stick after a tap on a phone.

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
