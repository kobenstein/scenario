// Why nobody talks about the math: the debate that never starts (1.08 to 1.10), the tub that runs dry (1.11), the hole in the speech (1.12), the gap on the wall (1.13, 1.14).
import { art, flatLook, form, H, halo, kf, lin, memo, mix, orb, orbIn, osc, P, personF, personS, plate, q4, rgba, s2, sh, type, W, words } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, dusk, placed, stamp, TONE } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const INK = '#2a2146';

// ── 1.08 to 1.10 · two lecterns, nobody there ──
const STAGE = { floor: 760, front: 846, left: 560, right: 1360 };
const stageArt = () => art('129 debate stage', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.42 * Math.exp(-((Math.hypot((x - 960) * 0.5, y - 640) / 330) ** 2)), [[0, '#080b2a'], [0.4, '#191f66'], [0.8, '#3f3a86'], [1, '#6a5494']], { grain: 0.28, seed: 171 }), 0, 0);
  for (let i = 0; i < 16; i++) { // the curtain at the back
    const x = i * 124 - 20;
    form(c, rect(x, -10, 124, 700), null, sh(x, 0, x + 60, 0, '#4b4f9e', 0.5), sh(x + 130, 0, x + 60, 0, '#0b0f38', 0.6));
  }
  form(c, [[-10, 690], [W + 10, 690], [W + 10, STAGE.front], [-10, STAGE.front]], '#6b4327', sh(960, STAGE.front + 20, 960, 700, '#c98a56', 0.8), sh(-40, 0, 420, 0, '#1a1238', 0.85), sh(W + 40, 0, W - 420, 0, '#1a1238', 0.85));
  form(c, rect(-10, STAGE.front, W + 20, 22), '#a86a42', sh(960, 0, 200, 0, '#ffd9a0', 0.7));
  form(c, rect(-10, STAGE.front + 22, W + 20, 300), '#0b0f38', sh(960, STAGE.front + 10, 960, STAGE.front + 90, '#33276a', 0.8));
}, 1);
const lecternArt = (c) => {
  const [base, lit, dark] = TONE.board;
  c.translate(260, 0);
  form(c, [[-150, 200], [150, 200], [178, 640], [-178, 640]], base, sh(-170, 200, 40, 330, lit, 0.9), sh(200, 660, 20, 420, dark, 0.85));
  form(c, [[-206, 130], [206, 130], [186, 208], [-186, 208]], base, sh(0, 118, 0, 176, '#f2c48a', 0.9), sh(0, 214, 0, 184, dark, 0.8));
  form(c, rect(-196, 632, 392, 26), dark, sh(-200, 0, 60, 0, base, 0.8));
  c.strokeStyle = '#0b0f38';
  c.lineCap = 'round';
  c.lineWidth = 7;
  for (const x of [-34, 34]) { c.beginPath(); c.moveTo(x, 142); c.quadraticCurveTo(x * 1.1, 70, x * 0.35, 40); c.stroke(); }
  for (const x of [-12, 12]) placed(c, x, 34, 1, x * 0.03, (q) => { form(q, (k) => k.roundRect(-13, -34, 26, 52, 13), '#232a6c', sh(-16, 0, 6, 0, '#aeb8f0', 0.9)); });
};
const coneArt = () => memo('129 stage cone', () => plate(620, 900, (x, y) => {
  const half = mix(46, 250, y / 860);
  const side = Math.abs(x - 310) / half;
  return side >= 1 ? 0 : 0.95 * (1 - side ** 3) * (1 - 0.72 * (y / 900));
}, [[0, '#ffcf86', 0], [0.5, '#ffd9a0', 0.24], [1, '#fff3cf', 0.6]], { grain: 0.36, seed: 7 }));
const PILE = { w: 330, sheet: 21, count: 26 };
/** Your arguments: a pile of paper higher than your head, tied with a string. Origin in the middle of its foot, units of the body. up = how many sheets are still on it */
const pileOfPaper = (c, t, up, lean) => {
  const random = chances(44, PILE.count);
  for (let i = 0; i < up; i++) {
    const y = -(i + 1) * PILE.sheet;
    const x = 16 * (random[i] - 0.5) + lean * (i / PILE.count) ** 1.6 * 60;
    form(c, [[x - PILE.w / 2, y], [x + PILE.w / 2, y - 3], [x + PILE.w / 2, y + PILE.sheet - 5], [x - PILE.w / 2, y + PILE.sheet - 2]], i % 3 ? '#e6d2aa' : '#cdb494', sh(x - PILE.w / 2 - 30, 0, x - 20, 0, '#8a6a7c', 0.75), sh(x + PILE.w / 2 + 20, 0, x + 40, 0, '#fff8e4', 0.9));
  }
};
const argument = (c) => {
  form(c, rect(-70, -92, 140, 184), TONE.paper[0], sh(-80, -90, 20, 10, TONE.paper[1], 0.95), sh(80, 100, 20, 10, TONE.paper[2], 0.7));
  c.fillStyle = rgba(INK, 0.45);
  for (let i = 0; i < 6; i++) c.fillRect(-50, -66 + i * 23, i % 3 === 2 ? 60 : 100, 8);
};
const WALK = { from: 180, to: 930, y: 806, h: 600 };
export function debateShot(ctx, t, s) {
  ctx.drawImage(stageArt(), 0, 0);
  const lit = [s.w('fair'), s.w('deserves')];
  const names = ['FAIR?', 'DESERVED?'];
  const stop = s.w('arguments') + 0.3;
  const walk = lin(s.a - 0.75, stop, t);
  const way = walk < 0.8 ? walk * 1.12 : 0.896 + 0.104 * Math.sin(((walk - 0.8) / 0.2) * Math.PI / 2);
  const x = mix(WALK.from, WALK.to, way);
  [STAGE.left, STAGE.right].forEach((px, i) => {
    const on = 0.34 + 0.66 * s2(lin(lit[i] - 0.25, lit[i] + 0.15, t));
    // the spots look for somebody until there is something to light
    const search = (1 - s2(lin(lit[i] - 0.6, lit[i], t))) * 0.16 * Math.sin(t * 1.5 + i * 2.4);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= on;
    ctx.translate(px, -90);
    ctx.rotate(search);
    ctx.drawImage(coneArt(), -310, 0);
    ctx.restore();
    const pool = px - 860 * Math.tan(search);
    form(ctx, (q) => q.ellipse(pool, STAGE.floor + 24, 260, 30, 0, 0, 7), rgba('#ffd9a0', 0.32 * on));
    form(ctx, [[px - 190, STAGE.floor + 16], [px + 190, STAGE.floor + 16], [px + (i ? 330 : 30), STAGE.front], [px - (i ? 30 : 330), STAGE.front]], rgba('#1a1238', 0.5)); // its shadow falls away from the middle
    placed(ctx, px, STAGE.floor + 16, 1.02, 0, (c) => stamp(c, 'debate lectern', 520, 670, lecternArt, -260, -658, 1, 1.5));
    const share = lin(lit[i] - 0.1, lit[i] + 0.1, t);
    if (share > 0) halo(ctx, px, 462, 280, P.g1, 0.5 * share);
    words(ctx, t, [{ w: names[i], t: lit[i] }], px, 490, { size: i ? 68 : 104, align: 'center', color: '#ffe9b0' });
  });
  // you come out with everything you want to say
  const turned = lin(lit[0] - 0.3, lit[0], t) - lin(lit[1] - 0.45, lit[1] - 0.1, t);
  const sway = osc(t, 1.1, 1, 1.6) + 0.9 * Math.sin(walk * 30) * (1 - lin(0.8, 1, walk));
  const body = { t, ph: (x - WALK.to) / (0.6 * WALK.h), amp: 1 - s2(lin(0.84, 1, walk)), arms: 'carry', lean: -0.35, nod: 0.15, turn: mix(1, -0.35, s2(turned)), l: 0.55, r: 1, shade: 0.8 };
  const left = PILE.count - lit.reduce((sum, when) => sum + Math.round(5 * lin(when - 0.55, when - 0.3, t)), 0);
  halo(ctx, x, 520, 420, P.amber, 0.26);
  ctx.save();
  ctx.transform(1, 0, 0.62, -0.12, x - 4, WALK.y - 10); // it falls towards us, like those of the lecterns
  ctx.globalAlpha *= 0.55;
  personS(ctx, 0, 0, WALK.h, { ...body, look: flatLook('#1a1238') });
  ctx.restore();
  personS(ctx, x, WALK.y, WALK.h, { ...body, load: (c, lx, ly, w, h) => { c.save(); c.translate(lx + 34, ly + h); pileOfPaper(c, t, left, sway); c.restore(); } });
  // one argument for each lectern flies over and lands on it with its word
  lit.forEach((when, i) => {
    const u = lin(when - 0.55, when, t);
    if (u <= 0) return;
    const goal = [i ? STAGE.right : STAGE.left, 172];
    const from = [WALK.to + 100, 250];
    const v = q4(u);
    placed(ctx, mix(from[0], goal[0], v), mix(from[1], goal[1], v) - 90 * Math.sin(Math.PI * v), mix(0.9, 1, v), (1 - v) * (i ? 1.4 : -1.4) + (i ? 0.04 : -0.05), (c) => { c.transform(1, 0, 0, mix(0.08, 1, lin(0, 0.3, u)) * mix(1, 0.6, v), 0, 0); argument(c); });
  });
  // the tiers are full, and dark: heads in front of us
  for (const [y, size, step, colour, seed] of [[1010, 330, 128, '#151b58', 0], [1100, 460, 176, '#0a0e34', 4]]) {
    for (let i = -1; i < W / step + 1; i++) {
      const n = ((i * 5 + seed) % 7 + 7) % 7;
      const bob = 5 * Math.max(0, Math.sin(t * 2.1 + i * 2.3 + seed));
      stamp(ctx, `tier ${n} ${colour}`, 300, 400, (c) => personF(c, 150, 1000 * 0.92 + 90, 920, { ...crowd(n * 3), look: flatLook(colour), back: 1 }), i * step + 24 * Math.sin(i * 2.9 + seed) - 150 * (size / 460) + osc(t, 9, i + seed, 1.3), y - 0.62 * size - bob, size / 460, 1);
    }
  }
}

// ── 1.11 · the tub ──
const TUB = { x: 960, top: 300, bottom: 742, left: 330, right: 1590 };
const inside = [[TUB.left, TUB.top, 1], [TUB.left + 16, 470], [TUB.left + 96, 676], [TUB.left + 260, TUB.bottom], [TUB.right - 260, TUB.bottom], [TUB.right - 96, 676], [TUB.right - 16, 470], [TUB.right, TUB.top, 1]];
const DRAIN = { x: 1250, w: 190 };
const curve = (q, points) => { q.moveTo(points[0][0], points[0][1]); for (let i = 1; i < points.length - 1; i++) { const [x, y] = points[i]; const [nx, ny] = points[i + 1]; if (i === points.length - 2) q.quadraticCurveTo(x, y, nx, ny); else q.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2); } };
const tubArt = () => art('129 tub', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.4 * Math.exp(-((Math.hypot((x - 900) * 0.7, y - 420) / 520) ** 2)), [[0, '#080b2a'], [0.4, '#171e64'], [1, '#3a3a8c']], { grain: 0.28, seed: 181 }), 0, 0);
  c.strokeStyle = rgba('#5a62b4', 0.35); // tiles
  c.lineWidth = 3;
  for (let x = 60; x < W; x += 150) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 900); c.stroke(); }
  for (let y = 0; y < 900; y += 150) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  form(c, rect(-10, 900, W + 20, 200), '#0d1144', sh(960, 890, 960, 980, '#3a3a8c', 0.7));
  for (const [x, side] of [[560, -1], [1040, 1]]) { // lion feet, from under the belly of the tub down to the floor
    form(c, (q) => q.ellipse(x + side * 12, 912, 96, 12, 0, 0, 7), rgba('#050822', 0.6));
    form(c, (q) => { q.moveTo(x - 58, 716); q.bezierCurveTo(x - 50 + side * 34, 800, x - 34 - side * 10, 840, x - 40 + side * 14, 908); q.lineTo(x + 40 + side * 14, 908); q.bezierCurveTo(x + 46 + side * 4, 850, x + 50 + side * 40, 800, x + 58, 716); q.closePath(); }, TONE.brass[0], sh(x - 70, 0, x + 10, 0, TONE.brass[1], 0.95), sh(x + 80, 0, x + 20, 0, TONE.brass[2], 0.9));
    form(c, (q) => { for (const d of [-26, 2, 30]) q.roundRect(x + d - 13 + side * 14, 886, 28, 24, 11); }, TONE.brass[1], sh(0, 916, 0, 892, TONE.brass[2], 0.9));
  }
  // the wall of the tub, cut
  form(c, (q) => { curve(q, inside.map(([x, y]) => [x + (x < 960 ? -46 : 46), y + (y > 700 ? 44 : 0)])); q.closePath(); }, TONE.enamel[0], sh(270, 300, 620, 520, '#ffffff', 0.9), sh(1660, 800, 1300, 560, TONE.enamel[2], 0.9));
  form(c, (q) => { q.roundRect(TUB.left - 92, TUB.top - 26, 150, 42, 20); q.roundRect(TUB.right - 58, TUB.top - 26, 150, 42, 20); }, TONE.enamel[1], sh(0, TUB.top + 24, 0, TUB.top - 6, TONE.enamel[2], 0.8));
  form(c, (q) => { curve(q, inside); q.closePath(); }, '#141a56', sh(960, 260, 960, 640, '#2b3486', 0.7));
  // the way out is as wide as a barrel
  const [x0, x1] = [DRAIN.x - DRAIN.w / 2, DRAIN.x + DRAIN.w / 2];
  form(c, rect(x0 - 24, TUB.bottom - 6, DRAIN.w + 48, 400), TONE.steel[0], sh(x0 - 40, 0, x0 + 30, 0, TONE.steel[1], 0.95), sh(x1 + 40, 0, x1 - 30, 0, TONE.steel[2], 0.95));
  form(c, rect(x0, TUB.bottom - 6, DRAIN.w, 406), '#141a56');
  // the tap, thin
  form(c, (q) => { q.rect(150, 96, 26, 260); q.rect(150, 96, 320, 26); q.rect(444, 96, 26, 74); }, TONE.brass[0], sh(0, 90, 0, 112, TONE.brass[1], 0.95), sh(180, 0, 160, 0, TONE.brass[2], 0.6));
  form(c, (q) => q.roundRect(286, 52, 74, 18, 9), TONE.brass[0], sh(0, 48, 0, 62, TONE.brass[1], 0.9));
  form(c, rect(316, 66, 14, 34), TONE.brass[2]);
}, 1);
const level = (t, s) => kf(t, [[s.a - 0.6, 372], [s.w('because'), 400], [s.w('went'), 470, s2], [s.b + 0.1, 640, s2]]);
export function tubShot(ctx, t, s) {
  ctx.drawImage(tubArt(), 0, 0);
  const y = level(t, s);
  const wild = 0.4 + 0.6 * lin(s.w('because'), s.w('out'), t);
  // gold in the tub, sucked down over the drain
  const surface = Array.from({ length: 71 }, (_, i) => {
    const x = mix(TUB.left - 40, TUB.right + 40, i / 70);
    const near = Math.exp(-(((x - DRAIN.x) / 92) ** 2));
    return [x, y + 5 * Math.sin(x * 0.012 - t * 2.1) + 3 * Math.sin(x * 0.027 + t * 3) + near * (620 - 0.5 * y) * 0.42 * wild];
  });
  ctx.save();
  ctx.beginPath();
  curve(ctx, inside);
  ctx.closePath();
  ctx.rect(DRAIN.x + DRAIN.w / 2, TUB.bottom - 60, -DRAIN.w, 460); // the same way round as the tub, or the overlap would be a hole
  ctx.clip();
  form(ctx, [...surface, [TUB.right + 40, 1100], [TUB.left - 40, 1100]], P.g3, sh(960, y - 20, 960, y + 170, P.g0, 0.9), sh(960, 860, 960, 560, P.g4, 0.8));
  // the gold turns as it goes down: only the near half of each ring is to be seen
  const dip = y + (620 - 0.5 * y) * 0.42 * wild; // the lowest point of the surface, over the drain
  for (let i = 0; i < 5; i++) {
    const v = (i / 5 + t * 0.6) % 1;
    const fy = mix(dip + 16, 780, v);
    const half = mix(196, 80, v ** 0.55) * (0.6 + 0.4 * wild);
    form(ctx, (q) => { q.ellipse(DRAIN.x, fy, half, half * 0.26, 0, 0.06, Math.PI - 0.06); q.ellipse(DRAIN.x, fy - 3, half, half * 0.26 - 15 * (1 - 0.4 * v), 0, Math.PI - 0.06, 0.06, true); q.closePath(); }, rgba(i % 2 ? '#fff0c0' : '#a8662f', 0.7 * Math.sin(Math.PI * v)));
  }
  // what goes down the pipe
  for (let i = 0; i < 12; i++) {
    const v = (i / 12 + t * 1.5) % 1;
    form(ctx, (q) => q.roundRect(DRAIN.x - 84 + ((i * 47) % 160), mix(700, 1100, v), 7, 74, 3), rgba(i % 2 ? '#fff0c0' : '#8a5422', 0.55));
  }
  ctx.restore();
  // drip, drip
  for (let n = 0; n < 2; n++) {
    const v = ((t + n * 0.62) % 1.24) / 1.24;
    const dy = 176 + (y - 176) * Math.max(0, (v - 0.32) / 0.68) ** 2;
    const grown = Math.min(1, v / 0.32);
    form(ctx, (q) => { q.moveTo(457, dy - 20 * grown); q.quadraticCurveTo(472, dy + 6, 457, dy + 14 * grown); q.quadraticCurveTo(442, dy + 6, 457, dy - 20 * grown); }, P.g2, orb(452, dy, 12, '#fff8e0', 0.9));
  }
  words(ctx, t, [{ w: 'IN', t: s.w('because') }], 520, 176, { size: 120, color: P.g1 });
  words(ctx, t, [{ w: 'OUT', t: s.w('went') }], 1530, 812, { size: 146, color: P.g1 });
  // you sit on the rim and look at it
  personS(ctx, 1632, 396, 336, { t, flip: true, sit: 1, nod: -0.55, l: 0.3, r: 1, front: 1 });
}
/** 1.10 → 1.11: gold rises over the stage, the whole stage sinks into it, and above it we already see where we are: in a tub. Then the camera goes back until the tub is in the picture. */
export function stageFloods(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const back = q4(lin(0.36, 1, u));
  const near = mix(1.72, 1, back);
  const [px, py] = [930, 520]; // the camera goes back from here
  ctx.save();
  ctx.translate(px * (1 - near), py * (1 - near));
  ctx.scale(near, near);
  after(ctx);
  ctx.restore();
  // the stage in front of it, like a piece of scenery that is let down
  const sinks = (H + 60) * s2(lin(0.1, 0.46, u)) ** 1.4;
  if (sinks < H) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, sinks, W, H - sinks);
    ctx.clip();
    ctx.translate(0, sinks);
    before(ctx);
    form(ctx, rect(0, 0, W, 26), rgba('#6b4327', lin(0, 0.1, u)), sh(0, -4, 0, 16, '#e2a263', 0.9 * lin(0, 0.1, u)));
    ctx.restore();
    // the gold rises in front of it, up to where it stands in the tub
    const level = mix(1130, py + (378 - py) * near, s2(lin(-0.02, 0.28, u)));
    const wave = (x) => 14 * Math.sin(x * 0.008 + t * 4) + 8 * Math.sin(x * 0.019 - t * 5);
    const line = Array.from({ length: 41 }, (_, i) => [mix(-20, W + 20, i / 40), level + wave(mix(-20, W + 20, i / 40))]);
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.38, 0.45, u));
    form(ctx, [...line, [W + 20, H + 20], [-20, H + 20]], P.g3, sh(960, level - 20, 960, level + 210, P.g0, 0.9), sh(960, H + 260, 960, H - 200, P.g4, 0.8));
    ctx.restore();
  }
  return undefined;
}

// ── 1.12 · the hole in the speech ──
const TALK = { x: 960, y: 540, w: 1010, h: 1010, rot: -0.02 };
const GAP = { x: 1080, y: 596, r: 176 };
export const HOLE_AT = [GAP.x, GAP.y];
const gapEdge = (r, seed) => chances(seed, 34).map((v, i) => { const a = (i / 34) * 6.283 - 2.356; return [GAP.x + Math.cos(a) * r * (0.88 + 0.2 * v), GAP.y + Math.sin(a) * r * (0.86 + 0.2 * v)]; });
export const holeOutline = gapEdge(GAP.r, 21);
/** The whirl of 1.11 lies in the middle of the hole */
export const holeRect = [GAP.x - DRAIN.x * 0.46, GAP.y - 620 * 0.46, W * 0.46];
/** You in the hole are you on the plank of 1.13: same size, same place */
export const wallRect = [GAP.x - 480, GAP.y - 237, 960];
const talkArt = () => art('129 speech', TALK.w, TALK.h, (c) => {
  form(c, rect(0, 0, TALK.w, TALK.h), '#e2c594', orb(TALK.w * 0.58, 560, 620, '#fff3cf', 0.95), sh(-30, 0, 130, 0, '#a87a62', 0.6), sh(TALK.w + 30, 0, TALK.w - 130, 0, '#a87a62', 0.6));
  type(c, 'A NEW IDEA', 96, 150, { size: 118, color: INK });
  c.fillStyle = rgba(INK, 0.42);
  const long = chances(17, 30);
  const row = (y, i, from = 96, most = 818) => c.fillRect(from, y, most * (0.72 + 0.28 * long[i]), 13);
  for (let i = 0; i < 5; i++) row(208 + i * 38, i);
  type(c, 'COST:', 96, 640, { size: 150, color: INK });
  for (let i = 0; i < 4; i++) row(850 + i * 38, i + 9);
}, 1.5);
const backLight = () => memo('129 speech room', () => plate(W, H, (x, y) => 0.08 + 0.75 * Math.exp(-((Math.hypot((x - 1010) * 0.8, y - 520) / 640) ** 2.4)), [[0, '#080b2a'], [0.3, '#2a2264'], [0.65, '#8a4a4c'], [1, '#e2933c']], { grain: 0.28, seed: 191 }));
export function speechShot(ctx, t, s) {
  ctx.drawImage(backLight(), 0, 0);
  halo(ctx, 1010, 500, 900, P.amber, 0.35);
  // the speaker stands behind the page: hair, shoulders, two hands
  const sway = osc(t, 4);
  ctx.save();
  ctx.translate(sway, osc(t, 3, 2));
  personF(ctx, 960, 2020, 2080, { ...crowd(2), look: flatLook('#110f36'), hair: 'short', arms: 'down' });
  grips(ctx, 'behind', t);
  placed(ctx, TALK.x, TALK.y + 26, 1, TALK.rot, (c) => c.drawImage(talkArt(), -TALK.w / 2, -TALK.h / 2, TALK.w, TALK.h));
  dusk(ctx, GAP.x - 60, GAP.y, 1150, 0.62);
  // the hole, and you behind it
  const shine = s2(lin(s.w('theory') - 0.2, s.w('theory') + 0.5, t));
  form(ctx, gapEdge(GAP.r * 1.13, 22), '#fff6da', sh(GAP.x + 180, GAP.y + 190, GAP.x - 30, GAP.y - 30, '#a87a62', 0.75));
  ctx.save();
  ctx.beginPath();
  holeOutline.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.clip();
  form(ctx, rect(GAP.x - 260, GAP.y - 260, 520, 520), '#0f1548', orb(GAP.x, GAP.y - 20, 250, '#3b4ea6', 0.9));
  halo(ctx, GAP.x, GAP.y, 200, P.amber, 0.3 + 0.35 * shine);
  form(ctx, rect(GAP.x - 260, GAP.y + 142, 520, 200), '#0b0f38', sh(GAP.x, GAP.y + 134, GAP.x, GAP.y + 200, '#4a4a94', 0.7));
  personF(ctx, GAP.x, GAP.y + 146, 262, { t, ...ON_THE_PLANK, nod: 0.1 + 0.2 * shine });
  form(ctx, holeOutline, null, orbIn(GAP.x, GAP.y, GAP.r * 1.06, '#05071d', 0.8));
  ctx.restore();
  tornPiece(ctx, t, s);
  grips(ctx, 'before', t);
  ctx.restore();
}
/** What was in the hole. It still hangs on by a corner, then it comes off, turns over and sails down: THE MATH */
function tornPiece(ctx, t, s) {
  const off = s.w('leave') - 0.12;
  const tug = 0.05 * Math.sin(t * 5.2) * (t < off ? 0.4 + lin(off - 1.4, off, t) : 0);
  const fall = lin(off, s.w('math') + 0.1, t);
  const land = q4(fall);
  const flip = Math.cos(Math.PI * s2(lin(0.1, 0.8, fall))); // 1 = its blank back, −1 = its printed face
  const late = Math.max(0, t - s.w('math'));
  const x = mix(GAP.x + 66, 742, land) + 34 * Math.sin(late * 1.7);
  const y = mix(GAP.y + 262, 806, land) - 70 * Math.sin(Math.PI * fall) + 10 * Math.sin(late * 3.4);
  const edge = gapEdge(GAP.r * 0.98, 21).map(([px, py]) => [(px - GAP.x) * mix(0.86, 1.3, land), (py - GAP.y) * mix(0.72, 0.62, land)]);
  const lift = 14 + 46 * Math.sin(Math.PI * Math.min(1, fall)) + 10 * land;
  const turn = mix(0.22, -0.05, land) + tug + 0.035 * Math.sin(late * 1.7);
  placed(ctx, x + lift, y + lift, 1, turn, (c) => { c.scale(Math.max(0.05, Math.abs(flip)), 1); form(c, edge, rgba('#3a2146', 0.34)); });
  placed(ctx, x, y, 1, turn, (c) => {
    c.scale(Math.max(0.05, Math.abs(flip)), 1);
    form(c, edge.map(([px, py]) => [px * 1.05, py * 1.06]), '#fffaea', sh(200, 160, -40, -40, '#b98f74', 0.6));
    form(c, edge, flip > 0 ? '#d9bd98' : '#f0dcb4', sh(-240, -120, 40, 40, '#fff8e4', 0.85), sh(230, 150, 40, 20, '#a87a62', 0.6));
    if (flip < 0) type(c, 'THE MATH', 0, 34, { size: 92, align: 'center', color: INK });
  });
}
/** The hands of the speaker. layer 'behind' = palm and fingers behind the page, 'before' = the thumbs on it */
function grips(ctx, layer, t) {
  for (const side of [-1, 1]) {
    const edge = TALK.x + side * (TALK.w / 2 - 4);
    const [x, y] = [edge + side * 4, 640 + osc(t, 3, side)];
    ctx.save();
    if (layer === 'before') { // the page is wide: of this hand only the thumb reaches round its edge
      ctx.beginPath();
      ctx.rect(edge - 98, 300, 196, 780);
      ctx.clip();
    }
    hand(ctx, x, y, 430, { look: crowd(2).look, side: side < 0 ? 'left' : 'right', pose: POSE.phone, yaw: 0, pitch: 0, roll: side * -50, l: side < 0 ? 0.1 : 0.9, r: side < 0 ? 0.9 : 0.1, shade: 0.9, only: layer, elbow: [x + side * 420, y + 640] });
    ctx.restore();
  }
}

// ── 1.13, 1.14 · a plank between two marks ──
const RISE = 1250; // px of the wall from nothing to the whole amount
const SCALE = 560; // x of the painted line
const YOU_X = 860;
const LOW = 0.4; // what a country can keep paying ends here
const HIGH = 0.66; // enough to live on begins here
const amountY = (share) => -share * RISE;
const WALL = { top: -1880, high: 2300, edge: 1770 };
/** How you stand on the plank, in the hole of 1.12 as well */
const ON_THE_PLANK = { l: 0.9, r: 0.9, turn: -0.3 };
const houseArt = () => art('129 house with a scale', W, WALL.high, (c) => {
  // the night beside the house, and the light of the good life that falls down the wall
  c.drawImage(plate(W, WALL.high, (x, y) => 0.1 + 0.16 * (y / WALL.high) + (x < WALL.edge ? 0.12 + 0.62 * Math.exp(-((Math.hypot((x - 300) * 0.55, (y - 860)) / 560) ** 2)) : 0), [[0, '#080b2a'], [0.3, '#1c2468'], [0.6, '#5b4a92'], [0.82, '#c0805c'], [1, '#f2c27a']], { grain: 0.3, seed: 211 }), 0, 0);
  c.translate(0, -WALL.top);
  form(c, rect(WALL.edge, WALL.top, 34, WALL.high), '#0d1244', sh(WALL.edge - 6, 0, WALL.edge + 30, 0, '#5a5fb0', 0.7));
  const random = chances(61, 90);
  c.strokeStyle = rgba('#10154a', 0.22); // the seams of the plaster
  c.lineWidth = 5;
  for (let y = WALL.top + 60; y < 200; y += 312) { c.beginPath(); c.moveTo(0, y); c.lineTo(WALL.edge, y); c.stroke(); }
  // the flats: up there somebody lives well, further down it is dark
  for (let row = 0; row < 6; row++) {
    const y = 40 - row * 312;
    const home = y - 210 < amountY(HIGH);
    for (const x of [-46, 172]) {
      form(c, rect(x - 14, y - 216, 178, 246), home ? '#8a5a54' : '#141a56', sh(x + 170, 0, x + 60, 0, '#2a2468', 0.6));
      form(c, rect(x, y - 202, 150, 206), home ? '#ffd27a' : '#1c2470', home ? orb(x + 75, y - 120, 150, '#fff3c8', 0.95) : sh(x, y - 210, x + 90, y - 60, '#3f4aa0', 0.7));
      if (home) { // curtains, a lamp, a plant on the sill
        form(c, [[x, y - 202], [x + 44, y - 202], [x + 22, y - 60], [x, y + 4]], '#d98a5c', sh(x, 0, x + 40, 0, '#ffe3b0', 0.7));
        form(c, [[x + 150, y - 202], [x + 106, y - 202], [x + 128, y - 60], [x + 150, y + 4]], '#b8683f', sh(x + 106, 0, x + 150, 0, '#ffe3b0', 0.4));
        if ((row + (x > 0)) % 2) { form(c, rect(x + 70, y - 202, 5, 50), '#8a4a3c'); form(c, [[x + 52, y - 126], [x + 62, y - 154], [x + 84, y - 154], [x + 94, y - 126]], '#8a4a3c'); } else { form(c, (q) => { for (const [dx, dy, r] of [[72, -44, 24], [90, -62, 20], [58, -66, 18]]) q.ellipse(x + dx, y + dy, r * 0.7, r * 1.2, dx * 0.1, 0, 7); }, '#5f7a4c'); form(c, rect(x + 56, y - 28, 40, 32), '#a85f34'); }
      } else for (let i = 0; i < 9; i++) form(c, rect(x + 6, y - 196 + i * 22, 138, 8), rgba('#0d1244', 0.75)); // shutters
      form(c, rect(x - 22, y + 4, 194, 18), home ? '#e2a263' : '#3a4296', sh(0, y + 26, 0, y + 8, '#2a2468', 0.7));
    }
  }
  // the street
  form(c, rect(0, 96, W, 400), '#0d1244', sh(300, 90, 700, 240, '#4a3f86', 0.6));
  form(c, rect(0, 86, W, 14), '#4b50a4');
  // the scale, painted on the plaster and a little worn
  form(c, rect(SCALE - 8, amountY(1) - 4, 16, RISE + 8), P.cream);
  for (let i = 0; i <= 25; i++) {
    const big = i % 5 === 0;
    form(c, rect(SCALE - (big ? 92 : 50), amountY(i / 25) - (big ? 5 : 3), big ? 92 : 50, big ? 10 : 6), P.cream);
  }
  for (let i = 0; i < 60; i++) form(c, rect(SCALE - 90 + 110 * random[i], amountY(random[(i * 7) % 90]) , 3 + 7 * random[i + 30], 4), rgba('#3a3280', 0.6));
}, 1);
/** A zone of the scale, painted along the whole wall. from → to in shares of the scale, share = how far the paint has come */
function zone(ctx, from, to, share, colour, light) {
  if (share <= 0) return;
  const [a, b] = [amountY(from), amountY(from) + (amountY(to) - amountY(from)) * share];
  const [top, bottom] = [Math.min(a, b), Math.max(a, b)];
  form(ctx, rect(SCALE + 8, top, WALL.edge - SCALE - 8, bottom - top), rgba(colour, 0.86), sh(SCALE - 100, 0, SCALE + 700, 0, light, 0.7));
  form(ctx, rect(SCALE - 4, a - 6, WALL.edge - SCALE + 4, 12), light);
}
/** Where we look: [x, y of the wall in the middle of the picture, enlargement] */
const lookAt = (t, s) => {
  const top = s.w('at all') + 0.3;
  const ride = s2(lin(s.w('So can') - 0.2, top, t));
  const settle = q4(lin(top + 0.35, s.w('live on') + 0.5, t));
  const closer = 0.1 * s2(lin(s.w('live on') + 0.5, s.b, t));
  return [mix(YOU_X, 960, ride), mix(mix(-130, amountY(1) - 10, ride), -630, settle), mix(1.72, 1, s2(lin(s.a - 0.2, top - 0.3, t))) + closer];
};
export function wallShot(ctx, t, s) {
  const live = s.w('live on');
  const pay = s.w('country');
  const top = s.w('at all') + 0.3;
  const [cx, cy, near] = lookAt(t, s);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(near, near);
  ctx.translate(-cx, -cy);
  ctx.drawImage(houseArt(), 0, WALL.top);
  // the question is written beside the way up, and the plank passes it
  const next = s.w('Is there');
  for (const [text, word, share, gone] of [['CAN IT', 'can it', 0.3, s.w('at all') + 0.1], ['BE DONE', 'done', 0.68, s.w('at all') - 0.12], ['AT ALL?', 'at all', 0.98, next + 0.1]]) {
    const stays = 1 - s2(lin(gone, gone + 0.25, t));
    if (stays <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= stays;
    words(ctx, t, [{ w: text, t: s.w(word) - 0.12 }], SCALE + 606, amountY(share) + 40, { size: 144, color: P.cream });
    ctx.restore();
  }
  zone(ctx, HIGH, 1.46, s2(lin(live - 0.35, live + 0.5, t)), '#d9a93e', '#ffe9b0');
  zone(ctx, LOW, -0.07, s2(lin(pay - 0.25, pay + 0.6, t)), '#4a62c4', '#b9c8ff');
  const x = 1080;
  words(ctx, t, [{ w: 'ENOUGH', t: live - 0.35 }, { w: 'TO', t: live - 0.1 }], x, amountY(HIGH) - 172, { size: 118, color: INK });
  words(ctx, t, [{ w: 'LIVE', t: live }, { w: 'ON', t: s.w('on') }], x, amountY(HIGH) - 52, { size: 118, color: INK });
  words(ctx, t, [{ w: 'WHAT', t: pay - 0.2 }, { w: 'A', t: pay - 0.1 }, { w: 'COUNTRY', t: pay }], x - 4, amountY(LOW) + 80, { size: 84, color: '#eef2ff' });
  words(ctx, t, [{ w: 'CAN', t: s.w('can keep') }, { w: 'KEEP', t: s.w('keep') }, { w: 'PAYING', t: s.w('paying') }], x - 4, amountY(LOW) + 160, { size: 84, color: '#eef2ff' });
  // the plank carries you up while you ask, then it finds no place between the two
  const share = kf(t, [[s.w('So can') - 0.25, 0], [top, 1, s2], [top + 0.4, 0.985, s2], [live + 0.35, 0.47, s2]]);
  const loose = s2(lin(live + 0.1, live + 0.7, t));
  const y = amountY(mix(share, 0.475 + 0.055 * Math.cos((t - live - 0.35) * 2.9), loose));
  const speed = lin(s.w('So can') - 0.25, top - 0.4, t) * (1 - lin(top - 0.3, top + 0.2, t));
  const tilt = 0.022 * Math.sin(t * 2.3) + 0.03 * loose * Math.sin((t - live) * 2.9);
  hangingPlank(ctx, YOU_X + 5 * Math.sin(t * 1.5), y, tilt, (c) => personF(c, 0, 4, 300, { t, ...ON_THE_PLANK, nod: mix(0.1 + 0.5 * speed, -0.1, loose), turn: mix(-0.3, 0.7 * Math.sin((t - live) * 1.6), loose), arms: 'down', lean: -160 * tilt }));
  ctx.restore();
}
/** A golden board on two threads, seen a little from above, its shadow on the wall behind it. Its left end is the hand of the scale. on(c) = who stands on it, origin in the middle of the board */
function hangingPlank(ctx, x, y, tilt, on) {
  const [base, lit, dark] = TONE.plank;
  const half = 218;
  placed(ctx, x + 46, y + 40, 1, tilt, (c) => { // the shadow on the wall
    c.globalAlpha *= 0.42;
    personF(c, 0, 4, 300, { ...ON_THE_PLANK, look: flatLook('#0a0d30') });
    form(c, rect(-half, 0, 2 * half, 44), '#0a0d30');
  });
  placed(ctx, x, y, 1, tilt, (c) => {
    c.strokeStyle = '#a8662f';
    c.lineWidth = 5;
    for (const dx of [-half + 34, half - 34]) { c.beginPath(); c.moveTo(dx, -8); c.lineTo(dx, -1700); c.stroke(); }
    c.strokeStyle = TONE.thread;
    c.lineWidth = 3;
    for (const dx of [-half + 33, half - 35]) { c.beginPath(); c.moveTo(dx, -8); c.lineTo(dx, -1700); c.stroke(); }
    form(c, [[-half + 14, -20], [half - 14, -20], [half, 14], [-half - 74, 14], [-half - 40, -2]], lit, sh(-half, -20, half, 20, base, 0.6));
    form(c, [[-half - 74, 14], [half, 14], [half, 44], [-half - 24, 44]], base, sh(0, 8, 0, 26, lit, 0.7), sh(0, 50, 0, 24, dark, 0.95));
    c.strokeStyle = rgba(dark, 0.5);
    c.lineWidth = 2.5;
    for (const dy of [24, 34]) { c.beginPath(); c.moveTo(-half - 20, dy); c.bezierCurveTo(-60, dy - 5, 80, dy + 5, half, dy); c.stroke(); }
    form(c, (q) => q.ellipse(4, 4, 62, 9, 0, 0, 7), rgba(dark, 0.55));
    on(c);
    for (const dx of [-half + 34, half - 34]) form(c, (q) => q.arc(dx, -6, 9, 0, 7), TONE.brass[1], sh(dx + 10, 6, dx - 2, -8, TONE.brass[2], 0.9));
  });
}
