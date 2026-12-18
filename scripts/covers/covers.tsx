// The README and docs cover images and the landing's social image, drawn with the package's own components.
// scripts/build-covers.mjs bundles this page and screenshots it; see that file to run it.
import { useState, type CSSProperties, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs } from '@base-ui/react/tabs';
import '../../dist/styles.css';
import './covers.css';
import * as pixelFoundry from '../../src';
import { PixelButton, PixelSwitch, PixelCheckbox, PixelSlider, PixelSelect, PixelMeter, PixelAvatar, PixelToggleGroup, Icon, tokens, defaults, presets, type Settings } from '../../src';
import pkg from '../../package.json';
import { Logo } from '../../landing/src/Logo';
import { Crucible } from '../../landing/src/Crucible';

// Counted from the code, so the covers stay true when components or palettes are added.
const componentCount = Object.keys(pixelFoundry).filter((name) => /^Pixel[A-Z]/.test(name) && typeof pixelFoundry[name as keyof typeof pixelFoundry] === 'function').length;
const numberWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const paletteWord = numberWords[presets.length] ?? String(presets.length);

const theme = (preset: string, dark: boolean, extra: Partial<Settings> = {}) =>
  tokens({ ...defaults, preset, dark, ...extra }) as unknown as CSSProperties;

function Frame({ preset, dark, tag, style, children, className = '' }: { preset: string; dark: boolean; tag?: string; style: CSSProperties; children: ReactNode; className?: string }) {
  return <section className={`frame ${className}`} style={{ ...theme(preset, dark), ...style }}>{tag && <span className="frame-tag">{tag}</span>}{children}</section>;
}

function StaticMenu({ items, selected }: { items: string[]; selected?: string }) {
  return <div className="px-popup" role="listbox">{items.map((i) => <div key={i} className="px-menu-item" data-highlighted={i === selected ? '' : undefined}>{i}{i === selected && <Icon name="check" />}</div>)}</div>;
}

function Hero() {
  const [power, setPower] = useState(68);
  const [role, setRole] = useState('mage');
  const ng = theme('night-garden', true);
  return (
    <div id="shot" className="stage grid" style={{ ...ng, width: 1600, height: 900, ['--grid-line' as string]: '#1e0d30' }}>
      <div style={{ position: 'absolute', left: 84, top: 150, width: 600 }}>
        <div className="eyebrow-line"><i /> BASE UI · REACT · DESIGN SYSTEM</div>
        <h1 className="hero-title">Pixel<br /><span>Foundry</span></h1>
        <p className="hero-sub">A pixel-art design system for React. {componentCount} components, {presets.length} palettes, light and dark.</p>
        <span className="chip"><b>$</b> npm i {pkg.name}</span>
        <div className="swatches">
          {presets.map((p) => <span className="swatch" key={p.id}><i style={{ background: `linear-gradient(90deg, ${p.colors[0]} 0 50%, ${p.colors[2]} 50% 100%)` }} />{p.name}</span>)}
        </div>
      </div>

      <Frame preset="night-garden" dark tag="NIGHT GARDEN · DARK" style={{ left: 700, top: 70, width: 470, zIndex: 1 }}>
        <h3>Settings</h3>
        <Tabs.Root defaultValue="audio" style={{ maxWidth: 380 }}>
          <Tabs.List className="px-tab-list"><Tabs.Tab className="px-tab" value="audio">Audio</Tabs.Tab><Tabs.Tab className="px-tab" value="video">Video</Tabs.Tab><Tabs.Tab className="px-tab" value="keys">Controls</Tabs.Tab></Tabs.List>
        </Tabs.Root>
        <div className="stack" style={{ marginTop: 20, maxWidth: 360 }}>
          <PixelSwitch label="Sound effects" defaultChecked />
          <PixelCheckbox defaultChecked>Remember my progress</PixelCheckbox>
          <PixelSlider label="Power level" value={power} onChange={setPower} />
          <div className="row"><PixelButton><Icon name="check" size={12} /> Save</PixelButton><PixelButton variant="outline">Reset</PixelButton></div>
        </div>
      </Frame>

      <Frame preset="parchment" dark={false} tag="PARCHMENT · LIGHT" style={{ left: 1130, top: 130, width: 400, zIndex: 2 }}>
        <h3>Character</h3>
        <PixelSelect label="Class" value={role} onChange={setRole} options={[{ label: 'Ranger', value: 'ranger' }, { label: 'Mage', value: 'mage' }, { label: 'Knight', value: 'knight' }]} />
        <div className="static-popup" style={{ left: 22, right: 22, top: 152 }}><StaticMenu items={['Ranger', 'Mage', 'Knight']} selected="Mage" /></div>
        <div className="row" style={{ marginTop: 150 }}><span className="px-badge">Level 12</span><span className="px-badge success">Online</span><span className="px-badge warning">Rare item</span></div>
      </Frame>

      <Frame preset="arcade" dark className="static-dialog" style={{ left: 760, top: 470, width: 500, padding: 0, border: 0, boxShadow: 'none', background: 'transparent', zIndex: 4 }}>
        <div className="px-dialog">
          <div className="dialog-top"><span className="eyebrow">ARCADE · DARK</span><span className="icon-button"><Icon name="close" /></span></div>
          <div className="pixel-title">Ready for a new adventure?</div>
          <div className="dialog-desc">Your progress stays with you.</div>
          <div className="button-row"><PixelButton variant="outline">Maybe later</PixelButton><PixelButton>Let's go <Icon name="arrow" size={12} /></PixelButton></div>
        </div>
      </Frame>

      <Frame preset="ocean" dark={false} tag="OCEAN · LIGHT" style={{ left: 1256, top: 610, width: 296, zIndex: 3 }}>
        <div className="row" style={{ marginBottom: 16 }}><PixelAvatar label="Moss Notes" initials="MN" /><div><strong style={{ fontFamily: 'var(--font-pixel)', fontSize: 20, fontWeight: 500 }}>Moss Notes</strong><div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Writing tool</div></div></div>
        <PixelMeter label="Rating" value={4.6} max={5} unit="stars" />
        <div style={{ marginTop: 16 }}><PixelToggleGroup label="Pricing" defaultValue="free" options={[{ value: 'free', label: 'Free' }, { value: 'paid', label: 'Paid' }]} /></div>
      </Frame>

      <div className="static-toast" style={{ ...theme('pocket', false), left: 680, top: 752, width: 330, zIndex: 5 }}>
        <div className="px-toast-message"><div className="px-toast-content"><span className="px-toast-mark"><Icon name="check" /></span><div><div className="px-overlay-title">Progress saved</div><div className="px-overlay-description">Pocket · light</div></div><span className="px-icon-control"><Icon name="close" size={12} /></span></div></div>
      </div>
    </div>
  );
}

function Palettes() {
  const ng = theme('night-garden', true);
  const W = 1600, cardW = 276, gap = (W - 120 - cardW * 5) / 4;
  return (
    <div id="shot" className="stage grid" style={{ ...ng, width: W, height: 690, ['--grid-line' as string]: '#1e0d30' }}>
      <div className="palette-head"><h2>{paletteWord} palettes. Light and dark.</h2><p>Every pair passes WCAG AA text contrast. Swap with one CSS import.</p></div>
      {presets.map((p, i) => [false, true].map((dark) => {
        const t = tokens({ ...defaults, preset: p.id, dark });
        return (
          <Frame key={p.id + dark} preset={p.id} dark={dark} className="pcard" style={{ left: 60 + i * (cardW + gap) + (dark ? 22 : 0), top: dark ? 384 : 196, zIndex: dark ? 2 : 1 }}>
            <h4>{p.name}</h4>
            <div className="mode">{dark ? 'DARK' : 'LIGHT'} · themes/{p.id}.css</div>
            <div className="dots">{['--background', '--card', '--secondary', '--primary', '--foreground'].map((k) => <i key={k} style={{ background: t[k] }} />)}</div>
            <div className="stack" style={{ gap: 12 }}>
              <div className="row"><PixelButton>Start</PixelButton><PixelButton variant="outline">Later</PixelButton></div>
              {dark && <PixelSwitch label="Sound" defaultChecked />}
            </div>
          </Frame>
        );
      }))}
    </div>
  );
}

// The landing's share image, at the 1200x630 size that link previews use.
function Social() {
  const [power, setPower] = useState(68);
  const [role, setRole] = useState('mage');
  return (
    <div id="shot" className="stage grid social" style={{ ...theme('night-garden', true), width: 1200, height: 630, ['--grid-line' as string]: '#1e0d30' }}>
      <div className="social-copy">
        <Logo withName className="social-logo" />
        <h1 className="social-title">Pixel-art<br />components<br />for <span>React</span></h1>
        <p className="social-sub">{componentCount} components on Base UI. {paletteWord} palettes, light and dark.</p>
        <span className="chip"><b>$</b> npm i {pkg.name}</span>
      </div>

      <Frame preset="night-garden" dark tag="NIGHT GARDEN · DARK" style={{ left: 640, top: 64, width: 330, zIndex: 1 }}>
        <div className="stack">
          <PixelSwitch label="Sound effects" defaultChecked />
          <PixelCheckbox defaultChecked>Remember my progress</PixelCheckbox>
          <PixelSlider label="Power level" value={power} onChange={setPower} />
          <div className="row"><PixelButton><Icon name="check" size={12} /> Save</PixelButton><PixelButton variant="outline">Reset</PixelButton></div>
        </div>
      </Frame>

      <Frame preset="parchment" dark={false} tag="PARCHMENT · LIGHT" style={{ left: 880, top: 318, width: 270, zIndex: 2 }}>
        <PixelSelect label="Class" value={role} onChange={setRole} options={[{ label: 'Ranger', value: 'ranger' }, { label: 'Mage', value: 'mage' }, { label: 'Knight', value: 'knight' }]} />
        <div className="row" style={{ marginTop: 16 }}><span className="px-badge">Level 12</span><span className="px-badge success">Online</span></div>
      </Frame>

      <div className="social-crucible">
        <Crucible hat="wizard" size={7} />
        <div className="social-floor" />
      </div>
    </div>
  );
}

const view = new URLSearchParams(location.search).get('view');
createRoot(document.getElementById('root')!).render(view === 'palettes' ? <Palettes /> : view === 'social' ? <Social /> : <Hero />);
// Tells the screenshot script the page is drawn and its fonts are loaded.
document.fonts.ready.then(() => requestAnimationFrame(() => document.body.setAttribute('data-ready', '')));
