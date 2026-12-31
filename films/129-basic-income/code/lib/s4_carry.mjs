// The one who still has a job (4.26 to 4.28), and the payment that shrinks until it fits (4.29, 4.30).
import { art, blob, canvas, form, halo, lin, mix, orb, osc, P, personF, personS, personT, rgba, s2, sh, STRIDE, trace, type, words } from '../../../../bausatz/index.mjs';
import { between, chances, crowd, placed, stamp, WHO } from './signs.mjs';
import { along } from './s3b_parts.mjs';
import { above, flatOn, lettered } from './s2_parts.mjs';
import { carried, COLD, elbowOf, filmed, gripArm, ground, handOver, inside, longShadow, nightfall, pool, rect, settle, track } from './s4_parts.mjs';
import { billsShot, drawThimble, overThimble, thimbleOutline } from './s4_tax.mjs';

// ── 4.26 to 4.28 · everybody else on his shoulders ──
const yard = () => ground('yard of the last job', (x, y) => (y < 1190 ? 0.1 + 0.62 * pool(1500, 1130, 900, 1.5)(x, y) : 0.2 + 0.5 * pool(1320, 1250, 260, 3)(x, y)), [[0, COLD.ink], [0.3, '#22365a'], [0.65, '#5d7694'], [1, '#c6d1d6']], { w: 2800, h: 1700, seed: 426 }); // origin −440 / −640
const MAN = { x: 960, y: 960, h: 470 };
const HELMET = [[-62, 12], [-58, -22], [-40, -52], [0, -66], [40, -52], [58, -22], [62, 12]];
const helmetArt = (c) => { // 160 × 110, origin 80 / 80
  c.translate(80, 80);
  form(c, (q) => blob(q, HELMET.map(([x, y], i) => (i % 6 ? [x, y] : [x, y, 1]))), '#8497b2', sh(-66, 0, -4, 0, '#f2f7fb', 0.95), sh(66, 0, 10, 0, '#25324f', 0.9));
  form(c, (q) => q.roundRect(-8, -70, 16, 72, 8), '#a9bacd', sh(-10, 0, 2, 0, '#ffffff', 0.8));
  form(c, (q) => { q.moveTo(-76, 10); q.quadraticCurveTo(0, -10, 76, 10); q.quadraticCurveTo(0, 32, -76, 10); }, '#6b7f9e', sh(-76, 0, 0, 0, '#eaf1f6', 0.9), sh(0, 30, 0, 8, '#1b2744', 0.8));
};
const wood = (c, x, y, w, h) => form(c, (q) => q.roundRect(x, y, w, h, 5), '#7b5a43', sh(0, y - 3, 0, y + h * 0.7, '#d9ad78', 0.8), sh(0, y + h + 6, 0, y + h * 0.4, '#2c1d2e', 0.7));
/** The floors of the pyramid: w × h, things and people in it, y = 0 is what they stand on */
const sitting = (c, x, y, h, who, more = {}) => personF(c, x, y, h, { ...who, sit: 1, l: 0.8, r: 0.35, shade: 0.7, ...more });
const upright = (c, x, y, h, who, more = {}) => personF(c, x, y, h, { ...who, l: 0.8, r: 0.35, shade: 0.7, ...more });
const lampOn = (c, x, h) => { form(c, rect(x - 3, -h, 6, h), '#9fb0c6'); form(c, [[x - 20, -h], [x + 20, -h], [x + 34, -h - 40 + 78], [x - 34, -h - 40 + 78]].map(([px, py]) => [px, py - 40]), '#e8c98a', orb(x, -h - 10, 50, P.g0, 0.9)); halo(c, x, -h, 120, P.amber, 0.5); };
const FLOORS = [
  { w: 820, h: 236, draw(c) { // a wardrobe on its side, the last lit room, a table
    form(c, (q) => q.roundRect(-400, -112, 250, 112, 6), '#6a5270', sh(-400, -120, -240, -30, '#c9a9c2', 0.8), sh(-140, 10, -240, -60, '#2a1f3c', 0.8));
    form(c, rect(-278, -106, 4, 100), '#2a1f3c');
    sitting(c, -340, -46, 190, crowd(3)); sitting(c, -220, -46, 184, crowd(8), { nod: -0.4 });
    form(c, rect(-128, -222, 256, 222), '#5a6f92', sh(-130, 0, 0, 0, '#c9d6e4', 0.7));
    form(c, rect(-112, -206, 224, 192), '#b8823e', orb(20, -150, 170, '#ffe3a0', 0.95), sh(0, 0, 0, -60, '#5a3520', 0.7));
    form(c, rect(-100, -52, 128, 38), '#6b79b4', sh(-100, -60, 0, -20, '#dfe4ff', 0.8));
    form(c, rect(-14, -206, 4, 40), '#4a3020'); form(c, (q) => q.arc(-12, -160, 13, 0, 7), P.g0);
    upright(c, 74, -14, 146, crowd(9));
    wood(c, 160, -96, 230, 16); for (const x of [174, 362]) wood(c, x, -82, 14, 82);
    upright(c, 275, -96, 128, crowd(13)); sitting(c, 368, 6, 176, crowd(16), { nod: -0.3 });
  } },
  { w: 590, h: 196, draw(c) {
    form(c, (q) => q.roundRect(-250, -128, 380, 92, 26), '#46679a', sh(-250, -130, -100, -60, '#a9c2ee', 0.8));
    for (const [x, who] of [[-180, 5], [-62, 2], [54, 11]]) sitting(c, x, -8, 178, crowd(who), { turn: x / 200 });
    form(c, (q) => q.roundRect(-262, -58, 404, 58, 22), '#35527f', sh(-262, -62, -80, -10, '#8fadde', 0.8), sh(140, 6, 40, -30, '#141f49', 0.7));
    lampOn(c, 206, 150);
    upright(c, 256, 0, 168, crowd(7));
  } },
  { w: 400, h: 176, draw(c) {
    sitting(c, -96, 10, 176, crowd(6)); sitting(c, 20, 8, 168, crowd(12));
    form(c, (q) => { q.moveTo(-168, -84); q.lineTo(92, -84); q.quadraticCurveTo(84, -8, 30, -8); q.lineTo(-110, -8); q.quadraticCurveTo(-160, -8, -168, -84); }, '#dfe6ee', sh(-170, 0, -30, 0, '#ffffff', 0.8), sh(100, 0, 0, -20, '#7f92ae', 0.8));
    form(c, (q) => q.roundRect(-178, -94, 280, 16, 8), '#c5d2de'); for (const x of [-120, 40]) form(c, rect(x, -10, 16, 10), '#8f7440');
    upright(c, 150, 0, 164, crowd(15));
  } },
  { w: 210, h: 170, draw(c) {
    form(c, (q) => q.roundRect(-74, -150, 128, 150, 28), '#6a5270', sh(-74, -150, -10, -60, '#c9a9c2', 0.8));
    sitting(c, -10, 2, 176, WHO.grandma);
    form(c, (q) => q.roundRect(-80, -72, 30, 72, 12), '#5a4462'); form(c, (q) => q.roundRect(32, -72, 30, 72, 12), '#4a3654');
    for (const [y, r] of [[-22, 18], [-52, 14]]) form(c, (q) => q.arc(86, y, r, 0, 7), '#8fa2bd', sh(66, 0, 90, 0, '#eaf1f6', 0.8)); // the cat on top of it all
    form(c, [[76, -62], [78, -80], [86, -66], [94, -80], [97, -62]], '#8fa2bd');
  } },
];
const floorPicture = (i) => art(`129e pyramid ${i}`, FLOORS[i].w + 80, FLOORS[i].h + 110, (c) => { c.translate(FLOORS[i].w / 2 + 40, FLOORS[i].h + 80); FLOORS[i].draw(c); }, 2);
export const carryShot = filmed(track((s) => { const [away, all, i] = [s.w('have to'), s.w('everybody'), s.w('wouldn')]; return [[s.a - 0.6, 960, 500, 2.3], [s.a + 0.7, 965, 520, 2.05, (u) => u], [away + 0.1, 965, 555, 1.75], [all + 0.15, 990, 40, 1.2], [i - 0.35, 930, 386, 0.85], [s.b + 0.7, 880, 390, 0.87, (u) => u]]; }), (ctx, t, s) => {
  ctx.drawImage(yard(), -440, -640);
  const v = chances(427, 40);
  for (let i = 0; i < 16; i++) form(ctx, rect(-440 + i * 180, 560 - 170 * v[i], 190, 400), '#2f4668', sh(-440 + i * 180, 360, -440 + i * 180 + 60, 560, '#6f88a6', 0.5));
  form(ctx, rect(-440, 900, 2800, 500), '#40587a', sh(1400, 890, 1250, 1060, '#b9c8d2', 0.7), sh(0, 1250, 0, 980, COLD.ink, 0.85));
  const heavy = settle(s.w('carry') - 0.3, s.w('everybody') + 0.2, t);
  const shake = heavy * (4.5 * Math.sin(t * 23) + 3 * Math.sin(t * 31 + 1));
  const { x, y, h } = MAN;
  const bend = 0.035 * heavy + 0.012 * heavy * Math.sin(t * 19);
  const shoulder = y - 0.775 * h + bend * 214 * (h / 1000) * 2;
  longShadow(ctx, x, y, 1300, -0.9, 0.09, COLD.ink, 0.45);
  // the pyramid leans, each floor a little later than the one under it
  let [px, py] = [x + shake * 0.3, shoulder - 6];
  FLOORS.forEach((floor, i) => {
    const lean = 0.012 * (i + 1) * Math.sin(t * 2.1 - i * 0.6) + 0.0012 * shake;
    placed(ctx, px, py, 1, lean, (c) => {
      wood(c, -floor.w / 2 - 14, -4, floor.w + 28, 20);
      c.drawImage(floorPicture(i), -floor.w / 2 - 40, -floor.h - 82, floor.w + 80, floor.h + 110);
    });
    px += Math.sin(lean) * floor.h;
    py -= floor.h + 4;
  });
  const look = { ...crowd(3).look, coat: ['#33507e', '#c5d6ee', '#121d40'] };
  personF(ctx, x + shake * 0.35, y, h, { t, look, arms: 'none', sit: bend, lean: shake * 0.8, nod: -0.55 * heavy + 0.1, l: 0.35, r: 0.9, shade: 0.7 });
  for (const side of [-1, 1]) { const [from, palm] = [[x + side * 47 + shake * 0.35, shoulder + 14], [x + side * 142 + shake * 0.3, shoulder + 2]]; gripArm(ctx, [from, elbowOf(from, palm, h, side), palm], h, look, { l: 0.35, r: 0.6, way: -Math.PI / 2 - side * 0.2, thumb: side, size: 1.15 }); }
  if (!carryShot.gone) placed(ctx, x + shake * 0.35, y - 0.915 * h + bend * 100 - 12 * (-0.5 * heavy), 0.82, 0.004 * shake, (c) => stamp(c, 'helmet', 160, 110, helmetArt, -80, -80, 1, 3));
  // you would like to ask him
  const [come, ask, go] = [s.w('wouldn') - 1.1, s.w('ask') - 0.1, s.w('ask') + 0.5];
  if (t > come - 0.1) {
    const [near, high] = [lin(come, s.w('even') + 0.1, t), 470];
    const back = lin(go + 0.42, s.b + 0.9, t);
    const way = 420 * s2(near) - 330 * back ** 1.3;
    const mx = 190 + way;
    longShadow(ctx, mx, 966, high, -0.9, 0.09, COLD.ink, 0.45);
    const act = settle(ask - 0.25, ask + 0.1, t) * (1 - settle(ask + 0.28, go, t));
    const turn = lin(go - 0.05, go + 0.42, t);
    if (turn <= 0) personS(ctx, mx, 966, high, { t, ph: way / (STRIDE * high), amp: Math.min(1, 4 * near * (1 - near)), arms: act > 0.02 ? 'open' : 'down', act, nod: 0.35, l: 0.3, r: 0.9, shade: 0.7 });
    else if (turn < 1) personT(ctx, mx, 966, high, { t, u: turn < 0.5 ? turn * 2 : 2 - turn * 2, side: turn < 0.5 ? 1 : -1, nod: -0.3, l: 0.3, r: 0.9, shade: 0.7 });
    else personS(ctx, mx, 966, high, { t, flip: true, ph: -back * 1.6, amp: Math.min(1, back * 8), nod: -0.5, l: 0.9, r: 0.3, shade: 0.7 });
  }
}, (t, s) => [980, 480, 1450, 0.4]);
const helmetOutline = carryShot.on(HELMET.map(([x, y]) => [MAN.x + x * 0.82, MAN.y - 0.915 * MAN.h + y * 0.82]));
/** The empty thimble turns over and is the helmet */
let flight = null;
export const thimbleToHelmet = (next, s) => handOver((flags) => along({ dir: [1, 0], lead: 0.5, dur: 1.2, flags, carry(screen, u, share, t) {
  const { width, height } = screen.canvas;
  const [sheet, ctx] = (flight ??= canvas(width, height));
  if (sheet.width !== width || sheet.height !== height) Object.assign(sheet, { width, height });
  ctx.reset();
  ctx.setTransform(screen.getTransform());
  const from = thimbleOutline(t, s);
  const to = helmetOutline(t, next.s);
  const middle = (points) => [0, 1].map((axis) => (Math.min(...points.map((p) => p[axis])) + Math.max(...points.map((p) => p[axis]))) / 2);
  const [cx, cy] = middle(to);
  const upsideDown = to.map(([x, y]) => [2 * cx - x, 2 * cy - y]);
  const shape = between(from, upsideDown, share);
  const [mx, my] = middle(shape);
  ctx.save();
  ctx.globalAlpha *= carried(u);
  ctx.translate(mx, my - 120 * Math.sin(Math.PI * share));
  ctx.rotate(Math.PI * share);
  ctx.translate(-mx, -my);
  drawThimble(ctx, shape, 1 - lin(0.3, 0.62, u));
  const [half, top] = [(Math.max(...shape.map(([x]) => x)) - Math.min(...shape.map(([x]) => x))) / 2, Math.min(...shape.map(([, y]) => y))];
  const withRim = (c) => { trace(c, shape); if (u < 0.6) { c.moveTo(mx + half * 1.057, top); c.ellipse(mx, top, half * 1.057, half * 0.181, 0, 0, 2 * Math.PI); c.rect(mx - half * 1.055, top, half * 2.11, half * 0.21); } };
  inside(ctx, withRim, (c) => nightfall(c, 960, 430, 1400, 0.45 * (1 - share)));
  ctx.restore();
  const held = 1 - lin(0.12, 0.34, u); // at first the thumb still lies over it
  if (held > 0) { ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha *= held; ctx.translate(-1920 * share, 0); overThimble(ctx, t, s); ctx.restore(); }
  screen.save();
  screen.setTransform(1, 0, 0, 1, 0, 0);
  screen.drawImage(sheet, 0, 0);
  screen.restore();
} }), [[carryShot, 'gone'], [billsShot, 'gone']]);
/** The lit room at the bottom of the pyramid, for the way out */
export const roomOutline = carryShot.on(rect(MAN.x - 112, MAN.y - 0.775 * MAN.h - 212 + 12, 224, 190));

// ── 4.29, 4.30 · it fits ──
const CELL = { w: 3.5, d: 2.7 };
const roomAt = (t, s) => {
  const start = s.w('shrink') - 0.35;
  const u = lin(start, s.w('fits') + 0.02, t);
  const pushes = (4 * u + Math.sin(u * 4 * 2 * Math.PI) / (2 * Math.PI) * -0.9) / 4; // the walls come in four pushes
  const nudge = 0.2 * settle(s.w('nobody') - 0.05, s.w('nobody') + 0.25, t) + 0.16 * settle(s.w('live on') - 0.05, s.w('live on') + 0.25, t); // and a little more, twice
  const open = settle(s.w('This was') - 0.1, s.w('day', 0) + 0.15, t);
  return { w: mix(mix(8.6, 1.62, pushes) - nudge, CELL.w, open), d: mix(mix(5.4, 1.4, pushes) - nudge * 0.6, CELL.d, open), h: mix(2.1, 0.05, open), open, u };
};
const THINGS = [ // what stands in the room and jumps over the wall when there is no place left. x, y, w, d, h in metres
  { x: -3.3, y: -1.9, w: 1.5, d: 2.1, h: 0.5, tones: ['#7f90c4', '#4a5a96', '#333f74'], out: 0.24, to: [-6.4, -1.6], bed: true },
  { x: 2.0, y: -2.1, w: 2.1, d: 0.9, h: 0.7, tones: ['#4f8396', '#2e5870', '#1f3f55'], out: 0.33, to: [5.8, -2.0], sofa: true },
  { x: 2.3, y: 0.8, w: 1.3, d: 1.0, h: 0.75, tones: ['#b98a58', '#7d583c', '#5c3f33'], out: 0.5, to: [5.0, 1.0] },
  { x: -3.2, y: 1.2, w: 0.9, d: 0.9, h: 1.0, tones: ['#7d6a96', '#54446e', '#3d3154'], out: 0.6, to: [-5.2, 1.5] },
  { x: -0.5, y: -2.4, w: 1.1, d: 0.4, h: 1.7, tones: ['#a97c50', '#6f4d38', '#54392f'], out: 0.72, to: [0.6, -4.3] },
  { x: 0.9, y: 0.9, w: 0.5, d: 0.5, h: 0.45, tones: ['#c9a06a', '#8a643f', '#6a4a35'], out: 0.76, to: [2.0, -2.3], sofa: true },
];
const thing = (ctx, S, item, x, y, z, turn) => {
  const { w, d, h, tones, bed, sofa } = item;
  if (z < 0.02) form(ctx, flatOn(S, [[x - 0.1, y], [x + w, y - 0.1], [x + w + 0.35, y + d + 0.2], [x + 0.1, y + d + 0.25]]), rgba('#0c1430', 0.4));
  const [cx, cy] = S.p(x + w / 2, y + d / 2, z + h / 2);
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(turn); ctx.translate(-cx, -cy);
  S.box(ctx, [x, y, z], [w, d, h], tones);
  if (bed) { S.box(ctx, [x + 0.15, y + 0.1, z + h], [w - 0.3, 0.45, 0.14], ['#f2ecdc', '#c9c0b8', '#a59db0']); S.box(ctx, [x, y + 0.8, z + h], [w, d - 0.8, 0.08], ['#b9c6ee', '#7f90c4', '#5a6aa4']); }
  if (sofa) { S.box(ctx, [x, y, z + h], [w, 0.25, 0.4], ['#8fc0cc', '#3f7288', '#2a5068']); }
  ctx.restore();
};
const daysArt = () => ground('dark under the days', (x, y) => 0.1 + 0.55 * pool(1000, 560, 700, 1.4)(x, y), [[0, '#070d1c'], [0.4, '#131f3b'], [1, '#2a3f63']], { seed: 430 });
const turnAt = (t, s) => mix(-0.2, -0.1, lin(s.a - 0.6, s.b, t)) + 0.24 * Math.sin(Math.PI * lin(s.w('fits') - 0.3, s.w('This was') + 0.9, t)) ** 2;
export const roomShot = (ctx, t, s) => {
  const { w, d, h, open, u } = roomAt(t, s);
  const [near, far] = [s.w('fits'), s.w('This was')];
  const k = Math.exp(mix(mix(Math.log(150), Math.log(262), settle(s.a - 0.4, near + 0.3, t)) + 0.26 * lin(near, far, t), Math.log(92), settle(far - 0.15, far + 1.35, t))) * (1 - 0.03 * lin(far + 1.2, s.b + 0.7, t));
  const S = above({ tilt: mix(0.86, 1.12, settle(far - 0.2, far + 1.2, t)), rot: turnAt(t, s), k, at: [mix(0, 0.6, open), mix(-0.4, 0.8, open)], px: [960, 560] });
  ctx.drawImage(daysArt(), 0, 0);
  // all the other days, struck out, round the only one that counts
  const days = settle(far - 0.35, far + 0.3, t);
  if (days > 0) {
    ctx.save();
    ctx.globalAlpha *= days;
    for (let row = -4; row <= 4; row++) for (let i = -4; i <= 5; i++) {
      if (!row && !i) continue;
      const [x, y] = [(i - 0.5) * CELL.w * 1.06, (row - 0.5) * CELL.d * 1.06];
      const [cx, cy] = S.p(x + CELL.w / 2, y + CELL.d / 2);
      if (cx < -300 || cx > 2220 || cy < -260 || cy > 1340) continue;
      form(ctx, flatOn(S, rect(x, y, CELL.w, CELL.d)), (row + i) % 2 ? '#1d2d50' : '#22345a');
      form(ctx, flatOn(S, rect(x, y, CELL.w, 0.32)), '#304874');
      if (row < 0 || (row === 0 && i < 0)) { const v = chances(440 + row * 20 + i, 4); ctx.strokeStyle = rgba('#8fa5c4', 0.55); ctx.lineWidth = 0.1 * k; ctx.lineCap = 'round'; ctx.beginPath(); for (const [a, b] of [[[0.7 + 0.3 * v[0], 0.7], [2.8, 2.3 - 0.2 * v[1]]], [[2.8 - 0.3 * v[2], 0.7], [0.75, 2.3 - 0.2 * v[3]]]]) { ctx.moveTo(...S.p(x + a[0], y + a[1])); ctx.lineTo(...S.p(x + b[0], y + b[1])); } ctx.stroke(); }
    }
    ctx.restore();
  }
  // the room: its floor is the payment
  const jam = THINGS.map((item) => lin(item.out, item.out + 0.22, u));
  THINGS.forEach((item, i) => { if (jam[i] >= 1 && open < 1) { ctx.save(); ctx.globalAlpha *= 1 - open; thing(ctx, S, item, item.to[0], item.to[1], 0, 0.3 - 0.1 * i); ctx.restore(); } });
  const [l, r, a, b] = [-w / 2, w / 2, -d / 2, d / 2];
  form(ctx, flatOn(S, [[l - 0.2, b + 0.2], [r + 0.2, b + 0.2], [r + 1.5, b + 1.0], [l + 0.9, b + 1.0]]), rgba('#04070f', 0.4 * (1 - open)));
  form(ctx, flatOn(S, rect(l, a, w, d)), mix(0, 1, open) > 0.5 ? '#e0a83e' : '#d79f38', orb(...S.p(0, 0), Math.max(w, d) * 0.62 * k, '#fff0b8', 0.95));
  if (open > 0) halo(ctx, ...S.p(0, 0), 3.6 * k, P.amber, 0.6 * open);
  S.floor(ctx, 0, (c) => lettered(c, 0, 0, (q) => {
    q.save();
    q.globalAlpha *= 1 - open;
    q.scale(((w * 100) / 860) * 0.94, (d * 100) / 540);
    type(q, '$2,300', 0, 30, { size: 330, align: 'center', color: '#5a3413' });
    q.restore();
  }));
  const thick = mix(0.22, 0.06, open);
  const wall = ['#aebfd6', '#5b7296', '#3b4f74'];
  S.box(ctx, [l - thick, a - thick, 0], [w + 2 * thick, thick, h], wall);
  form(ctx, [S.p(l, a, 0), S.p(r, a, 0), S.p(r, a, h), S.p(l, a, h)], '#6f86aa', sh(...S.p(0, a, 0), ...S.p(0, a, 1.2), '#e8b75c', 0.55));
  S.box(ctx, [l - thick, a, 0], [thick, d, h], wall);
  THINGS.forEach((item, i) => {
    if (jam[i] >= 1) return;
    const [x, y] = [Math.max(l + 0.05, Math.min(r - item.w - 0.05, item.x)), Math.max(a + 0.05, Math.min(b - item.d - 0.05, item.y))];
    const go = s2(jam[i]);
    if (jam[i] <= 0) thing(ctx, S, item, x, y, 0, 0);
  });
  const small = settle(s.w('live') - 0.2, s.w('live') + 0.3, t);
  const high = 1.8 * S.up * k * 1.12;
  const [mx, my] = S.p(-w * 0.2, d * 0.3);
  form(ctx, (q) => q.ellipse(mx + 0.2 * k, my + 0.03 * k, 0.42 * k, 0.13 * k, 0.15, 0, 7), rgba('#6b3f16', 0.55));
  personF(ctx, mx, my, high, { t, turn: (1 - lin(0.8, 1, u)) * 0.8 * Math.sin(t * 2.4), nod: -0.6 * small + 0.25 * osc(t, 1), l: 0.8, r: 0.4, shade: 0.6, lean: 26 * Math.sin(t * 4.4) * lin(0.6, 0.9, u) * (1 - lin(far - 0.4, far, t)) });
  S.box(ctx, [r, a - thick, 0], [thick, d + 2 * thick, h * 0.999], wall);
  // the front wall stays low, so we can see in
  S.box(ctx, [l - thick, b, 0], [w + 2 * thick, thick, h * 0.45], wall);
  THINGS.forEach((item, i) => { // over the wall with it
    if (jam[i] <= 0 || jam[i] >= 1) return;
    const [x, y] = [Math.max(l + 0.05, Math.min(r - item.w - 0.05, item.x)), Math.max(a + 0.05, Math.min(b - item.d - 0.05, item.y))];
    const go = jam[i];
    thing(ctx, S, item, mix(x, item.to[0], go), mix(y, item.to[1], go), 0.03 + 3.4 * 4 * go * (1 - go) * 0.9, (0.3 - 0.1 * i) * go);
  });
  const doubt = 0.5 * settle(s.w('why bother') - 0.1, s.w('why bother') + 0.4, t) * (1 - open); // the light gets thin
  if (doubt > 0) { ctx.fillStyle = rgba('#070c1a', doubt); ctx.fillRect(0, 0, 1920, 1080); }
  if (open < 1) { ctx.save(); ctx.globalAlpha *= 1 - settle(far - 0.45, far - 0.1, t); words(ctx, t, [{ w: 'IT', t: s.w('it fits') - 0.02 }, { w: 'FITS', t: near - 0.02 }], 960 + 1.36 * k, 640, { size: 130 }); ctx.restore(); }
  words(ctx, t, [{ w: 'THE', t: s.w('one day') - 0.25 }, { w: 'ONE', t: s.w('one day') }, { w: 'DAY', t: s.w('one day') + 0.3 }], ...labelAt(S, 0), { size: 108 });
  words(ctx, t, [{ w: 'IT', t: s.w('whole') }, { w: 'WAS', t: s.w('whole') + 0.12 }, { w: 'FOR', t: s.w('for') }], ...labelAt(S, 1), { size: 108 });
};
const labelAt = (S, row) => { const [x, y] = S.p(CELL.w / 2 + 0.35, 0); return [x, y + 10 + row * 116]; };
/** The lit day, for the way out */
export const dayOutline = (t, s) => { const { w, d } = roomAt(t, s); const k = 92 * (1 - 0.03 * lin(s.w('This was') + 1.2, s.b + 0.7, t)); const S = above({ tilt: 1.12, rot: turnAt(t, s), k, at: [0.6, 0.8], px: [960, 560] }); return flatOn(S, rect(-w / 2, -d / 2, w, d)); };
