// The ground every picture stands on: canvas, fonts, arithmetic, colours, seeded chance, and the print finish that lies over each finished frame.
import { fileURLToPath } from 'node:url';
import './fonts.mjs';
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';

export { createCanvas, loadImage };

export const W = 1920;
export const H = 1080;

const FONT_FILES = {
  'Instrument Serif': 'InstrumentSerif.woff2',
  'Instrument Serif Italic': 'InstrumentSerif-Italic.woff2',
  Inter: 'Inter.woff2', // variable font, all weights
};
for (const [family, file] of Object.entries(FONT_FILES)) {
  if (!GlobalFonts.registerFromPath(fileURLToPath(new URL(`./fonts/${file}`, import.meta.url)), family)) throw new Error(`font not found: ${file}`);
}

/** A new canvas and its 2D context: const [picture, ctx] = canvas(400, 300) */
export function canvas(width = W, height = H) {
  const made = createCanvas(width, height);
  return [made, made.getContext('2d')];
}

// ── arithmetic ──
export const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
/** Where t stands between from and to, as 0..1 */
export const lin = (from, to, t) => clamp((t - from) / (to - from));
export const mix = (from, to, share) => from + (to - from) * share;

/** Park-Miller generator: the same seed gives the same numbers (0..1) on every machine. The only source of chance in a film. */
export function prng(seed) {
  const period = 2147483647;
  let state = seed % period;
  if (state <= 0) state += period - 1;
  return () => {
    state = (state * 16807) % period;
    return state / period;
  };
}

// ── colour ──
/** '#rrggbb' as three numbers 0..255 */
export function rgb(hex) {
  const packed = parseInt(hex.slice(1), 16);
  return [packed >> 16, (packed >> 8) & 255, packed & 255];
}
export const rgba = (hex, alpha) => `rgba(${rgb(hex).join(',')},${alpha})`;
export function mixHex(from, to, share) {
  const target = rgb(to);
  const channel = (value, i) => Math.round(mix(value, target[i], clamp(share))).toString(16).padStart(2, '0');
  return `#${rgb(from).map(channel).join('')}`;
}

/** The palette. Colours carry meaning: night and blue = the world, gold and amber = light, people, money, cyan = the machine, cream = paper and type. */
export const P = {
  // the world at night, dark to light
  ink: '#070a22', night: '#0a1136', navy: '#0e1a50', ultra: '#16307f', blue: '#2450b8', sky: '#4f7be0',
  violet: '#3b2f6e', lilac: '#7468b4', mist: '#a49fc4',
  // gold, light to dark, and lamp light
  g0: '#fffbe2', g1: '#feeaa8', g2: '#f6cf62', g3: '#d79f38', g4: '#8f6126', g5: '#4a3019',
  amber: '#ffb35c', amberDeep: '#7a3b17',
  // the machine, light to dark
  c0: '#ecfcff', c1: '#8fe6ff', c2: '#37bde0', c3: '#0f7f9f', c4: '#0a4a66', c5: '#07263f',
  // type and paper
  cream: '#f3efe2', paper: '#efe6cf',
  // things and people
  coat: '#f0b02c', coatLit: '#ffe391', coatDark: '#9a5d17',
  skin: '#c58a5f', skinDark: '#6d4336', hair: '#101642',
  cloth: '#18204f', clothLit: '#3d55a8',
};

// ── print finish: film grain that jumps 24 times a second, and a dark edge ──
const TILE = 512;
const grainTile = (() => {
  const [tile, ctx] = canvas(TILE, TILE);
  const random = prng(11);
  const image = ctx.createImageData(TILE, TILE);
  for (let at = 0; at < image.data.length; at += 4) {
    image.data.fill(random() * 255, at, at + 3);
    image.data[at + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return tile;
})();

export function grain(ctx, t, strength = 0.05) {
  const step = Math.floor(t * 24);
  const left = (step * 197) % TILE;
  const top = (step * 331) % TILE;
  ctx.save();
  ctx.globalAlpha = strength;
  ctx.globalCompositeOperation = 'overlay';
  for (let x = -left; x < W; x += TILE) {
    for (let y = -top; y < H; y += TILE) ctx.drawImage(grainTile, x, y);
  }
  ctx.restore();
}

export function vignette(ctx, strength = 0.32) {
  const edge = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05);
  edge.addColorStop(0, 'rgba(7,9,24,0)');
  edge.addColorStop(1, `rgba(7,9,24,${strength})`);
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, W, H);
}
