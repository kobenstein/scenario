// The hallway in which there is nothing left to fix. S.32, S.33: it grows longer and longer and you smaller. S.37, S.38: somebody comes, puts down two crates, sits and asks.
import { art, form, H, kf, lin, mix, orb, P, personF, personS, rgba, sh, STRIDE, W } from '../../../../bausatz/index.mjs';
import { WHO } from './signs.mjs';
import { glow, ground, held } from './s7_parts.mjs';
import { beam, bubble, bubblePath, crate, GREY, GREY_STOPS, motes, placed, rect, settle } from './sa_parts.mjs';

import { filmed, longShadow, nightfall, track } from './s4_parts.mjs';

/** A screwdriver, its tip at 0/0, pointing to the left, 300 units long */
export const screwdriver = (ctx, x, y, long, rot = 0) => placed(ctx, x, y, long / 300, rot, (c) => {
  form(c, [[0, -5], [14, -9], [22, -7], [170, -7], [170, 7], [22, 7], [14, 9], [0, 5]], '#8b919c', sh(0, -10, 0, 4, '#f4f4ee', 0.9));
  form(c, (q) => { q.moveTo(166, -15); q.lineTo(182, -15); q.quadraticCurveTo(196, -28, 216, -28); q.lineTo(284, -25); q.quadraticCurveTo(300, 0, 284, 25); q.lineTo(216, 28); q.quadraticCurveTo(196, 28, 182, 15); q.lineTo(166, 15); q.closePath(); }, '#b07a3a', sh(0, -34, 0, 6, '#ffe0a0', 0.9), sh(0, 34, 0, 6, '#5a3626', 0.7));
  for (const y of [-11, 9]) form(c, rect(212, y, 70, 3), '#6d4428');
});

// ── S.32, S.33: seen along its length ──
const EYE = 470;
const F = 1000;
const HALF = 1.0; // half its width in metres, floor 1.32 below the eye, ceiling 1.2 above it
const pt = (x, y, z) => [W / 2 + (x * F) / z, EYE + (y * F) / z];
const endAt = (t, s) => kf(t, [[s.a - 0.6, 4.4], [s.w('screwdriver'), 5.2, (u) => u], [s.w('nothing left') + 0.1, 6], [s.w('scares'), 13, (u) => u ** 1.6], [s.w('taxes') + 0.2, 44, (u) => u], [s.b + 0.7, 74, (u) => u]]);
const youIn = (t, s) => kf(t, [[s.a - 0.6, 2.36], [s.w('nothing left') + 0.1, 2.5], [s.w('scares'), 3.9, (u) => u ** 1.5], [s.w('taxes') + 0.2, 10.5, (u) => u], [s.b + 0.7, 17, (u) => u]]);
const SHARES = Array.from({ length: 10 }, (_, i) => (i + 0.6) / 10.4);
const PICTURES = ['#7a8490', '#8f8a88', '#6c7682', '#99948e'];
export const longShot = (ctx, t, s) => {
  const end = endAt(t, s);
  const near = 0.86;
  const at = (u) => near + (end - near) * u ** 1.25; // everything stretches with it, like rubber
  const [back, front] = [end, near];
  const tilt = 0.012 * Math.sin(t * 0.7);
  ctx.save();
  ctx.translate(W / 2, EYE); ctx.rotate(tilt); ctx.scale(1.03, 1.03); ctx.translate(-W / 2, -EYE);
  const far = [pt(-HALF, -1.2, back), pt(HALF, -1.2, back), pt(HALF, 1.32, back), pt(-HALF, 1.32, back)];
  const close = [pt(-HALF, -1.2, front), pt(HALF, -1.2, front), pt(HALF, 1.32, front), pt(-HALF, 1.32, front)];
  const [cx, cy] = [W / 2, EYE];
  form(ctx, rect(-60, -60, W + 120, H + 120), GREY.ink);
  form(ctx, [close[0], close[1], far[1], far[0]], '#3b414f', sh(cx, -140, cx, cy, GREY.ink, 0.75));
  form(ctx, [close[0], far[0], far[3], close[3]], '#4d5462', sh(-60, cy, cx - 40, cy, '#9aa0aa', 0.42), sh(cx + 60, cy, cx - 260, cy, GREY.ink, 0.6));
  form(ctx, [close[1], far[1], far[2], close[2]], '#454b59', sh(W + 60, cy, cx + 40, cy, '#8b919c', 0.3), sh(cx - 60, cy, cx + 260, cy, GREY.ink, 0.65));
  form(ctx, [close[3], close[2], far[2], far[3]], '#565a64', sh(cx, H + 60, cx, cy + 40, '#a3a5a8', 0.4), sh(cx, cy - 40, cx, cy + 190, GREY.ink, 0.6));
  for (let i = -5; i <= 5; i++) { const x = (i / 5.5) * HALF; const [a, b] = [pt(x, 1.32, front), pt(x, 1.32, back)]; form(ctx, [[a[0] - 2.6, a[1]], [a[0] + 2.6, a[1]], [b[0] + 0.3, b[1]], [b[0] - 0.3, b[1]]], rgba(GREY.ink, 0.5)); }
  for (const side of [-1, 1]) for (const [y0, y1, tone] of [[1.2, 1.32, '#6d7480'], [0.42, 0.46, '#7a818c']]) form(ctx, [pt(side * HALF, y0, front), pt(side * HALF, y0, back), pt(side * HALF, y1, back), pt(side * HALF, y1, front)], tone);
  // the end: a door with a little light behind it
  const door = [pt(-0.42, -0.72, back), pt(0.42, -0.72, back), pt(0.42, 1.32, back), pt(-0.42, 1.32, back)];
  glow(ctx, cx, (door[0][1] + door[2][1]) / 2, 140 + 1500 / back, '#dfe3e4', 0.5);
  form(ctx, far, '#59606d');
  form(ctx, door, '#d9dcd8', sh(cx, door[0][1], cx, door[2][1], '#ffffff', 0.6));
  // lamps, doors and frames on both sides, all of them straight
  [...SHARES].reverse().forEach((share, n) => {
    const i = SHARES.length - 1 - n;
    const z = at(share);
    const fade = lin(60, 20, z);
    ctx.save();
    ctx.globalAlpha *= 0.25 + 0.75 * fade;
    const [lx, ly] = pt(0, -1.2, z);
    const r = 130 / z;
    form(ctx, (c) => c.ellipse(lx, ly + r * 0.3, r, r * 0.36, 0, 0, 7), '#eceae0', orb(lx, ly, r, '#ffffff', 0.9));
    glow(ctx, lx, ly + r * 0.4, 5.2 * r, '#dfe3e4', 0.34 + 0.05 * Math.sin(t * 3 + i));
    const [fx, fy] = pt(0, 1.32, z);
    form(ctx, (c) => c.ellipse(fx, fy, 4.6 * r, 0.95 * r, 0, 0, 7), null, orb(fx, fy, 4.4 * r, '#e6e6de', 0.34));
    for (const side of [-1, 1]) {
      const [z0, z1] = i % 2 === (side > 0 ? 1 : 0) ? [z, z + 0.62] : [z, z + 0.46];
      if (i % 2 === (side > 0 ? 1 : 0)) { // a door
        const frame = [pt(side * HALF, -0.76, z0 - 0.06), pt(side * HALF, -0.76, z1 + 0.06), pt(side * HALF, 1.32, z1 + 0.06), pt(side * HALF, 1.32, z0 - 0.06)];
        form(ctx, frame, '#272c39');
        form(ctx, [pt(side * HALF, -0.7, z0), pt(side * HALF, -0.7, z1), pt(side * HALF, 1.32, z1), pt(side * HALF, 1.32, z0)], '#737a86', sh(...frame[0], ...frame[2], '#b9bec4', 0.4));
        const [kx, ky] = pt(side * HALF, 0.34, z0 + 0.1); form(ctx, (c) => c.arc(kx, ky, 22 / z0, 0, 7), '#c3c6c9');
      } else { // a picture that hangs dead straight
        const corners = (m) => [pt(side * HALF, -0.5 + m, z0 + m), pt(side * HALF, -0.5 + m, z1 - m), pt(side * HALF, 0.02 - m, z1 - m), pt(side * HALF, 0.02 - m, z0 + m)];
        form(ctx, corners(0), '#2a2f3c'); form(ctx, corners(0.045), PICTURES[(i + (side > 0 ? 1 : 0)) % 4], sh(...corners(0)[0], ...corners(0)[2], '#c3c6c9', 0.5));
      }
    }
    ctx.restore();
  });
  // you, with the screwdriver. You step out of the last room, its door falls shut behind you
  const z = youIn(t, s);
  const steps = settle(s.a + 0.12, s.a + 0.72, t);
  const [x, y] = pt(mix(-1.3, -0.42, steps), 1.32, z); // beside the middle: the door at the end stays in sight
  const wall = pt(-HALF, 0, z)[0];
  const ajar = 1 - settle(s.a + 0.6, s.a + 1.1, t);
  if (ajar > 0) { const [z0, z1] = [z - 0.33, z + mix(-0.33, 0.33, ajar)]; form(ctx, [pt(-HALF, -0.7, z0), pt(-HALF, -0.7, z1), pt(-HALF, 1.32, z1), pt(-HALF, 1.32, z0)], '#c98a5a', sh(pt(-HALF, 0, z0)[0], 0, pt(-HALF, 0, z1)[0], 0, '#ffdca4', 0.7)); }
  ctx.save();
  if (steps < 1) { ctx.beginPath(); ctx.rect(wall, -80, W, H + 200); ctx.clip(); }
  const h = 1720 / z;
  longShadow(ctx, x, y, h, 0.1, 0.26, GREY.ink, 0.5);
  const looks = settle(s.w('nothing left') - 0.2, s.w('nothing left') + 0.4, t);
  personF(ctx, x, y, h, { t, ...WHO.you, arms: 'hold', raise: mix(0.35, 0.05, looks), turn: 0.75 * Math.sin((t - s.a) * 1.5) * (1 - 0.6 * looks), nod: mix(-0.35, 0.1, looks), thing: (c) => screwdriver(c, -10, -150, 300, Math.PI / 2 + 0.12), ph: 1.1 * steps, amp: 0.8 * Math.sin(Math.PI * steps), l: 0.75, r: 0.75, shade: 0.75 });
  ctx.restore();
  ctx.restore();
  nightfall(ctx, W / 2, EYE + 40, 1350, 0.62, GREY.ink);
};
/** The door at the far end */
export const endDoor = (t, s) => { const z = endAt(t, s); return [pt(-0.42, -0.72, z), pt(0.42, -0.72, z), pt(0.42, 1.32, z), pt(-0.42, 1.32, z)]; };

// ── S.37, S.38: the same hallway from the side, close to the floor ──
const SIDE = { w: 2900, h: 1300, floor: 1000 };
const sideArt = () => art('129j hallway side', SIDE.w, SIDE.h, (c) => {
  c.drawImage(ground('j hallway side', SIDE.w, SIDE.floor, [[1450, 480, 720, 1.8, 0.4]], { stops: GREY_STOPS, low: 0.3, seed: 1001 }), 0, 0);
  for (let x = 20; x < SIDE.w; x += 132) form(c, rect(x, 620, 112, 320), null, sh(x + 120, 0, x, 0, '#c3c6c9', 0.2));
  form(c, rect(0, 596, SIDE.w, 14), '#8b919c', sh(0, 592, 0, 610, '#e6e6de', 0.5)); form(c, rect(0, 952, SIDE.w, 50), '#6d7480', sh(0, 948, 0, 976, '#c3c6c9', 0.6));
  for (const [x, w, h, tone] of [[330, 230, 290, '#7a8490'], [760, 300, 220, '#8f8a88'], [1230, 200, 270, '#6c7682'], [1640, 260, 220, '#99948e']]) { form(c, rect(x, 230, w, h), '#2a2f3c', sh(x + w, 220, x, 230 + h, '#8b919c', 0.6)); form(c, rect(x + 18, 248, w - 36, h - 36), tone, sh(x + w, 230, x, 230 + h, '#dfe0dc', 0.5)); }
  form(c, rect(0, SIDE.floor, SIDE.w, 320), '#4b4f5a', sh(0, SIDE.floor - 10, 0, SIDE.floor + 200, '#a3a5a8', 0.5));
  for (let i = 1; i < 6; i++) form(c, rect(0, SIDE.floor + 10 * i * i, SIDE.w, 2 + i * 0.6), rgba(GREY.ink, 0.45));
  form(c, rect(2260, 150, 460, 852), '#272c39', sh(2730, 0, 2660, 0, '#8b919c', 0.4)); // the front door stands open
  form(c, rect(2292, 184, 396, 818), '#f0bf74', orb(2490, 700, 460, '#fff3cc', 0.95));
}, 1);
const [YOUR, THEIR] = [1080, 1700]; // where the two crates stand
const FOOT = 1090;
const SEAT = 270;
const comes = (t, s) => kf(t, [[s.w('finds') - 0.55, 2560], [s.w('hallway') + 0.45, 1850, (u) => u * (2 - u)]]);
export const askShot = filmed(track((s) => [
  [s.a - 0.6, 1330, 640, 0.86], [s.w('hallway') + 0.3, 1450, 680, 0.93, (u) => u], [s.w('asks') + 0.2, 1400, 700, 1.02, (u) => u], [s.w('come up'), 1390, 700, 1.07, (u) => u], [s.b + 0.6, 1385, 690, 1.13, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(sideArt(), 0, 0, SIDE.w, SIDE.h);
  const open = settle(s.w('finds') - 0.7, s.w('finds') + 0.1, t);
  form(ctx, rect(2292, 184, 396, 818), rgba(GREY.deep, 1 - open));
  // the light of the door runs along the floor to you
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= open;
  const light = ctx.createLinearGradient(2500, 0, mix(2300, 700, open), 0);
  light.addColorStop(0, rgba('#f0b050', 0.6)); light.addColorStop(1, rgba('#f0b050', 0));
  ctx.fillStyle = light; ctx.fillRect(500, 0, 2100, SIDE.floor); ctx.fillRect(500, SIDE.floor, 2100, 300);
  ctx.restore();
  // somebody comes in with two crates, puts them down and sits
  const down = settle(s.w('hallway') + 0.45, s.w('hallway') + 0.95, t); // from the arms to the floor
  const pushed = settle(s.w('hallway') + 0.95, s.w('time') + 0.05, t); // one of them over to you
  const sits = settle(s.w('time') - 0.1, s.w('time') + 0.45, t);
  const steps = lin(s.r('S.38') - 0.45, s.r('S.38') + 0.2, t); // you come round your crate
  const youSit = settle(s.r('S.38') + 0.15, s.r('S.38') + 0.75, t);
  const x = kf(t, [[s.w('hallway') + 0.95, comes(t, s)], [s.w('time') - 0.1, THEIR - 200, (u) => u], [s.w('time') + 0.45, THEIR - 5]]);
  const round = lin(s.w('hallway') + 0.95, s.w('time') - 0.1, t);
  const walking = Math.max(1 - lin(s.w('hallway') + 0.2, s.w('hallway') + 0.45, t), 0.8 * Math.sin(Math.PI * round));
  const both = (c, lx, ly, w) => { const low = ly + 320 + 180 * down; crate(c, lx, low, w * 1.36, { tone: 'grey' }); crate(c, lx, low - 200, w * 1.36, { tone: 'grey' }); };
  const you = mix(mix(YOUR - 170, YOUR + 200, steps), YOUR + 5, youSit);
  if (down >= 1) { // both crates stand there, then one is pushed over to you
    const size = (share) => mix(0.79 * SEAT, SEAT, share);
    crate(ctx, THEIR, FOOT + 4, size(pushed), { tone: 'grey' });
    const falls = Math.min(1, pushed * 3.2);
    crate(ctx, mix(THEIR, YOUR, pushed), FOOT + 4 - 0.7 * 0.79 * SEAT * (1 - falls ** 2), size(pushed), { tone: 'grey' });
  }
  longShadow(ctx, you, FOOT, 700, -1.1, 0.06, GREY.ink, 0.5);
  const tells = settle(s.w('come up') - 0.1, s.w('something') + 0.1, t);
  ctx.save(); ctx.translate(you, FOOT);
  held(ctx, '129j you asked', t, 780, (c) => personS(c, 0, 0, 780, { t, ...WHO.you, sit: youSit, ph: (370 * steps) / (STRIDE * 780), amp: 0.8 * Math.sin(Math.PI * steps), arms: youSit > 0.5 ? 'open' : 'down', act: 0.75 * tells + 0.08 * Math.sin(t * 4) * tells, nod: mix(-0.55, 0.3, Math.max(tells, 0.6 * settle(s.w('asks'), s.w('asks') + 0.4, t))), l: 0.15, r: 1, front: 1 }), 15);
  ctx.restore();
  if (t > s.w('finds') - 0.6) {
    longShadow(ctx, x, FOOT, 700, -1.1, 0.06, GREY.ink, 0.45);
    ctx.save(); ctx.translate(x, FOOT);
    held(ctx, '129j asker', t, 760, (c) => personS(c, 0, 0, 760, { t, ...WHO.crate, flip: true, sit: sits, ph: (2560 - x) / (STRIDE * 760), amp: walking, bow: 0.001 + 0.42 * Math.sin(Math.PI * down), arms: down < 1 ? 'carry' : sits > 0.5 ? 'open' : 'down', act: 0.4 + 0.25 * Math.sin((t - s.w('asks')) * 3), low: down, load: down < 1 ? both : null, nod: 0.1, l: 1, r: 0.35 }), 24);
    ctx.restore();
  }
  bubble(ctx, ASK.x, ASK.y, ASK.w, ASK.h, { dir: 1, grow: settle(s.w('asks') - 0.05, s.w('asks') + 0.35, t), full: settle(s.w('asks') + 0.1, s.w('asks') + 0.5, t), t, wide: 6 });
  bubble(ctx, TELL.x, TELL.y, TELL.w, TELL.h, { dir: -1, grow: settle(s.r('S.38') + 0.62, s.r('S.38') + 1.0, t), full: settle(s.w('come up') - 0.1, s.w('something') + 0.2, t), t, wide: 6 });
  // the screwdriver lies on the floor, close to us
  const lies = lin(s.r('S.38') - 0.02, s.r('S.38') + 0.3, t);
  if (lies > 0) { form(ctx, (c) => c.ellipse(1390, 1136, 170 * lies, 11, 0.03, 0, 7), rgba(GREY.ink, 0.5)); screwdriver(ctx, 1230, mix(1050, 1122, lies ** 2), 330, 0.05 + 0.5 * (1 - lies)); }
  beam(ctx, [[2300, 200], [2300, 1000]], [[900, 700], [600, 1300]], { a: 0.16 * open, colour: '#ffd08c' });
  motes(ctx, t, { x: 1200, y: 300, w: 1100, h: 700, count: 22, seed: 61, a: 0.6 * open });
}, (t, s) => [1000, 560, 1350, mix(0.62, 0.46, lin(s.a, s.a + 2, t)), GREY.ink]);
const ASK = { x: 1590, y: 330, w: 330, h: 160 };
const TELL = { x: 1185, y: 330, w: 330, h: 160 };
/** The two bubbles full of light: they become the two windows */
export const twoBubbles = (t, s) => [[TELL, -1], [ASK, 1]].map(([{ x, y, w, h }, dir]) => askShot.on(bubblePath(x, y, w, h, dir))(t, s));
/** Light on its way from a bubble to a window */
export function lightOnItsWay(ctx, outline) {
  const [xs, ys] = [0, 1].map((k) => outline.map((p) => p[k]));
  form(ctx, outline, P.g2, orb((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0.6 * (Math.max(...xs) - Math.min(...xs)), P.g0, 0.9));
}
