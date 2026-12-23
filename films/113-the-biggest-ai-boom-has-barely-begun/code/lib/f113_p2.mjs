// Film 113 · parts of package P2 (only scenes/p2.mjs imports this file; the shared kit lib/f113_kit.mjs stays frozen).
// Built from kit pieces: camera helpers, the carriers P2 needs (slit, pan, portal + overlay), and the package-only props:
// the stairwell cutaway, the month fan, the app pane, labs (with a free slot), the plug-in piece, your hand, the cup, the week strip with
// flips, the law tower, the date tile, the trade shelf, the aisle, the crowd. Rules: ctx.globalAlpha *= only, nothing pops, no Math.random.
import * as K from './f113_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, lin, rad, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX, COAT } = K;
const TAU = Math.PI * 2;

// ------------------------------------------------------------------ cameras
// look(px, py, z): a camera that puts the design point (px, py) at the screen centre, zoom z (for K.applyCam / K.camPt)
export const look = (px, py, z = 1, dx = 0, dy = 0) => ({ z, fx: px, fy: py, x: 960 - px + dx, y: 540 - py + dy });
// path(t, keys, o): keys [[t, {px, py, z}], …]; sine between keys + a slow continuous creep (never a zero-speed key) + the breath
export function path(t, keys, o = {}) {
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t <= keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; break; }
  const u = a === b ? (t < keys[0][0] ? 0 : 1) : sineIO(span(t, a[0], b[0])), q = {};
  for (const k of ['px', 'py', 'z']) q[k] = lerp(a[1][k], b[1][k], a === b ? 0 : u);
  const t0 = keys[0][0], cr = o.creep ?? .004;   // creep: z grows slowly and steadily over the whole scene (the camera never stops)
  const z = q.z * (1 + cr * (t - t0)) * (1 + .005 * Math.sin(t * .41 + 1.3));
  return look(q.px + 6 * Math.sin(t * .23) + (o.cx ?? 0) * (t - t0), q.py + 4 * Math.sin(t * .31 + 2), z);
}
export const scr = (c, x, y) => K.camPt(c, x, y);
// a 16:9 screen rect around a design point under camera c (for portal / pull windows)
export const win169 = (c, x, y, w) => { const [sx, sy, z] = K.camPt(c, x, y), ww = w * z; return [sx - ww / 2, sy - ww * 9 / 32, ww, ww * 9 / 16]; };

// ------------------------------------------------------------------ carriers built from kit pieces
// slit(y): the line at screen height y splits shot A like two doors (top half up, bottom half down); B lies behind the line.
export const slit = (y, o = {}) => K.out.fn((ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)); dB(ctx);
  ctx.save(); ctx.translate(0, -e * (y + 60)); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, y + H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, e * (H - y + 60)); ctx.beginPath(); ctx.rect(-W, y, 3 * W, 2 * H); ctx.clip(); dA(ctx); ctx.restore();
  const k = Math.sin(Math.PI * clamp(u)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, y - 30, 0, y + 30, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.core, .55 * k)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(0, y - 30, W, 60); ctx.restore();
}, { lead: .5, dur: 1.05, ...o });
// pan(dx, dy): one continuous camera move from A to B (B lies one frame away in direction (dx, dy)); o.over(ctx, e, t): drawn on top
export const pan = (dx, dy, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = (o.ease || sineIO)(clamp(u));
  ctx.save(); ctx.translate(-dx * e, -dy * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(dx * (1 - e), dy * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.over) o.over(ctx, e, t);
}, { lead: .6, dur: 1.4, ...o });
// portal with an overlay that stays in screen space across the boundary (the week strip carries over: P2.21 → P2.22)
export const portalOver = (winF, over, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  K.portal(ctx, u, winF(t), dA, dB, { ease: sineIO, fadeFrom: .05, fadeTo: .4, ...o }); over(ctx, t);
}, { lead: .45, dur: 1.1, ...o });

// ------------------------------------------------------------------ type helpers (phone-readable: labels ≥ 34 px, keywords big serif)
export function lab(ctx, s, x, y, u, o = {}) { K.label(ctx, s, x, y, u, { col: P.cream, ...o, size: Math.max(36, o.size ?? 40) }); }
export function word(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; K.big(ctx, s, x, y, size, u, { align: 'center', col: GOLD.lit, ...o }); }
// soft dark scrim behind type over a busy picture
export function scrim(ctx, x, y, w, h, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(w / 200, h / 200); ctx.fillStyle = rad(ctx, 0, 0, 100, [[0, rgba(P.night0, .7 * a)], [.6, rgba(P.night0, .45 * a)], [1, rgba(P.night0, 0)]]); ctx.fillRect(-100, -100, 200, 200); ctx.restore(); }
export function dim(ctx, a) { if (a <= 0) return; ctx.fillStyle = rgba(P.night0, a); ctx.fillRect(-W, -H, 3 * W, 3 * H); }

// ------------------------------------------------------------------ P2.02 the stairwell cutaway (left part of the pharmacy, above its door)
// in street coordinates (K.STREET): the wall above the door (x 1286..1346, y 400..620) is cut open: warm light, a switchback stair, the
// small office door with its lit window at the top. u = how far you have climbed (0 = street door, 1 = the office door).
export const STAIR = { x: 1288, y0: 398, w: 58, y1: 622, door: [1294, 404, 30, 70], doorWin: [1300, 414, 18, 18] };
export function stairwell(ctx, t, u, o = {}) {
  const { x, y0, w, y1 } = STAIR, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, mixHex('#2a2040', AMBER.shade, .35)], [1, mixHex('#1a1a3a', AMBER.shade, .5)]]); ctx.fillRect(x, y0, w, y1 - y0);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w / 2, y0 + 60, 140, [[0, rgba(AMBER.lit, .3)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(x, y0, w, y1 - y0); ctx.restore();
  // switchback flights (three), each a run of steps
  ctx.fillStyle = '#120f28'; const fl = 3, fh = (y1 - y0 - 80) / fl;
  for (let f = 0; f < fl; f++) { const yb = y1 - f * fh, dir = f % 2 ? -1 : 1; for (let s = 0; s < 6; s++) { const sx = dir > 0 ? x + 4 + s * 8 : x + w - 12 - s * 8, sy = yb - (s + 1) * fh / 6; ctx.fillRect(sx, sy, 10, yb - sy); }
    ctx.fillStyle = rgba(AMBER.lit, .35); ctx.fillRect(x, yb - fh, w, 2); ctx.fillStyle = '#120f28'; }
  // the office door at the top, its small window lit
  const [dx, dy, dw, dh] = STAIR.door; ctx.fillStyle = '#2a2350'; ctx.fillRect(dx, dy, dw, dh);
  const [qx, qy, qw, qh] = STAIR.doorWin; ctx.fillStyle = mixHex(AMBER.base, AMBER.core, .4 + .1 * Math.sin(t * 1.7)); ctx.fillRect(qx, qy, qw, qh); halo(ctx, qx + qw / 2, qy + qh / 2, 30, .6, AMBER.base, AMBER.core);
  // the cut edge of the wall (a thin light rim, paper cutaway)
  ctx.strokeStyle = rgba('#8fa2d8', .45); ctx.lineWidth = 2; ctx.strokeRect(x, y0, w, y1 - y0);
  // you climbing: along the three flights (walk phase from the climb)
  const k = clamp(u), seg = Math.min(fl - 1, Math.floor(k * fl)), ks = k * fl - seg, dir = seg % 2 ? -1 : 1, yb = y1 - seg * fh;
  const px = dir > 0 ? lerp(x + 8, x + w - 8, ks) : lerp(x + w - 8, x + 8, ks), py = yb - ks * fh;
  if (k < .995) K.you(ctx, px, py, 40, { t, pose: 'walk', walk: k * 26, dir, a: 1 - span(k, .93, .995) });
  ctx.restore();
}
// the cornice band across the pharmacy (the line the model-row axis becomes)
export function cornice(ctx, k = 1) { ctx.fillStyle = mixHex('#24306e', '#6f86d0', .4 * k); ctx.fillRect(1276, 570, 288, 10); ctx.fillStyle = rgba('#a9b8ec', .5 * k); ctx.fillRect(1276, 570, 288, 2); }

// ------------------------------------------------------------------ the office: desk front redraw (you sit behind the desk), the street in the window
export function deskFront(ctx, lamp) {
  const [dx, dy, dw] = K.OFFICE.desk; ctx.save(); ctx.beginPath(); ctx.rect(dx - dw / 2, dy - 40, 975 - (dx - dw / 2), H); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, dy - 40, 0, H, [[0, mixHex('#2a3576', AMBER.shade, .35 * lamp)], [.06, '#1a2358'], [1, '#0a1036']]); ctx.fillRect(dx - dw / 2, dy - 40, dw, H);
  ctx.fillStyle = rgba(AMBER.lit, .45 * lamp); ctx.fillRect(dx - dw / 2, dy - 40, dw, 3); ctx.restore();
}
// a chair back behind you (seen from behind)
export function chair(ctx, x, y, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#141b4a'; ctx.beginPath(); ctx.roundRect(x - 95, y, 190, 150, 18); ctx.fill(); ctx.fillStyle = rgba('#6f86d0', .25); ctx.fillRect(x - 95, y, 190, 3); ctx.restore(); }
// the street seen through the office window (the kit street scaled into the window rect); o = street options
export function windowStreet(ctx, t, o = {}) {
  const [wx, wy, ww, wh] = K.OFFICE.win, s = ww / 1500; ctx.save(); ctx.beginPath(); ctx.rect(wx + 8, wy + 8, ww - 16, wh - 16); ctx.clip();
  ctx.translate(wx + ww / 2, wy + wh - 30); ctx.scale(s, s); ctx.translate(-960, -K.STREET.gy - 60); K.street(ctx, t, o); ctx.restore();
  ctx.strokeStyle = '#1d2a66'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  if (o.tint) { ctx.fillStyle = rgba(o.tintCol || '#dfe8ff', o.tint); ctx.fillRect(wx, wy, ww, wh); }
}
// window-street point (design coords) of a street point
export function wsPt(x, y) { const [wx, wy, ww, wh] = K.OFFICE.win, s = ww / 1500; return [wx + ww / 2 + (x - 960) * s, wy + wh - 30 + (y - K.STREET.gy - 60) * s]; }
// shelf folder i (0..10) of the top row: rect
export function folderRect(i) { const [sx, sy, , sh] = K.OFFICE.shelf, r = prng(8); let fh = 0; for (let k = 0; k <= i; k++) { fh = 90 + r() * 30; r(); } return [sx + 14 + i * 45, sy + sh / 2 - 6 - fh, 36, fh]; }
// a client folder (cream label, trade icon) at (x, y) centre, scale s; open 0..1 fans out 12 month cards (JAN … DEC)
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
export function folder(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  const fan = clamp(o.fan ?? 0);
  if (fan > 0) for (let i = 0; i < 12; i++) { const k = expoOut(span(fan, i * .04, i * .04 + .5)); if (k <= 0) continue; const ang = lerp(-1.05, 1.05, i / 11) * k;
    ctx.save(); ctx.rotate(ang); ctx.translate(0, -60 * k); ctx.fillStyle = mixHex(PAPER.lit, PAPER.body, (i % 3) / 3); ctx.beginPath(); ctx.roundRect(-34, -150, 68, 130, 6); ctx.fill();
    ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 1.5; ctx.stroke(); K.T(ctx, MON[i], 0, -116, { size: 17, weight: 600, col: PAPER.ink, align: 'center', spacing: .08 });
    for (let j = 0; j < 4; j++) { ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(-24, -96 + j * 16, 36 + (j % 2) * 10, 5); } ctx.restore(); }
  ctx.fillStyle = lin(ctx, -60, -80, 60, 80, [[0, mixHex(BOX.shade, '#2a3576', .3)], [1, mixHex(BOX.deep, '#1a2358', .4)]]); ctx.beginPath(); ctx.roundRect(-55, -80, 110, 160, 8); ctx.fill();
  ctx.fillStyle = PAPER.body; ctx.fillRect(-30, -50, 60, 34); if (o.icon) K.tradeIcon(ctx, o.icon, 0, -33, 11, PAPER.ink);
  ctx.restore();
}

// ------------------------------------------------------------------ P2.09 the app pane (an app window on top of the model)
export function appPane(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#02041a', .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 18, -h / 2 + 26, w, h, 22); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#1d2862'], [1, '#121a4a']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill();
  ctx.strokeStyle = rgba('#8fa2e6', .5); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#26337a'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, 64, [22, 22, 0, 0]); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba('#a9b2d8', .45); ctx.beginPath(); ctx.arc(-w / 2 + 34 + i * 26, -h / 2 + 32, 7, 0, TAU); ctx.fill(); }
  const ta = o.talk ?? 0; const bub = (bx, by, bw, out, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = out ? mixHex('#2a3a7a', GOLD.shade, .4) : '#25306e'; ctx.beginPath(); ctx.roundRect(bx, by + (1 - expoOut(k)) * 20, bw, 58, 16); ctx.fill(); ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(bx + 20, by + 18 + (1 - expoOut(k)) * 20, bw * .6, 8); ctx.fillRect(bx + 20, by + 34 + (1 - expoOut(k)) * 20, bw * .4, 8); ctx.restore(); };
  bub(-w / 2 + 30, -h / 2 + 100, w * .5, false, 1); bub(w / 2 - 30 - w * .55, -h / 2 + 180, w * .55, true, 1); bub(-w / 2 + 30, -h / 2 + 260, w * .45, false, o.bubble ?? 1);
  // the input field: your words go in here (talk pulses it)
  ctx.fillStyle = mixHex('#1b2456', GOLD.shade, .5 * ta); ctx.beginPath(); ctx.roundRect(-w / 2 + 24, h / 2 - 80, w - 48, 54, 27); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .3 + .6 * ta); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = rgba(P.cream, .4 + .4 * ta); ctx.fillRect(-w / 2 + 50, h / 2 - 57, (w - 160) * (.35 + .4 * ta), 8);
  ctx.restore();
}

// ------------------------------------------------------------------ P2.10 the labs (K.labs with one slot left free for a disc that arrives from elsewhere)
export function labs2(ctx, t, o = {}) {
  const L = K.LABS, u = clamp(o.u ?? 1), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, L.gy, 0, H, [[0, '#0e1650'], [1, '#060a24']]); ctx.fillRect(-W, L.gy, W * 3, H);
  ctx.strokeStyle = rgba(INK.sub, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-W, L.gy); ctx.lineTo(W * 2, L.gy); ctx.stroke();
  L.xs.forEach((x, i) => { const st = [.2, .1, 0, .15, .25][i], k = expoOut(span(u, st, st + .6)); if (k <= 0) return; const h = L.hs[i] * k, w = L.w;
    ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#0a1036'], [.6, '#18225c'], [1, '#26337a']]); ctx.fillRect(x - w / 2, L.gy - h, w, h);
    ctx.fillStyle = rgba(CYAN.body, .18); ctx.fillRect(x + w / 2 - 4, L.gy - h, 4, h);
    if (i === o.skip) return;
    const dy = L.gy - L.hs[i] - 70, sw = (o.swaps || []).find((q) => q.i === i), su = sw ? clamp(sw.u) : -1;
    // a swap (R2): first the old disc sinks 120 px and goes dark, THEN a 20 % bigger, brighter one drops in from above with a light burst
    if (su > 0 && su < 1) { const out = sineIO(span(su, 0, .45)), inn = expoOut(span(su, .5, .85)), bu = span(su, .78, 1);
      if (out < 1) K.disc(ctx, x, dy + 120 * out, 34, t, { a: 1 - span(su, .25, .45), bright: .1 });
      if (inn > 0) { K.disc(ctx, x, dy - 260 * (1 - inn), 41, t, { arrive: span(su, .5, .7), bright: 1, think: .8 }); if (bu > 0) { halo(ctx, x, dy, 190 * expoOut(bu), .9 * (1 - bu), CYAN.body, CYAN.core); ctx.strokeStyle = rgba(CYAN.core, .8 * (1 - bu)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, dy, 45 + 110 * expoOut(bu), 0, TAU); ctx.stroke(); } } }
    else K.disc(ctx, x, dy, su >= 1 ? 41 : 34, t, { arrive: span(k, .5, 1), bright: su >= 1 ? 1 : .25, think: .2 + .2 * Math.sin(t * 1.3 + i) });
  });
  ctx.restore();
}

// ------------------------------------------------------------------ small props
// your hand (yellow sleeve, dark glove: no skin), resting at (x, y) pointing right; lift 0..1 raises it away
export function hand(ctx, x, y, s, lift = 0, a = 1) {
  if (a <= 0) return; const k = sineIO(clamp(lift)); ctx.save(); ctx.globalAlpha *= a * (1 - span(lift, .7, 1)); ctx.translate(x - 60 * k * s, y - 160 * k * s); ctx.rotate(-.5 * k); ctx.scale(s, s);
  ctx.fillStyle = rgba('#02041a', .4 * (1 - k)); ctx.beginPath(); ctx.ellipse(10, 34, 80, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, -260, 0, -60, 0, [[0, mixHex(COAT, '#7a4a10', .5)], [1, COAT]]); ctx.beginPath(); ctx.moveTo(-280, -30); ctx.lineTo(-50, -26); ctx.lineTo(-44, 30); ctx.lineTo(-280, 36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1a2150'; ctx.beginPath(); ctx.roundRect(-56, -24, 96, 52, 22); ctx.fill(); ctx.beginPath(); ctx.ellipse(-10, -26, 30, 12, -.4, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba('#6f86d0', .35); ctx.fillRect(-50, -22, 80, 3); ctx.restore();
}
// a cup with steam (the dawn morning)
export function cup(ctx, x, y, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#d9d2bf'; ctx.beginPath(); ctx.moveTo(x - 24, y - 52); ctx.lineTo(x + 24, y - 52); ctx.lineTo(x + 19, y); ctx.lineTo(x - 19, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9d2bf'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x + 28, y - 30, 12, -1.2, 1.2); ctx.stroke();
  ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .35 + i / 3) % 1, k = Math.sin(Math.PI * ph); ctx.strokeStyle = rgba('#eef2ff', .35 * k); ctx.beginPath();
    for (let j = 0; j <= 10; j++) { const yy = y - 60 - ph * 120 - j * 6, xx = x - 10 + i * 10 + 9 * Math.sin(j * .7 + t * 2 + i); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
// a plug-in piece (an add-on: a small cyan block with two prongs), centre (x, y), angle, scale; lit 0..1 turns it gold
export function plug(ctx, x, y, s, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const lit = clamp(o.lit ?? 0), col = mixHex(CYAN.body, GOLD.lit, lit);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  if (lit > 0) halo(ctx, 0, 0, 90, .7 * lit, GOLD.base, GOLD.core); else halo(ctx, 0, 0, 60, .25, CYAN.deep, CYAN.body);
  ctx.fillStyle = col; ctx.fillRect(-48, -11, 14, 8); ctx.fillRect(-48, 3, 14, 8);
  ctx.fillStyle = lin(ctx, 0, -26, 0, 26, [[0, col], [1, mixHex(col, '#0a1036', .45)]]); ctx.beginPath(); ctx.roundRect(-34, -26, 70, 52, 10); ctx.fill();
  ctx.fillStyle = rgba('#0a1036', .45); ctx.fillRect(-14, -6, 28, 12); ctx.restore();
}
// your test box shown small on a laptop screen and the result chips
export function chip(ctx, x, y, kind, u) {
  if (u <= 0) return; const k = back(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = kind === 'x' ? STEEL.shade : kind === 'tick' ? GOLD.base : CYAN.deep; ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 14); ctx.fill();
  if (kind === 'x') { K.strike(ctx, -16, -12, 32, 1, { lw: 6, tilt: .75, col: STEEL.core }); K.strike(ctx, -16, 12, 32, 1, { lw: 6, tilt: -.75, col: STEEL.core }); }
  else if (kind === 'tick') K.Q.tick(ctx, 0, 0, 34, 1, { col: '#2a1c08' });
  ctx.restore();
}

// ------------------------------------------------------------------ the week strip with flips (same look as K.weekStrip; per day: fill, u, flip, to)
// days[i] = { fill: 'box'|'cyan'|'gold'|null, u, to (second fill), flip 0..1 (the tile flips over: fill → to), mark: 'x'|'tick', mu }
export function week(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1), g = w * .025, tw = (w - g * 4) / 5, th = o.h ?? tw * .9; if (a <= 0) return [];
  const rects = K.DAYS.map((_, i) => [x + i * (tw + g), y, tw, th]); ctx.save(); ctx.globalAlpha *= a;
  const cols = { box: [BOX.base, BOX.shade], cyan: [CYAN.body, CYAN.deep], gold: [GOLD.lit, GOLD.shade] };
  rects.forEach(([rx, ry, rw, rh], i) => { const k = expoOut(span(u, i * .1, i * .1 + .5)); if (k <= 0) return; const D = (o.days || [])[i] || {}, fl = clamp(D.flip ?? 0), half = fl < .5, sy = Math.max(.02, Math.abs(Math.cos(Math.PI * fl)));
    const fill = half ? D.fill : (D.to ?? D.fill), fu = half ? clamp(D.u ?? (D.fill ? 1 : 0)) : 1;
    ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(rx + rw / 2, ry + rh / 2 + (1 - k) * 30); ctx.scale(1, sy); ctx.translate(-rx - rw / 2, -ry - rh / 2);
    ctx.fillStyle = '#141d52'; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10); ctx.fill();
    if (fu > 0 && fill) { const c = cols[fill]; ctx.save(); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10); ctx.clip(); ctx.fillStyle = lin(ctx, 0, ry, 0, ry + rh, [[0, c[0]], [1, c[1]]]); ctx.fillRect(rx, ry + rh * (1 - sineIO(fu)), rw, rh); ctx.restore(); if (fill === 'gold') halo(ctx, rx + rw / 2, ry + rh / 2, rw, .35 * fu, GOLD.base, GOLD.lit); if (fill === 'cyan') halo(ctx, rx + rw / 2, ry + rh / 2, rw * .8, .2 * fu, CYAN.deep, CYAN.body); }
    ctx.strokeStyle = rgba(fill === 'gold' && fu > .5 ? GOLD.core : INK.sub, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10); ctx.stroke();
    K.T(ctx, K.DAYS[i], rx + rw / 2, ry + rh * .6, { size: Math.min(40, rw * .27), weight: 600, col: fill && fu > .5 ? (fill === 'box' ? PAPER.lit : '#0a1036') : P.cream, align: 'center', spacing: .12 });
    if (D.mark === 'tick') K.Q.tick(ctx, rx + rw * .8, ry + rh * .2, rw * .2, clamp(D.mu ?? 1)); else if (D.mark === 'x') { const mk = clamp(D.mu ?? 1); K.strike(ctx, rx + rw * .2, ry + rh * .25, rw * .6, mk, { lw: 6, tilt: .5 }); K.strike(ctx, rx + rw * .2, ry + rh * .55, rw * .6, span(mk, .3, 1), { lw: 6, tilt: -.5 }); }
    ctx.restore(); });
  ctx.restore(); return rects;
}

// ------------------------------------------------------------------ P2.26 the law tower (street coordinates, right of the pharmacy block)
export const LAW = { x: 2180, w: 330, top: 150, tile: [2180, 96] };
export function lawTower(ctx, t, o = {}) {
  const gy = K.STREET.gy, { x, w, top } = LAW; ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#0f184c'], [.7, '#1c2766'], [1, '#2a3880']]); ctx.fillRect(x - w / 2, top, w, gy - top);
  ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(x - w / 2, top, w, 3);
  const r = prng(71); for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { const lit = r() < .55; ctx.fillStyle = lit ? rgba(AMBER.lit, .55 + .1 * Math.sin(t + i + j)) : rgba('#0a1036', .8); ctx.fillRect(x - w / 2 + 30 + i * 74, top + 50 + j * 60, 44, 32); }
  ctx.fillStyle = rgba('#c9cfe6', .85); K.T(ctx, 'LAW', x, gy - 26, { size: 30, weight: 600, col: rgba('#c9cfe6', .8), align: 'center', spacing: .4 });
  ctx.fillStyle = '#0d1440'; ctx.fillRect(x - 40, gy - 120, 80, 120);
  K.tueTile(ctx, LAW.tile[0], LAW.tile[1], 120, o.tue ?? 0, { dim: (o.tue ?? 0) <= 0 });
}
// a gold date tile (the MR2 rhyme: same size and place as the law tower's TUE tile); lines = ['EARLY', '2026']
export function dateTile(ctx, x, y, s, lines, u, o = {}) {
  const k = clamp(u); if (k <= 0) return; const h = s * .9; ctx.save(); ctx.globalAlpha *= (o.a ?? 1); ctx.translate(x, y);
  halo(ctx, 0, 0, s * 1.4, .55, GOLD.base, GOLD.core);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-s / 2, -h / 2, s, h, s * .1); ctx.fill(); ctx.strokeStyle = rgba(GOLD.core, .7); ctx.lineWidth = Math.max(1.5, s * .03); ctx.stroke();
  const mix = clamp(o.mix ?? 1);   // 0 = still the TUE tile's text, 1 = the date
  if (mix < 1) K.T(ctx, 'TUE', 0, h * .12, { size: s * .3, weight: 600, col: '#2a1c08', align: 'center', spacing: .14, a: 1 - mix });
  if (mix > 0) { K.T(ctx, lines[0], 0, -h * .06, { size: s * .17, weight: 600, col: '#2a1c08', align: 'center', spacing: .14, a: mix }); K.T(ctx, lines[1], 0, h * .3, { size: s * .3, serif: true, col: '#2a1c08', align: 'center', a: mix }); }
  ctx.restore();
}

// ------------------------------------------------------------------ P2.25 the definition card (an opening)
export function defCard(ctx, x, y, w, rows, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return; const rh = 104, h = 40 + rows.length * rh; ctx.save(); ctx.globalAlpha *= a * clamp(u * 2); ctx.translate(0, (1 - expoOut(u)) * 40);
  ctx.fillStyle = rgba('#02041a', .45); ctx.beginPath(); ctx.roundRect(x + 14, y + 18, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, '#1d2862'], [1, '#141c50']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 2; ctx.stroke();
  rows.forEach((R, i) => { const k = clamp(R.u ?? 0); if (k <= 0) return; const yy = y + 40 + i * rh + rh / 2 - 10;
    ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate((1 - expoOut(k)) * 30, 0);
    if (R.mark === 'x') { K.strike(ctx, x + 40, yy - 14, 34, k, { lw: 6, tilt: .75 }); K.strike(ctx, x + 40, yy + 12, 34, span(k, .3, 1), { lw: 6, tilt: -.75 }); }
    else if (R.mark === 'tick') K.Q.tick(ctx, x + 58, yy, 40, k); else { ctx.strokeStyle = rgba(INK.sub, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + 58, yy, 22, 12, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 36, yy); ctx.lineTo(x + 80, yy); ctx.stroke(); }
    K.T(ctx, R.a, x + 110, yy - 6, { size: 34, weight: 600, col: R.col || P.cream, spacing: .08 }); if (R.b) K.T(ctx, R.b, x + 110, yy + 34, { size: 26, weight: 600, col: R.bcol || INK.sub, spacing: .14 });
    ctx.restore(); });
  ctx.restore();
}

// ------------------------------------------------------------------ P2.32 the shelf of trade shoeboxes and P2.33 the aisle
export const SHELF = { rows: [500, 820], xs: [330, 650, 970, 1290, 1610], trades: [['roof', 'cake', 'tooth', 'van', 'book'], ['book', 'tooth', 'roof', 'cake', 'van']] };
export function shelfBoards(ctx, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; for (const y of SHELF.rows) { ctx.fillStyle = '#1b2558'; ctx.fillRect(80, y, 1760, 18); ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(80, y, 1760, 2); ctx.fillStyle = rgba('#02041a', .35); ctx.fillRect(80, y + 18, 1760, 26); }
  ctx.fillStyle = '#141d4e'; ctx.fillRect(70, 60, 22, 800); ctx.fillRect(1828, 60, 22, 800); ctx.restore(); }
// the aisle: two shelving walls converging to (vx, vy), boxes as trapezoids, dim TUE tiles, a tiny you at the far end
export function aisle(ctx, t, o = {}) {
  const vx = 960, vy = 470, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#060a24'], [.45, '#0c1442'], [1, '#050820']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  halo(ctx, vx, vy - 30, 260, .5, P.blue0, '#9db8ff');
  ctx.fillStyle = lin(ctx, 0, vy, 0, H, [[0, '#0e1548'], [1, '#04061a']]); ctx.beginPath(); ctx.moveTo(vx - 40, vy + 40); ctx.lineTo(vx + 40, vy + 40); ctx.lineTo(W + 300, H + 40); ctx.lineTo(-300, H + 40); ctx.closePath(); ctx.fill();
  for (const sd of [-1, 1]) {
    // the wall of shelves (a quad from the frame edge to the vanishing point)
    const ex = sd < 0 ? -40 : W + 40, nx = vx + sd * 40;
    ctx.fillStyle = lin(ctx, ex, 0, nx, 0, [[0, '#121a4c'], [1, '#0a1036']]); ctx.beginPath(); ctx.moveTo(ex, -60); ctx.lineTo(nx, vy - 120); ctx.lineTo(nx, vy + 40); ctx.lineTo(ex, H + 40); ctx.closePath(); ctx.fill();
    for (let lv = 0; lv < 4; lv++) { const f = (lv + 1) / 5, y0 = lerp(-60, H + 40, f), y1 = lerp(vy - 120, vy + 40, f); ctx.strokeStyle = rgba('#8fa2d8', .22); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, y0); ctx.lineTo(nx, y1); ctx.stroke();
      for (let b = 0; b < 9; b++) { const d0 = b / 9, d1 = (b + .7) / 9, p = (d) => [lerp(ex, nx, 1 - (1 - d) ** 2.2), lerp(y0, y1, 1 - (1 - d) ** 2.2)], s0 = 1 - (1 - d0) ** 2.2, s1 = 1 - (1 - d1) ** 2.2;
        const [x0, yb0] = p(d0), [x1, yb1] = p(d1), h0 = lerp(150, 10, s0), h1 = lerp(150, 10, s1);
        ctx.fillStyle = mixHex(BOX.deep, BOX.shade, .35 + .25 * (1 - s0)); ctx.beginPath(); ctx.moveTo(x0, yb0); ctx.lineTo(x1, yb1); ctx.lineTo(x1, yb1 - h1); ctx.lineTo(x0, yb0 - h0); ctx.closePath(); ctx.fill();
        const tk = .3 + .15 * Math.sin(t * 1.1 + b + lv * 2 + sd); ctx.fillStyle = rgba('#a9b2d8', tk * (1 - s0)); const tx = (x0 + x1) / 2, ty = (yb0 + yb1) / 2 - (h0 + h1) / 2 - 14 * (1 - s0); ctx.fillRect(tx - 10 * (1 - s0), ty - 7 * (1 - s0), 20 * (1 - s0), 14 * (1 - s0)); } }
  }
  K.you(ctx, vx + 4 * Math.sin(t * .4), vy + 36, 46, { t, look: .3 });
  dust(ctx, 23, 30, vx, vy + 60, 600, 300, t, .5, '#9db8ff');
  ctx.restore();
}

// ------------------------------------------------------------------ P2.37 the crowd of customers (tiny people icons) and the beginner who joins
export function crowd(ctx, x, y, cols, rows, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const st = o.step ?? 34, u = clamp(o.u ?? 1);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const k = expoOut(span(u, (i + j) / (cols + rows) * .7, (i + j) / (cols + rows) * .7 + .3)); if (k <= 0) continue; const px = x + i * st, py = y + j * st * 1.1;
    ctx.fillStyle = rgba('#8fa2e6', .55 * k); ctx.beginPath(); ctx.arc(px, py - 9, 6, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(px - 8, py - 1, 16, 14, 6); ctx.fill(); }
  const jn = clamp(o.join ?? 0); if (jn > 0) { const tx = x + cols * st, ty = y, k = sineIO(jn), px = lerp(tx + 220, tx, k), py = ty - Math.sin(Math.PI * k) * 40;
    halo(ctx, px, py, 40, .6, AMBER.base, AMBER.core); ctx.fillStyle = COAT; ctx.beginPath(); ctx.arc(px, py - 9, 6.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(px - 8.5, py - 1, 17, 15, 6); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ R2: the office window in winter (flakes big enough to read at phone size) and the chill (frost)
// winSnow(ctx, t, k): snow falling in the office window (design coords of K.OFFICE.win), k 0..1
export function winSnow(ctx, t, k) {
  if (k <= 0) return; const [wx, wy, ww, wh] = K.OFFICE.win, r = prng(91); ctx.save(); ctx.beginPath(); ctx.rect(wx + 8, wy + 8, ww - 16, wh - 16); ctx.clip(); ctx.fillStyle = '#eef2ff';
  for (let i = 0; i < 70; i++) { const x0 = wx + r() * ww, sp = 26 + r() * 40, ph = r() * 500, y = wy - 20 + ((ph + t * sp) % (wh + 40)), x = x0 + 14 * Math.sin(t * .8 + i), rr = 2 + r() * 3.5;
    ctx.globalAlpha = k * (.45 + .45 * r()); ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); }
  ctx.restore();
  // a soft drift of snow on the sill
  ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#e6ecff'; ctx.beginPath(); ctx.moveTo(wx - 30, wy + wh + 8); for (let i = 0; i <= 12; i++) ctx.lineTo(wx - 30 + i * (ww + 60) / 12, wy + wh + 8 - 6 - 5 * Math.sin(i * 1.7)); ctx.lineTo(wx + ww + 30, wy + wh + 8); ctx.closePath(); ctx.fill(); ctx.restore();
}
// frost(ctx, t, k): white crystal lines growing in from the window frame (the chill), k 0..1
export function frost(ctx, t, k) {
  if (k <= 0) return; const [wx, wy, ww, wh] = K.OFFICE.win, r = prng(97); ctx.save(); ctx.beginPath(); ctx.rect(wx + 8, wy + 8, ww - 16, wh - 16); ctx.clip();
  ctx.fillStyle = rad(ctx, wx + ww / 2, wy + wh / 2, ww * .75, [[0, rgba('#dff6ff', 0)], [.7, rgba('#dff6ff', .1 * k)], [1, rgba('#eefaff', .35 * k)]]); ctx.fillRect(wx, wy, ww, wh);
  ctx.strokeStyle = rgba('#f2fbff', .85); ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const side = i % 4, f = r(), [x0, y0, ang] = side === 0 ? [wx + f * ww, wy + 8, Math.PI / 2] : side === 1 ? [wx + f * ww, wy + wh - 8, -Math.PI / 2] : side === 2 ? [wx + 8, wy + f * wh, 0] : [wx + ww - 8, wy + f * wh, Math.PI];
    const L = (40 + r() * 70) * expoOut(span(k, r() * .3, .7 + r() * .3)), a = ang + (r() - .5) * .9; if (L <= 1) continue; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x0, y0); const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; ctx.lineTo(x1, y1);
    for (const b of [.35, .6, .8]) { const bx = lerp(x0, x1, b), by = lerp(y0, y1, b), bl = L * .3 * (1 - b * .5); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + .7) * bl, by + Math.sin(a + .7) * bl); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a - .7) * bl, by + Math.sin(a - .7) * bl); } ctx.stroke(); }
  ctx.restore();
}
// three small desks (2.72 WHO SEES IT FIRST): a tiny you at each, only one laptop glows cyan. lit = index of the lit desk, a = alpha. Returns laptop centres.
export function threeDesks(ctx, t, o = {}) {
  const a = o.a ?? 1, xs = o.xs || [520, 960, 1400], y = o.y ?? 760, lit = o.lit ?? 2, u = clamp(o.u ?? 1), pts = []; if (a <= 0) return xs.map((x) => [x, y - 70]);
  ctx.save(); ctx.globalAlpha *= a;
  xs.forEach((x, i) => { const k = expoOut(span(u, i * .12, i * .12 + .6)), dy = (1 - k) * 60, gl = i === lit ? clamp(o.glow ?? 1) : 0; pts.push([x + 40, y - 76 + dy]); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2);
    if (gl > 0) halo(ctx, x + 40, y - 80 + dy, 240, .6 * gl, CYAN.deep, CYAN.body);
    K.you(ctx, x - 20, y + 60 + dy, 330, { t: t + i * 1.7, pose: 'desk', view: 'back', look: .1 * Math.sin(t * .5 + i) });
    ctx.fillStyle = lin(ctx, 0, y - 20 + dy, 0, y + 120 + dy, [[0, '#26306e'], [1, '#0e1546']]); ctx.fillRect(x - 190, y - 20 + dy, 380, 200); ctx.fillStyle = rgba('#8fa2d8', .35); ctx.fillRect(x - 190, y - 20 + dy, 380, 3);
    ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.roundRect(x + 2, y - 128 + dy, 92, 62, 6); ctx.fill(); ctx.fillStyle = mixHex('#0c1238', CYAN.body, .85 * gl); ctx.fillRect(x + 8, y - 122 + dy, 80, 50);
    ctx.fillStyle = '#1b2456'; ctx.beginPath(); ctx.moveTo(x - 10, y - 20 + dy); ctx.lineTo(x + 106, y - 20 + dy); ctx.lineTo(x + 94, y - 64 + dy); ctx.lineTo(x + 2, y - 64 + dy); ctx.fill();
    ctx.restore(); });
  ctx.restore(); return pts;
}
