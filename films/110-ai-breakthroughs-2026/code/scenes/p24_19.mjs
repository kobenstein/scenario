// Film 110 · builder A · places 24–19 (rows 24.01–19.09, + the lead-in eC2 for clip C2). One shot per new picture (id = its first row);
// every element appears on a row id or a spoken phrase. Colour code: gold = the found thing, amber rim = people, cyan = the machine, cream
// type, indigo night (no dawn before 10.01). Helpers shared with p30_25.mjs come from there; motifs of these places are private below.
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
import { toClip } from './common.mjs';
import { H01, PNc, gnum, glowPath, dashFrame, arrowG, strikeA, personW, researcher, thought, disc, nightBg, bandOpen, vPan, hPan, seated } from './p30_25.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, clamp, lerp, span, sineIO, quartIO, expoOut, on, at, shot, FN, caps, T, rgba, mixHex, lin, rad, halo, back, personA, youA, PULL, PORT, IRIS, SLIDE, CUT, mrPre } = K;
const MAN = '#d6c08c', STEELC = '#c9d6ee';

// ======================================================================= PLACE 24 · the price of a thought (24.01–24.07)
// a manila price tag hanging on a string from (x, y). o { len, w, txt, ta (text 0..1), flip 0..1 (turns edge-on at .5), a, k (scale) }
function tag24(ctx, x, y, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const w = o.w ?? 150, h = w * .62, c = h * .3, len = o.len ?? 70, k = o.k ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(.06 * Math.sin(t * 1.3 + 1)); ctx.scale(k, k);
  ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(5, len * .5, 0, len); ctx.stroke();
  ctx.translate(0, len - c * .8); ctx.rotate(.05 * Math.sin(t * 1.7)); ctx.scale(Math.max(.02, Math.abs(Math.cos(Math.PI * clamp(o.flip ?? 0)))), 1);
  const shape = () => { ctx.beginPath(); ctx.moveTo(-w / 2 + c, 0); ctx.lineTo(w / 2 - c, 0); ctx.lineTo(w / 2, c); ctx.lineTo(w / 2, h); ctx.lineTo(-w / 2, h); ctx.lineTo(-w / 2, c); ctx.closePath(); };
  ctx.save(); ctx.translate(5, 7); shape(); ctx.fillStyle = rgba(P.night0, .4); ctx.fill(); ctx.restore();
  shape(); ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, '#efe0b4'], [1, MAN]]); ctx.fill(); ctx.strokeStyle = rgba('#8a7650', .6); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#8a7650'; ctx.beginPath(); ctx.arc(0, c * .8, 6, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(P.night0, '#000', .2); ctx.beginPath(); ctx.arc(0, c * .8, 3.5, 0, 7); ctx.fill();
  if (o.txt && (o.ta ?? 1) > 0 && (o.flip ?? 0) < .5) T(ctx, o.txt, 0, c + (h - c) * .5 + w * .13, { size: w * .36, serif: true, col: PAPER.ink, align: 'center', a: o.ta ?? 1 });
  ctx.restore();
}
// a coin; o { keep 0..1 (the wedge that stays), rest (alpha of the cut-away part), fall 0..1 (the rest drops away), a, flip }
function coin24(ctx, x, y, r, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const keep = clamp(o.keep ?? 1), an = Math.max(.022, keep) * Math.PI * 2, a0 = -Math.PI / 2 - an / 2;
  const face = (clipFn) => { ctx.save(); ctx.beginPath(); clipFn(); ctx.clip(); ctx.fillStyle = rad(ctx, -r * .3, -r * .35, r * 1.4, [[0, '#f3e6bf'], [1, '#a38f5e']]); ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.strokeStyle = rgba('#6e5f3c', .55); ctx.lineWidth = Math.max(1, r * .05); ctx.beginPath(); ctx.arc(0, 0, r * .76, 0, 7); ctx.stroke();
    for (let i = 0; i < 64; i++) { const q = i / 64 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(q) * r * .9, Math.sin(q) * r * .9); ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r); ctx.stroke(); } ctx.restore(); };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(Math.max(.02, Math.abs(Math.cos(Math.PI * clamp(o.flip ?? 0)))), 1);
  if (keep < 1) { const f = clamp(o.fall ?? 0); ctx.save(); ctx.globalAlpha *= (o.rest ?? 1) * (1 - f); ctx.translate(-30 * f, 260 * f * f); ctx.rotate(-.6 * f); face(() => { ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0 + an, a0 + Math.PI * 2); ctx.closePath(); }); ctx.restore();
    face(() => { ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a0 + an); ctx.closePath(); }); }
  else face(() => ctx.arc(0, 0, r, 0, 7));
  ctx.restore();
}
// the laptop on the desk: screen (x, y, w, h); inner(ctx) draws on the screen
function laptop(ctx, x, y, w, h, t, inner) {
  halo(ctx, x + w / 2, y + h / 2, w * 1.1, .26, '#9db8ff', '#eef4ff');
  ctx.fillStyle = '#1b2456'; ctx.beginPath(); ctx.roundRect(x - 10, y - 10, w + 20, h + 20, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#c9d6f4'], [1, '#9fb0de']]); ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); inner(ctx); ctx.restore();
  ctx.fillStyle = '#26306a'; ctx.beginPath(); ctx.moveTo(x - 30, y + h + 10); ctx.lineTo(x + w + 30, y + h + 10); ctx.lineTo(x + w + 60, y + h + 26); ctx.lineTo(x - 60, y + h + 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#a9bdf0', .35); ctx.fillRect(x - 30, y + h + 10, w + 60, 2);
}
// a new car from the side (facing right): body centre-bottom at (x, y) (wheel line), length L. o { sticker {txt, flip, gold, slap}, sweep 0..1 }
const CAR = [[-.5, -.08], [-.49, -.2], [-.44, -.25], [-.3, -.27], [-.18, -.42], [.06, -.44], [.2, -.3], [.42, -.26], [.5, -.17], [.5, -.07], [.46, -.04], [-.47, -.04]];
function car24(ctx, x, y, L, t, o = {}) {
  ctx.save(); ctx.translate(x, y); const s = L;
  ctx.fillStyle = rgba('#000', .35); ctx.beginPath(); ctx.ellipse(0, 4, L * .52, L * .03, 0, 0, 7); ctx.fill();   // the floor shadow
  const body = new Path2D(); CAR.forEach(([u, v], i) => (i ? body.lineTo(u * s, v * s) : body.moveTo(u * s, v * s))); body.closePath();
  ctx.fillStyle = lin(ctx, 0, -.44 * s, 0, 0, [[0, '#3b4c92'], [.45, '#24336f'], [1, '#121a48']]); ctx.fill(body);
  ctx.strokeStyle = rgba('#c9d6f4', .5); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-.44 * s, -.25 * s); ctx.lineTo(-.3 * s, -.27 * s); ctx.lineTo(-.18 * s, -.42 * s); ctx.lineTo(.06 * s, -.44 * s); ctx.lineTo(.2 * s, -.3 * s); ctx.lineTo(.42 * s, -.26 * s); ctx.stroke();   // the light along the roof line
  const win = new Path2D(); win.moveTo(-.27 * s, -.28 * s); win.lineTo(-.165 * s, -.405 * s); win.lineTo(.045 * s, -.42 * s); win.lineTo(.17 * s, -.295 * s); win.closePath();
  ctx.fillStyle = lin(ctx, -.27 * s, 0, .17 * s, 0, [[0, '#4f63a8'], [.5, '#2b3a7a'], [1, '#43579c']]); ctx.fill(win);
  ctx.fillStyle = '#1a2458'; ctx.fillRect(-.065 * s, -.42 * s, .016 * s, .14 * s);   // the B pillar
  ctx.strokeStyle = rgba('#0d1438', .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-.06 * s, -.27 * s); ctx.lineTo(-.06 * s, -.06 * s); ctx.moveTo(.2 * s, -.27 * s); ctx.lineTo(.18 * s, -.06 * s); ctx.stroke();   // door seams
  ctx.fillStyle = rgba('#c9d6f4', .55); ctx.fillRect(-.02 * s, -.21 * s, .04 * s, .008 * s); ctx.fillRect(.23 * s, -.21 * s, .04 * s, .008 * s);   // handles
  ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.ellipse(.475 * s, -.19 * s, .018 * s, .01 * s, 0, 0, 7); ctx.fill(); halo(ctx, .48 * s, -.19 * s, .06 * s, .5, '#fff3cf', '#ffffff');
  ctx.fillStyle = mixHex(AMBER.base, '#7a3b17', .3); ctx.fillRect(-.5 * s, -.2 * s, .012 * s, .03 * s);
  for (const wx of [-.31, .31]) { ctx.fillStyle = '#070b24'; ctx.beginPath(); ctx.arc(wx * s, -.06 * s, .085 * s, 0, 7); ctx.fill(); ctx.fillStyle = '#4b5b96'; ctx.beginPath(); ctx.arc(wx * s, -.06 * s, .05 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = '#26326e'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { const q = i / 5 * Math.PI * 2 + t * .05; ctx.beginPath(); ctx.moveTo(wx * s, -.06 * s); ctx.lineTo(wx * s + Math.cos(q) * .045 * s, -.06 * s + Math.sin(q) * .045 * s); ctx.stroke(); } }
  const sw = clamp(o.sweep ?? 0); if (sw > 0 && sw < 1) { ctx.save(); ctx.clip(body); ctx.globalCompositeOperation = 'lighter'; const gx = lerp(-.6, .6, sw) * s; ctx.fillStyle = lin(ctx, gx - .08 * s, 0, gx + .08 * s, 0, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .55)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.restore(); }
  const st = o.sticker; if (st && (st.slap ?? 1) > 0) {   // the window sticker (in the rear side window)
    const sl = clamp(st.slap ?? 1), kk = 1 + (1 - back(sl)) * .5, fl = clamp(st.flip ?? 0), gold = fl >= .5;
    ctx.save(); ctx.translate(-.165 * s, -.335 * s); ctx.rotate(-.04); ctx.scale(kk, kk * Math.max(.03, Math.abs(Math.cos(Math.PI * fl)))); ctx.globalAlpha *= clamp(sl * 4);
    const sw2 = .17 * s, sh = .085 * s; if (gold) halo(ctx, 0, 0, sw2, .5, GOLD.base, GOLD.core);
    ctx.fillStyle = gold ? mixHex('#fff6d6', GOLD.lit, .35) : '#f3ecd6'; ctx.fillRect(-sw2 / 2, -sh / 2, sw2, sh); ctx.strokeStyle = gold ? GOLD.base : rgba('#8a7650', .8); ctx.lineWidth = 2; ctx.strokeRect(-sw2 / 2 + 4, -sh / 2 + 4, sw2 - 8, sh - 8);
    T(ctx, gold ? st.txt2 : st.txt, 0, sh * .2, { size: sh * .55, serif: true, col: gold ? '#5a3f12' : PAPER.ink, align: 'center' }); ctx.restore(); }
  ctx.restore();
}
// a phone (portrait) at centre (x, y), body w × 2.05w; the screen: a widget on top (16:9) + app tiles; o { disc: (i) => 0..1, widget(ctx, x, y, w, h) }
const PH = { x: 960, y: 560, w: 380 }, phScreen = () => { const w = PH.w - 36, h = PH.w * 2.05 - 36; return [PH.x - w / 2, PH.y - h / 2, w, h]; };
const phWidget = () => { const [sx, sy, sw] = phScreen(); return [sx + 18, sy + 44, sw - 36, (sw - 36) * 9 / 16]; };
const TILE_C = ['#4b5ea6', '#3e4f94', '#5868ad', '#43579c', '#56609f', '#4a5a9e', '#3a4a8c', '#5d6fb3'];
function phone24(ctx, t, o = {}) {
  const { x, y, w } = PH, h = w * 2.05, [sx, sy, sw, sh] = phScreen();
  halo(ctx, x, y, w * 1.5, .2, '#9db8ff', '#eef4ff');
  ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.roundRect(x - w / 2 + 10, y - h / 2 + 14, w, h, 46); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#2a3672'], [.5, '#1a2358'], [1, '#2a3672']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 46); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 32); ctx.clip(); ctx.fillStyle = lin(ctx, 0, sy, 0, sy + sh, [[0, '#131c4c'], [1, '#0c1238']]); ctx.fillRect(sx, sy, sw, sh);
  const [wx, wy, ww, wh] = phWidget(); ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.fill(); if (o.widget) { ctx.save(); ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.clip(); o.widget(ctx, wx, wy, ww, wh); ctx.restore(); }
  const cols = 4, gap = 18, tw = (sw - 36 - gap * (cols - 1)) / cols; for (let i = 0; i < 16; i++) { const c = i % cols, r = Math.floor(i / cols), tx = sx + 18 + c * (tw + gap), ty = wy + wh + 34 + r * (tw + gap + 14);
    ctx.fillStyle = TILE_C[(i * 3) % TILE_C.length]; ctx.beginPath(); ctx.roundRect(tx, ty, tw, tw, 16); ctx.fill(); ctx.fillStyle = rgba('#dfe8ff', .22); ctx.beginPath(); ctx.roundRect(tx + tw * .28, ty + tw * .28, tw * .44, tw * .44, 7); ctx.fill();   // a plain glyph
    const dk = o.disc ? clamp(o.disc(i)) : 0; if (dk > 0) { const kk = back(dk); disc(ctx, tx + tw * .76, ty + tw * .24, tw * .19 * kk, t, { a: clamp(dk * 3), think: .8 }); } }
  ctx.restore();
  ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.roundRect(x - 44, sy + 12, 88, 22, 11); ctx.fill();   // the camera notch
}

// ======================================================================= PLACE 23 · an operating room, the nerves of sight (23.01–23.08)
// a surgeon from above: shoulders + head (cap), arms reaching toward (tx, ty); indigo gown, amber rim on the lit side
function surgeonTop(ctx, x, y, s, tx, ty, t, o = {}) {
  const an = Math.atan2(ty - y, tx - x), br = .03 * Math.sin(t * 1.4 + x);
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s * (1 + br), s);
  ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.ellipse(-6, 8, 40, 52, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#26346f'; ctx.lineWidth = 15; ctx.lineCap = 'round'; for (const sd of [-1, 1]) { const rea = 46 + 6 * Math.sin(t * 1.1 + sd + x); ctx.beginPath(); ctx.moveTo(0, sd * 30); ctx.quadraticCurveTo(rea * .55, sd * 30, rea, sd * 12); ctx.stroke(); ctx.fillStyle = '#c4cde8'; ctx.beginPath(); ctx.arc(rea + 4, sd * 12, 7, 0, 7); ctx.fill(); }
  ctx.fillStyle = lin(ctx, -30, 0, 30, 0, [[0, '#1b2660'], [1, '#2e3d80']]); ctx.beginPath(); ctx.ellipse(0, 0, 26, 44, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a4c8e'; ctx.beginPath(); ctx.arc(4, 0, 17, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#8fa3d6', .5); ctx.beginPath(); ctx.arc(8, -3, 9, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.base, .75); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, 0, 26, 44, 0, -1.1, .9); ctx.stroke(); ctx.beginPath(); ctx.arc(4, 0, 17, -1.2, 1); ctx.stroke();
  ctx.restore();
}
// the anatomy: two eyes (x 330), the optic nerves crossing in an X at CH, the pea-sized tumour against the right branch
const CH = [930, 540], EYES = [[330, 420], [330, 660]], TUM = [998, 622, 44], GAP = [1012.6, 578], GAPN = 1.887;   // the gap between tumour and nerve, its normal
const nervePath = (i) => { const [ex, ey] = EYES[i], end = i ? [1580, 400] : [1580, 680]; return [[ex + 48, ey], [lerp(ex, CH[0], .55), lerp(ey, CH[1], .25)], [CH[0], CH[1]], [lerp(CH[0], end[0], .45), lerp(CH[1], end[1], .75)], end]; };
function nerves(ctx, t, o = {}) {   // o { glow 0..1 (light travelling from the eyes), lit [0..1, 0..1] (eye lights), a }
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 2; i++) { const pts = nervePath(i); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const pth = () => { ctx.beginPath(); ctx.moveTo(...pts[0]); ctx.bezierCurveTo(...pts[1], pts[1][0] + 120, lerp(pts[1][1], CH[1], .8), ...pts[2]); ctx.bezierCurveTo(...pts[3], lerp(pts[3][0], pts[4][0], .6), pts[4][1], ...pts[4]); };
    pth(); ctx.strokeStyle = rgba('#e9e1c6', .22); ctx.lineWidth = 26; ctx.stroke(); pth(); ctx.strokeStyle = '#e9e1c6'; ctx.lineWidth = 13; ctx.stroke(); pth(); ctx.strokeStyle = rgba('#fffaf0', .7); ctx.lineWidth = 3; ctx.stroke();
    const g = o.glow ?? 0; if (g > 0 && g < 1.3) { ctx.save(); ctx.setLineDash([60, 2000]); ctx.lineDashOffset = -g * 1500; pth(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba('#fff6e0', .8); ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); } }
  EYES.forEach(([ex, ey], i) => { const lit = clamp((o.lit || [1, 1])[i]); ctx.strokeStyle = '#e9e1c6'; ctx.lineWidth = 5; ctx.fillStyle = '#121a4a'; ctx.beginPath(); ctx.arc(ex, ey, 48, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mixHex('#3b4374', '#cfe0ff', lit); ctx.beginPath(); ctx.arc(ex - 22, ey, 17, 0, 7); ctx.fill(); if (lit > 0) halo(ctx, ex - 22, ey, 60, .5 * lit, '#cfe0ff', '#ffffff'); });
  ctx.restore();
}
function tumour(ctx, x, y, r, t, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return; const k = o.k ?? 1; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rad(ctx, x - r * .35, y - r * .35, r * 1.3 * k, [[0, '#a9a3c8'], [1, '#5c5884']]); ctx.beginPath(); ctx.arc(x, y, r * k, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#d8d2f0', .5); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
function peaPod(ctx, x, y, r, t, o = {}) {   // a half-open pea pod with three peas of the tumour's size (muted sage, the only one in the film)
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-.12);
  ctx.fillStyle = '#4e6150'; ctx.beginPath(); ctx.moveTo(-r * 3.6, 0); ctx.quadraticCurveTo(0, r * 2.2, r * 3.6, 0); ctx.quadraticCurveTo(0, r * 1.1, -r * 3.6, 0); ctx.fill();
  for (let i = -1; i <= 1; i++) { ctx.fillStyle = rad(ctx, i * r * 2.1 - r * .3, -r * .35, r * 1.3, [[0, '#b7c9a8'], [1, '#6f8a6a']]); ctx.beginPath(); ctx.arc(i * r * 2.1, 0, r, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#5f7560'; ctx.beginPath(); ctx.moveTo(-r * 3.6, 0); ctx.quadraticCurveTo(0, -r * 1.6, r * 3.6, 0); ctx.quadraticCurveTo(0, -r * .5, -r * 3.6, 0); ctx.fill(); ctx.restore(); }
// a frame of the surgical video: tissue, the nerve, the tumour, the cyan trace on the nerve (tr 0..1), an instrument (o.tool [x, y])
function videoFrame(ctx, x, y, w, h, t, k, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(w / 400, h / 225);
  ctx.fillStyle = rad(ctx, 200, 112, 260, [[0, '#4a3e78'], [1, '#1c1840']]); ctx.fillRect(0, 0, 400, 225);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = rgba('#6a5c98', .25); ctx.beginPath(); ctx.ellipse(40 + i * 60 + 10 * Math.sin(k + i), 60 + 50 * H01(i * 7 + 3), 40, 22, i, 0, 7); ctx.fill(); }
  const nv = (q) => [q * 400, 120 + 40 * Math.sin(q * 3 + k * .7) - 30 * q + 8 * Math.sin(k * 1.3)], pts = []; for (let q = 0; q <= 1.0001; q += .05) pts.push(nv(q));
  ctx.lineCap = 'round'; ctx.strokeStyle = '#e9e1c6'; ctx.lineWidth = 14; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
  ctx.fillStyle = rad(ctx, 250, 170, 50, [[0, '#a9a3c8'], [1, '#5c5884']]); ctx.beginPath(); ctx.arc(255 + 6 * Math.sin(k), 172, 34, 0, 7); ctx.fill();
  if (o.tool) { const [tx, ty] = o.tool; ctx.strokeStyle = '#151a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(430, -20); ctx.lineTo(tx, ty); ctx.stroke(); ctx.strokeStyle = rgba(STEELC, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(430, -14); ctx.lineTo(tx + 3, ty + 4); ctx.stroke(); }
  const tr = clamp(o.tr ?? 0); if (tr > 0) { const n = Math.max(2, Math.round(pts.length * tr)); glowPath(ctx, pts.slice(0, n), CYAN.body, 4, .95, { gw: 4 }); }
  ctx.restore();
}
// the recovery room seen from his eyes: sharp 0..1 (the blur clears), gold 0..1 (the window lights turn warm)
const CITYW = (() => { const r = K.prng(2308), out = [], bl = [[1010, 300, 150, 360], [1180, 230, 120, 430], [1320, 330, 170, 330], [1510, 260, 130, 400]]; bl.forEach(([bx, by, bw, bh]) => { for (let yy = by + 26; yy < by + bh - 10; yy += 34) for (let xx = bx + 16; xx < bx + bw - 14; xx += 30) if (r() < .45) out.push([xx, yy]); }); return { bl, w: out }; })();
function povRoom(ctx, t, sharp, gold) {
  const sh = clamp(sharp), bl = 1 - sh;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0f1748'], [1, '#0a0f34']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.fillStyle = lin(ctx, 0, 180, 0, 700, [[0, '#1f2f78'], [1, '#2b3c88']]); ctx.fillRect(960, 180, 720, 520);   // the night sky in the window
  const blurRect = (x, y, w, h, col, a) => { for (let k = 0; k < 6; k++) { const d = bl * (k - 2.5) * 9; ctx.fillStyle = rgba(col, a / (1 + bl * 4)); ctx.fillRect(x + d, y + d * .6, w, h); } };
  CITYW.bl.forEach(([bx, by, bw, bh]) => blurRect(bx, by, bw, 700 - by, '#121a4a', .9));
  // the wow: every blurred point of light is a lens disc (soft fill, brighter rim) a little off its place; as his eyes focus each disc
  // contracts and slides home into ITS window (from the middle of the window outward), lands with a small flash, then the windows warm to gold
  CITYW.w.forEach(([wx, wy], i) => { const h = H01(i), hero = h < .36, d = Math.hypot(wx - 1330, wy - 450) / 430, k = sineIO(clamp(sh * 1.6 - d * .6));
    const col = mixHex(h < .18 ? '#ffe2b0' : '#d6e0ff', GOLD.lit, clamp(gold * 1.4 - h * .4)), rr = (hero ? 34 + 30 * H01(i * 3) : 16 + 12 * H01(i * 3)) * (1 - k);
    const bx = wx + (1 - k) * (H01(i * 7) - .5) * 46, by = wy + (1 - k) * (H01(i * 11) - .5) * 34 + Math.sin(t * .7 + i) * 2 * (1 - k);
    if (k < .985 && rr > .5) { const ba = (hero ? .5 : .22) * (1 - k * .6); ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = rad(ctx, bx, by, rr + 1.5, [[0, rgba(col, ba * .5)], [.78, rgba(col, ba * .62)], [.94, rgba(col, ba * .85)], [1, rgba(col, 0)]]); ctx.beginPath(); ctx.arc(bx, by, rr + 1.5, 0, 7); ctx.fill(); ctx.restore(); }
    if (k > 0) { ctx.fillStyle = rgba(col, k); ctx.fillRect(wx - 6, wy - 8, 12, 15); const fl = Math.sin(Math.PI * clamp((k - .7) / .3)); if (fl > 0) halo(ctx, wx, wy, 30, .5 * fl, col, '#ffffff'); if (gold > 0) halo(ctx, wx, wy, 22, .35 * gold * k, GOLD.base, GOLD.core); } });
  blurRect(940, 160, 760, 22, '#2a3672', 1); blurRect(940, 700, 760, 26, '#2a3672', 1); blurRect(940, 160, 22, 566, '#2a3672', 1); blurRect(1680, 160, 22, 566, '#2a3672', 1); blurRect(1310, 160, 14, 566, '#2a3672', 1);   // the window frame
  blurRect(500, 240, 10, 640, '#3a4a8c', .9); blurRect(470, 250, 70, 50, '#8fa3d6', .5);   // the IV stand and its bag
  ctx.fillStyle = lin(ctx, 0, 820, 0, H, [[0, '#26326e'], [1, '#141c50']]); ctx.fillRect(-W, 860, 3 * W, 600);   // the blanket over his feet
}


// ======================================================================= PLACE 22 · wires that waste nothing (22.01–22.06)
// a polyline with arc length: pl.at(d) → [x, y, ang]
function poly(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len: L[L.length - 1], at(d) { d = clamp(d, 0, L[L.length - 1]); let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return [lerp(x0, x1, k), lerp(y0, y1, k), Math.atan2(y1 - y0, x1 - x0)]; } }; }
const WY = 600;   // the main wire (22.01's close-up = the house's floor wire)
const HS = { x0: 480, x1: 1440, g: 900, fl: 586, eave: 330, peak: 130 };   // the house: walls, ground, upper floor slab, eaves, roof peak
const W22 = [poly([[-500, WY], [2400, WY]]), poly([[640, WY], [640, 812]]), poly([[1040, WY], [1040, 812]]), poly([[860, WY], [860, 640]]),
  poly([[720, WY], [720, 430], [768, 404]]), poly([[1260, WY], [1260, 380], [1212, 360]])];   // main, two sockets, a ceiling lamp below, two wall lamps above
// a cable along a polyline: dark sheath, cream core line; o { sc 0..1 (the superconductor look: pale steel, cold glint), w, a }
function wire22(ctx, pl, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const w = o.w ?? 12, sc = clamp(o.sc ?? 0), pts = pl.pts; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  path(); ctx.strokeStyle = mixHex('#141c50', '#4a5c9c', sc); ctx.lineWidth = w + 6; ctx.stroke();
  path(); ctx.strokeStyle = mixHex('#2a3672', STEELC, sc * .8); ctx.lineWidth = w; ctx.stroke();
  path(); ctx.strokeStyle = rgba(mixHex('#d8c9a0', '#f2f8ff', sc), .85); ctx.lineWidth = w * .28; ctx.stroke();
  ctx.restore();
}
// gold current dots along a polyline: o { v (px/s), sp (spacing), r, loss 0..1 (the dots fade and shrink along the way), a }
function current22(ctx, pl, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const v = o.v ?? 170, sp = o.sp ?? 64, r = o.r ?? 5.5, loss = clamp(o.loss ?? 0), n = Math.ceil(pl.len / sp) + 1, off = ((t * v) % sp + sp) % sp;
  for (let i = 0; i < n; i++) { const d = i * sp + off; if (d > pl.len) break; const [x, y] = pl.at(d), q = d / pl.len, k = 1 - loss * q * .75, rr = r * (1 - loss * q * .45);
    halo(ctx, x, y, rr * 4.5, .62 * a * k, GOLD.base, GOLD.lit); ctx.fillStyle = rgba(GOLD.lit, a * k); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#fffbe8', a * k); ctx.beginPath(); ctx.arc(x, y, rr * .45, 0, 7); ctx.fill(); }
}
// amber heat streaks rising off a polyline: o { k 0..1 (amount), seed, x0, x1 (only between) }
function heat22(ctx, pl, t, o = {}) {
  const k = clamp(o.k ?? 0); if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  const inX = (x) => o.x0 == null || (x >= o.x0 && x <= o.x1); const pts = []; for (let d = 0; d <= pl.len; d += 24) { const [x, y] = pl.at(d); if (inX(x)) pts.push([x, y]); }
  if (pts.length > 1) { ctx.strokeStyle = rgba(AMBER.base, .16 * k); ctx.lineWidth = 16; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  const n = Math.floor(pl.len / 30);
  for (let i = 0; i < n; i++) { const [x, y, an] = pl.at((i + .5) * 30); if (!inX(x)) continue; const sd = (o.seed ?? 0) * 31 + i, per = 1.7 + .8 * H01(sd), age = ((t + H01(sd + 7) * per) / per) % 1, vert = Math.abs(Math.cos(an)) > .5;
    const x0 = x + (vert ? 0 : 0), y0 = y - 8 - age * 70, L = 46 + 30 * H01(sd + 3);
    for (let j = 0; j < 6; j++) { const q0 = j / 6, q1 = (j + 1) / 6, al = .5 * k * Math.sin(Math.PI * age) * (1 - q0 * .8); if (al <= .01) continue;
      const wx = (q) => x0 + Math.sin(q * 6 + sd + t * 2.6) * (3 + 7 * q) + (vert ? 0 : 0); ctx.strokeStyle = rgba(AMBER.base, al); ctx.lineWidth = 3.2 * (1 - q0 * .5);
      ctx.beginPath(); ctx.moveTo(wx(q0), y0 - q0 * L); ctx.lineTo(wx(q1), y0 - q1 * L); ctx.stroke(); } }
  ctx.restore();
}
// a six-armed ice crystal (pale, cold), u grows it
function ice22(ctx, x, y, r, u, t) {
  if (u <= 0) return; const k = expoOut(clamp(u)), rr = r * k; ctx.save(); ctx.translate(x, y); ctx.rotate(.3 * Math.sin(x) + t * .05); halo(ctx, 0, 0, rr * 2.2, .3 * k, '#9fc8ff', '#eef6ff');
  ctx.strokeStyle = rgba('#e6f2ff', .9 * clamp(u * 3)); ctx.lineWidth = Math.max(1.4, r * .09); ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3, c = Math.cos(q), sn = Math.sin(q); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(c * rr, sn * rr);
    for (const f of [.45, .72]) { const bx = c * rr * f, by = sn * rr * f, bl = rr * .26 * (1.1 - f); for (const sd of [-1, 1]) { const q2 = q + sd * .9; ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(q2) * bl, by + Math.sin(q2) * bl); } } ctx.stroke(); }
  ctx.restore();
}
// a thermometer: tube top (x, y), height h; lvl 0..1 the column, cold 0..1 its colour (warm cream → deep blue)
function thermo22(ctx, x, y, h, lvl, cold, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const col = mixHex('#f0d9a8', '#3d6fe0', cold), bulb = [x, y + h + 30];
  ctx.fillStyle = '#121a4a'; ctx.beginPath(); ctx.roundRect(x - 24, y - 24, 48, h + 40, 24); ctx.fill(); ctx.beginPath(); ctx.arc(...bulb, 44, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#c9d6f4', .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 24, y - 24, 48, h + 40, 24); ctx.stroke(); ctx.beginPath(); ctx.arc(...bulb, 44, -1.2, Math.PI + 1.2); ctx.stroke();
  for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba('#c9d6f4', i % 4 ? .35 : .7); ctx.fillRect(x + 30, y + i * h / 8 - 1, i % 4 ? 14 : 24, 2.5); }
  const top = y + h * (1 - clamp(lvl)); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 10, top, 20, y + h + 30 - top, 10); ctx.fill(); ctx.beginPath(); ctx.arc(...bulb, 32, 0, 7); ctx.fill();
  halo(ctx, ...bulb, 120, .35, col, mixHex(col, '#ffffff', .5)); ctx.restore();
}
// the house in section: walls, the floor slab, the roof; o { a (line draw 0..1), warm 0..1 (rooms lit) }
function house22(ctx, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const { x0, x1, g, fl, eave, peak } = HS, cx = (x0 + x1) / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, eave, 0, g, [[0, '#121a4c'], [1, '#18225c']]); ctx.beginPath(); ctx.moveTo(x0, g); ctx.lineTo(x0, eave); ctx.lineTo(cx, peak); ctx.lineTo(x1, eave); ctx.lineTo(x1, g); ctx.closePath(); ctx.fill();
  halo(ctx, 860, 700, 330, .16 * (o.warm ?? 1), '#9db8ff', '#eef4ff'); halo(ctx, 1000, 420, 300, .12 * (o.warm ?? 1), '#9db8ff', '#eef4ff');
  ctx.fillStyle = '#0b1238'; ctx.fillRect(x0 - 14, eave, 28, g - eave); ctx.fillRect(x1 - 14, eave, 28, g - eave); ctx.fillRect(x0 - 14, fl, x1 - x0 + 28, 30); ctx.fillRect(x0 - 60, g, x1 - x0 + 120, 26);   // walls, slab, footing
  ctx.fillRect(950, fl + 30, 16, 120); ctx.fillRect(950, eave + 40, 16, fl - eave - 40);   // an inner wall up and down (with door gaps)
  ctx.strokeStyle = '#0b1238'; ctx.lineWidth = 30; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(x0 - 60, eave + 26); ctx.lineTo(cx, peak - 14); ctx.lineTo(x1 + 60, eave + 26); ctx.stroke();   // the roof
  ctx.strokeStyle = rgba('#8ea4e6', .35); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0 - 60, eave + 10); ctx.lineTo(cx, peak - 30); ctx.lineTo(x1 + 60, eave + 10); ctx.stroke();
  ctx.fillStyle = rgba('#8ea4e6', .3); ctx.fillRect(x0 - 14, fl, x1 - x0 + 28, 2); ctx.fillRect(x0 - 60, g, x1 - x0 + 120, 2);
  for (const [sx, sy] of [[640, 830], [1040, 830]]) { ctx.fillStyle = '#26326e'; ctx.beginPath(); ctx.roundRect(sx - 18, sy - 24, 36, 48, 6); ctx.fill(); ctx.fillStyle = '#0b1238'; ctx.fillRect(sx - 7, sy - 10, 4, 12); ctx.fillRect(sx + 3, sy - 10, 4, 12); }   // sockets
  for (const [lx, ly] of [[860, 650], [780, 404], [1200, 360]]) { halo(ctx, lx, ly + 10, 90, .35 * (o.warm ?? 1), '#cfdcff', '#ffffff'); ctx.fillStyle = '#dfe8ff'; ctx.beginPath(); ctx.arc(lx, ly + 8, 9, 0, 7); ctx.fill(); }   // lamps
  ctx.restore();
}
// a tiny crystal lattice (cube of 8 atoms + one in the middle), edge e. Drawn into the current path (edges) for speed; atoms by atoms22
const latEdges = (ctx, x, y, e) => { const h = e / 2, dx = e * .36, dy = -e * .28; const F = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]];
  for (let i = 0; i < 4; i++) { const [ax, ay] = F[i], [bx, by] = F[(i + 1) % 4]; ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.moveTo(ax + dx, ay + dy); ctx.lineTo(bx + dx, by + dy); ctx.moveTo(ax, ay); ctx.lineTo(ax + dx, ay + dy); } };
const latAtoms = (ctx, x, y, e, r) => { const h = e / 2, dx = e * .36, dy = -e * .28; for (const [ax, ay] of [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]) { ctx.rect(ax - r, ay - r, 2 * r, 2 * r); ctx.rect(ax + dx - r, ay + dy - r, 2 * r, 2 * r); } ctx.rect(x + dx / 2 - r, y + dy / 2 - r, 2 * r, 2 * r); };
const LG = 52, LE = 19;   // the field: grid spacing (world), lattice edge
const FLD = { yh: 232, yb: 1260, dz: .17, nr: 42 };   // the field in perspective: horizon y, base y (depth 1), depth per row, rows
const fZ = (r) => 1 + r * FLD.dz;
// each crystal sits a little off the grid (seeded: x, depth, size), small against the spacing: a field of separate crystals, not a woven
// band (the regular weave shimmered as moiré while the camera pulled back, MD fix)
const latJ = (c, r) => { const n = c * 7919 + r * 104729; return [(K.hash01(n) - .5) * LG * .3, (K.hash01(n * 31 + 7) - .5) * .42, .8 + .3 * K.hash01(n * 17 + 3)]; };
const latP = (c, r) => { const [jx, jr, js] = latJ(c, r), z = fZ(r + jr); return [960 + (c * LG + (r % 2) * LG / 2 + jx) / z, FLD.yh + (FLD.yb - FLD.yh) / z, LE * 1.3 * js / z]; };   // → [x, y, edge]
const latCols = (r) => { const z = fZ(r), o = (r % 2) * LG / 2; return [Math.ceil(((-300 - 960) * z - o) / LG) - 1, Math.floor(((2220 - 960) * z - o) / LG) + 1]; };
const FOUR = [[-19, 7], [19, 9], [-17, 20], [56, 26]];   // the four that work (col, row): screen ≈ (520, 700), (1360, 640), (760, 470), (1500, 420)

// ======================================================================= PLACE 21 · a girl who walked on her toes (21.01–21.13)
const BODY21 = mixHex(P.ind2, P.night0, .45), DEEP21 = mixHex(P.ind2, P.night0, .75), LIT21 = mixHex(P.ind2, P.blue0, .3);
// a girl walking right on her toes (side view, faceless): toes at ground y; ph walk phase; o { a, rim }
function kid21(ctx, x, y, h, ph, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100;
  const leg = (p) => { const th = .42 * Math.sin(p), kb = Math.max(0, Math.sin(p + 1.9)) * .7, hip = [0, 0], knee = [Math.sin(th) * 24, Math.cos(th) * 24], sh = th - kb, ank = [knee[0] + Math.sin(sh) * 22, knee[1] + Math.cos(sh) * 22], fa = sh + 1.25, toe = [ank[0] + Math.sin(fa) * 8.5, ank[1] + Math.cos(fa) * 8.5]; return { hip, knee, ank, toe }; };
  const L0 = leg(ph), L1 = leg(ph + Math.PI), hipY = -Math.max(L0.toe[1], L1.toe[1]);   // the lower toe stands on the ground: the body bobs
  halo(ctx, x, y - 50 * s, h * .75, .14 * a, AMBER.base, AMBER.lit);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, hipY); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const drawLeg = (L, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...L.hip); ctx.lineTo(...L.knee); ctx.lineTo(...L.ank); ctx.stroke(); ctx.lineWidth = w * .8; ctx.beginPath(); ctx.moveTo(...L.ank); ctx.lineTo(...L.toe); ctx.stroke(); };
  drawLeg(L1, DEEP21, 7.5); const sw = .5 * Math.sin(ph + Math.PI);
  ctx.strokeStyle = DEEP21; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(Math.sin(-sw) * 14, -27 + Math.cos(sw) * 14); ctx.lineTo(Math.sin(-sw) * 14 + Math.sin(-sw + .5) * 12, -27 + Math.cos(sw) * 14 + 12); ctx.stroke();   // far arm
  drawLeg(L0, BODY21, 8.5);
  ctx.fillStyle = lin(ctx, -12, 0, 12, 0, [[0, DEEP21], [.6, BODY21], [1, LIT21]]); ctx.beginPath(); ctx.moveTo(-6, -31); ctx.quadraticCurveTo(-8, -18, -15, 4); ctx.lineTo(15, 4); ctx.quadraticCurveTo(9, -18, 7, -31); ctx.quadraticCurveTo(1, -35, -6, -31); ctx.fill();   // the dress
  ctx.fillStyle = BODY21; ctx.fillRect(-2.5, -37, 5.5, 7);   // neck
  ctx.save(); ctx.translate(1.5, -45 + .8 * Math.sin(ph * 2)); ctx.fillStyle = BODY21; ctx.beginPath(); ctx.ellipse(0, 0, 8, 9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = DEEP21; ctx.beginPath(); ctx.ellipse(-2.5, -2.5, 7.5, 7, -.3, Math.PI * .55, Math.PI * 1.9); ctx.fill(); const pt = .25 * Math.sin(ph * 2 + 1);   // hair + a ponytail that bounces
  ctx.beginPath(); ctx.moveTo(-6, -4); ctx.quadraticCurveTo(-16, -2 + pt * 10, -14, 8 + pt * 6); ctx.quadraticCurveTo(-10, 2, -5, 1); ctx.fill(); ctx.restore();
  ctx.strokeStyle = BODY21; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(1, -28); ctx.lineTo(1 + Math.sin(sw) * 14, -28 + Math.cos(sw) * 14); ctx.lineTo(1 + Math.sin(sw) * 14 + Math.sin(sw + .5) * 12, -28 + Math.cos(sw) * 14 + 12); ctx.stroke();   // near arm
  ctx.strokeStyle = rgba(AMBER.base, o.rim ?? .9); ctx.lineWidth = 1.3;   // the warm rim on the front
  ctx.beginPath(); ctx.moveTo(15, 4); ctx.quadraticCurveTo(9, -18, 7, -31); ctx.stroke(); ctx.beginPath(); ctx.arc(1.5, -45 + .8 * Math.sin(ph * 2), 9.2, -Math.PI * .45, Math.PI * .3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(L0.knee[0] + 3.5, L0.knee[1]); ctx.lineTo(L0.ank[0] + 3.5, L0.ank[1]); ctx.lineTo(L0.toe[0] + 2, L0.toe[1]); ctx.stroke();
  ctx.restore();
}
// toe prints only (no heels): four tiny ovals in an arc, amber
function toePrint(ctx, x, y, s, a) { if (a <= 0) return; ctx.fillStyle = rgba(AMBER.base, .85 * a); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x + (i - 1.5) * 3.6 * s, y - Math.abs(i - 1.2) * 1.2 * s + i * .5 * s, (i === 0 ? 2.4 : 1.8) * s, 1.3 * s, 0, 0, 7); ctx.fill(); } halo(ctx, x, y, 14 * s, .25 * a, AMBER.base, AMBER.lit); }
// the walk: x(t), the phase, the touch-downs (toe prints) of both feet
const K21 = { x0: 250, v: 104, stride: 78 }, kidX = (t, t0) => K21.x0 + K21.v * (t - t0), kidPh = (x) => (x - K21.x0) / K21.stride * Math.PI * 2;
// a wheelchair with the teen in it, facing right (toward the window): seat at (x, y), h as seated(); o { a }
function wheel21(ctx, x, y, h, yF, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0);
  ctx.strokeStyle = '#26326e'; ctx.lineWidth = 3.2 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 18 * s, y + 4 * s); ctx.lineTo(x + 20 * s, y - 52 * s); ctx.lineTo(x + 30 * s, y - 56 * s); ctx.moveTo(x + 18 * s, y + 4 * s); ctx.lineTo(x - 36 * s, y + 6 * s); ctx.lineTo(x - 42 * s, yF - 10 * s); ctx.lineTo(x - 54 * s, yF - 10 * s); ctx.stroke();   // back post, handle, seat rail, leg rest, footplate
  ctx.restore(); seatedR(ctx, x, y, h, yF, t, a);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0);
  const wx = x + 6 * s, wy = yF - 34 * s, wr = 34 * s; ctx.strokeStyle = '#2c3a7c'; ctx.lineWidth = 4.5 * s; ctx.beginPath(); ctx.arc(wx, wy, wr, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba('#8ea4e6', .55); ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.arc(wx, wy, wr - 5 * s, 0, 7); ctx.stroke();
  for (let i = 0; i < 8; i++) { const q = i / 8 * Math.PI + t * .02; ctx.strokeStyle = rgba('#5d6fb3', .5); ctx.lineWidth = 1 * s; ctx.beginPath(); ctx.moveTo(wx - Math.cos(q) * wr, wy - Math.sin(q) * wr); ctx.lineTo(wx + Math.cos(q) * wr, wy + Math.sin(q) * wr); ctx.stroke(); }
  ctx.fillStyle = '#2c3a7c'; ctx.beginPath(); ctx.arc(x - 46 * s, yF - 6 * s, 6 * s, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(AMBER.base, .7); ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.arc(wx, wy, wr + 2.5 * s, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
  ctx.restore();
}
const seatedR = (ctx, x, y, h, yF, t, a) => { ctx.save(); ctx.translate(2 * x, 0); ctx.scale(-1, 1); seated(ctx, x, y, h, yF, t, { a, hair: 2, arm: 0, lean: .12 }); ctx.restore(); };
// the corridor (side view): back wall, doors, ceiling lamps, the floor band; the window at the end (x 1500–1760)
function corridor21(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 100, 0, 800, [[0, '#121a4c'], [1, '#1d2868']]); ctx.fillRect(-W, -H, 4 * W, 3 * H);
  for (let i = -2; i < 9; i++) { const lx = 120 + i * 300; halo(ctx, lx, 260, 280, .16, '#9db8ff', '#eef4ff'); ctx.fillStyle = '#cfdcff'; ctx.fillRect(lx - 36, 150, 72, 8); }   // ceiling lamps, their pools on the wall
  ctx.fillStyle = '#0b1238'; ctx.fillRect(-W, 110, 4 * W, 40);
  for (const dx of [40, 640, 1040]) { ctx.fillStyle = '#0f1747'; ctx.fillRect(dx, 420, 150, 380); ctx.fillStyle = rgba('#8ea4e6', .25); ctx.fillRect(dx + 120, 610, 14, 5); ctx.fillStyle = rgba('#8ea4e6', .14); ctx.fillRect(dx, 420, 150, 3); }   // doors
  ctx.fillStyle = lin(ctx, 0, 800, 0, 1100, [[0, '#1b2660'], [1, '#0a1034']]); ctx.fillRect(-W, 800, 4 * W, 600); ctx.fillStyle = rgba('#8ea4e6', .25); ctx.fillRect(-W, 800, 4 * W, 2);
  const wk = o.win ?? 1; ctx.fillStyle = mixHex('#1f2f78', '#a9bdf0', .8 * wk); ctx.fillRect(1500, 250, 260, 500); halo(ctx, 1630, 500, 460, .35 * wk, '#9db8ff', '#eef4ff');   // the window, its light
  ctx.fillStyle = '#0b1238'; ctx.fillRect(1488, 238, 284, 14); ctx.fillRect(1488, 748, 284, 14); ctx.fillRect(1488, 238, 14, 524); ctx.fillRect(1758, 238, 14, 524); ctx.fillRect(1622, 238, 10, 524); ctx.fillRect(1488, 494, 284, 9);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 1500, 0, 1100, 0, [[0, rgba('#cfdcff', .16 * wk)], [1, rgba('#cfdcff', 0)]]); ctx.beginPath(); ctx.moveTo(1500, 800); ctx.lineTo(1760, 800); ctx.lineTo(1500, 1000); ctx.lineTo(1050, 1000); ctx.closePath(); ctx.fill(); ctx.restore();   // light on the floor
}
// a fanned row of case files on the table (top view): folder i of row r → { x, y, rot }
const FAN = { rows: [300, 450, 600, 750], n: 34, x0: 470, dx: 33, w: 88, h: 108 };
const fanAt = (r, i) => { const q = (i - (FAN.n - 1) / 2) / ((FAN.n - 1) / 2); return { x: FAN.x0 + i * FAN.dx + (r % 2) * 14, y: FAN.rows[r] - (1 - q * q) * 14, rot: q * .16 + (r % 2 ? -.04 : .04) }; };
const GOLD18 = (() => { const out = [], used = new Set(); let k = 0; while (out.length < 18) { const r = Math.floor(H01(k * 13 + 5) * 4), i = 3 + Math.floor(H01(k * 7 + 11) * (FAN.n - 6)), key = r * 100 + i; k++; if (used.has(key) || used.has(key - 1) || used.has(key + 1)) continue; used.add(key); out.push([r, i]); } return out; })();
const KYRA = GOLD18[7];

const gr_eq = (a, r, i) => a[0] === r && a[1] === i;
// a case file seen from above, centre (x, y), rotation, scale k; g 0..1 gold (an answer), chk (the ring has read it); o.label 0..1 ("KYRA")
function folder21(ctx, x, y, rot, k, g, chk, t, o = {}) {
  const w = FAN.w, h = FAN.h; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  if (g > 0) halo(ctx, 0, 0, 96, .55 * g, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba('#000', .3); ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  const col = mixHex('#757b95', mixHex(GOLD.base, '#fff3d8', .15), g);
  ctx.fillStyle = mixHex(col, '#0b1338', .3); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2 - 12, w * .38, 16, 4); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, mixHex(col, '#0b1338', .4)], [.12, col], [1, mixHex(col, '#fff3d8', .1)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 5); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink, .25); ctx.fillRect(-w / 2 + 12, -h / 2 + 22, w * .5, 4); ctx.fillRect(-w / 2 + 12, -h / 2 + 32, w * .3, 4);
  if (chk && g <= 0) { ctx.strokeStyle = rgba(CYAN.body, .45); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-w / 2 + 1, h / 2 - 1); ctx.lineTo(-w / 2 + 1, -h / 2 + 1); ctx.lineTo(-w / 2 + 30, -h / 2 + 1); ctx.stroke(); }
  if ((o.label ?? 0) > 0) T(ctx, 'KYRA', 0, 10, { size: 26, weight: 700, col: rgba(PAPER.ink, .85 * o.label), align: 'center', spacing: .18 });
  ctx.restore();
}
const tickA = (ctx, x, y, s, u) => { if (u <= 0) return; const P3 = [[x - 12 * s, y], [x - 4 * s, y + 9 * s], [x + 13 * s, y - 11 * s]], k = clamp(u), a = clamp(k * 2), b = clamp(k * 2 - 1);
  const pts = [P3[0], [lerp(P3[0][0], P3[1][0], a), lerp(P3[0][1], P3[1][1], a)]]; if (b > 0) pts.push([lerp(P3[1][0], P3[2][0], b), lerp(P3[1][1], P3[2][1], b)]); glowPath(ctx, pts, AMBER.base, 3.6 * s, 1, { gw: 3 }); };
// the life line (21.09): x0 … x1 at y; the toe and wheelchair marks, 28 at the end
const LL = { x0: 360, x1: 1460, y: 300, toe: 560, wc: 940 };
function wcIcon(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y + 6 * s, 13 * s, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 2 * s, y - 26 * s, 4.5 * s, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 2 * s, y - 20 * s); ctx.lineTo(x - 2 * s, y - 6 * s); ctx.lineTo(x + 12 * s, y - 6 * s); ctx.lineTo(x + 18 * s, y + 8 * s); ctx.stroke(); ctx.restore(); }
const GENE = 'ATGGCTACCGTAGCATTGACGTCAGGTACCATGCAGTTCGAGCATGGTCA', TYPO = 21;   // the letter that flips (index), it becomes 'A'


// the case file with its name tag (21.11, eC2): face centre-top (x, y), width w; o { a, tag 0..1 (the tag appears), write 0..1 (the gold line) }
function fileTag21(ctx, x, y, w, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const h = w * .9, col = mixHex(GOLD.base, '#8d8a9c', .35);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba('#000', .3); ctx.fillRect(x - w / 2 + 12, y + 14, w, h);
  ctx.fillStyle = mixHex(col, NIGHT.a, .35); ctx.beginPath(); ctx.roundRect(x - w / 2, y - 26, w * .34, 34, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex(col, '#fff3d8', .12)], [1, mixHex(col, NIGHT.a, .4)]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 8); ctx.fill();
  ctx.fillStyle = rgba('#fff3d8', .35); ctx.fillRect(x - w / 2, y, w, 2); T(ctx, 'KYRA', x - w / 2 + 22, y - 2, { size: 22, weight: 700, col: rgba(PAPER.ink, .75), spacing: .16 });
  const tg = clamp(o.tag ?? 0); if (tg > 0) { const tw = w * .62, th = 66, tx = x - tw / 2, ty = y + 46; ctx.save(); ctx.globalAlpha *= tg; ctx.fillStyle = '#f3ecd6'; ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, 6); ctx.fill();
    ctx.strokeStyle = rgba(PAPER.ink, .35); ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.strokeRect(tx + 12, ty + 12, tw - 24, th - 24); ctx.setLineDash([]);
    const wr = clamp(o.write ?? 0); if (wr > 0) { const pts = []; for (let q = 0; q <= wr * 1.0001; q += .01) { const xx = tx + 26 + q * (tw - 52); pts.push([xx, ty + th / 2 + 7 * Math.sin(q * 38) * Math.sin(q * 7 + 1) - 3 * Math.sin(q * 91)]); } glowPath(ctx, pts, GOLD.base, 3.4, 1, { gw: 3 }); }
    ctx.restore(); }
  ctx.restore();
}
// the tower of unsolved files in the dark (21.13) = the silhouette of 20.01's layer stack: x 790–1130, y 170–880
const TW = { x: 960, y0: 170, y1: 880, w: 340, n: 62 };
function tower21(ctx, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const hh = (TW.y1 - TW.y0) / TW.n; ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -100, 0, TW.y1, [[0, rgba('#9db8ff', .1)], [1, rgba('#9db8ff', .02)]]); ctx.beginPath(); ctx.moveTo(900, -100); ctx.lineTo(1020, -100); ctx.lineTo(1260, TW.y1); ctx.lineTo(660, TW.y1); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let i = 0; i < TW.n; i++) { const y = TW.y1 - (i + 1) * hh, j = (H01(i * 3 + 1) - .5) * 22, w = TW.w - 10 - H01(i * 5 + 2) * 18, x = TW.x - w / 2 + j * .6;
    ctx.fillStyle = ['#2b3266', '#363d72', '#30376b', '#3c437a'][i % 4]; ctx.fillRect(x, y + 1, w, hh - 1.5); ctx.fillStyle = rgba('#9aa6d8', .22); ctx.fillRect(x, y + 1, w, 1.4);
    ctx.fillStyle = rgba('#0a0f30', .5); ctx.fillRect(x + w * (.3 + .4 * H01(i * 9)), y + 1, 3, hh - 1.5); }
  for (const [i, ph] of [[14, 0], [33, 2.1], [47, 4.2]]) { const y = TW.y1 - (i + .5) * hh, k = .55 + .45 * Math.sin(t * 1.3 + ph); halo(ctx, TW.x + (H01(i) - .5) * 80, y, 70, .32 * k * (o.gold ?? 1), GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .55 * k * (o.gold ?? 1)); ctx.fillRect(TW.x - 120, y - 2, 240, 3); }
  ctx.restore();
}
const pnFg = (anchor, n, x, y, outAt, o = {}) => (ctx, t, s) => { const u = on(t, s, anchor, .8), out = outAt ? on(t, s, outAt, .5) : 0; if (u <= 0 || out >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - out; K.placeNum(ctx, n, x, y, u, o); ctx.restore(); };


// ======================================================================= PLACE 20 · inside the machine (20.01–20.05)
// the layer stack (20.01): rings of cyan points in the file tower's silhouette (x 790–1130, y 170–880); o { a, spread 0..1 (rings part) }
const ST20 = { n: 16, x: 960, y0: 192, y1: 858, rx: 170, ry: 22, dots: 40 };
function stack20(ctx, t, o = {}) {
  const a = clamp(o.a ?? 1), sp = clamp(o.spread ?? 0); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const cy = (ST20.y0 + ST20.y1) / 2;
  for (let i = 0; i < ST20.n; i++) { const y0 = lerp(ST20.y0, ST20.y1, i / (ST20.n - 1)), y = cy + (y0 - cy) * (1 + sp * 1.7), dir = i % 2 ? 1 : -1, rot = t * .35 * dir + i * .7;
    ctx.strokeStyle = rgba(CYAN.body, .16); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(ST20.x, y, ST20.rx, ST20.ry, 0, 0, 7); ctx.stroke();
    for (const front of [0, 1]) { ctx.fillStyle = rgba(CYAN.body, front ? .9 : .32); ctx.beginPath(); for (let j = 0; j < ST20.dots; j++) { const q = j / ST20.dots * Math.PI * 2 + rot, sn = Math.sin(q); if ((sn > 0) !== !!front) continue; const x = ST20.x + Math.cos(q) * ST20.rx, yy = y + sn * ST20.ry; ctx.moveTo(x + 3.2, yy); ctx.arc(x, yy, 3.2, 0, 7); } ctx.fill(); } }
  ctx.restore();
}
// the machine from inside (20.02–20.05): a dark disc full of tangled cyan lines; o { clear 0..1 (it turns see-through, lights inside) }
const SPH = { x: 1120, y: 460, r: 320 }, CL20 = [1210, 380];
const TANG = (() => { const out = []; for (let i = 0; i < 17; i++) { const pts = []; for (let j = 0; j < 7; j++) { const an = H01(i * 31 + j * 7) * Math.PI * 2, rr = Math.sqrt(H01(i * 17 + j * 3 + 1)) * .9; pts.push([Math.cos(an) * rr, Math.sin(an) * rr, H01(i * 5 + j) * 6.28]); } out.push(pts); } return out; })();
function sphere20(ctx, t, o = {}) {
  const { x, y, r } = SPH, cl = clamp(o.clear ?? 0);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r * 1.45, [[.62, rgba(CYAN.body, 0)], [.7, rgba(CYAN.body, .14)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(x, y, r * 1.45, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = rad(ctx, x - r * .25, y - r * .3, r * 1.15, [[0, mixHex('#131b4e', '#2a4f9a', cl)], [1, mixHex('#060a26', '#14285c', cl)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 7); ctx.clip();
  TANG.forEach((pts) => { const Q = pts.map(([u, v, ph]) => [x + (u + .05 * Math.sin(t * .4 + ph)) * r, y + (v + .05 * Math.cos(t * .33 + ph * 1.3)) * r]), n = Q.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    ctx.strokeStyle = rgba(CYAN.body, .34 * (1 - cl * .85)); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(...mid(Q[n - 1], Q[0])); for (let j = 0; j < n; j++) { const m = mid(Q[j], Q[(j + 1) % n]); ctx.quadraticCurveTo(Q[j][0], Q[j][1], m[0], m[1]); } ctx.stroke(); });
  if (cl > 0) for (let i = 0; i < 28; i++) { const an = H01(i * 13 + 2) * 6.28, rr = Math.sqrt(H01(i * 7 + 5)) * r * .85, lx = x + Math.cos(an) * rr, ly = y + Math.sin(an) * rr, pk = .6 + .4 * Math.sin(t * 1.7 + i);
    halo(ctx, lx, ly, 30, .5 * cl * pk, i % 6 ? CYAN.body : GOLD.base, i % 6 ? CYAN.core : GOLD.core); ctx.fillStyle = rgba(i % 6 ? CYAN.core : GOLD.core, .8 * cl * pk); ctx.beginPath(); ctx.arc(lx, ly, 3, 0, 7); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
}
// the Golden Gate as gold lines: deck centre (x, y), width w; u draws it (towers, deck, main cable, hangers); returns structure points
function bridge20(ctx, x, y, w, u, a = 1, o = {}) {
  const h = w * .4, tx = w * .3, cab = (X) => { if (X < -tx) return lerp(-h * .04, -h, (X + w / 2) / (w / 2 - tx)); if (X > tx) return lerp(-h, -h * .04, (X - tx) / (w / 2 - tx)); const q = X / tx; return -h + h * .8 * (1 - q * q); };
  if (u > 0 && a > 0) { ctx.save(); ctx.globalAlpha *= a; const lw = Math.max(1.3, w * .011) * (o.bold ?? 1);
    const tk = clamp(u * 2.4); for (const sx of [-1, 1]) { glowPath(ctx, [[x + sx * tx, y + h * .2], [x + sx * tx, y + h * .2 - h * 1.24 * tk]], GOLD.lit, lw * 1.7, 1, { glow: false }); if (tk > .6) glowPath(ctx, [[x + sx * tx - w * .02, y - h * .55], [x + sx * tx + w * .02, y - h * .55]], GOLD.lit, lw, 1, { glow: false }); }
    const dk = clamp(u * 2.4 - .5); if (dk > 0) glowPath(ctx, [[x - w / 2, y], [x - w / 2 + w * dk, y]], GOLD.base, lw * 1.2, 1, { gw: 3 });
    const ck = clamp(u * 2 - .9); if (ck > 0) { const pts = []; for (let i = 0; i <= 48 * ck; i++) { const X = -w / 2 + i / 48 * w; pts.push([x + X, y + cab(X)]); } glowPath(ctx, pts, GOLD.base, lw, 1, { gw: 3 });
      ctx.strokeStyle = rgba(GOLD.base, .7); ctx.lineWidth = lw * .55; ctx.beginPath(); for (let i = 1; i < 16; i++) { const X = -w / 2 + i / 16 * w; if (i / 16 > ck) break; ctx.moveTo(x + X, y + cab(X)); ctx.lineTo(x + X, y); } ctx.stroke(); }
    ctx.restore(); }
  const S = []; for (let i = 0; i <= 12; i++) { const X = -w / 2 + i / 12 * w; S.push([x + X, y + cab(X)]); } for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) S.push([x + sx * tx, y + h * .2 - h * 1.24 * k / 3]); for (let i = 1; i < 6; i++) S.push([x - w / 2 + i / 6 * w, y]);
  return S;
}
// a speech bubble at (x, y), width w, scale k, the tail toward (tx, ty); a small bridge inside
function bubble20(ctx, x, y, w, k, tx, ty) {
  if (k <= 0) return; const h = w * .64, an = Math.atan2(ty - y, tx - x); ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = rgba('#0b1238', .9); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(Math.cos(an + .5) * h * .4, Math.sin(an + .5) * h * .4); ctx.lineTo(Math.cos(an) * h * .95, Math.sin(an) * h * .95); ctx.lineTo(Math.cos(an - .5) * h * .4, Math.sin(an - .5) * h * .4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * .42); ctx.fill(); ctx.stroke(); bridge20(ctx, 0, h * .2, w * .7, 1, 1); ctx.restore();
}
// the fader that turns the idea up: track x0..x1 at y, value v
function fader20(ctx, x0, x1, y, v, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.strokeStyle = rgba('#c9d6f4', .45); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  const kx = lerp(x0, x1, clamp(v)); glowPath(ctx, [[x0, y], [kx, y]], GOLD.base, 7, 1, { gw: 3 }); for (let i = 0; i <= 10; i++) { ctx.fillStyle = rgba('#c9d6f4', .45); ctx.fillRect(lerp(x0, x1, i / 10) - 1, y + 16, 2, i % 5 ? 8 : 15); }
  halo(ctx, kx, y, 46, .55, GOLD.base, GOLD.core); ctx.fillStyle = '#1b2456'; ctx.beginPath(); ctx.roundRect(kx - 15, y - 28, 30, 56, 8); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 2.6; ctx.stroke(); ctx.fillStyle = GOLD.lit; ctx.fillRect(kx - 8, y - 1.5, 16, 3); ctx.restore();
}
const HEX7 = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [Math.cos(Math.PI / 6 + i * Math.PI / 3), Math.sin(Math.PI / 6 + i * Math.PI / 3)])];   // the gold cluster at the end (rhymes with the capsid)

// ======================================================================= PLACE 19 · a virus written by a machine (19.01–19.09)
// the phage as a gold drawing: baseplate at (x, y), head radius s (head centre 2.6 s above); o { a, draw 0..1 (head → tail → legs), grey, legs
// (spread at touch-down), pulse 0..1 (down the tail), rot, dash (an empty dashed outline), lw }
function phage19(ctx, x, y, s, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const dr = clamp(o.draw ?? 1), grey = !!o.grey, LC = grey ? '#a3a9c2' : GOLD.lit, FILL = grey ? '#2e3354' : '#4a3320', lw = o.lw ?? Math.max(1.6, s * .035);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); const P2 = (u, v) => [u * s, v * s];
  const line = (pts, k, w = 1) => { if (k <= 0) return; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); let acc = 0; L.push(pts[0]);
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d >= tot * k) { const f = (tot * k - acc) / d; L.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break; } acc += d; L.push(pts[i]); }
    if (o.dash) glowPath(ctx, L, LC, lw * w, .8, { glow: false, dash: [10, 8] }); else glowPath(ctx, L, LC, lw * w, 1, { gw: grey ? 1.5 : 3, glow: !grey }); };
  const hc = [0, -2.6], hx = (i) => P2(hc[0] + Math.cos(Math.PI / 6 + i * Math.PI / 3), hc[1] + Math.sin(Math.PI / 6 + i * Math.PI / 3)), tri = (i) => P2(hc[0] + Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 3) * .5, hc[1] + Math.sin(-Math.PI / 2 + i * 2 * Math.PI / 3) * .5);
  const hk = o.legsOnly ? 0 : clamp(dr / .4); if (hk > 0) { if (!o.dash) { ctx.fillStyle = rgba(FILL, .6 * hk); ctx.beginPath(); for (let i = 0; i < 6; i++) { const p = hx(i); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.closePath(); ctx.fill(); if (!grey) halo(ctx, ...P2(0, -2.6), s * 1.6, .35 * hk, GOLD.base, GOLD.core); }
    line([...[0, 1, 2, 3, 4, 5].map(hx), hx(0)], hk, 1.2); if (hk > .5 && !o.dash) { const fk = clamp(hk * 2 - 1); line([tri(0), tri(1), tri(2), tri(0)], fk, .7); for (let i = 0; i < 3; i++) { line([tri(i), hx([4, 0, 2][i])], fk, .6); line([tri(i), hx([5, 1, 3][i])], fk, .6); } } }
  const tk = o.legsOnly ? 0 : clamp((dr - .35) / .3); if (tk > 0) { line([P2(-.18, -1.58), P2(.18, -1.58)], tk, 1); line([P2(-.18, -1.58), P2(-.18, -.16)], tk, 1); line([P2(.18, -1.58), P2(.18, -.16)], tk, 1);
    if (tk > .8 && !o.dash) { ctx.strokeStyle = rgba(LC, .55); ctx.lineWidth = lw * .6; ctx.beginPath(); for (let i = 1; i < 7; i++) { const yy = (-1.58 + i * .2) * s; ctx.moveTo(-.18 * s, yy); ctx.lineTo(.18 * s, yy); } ctx.stroke(); }
    line([P2(-.38, -.1), P2(.38, -.1)], tk, 1.4); const pu = o.pulse ?? 0; if (pu > 0 && pu < 1 && !grey) halo(ctx, 0, lerp(-1.6, -.1, pu) * s, s * .5, .8, GOLD.base, GOLD.core); }
  const lk = clamp((dr - .6) / .4); if (lk > 0) { const sp = o.legs ?? 0; [[-1, 1], [0, 0], [1, 1]].forEach(([sx, side]) => { const kx = sx * (.62 + .2 * sp), fx = sx * (.95 + .25 * sp), ky = .38 - .12 * sp; line([P2(sx * .3, -.05), P2(kx, ky), P2(fx, 1.0)], lk, .9); if (lk > .95 && !o.dash) { ctx.fillStyle = LC; ctx.beginPath(); ctx.arc(fx * s, s, lw * 1.2, 0, 7); ctx.fill(); } }); }
  ctx.restore();
}
// a rod-shaped bacterium (muted violet): centre (x, y), length L, thickness d; o { a, dead 0..1, shield 0..1, flash 0..1 (the shield is hit) }
function rod19(ctx, x, y, L, d, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const dead = clamp(o.dead ?? 0), sh = 1 - dead * .12; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -.04); ctx.scale(1, sh);
  const cap = (w, hh) => { ctx.beginPath(); ctx.roundRect(-w / 2, -hh / 2, w, hh, hh / 2); };
  ctx.fillStyle = rgba('#000', .3); cap(L, d); ctx.save(); ctx.translate(10, 14); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, -d / 2, 0, d / 2, [[0, mixHex('#6a5cb4', '#3a3d55', dead)], [1, mixHex('#33296e', '#1c1f33', dead)]]); cap(L, d); ctx.fill();
  ctx.strokeStyle = rgba(mixHex('#b9adf0', '#6d7390', dead), .7); ctx.lineWidth = 3; cap(L, d); ctx.stroke();
  for (let i = 0; i < 22; i++) { const gx = (H01(i * 3 + 1) - .5) * (L - d * .8), gy = (H01(i * 5 + 2) - .5) * d * .6; ctx.fillStyle = rgba(mixHex('#a89cf0', '#4a4f6a', dead), .45 * (1 - dead * .6)); ctx.beginPath(); ctx.arc(gx + 3 * Math.sin(t + i), gy, 5 + 4 * H01(i), 0, 7); ctx.fill(); }
  const shk = clamp(o.shield ?? 0); if (shk > 0) { ctx.save(); ctx.globalAlpha *= shk; cap(L + 70, d + 70); ctx.strokeStyle = rgba('#d8e2ff', .55 + .4 * clamp(o.flash ?? 0)); ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); cap(L + 70, d + 70); ctx.clip(); ctx.strokeStyle = rgba('#d8e2ff', .12 + .3 * clamp(o.flash ?? 0)); ctx.lineWidth = 1.5; for (let gx = -L / 2 - 60; gx < L / 2 + 60; gx += 34) for (let gy = -d / 2 - 50; gy < d / 2 + 50; gy += 30) { const ox = (Math.round((gy + 500) / 30) % 2) * 17; ctx.beginPath(); for (let k = 0; k < 6; k++) { const q = k * Math.PI / 3; const px = gx + ox + Math.cos(q) * 16, py = gy + Math.sin(q) * 16; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.stroke(); } ctx.restore(); ctx.restore(); }
  ctx.restore();
}
// the antibiotic pill (matte): centre, o { a, dull 0..1 (it stops working: grey, a crack) }
function pill19(ctx, x, y, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const du = clamp(o.dull ?? 0), w = 200, h = 74; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(.32);
  ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, h / 2); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.clip(); ctx.fillStyle = mixHex('#d9d4c8', '#6a6f86', du); ctx.fillRect(-w / 2, -h / 2, w / 2, h); ctx.fillStyle = mixHex('#7f8fc8', '#4d5270', du); ctx.fillRect(0, -h / 2, w / 2, h);
  ctx.fillStyle = rgba('#ffffff', .18 * (1 - du)); ctx.fillRect(-w / 2, -h / 2 + 8, w, 10); ctx.restore();
  if (du > .3) { ctx.strokeStyle = rgba('#1b2050', .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -h / 2); const k = clamp((du - .3) / .5); ctx.lineTo(-30 + 12 * k, -10 * k); ctx.lineTo(-22 * k - 30 + 30 * k, 14 * k); ctx.lineTo(-30 + 18 * k, h / 2 * k); ctx.stroke(); }
  ctx.restore();
}
// the genome, written out: a long bar of stripes in four cyan shades from x0 at y, unrolled to u; a roll at its front
const GCOL = [CYAN.body, '#4fb8d8', CYAN.deep, '#bfefff'];
function genome19(ctx, x0, y, len, u, t, a = 1) {
  if (u <= 0 || a <= 0) return; const L = len * clamp(u), hh = 34; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#0a1238'; ctx.fillRect(x0, y - hh / 2, L, hh);
  for (let i = 0; i * 7 < L; i++) { ctx.fillStyle = GCOL[Math.floor(H01(i * 11 + 3) * 4)]; ctx.fillRect(x0 + i * 7, y - hh / 2 + 3, 5, hh - 6); }
  ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 1.5; ctx.strokeRect(x0, y - hh / 2, L, hh); if (u < 1) { const rx = x0 + L; ctx.fillStyle = '#123a5c'; ctx.beginPath(); ctx.ellipse(rx, y, 12, hh * .75, 0, 0, 7); ctx.fill(); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 2; ctx.stroke(); halo(ctx, rx, y, 50, .4, CYAN.deep, CYAN.core); }
  ctx.restore();
}
const DES = { cols: 10, rows: 4, x0: 560, dx: 96, y0: 420, dy: 118 }, desAt = (i) => [DES.x0 + (i % DES.cols) * DES.dx, DES.y0 + Math.floor(i / DES.cols) * DES.dy];
const GOLD16 = (() => { const out = []; let k = 0; while (out.length < 16) { const i = Math.floor(H01(k * 19 + 7) * DES.cols * DES.rows); k++; if (!out.includes(i)) out.push(i); } return out; })(), HERO19 = GOLD16[5];
// the leaf (nature) with an empty place in it: centre (x, y), height h
function leaf19(ctx, x, y, h, t, a, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-.18 + .02 * Math.sin(t * .8)); const w = h * .56, SAGE = '#7f9a78';
  const shape = () => { ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.bezierCurveTo(w * .62, -h * .32, w * .58, h * .26, 0, h / 2); ctx.bezierCurveTo(-w * .58, h * .26, -w * .62, -h * .32, 0, -h / 2); };
  shape(); ctx.fillStyle = rgba('#1d2a3c', .9); ctx.fill(); halo(ctx, 0, 0, h * .55, .12, '#9fbf96', '#dfeedd'); shape(); ctx.strokeStyle = SAGE; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = rgba(SAGE, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -h * .46); ctx.lineTo(0, h * .62); ctx.stroke();
  ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { const yy = -h * .3 + i * h * .15; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, yy + h * .06); ctx.quadraticCurveTo(sd * w * .2, yy, sd * w * .34 * (1 - Math.abs(i - 2) * .12), yy - h * .05); ctx.stroke(); } }
  ctx.restore();
}

// ======================================================================= the shots
export default function (Tm, R) {
  const P24 = [], P23 = [], P22 = [], P21 = [], P20 = [], P19 = [];

  // ======================================================================= PLACE 24
  // ---- 24.01–24.03: a small thought light hangs on a price tag; "24" · (a student at night at a laptop) a question card, the tag "30¢" ·
  // the tag turns into a coin and shrinks to a tiny splinter of it
  const L24 = [1060, 290];
  P24.push(shot({ id: '24.01', type: 'E', push: .02, c0: [1060, 360, 1.6], cam: [['24.02', 960, 520, 1.0, 2.4], ['This year', 1060, 400, 1.42, 1.8]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [1060, 470, 900, .3], stars: 30 });
      ctx.fillStyle = lin(ctx, 0, 1000, 0, 1300, [[0, '#0e1646'], [1, '#080c2c']]); ctx.fillRect(-W, 1000, 3 * W, 600); ctx.fillStyle = rgba('#7f95dc', .14); ctx.fillRect(-W, 1000, 3 * W, 2);   // the floor
      ctx.fillStyle = '#161f52'; ctx.fillRect(866, 764, 18, 236); ctx.fillRect(1584, 764, 18, 236);   // the desk: legs, top
      ctx.fillStyle = '#1a2458'; ctx.fillRect(840, 742, 780, 22); ctx.fillStyle = rgba('#8ea4e6', .3); ctx.fillRect(840, 742, 780, 2.5); },
    els: [PNc('24.01', 24, 820, 330, { to: ['24.02', -.2] }),
      FN('24.01', (ctx, t, u, s) => {
        const card = on(t, s, ['answer', -.1], .6), ans = on(t, s, ['matched', 0], .5);
        laptop(ctx, 880, 470, 360, 220, t, (c) => { c.save(); c.globalAlpha *= card; c.translate(0, (1 - card) * 30); c.fillStyle = '#f3ecd6'; c.beginPath(); c.roundRect(930, 500, 260, 160, 10); c.fill();
          c.fillStyle = rgba(PAPER.ink, .45); [0, 1, 2].forEach((k) => c.fillRect(952, 524 + k * 22, [200, 216, 140][k] * clamp(on(t, s, ['question', -.5 + k * .15], .4) + .25), 7));
          c.strokeStyle = rgba(PAPER.ink, .5); c.lineWidth = 2; c.strokeRect(952, 600, 216, 40);
          if (ans > 0) { c.fillStyle = rgba(PAPER.ink, .5 * ans); c.fillRect(964, 617, 120 * ans, 6); glowPath(c, [[1132, 620], [1142, 630], [1160, 608]], GOLD.base, 4, ans, { gw: 3 }); } c.restore(); });
        // the student, seated, facing the laptop (mirrored: she looks right)
        halo(ctx, 660, 620, 420, .6, '#4c63c4', '#b9c8ff'); halo(ctx, 800, 600, 260, .35, AMBER.base, AMBER.lit);   // wall glow + screen spill, so she reads
        ctx.save(); ctx.translate(2 * 700, 0); ctx.scale(-1, 1); seated(ctx, 700, 760, 230, 1000, t, { hair: 2, arm: 1, lean: -.08 }); ctx.restore();
        ctx.fillStyle = '#141c50'; ctx.fillRect(668, 760, 120, 14); ctx.fillRect(670, 772, 10, 230); ctx.fillRect(776, 772, 10, 230);   // her chair
        // the thought light with the tag; the tag flips into a coin, the coin is cut down to a splinter
        const ty = L24[1] + 20, fl = on(t, s, ['model', -.15], .7), cut = on(t, s, ['tiny fraction', -.05], .9);
        thought(ctx, L24[0], L24[1], 17, t, { a: 1 }); halo(ctx, L24[0], L24[1], 90, .18 + .2 * on(t, s, ['thought', -.1], .4) * (1 - on(t, s, ['thought', .5], .8)), GOLD.base, GOLD.core);
        if (fl < .5) tag24(ctx, L24[0], ty, t, { len: 52, w: 150, txt: '30¢', ta: on(t, s, ['thirty', -.05], .45), flip: fl, a: on(t, s, ['price', -.2], .6) });
        else { ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L24[0], ty); ctx.lineTo(L24[0], ty + 40); ctx.stroke();
          coin24(ctx, L24[0], ty + 40 + 58, 58, t, { flip: 1 - fl, keep: lerp(1, 0, cut), rest: 1 - .3 * cut, fall: on(t, s, ['fraction', .15], .9) });
          const sp = on(t, s, ['cent', -.2], .5); if (sp > 0) halo(ctx, L24[0], ty + 40 + 26, 50, .5 * sp, GOLD.base, GOLD.core); }
      }, { d: .01 })],
    out: IRIS(L24[0], L24[1] + 20 + 40 + 30, 24, { lead: .45, dur: 1.1 }) }));
  // ---- 24.04–24.06: a new car from the side, a "$50,000" sticker · the sticker flips: "$69" (wow) · a falling column from 50,000 to 69
  P24.push(shot({ id: '24.04', type: 'M', push: .02, c0: [960, 560, 1.0], cam: [['fifty', 820, 520, 1.32, 2.0], ['24.06', 1120, 540, .98, 1.8]],
    bg: (ctx, t, s) => { ctx.fillStyle = lin(ctx, 0, -200, 0, 760, [[0, '#0b1238'], [1, '#18225c']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
      for (let x = -400; x < 2400; x += 240) { ctx.fillStyle = rgba('#2a3878', .35); ctx.fillRect(x, 80, 6, 680); }   // the showroom's back wall
      ctx.fillStyle = lin(ctx, 0, 760, 0, 1200, [[0, '#141d52'], [1, '#080c2c']]); ctx.fillRect(-W, 760, 3 * W, 800); ctx.fillStyle = rgba('#8ea4e6', .2); ctx.fillRect(-W, 760, 3 * W, 2);
      const sp = on(t, s, ['new car', -.3], .8); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -100, 0, 820, [[0, rgba('#cfdcff', .26 * sp)], [1, rgba('#cfdcff', .04 * sp)]]);
      ctx.beginPath(); ctx.moveTo(860, -100); ctx.lineTo(1060, -100); ctx.lineTo(1560, 820); ctx.lineTo(360, 820); ctx.closePath(); ctx.fill(); ctx.restore(); halo(ctx, 960, 800, 700, .18 * sp, '#9db8ff', '#eef4ff'); },
    els: [FN('24.04', (ctx, t, u, s) => {
      const fl = on(t, s, ['sixty', -.25], .55), sw = span(t, at(s, 'sixty') + .1, at(s, 'sixty') + 1.4);
      car24(ctx, 960, 770, 1180, t, { sweep: sw, sticker: { txt: '$50,000', txt2: '$69', slap: on(t, s, ['fifty', -.08], .45), flip: fl } });
      // 24.06: the column falls from 50,000 to 69; a dashed outline keeps the old height
      const ck = on(t, s, ['24.06', -.2], .6), fall = quartIO(clamp((t - at(s, 'fell') + .25) / .9)), cx = 1640, cy = 760, ch = lerp(500, 4, fall);
      if (ck > 0) { ctx.save(); ctx.globalAlpha *= ck; ctx.fillStyle = lin(ctx, 0, cy - 500, 0, cy, [[0, '#f3ecd6'], [1, '#c9bd98']]); ctx.fillRect(cx - 50, cy - ch, 100, ch);
        if (fall > 0) { ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(P.cream, .5 * fall); ctx.lineWidth = 2.5; ctx.strokeRect(cx - 50, cy - 500, 100, 500 - ch); ctx.setLineDash([]); }
        T(ctx, '$50,000', cx - 72, cy - 470, { size: 40, serif: true, col: P.cream, align: 'right', a: 1 - .5 * fall });
        T(ctx, '$69', cx - 72, cy - 6, { size: 48, serif: true, col: GOLD.lit, align: 'right', a: on(t, s, ['fell', .35], .5) }); ctx.restore(); }
    }, { d: .01 })],
    out: PULL(phWidget(), { lead: .5, dur: 1.15 }) }));
  // ---- 24.07: a phone with app tiles; in familiar apps the cyan disc turns up
  P24.push(shot({ id: '24.07', type: 'M', push: .03, c0: [960, 540, 1.0], cam: [['already have', 960, 520, 1.12, 2.0]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [960, 520, 900, .36], stars: 40 }); },
    els: [FN('24.07', (ctx, t, u, s) => {
      const tiles = [5, 2, 10, 7, 13, 0, 15, 8], dt = (i) => { const k = tiles.indexOf(i); if (k < 0) return 0; const t0 = k === 0 ? at(s, 'serious') : k < 4 ? at(s, 'turning') + (k - 1) * .22 : at(s, 'inside') + (k - 4) * .2; return on(t, s, [(ss) => t0, 0], .45); };
      phone24(ctx, t, { disc: dt, widget: (c, x, y, w, h) => { c.fillStyle = lin(c, 0, y, 0, y + h, [[0, '#1a2458'], [1, '#0c1238']]); c.fillRect(x, y, w, h); car24(c, x + w * .5, y + h * .82, w * .8, t, { sticker: { txt: '$50,000', txt2: '$69', slap: 1, flip: 1 } }); } });
      // a hand holds it (an amber-rimmed silhouette from below)
      ctx.fillStyle = '#141c50'; ctx.beginPath(); ctx.ellipse(1000, 1010, 210, 150, -.15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(752, 760, 46, 190, 23); ctx.fill();
      ctx.strokeStyle = rgba(AMBER.base, .7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(1000, 1010, 210, 150, -.15, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke(); ctx.beginPath(); ctx.moveTo(752, 950); ctx.lineTo(752, 783); ctx.arc(775, 783, 23, Math.PI, Math.PI * 1.5); ctx.stroke();
    }, { d: .01 })],
    out: PORT(phScreen(), { lead: .5, dur: 1.15, radius: 32 }) }));

  // ======================================================================= PLACE 23
  // ---- 23.01: the operating room from above: round lamps, the table, small surgeons in indigo, a monitor; "23"
  P23.push(shot({ id: '23.01', type: 'M', push: .03, c0: [960, 560, 1.0],
    bg: (ctx, t, s) => { ctx.fillStyle = '#0d163f'; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.strokeStyle = rgba('#26336f', .5); ctx.lineWidth = 2; for (let x = -400; x < 2400; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 1500); ctx.stroke(); } for (let y = -400; y < 1500; y += 120) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(2400, y); ctx.stroke(); }
      const lk = on(t, s, ['operating', -.3], .8); halo(ctx, 960, 560, 520, .2 + .25 * lk, '#cfdcff', '#ffffff');
      ctx.fillStyle = rgba('#000', .35); ctx.beginPath(); ctx.roundRect(838, 250, 260, 640, 30); ctx.fill();
      ctx.fillStyle = '#2a3672'; ctx.beginPath(); ctx.roundRect(830, 236, 260, 640, 30); ctx.fill();   // the table
      ctx.fillStyle = lin(ctx, 830, 0, 1090, 0, [[0, '#8796c8'], [.5, '#a9b6e0'], [1, '#7a89bd']]); ctx.beginPath(); ctx.roundRect(842, 360, 236, 500, 24); ctx.fill();   // the sheet
      ctx.fillStyle = '#3a4a8c'; ctx.beginPath(); ctx.arc(960, 300, 44, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#c9d6f4', .6); ctx.beginPath(); ctx.arc(960, 300, 40, Math.PI, 0); ctx.fill();   // the head, a cap
      ctx.fillStyle = rgba('#ffffff', .18 + .2 * lk); ctx.beginPath(); ctx.ellipse(960, 380, 160, 120, 0, 0, 7); ctx.fill();   // the light pool on the head end
      ctx.fillStyle = '#1b2660'; ctx.fillRect(1200, 690, 170, 110); ctx.fillStyle = rgba(STEELC, .6); for (let i = 0; i < 6; i++) ctx.fillRect(1214 + i * 25, 708, 5, 70);   // the instrument tray
      ctx.strokeStyle = '#26326e'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(1620, 120); ctx.lineTo(1380, 250); ctx.stroke(); ctx.fillStyle = '#141c50'; ctx.save(); ctx.translate(1330, 270); ctx.rotate(-.5); ctx.fillRect(-110, -40, 220, 80); ctx.restore();   // the monitor on its boom
      ctx.save(); ctx.translate(1330, 270); ctx.rotate(-.5); ctx.fillStyle = rgba(CYAN.body, .25 + .15 * lk); ctx.fillRect(-100, -30, 200, 60); ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-80, 10); ctx.quadraticCurveTo(0, -30, 80, 0); ctx.stroke(); ctx.restore(); },
    els: [PNc('23.01', 23, 420, 330, {}), FN('23.01', (ctx, t, u, s) => {
      [[760, 470, 900, 470], [760, 650, 900, 640], [1190, 520, 1040, 520], [1170, 380, 1040, 360]].forEach(([x, y, tx, ty], i) => surgeonTop(ctx, x, y, 1.15, tx, ty, t + i));
      const lk = on(t, s, ['operating', -.3], .8);   // the round lamps on their arms, seen from above (dark housings, lit rims)
      // ONE round lamp on its arm (MD: two overlapping discs read as two objects and hid the surgeons): beside the head end, the face lit
      const [lx, ly, lr] = [668, 318, 112], sw = .02 * Math.sin(t * .5);
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(sw); ctx.translate(-lx, -ly);
      ctx.strokeStyle = '#1c2766'; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, -60); ctx.quadraticCurveTo(470, 140, lx - 40, ly - 50); ctx.stroke();
      ctx.fillStyle = rgba('#000', .32); ctx.beginPath(); ctx.arc(lx + 16, ly + 22, lr, 0, 7); ctx.fill();
      ctx.fillStyle = lin(ctx, lx - lr, ly - lr, lx + lr, ly + lr, [[0, '#2c3a7c'], [1, '#141c50']]); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fill();
      halo(ctx, lx, ly, lr * 1.35, .28 + .4 * lk, '#cfdcff', '#ffffff');
      ctx.fillStyle = rad(ctx, lx - lr * .2, ly - lr * .2, lr * .9, [[0, mixHex('#3a4a8c', '#ffffff', .35 + .6 * lk)], [.6, mixHex('#2c3a7c', '#dfe8ff', .25 + .55 * lk)], [1, mixHex('#26326e', '#9fb2e8', .2 + .4 * lk)]]); ctx.beginPath(); ctx.arc(lx, ly, lr * .8, 0, 7); ctx.fill();
      for (let i = 0; i < 7; i++) { const q = i / 7 * Math.PI * 2 + .3, cx2 = lx + Math.cos(q) * lr * .5, cy2 = ly + Math.sin(q) * lr * .5; ctx.fillStyle = rgba('#ffffff', .25 + .6 * lk); ctx.beginPath(); ctx.arc(cx2, cy2, lr * .13, 0, 7); ctx.fill(); }
      ctx.fillStyle = rgba('#ffffff', .3 + .65 * lk); ctx.beginPath(); ctx.arc(lx, ly, lr * .16, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba('#eef4ff', .35 + .5 * lk); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(lx, ly, lr - 3, 0, 7); ctx.stroke(); ctx.restore();
    }, { d: .01 })],
    out: IRIS(960, 300, 40, { lead: .45, dur: 1.1 }) }));
  // ---- 23.02–23.04: the optic chiasm as cream lines (an X), a pea-sized tumour against it, a pea for comparison · a millimetre ruler zooms
  // into the tiny gap between ball and nerve · a scalpel stroke comes near, the two small eye lights go dark
  P23.push(shot({ id: '23.02', type: 'E', push: .02, c0: [960, 540, 1.0], cam: [['23.03', 1008, 590, 3.0, 2.0], ['23.04', 940, 540, 1.04, 1.6]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [930, 540, 1000, .38], stars: 25 }); },
    els: [FN('23.02', (ctx, t, u, s) => {
      const dark = on(t, s, ['blind', -.1], .7), lit = [1 - dark, 1 - on(t, s, ['blind', .1], .7)];
      nerves(ctx, t, { glow: clamp((t - at(s, 'nerves') + .1) / 1.3) * 1.3, lit, a: on(t, s, '23.02', .7) });
      tumour(ctx, ...TUM, t, { a: on(t, s, ['tumor', -.1], .6), k: .2 + .8 * back(on(t, s, ['tumor', -.1], .6)) });
      peaPod(ctx, 1290, 790, TUM[2], t, { a: on(t, s, ['pea', -.1], .6) * (1 - on(t, s, ['23.03', -.2], .5) * .7) });
      // 23.03: the gap: a millimetre ruler slides in, the gap glows amber
      const rk = on(t, s, ['millimeters', -.3], .6) * (1 - on(t, s, ['23.04', .2], .6)); if (rk > 0) { halo(ctx, ...GAP, 18, .7 * rk, AMBER.base, AMBER.lit); ctx.save(); ctx.globalAlpha *= rk; ctx.translate(...GAP); ctx.rotate(GAPN); ctx.translate(0, 9);
        ctx.fillStyle = rgba('#f3ecd6', .9); ctx.fillRect(-26, 0, 52 * sineIO(rk), 9); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = .5; for (let i = 0; i <= 26; i++) { const xx = -26 + i * 2; if (xx > -26 + 52 * rk) break; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, i % 5 ? 2.5 : 5); ctx.stroke(); } ctx.restore(); }
      // 23.04: the scalpel comes in from the right, a short stroke near the nerve
      const tw = at(s, 'wrong') - .3, tip = (tt) => { const k = quartIO(clamp((tt - tw) / 1.1)); return [lerp(1560, 1030, k), lerp(160, 588, k)]; };
      if (t > tw) { const [tx, ty] = tip(t), th = -.68, c = Math.cos(th), sn = Math.sin(th), tr = tip(t - .3), fade = 1 - on(t, s, ['blind', .4], .6);
        glowPath(ctx, [tr, [tx, ty]], AMBER.base, 3, .9 * fade * clamp((t - tw) * 3), { gw: 4 });
        ctx.save(); ctx.translate(tx + 40 * c, ty + 40 * sn); ctx.rotate(th); ctx.fillStyle = '#1b2456'; ctx.fillRect(40, -9, 230, 18); ctx.fillStyle = lin(ctx, 0, -12, 0, 12, [[0, '#eef4ff'], [1, '#8fa0c8']]);
        ctx.beginPath(); ctx.moveTo(40, -10); ctx.lineTo(-30, -2); ctx.quadraticCurveTo(-42, 4, -40, 6); ctx.quadraticCurveTo(-22, 12, 40, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }, { d: .01 })],
    out: PULL([560, 200, 800, 450], { lead: .5, dur: 1.15 }) }));
  // ---- 23.05–23.06: (the monitor in the operating room) a film strip; in every frame the nerve is traced in cyan · the instrument moves, the
  // cyan line stays on the nerve
  P23.push(shot({ id: '23.05', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['23.06', 960, 428, 1.72, 2.2]],
    bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, -200, 0, 1100, [[0, '#0c1340'], [1, '#121a4c']]); ctx.fillRect(-W, -H, 3 * W, 3 * H); halo(ctx, 250, -40, 600, .3, '#cfdcff', '#ffffff');
      ctx.strokeStyle = '#1c2766'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(960, -200); ctx.lineTo(960, 180); ctx.stroke();
      ctx.fillStyle = '#141c50'; ctx.beginPath(); ctx.roundRect(536, 176, 848, 498, 14); ctx.fill(); ctx.fillStyle = '#0a1034'; ctx.fillRect(560, 200, 800, 450); },
    els: [FN('23.05', (ctx, t, u, s) => {
      // the strip: frames step left one by one; each new frame's nerve gets its cyan trace
      const f0 = at(s, 'followed') - .2, step = (q) => { const n = Math.floor(q), f = q - n; return n + quartIO(clamp(f * 2.2)); };
      const tFr = t < at(s, 'frame by frame') ? (t - f0) * .35 : (at(s, 'frame by frame') - f0) * .35 + (t - at(s, 'frame by frame')) * 2.2, q = Math.max(0, step(tFr)), fw = 300, fh = 169;
      ctx.save(); ctx.beginPath(); ctx.rect(560, 200, 800, 450); ctx.clip(); ctx.fillStyle = '#060918'; ctx.fillRect(560, 200, 800, 450);
      const zk = on(t, s, ['23.06', -.3], 1.2);
      if (zk < 1) { ctx.save(); ctx.globalAlpha *= 1 - zk; ctx.fillStyle = '#10132e'; ctx.fillRect(560, 300, 800, 250); for (let x = 560 - ((q * (fw + 20)) % 40); x < 1360; x += 40) { ctx.fillStyle = '#2a2f5a'; ctx.fillRect(x, 312, 18, 12); ctx.fillRect(x, 526, 18, 12); }
        for (let i = -1; i < 5; i++) { const n = Math.floor(q) + i, x = 960 - fw / 2 + (i - (q - Math.floor(q))) * (fw + 20), tr = clamp((tFr - n + 1.2) * 1.4) * on(t, s, ['followed', -.1], .5);
          videoFrame(ctx, x, 340, fw, fh, t, n * 1.7, { tr }); ctx.strokeStyle = rgba('#a9b2d8', .25); ctx.lineWidth = 2; ctx.strokeRect(x, 340, fw, fh); } ctx.restore(); }
      if (zk > 0) { ctx.save(); ctx.globalAlpha *= zk; const tl = (t - at(s, '23.06')) * .8; videoFrame(ctx, 560, 200, 800, 450, t, 4 + .25 * Math.sin(tl), { tr: 1, tool: [250 + 70 * Math.sin(tl * 1.3), 120 + 40 * Math.sin(tl * 2.1)] }); ctx.restore(); }
      ctx.restore();
      // the surgeons in front, backs to us, looking up at the monitor
      [[640, 900, 1.0], [1010, 940, 1.08], [1330, 910, .96]].forEach(([x, y, k], i) => { personW(ctx, x, y + 260 * k, 520 * k, { look: .5, dir: i === 2 ? -1 : 1, back: 1, glow: .6 }); });
    }, { d: .01 })],
    out: hPan({ dir: -1, lead: .55, dur: 1.2 }) }));
  // ---- 23.07–23.08: (above the recovery room) the name sign "RHYS HIBBERT" · from his eyes: the blurred room turns sharp, the points of light
  // become window lights (wow)
  P23.push(shot({ id: '23.07', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['23.08', 1240, 470, 1.12, 3.0]],
    bg: (ctx, t, s) => { const pv = at(s, 'woke') + .05;
      if (t < pv) { ctx.fillStyle = lin(ctx, 0, -200, 0, 1100, [[0, '#0c1340'], [1, '#141d52']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
        ctx.fillStyle = '#1f2f78'; ctx.fillRect(1180, 200, 520, 440); CITYW.bl.forEach(([bx, by, bw]) => { ctx.fillStyle = '#121a4a'; ctx.fillRect(bx * .72 + 455, by * .72 + 170, bw * .72, 640 - (by * .72 + 170)); });
        CITYW.w.forEach(([wx, wy], i) => { ctx.fillStyle = rgba('#cfd8f6', .8); ctx.fillRect(wx * .72 + 452, wy * .72 + 168, 7, 9); });
        ctx.strokeStyle = '#2a3672'; ctx.lineWidth = 16; ctx.strokeRect(1180, 200, 520, 440); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1440, 200); ctx.lineTo(1440, 640); ctx.stroke();
        ctx.fillStyle = lin(ctx, 0, 840, 0, 1200, [[0, '#0f1748'], [1, '#080c2c']]); ctx.fillRect(-W, 840, 3 * W, 800); }
      else povRoom(ctx, t, on(t, s, ['see', -.15], 1.5), on(t, s, ['clearly', -.05], .8)); },
    els: [FN('23.07', (ctx, t, u, s) => {
      const pv = at(s, 'woke') + .05; if (t >= pv) return;
      // the bed (side view), Rhys asleep under the blanket, the drip, the sign above the bed
      ctx.fillStyle = '#1b2660'; ctx.fillRect(300, 700, 760, 30); ctx.fillRect(320, 730, 16, 130); ctx.fillRect(1024, 730, 16, 130); ctx.fillRect(296, 560, 20, 200);
      ctx.fillStyle = '#c9d0ea'; ctx.beginPath(); ctx.ellipse(420, 676, 90, 30, -.08, 0, 7); ctx.fill();   // the pillow
      ctx.fillStyle = mixHex(P.ind2, P.night0, .3); ctx.beginPath(); ctx.arc(440, 640, 34, 0, 7); ctx.fill();   // his head
      ctx.fillStyle = lin(ctx, 0, 640, 0, 710, [[0, '#4a5a9e'], [1, '#2c3a7c']]); ctx.beginPath(); ctx.moveTo(470, 700); ctx.quadraticCurveTo(520, 630, 700, 640); ctx.quadraticCurveTo(900, 650, 1050, 690); ctx.lineTo(1050, 702); ctx.lineTo(470, 702); ctx.closePath(); ctx.fill();   // the blanket
      ctx.strokeStyle = rgba(AMBER.base, .7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(440, 640, 34, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(520, 655); ctx.quadraticCurveTo(600, 636, 700, 640); ctx.stroke();
      ctx.fillStyle = '#3a4a8c'; ctx.fillRect(230, 300, 8, 560); ctx.fillStyle = rgba('#c9d6f4', .5); ctx.beginPath(); ctx.roundRect(206, 306, 56, 74, 10); ctx.fill();
      const nk = on(t, s, ['Rhys', -.15], .6); ctx.save(); ctx.globalAlpha *= nk; ctx.translate(0, (1 - nk) * 14); ctx.fillStyle = '#e9e1c6'; ctx.beginPath(); ctx.roundRect(470, 420, 420, 84, 8); ctx.fill(); ctx.strokeStyle = rgba(PAPER.ink, .4); ctx.lineWidth = 2; ctx.strokeRect(480, 430, 400, 64);
      T(ctx, 'RHYS HIBBERT', 680, 476, { size: 36, weight: 700, col: PAPER.ink, align: 'center', spacing: .12 }); ctx.restore();
      // the blink into his eyes
      const cl = clamp((t - (pv - .45)) / .45); if (cl > 0) { const hh = sineIO(cl) * H * .55; ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, 3 * W, H + hh - 20); ctx.fillRect(-W, H - hh + 20, 3 * W, H + 400); }
    }, { d: .01 }), FN([(s) => s.w('woke') + .05, 0], (ctx, t, u, s) => {   // his eyelids open (screen space feel: drawn wide)
      const op = clamp((t - at(s, 'woke') - .05) / .8); if (op >= 1) return; const hh = (1 - sineIO(op)) * H * .55; ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, 3 * W, H + hh - 20); ctx.fillRect(-W, H - hh + 20, 3 * W, H + 600);
    }, { d: .01 })],
    out: IRIS(1256, 494, 12, { lead: .45, dur: 1.1 }) }));


  // ======================================================================= PLACE 22
  // ---- 22.01–22.04: one wire, gold dots flow as current, "22" · (the house in section) every wire in the walls gives off amber heat · the
  // superconductor: its dots flow without streaks · a thermometer sinks into deep blue, ice crystals grow round the wire
  const ICE = [[540, 628, 13], [620, 572, 18], [700, 632, 14], [790, 566, 22], [880, 634, 16], [980, 570, 20], [1100, 560, 30], [1180, 640, 18], [1270, 568, 22], [1360, 630, 15], [1440, 574, 19], [1530, 626, 16]];
  P22.push(shot({ id: '22.01', type: 'E', push: .02, c0: [960, WY, 1.6], cam: [['22.02', 960, 560, .92, 2.2], ['superconductor', 980, WY, 1.35, 1.6], ['catch', 1100, 590, 1.2, 1.4]],
    bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [960, 560, 1000, .3], stars: 20 }); house22(ctx, t, { a: on(t, s, ['22.02', -.1], 1.2) }); },
    els: [FN('22.01', (ctx, t, u, s) => {
      const hk = on(t, s, ['22.02', -.1], 1.2), hot = on(t, s, ['loses', -.2], 1.4), sc = on(t, s, ['superconductor', -.2], .7);
      for (let i = 1; i < W22.length; i++) { const k = clamp(hk * 1.6 - (i - 1) * .12); wire22(ctx, W22[i], t, { a: k, w: 9 }); current22(ctx, W22[i], t + i * .3, { a: k, v: 120, sp: 54, r: 4.5, loss: hot }); heat22(ctx, W22[i], t, { k: hot * k, seed: i }); }
      wire22(ctx, W22[0], t, { sc, w: 16 }); current22(ctx, W22[0], t, { loss: hot * (1 - sc), v: 190, r: 7 }); heat22(ctx, W22[0], t, { k: hot * (1 - sc), seed: 0, x0: HS.x0 - 60, x1: HS.x1 + 60 });
      const cold = on(t, s, ['deep', -.15], 1.1); if (cold > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#2a5ad8', .12 * cold); ctx.fillRect(-W, -H, 4 * W, 4 * H); ctx.restore(); }
      thermo22(ctx, 1540, 330, 380, lerp(.72, .08, cold), cold, on(t, s, ['catch', -.1], .6));
      ICE.forEach(([x, y, r], i) => ice22(ctx, x, y, r, clamp((t - at(s, 'cold') + .15 - Math.abs(i - 6) * .07) / .7), t));
    }, { d: .01 })],
    fg: pnFg('22.01', 22, 360, 330, ['22.02', .1]),
    out: IRIS(1100, 560, 30, { lead: .45, dur: 1.1 }) }));
  // ---- 22.05–22.06: a huge field of tiny crystal lattices; the machine's cyan scan runs across it while a clock turns once · four lattices
  // light up gold and get connected, "4" (wow)
  const FP = FOUR.map(([c, r]) => latP(c, r)), DISC22 = [300, 120], C0 = latP(0, 4);
  P22.push(shot({ id: '22.05', type: 'E', push: .02, c0: [C0[0], C0[1], 3.0], cam: [['22.05', 960, 540, 1.0, 3.0], ['crystals', 960, 560, .86, 2.2], ['pointed', 1010, 540, 1.0, 1.5]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [960, 300, 1200, .3], stars: 30 }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, FLD.yh - 40, 0, FLD.yh + 120, [[0, rgba('#9db8ff', 0)], [.35, rgba('#9db8ff', .12)], [1, rgba('#9db8ff', 0)]]); ctx.fillRect(-W, FLD.yh - 40, 4 * W, 160); ctx.restore(); },
    els: [FN('22.05', (ctx, t, u, s) => {
      const t0 = at(s, 'sifted') - .5, t1 = at(s, 'crystals') + .9, rs = lerp(-2, FLD.nr + 3, sineIO(span(t, t0, t1))), dim = (1 - .62 * on(t, s, ['pointed', -.2], .8)) * (1 - .42 * Math.sin(Math.PI * span(t, s.a + .15, s.a + 3.0)));   // the fast pull-back: the fine field softens while it rushes past (no shimmer)
      // the field, far rows first: full lattices near, dots far; the scan band moves from near to far (unread → cyan → read)
      // far rows sink into the haze (contrast falls with depth: no fine high-contrast pattern at the horizon); near: lattices, far: dots
      for (let r = FLD.nr - 1; r >= 0; r--) { const [c0, c1] = latCols(r), depth = .1 + .9 * (1 - r / FLD.nr) ** 1.7, st = r < rs - 1.8 ? 0 : r < rs ? 1 : 2, k = st === 1 ? 1 - (rs - r) / 1.8 : 0;
        const col = st === 0 ? '#5d6ba6' : st === 1 ? mixHex('#b9c6ee', CYAN.body, k) : '#b9c6ee', a = (st === 0 ? .5 : st === 1 ? .6 + .4 * k : .58) * dim * depth, eR = LE * 1.3 / fZ(r);
        ctx.beginPath(); if (eR > 5.5) { for (let c = c0; c <= c1; c++) { const [x, y, e] = latP(c, r); latEdges(ctx, x, y, e); } ctx.strokeStyle = rgba(col, a); ctx.lineWidth = Math.max(1, 2.2 * eR / 19); ctx.stroke(); ctx.beginPath(); for (let c = c0; c <= c1; c++) { const [x, y, e] = latP(c, r); latAtoms(ctx, x, y, e, Math.max(1, 3.4 * e / 19)); } }
        else for (let c = c0; c <= c1; c++) { const [x, y, e] = latP(c, r), d = Math.max(1.2, e * .62); ctx.rect(x - d / 2, y - d / 2, d, d); }
        ctx.fillStyle = rgba(col, Math.min(1, a * 1.4)); ctx.fill(); }
      const sk = span(t, t0 - .2, t0 + .3) * (1 - span(t, t1 - .4, t1)); if (sk > 0 && rs > 0) { const yb = FLD.yh + (FLD.yb - FLD.yh) / fZ(rs), th = 60 / fZ(rs); ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = lin(ctx, 0, yb - th, 0, yb + th * 2, [[0, rgba(CYAN.body, 0)], [.3, rgba(CYAN.body, .3 * sk)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(-W, yb - th, 4 * W, th * 3); ctx.fillStyle = rgba(CYAN.core, .7 * sk); ctx.fillRect(-W, yb - 1, 4 * W, 2.5); ctx.restore(); }
      disc(ctx, ...DISC22, 50, t, { a: on(t, s, ['22.05', .4], .8), think: .9 });
      const ck = on(t, s, ['single', -.3], .6) * (1 - on(t, s, ['Out of', 0], .6)); K.dial(ctx, DISC22[0] + 150, DISC22[1], 40, sineIO(span(t, t0, t1)), { a: ck, col: '#c9d6f4', hand: P.cream });
      // 22.06: the machine points to four; they turn gold and get connected
      FP.forEach(([x, y, e], i) => { const pk = on(t, s, ['pointed', -.1 + i * .08], .4) * (1 - on(t, s, ['four', .5], .6)); if (pk > 0) glowPath(ctx, [DISC22, [lerp(DISC22[0], x, pk), lerp(DISC22[1], y, pk)]], CYAN.body, 2, .8, { gw: 3 });
        const g = on(t, s, ['four', -.05 + i * .1], .45); if (g > 0) { const ee = Math.max(e, 14) * (1 + .5 * g); halo(ctx, x, y, 80 * g, .75 * g, GOLD.base, GOLD.core); ctx.save(); ctx.lineWidth = 2.6; ctx.beginPath(); latEdges(ctx, x, y, ee); ctx.strokeStyle = rgba(GOLD.lit, g); ctx.stroke(); ctx.beginPath(); latAtoms(ctx, x, y, ee, 3.2); ctx.fillStyle = rgba(GOLD.core, g); ctx.fill(); ctx.restore(); } });
      [[0, 2], [2, 3], [3, 1], [1, 0]].forEach(([a, b], i) => { const k = on(t, s, ['four', .35 + i * .14], .5); if (k > 0) glowPath(ctx, [FP[a], [lerp(FP[a][0], FP[b][0], k), lerp(FP[a][1], FP[b][1], k)]], GOLD.base, 3, .95, { gw: 4 }); });
      gnum(ctx, '4', 1040, 640, 210, on(t, s, ['four', .3], .7));
    }, { d: .01 })],
    out: vPan({ dir: -1, lead: .55, dur: 1.25 }) }));

  // ======================================================================= PLACE 21
  // ---- 21.01–21.03: (a corridor) low on the floor: a girl walks on her toes and leaves only toe prints, "21" · the camera rises: "KYRA
  // BENTON" · at the window at the end of the corridor: the older girl in a wheelchair
  P21.push(shot({ id: '21.01', type: 'M', push: .02, c0: [480, 858, 2.1], cam: [['21.01', 880, 830, 1.8, 3.8], ['21.02', 1020, 600, 1.0, 2.4], ['teens', 1500, 600, 1.32, 2.2]],
    bg: (ctx, t) => corridor21(ctx, t),
    els: [FN('21.01', (ctx, t, u, s) => {
      const t0 = s.r('21.01') - 2.6, kx = Math.min(kidX(t, t0), 1500), kid = 1 - on(t, s, ['teens', 0], .7), wc = on(t, s, ['teens', .15], .9);
      for (let k = 0; k < 60; k++) for (const f of [0, 1]) { const xp = K21.x0 + (k + f * .5) * K21.stride + 16; if (xp > kx) break; const tp = t0 + (xp - K21.x0) / K21.v; toePrint(ctx, xp, 905 + (f ? 8 : -3), 1.5, (1 - span(t, tp + 3.4, tp + 5.8)) * clamp((t - tp) * 6)); }
      kid21(ctx, kx, 904, 190, kidPh(kx), t, { a: kid });
      wheel21(ctx, 1560, 762, 190, 898, t, { a: wc });
    }, { d: .01 })],
    fg: (ctx, t, s) => { pnFg('21.01', 21, 330, 330, ['21.02', -.3])(ctx, t, s); caps(ctx, 'KYRA BENTON', 960, 250, on(t, s, ['Kyra', -.05], .6) * (1 - on(t, s, ['teens', -.4], .5)), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 }); },
    out: hPan({ dir: 1, lead: .5, dur: 1.15 }) }));
  // ---- 21.04–21.05: (the clinic corridor) a row of doctors in indigo, each with an empty card · they are gone: she sits alone in the window
  // light, the camera pushes in slowly
  P21.push(shot({ id: '21.04', type: 'M', push: .02, c0: [700, 560, 1.0], cam: [['Imagine', 1400, 560, 1.18, 2.6], ['teenager', 1520, 520, 1.4, 2.6]],
    bg: (ctx, t) => corridor21(ctx, t),
    els: [FN('21.04', (ctx, t, u, s) => {
      [[300, .98], [520, 1.03], [745, .96], [965, 1.0]].forEach(([x, k], i) => { const a = 1 - on(t, s, ['Imagine', -.25 + i * .12], .7); if (a <= 0) return; const h = 300 * k;
        personW(ctx, x, 900, h, { long: true, pose: 'hold', dir: 1, a, glow: .5 });
        const lift = on(t, s, ['Nobody', -.2 + i * .1], .5); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + h * .15, 900 - h * .58 - 18 * lift); ctx.rotate(-.05 + .03 * i); ctx.fillStyle = '#efe6cf'; ctx.fillRect(-25, -33, 50, 66); ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.strokeRect(-25, -33, 50, 66); ctx.restore(); });
      wheel21(ctx, 1560, 762, 190, 898, t, {});
    }, { d: .01 })],
    out: PORT([1502, 252, 256, 242], { lead: .5, dur: 1.15 }) }));
  // ---- 21.06–21.08: (a table under a lamp, from above) fans of grey, unsolved case files; the machine's cyan ring sweeps through them · 18
  // files turn gold, "18"; the doctors confirm (small amber ticks) · one file slides out: "KYRA"
  const RING = poly([[360, 300], [1660, 300], [1660, 450], [360, 450], [360, 600], [1660, 600], [1660, 750], [360, 750]]);
  const ringD = (r, x) => r * 1450 + (r % 2 ? 1660 - x : x - 360), KF = fanAt(...KYRA), KO = [KF.x + 40, KF.y + 210];
  P21.push(shot({ id: '21.06', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['eighteen', 990, 530, 1.05, 1.6], ["Kyra's", KO[0], KO[1] - 20, 1.45, 1.3]],
    bg: (ctx, t) => { ctx.fillStyle = '#080c2c'; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.fillStyle = lin(ctx, 0, 120, 0, 980, [[0, '#141c50'], [1, '#101848']]); ctx.beginPath(); ctx.roundRect(150, 140, 1620, 820, 20); ctx.fill();
      halo(ctx, 960, 520, 760, .3, '#cfdcff', '#ffffff'); ctx.fillStyle = '#0b1238'; ctx.beginPath(); ctx.arc(960, 30, 112, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#e6eeff', .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(960, 30, 108, 0, 7); ctx.stroke(); ctx.fillStyle = '#141c50'; ctx.beginPath(); ctx.arc(960, 30, 30, 0, 7); ctx.fill(); },
    els: [FN('21.06', (ctx, t, u, s) => {
      const rd = lerp(0, RING.len, sineIO(span(t, at(s, 're-read') - .3, at(s, 'solved') + .5))), ko = on(t, s, ["Kyra's", -.2], .9);
      for (let r = 0; r < 4; r++) for (let i = 0; i < FAN.n; i++) { const f = fanAt(r, i); if (ko > 0 && gr_eq(KYRA, r, i)) continue; folder21(ctx, f.x, f.y, f.rot, 1, 0, rd > ringD(r, f.x), t); }
      GOLD18.forEach(([r, i], gi) => { const g = on(t, s, ['eighteen', -.1 + gi * .04], .45); if (g <= 0 || (ko > 0 && gr_eq(KYRA, r, i))) return; const f = fanAt(r, i); ctx.save(); ctx.globalAlpha *= g; folder21(ctx, f.x, f.y - 10 * g, f.rot, 1, g, 1, t); ctx.restore();
        tickA(ctx, f.x + 10, f.y - 4, 1.1, on(t, s, ['confirmed', -.35 + gi * .035], .4)); });
      if (ko > 0) { const k = sineIO(ko); folder21(ctx, lerp(KF.x, KO[0], k), lerp(KF.y - 8, KO[1], k), lerp(KF.rot, 0, k), lerp(1, 1.8, k), 1, 1, t, { label: on(t, s, ["Kyra's", .4], .5) }); }
      if (rd > 0 && rd < RING.len) { const [x, y] = RING.at(rd); K.scanRing(ctx, x, y, 74, t, { a: span(rd, 0, 120) * (1 - span(rd, RING.len - 120, RING.len)), think: 1 }); }
      gnum(ctx, '18', 270, 600, 170, on(t, s, ['eighteen', .1], .7) * (1 - on(t, s, ["Kyra's", -.3], .5)));
    }, { d: .01 })],
    out: PORT([KO[0] - 79, KO[1] - 97, 158, 194], { lead: .5, dur: 1.15 }) }));
  // ---- 21.09–21.12: her life as a line: toe prints (child), the wheelchair (teen), "28" at its end · a row of genetic letters runs through,
  // one letter flips and gets a gold circle; gold threads tie it to the toes, the wheelchair and the 28 (wow) · the file's empty name tag ·
  // it fills with a line of gold writing (no legible name)
  const GY21 = 560, LET = (i, x0) => x0 + i * 46;
  P21.push(shot({ id: '21.09', type: 'E', push: .025, c0: [960, 520, 1.0], cam: [['One typo', 960, 500, 1.05, 1.6], ['For most', 960, 580, 1.0, 1.6]],
    bg: nightBg([960, 480, 1000, .36], { stars: 20 }),
    els: [FN('21.09', (ctx, t, u, s) => {
      const lk = sineIO(span(t, at(s, '21.09') - .1, at(s, 'twenty-eight') + .1)), xl = lerp(LL.x0, LL.x1, lk), dimTop = 1 - .4 * on(t, s, ['For most', -.2], .8);
      ctx.save(); ctx.globalAlpha *= dimTop; glowPath(ctx, [[LL.x0, LL.y], [xl, LL.y]], P.cream, 4, .9, { gw: 3 });
      ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(LL.x0, LL.y, 7, 0, 7); ctx.fill();
      const tk = clamp((xl - LL.toe) / 60); for (let j = 0; j < 3; j++) toePrint(ctx, LL.toe - 44 + j * 44, LL.y - 40 - (j % 2) * 14, 3, tk * clamp(tk * 3 - j * .6));
      wcIcon(ctx, LL.wc, LL.y - 62, 2.2, clamp((xl - LL.wc) / 60));
      const ek = on(t, s, ['twenty-eight', -.05], .5); if (ek > 0) { gnum(ctx, '28', LL.x1, LL.y - 34, 84, ek); const rk = on(t, s, ['reason', -.1], .6); halo(ctx, LL.x1, LL.y, 40, .6 * rk, GOLD.base, GOLD.core); ctx.fillStyle = mixHex(P.cream, GOLD.core, rk); ctx.beginPath(); ctx.arc(LL.x1, LL.y, 8 + 3 * rk, 0, 7); ctx.fill();
        if (rk > 0) { ctx.strokeStyle = rgba(GOLD.lit, rk); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(LL.x1, LL.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(rk, .9999)); ctx.stroke(); } }
      ctx.restore();
      // 21.10: the gene letters run, slow down, one flips and gets the gold circle; the threads (wow)
      const gk = on(t, s, ['One typo', -.4], .5) * (1 - .45 * on(t, s, ['For most', -.2], .8)); if (gk > 0) { const p = clamp((t - at(s, 'One typo') + .3) / 1.0), x0 = 960 - TYPO * 46 + (1 - expoOut(p)) * 1500, fl = clamp((t - at(s, 'typo') - .1) / .35);
        ctx.save(); ctx.globalAlpha *= gk; for (let i = 0; i < GENE.length; i++) { const x = LET(i, x0); if (x < 240 || x > 1680) continue; const edge = clamp((x - 240) / 120) * clamp((1680 - x) / 120);
          if (i === TYPO) { ctx.save(); ctx.translate(x, GY21 - 14); ctx.scale(1, Math.max(.04, Math.abs(Math.cos(Math.PI * fl)))); T(ctx, fl < .5 ? GENE[i] : 'A', 0, 14, { size: 40, weight: 600, col: fl < .5 ? rgba(P.cream, .8 * edge) : GOLD.lit, align: 'center' }); ctx.restore(); }
          else T(ctx, GENE[i], x, GY21, { size: 40, weight: 600, col: rgba(P.cream, .55 * edge), align: 'center' }); }
        const ck = on(t, s, ['typo', .45], .6); if (ck > 0) { halo(ctx, 960, GY21 - 14, 60, .5 * ck, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(960, GY21 - 14, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(ck, .9999)); ctx.stroke(); }
        ctx.restore();
        [[LL.toe, LL.y - 44], [LL.wc, LL.y - 70], [LL.x1, LL.y]].forEach(([tx, ty], i) => { const k = on(t, s, ['gene', -.15 + i * .16], .6) * (1 - .5 * on(t, s, ['For most', -.2], .8)); if (k <= 0) return; const pts = [], cx = lerp(960, tx, .5), cy = Math.min(ty, GY21 - 48) - 60;
          for (let q = 0; q <= k * 1.0001; q += .02) pts.push([(1 - q) ** 2 * 960 + 2 * (1 - q) * q * cx + q * q * tx, (1 - q) ** 2 * (GY21 - 50) + 2 * (1 - q) * q * cy + q * q * ty]); glowPath(ctx, pts, GOLD.base, 2.4, .9, { gw: 4 }); if (k > .95) halo(ctx, tx, ty, 30, .6, GOLD.base, GOLD.core); }); }
      // 21.11–21.12: the file with its empty name tag rises in · the gold line of writing
      const fk = on(t, s, ['For most', -.3], .9); if (fk > 0) fileTag21(ctx, 960, 690 + (1 - fk) * 140, 560, t, { a: fk * fk, tag: on(t, s, ['life', -.1], .5), write: span(t, at(s, 'does') - .25, at(s, 'does') + .75) });
    }, { d: .01 })],
    out: (next) => (next && next.id === 'eC2' ? SLIDE(-1) : PULL([982 - 64, 540 - 36, 128, 72], { lead: .5, dur: 1.2 })) }));
  // ---- eC2 (clip variant only): the file with its gold-written name tag; a picture window opens for the interview
  P21.push(shot({ id: 'eC2', type: 'M', push: .03, bg: nightBg([960, 480, 1000, .36], { stars: 20 }),
    els: [FN('eC2', (ctx, t, u, s) => { fileTag21(ctx, 960, 700, 560, t, { tag: 1, write: 1, a: .55 }); const k = on(t, s, ['eC2', .4], .9); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05070f', .85); ctx.beginPath(); ctx.roundRect(660, 200, 600, 338, 10); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); caps(ctx, 'CATHERINE BROWNSTEIN', 960, 600, on(t, s, ['Brownstein', 0], .6), { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); }, { d: .01 })],
    out: toClip([660, 200, 600]) }));
  // ---- 21.13: (a dark room) a tower of unsolved files in the dark, a gold shimmer inside (hard cut to the mid-roll)
  P21.push(shot({ id: '21.13', type: 'M', push: 0, c0: [960, 560, 1.12], cam: [['21.13', 960, 540, 1.0, 3.4]],
    bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, -200, 0, 1300, [[0, '#060a22'], [1, '#0d1440']]); ctx.fillRect(-W, -H, 3 * W, 3 * H); halo(ctx, 960, 540, 640, .16, '#3a52b8', '#9db8ff'); },
    els: [FN('21.13', (ctx, t, u, s) => tower21(ctx, t, {}), { d: .01 })],
    out: CUT }));


  // ======================================================================= PLACE 20
  const nightInk = (ctx) => { ctx.fillStyle = lin(ctx, 0, -200, 0, 1300, [[0, '#060a22'], [1, '#0d1440']]); ctx.fillRect(-W, -H, 3 * W, 3 * H); halo(ctx, 960, 540, 640, .16, '#3a52b8', '#9db8ff'); };
  // ---- 20.01: (on the cut) the file tower turns into a stack of cyan point-rings · "20" · we fly in between the layers
  P20.push(shot({ id: '20.01', type: 'M', pre: mrPre('20.01', 2), push: 0, c0: [960, 540, 1.0], cam: [[['20.01', .6], 960, 540, 1.02, 1.2], ['Inside', 960, 520, 2.3, 2.2]],
    bg: (ctx, t) => nightInk(ctx),
    els: [FN('20.01', (ctx, t, u, s) => {
      const k = span(t, s.a + .1, s.a + 1.4); if (k < 1) { ctx.save(); ctx.globalAlpha *= 1 - sineIO(k); tower21(ctx, t, {}); ctx.restore(); }
      stack20(ctx, t, { a: sineIO(span(t, s.a + .3, s.a + 1.5)), spread: on(t, s, ['Inside', -.1], 2.0) });
      halo(ctx, 960, 520, 260, .5 * on(t, s, ['machine itself', -.2], 1.2), CYAN.deep, CYAN.core);
    }, { d: .01 })],
    fg: pnFg(['Twenty', 0], 20, 330, 330, ['Inside', .4]),
    out: PORT([840, 452, 240, 135], { lead: .5, dur: 1.15 }) }));
  // ---- 20.02–20.05: three amber figures before a dark sphere of tangled cyan lines · a gold cluster with a small Golden Gate, one points ·
  // a fader goes up: scattered gold points fly together into a big bridge, bubbles fill with bridges (wow) · the sphere turns clear, lights
  // inside, the figure steps up and looks in
  P20.push(shot({ id: '20.02', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['20.02', 900, 560, .96, 3.0], ['single idea', 1080, 470, 1.12, 1.6], ['Turn', 900, 520, .92, 1.4], ['If machines', 1000, 520, 1.0, 2.0], ['thinking', 1160, 450, 1.22, 1.6]],
    bg: nightBg([1120, 460, 900, .3]),
    els: [FN('20.02', (ctx, t, u, s) => {
      const clear = on(t, s, ['If machines', .2], 1.6), gc = on(t, s, ['single idea', -.2], .8), up = on(t, s, ['up', -.4], 1.2), big = on(t, s, ['up', .2], 1.8);
      sphere20(ctx, t, { clear });
      // the cluster (gold points in a hexagon) with its small bridge
      if (gc > 0) { const [cx, cy] = CL20, r = 64 * (1 + .25 * up); ctx.save(); ctx.globalAlpha *= gc * (1 - .5 * big); halo(ctx, cx, cy, r * 2.4, .55, GOLD.base, GOLD.core);
        HEX7.forEach(([hx, hy], i) => { const pk = .8 + .2 * Math.sin(t * 2 + i); ctx.fillStyle = rgba(GOLD.lit, pk); ctx.beginPath(); ctx.arc(cx + hx * r, cy + hy * r, 7, 0, 7); ctx.fill(); }); ctx.restore();
        bridge20(ctx, cx, cy + 22, 150, on(t, s, ['Golden', -.2], 1.0), gc * (1 - big)); }
      // wow: scattered gold points across the sphere fly to the bridge's structure points and the lines draw between them
      if (up > 0) { const S = bridge20(ctx, 1120, 560, 560, 0, 0); S.forEach(([bx, by], i) => { const an = H01(i * 23 + 4) * 6.28, rr = Math.sqrt(H01(i * 9 + 1)) * SPH.r * .9, sx = SPH.x + Math.cos(an) * rr, sy = SPH.y + Math.sin(an) * rr, k = sineIO(span(big, i / S.length * .35, .35 + i / S.length * .35));
          const x = lerp(sx, bx, k), y = lerp(sy, by, k); halo(ctx, x, y, 22, .6 * up, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 5 * up, 0, 7); ctx.fill(); });
        bridge20(ctx, 1120, 560, 560, span(big, .55, 1), 1, { bold: 1.3 }); }
      fader20(ctx, 170, 560, 470, .1 + .85 * up, on(t, s, ['Turn', -.5], .6) * (1 - on(t, s, ['If machines', -.3], .6)));
      // the figures (MD: larger and lit; they were small dark shapes): the sphere's light falls on them, a warm pool at their feet; the middle
      // one points at the cluster, later walks up to the sphere and looks in
      const walk = on(t, s, ['see', -.8], 1.8), pt = on(t, s, ['point', -.3], .6) * (1 - walk), wx = lerp(468, 880, walk);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 520, 905, 420, [[0, rgba('#6f8fe0', .16)], [1, rgba('#6f8fe0', 0)]]); ctx.fillRect(80, 760, 900, 300); ctx.restore();
      personW(ctx, 250, 905, 318, { long: true, dir: 1, glow: 1.1, back: .12, look: .35 });
      const hd = personW(ctx, wx, 905, 334, { long: true, dir: 1, pose: pt > .5 ? 'point' : undefined, glow: 1.3, back: .08, look: .4, walk: walk > 0 && walk < 1 ? walk * 9 : undefined });
      personW(ctx, 690, 905, 306, { long: true, dir: 1, glow: 1.1, back: .12, look: .3 });
      if (pt > 0) { const [hx, hy] = (hd && hd.R) || [wx + 70, 700]; ctx.save(); ctx.globalAlpha *= pt; ctx.setLineDash([8, 10]); ctx.strokeStyle = rgba(AMBER.lit, .6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx + 10, hy - 4); ctx.lineTo(CL20[0] - 80, CL20[1] + 30); ctx.stroke(); ctx.restore(); }
      // speech bubbles from the machine, each with a bridge
      [[1500, 200, 'talking'], [1620, 380, ['talking', .45]], [1470, 760, 'about the bridge']].forEach(([bx, by, ph], i) => bubble20(ctx, bx, by, 190 - i * 14, back(on(t, s, ph, .5)) * (1 - on(t, s, ['If machines', -.2 + i * .1], .5)), SPH.x + 200, SPH.y));
    }, { d: .01 })],
    out: IRIS(1160, 470, 40) }));

  // ======================================================================= PLACE 19
  const pScan = (ctx, x0, y0, x1, y1, t, u) => { // a chain of cyan letters runs from the disc into the phage head
    if (u <= 0) return; const L = 'ATGCGTACCTGAGCTTAGCA'; ctx.save(); ctx.font = '600 26px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < L.length; i++) { const k = clamp(u * 1.6 - i / L.length * .6); if (k <= 0 || k >= 1) continue; const q = sineIO(k), x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.sin(q * Math.PI) * 120, a = Math.min(1, k * 6) * (1 - span(k, .85, 1));
      ctx.fillStyle = rgba(CYAN.core, a); ctx.fillText(L[i], x, y); } ctx.restore(); };
  // ---- 19.01–19.03: the phage as a gold drawing; legs on "virus"; "19" · the disc writes a letter chain into its head · tilt down: a street,
  // amber people walk on untouched, the phage drifts by above them
  P19.push(shot({ id: '19.01', type: 'E', push: .015, c0: [1160, 400, 1.55], cam: [['19.01', 1100, 470, 1.1, 2.6], ['wrote', 900, 520, 1.0, 1.4], ['19.03', 1240, 1180, 1.0, 1.7]],
    bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1700, [[0, '#060a24'], [.6, '#0d1442'], [1, '#141b4c']]); ctx.fillRect(-W, -H, 3 * W, 4 * H); halo(ctx, 1160, 420, 700, .22, '#3a52b8', '#9db8ff');
      ctx.fillStyle = '#0a0f30'; ctx.fillRect(-W, 1480, 3 * W, 600); ctx.strokeStyle = rgba('#8fa2e0', .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-W, 1480); ctx.lineTo(2 * W, 1480); ctx.stroke();
      for (const lx of [420, 1020, 1640, 2200]) { ctx.strokeStyle = '#1b2456'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lx, 1480); ctx.lineTo(lx, 1180); ctx.lineTo(lx + 40, 1170); ctx.stroke(); halo(ctx, lx + 44, 1180, 120, .3, AMBER.base, AMBER.lit); } },
    els: [FN('19.01', (ctx, t, u, s) => {
      const dr = clamp(span(t, s.a + .1, at(s, 'virus') + .5)), dv = on(t, s, ['19.03', -.1], 1.8), px = lerp(1160, 1300, dv), py = lerp(640, 1150, dv), ps = lerp(110, 64, dv);
      const dk = on(t, s, ['wrote', -.6], .6) * (1 - on(t, s, ['19.03', .2], .6)); if (dk > 0) disc(ctx, 440, 640, 80 * back(dk), t, { a: clamp(dk * 2), think: .9 });
      pScan(ctx, 520, 620, px, py - ps * 2.6, t, span(t, at(s, 'wrote') - .2, at(s, 'wrote') + 1.4));
      phage19(ctx, px, py + 6 * Math.sin(t * 1.3), ps, t, { draw: dr, rot: .08 * dv * Math.sin(t) });
      const wk = on(t, s, ['19.03', -.4], .8); for (let i = 0; i < 6; i++) { const x0 = 520 + i * 260 + (i % 2 ? 40 : 0), x = x0 - (t - s.a) * (24 + i * 4) * (i % 2 ? -1 : 1);
        personW(ctx, x, 1480, 210 + (i % 3) * 12, { long: true, dir: i % 2 ? 1 : -1, a: wk, glow: .7 }); }
    }, { d: .01 })],
    fg: pnFg(['Nineteen', 0], 19, 330, 330, ['wrote', -.4]),
    out: IRIS(1022, 466, 60) }));
  // ---- 19.04–19.07: the phage lands on a rod bacterium, a matte pill beside · tilt down: the genome unrolls · a grid of 40 designs, 16 gold,
  // "16" · pan: a shielded bacterium throws off the grey natural phage, the gold one gets through, its legs tie to the receptors (wow)
  const R1 = [820, 700], R3 = [2900, 1600], GY = 1270, DOFF = [0, 1120];
  P19.push(shot({ id: '19.04', type: 'E', push: .015, c0: [960, 560, 1.0], cam: [['bacteria', 1000, 600, 1.05, 1.8], [['antibiotics', -.3], 1080, 620, 1.0, 1.4], ['entire', 960, 1440, 1.0, 1.3], ['Sixteen', 980, 1580, .98, 1.0], ['fought', 2900, 1500, 1.04, 1.4]],
    bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, -300, 0, 2300, [[0, '#070b28'], [1, '#121a4a']]); ctx.fillRect(-W, -H, 5 * W, 4 * H); halo(ctx, 960, 560, 800, .2, '#3a52b8', '#9db8ff'); halo(ctx, 960, 1560, 900, .18, '#3a52b8', '#9db8ff'); halo(ctx, 2900, 1560, 800, .2, '#3a52b8', '#9db8ff'); },
    els: [FN('19.04', (ctx, t, u, s) => {
      // A1: landing
      const land = sineIO(span(t, s.a + .1, at(s, 'attacks') + .2)), inj = span(t, at(s, 'attacks') + .2, at(s, 'bacteria') + .6), dead = on(t, s, ['bacteria', .3], 1.4);
      rod19(ctx, R1[0], R1[1], 440, 140, t, { dead: dead * .8 });
      const bx = lerp(960, R1[0] + 30, land), by = lerp(640, R1[1] - 70 - 60, land);
      phage19(ctx, bx, by, 60, t, { legs: span(land, .8, 1), pulse: inj, rot: lerp(.12, 0, land) });
      pill19(ctx, 1460, 640, t, { a: on(t, s, ['antibiotics', -.3], .6), dull: on(t, s, ['stop working', -.1], 1.0) });
      // A2: the genome and the designs
      genome19(ctx, 260, GY, 1400, span(t, at(s, 'entire') - .3, at(s, 'entire') + 1.8), t, 1);
      ctx.save(); ctx.translate(...DOFF); const gi = on(t, s, ['Sixteen', -1.0], .8);
      for (let i = 0; i < DES.cols * DES.rows; i++) { const [x, y] = desAt(i), g = GOLD16.includes(i) ? on(t, s, ['worked', -.4 + GOLD16.indexOf(i) * .03], .4) : 0, a = gi * clamp(1.2 - i / 40 + gi);
        if (a <= 0) continue; phage19(ctx, x, y + 12, 15, t, { a: a * (1 - g), grey: true, lw: 1.6 }); if (g > 0) phage19(ctx, x, y + 12, 15, t, { a: a * g, lw: 1.8 }); }
      ctx.restore(); gnum(ctx, '16', 1760, 1650, 170, on(t, s, ['Sixteen', .1], .6));
      // A3: the shield (wow)
      const sh = on(t, s, ['fought', -1.0], .6), gk = span(t, at(s, 'natural') - .4, at(s, 'natural') + .4), bounce = Math.sin(Math.PI * gk);
      rod19(ctx, R3[0], R3[1], 480, 150, t, { shield: sh * (1 - on(t, s, ['natural', 1.4], .6)), flash: bounce, dead: on(t, s, ['natural', 1.6], 1.0) });
      const gp = [lerp(2400, R3[0] - 330, sineIO(clamp(gk * 2))) - 160 * clamp(gk * 2 - 1), lerp(1350, 1490, clamp(gk * 2)) - 80 * clamp(gk * 2 - 1)];
      phage19(ctx, gp[0], gp[1], 54, t, { grey: true, a: sh, rot: .9 - .5 * clamp(gk * 2 - 1) });
      const gold = sineIO(span(t, at(s, 'natural') + .2, at(s, 'natural') + 1.3)), tx = R3[0] + 40, ty = R3[1] - 75 - 54;
      phage19(ctx, lerp(tx + 300, tx, gold), lerp(ty - 400, ty, gold), 54, t, { a: sh, legs: span(gold, .85, 1), pulse: span(t, at(s, 'natural') + 1.4, at(s, 'natural') + 2.2) });
      const lk = span(gold, .9, 1); if (lk > 0) [-1, 0, 1].forEach((sx) => { const fx = tx + sx * 54 * 1.2, fy = ty + 54, rx = fx + sx * 22, ry = R3[1] - 75 + 6; glowPath(ctx, [[fx, fy], [lerp(fx, rx, lk), lerp(fy, ry, lk)]], GOLD.lit, 3, 1, { gw: 3 }); halo(ctx, rx, ry, 26, .7 * lk, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(rx, ry, 6 * lk, 0, 7); ctx.fill(); });
    }, { d: .01 })],
    out: CUT }));
  // ---- 19.08–19.09: a sage leaf with an empty dashed phage slot · the disc beside the gold phage · it gets dark, only the legs stay
  // (the legs become the robot's legs in 18.01)
  P19.push(shot({ id: '19.08', type: 'E', push: .015, c0: [960, 540, 1.04], cam: [['Nature', 960, 540, 1.0, 1.6], ['machine did', 960, 560, 1.0, 1.2]],
    bg: (ctx, t) => nightInk(ctx),
    els: [FN('19.08', (ctx, t, u, s) => {
      const md = on(t, s, ['machine did', -.25], .7), dark = on(t, s, ['machine did', .55], .6);
      ctx.save(); ctx.globalAlpha *= 1 - md; leaf19(ctx, 960, 540, 620, t, 1); phage19(ctx, 960, 610, 70, t, { dash: true, a: on(t, s, ['never', -.3], .6), lw: 2.6 }); ctx.restore();
      ctx.save(); ctx.globalAlpha *= 1 - dark; disc(ctx, 520, 470, 110 * back(md), t, { a: clamp(md * 2), think: .9 }); ctx.restore();
      if (md > 0) { ctx.save(); ctx.globalAlpha *= md; phage19(ctx, 960, 560, 90, t, { draw: 1, a: 1 - dark, legs: 0 }); ctx.restore(); phage19(ctx, 960, 560, 90, t, { a: md * dark, draw: 1, dash: false, lw: 4, legsOnly: true }); }
    }, { d: .01 })],
    out: PORT([840, 520, 240, 160], { lead: .5, dur: 1.15 }) }));

  return [...P24, ...P23, ...P22, ...P21, ...P20, ...P19];
}
