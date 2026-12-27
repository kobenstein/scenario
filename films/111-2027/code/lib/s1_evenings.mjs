// 1.07 · Lamp behind lamp in the fog up to the horizon, and under every one the same man at the same table. More than 2,000 evenings.
import {
  art, at, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personS, plate, prng, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { seen, wall } from './s1_seen.mjs';
import { card, step } from './s1_teile.mjs';

export const eveningPlan = (s) => {
  const w = (phrase, nth = 0) => s.T.G(phrase, nth, s.r('1.07') - 0.1);
  return { six: w('Six years is'), lot: w('lot of evenings'), evenings: w('evenings Brown'), over: s.r('1.08') };
};

// ── the row: a camera in the fog, one metre at depth z is F / z px ──
export const F = 1250;
const EYE = { x: 1.42, high: 1.36, cx: 1075, yh: 566 };
export const FIRST = 3.3;
export const EVERY = 3.35;
export const MANY = 64;
/** ahead = metres the camera has gone along the row. Returns [x, y of the floor, px per metre] */
const spot = (x, z, ahead) => {
  const k = F / Math.max(0.35, z - ahead);
  return [EYE.cx + (x - EYE.x) * k, EYE.yh + EYE.high * k, k];
};

export const fog = () => memo('fog of the evenings', () => plate(W + 80, H + 80, (x, y) => {
  const line = Math.exp(-(((y - 606) / 190) ** 2));
  return 0.1 + 0.62 * line * (0.55 + 0.45 * Math.exp(-(((x - 1100) / 760) ** 2))) + 0.1 * (y / H);
}, [[0, '#0d0a34'], [0.3, '#241659'], [0.55, '#46297a'], [0.8, '#7b4a86'], [1, '#b8748a']], { grain: 0.32, seed: 77 }));

/** One evening in centimetres: floor y = 0, the table stands at x = 0. deal 0..1 = his hand lays a card */
function evening(c, t, { deal = 0, turn = 0, far = 0, glow = 1 } = {}) {
  const dusk = (colour) => mixHex(colour, '#4a2f78', far);
  form(c, limb([[0, -560], [0, -238]], [0.9, 0.9], 4), dusk('#1a0d3a'));
  // the light on the floor and round the table
  if (glow > 0) halo(c, 0, -120, 210, P.amber, 0.55 * glow, { grain: 0.4 });
  // chair and man
  form(c, (q) => { q.roundRect(-98, -98, 7, 98, 3); q.roundRect(-98, -52, 50, 7, 3); q.roundRect(-54, -48, 6, 48, 2); }, dusk('#1f1144'), sh(-40, -60, -90, -50, dusk('#c98a5e'), 0.4));
  personS(c, -66, 0, 179, { t, sit: 1, arms: 'desk', nod: -0.35, bow: 0.1, lean: -0.1, l: 0.15, r: 1, shade: 0.85, front: 1, look: far > 0.02 ? { ...CAST.brown, coat: CAST.brown.coat.map(dusk), skin: CAST.brown.skin.map(dusk), legs: CAST.brown.legs.map(dusk), hair: dusk(CAST.brown.hair) } : CAST.brown });
  // the table: one foot, a round top with felt
  c.save();
  c.translate(0, 13);
  form(c, limb([[0, -70], [0, -21]], [5, 6], 4), dusk('#2a1450'), sh(-8, 0, 2, 0, dusk('#c98a5e'), 0.5));
  form(c, (q) => q.ellipse(0, -17, 34, 5, 0, 0, 7), dusk('#1a0d3a'));
  form(c, (q) => { q.ellipse(0, -71, 78, 10, 0, 0, Math.PI); q.ellipse(0, -77, 78, 10, 0, Math.PI, 0, true); q.closePath(); }, dusk('#2a1450'), sh(-80, 0, -10, 0, dusk('#b0708a'), 0.6));
  form(c, (q) => q.ellipse(0, -77, 78, 10, 0, 0, 7), dusk('#6a4bd0'), orb(0, -80, 70, dusk('#e8d2ff'), 0.9));
  c.save();
  c.lineWidth = 1.6;
  c.strokeStyle = dusk('#ffd48a');
  c.beginPath();
  c.ellipse(0, -77, 71, 8.6, 0, 0, 7);
  c.stroke();
  c.restore();
  for (let i = 0; i < 9; i++) card(c, -24 + 11 * i - (i === 0 ? 14 * (1 - deal) : 0), -77 + 4.4 * Math.sin(i * 1.7), 8.4, 0.5 * Math.sin(i * 3.1), i % 3 ? 0 : 1 + ((i * 5) % 32), { squash: 0.34, shadow: 0.4 });
  // the machine on it
  form(c, (q) => q.ellipse(26, -78, 13, 2.4, 0, 0, 7), dusk('#1a0d3a'));
  turbine(c, 26, -99, 20, { turn, blur: 0.4, lit: 1 - 0.4 * far, glow: 0.5, squash: 0.9 });
  c.restore();
  // the lamp
  form(c, (q) => { q.moveTo(-9, -240); q.bezierCurveTo(-10, -245, 10, -245, 9, -240); q.bezierCurveTo(14, -226, 34, -216, 43, -207); q.lineTo(-43, -207); q.bezierCurveTo(-34, -216, -14, -226, -9, -240); q.closePath(); }, dusk('#5b2450'), sh(46, -210, 10, -222, dusk('#24103a'), 0.9), sh(-46, -210, -18, -220, dusk('#d98a6a'), 0.75));
  form(c, (q) => q.ellipse(0, -207, 43, 6, 0, 0, 7), '#ffe2a0', orb(0, -207, 30, '#fff8df', 1));
  halo(c, 0, -204, glow > 0 ? 96 : 78, P.g2, glow > 0 ? 0.8 * (0.35 + 0.65 * glow) : 0.8, { grain: 0.3 });
}
const farPicture = (level, beat) => art(`evening ${level} ${beat}`, 260, 330, (c) => { c.translate(112, 326); evening(c, 0, { deal: beat / 2, far: level / 6, turn: beat * 0.12, glow: 0 }); }, 1);

/** Everything that stands in the fog. ahead = metres along the row, on(i) 0..1 = lamp i burns, first, until = only these tables, rush 0..1 = we fly past them: then the near ones shine less, or they would flash */
export function row(ctx, t, { ahead = 0, on = () => 1, first = 0, until = MANY, round = true, rush = 0 } = {}) {
  if (round) {
  halo(ctx, EYE.cx, EYE.yh - 12, 520, '#e39a6e', 0.55 * on(20), { flat: 0.42, grain: 0.4 });
  const sides = [-15.5, -10.4, -5.2];
  for (const x of sides) { // other rows, deep in the fog
    for (let i = 40; i >= 0; i--) {
      const z = FIRST + 7.4 + EVERY * i + x * 0.1;
      if (z - ahead < 5.5) continue;
      const [px, py, k] = spot(x, z, ahead);
      if (px < -160 || px > W + 100) continue;
      far(ctx, px, py, k, clamp(0.45 + (z - ahead) / 70), on(i + 3), i, t);
    }
  }
  for (const [x, from] of [[25, 38], [18, 33], [12, 29], [7, 26]]) { // and to the right, far away under the words
    for (let i = 26; i >= 0; i--) {
      const z = from + EVERY * i * 1.3;
      const [px, py, k] = spot(x, z, ahead);
      if (px < W + 100) far(ctx, px, py, k, clamp(0.4 + (z - ahead) / 80), on(8 + i), i, t);
    }
  }
  }
  for (let i = until - 1; i >= first; i--) {
    const z = FIRST + EVERY * i;
    if (z - ahead < 0.58) continue; // from there on it is outside of the picture
    const [px, py, k] = spot(0, z, ahead);
    const a = on(i);
    if (a <= 0) continue;
    if (k < 170) { far(ctx, px, py, k, clamp((z - ahead - 5) / 60), a, i, t); continue; }
    ctx.save();
    ctx.globalAlpha *= a;
    scaled(ctx, px, py, k / 100, (c) => evening(c, t + i * 0.7, { deal: s2(clamp(1.4 * Math.sin(t * 2.2 - i * 0.55))), turn: t * 3 + i, glow: mix(1, lin(2.2, 7, z - ahead), rush) }));
    ctx.restore();
  }
}
function far(ctx, x, y, k, haze, a, i, t) {
  if (a <= 0) return;
  if (k > 21) {
    ctx.save();
    ctx.globalAlpha *= a;
    const beat = Math.round(2 * s2(clamp(1.4 * Math.sin(t * 2.2 - i * 0.55))));
    ctx.drawImage(farPicture(Math.round(6 * clamp(haze, 0, 0.92)), beat), x - 1.12 * k, y - 3.26 * k, 2.6 * k, 3.3 * k);
    ctx.restore();
    const close = lin(60, 160, k); // as large as the light of the tables that are drawn in full
    if (k > 26) halo(ctx, x, y - mix(1.45, 1.2, close) * k, 2.1 * k, step('#e39a6e', P.amber, close, 8), mix(0.42, 0.55, close) * lin(26, 46, k) * a, { grain: 0.4 });
  } else dot(ctx, x, y - 2.07 * k, k, a);
}
function dot(ctx, x, y, k, a) {
  if (a <= 0 || x < -40 || x > W + 40) return;
  const r = Math.max(1.1, 0.24 * k);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= a * clamp(0.4 + k / 26);
  for (const [wide, strength] of [[7, 0.07], [4.4, 0.12], [2.5, 0.2]]) {
    ctx.fillStyle = rgba(P.g3, strength);
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.8, r * wide, r * wide * 0.8, 0, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = '#ffe9b8';
  ctx.beginPath();
  ctx.ellipse(x, y, r, Math.max(0.8, r * 0.42), 0, 0, 7);
  ctx.fill();
  ctx.restore();
}
/** Fog that drifts by in front of the far lamps */
function veil(ctx, t, a = 1) {
  if (a <= 0) return;
  const random = prng(5);
  for (let i = 0; i < 5; i++) {
    const x = ((random() * 2600 + t * (14 + 9 * random())) % 2700) - 380;
    halo(ctx, x, 610 + 90 * (random() - 0.3), 420 + 200 * random(), '#8a5a9a', 0.2 * a, { flat: 0.24, grain: 0.5 });
  }
}

const glides = (t, p) => 0.14 * (t - p.six);
/** last = { i, draw(see), stays }: in the place of table i stands something else, and as long as stays > 0 the table itself is still under it. see = { x, y, k }: the point at the height of our eyes over that place, px per metre */
export function evenings(ctx, t, s, { ahead = null, note = 1, last = null, haze = 1, rush = 0 } = {}) {
  const p = eveningPlan(s);
  ctx.drawImage(fog(), -40, -40, W + 80, H + 80);
  const gone = ahead ?? glides(t, p);
  const on = (i) => at(t, burns(i, p), 0.18, s2);
  row(ctx, t, { ahead: gone, on: (i) => on(i) * (last && i === last.i ? last.stays ?? 0 : 1), first: last ? last.i : 0, rush });
  if (last) {
    const [x, , k] = spot(0, FIRST + EVERY * last.i, gone);
    last.draw({ x, y: EYE.yh, k });
    row(ctx, t, { ahead: gone, on, until: last.i, round: false, rush });
  }
  veil(ctx, t, haze);
  if (note > 0) text(ctx, t, p, note);
}
/** The lamps go on one after the other to the horizon */
const burns = (i, p) => (i < 1 ? -1 : p.six - 0.36 + 0.95 * (1 - 0.9 ** i));
function text(ctx, t, p, a) {
  const x = 1530;
  ctx.save();
  ctx.globalAlpha *= a;
  const show = (from, y, style, line, clip) => {
    const u = at(t, from, 0.5);
    if (u <= 0) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(1080, y - clip, 860, clip * 1.22);
    ctx.clip();
    type(ctx, line, x, y + clip * 1.1 * (1 - u), { align: 'center', ...style });
    ctx.restore();
  };
  show(p.lot - 0.34, 186, { size: 50, font: 'sans', weight: 700, sp: 8, color: P.cream }, 'MORE THAN', 60);
  show(p.lot - 0.06, 360, { size: 214, font: 'serif', color: '#ffe7b4' }, '2,000', 180);
  show(p.evenings - 0.06, 478, { size: 86, font: 'serif', sp: 8, color: P.cream }, 'EVENINGS', 84);
  ctx.restore();
}

// ── the way in: the camera draws back from the table, and lamp after lamp comes in over our heads ──
export const lampsMultiply = {
  k: 'fn', lead: 0.52, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    const p = eveningPlan(timesOf(s, '1.07', '1.08'));
    if (u < 0.02) { seen(ctx, t, s); return; }
    ctx.drawImage(fog(), -40, -40, W + 80, H + 80);
    const behind = 1 - smooth(0.0, 0.32, u);
    if (behind > 0) {
      ctx.save();
      ctx.globalAlpha *= behind;
      ctx.drawImage(wall(), -40, -40, W + 80, H + 80);
      ctx.restore();
    }
    // the old table goes away from us along the row, and the fog closes over it until nothing of it is left
    const [tx, ty, tk] = spot(0, FIRST + EVERY * 2, glides(t, p));
    const shrinks = smooth(0, 0.74, u);
    const size = Math.exp(mix(0, Math.log(0.165), shrinks));
    const closes = smooth(0.19, 0.47, u);
    if (closes < 1) {
      seen(ctx, t, s, { back: { x: mix(960, tx + 0.1 * tk, shrinks), y: mix(540, ty - 1.02 * tk, shrinks), fx: 960, fy: 540, size } });
      ctx.save();
      ctx.globalAlpha *= closes;
      ctx.drawImage(fog(), -40, -40, W + 80, H + 80);
      ctx.restore();
    }
    // and through the fog come the lamps, one after the other to the horizon. One of them hangs where he sat: it is one evening of many
    row(ctx, t, { ahead: glides(t, p), first: 2, on: (i) => at(t, burns(i, p), 0.18, s2) * smooth(0.29, 0.6, u) * (i === 2 ? smooth(0.44, 0.74, u) : 1) });
    // the tables that were behind us come into the picture one after the other
    for (const i of [1, 0]) {
      const z = FIRST + EVERY * i - glides(t, p);
      const from = 0.15 + 0.32 * (1 - i);
      const comes = smooth(from, from + 0.52, u);
      if (comes <= 0) continue;
      const near = 1 / mix(1 / 0.58, 1 / z, comes);
      const k = F / near;
      const [px, py] = [EYE.cx + (0 - EYE.x) * k, EYE.yh + EYE.high * k];
      ctx.save();
      scaled(ctx, px, py, k / 100, (c) => evening(c, t + i * 0.7, { deal: s2(clamp(1.4 * Math.sin(t * 2.2 - i * 0.55))), turn: t * 3 + i, glow: s2(lin(0.45, 1, comes)) }));
      ctx.restore();
    }
    veil(ctx, t, smooth(0.05, 0.6, u));
    text(ctx, t, p, 1);
  },
};
