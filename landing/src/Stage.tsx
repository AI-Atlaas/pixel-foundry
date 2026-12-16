import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import {
  Icon, PixelButton, PixelCard, PixelCheckboxGroup, PixelCopyButton, PixelNumberField, PixelSlider, PixelSwitch, PixelToggleGroup,
} from '@ai-atlaas/pixel-foundry';
import { Game, type Action, type Sound } from './game/engine';
import { levels, pixelsPerLevel, startControls, type Controls } from './game/levels';
import { playSound } from './game/sound';
import { components, installCommand, version } from './release';

// Base UI is a peer dependency, so npm 7 and newer install it along with the package.
const shortInstall = 'npm i @ai-atlaas/pixel-foundry';
import { loadOtherFonts, tokensFor, type Theme } from './theme';

type Mode = 'title' | 'playing' | 'won' | 'finished';

const keyActions: Record<string, Action> = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump',
};

/** Controls that need the key themselves, so the game leaves it alone. */
function controlUses(target: EventTarget | null, code: string) {
  if (!(target instanceof HTMLElement)) return false;
  if (code.startsWith('Key')) return target.matches('input:not([type=range], [inputmode=numeric]), textarea');
  if (code === 'Space') return Boolean(target.closest('button, a, input, [role=switch], [role=checkbox]'));
  return Boolean(target.closest('input, .px-toggle-group, [role=slider]'));
}

export function Stage({ theme, hat, onWorld }: { theme: Theme; hat: string; onWorld: (preset: string) => void }) {
  const [mode, setMode] = useState<Mode>('title');
  const [level, setLevel] = useState(0);
  const [controls, setControls] = useState<Controls>(startControls);
  const [found, setFound] = useState<number[]>(levels.map(() => 0));
  const [falls, setFalls] = useState(0);
  const [sound, setSound] = useState(false);
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const focusPoint = useRef<HTMLDivElement>(null);
  const game = useRef<Game>(null);
  const latest = useRef({ mode, level, sound, start: () => {} });

  const total = found.reduce((sum, count) => sum + count, 0);

  useEffect(() => {
    const world = new Game(canvas.current!, {
      onPixel: (count) => setFound((all) => all.map((best, i) => (i === latest.current.level ? Math.max(best, count) : best))),
      onWin: () => setMode(latest.current.level === levels.length - 1 ? 'finished' : 'won'),
      onFall: () => setFalls((count) => count + 1),
      onSound: (name: Sound) => { if (latest.current.sound) playSound(name); },
    });
    game.current = world;
    if (import.meta.env.DEV) Object.assign(window, { game: world });

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const setMotion = () => { world.reducedMotion = motion.matches; };
    setMotion();
    motion.addEventListener('change', setMotion);

    const size = new ResizeObserver(() => {
      const box = section.current!;
      world.resize(box.clientWidth, box.clientHeight, matchMedia('(pointer: coarse) and (min-height: 501px)').matches ? 116 : box.clientHeight < 440 ? 12 : 40);
    });
    size.observe(section.current!);

    // Only run, and only take keys, while the game is on screen.
    let visible = false;
    const sync = () => { if (visible && !document.hidden) world.run(); else world.pause(); };
    const watch = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio > 0.35; sync(); }, { threshold: [0, 0.35, 0.4] });
    watch.observe(section.current!);
    document.addEventListener('visibilitychange', sync);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const action = keyActions[event.code];
      if (!action || !visible || event.metaKey || event.ctrlKey || event.altKey || controlUses(event.target, event.code)) return;
      const inside = event.target === document.body || section.current!.contains(event.target as Node);
      if (!inside) return;
      if (latest.current.mode === 'title') {
        // Walking starts the game. Up and Space still scroll the page until then.
        if (action === 'jump') return;
        latest.current.start();
      }
      event.preventDefault();
      if (!event.repeat) world.press(action);
    };
    const onKeyUp = (event: globalThis.KeyboardEvent) => { const action = keyActions[event.code]; if (action) world.release(action); };
    const onBlur = () => world.releaseAll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    return () => {
      world.pause();
      size.disconnect();
      watch.disconnect();
      motion.removeEventListener('change', setMotion);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  useEffect(() => { game.current!.setTheme(tokensFor(theme), theme.dark); }, [theme]);
  useEffect(() => { game.current!.setControls(controls); }, [controls]);
  useEffect(() => { game.current!.hat = hat; }, [hat]);
  useEffect(() => { game.current!.playing = mode === 'playing'; }, [mode]);

  const focusGame = useCallback(() => focusPoint.current?.focus({ preventScroll: true }), []);

  function start() {
    loadOtherFonts();
    setMode('playing');
    section.current?.scrollIntoView({ block: 'start' });
    setTimeout(focusGame, 0);
  }
  useEffect(() => { latest.current = { mode, level, sound, start }; });

  function goTo(next: number) {
    game.current!.transition(() => {
      game.current!.load(next);
      setLevel(next);
      setControls(startControls);
      setFalls(0);
      setMode('playing');
      onWorld(levels[next].preset);
      setTimeout(focusGame, 0);
    });
  }

  // After a click on a control, give the keys back to the crucible. Keyboard users keep their place.
  function afterPointer(event: PointerEvent) {
    if (event.pointerType === 'mouse' && mode === 'playing') setTimeout(focusGame, 0);
  }

  const current = levels[level];
  const set = (change: Partial<Controls>) => setControls((all) => ({ ...all, ...change }));
  const machine: ReactNode[] = [
    <PixelSwitch label="Bridge" checked={controls.bridge} onCheckedChange={(bridge) => set({ bridge })} />,
    <PixelSlider label="Lift height" value={controls.lift} onChange={(lift) => set({ lift })} />,
    <PixelCheckboxGroup label="Blocks" options={['Left', 'Middle', 'Right']} value={controls.blocks} onValueChange={(blocks) => set({ blocks })} />,
    <PixelNumberField label="Spring power" min={1} max={9} value={controls.spring} onValueChange={(spring) => { if (spring !== null) set({ spring }); }} />,
    <PixelToggleGroup
      label="Cart"
      defaultValue="right"
      value={[controls.cart]}
      onValueChange={([cart]) => { if (cart) set({ cart }); }}
      options={[{ value: 'left', label: 'Left' }, { value: 'stop', label: 'Stop' }, { value: 'right', label: 'Right' }]}
    />,
  ];

  return (
    <section
      className="stage"
      id="top"
      ref={section}
      data-mode={mode}
      aria-label="The game"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        game.current?.look(event.clientX - box.left, event.clientY - box.top);
      }}
    >
      <canvas ref={canvas} aria-hidden="true" onPointerDown={() => { if (mode === 'playing') focusGame(); }} />

      {mode === 'title' ? (
        <div className="title">
          <p className="hero-chip">{version} · MIT · React 18 and 19</p>
          <h1 className="slabs"><span>Play the</span> <span>components</span></h1>
          <p className="hero-lede">
            Pixel Foundry is a pixel-art component library for React. Its real switches, sliders and checkboxes run this game.
          </p>
          <div className="title-actions">
            <PixelButton size="lg" onClick={start}>Start game</PixelButton>
            <div className="hero-command">
              <code><span aria-hidden="true">$ </span>{shortInstall}</code>
              <PixelCopyButton variant="ghost" size="sm" text={shortInstall} aria-label="Copy install command">Copy</PixelCopyButton>
            </div>
          </div>
        </div>
      ) : (
        <div className="hud">
          <h1 className="px-visually-hidden">Pixel Foundry: pixel-art components for React</h1>
          <nav className="level-nav" aria-label="Levels">
            {levels.map((item, index) => (
              <button key={item.name} type="button" className="level-button" aria-current={index === level ? 'step' : undefined} aria-label={`Level ${index + 1}: ${item.name}`} onClick={() => goTo(index)}>
                {index + 1}
              </button>
            ))}
          </nav>

          <div className="hud-status">
            <span className="pixel-count"><i aria-hidden="true" />{total}/{levels.length * pixelsPerLevel}<span className="px-visually-hidden"> pixels found</span></span>
            <button type="button" className="hud-button sound" aria-label="Sound" title="Sound" aria-pressed={sound} onClick={() => { setSound(!sound); if (!sound) playSound('pixel'); }}>
              <svg width="24" height="24" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
                <path fill="currentColor" d={sound ? 'M1 4h2V3h1V2h1V1h1v10H5v-1H4V9H3V8H1zM8 4h1v4H8zM10 2h1v8h-1z' : 'M1 4h2V3h1V2h1V1h1v10H5v-1H4V9H3V8H1zM8 4h1v1h1v2H9v1H8V7h1V5H8zM11 4h1v1h-1zM11 7h1v1h-1z'} />
              </svg>
            </button>
            <button type="button" className="hud-button quit" onClick={() => { setMode('title'); game.current!.load(level); setControls(startControls); }}>Quit</button>
          </div>

          <PixelCard className="console" key={mode === 'playing' ? level : mode} onPointerUp={afterPointer}>
            {mode === 'playing' && (
              <>
                <p className="console-title"><span>{current.name}</span><code>{current.component}</code></p>
                {machine[level]}
              </>
            )}
            {mode === 'won' && (
              <Result title={`You cast a ${current.casting}`} text={`${found[level]} of ${pixelsPerLevel} pixels found. Next stop: another palette.`}>
                <PixelButton autoFocus onClick={() => goTo(level + 1)}>Next level <Icon name="arrow" size={12} /></PixelButton>
                <PixelButton variant="outline" onClick={() => goTo(level)}>Play again</PixelButton>
              </Result>
            )}
            {mode === 'finished' && (
              <Result title="You ran the whole foundry" text={`Five machines, five real components, and ${total} of ${levels.length * pixelsPerLevel} pixels. There are ${components.length - levels.length} more where those came from.`}>
                <PixelCopyButton autoFocus text={installCommand}>Copy install command</PixelCopyButton>
                <PixelButton variant="outline" nativeButton={false} render={<a href="#workshop" />}>Visit the workshop</PixelButton>
                <PixelButton variant="ghost" onClick={() => { setFound(levels.map(() => 0)); goTo(0); }}>Start over</PixelButton>
              </Result>
            )}
          </PixelCard>

          {mode === 'playing' && (
            <div className="help">
              <p role="status">
                {falls > 1 && level === 2 ? 'Try the left and right blocks, with the middle one off.'
                  : falls > 1 && level === 3 ? 'Five or six is about right.'
                    : current.hint}
              </p>
              <p className="keys"><kbd>A</kbd><kbd>D</kbd> walk <kbd>W</kbd> jump <span>or use the arrow keys</span></p>
            </div>
          )}
        </div>
      )}

      <div ref={focusPoint} tabIndex={-1} className="focus-point" role="application" aria-label={`${current.name}. Use A and D to walk and W to jump.`} />

      {mode === 'playing' && (
        <div className="pad">
          <PadButton action="left" label="Walk left" game={game} turn={180} />
          <PadButton action="right" label="Walk right" game={game} turn={0} />
          <PadButton action="jump" label="Jump" game={game} turn={270} />
        </div>
      )}
    </section>
  );
}

function Result({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="result">
      <p className="result-title" role="status">{title}</p>
      <p>{text}</p>
      <div className="row">{children}</div>
    </div>
  );
}

function PadButton({ action, label, game, turn }: { action: Action; label: string; game: React.RefObject<Game | null>; turn: number }) {
  const release = () => game.current?.release(action);
  return (
    <button
      type="button"
      className="pad-button"
      data-action={action}
      aria-label={label}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); game.current?.press(action); }}
      onPointerUp={release}
      onPointerCancel={release}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event: KeyboardEvent) => { if (event.key === 'Enter' && !event.repeat) game.current?.press(action); }}
      onKeyUp={release}
    >
      <svg width="24" height="24" viewBox="0 0 8 8" shapeRendering="crispEdges" style={{ transform: `rotate(${turn}deg)` }} aria-hidden="true">
        <path fill="currentColor" d="M0 3h5V1h1v1h1v1h1v2H7v1H6v1H5V5H0z" />
      </svg>
    </button>
  );
}
