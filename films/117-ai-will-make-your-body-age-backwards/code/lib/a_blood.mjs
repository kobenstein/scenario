// Parts of the blood map, 2.01 to 2.07: the tube as high as a tower, the letters that drift in it, the field of tubes, the hall under the chandelier.
import { art, blob, clamp, form, H, halo, limb, memo, mix, P, plate, prng, scaled, trace, W } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';

const EDGE = 60;
const TAU = 2 * Math.PI;

// ── 2.01 ──
export const TOWER_TUBE = { x: 1180, y: 846, w: 336, top: -60, level: 214 }; // foot, width, height of the blood on the page
/** The dark in which the tube is the only lamp: a wall of empty tubes far behind, the wet ground. light 0..1 */
export function tubeNight(ctx, light) {
  const base = art('a tube night', W + 2 * EDGE, H + 2 * EDGE, (c) => {
    c.drawImage(memo('a tube wall', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => clamp(0.2 + 0.6 * (y / 860)), [[0, '#04101f'], [0.5, '#08223a'], [1, '#0e3a55']])), 0, 0);
    c.translate(EDGE, EDGE);
    for (let i = 0; i < 13; i++) { // shelves of empty tubes, far away
      const x = -40 + i * 168;
      form(c, tubePts(x, 806, 74, 560), '#0b2c46', fade(x + 40, 0, x - 10, 0, '#155070', 0.55), fade(0, 240, 0, 620, '#08203a', 0.8));
    }
    form(c, (q) => q.rect(-EDGE, 806, W + 2 * EDGE, 400), '#07182c', fade(0, 1000, 0, 806, '#0b2c46', 0.7));
  });
  ctx.drawImage(base, -EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE);
  if (light <= 0) return;
  const { x, y } = TOWER_TUBE;
  halo(ctx, x, 540, 820, '#b0581c', 0.6 * light, { grain: 0.5 });
  halo(ctx, x, y + 40, 1060, '#e0862c', 0.85 * light, { flat: 0.17, grain: 0.55, op: 'source-over' });
  halo(ctx, x, y + 32, 560, P.g2, 0.7 * light, { flat: 0.16, grain: 0.5, op: 'source-over' });
}
/** Outline of a tube with a round foot at (x, y), w wide, h high */
const tubePts = (x, y, w, h) => {
  const r = w / 2;
  return [[x - r, y - h], [x + r, y - h], ...Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return [x + r * Math.cos(a), y - r + r * Math.sin(a)]; })];
};
/** The great tube with blood in it. fill 0..1, wave = px the surface swings, inside(c) paints what is in the blood, lit 0..1 = its glow */
export function towerTube(ctx, t, { fill = 1, wave = 0, inside = null, lit = 1 } = {}) {
  const { x, y, w, top, level } = TOWER_TUBE;
  const outer = tubePts(x, y, w, y - top);
  form(ctx, outer, '#0f3550', fade(x - w / 2, 0, x, 0, '#2a7a94', 0.5));
  const r = w / 2 - 17;
  const surface = mix(y - 40, level, fill);
  const blood = tubePts(x, y - 17, 2 * r, y - 17 - surface);
  const liquid = (c) => {
    c.moveTo(x - r, surface);
    for (let i = 0; i <= 16; i++) { const u = i / 16; c.lineTo(x - r + 2 * r * u, surface + wave * Math.cos(u * 9 + t * 7) * Math.sin(Math.PI * u) + 3 * Math.sin(t * 2 + u * 5)); }
    trace2(c, blood.slice(2));
    c.closePath();
  };
  if (fill > 0) {
    body(ctx, liquid, '#c8641c', fade(0, surface, 0, surface + 330, '#ffc65c', 0.85 * lit), fade(x - r, 0, x - r * 0.35, 0, '#6d2a12', 0.75), fade(x + r, 0, x + r * 0.4, 0, '#7a3012', 0.8), fade(0, y, 0, y - 260, '#7a3012', 0.55));
    ctx.save();
    ctx.beginPath();
    liquid(ctx);
    ctx.clip();
    inside?.(ctx);
    ctx.restore();
    form(ctx, (c) => c.ellipse(x, surface + 2, r, 13 + Math.abs(wave) * 0.3, 0, 0, 7), P.g2, fade(x + r, 0, x - r * 0.4, 0, '#e0862c', 0.8));
  }
  // glass: two long lights and a dark edge
  rim((c) => trace(c, outer), '#071a30', 14, 0.7, { fall: 1 })(ctx);
  form(ctx, limb([[x - w * 0.36, top], [x - w * 0.36, y - w * 0.55], [x - w * 0.26, y - w * 0.26]], [9, 11, 4], 30), 'rgba(255,240,205,.5)');
  form(ctx, limb([[x + w * 0.41, top], [x + w * 0.41, y - w * 0.6]], [3.5, 3.5], 10), 'rgba(150,225,240,.45)');
}
const trace2 = (c, points) => points.forEach(([px, py]) => c.lineTo(px, py));
/** One drop of light, tip up, (x, y) = its middle, r = its radius */
export function drop(ctx, x, y, r, stretch = 1) {
  halo(ctx, x, y, r * 6, '#ffb54a', 0.8, { grain: 0.35 });
  const shape = (c) => blob(c, [[x, y - r * 1.9 * stretch, 1], [x + r * 0.62, y - r * 0.5], [x + r, y + r * 0.25], [x, y + r], [x - r, y + r * 0.25], [x - r * 0.62, y - r * 0.5]], { k: 0.5 });
  body(ctx, shape, P.g2, fade(x + r, y + r, x, y, '#d9741f', 0.85), fade(x - r, y - r, x, y, P.g0, 0.8));
}

// ── 2.02 ──
/** The amber river inside the tube: long streams of darker and lighter gold */
export function amberRiver(ctx, t) {
  const wide = W + 700;
  const base = memo('a amber river', () => plate(wide, H + 2 * EDGE, (x, y) => clamp(0.98 - 1.02 * Math.abs((y - 430) / 780) ** 1.15 + 0.07 * Math.sin(y / 46 + 1.6 * Math.sin(x / 420)) + 0.05 * Math.sin(y / 21 + x / 260)), [[0, '#2a0f1a'], [0.22, '#5d2416'], [0.45, '#a8501a'], [0.7, '#e08a2a'], [0.88, '#fbbd4e'], [1, '#ffe08c']], { grain: 0.3 }));
  ctx.drawImage(base, -EDGE - 120 + 110 * Math.sin(t * 0.32), -EDGE, wide, H + 2 * EDGE);
}
const SHEETS = 6;
/** Folded letters, every one a messenger protein: paper strips folded over and over */
const sheet = (kind, dark) => art(`a letter ${kind} ${dark}`, 200, 200, (c) => {
  const random = prng(300 + kind);
  c.translate(100, 100);
  const count = 3 + (kind % 3);
  const panel = 44 + 6 * random();
  const points = Array.from({ length: count + 1 }, (_, i) => [(i - count / 2) * panel * (0.86 + 0.2 * random()), (i % 2 ? 1 : -1) * (9 + 13 * random())]);
  const tall = 46 + 22 * random();
  for (let i = 0; i < count; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const lightSide = i % 2 === 0;
    form(c, [[a[0], a[1] - tall / 2], [b[0], b[1] - tall / 2], [b[0], b[1] + tall / 2], [a[0], a[1] + tall / 2]], dark ? (lightSide ? '#7a3a1c' : '#541f16') : lightSide ? '#fff0cc' : '#d9a066', fade(b[0], 0, mix(a[0], b[0], 0.3), 0, dark ? '#3a141a' : '#b8743c', 0.55));
    if (!dark) for (let k = 0; k < 3; k++) form(c, limb([[mix(a[0], b[0], 0.2), mix(a[1], b[1], 0.2) - 13 + k * 12], [mix(a[0], b[0], k === 2 ? 0.55 : 0.82), mix(a[1], b[1], k === 2 ? 0.55 : 0.82) - 13 + k * 12]], [1.7, 1.7], 3), 'rgba(122,58,28,.75)');
  }
}, 1.5);
export function letter(ctx, x, y, size, rot, kind, { dark = false, squash = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size / 100, (size / 100) * squash);
  ctx.drawImage(sheet(kind % SHEETS, dark), -100, -100, 200, 200);
  ctx.restore();
}
/** Letters of the river: [x, y, size, turn, kind], far ones first. depth 0 far … 1 near */
export const DRIFT = memo('a drift', () => {
  const random = prng(88);
  return Array.from({ length: 118 }, (_, i) => {
    const depth = (i / 118) ** 1.6;
    return { x: random() * 2300, y: 40 + random() * 1080, depth, size: mix(22, 104, depth), turn: random() * TAU, spin: (random() - 0.5) * 0.7, kind: Math.floor(random() * SHEETS) };
  });
});
/** A letter that opens: unfold 0..1, its lines begin to glow, write 0..1 */
export function openLetter(ctx, x, y, w, unfold, write, rot = 0) {
  scaled(ctx, x, y, w / 400, (c) => {
    halo(c, 0, 0, 420, P.g0, 0.55 * unfold, { grain: 0.4 });
    const tall = 128;
    const panels = [-1, 0, 1].map((k) => { // the upper and the lower third turn out of the middle one
      const turn = k === 0 ? 1 : mix(-0.92, 1, unfold);
      return { k, turn };
    });
    const face = (k, turn) => {
      const from = k * (tall / 2);
      const to = k * (tall / 2 + tall * turn);
      const skew = (1 - Math.abs(turn)) * 26;
      return k === 0 ? [[-200, -tall / 2], [200, -tall / 2], [200, tall / 2], [-200, tall / 2]] : [[-200, from], [200, from], [200 + skew, to], [-200 - skew, to]];
    };
    const order = unfold < 0.48 ? [1, 0, 2] : [0, 2, 1];
    for (const i of order) {
      const { k, turn } = panels[i];
      const back = turn < 0;
      form(c, face(k, turn), back ? '#d9a066' : '#fff3d4', k !== 0 && fade(0, k * (tall / 2 + tall * Math.abs(turn)), 0, k * tall * 0.4, back ? '#a8602c' : '#e8b878', 0.6 * (1 - Math.abs(turn)) + 0.25), k === 0 && fade(0, 64, 0, 20, '#e8b878', 0.35));
      if (back) { // still folded: only the address and a seal
        if (k > 0) {
          for (const [y0, long] of [[-26, 150], [0, 210], [26, 120]]) form(c, limb([[-150, y0], [-150 + long, y0]], [4, 4], 3), '#8a4a24');
          form(c, (q) => q.arc(130, 0, 26, 0, 7), '#8a3a14', fade(150, 20, 115, -20, '#c2702c', 0.9));
        }
        continue;
      }
      for (let line = 0; line < 3; line++) {
        const row = (k + 1) * 3 + line;
        const on = clamp(write * 9 - row);
        const y0 = k === 0 ? -34 + line * 34 : k * (tall / 2) + ((k > 0 ? 30 : -98) + line * 34) * turn * (k > 0 ? 1 : 1);
        const long = [330, 300, 344, 318, 280, 336, 310, 340, 190][row];
        form(c, limb([[-168, y0], [-168 + long, y0]], [4.2 * Math.max(0.3, turn), 4.2 * Math.max(0.3, turn)], 3), '#d99a55');
        if (on > 0) form(c, limb([[-168, y0], [-168 + Math.max(6, long * on), y0]], [5 * Math.max(0.3, turn), 5 * Math.max(0.3, turn)], 3), '#8a3a14');
      }
    }
  }, rot);
}

// ── 2.03 ──
export const FIELD = 560; // horizon
export function fieldNight(ctx, up = 1) {
  ctx.drawImage(memo('a field sky', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => clamp((y - EDGE) / 600), [[0, '#04101f'], [0.55, '#0a2c48'], [1, '#1b5a72']])), -EDGE, -EDGE);
  if (up > 0) form(ctx, (c) => blob(c, [[-80, FIELD + 30, 1], [-80, FIELD - 34], [300, FIELD - 62], [820, FIELD - 18], [1300, FIELD - 54], [1700, FIELD - 26], [2000, FIELD - 60, 1], [2000, FIELD + 30, 1]]), '#0a2844', fade(0, FIELD - 60, 0, FIELD, '#1b5a72', 0.6));
}
/** One stalk: a tube with blood, its foot in the ground. lit = in the light of the hoop */
const stalk = (lit) => art(`a stalk ${lit}`, 60, 330, (c) => {
  c.translate(30, 320);
  const glass = tubePts(0, 0, 40, 300);
  form(c, glass, lit ? '#3f8aa0' : '#123c58', fade(-20, 0, 6, 0, lit ? '#a8e6ee' : '#2a6a84', 0.6));
  form(c, tubePts(0, -5, 29, 236), lit ? '#f0a838' : '#6a3a24', fade(0, -240, 0, -90, lit ? '#fff0b0' : '#a8602c', 0.9), fade(15, 0, -3, 0, lit ? '#b8581c' : '#3a1c24', 0.8));
  form(c, limb([[-12, -290], [-12, -40]], [2, 2], 4), lit ? 'rgba(255,255,240,.7)' : 'rgba(140,200,220,.3)');
  form(c, (q) => q.roundRect(-24, -312, 48, 26, 5), lit ? '#8f6fc0' : '#2f2f6e', fade(-24, 0, 4, 0, lit ? '#d9c2f0' : '#4d5fb0', 0.7));
}, 1.4);
/** Rows of stalks from the horizon to the lens: [x, y, h, turn] */
const STALKS = memo('a stalks', () => {
  const random = prng(14);
  const list = [];
  for (let row = 0; row < 15; row++) {
    const near = (row / 14) ** 1.9;
    const y = FIELD + 14 + near * 640;
    const h = mix(26, 520, near);
    const step = h * 0.33 + 5;
    for (let x = -80 - random() * step; x < W + 90; x += step * (0.8 + 0.4 * random())) list.push({ x, y: y + random() * h * 0.05, h: h * (0.88 + 0.2 * random()), turn: random() * TAU, row });
  }
  return list;
});
/** Field of blood tubes like ripe wheat. sweep = x of the band of light that runs over it, wide = its half width, all 0..1 = everything is lit, down = px the field sinks */
export function tubeField(ctx, t, { sweep = -900, wide = 520, all = 0, down = 0, rise = 1 } = {}) {
  form(ctx, (c) => c.rect(-80, FIELD + down, W + 160, 800), '#0a2236', fade(0, FIELD + down + 260, 0, FIELD + down, '#3a4a4a', 0.5));
  for (const { x, y, h, turn, row } of STALKS) {
    const top = y + down * (0.6 + row * 0.06);
    if (top - h > H + 60) continue;
    const lit = Math.max(all, clamp(1.25 - Math.abs(x + (y - FIELD) * 0.25 - sweep) / wide));
    const sway = 0.035 * Math.sin(t * 1.3 + x * 0.006 + turn * 0.25) + 0.02 * lit * Math.sin(t * 3 + turn);
    ctx.save();
    ctx.translate(x, top);
    ctx.rotate(sway);
    const size = (h / 312) * rise;
    ctx.scale(size, size);
    ctx.drawImage(stalk(0), -30, -320, 60, 330);
    if (lit > 0.02) {
      ctx.globalAlpha *= lit;
      ctx.drawImage(stalk(1), -30, -320, 60, 330);
    }
    ctx.restore();
  }
}
/** Where the tops of some stalks are, for the letters that rise from them: 11 groups */
export const RISERS = memo('a risers', () => {
  const random = prng(52);
  return Array.from({ length: 132 }, (_, i) => {
    const near = random() ** 1.3;
    return { arm: i % 11, x: 60 + random() * 1800, y: FIELD + 10 + near * 300, size: mix(13, 40, near), turn: random() * TAU, kind: Math.floor(random() * SHEETS), late: random(), ox: (random() - 0.5) * 2, oy: (random() - 0.5) * 2 };
  });
});

// ── the hall ──
export const HALL_FLOOR = 850;
/** A round hall with pillars. The chandelier hangs in it, light 0..1 = how golden it has become */
export function lampHall(ctx, light = 0) {
  const [wide, high] = [W + 2 * EDGE, H + 2 * EDGE];
  const picture = (lit) => art(`a lamp hall ${lit}`, wide, high, (c) => {
    c.translate(EDGE, EDGE);
    const near = (x, y) => clamp(1.16 - Math.hypot((x - EDGE - 960) / 1180, (y - EDGE - 380) / 760));
    c.drawImage(memo(`a hall wall ${lit}`, () => plate(wide, high, (x, y) => near(x, y), lit ? [[0, '#1d1230'], [0.25, '#4a2430'], [0.5, '#96521f'], [0.75, '#d9923a'], [1, '#ffd982']] : [[0, '#04101f'], [0.5, '#08223a'], [1, '#0f3a55']], { grain: 0.26 })), -EDGE, -EDGE);
    // arches between the pillars
    for (const side of [-1, 1]) {
      for (let i = 4; i >= 0; i--) {
        const x = 960 + side * (210 + 185 * i * (1 + 0.09 * i));
        const w = 60 + 17 * i;
        const foot = 742 + 26 * i + 5 * i * i;
        const inner = side > 0 ? x - w / 2 : x + w / 2;
        const dark = lit ? '#3a1a2c' : '#061528';
        form(c, (q) => { const next = 210 + 185 * (i + 1) * (1 + 0.09 * (i + 1)); const xn = 960 + side * next; q.moveTo(x, foot); q.lineTo(x, 250 - 40 * i); q.quadraticCurveTo((x + xn) / 2, 60 - 60 * i, xn, 250 - 44 * i); q.lineTo(xn, foot + 30); q.closePath(); }, dark, fade(0, foot, 0, foot - 420, lit ? '#8a4a24' : '#0b2c46', 0.6));
        form(c, [[x - w / 2, foot], [x + w / 2, foot], [x + w / 2, -80], [x - w / 2, -80]], lit ? '#8f5a2c' : '#0d3049', fade(inner, 0, x + side * w * 0.2, 0, lit ? '#ffe3a0' : '#1b5a72', 0.9), fade(x + side * w * 0.5, 0, x, 0, lit ? '#3a1a2c' : '#04101f', 0.9));
        form(c, [[x - w * 0.72, foot + 12], [x + w * 0.72, foot + 12], [x + w * 0.6, foot - 22], [x - w * 0.6, foot - 22]], lit ? '#a86a30' : '#0f3a55', fade(inner, 0, x + side * w * 0.3, 0, lit ? '#ffe3a0' : '#1b5a72', 0.85));
      }
    }
    form(c, (q) => blob(q, [[-80, 1200, 1], [-80, 850], [400, 762], [960, 736], [1520, 762], [2000, 850, 1], [2000, 1200, 1]]), lit ? '#6a3524' : '#061a2e');
    c.save();
    c.beginPath();
    c.rect(-EDGE, 736, wide, 500);
    c.clip();
    halo(c, 960, 868, 1050, lit ? '#e0963a' : '#124a66', 0.95, { flat: 0.17, op: 'source-over', grain: 0.55 });
    if (lit) halo(c, 960, 862, 560, '#ffe39a', 0.95, { flat: 0.16, op: 'source-over', grain: 0.5 });
    c.restore();
  });
  ctx.drawImage(picture(0), -EDGE, -EDGE, wide, high);
  if (light <= 0) return;
  ctx.save();
  ctx.globalAlpha *= clamp(light);
  ctx.drawImage(picture(1), -EDGE, -EDGE, wide, high);
  ctx.restore();
}
