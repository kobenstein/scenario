// Station B, the book of 3.05 to 3.13: a thick volume that lies on its side, seen from the open edge. A gap between its leaves is a place that is being read.
import { art, blob, clamp, form, halo, limb, memo, mix, mixHex, P, prng, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { box, faded } from './b_kit.mjs';
import { clip as goldClip } from './c_props.mjs';
import { body, fade, HAND_LINE, ribbon, rim } from './signs.mjs';

export const TOME = { w: 1440, h: 620 };
const LEAVES = 84;
const LIFT = 0.66; // share of a gap that pushes upwards, the rest goes down
const REACH = 95; // px over which the leaves above and below give way
const bump = (u) => (Math.abs(u) >= 1 ? 0 : (1 - u * u) ** 1.5);

/** The marks of the skin cell: [x, y] on the open edge, half width, how far it is open, or a weight. 'hand' and 'tree' are the pages that the story follows */
export const MARKS = [
  { id: 'hand', x: 470, y: 392, w: 250, open: 88 },
  { id: 'tree', x: 985, y: 226, w: 235, shut: true },
  { x: 250, y: 120, w: 150, open: 50 }, { x: 640, y: 132, w: 130, open: 40 }, { x: 1290, y: 108, w: 120, open: 46 },
  { x: 1180, y: 372, w: 170, open: 58 }, { x: 850, y: 512, w: 150, open: 46 }, { x: 1300, y: 516, w: 120, open: 40 }, { x: 170, y: 262, w: 110, open: 36 }, { x: 190, y: 530, w: 120, open: 40 },
  { x: 470, y: 232, w: 90, shut: true }, { x: 760, y: 338, w: 90, shut: true }, { x: 1120, y: 498, w: 90, shut: true }, { x: 1345, y: 268, w: 80, shut: true }, { x: 372, y: 540, w: 90, shut: true },
];
const texture = () => art('b tome leaves', TOME.w, TOME.h, (c) => {
  form(c, box(0, 0, TOME.w, TOME.h), '#f0dcb0', fade(0, 0, 420, 0, '#b98a7c', 0.6), fade(TOME.w, 0, TOME.w - 460, 0, '#8a5a7a', 0.75), fade(0, TOME.h, 0, TOME.h * 0.55, '#a8707c', 0.6));
  const random = prng(6);
  for (let i = 0; i < 700; i++) {
    const [x, y, w] = [random() * TOME.w, random() * TOME.h, 40 + random() * 240];
    form(c, box(x, y, w, 1.5), random() < 0.5 ? 'rgba(130,80,90,.2)' : 'rgba(255,250,224,.4)');
  }
}, 1.6);
const cover = () => art('b tome cover', TOME.w + 200, 300, (c) => { // the lid from above, with its edge
  c.translate(100, 40);
  const [w, back] = [TOME.w, 96];
  const lid = [[-50, back], [38, 0], [w - 38, 0], [w + 50, back]];
  form(c, (q) => blob(q, lid, { k: 0.06 }), '#3a49a0', fade(w, 0, w * 0.4, 0, '#1a1f5c', 0.8), fade(0, back, 300, 20, '#9a86d0', 0.55));
  const inset = (k) => lid.map(([x, y], i) => [x + (i < 2 ? 1 : -1) * k * 2.4, y + (i === 1 || i === 2 ? 1 : -1) * k * 0.45]);
  c.save();
  c.lineWidth = 3;
  c.strokeStyle = '#f0c060';
  for (const k of [22, 30]) { const p = inset(k); c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.closePath(); c.stroke(); }
  c.restore();
  board(c, back - 6);
}, 1.6);
/** The round back of the book: it joins both covers on the left. Without it the pile of leaves looks like a blind */
const spine = () => art('b tome spine', 220, TOME.h + 130, (c) => {
  c.translate(130, 60);
  const [y0, y1] = [-26, TOME.h + 28];
  const hull = (q) => { q.moveTo(34, y0); q.bezierCurveTo(-60, y0 - 4, -104, y0 + 40, -108, y0 + 150); q.lineTo(-108, y1 - 150); q.bezierCurveTo(-104, y1 - 40, -60, y1 + 2, 34, y1); q.lineTo(34, y1 - 32); q.bezierCurveTo(-14, y1 - 36, -34, y1 - 80, -36, y1 - 170); q.lineTo(-36, y0 + 170); q.bezierCurveTo(-34, y0 + 80, -14, y0 + 36, 34, y0 + 32); q.closePath(); };
  form(c, box(-40, 4, 44, TOME.h - 8), '#5a3050');
  for (let i = 0; i < 40; i++) form(c, box(-38, 8 + i * 15.2, 38, 7.6), '#e0b070', fade(-38, 0, 0, 0, '#5a2c50', 0.85)); // the band that is sewn to the leaves
  body(c, hull, '#2f3f9c', fade(-20, 0, -108, 0, '#8f88dc', 0.6), fade(-60, 0, 30, 0, '#161a58', 0.7), fade(0, y1, 0, y1 - 260, '#12154a', 0.7), rim(hull, '#b4aef4', 6, 0.7));
  for (const y of [70, 92, TOME.h - 92, TOME.h - 70]) form(c, box(-105, y, 68, 7), '#f0c060', fade(-37, 0, -80, 0, '#7a4448', 0.7)); // gold lines
}, 1.6);
/** The edge of a cover board: navy cloth, fittings of brass at its corners */
function board(c, y) {
  const w = TOME.w;
  const edge = (q) => q.roundRect(-52, y, w + 104, 32, 13);
  body(c, edge, '#2c3a90', fade(w + 40, 0, w * 0.4, 0, '#12154a', 0.85), fade(0, y + 34, 0, y + 6, '#141850', 0.6), rim(edge, '#a7a4f0', 5, 0.7));
  for (const x of [w - 44]) {
    const brass = (q) => q.roundRect(x, y - 3, 100, 38, 13);
    body(c, brass, '#e0a03c', fade(0, y + 36, 0, y, '#7a4448', 0.7), rim(brass, '#fff0b0', 5, 0.8));
  }
}

/**
 * tome(ctx, x, y, s, options): (x, y) = the middle of its foot on the floor, s = px per unit, it is TOME.w wide.
 * marks    list like MARKS, each with its own `now` (0 shut … 1 open as written), dx and dy (it has drifted), heavy 0..1 (its weight is there), clip 0..1 (its clip is there), light '#hex'
 * titleLit 0..1 = how much of the title is there · title 0..1 = „your DNA" in gold on the leaves · glow 0..1 = light it throws · tabs 0..1 = the two index tabs · read 0..1 = the ribbon hangs from the page of the hand · dusk 0..1 = the leaves lie in the dark, so that the open places shine
 */
export function tome(ctx, x, y, s, { t = 0, marks = [], title = 0, titleLit = 1, gleam = 0, glow = 0.6, shade = 1, tabs = 0, tabLit = {}, read = 0, dusk = 0, fine = true } = {}) {
  const [w, h] = [TOME.w, TOME.h];
  halo(ctx, x, y - (h * s) / 2, w * s * 0.75, '#c9803c', 0.5 * glow, { flat: 0.7, grain: 0.4 });
  scaled(ctx, x, y, s, (c) => {
    c.translate(-w / 2, -h - 26);
    form(c, (q) => q.ellipse(w / 2 + 40, h + 30, w * 0.6, 34, 0, 0, 7), `rgba(12,8,40,${0.5 * shade})`);
    c.drawImage(cover(), -100, -40 - 96 - 20, w + 200, 300);
    c.drawImage(art('b tome base', w + 200, 60, (q) => { q.translate(100, 6 - h + 4); board(q, h - 4); }, 1.6), -100, h - 10, w + 200, 60);
    c.drawImage(texture(), 0, 0, w, h);
    const live = marks.map((m) => ({ ...m, x: m.x + (m.dx ?? 0), y: m.y + (m.dy ?? 0), a: (m.open ?? 80) * (m.now ?? 0) })).filter((m) => m.a > 0.15);
    leaves(c, live, fine);
    form(c, box(0, 0, w, 60), null, fade(0, 0, 0, 34, '#6a3a5c', 0.75));
    form(c, box(0, 0, 200, h), null, fade(0, 0, 190, 0, '#5a2c58', 0.8)); // the leaves run into the back of the book
    if (title > 0) faded(c, titleLit, () => goldTitle(c, title, t));
    if (gleam > 0 && gleam < 1) halo(c, mix(60, w - 60, s2(gleam)), h * 0.55, 330, '#fff2c0', 0.95 * Math.sin(Math.PI * gleam), { grain: 0.3 });
    if (dusk > 0) form(c, box(0, 0, w, h), `rgba(44,20,92,${0.7 * dusk})`);
    c.drawImage(spine(), -130, -60, 220, h + 130);
    if (dusk > 0) for (const m of live) spill(c, m, dusk);
    for (const m of live) gap(c, m);
    if (tabs > 0) for (const id of ['hand', 'tree']) {
      const m = marks.find((one) => one.id === id);
      if (m) tab(c, id, m.x + (m.dx ?? 0), m.y + (m.dy ?? 0) + (1 - LIFT) * (m.open ?? 80) * (m.now ?? 0), tabs, tabLit[id] ?? 1);
    }
    if (read > 0) {
      const m = marks.find((one) => one.id === 'hand');
      const y0 = m.y + (1 - LIFT) * m.open * (m.now ?? 0) - 4;
      silk(c, m.x + 118, y0, read, t);
    }
    for (const m of marks) {
      const [mx, my] = [m.x + (m.dx ?? 0), m.y + (m.dy ?? 0)];
      const up = LIFT * (m.open ?? 80) * (m.now ?? 0);
      for (const place of m.clip > 0 ? (m.w > 160 ? [-0.34, 0.36] : [-0.34]) : []) faded(c, m.clip * 2.5, (q) => goldClip(q, mx + m.w * place, my - up * 0.71 - 24 - 60 * (1 - s2(m.clip)), 0.3, { rot: m.tilt ?? 0, lit: 1 }));
      if (m.heavy > 0) weight(c, mx + (m.wx ?? 0), my + (m.wy ?? 0), m.w > 200 ? 1.35 : 0.9, m.heavy, m.wr ?? 0);
    }
  });
}
const lineAt = (y, x, live) => {
  let d = 0;
  for (const m of live) {
    const u = (x - m.x) / m.w;
    if (u <= -1 || u >= 1) continue;
    const far = y - m.y;
    d += far < 0 ? -LIFT * m.a * bump(u) * Math.exp(far / REACH) : (1 - LIFT) * m.a * bump(u) * Math.exp(-far / REACH);
  }
  return y + d;
};
function leaves(ctx, live, fine) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, TOME.w, TOME.h);
  ctx.clip();
  const step = fine ? 24 : 48;
  for (const [odd, colour, wide] of [[0, 'rgba(122,70,84,.62)', 2.4], [1, 'rgba(255,250,226,.7)', 2]]) {
    ctx.beginPath();
    for (let i = 1; i < LEAVES; i++) {
      const y = (i / LEAVES) * TOME.h + odd * 2.6 + 1.6 * Math.sin(i * 2.3);
      for (let x = 0; x <= TOME.w; x += step) (x ? ctx.lineTo(x, lineAt(y, x, live)) : ctx.moveTo(x, lineAt(y, x, live)));
    }
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.stroke();
  }
  ctx.restore();
}
/** The light that falls out of an open place, down over the leaves */
function spill(ctx, m, dusk) {
  const power = clamp(m.a / 40) * dusk;
  const long = 130 + m.a * 2.2;
  const g = ctx.createLinearGradient(0, m.y, 0, m.y + long);
  g.addColorStop(0, m.light ?? '#ffd98a');
  g.addColorStop(1, `${m.light ?? '#ffd98a'}00`);
  ctx.save();
  ctx.globalAlpha *= 0.34 * power;
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[m.x - m.w * 0.9, m.y], [m.x + m.w * 0.9, m.y], [m.x + m.w * 1.25, m.y + long], [m.x - m.w * 1.25, m.y + long]], g);
  ctx.restore();
}
/** The open place: light between two leaves */
function gap(ctx, m) {
  const N = 26;
  const edge = (side) => Array.from({ length: N + 1 }, (_, i) => {
    const u = -1 + (2 * i) / N;
    return [m.x + u * m.w, m.y + side * (side < 0 ? LIFT : 1 - LIFT) * m.a * bump(u)];
  });
  const [up, down] = [edge(-1), edge(1)];
  const lens = [...up, ...down.toReversed()];
  const light = m.light ?? P.g1;
  halo(ctx, m.x, m.y, m.w * 1.35, m.glow ?? P.amber, 0.75 * clamp(m.a / 40), { flat: 0.62, grain: 0.35 });
  form(ctx, lens, light, fade(0, m.y - LIFT * m.a, 0, m.y, m.deep ?? '#e08a2c', 0.85));
  for (let i = 1; i < 4; i++) { // leaves inside
    const v = i / 4;
    form(ctx, limb(up.map(([x, y], k) => [mix(x, m.x, 0.08), mix(y, down[k][1], v * 0.8)]), up.map(() => 1.1), 30), m.deep ?? '#d98a34');
  }
  // the page that lies open
  const page = down.map(([x, y], k) => [x, mix(y, up[k][1], 0.3)]);
  form(ctx, [...page, ...down.toReversed()], '#fffbe6');
  form(ctx, limb(up, up.map(() => 2.2 * clamp(m.a / 14)), 30), '#fff3c8');
}
function goldTitle(ctx, u, t) {
  const [x, y] = [TOME.w / 2, TOME.h * 0.66];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, TOME.w * u, TOME.h);
  ctx.clip();
  const style = { size: 330, align: 'center' };
  type(ctx, 'your DNA', x + 4, y + 6, { ...style, color: '#6a3a44' });
  type(ctx, 'your DNA', x, y, { ...style, color: '#d9922c' });
  type(ctx, 'your DNA', x - 3, y - 4, { ...style, color: '#ffd36a' });
  ctx.restore();
  const shine = 0.5 + 0.5 * Math.sin(t * 1.6);
  halo(ctx, mix(300, 1140, shine), TOME.h * 0.55, 240, P.g1, 0.35 * u, { grain: 0.3 });
}
/** The two index tabs: a hand and a nerve like a tree */
export function tab(ctx, id, x, y, u, lit = 1) {
  const step = Math.round(lit * 8) / 8;
  const [px, py] = [x + (id === 'hand' ? -30 : 0), y];
  ctx.save();
  ctx.translate(px, py - 2);
  ctx.scale(1, s2(u));
  if (lit > 0.3) halo(ctx, 0, 40, 110, id === 'hand' ? P.amber : '#a86ae0', 0.5 * lit);
  ctx.drawImage(art(`b tab ${id} ${step}`, 104, 100, (c) => {
    c.translate(52, 4);
    const shape = (q) => { q.moveTo(-46, 0); q.lineTo(46, 0); q.lineTo(46, 64); q.arc(30, 64, 16, 0, Math.PI / 2); q.lineTo(-30, 80); q.arc(-30, 64, 16, Math.PI / 2, Math.PI); q.closePath(); };
    const tone = id === 'hand' ? mixHex('#5a4a74', '#e8a030', step) : mixHex('#4a3a7c', '#a878e8', step);
    body(c, shape, tone, fade(0, 0, 0, 40, '#3a2050', 0.5), rim(shape, mixHex('#8a7aa8', id === 'hand' ? '#fff0b8' : '#efdcff', step), 5, 0.8));
    icon(c, id, 0, 42, 62, mixHex('#a89ac0', '#2a1648', step));
  }, 3), -52, -4, 104, 100);
  ctx.restore();
}
/** Hand or tree as a drawing, (x, y) = middle, h = height */
export function icon(ctx, id, x, y, h, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (id === 'hand') {
    ctx.translate(0, h * 0.46);
    ctx.scale(h / 100, h / 100);
    ctx.beginPath();
    handPath(ctx);
    ctx.fill();
  } else for (const [line, r] of TREE()) form(ctx, limb(line.map(([a, b]) => [a * h, b * h]), r.map((v) => v * h), 16), colour);
  ctx.restore();
}
export const handPath = (c) => blob(c, HAND_LINE, { k: 0.5 });
/** A nerve cell like a tree: branches as [points, radii] in shares of its height, foot at (0, .5) */
export const TREE = () => memo('b nerve tree', () => {
  const random = prng(17);
  const all = [];
  const grow = (x, y, a, long, r, depth) => {
    const mid = [x + Math.cos(a + (random() - 0.5) * 0.5) * long * 0.5, y + Math.sin(a + (random() - 0.5) * 0.5) * long * 0.5];
    const end = [x + Math.cos(a) * long, y + Math.sin(a) * long];
    all.push([[[x, y], mid, end], [r, r * 0.8, r * 0.6]]);
    if (depth === 0) return;
    for (const turn of depth > 2 ? [-0.62, 0.05, 0.6] : [-0.5, 0.45]) grow(...end, a + turn + (random() - 0.5) * 0.3, long * (0.66 + random() * 0.12), r * 0.6, depth - 1);
  };
  grow(0, 0.5, -Math.PI / 2, 0.36, 0.036, 4);
  return all;
});
export { TREE as nerveTree };
/** The black iron weight, (x, y) = a little above its foot, there 0..1 = it has come down */
export function weight(ctx, x, y, size, there = 1, rot = 0) {
  const u = s2(there);
  ctx.save();
  ctx.translate(x, y - 30 * (1 - u));
  ctx.rotate(rot);
  ctx.scale(size, size);
  ctx.globalAlpha *= clamp(there * 4);
  ctx.drawImage(art('b weight', 120, 120, (c) => {
    c.translate(60, 84);
    form(c, (q) => { q.arc(0, -56, 17, 0, 7); q.closePath(); q.moveTo(0 + 9, -56); q.arc(0, -56, 9, 2 * Math.PI, 0, true); q.closePath(); }, '#3a3568', fade(14, -44, -8, -66, '#0e0c2c', 0.6));
    const iron = (q) => blob(q, [[-44, 14, 1], [-32, -36], [-14, -42], [14, -42], [32, -36], [44, 14, 1]], { k: 0.3 });
    body(c, iron, '#1c1a44', fade(40, 14, -10, -30, '#08061e', 0.9), rim(iron, '#7a78b8', 7, 0.8));
    form(c, (q) => q.roundRect(-50, 10, 100, 12, 4), '#0e0c2c');
  }, 3), -60, -84, 120, 120);
  ctx.restore();
}
/** The reading ribbon out of the page of the hand, u 0..1 = how much of it hangs out */
export function silk(ctx, x, y, u, t) {
  const long = 40 + 190 * u;
  const line = Array.from({ length: 8 }, (_, i) => { const v = i / 7; return [x + 9 * v * Math.sin(t * 1.3 + v * 4), y + v * long]; });
  ribbon(ctx, line, 26, { lit: 1 });
}
