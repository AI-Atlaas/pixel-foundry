---
description: Use Pixel Foundry in Arabic, Japanese, Chinese and other languages.
---

# Languages

The components take their labels from you, so they work in any language. This page covers the rest: right-to-left pages, pixel fonts for titles, and the built-in text that is still in English.

## Example: Arabic

Set the language and direction on `<html>`:

```html
<html lang="ar" dir="rtl">
```

Pixel Foundry comes with Handjet, a pixel font for Arabic and Hebrew titles. For other text, install [Rubik](https://fonts.google.com/specimen/Rubik):

```bash
npm install @fontsource-variable/rubik
```

Add both after the Geist fonts, which still draw the Latin letters and numbers:

```css
:root:lang(ar) {
  --font-pixel: "Geist Pixel", "Handjet", monospace;
  --font-body: "Geist Sans", "Rubik Variable", system-ui, sans-serif;
}
```

Then wrap the app in Base UI's `DirectionProvider`:

```tsx
import '@fontsource-variable/rubik';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { PixelButton, PixelSwitch, Icon } from '@ai-atlaas/pixel-foundry';

export function App() {
  return (
    <DirectionProvider direction="rtl">
      <PixelSwitch label="الصوت" defaultChecked />
      <PixelButton>ابدأ اللعب <Icon name="arrow" /></PixelButton>
    </DirectionProvider>
  );
}
```

Japanese and Chinese read left to right, so they only need `lang` and a font.

## Right-to-left pages

You need both `dir` and the provider. `dir` mirrors the layout, and the provider mirrors arrow keys, sliders, popups and the drawer's swipe. Set `dir` on `<html>` rather than on a part of the page, because popups and dialogs render at the end of `<body>`.

Code blocks and one-time codes stay left to right. The `arrow`, `external` and `book` icons turn around, and the other icons keep their shape.

Mirrored switches, meters and icons use the CSS `:dir()` selector, which needs Chrome or Edge 120, Safari 16.4 or Firefox 49.

## Pixel fonts for titles

These open fonts (SIL Open Font License) go well with Geist Pixel:

| Language | Package | Font name | Sharp sizes |
| --- | --- | --- | --- |
| Arabic, Persian, Urdu, Hebrew | Included | `Handjet` | Any. Weight 500 is closest to Geist Pixel |
| Japanese | `@fontsource/dotgothic16` | `DotGothic16` | 32, 48 and 64px |
| Chinese, Simplified | `@fontsource/fusion-pixel-12px-proportional-sc` | `Fusion Pixel 12px Proportional SC` | 24 and 48px |
| Chinese, Traditional | `@fontsource/fusion-pixel-12px-proportional-tc` | `Fusion Pixel 12px Proportional TC` | 24 and 48px |

Use the included Handjet rather than the one from Google Fonts or npm. Safari doesn't join the Arabic letters in those, and the included copy fixes that.

The Chinese fonts are about 600 KB each, and the browser downloads the whole file when a title uses one.

## Fonts for other text

For Arabic, Persian and Hebrew, use [Rubik](https://fonts.google.com/specimen/Rubik) (`@fontsource-variable/rubik`, SIL Open Font License), as in the example above. It comes in every weight the components use.

Rubik doesn't have all the letters for Urdu, Kurdish and Pashto. For those, use Vazirmatn (`@fontsource-variable/vazirmatn`, same license). Handjet covers Urdu, but not Kurdish or Pashto, so use Vazirmatn for their titles as well.

Japanese and Chinese text uses the reader's system font, because a full font is several megabytes.

{% hint style="info" %}
`applyTheme()` writes the font tokens inline, which overrides your stylesheet. If you use it, add `!important` to both font lines.
{% endhint %}

## Text that is still in English

Some text is built into the components. You can change these with props:

| Component | Props |
| --- | --- |
| Combobox, autocomplete | `placeholder` |
| Context menu | `menuLabel` |
| Copy button | `children`, `copiedLabel` |
| Code block | `copyLabel` |

These can't be changed yet:

* **Visible text:** "Cancel" in the alert dialog, "No matches found." in the combobox, "No suggestions." in the autocomplete, and the hints under the number field and the OTP field.
* **Screen reader text:** the names of close, clear, show options, increase and decrease buttons, range slider thumbs and code boxes, the meter's value, and the messages when a code is complete or copying is blocked.

If you need one of them in another language, build that part from [raw Base UI parts](../components/styling-base-ui.md) with the same `px-*` classes.
