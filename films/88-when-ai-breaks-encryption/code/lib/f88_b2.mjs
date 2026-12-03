// Film 88 · builder B2 helpers (c05–c07) on top of lib/f88_kit.mjs. Same rules as the kit: pure functions of t, seeded randomness,
// never setTransform, nothing important below y 860.
//   quantum(ctx, x, y, s, t, o)   THE QUANTUM COMPUTER = a hanging chandelier of plates and rings. (x, y) = centre of the top plate,
//                                 s = height. o { lit 0..1 (0 = shadow silhouette, 1 = gold), a, drop (px lifted, for the descent), seed }
//                                 exported for B3 (c08: the QUANTUM clock) – colour = gold, never cyan (cyan is the A.I.)
//   lockGlobe(ctx, t, o)          the kit's globe (same lights, same seed) where the big lights are REAL padlocks that can swap one by one
//   spiral, booklet, calLeaf, plate, field, balance, laptop, toggle, lanes, subscribeMark, spoken (word times of a quote), zoom
import * as K from './f88_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, drift, prng, lin, rad, halo, T, caps, big, measure, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;

export const zoom = (ctx, z, fx, fy, tx = fx, ty = fy) => { ctx.translate(tx, ty); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const io = (t, a, b, d = .35) => span(t, a, a + .45) * (1 - span(t, b - d, b));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// spoken(Tm, from, 'There has been a discovery …') → [[word, time], …]: the words of an on-screen quote matched one by one to the VO after `from`
export function spoken(Tm, from, text, warm = {}) {
  const ws = Tm.words; let i = ws.findIndex((w) => w.s >= from - .01); if (i < 0) i = ws.length - 1; let last = from;
  return text.split(' ').map((tok) => {
    const q = norm(tok); if (!q) return [tok, last + .25, warm[tok] || 0];
    for (let j = i; j < Math.min(ws.length, i + 6); j++) if (norm(ws[j].w) === q || norm(ws[j].w).startsWith(q) || q.startsWith(norm(ws[j].w))) { i = j + 1; last = ws[j].s; return [tok, last, warm[tok] ?? warm[q] ?? 0]; }
    return [tok, last + .12, warm[tok] ?? warm[q] ?? 0];
  });
}

// ---------------------------------------------------------------- the quantum computer: a hanging chandelier of rings
export function quantum(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1, lit = clamp(o.lit ?? 1); if (a <= 0 || s < 4) return;
  const IND = { [OLD.core]: '#4a5a9c', [OLD.lit]: '#2c3a78', [OLD.base]: '#1b2759', [OLD.shade]: '#111a44', [OLD.deep]: '#070b24' }, C = (c) => mixHex(IND[c] || '#111a44', c, smooth(lit)), sway = drift(t, .014, o.seed || 7), yy = y - (o.drop ?? 0);
  const ys = [0, .21, .41, .6, .76], rs = [.4, .34, .27, .2, .14];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, yy - s * .6); ctx.rotate(sway); ctx.translate(0, s * .6);
  if (lit > .05) halo(ctx, 0, s * .45, s * 1.1, .3 * lit * a, P.halo0, P.core1);
  ctx.strokeStyle = C(OLD.shade); ctx.lineWidth = Math.max(1.5, s * .012); ctx.beginPath(); ctx.moveTo(0, -3000); ctx.lineTo(0, 0); ctx.stroke();
  for (let k = 0; k < ys.length; k++) {
    const py = ys[k] * s, r = rs[k] * s, ry = r * .17, nxt = k + 1 < ys.length ? ys[k + 1] * s : s * .97, rn = k + 1 < rs.length ? rs[k + 1] * s : r * .5;
    // rods to the next plate + a hanging coil ring
    ctx.strokeStyle = C(OLD.base); ctx.lineWidth = Math.max(1, s * .008);
    for (const f of [-.78, -.3, .3, .78]) { ctx.beginPath(); ctx.moveTo(f * rn, py); ctx.lineTo(f * rn, nxt); ctx.stroke(); }
    ctx.strokeStyle = rgba(C(OLD.lit), .8); ctx.lineWidth = Math.max(1, s * .007); ctx.beginPath(); ctx.ellipse(0, (py + nxt) / 2 + drift(t + k, s * .004, k), rn * (1.06 + .03 * Math.sin(t * .7 + k)), rn * .15, 0, 0, 7); ctx.stroke();
    // the plate
    ctx.fillStyle = C(OLD.deep); ctx.beginPath(); ctx.ellipse(0, py + s * .018, r, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = lin(ctx, -r, 0, r, 0, [[0, C(OLD.lit)], [.5, C(OLD.base)], [1, C(OLD.shade)]]); ctx.beginPath(); ctx.ellipse(0, py, r, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(C(OLD.core), .55 * lit); ctx.beginPath(); ctx.ellipse(-r * .2, py - ry * .25, r * .6, ry * .35, 0, 0, 7); ctx.fill();
  }
  // the can at the bottom (where the chip sits)
  const cw = s * .13; ctx.fillStyle = lin(ctx, -cw, 0, cw, 0, [[0, C(OLD.lit)], [.6, C(OLD.base)], [1, C(OLD.shade)]]); ctx.beginPath(); ctx.roundRect(-cw / 2, s * .8, cw, s * .2, cw * .2); ctx.fill();
  if (lit < .6) { ctx.strokeStyle = rgba(P.halo0, .5 * (1 - lit)); ctx.lineWidth = 1.5; for (let k = 0; k < ys.length; k++) { ctx.beginPath(); ctx.ellipse(0, ys[k] * s, rs[k] * s, rs[k] * s * .17, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); } }
  ctx.restore();
}

// ---------------------------------------------------------------- the globe whose lights are real locks
const GL = (() => { const r = prng(88), p = []; for (let i = 0; i < 900; i++) { const lon = r() * Math.PI * 2, lat = Math.asin(r() * 1.7 - .85) * (.55 + .45 * r()); p.push([lon, lat, r(), r()]); } return p; })();
export const globeSpin = (t) => t * .03;
// the big light nearest the centre of the visible side at time t (the full stop of the quote becomes this light)
export function globeHero(t) { let best = 0, bv = -1; const sp = globeSpin(t); GL.forEach(([lon, lat, m], i) => { if (m < .86) return; const v = Math.cos(lat) * Math.cos(lon + sp) - Math.abs(lat) * .4; if (v > bv) { bv = v; best = i; } }); return best; }
export const globeOff = (i, t) => { const [lon, lat] = GL[i], l = lon + globeSpin(t); return [Math.cos(lat) * Math.sin(l), -Math.sin(lat)]; };
// o { x, y, r, a, on(i, d) → 0..1 (light i is on; d = its distance from the hero light in radii), swap(i, q) → 0..1 | null, hero }
export function lockGlobe(ctx, t, o) {
  const { x, y, r } = o, a = o.a ?? 1, sp = globeSpin(t), body = o.body ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  if (body > 0) { ctx.save(); ctx.globalAlpha *= body; halo(ctx, x, y, r * 1.5, .25, P.blue0, P.blue0);
    ctx.fillStyle = rad(ctx, x - r * .35, y - r * .4, r * 1.5, [[0, '#17306f'], [.6, P.ind0], [1, P.night0]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba('#7f93d6', .35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
  const h = o.hero != null ? globeOff(o.hero, t) : [0, 0];
  GL.forEach(([lon, lat, m, q], i) => {
    const l = lon + sp, cz = Math.cos(lat) * Math.cos(l); if (cz < .05) return;
    const ux = Math.cos(lat) * Math.sin(l), uy = -Math.sin(lat), px = x + r * ux, py = y + r * uy; if (px < -80 || px > W + 80 || py < -80 || py > H + 80) return;
    const on = o.on ? o.on(i, Math.hypot(ux - h[0], uy - h[1])) : 1; if (on <= 0) return;
    const s = (1.6 + 3.2 * m) * Math.min(3.2, r / 300) * (.5 + .5 * cz), tw = .6 + .4 * Math.sin(t * (1 + m) + q * 9), sw = o.swap ? o.swap(i, q) : null, isNew = sw != null && sw >= 1;
    if (m > .8 && s > 2) { if (sw != null && sw > 0 && sw < 1) halo(ctx, px, py, s * 9, .35 * Math.sin(Math.PI * sw) * cz, NEW.base, NEW.core); const hk = i === o.hero ? (o.heroK ?? 1) : 1; if (hk > 0) K.padlock(ctx, px, py + s * .8 * hk, s * 4.2 * hk, t, { swap: sw != null && sw > 0 ? sw : undefined, lit: .55 + .45 * cz * tw, a: on * clamp(cz * 1.6) * clamp(hk * 2), hole: s > 6 }); }
    else { const k = sw != null ? smooth(clamp(sw)) : 0; ctx.fillStyle = rgba(mixHex(OLD.lit, NEW.lit, k), cz * tw * on); ctx.beginPath(); ctx.arc(px, py, s, 0, 7); ctx.fill(); }
  });
  ctx.restore();
}

// ---------------------------------------------------------------- the galaxy ("galactic"): a spiral of dots; arm(k, f) → point on arm k at f 0..1 (centre → rim)
const SP = (() => { const r = prng(321), p = []; for (let i = 0; i < 620; i++) p.push([i % 2, Math.pow(r(), .75), (r() - .5), r(), r()]); return p; })();
export function spiralArm(cx, cy, R, k, f, rot = 0) { const ang = rot + k * Math.PI + f * 3.6, rr = R * (.06 + .94 * f); return [cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * .62]; }
export function spiral(ctx, cx, cy, R, t, u, a = 1) {
  if (u <= 0 || a <= 0) return; const rot = t * .02;
  ctx.save(); ctx.globalAlpha *= a; halo(ctx, cx, cy, R * .5, .35 * u, P.blue0, '#cfe0ff');
  for (const [k, f, off, m, q] of SP) { const on = span(u, f * .8, f * .8 + .2); if (on <= 0) continue; const [px, py] = spiralArm(cx, cy, R, k, f, rot), w = R * (.05 + .11 * f) * off * 2; const ang = rot + k * Math.PI + f * 3.6;
    ctx.fillStyle = rgba(mixHex('#cfe0ff', NEW.lit, m), on * (.25 + .6 * m) * (.7 + .3 * Math.sin(t * (1 + m) + q * 9))); ctx.beginPath(); ctx.arc(px + Math.cos(ang) * w, py + Math.sin(ang) * w * .62, .8 + 2 * m * (1.2 - f * .5), 0, 7); ctx.fill(); }
  ctx.restore();
}
// a glowing polyline drawn up to the fraction u of its length; returns the head point. o { col, w, a, dash, head }
export function trace(ctx, pts, u, o = {}) {
  u = clamp(u); if (u <= 0 || (o.a ?? 1) <= 0 || pts.length < 2) return pts[0];
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let left = L * u, head = pts[0]; const col = o.col || CYAN.body;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = col; ctx.lineWidth = o.w ?? 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = o.blur ?? 10; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { if (left <= 0) break; const f = Math.min(1, left / Math.max(1e-6, seg[i - 1])); head = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; ctx.lineTo(head[0], head[1]); left -= seg[i - 1]; }
  ctx.stroke(); ctx.setLineDash([]);
  if (o.head !== false && u < 1) { ctx.fillStyle = CYAN.core; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(head[0], head[1], (o.w ?? 2.5) * 1.6, 0, 7); ctx.fill(); }
  ctx.restore(); return head;
}

// ---------------------------------------------------------------- paper things
// booklet: one of the four papers. u = arrives (0..1), n = its number
export function booklet(ctx, t, x, y, w, h, rot, n, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + drift(t, 1.5, n * 3)); ctx.rotate(rot + drift(t, .004, n));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 4); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink, .18); ctx.fillRect(-w / 2, -h / 2, w * .06, h);
  T(ctx, 'PAPER', -w * .34, -h * .3, { size: w * .085, weight: 600, col: PAPER.ink2, spacing: .16 });
  T(ctx, String(n), -w * .34, -h * .02, { size: w * .36, serif: true, col: PAPER.ink });
  ctx.fillStyle = rgba(PAPER.ink2, .35); for (let j = 0; j < 4; j++) ctx.fillRect(-w * .34, h * .1 + j * h * .08, w * (j === 3 ? .4 : .68), h * .028);
  ctx.restore();
}
// calLeaf: a calendar leaf that flips down from its top edge. u 0..1
export function calLeaf(ctx, t, x, y, w, top, num, sub, u, o = {}) {
  if (u <= 0) return; const k = back(u), h = w * 1.12; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + drift(t, 1.5, 4)); ctx.rotate(-.03 + drift(t, .004, 2)); ctx.scale(1, Math.max(.02, k));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, 10, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w * .4, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, h, 8); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, h * .24, [8, 8, 0, 0]); ctx.fill();
  T(ctx, top, 0, h * .17, { size: w * .115, weight: 600, col: PAPER.lit, align: 'center', spacing: .16 });
  T(ctx, num, 0, h * .72, { size: w * .5, serif: true, col: PAPER.ink, align: 'center' });
  T(ctx, sub, 0, h * .9, { size: w * .1, weight: 600, col: PAPER.ink2, align: 'center', spacing: .14 });
  ctx.restore();
}
// plate: a dark UI plate (repository, bank row …) that rises in. Returns nothing; draw the content yourself in the same coordinates.
export function plate(ctx, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40);
  ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.roundRect(x + 6, y + 12, w, h, o.r ?? 16); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, '#1d2a62'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 16); ctx.fill();
  ctx.strokeStyle = rgba(o.hot ? P.halo0 : '#7f93d6', .45 + .4 * (o.hot || 0)); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
// field: an EMPTY field (dashed frame). u = draws in; txt = the small status inside (dim) or o.gold for the one filled answer
export function field(ctx, x, y, w, h, u, txt, tu = 0, o = {}) {
  if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.roundRect(x, y, w * e, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(o.gold ? P.halo0 : '#a9b2d8', o.gold ? .9 : .6); ctx.lineWidth = 2; if (!o.gold) ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.roundRect(x, y, w * e, h, 10); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  if (txt) caps(ctx, txt, x + (o.pad ?? 26), y + h / 2 + (o.size ?? 22) * .36, tu, { size: o.size ?? 22, col: o.gold ? P.core1 : INK.sub });
}
// twenty-one signature marks (scribbles) in a block; u staggers them in
export function signatures(ctx, x, y, w, u, n = 21, cols = 7) {
  const r = prng(2121), cw = w / cols; ctx.save(); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const k = span(u, i / n * .8, i / n * .8 + .2), px = x + (i % cols) * cw, py = y + Math.floor(i / cols) * 44, a = [r(), r(), r(), r(), r(), r()]; if (k <= 0) continue;
    ctx.globalAlpha = .85; ctx.beginPath(); const m = 9; for (let j = 0; j <= m * k; j++) { const f = j / m, xx = px + f * cw * .74, yy = py + Math.sin(f * (6 + a[0] * 9) + a[1] * 6) * (5 + 7 * a[2]) * (1 - f * .5) - f * 4 * a[3]; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
    ctx.globalAlpha = .3; ctx.fillStyle = PAPER.ink2; ctx.fillRect(px, py + 15, cw * .74 * k, 1.5); }
  ctx.restore();
}
// balance: a beam on a post; tilt (rad, + = left side down). Left pan carries a weight (wl 0..1), right pan is empty.
export function balance(ctx, t, x, y, w, tilt, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), hw = w / 2 * e, col = P.halo0; ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1);
  ctx.strokeStyle = rgba(col, .9); ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 120); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 50, y + 120); ctx.lineTo(x + 50, y + 120); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
  const ax = Math.cos(tilt) * hw, ay = Math.sin(tilt) * hw, L = [x - ax, y + ay], R = [x + ax, y - ay];
  ctx.beginPath(); ctx.moveTo(...L); ctx.lineTo(...R); ctx.stroke();
  for (const [p, side] of [[L, -1], [R, 1]]) { ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 46, p[1] + 62); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 46, p[1] + 62); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(p[0] - 58, p[1] + 62); ctx.lineTo(p[0] + 58, p[1] + 62); ctx.stroke();
    if (side < 0 && (o.wl ?? 1) > 0) { const k = clamp(o.wl ?? 1); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = lin(ctx, p[0] - 40, 0, p[0] + 40, 0, [[0, OLD.lit], [1, OLD.shade]]); ctx.beginPath(); ctx.roundRect(p[0] - 48, p[1] + 62 - 58 - (1 - expoOut(k)) * 60, 96, 56, 8); ctx.fill(); ctx.restore(); } }
  ctx.restore(); return { L, R };
}
// laptop: screen(ctx, w, h) draws in screen coordinates (0..w, 0..h)
export function laptop(ctx, t, o, screen) {
  const w = o.w ?? 600, h = w * .62, x = o.x, y = o.y + drift(t, 3, 8); ctx.save(); ctx.translate(x + drift(t, 2, 5), y); ctx.rotate(drift(t, .004, 6));
  halo(ctx, 0, 0, w * .8, .3, P.blue0, '#9db8ff');
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#2a3566'], [1, '#0a1030']]); ctx.beginPath(); ctx.roundRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 18); ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .55); ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.clip(); ctx.translate(-w / 2, -h / 2); ctx.fillStyle = '#0d1538'; ctx.fillRect(0, 0, w, h); screen(ctx, w, h); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, h / 2 + 14, 0, h / 2 + 44, [[0, '#33407a'], [1, '#141c44']]); ctx.beginPath(); ctx.moveTo(-w / 2 - 14, h / 2 + 14); ctx.lineTo(w / 2 + 14, h / 2 + 14); ctx.lineTo(w / 2 + 70, h / 2 + 40); ctx.lineTo(-w / 2 - 70, h / 2 + 40); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// toggle: a switch; on 0..1 (the knob travels with a small overshoot, the track turns steel-white)
export function toggle(ctx, x, y, w, on) {
  const h = w * .5, k = back(on), c = clamp(on); ctx.save();
  ctx.fillStyle = mixHex('#27325f', NEW.base, c); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
  if (c > 0) halo(ctx, x, y, w * 1.2, .35 * c, NEW.base, NEW.core);
  ctx.fillStyle = mixHex('#a9b2d8', '#ffffff', c); ctx.beginPath(); ctx.arc(lerp(x - w / 2 + h / 2, x + w / 2 - h / 2, k), y, h * .4, 0, 7); ctx.fill(); ctx.restore();
}
// the quiet subscribe mark (no QR): a pill with a play triangle. u rises, lit 0..1 fills it gold once
export function subscribeMark(ctx, t, x, y, u, lit = 0, o = {}) {
  if (u <= 0) return; const k = rise(u), w = 330, h = 74, br = 1 + .025 * Math.sin(t * 2.1) * (o.breathe ?? 0);
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(x, y + (1 - k) * 30); ctx.scale(br, br);
  if (lit > 0) halo(ctx, 0, 0, 300, .4 * lit);
  ctx.fillStyle = rgba(mixHex('#17235c', P.halo0, lit), .55 + .45 * lit); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(P.cream, P.core1, lit), .85); ctx.lineWidth = 2; ctx.stroke();
  const col = mixHex(P.cream, '#1b2a66', lit); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w / 2 + 34, -13); ctx.lineTo(-w / 2 + 56, 0); ctx.lineTo(-w / 2 + 34, 13); ctx.closePath(); ctx.fill();
  T(ctx, 'SUBSCRIBE', 22, 9, { size: 25, weight: 600, col, align: 'center', spacing: .2 });
  ctx.restore();
}
// arrow: a thin line with a head, drawn up to u
export function arrow(ctx, x0, y0, x1, y1, u, col = P.cream, w = 3) {
  if (u <= 0) return; const e = sineIO(u), x = lerp(x0, x1, e), y = lerp(y0, y1, e), a = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-14, -9); ctx.lineTo(-14, 9); ctx.closePath(); ctx.fill(); ctx.restore();
}

// shrinkInto: carrier. The whole picture A shrinks into the rect [x, y, w, h] of B (it becomes a sheet / the small figure there); B does
// not zoom, it comes out from behind the shrinking picture. No flash, no crossfade: A stays opaque until it has almost arrived.
export function shrinkInto(ctx, u, r, dA, dB, o = {}) {
  const e = quartIO(clamp(u)), x = lerp(0, r[0], e), y = lerp(0, r[1], e), w = lerp(W, r[2], e), h = lerp(H, r[3], e), k = w / W, a = 1 - smooth(span(u, o.fadeFrom ?? .72, o.fadeTo ?? 1));
  dB(ctx); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = rgba(P.night0, .45 * Math.sin(Math.PI * e)); ctx.beginPath(); ctx.roundRect(x + 8 * e, y + 14 * e, w, h, (o.radius ?? 10) * e); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 10) * e); ctx.clip(); ctx.transform(k, 0, 0, h / H, x, y); dA(ctx); ctx.restore();
  if (e > .02) { ctx.save(); ctx.globalAlpha = a * clamp(e * 3); ctx.strokeStyle = rgba(o.rim || PAPER.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 10) * e); ctx.stroke(); ctx.restore(); }
}

// ---------------------------------------------------------------- the globe scene 3.43 → 4.03 (c06 ends in it, c07 starts in it: the same function)
// "So how do you change every lock on Earth …": the full stop of Prince's quote (DOT) becomes one light; the camera pulls back until the
// lights are a globe and every big light is a lock · EVERY LOCK? · 4.01 the locks change their shackle one after another · the calendar
// band rolls back: YEARS AGO · QUIETLY
export const GLOBE = { x: 1270, y: 458, r: 372 };
export function globeScene(ctx, t, s, DOT) {
  const R = s.R, t43 = R['3.43'], t01 = R['4.01'], t02 = R['4.02'], t03 = R['4.03'], tEnd = R['4.04'], G = (ph, from) => s.T.G(ph, 0, from - .3);
  K.ground(ctx, t, { glow: [lerp(960, GLOBE.x, smooth(span(t, t43, t43 + 3))), 470, 900, .5] });
  const hero = globeHero(t43 + 2), e = quartIO(span(t, t43 + .15, t43 + 3.3)), r = Math.exp(lerp(Math.log(2400), Math.log(GLOBE.r), e)), off = globeOff(hero, t);
  const push = 1 + .05 * sineIO(span(t, t43 + 3, tEnd + 1));
  const cx = lerp(DOT[0] - off[0] * r, GLOBE.x, e), cy = lerp(DOT[1] - off[1] * r - 3, GLOBE.y, e);
  ctx.save(); zoom(ctx, push, GLOBE.x, GLOBE.y);
  const reach = span(t, t43 - .1, t43 + 1.9) * 2.4;
  const hk = back(span(t, t43 + .05, t43 + .75));
  lockGlobe(ctx, t, { x: cx, y: cy, r, hero, heroK: hk, body: smooth(span(t, t43 + .3, t43 + 1.8)), on: (i, d) => (i === hero ? 1 : smooth(span(reach - d, 0, .35))), swap: (i, q) => { const u = span(t, t01 + .15 + q * 13.5, t01 + 1.5 + q * 13.5); return u > 0 ? u : null; } });
  if (e < 1) halo(ctx, cx + off[0] * r, cy + off[1] * r, 60 * (1 + .14 * Math.sin(t * 6)), .7 * (1 - e));
  const dk = 1 - span(t, t43 + .05, t43 + .45); if (dk > 0) { ctx.fillStyle = rgba(P.core1, dk); ctx.beginPath(); ctx.arc(cx + off[0] * r, cy + off[1] * r, 7, 0, 7); ctx.fill(); }
  ctx.restore();
  S_GLOBE.c = [GLOBE.x, GLOBE.y, GLOBE.r * push];
  // type, left
  const tEv = G('every lock', t43), tEa = G('Earth', t43), tBe = G('before anyone', t43), o1 = 1 - span(t, t01 - .45, t01 - .1), LX = 150;
  caps(ctx, 'ON EARTH', LX + 4, 330, span(t, tEa - .1, tEa + .4) * o1, { size: 24 });
  big(ctx, 'Every', LX, 470, 168, span(t, tEv - .12, tEv + .4) * o1); big(ctx, [['lock?', .9]], LX, 630, 168, span(t, tEv + .18, tEv + .7) * o1);
  caps(ctx, 'BEFORE ANYONE ELSE FINDS IT', LX + 4, 706, span(t, tBe - .1, tBe + .45) * o1, { size: 22 });
  const tSt = G('start early', t01), tYe = G('years', t02), o2 = 1 - span(t, tEnd - .5, tEnd - .1);
  big(ctx, [['Start ', 0], ['early', .9]], LX, 470, 150, span(t, tSt - .1, tSt + .45) * o2);
  // the calendar band: time rolls back (the ticks travel to the right, TODAY leaves)
  const bu = span(t, t02 - .25, t02 + .4) * o2, bx0 = LX, bx1 = 800, by = 610;
  if (bu > 0) {
    const roll = 420 * sineIO(span(t, t02 - .1, t03 + 1.2)) + (t - t02) * 26;
    ctx.save(); ctx.globalAlpha = bu; ctx.beginPath(); ctx.rect(bx0, by - 60, (bx1 - bx0) * expoOut(bu), 110); ctx.clip();
    ctx.strokeStyle = rgba('#a9b2d8', .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(bx1, by); ctx.stroke();
    for (let k = -40; k < 30; k++) { const x = bx0 + 520 + k * 54 + roll; if (x < bx0 - 10 || x > bx1 + 10) continue; const maj = ((k % 4) + 4) % 4 === 0, fade = clamp((x - bx0) / 90) * clamp((bx1 - x) / 90); ctx.strokeStyle = rgba('#a9b2d8', (maj ? .95 : .6) * fade); ctx.beginPath(); ctx.moveTo(x, by - (maj ? 30 : 14)); ctx.lineTo(x, by); ctx.stroke(); }
    const xt = bx0 + 520 + roll, ft = clamp((bx1 - xt) / 120); if (ft > 0) { ctx.fillStyle = rgba(P.core1, ft); ctx.beginPath(); ctx.moveTo(xt, by - 30); ctx.lineTo(xt - 9, by - 46); ctx.lineTo(xt + 9, by - 46); ctx.closePath(); ctx.fill(); T(ctx, 'TODAY', xt, by + 36, { size: 18, weight: 600, col: P.core1, align: 'center', spacing: .16, a: ft }); }
    ctx.restore();
  }
  caps(ctx, 'THIS WORK BEGAN', LX + 4, 548, span(t, t02 - .05, t02 + .4) * o2, { size: 22 });
  big(ctx, 'years ago', LX, 742, 92, span(t, tYe - .1, tYe + .4) * o2);
  caps(ctx, 'Q U I E T L Y', LX + 4, 806, span(t, t03 - .05, t03 + .5) * o2, { size: 24, col: NEW.lit, spacing: .3 });
}
export const S_GLOBE = { c: [GLOBE.x, GLOBE.y, GLOBE.r] };
