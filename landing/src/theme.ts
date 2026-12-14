import { tokens, defaults } from '@ai-atlaas/pixel-foundry';

export type Theme = { preset: string; dark: boolean; pixel: number; shadow: number };
export const startTheme: Theme = { preset: 'night-garden', dark: true, pixel: 2, shadow: 4 };
export const tokensFor = (theme: Theme) => tokens({ ...defaults, ...theme });

export function loadOtherFonts() {
  void document.fonts.load('16px "Pixelify Sans"');
  void document.fonts.load('16px "IBM Plex Mono"');
}
