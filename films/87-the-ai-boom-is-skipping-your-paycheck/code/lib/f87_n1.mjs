// Film 87 · N1 helpers (c09, F.01-F.14) on top of lib/f87_kit.mjs (never edit the kit; these are the parts it does not have).
//   alaska (a simple, recognisable outline of Alaska, lon/lat, drawn like K.mapShape) · snowStreet (a snowy street at dusk: houses with
//   snow on the roofs, a mailbox in front of every house, falling snow) · snow (falling flakes) · derrick (an oil derrick, flat) ·
//   vault (the round vault door of the fund; at detail 0 and r 92 it IS the FUND coin of lib/f87_seams.mjs seamFund) · token (a small
//   gold share token = a tiny FUND coin) · flowAlong (particles running along a polyline)
import * as K from './f87_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, prng, halo, T, caps, PAPER, GOLD, BLUE } = K;

// ---------------------------------------------------------------- ALASKA (simplified on purpose: a picture of the place, not a cartographic claim)
export const AK = [[-141, 69.65], [-143.5, 70.1], [-146, 70.2], [-148.5, 70.35], [-151, 70.45], [-152.5, 70.85], [-154.5, 70.9], [-156.6, 71.35], [-158, 70.85], [-159.9, 70.6],
  [-162, 70.2], [-163.7, 69.4], [-166.2, 68.9], [-164.4, 68], [-163.2, 67.4], [-162.4, 66.9], [-163.8, 66.1], [-165.5, 66.4], [-168.1, 65.6], [-166.4, 64.7], [-164.9, 64.45],
  [-162.5, 64.5], [-161.1, 63.9], [-162.3, 63.5], [-164.5, 63.1], [-165.6, 62.2], [-166.1, 61.5], [-165.2, 60.6], [-163.6, 59.8], [-162.2, 59.9], [-161.7, 59], [-159.8, 58.7],
  [-158.3, 58.7], [-157.2, 58.4], [-157.6, 57.5], [-158.7, 56.8], [-160.3, 56], [-162, 55.4], [-163.5, 55], [-164.8, 54.45], [-163, 54.7], [-161, 55.2], [-159, 55.7],
  [-157.5, 56.4], [-155.8, 57.3], [-154.4, 58.1], [-153.4, 58.9], [-152.6, 59.7], [-151.8, 60.4], [-150.4, 61.1], [-149.6, 61.25], [-150.2, 60.7], [-151.4, 60.6], [-151.8, 59.7],
  [-151.9, 59.2], [-150.4, 59.4], [-149, 59.9], [-147.8, 60.4], [-146.6, 60.8], [-145.2, 60.4], [-144, 60], [-142, 60], [-140.6, 59.8], [-139.7, 59.6], [-138.4, 59.2],
  [-137, 58.6], [-136.3, 58.1], [-135.4, 57.3], [-134.9, 56.6], [-134.2, 55.9], [-133.4, 55.2], [-132.5, 54.85], [-131, 54.75], [-130.1, 55], [-130, 55.9], [-131.6, 56.6],
  [-132.4, 57.3], [-133.4, 58.4], [-134.9, 59.3], [-135.6, 59.7], [-137, 59], [-138.6, 59.9], [-139.5, 60.3], [-141, 60.3]];
const AK_ISLES = [[-153.4, 57.45, 1.15, .42], [-170.3, 63.4, 1.1, .25], [-166.6, 53.9, .7, .18], [-168.6, 53.25, .55, .15], [-170.6, 52.75, .45, .12], [-172.6, 52.3, .5, .12], [-174.6, 52.1, .5, .12], [-176.7, 51.85, .45, .12], [-178.6, 51.8, .4, .1]];
export const ANCHORAGE = [-149.9, 61.2];
export function akProj(x, y, w) {
  const c = Math.cos(62 * Math.PI / 180), lo0 = -179.5, lo1 = -129.8, la0 = 51.5, la1 = 71.5, k = w / ((lo1 - lo0) * c);
  return (lon, lat) => [x + ((lon - (lo0 + lo1) / 2) * c) * k, y - (lat - (la0 + la1) / 2) * k];
}
// alaska(ctx, t, x, y, w, o): o { u (outline runs, then fills), a, fill, edge, glow }. Returns proj(lon, lat) → [x, y]
export function alaska(ctx, t, x, y, w, o = {}) {
  const pr = akProj(x, y, w), pts = AK.map(([lo, la]) => pr(lo, la)), u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return pr;
  ctx.save(); ctx.globalAlpha *= a;
  const fa = span(u, .5, 1), c = Math.cos(62 * Math.PI / 180), kk = w / (49.7 * c);
  if (fa > 0) {
    ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
    for (const [lo, la, rx, ry] of AK_ISLES) { const [px, py] = pr(lo, la); ctx.moveTo(px + rx * c * kk, py); ctx.ellipse(px, py, rx * c * kk, ry * kk, 0, 0, 7); }
    ctx.fillStyle = o.fill || K.lin(ctx, x, y - w * .4, x, y + w * .4, [[0, rgba('#e9f1ff', .9 * fa)], [1, rgba('#9fb4e6', .82 * fa)]]); ctx.fill();
    if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(P.halo0, .12 * o.glow * fa); ctx.fill(); ctx.restore(); }
  }
  const n = pts.length, m = (n + 1) * span(u, 0, .65), seg = [...pts, pts[0]].slice(0, Math.floor(m) + 1), f = m - Math.floor(m);
  if (Math.floor(m) < n) { const p0 = pts[Math.floor(m) % n], p1 = pts[(Math.floor(m) + 1) % n]; seg.push([lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f)]); }
  ctx.strokeStyle = o.edge || rgba('#e4eeff', .9); ctx.lineWidth = o.lw ?? 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); seg.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
  if (u < .66 && seg.length) { const e = seg[seg.length - 1]; halo(ctx, e[0], e[1], 30, .7, '#cfe0ff', '#ffffff'); }
  ctx.restore(); return pr;
}

// ---------------------------------------------------------------- falling snow (seeded, drawn in screen or world space), box [x, y, w, h]
export function snow(ctx, t, n, box, o = {}) {
  const r = prng(o.seed || 61), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.fillStyle = rgba('#f4f8ff', .8 * a);
  for (let i = 0; i < n; i++) {
    const x0 = r() * box[2], y0 = r() * box[3], v = (o.speed ?? 34) * (.6 + r() * .8), s = .9 + r() * 1.6, ph = r() * 7;
    const y = box[1] + ((y0 + t * v) % box[3]), x = box[0] + ((x0 + Math.sin(t * .7 + ph) * 14 + t * 6) % box[2]);
    ctx.globalAlpha = a * (.45 + .55 * (s - .9) / 1.6); ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- the snowy street at dusk (Alaska, F.10-F.12): ONE continuous ground
// snowStreet(ctx, t, o): o { y (ground line, 690), n (7), seed, you (index of your house), lit(i, t) → 0..1, env(i) → 0..1 an envelope in that
//   mailbox, glint(i) → 0..1, sky (1) }. Returns { houses: [{ x, w, door: [x, y], mail: [x, y] (top of the mailbox) }], y }
// pure layout (the camera needs the mailboxes before anything is drawn): [{ x, w, bh, rh, gap, l, body, mail: [x, y], door }]
export function streetLayout(o = {}) {
  const y = o.y ?? 690, r = prng(o.seed || 77), n = o.n ?? 7, out = []; let x = o.x0 ?? -140;
  for (let i = 0; i < n; i++) { const w = 250 + r() * 90, bh = 150 + r() * 60, rh = 70 + r() * 30, gap = 70 + r() * 40, l = r() < .6 ? .85 : 0, body = mixHex('#2a2f66', '#363a78', r());
    out.push({ x, w, bh, rh, gap, l, body, mail: [x + w * .86, y + 20 - 52], door: [x + w * .5, y - 46] }); x += w + gap; }
  return out;
}
export function snowStreet(ctx, t, o = {}) {
  const y = o.y ?? 690, res = { houses: [], y }, LAY = streetLayout(o);
  if (o.sky !== 0) {   // dusk: indigo above, violet, a cold-rose band at the horizon
    ctx.fillStyle = K.lin(ctx, 0, -200, 0, y, [[0, P.night0], [.45, '#1b1d55'], [.78, '#3b2f6e'], [1, '#6b4a78']]); ctx.fillRect(-W, -H, W * 3, y + H);
    K.stars(ctx, 33, 50, t, [0, 0, W, y * .45], .45);
    // far snowy mountains
    for (const [k, col, amp, base] of [[0, '#4a4f8c', 150, 70], [1, '#363b75', 90, 30]]) {
      const q = prng(90 + k); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-W, y - base + 20);
      const pk = []; for (let x = -200; x <= W + 200; x += 170 + q() * 90) pk.push([x, y - base - amp * (.4 + .6 * q())]);
      let px = -200; for (const [x, yy] of pk) { ctx.lineTo((px + x) / 2, y - base + 10); ctx.lineTo(x, yy); px = x; } ctx.lineTo(W + 200, y - base + 10); ctx.lineTo(W * 2, y + 2); ctx.lineTo(-W, y + 2); ctx.closePath(); ctx.fill();
      if (k === 0) { ctx.fillStyle = rgba('#dfe6ff', .55); for (const [x, yy] of pk) { const hh = (y - base - yy) * .3; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x - hh * .9, yy + hh); ctx.lineTo(x + hh * .9, yy + hh); ctx.closePath(); ctx.fill(); } }
    }
  }
  // the snow ground (pale, cold), a faint warm reflection under the windows
  ctx.fillStyle = K.lin(ctx, 0, y, 0, H, [[0, '#8f9bd0'], [.12, '#5f6aa8'], [1, '#1f2763']]); ctx.fillRect(-W, y, W * 3, H * 2);
  ctx.fillStyle = rgba('#e8eeff', .35); ctx.fillRect(-W, y, W * 3, 3);
  LAY.forEach((hh, i) => {
    const { x, w, bh, rh, gap, body } = hh, l = o.lit ? o.lit(i, t) : hh.l, top = y - bh - rh;
    ctx.fillStyle = body; ctx.fillRect(x, y - bh, w, bh);
    // roof + snow cap
    ctx.fillStyle = mixHex(body, P.night0, .4); ctx.beginPath(); ctx.moveTo(x - 16, y - bh); ctx.lineTo(x + w / 2, top); ctx.lineTo(x + w + 16, y - bh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, top, 0, y - bh, [[0, '#f6f8ff'], [1, '#c3cdf2']]); ctx.beginPath(); ctx.moveTo(x - 20, y - bh + 4); ctx.lineTo(x + w / 2, top - 6); ctx.lineTo(x + w + 20, y - bh + 4); ctx.lineTo(x + w + 6, y - bh + 12); ctx.lineTo(x + w / 2, top + 14); ctx.lineTo(x - 6, y - bh + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9d2f4'; ctx.fillRect(x + w * .7, top + rh * .25, 22, rh * .45); ctx.fillStyle = '#f6f8ff'; ctx.fillRect(x + w * .7 - 3, top + rh * .25 - 6, 28, 8);   // chimney with snow
    for (let k = 0; k < 2; k++) {
      const wx = x + w * (k ? .74 : .18), wy = y - bh * .7; ctx.fillStyle = l > 0 ? mixHex('#2a3570', P.halo0, l) : '#141a44'; ctx.fillRect(wx, wy, 46, 50);
      ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(wx + 21, wy, 4, 50); if (l > .05) halo(ctx, wx + 23, wy + 25, 80, .28 * l, P.halo0, P.core1);
    }
    const dx = x + w * .5 - 22; ctx.fillStyle = '#121840'; ctx.fillRect(dx, y - 92, 44, 92);
    if (l > .05) { ctx.fillStyle = rgba(P.halo0, .5 * l); ctx.fillRect(dx + 8, y - 80, 28, 12); }
    // the mailbox, in front of every house
    const mx = x + w * .86, my = y + 20;
    ctx.fillStyle = '#2a3266'; ctx.fillRect(mx - 3, my - 24, 6, 60);
    ctx.fillStyle = '#3c4a96'; ctx.beginPath(); ctx.roundRect(mx - 24, my - 52, 48, 30, [14, 14, 3, 3]); ctx.fill();
    ctx.fillStyle = '#f2f5ff'; ctx.beginPath(); ctx.roundRect(mx - 26, my - 56, 52, 9, 4); ctx.fill();   // snow on the box
    ctx.fillStyle = '#e2564f'; ctx.fillRect(mx + 22, my - 50, 4, 16);   // the flag
    const ev = clamp(o.env ? o.env(i, t) : 0);
    if (ev > 0) {
      ctx.save(); ctx.globalAlpha *= clamp(ev * 4); K.envelope(ctx, mx - 4, my - 56 - 70 * (1 - expoOut(ev)), 40, { rot: -.12 + .2 * (1 - ev), window: false }); ctx.restore();
      const gl = o.glint ? o.glint(i, t) : 0; if (gl > 0) halo(ctx, mx - 4, my - 60, 70, .55 * gl, GOLD.base, GOLD.core);
    }
    res.houses.push({ x, w, door: [dx + 22, y - 46], mail: [mx, my - 52] });
    // street lamps between some houses
    if (i % 2 === 0) { const lx = x + w + gap / 2; ctx.fillStyle = '#2a3468'; ctx.fillRect(lx - 3, y - 230, 6, 250); ctx.beginPath(); ctx.arc(lx, y - 234, 9, 0, 7); ctx.fillStyle = P.core1; ctx.fill(); halo(ctx, lx, y - 234, 130, .34 + .03 * Math.sin(t * 1.3 + i), P.halo0, P.core0);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, y - 230, 0, y + 40, [[0, rgba(P.halo0, .08)], [1, rgba(P.halo0, .03)]]); ctx.beginPath(); ctx.moveTo(lx - 8, y - 230); ctx.lineTo(lx + 8, y - 230); ctx.lineTo(lx + 100, y + 40); ctx.lineTo(lx - 100, y + 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
  });
  return res;
}

// ---------------------------------------------------------------- an oil derrick (flat lattice tower + a pump head), (x, y) = foot centre
export function derrick(ctx, t, x, y, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 3, h * .45, 8, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = mixHex('#7f93d6', '#2a3570', .25); ctx.lineWidth = Math.max(2, h * .018); ctx.lineJoin = 'round';
  const bw = h * .3, tw = h * .05; ctx.beginPath(); ctx.moveTo(x - bw, y); ctx.lineTo(x - tw, y - h); ctx.lineTo(x + tw, y - h); ctx.lineTo(x + bw, y);
  for (let k = 1; k < 7; k++) { const f0 = (k - 1) / 7, f1 = k / 7, w0 = lerp(bw, tw, f0), w1 = lerp(bw, tw, f1); ctx.moveTo(x - w0, y - h * f0); ctx.lineTo(x + w1, y - h * f1); ctx.moveTo(x + w0, y - h * f0); ctx.lineTo(x - w1, y - h * f1); ctx.moveTo(x - w1, y - h * f1); ctx.lineTo(x + w1, y - h * f1); }
  ctx.stroke();
  ctx.fillStyle = '#26306a'; ctx.fillRect(x - tw * 2.2, y - h - h * .05, tw * 4.4, h * .06);
  // a small pumpjack at the foot, nodding
  const px = x + h * .55, py = y, an = .22 * Math.sin(t * 1.6);
  ctx.fillStyle = '#26306a'; ctx.beginPath(); ctx.moveTo(px - h * .1, py); ctx.lineTo(px, py - h * .28); ctx.lineTo(px + h * .1, py); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(px, py - h * .28); ctx.rotate(an); ctx.fillStyle = '#34408a'; ctx.fillRect(-h * .26, -h * .025, h * .44, h * .05); ctx.beginPath(); ctx.arc(-h * .26, 0, h * .055, 0, 7); ctx.fill(); ctx.restore();
  if (o.glow > 0) halo(ctx, x, y - h * .2, h * .8, .35 * o.glow, GOLD.base, GOLD.core);
  ctx.restore();
}

// ---------------------------------------------------------------- the fund's vault door. At detail 0 (and r = FUND.r) it is exactly the coin of seamFund.
// o { detail 0..1 (the rim, bolts, handle), bolts 0..1 (slide in = locked), turn (handle angle, rad), flash 0..1, haloA (.5) }
export function vault(ctx, t, x, y, r, o = {}) {
  const p = 1 + .015 * Math.sin(t * 1.9), d = clamp(o.detail ?? 1), rr = r * p;
  halo(ctx, x, y, r * 3.2, o.haloA ?? .5, GOLD.base, GOLD.core);
  if (d > 0) {   // the heavy outer rim of the door
    ctx.save(); ctx.globalAlpha *= d; ctx.fillStyle = K.lin(ctx, x - rr * 1.2, y - rr * 1.2, x + rr * 1.2, y + rr * 1.2, [[0, '#6b4a1a'], [1, '#2a1c0c']]); ctx.beginPath(); ctx.arc(x, y, rr * 1.16, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.save(); ctx.fillStyle = K.lin(ctx, x - r, y - r, x + r, y + r, [[0, GOLD.lit], [.55, GOLD.base], [1, GOLD.deep]]);
  ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, rr * .78, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  if (d > 0) {
    ctx.save(); ctx.globalAlpha *= d;
    const b = clamp(o.bolts ?? 0);
    for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2 + Math.PI / 8, rb = rr * lerp(1.08, .92, expoOut(b)); ctx.fillStyle = mixHex(GOLD.deep, GOLD.lit, .3 + .4 * b); ctx.beginPath(); ctx.arc(x + Math.cos(an) * rb, y + Math.sin(an) * rb, rr * .055, 0, 7); ctx.fill(); }
    ctx.translate(x, y); ctx.rotate(o.turn ?? 0); ctx.strokeStyle = GOLD.deep; ctx.lineCap = 'round'; ctx.lineWidth = rr * .07;
    for (let i = 0; i < 3; i++) { const an = i / 3 * Math.PI * 2 - Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * rr * .52, Math.sin(an) * rr * .52); ctx.stroke(); ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.arc(Math.cos(an) * rr * .55, Math.sin(an) * rr * .55, rr * .07, 0, 7); ctx.fill(); }
    ctx.fillStyle = mixHex(GOLD.deep, GOLD.base, .4); ctx.beginPath(); ctx.arc(0, 0, rr * .14, 0, 7); ctx.fill();
    ctx.restore();
  }
  if (o.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .8 * o.flash); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, rr * (1.18 + .25 * (1 - o.flash)), 0, 7); ctx.stroke(); ctx.restore(); }
  return { x, y, r: rr };
}

// ---------------------------------------------------------------- a gold share token (a tiny fund coin); u 0..1 grows in
export function token(ctx, x, y, r, u = 1, o = {}) {
  if (u <= 0) return; const e = expoOut(u), rr = r * e;
  halo(ctx, x, y, rr * 3.2, .45 * (o.glow ?? 1), GOLD.base, GOLD.core);
  ctx.save(); ctx.fillStyle = K.lin(ctx, x - rr, y - rr, x + rr, y + rr, [[0, GOLD.lit], [.55, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = Math.max(1, rr * .12); ctx.beginPath(); ctx.arc(x, y, rr * .72, 0, 7); ctx.stroke(); ctx.restore();
}

// ---------------------------------------------------------------- particles running along a polyline (gold value, boxes of output)
// pts (screen polyline) · head 0..1 (how far the stream has come) · n · speed (path fractions / s) · o { col, core, size, box (draw squares), tail (fade near the start) }
export function flowAlong(ctx, t, pts, head, n, speed, o = {}) {
  if (head <= 0 || pts.length < 2) return; const r = prng(o.seed || 5), L = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const off = r(), jit = (r() - .5) * (o.spread ?? 10), sz = (o.size ?? 9) * (.7 + r() * .6);
    const f = ((t * speed + off) % 1 + 1) % 1; if (f > head || f < (o.from ?? 0)) continue;
    const q = f * L, j = Math.min(L - 1, Math.floor(q)), g = q - j, x = lerp(pts[j][0], pts[j + 1][0], g), y = lerp(pts[j][1], pts[j + 1][1], g);
    const col = o.colAt ? o.colAt(f) : (o.col || GOLD.base), a = clamp((head - f) * 12) * (o.a ?? 1);
    ctx.save(); ctx.globalAlpha *= a;
    if (o.box) { ctx.translate(x, y + jit); ctx.rotate(r() * 6 + t * .6); ctx.fillStyle = col; ctx.fillRect(-sz / 2, -sz / 2, sz, sz); }
    else halo(ctx, x, y + jit, sz * 2, .8, col, o.core || GOLD.core);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- a counter whose visibility k sinks it out through its rise mask (the text glow's
// shadow ignores globalAlpha on this canvas, so serif type must never be faded with globalAlpha: fade it with its rise instead)
export function count(ctx, t, o) {
  const u = clamp(o.u ?? 1), k = clamp(o.k ?? 1); if (u <= 0 || k <= 0) return null; const v = lerp(o.from ?? 0, o.to, expoOut(u)), dec = o.dec ?? 0;
  const s = (o.prefix ?? '') + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (o.suffix ?? '');
  return K.big(ctx, s, o.x, o.y, o.size ?? 140, span(u, 0, .25) * k, { align: o.align, warm: o.warm, col: o.col });
}
