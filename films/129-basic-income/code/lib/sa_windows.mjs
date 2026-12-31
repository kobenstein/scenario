// S.39 to S.41: two strangers at one in the morning, each behind a window of their own, and between them the shower door that leaks. The last drop grows over the whole picture.
import { art, form, H, halo, limb, lin, mix, orb, P, personS, rgba, sh, W, xo } from '../../../../bausatz/index.mjs';
import { night, OAK, SEA } from './s5b_parts.mjs';
import { bubblePath, motes, painted, placed, rect, settle } from './sa_parts.mjs';
import { crowd, showerDoor, waterDrop } from './signs.mjs';
import { filmed, inside, track } from './s4_parts.mjs';
import { stars } from './s5c_parts.mjs';
import { through } from './s2_ways.mjs';

const WIDE = 2700;
const HIGH = 1700;
const [LEFT, RIGHT] = [[300, 520, 520, 420], [1880, 520, 520, 420]];
const DOOR = { x: 1350, y: 680, w: 430 }; // its lower edge ends at y + .93 w
const EDGE = DOOR.y + DOOR.w * (390 / 420);
const DROP_X = DOOR.x + (238 - 210) * (DOOR.w / 420);
const nightArt = () => art('129j one in the morning', WIDE, HIGH, (c) => {
  c.drawImage(night('j one', WIDE, HIGH, [[1350, 760, 460, 1, 0.42], [560, 730, 380, 1.2, 0.2], [2140, 730, 380, 1.2, 0.2]], { seed: 1021, low: 0.05 }), 0, 0);
  for (const [x, w, y, lit] of [[-20, 1010, 250, 1], [1710, 1010, 210, -1]]) {
    form(c, rect(x, y, w, HIGH), '#14334e', sh(lit > 0 ? x + w + 20 : x - 20, 0, lit > 0 ? x + w - 280 : x + 280, 0, '#6fb8ae', 0.5), sh(0, HIGH, 0, 1000, SEA.ink, 0.6));
    form(c, rect(x - 16, y - 24, w + 32, 32), '#1c4560', sh(0, y - 28, 0, y + 6, SEA.foam, 0.6));
    for (let row = 0; row < 26; row++) form(c, rect(x, y + 50 + row * 52, w, 2.5), rgba(SEA.ink, 0.3));
  }
  for (const [x, y] of [[620 - 330, 1130], [2140 - 260, 1130]]) { form(c, rect(x, y, 520, 400), '#0c1c36', sh(x, y, x + 300, y + 300, '#2f6a86', 0.4)); form(c, rect(x - 24, y - 26, 568, 20), '#3f6a80'); }
}, 1);
const TALL = 720;
const HIP = -474;
/** An arm of these two in the picture turned to the right: shoulder, palm, finger 0..1 = how far one finger is stretched, along = where it points */
function pointingArm(c, shoulder, palm, look, far, finger, along) {
  const k = TALL / 1000;
  const [upper, fore] = [0.15 * TALL, 0.17 * TALL];
  const [dx, dy] = [palm[0] - shoulder[0], palm[1] - shoulder[1]];
  const d = Math.min(Math.hypot(dx, dy), upper + fore - 1);
  const on = (upper * upper - fore * fore + d * d) / (2 * d);
  const off = Math.sqrt(Math.max(0, upper * upper - on * on));
  const [ux, uy] = [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)];
  const elbow = [shoulder[0] + ux * on - uy * off, shoulder[1] + uy * on + ux * off]; // it hangs below
  const [base, edge, dark] = look.coat;
  const [skin, lit, shade] = look.skin;
  const [cx, cy] = [Math.cos(along), Math.sin(along)];
  const at = (u, v) => [palm[0] + cx * u - cy * v, palm[1] + cy * u + cx * v];
  const tone = far ? shade : skin;
  form(c, limb([at(4, -8), at(16 + 22 * finger, -9), at(20 + 44 * finger, -8)], [9.5, 8, 6.5]), tone, sh(...at(0, -20), ...at(0, -2), lit, far ? 0.3 : 0.8));
  form(c, limb([at(-12, 0), at(10, 1)], [19, 18]), tone, orb(...at(-6, -14), 34, lit, far ? 0.3 : 0.8));
  const outline = limb([shoulder, elbow, [mix(elbow[0], palm[0], 0.86), mix(elbow[1], palm[1], 0.86)]], far ? [42 * k, 38 * k, 29 * k] : [50 * k, 46 * k, 31 * k]);
  form(c, outline, far ? dark : base, ...(far ? [] : [sh(elbow[0] - 10, elbow[1] + 44, elbow[0], elbow[1] - 6, dark, 0.7), sh(palm[0] + 20, palm[1] - 60, palm[0] - 60, palm[1] + 10, edge, 0.7)]));
}
/** Somebody at a laptop behind the lit window. opens 0..1 = the pane slides aside and the laptop falls shut, points 0..1 = he leans out and stretches a finger towards the leak */
function angry(ctx, t, [x, y, w, h], who, flip, opens, points, rage) {
  form(ctx, rect(x - 20, y - 20, w + 40, h + 40), P.cream, sh(x, y - 30, x + w, y + h, '#ffffff', 0.5), sh(x + w, y + h + 40, x, y, '#5f8a92', 0.6));
  const beat = Math.sin(t * 15) * rage;
  const outside = 420; // so far he may lean over the frame
  form(ctx, rect(x - 34, y + h + 18, w + 68, 26), '#d9d2bc', sh(0, y + h + 14, 0, y + h + 36, '#ffffff', 0.7));
  ctx.save();
  if (flip) { ctx.translate(2 * x + w, 0); ctx.scale(-1, 1); } // both are drawn looking to the right
  inside(ctx, rect(x, y, w, h), (c) => form(c, rect(x, y, w, h), flip ? '#a86a4a' : '#b8843c', orb(x + w * 0.5, y + h * 0.35, w * 0.7, P.g0, 0.85)));
  const bow = 0.2 + 0.03 * beat + 0.2 * points + 0.012 * Math.sin(t * 5) * points;
  const [px, py] = [x + w / 2 - 96 + 226 * points, y + h + 330 + 6 * beat];
  const k = TALL / 1000;
  const body = (ux, uy) => [px + k * (ux * Math.cos(bow) - (uy - HIP) * Math.sin(bow)), py + k * (HIP + ux * Math.sin(bow) + (uy - HIP) * Math.cos(bow))];
  const shoulder = body(-10, -758);
  const leak = [flip ? 2 * x + w - DROP_X : DROP_X, EDGE + 40];
  const along = Math.atan2(leak[1] - shoulder[1], leak[0] - shoulder[0]);
  const jab = 5 * Math.sin(t * 13) * points;
  const reach = 0.305 * TALL + jab;
  const typing = body(222 + 5 * beat, -584);
  const near = [shoulder[0] + reach * Math.cos(along), shoulder[1] + reach * Math.sin(along)].map((v, i) => mix(typing[i], v, points));
  const farShoulder = body(14, -760);
  const far = [x + w + 4, y + h - 24].map((v, i) => mix(body(252 - 5 * beat, -592)[i], v, points)); // the other hand holds on to the frame
  inside(ctx, rect(x, y - 60, w + outside, h + 60), (c) => {
    pointingArm(c, farShoulder, far, who.look, true, 0.1, mix(0.1, 1.2, points));
    personS(c, px, py, TALL, { t, ...who, arms: 'none', bow, nod: -0.1 + 0.1 * beat + 0.3 * points, l: 0.3, r: 1, front: 1, shade: 0.6 });
  });
  inside(ctx, rect(x, y, w, h), (c) => {
    form(c, rect(x, y + h - 42, w, 50), OAK[0], sh(0, y + h - 48, 0, y + h - 12, OAK[1], 0.9));
    placed(c, x + w / 2 + 100 - 150 * opens, y + h - 44, 1.25, 0, (q) => {
      form(q, rect(-70, -9, 92, 10), '#38506a');
      q.save(); q.translate(18, -8); q.rotate(-1.86 * opens); form(q, [[0, 0], [32, -84], [42, -84], [12, 4]], '#50708c', sh(-8, -82, 42, -2, '#d8fff0', 0.7)); q.restore();
      q.save(); q.globalAlpha *= 1 - opens; halo(q, 10, -50, 90, P.c1, 0.8); q.restore();
    });
    const bar = x + mix(0.66, 0.1, opens) * w;
    form(c, rect(bar, y, w * 0.34, h), rgba('#ffffff', 0.12 * opens)); // the pane that was pushed aside
    form(c, rect(bar - 6, y, 12, h), P.cream);
  });
  pointingArm(ctx, shoulder, near, who.look, false, points, mix(0.15, along, points));
  ctx.restore();
}
/** What flies between them: angry lines without words */
function fight(ctx, t, s) {
  const start = s.w('one in the morning') + 0.2;
  for (let i = 0; i < 12; i++) {
    const u = (t - start - i * 0.21) / 1.15;
    if (u <= 0 || u >= 1) continue;
    const flip = i % 2 === 1;
    const [x0, x1] = flip ? [1900, 800] : [800, 1900];
    const [x, y] = [mix(x0, x1, u), 650 - (140 + 60 * ((i * 0.618) % 1)) * Math.sin(Math.PI * u)];
    const size = 0.5 + 0.6 * Math.sin(Math.PI * u);
    ctx.save(); ctx.globalAlpha *= Math.min(1, u * 7, (1 - u) * 7);
    placed(ctx, x, y, size, 0.12 * Math.sin(i * 3 + t * 5), (c) => {
      form(c, bubblePath(0, 0, 250, 130, flip ? 1 : -1), flip ? '#c9745a' : '#5fb0a4', sh(-120, -90, 30, 50, flip ? '#ffd9b8' : SEA.foam, 0.8));
      const zig = Array.from({ length: 9 }, (_, k) => [-84 + k * 21, (k % 2 ? -26 : 26) * (0.7 + 0.3 * Math.sin(k * 2 + i))]);
      Object.assign(c, { strokeStyle: '#2a2146', lineWidth: 11, lineJoin: 'round', lineCap: 'round' }); c.beginPath(); zig.forEach((p) => c.lineTo(...p)); c.stroke();
    });
    ctx.restore();
  }
}
/** An empty wage envelope on a string under each window */
function wage(ctx, x, y, share, t) {
  if (share <= 0) return;
  const swing = 0.05 * Math.sin(t * 2.4 + x) + 0.4 * (1 - share);
  placed(ctx, x, y, 1, swing, (c) => {
    c.save(); Object.assign(c, { strokeStyle: SEA.foam, lineWidth: 4 }); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 74 * share); c.stroke(); c.restore();
    c.translate(0, 70 * share); c.globalAlpha *= Math.min(1, share * 2);
    form(c, rect(-66, 34, 132, 158), '#cdb88c', sh(90, 20, -40, 180, '#fff2d0', 0.8), sh(-80, 210, 0, 120, '#6a5a6c', 0.6));
    form(c, [[-66, 34], [66, 34], [50, -14], [-50, -14]], '#b89f76', sh(0, -20, 0, 34, '#ffe9bc', 0.6)); // the flap stands open
    form(c, (q) => { q.moveTo(-60, 34); q.quadraticCurveTo(0, 62, 60, 34); q.quadraticCurveTo(0, 22, -60, 34); }, '#1b1a34'); // and there is nothing in it
  });
}
const falls = (t, s) => [0, 1, 2].map((i) => (t - s.w('drove') + 0.2 - i * 0.62) / 0.62);
const last = (t, s) => 16 + 34 * xo(lin(s.w('leaks') - 0.1, s.b, t)); // the one that hangs on and grows
export const windowsShot = filmed(track((s) => [
  [s.a - 0.6, 1350, 720, 0.98], [s.w('one in the morning') + 0.1, 1350, 684, 0.85, (u) => u], [s.w('shower door') + 0.1, 1350, 676, 0.82, (u) => u], [s.r('S.40') + 0.25, 1350, 755, 0.8], [s.w('drove') + 0.2, 1350, 860, 0.83, (u) => u],
  [s.w('leaks') + 0.05, DROP_X - 10, 1050, 0.98], [s.b, DROP_X, EDGE + 60 + 110 / 1.5, 1.5],
]), (ctx, t, s) => {
  ctx.drawImage(nightArt(), 0, 0, WIDE, HIGH);
  stars(ctx, t, { x: 900, y: 0, w: 900, h: 420, count: 30, seed: 9, a: 0.6 });
  painted(ctx, '1 AM', 1350, 222, settle(s.w('one in the morning') - 0.15, s.w('one in the morning') + 0.35, t) * (1 - settle(s.r('S.40') - 0.1, s.r('S.40') + 0.35, t)), { size: 150, align: 'center', color: SEA.foam });
  const glow = settle(s.w('fighting'), s.w('shower door') + 0.35, t);
  const behind = (c) => { form(c, rect(0, 0, 420, 780), '#2b7c84', orb(210, 330, 420, '#d8fff0', 0.85)); for (let i = 0; i < 9; i++) form(c, rect(40 + i * 42, ((i * 97 + t * 420) % 900) - 120, 9, 120), rgba('#ffffff', 0.4)); };
  showerDoor(ctx, DOOR.x, DOOR.y, DOOR.w, { den: 1.5, glow: 0.25 + 0.75 * glow, behind });
  if (glow < 1) { ctx.save(); ctx.globalAlpha *= 0.55 * (1 - glow); form(ctx, rect(DOOR.x - DOOR.w / 2, EDGE - DOOR.w * 1.857, DOOR.w, DOOR.w * 1.857), SEA.ink); ctx.restore(); }
  const opens = settle(s.w('drove') - 0.35, s.w('drove') + 0.1, t);
  const points = settle(s.w('drove') - 0.05, s.w('nuts') + 0.3, t);
  const rage = 1 - 0.6 * points;
  angry(ctx, t, LEFT, crowd(4), false, opens, points, rage);
  angry(ctx, t, RIGHT, crowd(13), true, opens, points, rage);
  fight(ctx, t, s);
  for (const [x, i] of [[560, 0], [2140, 1]]) wage(ctx, x, 984, xo(lin(s.w('nobody') - 0.1 + 0.15 * i, s.w('nobody') + 0.35 + 0.15 * i, t)), t);
  falls(t, s).forEach((u) => { if (u > 0 && u < 1.5) waterDrop(ctx, DROP_X, EDGE + 26 * Math.min(1, u * 2) + 760 * Math.max(0, u - 0.5) ** 2, 17 * Math.min(1, u * 2.4)); });
  if (t > s.w('leaks') - 0.25) waterDrop(ctx, DROP_X, EDGE + 60 * lin(s.w('leaks') - 0.25, s.b, t), last(t, s) * lin(s.w('leaks') - 0.25, s.w('leaks'), t));
  motes(ctx, t, { x: 800, y: 300, w: 1100, h: 700, count: 18, seed: 81, a: 0.35, colour: SEA.foam });
}, () => [960, 520, 1400, 0.5, SEA.ink]);
/** The two lit windows */
export const twoWindows = (t, s) => [LEFT, RIGHT].map(([x, y, w, h]) => windowsShot.on(rect(x, y, w, h))(t, s));
/** The last drop, middle 960/430: a point and the round part below it. S.42 stands in it */
const DROP = [[0, -1.6], ...Array.from({ length: 33 }, (_, i) => { const a = 0.906 + (i / 32) * (2 * Math.PI - 1.812); return [Math.sin(a), 0.02 - Math.cos(a)]; })];
const dropShape = (t, s) => { const now = Math.min(t, s.b); const r = last(now, s); return windowsShot.on(DROP.map(([x, y]) => [DROP_X + x * r, EDGE + 60 + y * r]))(now, s); };
export const intoDrop = through(dropShape, {
  lead: 0.5, dur: 1.25, fade: [0.04, 0.4], from: 1.5, meet: [W / 2, H / 2],
  rim: (ctx, outline, share) => { // the skin of the water, bright on one side
    ctx.save(); ctx.globalAlpha *= lin(0, 0.05, share) * (1 - lin(0.6, 0.95, share));
    Object.assign(ctx, { strokeStyle: SEA.foam, lineWidth: 4 + 26 * share, lineJoin: 'round' });
    ctx.beginPath(); outline.forEach((p) => ctx.lineTo(...p)); ctx.closePath(); ctx.stroke();
    ctx.restore();
  },
});
