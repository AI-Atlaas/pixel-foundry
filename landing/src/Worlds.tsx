import type { CSSProperties } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { PixelButton, PixelCard, PixelCodeBlock, PixelSlider, PixelSwitch, presets } from '@ai-atlaas/pixel-foundry';
import { Crucible } from './Crucible';
import { installCommand, links } from './release';
import { Section, SectionHeading } from './Section';
import { loadOtherFonts, startTheme, tokensFor, type Theme } from './theme';

export function Worlds({ theme, hat, onChange }: { theme: Theme; hat: string; onChange: (theme: Theme) => void }) {
  return (
    <Section id="worlds">
      <SectionHeading tag="Palettes" title="Pick a world to live in">
        Five palettes, light and dark. Choose one and the whole page moves in, including the game.
      </SectionHeading>
      <div className="worlds" role="group" aria-label="Palette" onPointerEnter={loadOtherFonts} onFocus={loadOtherFonts}>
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
        <PixelSwitch label="Night" checked={theme.dark} onCheckedChange={(dark) => onChange({ ...theme, dark })} />
        <PixelSlider label="Border" min={1} max={3} value={theme.pixel} onChange={(pixel) => onChange({ ...theme, pixel })} />
        <PixelSlider label="Shadow" min={0} max={8} value={theme.shadow} onChange={(shadow) => onChange({ ...theme, shadow })} />
        <PixelButton variant="ghost" onClick={() => onChange(startTheme)}>Reset</PixelButton>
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
  const changed = theme.pixel !== startTheme.pixel || theme.shadow !== startTheme.shadow;
  const code = `import '@ai-atlaas/pixel-foundry/styles.css';
import '@ai-atlaas/pixel-foundry/base.css'; // optional: the page background, font and cursors
import '@ai-atlaas/pixel-foundry/themes/${theme.preset}.css';
import { PixelButton${changed ? ', applyTheme' : ''} } from '@ai-atlaas/pixel-foundry';
${changed ? `\napplyTheme({ preset: '${theme.preset}', dark: ${theme.dark}, pixel: ${theme.pixel}, shadow: ${theme.shadow} });\n` : ''}
export function App() {
  return <PixelButton>Start game</PixelButton>;
}`;

  return (
    <Section id="install" className="install">
      <SectionHeading tag="Install" title="Take it home">
        One command, then one button. The code below already has the world you picked.
      </SectionHeading>
      <Tabs.Root defaultValue="npm" className="install-tabs">
        <Tabs.List className="px-tab-list" aria-label="Package manager">
          {Object.keys(commands).map((name) => <Tabs.Tab key={name} className="px-tab" value={name}>{name}</Tabs.Tab>)}
        </Tabs.List>
        {Object.entries(commands).map(([name, command]) => (
          <Tabs.Panel key={name} value={name} tabIndex={-1}>
            <PixelCodeBlock variant="command" label={`Install with ${name}`} code={command} />
          </Tabs.Panel>
        ))}
      </Tabs.Root>
      <div className="code-and-result">
        <PixelCodeBlock label="App.tsx" code={code} />
        <PixelCard className="code-result"><PixelButton size="lg" onClick={() => document.getElementById('top')?.scrollIntoView()}>Start game</PixelButton></PixelCard>
      </div>
      <p className="note">
        {theme.dark && !changed && <>For dark mode, add <code>class="dark"</code> to your <code>&lt;html&gt;</code> tag. </>}
        Works with React 18 and 19. <a href={links.quickStart}>Read the quick start</a>
      </p>
    </Section>
  );
}
