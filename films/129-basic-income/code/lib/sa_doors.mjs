// S.12, S.13: two doors, one behind the other, on each of them the word REALLY. Behind the first stands a party made of painted boards, the second stays shut.
import { art, form, lin, limb, mix, orb, P, personF, q4, rgba, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { crowd } from './signs.mjs';
import { glow, ground, held } from './s7_parts.mjs';
import { beam, bubble, motes, rect, RUST, RUST_STOPS, settle, onQuad } from './sa_parts.mjs';

import { filmed, longShadow, track } from './s4_parts.mjs';

const WIDE = 3000;
const HIGH = 1400;
const DOOR = { w: 430, h: 800 };
const ONE = { x: 700, y: 1040 }; // lower left corner of its opening
const TWO = { x: 1960, y: 1000 };
const doorArt = (open) => art(`129j door ${open}`, DOOR.w, DOOR.h, (c) => {
  const [base, lit, dark] = open ? ['#3a2230', '#8a5230', '#150f1e'] : ['#8a5236', '#f0b870', '#3f262c'];
  form(c, rect(0, 0, DOOR.w, DOOR.h), base, sh(DOOR.w + 40, -40, 60, 400, lit, 0.55), sh(-20, 0, 160, 0, dark, 0.75));
  for (const [y, h] of [[46, 210], [292, 200], [528, 230]]) form(c, rect(44, y, DOOR.w - 88, h), dark, sh(DOOR.w, y + h, DOOR.w - 130, y + h - 90, lit, 0.35));
  if (!open) form(c, (q) => q.arc(DOOR.w - 40, 420, 17, 0, 7), P.g3, orb(DOOR.w - 44, 414, 16, P.g0, 1));
}, 1);
const frameArt = () => art('129j door frame', 560, 880, (c) => {
  form(c, [[0, 0], [560, 0], [560, 880], [496, 880], [496, 70], [64, 70], [64, 880], [0, 880]], '#6a4034', sh(570, 0, 500, 60, '#f0bf78', 0.75), sh(-10, 0, 50, 0, '#150f1e', 0.6), sh(0, 90, 0, 30, '#150f1e', 0.6));
}, 1);
const setArt = () => art('129j party set', 1160, 900, (c) => { // painted boards, propped up from behind
  for (const x of [930, 1050]) form(c, limb([[x, 60], [x + 90, 900]], [9, 9]), '#7a5038', sh(x + 40, 0, x, 0, '#f0bf78', 0.7));
  for (const y of [180, 420, 660]) form(c, limb([[880, y], [1090, y + 60]], [8, 8]), '#7a5038', sh(0, y - 10, 0, y + 30, '#f0bf78', 0.6));
  form(c, rect(0, 40, 890, 830), '#8a4a5c', orb(430, 330, 420, '#ffd08c', 0.85), sh(0, 900, 0, 560, '#3a1f3a', 0.8));
  form(c, rect(880, 40, 14, 830), '#d9b48a');
  for (let i = 0; i < 3; i++) { // garlands
    const x = i * 296;
    c.strokeStyle = '#f4d9a0'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 90); c.quadraticCurveTo(x + 148, 210, x + 296, 90); c.stroke();
    for (let k = 1; k < 7; k++) { const u = k / 7; const [px, py] = [x + 296 * u, 90 + 240 * u * (1 - u)]; form(c, [[px - 16, py], [px + 16, py], [px, py + 34]], ['#e8b04c', '#5f9a9c', '#f4e6c4'][(k + i) % 3]); }
  }
  for (const [x, h, tone] of [[150, 470, '#4a2a4c'], [330, 510, '#5c3450'], [610, 480, '#4a2a4c'], [780, 520, '#5c3450']]) { // painted guests, flat as paper
    form(c, (q) => { q.arc(x, 860 - h, 40, 0, 7); q.moveTo(x - 80, 870); q.quadraticCurveTo(x - 90, 910 - h, x, 905 - h); q.quadraticCurveTo(x + 90, 910 - h, x + 80, 870); q.closePath(); }, tone, sh(x + 100, 0, x, 0, '#c98a78', 0.4));
  }
}, 1);
const stageArt = () => art('129j door stage', WIDE, HIGH, (c) => {
  c.drawImage(ground('j door night', WIDE, HIGH, [[1180, 640, 560, 1.6, 0.66], [2180, 620, 560, 1.4, 0.74]], { stops: RUST_STOPS, low: 0.17, seed: 921 }), 0, 0);
  form(c, rect(0, 985, WIDE, HIGH - 985), '#4a2c2a', sh(1500, 960, 1500, 1280, '#d9964c', 0.6));
  for (let i = -14; i <= 14; i++) form(c, [[1500 + i * 130, 985], [1504 + i * 130, 985], [1510 + i * 330, HIGH], [1500 + i * 330, HIGH]], rgba(RUST.ink, 0.5));
}, 1);
const glass = (c, t) => { // a champagne glass in the hand
  form(c, (q) => { q.moveTo(-17, -128); q.lineTo(17, -128); q.quadraticCurveTo(15, -40, 3, -26); q.lineTo(3, 34); q.lineTo(22, 42); q.lineTo(-22, 42); q.lineTo(-3, 34); q.lineTo(-3, -26); q.quadraticCurveTo(-15, -40, -17, -128); }, rgba('#fff4dc', 0.55));
  form(c, (q) => { q.moveTo(-16, -104); q.lineTo(16, -104); q.quadraticCurveTo(12, -44, 0, -32); q.quadraticCurveTo(-12, -44, -16, -104); }, P.g2, sh(-18, 0, 6, 0, P.g0, 0.9));
  for (let i = 0; i < 4; i++) form(c, (q) => q.arc(-7 + 5 * i, -40 - ((t * 60 + i * 23) % 60), 2.4, 0, 7), P.g0);
};
const label = (c, x, y, share) => type(c, 'REALLY', x, y, { size: 122, align: 'center', color: '#ffe3b0', a: share });
/** Where the word stands on a door, on the picture */
const wordOn = ({ x, y }) => rect(x + 54, y - DOOR.h + 330 - 82, 322, 82);

/** A door in its frame. wide 0 = shut, 1 = swung open to us, out(c) = what one sees through it */
function door(ctx, { x, y }, wide, on, t, out, word) {
  ctx.drawImage(frameArt(), x - 64, y - DOOR.h - 72, 560, 880);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y - DOOR.h, DOOR.w, DOOR.h); ctx.clip();
  out(ctx);
  ctx.restore();
  glow(ctx, x + DOOR.w / 2, y + 6, 330, P.amber, on * (0.75 + 0.12 * Math.sin(t * 2.3)));
  const turned = wide * 1.92;
  const free = x + DOOR.w * Math.cos(turned);
  const more = 74 * Math.sin(turned);
  const leaf = [[x, y - DOOR.h], [free, y - DOOR.h - more], [free, y + more], [x, y]];
  form(ctx, leaf, '#3a2230');
  ctx.save();
  ctx.beginPath(); leaf.forEach((p) => ctx.lineTo(...p)); ctx.clip();
  onQuad(ctx, leaf, DOOR.w, DOOR.h, (c) => { if (Math.abs(Math.cos(turned)) > 0.02) { c.drawImage(doorArt(Math.cos(turned) < 0), 0, -40, DOOR.w, DOOR.h + 80); if (word > 0 && Math.cos(turned) > 0) label(c, DOOR.w / 2, 330, word); } });
  ctx.restore();
  if (on > 0) { form(ctx, rect(x, y - 8, DOOR.w, 9), P.g1); form(ctx, rect(x + DOOR.w - 4, y - DOOR.h, 6, DOOR.h), P.g2); }
}

export const doorShot = filmed(track((s) => [
  [s.a - 0.6, 1560, 690, 0.84], [s.w('twice') + 0.2, 1540, 690, 0.86, (u) => u], [s.w('say it once') + 0.5, 1130, 700, 1.12], [s.w('people') + 0.3, 1180, 700, 1.17, (u) => u], [s.b + 0.45, 2170, 640, 1.2],
]), (ctx, t, s) => {
  ctx.drawImage(stageArt(), 0, 0, WIDE, HIGH);
  form(ctx, rect(WIDE - 2, -400, 1600, 1386), '#2f1c26'); form(ctx, rect(WIDE - 2, 985, 1600, 900), '#4a2c2a'); // the way to the gate looks past the end of the wall
  const word = doorShot.gone ? 0 : 1;
  const opens = q4(lin(s.w('say it once') - 0.1, s.w('answer') + 0.1, t));
  ctx.drawImage(setArt(), 640, 210, 1160, 900 * 0.89); // it sticks out beside the frame: only boards
  form(ctx, rect(ONE.x + DOOR.w + 60, 230, 700, 756), rgba(RUST.ink, 0.6 * (1 - opens))); // dark until the first door opens
  longShadow(ctx, TWO.x + DOOR.w / 2, TWO.y + 6, 700, -0.35, 0.3, RUST.ink, 0.4);
  door(ctx, TWO, 0, 0.9, t, () => {}, word);
  const comes = settle(s.w('say it once') + 0.35, s.w('answer') + 0.15, t);
  const steps = lin(0.7, 1, comes); // over the threshold, towards us
  const guest = (c) => {
    if (comes <= 0) return;
    const [gx, gy] = [mix(880, 935, steps), mix(1030, 1100, steps)];
    longShadow(c, gx, gy, 700, -0.5, 0.18, RUST.ink, 0.45);
    c.save(); c.translate(gx, gy);
    held(c, '129j guest', t, 690, (q) => personF(q, 0, 0, 690, { t, ...crowd(4), arms: 'hold', raise: 0.45 + 0.4 * xo(lin(s.w('parties') - 0.3, s.w('parties') + 0.2, t)), thing: glass, turn: 0.35 + 0.15 * Math.sin(t * 1.4), nod: 0.15, lean: 10 * Math.sin(t * 1.2), ph: t * 0.8, amp: 0.5 * (1 - comes), l: 0.4, r: 1 }), 15);
    c.restore();
  };
  door(ctx, ONE, opens, 0, t, (c) => { c.drawImage(setArt(), 640, 210, 1160, 900 * 0.89); if (steps <= 0) guest(c); }, word);
  if (steps > 0) guest(ctx);
  if (comes > 0) {
    const says = settle(s.w('answer') - 0.05, s.w('answer') + 0.4, t);
    bubble(ctx, 1370, 408, 480, 200, { dir: -1, grow: says, t });
    words(ctx, t, [{ w: 'TRAVEL', t: s.w('answer') + 0.25 }, { w: 'MORE', t: s.w('answer') + 0.45 }], 1370, 434, { size: 78, align: 'center', color: '#fff0cc' });
  }
  beam(ctx, [[1100, 0], [1500, 0]], [[620, 1300], [1500, 1300]], { a: 0.13 });
  motes(ctx, t, { x: 1750, y: 250, w: 900, h: 800, count: 22, seed: 12, a: 0.5 });
}, (t, s) => [960, 560, 1480, 0.38, RUST.ink]);
/** The two words on the doors, and the door that stays shut */
export const doorWords = (t, s) => [ONE, TWO].map((which) => doorShot.on(wordOn(which))(t, s));
export const shutDoor = doorShot.on(rect(TWO.x, TWO.y - DOOR.h, DOOR.w, DOOR.h));
/** On the way from the sky to the doors: the word REALLY in an outline */
export function reallyOnItsWay(ctx, outline) {
  const [[x0], [x1], [, y]] = outline;
  type(ctx, 'REALLY', (x0 + x1) / 2, y, { size: ((x1 - x0) / 322) * 122, align: 'center', color: '#fff0cc' });
}
