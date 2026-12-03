// Film 79 v2 · THE FOUR WAYS, made unmistakable (feedback 3.12.: the four scenarios blurred into each other).
// Each way has its own SIGNATURE (accent colour + a simple line icon) and a 4-slot TRACKER that ticks through 1 → 2 → 3 → 4:
//   way 1 LOSS OF CONTROL  cold red     · a switch cut to OFF whose lamp stays on
//   way 2 BIOWEAPON        pale green   · one corked test tube
//   way 3 RACE AND WAR     amber-orange · two radar screens facing each other
//   way 4 THE SLOW SLIDE   grey-violet  · an empty voting booth
// The tracker lives in the HUD (scenes/hud.mjs, small, next to the HUD cylinder). On each chapter spin it GROWS out of the HUD into the
// chapter card (WAY n OF 4 + the name, scenes c02/c04/c05/c06 call cardText), the highlight steps to the new slot, and it shrinks back.
// At the end of each way the finished slot gets a tick (DONE). Way 1: the tracker is born from the four icons of the ladder (F.04 → F.05, c02).
// Exports: WAY, icon, slot, slotXY, cards, DONE_AT, trackerState, drawTracker, cardText, CARD
import * as K from './f79_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, expoOut, expoIn, quartIO, sineIO } = K;
export const WAY = [
  { n: 1, name: 'LOSS OF CONTROL', title: 'Loss of control', col: '#ff5d78', icon: 'switch' },
  { n: 2, name: 'BIOWEAPON', title: 'Bioweapon', col: '#9fe3b6', icon: 'tube' },
  { n: 3, name: 'RACE AND WAR', title: 'Race and war', col: '#ffa94d', icon: 'radar' },
  { n: 4, name: 'THE SLOW SLIDE', title: 'The slow slide', col: '#ac9fe4', icon: 'booth' },
];
const SUB = '#a9b2d8', REST = '#6a74a8';
// ---------------------------------------------------------------- the icons (line drawings in a unit box, centred on x, y, box size s)
export function icon(ctx, t, i, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 1) return; const col = o.col ?? WAY[i].col;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1.4 / s, .062); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const glow = (gx, gy, r, k) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, gx, gy, r, [[0, rgba(col, .55 * k)], [1, rgba(col, 0)]]); ctx.fillRect(gx - r, gy - r, 2 * r, 2 * r); ctx.restore(); };
  if (i === 0) {   // a wall switch cut to OFF (lever down) · its cable cut · the lamp above stays ON
    ctx.beginPath(); ctx.roundRect(-.34, -.18, .4, .58, .07); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-.2, -.06, .12, .34, .05); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-.14, .1); ctx.lineTo(-.14, .3); ctx.stroke(); ctx.beginPath(); ctx.arc(-.14, .3, .055, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(.06, -.02); ctx.lineTo(.14, -.02); ctx.moveTo(.2, -.02); ctx.lineTo(.3, -.02); ctx.lineTo(.3, -.16); ctx.stroke();   // cable with a cut
    ctx.beginPath(); ctx.moveTo(.13, .04); ctx.lineTo(.17, -.08); ctx.moveTo(.19, .04); ctx.lineTo(.23, -.08); ctx.stroke();
    const br = .9 + .1 * Math.sin(t * 2.1); glow(.3, -.3, .3, br);
    ctx.beginPath(); ctx.arc(.3, -.3, .1, 0, 7); ctx.fill();
    for (const ang of [-2.4, -1.57, -.75, 0]) { ctx.beginPath(); ctx.moveTo(.3 + Math.cos(ang) * .15, -.3 + Math.sin(ang) * .15); ctx.lineTo(.3 + Math.cos(ang) * .2, -.3 + Math.sin(ang) * .2); ctx.stroke(); }
  } else if (i === 1) {   // one corked test tube, slightly tilted, a little liquid
    ctx.rotate(.32 + .03 * Math.sin(t * .8));
    ctx.save(); ctx.beginPath(); ctx.moveTo(-.11, -.26); ctx.lineTo(-.11, .25); ctx.arc(0, .25, .11, Math.PI, 0, true); ctx.lineTo(.11, -.26); ctx.clip();
    ctx.globalAlpha *= .5; ctx.fillRect(-.12, .1 + .012 * Math.sin(t * 1.3), .24, .3); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-.11, -.26); ctx.lineTo(-.11, .25); ctx.arc(0, .25, .11, Math.PI, 0, true); ctx.lineTo(.11, -.26); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-.16, -.26); ctx.lineTo(.16, -.26); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-.1, -.43, .2, .15, .03); ctx.fill();   // the cork
  } else if (i === 2) {   // two radar screens on stands, facing each other, their sweeps pointing at each other
    for (const sd of [-1, 1]) { const cx = sd * .25, sw = (sd < 0 ? 0 : Math.PI) + .35 * Math.sin(t * 1.6 + (sd > 0 ? 1.4 : 0));
      ctx.beginPath(); ctx.arc(cx, -.04, .19, 0, 7); ctx.stroke();
      ctx.save(); ctx.globalAlpha *= .5; ctx.beginPath(); ctx.arc(cx, -.04, .09, 0, 7); ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(cx, -.04); ctx.lineTo(cx + Math.cos(sw) * .17, -.04 + Math.sin(sw) * .17); ctx.stroke();
      ctx.save(); ctx.globalAlpha *= .35; ctx.beginPath(); ctx.moveTo(cx, -.04); ctx.arc(cx, -.04, .17, sw - .7 * Math.sign(-sd || 1), sw, sd > 0); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(cx, .15); ctx.lineTo(cx, .3); ctx.moveTo(cx - .1, .3); ctx.lineTo(cx + .1, .3); ctx.stroke(); }
  } else {   // an empty voting booth: roof, frame, the curtain pulled aside, a shelf, nobody inside
    ctx.beginPath(); ctx.roundRect(-.36, -.4, .72, .1, .02); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-.3, -.3); ctx.lineTo(-.3, .38); ctx.moveTo(.3, -.3); ctx.lineTo(.3, .38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(.0, .02); ctx.lineTo(.3, .02); ctx.stroke();   // the shelf
    for (let k = 0; k < 3; k++) { const x0 = -.27 + k * .055, sway = .012 * Math.sin(t * .9 + k); ctx.beginPath(); ctx.moveTo(x0, -.3);
      ctx.bezierCurveTo(x0 + .03 + sway, -.12, x0 - .02 - sway, .05, x0 + .02 + sway, .22); ctx.stroke(); }
    ctx.save(); ctx.globalAlpha *= .45; ctx.setLineDash([.04, .05]); ctx.beginPath(); ctx.moveTo(-.12, .38); ctx.lineTo(.26, .38); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
// ---------------------------------------------------------------- one tracker slot (box + icon): cur 0..1 (this way now), done 0..1 (ticked), box 0..1
export function slot(ctx, t, i, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 1) return; const cur = clamp(o.cur ?? 0), done = clamp(o.done ?? 0), box = o.box ?? 1, col = WAY[i].col;
  const k = 1 + .1 * cur, ss = s * k, r = ss * .2;
  ctx.save(); ctx.globalAlpha *= a;
  if (box > 0) {
    ctx.save(); ctx.globalAlpha *= box;
    ctx.fillStyle = rgba('#070b26', .62); ctx.beginPath(); ctx.roundRect(x - ss / 2, y - ss / 2, ss, ss, r); ctx.fill();
    if (cur > 0) { ctx.fillStyle = rgba(col, .2 * cur); ctx.fill(); }
    ctx.strokeStyle = cur > .01 ? rgba(col, lerp(.4, 1, cur)) : rgba(done > 0 ? P.cream : SUB, done > 0 ? .5 : .38); ctx.lineWidth = Math.max(1.5, ss * (.03 + .02 * cur)); ctx.stroke();
    ctx.restore();
  }
  const dimK = clamp(box) * (1 - cur), ic = lerp(1, lerp(.55, .8, done), dimK);
  icon(ctx, t, i, x, y, ss * .74, { a: ic, col: mixHex(col, REST, lerp(.45, .15, done) * dimK) });
  if (done > 0 && box > 0) {   // the tick badge (top right)
    const bx = x + ss * .42, by = y - ss * .42, br = Math.max(5, ss * .17) * expoOut(span(done, 0, .5));
    ctx.fillStyle = '#0b1238'; ctx.beginPath(); ctx.arc(bx, by, br * 1.25, 0, 7); ctx.fill();
    ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0b1238'; ctx.lineWidth = Math.max(1.5, br * .32); ctx.lineCap = 'round';
    K.strokeIn(ctx, [[bx - br * .45, by + br * .02], [bx - br * .1, by + br * .38], [bx + br * .5, by - br * .38]], span(done, .3, 1));
  }
  ctx.restore();
}
// ---------------------------------------------------------------- layouts: the HUD row and the chapter-card row; g 0 = HUD, 1 = card
export const HUDROW = { x: 164, y: 142, s: 28, gap: 6 }, CARD = { x: 880, y: 248, s: 86, gap: 22, way: 372, name: 505, line: 534 };
export function slotXY(k, g) {
  const e = quartIO(clamp(g));
  const hx = HUDROW.x + k * (HUDROW.s + HUDROW.gap), cx = CARD.x + CARD.s / 2 + k * (CARD.s + CARD.gap);
  const s = Math.exp(lerp(Math.log(HUDROW.s), Math.log(CARD.s), e));
  return [lerp(hx, cx, e), lerp(HUDROW.y, CARD.y, e) - Math.sin(Math.PI * e) * 60 * (1 - k * .15), s];
}
// ---------------------------------------------------------------- the schedule (rows of docs/shots.md; nothing in seconds)
// tIn: the tracker starts to grow out of the HUD (way 1: is handed over from c02's ladder icons at hand) · txt: the card's words rise ·
// tOut: the tracker shrinks back into the HUD · txtOut: the card words have sunk into their mask (before the next picture opens)
export function cards(T, R) {
  return [
    { i: 0, tIn: R['F.05'] - .45, hand: R['F.05'] + .35, txt: R['F.05'], tOut: R['L.01'] - .6, txtOut: R['L.01'] - .1 },
    { i: 1, tIn: R['V.01'] - .55, txt: R['V.01'] - .45, tOut: R['V.01'] + 2.15, txtOut: R['V.01'] + 2.35 },
    { i: 2, tIn: R['K.01'] - .8, txt: R['K.01'] - .4, tOut: R['K.02'] - .6, txtOut: R['K.02'] - .1 },
    { i: 3, tIn: R['D.01'] - .25, txt: R['D.01'] + .05, tOut: R['D.02'] - .15, txtOut: R['D.02'] + .6 },
  ];
}
// the end of each way: the row before the next chapter spin (way 2 ends before the subscribe anchor S.01; way 4 before the revolver chapter P.01)
export const DONE_AT = (R) => [R['L.23'] + 1.0, R['S.01'] + .6, R['K.12'] + .6, R['D.19'] + 1.0];
const GROW = .75;
// → null (no tracker yet) or { g (0 HUD .. 1 card), cur[4], done[4], c (current way), lineU (HUD text line in), lineOut }
export function trackerState(T, R, t) {
  const C = cards(T, R), D = DONE_AT(R); if (t < C[0].hand) return null;
  let c = -1; for (const cd of C) if (t >= cd.tIn) c = cd.i;
  const cd = C[c];
  let g = 0;
  if (c === 0) g = 1 - span(t, cd.tOut, cd.tOut + GROW);
  else g = span(t, cd.tIn, cd.tIn + GROW) * (1 - span(t, cd.tOut, cd.tOut + GROW));
  const mv = c === 0 ? 1 : sineIO(span(t, cd.tIn + .55, cd.tIn + 1.15));   // the highlight steps from the last way to this one
  const cur = [0, 1, 2, 3].map((k) => (k === c ? mv : k === c - 1 ? 1 - mv : 0));
  const done = D.map((d) => span(t, d, d + .6));
  const lineOut = c === 0 ? 0 : span(t, cd.tIn - .2, cd.tIn + .25), lineU = span(t, cd.tOut + .45, cd.tOut + 1.0);
  return { g, cur, done, c, lineU, lineOut, card: cd };
}
export function drawTracker(ctx, t, st, a = 1) {
  if (!st || a <= 0) return;
  // the joints between the slots (visible on the card), then the slots
  ctx.save(); ctx.globalAlpha *= a * clamp(st.g * 1.5);
  for (let k = 0; k < 3; k++) { const [x0, y0, s0] = slotXY(k, st.g), [x1, y1, s1] = slotXY(k + 1, st.g);
    ctx.strokeStyle = rgba(k < st.c ? P.cream : SUB, k < st.c ? .55 : .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + s0 * .55, y0); ctx.lineTo(x1 - s1 * .55, y1); ctx.stroke(); }
  ctx.restore();
  for (let k = 0; k < 4; k++) { const [x, y, s] = slotXY(k, st.g); slot(ctx, t, k, x, y, s, { a, cur: st.cur[k], done: st.done[k] }); }
}
// ---------------------------------------------------------------- the chapter card's words (drawn by the scene, so carriers clip them)
// WAY n OF 4 (accent caps) · the name (big serif, cream) · an accent rule under it. o.sub: an optional third line (caps, sub ink).
function maskText(c, s, x, y, size, u, out, o) {
  if (u <= 0 || out >= 1) return;
  const dy = (1 - K.rise(u)) * size * 1.15 + expoIn(out) * size * 1.3;
  c.save(); c.beginPath(); c.rect(x - 20, y - size * 1.2, 1100, size * 1.52); c.clip();
  K.glowText(c, s, x, y + dy, { size, serif: o.serif, weight: 600, col: o.col, spacing: o.spacing, glow: false }); c.restore();
}
export function cardText(ctx, t, i, t0, tOut = Infinity, o = {}) {
  const W1 = WAY[i], out = (dt = 0) => (tOut === Infinity ? 0 : span(t, tOut - .45 + dt, tOut + dt));
  if (t < t0) return;
  K.scr(ctx, (c) => {
    maskText(c, `WAY ${W1.n} OF 4`, CARD.x, CARD.way, 44, span(t, t0, t0 + .55), out(), { col: W1.col, spacing: .2 });
    maskText(c, W1.title, CARD.x - 8, CARD.name, 136, span(t, t0 + .15, t0 + .8), out(.05), { serif: true, col: P.cream });
    const lu = expoOut(span(t, t0 + .45, t0 + 1.1)) * (1 - expoIn(out(.1))); if (lu > 0) {
      c.font = '136px "Instrument Serif", Inter'; const w = c.measureText(W1.title).width;
      c.fillStyle = W1.col; c.beginPath(); c.roundRect(CARD.x, CARD.line, Math.max(6, w * lu), 6, 3); c.fill(); }
    if (o.sub) maskText(c, o.sub, CARD.x, CARD.line + 62, 26, span(t, o.subAt ?? t0 + .9, (o.subAt ?? t0 + .9) + .5), out(.1), { col: SUB, spacing: .16 });
  });
}
