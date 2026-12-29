// Station B, 3.05 to 3.13: the places of the big book: the hall of the nucleus and the worlds of two cells.
import { art, blob, clamp, form, H, halo, lin, limb, memo, mix, osc, P, prng, q4, s2, type, W } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, ground, HOME, near, shot, through } from './b_kit.mjs';
import { body, fade, ribbon, rim, you } from './signs.mjs';
import { icon, MARKS, nerveTree, TOME, tome, weight } from './b_tome.mjs';

export const FLOOR = 872;
export const BIG = { x: 960, y: 860 }; // foot of the book in the hall, 1 px per unit
/** A place of the open edge as a point of the hall */
export const onTome = (x, y) => [BIG.x - TOME.w / 2 + x, BIG.y - 26 - TOME.h + y];
const PORES = () => memo('b hall pores', () => {
  const random = prng(27);
  return Array.from({ length: 34 }, () => ({ x: random() * 2500 - 290, y: random() * 900 - 120, r: 26 + random() * 60, seed: random() * 9 }));
});
/** The hall of the nucleus. It lies far behind, so it follows the camera only a little */
export function nucleus(ctx, t, cam) {
  const far = { s: cam.s ** 0.3, x: 0, y: 0 };
  const [cx, cy] = through(cam, [960, 500]);
  far.x = 960 + (cx - 960) * 0.25 - far.s * 960;
  far.y = 540 + (cy - 540) * 0.25 - far.s * 540;
  ground(ctx, 'b nucleus', (x, y) => clamp(0.2 + 0.62 * near(x, y, 960, 420, 720) + 0.12 * Math.sin(x / 300) * Math.sin(y / 240)), [[0, '#2c1c66'], [0.35, '#54328c'], [0.65, '#8a58b0'], [1, '#d796c0']], { grain: 0.3 });
  shot(ctx, far, (c) => {
    for (const { x, y, r, seed } of PORES()) c.drawImage(art('b hall pore', 200, 200, (q) => {
      const ringOf = (p) => { p.arc(100, 100, 82, 0, 7); p.closePath(); p.moveTo(100 + 50, 100); p.arc(100, 100, 50, 2 * Math.PI, 0, true); p.closePath(); };
      form(q, ringOf, '#7a4ca4', fade(170, 180, 50, 40, '#3c2478', 0.8), fade(20, 20, 110, 110, '#e6a8d0', 0.65));
      form(q, (p) => p.arc(100, 100, 50, 0, 7), 'rgba(255,200,190,.28)');
    }), x + osc(t, 6, seed) - r, y + osc(t, 6, seed + 3) - r, 2 * r, 2 * r);
    for (let i = 0; i < 3; i++) form(c, limb(Array.from({ length: 14 }, (_, k) => [-260 + k * 190, 160 + i * 200 + 70 * Math.sin(k * 0.8 + i * 2 + 0.12 * t)]), Array(14).fill(9 + i * 3), 90), 'rgba(236,170,214,.2)');
  });
  shot(ctx, cam, (c) => {
    form(c, box(-1400, FLOOR - 26, 4800, 1500), '#4a2f80', fade(0, FLOOR - 26, 0, FLOOR + 130, '#a06ab0', 0.65), fade(0, FLOOR + 520, 0, FLOOR + 60, '#241656', 0.9));
  });
}

/**
 * The book in the hall. cam · marks as for tome() · title, read, tabs, tabLit as there · light = { x, a }: a bar of daylight that wanders over it (x in px of the hall)
 * lost 0..1 = the ribbon has slipped out and falls before your feet · sign 0..1 · drop = [x, y, turn] of the weight that falls · bridge 0..1 = the leaf of the tree hangs open like a drawbridge
 * who = { x, y, on } you: on = seconds that you climb, push 0..1 = you press upwards · book, ladder = false: without them
 */
export function hall(ctx, t, { cam, marks = [], title = 0, titleLit = 1, read = 1, tabs = 1, tabLit, light = null, lost = 0, sign = 0, dropped = null, bridge = 0, who = null, ladder = true, glow = 0.7, book = true, dusk = 0 }) {
  nucleus(ctx, t, cam);
  shot(ctx, cam, (c) => {
    if (book) tome(c, BIG.x, BIG.y, 1, { t, marks, title, titleLit, tabs, tabLit, read: lost > 0 ? 0 : read, glow, dusk });
    if (light) for (const { x, a } of light) {
      const [left, top] = onTome(0, 0);
      c.save();
      c.globalCompositeOperation = 'overlay'; // what is dark stays dark: with screen the iron weights looked like glass
      for (const w of [620, 460, 300]) {
        c.save();
        clipTo(c, box(left - 46, top - 24, TOME.w + 92, TOME.h + 50));
        form(c, [[x - w / 2 + 120, top - 30], [x + w / 2 + 120, top - 30], [x + w / 2 - 120, BIG.y], [x - w / 2 - 120, BIG.y]], `rgba(255,226,186,${0.3 * a})`);
        c.restore();
        form(c, [[x - w / 2 - 120, BIG.y], [x + w / 2 - 120, BIG.y], [x + w / 2 - 260, BIG.y + 260], [x - w / 2 - 300, BIG.y + 260]], `rgba(255,226,186,${0.22 * a})`);
      }
      c.restore();
    }
    if (bridge > 0) drawbridge(c, bridge, marks.find((m) => m.id === 'tree'));
    if (dropped) weight(c, dropped[0], dropped[1], 1.35, 1, dropped[2]);
    if (who && ladder) ladderAt(c);
    if (lost > 0) fallingRibbon(c, t, lost);
    if (who) you(c, who.x, who.y, 104, { t, age: 60, yaw: who.yaw ?? 1.7, stoop: 0.12, nod: who.nod ?? 0.7, arms: who.push > 0 ? 'up' : who.climb ? 'reach' : 'down', raise: who.push ?? 0.5, ph: who.ph ?? 0, amp: who.amp ?? 0, l: 1, r: 0.6, top: 0.8 });
  });
  if (sign > 0) chemicalSign(ctx, t, sign); // it hangs from the upper edge of the page, whatever the camera does
}
export const LADDER = { x: 742, top: 672 };
function ladderAt(ctx) {
  ctx.drawImage(art('b ladder', 110, 230, (c) => {
    for (let i = 0; i < 7; i++) form(c, box(24, 26 + i * 29, 52, 6), '#e8b870');
    for (const x of [16, 78]) form(c, [[x + 4, 4], [x + 12, 4], [x + 14, 214], [x + 2, 214]], '#c9843c', fade(x + 14, 0, x, 0, '#5a2f4c', 0.6));
  }, 3), LADDER.x - 55, LADDER.top - 8, 110, 230);
}
function chemicalSign(ctx, t, u) {
  const [x, y] = [1410, 58];
  ctx.save();
  ctx.translate(x, y - 130 * (1 - q4(u)));
  ctx.rotate(0.02 * Math.sin(t * 1.3));
  const plate = (c) => c.roundRect(0, 0, 430, 74, 12);
  for (const px of [40, 390]) form(ctx, box(px, -220, 4, 224), '#e8b45c');
  body(ctx, plate, '#2a1a5c', rim(plate, '#f0c060', 7, 0.9));
  type(ctx, 'CHEMICAL MARKS', 215, 49, { size: 32, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.cream });
  ctx.restore();
}
/** The leaf with the tree comes down like a drawbridge */
function drawbridge(ctx, u, m) {
  const [x, y] = onTome(m.x + (m.dx ?? 0), m.y + (m.dy ?? 0));
  const down = u < 1 ? u : 1;
  const [w, long] = [170, 250];
  const angle = mix(-0.04, 1.2, down); // from level, where we only see its edge, to hanging
  const reach = Math.sin(angle) * long;
  const wide = 1 + 0.34 * Math.cos(angle);
  const far = [[x - w * wide, y + reach + 10], [x + w * wide, y + reach + 10]];
  const leaf = [[x - w, y + 10], [x + w, y + 10], far[1], far[0]];
  halo(ctx, x, y + reach * 0.6, 420, '#a870e8', 0.75 * s2(lin(0, 0.4, u)), { grain: 0.35 });
  for (const s of [-1, 1]) form(ctx, limb([[x + s * w * 0.96, y - 46], [x + s * w * wide * 0.97, y + reach + 4]], [3, 3], 6), '#f0c060'); // the chains
  form(ctx, leaf, '#efe0ff', fade(0, y, 0, y + reach, '#b48ae0', 0.55), fade(x + w, 0, x, 0, '#8a5cc0', 0.35));
  if (Math.abs(reach) > 60) {
    ctx.save();
    clipTo(ctx, leaf);
    ctx.translate(x, y + 10 + reach / 2);
    ctx.scale(wide, reach / 250);
    icon(ctx, 'tree', 0, 8, 214, '#5a2f9c');
    ctx.restore();
  }
  form(ctx, [far[0], far[1], [far[1][0], far[1][1] + 7], [far[0][0], far[0][1] + 7]], '#fff6ff');
}
/** The ribbon slips out of the page and falls long */
export const LAID = [[640, 906], [700, 924], [772, 908], [836, 926], [902, 906], [958, 922], [1010, 900]];
function fallingRibbon(ctx, t, u) {
  const [hx, hy] = onTome(588, 388);
  const land = s2(lin(0.45, 1, u));
  const fall = lin(0, 0.62, u) ** 2;
  const line = LAID.map(([x, y], i) => {
    const v = i / (LAID.length - 1);
    const air = [hx + mix(9 * v * Math.sin(t * 1.3 + v * 4), 30 * Math.sin(v * 5 + t * 3), s2(lin(0, 0.4, u))), Math.min(hy + v * 230 + fall * 400, 916 + 6 * Math.sin(v * 9))];
    return [mix(air[0], x, land), mix(air[1], y, land ** 2)];
  });
  ribbon(ctx, line, 26, { lit: 1 });
}

// ── 3.06, 3.07 · two cells, two worlds ──
export const PAIR = [{ x: 492, y: 868, s: 0.53 }, { x: 1454, y: 868, s: 0.53 }];
const NERVE_MARKS = MARKS.map((m) => (m.id === 'tree' ? { ...m, shut: false, open: 150, w: 300, light: '#f4e6ff', deep: '#9a5ce0', glow: '#a060f0' } : m.id === 'hand' ? { ...m, shut: true } : { ...m, x: 1440 - m.x, w: m.w * 0.8, open: (m.open ?? 0) * 0.8, light: '#efe0ff', deep: '#9a6ad8', glow: '#8a5ad0' }));
const SKIN_MARKS = MARKS.map((m) => (m.id === 'hand' ? { ...m, open: 150, w: 300 } : m));
export const skinMarks = SKIN_MARKS;
/** edge = [left, right] of the two worlds, places as in PAIR · open = [nerve, skin] 0..1 · label, title 0..1 · apart 0..1 = the left book has its own light and shadow · cam */
export function twoWorlds(ctx, t, { edge = [0, W], places = PAIR, open = [0, 0], label = 1, title = 0, titleLit = 1, same = 0, apart = 1, cam = HOME }) {
  shot(ctx, cam, (c) => worldsAt(c, t, edge, places, open, label, title, titleLit, apart, same));
}
function worldsAt(ctx, t, edge, places, open, label, title, titleLit, apart, same = 0) {
  for (const [side, from, to] of [[0, edge[0], W / 2], [1, W / 2, edge[1]]]) {
    if (to - from < 1) continue;
    ctx.save();
    clipTo(ctx, box(from, -60, to - from, H + 120));
    (side ? skinWorld : nerveWorld)(ctx, t, open[side]);
    if (label > 0) {
      const [x, half] = [side ? 1442 : 478, side ? 172 : 190];
      const plate = (c) => c.roundRect(x - half, 58, 2 * half, 74, 12);
      faded(ctx, label, (c) => {
        for (const px of [x - half + 40, x + half - 44]) form(c, box(px, -80, 4, 142), '#e8b45c');
        body(c, plate, side ? '#5a2454' : '#1c1a5c', rim(plate, '#f0c060', 7, 0.9));
        type(c, side ? 'SKIN CELL' : 'NERVE CELL', x, 107, { size: 34, font: 'sans', weight: 700, sp: 7, align: 'center', color: P.cream });
      });
    }
    ctx.restore();
  }
  places.forEach(({ x, y, s }, side) => {
    const now = open[side];
    const marks = (side ? SKIN_MARKS : NERVE_MARKS).map((m, i) => ({ ...m, now: m.shut ? 0 : s2(lin(m.id ? 0 : 0.25 + 0.05 * (i % 9), m.id ? 0.5 : 0.6 + 0.05 * (i % 9), now)) }));
    ctx.save();
    if (places === PAIR) clipTo(ctx, box(side ? W / 2 : -100, -60, W / 2 + 100, H + 120));
    tome(ctx, x, y, s, { t, marks, title, titleLit, tabs: s2(lin(0, 0.3, now)), read: side ? 0.7 * s2(lin(0.3, 0.8, now)) : 0, tabLit: side ? { hand: 1, tree: 0.15 } : { hand: 0.15, tree: 1 }, glow: side ? 0.7 : 0.7 * apart, gleam: same, shade: side ? 1 : apart, fine: false });
    ctx.restore();
  });
  if (edge[1] - edge[0] > 20) form(ctx, box(W / 2 - 3, -20, 6, H + 40), '#f6d9a0');
}
function nerveWorld(ctx, t, on) {
  ctx.drawImage(art('b nerve world', W / 2 + 40, H + 80, (c) => {
    c.translate(20, 40);
    form(c, box(-20, -40, W / 2 + 40, H + 80), '#1c2566', fade(0, 1000, 0, 100, '#4a3a94', 0.7), fade(960, 0, 300, 300, '#6a4ab0', 0.4));
    const random = prng(8);
    for (let i = 0; i < 90; i++) form(c, (q) => q.arc(random() * 960, random() * 620, 1 + random() * 2.4, 0, 7), 'rgba(240,220,255,.75)');
    c.save();
    c.translate(200, 420);
    icon(c, 'tree', 640, 170, 520, '#2f3480');
    c.restore();
    form(c, (q) => { blob(q, [[-20, 810], [240, 770], [520, 800], [980, 760]], { close: false }); q.lineTo(980, 1130); q.lineTo(-20, 1130); q.closePath(); }, '#1a1f58', fade(0, 760, 0, 900, '#6a58b8', 0.6));
    // the nerve cell stands there like an old tree
    c.save();
    c.translate(478, 440);
    icon(c, 'tree', 0, 0, 760, '#8a6ae0');
    icon(c, 'tree', -5, -3, 756, '#b99af4');
    c.restore();
  }, 1.2), -20, -40, W / 2 + 40, H + 80);
  nerveTree().forEach(([line], i) => { // signals run up through the branches
    const u = (t * 1.1 + i * 0.37) % 1.6;
    if (u > 1 || i % 2) return;
    const k = u * 2;
    const [a, b] = [line[Math.floor(Math.min(k, 1.99))], line[Math.floor(Math.min(k, 1.99)) + 1]];
    const v = k % 1;
    halo(ctx, 478 + 760 * mix(a[0], b[0], v), 440 + 760 * mix(a[1], b[1], v), 26 + 12 * on, '#e8c8ff', 0.85 * s2(clamp(6 * Math.min(u, 1 - u))), { grain: 0.2 });
  });
}
const COBBLES = () => memo('b cobbles', () => {
  const random = prng(19);
  const all = [];
  for (let row = 0; row < 11; row++) {
    const v = row / 10;
    const size = mix(76, 176, v);
    let x = 930 - random() * 60;
    while (x < 1960) {
      const w = size * (0.85 + random() * 0.4);
      all.push({ x: x + w / 2, y: -10 + 1090 * (0.35 * v + 0.65 * v ** 1.5), w, h: size * 0.86, i: all.length, seed: random() * 9 });
      x += w * 1.02;
    }
  }
  return all;
});
function skinWorld(ctx, t, on) {
  form(ctx, box(W / 2, -40, W / 2 + 40, H + 80), '#c07a74');
  for (const { x, y, w, h, i, seed } of COBBLES()) {
    const kind = i % 4;
    ctx.drawImage(art(`b cobble ${kind}`, 240, 200, (c) => {
      c.translate(120, 100);
      const random = prng(50 + kind);
      const path = Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 2 * Math.PI; const r = 0.92 + 0.13 * random(); return [Math.cos(a) * 104 * r, Math.sin(a) * 84 * r]; });
      body(c, (q) => blob(q, path), ['#f6c8a0', '#f2b896', '#fad6ac', '#eeb0a0'][kind], fade(90, 90, -10, -10, '#b8706c', 0.6), rim((q) => blob(q, path), '#fff0d0', 14, 0.7));
      form(c, (q) => q.ellipse(6, 6, 34, 27, 0, 0, 7), '#d8807c', fade(30, 30, -10, -16, '#ffd0a8', 0.7));
    }, 1.4), x - w * 0.56 + osc(t, 1.5, seed), y - h * 0.56 + osc(t, 1.5, seed + 3), w * 1.13, h * 1.13);
  }
  halo(ctx, 1800, 60, 900, '#fff0b8', 0.55 + 0.1 * on, { grain: 0.25 });
}
