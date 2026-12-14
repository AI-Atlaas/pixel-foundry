// Facts about the release on npm, not about this repo's exports.
// Update them with each release.
export const version = '0.5.0';

export const components = [
  'Alert dialog', 'Autocomplete', 'Avatar', 'Button', 'Card', 'Checkbox', 'Checkbox group', 'Code block', 'Collapsible', 'Combobox',
  'Context menu', 'Copy button', 'Drawer', 'Fieldset', 'Menubar', 'Meter', 'Modal', 'Navigation menu', 'Number field', 'OTP field',
  'Popover', 'Preview card', 'Radio group', 'Range slider', 'Scroll area', 'Select', 'Separator', 'Slider', 'Switch',
  'Toast', 'Toggle', 'Toggle group', 'Toolbar', 'Tooltip',
];

export const installCommand = 'npm install @ai-atlaas/pixel-foundry @base-ui/react';

const docs = 'https://docs.ai.atlaas.net/pixel-foundry';
const repo = 'https://github.com/AI-Atlaas/pixel-foundry';

export const links = {
  docs,
  quickStart: `${docs}/getting-started/quick-start`,
  components: `${docs}/components/components`,
  component: (name: string) => `${docs}/components/${name.toLowerCase().replaceAll(' ', '-')}`,
  github: repo,
  npm: 'https://www.npmjs.com/package/@ai-atlaas/pixel-foundry',
  changelog: `${docs}/contributing/changelog`,
  license: `${docs}/resources/license`,
};
