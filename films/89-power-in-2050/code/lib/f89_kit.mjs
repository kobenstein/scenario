// Film 89 kit · "Power in 2050 If We Get AI Right" · the good city 2050 (thumbnail A), the golden orb, the tower of power (thumbnail C),
// the three ropes WORK · TAXES · VOTE, the gate (thumbnail B), the papers with signatures. On lib/f102_kit.mjs (→ f103 → f95 → base_kit →
// f10_editorial) + lib/f102_parts.mjs.
// RULES (as f95): pure functions of t, seeded randomness only, no canvas / pattern object per frame, NEVER setTransform; design space
// 1920×1080; the subtitle band (y > 860) carries no type and no key object. Colour code: gold = the people's power, signatures, the orb's
// shared light · cyan = machines (a calm disc, never a robot) · yellow coat = you / the child / the granddaughter (nobody else) ·
// cream paper + indigo ink = deals, laws, quotes · steel = institutions, statistics, cold light · white domes = the 2050 city.
// NO red, NO pink, NO logos, NO flags, NO faces, NO ladders, NO clock faces.
import fs from 'node:fs';
import { GlobalFonts, Path2D } from '@napi-rs/canvas';
import * as K from './f102_kit.mjs';
import * as Q from './f102_parts.mjs';
import { maskLine, measure } from './f13_kit.mjs';
import { rise } from './f16_kit.mjs';
export * from './f102_kit.mjs';
export { maskLine, measure, rise };
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, du, person, GOLD, CYAN, STEEL, NIGHT, back, view, viewPt, machine } = K;

// ======================================================================= type: the thumbnail title (Anton, as tools/ts3.py of the thumbs)
const ANTON = ['/mnt/project-files/scenario/thumbnails/werkzeug-fonts/Anton-Regular.ttf', '/mnt/attach/project-files/scenario/thumbnails/werkzeug-fonts/Anton-Regular.ttf',
  '/home/user/f89aiforall/tool/Anton-Regular.ttf', new URL('../../verpackung/Anton-Regular.ttf', import.meta.url).pathname].find((f) => { try { return fs.existsSync(f); } catch { return false; } });
export const TITLE_FONT = ANTON && GlobalFonts.registerFromPath(ANTON, 'Anton') ? 'Anton' : null;
export const CREAM89 = '#FFF4D8', GOLD89 = '#F5C451';
// thumbTitle: "2050: AI FOR ALL" centred, cap top y 105, width 1230 (thumbnail A at 1920 px); u rises it, o.sink lowers it out of a clip box
export function thumbTitle(ctx, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 196, x = o.x ?? 960, y = o.y ?? 262, pre = '2050:', rest = ' AI FOR ALL', k = rise(clamp(u));
  ctx.save(); ctx.font = TITLE_FONT ? `${size}px "${TITLE_FONT}"` : `600 ${size * .8}px Inter`;
  const w0 = ctx.measureText(pre).width, w1 = ctx.measureText(rest).width, sx = Math.min(1.25, (o.w ?? 1230) / (w0 + w1));
  ctx.beginPath(); ctx.rect(0, y - size * 1.05, W, size * 1.3); ctx.clip();
  ctx.translate(x - (w0 + w1) * sx / 2, y + (1 - k) * size * 1.1); ctx.scale(sx, 1);
  for (const pass of [0, 1]) {
    if (pass === 0) { ctx.shadowColor = rgba('#ffc45a', .55); ctx.shadowBlur = 30; } else { ctx.shadowColor = rgba('#080a28', .7); ctx.shadowBlur = 0; }
    ctx.fillStyle = GOLD89; ctx.fillText(pre, 0, 0); ctx.fillStyle = CREAM89; ctx.fillText(rest, w0, 0);
  }
  ctx.restore();
}

// ======================================================================= sky + orb
export function sky89(ctx, t, o = {}) {
  const dawn = o.dawn ?? 0, cold = o.cold ?? 0;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex('#060a26', '#0b0f22', cold)], [.45, mixHex(mixHex('#0b1652', '#1a2266', dawn), '#141a3a', cold)], [.72, mixHex(mixHex('#1a2b7c', '#5a4a8a', dawn), '#252b4c', cold)], [1, mixHex(mixHex('#24389a', '#d9a35a', dawn * .8), '#30364e', cold)]]);
  ctx.fillRect(-W, -H, W * 3, H * 3);
  if ((o.stars ?? 1) > 0) view(ctx, o.cam || {}, .08, () => stars(ctx, o.seed ?? 89, o.n ?? 120, t, [-200, -80, W + 400, H * .62], (o.stars ?? 1) * (1 - .6 * dawn)));
}
// the golden orb (A.I. for all): o { lit 0..1, cold 0..1 (toward steel: the danger), rings 0..1, ringR (×r), tilt, beam (y of the ground: a light
// column down), rays [[x, y], …] + rayU (thin rays to points), nodes }
export function orb(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; const lit = o.lit ?? 1, cold = o.cold ?? 0;
  const core = mixHex(GOLD.core, STEEL.core, cold), body = mixHex('#ffd46a', STEEL.lit, cold), edge = mixHex('#d99a2e', STEEL.shade, cold);
  ctx.save(); ctx.globalAlpha *= a;
  // halo
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, x, y, r * 4.2, [[0, rgba(body, .34 * lit)], [.35, rgba(edge, .12 * lit)], [1, rgba(edge, 0)]]); ctx.fillRect(x - r * 4.3, y - r * 4.3, r * 8.6, r * 8.6);
  if (o.beam) { const yb = o.beam, bw = r * .62; ctx.fillStyle = lin(ctx, 0, y, 0, yb, [[0, rgba(body, .42 * lit)], [1, rgba(body, .08 * lit)]]); ctx.beginPath(); ctx.moveTo(x - bw * .55, y); ctx.lineTo(x + bw * .55, y); ctx.lineTo(x + bw, yb); ctx.lineTo(x - bw, yb); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // rays to points (A.I. for all): thin gold lines that draw from the orb down to each point
  if (o.rays && (o.rayU ?? 0) > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const n = o.rays.length;
    o.rays.forEach(([px, py], i) => { const k = expoOut(clamp(o.rayU * 1.6 - i / n * .6)); if (k <= 0) return; const ex = lerp(x, px, k), ey = lerp(y, py, k);
      ctx.strokeStyle = lin(ctx, x, y, ex, ey, [[0, rgba(GOLD.core, .5 * lit)], [1, rgba(GOLD.lit, .18 * lit)]]); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
      if (k > .98) { ctx.fillStyle = rad(ctx, px, py, 26, [[0, rgba(GOLD.core, .55 * lit)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(px - 26, py - 26, 52, 52); } });
    ctx.restore();
  }
  // the sphere (a stippled gold ball, lit from the upper left)
  ctx.fillStyle = rad(ctx, x - r * .32, y - r * .36, r * 1.25, [[0, core], [.45, body], [1, edge]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  const rr = prng(31); ctx.fillStyle = rgba(core, .22 * lit);
  for (let i = 0; i < 140; i++) { const q = rr() * 6.283, d = Math.sqrt(rr()) * r * .96, s = 1.2 + rr() * 2.2; ctx.fillRect(x + Math.cos(q + t * .03) * d, y + Math.sin(q + t * .03) * d * .98, s, s); }
  ctx.strokeStyle = rgba(core, .5 * lit); ctx.lineWidth = Math.max(1.5, r * .02); ctx.beginPath(); ctx.arc(x, y, r * .985, 3.6, 5.2); ctx.stroke();
  // the rings (the machine): two thin cyan-white ellipses, small nodes riding them
  const ru = o.rings ?? 1;
  if (ru > 0) {
    const R1 = r * (o.ringR ?? 1.62), tilt = o.tilt ?? -.28;
    const RY = o.ry || [.34, .22]; for (const [k, R0, ry, sp, ph] of [[0, R1, RY[0], .11, 0], [1, R1 * 1.18, RY[1], -.07, 2]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(tilt + k * .5 + drift(t, .02, k));
      const col = mixHex(CYAN.core, GOLD.core, .35);
      ctx.strokeStyle = rgba(col, .55 * ru); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 0, R0, R0 * ry, 0, 0, Math.PI * 2 * sineIO(clamp(ru * 1.2))); ctx.stroke();
      for (let j = 0; j < 3; j++) { const q = t * sp * 6.283 + ph + j * 2.094, px = Math.cos(q) * R0, py = Math.sin(q) * R0 * ry; if (ru < .9) continue;
        ctx.fillStyle = rgba(CYAN.core, .9 * ru); ctx.beginPath(); ctx.arc(px, py, 3.2 + (k ? 0 : 1.2), 0, 7); ctx.fill();
        ctx.fillStyle = rgba(CYAN.body, .25 * ru); ctx.beginPath(); ctx.arc(px, py, 10, 0, 7); ctx.fill(); }
      ctx.restore();
    }
  }
  ctx.restore();
}

// ======================================================================= the white domed city
export const WHITE = { lit: '#eef0fb', base: '#d4d8ef', shade: '#9da6d2', deep: '#5d6aa8', win: '#ffd27a', winCore: '#fff1c4' };
export function cypress(ctx, x, yb, h, o = {}) {
  const w = o.w ?? h * .16, col = o.col || '#0b1640', sway = drift(o.t ?? 0, .02, x * .01);
  ctx.save(); ctx.translate(x, yb); ctx.rotate(sway);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -h); ctx.bezierCurveTo(w * .7, -h * .72, w * .62, -h * .18, w * .1, 0); ctx.lineTo(-w * .1, 0); ctx.bezierCurveTo(-w * .62, -h * .18, -w * .7, -h * .72, 0, -h); ctx.fill();
  if (o.rim) { ctx.strokeStyle = rgba(o.rim, .35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -h); ctx.bezierCurveTo(-w * .7, -h * .72, -w * .62, -h * .18, -w * .1, 0); ctx.stroke(); }
  ctx.restore();
}
// one white building: body w×h on the baseline, a dome (o.dome 0..1 of w) or flat roof, arched windows lit warm (o.lit 0..1)
export function domeHouse(ctx, x, yb, w, h, t, o = {}) {
  const C = o.col || WHITE, lit = o.lit ?? 1, side = o.side ?? -1, r = prng(o.seed ?? Math.round(x * 7 + w));
  const body = lin(ctx, x - w / 2, 0, x + w / 2, 0, side < 0 ? [[0, C.lit], [.62, C.base], [1, C.shade]] : [[0, C.shade], [.38, C.base], [1, C.lit]]);
  ctx.fillStyle = body; ctx.beginPath(); ctx.rect(x - w / 2, yb - h, w, h); ctx.fill();
  if (o.dome) { const dr = w * o.dome * .5; ctx.fillStyle = lin(ctx, x - dr, 0, x + dr, 0, [[0, C.lit], [.55, C.base], [1, C.shade]]); ctx.beginPath(); ctx.ellipse(x, yb - h, dr, dr * (o.domeH ?? .9), 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = C.shade; ctx.fillRect(x - dr * 1.04, yb - h - 3, dr * 2.08, 6); if (o.spire) { ctx.fillStyle = C.base; ctx.fillRect(x - 2, yb - h - dr * (o.domeH ?? .9) - 18, 4, 20); } }
  else { ctx.fillStyle = C.shade; ctx.fillRect(x - w / 2 - 4, yb - h - 4, w + 8, 7); }
  // windows: rows of arches
  const rows = o.rows ?? Math.max(1, Math.floor(h / 70)), cols = o.cols ?? Math.max(1, Math.floor(w / 56)), ww = Math.min(26, w / cols * .42), wh = ww * 1.7;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const cx = x - w / 2 + (j + .5) * w / cols, cy = yb - h + (i + .5) * h / rows + wh * .1, on = r() < (o.on ?? .72);
    const flick = on ? lit * (.82 + .18 * Math.sin(t * (.3 + r() * .5) + i * 3 + j)) : 0;
    ctx.fillStyle = on ? mixHex(C.deep, C.win, flick) : rgba(C.deep, .55);
    ctx.beginPath(); ctx.moveTo(cx - ww / 2, cy + wh / 2); ctx.lineTo(cx - ww / 2, cy - wh / 2 + ww / 2); ctx.arc(cx, cy - wh / 2 + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(cx + ww / 2, cy + wh / 2); ctx.closePath(); ctx.fill();
    if (on && flick > .5 && o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, cy, ww * 1.8, [[0, rgba(C.win, .25 * flick)], [1, rgba(C.win, 0)]]); ctx.fillRect(cx - ww * 2, cy - ww * 2, ww * 4, ww * 4); ctx.restore(); }
  }
  if (o.door) { const dw = Math.min(46, w * .24), dh = dw * 1.6, u = o.door; ctx.fillStyle = mixHex(C.deep, C.win, .9 * lit); ctx.beginPath(); ctx.moveTo(x - dw / 2, yb); ctx.lineTo(x - dw / 2, yb - dh + dw / 2); ctx.arc(x, yb - dh + dw / 2, dw / 2, Math.PI, 0); ctx.lineTo(x + dw / 2, yb); ctx.closePath(); ctx.fill();
    if (u < 1) { ctx.fillStyle = mixHex(C.shade, C.deep, .3); ctx.fillRect(x - dw / 2 + 2, yb - dh + dw / 2, (dw - 4) * (1 - u), dh - dw / 2); } }
}
// a row of buildings along a baseline: seeded mix of domes, towers, arcades. o { x0, x1, yb, hMin, hMax, col, lit, seed, cyp (cypress share), gap }
export function cityRow(ctx, t, o = {}) {
  const r = prng(o.seed ?? 7), yb = o.yb ?? 640; let x = o.x0 ?? -200; const x1 = o.x1 ?? W + 200, out = [];
  while (x < x1) {
    const w = lerp(o.wMin ?? 90, o.wMax ?? 210, r()), h = lerp(o.hMin ?? 60, o.hMax ?? 180, r()), kind = r();
    const kp = o.keep, inKeep = kp && x + w > kp[0] && x < kp[1];
    if (inKeep) { r(); r(); r(); r(); x += w + (o.gap ?? 8); continue; }
    if (r() < (o.cyp ?? .3)) { const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) cypress(ctx, x + i * w * .14, yb + 2, h * lerp(.9, 1.5, r()), { t, col: o.cypCol, rim: o.rim }); x += n * w * .14 + 6; }
    if (kind < .38) domeHouse(ctx, x + w / 2, yb, w, h, t, { dome: .62 + r() * .3, col: o.col, lit: o.lit, seed: Math.floor(r() * 1e6), spire: r() < .3, on: o.on });
    else if (kind < .52) domeHouse(ctx, x + w * .25, yb, w * .5, h * 1.9, t, { dome: .9, domeH: .7, col: o.col, lit: o.lit, seed: Math.floor(r() * 1e6), spire: true, on: o.on });
    else domeHouse(ctx, x + w / 2, yb, w, h * .8, t, { col: o.col, lit: o.lit, seed: Math.floor(r() * 1e6), on: o.on });
    out.push([x + w / 2, yb - h]); x += w + (o.gap ?? 8) + r() * 18;
  }
  return out;
}

// ======================================================================= the crowd (thumbnail A: big figures from behind, hands up)
// crowdBack(ctx, t, o): o { y (feet line, below the frame), n, h, x0, x1, lift 0..1 (hands up), seed, rim (rim colour), child { x, h, lift } }
// figures raise their arms one after another (lift), sway a little; returns the hand points (for rays)
export function crowdBack(ctx, t, o = {}) {
  const r = prng(o.seed ?? 21), n = o.n ?? 13, x0 = o.x0 ?? -60, x1 = o.x1 ?? W + 60, hands = [], lift = o.lift ?? 1, rim = o.rim || GOLD.lit;
  const figs = [];
  for (let i = 0; i < n; i++) { const xx = lerp(x0, x1, (i + .5) / n) + (r() - .5) * (x1 - x0) / n * .6, hh = (o.h ?? 520) * (.82 + r() * .3), yy = (o.y ?? 1290) + (r() - .5) * 60, ph = r() * 6, up = r() < (o.share ?? .75), lag = r() * .5; figs.push({ xx, hh, yy, ph, up, lag, i }); }
  figs.sort((a, b) => a.yy - b.yy);
  for (const f of figs) {
    const k = f.up ? sineIO(clamp(lift * 1.5 - f.lag)) : 0, sway = .05 * Math.sin(t * .8 + f.ph);
    const armR = [lerp(.25, 2.78 + sway, k), lerp(.12, 3.02 + sway, k)], armL = [lerp(-.25, -2.7 - sway * .6, k * (f.i % 3 ? 1 : .0)), lerp(-.12, -2.98, k * (f.i % 3 ? 1 : 0))];
    const hd = person(ctx, f.xx + drift(t, 3, f.ph), f.yy, f.hh, { armR, armL, dir: f.i % 2 ? 1 : -1, back: 1, look: .9, rim, light: 1, long: f.i % 3 === 0 });
    if (k > .6 && hd) hands.push(hd.R);
  }
  if (o.child) { const c = o.child, k = sineIO(clamp((c.lift ?? lift) * 1.4)); const hd = du(ctx, c.x, c.y ?? (o.y ?? 1290) - 120, c.h ?? 330, { armR: [lerp(.25, 2.85, k), lerp(.1, 3.05, k)], armL: [lerp(-.25, -2.85, k), lerp(-.1, -3.05, k)], back: .9, look: .95, hood: false, light: 1 }); if (hd) hands.push(hd.R, hd.L); }
  return hands;
}

// ======================================================================= the tower of power (thumbnail C)
// tower(ctx, x, yb, h, t, o): a tall tapered golden tower; o { w (base width), cold 0..1, lit 0..1, sway (rad), owners 0..1 (figures on top),
//   beam 0..1 (light up from the top), turn 0..1 (the owners turn away) }. Returns { top: [x, y], attach: (k) → point on the shaft at height k }
export function tower(ctx, x, yb, h, t, o = {}) {
  const w = o.w ?? 150, cold = o.cold ?? 0, lit = o.lit ?? 1, sw = o.sway ?? 0, top = .42;
  const body = mixHex('#f2c766', STEEL.base, cold), core = mixHex(GOLD.core, STEEL.core, cold), sh = mixHex('#8c5a22', STEEL.deep, cold);
  ctx.save(); ctx.translate(x, yb); ctx.rotate(sw);
  // glow behind
  { const gr = h * .62; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, -h * .45, gr, [[0, rgba(body, .2 * lit)], [.5, rgba(body, .07 * lit)], [1, rgba(body, 0)]]); ctx.fillRect(-gr, -h * .45 - gr, gr * 2, gr * 2); ctx.restore(); }
  if ((o.beam ?? 1) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -h - 900, 0, -h, [[0, rgba(body, 0)], [1, rgba(body, .22 * lit * (o.beam ?? 1))]]); ctx.beginPath(); ctx.moveTo(-w * top * .3, -h); ctx.lineTo(w * top * .3, -h); ctx.lineTo(w * .9, -h - 900); ctx.lineTo(-w * .9, -h - 900); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // shaft: lit core stripe, shaded sides
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, sh], [.32, body], [.5, core], [.68, body], [1, sh]]);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * top / 2, -h); ctx.lineTo(w * top / 2, -h); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill();
  // a few bands and a tall arched door
  ctx.strokeStyle = rgba(sh, .5); ctx.lineWidth = 2; for (const k of [.22, .47, .72]) { const ww = lerp(w, w * top, k) / 2; ctx.beginPath(); ctx.moveTo(-ww, -h * k); ctx.lineTo(ww, -h * k); ctx.stroke(); }
  const dw = w * .3; ctx.fillStyle = mixHex(sh, '#3a2410', .4 + .4 * cold); ctx.beginPath(); ctx.moveTo(-dw / 2, 0); ctx.lineTo(-dw / 2, -h * .12); ctx.arc(0, -h * .12, dw / 2, Math.PI, 0); ctx.lineTo(dw / 2, 0); ctx.closePath(); ctx.fill();
  // the top platform with the owners
  const pw = w * top * 1.5; ctx.fillStyle = mixHex(body, sh, .3); ctx.fillRect(-pw / 2, -h - 8, pw, 10);
  const ow = o.owners ?? 1; if (ow > 0) { const fh = o.fh ?? Math.max(26, w * .36); for (let i = 0; i < 3; i++) { const fx = (i - 1) * pw * .3, turn = o.turn ?? 0; ctx.save(); ctx.globalAlpha *= clamp(ow * 3 - i * .6); person(ctx, fx, -h - 8, fh * (i === 1 ? 1.08 : .96), { dir: (i - 1 || 1) * (turn > .5 ? 1 : -1), look: turn > .5 ? -.2 : .45, rim: core, light: 1, long: i === 1, lean: o.lean ? o.lean * (i === 1 ? 1 : .6) : 0 }); ctx.restore(); } }
  ctx.restore();
  const rot = (px, py) => [x + px * Math.cos(sw) - py * Math.sin(sw), yb + px * Math.sin(sw) + py * Math.cos(sw)];
  return { top: rot(0, -h), attach: (k, side = 0) => rot(side * lerp(w, w * top, k) / 2, -h * k) };
}

// ======================================================================= ropes (WORK · TAXES · VOTE)
// rope(ctx, a, b, t, o): a = top anchor, b = ground end; o { sag (px at the middle), u (drawn from a to b), lit 0..1, fray 0..1 at o.at (0..1 along),
//   slack 0..1 (extra sag), label, tagU, tagAt (0..1), col, w, snap 0..1 (the frayed part parts) }. Returns { pt: (k) → point }
export function rope(ctx, a, b, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null;
  const sag = (o.sag ?? 40) + (o.slack ?? 0) * 260, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag + drift(t, 2.5, a[0] * .01) * (1 + (o.slack ?? 0) * 3);
  const pt = (k) => { const q = 1 - k; return [q * q * a[0] + 2 * q * k * mx + k * k * b[0], q * q * a[1] + 2 * q * k * my + k * k * b[1]]; };
  const col = o.col || GOLD, lw = o.w ?? 7, lit = o.lit ?? 0, fray = clamp(o.fray ?? 0), at = o.at ?? .55, snap = clamp(o.snap ?? 0);
  const N = 60, seg = (k0, k1, off, wid, c) => { ctx.strokeStyle = c; ctx.lineWidth = wid; ctx.beginPath(); for (let i = 0; i <= N; i++) { const k = lerp(k0, k1, i / N); if (k > u) break; const p = pt(k), d = off(k); ctx[i ? 'lineTo' : 'moveTo'](p[0] + d[0], p[1] + d[1]); } ctx.stroke(); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = rgba(col.lit, .9); ctx.shadowBlur = 18 * lit; seg(0, 1, () => [0, 0], lw * 1.6, rgba(col.lit, .35 * lit)); ctx.restore(); }
  const none = () => [0, 0];
  if (fray <= 0) { seg(0, 1, none, lw, mixHex(col.shade, col.lit, .35 + .4 * lit)); seg(0, 1, (k) => [0, -lw * .18], lw * .38, rgba(col.core ?? col.lit, .55)); }
  else {
    const f0 = at - .09 * (.4 + fray), f1 = at + .09 * (.4 + fray);
    seg(0, f0, none, lw, mixHex(col.shade, col.lit, .35 + .4 * lit)); if (snap < 1) seg(f1, 1, none, lw, mixHex(col.shade, col.lit, .35 + .4 * lit));
    // three strands spread around the fray point; 'snap' pulls two of them apart
    for (let s = 0; s < 3; s++) { const sp = (s - 1) * lw * 1.6 * fray, cut = s < 2 ? snap : 0;
      seg(f0, f1 - (f1 - f0) * .5 * cut, (k) => { const m = Math.sin(Math.PI * span(k, f0, f1)); return [0, sp * m + drift(t * 2, 1.2 * fray, s * 3)]; }, lw * .34, mixHex(col.shade, col.lit, .6));
      if (cut > 0) seg(f1 - (f1 - f0) * .4 * (1 - cut), f1, (k) => [0, sp * Math.sin(Math.PI * span(k, f0, f1)) + cut * 14], lw * .34, mixHex(col.shade, col.lit, .6)); }
    // loose fibres
    const r = prng(17); for (let i = 0; i < 9; i++) { const k = lerp(f0, f1, r()), p = pt(k), len = (6 + r() * 16) * fray, q = r() * 6.28 + Math.sin(t * 1.3 + i) * .3; ctx.strokeStyle = rgba(col.lit, .7); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(q) * len, p[1] + Math.sin(q) * len); ctx.stroke(); }
  }
  if (o.label && (o.tagU ?? 1) > 0) ropeTag(ctx, pt(o.tagAt ?? .62), o.label, o.tagU ?? 1, t, { lit, col: o.tagCol, size: o.tagSize });
  ctx.restore();
  return { pt, mid: [mx, my] };
}
// a cream tag hanging from a point of the rope (string + card with caps text)
export function ropeTag(ctx, p, s, u, t, o = {}) {
  if (u <= 0) return; const k = back(clamp(u * 1.3)), size = o.size ?? 26, w = capsW(s, size, .18) + 36, h = size * 1.9, swing = .06 * Math.sin(t * 1.1 + p[0] * .01) + (1 - clamp(u * 2)) * .4;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(swing); ctx.scale(k, k); ctx.globalAlpha *= clamp(u * 3);
  ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 22); ctx.stroke();
  if (o.lit) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, 22 + h / 2, w, [[0, rgba(GOLD.lit, .25 * o.lit)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(-w, 22 - h / 2, w * 2, h * 2); ctx.restore(); }
  ctx.fillStyle = lin(ctx, -w / 2, 22, w / 2, 22 + h, [[0, '#fbf5e4'], [1, '#e6dbbd']]); ctx.beginPath(); ctx.roundRect(-w / 2, 22, w, h, 6); ctx.fill();
  ctx.fillStyle = '#c9b98f'; ctx.beginPath(); ctx.arc(0, 30, 3.5, 0, 7); ctx.fill();
  T(ctx, s, 0, 22 + h * .66, { size, weight: 600, col: o.col || '#1b2a66', align: 'center', spacing: .18 });
  ctx.restore();
}
// people holding the ground end of a rope: n small figures along the rope's last stretch (rope pt k from kk0 to 1), reaching up toward it
export function holders(ctx, t, rp, o = {}) {
  if (!rp) return; const n = o.n ?? 5, h = o.h ?? 78, let_ = o.let ?? 0, r = prng(o.seed ?? 3);
  for (let i = 0; i < n; i++) {
    const k = lerp(o.k0 ?? .78, o.k1 ?? .99, n === 1 ? .5 : i / (n - 1)), p = rp.pt(k), gone = clamp(let_ * n - (n - 1 - i));
    const hh = h * (.9 + r() * .18), x = p[0] + (r() - .5) * 8, y = (o.floor ?? p[1] + hh * .78), pull = .5 + .5 * Math.sin(t * 1.2 + i);
    const armUp = 2.4 - gone * 2.1;
    ctx.save(); ctx.globalAlpha *= 1 - gone * .45;
    person(ctx, x + gone * 26 * (i % 2 ? 1 : -1), y, hh, { armR: [armUp, armUp + .25], armL: [-armUp + .2, -armUp + .4], dir: o.dir ?? -1, lean: (o.lean ?? .1) * (1 - gone) + .02 * pull, look: .4, rim: o.rim || GOLD.lit, back: .6 });
    ctx.restore();
  }
}
// a cyan machine anchor (a squat block with the calm disc) at p, it rolls in from the side (u)
export function anchorMachine(ctx, p, t, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), x = p[0] + (1 - e) * (o.from ?? 260), y = p[1], s = o.s ?? 1;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  ctx.fillStyle = lin(ctx, 0, y - 40 * s, 0, y + 50 * s, [[0, '#1f3d78'], [1, '#0c1a44']]); ctx.beginPath(); ctx.roundRect(x - 52 * s, y - 10 * s, 104 * s, 60 * s, 10 * s); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 2; ctx.stroke();
  machine(ctx, x, y - 10 * s, 22 * s, t, { pupil: false, think: .3 });
  ctx.restore();
}

// ======================================================================= the fuse (the deadline): a spark burning along a polyline
export function fuse(ctx, pts, u, t, o = {}) {
  if (!pts || pts.length < 2) return; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  const at = (d) => { let acc = 0; for (let i = 0; i < L.length; i++) { if (acc + L[i] >= d) { const k = (d - acc) / L[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } acc += L[i]; } return pts[pts.length - 1]; };
  const burnt = clamp(u) * tot;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = o.w ?? 3; ctx.setLineDash([10, 6]); ctx.beginPath(); let p = at(burnt); ctx.moveTo(...p); for (let d = burnt; d <= tot; d += 12) ctx.lineTo(...at(d)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = rgba(STEEL.shade, .5); ctx.lineWidth = (o.w ?? 3) * .8; ctx.beginPath(); ctx.moveTo(...pts[0]); for (let d = 0; d <= burnt; d += 12) ctx.lineTo(...at(d)); ctx.stroke();
  if (u > 0 && u < 1) { p = at(burnt); ctx.globalCompositeOperation = 'lighter'; const fl = 1 + .25 * Math.sin(t * 31) + .15 * Math.sin(t * 17);
    ctx.fillStyle = rad(ctx, p[0], p[1], 40 * fl, [[0, rgba(GOLD.core, .95)], [.3, rgba(GOLD.lit, .5)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(p[0] - 44, p[1] - 44, 88, 88);
    const r = prng(Math.floor(t * 20)); for (let i = 0; i < 6; i++) { const q = r() * 6.28, d = 8 + r() * 22; ctx.fillStyle = rgba(GOLD.core, .8); ctx.fillRect(p[0] + Math.cos(q) * d, p[1] + Math.sin(q) * d - 4, 2.4, 2.4); } }
  ctx.restore();
  return at(burnt);
}

// ======================================================================= the gate (thumbnail B)
// gate89(ctx, cx, yb, w, h, t, o): two square stone pillars and two barred wings; o { open 0..1, glow 0..1 (light beyond), shadow 0..1 }
export function gate89(ctx, cx, yb, w, h, t, o = {}) {
  const open = clamp(o.open ?? 0), pw = w * .14, gw = (w - pw * 2) / 2, stone = o.stone || '#1a2560', stoneLit = '#34438a';
  if ((o.glow ?? 1) > 0) { const gr = w * .7, gy = yb - h * .35; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, gy, gr, [[0, rgba(GOLD.lit, .45 * (o.glow ?? 1))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(cx - gr, gy - gr, gr * 2, gr * 2); ctx.restore(); }
  for (const sd of [-1, 1]) {
    const px = cx + sd * (w / 2 - pw / 2);
    ctx.fillStyle = lin(ctx, px - pw / 2, 0, px + pw / 2, 0, sd < 0 ? [[0, stone], [1, stoneLit]] : [[0, stoneLit], [1, stone]]); ctx.fillRect(px - pw / 2, yb - h * 1.08, pw, h * 1.08);
    ctx.fillStyle = stoneLit; ctx.fillRect(px - pw * .62, yb - h * 1.12, pw * 1.24, h * .06);
    // the wing hinged at the pillar's inner edge, swinging inward (foreshortened with open)
    const hx = cx + sd * (w / 2 - pw), ww = gw * Math.cos(open * 1.35) * (1 - open * .1);
    ctx.save(); ctx.strokeStyle = '#121a44'; ctx.fillStyle = '#121a44'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(hx, yb - h * .04); ctx.lineTo(hx - sd * ww, yb - h * .04); ctx.moveTo(hx, yb - h * .9); ctx.lineTo(hx - sd * ww, yb - h * .9); ctx.moveTo(hx, yb - h * .5); ctx.lineTo(hx - sd * ww, yb - h * .5); ctx.stroke();
    ctx.lineWidth = 5; const nb = 6; for (let i = 0; i <= nb; i++) { const bx = hx - sd * ww * i / nb; ctx.beginPath(); ctx.moveTo(bx, yb - h * .02); ctx.lineTo(bx, yb - h * .95); ctx.stroke(); }
    ctx.restore();
  }
  if ((o.shadow ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.shadow * .5; ctx.fillStyle = '#05081c'; for (let i = 0; i < 12; i++) { const bx = cx - w / 2 + pw + i * (w - 2 * pw) / 11; ctx.beginPath(); ctx.moveTo(bx - 3, yb); ctx.lineTo(bx + 3, yb); ctx.lineTo(bx + 40 + (bx - cx) * .9, yb + 320); ctx.lineTo(bx + 26 + (bx - cx) * .9, yb + 320); ctx.closePath(); ctx.fill(); } ctx.restore(); }
}

// ======================================================================= marks, tags, cards
// a gold question mark of light
export function qmark(ctx, x, y, s, u, t) { if (u <= 0) return; const k = back(clamp(u * 1.2)); ctx.save(); ctx.translate(x, y + drift(t, 4, 2)); ctx.scale(k, k); ctx.globalAlpha *= clamp(u * 3); halo(ctx, 0, 0, s * 1.1, .5, GOLD.base, GOLD.core); ctx.shadowColor = rgba('#ffc45a', .9); ctx.shadowBlur = 34; T(ctx, '?', 0, s * .36, { size: s, serif: true, col: GOLD89, align: 'center' }); ctx.restore(); }
// a caps tag on a dark chip, optionally struck through (cross 0..1)
export function chip(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 30, w = capsW(s, size, .18) + 44, h = size * 1.9, k = back(clamp(u * 1.3));
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.fillStyle = rgba(o.bg || '#0d1748', .88); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(o.edge || GOLD.lit, .75); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, s, 0, size * .36, { size, weight: 600, col: o.col || P.cream, align: 'center', spacing: .18 });
  ctx.restore();
  if ((o.cross ?? 0) > 0) Q.strike(ctx, x - w / 2 - 8, y + 4, x + w / 2 + 8, y - 4, o.cross, { lw: 6 });
}
// a ballot card with a box and a tick
export function ballot(ctx, x, y, s, u, t, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.translate(x, y + (1 - e) * 40); ctx.rotate((o.rot ?? -.06) + drift(t, .02, x)); ctx.globalAlpha *= clamp(u * 3);
  const w = 120 * s, h = 80 * s; ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#fbf5e4'], [1, '#e2d6b6']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6 * s); ctx.fill();
  ctx.strokeStyle = '#1b2a66'; ctx.lineWidth = 2.5 * s; ctx.strokeRect(-w * .38, -h * .18, h * .36, h * .36); for (let i = 0; i < 2; i++) { ctx.fillStyle = rgba('#6a78a8', .5); ctx.fillRect(-w * .02, -h * .14 + i * h * .2, w * .38, 4 * s); }
  if ((o.tick ?? 1) > 0) Q.tick(ctx, -w * .38 + h * .18, 0, h * .42, o.tick ?? 1, { col: '#1b2a66' });
  ctx.restore();
}
// a pale classical state building (pillars, pediment); o { lit 0..1 (gold light inside), door 0..1, cold 0..1, label }
export function stateHouse(ctx, x, yb, w, t, o = {}) {
  const h = w * .62, lit = o.lit ?? 0, C = STEEL, door = o.door ?? 0;
  ctx.save();
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, yb - h * .45, w * .9, [[0, rgba(GOLD.lit, .35 * lit)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x - w, yb - h * 1.6, w * 2, h * 1.8); ctx.restore(); }
  ctx.fillStyle = mixHex(C.shade, C.lit, .5); ctx.fillRect(x - w / 2, yb - h * .12, w, h * .12); ctx.fillRect(x - w * .46, yb - h * .2, w * .92, h * .08);
  ctx.fillStyle = mixHex(C.deep, GOLD.shade, lit * .6); ctx.fillRect(x - w * .42, yb - h * .78, w * .84, h * .58);
  if (lit > 0) { ctx.fillStyle = rgba(GOLD.lit, .55 * lit); ctx.fillRect(x - w * .42, yb - h * .78, w * .84, h * .58); }
  const n = 6; for (let i = 0; i < n; i++) { const px = x - w * .4 + (i + .5) * w * .8 / n; ctx.fillStyle = lin(ctx, px - w * .03, 0, px + w * .03, 0, [[0, C.shade], [.5, C.lit], [1, C.shade]]); ctx.fillRect(px - w * .028, yb - h * .78, w * .056, h * .58); }
  ctx.fillStyle = mixHex(C.shade, C.lit, .55); ctx.fillRect(x - w * .48, yb - h * .86, w * .96, h * .08);
  ctx.beginPath(); ctx.moveTo(x - w * .5, yb - h * .86); ctx.lineTo(x, yb - h * 1.12); ctx.lineTo(x + w * .5, yb - h * .86); ctx.closePath(); ctx.fillStyle = mixHex(C.shade, C.lit, .4); ctx.fill();
  if (door > 0) { ctx.fillStyle = rgba(GOLD.core, .8 * door); ctx.fillRect(x - w * .05, yb - h * .2 - h * .3 * door, w * .1, h * .3 * door); }
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, yb + 40, o.labelU ?? 1, { size: 20, col: INK89.sub, align: 'center' });
  return { door: [x, yb - h * .3], roof: [x, yb - h * 1.12] };
}
export const INK89 = { sub: '#a9b2d8', faint: rgba('#a9b2d8', .5) };
// a cursive signature (gold or ink) drawn with u over width w, baseline (x, y)
export function signature(ctx, x, y, w, u, o = {}) {
  if (u <= 0) return; const n = 80, r = prng(o.seed ?? 9), loops = [];
  for (let i = 0; i < 5; i++) loops.push([r() * .6 + .4, r() * .8 + .5]);
  ctx.save(); ctx.strokeStyle = o.col || '#1b2a66'; ctx.lineWidth = o.lw ?? 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.glow) { ctx.shadowColor = rgba(GOLD.lit, .8); ctx.shadowBlur = 12; }
  ctx.beginPath(); for (let i = 0; i <= n * clamp(u); i++) { const k = i / n, seg = Math.min(4, Math.floor(k * 5)), [a1, a2] = loops[seg], ph = k * 5 * Math.PI * 2;
    const xx = x + k * w + Math.cos(ph) * w * .028 * a1, yy = y - Math.sin(ph) * w * .06 * a2 * (1 - k * .5) - Math.sin(k * 3.1) * w * .03; ctx[i ? 'lineTo' : 'moveTo'](xx, yy); }
  ctx.stroke(); if (u >= 1 && o.under !== false) { ctx.beginPath(); ctx.moveTo(x + w * .1, y + w * .05); ctx.quadraticCurveTo(x + w * .6, y + w * .02, x + w * 1.02, y + w * .055); ctx.stroke(); }
  ctx.restore();
}
// a big paper sheet: (x, y) = centre, o { w, h, title, sub, lines (n), sign 0..1, stamp 0..1 + stampText, rot, glow, items [[text, u]] (listed lines),
//   signGlow, blank (true: no lines) }
export function sheet89(ctx, x, y, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w ?? 420, h = o.h ?? w * 1.3, pad = w * .1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .003, x * .01)); if (o.scale) ctx.scale(o.scale, o.scale);
  if (o.glow) halo(ctx, 0, 0, w * 1.1, .38 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba('#03061a', .5); ctx.beginPath(); ctx.roundRect(-w / 2 + w * .025, -h / 2 + w * .035, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#fbf5e4'], [.7, '#efe6cf'], [1, '#d9cca6']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  let yy = -h / 2 + pad * 1.35;
  if (o.head) { T(ctx, o.head, 0, yy - pad * .3, { size: w * .036, weight: 600, col: '#6a78a8', align: 'center', spacing: .2 }); yy += pad * .35; }
  if (o.title) { T(ctx, o.title, 0, yy + w * .05, { size: o.titleSize ?? w * .11, serif: true, col: '#1b2a66', align: 'center' }); yy += w * .1; ctx.fillStyle = rgba('#1b2a66', .55); ctx.fillRect(-w / 2 + pad, yy, w - pad * 2, 2); yy += pad * .7; }
  if (o.sub) { T(ctx, o.sub, 0, yy, { size: w * .04, weight: 600, col: '#6a78a8', align: 'center', spacing: .16 }); yy += pad * .7; }
  if (o.items) for (const [s, k] of o.items) { if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k * 2); T(ctx, '·  ' + s, -w / 2 + pad, yy + (1 - expoOut(k)) * 10, { size: w * .05, weight: 600, col: '#1b2a66', spacing: .12 }); ctx.restore(); } yy += w * .085; }
  if (!o.blank) { const r = prng(o.seed ?? 5), nL = o.lines ?? 6; for (let i = 0; i < nL; i++) { ctx.fillStyle = rgba('#6a78a8', .35); ctx.fillRect(-w / 2 + pad, yy + i * w * .055, (w - pad * 2) * (.55 + .45 * r()), Math.max(3, w * .011)); } }
  const sy = h / 2 - pad * 1.25;
  if (o.signLine !== false) { ctx.fillStyle = rgba('#1b2a66', .55); ctx.fillRect(-w / 2 + pad, sy, w * .48, 2); T(ctx, o.signLabel || 'SIGNED', -w / 2 + pad, sy + w * .05, { size: w * .026, weight: 600, col: '#6a78a8', spacing: .2 }); }
  if ((o.sign ?? 0) > 0) signature(ctx, -w / 2 + pad * 1.1, sy - w * .02, w * .42, o.sign, { col: o.signCol || '#1b2a66', lw: Math.max(2, w * .007), glow: o.signGlow, seed: o.seed ?? 9 });
  if ((o.stamp ?? 0) > 0) K.stamp(ctx, o.stampText || 'LAW', w * .25, sy - w * .06, o.stamp, { col: o.stampCol || '#b8862e', size: w * .07, rot: -.16 });
  ctx.restore();
}
