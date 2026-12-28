import type { CSSProperties } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { PixelButton, PixelCard, PixelCodeBlock, PixelSlider, PixelSwitch, presets } from '@ai-atlaas/pixel-foundry';
import { Crucible } from './Crucible';
import { useText } from './locale';
import { installCommand, links } from './release';
import { Section, SectionHeading } from './Section';
import { loadOtherFonts, startTheme, tokensFor, type Theme } from './theme';

export function Worlds({ theme, hat, onChange }: { theme: Theme; hat: string; onChange: (theme: Theme) => void }) {
  const { palettes: t } = useText();
  return (
    <Section id="worlds">
      <SectionHeading tag={t.tag} title={t.title}>
        {t.lede}
      </SectionHeading>
      <div className="worlds" role="group" aria-label={t.label} onPointerEnter={loadOtherFonts} onFocus={loadOtherFonts}>
        {presets.map((preset) => {
          const active = preset.id === theme.preset;
          return (
            <button
              key={preset.id}
              type="button"
              className="world"
              aria-pressed={active}
              style={tokensFor({ ...theme, preset: preset.id }) as CSSProperties}
              onClick={() => onChange({ ...theme, preset: preset.id })}
            >
              <span className="world-sun" />
              <Crucible hat={hat} size={5} eyes={active ? 'open' : 'shut'} />
              <span className="world-ground" />
              <span className="world-name">{preset.name}</span>
            </button>
          );
        })}
      </div>
      <div className="world-controls">
        <PixelSwitch label={t.night} checked={theme.dark} onCheckedChange={(dark) => onChange({ ...theme, dark })} />
        <PixelSlider label={t.border} min={1} max={3} value={theme.pixel} onChange={(pixel) => onChange({ ...theme, pixel })} />
        <PixelSlider label={t.shadow} min={0} max={8} value={theme.shadow} onChange={(shadow) => onChange({ ...theme, shadow })} />
        <PixelButton variant="ghost" onClick={() => onChange(startTheme)}>{t.reset}</PixelButton>
      </div>
    </Section>
  );
}

const commands = {
  npm: installCommand,
  pnpm: installCommand.replace('npm install', 'pnpm add'),
  yarn: installCommand.replace('npm install', 'yarn add'),
  bun: installCommand.replace('npm install', 'bun add'),
};

export function Install({ theme }: { theme: Theme }) {
  const text = useText();
  const t = text.installing;
  const changed = theme.pixel !== startTheme.pixel || theme.shadow !== startTheme.shadow;
  const code = `import '@ai-atlaas/pixel-foundry/styles.css';
import '@ai-atlaas/pixel-foundry/base.css'; // optional: the page background, font and cursors
import '@ai-atlaas/pixel-foundry/themes/${theme.preset}.css';
import { PixelButton${changed ? ', applyTheme' : ''} } from '@ai-atlaas/pixel-foundry';
${changed ? `\napplyTheme({ preset: '${theme.preset}', dark: ${theme.dark}, pixel: ${theme.pixel}, shadow: ${theme.shadow} });\n` : ''}
export function App() {
  return <PixelButton>${text.start}</PixelButton>;
}`;

  return (
    <Section id="install" className="install">
      <SectionHeading tag={t.tag} title={t.title}>
        {t.lede}
      </SectionHeading>
      <Tabs.Root defaultValue="npm" className="install-tabs">
        <Tabs.List className="px-tab-list" aria-label={t.manager}>
          {Object.keys(commands).map((name) => <Tabs.Tab key={name} className="px-tab" value={name}>{name}</Tabs.Tab>)}
        </Tabs.List>
        {Object.entries(commands).map(([name, command]) => (
          <Tabs.Panel key={name} value={name} tabIndex={-1}>
            <PixelCodeBlock variant="command" label={t.with(name)} copyLabel={text.copyCommand} code={command} />
          </Tabs.Panel>
        ))}
      </Tabs.Root>
      <div className="code-and-result">
        <PixelCodeBlock label="App.tsx" copyLabel={text.copyCode} code={code} />
        <PixelCard className="code-result"><PixelButton size="lg" onClick={() => document.getElementById('top')?.scrollIntoView()}>{text.start}</PixelButton></PixelCard>
      </div>
      <p className="note">
        {theme.dark && !changed && <>{t.dark(<code dir="ltr">class="dark"</code>, <code dir="ltr">&lt;html&gt;</code>)} </>}
        {t.works} <a href={links.quickStart}>{t.quickStart}</a>
      </p>
    </Section>
  );
}
