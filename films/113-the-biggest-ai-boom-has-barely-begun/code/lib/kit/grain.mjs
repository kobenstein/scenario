// lib/kit/grain.mjs · light and shade as stippled grain: colours, noise, big graded plates, shading steps for form(), halos.
// Every sprite here is painted pixel by pixel exactly once, frozen and kept; pictures only stamp them.
import { canvas, clamp, freeze, lin, mix, prng } from '../../engine.mjs';

// ── colours ── the night is the world, gold is people and money, cyan is the machine, cream is the type
export const P = {
  c0: '#ecfcff', c1: '#8fe6ff', c2: '#37bde0', c3: '#0f7f9f', c4: '#0a4a66', c5: '#07263f',
  g0: '#fffbe2', g1: '#feeaa8', g2: '#f6cf62', g3: '#d79f38', g4: '#8f6126', amber: '#ffb35c',
  cardLit: '#e6bd87', coat: '#f0b02c', paper: '#efe6cf', cream: '#f3efe2', ink: '#070a22',
};
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const mixHex = (a, b, u) => { const goal = channels(b), k = clamp(u); return channels(a).reduce((out, v, i) => out + Math.round(mix(v, goal[i], k)).toString(16).padStart(2, '0'), '#'); };

// memo(key, make): make() runs once per key, for everything that never changes
const kept = new Map();
export const memo = (key, make) => { if (!kept.has(key)) kept.set(key, make()); return kept.get(key); };

// ── noise ── two sheets of 1024 × 1024 that repeat: FINE is white noise, CLUMPY the same softened over 2 × 2 px, which prints like a stencil brush
const SIDE = 1024, WRAP = SIDE - 1, FINE = new Uint8Array(SIDE * SIDE), CLUMPY = new Uint8Array(SIDE * SIDE);
const spot = (x, y) => (y & WRAP) * SIDE + (x & WRAP);
{
  const next = prng(4711);
  for (let i = 0; i < FINE.length; i++) FINE[i] = next() * 256;
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) {
    const four = FINE[spot(x, y)] + FINE[spot(x + 1, y)] + FINE[spot(x, y + 1)] + FINE[spot(x + 1, y + 1)];
    CLUMPY[spot(x, y)] = 255 * clamp((four / 1020 - .5) * 1.75 + .5);
  }
}

// ── sprites ── a pixel is one 32-bit number, alpha · blue · green · red from the top; that is four times fewer writes than byte by byte
const byte = (v) => Math.round(clamp(v, 0, 255));
const pixel = (r, g, b, a) => (byte(a) << 24) | (byte(b) << 16) | (byte(g) << 8) | byte(r);
const pigment = (hex) => pixel(...channels(hex), 0), cover = (colour, a) => colour | (byte(255 * a) << 24);
function sprite(w, h, paint) {
  const [c, ctx] = canvas(w, h), img = ctx.createImageData(w, h), { buffer, byteOffset } = img.data, out = new Uint32Array(buffer, byteOffset, w * h);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++) out[i++] = paint(x, y);
  ctx.putImageData(img, 0, 0);
  return freeze(c);
}
// pixels(key, w, h, colour): art that is computed for every pixel. colour(x, y, n) → [r, g, b, alpha 0..1] or nothing; n = grain −.5 … .5
export const pixels = (key, w, h, colour) => memo(`pixels ${key}`, () => sprite(w, h, (x, y) => { const v = colour(x, y, CLUMPY[spot(x, y)] / 255 - .5); return v ? pixel(v[0], v[1], v[2], 255 * v[3]) : 0; }));

// ── plates ── plate(w, h, field, stops, {grain, seed}): a big graded picture. field(x, y) → 0..1, stops [[position, hex, alpha = 1], …].
// The field is read every 6 px and smoothed in between. Grain sits only where the value changes, so a flat area stays clean. Call it inside memo().
const STEPS = 1024;
function gradient(stops) {
  const inks = stops.map(([, hex, a = 1]) => [...channels(hex), 255 * a]);
  return Uint32Array.from({ length: STEPS }, (_, i) => {
    const u = i / (STEPS - 1), found = stops.findIndex(([position], n) => n > 0 && u <= position), k = found < 0 ? stops.length - 1 : found;
    const share = lin(stops[k - 1][0], stops[k][0], u);
    return pixel(...inks[k - 1].map((v, n) => mix(v, inks[k][n], share)));
  });
}
export function plate(w, h, field, stops, { grain = .15, seed = 0 } = {}) {
  const width = Math.round(w), height = Math.round(h), gap = 6, cols = Math.ceil(width / gap) + 2, rows = Math.ceil(height / gap) + 2, tones = gradient(stops), knots = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) knots[j * cols + i] = clamp(field(i * gap, j * gap));
  return sprite(width, height, (x, y) => {
    const i = Math.floor(x / gap), j = Math.floor(y / gap), fx = x / gap - i, k = j * cols + i;
    const level = mix(mix(knots[k], knots[k + 1], fx), mix(knots[k + cols], knots[k + cols + 1], fx), y / gap - j);
    const speck = CLUMPY[spot(x + 57 * seed, y + 131 * seed)] / 255 - .5, room = Math.min(1, 6 * level * (1 - level) + .12);
    return tones[Math.floor(clamp(level + speck * grain * room) * (STEPS - 1))];
  });
}

// ── size on the screen ── scale = screen px per local unit. Everything that enlarges a drawing goes through zoomed(), so the grain keeps its size however small or large a thing is drawn.
let scale = 1;
export const unit = () => scale;
export function zoomed(factor, draw) { const before = scale; scale *= factor; try { draw(); } finally { scale = before; } }
export function fresh(size, draw) { const before = scale; scale = size; try { return draw(); } finally { scale = before; } }      // a sheet of its own: whatever is zoomed right now does not count on it
export const scaled = (ctx, x, y, s, draw, rot = 0, flip = false) => zoomed(Math.abs(s), () => {
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(flip ? -s : s, s); draw(ctx); ctx.restore();
});

// ── grain sprites ── made per colour. A colour that moves with time asks for a new one in every frame, so only the ones used last stay, 400 MB in all.
const recent = new Map(), LIMIT = 4e8, weight = (c) => 4 * c.width * c.height; let stored = 0;
function grainSprite(key, make) {
  let c = recent.get(key);
  if (c) recent.delete(key); else { c = make(); stored += weight(c); }
  recent.set(key, c);                                                                                           // a Map keeps its order: what was used last stands last
  for (const [oldest, old] of recent) { if (stored < LIMIT || oldest === key) break; recent.delete(oldest); stored -= weight(old); }
  return c;
}
const LENGTHS = [48, 96, 192, 384, 768, 1400], DISCS = [128, 256, 512, 1024], fitting = (sizes, px) => sizes.find((s) => s >= px) ?? sizes[sizes.length - 1];
// an edge of light: dense on the left, breaking up into stipple towards the right
const edge = (hex, px, hard) => { const len = fitting(LENGTHS, px); return grainSprite(`edge ${hex} ${len} ${hard}`, () => {
  const colour = pigment(hex), columns = Array.from({ length: len }, (_, x) => { const left = 1 - x / (len - 1); return { dense: 1.12 * left ** 1.25 - .06, end: clamp(6 * left) }; });
  return sprite(len, len < 200 ? 512 : 1024, (x, y) => { const { dense, end } = columns[x]; return cover(colour, clamp(.5 + (dense - CLUMPY[spot(x + 3 * len, y)] / 255) * hard) * end); });
}); };
// a disc of light: dense in the middle, stipple towards the rim. hollow = the other way round
const disc = (hex, px, hollow, fall) => { const size = fitting(DISCS, px); return grainSprite(`disc ${hex} ${size} ${hollow} ${fall}`, () => {
  const colour = pigment(hex), r = size / 2;
  return sprite(size, size, (x, y) => {
    const far = Math.sqrt((x + .5 - r) ** 2 + (y + .5 - r) ** 2) / r, dense = 1.1 * clamp(hollow ? far : 1 - far) ** fall - .05;
    return cover(colour, clamp(.5 + 2 * (dense - CLUMPY[spot(x + size, y + 77)] / 255)) * clamp(5 * dense) * (hollow ? 1 : clamp(8 * (1 - far))));
  });
}); };

// ── shading steps for form() ── each returns a function that paints inside the clipped shape
// seen(ctx): the part of the current space that lies on the canvas, [left, top, right, bottom]
export function seen(ctx) {
  const { a, b, c, d, e, f } = ctx.getTransform(), area = a * d - b * c || 1e-9, xs = [], ys = [];
  for (const px of [-2 - e, ctx.canvas.width + 2 - e]) for (const py of [-2 - f, ctx.canvas.height + 2 - f]) { xs.push((px * d - py * c) / area); ys.push((py * a - px * b) / area); }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
// sh(x0, y0, x1, y1, colour, a): full colour at (x0, y0) and everywhere behind it, broken up into grain towards (x1, y1)
export const sh = (x0, y0, x1, y1, hex, a = 1, hard = 2.2) => (ctx) => {
  if (a <= 0) return;
  const reach = Math.hypot(x1 - x0, y1 - y0) || 1, px = 1 / scale, sheet = edge(hex, .8 * reach * scale, hard), tall = sheet.height * px;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  const [left, top, right, bottom] = seen(ctx), first = Math.floor(top / tall), end = Math.ceil(bottom / tall);
  if (left < .6 * px) { ctx.fillStyle = hex; ctx.fillRect(left, top, .6 * px - left, bottom - top); }
  if (right > 0 && left < reach && end - first < 400) for (let i = first; i < end; i++) ctx.drawImage(sheet, 0, i * tall, reach, tall + .5 * px);      // seen almost from its edge a sheet needs millions of tiles and is no line on the screen
  ctx.restore();
};
// orb(x, y, r, colour, a): full in the middle, gone at r · orbIn: the other way round, a dark rim
const round = (hollow) => (x, y, r, hex, a = 1, fall = 1.6) => (ctx) => {
  if (a <= 0 || r <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(disc(hex, 1.5 * r * scale, hollow, fall), x - r, y - r, 2 * r, 2 * r); ctx.restore();
};
export const orb = round(false), orbIn = round(true);

// ── light outside a shape ──
// aura(ctx, pts, reach, colour, a): grain that follows a convex outline (clockwise points) outwards, full at the edge and gone at `reach`. Goes under the shape itself.
export function aura(ctx, pts, reach, hex, a = 1) {
  if (a <= 0 || reach <= .5) return;
  const px = 1 / scale, sheet = edge(hex, .8 * reach * scale, 2.2), corner = disc(hex, 1.5 * reach * scale, false, 1.25), full = 2 * Math.PI;
  const sides = pts.map(([x, y], i) => { const [X, Y] = pts[(i + 1) % pts.length]; return { x, y, X, Y, long: Math.hypot(X - x, Y - y), out: Math.atan2(x - X, Y - y) }; });
  ctx.save(); ctx.globalAlpha *= a;
  sides.forEach(({ x, y, X, Y, long, out }, i) => {
    if (long < .01) return;
    const rows = Math.min(sheet.height, long * scale), from = (197 * i) % Math.max(1, sheet.height - rows);     // every side takes another piece of the sheet
    ctx.save(); ctx.translate(x, y); ctx.rotate(out); ctx.drawImage(sheet, 0, from, sheet.width, rows, 0, -.3 * px, reach, long + .6 * px); ctx.restore();
    const bend = sides[(i + 1) % sides.length].out - out, open = bend - full * Math.round(bend / full);
    if (open < .02) return;
    ctx.save(); ctx.beginPath(); ctx.moveTo(X, Y); ctx.arc(X, Y, reach, out, out + open); ctx.closePath(); ctx.clip(); ctx.drawImage(corner, X - reach, Y - reach, 2 * reach, 2 * reach); ctx.restore();
  });
  ctx.restore();
}
// halo(ctx, x, y, r, colour, a, {flat, grain, op, rot}): light on everything behind it, a smooth core and a grainy rim. flat squashes it into light on a floor.
const core = (hex) => memo(`core ${hex}`, () => { const size = 256, r = size / 2, colour = pigment(hex); return sprite(size, size, (x, y) => {
  const near = clamp(1 - Math.sqrt((x + .5 - r) ** 2 + (y + .5 - r) ** 2) / r); if (near === 0) return colour;
  return cover(colour, near * near * (3 - 2 * near) * (.35 + .65 * near) + (FINE[(7 * y + 3 * x) & (FINE.length - 1)] / 255 - .5) * 2 / 255);      // two levels of noise against banding
}); });
export function halo(ctx, x, y, r, hex = P.g2, a = 1, { flat = 1, grain = .35, op = 'screen', rot = 0 } = {}) {
  if (a <= 0 || r <= 0) return;
  const stamp = (image, strength) => { ctx.globalAlpha *= strength; ctx.drawImage(image, -r, -r, 2 * r, 2 * r); };
  ctx.save(); ctx.globalCompositeOperation = op; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, flat);
  stamp(core(hex), a); if (grain) stamp(disc(hex, 1.5 * r * scale, false, 1.6), grain);
  ctx.restore();
}
