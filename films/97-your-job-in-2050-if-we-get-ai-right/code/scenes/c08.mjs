// Film 97 · c08 (B3) · D.01–P.07 + C5: Sandel's objection, dignity, THE PRICE. Four shots + the clip, four carriers (the hard cut at MR 3
// belongs to B2's last frame: the box lands on K.SEAM.mr3, this chunk starts on the cut with a plate in exactly that rect):
// A 'D.01' (starts ON MR 3): Sandel's NAME PLATE sits where the HOURS box with YOUR CHOICE? was (same rect, night blue instead of gold),
//    on "Michael Sandel" it glides into the lower third; "Work" rises, then "earn a living" · D.02 the row grows into three words: earn ·
//    contribute · be recognized (the last two gold) · D.03 the row moves up, a 16:9 frame opens with the year 2020   carrier: openFn (C5) →
// C5 (clips97: ORIGINAL FOOTAGE · LSE SCHOOL OF PUBLIC POLICY · SEP 2020)                          carrier: PULL back into the 16:9 frame →
// B 'D.04': the frame and the three words again, HE'S RIGHT · D.05 the year rolls 2020 → 2050 on "twenty fifty"
//                                                                                            carrier: the frame opens on 2050 (revealFn) →
// C 'D.05' THE WORKSHOP STREET at dusk, 2050: three open fronts (no doors) side by side: a bench workshop (you), a repair counter, a small
//    meeting; people at work; NOT A WORLD WITHOUT WORK · D.06 DIGNITY; the fronts light one after another with their signs: CHOSEN (you
//    at your bench, "chose") · VALUED (a customer takes the repaired lamp, "others value") · A SAY (hands go up, "say"); three lines
//    run up to DIGNITY, gold on "done"                                       carrier: the street shrinks into the picture of the receipt →
// D 'P.01' THE PRICE: a receipt printing out of a slot, one item per sentence (faktencheck 15.12 wording: P.03 profit OR PRICES, P.06 a
//    PUBLIC SHARE of what A.I. earns · voters must agree; a principle, no amounts) · P.07 item 7 prints a picture window: you speak up in a
//    meeting, colleagues join; then learn at a training bench (the camera leans into it) · the receipt tears off, turns on its side
//    (first item left) and thins into THE PATH's time line: c09's first shot starts on exactly that line (TIMELINE0).
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f97_kit.mjs';
import * as B3 from '../lib/f97_b3.mjs';
import { clipShot, openFn } from './clips97.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, big, caps, capsW, measure, rise, T, halo,
  GOLD, STEEL, SHEET, KG, WIN, NIGHT, INK, PAPER, CYAN } = K;
const { zoomAt, zr, pulse, fade } = B3;

// the night ground of the explainer shots of this chunk (A, B, D: one look, the receipt hands over to c09 on the same ground)
export const GROUND8 = { glow: [960, 500, 1050, .4], stars: 40, seed: 31 };
// the time line c09 starts on: on screen [x0, y, x1] at the first frame of W.01 (c09 computes its camera so that 2026 sits at x0)
export const TIMELINE0 = { x0: 538, y: 640, x1: 1990, th: 6 };

// ================================================================ A + B: the name plate, the three words, the 16:9 frame
const PL = K.SEAM.mr3, PLW = PL[2] / .86;            // the HOURS box of 4.12 → the plate; PLW = the width of the sheet that box belongs to
const LT = { x: 130, y: 778, size: 52 };             // the lower third (K.lowerThird's layout)
const FR = [660, 400, 600, 337.5];                   // the 16:9 frame (the clip opens out of it, pulls back into it, 2050 opens out of it)
const ROW = { y1: 585, s1: 92, y2: 262, s2: 72 };    // the row of words: D.01/D.02 → D.03/D.04
const WORD = ['earn', ' a living', 'contribute', 'be recognized'];
function rowLayout(t, tt) {
  const mv = sineIO(span(t, tt.here - .1, tt.here + .75)), sz = lerp(ROW.s1, ROW.s2, mv), y = lerp(ROW.y1, ROW.y2, mv), G = sz * 1.05;
  const wE = measure(WORD[0], sz), wL = measure(WORD[1], sz), wC = measure(WORD[2], sz), wR = measure(WORD[3], sz);
  const xA = 960 - (wE + wL) / 2, xB = 960 - (wE + G + wC) / 2, xC = 960 - (wE + G + wC + G + wR) / 2;
  const sB = sineIO(span(t, tt.contr - .42, tt.contr + .18)), sC = sineIO(span(t, tt.recog - .42, tt.recog + .18));
  const x = lerp(lerp(xA, xB, sB), xC, sC);
  return { sz, y, G, x, wE, wL, wC, wR };
}
function drawRow(ctx, t, tt) {
  const L = rowLayout(t, tt);
  const uE = span(t, tt.earn - .1, tt.earn + .4), uL = span(t, tt.earn + .02, tt.earn + .5) * (1 - span(t, tt.contr - .48, tt.contr - .12));
  const uC = span(t, tt.contr - .1, tt.contr + .38), uR = span(t, tt.recog - .1, tt.recog + .38);
  big(ctx, WORD[0], L.x, L.y, L.sz, uE);
  if (uL > 0) big(ctx, WORD[1], L.x + L.wE, L.y, L.sz, uL);
  const dot = (x, u) => { if (u > 0) T(ctx, '·', x, L.y - L.sz * .12, { size: L.sz * .8, serif: true, col: rgba(P.cream, .55 * u), align: 'center' }); };
  dot(L.x + L.wE + L.G / 2, span(uC, 0, .6)); big(ctx, [[WORD[2], .9]], L.x + L.wE + L.G, L.y, L.sz, uC);
  dot(L.x + L.wE + L.G + L.wC + L.G / 2, span(uR, 0, .6)); big(ctx, [[WORD[3], .9]], L.x + L.wE + L.G + L.wC + L.G, L.y, L.sz, uR);
  return L;
}
// the frame with its year (A: 2020 rises; B: 2020, then it rolls to 2050)
function drawFrame(ctx, t, tt, o = {}) {
  const op = o.open ?? 1; if (op <= 0) return;
  const e = expoOut(op), cx = FR[0] + FR[2] / 2, cy = FR[1] + FR[3] / 2, w = FR[2] * lerp(.12, 1, e), h = FR[3] * lerp(.02, 1, quartIO(clamp(op * 1.4)));
  ctx.save();
  ctx.fillStyle = rgba(P.night0, .5 * clamp(op * 2)); ctx.beginPath(); ctx.roundRect(cx - w / 2 + 10, cy - h / 2 + 16, w, h, 10); ctx.fill();
  ctx.fillStyle = lin2(ctx, cy - h / 2, cy + h / 2, clamp(op * 2)); ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .8 * clamp(op * 2)); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 10); ctx.clip();
  const yu = o.year ?? 1;
  if (yu > 0) {
    const roll = clamp(o.roll ?? 0), v = Math.round(lerp(2020, 2050, quartIO(roll)));
    big(ctx, [[String(v), .55 * smooth(span(roll, .85, 1))]], cx, cy + 62, 150, yu, { align: 'center' });
  }
  caps(ctx, 'LSE SCHOOL OF PUBLIC POLICY', cx, cy + 128, (o.cap ?? 0), { size: 18, col: INK.sub, align: 'center', spacing: .22 });
  ctx.restore();
}
const lin2 = (ctx, y0, y1, a) => K.lin(ctx, 0, y0, 0, y1, [[0, rgba('#142058', a)], [1, rgba('#0a1238', a)]]);
function drawA(ctx, t, s, tt) {
  K.ground(ctx, t, GROUND8);
  const z = 1 + .03 * sineIO(span(t, tt.mr, tt.here + 2.5));   // a slow breath in over the whole shot
  ctx.save(); zoomAt(ctx, z, 960, 520);
  // ---- the name plate (= the HOURS box of 4.12, same rect) → the lower third
  const g = sineIO(span(t, tt.mich - .5, tt.mich + .72)), out = span(t, tt.here - .35, tt.here + .25);
  if (g < 1) {
    const r = [lerp(PL[0], LT.x - 34, g), lerp(PL[1], LT.y - 64, g), lerp(PL[2], 560, g), lerp(PL[3], 116, g)], a = 1 - smooth(span(g, .35, .95));
    const glow = .32 * (1 - span(t, tt.mr, tt.mr + 1.3));
    if (glow > 0) halo(ctx, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] * .7, glow, SHEET.haze, SHEET.core);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(r[0] + 10, r[1] + 14, r[2], r[3], PLW * .02); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, r[1], 0, r[1] + r[3], [[0, '#1c2a6c'], [1, '#111b4e']]); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], PLW * .02); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    T(ctx, 'HARVARD', lerp(PL[0] + PLW * .035, LT.x + 2, g), lerp(PL[1] + PL[3] * .6, LT.y + 44, g), { size: lerp(PLW * .036, 21, g), weight: 600, col: P.cream, a: .8 * (1 - smooth(span(g, .15, .6))), spacing: .14 });
  }
  if (out < 1) {
    const nx = lerp(PL[0] + PLW * .26, LT.x, g), ny = lerp(PL[1] + PL[3] * .7, LT.y, g) - 46 * Math.sin(Math.PI * g), ns = lerp(66, LT.size, g);
    big(ctx, 'Michael Sandel', nx, ny, ns, 1 - out);
    const lu = span(t, tt.mich + .5, tt.mich + 1.15) * (1 - out), k = rise(lu);
    if (lu > 0) { ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(LT.x - 26, LT.y - 46, 5, 92 * k); caps(ctx, 'POLITICAL PHILOSOPHER, HARVARD', LT.x + 2, LT.y + 44, span(lu, .2, 1), { size: 21, col: P.cream, spacing: .14 }); }
  }
  // ---- "Work" … earn a living · contribute · be recognized
  const uW = span(t, tt.work - .1, tt.work + .45) * (1 - span(t, tt.here - .35, tt.here + .15));
  if (uW > 0) big(ctx, 'Work', 960, 372, 150, uW, { align: 'center' });
  drawRow(ctx, t, tt);
  // ---- D.03: the 16:9 frame opens under the row, the year 2020
  drawFrame(ctx, t, tt, { open: span(t, tt.here + .2, tt.here + 1.05), year: span(t, tt.y2020 - .1, tt.y2020 + .42), cap: span(t, tt.y2020 + .25, tt.y2020 + .8) });
  ctx.restore();
}
// the frame's rect on screen in A at t (A's slow breath zooms it): openFn needs [x, y, w] (16:9 kept)
const frameOnA = (t, tt) => { const z = 1 + .03 * sineIO(span(t, tt.mr, tt.here + 2.5)), r = zr(FR, z, 960, 520); return [r[0], r[1], r[2]]; };
function drawB(ctx, t, s, tt) {
  K.ground(ctx, t, GROUND8);
  const z = 1 + .03 + .02 * sineIO(span(t, tt.right - 1.3, tt.y2050 + 1.2));   // continues A's breath (A ended at 1.03)
  ctx.save(); zoomAt(ctx, z, 960, 520);
  drawRow(ctx, t, tt);
  caps(ctx, "HE'S RIGHT", 960, 336, span(t, tt.right - .05, tt.right + .4), { size: 32, col: KG, align: 'center', spacing: .32 });
  drawFrame(ctx, t, tt, { open: 1, year: 1, cap: 1 - span(t, tt.y2050 - .5, tt.y2050 - .1), roll: span(t, tt.y2050 - .42, tt.y2050 + .28) });
  ctx.restore();
}
const frameOnB = (t, tt) => { const z = 1 + .03 + .02 * sineIO(span(t, tt.right - 1.3, tt.y2050 + 1.2)); return zr(FR, z, 960, 520); };

// ================================================================ C: the workshop street at dusk, 2050
const FRONTS = [
  { x: 150, w: 520, sign: 'CHOSEN', key: 'chose' },
  { x: 740, w: 500, sign: 'VALUED', key: 'value' },
  { x: 1310, w: 520, sign: 'A SAY', key: 'say' },
];
const GY = K.STREET.gy, FH = 380;
function camC(t, tt) {
  const k = span(t, tt.y2050, tt.done + 1.5);
  return { x: lerp(-36, 34, sineIO(k)) + drift(t, 6, 3), y: drift(t, 3, 5), z: 1.0 + .05 * sineIO(k), fx: 960, fy: 640 };
}
function drawC(ctx, t, s, tt) {
  const c = camC(t, tt);
  K.street2050(ctx, t, { cam: c, dawn: .72, shop: -30000, shopLamp: 0 });
  const lit = FRONTS.map((f) => .3 + .7 * smooth(span(t, tt[f.key] - .12, tt[f.key] + .5)));
  K.view(ctx, c, 1, () => {
    // the warm pools on the pavement in front of each lit front
    ctx.save(); ctx.beginPath(); ctx.rect(-W, GY, W * 4, 400); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    FRONTS.forEach((f, i) => { ctx.fillStyle = K.rad(ctx, f.x + f.w / 2, GY, f.w * .9, [[0, rgba(WIN.base, .32 * lit[i])], [1, rgba(WIN.base, 0)]]); ctx.fillRect(f.x - f.w, GY, f.w * 3, 400); });
    ctx.restore();
    FRONTS.forEach((f, i) => {
      const su = span(t, tt[f.key] - .15, tt[f.key] + .35), sg = smooth(span(t, tt[f.key] - .05, tt[f.key] + .45));
      B3.front(ctx, t, f.x, GY, f.w, FH, { lit: lit[i], sign: f.sign, signU: su, signGlow: sg }, (cx, ox, gy, w, h, warm) => ROOMS[i](cx, t, ox, gy, w, h, warm, tt));
    });
    // the customer of the repair counter stands on the pavement (in front of the canopy post)
    const f2 = FRONTS[1], hv = sineIO(span(t, tt.value - .35, tt.value + .45));
    E_person(ctx, f2.x + f2.w - 70, GY, 232, { pose: 'stand', dir: -1, look: .05, light: 1, long: true, armR: [lerp(.25, 1.35, hv) - .1 * sineIO(span(t, tt.value + .5, tt.value + 1.2)), lerp(.15, 1.55, hv)] });
  });
  // the words in the sky: NOT A WORLD WITHOUT WORK → DIGNITY (gold on "done"), and three lines from the signs up to it
  const nIn = span(t, tt.wwork - .1, tt.wwork + .4), sw = span(t, tt.dign - .35, tt.dign + .2), gd = smooth(span(t, tt.done - .1, tt.done + .35));
  if (sw <= 0) caps(ctx, 'NOT A WORLD WITHOUT WORK', W / 2, 206, nIn, { size: 40, col: P.cream, align: 'center', spacing: .3 });
  else B3.swapCaps(ctx, 'NOT A WORLD WITHOUT WORK', 'DIGNITY', W / 2, 206, sw < 1 ? 40 : 40, sw, { colB: mixHex(P.cream, KG, gd), spacing: .3 });
  if (gd > 0) halo(ctx, W / 2, 192, 260, .4 * gd, KG, GOLD.core);
  const ln = span(t, tt.done - .5, tt.done + .1);
  if (ln > 0) FRONTS.forEach((f, i) => {
    const [sx, sy] = K.viewPt(c, 1, f.x + f.w / 2, GY - FH - 80), tx = W / 2 + (i - 1) * 70, ty = 230, e = expoOut(clamp(ln * 1.6 - i * .3));
    if (e <= 0) return; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, tx, e), lerp(sy, ty, e)); ctx.stroke(); ctx.restore();
  });
}
const E_person = (ctx, x, y, h, o) => K.person(ctx, x, y, h, o);
// what happens in each room (clipped to the opening; ox = left of the opening, gy = floor)
const ROOMS = [
  (ctx, t, ox, gy, w, h, warm, tt) => {   // the bench workshop: you at your bench, a cabinet in progress, a tool rack, the bench lamp
    const lamp = .35 + .65 * smooth(span(t, tt.chose - .1, tt.chose + .45));
    ctx.fillStyle = mixHex('#0e1232', '#2a1a10', warm); ctx.fillRect(ox + 40, gy - 300, 8, 110); ctx.fillRect(ox + 30, gy - 300, 130, 8); for (let i = 0; i < 4; i++) ctx.fillRect(ox + 52 + i * 26, gy - 292, 5, 40 + (i % 2) * 14);
    ctx.fillRect(ox + 330, gy - 262, 160, 7); for (let i = 0; i < 4; i++) ctx.fillRect(ox + 342 + i * 38, gy - 290 + (i % 2) * 5, 12, 28);
    B3.lampCone(ctx, ox + 230, gy - 262, gy - 112, lamp, { spread: 150 });
    B3.bench(ctx, ox + 70, gy - 112, 300, warm);
    ctx.fillStyle = mixHex('#3a2c2c', '#d29a58', warm); ctx.fillRect(ox + 130, gy - 156, 120, 44); ctx.fillStyle = mixHex('#2a2020', '#a06c38', warm); ctx.fillRect(ox + 140, gy - 150, 46, 32); ctx.fillRect(ox + 194, gy - 150, 46, 32);
    const k = Math.sin(t * 3.1);
    K.you(ctx, ox + 330, gy, 232, { dir: -1, view: 'side', look: -.18, light: -1, armR: [1.2 + .16 * k, 1.75 + .12 * k], armL: [1.0 + .1 * Math.sin(t * 3.1 + .8), 1.5] });
  },
  (ctx, t, ox, gy, w, h, warm, tt) => {   // the repair counter: shelves of repaired lamps and radios, the maker hands a finished lamp over
    const sil = mixHex('#0e1232', '#2a1a10', warm);
    for (let r = 0; r < 2; r++) { ctx.fillStyle = sil; ctx.fillRect(ox + 40, gy - 286 + r * 70, 240, 7); for (let i = 0; i < 4; i++) { const x = ox + 56 + i * 58, y = gy - 286 + r * 70; if ((i + r) % 2) { ctx.fillRect(x, y - 30, 34, 30); ctx.fillStyle = mixHex('#1a2050', '#c88a48', warm * .8); ctx.fillRect(x + 6, y - 24, 10, 10); ctx.fillStyle = sil; } else { ctx.fillRect(x + 14, y - 18, 6, 18); ctx.beginPath(); ctx.moveTo(x + 2, y - 18); ctx.lineTo(x + 32, y - 18); ctx.lineTo(x + 24, y - 36); ctx.lineTo(x + 10, y - 36); ctx.closePath(); ctx.fill(); } } }
    const hv = sineIO(span(t, tt.value - .35, tt.value + .45));
    K.person(ctx, ox + 190, gy, 226, { pose: 'stand', dir: 1, look: .05, light: 1, armR: [lerp(.6, 1.45, hv), lerp(1.2, 1.5, hv)], armL: [.5, 1.1] });
    // the counter (in front of the maker)
    ctx.fillStyle = mixHex('#1a1630', '#6e4a2a', warm); ctx.fillRect(ox + 30, gy - 120, 300, 120); ctx.fillStyle = mixHex('#2a2238', '#9a6a3a', warm); ctx.fillRect(ox + 22, gy - 128, 316, 12);
    // the repaired lamp: on the counter → into the customer's hands
    const px = lerp(ox + 250, ox + 392, hv), py = gy - 132 - 40 * Math.sin(Math.PI * hv);
    ctx.fillStyle = mixHex('#2a2030', '#e0a860', warm); ctx.fillRect(px - 16, py - 6, 32, 6); ctx.fillRect(px - 3, py - 40, 6, 36);
    ctx.beginPath(); ctx.moveTo(px - 22, py - 38); ctx.lineTo(px + 22, py - 38); ctx.lineTo(px + 14, py - 62); ctx.lineTo(px - 14, py - 62); ctx.closePath(); ctx.fill();
    const on = smooth(span(t, tt.value + .2, tt.value + .6)); if (on > 0) halo(ctx, px, py - 40, 46, .7 * on, WIN.lit, WIN.core);
  },
  (ctx, t, ox, gy, w, h, warm, tt) => {   // a small meeting at a high table; the plan on the wall; hands go up on "say"
    ctx.fillStyle = mixHex('#c8bfa0', '#fbf0d0', warm * .6); ctx.fillRect(ox + 190, gy - 300, 130, 78); ctx.strokeStyle = rgba(PAPER.ink, .5); ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(ox + 204, gy - 282 + i * 18); ctx.lineTo(ox + 204 + 70 + i * 12, gy - 282 + i * 18); ctx.stroke(); }
    ctx.fillStyle = mixHex('#2a2030', '#8a6038', warm); ctx.beginPath(); ctx.ellipse(ox + 255, gy - 128, 96, 12, 0, 0, 7); ctx.fill(); ctx.fillRect(ox + 250, gy - 128, 10, 128);
    const ppl = [[ox + 88, 1, 0], [ox + 160, 1, 1], [ox + 352, -1, 1], [ox + 428, -1, 0]];
    ppl.forEach(([x, dir, j], i) => {
      const up = i === 0 ? 0 : sineIO(span(t, tt.say - .05 + i * .16, tt.say + .5 + i * .16)) * (1 - sineIO(span(t, tt.say + 2.6 + i * .1, tt.say + 3.4 + i * .1)));
      K.person(ctx, x, gy, 218 + (i % 2) * 10, { pose: i === 0 ? 'point' : 'stand', dir, look: .1 + .05 * Math.sin(t * .8 + i), light: 1, long: !!j, armR: up > 0 ? [lerp(.3, 2.7, up), lerp(.2, 2.95, up)] : undefined });
    });
  },
];

// ================================================================ D: THE PRICE, a receipt printing out of a slot
const SLOT = 792, PX0 = 580, PW = 760;              // the slot's lip (screen y), the paper's left edge and width
const VIGP = [80, 150, 600, 337.5];                  // the street picture on the receipt (paper coordinates)
const F0 = 510;                                      // paper already out when D starts (header + picture)
const WIN7 = [60, 0, 640, 340];                      // item 7's picture window (x, -, w, h; its y comes from the layout)
// the printed lines in paper order: { k kind, txt, at (time key), h (paper height it takes), … }
function receiptLines(tt) {
  return [
    { k: 'caps', txt: 'NOT FREE', txt2: ' · NOT PROVEN EVERYWHERE', at: tt.free, at2: tt.proven, h: 74 },
    { k: 'label', n: 1, txt: 'TRIALS SO FAR', at: tt.trials, h: 62 },
    { k: 'value', txt: 'Volunteer companies only', at: tt.volunt, h: 62 },
    { k: 'src', txt: 'NATURE HUMAN BEHAVIOUR · JUL 2025 · THE FIRMS CHOSE TO JOIN', at: tt.volunt + .55, h: 50 },
    { k: 'label', n: 2, txt: '40 → 32 H', at: tt.t32, h: 62 },
    { k: 'value', txt: '+25 % per hour', at: tt.quarter - .05, h: 66, viz: 'blocks' },
    { k: 'src', txt: '40 ÷ 32 = 1.25 · THE SAME OUTPUT IN FEWER HOURS', at: tt.quarter + .55, h: 50 },
    { k: 'label', n: 3, txt: "WHERE A.I. CAN'T DELIVER IT", at: tt.whereAI, h: 62 },
    { k: 'value', txt: 'Owners give up profit,', at: tt.owners, h: 58 },
    { k: 'value', txt: 'or prices rise', at: tt.profit, h: 70 },
    { k: 'label', n: 4, txt: 'RETRAINING PAY', at: tt.retr, h: 62 },
    { k: 'value', txt: 'Public money', at: tt.pubmoney, h: 70 },
    { k: 'label', n: 5, txt: 'A SAY', at: tt.asay, h: 62 },
    { k: 'value', txt: 'Slower A.I. in places', at: tt.slows, h: 70 },
    { k: 'label', n: 6, txt: 'THE FLOOR', at: tt.floor, h: 62 },
    { k: 'value', txt: 'A public share of what A.I. earns', at: tt.share, h: 58, size: 40 },
    { k: 'value', txt: 'Voters must agree', at: tt.voters, h: 70 },
    { k: 'label', n: 7, txt: 'YOU', at: tt.asks + .1, h: 62 },
    { k: 'pic', at: tt.ofyou + .05, h: 372, feed: .85 },
    { k: 'end', at: tt.ofyou + .9, h: 60 },
  ];
}
function receiptPlan(tt) {   // paper y of every line + the feed schedule (computed once)
  const L = receiptLines(tt); let y = F0;
  for (const l of L) { l.y = y; y += l.h; }
  return { L, len: y };
}
const feedE = (u) => expoOut(clamp(u));
function fedAt(t, plan) { let f = F0; for (const l of plan.L) { if (l.k === 'end') continue; f += l.h * feedE(span(t, l.at - .08, l.at + (l.feed ?? .42))); } return f; }
// D's camera: a slow lean toward the slot; item 7: into its picture window; then back out for the turn into the time line
function camD(t, tt, plan) {
  const base = 1.08 + .08 * sineIO(span(t, tt.none - .9, tt.asks));
  const pic = plan.L.find((l) => l.k === 'pic'), fed = fedAt(t, plan), top = SLOT - fed;
  const wy = top + pic.y + 16 + WIN7[3] / 2, wx = PX0 + WIN7[0] + WIN7[2] / 2;
  const inn = sineIO(span(t, tt.ofyou + .25, tt.speak + .85)) * (1 - sineIO(span(t, tt.fifties - .45, tt.fifties + .6)));
  const zIn = 1.95;
  return { z: lerp(base, zIn, inn), fx: lerp(960, wx, inn), fy: lerp(SLOT - 40, wy, inn), sx: lerp(960, 960, inn), sy: lerp(SLOT - 40, 520, inn), inn };
}
const camApply = (ctx, c) => { ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.fx, -c.fy); };
const camRect = (r, c) => [c.sx + (r[0] - c.fx) * c.z, c.sy + (r[1] - c.fy) * c.z, r[2] * c.z, r[3] * c.z];
function vigOnD(t, tt, plan) { const c = camD(t, tt, plan), top = SLOT - fedAt(t, plan); return camRect([PX0 + VIGP[0], top + VIGP[1], VIGP[2], VIGP[3]], c); }
// the paper itself (paper coordinates: 0..PW × 0..len), every line drawn; picture windows call back into the street / the rooms
function paper(ctx, t, tt, plan, o = {}) {
  const len = plan.len, pw = PW;
  // the sheet: shadow, body, the torn top edge, a faint thermal band
  const sheet = new Path2D(); sheet.moveTo(0, 14); for (let i = 0; i <= 24; i++) sheet.lineTo(i * pw / 24, i % 2 ? 0 : 14); sheet.lineTo(pw, len); sheet.lineTo(0, len); sheet.closePath();
  if (o.shadow !== false) { ctx.save(); ctx.translate(12, 18); ctx.fillStyle = rgba(P.night0, .45); ctx.fill(sheet); ctx.restore(); }
  ctx.fillStyle = K.lin(ctx, 0, 0, pw, 0, [[0, PAPER.body], [.12, PAPER.lit], [.85, PAPER.lit], [1, PAPER.body]]); ctx.fill(sheet);
  if (o.ink === 0) return;
  ctx.save(); ctx.globalAlpha *= o.ink ?? 1;
  caps(ctx, 'THE PRICE', pw / 2, 94, 1, { size: 46, col: PAPER.ink, align: 'center', spacing: .34 });
  ctx.fillStyle = rgba(PAPER.ink, .6); ctx.fillRect(56, 116, pw - 112, 2.5); ctx.fillRect(56, 123, pw - 112, 1.2);
  // the street picture (live), clipped to its window on the paper
  const [vx, vy, vw, vh] = VIGP;
  if (o.vig !== false) { ctx.save(); ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 6); ctx.clip(); ctx.translate(vx, vy); ctx.scale(vw / W, vh / H); o.drawStreet(ctx); ctx.restore(); }
  ctx.strokeStyle = rgba(PAPER.ink, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 6); ctx.stroke();
  const dash = (y) => { ctx.save(); ctx.setLineDash([6, 7]); ctx.strokeStyle = rgba(PAPER.ink2, .55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(56, y); ctx.lineTo(pw - 56, y); ctx.stroke(); ctx.restore(); };
  for (const l of plan.L) {
    const y = l.y;
    if (l.k === 'caps') { T(ctx, l.txt, 112 - 56, y + 44, { size: 22, weight: 600, col: PAPER.ink, spacing: .2 }); const k = span(t, l.at2 - .1, l.at2 + .3); if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(56 + K.capsW(l.txt, 22, .2), y, (pw - 100) * sineIO(k), 60); ctx.clip(); T(ctx, l.txt2, 56 + K.capsW(l.txt, 22, .2), y + 44, { size: 22, weight: 600, col: PAPER.ink, spacing: .2 }); ctx.restore(); } dash(y + l.h - 10); }
    else if (l.k === 'label') { T(ctx, String(l.n), 70, y + 50, { size: 46, serif: true, col: rgba(PAPER.ink, .85), align: 'center' }); T(ctx, l.txt, 112, y + 44, { size: 23, weight: 600, col: PAPER.ink2, spacing: .16 }); }
    else if (l.k === 'value') {
      T(ctx, l.txt, 112, y + 44, { size: l.size ?? 44, serif: true, col: PAPER.ink });
      if (l.viz === 'blocks') {   // one hour has to produce a quarter more: a block swells by 25 %
        const g = expoOut(span(t, l.at + .1, l.at + .7)), bx = 470, by = y + 8, bh = 40;
        K.hourBlock(ctx, bx, by, 96, bh, { label: '1 H' }); K.hourBlock(ctx, bx + 112, by, 96 * lerp(1, 1.25, g), bh, { glow: .5 * g, label: g > .6 ? '+25 %' : '' });
      }
    }
    else if (l.k === 'src') { T(ctx, l.txt, 112, y + 30, { size: 15, weight: 600, col: PAPER.ink2, spacing: .1 }); dash(y + l.h - 10); }
    else if (l.k === 'pic') {   // item 7: a picture window: the meeting, then (pan) the training bench; captions inside
      const [px, , pwW, phH] = WIN7, py = y + 16;
      ctx.save(); ctx.beginPath(); ctx.roundRect(px, py, pwW, phH, 6); ctx.clip(); ctx.translate(px, py); const sc = phH / 760; ctx.scale(sc, sc);
      const pan = sineIO(span(t, tt.learn - .3, tt.learn + .55)), vwid = pwW / sc;   // the room width seen through the window (design units)
      ctx.save(); ctx.translate(-pan * 2000 + (vwid - 1920) / 2 - 40, -230);
      B3.meetingRoom(ctx, t, { gy: 900, h: 360, x0: 430, up: span(t, tt.speak - .25, tt.speak + .35), others: span(t, tt.together - .2, tt.together + .9) });
      ctx.restore();
      if (pan > 0) { ctx.save(); ctx.translate((1 - pan) * 2000 + (vwid - 1920) / 2 - 140, -230); ctx.beginPath(); ctx.rect(-400, -200, 2800, 1400); ctx.clip();
        B3.classRoom(ctx, t, { gy: 900, h: 360, x0: 900, learn: span(t, tt.fifties - .35, tt.fifties + .6), point: span(t, tt.learn + .2, tt.learn + .8) }); ctx.restore(); }
      ctx.restore();
      ctx.strokeStyle = rgba(PAPER.ink, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(px, py, pwW, phH, 6); ctx.stroke();
    }
  }
  ctx.restore();
}
function drawD(ctx, t, s, tt, plan, hC) {
  K.ground(ctx, t, GROUND8);
  const c = camD(t, tt, plan), fed = fedAt(t, plan), top = SLOT - fed;
  const turn = span(t, tt.fifties + .2, tt.fifties + 1.7);                                  // the receipt tears off, turns, thins into the line
  const tear = expoIn(span(t, tt.fifties + .05, tt.fifties + .55));
  const streetOn = vigOnD(t, tt, plan)[1] + VIGP[3] > -40;                                  // skip the live street once it has scrolled away
  const drawStreet = (cx) => { if (streetOn) drawC(cx, t, hC, tt); };
  const ink = 1 - smooth(span(t, tt.fifties + .2, tt.fifties + .7));   // item 7's picture and the print fade while the turn is still slow
  // the printer: a dark body under the lip (the paper comes out of the slot); it drops away (tear)
  const body = () => { ctx.save(); ctx.translate(0, 320 * tear);
    ctx.fillStyle = K.lin(ctx, 0, SLOT, 0, SLOT + 300, [[0, '#18224e'], [1, '#080c24']]); ctx.beginPath(); ctx.roundRect(PX0 - 70, SLOT + 4, PW + 140, 420, 26); ctx.fill();
    ctx.fillStyle = rgba(STEEL.base, .35); ctx.fillRect(PX0 - 50, SLOT + 6, PW + 100, 2); ctx.restore(); };
  const lip = () => { ctx.save(); ctx.translate(0, 320 * tear); ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.roundRect(PX0 - 40, SLOT - 4, PW + 80, 12, 6); ctx.fill(); ctx.restore(); };
  if (turn <= 0) {
    ctx.save(); camApply(ctx, c);
    body();
    ctx.save(); ctx.beginPath(); ctx.rect(PX0 - 200, -4000, PW + 400, 4000 + SLOT + 2); ctx.clip();
    ctx.translate(PX0, top); paper(ctx, t, tt, plan, { drawStreet, ink });
    ctx.restore();
    lip();
    ctx.restore();
    // item 7's captions (screen space, on the picture: legible while the camera leans in)
    if (c.inn > .02) {
      const cu = span(t, tt.speak - .1, tt.speak + .35), sw = span(t, tt.learn - .05, tt.learn + .4);
      ctx.save(); ctx.globalAlpha *= smooth(clamp(c.inn * 2));
      if (sw <= 0) caps(ctx, 'SPEAK UP', 960, 846 - 20, cu, { size: 34, col: KG, align: 'center', spacing: .3 });
      else B3.swapCaps(ctx, 'SPEAK UP', 'LEARN IN YOUR FIFTIES', 960, 826, 34, sw, { colA: KG, colB: KG });
      ctx.restore();
    }
    return;
  }
  // the turn: the visible part of the receipt rotates -90° (first items to the left) and thins into the time line of c09. The camera keeps
  // pulling back through it (live camD; a camera frozen at the turn's start stopped the pull-back dead), the rotation runs on a trapezoid
  // over 1.2 s, and the picture's ink fades while the turn is still slow (`ink` above; a full-size sheet washing to blank at full turning
  // speed: smooth.py 19)
  const e1 = K.trapEase(.3)(span(turn, 0, .8)), e2 = sineIO(span(turn, .3, 1));
  const c0 = c, visTop = Math.max(0, -top - 40), visBot = Math.max(visTop + 400, SLOT - top);   // paper rows on screen
  const Lp = visBot - visTop, cx0 = c0.sx + (PX0 + PW / 2 - c0.fx) * c0.z, cy0 = c0.sy + (top + (visTop + visBot) / 2 - c0.fy) * c0.z;
  const tl = TIMELINE0, tx = (tl.x0 + tl.x1) / 2, ty = tl.y;
  const len = lerp(Lp * c0.z, tl.x1 - tl.x0, e2), th = lerp(PW * c0.z, tl.th, e2), ang = -Math.PI / 2 * e1;
  ctx.save(); camApply(ctx, c); body(); lip(); ctx.restore();
  ctx.save(); ctx.translate(lerp(cx0, tx, e2), lerp(cy0, ty, e2)); ctx.rotate(ang);
  ctx.scale(th / PW, len / Lp); ctx.translate(-PW / 2, -(visTop + visBot) / 2);
  ctx.beginPath(); ctx.rect(-20, visTop, PW + 40, Lp); ctx.clip();
  paper(ctx, t, tt, plan, { drawStreet, shadow: e2 < .5, ink, vig: streetOn });
  ctx.restore();
  if (e2 > .6) { ctx.save(); ctx.globalAlpha *= smooth(span(e2, .6, 1)); ctx.fillStyle = P.cream; ctx.fillRect(lerp(cx0, tx, e2) - len / 2, ty - tl.th / 2, len, tl.th); ctx.restore(); }
}

export default async function c08(Tm, R) {
  const G = (ph, after) => Tm.G(ph, 0, after);
  const tt = {}; tt.mr = Tm.MR(3);
  tt.harv = G('Harvard', tt.mr - .2); tt.mich = G('Michael Sandel', tt.harv); tt.work = G('work isn', tt.mich); tt.earn = G('earn a living', tt.work);
  tt.contr = G('contribute', tt.earn); tt.recog = G('recognized', tt.contr); tt.here = G('Here he is', tt.recog); tt.y2020 = G('twenty twenty', tt.here);
  tt.right = G("He's right", R['D.04'] - .5); tt.y2050 = G('twenty fifty', tt.right); tt.wwork = G('world without work', tt.y2050); tt.dign = G('Dignity', tt.wwork);
  tt.chose = G('chose', tt.dign); tt.value = G('others value', tt.chose); tt.say = G('a say in', tt.value) + .16; tt.done = G('done', tt.say);
  tt.none = R['P.01']; tt.free = G('free', tt.none); tt.proven = G('proven everywhere', tt.free); tt.trials = G('trials so far', tt.proven); tt.volunt = G('volunteered', tt.trials);
  tt.t32 = G('Thirty-two hours', R['P.02'] - .3); tt.quarter = G('quarter more', tt.t32); tt.whereAI = G('Where A.I.', R['P.03'] - .3); tt.owners = G('owners give up', tt.whereAI);
  tt.profit = G('profit', tt.owners); tt.retr = G('Retraining pay', R['P.04'] - .3); tt.pubmoney = G('public money', tt.retr); tt.asay = G('A say slows', R['P.05'] - .3);
  tt.slows = G('slows', tt.asay); tt.floor = G('floor needs', R['P.06'] - .3); tt.share = G('a public share', tt.floor); tt.voters = G('voters to agree', tt.share);   // VO re-rendered 16.12. (faktencheck 15.12.)
  tt.asks = G('asks something', R['P.07'] - .3); tt.ofyou = G('of you', tt.asks); tt.speak = G('speak up', tt.ofyou); tt.together = G('together with', tt.speak);
  tt.learn = G('learn something', tt.together); tt.fifties = G('fifties', tt.learn);
  const plan = receiptPlan(tt);
  const A = { id: 'D.01', pre: R['D.01'] - tt.mr, out: { k: 'fn', lead: .45, dur: .9, fn: (ctx, u, dA, dB, t) => openFn(frameOnA(t, tt))(ctx, u, dA, dB) }, draw: (ctx, t, s) => drawA(ctx, t, s, tt) };
  const C5 = clipShot(Tm, R, 'C5', 'D.04', { into: [FR[0], FR[1], FR[2]] });
  const Bs = { id: 'D.04', out: { k: 'fn', lead: .3, dur: 1.2, fn: K.revealFn((t) => frameOnB(t, tt), { pushA: 1.05, radius: 10, edge: P.cream }) }, draw: (ctx, t, s) => drawB(ctx, t, s, tt) };
  const Cs = { id: 'D.05', pre: R['D.05'] - (tt.y2050 + .75), out: { k: 'fn', lead: .45, dur: 1.35, fn: K.shrinkFn([0, 0, W, H], (t) => vigOnD(t, tt, plan), { fadeFrom: .55, fadeTo: .98, radius: 8 }) }, draw: (ctx, t, s) => drawC(ctx, t, s, tt) };
  const Ds = { id: 'P.01', pre: R['P.01'] - (tt.done + .55 + .45), out: { k: 'fn', lead: .12, dur: .3, fn: (ctx, u, dA, dB) => { dA(ctx); ctx.save(); ctx.globalAlpha = smooth(u); dB(ctx); ctx.restore(); } },
    draw: (ctx, t, s) => drawD(ctx, t, s, tt, plan, Cs.h) };
  return [A, C5, Bs, Cs, Ds];
}
