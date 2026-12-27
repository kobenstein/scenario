// S.12 · The sheet from the ring is your phone. You type YES on its line and send it, and the answer runs up the garden path: its lamps go on one after the other, like a small runway.
import { circlePts, form, glide, H, halo, lin, mix, P, prng, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { land, sky } from './s6_cab.mjs';
import { DOOR, garden, PATH, sleepingLand, standsAt, yourHouse } from './s6_house.mjs';
import { inSteps, typeOn } from './s6_teile.mjs';

export function pathPlan(s) {
  const write = s.w('write back');
  const tonight = s.w('tonight');
  return { start: s.r('S.12'), you: s.w('is you'), taps: [write - 0.04, write + 0.13, write + 0.3], tonight, sent: tonight - 0.06, end: s.r('S.13') };
}
export const HOME = standsAt([-DOOR, 7.7]); // the door is at x = 0, the path runs straight towards us

// ── the garden ──
/** Where the camera stands and looks, as the options of eye() */
export function pathLens(t, s) {
  const p = pathPlan(s);
  const near = glide(t, [[p.start - 0.8, 0], [p.end + 0.8, 1]]);
  return { at: [0, 2.0, -13.6 + 0.9 * near], f: 1250, cx: 716, pitch: -0.03, near: 0.4 };
}
export const pathCamera = (t, s) => eye(pathLens(t, s));
/** The answer on its way: how far up the path it is at time t, in metres in front of the door, or null */
const runs = (t, p) => { const u = t - p.sent - 0.12; return u < 0 ? null : 19 - 21 * u; };
/** Light of the pair of lamps i, 0 = next to the door */
export const pathLight = (t, p) => (i) => { const at = p.sent + 0.12 + (19 - (PATH.first + PATH.step * i)) / 21; return s2(lin(at - 0.02, at + 0.16, t)); };
/** The same camera, but what stands there has another size */
export const grown = (see, size) => (size === 1 ? see : Object.assign((point) => { const [x, y, k, deep] = see(point); return [x, y, k * size, deep]; }, see));
/**
 * The garden in its own metres. For the way out: home = the camera for the house, the trees and the others when they have moved away, there 0..1 = how much of them one sees · size = how large flowers and lights still are
 * stones 0..1 = how much of the path is left · ground() draws something flat under the path · lamps() draws other lamps instead of the ones of the path
 * For the way in: cyan 0..1 = how much of the light of S.11 still lies on the house, when the two rings hang over it
 */
export function gardenAtNight(ctx, see, t, p, { home = see, size = 1, there = 1, stones = 1, ground = null, lamps = null, cyan = 0 } = {}) {
  const arrived = s2(lin(p.sent + 0.98, p.sent + 1.2, t));
  const own = grown(see, size);
  const faint = (draw) => { if (there <= 0) return; ctx.save(); ctx.globalAlpha *= there; draw(); ctx.restore(); };
  faint(() => sleepingLand(ctx, home));
  ground?.();
  if (stones > 0) garden(ctx, own, HOME, { on: pathLight(t, p), glow: mix(mix(0.5, 0.9, arrived), 1, cyan) * stones, stones, lamps: !lamps });
  lamps?.();
  faint(() => yourHouse(ctx, home, HOME, t, { glow: mix(mix(0.55, 1, arrived), 1, cyan), on: mix(mix(0.25, 1, arrived), 1, cyan), sky: [inSteps('#8fb0f0', '#7fd8f6', cyan), mix(0.35, 0.7, cyan)] }));
  if (size > 0.12) flowers(ctx, own, t, pathLight(t, p));
  const way = runs(t, p);
  if (way !== null && way > -0.3) {
    const [x, y, k] = own(HOME.put([way, 0.5 + 0.5 * lin(3, 0, way), DOOR]));
    const a = lin(-0.3, 0.6, way) * lin(19.5, 17, way);
    halo(ctx, x, y, 1.1 * k + 26, '#ffd27a', a, { grain: 0.2 });
    form(ctx, circlePts(x, y, 0.09 * k + 3.5, 20), rgba('#fffbe2', a));
  }
}
/** White flowers along the path. They are seen when the lamp next to them is on */
function flowers(ctx, see, t, on) {
  const random = prng(212);
  for (let i = 0; i < 130; i++) {
    const [side, out, off, size, tone] = [random() < 0.5 ? -1 : 1, 1 + 19 * random(), 0.35 + 2.4 * random() ** 1.6, 0.05 + 0.05 * random(), Math.floor(3 * random())];
    const [x, y, k, deep] = see(HOME.put([out, 0, DOOR + side * (PATH.half + 0.3 + off)]));
    const high = (0.16 + 1.6 * size) * k;
    if (deep < 1.4 || x < -40 || x > W + 40 || y - high - size * k > H + 10) continue; // its blossom leaves the picture last
    const pair = Math.max(0, Math.min(PATH.lamps - 1, (out - PATH.first) / PATH.step));
    const light = on(Math.round(pair)) * Math.exp(-0.55 * off);
    const sway = 0.012 * k * Math.sin(1.5 * t + i);
    const petal = inSteps(['#3c3c92', '#45409a', '#3a4aa0'][tone], ['#fff3d4', '#ffd9c0', '#f1e4ff'][tone], light, 6);
    form(ctx, [[x - 0.008 * k, y, 1], [x + sway, y - high, 1], [x + 0.008 * k, y, 1]], inSteps('#1b1c60', '#c98a4a', light, 6));
    if (size * k < 6) { form(ctx, circlePts(x + sway, y - high, 0.8 * size * k, 12), petal); continue; }
    for (let j = 0; j < 5; j++) { const a = i + (j / 5) * 2 * Math.PI; form(ctx, circlePts(x + sway + 0.5 * size * k * Math.cos(a), y - high + 0.42 * size * k * Math.sin(a), 0.42 * size * k, 14), petal); }
    form(ctx, circlePts(x + sway, y - high, 0.26 * size * k, 12), inSteps('#6a5fc0', '#f2b24a', light, 6));
  }
}

// ── the phone ──
/** It in the picture: middle, width and height of the screen, turn */
export const PHONE = { x: 1492, y: 514, w: 452, h: 880, turn: -0.045, round: 54, rim: 17 };
/** The place of (u, v) on the screen of the phone, both 0..1 */
export const onPhone = (u, v, { x, y, w, h, turn } = PHONE) => {
  const [dx, dy] = [(u - 0.5) * w, (v - 0.5) * h];
  return [x + dx * Math.cos(turn) - dy * Math.sin(turn), y + dx * Math.sin(turn) + dy * Math.cos(turn)];
};
const LINE = { sheet: 0.892, phone: 0.52 }; // the line that waits for a name
const PRINT = [[0.12, 0.56, 0.475, 0.51, 0.1, 0.135], [0.12, 0.88, 0.556, 0.572, 0.19, 0.204], [0.12, 0.83, 0.608, 0.624, 0.232, 0.246], [0.12, 0.87, 0.66, 0.676, 0.274, 0.288], [0.12, 0.68, 0.713, 0.729, 0.316, 0.33]];
const KEYS = [[0, 5], [1, 4], [0, 6]]; // row and place of the three keys that you press
const keyAt = (row, i) => [0.5 + (i - (6 - row) / 2) * 0.128, 0.735 + 0.078 * row];
/**
 * A sheet of paper that can be a phone. at(u, v) → [x, y] = its surface · phone 0..1 = how much of it is a phone already · yes(i) 0..1 = how much of each letter of YES one can see
 * press 0..1 = the golden button is held down, sent 0..1 = the answer is on its way, keys(i) 0..1 = light on the three keys, ring(i) 0..1 = the ring of light that runs out from each of them
 */
export function paperPhone(c, at, { phone = 1, yes = () => 0, press = 0, sent = 0, keys = () => 0, ring = () => 0 } = {}) {
  const edge = (grow, r) => { // the outline, grown by so many px of the phone
    const [gu, gv, ru, rv] = [grow / PHONE.w, grow / PHONE.h, r / PHONE.w, r / PHONE.h];
    const out = [];
    const corner = (u, v, from) => { for (let i = 0; i <= 8; i++) { const a = from + (i / 8) * (Math.PI / 2); out.push(at(u + ru * Math.cos(a), v + rv * Math.sin(a))); } };
    const side = (u0, v0, u1, v1) => { for (let i = 1; i < 14; i++) out.push(at(mix(u0, u1, i / 14), mix(v0, v1, i / 14))); };
    const [l, t, rr, b] = [-gu, -gv, 1 + gu, 1 + gv];
    corner(rr - ru, b - rv, 0);
    side(rr - ru, b, l + ru, b);
    corner(l + ru, b - rv, Math.PI / 2);
    side(l, b - rv, l, t + rv);
    corner(l + ru, t + rv, Math.PI);
    side(l + ru, t, rr - ru, t);
    corner(rr - ru, t + rv, 1.5 * Math.PI);
    side(rr, t + rv, rr, b - rv);
    return out;
  };
  const path = (points) => (q) => { points.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); };
  const [top, foot, left, right] = [at(0.5, 0), at(0.5, 1), at(0, 0.5), at(1, 0.5)];
  const rim = PHONE.rim * smooth(0.45, 1, phone);
  const r = PHONE.round * smooth(0.3, 0.95, phone);
  if (rim > 0.3) form(c, path(edge(rim, r + 0.7 * rim)), '#1a1450', sh(right[0] + 30, right[1], mix(right[0], left[0], 0.12), right[1], '#8f86ea', 0.75), sh(left[0] - 30, left[1], mix(left[0], right[0], 0.06), left[1], '#5a4fb0', 0.7));
  form(c, path(edge(0, r)), '#f9f2de', sh(foot[0], foot[1], mix(foot[0], top[0], 0.9), mix(foot[1], top[1], 0.9), inSteps('#a39cc9', '#e9cfa8', phone), mix(0.75, 0.55, phone)), sh(top[0], top[1], mix(top[0], foot[0], 0.35), mix(top[1], foot[1], 0.35), '#ffffff', 0.7 * phone));
  const print = (u0, u1, v0, v1, tone, a = 1) => { if (a > 0) form(c, path([at(u0, v0), at(mix(u0, u1, 0.5), v0), at(u1, v0), at(u1, v1), at(mix(u0, u1, 0.5), v1), at(u0, v1)]), rgba(tone, a)); };
  PRINT.forEach(([u0, u1, a0, a1, b0, b1], i) => print(u0, u1, mix(a0, b0, phone), mix(a1, b1, phone), i ? '#7d76b4' : '#4a4390', i ? 0.75 : 0.95));
  const line = mix(LINE.sheet, LINE.phone, phone);
  print(0.24, 0.88, line - 0.004 * mix(1.3, 0.6, phone), line + 0.004 * mix(1.3, 0.6, phone), '#2a2470');
  for (const side of [-1, 1]) { // the cross in front of it
    const [cu, cv, du, dv] = [0.155, line - mix(0.022, 0.014, phone), 0.036, mix(0.021, 0.0185, phone)];
    form(c, path([at(cu - side * du - 0.008, cv - dv), at(cu - side * du + 0.012, cv - dv), at(cu + side * du + 0.012, cv + dv), at(cu + side * du - 0.008, cv + dv)]), '#2a2470');
  }
  const there = smooth(0.7, 1, phone);
  if (there <= 0) return;
  // the keys, without letters: three rows
  for (let row = 0; row < 3; row++) for (let i = 0; i < 7 - row; i++) {
    const [u, v] = keyAt(row, i);
    const hit = KEYS.findIndex(([a, b]) => a === row && b === i);
    print(u - 0.054, u + 0.054, v - 0.028, v + 0.028, inSteps('#d8cbe4', '#ffc95e', hit < 0 ? 0 : keys(hit), 6), there);
  }
  const round = (u, v, size) => (q) => { for (let i = 0; i < 40; i++) { const a = (i / 40) * 2 * Math.PI; const [x, y] = at(u + (size * Math.cos(a)) / PHONE.w, v + (size * Math.sin(a)) / PHONE.h); if (i) q.lineTo(x, y); else q.moveTo(x, y); } q.closePath(); };
  KEYS.forEach(([row, i], n) => { // where the thumb touches, a ring runs out
    const share = ring(n);
    if (share <= 0 || share >= 1) return;
    const [u, v] = keyAt(row, i);
    const size = mix(34, 96, share);
    form(c, (q) => { round(u, v, size)(q); round(u, v, Math.max(1, size - 15 * (1 - share)))(q); }, null, (q) => { q.fillStyle = rgba('#e2a02f', 0.9 * (1 - share)); q.fill('evenodd'); });
  });
  // YES on the line
  typeOn(c, (x, v) => at(0.3 + x / PHONE.w, line - 0.012 - v / PHONE.h), 'YES', { size: 176, weight: 700, align: 'left', color: '#1c1a66', there: yes });
  // the golden button at its end
  const b = BUTTON;
  const size = b.r * there * (1 - 0.1 * press);
  const [bx, by] = at(b.u, b.v);
  form(c, round(b.u, b.v + 0.006, size + 3), '#8a5a22');
  form(c, round(b.u, b.v + 0.004 * press, size), inSteps('#e0a53e', '#ffd76a', Math.max(press, sent)), sh(bx, by + size, bx, by - 0.4 * size, '#9a6424', 0.7 * (1 - press)));
  const wing = 0.44 * size;
  form(c, path([[-0.7, -0.72], [0.95, 0], [-0.7, 0.72], [-0.34, 0]].map(([dx, dy]) => at(b.u + (dx * wing) / PHONE.w, b.v + 0.004 * press + (dy * wing) / PHONE.h))), '#4a2407');
  if (sent > 0 && sent < 1) halo(c, bx, by, 60 + 260 * sent, '#ffc452', 0.9 * (1 - sent), { grain: 0.3 });
}
const BUTTON = { u: 0.8, v: 0.615, r: 38 };

// ── your hand ──
const HAND = { look: CAST.you, side: 'right', yaw: 2, pitch: 0.6, roll: -27, l: 0.9, r: 0.35, top: 0.5, shade: 0.8 };
const SIZE = 830;
const thumbAt = (reach, up) => mixPose(mixPose(POSE.phone, POSE.phoneFar, reach), POSE.phoneUp, up);
/** The hand that holds it, in two parts: draw 'behind', then the phone, then 'before'. [dx, dy] = where it still is on its way */
export function holdingHand(c, part, t, p, [dx, dy] = [0, 0]) {
  const { reach, up } = thumb(t, p);
  const pose = thumbAt(reach, up);
  // its palm lies where the thumb in its middle place touches the button
  const [bx, by] = onPhone(BUTTON.u, BUTTON.v);
  const [x, y] = aim([bx, by + 6], 'thumb', SIZE, { ...HAND, pose: thumbAt(1.5, 0) });
  const options = { ...HAND, pose, elbow: [x + 520, y + 900] };
  c.save();
  c.translate(dx, dy);
  if (part === 'behind') hand(c, x, y, SIZE, { ...options, only: 'behind' });
  else { // only the thumb lies in front of it, the fingers are behind
    c.beginPath();
    [[0.7, 0.55], [3, 0.55], [3, 2.4], [0.3, 2.4], [0.3, 1], [0.635, 0.86], [0.635, 0.7]].forEach(([u, v], i) => (i ? c.lineTo(...onPhone(u, v)) : c.moveTo(...onPhone(u, v))));
    c.closePath();
    c.clip();
    hand(c, x, y, SIZE, { ...options, only: 'before' });
  }
  c.restore();
}
/** What the thumb does: three keys, then the button */
function thumb(t, p) {
  const [a, b, d] = p.taps;
  const reach = glide(t, [[a - 0.3, 1.2], [a - 0.04, -0.7], [a + 0.03, -0.7], [b - 0.03, -1.5], [b + 0.03, -1.5], [d - 0.03, 0.1], [d + 0.04, 0.1], [p.sent - 0.05, 1.5], [p.sent + 0.5, 1.5]]);
  const down = [a, b, d, p.sent].reduce((most, at) => Math.max(most, s2(lin(at - 0.07, at, t)) * (1 - s2(lin(at + 0.05, at + 0.14, t)))), 0);
  return { reach, up: 0.55 * (1 - down) };
}
/** How far the answer is written, for paperPhone() */
export const written = (t, p) => ({
  yes: (i) => s2(lin(p.taps[i] - 0.01, p.taps[i] + 0.09, t)), keys: (i) => s2(lin(p.taps[i] - 0.04, p.taps[i], t)) * (1 - s2(lin(p.taps[i] + 0.1, p.taps[i] + 0.3, t))), ring: (i) => lin(p.taps[i], p.taps[i] + 0.34, t),
  press: s2(lin(p.sent - 0.06, p.sent, t)) * (1 - s2(lin(p.sent + 0.1, p.sent + 0.22, t))), sent: lin(p.sent, p.sent + 0.6, t),
});

/** S.12. For the way in: see = a camera that is still on its way, cyan as in gardenAtNight(), held = whether the phone and the hand are drawn */
export function pathPicture(ctx, t, s, { see = pathCamera(t, s), cyan = 0, held = true } = {}) {
  see.horizon = see([0, see.at[1], 5000])[1];
  sky(ctx, see.horizon, 1);
  land(ctx, see, 1);
  gardenAtNight(ctx, see, t, pathPlan(s), { cyan });
  if (held) phoneInHand(ctx, t, s);
}
const swayAt = (t) => [3 * Math.sin(0.9 * t), 5 * Math.sin(1.25 * t + 1)];
/**
 * Phone and hand on top. drop = px they have sunk already · for the way in: from(u, v) → [x, y] = the surface of the sheet it was, share(v) 0..1 = how much of the way each line of it has done, phone 0..1 as in paperPhone(),
 * reach = px the hand is still away · a = how much of the sheet one can see
 */
export function phoneInHand(ctx, t, s, { drop = [0, 0], from = null, share = () => 1, phone = 1, reach = [0, 0], a = 1 } = {}) {
  const p = pathPlan(s);
  const sway = swayAt(t);
  const at = from ? (u, v) => { const [e, one, two] = [share(v), from(u, v), onPhone(u, v)]; return [mix(one[0] - sway[0], two[0], e), mix(one[1] - sway[1], two[1], e)]; } : onPhone;
  ctx.save();
  ctx.translate(sway[0] + drop[0], sway[1] + drop[1]);
  const [x, y] = at(0.5, 0.5);
  halo(ctx, x, y, 760, '#6a62d8', 0.5 * phone, { grain: 0.4 });
  holdingHand(ctx, 'behind', t, p, reach);
  ctx.save();
  ctx.globalAlpha *= a;
  paperPhone(ctx, at, { phone, ...written(t, p) });
  ctx.restore();
  holdingHand(ctx, 'before', t, p, reach);
  ctx.restore();
}
