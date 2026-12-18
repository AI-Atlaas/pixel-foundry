---
description: The open-source typefaces bundled with Pixel Foundry.
---

# Fonts

All fonts are self-hosted: they ship inside the package at `@ai-atlaas/pixel-foundry/fonts/` and load from your own domain, with no external font service.

Every palette reads in **Geist Sans** and shows code in **Geist Mono**. For headings, **Night Garden** uses Geist Pixel and the other palettes use Pixelify Sans. IBM Plex Mono is a fallback for code. A browser only downloads the fonts the page actually uses.

## Pixelify Sans

| | |
| --- | --- |
| Role | Display text and headings (`--font-pixel`) in every palette except Night Garden |
| File | `fonts/pixelify-latin.ttf` (Latin subset, ~50 KB) |
| Weights | 400–700 (variable) |
| Author | The Pixelify Sans Project Authors |
| Source | [github.com/eifetx/Pixelify-Sans](https://github.com/eifetx/Pixelify-Sans) |
| License | SIL Open Font License 1.1 (`fonts/Pixelify-OFL.txt`) |

## IBM Plex Mono

| | |
| --- | --- |
| Role | Fallback for code (`--font-mono`), after Geist Mono |
| File | `fonts/plex-latin.ttf` (Latin subset, ~129 KB) |
| Weights | 400 |
| Author | IBM Corp. ("Plex" is a Reserved Font Name) |
| Source | [github.com/IBM/plex](https://github.com/IBM/plex) |
| License | SIL Open Font License 1.1 (`fonts/Plex-OFL.txt`) |

## Geist Pixel

| | |
| --- | --- |
| Role | Display text and headings (`--font-pixel`) in Night Garden |
| File | `fonts/geist-pixel-latin.woff2` (Latin subset, ~17 KB) |
| Weights | 400 |
| Author | The Geist Project Authors (Vercel) |
| Source | [github.com/vercel/geist-font](https://github.com/vercel/geist-font), via [Google Fonts](https://fonts.google.com/specimen/Geist+Pixel) |
| License | SIL Open Font License 1.1 (`fonts/GeistPixel-OFL.txt`) |

## Geist Mono

| | |
| --- | --- |
| Role | Code, commands and small labels (`--font-mono`) in every palette |
| File | `fonts/geist-mono-latin.woff2` (Latin subset, ~23 KB) |
| Weights | 400–600 (variable) |
| Author | The Geist Project Authors (Vercel) |
| Source | [github.com/vercel/geist-font](https://github.com/vercel/geist-font), via [Google Fonts](https://fonts.google.com/specimen/Geist+Mono) |
| License | SIL Open Font License 1.1 (`fonts/GeistMono-OFL.txt`) |

## Geist Sans

| | |
| --- | --- |
| Role | Body text, labels and controls (`--font-body`) in every palette |
| File | `fonts/geist-sans-latin.woff2` (Latin subset, ~33 KB) |
| Weights | 100–900 (variable). Pixel Foundry uses 300, 400 and 500 |
| Author | The Geist Project Authors (Vercel) |
| Source | [github.com/vercel/geist-font](https://github.com/vercel/geist-font), via the [`geist`](https://www.npmjs.com/package/geist) npm package |
| License | SIL Open Font License 1.1 (`fonts/GeistSans-OFL.txt`) |

## Handjet

| | |
| --- | --- |
| Role | Arabic and Hebrew titles. Off until you [add it to `--font-pixel`](../getting-started/languages.md#example-arabic) |
| Files | `fonts/handjet-arabic.woff2` (~9 KB) and `fonts/handjet-hebrew.woff2` (~4 KB) |
| Weights | 100–900 (variable) |
| Author | The Handjet Project Authors (Rosetta) |
| Source | [github.com/rosettatype/Handjet](https://github.com/rosettatype/Handjet), via the [`@fontsource-variable/handjet`](https://www.npmjs.com/package/@fontsource-variable/handjet) npm package |
| License | SIL Open Font License 1.1 (`fonts/Handjet-OFL.txt`) |

The Arabic file is modified. The original doesn't list its letter-joining rules under the Arabic script, so Safari draws every letter apart. Our copy adds that entry and changes nothing else.

## What the license allows

The SIL Open Font License lets you use, embed and redistribute these fonts in your apps and websites, including commercial ones. You must keep the license text with the font files, and you can't sell the fonts on their own. If you modify a font, you can't publish it under a Reserved Font Name ("Plex").

Pixel Foundry ships the license files next to the fonts. If you copy the fonts elsewhere, copy the `*-OFL.txt` files too.

## Other scripts and languages

Apart from Handjet, the bundled files are **Latin subsets**. [Languages](../getting-started/languages.md#pixel-fonts-for-titles) lists open pixel fonts for Arabic, Japanese, Chinese and others, and shows how to add one.
