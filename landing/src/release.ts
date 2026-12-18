// Facts about the release. The version and the components are read from the repo when the page
// builds (see releaseFacts in vite.config.ts), so a release updates the page with no edits here.
declare const __RELEASE__: { version: string; components: { name: string; page: string; kind: string }[] };

export const { version } = __RELEASE__;
/** The version without its patch number, for example 0.6. */
export const minorVersion = version.split('.').slice(0, 2).join('.');
export const components = [...__RELEASE__.components].sort((a, b) => a.name.localeCompare(b.name));

export const installCommand = 'npm install @ai-atlaas/pixel-foundry @base-ui/react';

const docs = 'https://docs.ai.atlaas.net/pixel-foundry';
const repo = 'https://github.com/AI-Atlaas/pixel-foundry';

export const links = {
  docs,
  quickStart: `${docs}/getting-started/quick-start`,
  languages: `${docs}/getting-started/languages`,
  components: `${docs}/components/components`,
  component: (page: string) => `${docs}/components/${page}`,
  github: repo,
  npm: 'https://www.npmjs.com/package/@ai-atlaas/pixel-foundry',
  changelog: `${docs}/contributing/changelog`,
  license: `${docs}/resources/license`,
};
