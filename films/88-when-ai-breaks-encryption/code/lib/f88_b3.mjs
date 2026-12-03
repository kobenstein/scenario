// Film 88 · builder B3's parts (c08-c10) on top of lib/f88_kit.mjs. Pure functions of t, no state, never setTransform.
import * as K from './f88_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER, lin, rad } = K;

// zoom the picture around (cx, cy): the one slow camera move of a shot
export function zoomAt(ctx, cx, cy, z, tx = 0, ty = 0) { ctx.translate(cx + tx, cy + ty); ctx.scale(z, z); ctx.translate(-cx, -cy); }
// the slow push of a shot: constant speed (never zero), capped
export const push = (t, a) => 1 + Math.min(.1, .0042 * Math.max(0, t - a + 1.2));
// a hanging line from the top of the frame down to (x, y)
export function hang(ctx, x, y, a = 1) { if (a <= 0) return; ctx.strokeStyle = rgba(P.blue2, .5 * a); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, -60); ctx.lineTo(x, y); ctx.stroke(); }
// a short chain (links) from (x, y0) down to (x, y1), u = how far it has dropped
export function chain(ctx, x, y0, y1, u, col = '#a9b2d8') { if (u <= 0) return; const n = Math.max(2, Math.round((y1 - y0) / 22)); ctx.save(); ctx.strokeStyle = rgba(col, .8); ctx.lineWidth = 3; for (let i = 0; i < n * clamp(u); i++) { const yy = y0 + (i + .5) * (y1 - y0) / n; ctx.beginPath(); ctx.ellipse(x, yy, i % 2 ? 4 : 7, 10, 0, 0, 7); ctx.stroke(); } ctx.restore(); }
// a sealed envelope (cream paper); o { open 0..1, a }
export function envelope(ctx, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .64;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.fillStyle = rgba(PAPER.edge, .9); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * .08); ctx.lineTo(w / 2, -h / 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink2, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * .08); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
  if (o.seal !== false) { ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(0, h * .08, w * .06, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a bank sign: a small temple front on a plate, with the gold tick of PROOF (tick 0..1)
export function bankSign(ctx, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .78;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#24357e'], [1, '#141d50']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .6); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.moveTo(-w * .3, -h * .12); ctx.lineTo(0, -h * .34); ctx.lineTo(w * .3, -h * .12); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) ctx.fillRect(-w * .25 + i * w * .145, -h * .07, w * .06, h * .24);
  ctx.fillRect(-w * .3, h * .2, w * .6, h * .05);
  T(ctx, 'YOUR BANK', 0, h * .4, { size: w * .085, weight: 600, col: INK.sub, align: 'center', spacing: .16 });
  const tk = clamp(o.tick ?? 0); if (tk > 0) { K.halo(ctx, w * .42, -h * .4, w * .5, .5 * tk); ctx.fillStyle = P.halo0; ctx.beginPath(); ctx.arc(w * .42, -h * .4, w * .13 * back(tk), 0, 7); ctx.fill(); K.uiCheck(ctx, w * .42, -h * .41, w * .14, '#1b2a66', tk); }
  ctx.restore();
}
// a calendar leaf: header band + big day (or word). o { head, day, sub, flip 0..1 (the old top sheet tips up and away), old: { day }, a, col }
export function calLeaf(ctx, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * 1.08, hb = h * .24;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, w * .05); ctx.fill();
  const sheet = (day, sub) => {
    ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .05); ctx.fill();
    ctx.fillStyle = o.col || PAPER.ink; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, hb, [w * .05, w * .05, 0, 0]); ctx.fill();
    T(ctx, o.head || '', 0, -h / 2 + hb * .64, { size: w * .092, weight: 600, col: PAPER.lit, align: 'center', spacing: .16 });
    T(ctx, String(day), 0, h * .25, { size: w * (String(day).length > 2 ? .34 : .56), serif: true, col: PAPER.ink, align: 'center' });
    if (sub) T(ctx, sub, 0, h * .41, { size: w * .07, weight: 600, col: PAPER.ink2, align: 'center', spacing: .16 });
  };
  sheet(o.day, o.sub);
  const f = clamp(o.flip ?? 1);
  if (f < 1 && o.old) { ctx.save(); ctx.translate(0, -h / 2 + hb); ctx.transform(1, 0, 0, Math.cos(f * Math.PI * .5), 0, 0); ctx.translate(0, h / 2 - hb); ctx.globalAlpha *= 1 - span(f, .7, 1); ctx.beginPath(); ctx.rect(-w / 2, -h / 2 + hb, w, h - hb); ctx.clip(); sheet(o.old.day, o.old.sub); ctx.fillStyle = rgba(P.night0, .35 * f); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore(); }
  for (const sx of [-.28, .28]) { ctx.fillStyle = '#8d9bd0'; ctx.beginPath(); ctx.roundRect(sx * w - 5, -h / 2 - 14, 10, 30, 5); ctx.fill(); }
  ctx.restore();
}
// a finish flag on a pole: (x, y) = foot
export function flag(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
  const fw = h * .62, fh = h * .36, wv = (k) => 5 * Math.sin(t * 2.2 + k * 2.4);
  ctx.fillStyle = lin(ctx, x, 0, x + fw, 0, [[0, P.core1], [1, P.halo0]]); ctx.beginPath(); ctx.moveTo(x, y - h); ctx.quadraticCurveTo(x + fw * .5, y - h + wv(0), x + fw, y - h + wv(1)); ctx.lineTo(x + fw, y - h + fh + wv(1.4)); ctx.quadraticCurveTo(x + fw * .5, y - h + fh + wv(.5), x, y - h + fh); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a stored copy of a message (the hook's cards): bars while locked, the text once read (rd 0..1); its small lock falls (fall 0..1)
export function copyCard(ctx, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w ?? 200, h = o.h ?? 112, rd = clamp(o.rd ?? 0), fall = clamp(o.fall ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex('#1a2760', '#2b3d86', rd); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = rgba(P.halo0, .25 + .55 * rd); ctx.lineWidth = 1.5; ctx.stroke();
  if (rd < 1) { K.uiBar(ctx, x + 18, y + 30, w * .75, 12, rgba('#a9b2d8', .45 * (1 - rd))); K.uiBar(ctx, x + 18, y + 56, w * .52, 12, rgba('#a9b2d8', .3 * (1 - rd))); }
  if (rd > 0 && o.text) T(ctx, o.text, x + 18, y + 62, { size: 21, weight: 500, col: P.cream, a: rd });
  ctx.save(); ctx.translate(x + w - 28, y + h - 24 + expoIn(fall) * 420); ctx.rotate(fall * 2.2 * (o.dir ?? 1)); K.lockIcon(ctx, 0, 0, 30, mixHex(OLD.lit, CRIM.hot, span(fall, 0, .3)), span(fall, 0, .25), 1 - span(fall, .75, 1)); ctx.restore();
  ctx.restore();
}
// the phone page "your old messages" (the hook's page 3, rebuilt): rd = the bubbles become readable, fall = their locks drop, lit = header gold
export const MSG_TEXT = ['see you at 8', 'the code is 4471', 'don’t tell anyone', 'my new address', 'love you', 'call me tonight'];
export function msgScreen(c, w, h, t, o = {}) {
  c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h); const lit = clamp(o.lit ?? 0);
  T(c, 'MESSAGES', w / 2, 84, { size: 18, weight: 600, col: mixHex(INK.sub, P.core1, lit), align: 'center', spacing: .18 }); T(c, '2019 – 2024', w / 2, 112, { size: 15 + 5 * lit, weight: 600, col: mixHex('#7b86b4', P.halo0, lit), align: 'center', spacing: .1 });
  for (let i = 0; i < 6; i++) {
    const me = i % 2, bw = [230, 190, 250, 170, 220, 200][i], x = me ? w - 30 - bw : 30, y = 150 + i * 104 - K.drift(t, 3, i), k = o.in ? o.in(i) : 1, rd = o.rd ? o.rd(i) : 0, fl = o.fall ? o.fall(i) : 0; if (k <= 0) continue;
    c.save(); c.globalAlpha = k; c.fillStyle = mixHex(me ? '#2a3d8c' : '#1a2760', me ? '#34489c' : '#243474', rd); c.beginPath(); c.roundRect(x, y, bw, 78, 20); c.fill();
    if (rd < 1) { K.uiBar(c, x + 18, y + 22, bw - 70, 10, rgba('#a9b2d8', .5 * (1 - rd))); K.uiBar(c, x + 18, y + 44, bw - 110, 10, rgba('#a9b2d8', .32 * (1 - rd))); }
    if (rd > 0) T(c, MSG_TEXT[i], x + 18, y + 47, { size: 19, weight: 500, col: P.cream, a: rd });
    c.save(); c.translate(x + bw - 26, y + 42 + expoIn(fl) * 300); c.rotate(fl * 2 * (me ? 1 : -1)); K.lockIcon(c, 0, 0, 22, mixHex(OLD.lit, CRIM.hot, span(fl, 0, .3)), span(fl, 0, .25), 1 - span(fl, .7, 1)); c.restore();
    c.restore();
  }
}
// the locksmith: a person with a tool bag, one arm working at (the lock to the right). Returns the working hand.
export function locksmith(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const dir = o.dir ?? 1, work = o.work ?? 1, sw = .12 * Math.sin(t * 1.6) * work;
  ctx.save(); ctx.globalAlpha *= a;
  // the tool bag at the feet
  const bx = x - dir * h * .34, bw = h * .3, bh = h * .17; ctx.fillStyle = lin(ctx, bx - bw / 2, y - bh, bx + bw / 2, y, [[0, '#2f3f86'], [1, '#141c4a']]); ctx.beginPath(); ctx.roundRect(bx - bw / 2, y - bh, bw, bh, bh * .22); ctx.fill();
  ctx.strokeStyle = '#2f3f86'; ctx.lineWidth = h * .022; ctx.beginPath(); ctx.arc(bx, y - bh, bw * .26, Math.PI, 0); ctx.stroke(); ctx.fillStyle = rgba(P.halo0, .8); ctx.fillRect(bx - bw * .08, y - bh * .62, bw * .16, bh * .16);
  const hands = K.person(ctx, x, y, h * (1 + .005 * Math.sin(t * 1.7)), { dir, armR: [1.55 + sw, 1.9 + sw * 1.4], look: .35, lean: .05, long: true, ...(o.fig || {}) });
  if (hands && hands.R && o.tool !== false) { const [hx, hy] = hands.R; ctx.strokeStyle = P.cream; ctx.lineWidth = h * .018; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + dir * h * .11, hy - h * .05 - sw * h * .1); ctx.stroke(); }
  ctx.restore(); return hands;
}
// the lock-picker: the machine disc with a thin pick that reaches to (tx, ty); jig = the pick's working jitter (0..1, faster = busier)
export function picker(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const [tx, ty] = o.to || [x - r * 4, y], sp = o.speed ?? 1, pk = clamp(o.pick ?? 1);
  if (pk > 0) { const ph = o.phase ?? t * sp * 9, jx = Math.sin(ph) * r * .09, jy = Math.cos(ph * 1.7) * r * .12, ex = lerp(x, tx + jx, pk), ey = lerp(y, ty + jy, pk);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || CYAN.core; ctx.lineWidth = Math.max(1.5, r * .06); ctx.lineCap = 'round'; ctx.shadowColor = CYAN.body; ctx.shadowBlur = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); const nx = (ey - y), ny = -(ex - x), nl = Math.hypot(nx, ny) || 1; ctx.lineTo(ex + nx / nl * r * .16, ey + ny / nl * r * .16); ctx.stroke(); ctx.restore(); }
  K.machine(ctx, x, y, r, t, { think: o.think ?? .3 * sp, a });
}
// a plinth (a low stone block) with its top at y; label on its face
export function plinth(ctx, x, y, w, h, u, label, o = {}) {
  if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - e) * 60);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#33469a'], [.12, '#22307a'], [1, '#0f1642']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 6); ctx.fill();
  ctx.fillStyle = rgba('#b9c8ff', .35); ctx.fillRect(x - w / 2, y, w, 4);
  if (label) T(ctx, label, x, y + h * .5 + (o.size ?? 30) * .36, { size: o.size ?? 30, weight: 600, col: o.col || P.core1, align: 'center', spacing: .2, a: o.la ?? 1 });
  ctx.restore();
}
// a gold seal with a tick (lands with overshoot: metal)
export function seal(ctx, x, y, r, u, t = 0) {
  if (u <= 0) return; const k = back(u);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); K.halo(ctx, 0, 0, r * 3.2, .55 * clamp(u));
  ctx.fillStyle = P.halo0; ctx.beginPath(); for (let i = 0; i < 24; i++) { const q = i / 24 * Math.PI * 2 + t * .1, rr = i % 2 ? r : r * .88; ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .2, -r * .25, r, [[0, P.core1], [1, P.halo0]]); ctx.beginPath(); ctx.arc(0, 0, r * .74, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#7a5a12', .7); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(0, 0, r * .6, 0, 7); ctx.stroke();
  K.uiCheck(ctx, 0, -r * .03, r * .58, '#4a3320', span(u, .4, 1)); ctx.restore();
}
// a flat building. kind 'lab' (a block with a cyan disc sign and a gate that slides open: gate 0..1) | 'gov' (columns and a pediment)
export function building(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; ctx.save(); ctx.globalAlpha *= a; let res = null;
  if (o.kind === 'gov') {
    ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, '#3a4c9e'], [1, '#18205a']]);
    ctx.beginPath(); ctx.moveTo(x - w * .56, y - h * .7); ctx.lineTo(x, y - h); ctx.lineTo(x + w * .56, y - h * .7); ctx.closePath(); ctx.fill();
    ctx.fillRect(x - w * .52, y - h * .7, w * 1.04, h * .07); ctx.fillRect(x - w * .56, y - h * .08, w * 1.12, h * .08);
    for (let i = 0; i < 6; i++) { const cx = x - w * .44 + i * w * .176; ctx.fillStyle = lin(ctx, cx - w * .04, 0, cx + w * .04, 0, [[0, '#4a5db4'], [1, '#232e72']]); ctx.fillRect(cx - w * .04, y - h * .63, w * .08, h * .55); }
    ctx.fillStyle = rgba(P.halo0, .5 + .1 * Math.sin(t * 1.1)); ctx.fillRect(x - w * .06, y - h * .4, w * .12, h * .32);
    res = { door: [x, y - h * .24] };
  } else {
    ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, '#2c3c8a'], [1, '#131a4c']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [10, 10, 0, 0]); ctx.fill();
    for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba(CYAN.body, .22 + .1 * Math.sin(t * .8 + i * 2 + j)); ctx.fillRect(x - w * .42 + i * w * .18, y - h * .82 + j * h * .2, w * .12, h * .1); }
    const gw = w * .34, gh = h * .4, g = clamp(o.gate ?? 0);
    ctx.fillStyle = rad(ctx, x, y - gh * .5, gw, [[0, rgba(P.core1, .9 * g)], [1, rgba(P.halo0, .35 * g)]]); ctx.fillRect(x - gw / 2, y - gh, gw, gh);
    ctx.fillStyle = '#0c1238'; ctx.fillRect(x - gw / 2, y - gh, gw / 2 * (1 - g), gh); ctx.fillRect(x + gw / 2 * g, y - gh, gw / 2 * (1 - g), gh);
    ctx.strokeStyle = rgba('#7f93d6', .7); ctx.lineWidth = 2; ctx.strokeRect(x - gw / 2, y - gh, gw, gh);
    K.machine(ctx, x, y - h - 34, 20, t, { think: .2 });
    res = { door: [x, y - gh * .45], gate: [x - gw / 2, y - gh, gw, gh] };
  }
  ctx.restore(); return res;
}
// the quiet SUBSCRIBE mark (no QR, no logo): a pill with a play triangle that breathes; lit 0..1 = it lights once
export function subscribeMark(ctx, x, y, u, t, o = {}) {
  if (u <= 0) return; const k = rise(u), lit = clamp(o.lit ?? 0), w = o.w ?? 330, h = 76, br = 1 + .018 * Math.sin(t * 1.5) + .05 * lit;
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(x, y + (1 - k) * 34); ctx.scale(br * (o.s ?? 1.45), br * (o.s ?? 1.45));
  if (lit > 0) K.halo(ctx, 0, 0, 260, .22 * lit);
  ctx.fillStyle = mixHex('#17235c', '#3a3320', lit); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(P.cream, P.core1, lit), .85); ctx.lineWidth = 2.5 + 1.5 * lit; ctx.stroke();
  // the play triangle (the same mark as subscribe 1 in c07)
  const col = mixHex(P.cream, P.core1, lit); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w / 2 + 34, -13); ctx.lineTo(-w / 2 + 56, 0); ctx.lineTo(-w / 2 + 34, 13); ctx.closePath(); ctx.fill();
  T(ctx, 'SUBSCRIBE', 22, 9, { size: 25, weight: 600, col, align: 'center', spacing: .2 });
  ctx.restore();
}
// a row of padlocks on one line. xs = centres; returns nothing. per(i) → padlock options
export function lockRow(ctx, t, xs, y, w, per) { xs.forEach((x, i) => { const o = per(i) || {}; if ((o.a ?? 1) <= 0) return; K.padlock(ctx, x + (o.dx ?? 0), y + (o.dy ?? 0) + K.drift(t, 1.5, i * 2.3), w * (o.s ?? 1), t, { kind: 'new', mark: 'dots', lit: .9, ...o }); }); }
// position of a small lock of the hall (same maths as K.hall): row r, column c at camera cam → [x, y, w]
export function hallLock(t, r, c, cam) {
  const Hh = K.HALL, i = r * Hh.cols + c, Z = Hh.z0 + r * Hh.dz, X = (c - (Hh.cols - 1) / 2) * 1.02 + (r % 2 ? .51 : 0), sway = .02 * Math.sin(t * .8 + i * 1.7) + .012 * Math.sin(t * 1.9 + i);
  const s = Hh.F / (Z - (cam.z || 0)); return [W / 2 + (X + sway * .3 - (cam.x || 0)) * s, Hh.hor + (-.95 + .42 * ((i * 7) % 4) - .12 * r) * s, .5 * s];
}
// a thin arrow from (x0, y) to (x1, y), drawn u 0..1
export function arrow(ctx, x0, y, x1, u, col = P.cream, lw = 3) { if (u <= 0) return; const e = quartIO(u), xe = lerp(x0, x1, e), d = Math.sign(x1 - x0); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe, y); ctx.moveTo(xe - d * 14, y - 10); ctx.lineTo(xe, y); ctx.lineTo(xe - d * 14, y + 10); ctx.stroke(); ctx.restore(); }
