// Shared tools of station I (7.01 to 7.42): the colours of dusk, office green and carbon paper blue, a figure that turns its back on us, letters as blocks, pages that are turned over.
import { art, canvas, form, H, halo, lin, mix, plate, q4, rgba, s2, sh, type, W, widthOf, withUnit } from '../../../../bausatz/index.mjs';
import { aiFigure, figureOf, placed } from './signs.mjs';
import { moved } from './s2_ways.mjs';
import { pool, rect } from './s4_parts.mjs';

/** Dusk of chapter 7, dark to light: ink, the blue of carbon paper, the green of an office lamp, the last sun */
export const DUSK = {
  ink: '#080c20', deep: '#101a40', carbon: '#23368a', blue: '#4a63c4', pale: '#a9b9f2',
  pine: '#0b201f', green: '#1c4a3f', leaf: '#3f7f66', mint: '#a9d8b4',
  plum: '#3a2a58', rose: '#a5607a', sun: '#f0a860', glow: '#ffdf9c',
};
export const INK = '#2a2146';
export const GREEN_WALL = [[0, DUSK.ink], [0.3, DUSK.pine], [0.62, DUSK.green], [0.85, '#5d9070'], [1, '#d9dba0']];
export const EVENING = [[0, DUSK.ink], [0.3, DUSK.deep], [0.58, '#33408a'], [0.78, '#8a5c84'], [0.92, '#e09a62'], [1, '#ffe0a0']];

/** A painted ground with pools of light, w × h px: pools = [[x, y, reach, flat, strength], …] */
export const ground = (key, w, h, pools, { stops = GREEN_WALL, low = 0.06, grain = 0.26, seed = 1, den = 1 } = {}) => art(`129i ${key}`, w, h, (c) => {
  const lights = pools.map(([x, y, reach, flat = 1, strength = 0.5]) => { const near = pool(x * den, y * den, reach * den, flat); return (px, py) => strength * near(px, py); });
  c.scale(1 / den, 1 / den);
  c.drawImage(plate(w * den, h * den, (x, y) => lights.reduce((sum, light) => sum + light(x, y), low), stops, { grain, seed }), 0, 0);
}, den);
/** Shadow under something that stands on the floor */
export const under = (ctx, x, y, w, a = 0.5, flat = 0.14) => form(ctx, (c) => c.ellipse(x, y, w, w * flat, 0, 0, 7), rgba('#050818', a));

/** One of the three under the name it has in this film. away 0..1 = turns its back on us on the spot, all other options as in aiFigure */
export function ai(ctx, who, x, y, h, { away = 0, turn = 0, ...pose } = {}) {
  const wide = Math.max(0.16, Math.abs(Math.cos(Math.PI * away)));
  const back = away > 0.5 ? 1 : 0;
  placed(ctx, x, y, 1, 0, (c) => {
    if (away > 0 && away < 1) c.scale(wide, 1);
    aiFigure(c, 0, 0, h, { who: figureOf(who), turn: away > 0 && away < 1 ? 0 : turn, back, ...pose });
  });
}
export const nameOf = (ctx, who, x, y, { size = 36, a = 1, color = '#dfe6ff', align = 'center' } = {}) => type(ctx, who.toUpperCase(), x, y, { size, font: 'sans', weight: 700, sp: size * 0.18, align, a, color });

const LAYERS = 14;
/** A word made of standing blocks, `size` px high letters. Returns its width. x = its middle, y = the ground it stands on. colours = [front, lit, side], deep = thickness in px to the upper right */
export function blocks(ctx, text, x, y, size, [front, lit, side], { deep = 0.1, key = '' } = {}) {
  const style = { size: 400, sp: 10 };
  const wide = widthOf(ctx, text, style);
  const off = 400 * deep;
  const den = size > 500 ? 1.5 : size > 220 ? 1 : 0.6;
  const picture = art(`129i blocks ${text} ${front} ${key} ${den}`, wide + off + 40, 330 + off, (c) => {
    for (let i = LAYERS; i > 0; i--) type(c, text, 10 + (off * i) / LAYERS, 300 + off - (off * 0.6 * i) / LAYERS, { ...style, color: side });
    type(c, text, 10, 300 + off, { ...style, color: front });
    c.globalCompositeOperation = 'source-atop';
    form(c, rect(0, 0, wide + off + 40, 330 + off), null, sh(0, off - 10, 60, 300 + off, lit, 0.55));
  }, den);
  const k = size / 400;
  ctx.drawImage(picture, x - (wide / 2 + 10) * k, y - (300 + off) * k, (wide + off + 40) * k, (330 + off) * k);
  return wide * k;
}

/**
 * The old picture is a page: it is lifted at its lower edge and turned over at the top, behind it lies the new one.
 */
export const pageOver = ({ lead = 0.45, dur = 1.05 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = q4(u);
    after(ctx);
    const high = Math.cos((share * Math.PI) / 2);
    form(ctx, rect(0, 0, W, H), rgba(DUSK.ink, 0.5 * (1 - share)));
    ctx.save();
    ctx.transform(1, 0, 0, high, 0, 0);
    before(ctx);
    form(ctx, rect(0, 0, W, H), rgba(DUSK.ink, 0.55 * share));
    ctx.restore();
    const edge = H * high; // the paper bends, its lower edge catches the light
    const bend = 90 * Math.sin(Math.PI * share);
    form(ctx, (c) => { c.moveTo(-20, edge - bend); c.quadraticCurveTo(W * 0.5, edge - bend * 0.7, W + 20, edge - bend); c.lineTo(W + 20, edge + 6); c.quadraticCurveTo(W * 0.5, edge + bend * 0.5, -20, edge + 6); c.closePath(); }, '#cfd6f0', sh(0, edge - bend, 0, edge + bend * 0.4, '#5f74c8', 0.8));
    return undefined;
  },
});
/**
 * People are the dearest thing in a picture. held() paints one of them on a small canvas of its own and only `fps` times a second; the place on the screen still moves with every frame.
 * slot = a name of its own for everybody in the shot, h = body height in px, draw(c, t) = the figure with its feet at 0/0, box = [x, y, w, h] it fits in. Depends on nothing but t.
 */
const slots = new Map();
export function held(ctx, slot, t, h, draw, fps = 12, [bx, by, bw, bh] = [-0.75 * h, -1.32 * h, 1.5 * h, 1.42 * h]) {
  const { a, b } = ctx.getTransform();
  const den = Math.min(2, Math.ceil(Math.hypot(a, b) * 4) / 4);
  const [w, high] = [Math.ceil(bw * den), Math.ceil(bh * den)];
  const at = Math.floor(t * fps) / fps;
  const key = `${at.toFixed(3)} ${w}`;
  let slotOf = slots.get(slot);
  if (!slotOf) slots.set(slot, (slotOf = { made: canvas(w, high) }));
  const [picture, c] = slotOf.made;
  if (slotOf.key !== key) {
    if (picture.width !== w || picture.height !== high) Object.assign(picture, { width: w, height: high });
    c.reset();
    withUnit(den, () => { c.save(); c.setTransform(den, 0, 0, den, -bx * den, -by * den); draw(c, at); c.restore(); });
    slotOf.key = key;
  }
  ctx.drawImage(picture, bx, by, bw, bh);
}
const boxOf = (points) => { const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis])); const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; return { x: (l + r) / 2, y: (a + b) / 2, w: r - l, h: b - a }; };
/** Like becomes() of s5b_parts (same options), but the new picture opens as a crack behind the thing and not at once as wide as the thing itself */
export const unfolds = ({ from, to, paint, fade = [0.2, 0.96], lead = 0.5, dur = 1.15 }) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = q4(u);
    const [a, b] = [boxOf(from(t, s)), boxOf(to(t, next.s))];
    const now = { x: mix(a.x, b.x, share), y: mix(a.y, b.y, share), w: a.w * (b.w / a.w) ** share, h: a.h * (b.h / a.h) ** share };
    moved(ctx, now.w / a.w, [a.x, a.y], [now.x, now.y], before);
    const open = s2(lin(...fade, u)) ** 1.6;
    if (open > 0) {
      const [left, right] = [mix(now.x, -10, open), mix(now.x, W + 10, open)];
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, 0, right - left, H);
      ctx.clip();
      moved(ctx, now.w / b.w, [b.x, b.y], [now.x, now.y], after);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.14, u)) * (1 - s2(lin(0.86, 1, u)));
    paint(ctx, now, share, t);
    ctx.restore();
    return undefined;
  },
});
/** A very wide light, painted once and then only stretched. For halos of more than 500 px, which are dear */
export function glow(ctx, x, y, r, colour, a = 0.5, { flat = 1 } = {}) {
  if (a <= 0) return;
  const picture = art(`129i glow ${colour}`, 480, 480, (c) => halo(c, 240, 240, 240, colour, 1), 1);
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a);
  ctx.drawImage(picture, x - r, y - r * flat, 2 * r, 2 * r * flat);
  ctx.restore();
}
export const settle = (from, to, t) => s2(lin(from, to, t));
export { rect };
