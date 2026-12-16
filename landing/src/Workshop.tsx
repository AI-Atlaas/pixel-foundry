import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  PixelAlertDialog, PixelButton, PixelContextMenu, PixelMeter, PixelOTPField, PixelSelect, PixelToastTrigger, presets,
} from '@ai-atlaas/pixel-foundry';
import { Crucible } from './Crucible';
import { hats } from './game/sprites';
import { components, links } from './release';
import { Section, SectionHeading } from './Section';

export function Workshop({ hat, onHat }: { hat: string; onHat: (hat: string) => void }) {
  const [crown, setCrown] = useState(false);

  return (
    <>
      <Section id="workshop">
        <SectionHeading tag="Workshop" title="Poke around the workshop">
          Six more components, each wired to the crucible. Nothing here can break. Almost nothing.
        </SectionHeading>
        <div className="toys">
          <Wardrobe hat={hat} onHat={onHat} crown={crown} />
          <Furnace />
          <Pet hat={hat} />
          <Safe open={crown} onOpen={() => { setCrown(true); onHat('crown'); }} />
          <Danger hat={hat} />
          <Bell />
        </div>
      </Section>
      <Section id="components">
        <SectionHeading tag="Components" title={`All ${components.length} components`}>
          Each one is a Base UI primitive with the pixel look on top. Open any of them for its docs and examples.
        </SectionHeading>
        <ul className="component-grid">
          {components.map((name) => (
            <li key={name}>
              <a href={links.component(name)}>
                <span>{name}</span>
                <small>{kindOf(name)}</small>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

const kinds: Record<string, string[]> = {
  Action: ['Button', 'Copy button', 'Toggle', 'Toggle group', 'Toolbar'],
  Input: ['Autocomplete', 'Checkbox', 'Checkbox group', 'Combobox', 'Fieldset', 'Number field', 'OTP field', 'Radio group', 'Range slider', 'Select', 'Slider', 'Switch'],
  Menu: ['Context menu', 'Menubar', 'Navigation menu'],
  Overlay: ['Alert dialog', 'Drawer', 'Modal', 'Popover', 'Preview card', 'Toast', 'Tooltip'],
};
const kindOf = (name: string) => Object.keys(kinds).find((kind) => kinds[kind].includes(name)) ?? 'Display';

function Toy({ name, text, wide, className = '', children }: { name: string; text: string; wide?: boolean; className?: string; children: ReactNode }) {
  return (
    <article className={`toy ${className}`} data-wide={wide || undefined}>
      <div className="toy-scene">{children}</div>
      <div className="toy-label">
        <h3>{name}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function Wardrobe({ hat, onHat, crown }: { hat: string; onHat: (hat: string) => void; crown: boolean }) {
  const options = Object.entries(hats).filter(([id]) => id !== 'crown' || crown).map(([value, { label }]) => ({ value, label }));
  return (
    <Toy wide name="Select" text="Pick a hat. The crucible wears it in the game too.">
      <Crucible hat={hat} size={9} />
      <div className="toy-control"><PixelSelect label="Hat" value={hat} options={options} onChange={onHat} /></div>
    </Toy>
  );
}

function Furnace() {
  const [heat, setHeat] = useState(20);
  const [best, setBest] = useState(false);
  const hot = heat >= 100;

  // The fire cools until it's full, so it takes a few quick presses.
  useEffect(() => {
    if (heat <= 0) return;
    const timer = setTimeout(() => setHeat((now) => Math.max(0, now >= 100 ? 60 : now - 4)), hot ? 1600 : 220);
    return () => clearTimeout(timer);
  }, [heat, hot]);

  function pump() {
    setHeat((now) => {
      const next = Math.min(100, now + 13);
      if (next === 100) setBest(true);
      return next;
    });
  }

  return (
    <Toy name="Meter and Button" text="Press fast enough to fill the meter. It cools down.">
      <div className="fire" data-hot={hot || undefined} aria-hidden="true">
        {[3, 6, 8, 10, 8, 7, 4].map((size, i) => <i key={i} style={{ height: 8 * Math.max(1, Math.round((size * heat) / 70)) }} />)}
      </div>
      <div className="toy-control">
        <PixelMeter label="Heat" value={heat} max={100} unit="degrees" />
        <div className="row"><PixelButton onClick={pump} disabled={hot}>Pump</PixelButton><span role="status">{hot ? 'Full heat!' : best ? 'You did it once. Again?' : ''}</span></div>
      </div>
    </Toy>
  );
}

const tricks = { hop: 'Boing.', spin: 'Wheee.', nap: 'Shh. It’s asleep.', pat: 'It liked that.' };
type Trick = keyof typeof tricks;

function Pet({ hat }: { hat: string }) {
  const [trick, setTrick] = useState<{ name: Trick; turn: number } | null>(null);
  const run = (name: Trick) => () => setTrick((last) => ({ name, turn: (last?.turn ?? 0) + 1 }));
  return (
    <Toy name="Context menu" text="Right-click the crucible, or use the button, and give it something to do.">
      <PixelContextMenu
        menuLabel="Tricks"
        actions={[
          { label: 'Hop', onSelect: run('hop') }, { label: 'Spin', onSelect: run('spin') },
          { label: 'Take a nap', onSelect: run('nap') }, { label: 'Pat it', onSelect: run('pat') },
        ]}
      >
        <div className="pet">
          <Crucible key={trick?.turn} hat={hat} size={8} className={trick ? `do-${trick.name}` : ''} eyes={trick?.name === 'nap' || trick?.name === 'pat' ? 'shut' : 'open'} />
          <p role="status">{trick ? tricks[trick.name] : 'Waiting for orders.'}</p>
        </div>
      </PixelContextMenu>
    </Toy>
  );
}

const code = `${components.length}${presets.length}`;

function Safe({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [wrong, setWrong] = useState(false);

  // The field keeps its own value, so read it from its inputs.
  function check() {
    setTimeout(() => {
      const typed = [...(box.current?.querySelectorAll<HTMLInputElement>('.px-otp-slot') ?? [])].map((input) => input.value).join('');
      setWrong(typed.length === code.length && typed !== code);
      if (typed === code && !open) onOpen();
    }, 0);
  }

  return (
    <Toy wide name="OTP field" text={open ? 'Open! The crown is yours. You’ll find it with the other hats.' : 'Crack the safe. There’s a hat inside that the Select doesn’t have yet.'} className="safe-toy">
      <div className="safe" data-open={open || undefined} data-wrong={wrong || undefined} aria-hidden="true">
        <div className="safe-inside"><Crucible hat="crown" size={4} /></div>
        <div className="safe-door"><i /></div>
      </div>
      <div className="toy-control" ref={box} onInput={check} onKeyUp={check} onPaste={check}>
        <PixelOTPField label="Code: number of components, then palettes" length={code.length} />
        <p role="status">{open ? 'Click. The door swings open.' : wrong ? 'Not that. Count the list below.' : ''}</p>
      </div>
    </Toy>
  );
}

function Danger({ hat }: { hat: string }) {
  const [melted, setMelted] = useState(false);
  useEffect(() => {
    if (!melted) return;
    const timer = setTimeout(() => setMelted(false), 2600);
    return () => clearTimeout(timer);
  }, [melted]);
  return (
    <Toy wide name="Alert dialog" text="It asks before doing anything drastic. This is the drastic button.">
      <div className="melt" data-melted={melted || undefined}><Crucible hat={hat} size={9} eyes={melted ? 'shut' : 'wide'} /></div>
      <div className="toy-control">
        <PixelAlertDialog trigger="Do not press" title="Melt the crucible?" description="It has done nothing wrong. It will pull itself together in a moment." confirm="Melt it" onConfirm={() => setMelted(true)} />
        <p role="status">{melted ? 'Oh no.' : ''}</p>
      </div>
    </Toy>
  );
}

function Bell() {
  const [rings, setRings] = useState(0);
  return (
    <Toy name="Toast" text="Ring the bell and a message slides in.">
      <svg key={rings} className={rings ? 'bell ringing' : 'bell'} width="112" height="120" viewBox="0 0 14 15" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="var(--foreground)" d="M6 0h2v2h2v1h1v1h1v6h1v2H1v-2h1V4h1V3h1V2h2z" />
        <path fill="var(--primary)" d="M5 12h4v2H8v1H6v-1H5zM4 4h1v4H4z" />
      </svg>
      <div onClickCapture={() => setRings(rings + 1)}><PixelToastTrigger label="Ring" title="Ding!" description="Dinner’s ready. It’s molten metal again." /></div>
    </Toy>
  );
}
