// S.14 to S.17: the gate stays shut, the draft hangs in the fence. Beside it Bergmann sits on a crate and asks. Then hands, empty bubbles, and all the crates on which nobody ever sat.
import { art, form, lin, limb, mix, P, personF, rgba, sh, type } from '../../../../bausatz/index.mjs';
import { glow, ground, held } from './s7_parts.mjs';
import { bubble, bubblePath, crate, motes, placed, rect, RUST, RUST_STOPS, seatOf, settle } from './sa_parts.mjs';
import { chances, crowd, WHO } from './signs.mjs';
import { filmed, longShadow, track } from './s4_parts.mjs';

const WIDE = 5600;
const HIGH = 1300;
const FOOT = 985; // where the fence stands
const GATE = { x: 560, w: 860, top: 330 };
const skyArt = () => art('129j flint sky', 3600, HIGH, (c) => c.drawImage(ground('j flint sky', 3600, HIGH, [[2300, 900, 620, 2.6, 0.78], [800, 860, 560, 2.2, 0.62]], { stops: RUST_STOPS, low: 0.26, seed: 931 }), 0, 0), 1);
/** The plant: roofs like saw teeth, three chimneys, a tank on legs. Without a window lit */
export const plantLine = (c, x, y, k = 1, tones = ['#3a2230', '#b8703c', '#1f141f']) => placed(c, x, y, k, 0, (q) => {
  const [base, lit, dark] = tones;
  for (const [cx, w, h] of [[210, 66, 560], [340, 60, 500], [470, 56, 450]]) { form(q, [[cx - w * 0.4, -h], [cx + w * 0.4, -h], [cx + w * 0.56, 0], [cx - w * 0.56, 0]], base, sh(cx + w * 0.6, 0, cx - 6, 0, lit, 0.75)); form(q, rect(cx - w * 0.46, -h + 26, w * 0.92, 18), dark); }
  for (let i = 0; i < 5; i++) form(q, [[600 + i * 230, -150], [600 + i * 230, -300], [830 + i * 230, -190], [830 + i * 230, 0], [600 + i * 230, 0]], base, sh(0, -310, 0, -170, lit, 0.6), sh(600 + i * 230, 0, 660 + i * 230, 0, dark, 0.6));
  form(q, rect(60, -170, 1720, 172), base, sh(0, -180, 0, -90, lit, 0.45));
  for (let i = 0; i < 14; i++) form(q, rect(100 + i * 118, -124, 76, 56), dark);
  for (const dx of [-58, 0, 58]) form(q, limb([[1950 + dx * 0.7, -400], [1950 + dx, 0]], [7, 7]), base, sh(1950 + dx + 12, 0, 1950 + dx, 0, lit, 0.7));
  form(q, (g) => { g.moveTo(1860, -430); g.lineTo(1950, -520); g.lineTo(2040, -430); g.lineTo(2040, -330); g.quadraticCurveTo(1950, -280, 1860, -330); g.closePath(); }, base, sh(2050, 0, 1960, 0, lit, 0.8));
});
const bars = (c, x, w, top, step = 43) => {
  for (let px = x; px <= x + w; px += step) { form(c, rect(px - 6, top, 12, FOOT - top), '#241722', sh(px + 8, 0, px - 3, 0, '#d9924c', 0.75)); form(c, [[px - 11, top + 2], [px, top - 34], [px + 11, top + 2]], '#241722', sh(px + 12, 0, px, 0, '#d9924c', 0.8)); }
  for (const y of [top + 60, FOOT - 90]) form(c, rect(x - 10, y, w + 20, 18), '#241722', sh(0, y - 4, 0, y + 12, '#d9924c', 0.7));
};
const fenceArt = () => art('129j fence', WIDE, HIGH, (c) => {
  form(c, rect(0, FOOT - 24, WIDE, 340), '#5a3831', sh(2800, 940, 2800, 1260, '#d9964c', 0.62));
  const v = chances(932, 400);
  for (let i = 0; i < 130; i++) form(c, (q) => q.ellipse(v[i] * WIDE, FOOT + 10 + 280 * v[i + 130], 8 + 40 * v[i + 260], 2 + 3 * v[i + 260], 0, 0, 7), rgba(i % 2 ? '#e0a060' : RUST.ink, 0.28));
  bars(c, 30, GATE.x - 90, 420);
  bars(c, GATE.x + GATE.w + 90, 2560, 420);
  for (const x of [GATE.x - 40, GATE.x + GATE.w + 40]) { form(c, rect(x - 44, 250, 88, FOOT - 240), '#5a3630', sh(x + 54, 0, x - 10, 0, '#e8ab64', 0.75), sh(x - 50, 0, x - 10, 0, RUST.ink, 0.6)); form(c, rect(x - 58, 222, 116, 34), '#6d4234', sh(0, 216, 0, 250, '#f0bf78', 0.8)); }
  bars(c, GATE.x + 24, GATE.w / 2 - 40, GATE.top, 38); bars(c, GATE.x + GATE.w / 2 + 16, GATE.w / 2 - 40, GATE.top, 38);
  for (const x of [GATE.x + 12, GATE.x + GATE.w / 2 - 12, GATE.x + GATE.w / 2 + 6, GATE.x + GATE.w - 30]) form(c, rect(x, GATE.top - 20, 20, FOOT - GATE.top + 16), '#2f1d28', sh(x + 24, 0, x + 4, 0, '#e0a060', 0.8));
}, 1);
/** Chain and lock on the gate, still swinging a little */
function lock(ctx, t, s) {
  const [x, y] = [GATE.x + GATE.w / 2 + 6, 690];
  for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; form(ctx, (c) => c.ellipse(x - 62 * Math.cos(a), y + 34 * Math.sin(a), 13, 7, a + 1.2, 0, 7), '#7a5a50', sh(x + 60, y - 10, x - 20, y + 30, '#ffd9a0', 0.7)); }
  placed(ctx, x, y + 38, 1, 0.16 * Math.exp(-0.9 * Math.max(0, t - s.a)) * Math.sin(5 * (t - s.a)), (c) => {
    c.strokeStyle = '#a88a72'; c.lineWidth = 11; c.beginPath(); c.arc(0, 22, 21, Math.PI, 0); c.stroke();
    form(c, (q) => q.roundRect(-36, 22, 72, 62, 9), '#8a5a34', sh(44, 0, -10, 0, '#ffe0a0', 0.9)); form(c, (q) => { q.arc(0, 48, 7, 0, 7); q.rect(-3, 50, 6, 18); }, RUST.ink);
  });
}
/** The draft with its two halves of the year: the wind presses it against the bars, two corners flap */
function draft(ctx, x, y, t) {
  const flap = (i) => 9 * Math.sin(t * 5 + i * 1.7) + 5 * Math.sin(t * 8.3 + i);
  placed(ctx, x, y, 1, -0.07 + 0.02 * Math.sin(t * 2.1), (c) => {
    const points = [[-120, -160 + flap(0) * 0.3], [122 + flap(1), -164], [126 + flap(2) * 1.6, 150 + flap(3)], [-116 + flap(4) * 0.4, 164 + flap(5) * 0.5]];
    form(c, points.map(([px, py]) => [px - 16, py + 18]), rgba(RUST.ink, 0.45));
    form(c, points, '#e6d5ac', sh(150, -160, -40, 60, '#fff6dc', 0.85), sh(-140, 190, 0, 40, '#9a7a68', 0.6));
    for (const [k, base] of [[-76, '#8a5230'], [48, '#d79f38']]) { type(c, '6 MONTHS', 0, k + 2, { size: 40, font: 'serif', color: '#2a2146', align: 'center' }); for (let i = 0; i < 6; i++) form(c, rect(-92 + i * 31.5, k + 20, 26, 34), base, sh(0, k + 14, 0, k + 50, '#fff0b8', 0.5)); }
    form(c, [[84 + flap(2), 150], [126 + flap(2) * 1.6, 150 + flap(3)], [118 + flap(1), 104]], '#b89a80');
  });
  for (const px of [-106, 106]) form(ctx, rect(x + px - 6, y - 210, 12, 420), '#241722', sh(x + px + 8, 0, x + px - 3, 0, '#d9924c', 0.75)); // two bars run in front of it
}
const TALK = { x: 2420, y: 1160 };
const LOOKERS = [[3180, 1090, 620, 13, 1, 'carry'], [3520, 1130, 710, 8, 0, 'pocket'], [3860, 1100, 660, 5, 1, 'carry']];
const ROW = Array.from({ length: 9 }, (_, i) => { const k = 0.74 ** i; return { x: 5120 - 640 * k, y: 830 + 330 * k, w: 250 * k, k }; });
const VOID = { x: ROW[0].x + 40, y: 640, w: 520, h: 250 };
export const fenceShot = filmed(track((s) => [
  [s.a - 0.6, 1130, 650, 1.02], [s.w('did it') + 0.1, 1210, 650, 1.07, (u) => u], [s.w('Flint') + 0.05, 2560, 700, 1.0], [s.r('S.16') + 0.1, 2660, 700, 1.0, (u) => u],
  [s.w('no idea') + 0.25, 3500, 700, 1.08], [s.r('S.17') + 0.1, 3600, 700, 1.08, (u) => u], [s.w('asked', 1) + 0.35, 4660, 740, 1.05], [s.b + 0.6, 4700, 720, 1.12, (u) => u],
]), (ctx, t, s) => {
  const here = fenceShot.cam(t, s).at[0];
  ctx.drawImage(skyArt(), (here - 960) * 0.62 - 260, 0, 3600, HIGH);
  plantLine(ctx, 610 + (here - 1130) * 0.45, FOOT + 6, 1.05);
  plantLine(ctx, 2900 + (here - 1130) * 0.38, FOOT + 6, 0.72, ['#4f2f34', '#c98a52', '#2f1d28']);
  ctx.drawImage(fenceArt(), 0, 0, WIDE, HIGH);
  if (t < s.w('no idea') + 0.3) { lock(ctx, t, s); draft(ctx, 1690, 640, t); }
  if (t > s.r('S.15') - 0.2 && t < s.w('no idea') + 0.8) {
    // somebody from the plant, opposite him with his back to us: Bergmann, who asks
    const asks = 0.5 + 0.5 * Math.sin((t - s.w('asked')) * 2.6);
    longShadow(ctx, TALK.x + 420, 1060, 560, -0.8, 0.16, RUST.ink, 0.45);
    crate(ctx, TALK.x + 420, 1062, 214);
    ctx.save(); ctx.translate(TALK.x + 420, 1070);
    held(ctx, '129j asked', t, 640, (c) => personF(c, 0, 0, 640, { t, ...crowd(9), sit: 1, arms: 'carry', hold: 0.25, turn: -0.45, nod: -0.25 + 0.3 * settle(s.w('Flint'), s.w('Flint') + 0.5, t), l: 0.3, r: 1 }), 12);
    ctx.restore();
    longShadow(ctx, TALK.x, TALK.y + 40, 760, -0.8, 0.16, RUST.ink, 0.5);
    crate(ctx, TALK.x, TALK.y + 20, 290);
    personF(ctx, TALK.x, TALK.y + 44, 860, { t, ...WHO.bergmann, back: 1, sit: 1, arms: 'hold', raise: 0.2 + 0.4 * asks, turn: 0.4, lean: 8 * Math.sin(t * 1.1), l: 0.3, r: 1, shade: 0.65 });
    crateFront(ctx, TALK.x, TALK.y + 20, 290);
  }
  if (t > s.r('S.15')) LOOKERS.forEach(([x, y, h, who, sit, arms], i) => {
    if (Math.abs(x - here) > 1300) return;
    longShadow(ctx, x, y, h * (sit ? 0.75 : 1), -0.8, 0.16, RUST.ink, 0.45);
    if (sit) crate(ctx, x, y - 8, 0.34 * h);
    const down = settle(s.r('S.16') - 0.1 + 0.16 * i, s.r('S.16') + 0.35 + 0.16 * i, t);
    ctx.save(); ctx.translate(x, y);
    held(ctx, `129j hands ${i}`, t, h, (c) => personF(c, 0, 0, h, { t: t + i, ...crowd(who), sit, arms, hold: [0.75, 0, 0.35][i] * down + 0.05 * Math.sin(t * 2 + i), nod: [-0.9, 0.55, -0.6][i] * down, turn: [0.1, -0.75, 0.55][i] * down + 0.15 * Math.sin(t * 0.9 + i * 2), lean: [0, -12, 8][i] * down, l: 0.3, r: 1 }), 12);
    ctx.restore();
    bubble(ctx, x + 60, [490, 345, 490][i], 250, 128, { dir: -1, grow: settle(s.w('no idea') - 0.2 + 0.18 * i, s.w('no idea') + 0.25 + 0.18 * i, t), t: t + i });
  });
  if (t > s.r('S.17') - 0.4) {
    glow(ctx, 5120, 800, 700, '#f0bf78', 0.75);
    [...ROW].reverse().forEach(({ x, y, w, k }) => {
      ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * k ** 0.6;
      for (const side of [-0.95, 0.95]) { longShadow(ctx, x + side * w, y, w * 1.4, -1.1, 0.24, RUST.ink, 0.45); crate(ctx, x + side * w, y, w, { tone: k > 0.5 ? 'amber' : 'far' }); }
      ctx.restore();
    });
    bubble(ctx, VOID.x, VOID.y, VOID.w, VOID.h, { dir: -1, grow: settle(s.w('asked', 1) - 0.35, s.w('asked', 1) + 0.15, t), t, wide: 7 });
  }
  motes(ctx, t, { x: here - 960, y: 300, w: 1920, h: 700, count: 20, seed: 4, a: 0.4, colour: P.g1 });
}, (t, s) => [960, 560, 1560, 0.4, RUST.ink]);
/** The front board of a crate again, over the coat of somebody who sits on it with his back to us */
function crateFront(ctx, x, y, w) { ctx.save(); ctx.beginPath(); ctx.rect(x - w, y - seatOf(w) * 0.62, 2 * w, w); ctx.clip(); crate(ctx, x, y, w); ctx.restore(); }
export const gateBox = fenceShot.on(rect(GATE.x, GATE.top - 20, GATE.w, FOOT - GATE.top + 20));
/** The empty bubble over the crates */
export const emptyBubble = fenceShot.on(bubblePath(VOID.x, VOID.y, VOID.w, VOID.h, -1));
/** The shut door on its way to become the shut gate: its boards pull apart into bars */
export function doorToGate(ctx, { x, y, w, h }, share) {
  const [l, top] = [x - w / 2, y - h / 2];
  const count = 22;
  const wide = mix(w / count + 1, 12, lin(0.1, 0.8, share));
  for (let i = 0; i < count; i++) { const px = l + ((i + 0.5) * w) / count; form(ctx, rect(px - wide / 2, top, wide, h), share < 0.5 ? '#5a3630' : '#3a222a', sh(px + wide / 2 + 4, 0, px - wide / 2, 0, '#e0a060', 0.5)); }
  for (const v of [0.02, 0.5, 0.94]) form(ctx, rect(l, top + v * h, w, 0.035 * h), '#3a222a', sh(0, top + v * h - 3, 0, top + v * h + 16, '#e0a060', 0.6));
}
