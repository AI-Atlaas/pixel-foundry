// The game world. React owns the controls and the text; this file owns the physics and the drawing.
import { columns, levels, rows, startControls, type Controls } from './levels';
import { crucibleColors, crucibleFace, crucibleOutlined, eachRun, hats } from './sprites';

const tile = 16;
const worldWidth = columns * tile;
const worldHeight = rows * tile;
const step = 1 / 120;

const body = { width: 12, height: 14 };
const walkSpeed = 88;
const gravity = 700;
const jumpSpeed = 218;

type Rect = { x: number; y: number; w: number; h: number };
type Platform = Rect & { dx: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };
type Colors = Record<'bg' | 'fg' | 'card' | 'primary' | 'secondary' | 'muted', string>;
export type Sound = 'jump' | 'land' | 'pixel' | 'machine' | 'spring' | 'fall' | 'pour' | 'win';
export type Action = 'left' | 'right' | 'jump';

type Events = {
  onPixel: (count: number) => void;
  onWin: () => void;
  onFall: () => void;
  onSound: (sound: Sound) => void;
};

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const approach = (from: number, to: number, by: number) => (from < to ? Math.min(to, from + by) : Math.max(to, from - by));
const noise = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

export class Game {
  playing = false;
  reducedMotion = false;
  hat = 'none';
  player = { x: 0, y: 0, vx: 0, vy: 0, facing: 1, grounded: false };
  levelIndex = 0;

  private context: CanvasRenderingContext2D;
  private controls: Controls = startControls;
  private colors: Colors = { bg: '#150525', fg: '#effbf4', card: '#210f32', primary: '#2cd47d', secondary: '#342243', muted: '#b6a8c6' };
  private dark = true;
  private held = new Set<Action>();
  private map: string[] = levels[0].map;
  private start = { x: 0, y: 0 };
  private mould = { x: 0, y: 0 };
  private pixels: { x: number; y: number; taken: boolean }[] = [];
  private sparks: Spark[] = [];
  private bridge = 0;
  private lift = 0;
  private cartX = 0;
  private blocks = [0, 0, 0];
  private springOut = 0;
  private riding: 'lift' | 'cart' | null = null;
  private coyote = 0;
  private jumpWanted = 0;
  private cutJump = false;
  private falling = 0;
  private pouring = 0;
  private won = false;
  private pulse = 1;
  private walked = 0;
  private time = 0;
  private left = 0;
  private last = 0;
  private frame = 0;
  private wipe: { time: number; swap: (() => void) | null } | null = null;
  private view = { width: 480, height: 270, scale: 3, below: 0 };
  private pointer: { x: number; y: number } | null = null;

  constructor(private canvas: HTMLCanvasElement, private events: Events) {
    this.context = canvas.getContext('2d')!;
    this.load(0);
  }

  // Called from React

  load(index: number) {
    this.levelIndex = index;
    this.map = levels[index].map;
    this.pixels = [];
    this.map.forEach((row, y) => [...row].forEach((cell, x) => {
      if (cell === 'S') this.start = { x: x * tile, y: (y + 1) * tile - body.height };
      if (cell === 'M') this.mould = { x: x * tile, y: (y + 1) * tile };
      if (cell === 'o') this.pixels.push({ x: x * tile + 5, y: y * tile + 5, taken: false });
    }));
    this.bridge = 0;
    this.lift = 0;
    this.cartX = 16 * tile;
    this.blocks = [0, 0, 0];
    this.pulse = 1;
    this.pouring = 0;
    this.won = false;
    this.sparks = [];
    this.respawn();
  }

  setControls(controls: Controls) {
    if (controls === this.controls) return;
    this.controls = controls;
    this.pulse = 0;
    if (this.playing) this.events.onSound('machine');
  }

  setTheme(token: Record<string, string>, dark: boolean) {
    this.dark = dark;
    this.colors = {
      bg: token['--background'], fg: token['--foreground'], card: token['--card'],
      primary: token['--primary'], secondary: token['--secondary'], muted: token['--muted-foreground'],
    };
  }

  press(action: Action) {
    if (action === 'jump' && !this.held.has('jump')) this.jumpWanted = 0.12;
    this.held.add(action);
  }

  release(action: Action) {
    this.held.delete(action);
    if (action === 'jump') this.cutJump = true;
  }

  releaseAll() { this.held.clear(); }

  look(x: number, y: number) { this.pointer = { x, y }; }

  /** Covers the world in blocks, runs swap behind them, then clears them. */
  transition(swap: () => void) {
    if (this.wipe?.swap) this.wipe.swap();
    if (this.reducedMotion || !this.frame) { swap(); this.wipe = null; return; }
    this.wipe = { time: 0, swap };
  }

  /** `below` is the room to leave under the world for the touch buttons, in CSS pixels. */
  resize(width: number, height: number, below: number) {
    const ratio = window.devicePixelRatio || 1;
    const fit = Math.min(width / worldWidth, height / (worldHeight + 64));
    // Whole device pixels per game pixel. Small screens zoom in, and the camera follows.
    const scale = Math.max(1, Math.floor(Math.max(fit, width < 700 ? 1.75 : 2) * ratio));
    const w = Math.ceil((width * ratio) / scale);
    const h = Math.ceil((height * ratio) / scale);
    this.canvas.width = w;
    this.canvas.height = h;
    this.canvas.style.width = `${(w * scale) / ratio}px`;
    this.canvas.style.height = `${(h * scale) / ratio}px`;
    this.view = { width: w, height: h, scale: scale / ratio, below: Math.round((below * ratio) / scale) };
    this.draw();
  }

  run() {
    if (this.frame) return;
    this.last = performance.now();
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick);
      this.advance(Math.min(0.05, (now - this.last) / 1000));
      this.last = now;
      this.draw();
    };
    this.frame = requestAnimationFrame(tick);
  }

  pause() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.releaseAll();
    if (this.wipe?.swap) this.wipe.swap();
    this.wipe = null;
  }

  advance(seconds: number) {
    this.left += seconds;
    while (this.left >= step) {
      this.left -= step;
      this.update(step);
    }
  }

  // Physics

  private cell(column: number, row: number) {
    if (row < 0 || row >= rows) return '.';
    return this.map[row][Math.max(0, Math.min(columns - 1, column))];
  }

  private solids(): Rect[] {
    if (this.levelIndex !== 2) return [];
    return blockRects.filter((_, i) => this.controls.blocks.includes(blockNames[i]));
  }

  private platforms(): { name: 'bridge' | 'lift' | 'cart'; rect: Platform }[] {
    if (this.levelIndex === 0 && this.bridge > 0) return [{ name: 'bridge', rect: { x: 11 * tile, y: 9 * tile, w: Math.floor(this.bridge * 20) * 4, h: 6, dx: 0 } }];
    if (this.levelIndex === 1) return [{ name: 'lift', rect: { x: 11 * tile, y: 9 * tile - this.lift, w: 3 * tile, h: 6, dx: 0 } }];
    if (this.levelIndex === 4) return [{ name: 'cart', rect: { x: this.cartX, y: 9 * tile, w: 3 * tile, h: 8, dx: 0 } }];
    return [];
  }

  private hits(rect: Rect) {
    for (let row = Math.floor(rect.y / tile); row <= Math.floor((rect.y + rect.h - 0.01) / tile); row++) {
      for (let column = Math.floor(rect.x / tile); column <= Math.floor((rect.x + rect.w - 0.01) / tile); column++) {
        if (this.cell(column, row) === '#') return { x: column * tile, y: row * tile, w: tile, h: tile };
      }
    }
    return this.solids().find((solid) => overlaps(rect, solid));
  }

  private box(): Rect { return { x: this.player.x, y: this.player.y, w: body.width, h: body.height }; }

  private moveX(by: number) {
    const { player } = this;
    player.x = Math.max(0, Math.min(worldWidth - body.width, player.x + by));
    const hit = this.hits(this.box());
    if (hit) {
      player.x = by > 0 ? hit.x - body.width : hit.x + hit.w;
      player.vx = 0;
    }
  }

  private respawn() {
    Object.assign(this.player, { ...this.start, vx: 0, vy: 0, facing: 1, grounded: true });
    this.falling = 0;
    this.riding = null;
  }

  private burst(x: number, y: number, count: number, color: string, up = 90) {
    if (this.reducedMotion) return;
    for (let i = 0; i < count; i++) {
      this.sparks.push({ x, y, vx: (Math.random() - 0.5) * 120, vy: -Math.random() * up - 20, life: 0.4 + Math.random() * 0.4, color });
    }
  }

  private update(dt: number) {
    const { player, controls } = this;
    this.time += dt;
    this.pulse = Math.min(1, this.pulse + dt * 2.5);
    if (this.wipe) {
      this.wipe.time += dt;
      if (this.wipe.swap && this.wipe.time >= 0.36) { const { swap } = this.wipe; this.wipe.swap = null; swap(); }
      if (this.wipe.time >= 0.8) this.wipe = null;
    }
    for (const spark of this.sparks) {
      spark.vy += 320 * dt;
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      spark.life -= dt;
    }
    if (this.sparks.length) this.sparks = this.sparks.filter((spark) => spark.life > 0);

    // Machines
    const liftBefore = this.lift;
    const cartBefore = this.cartX;
    this.bridge = approach(this.bridge, controls.bridge ? 1 : 0, dt * 2.2);
    this.lift = approach(this.lift, (controls.lift / 100) * 6 * tile, dt * 110);
    if (controls.cart !== 'stop') this.cartX = approach(this.cartX, (controls.cart === 'left' ? 7 : 16) * tile, dt * 52);
    this.blocks = this.blocks.map((size, i) => approach(size, controls.blocks.includes(blockNames[i]) ? 1 : 0, dt * 5));
    this.springOut = Math.max(0, this.springOut - dt * 4);

    if (this.pouring) return this.pour(dt);
    if (this.falling) {
      this.falling -= dt;
      if (this.falling <= 0) this.respawn();
      return;
    }

    // A block that appears around the crucible lifts it on top.
    const inside = this.solids().find((solid) => overlaps(this.box(), solid));
    if (inside) { player.y = inside.y - body.height; player.vy = 0; }

    if (this.riding === 'lift') player.y -= this.lift - liftBefore;
    if (this.riding === 'cart') this.moveX(this.cartX - cartBefore);

    // Walk
    const direction = this.playing ? Number(this.held.has('right')) - Number(this.held.has('left')) : 0;
    player.vx = approach(player.vx, direction * walkSpeed, dt * (player.grounded ? 900 : 600));
    if (direction) { player.facing = direction; this.walked += Math.abs(player.vx) * dt; }
    this.moveX(player.vx * dt);

    // Jump, with a little forgiveness before landing and after an edge.
    this.coyote = player.grounded ? 0.09 : Math.max(0, this.coyote - dt);
    this.jumpWanted = Math.max(0, this.jumpWanted - dt);
    if (this.playing && this.jumpWanted && this.coyote) {
      player.vy = -jumpSpeed;
      this.coyote = this.jumpWanted = 0;
      this.riding = null;
      this.cutJump = false;
      this.canCut = true;
      this.events.onSound('jump');
    }
    if (this.cutJump) {
      if (this.canCut && player.vy < -90) player.vy = -90;
      this.cutJump = false;
    }

    const feetBefore = player.y + body.height;
    const wasGrounded = player.grounded;
    const speed = player.vy;
    player.vy = Math.min(420, player.vy + gravity * dt);
    player.y += player.vy * dt;
    player.grounded = false;
    this.riding = null;
    const hit = this.hits(this.box());
    if (hit) {
      if (player.vy > 0) { player.y = hit.y - body.height; player.grounded = true; } else player.y = hit.y + hit.h;
      player.vy = 0;
    }
    if (player.vy >= 0) {
      for (const { name, rect } of this.platforms()) {
        const over = player.x < rect.x + rect.w && player.x + body.width > rect.x;
        if (over && feetBefore <= rect.y + 2.5 && player.y + body.height >= rect.y - 0.5) {
          player.y = rect.y - body.height;
          player.vy = 0;
          player.grounded = true;
          if (name !== 'bridge') this.riding = name;
        }
      }
    }
    if (player.grounded && !wasGrounded && speed > 120) {
      this.burst(player.x + 6, player.y + body.height, 4, this.colors.muted, 30);
      this.events.onSound('land');
    }

    // Spring
    if (this.levelIndex === 3 && player.grounded && Math.abs(player.x + 6 - 9.5 * tile) < 9) {
      player.vy = -Math.sqrt(2 * gravity * (controls.spring * 15 + 10));
      player.grounded = false;
      this.coyote = 0;
      this.canCut = false;
      this.springOut = 1;
      this.burst(player.x + 6, player.y + body.height, 6, this.colors.primary);
      this.events.onSound('spring');
    }

    const box = this.box();
    for (const pixel of this.pixels) {
      if (!pixel.taken && overlaps(box, { x: pixel.x - 3, y: pixel.y - 3, w: 12, h: 12 })) {
        pixel.taken = true;
        this.burst(pixel.x + 3, pixel.y + 3, 10, this.colors.primary);
        this.events.onSound('pixel');
        this.events.onPixel(this.pixels.filter((item) => item.taken).length);
      }
    }

    const spiked = this.cell(Math.floor((box.x + 6) / tile), Math.floor(box.y / tile)) === 'v' && box.y % tile < 11;
    if (spiked || box.y > worldHeight - 14) {
      this.falling = 0.6;
      this.burst(box.x + 6, Math.min(box.y + 6, worldHeight - 8), 18, this.colors.primary, 160);
      this.events.onSound('fall');
      this.events.onFall();
      return;
    }

    if (player.grounded && Math.abs(player.x + body.width + 4 - this.mould.x) < 8 && player.y + body.height === this.mould.y) {
      player.x = this.mould.x - body.width - 3;
      player.vx = 0;
      player.facing = 1;
      this.pouring = 0.001;
      this.events.onSound('pour');
    }
  }

  private canCut = true;

  private pour(dt: number) {
    this.pouring += dt;
    if (this.pouring < 0.9 && !this.reducedMotion && Math.random() < 0.3) {
      this.sparks.push({ x: this.mould.x + 8, y: this.mould.y - 8, vx: (Math.random() - 0.5) * 60, vy: -60, life: 0.3, color: this.colors.primary });
    }
    if (this.pouring > 1.1 && !this.won) {
      this.won = true;
      this.burst(this.mould.x + 8, this.mould.y - 16, 24, this.colors.primary, 150);
      this.events.onSound('win');
      this.events.onWin();
    }
  }

  // Drawing

  private draw() {
    const { context: c, colors, view, player } = this;
    const cameraX = view.width >= worldWidth
      ? -Math.floor((view.width - worldWidth) / 2)
      : Math.round(Math.max(0, Math.min(worldWidth - view.width, player.x + 6 - view.width * 0.42)));
    const cameraY = worldHeight + view.below - view.height;
    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };

    c.setTransform(1, 0, 0, 1, 0, 0);
    rect(0, 0, view.width, view.height, colors.bg);
    this.drawSky(rect, cameraX, cameraY);
    c.setTransform(1, 0, 0, 1, -cameraX, -cameraY);

    if (this.playing || this.pouring) this.drawCable(rect, cameraY);
    this.drawGround(rect, cameraX, view.width, worldHeight + view.below);
    this.drawMachines(rect);

    for (const pixel of this.pixels) {
      if (pixel.taken) continue;
      const bob = this.reducedMotion ? 0 : Math.round(Math.sin(this.time * 4 + pixel.x) * 1.5);
      rect(pixel.x - 1, pixel.y - 1 + bob, 8, 8, colors.fg);
      rect(pixel.x, pixel.y + bob, 6, 6, colors.primary);
      rect(pixel.x + 1, pixel.y + 1 + bob, 2, 2, colors.fg);
    }

    this.drawMould(rect);
    if (!this.falling) this.drawCrucible(rect, cameraX, cameraY);
    for (const spark of this.sparks) rect(spark.x, spark.y, 2, 2, spark.color);

    if (this.wipe) {
      c.setTransform(1, 0, 0, 1, 0, 0);
      const size = 24;
      const across = Math.ceil(view.width / size);
      const down = Math.ceil(view.height / size);
      const t = this.wipe.time;
      for (let y = 0; y < down; y++) for (let x = 0; x < across; x++) {
        const delay = ((x / across) * 0.7 + noise(x * 7 + y * 13) * 0.3) * 0.28;
        if (t > delay && t < delay + 0.42) rect(x * size, y * size, size, size, (x + y) % 5 ? colors.card : colors.primary);
      }
    }
  }

  private drawSky(rect: DrawRect, cameraX: number, cameraY: number) {
    const { colors, view } = this;
    const horizon = 9 * tile - cameraY;
    const drift = Math.round((this.player.x - worldWidth / 2) * 0.04 + cameraX * 0.2);
    // Stars at night, slow clouds by day.
    if (this.dark) {
      for (let i = 0; i < view.width / 14; i++) {
        const on = this.reducedMotion || noise(i) * 6 + Math.sin(this.time * (0.5 + noise(i + 9)) + i) > 0.4;
        if (on) rect((noise(i * 3.3) * view.width - drift * 0.5 + view.width) % view.width, noise(i * 5.7) * horizon * 0.8, noise(i) > 0.85 ? 2 : 1, noise(i) > 0.85 ? 2 : 1, colors.muted);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const span = view.width + 80;
        const x = ((noise(i + 1) * span + (this.reducedMotion ? 0 : this.time * (2 + i)) - drift) % span) - 60;
        const y = horizon * (0.12 + noise(i * 4.1) * 0.4);
        rect(x, y + 4, 44, 6, colors.card);
        rect(x + 8, y, 24, 4, colors.card);
      }
    }
    // The foundry, far away.
    for (let layer = 0; layer < 2; layer++) {
      const color = layer ? colors.secondary : colors.card;
      const shift = drift * (layer + 1);
      for (let i = -2; i < view.width / 28 + 2; i++) {
        const seed = i * 2 + layer * 101;
        const height = 18 + Math.floor(noise(seed) * (layer ? 30 : 62));
        const x = i * 28 - shift + layer * 9;
        rect(x, horizon - height, 29, height, color);
        if (noise(seed + 5) > 0.55) {
          rect(x + 8, horizon - height - 20, 7, 20, color);
          rect(x + 6, horizon - height - 22, 11, 3, color);
          for (let puff = 0; puff < 3; puff++) {
            const age = ((this.reducedMotion ? 0.4 : this.time * 0.25) + puff / 3 + noise(seed)) % 1;
            const size = 3 + Math.floor(age * 5);
            rect(x + 10 + age * 14, horizon - height - 24 - age * 26, size, size, color);
          }
        }
        if (layer) {
          for (let w = 0; w < 2; w++) if (noise(seed + w + 20) > 0.5) rect(x + 5 + w * 10, horizon - height + 7, 4, 4, colors.bg);
        }
      }
    }
  }

  private drawCable(rect: DrawRect, top: number) {
    const [column, row] = levels[this.levelIndex].cable;
    let x = Math.round(column * tile);
    let end = row * tile;
    if (this.levelIndex === 1) end -= this.lift;
    if (this.levelIndex === 4) { x = Math.round(this.cartX + 1.5 * tile); end = 8.6 * tile; }
    for (let y = top; y < end; y += 4) rect(x, y, 1, 2, this.colors.muted);
    // A change on the panel travels down the cable to the machine.
    if (this.pulse < 1 && !this.reducedMotion) rect(x - 2, top + (end - top) * this.pulse, 5, 5, this.colors.primary);
  }

  private drawGround(rect: DrawRect, left: number, width: number, bottom: number) {
    const { colors } = this;
    for (let column = Math.floor(left / tile); column <= (left + width) / tile; column++) {
      const x = column * tile;
      for (let row = 0; row < rows; row++) {
        const cell = this.cell(column, row);
        const y = row * tile;
        if (cell === '#') {
          const last = row === rows - 1;
          rect(x, y, tile, last ? bottom - y : tile, colors.secondary);
          for (let deep = y; deep < (last ? bottom : y + tile); deep += 8) {
            const odd = (deep / 8) % 2;
            rect(x, deep + 7, tile, 1, colors.card);
            rect(x + (odd ? 4 : 12), deep, 1, 7, colors.card);
          }
          if (this.cell(column, row - 1) !== '#' && row > 0) rect(x, y, tile, 2, colors.fg);
          if (this.cell(column - 1, row) !== '#') rect(x, y, 2, last ? bottom - y : tile, colors.fg);
          if (this.cell(column + 1, row) !== '#') rect(x + tile - 2, y, 2, last ? bottom - y : tile, colors.fg);
          if (!last && this.cell(column, row + 1) !== '#') rect(x, y + tile - 2, tile, 2, colors.fg);
          if (row === 0) {
            // A ceiling carries on up, out of sight.
            rect(x, -400, tile, 400, colors.secondary);
            if (this.cell(column - 1, 0) !== '#') rect(x, -400, 2, 400, colors.fg);
            if (this.cell(column + 1, 0) !== '#') rect(x + tile - 2, -400, 2, 400, colors.fg);
          }
        } else if (cell === '~') {
          for (let i = 0; i < tile; i += 4) {
            const wave = this.reducedMotion ? 0 : Math.round(Math.sin(this.time * 3 + (x + i) * 0.12) * 2);
            rect(x + i, y + 4 + wave, 4, bottom - y, colors.primary);
            rect(x + i, y + 4 + wave, 4, 1, colors.fg);
          }
        } else if (cell === 'v') {
          for (let i = 0; i < 4; i++) { rect(x + i * 4, y, 4, 5, colors.fg); rect(x + i * 4 + 1, y + 5, 2, 5, colors.fg); }
        }
      }
    }
  }

  private drawMachines(rect: DrawRect) {
    const { colors } = this;
    const plate = (x: number, y: number, w: number, h: number, fill = colors.primary) => {
      rect(x, y, w, h, colors.fg);
      if (w > 4 && h > 4) rect(x + 2, y + 2, w - 4, h - 4, fill);
    };
    if (this.levelIndex === 0) {
      plate(10 * tile + 4, 9 * tile - 8, 8, 8, this.controls.bridge ? colors.primary : colors.card);
      const width = Math.floor(this.bridge * 20) * 4;
      if (width) {
        rect(11 * tile, 9 * tile, width, 6, colors.fg);
        for (let x = 2; x < width - 2; x += 8) rect(11 * tile + x, 9 * tile + 2, Math.min(6, width - x - 2), 2, colors.primary);
      }
    }
    if (this.levelIndex === 1) {
      const y = 9 * tile - this.lift;
      rect(12.5 * tile - 2, y, 4, 10 * tile - y, colors.fg);
      plate(11 * tile, y, 3 * tile, 7);
    }
    if (this.levelIndex === 2) {
      blockRects.forEach((block, i) => {
        // An outline marks where a block will be.
        for (let d = 0; d < block.w; d += 4) { rect(block.x + d, block.y, 2, 1, colors.muted); }
        for (let d = 0; d < 10 * tile - block.y; d += 4) { rect(block.x, block.y + d, 1, 2, colors.muted); rect(block.x + block.w - 1, block.y + d, 1, 2, colors.muted); }
        const size = this.blocks[i];
        if (!size) return;
        const height = Math.round((block.h * size) / 4) * 4;
        plate(block.x, block.y + block.h - height, block.w, height, i === 1 ? colors.muted : colors.primary);
      });
    }
    if (this.levelIndex === 3) {
      const up = Math.round(this.springOut * 12);
      const x = 9 * tile;
      const y = 9 * tile;
      for (let i = 0; i < 3; i++) rect(x + 3, y - 2 - i * (2 + up / 3), 10, 1, colors.fg);
      plate(x, y - 10 - up, tile, 5);
    }
    if (this.levelIndex === 4) {
      plate(this.cartX, 9 * tile, 3 * tile, 8);
      const turn = Math.floor(this.cartX / 4) % 2;
      for (const wheel of [6, 34]) { rect(this.cartX + wheel, 9 * tile + 8, 8, 8, colors.fg); rect(this.cartX + wheel + (turn ? 2 : 4), 9 * tile + 10, 2, 4, colors.bg); }
    }
  }

  private drawMould(rect: DrawRect) {
    const { colors, mould } = this;
    const { x, y } = mould;
    const fill = Math.min(1, this.pouring / 0.9);
    rect(x - 2, y - 10, 22, 10, colors.fg);
    rect(x + 1, y - 8, 16, 6, colors.bg);
    if (fill) rect(x + 1, y - 2 - Math.ceil(fill * 6), 16, Math.ceil(fill * 6), colors.primary);
    if (!this.pouring) {
      // An arrow points out where to go.
      const bob = this.reducedMotion ? 0 : Math.round(Math.sin(this.time * 5) * 2);
      rect(x + 7, y - 34 + bob, 4, 8, colors.primary);
      rect(x + 3, y - 26 + bob, 12, 2, colors.primary);
      rect(x + 5, y - 24 + bob, 8, 2, colors.primary);
      rect(x + 7, y - 22 + bob, 4, 2, colors.primary);
    } else if (this.pouring < 0.9) {
      const from = this.player.x + 12;
      for (let i = 0; i < 6; i++) rect(from + i * 2, this.player.y - 2 + (i * i) / 4, 3, 3, colors.primary);
      rect(x + 4, this.player.y + 6, 3, y - 4 - this.player.y - 6, colors.primary);
    } else {
      const rise = Math.min(1, (this.pouring - 0.9) / 0.3);
      this.drawCasting(rect, x - 1, y - 12 - rise * 14);
    }
  }

  private drawCasting(rect: DrawRect, x: number, y: number) {
    const { fg, primary, bg } = this.colors;
    const box = (dx: number, dy: number, w: number, h: number, fill: string) => { rect(x + dx, y + dy, w, h, fg); rect(x + dx + 1, y + dy + 1, w - 2, h - 2, fill); };
    if (this.levelIndex === 0) { box(0, 0, 20, 11, primary); rect(x + 12, y + 3, 5, 5, bg); }
    if (this.levelIndex === 1) { box(0, 3, 20, 5, primary); box(10, 0, 6, 11, bg); }
    if (this.levelIndex === 2) { box(4, 0, 12, 12, primary); rect(x + 7, y + 6, 2, 2, bg); rect(x + 9, y + 7, 2, 2, bg); rect(x + 11, y + 4, 2, 3, bg); }
    if (this.levelIndex === 3) { box(0, 0, 20, 11, bg); rect(x + 3, y + 5, 5, 1, primary); rect(x + 12, y + 5, 5, 1, primary); rect(x + 14, y + 3, 1, 5, primary); }
    if (this.levelIndex === 4) { box(0, 0, 8, 11, bg); box(7, 0, 8, 11, primary); box(14, 0, 8, 11, bg); }
  }

  private drawCrucible(rect: DrawRect, cameraX: number, cameraY: number) {
    const { player, colors, time } = this;
    const moving = player.grounded && Math.abs(player.vx) > 8;
    const stride = moving ? Math.floor(this.walked / 6) % 2 : 0;
    const breathe = !this.reducedMotion && !moving && player.grounded && Math.sin(time * 3) > 0.4 ? 1 : 0;
    const x = Math.round(player.x) - 2;
    const y = Math.round(player.y) + body.height - crucibleOutlined.length - 2 + breathe - (moving ? stride : 0);
    const palette = crucibleColors({ primary: colors.primary }, this.dark);
    const empty = this.pouring > 0.9;
    eachRun(crucibleOutlined, (px, py, width, color) => { if (!'pld'.includes(color) || !empty) rect(x + px, y + py, width, 1, palette[color]); });
    // Eyes follow the walk, or the pointer when standing still.
    let lookX = player.facing;
    let lookY = 0;
    if (!moving && this.pointer && !this.playing) {
      lookX = Math.sign(Math.round((this.pointer.x / this.view.scale + cameraX - player.x) / 24));
      lookY = Math.max(-1, Math.min(1, Math.round((this.pointer.y / this.view.scale + cameraY - player.y) / 60)));
    }
    const blink = !this.reducedMotion && time % 3.4 < 0.12;
    for (const eye of crucibleFace.eyes) rect(x + eye + lookX, y + crucibleFace.eyeY + lookY + (blink ? 1 : 0), 1, blink ? 1 : 2, palette.o);
    // Feet
    const ground = Math.round(player.y) + body.height;
    const lift = player.grounded ? 0 : 1;
    const [left, right] = crucibleFace.feet;
    rect(x + left - (stride ? 1 : 0), ground - 3 - lift, 3, 3 - (stride ? 1 : 0), palette.e);
    rect(x + right + (stride ? 1 : 0), ground - 3 + lift, 3, 3 - lift, palette.e);
    const hat = hats[this.hat]?.rows ?? [];
    if (hat.length) eachRun(hat, (px, py, width, color) => rect(x + px, y + 3 - hat.length + py, width, 1, palette[color]));
  }
}

type DrawRect = (x: number, y: number, w: number, h: number, color: string) => void;

const blockNames = ['Left', 'Middle', 'Right'];
const blockRects: Rect[] = [
  { x: 9 * tile, y: 8 * tile, w: 3 * tile, h: 3 * tile },
  { x: 12 * tile, y: 4 * tile, w: 2 * tile, h: 7 * tile },
  { x: 14 * tile, y: 7 * tile, w: 3 * tile, h: 4 * tile },
];
