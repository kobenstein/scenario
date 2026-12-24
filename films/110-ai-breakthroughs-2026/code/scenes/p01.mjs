// Film 110 · PLACE 1 (19:12–20:08) · builder C. One shot per new image (id = its first row). + eC8 when the Goenka clip slot is on.
// Carriers: (02.20) iris at the top tip → the clinic lamp (01.01, lamp at screen 960/402) · portal into the light box (the scan world:
// your silhouette) · lineOpen on the timeline → the row of people with scan cards · portal into your card → the server · pull back out of
// one drawer → the wall of scans (NORMAL rains) · the ring sweeps the fan of old files · portal into the gold point's scan · lineOpen →
// the street of four · the time line → seasons, you walking under NORMAL (→ close.mjs S.01 continues the same street, same camera).
import * as K from '../lib/f110_kit.mjs';
import { PN, lineOpen, toClip } from './common.mjs';
import { amberP, dawnWash, nightC, disc, gpath, checkG } from './p08_05.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, clamp, lerp, span, sineIO, quartIO, expoOut, on, live, at, shot, FN, caps, big, T, rgba, mixHex, lin, rad, halo,
  drift, prng, hash01, personA, youA, ground, lamp, lightBox, scanSlice, stampWord, folder, scanRing, gownSit, monthTicks, placeNum, PULL, PORT, IRIS, CUT } = K;

const DAWN = .6;
// ---------------------------------------------------------------- the clinic at night (01.01–01.02; close S.07–S.11 imports it)
export const LAMP1 = [960, 200, 62], BOX1 = [150, 250, 360, 300];
export function clinic(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 800, [[0, '#070c2c'], [1, '#131d56']]); ctx.fillRect(-W, -H, W * 3, H + 800 + 1);
  ctx.fillStyle = lin(ctx, 0, 800, 0, 1200, [[0, '#0b1134'], [1, '#05081c']]); ctx.fillRect(-W, 800, W * 3, H);
  ctx.fillStyle = rgba('#3a5cc0', .25); ctx.fillRect(-W, 799, W * 3, 2);
  // the window to the right: night (dawn later in the close)
  const dw = clamp(o.dawn ?? 0); ctx.fillStyle = lin(ctx, 0, 230, 0, 560, [[0, mixHex('#0a1236', '#6d7fc0', dw)], [1, mixHex('#1a2660', '#ffcf8a', dw)]]); ctx.fillRect(1560, 230, 260, 330);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = rgba(AMBER.lit, (.35 + .2 * Math.sin(t * .4 + i)) * (1 - dw * .6)); ctx.fillRect(1575 + hash01(i * 7) * 230, 470 + hash01(i * 3) * 80, 5, 7); }
  ctx.strokeStyle = '#1c2758'; ctx.lineWidth = 12; ctx.strokeRect(1560, 230, 260, 330); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1690, 230); ctx.lineTo(1690, 560); ctx.stroke();
  const lo = o.lamp ?? 1; lamp(ctx, ...LAMP1, t, { on: lo });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 240, 0, 760, [[0, rgba(GOLD.lit, .15 * lo)], [1, rgba(GOLD.lit, .02)]]);
  ctx.beginPath(); ctx.moveTo(905, 250); ctx.lineTo(1015, 250); ctx.lineTo(1430, 760); ctx.lineTo(880, 760); ctx.closePath(); ctx.fill(); ctx.restore();
  lightBox(ctx, ...BOX1, t, { on: o.box ?? .9, scan: o.scan });
  ctx.fillStyle = '#05081c'; ctx.fillRect(1040, 676, 12, 124); ctx.fillRect(1380, 676, 12, 124);   // the bed, empty: you have gone home long ago
  ctx.fillStyle = lin(ctx, 0, 640, 0, 676, [[0, '#4a5a94'], [1, '#26336a']]); ctx.beginPath(); ctx.roundRect(1000, 640, 420, 38, 10); ctx.fill();
  ctx.fillStyle = rgba('#dfe6f6', .45); ctx.fillRect(1130, 636, 260, 6);
  if ((o.doc ?? 0) > 0) { const k = clamp(o.raise ?? 0), hands = personA(ctx, 640, 800, 330, { pose: 'stand', dir: -1, long: true, look: .05 + .1 * k, light: -1, back: .3, a: o.doc, armR: [lerp(.25, 2.2, k), lerp(.15, 2.55, k)] });
    if (hands && k > .05) { const [hx, hy] = hands.R; ctx.save(); ctx.globalAlpha *= o.doc * clamp(k * 3); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(hx - 15, hy - 30, 30, 16, 3); ctx.fill(); ctx.fillStyle = '#8e7a5a'; ctx.fillRect(hx - 4, hy - 46, 8, 18); ctx.restore(); } }
}
// 01.13 / eC8: one NORMAL scan, large, the tiny gold point (find 0..1); faint dots around it close into a gold ring (g 0..1); dk(i) = dot i 0..1
const G13 = [960 + .22 * 300 * .88, 520 + .05 * 300 * .66], CAM13 = [G13[0], G13[1], 1.7];
function goldScan(ctx, t, find, g, dk) {
  card(ctx, 960, 520, 600, t, { stamp: 1, find });
  const [fx, fy] = G13;
  for (let i = 0; i < 16; i++) { const q = i / 16 * 6.283, rr = 120 + 40 * hash01(i), k = dk(i), px = fx + Math.cos(q) * lerp(rr, 90, g), py = fy + Math.sin(q) * lerp(rr, 90, g);
    ctx.fillStyle = rgba(g > .5 ? GOLD.lit : '#dfe6ff', .5 * k + .4 * g); ctx.beginPath(); ctx.arc(px, py, 3 + 2 * g, 0, 7); ctx.fill(); }
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .85 * g); ctx.lineWidth = 3; ctx.shadowColor = rgba(GOLD.base, .9); ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(fx, fy, 90, -Math.PI / 2, -Math.PI / 2 + 6.283 * sineIO(g)); ctx.stroke(); ctx.restore(); halo(ctx, fx, fy, 260, .25 * g, GOLD.base, GOLD.core); }
}
// a 16:9 window that rises for a clip (the eCx lead-ins, as in p04_02.mjs)
function clipWin(ctx, x, y, w, u) { if (u <= 0) return; const k = quartIO(clamp(u)), h = w * 9 / 16; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05070f', .9); ctx.beginPath(); ctx.roundRect(x, y + h * (1 - k) / 2, w, h * k, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
// a scan card (a CT slice on a pale frame), optional NORMAL stamp
export function card(ctx, x, y, w, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#000', .35); ctx.fillRect(-w / 2 + 8, -w / 2 + 10, w, w);
  ctx.fillStyle = mixHex('#c8d3ee', '#ffe2a8', clamp(o.warm ?? 0)); ctx.fillRect(-w / 2 - w * .03, -w / 2 - w * .03, w * 1.06, w * 1.06);
  scanSlice(ctx, -w / 2, -w / 2, w, w, t, { find: o.find, fx: .22, fy: .05 });
  if ((o.stamp ?? 0) > 0) stampWord(ctx, 'NORMAL', 0, w * .12, o.stamp, { size: w * .13, rot: -.09, crack: o.crack });
  ctx.restore();
}
// the pancreas: a small leaf shape lying across the belly
function leaf(ctx, x, y, s, a, t) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-.18); halo(ctx, 0, 0, 70 * s, .35, AMBER.base, AMBER.lit);
  ctx.fillStyle = lin(ctx, -40 * s, 0, 46 * s, 0, [[0, AMBER.lit], [1, AMBER.base]]); ctx.beginPath(); ctx.moveTo(-44 * s, 4 * s);
  ctx.bezierCurveTo(-30 * s, -16 * s, 20 * s, -14 * s, 46 * s, -4 * s); ctx.bezierCurveTo(24 * s, 8 * s, -20 * s, 14 * s, -44 * s, 4 * s); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.shade || '#7a3b17', .6); ctx.lineWidth = 1.5 * s; ctx.beginPath(); ctx.moveTo(-40 * s, 3 * s); ctx.quadraticCurveTo(0, -4 * s, 42 * s, -3 * s); ctx.stroke(); ctx.restore();
}
// the server cabinet with drawers of scan slices; o { open (drawer i opened 0..1), people 0..1 (tiny amber people sitting in the drawers), glow }
export const SRV = { x: 760, y: 140, w: 400, h: 660, n: 8 };
function server(ctx, t, o = {}) {
  const { x, y, w, h, n } = SRV, dh = h / n; halo(ctx, x + w / 2, y + h / 2, 700, .18, CYAN.deep, CYAN.body);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#0d1540'], [.5, '#18245e'], [1, '#0b1238']]); ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
  for (let i = 0; i < n; i++) { const yy = y + i * dh, op = clamp(o.open?.(i) ?? 0), dx = op * 70;
    ctx.fillStyle = '#0a1034'; ctx.fillRect(x + 8, yy + 6, w - 16, dh - 12);
    ctx.save(); ctx.translate(dx, op * 8);
    ctx.fillStyle = lin(ctx, 0, yy, 0, yy + dh, [[0, '#26336e'], [1, '#141c4c']]); ctx.fillRect(x + 12, yy + 8, w - 24, dh - 16);
    const pw = clamp(o.people ?? 0) * clamp((o.people ?? 0) * 3 - i * .28);   // a warm light comes on inside the drawer before its people appear
    for (let k = 0; k < 22; k++) { const sx = x + 26 + k * ((w - 52) / 22); ctx.fillStyle = rgba('#aab6d8', (.22 + .25 * hash01(i * 40 + k)) * (1 - .8 * pw)); ctx.fillRect(sx, yy + 14, 6, dh - 28); }   // the slices, edge-on
    if (pw > 0) { ctx.fillStyle = lin(ctx, 0, yy + 8, 0, yy + dh - 8, [[0, rgba(AMBER.base, .12 * pw)], [1, rgba(AMBER.lit, .55 * pw)]]); ctx.fillRect(x + 12, yy + 8, w - 64, dh - 16); }
    ctx.fillStyle = rgba(CYAN.body, .55 + .3 * Math.sin(t * 2 + i * 1.7)); ctx.fillRect(x + w - 40, yy + dh / 2 - 3, 10, 6);   // a status light
    const pp = clamp(o.people ?? 0); if (pp > 0) for (let k = 0; k < 4; k++) { const kk = clamp(pp * 3 - (i * 4 + k) * .07); if (kk <= 0) continue;
      amberP(ctx, x + 60 + k * 82 + 10 * hash01(i * 9 + k), yy + dh - 10, dh * .8, { a: kk, pose: hash01(i + k * 5) < .5 ? 'stand' : 'look', look: .3, glow: 3, dir: k % 2 ? 1 : -1 }); }
    ctx.restore(); }
}
// the street at night (01.14–01.17, close S.01): far blocks, warm windows, the pavement at y 800; o { season: 0 summer · 1 winter · 2 summer, dawn }
export function street1(ctx, t, o = {}) {
  ground(ctx, t, { glow: [960, 420, 1300, .25], stars: 50 }); dawnWash(ctx, o.dawn ?? DAWN);
  const r = prng(5101); let x = -300;
  while (x < 2300) { const w = 80 + r() * 140, h = 160 + r() * 260; ctx.fillStyle = lin(ctx, 0, 800 - h, 0, 800, [[0, '#121c52'], [1, '#0b123e']]); ctx.fillRect(x, 800 - h, w, h);
    for (let k = 0; k < 10; k++) if (r() < .45) { ctx.fillStyle = rgba(AMBER.lit, .3 + .25 * Math.sin(t * .3 + k + x)); ctx.fillRect(x + 10 + r() * (w - 26), 800 - h + 14 + r() * (h - 40), 8, 11); } x += w + 6; }
  ctx.fillStyle = '#080d2c'; ctx.fillRect(-W, 800, W * 3, H); ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(-W, 800, W * 3, 2);
  const sn = clamp(o.snow ?? 0); if (sn > 0) { ctx.fillStyle = rgba('#e8eeff', .75 * sn); for (let i = 0; i < 120; i++) { const ph = (t * .12 + hash01(i)) % 1; ctx.beginPath(); ctx.arc(-200 + hash01(i * 3) * 2400 + Math.sin(t + i) * 12, -100 + ph * 1000, 1.5 + hash01(i * 5) * 2, 0, 7); ctx.fill(); }
    ctx.fillStyle = rgba('#dfe6ff', .35 * sn); ctx.fillRect(-W, 796, W * 3, 6); }
  const su = clamp(o.sun ?? 0); if (su > 0) halo(ctx, 1500, 200, 520, .22 * su, AMBER.base, '#ffe6b0');
}
// the season bar (01.16): sun · flake · sun along the 16-month line
function sun(ctx, x, y, r, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, r * 3, .4, AMBER.base, '#ffe9b8'); ctx.fillStyle = '#ffd890'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = '#ffd890'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const q = i / 8 * 6.283 + t * .2; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * 1.4, y + Math.sin(q) * r * 1.4); ctx.lineTo(x + Math.cos(q) * r * 1.85, y + Math.sin(q) * r * 1.85); ctx.stroke(); } ctx.restore(); }
function flake(ctx, x, y, r, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * .15); halo(ctx, 0, 0, r * 2.4, .3, '#7f9be8', '#eef3ff');
  ctx.strokeStyle = '#eef3ff'; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r); ctx.moveTo(0, -r * .6); ctx.lineTo(r * .25, -r * .8); ctx.moveTo(0, -r * .6); ctx.lineTo(-r * .25, -r * .8); ctx.stroke(); } ctx.restore(); }
// you walking with the word NORMAL floating above you (01.17 → S.01)
export const WALK = { x0: 380, x1: 1180, y: 800, h: 300 };
// your x on the street: from 01.16 to the start of S.01, then you slow down and stop (S.01 uses the same function)
export const walkX = (t, R) => lerp(WALK.x0 - 200, WALK.x1, span(t, R['01.16'] - .2, R['S.01'])) + 70 * Math.sin(Math.PI / 2 * clamp((t - R['S.01']) / 1.1));
export function walker(ctx, t, x, o = {}) {
  const stop = clamp(o.stop ?? 0), ph = t * 5.2 * (1 - stop);
  youA(ctx, x, WALK.y, WALK.h, stop > .95 ? { pose: 'look', look: .2 + .5 * clamp(o.look ?? 0), dir: 1, light: 1, back: .4 } : { walk: ph, dir: 1, light: 1, back: .4 });
  const k = clamp(o.word ?? 1); if (k > 0) stampWord(ctx, 'NORMAL', x + 10, WALK.y - WALK.h - 90 + 6 * Math.sin(t * 1.3), k, { size: 64, rot: -.05 + .02 * Math.sin(t * .9), crack: o.crack, lift: o.lift, col: P.cream });
}

export default function (Tm, R) {
  const C0 = [LAMP1[0], LAMP1[1] - (402 - H / 2) / 2.3, 2.3];   // lamp at screen (960, 402) = where 02.20's tip iris opens
  const BOXC = [BOX1[0] + BOX1[2] / 2, BOX1[1] + BOX1[3] / 2];
  return [
    // 01.01 the tip star is the examination lamp again; the camera sinks from it into the night clinic, the doctor at the light box raises
    // the stamp; "1" · 01.02 NORMAL slams onto the scan (on the word), the camera on the box
    shot({ id: '01.01', type: 'M', push: 0, c0: C0, cam: [[['01.01', .15], 860, 470, 1.02, 1.9], [['01.02', -.75], BOXC[0] + 60, BOXC[1] + 10, 1.75, 1.0]],
      bg: (ctx, t, s) => { clinic(ctx, t, { doc: on(t, s, ['01.01', .5], 1.0), raise: on(t, s, ['01.02', -1.1], .8) }); dawnWash(ctx, .25); },
      els: [FN(['01.02', -.1], (ctx, t, u, s) => stampWord(ctx, 'NORMAL', BOXC[0], BOXC[1] + 60, clamp((t - at(s, '01.02') + .08) / .32), { size: 74 }), { d: .01 })],
      fg: (ctx, t, s) => placeNum(ctx, 1, 1380, 360, on(t, s, ['01.01', .5], .8) * (1 - on(t, s, ['01.02', -.9], .4))),
      out: PORT(BOX1, { lead: .45, dur: 1.0 }) }),
    // 01.03 inside the scan: your silhouette, the body outline in cream, the pancreas a small amber leaf; to the right a time line runs to
    // the diagnosis point at its far end ("too late")
    shot({ id: '01.03', type: 'M', push: .03, c0: [960, 540, 1.04], bg: nightC([620, 470, 900, .3], { dawn: DAWN, stars: 20 }),
      els: [FN(['01.03', -1.6], (ctx, t, u, s) => {
        const k = on(t, s, ['01.03', -.3], .9); youA(ctx, 600, 860, 640, { pose: 'stand', dir: 1, look: .1, light: 1, back: .55, a: k, view: 'back' });
        ctx.save(); ctx.globalAlpha *= k * .7; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.setLineDash([4, 9]); ctx.beginPath(); ctx.ellipse(600, 560, 150, 360, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        const sl = live(t, s, ['01.03', -.2], ['01.03', 1.6], .5); if (sl > 0) { ctx.fillStyle = rgba('#c8d3ee', .5 * sl); ctx.fillRect(420, 556, 360, 3); }   // where the slice was taken
        leaf(ctx, 610, 560, 1.2, on(t, s, ['Pancreatic', .1], .6), t);
        const tl = on(t, s, ['Pancreatic', .6], 1.2), x0 = 760, x1 = 1660, y = 560, late = on(t, s, ['too late', -.1], .5);
        if (tl > 0) { gpath(ctx, [[x0, y], [lerp(x0, x1, tl), y]], P.cream, 2.5, .6 * tl, { glow: false });
          for (let i = 0; i <= 12; i++) { const xx = lerp(x0, x1, i / 12); if (xx > lerp(x0, x1, tl)) break; ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(xx - 1, y - 10, 2, 20); }
          const px = lerp(x0, x1, sineIO(span(t, at(s, 'Pancreatic') + .6, at(s, 'too late')))); halo(ctx, px, y, 30, .6 * tl, AMBER.base, AMBER.lit); ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.arc(px, y, 6, 0, 7); ctx.fill();
          if (late > 0) { halo(ctx, x1, y, 90 * late, .7 * late, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, late); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x1, y, 26, 0, 6.283 * late); ctx.stroke(); } }
      }, { d: .01 })],
      out: lineOpen(800, { lead: .4, dur: 1.0 }) }),
    // 01.04 a row of people, each holds up a scan card ("for something else entirely"), 40+ · 01.05 one of them is you in the yellow coat,
    // the others dim, the camera comes to your card
    shot({ id: '01.04', type: 'M', push: 0, c0: [960, 620, 1.22], cam: [[['Maybe you', -.2], 1060, 470, 1.55, 1.5]], bg: nightC([960, 520, 1200, .3], { dawn: DAWN, stars: 30 }),
      els: [FN(['01.04', -1.6], (ctx, t, u, s) => {
        ctx.fillStyle = '#0a1034'; ctx.fillRect(-W, 820, W * 3, H); ctx.fillStyle = rgba(GOLD.lit, .15); ctx.fillRect(-W, 820, W * 3, 2);
        const me = on(t, s, ['Maybe you', -.1], .7), cards = (i) => on(t, s, ['scan of their belly', -.3 + i * .09], .6);
        for (let i = 0; i < 8; i++) { const x = 240 + i * 205, hh = 260 + 20 * hash01(i * 3), you = i === 4, k = on(t, s, ['01.04', -.4 + i * .07], .8);
          if (you) { ctx.save(); ctx.globalAlpha *= k; youA(ctx, x, 820, hh, { pose: 'stand', dir: -1, look: .1, light: 1, back: .35, armR: [2.3, 2.6] }); ctx.restore(); }
          else amberP(ctx, x, 820, hh, { a: k * (1 - .6 * me), dir: i < 4 ? 1 : -1, armR: [2.3, 2.6], glow: .6 });
          const c = cards(i); if (c > 0) card(ctx, x + (you ? -18 : (i < 4 ? 18 : -18)), 820 - hh - 70 - 20 * (1 - expoOut(c)), 96, t, { a: c * (you ? 1 : 1 - .55 * me), warm: you ? me : 0 }); }
      }, { d: .01 })],
      fg: (ctx, t, s) => { const f = on(t, s, ['over forty', .1], .7) * (1 - on(t, s, ['Maybe you', -.4], .4)); if (f > 0) big(ctx, [['40+', .95]], 960, 190, 120, f, { align: 'center' }); },
      out: PORT([1060 - 66, 820 - 270 - 70 - 66, 132, 132], { lead: .45, dur: 1.05 }) }),
    // 01.06 those scans are still on a server: the cabinet, its drawers full of slices · 01.07 a doctor at a screen, one scan, her amber
    // check ("nothing wrong") · 01.08 in the drawers sit small amber people: the people in those files
    shot({ id: '01.06', type: 'M', push: 0, c0: [SRV.x + SRV.w / 2, 470, 1.25], cam: [[['Doctors', -.4], 1180, 520, 1.05, 1.6], [['files', -.6], SRV.x + SRV.w / 2 + 20, 400, 1.55, 1.8]],
      bg: nightC([960, 470, 1100, .26], { dawn: DAWN, stars: 0 }),
      els: [FN(['01.06', -1.6], (ctx, t, u, s) => {
        ctx.fillStyle = '#080d2c'; ctx.fillRect(-W, 800, W * 3, H);
        server(ctx, t, { open: (i) => (i === 3 ? live(t, s, ['01.06', .2], ['Doctors', -.2], .7) : 0), people: on(t, s, ['files', -.2], 1.6) });
        const dk = live(t, s, ['Doctors', -.3], ['files', -.7], .7); if (dk > 0) { ctx.save(); ctx.globalAlpha *= dk;
          ctx.fillStyle = '#141c4c'; ctx.fillRect(1240, 620, 360, 14); ctx.fillRect(1290, 634, 12, 166); ctx.fillRect(1540, 634, 12, 166);
          ctx.fillStyle = '#1c2655'; ctx.fillRect(1330, 420, 230, 180); ctx.fillStyle = '#0c1236'; ctx.fillRect(1340, 430, 210, 160); card(ctx, 1445, 510, 120, t, {});
          checkG(ctx, 1540, 450, 34, on(t, s, ['nothing wrong', -.1], .5), AMBER.lit, AMBER.base);
          personA(ctx, 1640, 800, 300, { pose: 'look', dir: -1, look: .15, light: -1, back: .35, long: true, armR: [1.5, 1.9] }); ctx.restore(); }
      }, { d: .01 })],
      out: PULL([SRV.x + 40, SRV.y + 3 * SRV.h / SRV.n, SRV.w - 80, SRV.h / SRV.n], { lead: .45, dur: 1.1 }) }),
    // 01.09 NORMAL rains onto a wall of scans · 01.10 they slide into the file · 01.11 a machine goes back through them: the cyan ring comes
    // · 01.12 the old files fan out and flick past the ring, scan after scan
    shot({ id: '01.09', type: 'E', push: .02, c0: [960, 540, 1], bg: nightC([960, 470, 1100, .26], { dawn: DAWN, stars: 20 }),
      els: [FN(['01.09', -1.6], (ctx, t, u, s) => {
        const into = on(t, s, ['01.10', -.1], 1.0), fan = on(t, s, ['01.12', -.3], 1.0);
        for (let i = 0; i < 18; i++) { const c = i % 6, r = Math.floor(i / 6), x0 = 360 + c * 240, y0 = 250 + r * 230, k = on(t, s, ['01.09', -.9 + i * .03], .5);
          const fx = 960 + (i - 8.5) * 58 * fan, fy = 560 + Math.abs(i - 8.5) * 10 * fan, x = lerp(lerp(x0, 380, into), fx, fan), y = lerp(lerp(y0, 560, into), fy, fan);
          card(ctx, x, y, lerp(170, 120, into), t, { a: k * (1 - .5 * into * (1 - fan)), rot: (i - 8.5) * .045 * fan + (1 - into) * (hash01(i) - .5) * .08, stamp: clamp((t - at(s, '01.09') - i * .035 + .06) / .3) }); }
        folder(ctx, 230, 420, 300, 280, t, { open: into * (1 - fan), a: into * (1 - fan) });
        const rk = on(t, s, ['01.11', -.1], 1.0), rx = lerp(1900, lerp(520, 1400, (Math.sin((t - at(s, '01.12')) * 2.4) * .5 + .5)), sineIO(rk));
        scanRing(ctx, fan > 0 ? lerp(lerp(1900, 1100, sineIO(rk)), 600 + 760 * (.5 + .5 * Math.sin((t - at(s, '01.12')) * 2.2)), fan) : lerp(1900, 1100, sineIO(rk)), 560, 160, t, { a: rk, think: .9 });
      }, { d: .01 })],
      out: PORT([960 - 2 * 58 - 60, 560 - 60, 120, 120], { lead: .45, dur: 1.05 }) }),
    // 01.13 one NORMAL scan, large: a tiny gold point, already there; faint dots around it connect into a gold ring (the wow of place 1)
    shot({ id: '01.13', type: 'E', push: .02, c0: [960, 540, 1], cam: [[['already there', -.7], ...CAM13, 1.8]], bg: nightC([960, 520, 1000, .3], { dawn: DAWN, stars: 20 }),
      els: [FN(['01.13', -1.6], (ctx, t, u, s) => goldScan(ctx, t, on(t, s, ['already there', -.2], 1.2), on(t, s, ['in the file', -.1], 1.4), (i) => on(t, s, ['01.13', .6 + i * .12], .6)), { d: .01 })],
      out: (next) => (next && next.id === 'eC8' ? CUT : lineOpen(780, { lead: .4, dur: 1.0 })) }),
    // eC8 (only with the Goenka clip): the same scan, the camera pulls back off the gold ring, a 16:9 window rises beside it, the clip opens from it
    shot({ id: 'eC8', type: 'M', push: 0, c0: R && R.eC8 != null ? [CAM13[0], CAM13[1], CAM13[2] * (1 + .02 * sineIO(span(R.eC8, R['01.13'] - .5, R.eC8 + .5)))] : CAM13, cam: [[['eC8', .1], 1180, 540, 1.0, 2.4]], bg: nightC([960, 520, 1000, .3], { dawn: DAWN, stars: 20 }),
      els: [FN(['eC8', -1.6], (ctx, t) => goldScan(ctx, t, 1, 1, () => 1), { d: .01 })],
      fg: (ctx, t, s) => clipWin(ctx, 1060, 300, 700, on(t, s, ['eC8', 1.7], 1.0)),
      out: toClip([1060, 300, 700]) }),
    // 01.14 four people on the street; three get a gold ring ("three of every four"), 3 / 4
    shot({ id: '01.14', type: 'M', push: .03, c0: [960, 600, 1.25], bg: (ctx, t) => street1(ctx, t, {}),
      els: [FN(['01.14', -1.6], (ctx, t, u, s) => {
        for (let i = 0; i < 4; i++) { const x = 560 + i * 270 + (t - s.a) * 14, gold = i !== 2 ? on(t, s, ['three of every four', -.2 + i * .12], .6) : 0;
          amberP(ctx, x, 800, 290 + 14 * hash01(i), { walk: t * 4 + i * 1.3, dir: 1, glow: 1.6, a: on(t, s, ['01.14', -.3 + i * .1], .7) });
          if (gold > 0) { ctx.strokeStyle = rgba(GOLD.lit, .9 * gold); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, 800 - 140, 120, -Math.PI / 2, -Math.PI / 2 + 6.283 * gold); ctx.stroke(); halo(ctx, x, 660, 150, .15 * gold, GOLD.base, GOLD.core); } }
              }, { d: .01 })],
      fg: (ctx, t, s) => { const f = on(t, s, ['three of every four', .5], .8); if (f > 0) big(ctx, [['3 / 4', .95]], 960, 210, 130, f, { align: 'center' }); },
      out: lineOpen(560, { lead: .4, dur: 1.0 }) }),
    // 01.15 a time line from the scan to the diagnosis, 16 MONTHS · 01.16 along it the seasons: sun, flake, sun (the street turns summer →
    // winter → summer) · 01.17 you walk through them, the word NORMAL floats above you
    shot({ id: '01.15', type: 'E', push: 0, c0: [960, 540, 1], cam: [[['01.17', -.3], 860, 560, 1.12, 2.2]],
      bg: (ctx, t, s) => street1(ctx, t, { snow: live(t, s, ['winter', -.2], ['another summer', -.2], .6), sun: live(t, s, ['summer', -.2], ['winter', -.2], .6) + on(t, s, ['another summer', -.1], .8) }),
      els: [FN(['01.15', -1.6], (ctx, t, u, s) => {
        const x0 = 360, x1 = 1560, y = 250, tl = on(t, s, ['01.15', -.2], 1.4), fade = on(t, s, ['01.17', .4], 1.0);
        ctx.save(); ctx.globalAlpha *= 1 - fade;
        card(ctx, x0 - 60, y, 80, t, { a: tl, stamp: tl });
        monthTicks(ctx, t, { x0, x1, y, n: 16, u: on(t, s, ['sixteen months', -.6], 1.6) * tl });
        if (tl > .8) { halo(ctx, x1 + 40, y, 50, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x1 + 40, y, 7, 0, 7); ctx.fill(); }
        const m = on(t, s, ['sixteen months', .1], .7); if (m > 0) caps(ctx, '16 MONTHS', 960, y - 70, m, { size: 46, col: GOLD.lit, align: 'center', spacing: .2 });
        sun(ctx, lerp(x0, x1, .2), y + 110, 26, on(t, s, ['summer', -.1], .5), t); flake(ctx, lerp(x0, x1, .55), y + 110, 30, on(t, s, ['winter', -.1], .5), t); sun(ctx, lerp(x0, x1, .88), y + 110, 26, on(t, s, ['another summer', -.1], .5), t);
        ctx.restore();
        const wk = on(t, s, ['01.16', -.2], .8), x = walkX(t, s.R);
        if (wk > 0) { ctx.save(); ctx.globalAlpha *= wk; walker(ctx, t, x, { word: on(t, s, ['word normal', -.2], .6) }); ctx.restore(); }
      }, { d: .01 })],
      out: CUT }),   // close.mjs S.01 continues this street, same camera, same walk (matched frame)
  ];
}
