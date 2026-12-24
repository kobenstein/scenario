// Film 123 · engine. The sheet every picture is made on: size, colours, numbers, canvases, lettering, night sky, print finish, frame pipeline.
//
// HOW ONE FRAME IS MADE (class Film)
//   1  scene sheet   laid out in indigo, then painted by the timeline (film.mjs): the running shot, or both shots of a carrier
//   2  print sheet   takes the scene sheet with the camera breath: slightly enlarged, drifting, tilting, never at rest
//   3  finish        vignette and paper grain lie on top and do not breathe
// A scene therefore paints on a plain 1920×1080 sheet and leaves breath, vignette and film grain to this file.
//
// Everything is a pure function of its arguments: no Math.random, no Date, nothing carried over from the frame before.
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';

/** Every picture is laid out in these pixels. */
export const W = 1920, H = 1080;

// ───────── colours · one meaning each (skill scenario-motion) ─────────
export const C = {
  // night, world, the unknown
  indigo: '#0b0f2a', ink: '#070918', violet: '#3b2f6e',
  // people, warmth, what they do
  amber: '#ffb35c', rose: '#e8a3a0', amberDeep: '#7a3b17',
  // the machine
  cyan: '#8fe6ff', cyanDeep: '#0a6f8c', cyanWhite: '#d8f7ff',
  // lettering
  cream: '#f3efe2', muted: '#a49fc4',
};

const heads = new Map();   // '#0b0f2a' → 'rgba(11,15,42,': the same few colours are asked for thousands of times in a frame

/** '#rrggbb' with an alpha, as the canvas wants it. */
export function rgba(colour, alpha) {
  let head = heads.get(colour);
  if (!head) {
    if (!/^#[\da-f]{6}$/i.test(colour)) throw new Error(`rgba: "${colour}" is not a colour like #0b0f2a`);
    head = `rgba(${[1, 3, 5].map((at) => parseInt(colour.slice(at, at + 2), 16))},`;
    if (heads.size >= 4096) heads.clear();   // colours mixed on the fly come and go
    heads.set(colour, head);
  }
  return `${head}${alpha})`;
}

// ───────── numbers ─────────
export const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));

/** How far t has come on its way: 0 up to `from`, 1 beyond `to`. A way without length is a step. */
export function lin(from, to, t) {
  const way = to - from;
  return way === 0 ? Number(t >= from) : clamp((t - from) / way);
}

/** From `from` (u = 0) to `to` (u = 1); beyond that it simply runs on. */
export const mix = (from, to, u) => from + (to - from) * u;

/** Cubic: leaves gently and lands gently. */
export const eio = (u) => (u < .5 ? u * u * u * 4 : 1 - (2 - 2 * u) ** 3 / 2);

/** Cubic: starts at full speed and lands gently. */
export const eout = (u) => 1 - (1 - u) ** 3;

/** Dice with a memory (Park–Miller). The same seed always deals the same row of numbers between 0 and 1; every scattered shape of the film hangs on it. */
export function prng(seed) {
  const top = 2 ** 31 - 1;
  let state = seed % top;
  if (state <= 0) state += top - 1;
  return function deal() {
    state = (state * 16807) % top;
    return state / top;
  };
}

// ───────── sheets ─────────
/** A blank sheet and the pen for it: const [sheet, pen] = canvas(400, 300). */
export function canvas(w = W, h = H) {
  const sheet = createCanvas(w, h);
  return [sheet, sheet.getContext('2d')];
}

// The library only notes strokes down and paints them when somebody needs the pixels. Encoding a sheet once settles it: from then on it can be laid
// down again and again without being copied each time. Nobody may paint on a settled sheet.
function settle(sheet) {
  sheet.encodeSync('jpeg', 1);
  return sheet;
}

// ───────── lettering ─────────
// Instrument Serif lies in the repo. Inter is taken from the machine (Debian/Ubuntu package fonts-inter), because the labels need its true weights;
// the Inter file in the repo knows the regular weight only. If a face is missing the film stops here: the library would quietly take another one,
// and a whole render in the wrong lettering is easily overlooked.
const SERIF_FILES = { 'Instrument Serif': 'InstrumentSerif.woff2', 'Instrument Serif Italic': 'InstrumentSerif-400-italic.woff2' };
const SANS_WEIGHTS = [400, 500, 600, 700, 800];

function loadLettering() {
  const inRepo = 'stil/tests/shared/fonts', repo = resolve(import.meta.dirname, '../../..');
  const places = [process.env.F123FONTS, process.env.F63FONTS, join(repo, inRepo), join('/home/user/scenario', inRepo)].filter(Boolean);
  const folder = places.find((place) => Object.values(SERIF_FILES).every((file) => existsSync(join(place, file))));
  if (!folder) throw new Error(`engine: Instrument Serif not found. Looked in ${places.join(' · ')}. Point F123FONTS to the folder with ${SERIF_FILES['Instrument Serif']}.`);
  for (const [family, file] of Object.entries(SERIF_FILES)) {
    if (!GlobalFonts.registerFromPath(join(folder, file), family)) throw new Error(`engine: ${join(folder, file)} is not a readable font.`);
  }
  const upright = GlobalFonts.families.find((face) => face.family === 'Inter')?.styles.filter((cut) => cut.style === 'normal') ?? [];
  const missing = SANS_WEIGHTS.filter((weight) => !upright.some((cut) => cut.weight === weight));
  if (missing.length) throw new Error(`engine: Inter ${missing.join(', ')} is not installed on this machine. Run: apt-get install fonts-inter`);
}
loadLettering();

/** One line of lettering. `alpha` multiplies what the pen already has, so a line fades together with the picture around it. */
export function text(ctx, line, x, y, { font = 'Inter', weight = 500, size = 40, spacing = 0, align = 'left', color = C.cream, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.font = font === 'Inter' ? `${weight} ${size}px "Inter"` : `${size}px "${font}"`;
  if (spacing) ctx.letterSpacing = `${spacing}px`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.globalAlpha *= alpha;
  ctx.fillText(line, x, y);
  ctx.restore();
}

// ───────── night sky ─────────
// 420 stars are dealt over a field taller than the frame, those outside of it are dropped. `near` runs from 0 to 1: near stars are brighter and twinkle faster.
const STARS = [];
for (let n = 0, deal = prng(5); n < 420; n++) {
  const star = { x: deal() * W, y: deal() * 1.6 * H - .3 * H, near: deal(), phase: 7 * deal() };
  if (star.y > -5 && star.y < H + 5) STARS.push(star);
}

/** Night from ink to violet with breathing stars. `stars` is their brightness. */
export function sky(ctx, t, { stars = 1 } = {}) {
  const night = ctx.createLinearGradient(0, 0, 0, H);
  night.addColorStop(0, C.ink);
  night.addColorStop(1, '#1a1748');
  ctx.fillStyle = night;
  ctx.fillRect(0, 0, W, H);
  for (const { x, y, near, phase } of STARS) {
    const twinkle = .75 + .25 * Math.sin((.8 + near) * t + phase), side = near > .93 ? 2.2 : 1.3;
    ctx.fillStyle = rgba(C.cyanWhite, stars * (.25 + .55 * near) * twinkle);
    ctx.fillRect(x, y, side, side);
  }
}

// ───────── print finish ─────────
const shades = new Map();   // strength → settled sheet; the film uses one strength, so the gradient is worked out once instead of in every frame

/** Darker corners: clear around the middle up to 35 % of the frame height, full strength at 105 %. */
export function vignette(ctx, strength) {
  if (!shades.has(strength)) {
    const [sheet, pen] = canvas(), fall = pen.createRadialGradient(W / 2, H / 2, .35 * H, W / 2, H / 2, 1.05 * H);
    fall.addColorStop(0, rgba(C.ink, 0));
    fall.addColorStop(1, rgba(C.ink, strength));
    pen.fillStyle = fall;
    pen.fillRect(0, 0, W, H);
    shades.set(strength, settle(sheet));
  }
  ctx.drawImage(shades.get(strength), 0, 0);
}

const TILE = 512;   // side of the grain tile: one grey dot per pixel
const grainTile = (() => {
  const [tile, pen] = canvas(TILE, TILE), noise = pen.createImageData(TILE, TILE), dots = noise.data, deal = prng(11);
  for (let i = 0; i < dots.length; i += 4) {
    dots.fill(255 * deal(), i, i + 3);
    dots[i + 3] = 255;
  }
  pen.putImageData(noise, 0, 0);
  return settle(tile);
})();

/** Paper grain, 24 grain pictures per second. The tile jumps by two odd steps each time, so it takes 512 pictures until one comes back. */
export function grain(ctx, t, strength) {
  const picture = Math.floor(24 * t), left = -((197 * picture) % TILE), top = -((331 * picture) % TILE);
  ctx.save();
  ctx.globalAlpha *= strength;
  ctx.globalCompositeOperation = 'overlay';
  for (let y = top; y < H; y += TILE) for (let x = left; x < W; x += TILE) ctx.drawImage(grainTile, x, y);
  ctx.restore();
}

// ───────── frame pipeline ─────────
/**
 * The film as a function of time.
 *   duration        length in seconds
 *   paint(ctx, t)   paints the scene sheet
 *   breath(t)       camera breath { x, y, z, r }: shift in px, enlargement, tilt in rad. The enlargement has to hide the shift, or the edge of the sheet shows
 *   finish(ctx, t)  prints vignette and grain
 */
export class Film {
  #scene = canvas();
  #print = canvas();
  #steps;

  constructor({ duration, paint, breath, finish }) {
    this.duration = duration;
    this.#steps = { paint, breath, finish };
  }

  /** The finished picture at second t. It is the same canvas every time: take its pixels before you ask for the next frame. */
  frame(t) {
    if (!Number.isFinite(t)) throw new Error(`Film.frame needs a time in seconds, got ${t}`);
    const [scene, brush] = this.#scene, [print, press] = this.#print, { paint, breath, finish } = this.#steps;

    brush.reset();   // also drops a save() that a scene forgot to close, so no frame can lean on the one before
    brush.fillStyle = C.indigo;
    brush.fillRect(0, 0, W, H);
    paint(brush, t);

    const { x, y, z, r } = breath(t);
    press.reset();
    press.translate(W / 2 + x, H / 2 + y);
    press.rotate(r);
    press.scale(z, z);
    press.drawImage(scene, -W / 2, -H / 2);
    press.resetTransform();
    finish(press, t);
    return print;
  }
}
