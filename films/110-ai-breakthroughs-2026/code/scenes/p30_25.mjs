// Film 110 · PLACES 30–25 (1:02–3:57) · builder A. One shot per new image (id = its first row), every boundary has a carrier from the
// shot before (MOTION.md §6): H.23 roof edge → the ground line (lineOpen, in h.mjs) · the surface trace splits into the station strips ·
// the lifted gold pattern becomes the timeline axis · newspaper slides in · the pulsing fault → the deep ocean (vertical pan) · the clicks
// carry the pan to the ear · the flat line clones into 1,000 rows · portal into one click · pull into the comparison board · formant bands
// open as the lab's vial shelves · portal into the vials (tree) · portal into the page (blueprint) · iris particle → virus · pull into the
// clinic poster · portal into the shield · iris particle → the bottle in the bin (MR1 hard cut, same bottle) · pull into a grid cell · pull
// into the bin · iris bead → alveolus · portal into a scar · the gold line becomes the trial track · slide to the desk · the hunch light →
// place 24 (p24_19.mjs). Helpers shared with p24_19.mjs are exported below (private to builder A; the kit stays untouched).
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
import { PN, lineOpen, toClip } from './common.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, clamp, lerp, span, sineIO, quartIO, expoOut, rise, on, live, at, shot, FN, caps, big, T, rgba, mixHex,
  lin, rad, halo, drift, prng, hash01, back, measure, machine, personA, youA, PULL, PORT, IRIS, SLIDE, CUT, mrPre } = K;

// ======================================================================= shared helpers (exported for p24_19.mjs)
export const H01 = hash01;
// the place number rising out of a line: o.clip = [x, y, w, h] (only inside it), o.to (leave), o.size, o.align
export const PNc = (id, n, x, y, o = {}) => FN(id, (ctx, t, u) => { if (o.clip) { ctx.save(); ctx.beginPath(); ctx.rect(...o.clip); ctx.clip(); }
  K.placeNum(ctx, n, x, y, u, o); if (o.clip) ctx.restore(); }, { d: o.d ?? .8, to: o.to });
// a big gold number as said (no count-up), rising
export const gnum = (ctx, s, x, y, size, u, o = {}) => { if (u <= 0) return; big(ctx, [[s, o.warm ?? .9]], x, y, size, u, { align: o.align || 'center' }); };
// polyline with a soft glow (lighter): pts [[x, y], …]
export function glowPath(ctx, pts, col, w, a = 1, o = {}) {
  if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  if (o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(); ctx.strokeStyle = rgba(col, .22 * a); ctx.lineWidth = w * (o.gw ?? 5); ctx.stroke(); ctx.restore(); }
  path(); ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); ctx.restore();
}
// a dashed frame that draws itself around its edge (u) and then marches. o { col, r, a, lw }
export function dashFrame(ctx, x, y, w, h, u, t, o = {}) {
  if (u <= 0) return; const r = o.r ?? 14, k = sineIO(clamp(u)); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || rgba(P.cream, .75); ctx.lineWidth = o.lw ?? 3;
  ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 18;
  if (k < 1) { const cx = x + w / 2, cy = y + h / 2, R = Math.hypot(w, h); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.closePath(); ctx.clip(); }
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke(); ctx.restore();
}
// an arrow that grows from (x1, y1) to (x2, y2). o { col, lw, hs, a, curve (bend in px) }
export function arrowG(ctx, x1, y1, x2, y2, u, o = {}) {
  if (u <= 0) return; const k = sineIO(u), bend = o.curve ?? 0, mx = (x1 + x2) / 2 - (y2 - y1) * bend / Math.hypot(x2 - x1, y2 - y1 || 1), my = (y1 + y2) / 2 + (x2 - x1) * bend / Math.hypot(x2 - x1 || 1, y2 - y1);
  const B = (s) => [(1 - s) ** 2 * x1 + 2 * (1 - s) * s * mx + s * s * x2, (1 - s) ** 2 * y1 + 2 * (1 - s) * s * my + s * s * y2];
  const pts = []; for (let i = 0; i <= 30 * k; i++) pts.push(B(i / 30)); pts.push(B(k)); const col = o.col || P.cream, lw = o.lw ?? 5;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; glowPath(ctx, pts, col, lw, 1, { gw: 3 });
  if (k > .1) { const [ex, ey] = B(k), [px, py] = B(Math.max(0, k - .04)), an = Math.atan2(ey - py, ex - px), hs = o.hs ?? 22; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * 6, ey + Math.sin(an) * 6);
    ctx.lineTo(ex - Math.cos(an - .5) * hs, ey - Math.sin(an - .5) * hs); ctx.lineTo(ex - Math.cos(an + .5) * hs, ey - Math.sin(an + .5) * hs); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// the amber strike through something (a claim that did not hold / "not this")
export function strikeA(ctx, x, y, w, u, o = {}) { if (u <= 0) return; const k = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(AMBER.base, .3); ctx.lineWidth = (o.lw ?? 9) * 2.6; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x + w * k, y - 6 * k + (o.tilt ?? 0) * k); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = AMBER.lit; ctx.lineWidth = o.lw ?? 9; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x + w * k, y - 6 * k + (o.tilt ?? 0) * k); ctx.stroke(); ctx.restore(); }
// another person (indigo silhouette, warm amber rim + a soft amber glow behind): the "amber figures" of shots.md
export function personW(ctx, x, y, h, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return null; if (o.glow !== 0) halo(ctx, x, y - h * .55, h * .9, .16 * a * (o.glow ?? 1), AMBER.base, AMBER.lit);
  return personA(ctx, x, y, h, { pose: 'stand', light: 1, back: .45, rim: AMBER.base, ...o, a }); }
// a researcher (she): an amber-rimmed figure in a long coat, hair tied back in a bun
export function researcher(ctx, x, y, h, t, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return; const dir = o.dir ?? 1;
  personW(ctx, x, y, h, { long: true, ...o });
  ctx.save(); ctx.globalAlpha *= a; const bx = x - dir * h * .068, by = y - h * .915; ctx.fillStyle = mixHex(P.night0, '#000', .1); ctx.beginPath(); ctx.ellipse(bx, by, h * .036, h * .032, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = Math.max(1, h * .006); ctx.beginPath(); ctx.arc(bx, by, h * .036, Math.PI * (dir > 0 ? .8 : -.2), Math.PI * (dir > 0 ? 1.6 : .6)); ctx.stroke(); ctx.restore(); }
// the hunch / a thought: a small gold light with a halo. o { a, r }
export function thought(ctx, x, y, r, t, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return; const b = 1 + .06 * Math.sin(t * 2.3 + x);
  halo(ctx, x, y, r * 5.5 * b, .55 * a, GOLD.base, GOLD.core); halo(ctx, x, y, r * 1.8, .8 * a, GOLD.lit, '#fffdf2');
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(x, y, r * .55, 0, 7); ctx.fill(); ctx.restore(); }
// the machine disc (calm, no pupil)
export const disc = (ctx, x, y, r, t, o = {}) => machine(ctx, x, y, r, t, { think: .6, pupil: false, ...o });
// a dark explainer ground with one pool of light
export const nightBg = (glow = [960, 470, 1000, .42], o = {}) => (ctx, t) => K.ground(ctx, t, { glow, stars: 40, ...o });
// -------- carriers (fn): B opens out of a line / several bands of A, or the camera pans
// bandOpen(y, ys): one line of A at screen y splits into lines that travel to ys (B's rows) while B opens between the outermost of them
export const bandOpen = (y, ys, o = {}) => ({ k: 'fn', lead: o.lead ?? .45, dur: o.dur ?? 1.1, fn: (ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)), lo = Math.min(...ys), hi = Math.max(...ys), top = lerp(y, lo - (o.pad ?? 60), e), bot = lerp(y, hi + (o.pad ?? 60), e), f = smooth2(span(u, .55, 1));
  dA(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(0, lerp(top, -40, f), W, lerp(bot, H + 40, f) - lerp(top, -40, f)); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const yy of ys) { const yl = lerp(y, yy, e); ctx.fillStyle = rgba(o.col || P.cream, .75 * (1 - f)); ctx.fillRect(0, yl - 1.5, W, 3); } ctx.restore(); } });
const smooth2 = (x) => x * x * (3 - 2 * x);
// blinds(ys): horizontal bands of A (at screen ys) widen into B (a band per y, staggered), until B fills the frame
export const blinds = (ys, o = {}) => ({ k: 'fn', lead: o.lead ?? .5, dur: o.dur ?? 1.15, fn: (ctx, u, dA, dB) => {
  dA(ctx); const n = ys.length, gap = H / n;
  ctx.save(); ctx.beginPath(); ys.forEach((yy, i) => { const k = quartIO(clamp(u * 1.25 - i * .25 / n)), hh = k * (gap * 1.2 + 20); ctx.rect(0, yy - hh / 2 - k * k * 60, W, hh + k * k * 120); }); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ys.forEach((yy, i) => { const k = quartIO(clamp(u * 1.25 - i * .25 / n)), hh = k * (gap * 1.2 + 20); ctx.fillStyle = rgba(o.col || GOLD.lit, .7 * (1 - k)); ctx.fillRect(0, yy - hh / 2 - k * k * 60 - 1, W, 2.5); ctx.fillRect(0, yy + hh / 2 + k * k * 60 - 1, W, 2.5); }); ctx.restore(); } });
// vPan: the camera tilts down (A slides up, B comes up from below), o.carrier(ctx, u, t) on top
export const vPan = (o = {}) => ({ k: 'fn', lead: o.lead ?? .55, dur: o.dur ?? 1.25, fn: (ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)), d = (o.dir ?? -1) * H;
  ctx.save(); ctx.translate(0, d * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, -d * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t, e); } });
// hPan: the camera pans sideways following a travelling object (o.carrier draws it on top), A out one side, B in from the other
export const hPan = (o = {}) => ({ k: 'fn', lead: o.lead ?? .5, dur: o.dur ?? 1.1, fn: (ctx, u, dA, dB, t) => {
  const e = (o.ease || quartIO)(clamp(u)), d = (o.dir ?? -1) * W;
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t, e); } });
// shake offset after an impact at t0 (a hard accent: ~3 frames big, then dies)
export const shake = (t, t0, amp = 10) => { const d = t - t0; if (d < 0 || d > .9) return [0, 0]; const k = amp * Math.exp(-d * 6.5); return [k * Math.sin(d * 71), k * .7 * Math.cos(d * 57)]; };

// ======================================================================= PLACE 30 · the ground (30.01–30.13)
const GY = 540;   // the ground line (H.23's roof edge lands here)
const SKY30 = (() => { const r = prng(3001), far = [], near = [], win = []; let x = -420;
  while (x < 2340) { const w = 30 + r() * 70, h = 30 + r() * 90; far.push([x, w, h]); x += w + 2 + r() * 6; }
  x = -440; while (x < 2360) { const w = 50 + r() * 110, h = 50 + r() * 190 * (Math.abs(x - 960) < 300 ? .55 : 1), b = [x, w, h, r() < .25 ? 20 + r() * 34 : 0]; near.push(b);
    for (let k = 0; k < Math.round(w * h / 700); k++) if (r() < .55) win.push([x + 6 + r() * (w - 16), GY - h + 10 + r() * (h - 20), r(), r() * 6.3]); x += w + 3 + r() * 8; }
  return { far, near, win }; })();
function skyline(ctx, t, y0, o = {}) {   // the city standing on the line y0 (warm windows), flicker 0..1
  const fl = o.flicker ?? 0, dy = y0 - GY;
  for (const [x, w, h] of SKY30.far) { ctx.fillStyle = '#16276a'; ctx.fillRect(x, y0 - h - 18, w, h + 18); }
  for (const [x, w, h, ant] of SKY30.near) { ctx.fillStyle = lin(ctx, 0, y0 - h, 0, y0, [[0, '#0f1b52'], [1, '#0a1240']]); ctx.fillRect(x, y0 - h, w, h);
    ctx.fillStyle = rgba('#3a5cc0', .25); ctx.fillRect(x, y0 - h, w, 2); if (ant) { ctx.fillStyle = '#0d1847'; ctx.fillRect(x + w * .5 - 2, y0 - h - ant, 4, ant); halo(ctx, x + w * .5, y0 - h - ant, 8, .3 + .25 * Math.sin(t * 1.7 + x), AMBER.base, AMBER.lit); } }
  for (const [x, y, f, ph] of SKY30.win) { if (f > (o.warm ?? .5)) continue; let a = .55 + .12 * Math.sin(t * .4 + ph); if (fl > 0) a *= 1 - fl * (.5 + .5 * Math.sign(Math.sin(t * 31 + ph * 7))) * .85; ctx.fillStyle = rgba(AMBER.lit, a); ctx.fillRect(x, y + dy, 8, 10); }
}
const STRATA = ['#24357a', '#1c2b68', '#16235a', '#111c4c', '#0c153d', '#080e2e'];
const layerY = (k, x, y0) => y0 + [0, 34, 112, 214, 330, 470, 650][k] + (k ? 9 * Math.sin(x * .0042 + k * 1.7) + 5 * Math.sin(x * .011 + k) : 0);
// the ground in cross-section under y0: strata, pebbles, a fault at fx (the right block drops by `drop`), o { drop, pulse 0..1, glow }
function strata(ctx, t, y0, o = {}) {
  const fx = o.fx ?? 1180, drop = o.drop ?? 6, fault = (y) => fx - (y - y0) * .23 + 10 * Math.sin((y - y0) * .03);
  const side = (right) => { ctx.save(); ctx.beginPath(); if (right) { ctx.moveTo(fault(y0), y0); for (let y = y0; y <= y0 + 900; y += 30) ctx.lineTo(fault(y), y); ctx.lineTo(2400, y0 + 900); ctx.lineTo(2400, y0); }
      else { ctx.moveTo(-500, y0); ctx.lineTo(fault(y0), y0); for (let y = y0; y <= y0 + 900; y += 30) ctx.lineTo(fault(y), y); ctx.lineTo(-500, y0 + 900); } ctx.closePath(); ctx.clip();
    const dd = right ? drop : 0;
    for (let k = 0; k < 6; k++) { ctx.fillStyle = STRATA[k]; ctx.beginPath(); ctx.moveTo(-500, layerY(k, -500, y0) + dd); for (let x = -500; x <= 2400; x += 40) ctx.lineTo(x, layerY(k, x, y0) + (k ? dd : 0));
      for (let x = 2400; x >= -500; x -= 40) ctx.lineTo(x, layerY(k + 1, x, y0) + dd); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba('#5a78d0', .14); ctx.lineWidth = 2; ctx.beginPath(); for (let x = -500; x <= 2400; x += 40) { const yy = layerY(k + 1, x, y0) + dd; x === -500 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
    const r = prng(right ? 3011 : 3012); ctx.fillStyle = rgba('#8ea4e6', .12); for (let i = 0; i < 260; i++) { const x = -500 + r() * 2900, y = y0 + 40 + r() * 800, s = 1.5 + r() * 3.5; ctx.beginPath(); ctx.ellipse(x, y + dd, s * 1.6, s, r() * 3, 0, 7); ctx.fill(); }
    ctx.restore(); };
  side(false); side(true);
  ctx.strokeStyle = rgba('#03061a', .9); ctx.lineWidth = 5; ctx.beginPath(); for (let y = y0; y <= y0 + 900; y += 30) (y === y0 ? ctx.moveTo(fault(y), y) : ctx.lineTo(fault(y), y + drop * .5)); ctx.stroke();
  const pu = o.pulse ?? 0; if (pu > 0) {   // the fault pulses gold: dashes running down, a glow along it
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.base, .22 * pu); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); for (let y = y0; y <= y0 + 900; y += 30) (y === y0 ? ctx.moveTo(fault(y), y) : ctx.lineTo(fault(y), y + drop * .5)); ctx.stroke();
    for (let i = 0; i < 9; i++) { const ph = ((t * .55 + i / 9) % 1), y = y0 + ph * 880, a = pu * Math.sin(Math.PI * ph); halo(ctx, fault(y), y + drop * .5, 34, .7 * a, GOLD.base, GOLD.core); }
    ctx.strokeStyle = rgba(GOLD.lit, .85 * pu); ctx.lineWidth = 3; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 90; ctx.beginPath(); for (let y = y0; y <= y0 + 900; y += 30) (y === y0 ? ctx.moveTo(fault(y), y) : ctx.lineTo(fault(y), y + drop * .5)); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    const g = prng(3013); for (let i = 0; i < 16; i++) { const y = y0 + 60 + g() * 760, x = fault(y) + (g() - .5) * 140, k = pu * (.5 + .5 * Math.sin(t * 3 + i * 1.7)); halo(ctx, x, y, 14, .6 * k, GOLD.base, GOLD.core); } }
  // the surface: a thin gold line (lit from the city)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y0 - 14, 0, y0 + 14, [[0, rgba(GOLD.base, 0)], [.5, rgba(GOLD.lit, .35 * (o.glow ?? 1))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-500, y0 - 14, 2900, 28); ctx.restore();
  ctx.fillStyle = rgba(GOLD.lit, .95 * (o.glow ?? 1)); ctx.fillRect(-500, y0 - 1.5, 2900, 3);
}
// a seismogram trace along y from x0 to the pen head xh; spikes [{ x, a (height), w }]; o { col, lw, noise }
function trace(ctx, t, x0, xh, y, spikes = [], o = {}) {
  if (xh <= x0) return; const pts = [], n = o.noise ?? 3.2;
  for (let x = x0; x <= xh; x += 3) { let v = n * (Math.sin(x * .9 + 1.3) * .6 + Math.sin(x * 2.3) * .4) * (.6 + .4 * Math.sin(x * .05));
    for (const s of spikes) { const d = x - s.x; if (d > -4 && d < s.w) v += s.a * Math.exp(-d / (s.w * .32)) * Math.sin(d * (s.f ?? .55)) * clamp((d + 4) / 6); } pts.push([x, y - v]); }
  glowPath(ctx, pts, o.col || '#e6ecfb', o.lw ?? 2.6, o.a ?? .92, { gw: 3 });
  const [hx, hy] = pts[pts.length - 1]; halo(ctx, hx, hy, 22, .7 * (o.a ?? 1), AMBER.base, AMBER.core); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(hx, hy, 4, 0, 7); ctx.fill();
}

// ---------------------------------------------------------------- the station: strips flow into the disc (30.04–30.08)
const ST = { x0: 330, x1: 1150, disc: [1430, 540], r: 74, ys: [300, 380, 460, 540, 620, 700, 780] };
const STR = ST.ys.map((y, i) => ({ y, sp: 560 + i * 22 + (H01(i * 7 + 1) - .5) * 30, fl: 0 }));   // the big quake on each strip (paper x) arrives a little later down the row
function station(ctx, t, s, o = {}) {
  const flow = o.flow ?? 0, dim = o.dim ?? 0, gold = o.gold ?? 0, conn = o.conn ?? 0;
  // the recorder rack (the station): a dark panel, seven slots with pens
  ctx.fillStyle = lin(ctx, 120, 0, 330, 0, [[0, '#0b123a'], [1, '#141f55']]); ctx.beginPath(); ctx.roundRect(120, 240, 210, 600, 14); ctx.fill();
  ctx.fillStyle = rgba('#5a78d0', .3); ctx.fillRect(120, 240, 210, 3);
  ST.ys.forEach((y, i) => { ctx.fillStyle = '#060a22'; ctx.fillRect(300, y - 24, 34, 48); const pa = Math.sin(t * 9 + i * 1.3) * 7 + Math.sin(t * 23 + i) * 3; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(170, y - 10); ctx.lineTo(316, y + pa); ctx.stroke(); halo(ctx, 316, y + pa, 10, .5, AMBER.base, AMBER.core); });
  const lit = rgba(P.cream, 1);
  // the strips (paper), then their threads into the disc
  ST.ys.forEach((y, i) => {
    const off = flow, a = 1 - .6 * dim;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = lin(ctx, 0, y - 22, 0, y + 22, [[0, mixHex(PAPER.body, NIGHT.c, .5)], [1, mixHex(PAPER.body, NIGHT.b, .62)]]); ctx.fillRect(ST.x0, y - 21, ST.x1 - ST.x0, 42);
    ctx.fillStyle = rgba(PAPER.ink, .25); for (let gx = ST.x0 + ((off * 1) % 60); gx < ST.x1; gx += 60) ctx.fillRect(gx, y - 21, 1, 42);
    ctx.save(); ctx.beginPath(); ctx.rect(ST.x0, y - 21, ST.x1 - ST.x0, 42); ctx.clip();
    const pts = []; for (let x = ST.x0; x <= ST.x1; x += 3) { const px = x - off; let v = 2.6 * (Math.sin(px * .7 + i * 2) * .6 + Math.sin(px * 1.9 + i) * .4);
      const d = px - STR[i].sp; if (d > -3 && d < 130) v += 17 * Math.exp(-d / 42) * Math.sin(d * .5); const g = px - (STR[i].sp - 150); if (g > 0 && g < 60) v += 3.5 * Math.sin(g * 1.3) * Math.sin(Math.PI * g / 60);
      pts.push([x, y - v]); }
    ctx.strokeStyle = rgba(PAPER.ink, .95); ctx.lineWidth = 2.3; ctx.beginPath(); pts.forEach(([x, yy], j) => (j ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke();
    ctx.restore(); ctx.restore();
    // thread into the disc (data flowing in)
    const [dx, dy] = ST.disc, c1 = [ST.x1 + 140, y], c2 = [dx - 160, lerp(y, dy, .7)];
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
    const grd = lin(ctx, ST.x1, 0, dx, 0, [[0, mixHex(PAPER.body, NIGHT.c, .5)], [1, CYAN.body]]); ctx.strokeStyle = grd;
    for (let w = 0; w < 2; w++) { ctx.lineWidth = w ? 3 : 14; ctx.globalAlpha = a * (w ? .9 : .25); ctx.beginPath(); ctx.moveTo(ST.x1, y); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], dx - ST.r * .8, dy + (y - dy) * .18); ctx.stroke(); }
    ctx.restore();
    for (let k = 0; k < 3; k++) { const ph = (t * .7 + i * .13 + k / 3) % 1, B = (q) => [(1 - q) ** 3 * ST.x1 + 3 * (1 - q) ** 2 * q * c1[0] + 3 * (1 - q) * q * q * c2[0] + q ** 3 * (dx - ST.r * .8), (1 - q) ** 3 * y + 3 * (1 - q) ** 2 * q * c1[1] + 3 * (1 - q) * q * q * c2[1] + q ** 3 * (dy + (y - dy) * .18)];
      const [px, py] = B(ph); halo(ctx, px, py, 12, .7 * a * Math.sin(Math.PI * ph), CYAN.body, CYAN.core); }
  });
  disc(ctx, ...ST.disc, ST.r, t, { think: o.think ?? .5 });
  // the gold flickers before each big quake, and the line that connects them (the pattern)
  const lift = o.lift ?? 0; if (gold > 0) {
    const P0 = ST.ys.map((y, i) => [STR[i].sp - 120 + flow, y]);
    ctx.save(); ctx.translate(0, -lift * 150); const sc = 1 + .08 * lift; ctx.translate(800 * (1 - sc), 540 * (1 - sc)); ctx.scale(sc, sc);
    if (lift > 0) halo(ctx, 800, 540, 420, .25 * lift, GOLD.base, GOLD.lit);
    P0.forEach(([x, y], i) => { const k = clamp(gold * 1.6 - i * .1); if (k <= 0) return; for (let j = 0; j < 4; j++) { const xx = x - 28 + j * 16 + 3 * Math.sin(t * 5 + j + i), yy = y + 6 * Math.sin(j * 2.1 + i), kk = k * (.6 + .4 * Math.sin(t * 6 + j * 1.9 + i)); halo(ctx, xx, yy, 16, .75 * kk, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, kk); ctx.fillRect(xx - 2, yy - 2, 4, 4); } });
    if (conn > 0) { const n = P0.length - 1, e = conn * n, pts = [P0[0]]; for (let i = 1; i <= n; i++) { if (e >= i) pts.push(P0[i]); else { const f = e - (i - 1); if (f > 0) pts.push([lerp(P0[i - 1][0], P0[i][0], f), lerp(P0[i - 1][1], P0[i][1], f)]); break; } }
      glowPath(ctx, pts, GOLD.lit, 3.5 + 2 * lift, .95, { gw: 6 }); }
    ctx.restore(); }
}

// ---------------------------------------------------------------- the five big quakes on a timeline (30.09–30.11)
const AX = { y: 470, x0: 200, x1: 1720, q: [380, 640, 960, 1230, 1520], warn: [0, 2, 3] };
function quakeMark(ctx, x, y, u, t) {   // a seismic burst standing on the axis
  if (u <= 0) return; const k = expoOut(u), h = 170 * k; ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  const pts = []; for (let i = 0; i <= 26; i++) { const p = i / 26, a = Math.sin(Math.PI * p) ** 1.4; pts.push([x - 34 + p * 68, y - (i % 2 ? 1 : -1) * a * h * .55 - a * h * .25]); }
  glowPath(ctx, pts, '#e6ecfb', 2.6, .95, { gw: 3 }); ctx.fillStyle = rgba(P.cream, .9); ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------- the street with the newspaper scraps, the ground under it (30.12–30.13)
const SY = 560;
function scrap(ctx, x, y, w, h, rot, o = {}) {   // a torn newspaper scrap
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= o.a ?? 1; const r = prng(o.seed ?? 1);
  ctx.fillStyle = rgba('#000', .3); ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex(PAPER.lit, '#c8bfa4', .25)], [1, mixHex(PAPER.body, '#a99f86', .4)]]);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); for (let i = 1; i <= 8; i++) ctx.lineTo(-w / 2 + w * i / 8, -h / 2 + (r() - .5) * 10); for (let i = 1; i <= 6; i++) ctx.lineTo(w / 2 + (r() - .5) * 10, -h / 2 + h * i / 6);
  for (let i = 7; i >= 0; i--) ctx.lineTo(-w / 2 + w * i / 8, h / 2 + (r() - .5) * 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink, .32); for (let i = 0; i < (o.lines ?? 6); i++) { const yy = -h / 2 + (o.head ? h * .5 : 22) + i * 16; if (yy > h / 2 - 10) break; for (let c = 0; c < 3; c++) ctx.fillRect(-w / 2 + 16 + c * (w - 32) / 3, yy, (w - 32) / 3 - 12, 4); }
  if (o.head) { T(ctx, o.head, 0, -h / 2 + h * .33, { size: o.hs ?? 64, serif: true, col: mixHex(PAPER.ink, '#000', .2), align: 'center' }); ctx.fillStyle = rgba(PAPER.ink, .6); ctx.fillRect(-w / 2 + 16, -h / 2 + 16, w - 32, 2.5); }
  ctx.restore();
}
function street30(ctx, t, o = {}) {
  K.ground(ctx, t, { glow: [960, 300, 1100, .4], stars: 50 });
  skyline(ctx, t, SY, { warm: .45 });
  ctx.fillStyle = '#0b1338'; ctx.fillRect(-500, SY - 6, 2900, 14); ctx.fillStyle = rgba('#5a78d0', .35); ctx.fillRect(-500, SY - 6, 2900, 2);
  for (const lx of [380, 1460]) { ctx.fillStyle = '#0a1238'; ctx.fillRect(lx - 4, SY - 190, 8, 190); ctx.fillRect(lx - 4, SY - 190, 46, 6); halo(ctx, lx + 40, SY - 180, 70, .5, AMBER.base, AMBER.lit); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, SY - 180, 0, SY, [[0, rgba(AMBER.base, .14)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.moveTo(lx + 30, SY - 180); ctx.lineTo(lx + 50, SY - 180); ctx.lineTo(lx + 130, SY); ctx.lineTo(lx - 50, SY); ctx.closePath(); ctx.fill(); ctx.restore(); }
  strata(ctx, t, SY + 8, { fx: 1120, drop: 22, pulse: o.pulse ?? 0, glow: .55 });
  youA(ctx, 820 + drift(t, 1.5, 2), SY, 150, { pose: 'stand', dir: 1, look: o.look ?? .2, view: 'side', light: 1, back: .5 });
}

// ======================================================================= PLACE 29 · the deep ocean, sperm whale clicks (29.01–29.10)
function ocean(ctx, t, o = {}) {
  const dk = o.dark ?? 0; ctx.fillStyle = lin(ctx, 0, -300, 0, 1300, [[0, mixHex('#1a4796', '#081a4e', dk)], [.45, mixHex('#0c2766', '#050f36', dk)], [1, mixHex('#040b2a', '#02061a', dk)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) { const x = -100 + i * 400 + 60 * Math.sin(t * .13 + i * 1.7), sw = 90 + 60 * H01(i + 40), a = (.07 + .05 * Math.sin(t * .4 + i)) * (1 - dk);
    ctx.fillStyle = lin(ctx, 0, -100, 0, 1000, [[0, rgba('#9fc4ff', a)], [1, rgba('#9fc4ff', 0)]]); ctx.beginPath(); ctx.moveTo(x, -100); ctx.lineTo(x + sw, -100); ctx.lineTo(x + sw + 260, 1100); ctx.lineTo(x + 180, 1100); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const r = prng(2901); ctx.fillStyle = rgba('#c9d8ff', .5 * (1 - .5 * dk)); for (let i = 0; i < 150; i++) { const x0 = r() * 2400 - 240, y0 = r() * 1300 - 110, sp = 4 + r() * 8, x = ((x0 + t * sp * .6) % 2400 + 2400) % 2400 - 240, y = ((y0 - t * sp) % 1300 + 1300) % 1300 - 110, s = .8 + r() * 1.6; ctx.globalAlpha = .25 + .4 * r(); ctx.fillRect(x, y, s, s); }
  ctx.globalAlpha = 1;
}
// the sperm whale: a long flat silhouette, blunt square head to the right; (x, y) = centre of the head front, L = body length, o { a, phase, dark }
const WHALE = (() => {   // outline as top and bottom edges over the body (p 0 = head front, 1 = fluke notch), in units of L
  const top = [[0, -.075], [.02, -.095], [.08, -.104], [.2, -.106], [.3, -.098], [.38, -.088], [.46, -.08], [.52, -.085], [.56, -.07], [.62, -.062], [.68, -.05], [.74, -.045], [.8, -.034], [.86, -.025], [.9, -.018], [.94, -.012]];
  const bot = [[0, .02], [.03, .05], [.1, .062], [.16, .068], [.26, .074], [.36, .07], [.46, .058], [.56, .044], [.66, .03], [.74, .02], [.82, .012], [.9, .006], [.94, .004]];
  return { top, bot };
})();
function whale(ctx, x, y, L, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const ph = o.phase ?? t * 1.3, bend = (p) => Math.sin(ph - p * 2.2) * .03 * p * p;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(-L, L);   // the head points right (+x), body extends left
  const pts = [...WHALE.top.map(([p, v]) => [p, v + bend(p)]), [.97, -.006 + bend(.97)], ...WHALE.bot.slice().reverse().map(([p, v]) => [p, v + bend(p)])];
  const body = new Path2D(); pts.forEach(([p, v], i) => (i ? body.lineTo(p, v) : body.moveTo(p, v))); body.closePath();
  const fl = new Path2D(), fp = .96, fb = bend(fp), up = Math.sin(ph - 2.1) * .05; fl.moveTo(fp - .01, fb); fl.quadraticCurveTo(fp + .03, fb - .05 + up, fp + .07, fb - .085 + up); fl.quadraticCurveTo(fp + .04, fb - .02 + up, fp + .045, fb + up * .3);
  fl.quadraticCurveTo(fp + .04, fb + .02 + up, fp + .07, fb + .085 + up); fl.quadraticCurveTo(fp + .03, fb + .05 + up, fp - .01, fb); fl.closePath();
  const fin = new Path2D(); fin.moveTo(.2, .055); fin.quadraticCurveTo(.25, .1, .3, .118); fin.quadraticCurveTo(.27, .08, .26, .06); fin.closePath();
  const col0 = mixHex('#1c3480', '#0a1440', o.dark ?? 0), col1 = mixHex('#0b1850', '#050a26', o.dark ?? 0);
  ctx.fillStyle = lin(ctx, 0, -.11, 0, .08, [[0, col0], [1, col1]]); ctx.fill(body); ctx.fill(fl); ctx.fill(fin);
  ctx.save(); ctx.clip(body); ctx.fillStyle = rgba('#9fc4ff', .16 * (1 - (o.dark ?? 0))); ctx.translate(0, .012); ctx.fill(body, 'evenodd'); ctx.restore();
  ctx.strokeStyle = rgba('#a8c8ff', .32 * (1 - .6 * (o.dark ?? 0))); ctx.lineWidth = 2.2 / L; ctx.beginPath(); WHALE.top.forEach(([p, v], i) => (i ? ctx.lineTo(p, v + bend(p)) : ctx.moveTo(p, v + bend(p)))); ctx.stroke();
  ctx.strokeStyle = rgba('#050a26', .5); ctx.lineWidth = 2 / L; ctx.beginPath(); ctx.moveTo(.005, .03); ctx.lineTo(.2, .045); ctx.stroke();   // the narrow lower jaw line
  ctx.restore();
}
// click rings from (x, y): arcs of short strokes facing dir (radians), salvos; o { a, t0 (first salvo), every, spread, speed, max, col }
function clickRings(ctx, t, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const t0 = o.t0 ?? 0, ev = o.every ?? 1.1, sp = o.speed ?? 340, max = o.max ?? 900, spread = o.spread ?? .55, dir = o.dir ?? 0, col = o.col || '#e8f0ff';
  for (let sv = 0; sv < 40; sv++) { const ts = t0 + sv * ev; if (ts > t) break; for (let c = 0; c < 6; c++) { const tc = ts + c * .085, d = (t - tc) * sp; if (d <= 0 || d > max) continue; const k = a * (1 - d / max) * clamp(d / 30);
    const n = Math.round(9 + d / 40); ctx.strokeStyle = rgba(col, .85 * k); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < n; i++) { const q = dir - spread + 2 * spread * (i + .5) / n, r0 = d, r1 = d + 10; ctx.moveTo(x + Math.cos(q) * r0, y + Math.sin(q) * r0); ctx.lineTo(x + Math.cos(q) * r1, y + Math.sin(q) * r1); } ctx.stroke(); } }
}
// the ear (amber line drawing), (x, y) = centre, h = height
function ear(ctx, x, y, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const draw = (lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(-18, -38); ctx.bezierCurveTo(-8, -54, 26, -54, 30, -24); ctx.bezierCurveTo(34, 2, 16, 10, 14, 26); ctx.bezierCurveTo(12, 44, -6, 52, -14, 40); ctx.stroke();   // helix + lobe
    ctx.beginPath(); ctx.moveTo(-8, -30); ctx.bezierCurveTo(4, -40, 20, -32, 18, -16); ctx.bezierCurveTo(16, -4, 4, 0, 4, 12); ctx.stroke();   // antihelix
    ctx.beginPath(); ctx.moveTo(-6, 4); ctx.bezierCurveTo(-14, 6, -16, 18, -8, 22); ctx.stroke();   // tragus / concha
    ctx.beginPath(); ctx.moveTo(-18, -38); ctx.bezierCurveTo(-26, -20, -24, 0, -16, 6); ctx.stroke(); };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; draw(11, rgba(AMBER.base, .22)); ctx.restore(); draw(3.6, AMBER.lit);
  ctx.restore();
}
// a row of identical strokes (what we hear: clicks), o { n, x0, x1, h, u (how many arrived), flat 0..1 (→ a flat metronome line) }
function strokeRow(ctx, t, y, o = {}) {
  const n = o.n ?? 16, x0 = o.x0 ?? 300, x1 = o.x1 ?? 1100, u = o.u ?? 1, fl = clamp(o.flat ?? 0), h = (o.h ?? 90) * (1 - .86 * fl);
  if (fl > 0) { ctx.fillStyle = rgba(P.cream, .55 * fl); ctx.fillRect(x0 - 40, y - 1.5, (x1 - x0 + 80), 3); }
  for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)), k = clamp(u * n - i); if (k <= 0) continue; const tick = fl > 0 ? 1 + .5 * fl * Math.max(0, Math.sin(t * 6.28 - i * .4)) : 1;
    ctx.fillStyle = rgba('#eef3ff', .9 * k); ctx.fillRect(x - 3, y - h / 2 * tick, 6, h * tick); }
}

// ---------------------------------------------------------------- 29.05–29.06: the hydrophone chain, a thousand salvos as a grid
const GR = { x0: 600, x1: 1700, y0: 330, y1: 790, cols: 40, rows: 25 };
const grY = (r) => lerp(GR.y0, GR.y1, r / (GR.rows - 1));
function burstGrid(ctx, t, u, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || u <= 0) return; const pw = (GR.x1 - GR.x0) / GR.cols;
  for (let r = 0; r < GR.rows; r++) { const y = grY(r);
    for (let c = 0; c < GR.cols; c++) { const k = clamp(u * 2.2 - c / GR.cols - r * .01); if (k <= 0) continue; const x = GR.x0 + c * pw + 4;
      const sc = o.scan == null ? 0 : Math.max(0, 1 - Math.abs(x - o.scan) / 70);
      ctx.fillStyle = rgba(mixHex('#dfe7ff', CYAN.core, sc), a * k * (.5 + .45 * sc));
      for (let j = 0; j < 5; j++) { const hh = (2 + 5 * H01(r * 977 + c * 131 + j * 7)) * (.3 + .7 * k); ctx.fillRect(x + j * 4.2, y - hh, 2, hh * 2); } } }
}
function seaTop(ctx, t, y) {   // the night sky above the water line y, and the surface
  ctx.save(); ctx.beginPath(); ctx.moveTo(-W, -H); ctx.lineTo(2 * W, -H); ctx.lineTo(2 * W, y); for (let x = 2 * W; x >= -W; x -= 30) ctx.lineTo(x, y + 4 * Math.sin(x * .02 + t * 1.3)); ctx.closePath(); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y - 420, 0, y, [[0, NIGHT.a], [1, NIGHT.c]]); ctx.fillRect(-W, -H, 3 * W, H + y);
  for (let i = 0; i < 70; i++) { const x = -200 + H01(i * 31 + 5) * 2320, yy = y - 20 - H01(i * 17 + 3) * 400; ctx.fillStyle = rgba(P.cream, (.25 + .35 * H01(i)) * (.6 + .4 * Math.sin(t * 1.3 + i))); ctx.fillRect(x, yy, 2, 2); }
  ctx.restore();
  ctx.strokeStyle = rgba('#b8ccff', .6); ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = -W; x <= 2 * W; x += 30) { const yy = y + 4 * Math.sin(x * .02 + t * 1.3); x === -W ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
}
function hydrophones(ctx, t, x, y0, y1) {   // a buoy at the surface and a chain of listening capsules down into the dark
  const bob = 4 * Math.sin(t * 1.4), wav = (y) => x + 7 * Math.sin(y * .008 + t * .5);
  ctx.strokeStyle = rgba('#9fb4ea', .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0 + bob); for (let y = y0 + 20; y <= y1; y += 40) ctx.lineTo(wav(y), y); ctx.stroke();
  ctx.fillStyle = '#c8d2ee'; ctx.beginPath(); ctx.ellipse(x, y0 - 4 + bob, 26, 13, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8f9cc6'; ctx.fillRect(x - 3, y0 - 34 + bob, 6, 22);
  halo(ctx, x, y0 - 38 + bob, 14, .5 + .3 * Math.sin(t * 3), P.cream, '#ffffff');
  for (let y = y0 + 130; y <= y1; y += 150) { const xx = wav(y); ctx.fillStyle = '#2a3a78'; ctx.beginPath(); ctx.roundRect(xx - 9, y - 22, 18, 44, 8); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .85); ctx.beginPath(); ctx.arc(xx, y, 3.5, 0, 7); ctx.fill(); halo(ctx, xx, y, 14, .35 + .25 * Math.sin(t * 2 + y), CYAN.body, CYAN.core); }
}
// a short salvo of 7 click strokes centred at (x, y)
function salvo(ctx, x, y, h, a, gap, w = 3) { if (a <= 0) return; ctx.fillStyle = rgba('#f2f6ff', a); for (let j = 0; j < 7; j++) ctx.fillRect(x + (j - 3) * gap - w / 2, y - h / 2, w, h); }

// ---------------------------------------------------------------- 29.07: in every stroke a hidden form unfolds: gold formant bands
const FPX = (i) => 330 + i * 210, FPY = 330, FPH = 380, FPW = 150;
const FT = [0, 1, 0, 0, 1, 0, 1], FB = [[.24, .6], [.36, .72, .87]];
function formantPanels(ctx, t, o = {}) {
  const uf = o.unfold || (() => 0), cn = o.conn ?? 0;
  for (let i = 0; i < 7; i++) {
    const x = FPX(i), k = quartIO(clamp(uf(i))), ww = lerp(14, FPW, k), br = 1 + .03 * Math.sin(t * 2.2 + i) * (1 - k);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#cfe0ff', .14 * (1 - k)); ctx.fillRect(x - 26, FPY - 12, 52, FPH + 24); ctx.restore();
    ctx.fillStyle = mixHex('#f2f6ff', '#141f58', k); ctx.beginPath(); ctx.roundRect(x - ww / 2, FPY + (1 - br) * FPH / 2, ww, FPH * br, Math.min(ww / 2, 12)); ctx.fill();
    if (k <= 0) continue;
    ctx.save(); ctx.beginPath(); ctx.roundRect(x - ww / 2, FPY, ww, FPH, 12); ctx.clip();
    for (let q = 0; q < 38; q++) { const yy = FPY + 8 + q * 9.8; ctx.fillStyle = rgba('#aebde8', (.05 + .12 * H01(i * 131 + q)) * k); ctx.fillRect(x - ww / 2, yy, ww, 3.2); }
    FB[FT[i]].forEach((f, j) => { const yy = FPY + f * FPH, kk = clamp(k * 1.7 - .55 - j * .12); if (kk <= 0) return; const bw = ww * .9 * sineIO(kk);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.base, .32 * kk); ctx.fillRect(x - bw / 2, yy - 15, bw, 30); ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - bw / 2, yy - 5, bw, 10); });
    ctx.restore();
    ctx.strokeStyle = rgba('#dfe7ff', .45 * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - ww / 2, FPY, ww, FPH, 12); ctx.stroke();
  }
  if (cn > 0) for (const ty of [0, 1]) { const idx = FT.map((v, i) => (v === ty ? i : -1)).filter((i) => i >= 0);
    FB[ty].forEach((f, j) => { const pts = idx.map((i) => [FPX(i), FPY + f * FPH]), e = clamp(cn * 1.3 - j * .1 - ty * .2) * (pts.length - 1), Q = [pts[0]];
      for (let q = 1; q < pts.length; q++) { if (e >= q) Q.push(pts[q]); else { const fr = e - (q - 1); if (fr > 0) Q.push([lerp(pts[q - 1][0], pts[q][0], fr), lerp(pts[q - 1][1], pts[q][1], fr)]); break; } }
      if (Q.length > 1) { glowPath(ctx, Q, ty ? GOLD.lit : GOLD.core, 3, .85, { gw: 5 }); for (const [px, py] of Q.slice(1)) halo(ctx, px, py, 26, .45, GOLD.base, GOLD.core); } }); }
}
// ---------------------------------------------------------------- 29.08–29.10: a voice breaks into a few sounds, the vowels, the whale's match
const VX = [300, 620, 940, 1260, 1580], VG = ['a', 'e', 'i', 'o', 'u'], VB = [FB[0], [.3, .52], FB[1], [.28, .4], [.18, .33]];
const VC = { y0: 420, h: 150, w: 120 };
function bandBox(ctx, x, y, w, h, bands, u, o = {}) {   // a small formant chart: dark box, gold bars at the band heights
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  ctx.fillStyle = rgba('#141f58', .92); ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 8); ctx.fill(); ctx.strokeStyle = rgba(o.whale ? '#dfe7ff' : AMBER.lit, .55); ctx.lineWidth = 2; ctx.stroke();
  bands.forEach((f, j) => { const k = clamp(u * 1.6 - .4 - j * .12), bw = (w - 16) * sineIO(k), yy = y + f * h; ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(x - bw / 2, yy - h * .025, bw, h * .05); });
  ctx.restore();
}
function voiceWave(ctx, t, u, br, a = 1) {   // the amber voice: drawn to u; br 0..1 breaks it into five small blocks at VX
  if (u <= 0 || a <= 0) return; const x0 = 160, x1 = 1720, y = 470, sw = (x1 - x0) / 5;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 5; i++) { const s0 = x0 + sw * i, cx = s0 + sw / 2, e = quartIO(clamp(br * 1.3 - i * .07)), mx = lerp(cx, VX[i], e), half = lerp(sw / 2 - 2, 62, e), amp = lerp(50, 26, e);
    const xe = Math.min(s0 + sw, lerp(x0, x1, u)); if (xe <= s0) break; const pts = [];
    for (let x = s0; x <= xe; x += 3) { const p = (x - s0) / sw, env = Math.sin(Math.PI * p) ** .8, v = amp * env * Math.sin(x * .2 + t * 6) * (.65 + .35 * Math.sin(x * .05)); pts.push([mx + (x - cx) * half / (sw / 2), y - v]); }
    glowPath(ctx, pts, AMBER.lit, 3, .95, { gw: 4 });
    if (e > 0) { ctx.strokeStyle = rgba(AMBER.lit, .8 * e); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(mx - 72, y - 46, 144, 92, 14); ctx.stroke(); } }
  ctx.restore();
}
function whaleCard(ctx, t, x, y, w, a = 1) {   // the 29.07 picture parked as a small card
  if (a <= 0) return; const h = w * 9 / 16; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#0a1134'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.save(); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, w / W); formantPanels(ctx, t, { unfold: () => 1, conn: 1 }); ctx.restore();
  ctx.strokeStyle = rgba('#dfe7ff', .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.stroke(); ctx.restore();
}

// ======================================================================= PLACE 28 · a chemistry lab with no chemists (28.01–28.07)
const BY28 = 700;   // the lab bench top (28.01–28.03)
const VCOL = ['#5d6fb3', '#7a69b8', '#6a7dc4', '#8c7fc4', '#56609f'];
function vial(ctx, x, y, s, col) {   // a small vial standing on (x, y)
  const w = 16 * s, h = 46 * s; ctx.fillStyle = rgba('#c8d4f4', .22); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [3, 3, w / 2, w / 2]); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2 + 2, y - h * .55, w - 4, h * .55 - 2, [1, 1, w / 2, w / 2]); ctx.fill();
  ctx.fillStyle = rgba('#e9efff', .45); ctx.fillRect(x - w / 2 + 3, y - h + 4, 2, h - 10); ctx.fillStyle = '#3a4a8c'; ctx.fillRect(x - w / 2 - 1, y - h - 6, w + 2, 7);
}
function shelves(ctx, x0, x1, ys) { ys.forEach((y, r) => { ctx.fillStyle = '#26326e'; ctx.fillRect(x0, y, x1 - x0, 9); ctx.fillStyle = rgba('#6d84d0', .35); ctx.fillRect(x0, y, x1 - x0, 2);
  let x = x0 + 24, i = 0; while (x < x1 - 16) { vial(ctx, x, y, .85 + .3 * H01(i * 7 + r * 31), VCOL[(i * 3 + r) % 5]); x += 27 + 12 * H01(i * 13 + r * 5); i++; } }); }
// the robot chemist: a 2-link arm on a pedestal, gripper at (tx, ty), steel with a cyan rim (machine). o { open, hold (vial colour), a }
function robotArm(ctx, bx, by, tx, ty, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const px = bx, py = by - 70, L1 = o.L1 ?? 175, L2 = o.L2 ?? 160;
  const dx = tx - px, dy = ty - py, d = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 2, L1 + L2 - 2), an = Math.atan2(dy, dx), cb = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const th = an - (o.flip ? -1 : 1) * Math.acos(cb), ex = px + Math.cos(th) * L1, ey = py + Math.sin(th) * L1, wx = px + Math.cos(an) * d, wy = py + Math.sin(an) * d;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.fillStyle = lin(ctx, bx - 46, 0, bx + 46, 0, [[0, '#121a46'], [.6, '#26326e'], [1, '#18225a']]); ctx.beginPath(); ctx.roundRect(bx - 46, by - 74, 92, 74, [14, 14, 4, 4]); ctx.fill();
  ctx.fillStyle = rgba(CYAN.body, .8); ctx.fillRect(bx - 40, by - 74, 80, 2.5);
  const seg = (x1, y1, x2, y2, w) => { ctx.strokeStyle = '#1e2a63'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const nx = -(y2 - y1), ny = x2 - x1, nl = Math.hypot(nx, ny) || 1, ox = nx / nl * w * .42, oy = ny / nl * w * .42;
    ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x1 - ox, y1 - oy); ctx.lineTo(x2 - ox, y2 - oy); ctx.stroke(); };
  seg(px, py, ex, ey, 34); seg(ex, ey, wx, wy, 26);
  for (const [jx, jy, r] of [[px, py, 24], [ex, ey, 19]]) { ctx.fillStyle = '#26326e'; ctx.beginPath(); ctx.arc(jx, jy, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(jx, jy, r * .55, 0, 7); ctx.stroke(); }
  const op = (o.open ?? .3) * 12; ctx.fillStyle = '#1e2a63'; ctx.beginPath(); ctx.roundRect(wx - 18, wy - 8, 36, 16, 5); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .95); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(wx - 8 - op, wy + 6); ctx.lineTo(wx - 8 - op, wy + 34); ctx.moveTo(wx + 8 + op, wy + 6); ctx.lineTo(wx + 8 + op, wy + 34); ctx.stroke();
  halo(ctx, wx, wy + 10, 22, .35, CYAN.body, CYAN.core);
  if (o.hold) vial(ctx, wx, wy + 56, 1, o.hold);
  ctx.restore(); return [wx, wy];
}
// the arm's working loop: from the vial rack (x0) to the reaction block (x1) and back, never stopping
function armLoop(t, x0, x1, y, per = 2.6) { const ph = (t / per) % 1, go = ph < .5, k = sineIO(go ? ph * 2 : (ph - .5) * 2), x = go ? lerp(x0, x1, k) : lerp(x1, x0, k), lift = Math.sin(Math.PI * k) * 90;
  return { x, y: y - lift, hold: go, open: go ? .15 : .6 }; }
function labWindow(ctx, t, x, y, w, h, day, ph) {   // day 0..1 (a pale, cool day: never warm), ph the sun/moon across
  ctx.fillStyle = mixHex('#0a1236', '#6d84bf', day); ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const sx = x + w * ph, sy = y + h * .8 - Math.sin(Math.PI * ph) * h * .6; halo(ctx, sx, sy, 44, .45, '#e6ecff', '#ffffff'); ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(sx, sy, 12, 0, 7); ctx.fill();
  ctx.fillStyle = mixHex('#070c2a', '#4a5f9a', day); for (let i = 0; i < 9; i++) { const bw = w / 9, bh = 30 + 60 * H01(i * 13 + 2); ctx.fillRect(x + i * bw, y + h - bh, bw - 3, bh); }
  ctx.restore();
  ctx.strokeStyle = '#2b3a7c'; ctx.lineWidth = 14; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y + h, 0, y + h + 300, [[0, rgba('#9fb4ea', .08 + .14 * day)], [1, rgba('#9fb4ea', 0)]]); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w + 140, y + h + 300); ctx.lineTo(x + 100, y + h + 300); ctx.closePath(); ctx.fill(); ctx.restore();
}
function labCoat(ctx, x, y, h, t) {   // a lab coat on a wall hook (nobody wears it)
  ctx.save(); ctx.translate(x, y); ctx.rotate(.012 * Math.sin(t * .7));
  ctx.fillStyle = '#3a4a8c'; ctx.fillRect(-14, -10, 28, 9); ctx.strokeStyle = '#8e9bc8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 6, 8, Math.PI, Math.PI * 2.2); ctx.stroke();
  const s = h / 300; ctx.scale(s, s);
  ctx.fillStyle = lin(ctx, -80, 0, 80, 0, [[0, '#7c88b8'], [.5, '#a9b5da'], [1, '#c3cdea']]);
  ctx.beginPath(); ctx.moveTo(-18, 10); ctx.quadraticCurveTo(-62, 18, -70, 50); ctx.lineTo(-92, 230); ctx.lineTo(-74, 236); ctx.lineTo(-62, 120); ctx.lineTo(-66, 300); ctx.lineTo(66, 300); ctx.lineTo(62, 120); ctx.lineTo(74, 236); ctx.lineTo(92, 230); ctx.lineTo(70, 50); ctx.quadraticCurveTo(62, 18, 18, 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#4f5c96', .8); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-14, 120); ctx.lineTo(0, 300); ctx.moveTo(-14, 30); ctx.lineTo(-30, 110); ctx.stroke();
  ctx.fillStyle = rgba('#4f5c96', .5); ctx.fillRect(22, 150, 30, 6); ctx.fillRect(-52, 190, 30, 6);
  ctx.restore();
}
function stool(ctx, x, y, h) { ctx.strokeStyle = '#1d285e'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 6, y - h + 14); ctx.lineTo(x - 44, y); ctx.moveTo(x + 6, y - h + 14); ctx.lineTo(x + 44, y); ctx.moveTo(x, y - h + 14); ctx.lineTo(x, y); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 28, y - h * .4); ctx.lineTo(x + 28, y - h * .4); ctx.stroke();
  ctx.fillStyle = '#2a387a'; ctx.beginPath(); ctx.ellipse(x, y - h + 8, 52, 14, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#7f95dc', .35); ctx.beginPath(); ctx.ellipse(x - 8, y - h + 4, 40, 6, 0, 0, 7); ctx.fill(); }
function labDoor(ctx, x, y, w, h) { ctx.fillStyle = '#0f1747'; ctx.fillRect(x - 14, y - 14, w + 28, h + 14); ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#18235a'], [1, '#222f6c']]); ctx.fillRect(x, y, w, h);
  const wx = x + w * .22, wy = y + 70, ww = w * .56, wh = 150; ctx.fillStyle = '#050a24'; ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = rgba('#7f95dc', .1); ctx.beginPath(); ctx.moveTo(wx + 10, wy + wh - 10); ctx.lineTo(wx + ww * .5, wy + 10); ctx.lineTo(wx + ww * .62, wy + 10); ctx.lineTo(wx + 22, wy + wh - 10); ctx.fill();
  ctx.strokeStyle = '#2b3a7c'; ctx.lineWidth = 5; ctx.strokeRect(wx, wy, ww, wh); ctx.fillStyle = '#8e9bc8'; ctx.fillRect(x + w - 34, y + h * .52, 18, 6); }
function monthBar(ctx, x, y, u) { for (let i = 0; i < 30; i++) { const k = clamp(u * 30 - i), xx = x + i * 25; ctx.fillStyle = k > 0 ? mixHex('#33438a', '#b9c6ee', k) : '#1a2459'; ctx.fillRect(xx, y, 22, 26); if (k > 0 && k < 1) halo(ctx, xx + 11, y + 13, 18, .5 * k, '#b9c6ee', '#ffffff'); } }
// the tree of experiments (28.04): nodes in levels, edges to the neighbours of the next level; the arm's cyan path chooses one node per level
const TREE = (() => { const nodes = [], lv = [1, 2, 3, 4, 5, 6];
  lv.forEach((n, l) => { for (let j = 0; j < n; j++) { const k = -(n - 1) + 2 * j; nodes.push({ l, k, x: 230 + l * 165, y: 434 + k * 40 + 9 * Math.sin(l * 2.1 + k) }); } });
  const edges = []; nodes.forEach((n, i) => nodes.forEach((m, j) => { if (m.l === n.l + 1 && Math.abs(m.k - n.k) === 1) edges.push([i, j]); }));
  const id = (l, k) => nodes.findIndex((n) => n.l === l && n.k === k);
  return { nodes, edges, path: [[0, 0], [1, 1], [2, 0], [3, 1], [4, 2], [5, 1]].map(([l, k]) => id(l, k)), gold: [[3, 3], [4, -2], [5, 3], [5, -5]].map(([l, k]) => id(l, k)), tried: [[1, -1], [2, -2], [2, 2], [3, -3], [3, -1], [4, 0], [4, 4], [5, -1]].map(([l, k]) => id(l, k)) }; })();
function tree28(ctx, t, o = {}) {   // o { path 0..1 (cyan path grown), gold [0..1 per node], a }
  const N = TREE.nodes, pk = clamp(o.path ?? 0) * (TREE.path.length - 1), g = o.gold || [];
  ctx.lineCap = 'round';
  for (const [i, j] of TREE.edges) { const tried = TREE.tried.includes(j) || TREE.path.includes(j); ctx.strokeStyle = rgba('#c9d3f2', tried ? .32 : .14); ctx.lineWidth = tried ? 2.4 : 1.6; ctx.beginPath(); ctx.moveTo(N[i].x, N[i].y); ctx.lineTo(N[j].x, N[j].y); ctx.stroke(); }
  const P0 = TREE.path.map((i) => [N[i].x, N[i].y]), Q = [P0[0]]; for (let q = 1; q < P0.length; q++) { if (pk >= q) Q.push(P0[q]); else { const f = pk - (q - 1); if (f > 0) Q.push([lerp(P0[q - 1][0], P0[q][0], f), lerp(P0[q - 1][1], P0[q][1], f)]); break; } }
  N.forEach((n, i) => { const on1 = TREE.path.indexOf(i), vis = on1 >= 0 && pk >= on1 - .02, tr = TREE.tried.includes(i), gi = TREE.gold.indexOf(i), gk = gi >= 0 ? clamp(g[gi] ?? 0) : 0;
    if (gk > 0) halo(ctx, n.x, n.y, 46, .7 * gk, GOLD.base, GOLD.core);
    ctx.fillStyle = gk > 0 ? mixHex('#141f58', GOLD.lit, gk) : vis ? mixHex('#141f58', CYAN.body, .8) : tr ? '#2c3a7a' : '#141f58'; ctx.beginPath(); ctx.arc(n.x, n.y, 9 + 3 * gk, 0, 7); ctx.fill();
    ctx.strokeStyle = gk > 0 ? rgba(GOLD.core, gk) : vis ? rgba(CYAN.core, .9) : rgba('#c9d3f2', tr ? .6 : .35); ctx.lineWidth = 2.2; ctx.stroke(); });
  if (Q.length > 1) glowPath(ctx, Q, CYAN.body, 4, .95, { gw: 4 });
  const [hx, hy] = Q[Q.length - 1]; if ((o.path ?? 0) > 0 && (o.path ?? 0) < 1.2) { halo(ctx, hx, hy, 26, .6, CYAN.body, CYAN.core); ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(hx - 9, hy - 22); ctx.lineTo(hx - 6, hy - 10); ctx.moveTo(hx + 9, hy - 22); ctx.lineTo(hx + 6, hy - 10); ctx.stroke(); }
}
const MON = [120, 160, 976, 549];   // the monitor screen of 28.04 (16:9); A's small monitor in 28.03 shows the same picture
function monitor(ctx, t, x, y, w, h, inner, o = {}) {   // a flat monitor on a stand, inner(ctx) draws the screen content in MON coordinates
  const b = Math.max(6, w * .02); ctx.fillStyle = '#0c1440'; ctx.beginPath(); ctx.roundRect(x - b, y - b, w + 2 * b, h + 2 * b, b); ctx.fill();
  ctx.fillStyle = '#1a2459'; ctx.fillRect(x + w / 2 - w * .03, y + h + b, w * .06, o.stand ?? h * .18); ctx.fillRect(x + w / 2 - w * .14, y + h + b + (o.stand ?? h * .18) - 6, w * .28, 8);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#081038'; ctx.fillRect(x, y, w, h); ctx.translate(x, y); ctx.scale(w / MON[2], h / MON[3]); ctx.translate(-MON[0], -MON[1]); inner(ctx); ctx.restore();
}
function book28(ctx, t, x, y, w, h, o = {}) {   // the textbook: spine at x, lying cover-up seen from the front (y = bottom). o { open 0..1, riffle 0..1, pages (gold new pages 0..1 each) }
  const op = clamp(o.open ?? 0), rf = o.riffle ?? 0;
  ctx.fillStyle = '#e8e2c8'; ctx.fillRect(x, y - h, w, h); ctx.fillStyle = rgba(PAPER.ink, .35); for (let l = 0; l < 9; l++) ctx.fillRect(x + 18, y - h + 26 + l * (h - 50) / 9, w - 36 - (l % 3) * 18, 4);
  (o.pages || []).forEach((k, i) => { if (k <= 0) return; const yy = y - h + 6 + i * 3; ctx.save(); ctx.globalAlpha *= k; halo(ctx, x + w / 2, y - h / 2, w * .7, .35, GOLD.base, GOLD.core); ctx.fillStyle = mixHex('#f3e6b8', GOLD.lit, .55); ctx.fillRect(x + 4, yy, w - 8, h - 10); ctx.fillStyle = rgba(GOLD.shade, .7); ctx.fillRect(x + 22, yy + 30, w - 44, 4); ctx.beginPath(); ctx.arc(x + w / 2, y - h / 2 + 10, 12, 0, 7); ctx.fill(); ctx.restore(); });
  // riffling leaves (they flip around the spine; none carries the four)
  if (rf > 0 && rf < 1) for (let i = 0; i < 6; i++) { const th = clamp(rf * 2.2 - i * .2) * Math.PI; if (th <= 0 || th >= Math.PI) continue; const ww = w * Math.cos(th), lift = Math.sin(th) * 26;
    ctx.fillStyle = ww > 0 ? '#f1ecd6' : '#d8d1b4'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ww, y - lift * .3); ctx.lineTo(x + ww, y - h - lift); ctx.lineTo(x, y - h); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(Math.min(x, x + ww) + 10, y - h + 30, Math.abs(ww) - 20 > 0 ? Math.abs(ww) - 20 : 0, 3); }
  // the cover (dark), opening to the left
  const th = op * Math.PI, cw = w * Math.cos(th);
  ctx.fillStyle = cw > 0 ? '#2a2f6e' : '#d5cdb0'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cw, y); ctx.lineTo(x + cw, y - h - Math.sin(th) * 20); ctx.lineTo(x, y - h); ctx.closePath(); ctx.fill();
  if (cw > 20) { ctx.fillStyle = rgba('#c8bfa0', .8); ctx.fillRect(x + cw * .2, y - h * .72, cw * .6, 10); ctx.fillRect(x + cw * .3, y - h * .6, cw * .4, 5); }
  if (op < .5) { ctx.fillStyle = '#d9d2b6'; ctx.fillRect(x + Math.max(cw, 0), y - h + 5, 9, h - 6); ctx.fillStyle = rgba(PAPER.ink, .25); for (let l = 0; l < 7; l++) ctx.fillRect(x + Math.max(cw, 0) + 1, y - h + 14 + l * (h - 24) / 7, 7, 1.5); }
  ctx.fillStyle = '#1d2260'; ctx.fillRect(x - 6, y - h - 2, 8, h + 2);
}

// ======================================================================= PLACE 27 · a vaccine drawn up by a computer (27.01–27.08)
function blueprintBg(ctx) {
  ctx.fillStyle = lin(ctx, 0, -200, 0, 1300, [[0, '#0e2468'], [1, '#07134a']]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.lineWidth = 1;
  for (let x = -960; x <= 2880; x += 40) { ctx.strokeStyle = rgba('#7fa6ff', x % 200 === 0 ? .2 : .08); ctx.beginPath(); ctx.moveTo(x, -1080); ctx.lineTo(x, 2160); ctx.stroke(); }
  for (let y = -1080; y <= 2160; y += 40) { ctx.strokeStyle = rgba('#7fa6ff', y % 200 === 0 ? .2 : .08); ctx.beginPath(); ctx.moveTo(-960, y); ctx.lineTo(2880, y); ctx.stroke(); }
}
function tipShape(ctx, x, y, an, s, k, col, lw) { ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
  if (k === 0) { ctx.beginPath(); ctx.arc(s, 0, s, 0, 7); ctx.fill(); }
  else if (k === 1) { ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 1.9, 0); ctx.lineTo(0, s); ctx.closePath(); ctx.fill(); }
  else if (k === 2) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s, -s); ctx.lineTo(s * 2, 0); ctx.lineTo(s, s); ctx.closePath(); ctx.fill(); }
  else if (k === 3) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 1.6, -s * 1.2); ctx.moveTo(0, 0); ctx.lineTo(s * 1.6, s * 1.2); ctx.stroke(); }
  else { ctx.fillRect(0, -s * .9, s * 1.8, s * 1.8); }
  ctx.restore(); }
// a spiked particle (a virus, the vaccine particle). o { u (drawn 0..1: ring first, then the spikes), n, tip(i) → 0..4, len(i), tipCol(i), col, lw, fill, a, rot }
function spiky(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const u = clamp(o.u ?? 1), n = o.n ?? 18, col = o.col || P.cream, lw = o.lw ?? 3, rot = o.rot ?? 0;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw;
  if (o.fill) { ctx.fillStyle = o.fill; ctx.beginPath(); ctx.arc(x, y, r * clamp(u * 1.6), 0, 7); ctx.fill(); }
  const cu = clamp(u * 1.6); ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.min(cu, .9999) * Math.PI * 2); ctx.stroke();
  if (cu >= 1 && o.inner !== false) { ctx.globalAlpha *= .5; for (let i = 0; i < 5; i++) { const q = i * 1.3 + 1, rr = r * (.25 + .12 * (i % 3)); ctx.beginPath(); ctx.arc(x + Math.cos(q) * r * .4, y + Math.sin(q) * r * .4, rr * .35, 0, 7); ctx.stroke(); } ctx.globalAlpha /= .5; }
  for (let i = 0; i < n; i++) { const k = clamp((u - .6 - .38 * i / n) * 14); if (k <= 0) continue; const an = rot + i / n * Math.PI * 2, L = (o.len ? o.len(i) : r * .36) * k;
    const x0 = x + Math.cos(an) * r, y0 = y + Math.sin(an) * r, x1 = x + Math.cos(an) * (r + L), y1 = y + Math.sin(an) * (r + L);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); tipShape(ctx, x1, y1, an, r * .1 * k, o.tip ? o.tip(i) : 0, o.tipCol ? o.tipCol(i) : col, lw); }
  ctx.restore();
}
function plotter(ctx, px, py, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(CYAN.body, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-300, py); ctx.lineTo(2300, py); ctx.moveTo(px, -300); ctx.lineTo(px, 1400); ctx.stroke();
  ctx.fillStyle = '#16307a'; ctx.fillRect(px - 26, py - 14, 52, 28); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 2; ctx.strokeRect(px - 26, py - 14, 52, 28);
  halo(ctx, px, py, 26, .8, CYAN.body, CYAN.core); ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill(); ctx.restore(); }
function penAt(x, y, r, u, n, len) { const cu = clamp(u * 1.6); if (cu < 1) { const an = -Math.PI / 2 + cu * Math.PI * 2; return [x + Math.cos(an) * r, y + Math.sin(an) * r]; }
  const i = Math.min(n - 1, Math.max(0, Math.floor((u - .6) / .38 * n))), an = i / n * Math.PI * 2; return [x + Math.cos(an) * (r + len), y + Math.sin(an) * (r + len)]; }
// a net: a diamond mesh curtain at x (band ±w), from y0 to y1; o { bulge (px, at by), by, a, col, glow }
function meshNet(ctx, t, x, w, y0, y1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || P.cream, step = 34, bg = o.bulge ?? 0, by = o.by ?? (y0 + y1) / 2;
  const bx = (yy) => bg * Math.exp(-((yy - by) ** 2) / 9000);
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = 2;
  for (let k = -12; k <= 30; k++) { ctx.beginPath(); for (let yy = y0; yy <= y1; yy += 8) { const f = (yy - y0) / step + k, xx = x - w + ((f % 2 + 2) % 2) * w; if (yy === y0) ctx.moveTo(xx + bx(yy), yy); else ctx.lineTo(xx + bx(yy), yy); } ctx.stroke(); }
  ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w, y0); ctx.lineTo(x + w, y0); ctx.moveTo(x - w, y1); ctx.lineTo(x + w, y1); ctx.stroke();
  ctx.restore();
}
// a round gold net (the vaccine's reach): a web of nodes on rings around (x, y); o { u (spread), conn (lines between nodes), a, catchK }
function goldWeb(ctx, t, x, y, r, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return; const rr = r * quartIO(u);
  ctx.save(); ctx.globalAlpha *= a;
  const nodes = []; for (let ring = 1; ring <= 3; ring++) { const n = 6 * ring; for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2 + ring * .3 + .05 * Math.sin(t * .8 + i), q = rr * ring / 3; nodes.push([x + Math.cos(an) * q, y + Math.sin(an) * q * (o.flat ?? 1), ring]); } }
  ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 2;
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const d = Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1]); if (d < rr * .42) { ctx.beginPath(); ctx.moveTo(nodes[i][0], nodes[i][1]); ctx.lineTo(nodes[j][0], nodes[j][1]); ctx.stroke(); } }
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * (o.flat ?? 1), 0, 0, 7); ctx.stroke();
  const ck = o.catchK ?? 0; nodes.forEach(([nx, ny], i) => { const g = .5 + .5 * Math.sin(t * 2 + i); halo(ctx, nx, ny, 10 + 14 * ck, (.25 + .5 * ck) * g, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(nx, ny, 3 + 2 * ck, 0, 7); ctx.fill(); });
  if (ck > 0) { ctx.strokeStyle = rgba(GOLD.core, .9 * ck); ctx.lineWidth = 3; const inner = nodes.filter((n) => n[2] === 1); ctx.beginPath(); inner.forEach(([nx, ny], i) => (i ? ctx.lineTo(nx, ny) : ctx.moveTo(nx, ny))); ctx.closePath(); ctx.stroke(); }
  ctx.restore();
}
// the family tree of the virus family (27.05): root bottom, leaves = small viruses; two named
const FAM = { root: [1150, 880], leaves: [[700, 300], [820, 230], [960, 280], [1080, 210], [1200, 270], [1330, 220], [1450, 290], [1560, 360], [760, 450], [1500, 470]], names: { 3: 'SARS', 5: 'COVID' } };
function family27(ctx, t, u, o = {}) {   // u: growth 0..1, o { names: {3: k, 5: k}, net 0..1, from: [x, y] (where the net starts) }
  if (u <= 0) return; const [rx, ry] = FAM.root, jy = 640;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3;
  const g = quartIO(clamp(u * 1.4)); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx, lerp(ry, jy, g)); ctx.stroke();
  FAM.leaves.forEach(([lx, ly], i) => { const k = quartIO(clamp(u * 1.6 - .35 - i * .03)); if (k <= 0) return; const mx = lerp(rx, lx, .5), my = jy - 60;
    ctx.beginPath(); ctx.moveTo(rx, jy); ctx.quadraticCurveTo(mx, my + 40, lerp(rx, lx, k), lerp(jy, ly + 40, k)); ctx.stroke();
    if (k > .9) spiky(ctx, lx, ly, 22, t, { n: 10, lw: 2, len: () => 8, tip: (q) => (i + q) % 3 === 0 ? 1 : 0, inner: false, a: (k - .9) * 10 }); });
  for (const [i, nm] of Object.entries(FAM.names)) { const k = o.names?.[i] ?? 0; if (k > 0) { const [lx, ly] = FAM.leaves[i]; caps(ctx, nm, lx, ly - 52, k, { size: 26, col: P.cream, align: 'center', spacing: .2 }); } }
  const nk = o.net ?? 0; if (nk > 0) { const [fx, fy] = o.from || [rx, 500], e = quartIO(nk), cx = lerp(fx, 1130, e), cy = lerp(fy, 520, e);
    ctx.save(); ctx.globalAlpha *= clamp(nk * 3); ctx.translate(cx, cy); ctx.scale(lerp(.12, 1, e), lerp(.12, 1, e)); ctx.translate(-cx, -cy); goldWeb(ctx, t, cx, cy, 560, { u: 1, flat: .66 }); ctx.restore(); }
  ctx.restore();
}
function shield(ctx, x, y, s) { ctx.beginPath(); ctx.moveTo(x, y - 130 * s); ctx.quadraticCurveTo(x + 70 * s, y - 95 * s, x + 112 * s, y - 104 * s); ctx.quadraticCurveTo(x + 118 * s, y + 10 * s, x + 80 * s, y + 70 * s); ctx.quadraticCurveTo(x + 46 * s, y + 116 * s, x, y + 138 * s);
  ctx.quadraticCurveTo(x - 46 * s, y + 116 * s, x - 80 * s, y + 70 * s); ctx.quadraticCurveTo(x - 118 * s, y + 10 * s, x - 112 * s, y - 104 * s); ctx.quadraticCurveTo(x - 70 * s, y - 95 * s, x, y - 130 * s); ctx.closePath(); }
function goldCheck(ctx, x, y, s, u) { if (u <= 0) return; const k = clamp(u), pts = [[x - 14 * s, y], [x - 4 * s, y + 11 * s], [x + 17 * s, y - 13 * s]], l1 = clamp(k * 2), l2 = clamp(k * 2 - 1);
  const Q = [pts[0], [lerp(pts[0][0], pts[1][0], l1), lerp(pts[0][1], pts[1][1], l1)]]; if (l2 > 0) Q.push([lerp(pts[1][0], pts[2][0], l2), lerp(pts[1][1], pts[2][1], l2)]);
  halo(ctx, x, y, 30 * s, .4 * k, GOLD.base, GOLD.core); glowPath(ctx, Q, GOLD.lit, 5 * s, 1, { gw: 3 }); }
// a seated patient (another person: indigo silhouette, warm amber rim, faceless), facing left on a chair: hip on the seat at (x, y), feet on
// the floor at yF. o { a, hair 0 short | 1 bun | 2 long, lean (head), arm 0 lap | 1 hand on the knee }
export function seated(ctx, x, y, h, yF, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100, br = .8 * Math.sin(t * 1.2 + x * .013), bt = br * .6, fy = (yF - y) / s;
  const BODY = mixHex(P.ind2, P.night0, .3), DEEP = mixHex(P.ind2, P.night0, .65), LIT = mixHex(P.ind2, P.blue0, .3);
  halo(ctx, x - 10 * s, y - 42 * s, h * .78, .12 * a, AMBER.base, AMBER.lit);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = DEEP; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-2, -5); ctx.lineTo(-29, -6); ctx.lineTo(-27, fy - 4); ctx.stroke();   // far leg
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.ellipse(-31, fy - 2.5, 8.5, 3.6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = BODY; ctx.lineWidth = 12.5; ctx.beginPath(); ctx.moveTo(5, -2); ctx.lineTo(-35, -1); ctx.lineTo(-34, fy - 4); ctx.stroke();   // near leg
  ctx.fillStyle = BODY; ctx.beginPath(); ctx.ellipse(-39, fy - 2.5, 9.5, 3.9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -16, 0, 14, 0, [[0, LIT], [.5, BODY], [1, DEEP]]); ctx.beginPath(); ctx.moveTo(11, 3); ctx.quadraticCurveTo(14, -26, 5, -51 + bt); ctx.quadraticCurveTo(-3, -57 + bt, -12, -51 + bt); ctx.quadraticCurveTo(-17, -26, -13, -1); ctx.closePath(); ctx.fill();   // torso
  ctx.strokeStyle = DEEP; ctx.lineWidth = 8.5; ctx.beginPath(); ctx.moveTo(-6, -46 + bt); ctx.lineTo(-11, -25); if (o.arm) ctx.quadraticCurveTo(-22, -16, -33, -9); else ctx.quadraticCurveTo(-18, -13, -24, -8); ctx.stroke();   // arm
  ctx.fillStyle = BODY; ctx.fillRect(-8, -59 + bt, 6.5, 9);   // neck
  ctx.save(); ctx.translate(-5, -67 + br); ctx.rotate(-.1 + (o.lean ?? 0)); ctx.fillStyle = BODY; ctx.beginPath(); ctx.ellipse(0, 0, 9, 10.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = DEEP; const hv = o.hair ?? 0;
  if (hv === 0) { ctx.beginPath(); ctx.ellipse(2.5, -3, 8, 8.4, .3, Math.PI * 1.05, Math.PI * 2.2); ctx.fill(); }
  if (hv === 1) { ctx.beginPath(); ctx.ellipse(2.5, -3, 8, 8.4, .3, Math.PI * 1.05, Math.PI * 2.2); ctx.fill(); ctx.beginPath(); ctx.arc(9.5, -6, 5, 0, 7); ctx.fill(); }
  if (hv === 2) { ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(6, -14, 10, -2); ctx.quadraticCurveTo(13, 12, 10, 22); ctx.lineTo(3, 22); ctx.quadraticCurveTo(5, 6, 0, -1); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba(AMBER.base, .9); ctx.lineWidth = 2.6;   // the warm rim
  ctx.beginPath(); ctx.moveTo(-13, -3); ctx.quadraticCurveTo(-17, -26, -12, -51 + bt); ctx.quadraticCurveTo(-3, -57 + bt, 5, -54 + bt); ctx.stroke();
  ctx.beginPath(); ctx.arc(-5, -67 + br, 10.2, Math.PI * .95, Math.PI * 1.7); ctx.stroke();
  ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-38, -7); ctx.lineTo(-6, -8.5); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function chair(ctx, x, y) { ctx.fillStyle = '#1b2660'; ctx.fillRect(x - 40, y - 6, 80, 12); ctx.fillRect(x + 26, y - 100, 12, 96); ctx.fillRect(x - 36, y + 6, 8, 120); ctx.fillRect(x + 28, y + 6, 8, 120); ctx.fillStyle = rgba('#7f95dc', .25); ctx.fillRect(x - 40, y - 6, 80, 2); }

// ======================================================================= PLACE 26 · the plastic bottle you threw away this morning (26.01–26.06)
const CAP = [960, 540], BROT = .35;   // the bottle cap sits at the frame centre (the iris from 27.08 opens on it); the bottle leans down-right
function kitchen26(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 900, [[0, '#0c1340'], [1, '#18215c']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  const wx = 150, wy = 100, ww = 430, wh = 380;   // the window: a pale, cool morning (not the warm dawn of the solution part)
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#7f93c8'], [1, '#b8c4e6']]); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = '#5d6fa8'; for (let i = 0; i < 8; i++) { const bw = ww / 8, bh = 40 + 70 * H01(i * 7 + 3); ctx.fillRect(wx + i * bw, wy + wh - bh, bw - 2, bh); }
  ctx.strokeStyle = '#26336f'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, wx, wy, 1100, 900, [[0, rgba('#b8c8f0', .16)], [1, rgba('#b8c8f0', .02)]]);
  ctx.beginPath(); ctx.moveTo(wx + ww, wy); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(1250, 980); ctx.lineTo(760, 980); ctx.lineTo(wx, wy + wh); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#0b1235'; ctx.fillRect(-W, 900, 3 * W, 800);
  // the counter on the right, cabinets
  ctx.fillStyle = '#1c2763'; ctx.fillRect(1240, 600, 1200, 20); ctx.fillStyle = rgba('#8ea4e6', .35); ctx.fillRect(1240, 600, 1200, 2.5); ctx.fillStyle = '#131c50'; ctx.fillRect(1240, 620, 1200, 280);
  for (let x = 1260; x < 2400; x += 230) { ctx.fillStyle = rgba('#2a387a', .55); ctx.fillRect(x, 640, 210, 240); ctx.fillStyle = '#8e9bc8'; ctx.fillRect(x + 180, 700, 6, 40); }
  ctx.fillStyle = '#25316c'; ctx.fillRect(1380, 470, 70, 130); ctx.fillRect(1470, 520, 50, 80);   // jars on the counter
  // the pedal bin, its lid open behind
  ctx.fillStyle = '#1d2866'; ctx.save(); ctx.translate(960, 762); ctx.rotate(-.5); ctx.beginPath(); ctx.ellipse(0, -150, 168, 26, 0, 0, 7); ctx.fill(); ctx.fillRect(-168, -150, 336, 20); ctx.fillStyle = rgba('#8ea4e6', .2); ctx.fillRect(-168, -152, 336, 2.5); ctx.restore();
}
const BIN_Y = 760;   // the rim of the pedal bin: everything of the bottle above it is visible
function inBin(ctx, draw) { ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, H + BIN_Y + 9); ctx.moveTo(800, BIN_Y); ctx.lineTo(1120, BIN_Y); ctx.lineTo(1102, 1010); ctx.lineTo(818, 1010); ctx.closePath(); ctx.clip(); draw(); ctx.restore(); }
function binFront(ctx) { ctx.fillStyle = lin(ctx, 790, 0, 1130, 0, [[0, '#18225c'], [.5, '#2a3778'], [1, '#141d52']]); ctx.beginPath(); ctx.moveTo(800, BIN_Y + 8); ctx.lineTo(1120, BIN_Y + 8); ctx.lineTo(1102, 1010); ctx.lineTo(818, 1010); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#0a1034', .5); ctx.fillRect(800, BIN_Y + 18, 320, 10);   // the rim's shadow on the front
  ctx.fillStyle = '#33418a'; ctx.fillRect(788, BIN_Y, 344, 18); ctx.fillStyle = rgba('#9fb4ea', .4); ctx.fillRect(788, BIN_Y, 344, 2.5);
  ctx.fillStyle = '#0e1540'; ctx.fillRect(930, 1010, 60, 10); ctx.fillStyle = '#26326e'; ctx.fillRect(1090, 990, 40, 9); }   // the pedal
// the crumpled bottle: cap at (x, y), leaning down-right by rot. o { dis 0..1 (eaten from the bottom up), rib 0..1 (the cyan-rimmed ribbons
// crawl from the microbe at local (0, 145) down to the front), ribA (their alpha) }
const BOT_L = 360, botW = (q) => 62 + 8 * Math.sin(q * .09) - (q < 60 ? (60 - q) * .55 : 0);
const botFront = (dis) => BOT_L - clamp(dis) * (BOT_L - 40);   // the eaten front (local q)
const botScr = (lx, ly) => { const c = Math.cos(-BROT), sn = Math.sin(-BROT); return [CAP[0] + lx * c - ly * sn, CAP[1] + lx * sn + ly * c]; };   // bottle-local → design
function bottle(ctx, x, y, s, rot, t, o = {}) {
  const dis = clamp(o.dis ?? 0); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(0, o.sink ?? 0);
  const L = BOT_L, wv = botW, body = [];
  for (let q = 40; q <= L; q += 12) body.push([wv(q) + (H01(q) - .5) * 14, q]); const bodyL = body.map(([w, q]) => [-w - (H01(q * 3) - .5) * 14, q]).reverse();
  const front = botFront(dis);
  ctx.save(); ctx.beginPath(); ctx.rect(-200, -60, 400, front + 60); ctx.clip();
  const shape = () => { ctx.beginPath(); ctx.moveTo(-18, 10); ctx.lineTo(18, 10); body.forEach(([w, q]) => ctx.lineTo(w, q)); bodyL.forEach(([w, q]) => ctx.lineTo(w, q)); ctx.closePath(); };
  shape(); ctx.fillStyle = lin(ctx, -70, 0, 70, 0, [[0, rgba('#dfe9ff', .5)], [.45, rgba('#c9dcff', .34)], [1, rgba('#9fb4ea', .26)]]); ctx.fill();
  ctx.strokeStyle = rgba('#eef4ff', .92); ctx.lineWidth = 3.5; ctx.stroke();
  ctx.save(); shape(); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#e8f0ff', .22); ctx.fillRect(-46, 30, 16, L);   // the window's light along the left flank
  ctx.restore();
  ctx.strokeStyle = rgba('#eef4ff', .5); ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { const q = 80 + i * 40; ctx.beginPath(); ctx.moveTo(-50 + 20 * H01(i), q); ctx.lineTo(10 + 30 * H01(i + 5), q + 18 * (H01(i + 9) - .5)); ctx.lineTo(48, q - 10); ctx.stroke(); }
  ctx.fillStyle = rgba(P.cream, .62); ctx.fillRect(-58, 170, 116, 56); ctx.fillStyle = rgba('#4d6bc4', .5); ctx.fillRect(-58, 188, 116, 6); ctx.restore();
  ctx.fillStyle = '#4d6bc4'; ctx.beginPath(); ctx.roundRect(-24, -28, 48, 38, 6); ctx.fill(); ctx.fillStyle = rgba('#9fb4ea', .6); for (let i = 0; i < 5; i++) ctx.fillRect(-20 + i * 9, -24, 3, 30);
  if (dis > 0) {
    // the front edge is the plastic's chain: beads on a string, the links breaking where the ribbons bite
    const fw = wv(front) * .92, fb = [...Array(8)].map((_, i) => [lerp(-fw, fw, i / 7), front + 4 * Math.sin(i * 1.7 + t * 3)]);
    ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { const la = clamp(.6 - .9 * Math.sin(t * 2.2 + i * 1.9)); if (la <= 0) continue; ctx.strokeStyle = rgba('#e6efff', .7 * la); ctx.beginPath(); ctx.moveTo(...fb[i]); ctx.lineTo(...fb[i + 1]); ctx.stroke(); }
    fb.forEach(([bx, by]) => { ctx.fillStyle = '#e6efff'; ctx.beginPath(); ctx.arc(bx, by, 6, 0, 7); ctx.fill(); });
    // the eaten part: freed beads drift up and turn gold, then hand over to the ones that fly (drawn by the shot)
    for (let i = 0; i < 46; i++) { const q = 40 + H01(i * 7) * (L - 40); if (q < front) continue; const free = clamp((q - front) / 90), side = H01(i * 3) < .5 ? -1 : 1, bx = side * wv(q) * (.4 + .6 * H01(i)), by = q;
      const fa = 1 - sineIO(clamp((q - front - 60) / 70)); if (fa <= 0) continue;
      const dx = (H01(i * 5) - .5) * 160 * free + 4 * Math.sin(t * 1.7 + i), dy = -free * (60 + 120 * H01(i * 11)) + 5 * Math.sin(t * 2.1 + i * 2); halo(ctx, bx + dx, by + dy, 14, .5 * free * fa, GOLD.base, GOLD.core);
      ctx.fillStyle = rgba(mixHex('#e6efff', GOLD.lit, free), fa); ctx.beginPath(); ctx.arc(bx + dx, by + dy, 6, 0, 7); ctx.fill(); } }
  // the workers: ribbons with a cyan rim (made by the machine), crawling from the microbe to the front, then nibbling there
  const rib = clamp(o.rib ?? (dis > 0 ? 1 : 0)); if (rib > 0) for (let k = 0; k < 4; k++) { const rk = quartIO(clamp(rib * 1.5 - k * .14)), bite = 6 * Math.max(0, Math.sin(t * 5.2 + k * 1.9)), tx = -45 + k * 30 + 4 * Math.sin(t * 2.3 + k), ty = Math.min(front, 214) + 14 - bite;
    const sx = (k - 1.5) * 10, sy = 145 + 6 * Math.sin(k), px = lerp(sx, tx, rk) + Math.sin(Math.PI * rk) * (k - 1.5) * 22, py = lerp(sy, ty, rk);
    ribbonMini(ctx, px, py, .72, t + k * 1.3, { rim: CYAN.body, rot: lerp(.4 * (k - 1.5), -Math.PI / 2 + .3 * (k - 1.5), rk), a: (o.ribA ?? 1) * clamp(rib * 4 - k * .5) }); }
  ctx.restore();
}
// a protein: a folded ribbon (helix loops + an arrow), o { rim (outline colour), a, col }
function ribbonMini(ctx, x, y, s, t, o = {}) { const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate((o.rot ?? 0) + .3 * Math.sin(t * 1.3));
  const col = o.col || '#c9c2f0', path = () => { ctx.beginPath(); ctx.moveTo(-30, 8); for (let i = 0; i <= 24; i++) { const q = i / 24; ctx.lineTo(-30 + q * 44, 8 * Math.sin(q * Math.PI * 4 + t * 2) - 6 * q); } ctx.lineTo(22, -12); ctx.lineTo(30, -2); };
  if (o.rim) { path(); ctx.strokeStyle = rgba(o.rim, .9); ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  path(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
function ribbonBig(ctx, x, y, s, t, o = {}) {   // a larger working protein: a helix as overlapping loops + a sheet arrow
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.08 * Math.sin(t * .9 + x));
  const col = o.col || '#cfc8f2', dk = '#6d64a8';
  for (let i = 0; i < 6; i++) { const cx = -90 + i * 26, w = 1 + .06 * Math.sin(t * 2 + i); ctx.fillStyle = i % 2 ? dk : col; ctx.beginPath(); ctx.ellipse(cx, -10, 16 * w, 34, .35, 0, 7); ctx.fill(); }
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -30); ctx.quadraticCurveTo(110, -60, 120, 0); ctx.quadraticCurveTo(122, 40, 70, 40); ctx.lineTo(-10, 40); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, 26); ctx.lineTo(-40, 40); ctx.lineTo(-10, 54); ctx.closePath(); ctx.fill();
  if (o.rim) { ctx.strokeStyle = rgba(o.rim, .8); ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-90 + i * 26, -10, 18, 36, .35, 0, 7); ctx.stroke(); } }
  ctx.restore(); }
function cellBg(ctx, t, o = {}) {   // inside a cell: soft violet-indigo cytoplasm, a membrane arc at the edges, a few organelles
  ctx.fillStyle = rad(ctx, 960, 540, 1100, [[0, '#1d1d5e'], [1, '#0d1040']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.strokeStyle = rgba('#a99ee6', .35); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(960, 540, 1040, 0, 7); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(960, 540, 1015, 0, 7); ctx.stroke();
  for (let i = 0; i < 9; i++) { const x = 200 + H01(i * 13) * 1520, y = 150 + H01(i * 7 + 2) * 780, r = 30 + 60 * H01(i * 3); ctx.fillStyle = rgba('#3a3488', .35); ctx.beginPath(); ctx.ellipse(x + 8 * Math.sin(t * .3 + i), y, r * 1.4, r, i, 0, 7); ctx.fill(); }
  for (let i = 0; i < 80; i++) { const x = (H01(i * 31) * 2000 + t * 6 * (H01(i) - .5)) % 2000 - 40, y = H01(i * 17) * 1100; ctx.fillStyle = rgba('#b8b0f0', .18); ctx.fillRect(x, y, 3, 3); }
}
function beadChain(ctx, pts, a = 1, o = {}) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < pts.length - 1; i++) { if (o.broken && o.broken(i)) continue; ctx.strokeStyle = rgba('#e6efff', .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...pts[i]); ctx.lineTo(...pts[i + 1]); ctx.stroke(); }
  pts.forEach(([x, y]) => { ctx.fillStyle = o.col || '#e6efff'; ctx.beginPath(); ctx.arc(x, y, o.r ?? 9, 0, 7); ctx.fill(); }); ctx.restore(); }

// ======================================================================= PLACE 25 · lungs that slowly scar and stiffen (25.01–25.08)
const LUNG = [760, 520, 1.35];
function lungWing(s) { const p = new Path2D(); p.moveTo(s * 40, -170); p.bezierCurveTo(s * 120, -232, s * 232, -120, s * 252, 40); p.bezierCurveTo(s * 266, 160, s * 230, 232, s * 150, 232); p.bezierCurveTo(s * 90, 232, s * 50, 200, s * 40, 150); p.bezierCurveTo(s * 30, 60, s * 34, -60, s * 40, -170); p.closePath(); return p; }
const WL = lungWing(-1), WR = lungWing(1);
const SCARS = [[-170, 140, 70], [-205, 40, 55], [175, 160, 75], [210, 60, 50], [-120, 190, 45], [120, 200, 50], [-90, -60, 35], [150, -90, 30]];
function lungs(ctx, t, o = {}) {   // o { breath (amplitude), scar 0..1, a }
  const [cx, cy, sc] = LUNG, br = 1 + (o.breath ?? .03) * Math.sin(t * 2.1), sk = clamp(o.scar ?? 0);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(cx, cy); ctx.scale(sc * (1 + (br - 1) * .5), sc * br);
  for (const w of [WL, WR]) { ctx.fillStyle = rgba('#26306e', .6); ctx.fill(w); }
  ctx.save(); ctx.clip(WL); for (const [x, y, r] of SCARS) if (x < 0) scarBlob(ctx, x, y, r * sk, t); ctx.restore();
  ctx.save(); ctx.clip(WR); for (const [x, y, r] of SCARS) if (x > 0) scarBlob(ctx, x, y, r * sk, t); ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 3 / sc; for (const w of [WL, WR]) ctx.stroke(w);
  // trachea and bronchi
  ctx.lineCap = 'round'; ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 6 / sc; ctx.beginPath(); ctx.moveTo(0, -250); ctx.lineTo(0, -120); ctx.stroke();
  const br2 = (x0, y0, an, len, d) => { if (d > 4) return; const x1 = x0 + Math.cos(an) * len, y1 = y0 + Math.sin(an) * len; ctx.lineWidth = (5 - d) / sc; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); br2(x1, y1, an - .45, len * .68, d + 1); br2(x1, y1, an + .4, len * .68, d + 1); };
  br2(0, -120, Math.PI * .5 + .65, 80, 0); br2(0, -120, Math.PI * .5 - .65, 80, 0);
  ctx.restore();
}
function scarBlob(ctx, x, y, r, t) { if (r <= 1) return; ctx.fillStyle = rgba('#8a91b4', .55); ctx.beginPath(); for (let i = 0; i <= 14; i++) { const an = i / 14 * Math.PI * 2, rr = r * (.75 + .25 * H01(i * 7 + x)); i ? ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : ctx.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#5d6590', .6); ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - r * .6, y - r * .4 + k * r * .3); ctx.lineTo(x + r * .6, y - r * .2 + k * r * .3); ctx.stroke(); } }
function stairs25(ctx, t, x0, y0, n, sw, sh) { for (let i = 0; i < n; i++) { const x = x0 + i * sw, y = y0 - (i + 1) * sh; ctx.fillStyle = mixHex('#1c2763', '#263372', i / n); ctx.fillRect(x, y, W, sh + 2); ctx.fillStyle = rgba('#8ea4e6', .35); ctx.fillRect(x, y, W, 2.5); } }
// the scar cell with its pocket (25.03): a grey fibrous blob; the pocket is a notch at the upper right
const POCKET = [1130, 360];
function scarCell(ctx, t, x, y, r, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const path = new Path2D(); for (let i = 0; i <= 40; i++) { const an = i / 40 * Math.PI * 2 - Math.PI / 2; let rr = r * (1 + .05 * Math.sin(an * 5 + t * .6) + .03 * Math.sin(an * 11));
      const dn = Math.atan2(POCKET[1] - y, POCKET[0] - x), da = Math.atan2(Math.sin(an - dn), Math.cos(an - dn)); rr -= r * .22 * Math.exp(-(da * da) / .02);
      const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr; i ? path.lineTo(px, py) : path.moveTo(px, py); } path.closePath();
  ctx.fillStyle = rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, '#6e769e'], [1, '#3b4274']]); ctx.fill(path); ctx.save(); ctx.clip(path);
  ctx.strokeStyle = rgba('#a8aed0', .35); ctx.lineWidth = 3; for (let k = 0; k < 16; k++) { ctx.beginPath(); const yy = y - r + k * r / 8; ctx.moveTo(x - r, yy); ctx.bezierCurveTo(x - r * .3, yy - 30, x + r * .3, yy + 30, x + r, yy - 10); ctx.stroke(); } ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3; ctx.stroke(path); ctx.restore();
}
const NET25 = (() => { const r = prng(2504), n = []; for (let i = 0; i < 22; i++) n.push([220 + r() * 1480, 170 + r() * 700]); n[0] = [560, 540]; n[1] = [1360, 540]; for (let i = 2; i < n.length; i++) if (n[i][0] > 480 && n[i][0] < 1440 && Math.abs(n[i][1] - 540) < 70) n[i][1] += n[i][1] < 540 ? -90 : 90; const e = [];   // (nodes near the D–T line move off it)
  for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) { const d = Math.hypot(n[i][0] - n[j][0], n[i][1] - n[j][1]); if (d < 330 && !((i === 0 && j === 1))) e.push([i, j]); } return { n, e }; })();

// ======================================================================= the shots
export default function (Tm, R) {
  const P30 = [];
  // ---- 30.01–30.03: the ground in cross-section, the city on the gold line; "30" rises out of the line; the seismogram along the surface;
  // on "strike" one spike, the right block drops at the fault, the city lights flicker
  P30.push(shot({ id: '30.01', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['30.02', 1000, 585, 1.12, 2.2], [['strike', .9], 1110, 610, 1.24, 1.4]],
    bg: (ctx, t, s) => { const tj = at(s, 'strike'), [sx, sy] = shake(t, tj, 9), j = clamp((t - tj) / .32);
      K.ground(ctx, t, { glow: [960, 260, 1200, .38], stars: 60 });
      ctx.save(); ctx.translate(sx, sy); skyline(ctx, t, GY, { flicker: live(t, s, ['strike', -.02], ['strike', 1.1], .06), warm: .5 });
      strata(ctx, t, GY, { fx: 1180, drop: 6 + 16 * back(j) });
      const head = lerp(120, 1900, clamp((t - at(s, '30.02')) / ((tj - at(s, '30.02')) * 1780 / 1060)));
      trace(ctx, t, 120, head, 602, [{ x: 1180, a: 118, w: 150, f: .5 }], { a: on(t, s, '30.02', .4) });
      ctx.restore(); },
    els: [PNc('30.01', 30, 560, GY - 8, { clip: [0, -400, W, GY - 2 + 400], to: ['30.02', .5] })],
    out: bandOpen(552, ST.ys, { lead: .5, dur: 1.15 }) }));
  // ---- 30.04–30.08: the station: seven strips flow into the disc · an empty dashed frame (no example) · gold flickers before each big
  // quake connect (the pattern) · the disc thinks, a researcher with empty hands · the pattern lifts off the noise as its own layer
  P30.push(shot({ id: '30.04', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['30.05', 1250, 600, 1.12, 1.8], ['30.06', 860, 520, 1.3, 1.6], ['30.07', 1180, 575, 1.0, 1.8], ['30.08', 880, 450, 1.14, 1.6]],
    bg: nightBg([1300, 540, 1000, .4]),
    els: [FN('30.04', (ctx, t, u, s) => {
      const f0 = at(s, '30.04'), flow = 260 * sineIO(clamp((t - f0 + .4) / 5.5)) + 3 * (t - f0);
      station(ctx, t, s, { flow, think: .5 + .4 * on(t, s, '30.07', .8), gold: on(t, s, ['warning signs', -.1], 1.0), conn: on(t, s, ['anyway', -.2], 1.1), lift: on(t, s, ['makes it', -.1], 1.3), dim: on(t, s, ['makes it', -.1], 1.0) });
      dashFrame(ctx, 1560, 610, 250, 170, on(t, s, ['no example', -.1], .9), t, { a: 1 - on(t, s, ['30.07', -.35], .45) });
      const pk = on(t, s, ['Nobody told', .05], .9); if (pk > 0) researcher(ctx, 1690, 890, 300, t, { dir: -1, a: pk, armR: [.62, 1.25], armL: [-.62, -1.25], look: .2 });
    }, { d: .01 })],
    out: lineOpen(430, { lead: .5, dur: 1.1 }) }));
  // ---- 30.09–30.11: five big quakes on a timeline, "5" · before three of them the gold flickers, "3 / 5" · brackets: weeks ahead
  P30.push(shot({ id: '30.09', type: 'E', push: .03, c0: [960, 500, 1.0], cam: [['30.11', 900, 520, 1.32, 1.2]],
    bg: nightBg([960, 470, 1000, .4]),
    els: [FN('30.09', (ctx, t, u, s) => {
      const y = AX.y, ax = on(t, s, '30.09', .9);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .9 * ax); ctx.fillRect(AX.x0, y - 1.5, (AX.x1 - AX.x0) * sineIO(ax), 3); ctx.restore();
      for (let i = 0; i <= 30; i++) { const x = lerp(AX.x0, AX.x1, i / 30); if (x > lerp(AX.x0, AX.x1, ax)) break; ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x - 1, y - 6, 2, 12); }
      AX.q.forEach((x, i) => quakeMark(ctx, x, y, on(t, s, ['five big', .12 * i], .5), t));
      AX.warn.forEach((qi, j) => { const x = AX.q[qi] - 110, k = on(t, s, ['three of them', -.15 + .18 * j], .6); if (k <= 0) return;
        for (let d = 0; d < 4; d++) { const xx = x - 24 + d * 16, yy = y - 18 - 10 * Math.sin(d * 1.7 + j), kk = k * (.65 + .35 * Math.sin(t * 6 + d * 2 + j)); halo(ctx, xx, yy, 18, .8 * kk, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, kk); ctx.fillRect(xx - 2.5, yy - 2.5, 5, 5); }
        const br = on(t, s, ['Weeks', -.05 + .1 * j], .7); if (br > 0) { const x0 = x + 10, x1 = AX.q[qi] - 6, yb = y + 46; ctx.strokeStyle = rgba(GOLD.lit, .85 * br); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0, yb - 12); ctx.lineTo(x0, yb); ctx.lineTo(lerp(x0, x1, sineIO(br)), yb); if (br > .95) ctx.lineTo(x1, yb - 12); ctx.stroke();
          for (let w = 1; w < 4; w++) { const xw = lerp(x0, x1, w / 4), kw = clamp(br * 4 - w); if (kw > 0) { ctx.fillStyle = rgba(GOLD.lit, .8 * kw); ctx.fillRect(xw - 1.5, yb - 8, 3, 16); } } } });
      gnum(ctx, '5', 960, 300, 150, on(t, s, 'five', .7) * (1 - on(t, s, ['30.10', .15], .4)));
      gnum(ctx, '3 / 5', 960, 300, 150, on(t, s, ['of them', .1], .7));
    }, { d: .01 })],
    out: SLIDE(-1, { lead: .45, dur: 1.0 }) }));
  // ---- 30.12–30.13: newspaper scraps blow down the night street: WITHOUT WARNING, an amber strike · the scraps fly off, the camera tilts
  // down under the street: the fault pulses gold, you look down
  P30.push(shot({ id: '30.12', type: 'M', push: .02, c0: [960, 330, 1.3], cam: [['30.13', 960, 760, .9, 2.3]],
    bg: (ctx, t, s) => street30(ctx, t, { pulse: on(t, s, ['been warning', -.1], 1.0), look: lerp(.2, -.7, on(t, s, ['30.13', .2], 1.2)) }),
    els: [FN('30.12', (ctx, t, u, s) => {
      const t0 = at(s, '30.12'), off = on(t, s, ['30.13', -.1], 1.2), wind = (i) => ((t - t0) * (120 + 40 * i));
      for (let i = 0; i < 4; i++) { const x = 1900 - ((wind(i) + i * 520) % 2400), y = 160 + i * 110 + 30 * Math.sin(t * 1.3 + i); scrap(ctx, x, y - off * 300, 180, 120, .4 * Math.sin(t * 1.1 + i * 2), { seed: 31 + i, a: .8 }); }
      const mx = 960 - off * 900, my = 330 + 6 * Math.sin(t * 1.2) - off * 380, rot = -.05 + .03 * Math.sin(t * .9) - off * .6;
      scrap(ctx, mx, my, 760, 300, rot, { seed: 30, head: 'WITHOUT WARNING', hs: 84, lines: 5 });
      const sk = on(t, s, ['we always', -.05], .5); if (sk > 0) { ctx.save(); ctx.translate(mx, my); ctx.rotate(rot); strikeA(ctx, -330, -45, 660, sk, { lw: 10 }); ctx.restore(); }
    }, { d: .01 })],
    out: vPan({ lead: .6, dur: 1.3, carrier: (ctx, u, t, e) => { const k = Math.sin(Math.PI * u); for (let i = 0; i < 7; i++) { const y = lerp(-80, H + 80, ((u * 1.4 + i / 7) % 1)); halo(ctx, 1150 - (y - 540) * .12, y, 30, .6 * k, GOLD.base, GOLD.core); } } }) }));

  // ======================================================================= PLACE 29
  const P29 = [];
  const WX = (t, s) => lerp(1130, 1480, sineIO(span(t, s.a - .5, s.a + 9.5)));   // the whale's head front x (it glides right)
  // ---- 29.01–29.02: the deep ocean, light shafts, the sperm whale glides; "29" · click salvos run from its head as rings of short strokes
  P29.push(shot({ id: '29.01', type: 'M', push: .025, c0: [960, 540, 1.06], cam: [['29.02', 1180, 540, 1.14, 3.0]],
    bg: (ctx, t, s) => { ocean(ctx, t); const x = WX(t, s), y = 610 + 10 * Math.sin(t * .5); whale(ctx, x, y, 1500, t, {});
      clickRings(ctx, t, x + 6, y - 12, { t0: at(s, 'bursts'), every: 1.0, spread: .55, max: 1000, a: on(t, s, 'bursts', .3) }); },
    els: [PNc('29.01', 29, 330, 330, { to: ['29.02', .6] })],
    out: hPan({ lead: .5, dur: 1.1, carrier: (ctx, u, t) => { const k = Math.sin(Math.PI * u); for (let c = 0; c < 6; c++) { const x = lerp(1500, 420, quartIO(u)) + c * 46; ctx.fillStyle = rgba('#eef3ff', .85 * k); ctx.fillRect(x - 3, 495, 6, 90); } } }) }));
  // ---- 29.03–29.04: the clicks arrive at an ear (amber line): all the same · nothing more: the strokes flatten to a metronome line
  P29.push(shot({ id: '29.03', type: 'E', push: .03, c0: [960, 540, 1.0], cam: [['29.04', 900, 540, 1.1, 1.0]],
    bg: nightBg([1250, 520, 900, .35]),
    els: [FN('29.03', (ctx, t, u, s) => {
      ear(ctx, 1380, 520, 330, t, { a: on(t, s, ['29.03', -.3], .8) });
      const arr = clamp((t - at(s, '29.03') + .6) / 1.6);
      strokeRow(ctx, t, 540, { n: 14, x0: 340, x1: 1160, h: 90, u: arr, flat: on(t, s, 'Nothing', .55) });
      if (arr > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ctx.strokeStyle = rgba(AMBER.lit, .3 * Math.sin(Math.PI * ph) * (1 - on(t, s, 'Nothing', .5))); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1300, 540, 40 + ph * 70, -1, 1); ctx.stroke(); } ctx.restore(); }
    }, { d: .01 })],
    out: (next) => (next && next.id === 'eC1' ? SLIDE(-1) : bandOpen(540, [...Array(25)].map((_, r) => grY(r)), { lead: .45, dur: 1.1, pad: 30 })) }));
  // ---- eC1 (clip variant only): whale and ear, a picture window opens for the interview
  P29.push(shot({ id: 'eC1', type: 'M', push: .03, bg: (ctx, t) => { ocean(ctx, t, { dark: .3 }); whale(ctx, 520, 760, 700, t, { dark: .2 }); },
    els: [FN('eC1', (ctx, t, u, s) => { ear(ctx, 1640, 760, 170, t, {}); const k = on(t, s, ['eC1', .4], .9); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05070f', .85); ctx.beginPath(); ctx.roundRect(660, 220, 600, 338, 10); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); caps(ctx, 'GAŠPER BEGUŠ', 960, 620, on(t, s, ['Beguš', 0], .6), { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); }, { d: .01 })],
    out: toClip([660, 220, 600]) }));
  // ---- 29.05–29.06: the hydrophone chain in the ocean, the disc above the water; 1,000 salvos as a grid of tiny stroke rows · the camera
  // sinks: the whale in the dark, its rings lose themselves in the depth, disc and ear small at the edge
  P29.push(shot({ id: '29.05', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['29.06', 960, 1420, .92, 2.8]],
    bg: (ctx, t, s) => { ocean(ctx, t, { dark: .2 + .55 * on(t, s, '29.06', 2.6) }); seaTop(ctx, t, 205); hydrophones(ctx, t, 150, 205, 2000);
      const wk = on(t, s, ['29.06', .3], 1.8); if (wk > 0) { const t6 = s.r('29.06'), wx = 1110 + 30 * clamp((t - t6) / 4.5); whale(ctx, wx, 1560, 1000, t, { dark: .55, a: wk });
        clickRings(ctx, t, wx + 8, 1552, { t0: t6 + .4, every: 1.15, spread: .5, max: 620, a: .75 * wk, col: '#c9d6ff' }); } },
    els: [FN('29.05', (ctx, t, u, s) => {
      const lk = on(t, s, 'listened', .7); disc(ctx, 960, 112, 44, t, { think: .45 + .45 * lk });
      if (lk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 150, 0, 820, [[0, rgba(CYAN.body, .18 * lk)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(944, 150); ctx.lineTo(976, 150); ctx.lineTo(1730, 820); ctx.lineTo(570, 820); ctx.closePath(); ctx.fill(); ctx.restore(); }
      const scan = lerp(560, 1760, ((t - at(s, 'listened')) / 2.4 % 1 + 1) % 1);
      burstGrid(ctx, t, clamp((t - s.a + .1) / 1.6), { scan: lk > 0 ? scan : null, a: 1 - .75 * on(t, s, '29.06', 1.4) });
      gnum(ctx, '1,000', 350, 600, 150, on(t, s, 'thousand', .7) * (1 - on(t, s, ['29.06', .2], .6)));
      const ek = on(t, s, ['still a', -.2], .9); if (ek > 0) { disc(ctx, 300, 1235, 30, t, { a: ek, think: .2 }); ear(ctx, 300, 1352, 84, t, { a: ek }); }
      const sk = on(t, s, ['29.07', -1.1], .6); salvo(ctx, 1310, 1558, 19 + 4 * sk, .35 + .65 * sk, 10.5); if (sk > 0) halo(ctx, 1310, 1558, 70, .35 * sk, '#cfe0ff', '#ffffff');
    }, { d: .01 })],
    out: PORT([1262, 1531, 96, 54], { lead: .5, dur: 1.15 }) }));
  // ---- 29.07 (wow): the salvo, big: in each stroke a hidden form unfolds, gold formant bands · the same shapes recur: they connect
  P29.push(shot({ id: '29.07', type: 'E', push: .03, c0: [960, 525, 1.0], cam: [['caught', 960, 520, 1.07, 2.4]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [960, 520, 1000, .32], stars: 30 }); },
    els: [FN('29.07', (ctx, t, u, s) => { const th = at(s, 'heard');
      formantPanels(ctx, t, { unfold: (i) => (t - th - .08 * i) / .9, conn: on(t, s, ['caught', -.25], 1.3) }); }, { d: .01 })],
    out: PULL([1440, 640, 384, 216], { lead: .5, dur: 1.1 }) }));
  // ---- 29.08–29.10: a human voice (amber wave) breaks into a few small blocks · they become the vowels a e i o u, each with its bands ·
  // the parked whale card hands its two shapes over: they sit next to "a" and "i" and match; the whale crosses the background
  P29.push(shot({ id: '29.08', type: 'E', push: .025, c0: [960, 540, 1.0], cam: [['29.10', 960, 520, 1.05, 2.2]],
    bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [900, 480, 1000, .34], stars: 30 });
      const t10 = s.r('29.10'), wk = span(t, t10 - .4, t10 + 6.5); if (wk > 0 && wk < 1) whale(ctx, lerp(-250, 2600, wk), 815, 760, t, { a: .55 * Math.sin(Math.PI * wk) ** .3, dark: .25 }); },
    els: [FN('29.08', (ctx, t, u, s) => {
      const vw = on(t, s, ['29.08', .1], 1.3), br = on(t, s, ['small sounds', -.15], .9), vo = on(t, s, 'Vowels', .5), t10 = s.r('29.10');
      voiceWave(ctx, t, vw, br, 1 - vo);
      VX.forEach((x, i) => { const k = on(t, s, ['Vowels', -.05 + .07 * i], .7), dim = (i === 1 || i === 3 || i === 4) ? 1 - .6 * on(t, s, ['29.10', .1], .7) : 1;
        if (k <= 0) return; ctx.save(); ctx.globalAlpha *= dim; big(ctx, [[VG[i], 0]], x, 375, 150, k, { align: 'center' }); bandBox(ctx, x, VC.y0, VC.w, VC.h, VB[i], on(t, s, ['Vowels', .25 + .07 * i], .8)); ctx.restore(); });
      // the whale card (pulled in at the start), then its two shapes fly to "a" and "i"
      const cx = 1440, cy = 640, cw = 384, fly = (j) => quartIO(clamp((t - t10 - .1 - .15 * j) / 1.1));
      whaleCard(ctx, t, cx, cy, cw, 1 - on(t, s, ['29.10', .5], .6));
      [[0, 0], [1, 2]].forEach(([pi, vi], j) => { const e = fly(j); if (t < t10 - .05) return; const sc = cw / W;
        const x0 = cx + FPX(pi) * sc, y0 = cy + FPY * sc, w0 = FPW * sc, h0 = FPH * sc, x1 = VX[vi] + 132, y1 = VC.y0, w1 = VC.w, h1 = VC.h;
        bandBox(ctx, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * e) * 60, lerp(w0, w1, e), lerp(h0, h1, e), FB[FT[pi]], 1, { whale: true });
        const lk = on(t, s, ['29.10', 1.3 + .15 * j], .6); if (lk > 0) FB[FT[pi]].forEach((f) => { const yy = VC.y0 + f * VC.h; glowPath(ctx, [[VX[vi] - 70, yy], [lerp(VX[vi] - 70, VX[vi] + 202, lk), yy]], GOLD.core, 2.5, .9, { gw: 5 }); });
        if (lk > 0 && lk < 1) halo(ctx, VX[vi] + 66, VC.y0 + VC.h / 2, 160, .4 * Math.sin(Math.PI * lk), GOLD.base, GOLD.core);
        const wi = on(t, s, ['29.10', .8 + .15 * j], .6); if (wi > 0) whale(ctx, VX[vi] + 196, 352, 128, t, { a: wi, phase: t * 1.6 + j }); });
    }, { d: .01 })],
    out: blinds([300, 450, 600, 750], { lead: .5, dur: 1.2 }) }));

  // ======================================================================= PLACE 28
  const P28 = [];
  const dayAt = (t, s) => { const a0 = s.r('28.02') - .2, a1 = s.r('28.03') + .3, k = span(t, a0, a1); if (k <= 0 || k >= 1) return { d: 0, ph: .5 + .02 * Math.sin(t * .3), m: k >= 1 ? 1 : 0 }; const cyc = k * 7.5; return { d: .5 - .5 * Math.cos(cyc * Math.PI * 2) * (1 - Math.abs(2 * k - 1) ** 6) - (k < .02 ? 0 : 0), ph: cyc % 1, m: k }; };
  // ---- 28.01–28.03: the dark lab: shelves of vials, the arm with its cyan rim working, an empty stool, a coat on the hook; "28" · through the
  // window day and night race, the arm keeps working, the month bar fills · the empty stool, the arm alone, the door with its dark window
  P28.push(shot({ id: '28.01', type: 'M', push: .02, c0: [960, 500, 1.0], cam: [['28.02', 1100, 430, 1.1, 2.0], ['28.03', 1640, 560, 1.12, 2.4]],
    bg: (ctx, t, s) => { const D = dayAt(t, s);
      ctx.fillStyle = lin(ctx, 0, -200, 0, 830, [[0, '#0b1238'], [1, '#162060']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
      ctx.fillStyle = lin(ctx, 0, 830, 0, 1200, [[0, '#0d1543'], [1, '#070b2a']]); ctx.fillRect(-W, 830, 3 * W, 800);
      labWindow(ctx, t, 980, 160, 400, 360, D.d, D.ph);
      shelves(ctx, 60, 760, [300, 450, 600]);
      monthBar(ctx, 300, 96, D.m);
      labCoat(ctx, 1770, 300, 300, t); labDoor(ctx, 1930, 250, 250, 580);
      // the bench, the rack, the reaction block, the small monitor (portal into 28.04)
      ctx.fillStyle = '#1d2a66'; ctx.fillRect(-100, BY28 + 0, 2600, 22); ctx.fillStyle = rgba('#7f95dc', .4); ctx.fillRect(-100, BY28, 2600, 2.5); ctx.fillStyle = '#121a4a'; ctx.fillRect(-100, BY28 + 22, 2600, 110);
      for (let x = 0; x < 2500; x += 260) { ctx.fillStyle = rgba('#2a387a', .5); ctx.fillRect(x + 10, BY28 + 34, 236, 86); }
      ctx.fillStyle = '#26326e'; ctx.fillRect(760, BY28 - 14, 130, 14); for (let i = 0; i < 5; i++) vial(ctx, 776 + i * 24, BY28 - 14, .8, VCOL[i]);
      ctx.fillStyle = '#26326e'; ctx.beginPath(); ctx.roundRect(1130, BY28 - 40, 130, 40, 6); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(CYAN.body, .35 + .25 * Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(1152 + i * 29, BY28 - 26, 7, 0, 7); ctx.fill(); }
      monitor(ctx, t, 1255, 575, 140, 78.75, (c) => tree28(c, t, { path: .25 + .1 * Math.sin(t) }), { stand: 30 });
      const L = armLoop(t + 0.4, 800, 1180, BY28 - 120); robotArm(ctx, 990, BY28, L.x, L.y, t, { hold: L.hold ? VCOL[2] : null, open: L.open });
      halo(ctx, 990, BY28 - 200, 260, .12, CYAN.body, CYAN.core); stool(ctx, 1560, 965, 175); },
    els: [PNc('28.01', 28, 1560, 470, { to: ['28.02', .4] })],
    out: PORT([1255, 575, 140, 78.75], { lead: .55, dur: 1.2 }) }));
  // ---- 28.04–28.07: the tree of experiments on the monitor, the arm's cyan path picks the next node · (on the bench) four nodes turn gold,
  // "4", the closed textbook beside it riffles, no page has them · an arrow from the book to the arm, struck through · the book opens,
  // the four gold reactions fly into it as new pages
  P28.push(shot({ id: '28.04', type: 'E', push: .015, c0: [MON[0] + MON[2] / 2, MON[1] + MON[3] / 2, W / MON[2]], cam: [['28.05', 940, 520, 1.0, 2.2], ['28.07', 1300, 610, 1.16, 2.2]],
    bg: (ctx, t, s) => { ctx.fillStyle = lin(ctx, 0, -100, 0, 830, [[0, '#0b1238'], [1, '#172162']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
      ctx.fillStyle = '#1d2a66'; ctx.fillRect(-W, 820, 3 * W, 24); ctx.fillStyle = rgba('#7f95dc', .4); ctx.fillRect(-W, 820, 3 * W, 2.5); ctx.fillStyle = '#10183f'; ctx.fillRect(-W, 844, 3 * W, 600); },
    els: [FN('28.04', (ctx, t, u, s) => {
      const pth = clamp((t - at(s, 'decided') + .1) / 1.9), gold = TREE.gold.map((_, i) => on(t, s, ['four', .09 * i], .5));
      monitor(ctx, t, MON[0], MON[1], MON[2], MON[3], (c) => tree28(c, t, { path: pth, gold }), { stand: 72 });
      const L = armLoop(t, 1150, 1330, 690, 3.2), lean = on(t, s, ['learn them', -.2], .8);
      robotArm(ctx, 1240, 820, lerp(L.x, 1210, lean), lerp(L.y, 600, lean), t, { open: L.open });
      const rf = clamp((t - at(s, 'textbook') + .1) / 1.3), op = on(t, s, ['books will', -.1], 1.0);
      const pages = TREE.gold.map((_, i) => on(t, s, ['learn them', .45 + .14 * i], .3));
      book28(ctx, t, 1470, 820, 170, 230, { riffle: rf, open: op, pages });
      gnum(ctx, '4', 1560, 450, 170, on(t, s, 'four', .6) * (1 - on(t, s, ['28.06', -.2], .5)));
      // the arrow book → arm, struck through
      const ak = on(t, s, ['learn', -.05], .7) * (1 - on(t, s, ['28.07', .1], .5)); arrowG(ctx, 1500, 650, 1320, 560, ak, { curve: -70, col: P.cream, lw: 4 });
      const sk = on(t, s, ['books.', -.25], .45) * (1 - on(t, s, ['28.07', .1], .5)); strikeA(ctx, 1355, 640, 120, sk, { tilt: -50 });
      // the four gold reactions fly from the screen into the open book as pages
      TREE.gold.forEach((ni, i) => { const t0 = at(s, 'learn them') - .35 + .14 * i, k = span(t, t0, t0 + .8); if (k <= 0 || k >= 1) return; const n = TREE.nodes[ni], sx = MON[0] + (n.x - MON[0]), sy = n.y, e = quartIO(k);
        const x = lerp(sx, 1555, e), y = lerp(sy, 705, e) - Math.sin(Math.PI * e) * 160; ctx.save(); ctx.translate(x, y); ctx.rotate((1 - e) * 1.2 - .2); halo(ctx, 0, 0, 50, .6, GOLD.base, GOLD.core); ctx.fillStyle = mixHex('#f3e6b8', GOLD.lit, .6); ctx.fillRect(-26, -34, 52, 68); ctx.restore(); });
    }, { d: .01 })],
    out: PORT([1478, 660, 140, 79], { lead: .5, dur: 1.15 }) }));
  // ======================================================================= PLACE 27
  const P27 = [];
  const morphTip = (t) => (i) => Math.floor(((t * 1.5 + i * .61) % 5 + 5) % 5);
  // ---- 27.01: a blueprint grid: cyan plotter lines draw a vaccine particle (a sphere with spikes); "27"
  P27.push(shot({ id: '27.01', type: 'E', push: .025, c0: [960, 540, 1.0], cam: [['computer', 960, 530, 1.08, 2.2]],
    bg: (ctx) => blueprintBg(ctx),
    els: [FN('27.01', (ctx, t, u, s) => { const pu = clamp((t - s.a - .2) / 3.4), n = 22, len = 62;
      const ck = on(t, s, '27.01', .8); ctx.save(); ctx.globalAlpha *= .5 * ck; ctx.strokeStyle = CYAN.body; ctx.lineWidth = 1.5; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(700, 540); ctx.lineTo(1220, 540); ctx.moveTo(960, 280); ctx.lineTo(960, 800); ctx.stroke(); ctx.beginPath(); ctx.arc(960, 540, 300, -.4, .4); ctx.stroke(); ctx.restore();
      spiky(ctx, 960, 540, 190, t, { u: pu, n, col: CYAN.body, lw: 3.5, len: () => len, tip: () => 0, tipCol: () => CYAN.core });
      const [px, py] = penAt(960, 540, 190, pu, n, len); plotter(ctx, px, py, 1 - on(t, s, ['computer', .5], .6));
    }, { d: .01 }), PNc('27.01', 27, 330, 300, { to: ['27.02', -.4] })],
    out: IRIS(960, 540, 260, { lead: .5, dur: 1.1 }) }));
  // ---- 27.02–27.05: a coronavirus (line drawing) keeps changing its spikes · a net fits one form, the next slips through · the particle
  // carries many different spike tips (mosaic) · the family tree, SARS and COVID, the gold net takes in the whole tree
  P27.push(shot({ id: '27.02', type: 'E', push: .02, c0: [960, 530, 1.0], cam: [['27.05', 960, 545, .97, 2.0]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [960, 520, 1000, .38], stars: 40 }); },
    els: [FN('27.02', (ctx, t, u, s) => {
      const t3 = s.r('27.03'), t4 = s.r('27.04'), t5 = s.r('27.05'), out3 = 1 - on(t, s, ['27.04', -.1], .6);
      // V1: the changing virus; on "one" it is caught in the net (the net fits this form, the morph stops)
      const cg = on(t, s, 'one', .7), v1x = lerp(960, 1150, quartIO(clamp((t - t3 - .1) / 1.0))), v1y = lerp(530, 420, quartIO(clamp((t - t3 - .1) / 1.0)));
      const tipNow = morphTip(t), tipHeld = morphTip(at(s, 'one'));
      spiky(ctx, v1x, v1y, 150, t, { u: clamp((t - s.a + .1) / .9), n: 16, lw: 3.5, len: (i) => 52 + 16 * Math.sin(t * (2.2 - 2 * cg) + i * 1.3), tip: cg > .5 ? tipHeld : tipNow, a: out3, rot: .2 * Math.sin(t * .4) });
      const nk = on(t, s, ['27.03', 0], .7); meshNet(ctx, t, 1330, 56, 190, 860, { a: nk * out3, bulge: 26 * cg, by: 420 });
      if (cg > 0 && cg < 1) halo(ctx, 1300, 420, 160, .35 * Math.sin(Math.PI * cg), P.cream, '#ffffff');
      // V2: a different form slips through the net lower down
      const v2 = span(t, at(s, 'miss') - .55, at(s, 'miss') + 1.3); if (v2 > 0 && v2 < 1) spiky(ctx, lerp(-180, 2150, v2), 700, 105, t, { n: 12, lw: 3, len: () => 34, tip: () => 1, a: out3, rot: t * .6 });
      // the vaccine particle: cyan, its tips all different (mosaic)
      const pk = on(t, s, ['27.04', .1], 1.0), mv = quartIO(clamp((t - t5 + .05) / 1.1));
      if (pk > 0) spiky(ctx, lerp(960, 330, mv), lerp(520, 270, mv), lerp(160, 70, mv) * (.4 + .6 * pk), t, { n: 24, lw: lerp(3.5, 2.5, mv), col: CYAN.body, len: () => lerp(58, 26, mv), rot: t * .15,
        tip: (i) => (on(t, s, ['aimed', .1 + i * .03], .3) > .5 ? i % 5 : 0), tipCol: (i) => [CYAN.core, P.cream, '#b9a8ff', GOLD.lit, P.cream][i % 5], a: pk });
      // the family tree, the names, the gold net around all of it
      family27(ctx, t, clamp((t - t5 - .1) / 1.6), { names: { 3: on(t, s, 'SARS', .5), 5: on(t, s, 'COVID', .5) }, net: clamp((t - at(s, 'whole') + .1) / 1.4), from: [330, 270] });
    }, { d: .01 })],
    out: PULL([1060, 190, 400, 225], { lead: .5, dur: 1.15 }) }));
  // ---- 27.06–27.07: (a study clinic's waiting room) a row of small amber people, gold checks: safe · a dashed shield outline, still empty
  P27.push(shot({ id: '27.06', type: 'M', push: .02, c0: [960, 540, 1.0], cam: [['27.07', 1440, 540, 1.2, 2.0]],
    bg: (ctx, t, s) => { ctx.fillStyle = lin(ctx, 0, -200, 0, 830, [[0, '#0c1340'], [1, '#18215c']]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.fillStyle = lin(ctx, 0, 830, 0, 1200, [[0, '#0f1748'], [1, '#080c2c']]); ctx.fillRect(-W, 830, 3 * W, 800);
      ctx.fillStyle = rgba('#7f95dc', .18); ctx.fillRect(-W, 828, 3 * W, 3);
      ctx.fillStyle = rad(ctx, 760, 520, 820, [[0, rgba('#3a4a92', .55)], [.6, rgba('#2a3678', .25)], [1, rgba('#2a3678', 0)]]); ctx.fillRect(-W, -H, 3 * W, 830 + H);   // the lamp's pool on the wall
      halo(ctx, 760, 120, 700, .22, AMBER.base, AMBER.lit); ctx.fillStyle = '#2a387a'; ctx.fillRect(560, 80, 400, 14); ctx.fillStyle = rgba(AMBER.lit, .8); ctx.fillRect(580, 94, 360, 4);   // the ceiling light
      ctx.fillStyle = '#0c1440'; ctx.fillRect(1048, 178, 424, 249); ctx.save(); ctx.beginPath(); ctx.rect(1060, 190, 400, 225); ctx.clip(); ctx.fillStyle = '#0a1134'; ctx.fillRect(1060, 190, 400, 225);
      ctx.translate(1060, 190); ctx.scale(400 / W, 400 / W); K.ground(ctx, t, { glow: [960, 520, 1000, .38], stars: 0 }); family27(ctx, t, 1, { names: { 3: 1, 5: 1 }, net: 1, from: [330, 270] }); ctx.restore();
      for (let i = 0; i < 6; i++) chair(ctx, 300 + i * 175, 706); },
    els: [FN('27.06', (ctx, t, u, s) => {
      for (let i = 0; i < 6; i++) { const x = 300 + i * 175, h = 150 + 14 * H01(i * 5 + 2); seated(ctx, x, 700, h, 826, t + i * 1.7, { hair: [0, 2, 1, 0, 2, 1][i], arm: i % 2, lean: .05 * Math.sin(t * .5 + i) - (i === 3 ? .12 : 0) });
        goldCheck(ctx, x - 8, 700 - h * .98, 1.2, on(t, s, ['safe', -.25 + .08 * i], .5)); }
      const sk = on(t, s, ['Whether', 0], .8); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; shield(ctx, 1610, 560, 1.0); ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    }, { d: .01 })],
    out: PORT([1540, 520, 140, 79], { lead: .5, dur: 1.15 }) }));
  // ---- 27.08 (wow): a timeline: the gold net is already waiting; a new virus comes in from the right and runs into it: caught
  P27.push(shot({ id: '27.08', type: 'E', push: .025, c0: [960, 540, 1.0], cam: [['meet', 860, 520, 1.14, 1.5]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [800, 520, 1000, .4], stars: 40 }); },
    els: [FN('27.08', (ctx, t, u, s) => { const y = 640, ax = on(t, s, '27.08', .9);
      ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(140, y - 1.5, 1640 * sineIO(ax), 3); for (let x = 140; x <= 140 + 1640 * ax; x += 82) { ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(x - 1, y - 7, 2, 14); }
      const ck = on(t, s, ['meet', -.05], .6), vk = span(t, at(s, 'next coronavirus') - .2, at(s, 'meet')), vx = lerp(2080, 790, 1 - (1 - vk) ** 2.2);
      goldWeb(ctx, t, 760, 500, 132, { u: on(t, s, '27.08', 1.0), catchK: ck });
      if (vk > 0) spiky(ctx, vx, 500, lerp(70, 58, ck), t, { n: 14, lw: 3, len: () => 28, tip: (i) => (i % 2 ? 3 : 1), rot: -t * (1 - ck) * 1.2, a: 1 - .35 * ck });
      if (ck > 0 && ck < 1) halo(ctx, 770, 500, 260, .5 * Math.sin(Math.PI * ck), GOLD.base, GOLD.core);
      const rk = on(t, s, ['ready', -.1], .7); if (rk > 0) { ctx.fillStyle = rgba(GOLD.lit, rk); ctx.fillRect(538, y - 22, 5, 44); ctx.fillStyle = rgba(P.cream, rk); ctx.fillRect(788, y - 22, 5, 44);
        const bk = on(t, s, ['before', -.1], .7); ctx.strokeStyle = rgba(GOLD.lit, .9 * bk); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540, y + 34); ctx.lineTo(540, y + 50); ctx.lineTo(lerp(540, 790, sineIO(bk)), y + 50); if (bk > .95) ctx.lineTo(790, y + 34); ctx.stroke(); }
    }, { d: .01 })],
    out: IRIS(770, 500, 110, { lead: .5, dur: 1.1 }) }));

  // ======================================================================= PLACE 26
  const P26 = [];
  const MIC = [1009, 676];   // a tiny living cell on the bottle (the zoom of 26.02 goes into it)
  const microbe = (ctx, t, r = 6) => { ctx.fillStyle = '#5b4fa8'; ctx.beginPath(); ctx.ellipse(MIC[0], MIC[1], r * 1.3, r, .4, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#d6ccff', .8); ctx.lineWidth = r * .25; ctx.stroke(); };
  // ---- 26.01: the crumpled plastic bottle in the kitchen bin, in the cool light of the morning window; "26" (hard cut to the mid-roll)
  P26.push(shot({ id: '26.01', type: 'M', push: 0, c0: [960, 540, 1.0], cam: [['bottle', 960, 590, 1.08, 1.9]],
    bg: (ctx, t) => { kitchen26(ctx, t); inBin(ctx, () => bottle(ctx, CAP[0], CAP[1], 1, -BROT, t)); microbe(ctx, t); binFront(ctx); },
    els: [PNc('26.01', 26, 1650, 430, {})],
    out: CUT }));
  // ---- 26.02–26.05: (on the cut: the same bottle, the same place) the zoom goes into a cell: proteins as folded ribbons at work · three little
  // jobs: one digests, one builds, one takes a chain apart · the cyan disc prints 600 small ribbons into a grid, "600" · in every three
  // cells two glow gold, "2 / 3"
  P26.push(shot({ id: '26.02', pre: mrPre('26.02', 1), type: 'E', push: .015, c0: [960, 590, 1.08], cam: [[(s) => s.r('26.02') - .4, 960, 540, 1.0, 1.6]],
    bg: (ctx, t, s) => { const tz = s.r('26.02') - .4, z = span(t, tz, tz + 1.6), e = quartIO(z), Z = Math.exp(Math.log(240) * e), cx = lerp(MIC[0], 960, e), cy = lerp(MIC[1], 540, e), r = 7 * Z;
      if (r < 1500) { ctx.save(); ctx.translate(cx, cy); ctx.scale(Z, Z); ctx.translate(-MIC[0], -MIC[1]); kitchen26(ctx, t); inBin(ctx, () => bottle(ctx, CAP[0], CAP[1], 1, -BROT, t)); microbe(ctx, t); binFront(ctx); ctx.restore(); }
      if (z > 0) { ctx.save(); if (r < 1500) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); } const k = clamp(r / 1150); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-960, -540); cellBg(ctx, t); s.cellK = k; ctx.restore(); } },
    els: [FN('26.02', (ctx, t, u, s) => {
      const tz = s.r('26.02') - .4, z = span(t, tz + .9, tz + 1.9); if (z <= 0) return;
      const t3 = s.r('26.03'), t4 = s.r('26.04'), t5 = s.r('26.05'), act = on(t, s, '26.03', .6) * (1 - on(t, s, ['26.04', -.2], .6)), free = 1 - on(t, s, ['26.03', -.3], .6);
      // the wandering workers (before the three jobs)
      for (let i = 0; i < 6; i++) { const x = 300 + i * 270 + 40 * Math.sin(t * .4 + i), y = 380 + 280 * H01(i * 7) + 30 * Math.sin(t * .5 + i * 2); ribbonBig(ctx, x, y, .7 + .3 * H01(i), t + i, { a: z * free * (1 - on(t, s, ['26.04', -.2], .5)) }); }
      // three jobs
      const JX = [480, 960, 1440]; JX.forEach((x, i) => ribbonBig(ctx, x, 520, 1.0, t + i, { a: act }));
      if (act > 0) { ctx.save(); ctx.globalAlpha *= act;
        const dg = on(t, s, 'digest', .9); ctx.fillStyle = '#e6dcc0'; ctx.beginPath(); ctx.arc(JX[0] + 150, 520, 34 * (1 - dg) + 2, 0, 7); ctx.fill(); for (let k = 0; k < 6; k++) { const q = dg; ctx.beginPath(); ctx.arc(JX[0] + 150 + Math.cos(k) * 60 * q, 520 + Math.sin(k) * 60 * q, 5 * (1 - q * .7), 0, 7); ctx.fill(); }
        const bd = on(t, s, 'build', 1.0), n2 = Math.floor(2 + 6 * bd); beadChain(ctx, [...Array(n2)].map((_, k) => [JX[1] - 80 + k * 26, 640 + 6 * Math.sin(k + t)]), 1);
        const bk = on(t, s, 'break', .9); beadChain(ctx, [...Array(8)].map((_, k) => [JX[2] - 90 + k * 26 + (k - 3.5) * 14 * bk, 640 + 6 * Math.sin(k + t) + (H01(k) - .5) * 40 * bk]), 1, { broken: () => bk > .3 });
        JX.forEach((x, i) => { const k = [dg, bd, bk][i]; if (k > 0 && k < 1) halo(ctx, x + 60, 560, 200, .3 * Math.sin(Math.PI * k), '#b9a8ff', '#ffffff'); }); ctx.restore(); }
      // the disc prints 600 small ribbons into a grid; then two of every three glow gold
      const dk = on(t, s, ['26.04', .1], .8); if (dk > 0) { disc(ctx, 960, 150, 48, t, { a: dk, think: .7 });
        // printed in groups of three (a small gap after every third cell); on "Two" two of every three light up gold in a fast diagonal sweep, the third dims
        const pr = clamp((t - at(s, 'six hundred') + .1) / 2.2), g5 = (c, r) => on(t, s, ['Two', -.1 + (c + r) * .016], .35), dim = on(t, s, ['Two', .1], .5);
        for (let i = 0; i < 600; i++) { const c = i % 30, r = Math.floor(i / 30), k = clamp(pr * 22 - r - c * .02); if (k <= 0) continue; const x = 470 + c * 31.5 + Math.floor(c / 3) * 6, y = 312 + r * 26;
          const gk = c % 3 !== 2 ? g5(c, r) : 0; if (gk > 0) halo(ctx, x, y, 21, .62 * gk, GOLD.base, GOLD.core);
          ribbonMini(ctx, x, y, .36 * (.5 + .5 * k) * (1 + .12 * gk), t + i * .37, { rim: gk > .5 ? null : CYAN.body, col: gk > 0 ? mixHex('#c9c2f0', GOLD.lit, gk) : '#c9c2f0', a: k * (c % 3 === 2 ? 1 - .62 * dim : 1) }); }
        const hy = 312 + Math.min(19, Math.floor(pr * 22)) * 26; if (pr > 0 && pr < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 190, 0, hy, [[0, rgba(CYAN.body, .25)], [1, rgba(CYAN.body, .05)]]); ctx.beginPath(); ctx.moveTo(940, 190); ctx.lineTo(980, 190); ctx.lineTo(1450, hy); ctx.lineTo(470, hy); ctx.closePath(); ctx.fill(); ctx.restore(); } }
      gnum(ctx, '600', 1700, 600, 150, on(t, s, 'six hundred', .6) * (1 - on(t, s, ['26.05', -.15], .4)));
      gnum(ctx, '2 / 3', 1700, 600, 130, on(t, s, ['Two', .25], .6));
    }, { d: .01 })],
    out: PULL([856, 534, 240, 135], { lead: .5, dur: 1.15 }) }));
  // ---- 26.06 (wow): (in the kitchen bin) the zoom has come back out into the microbe on the bottle; ribbons with a cyan rim crawl from it
  // to the bottle and nibble the chain into beads from the bottom up · the freed beads (scattered dots) drift up and, on "no living thing
  // ever made", link up in gold into a small cluster (the carrier: the cluster becomes the air sacs of the lungs in 25)
  const CLc = [1150, 440], CLn = [[-6, 92], [0, 48], [-40, 14], [42, 10], [-74, -18], [-30, -40], [14, -50], [62, -30], [-60, 46], [70, 40], [-48, -78], [34, -88], [-96, 18]],
    CLe = [[0, 1], [1, 2], [1, 3], [2, 8], [3, 9], [2, 4], [2, 5], [3, 6], [3, 7], [4, 12], [5, 10], [6, 11]];
  const dis26 = (t, s) => lerp(.39, 1, sineIO(clamp((t - at(s, 'eaten') + .4) / 3.2))), sink26 = (dz) => Math.max(0, 222 - botFront(dz));   // the rest sinks: its front stays at the rim
  P26.push(shot({ id: '26.06', type: 'M', push: .02, c0: [1000, 640, 1.5], cam: [['eaten', 985, 600, 1.3, 2.6]],
    bg: (ctx, t, s) => { const eat = t > at(s, 'eaten') - .4, rib = span(t, s.a + .45, at(s, 'eaten') - .15);
      const dz = eat ? dis26(t, s) : 0; kitchen26(ctx, t); inBin(ctx, () => bottle(ctx, CAP[0], CAP[1], 1, -BROT, t, { dis: dz, rib, sink: eat ? sink26(dz) : 0 }));
      ctx.save(); ctx.globalAlpha *= 1 - rib; microbe(ctx, t); ctx.restore(); binFront(ctx); },
    els: [FN('26.06', (ctx, t, u, s) => {
      const tE = at(s, 'eaten'), pos = CLn.map(([dx, dy], i) => { const tl = tE + .3 + i * .16, fk = quartIO(clamp((t - tl) / 1.0)); if (t < tl) return null;
        const dz = dis26(tl, s), [x0, y0] = botScr((H01(i * 3) - .5) * 80, botFront(dz) + 12 + sink26(dz)), x1 = CLc[0] + dx, y1 = CLc[1] + dy + 3 * Math.sin(t * 1.6 + i);
        const cx = lerp(x0, x1, .3) + 30, cy = Math.min(y0, y1) - 90, m = 1 - fk; return [m * m * x0 + 2 * m * fk * cx + fk * fk * x1, m * m * y0 + 2 * m * fk * cy + fk * fk * y1, fk]; });
      // the gold links: scattered beads become one connected cluster
      CLe.forEach(([p, c], j) => { const k = on(t, s, ['no', -.15 + j * .08], .45); if (k <= 0 || !pos[p] || !pos[c]) return; const [x0, y0] = pos[p], [x1, y1] = pos[c];
        glowPath(ctx, [[x0, y0], [lerp(x0, x1, sineIO(k)), lerp(y0, y1, sineIO(k))]], GOLD.lit, 2.6, .9, { gw: 4 }); });
      const fl = on(t, s, ['made', -.2], .5) * (1 - .6 * on(t, s, ['made', .5], .8)); if (fl > 0) halo(ctx, CLc[0], CLc[1], 220, .3 * fl, GOLD.base, GOLD.core);
      pos.forEach((q, i) => { if (!q) return; const [x, y, fk] = q; halo(ctx, x, y, 26, .5 * fk, GOLD.base, GOLD.core); ctx.fillStyle = mixHex('#e6efff', GOLD.lit, fk); ctx.beginPath(); ctx.arc(x, y, 6 + 2.5 * fk, 0, 7); ctx.fill(); });
    }, { d: .01 })],
    out: IRIS(CLc[0], CLc[1], 44, { lead: .45, dur: 1.1 }) }));

  // ======================================================================= PLACE 25
  const P25 = [];
  // ---- 25.01–25.02: the lungs (two wings, bronchi in cream lines), grey scar patches spread; "25" · they breathe, every breath smaller;
  // beside them you on a staircase, slower
  P25.push(shot({ id: '25.01', type: 'M', push: .025, c0: [960, 540, 1.0], cam: [['25.02', 1010, 545, 1.0, 2.0]],
    bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [760, 500, 900, .36], stars: 50 });
      const sk = on(t, s, '25.02', .9); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; ctx.translate(0, (1 - sk) * 120); stairs25(ctx, t, 1250, 980, 9, 80, 54); ctx.restore(); } },
    els: [FN('25.01', (ctx, t, u, s) => {
      const t2 = s.r('25.02'), br = lerp(.05, .012, span(t, t2, s.r('25.03')));
      lungs(ctx, t, { breath: br, scar: clamp((t - at(s, 'scar') + .4) / 2.6) * .7 + .3 * span(t, t2, t2 + 2.4), a: on(t, s, '25.01', .9) });
      const sk = on(t, s, '25.02', .9); if (sk > 0) { const t0 = t2 - .2, p = Math.pow(clamp((t - t0) / 4.5), .55), i = p * 6.2, x = 1250 + i * 80 + 40, y = 980 - (Math.floor(i) + 1) * 54, ph = 7 * Math.log(1 + Math.max(0, t - t0) * 1.4);
        youA(ctx, x, y, 140, { walk: ph, dir: 1, a: sk, look: -.2 }); }
    }, { d: .01 }), PNc('25.01', 25, 1500, 380, { to: ['25.02', -.2] })],
    out: PORT([946, 708, 100, 56], { lead: .5, dur: 1.15 }) }));
  // ---- 25.03–25.04: in a scar cell the cyan ring finds a pocket (the target), a crosshair circle · a web of links: the disease and the target,
  // the line between them was never drawn, now it turns gold
  P25.push(shot({ id: '25.03', type: 'E', push: .02, c0: [960, 540, 1.0], cam: [['25.04', 960, 540, .96, 1.8]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [960, 520, 1000, .36], stars: 30 }); },
    els: [FN('25.03', (ctx, t, u, s) => {
      const t4 = s.r('25.04'), shr = quartIO(clamp((t - t4 + .1) / 1.1)), [nx, ny] = NET25.n[1];
      const cx = lerp(960, nx - (POCKET[0] - 960) * .12, shr), cy = lerp(540, ny - (POCKET[1] - 540) * .12, shr), sc = lerp(1, .12, shr);
      // the web (fades in as the cell shrinks into its node)
      if (shr > 0) { ctx.save(); ctx.globalAlpha *= shr; for (const [i, j] of NET25.e) { ctx.strokeStyle = rgba('#c9d3f2', .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...NET25.n[i]); ctx.lineTo(...NET25.n[j]); ctx.stroke(); }
        NET25.n.forEach(([x, y], i) => { if (i < 2) return; ctx.fillStyle = '#1c2766'; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#c9d3f2', .55); ctx.lineWidth = 2; ctx.stroke(); });
        const [dx, dy] = NET25.n[0]; scarBlob(ctx, dx, dy, 40, t); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(dx, dy, 44, 0, 7); ctx.stroke(); ctx.restore();
        const lk = on(t, s, ['Nobody', .1], .5); ctx.save(); ctx.globalAlpha *= lk * shr * (1 - on(t, s, ['linked', .3], .4)); ctx.setLineDash([10, 12]); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(dx + 46, dy); ctx.lineTo(nx - 46, ny); ctx.stroke(); ctx.restore();
        const gk = clamp((t - at(s, 'linked') + .05) / 1.0); if (gk > 0) { glowPath(ctx, [[dx + 46, dy], [lerp(dx + 46, nx - 46, sineIO(gk)), lerp(dy, ny, sineIO(gk))]], GOLD.lit, 5, 1, { gw: 5 }); if (gk >= 1) { halo(ctx, dx + 46, dy, 40, .5, GOLD.base, GOLD.core); halo(ctx, nx - 46, ny, 40, .5, GOLD.base, GOLD.core); } } }
      // the scar cell, the cyan ring searching, then locking on the pocket
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-960, -540);
      scarCell(ctx, t, 960, 540, 330, { a: on(t, s, '25.03', .6) });
      const lock = on(t, s, ['weak spot', -.1], .8), sp = (t - s.a) * 1.4, rx = lerp(960 + 210 * Math.cos(sp), POCKET[0] - 40, lock), ry = lerp(540 + 160 * Math.sin(sp * 1.3), POCKET[1] + 30, lock);
      ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 4 / Math.max(sc, .3); ctx.beginPath(); ctx.arc(rx, ry, lerp(90, 70, lock), 0, 7); ctx.stroke(); halo(ctx, rx, ry, 90, .25, CYAN.body, CYAN.core);
      for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + t * .4 * (1 - lock); ctx.beginPath(); ctx.moveTo(rx + Math.cos(an) * 56, ry + Math.sin(an) * 56); ctx.lineTo(rx + Math.cos(an) * (lock > .5 ? 100 : 80), ry + Math.sin(an) * (lock > .5 ? 100 : 80)); ctx.stroke(); }
      ctx.restore();
    }, { d: .01 })],
    out: lineOpen(540, { lead: .45, dur: 1.1 }) }));
  // ---- 25.05–25.06: three trial phases as boxes, the pill moves into the last · (pharmacy counter) beyond the last box: amber people, waiting
  P25.push(shot({ id: '25.05', type: 'E', push: .02, c0: [960, 540, 1.0], cam: [['25.06', 1900, 560, 1.0, 2.4]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [1200, 520, 1400, .36], stars: 40 }); },
    els: [FN('25.05', (ctx, t, u, s) => {
      ctx.fillStyle = rgba(GOLD.lit, .6); ctx.fillRect(-200, 539, 1830, 2.5);
      const BXS = [420, 900, 1380]; BXS.forEach((x, i) => { const k = on(t, s, ['25.05', .12 * i], .7); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#141f58', .9); ctx.beginPath(); ctx.roundRect(x - 160, 420, 320, 240, 16); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3; ctx.stroke();
        for (let d = 0; d <= i; d++) { ctx.fillStyle = rgba(P.cream, .7); ctx.beginPath(); ctx.arc(x - 18 * i + d * 36, 455, 7, 0, 7); ctx.fill(); } ctx.restore(); });
      const p1 = sineIO(clamp((t - s.a - .3) / 1.2)), p2 = sineIO(clamp((t - at(s, 'final') + .2) / 1.1)), px = lerp(lerp(270, 900, p1), 1380, p2);
      ctx.save(); ctx.translate(px, 560); ctx.rotate(-.2); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(-40, -17, 40, 34, [17, 0, 0, 17]); ctx.fill(); ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(0, -17, 40, 34, [0, 17, 17, 0]); ctx.fill(); ctx.restore();
      // the pharmacy counter behind the last box, people waiting
      ctx.fillStyle = '#1c2763'; ctx.fillRect(2060, 700, 760, 24); ctx.fillStyle = rgba('#8ea4e6', .35); ctx.fillRect(2060, 700, 760, 2.5); ctx.fillStyle = '#131c50'; ctx.fillRect(2060, 724, 760, 240);
      for (let r = 0; r < 3; r++) { ctx.fillStyle = '#26326e'; ctx.fillRect(2120, 330 + r * 110, 640, 8); for (let i = 0; i < 12; i++) { ctx.fillStyle = mixHex('#3b4a90', '#5d6fb3', H01(i + r * 9)); ctx.fillRect(2134 + i * 52, 330 + r * 110 - 40 - 20 * H01(i * 3 + r), 38, 40 + 20 * H01(i * 3 + r)); } }
      halo(ctx, 2440, 250, 420, .2, AMBER.base, AMBER.lit);
      for (let i = 0; i < 4; i++) personW(ctx, 1760 + i * 105, 940, 250 - 12 * (i % 2), { dir: 1, look: -.1 + .05 * Math.sin(t * .6 + i), a: on(t, s, ['25.06', .1 + .1 * i], .8) });
    }, { d: .01 })],
    out: SLIDE(-1, { lead: .45, dur: 1.0 }) }));
  // ---- 25.07–25.08 (wow): (a researcher at her desk) an amber figure with a thought light, an arrow to the cyan disc, which tests · (the same
  // desk) the other way round: the thought light comes out of the disc, the arrow points to the figure
  P25.push(shot({ id: '25.07', type: 'M', push: .025, c0: [960, 560, 1.0], cam: [['hunch came', 1000, 520, 1.06, 2.0]],
    bg: (ctx, t) => { K.ground(ctx, t, { glow: [900, 520, 1100, .32], stars: 40 }); ctx.fillStyle = lin(ctx, 0, 940, 0, 1120, [[0, '#0e1646'], [1, '#080c2c']]); ctx.fillRect(-W, 940, 3 * W, 600); ctx.fillStyle = rgba('#7f95dc', .14); ctx.fillRect(-W, 940, 3 * W, 2);
      halo(ctx, 500, 640, 380, .22, AMBER.base, AMBER.lit); },
    els: [FN('25.07', (ctx, t, u, s) => {
      const rev = on(t, s, ['hunch came', -.15], .7), look = lerp(.15, .55, rev);
      researcher(ctx, 640, 930, 330, t, { dir: 1, look, armR: [.9, 1.7], armL: [-.3, -.5] });
      ctx.fillStyle = '#1a2460'; ctx.fillRect(362, 754, 20, 186); ctx.fillRect(1006, 754, 20, 186);   // the desk: legs, a drawer block, the top
      ctx.fillStyle = lin(ctx, 0, 754, 0, 910, [[0, '#212c6a'], [1, '#141c50']]); ctx.fillRect(770, 754, 236, 156); ctx.fillStyle = rgba('#8ea4e6', .28); ctx.fillRect(790, 804, 196, 2); ctx.fillRect(790, 856, 196, 2); ctx.fillRect(878, 776, 20, 4); ctx.fillRect(878, 828, 20, 4);
      ctx.fillStyle = lin(ctx, 0, 730, 0, 756, [[0, '#2e3c7e'], [1, '#1a2462']]); ctx.fillRect(330, 730, 720, 26); ctx.fillStyle = rgba(AMBER.lit, .42); ctx.fillRect(330, 730, 720, 3);
      for (let k = 0; k < 4; k++) { ctx.fillStyle = mixHex('#d8d0b0', '#a9a28a', k / 4); ctx.fillRect(930 + 3 * Math.sin(k * 2.1), 724 - k * 7, 96, 6); }   // a stack of papers
      ctx.fillStyle = '#e8e2c8'; ctx.save(); ctx.translate(790, 724); ctx.rotate(-.06); ctx.fillRect(-70, -8, 140, 8); ctx.restore();
      ctx.strokeStyle = '#3a4a8c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(400, 730); ctx.lineTo(430, 620); ctx.lineTo(480, 600); ctx.stroke(); halo(ctx, 486, 612, 70, .5, AMBER.base, AMBER.lit);
      const dk = 1; disc(ctx, 1400, 520, 74, t, { think: .5 + .4 * on(t, s, ['test', -.2], .5) + .4 * rev, a: dk });
      const th1 = on(t, s, ['hunch', -.1], .6) * (1 - rev); thought(ctx, 630, 520, 16, t, { a: th1 });
      const a1 = on(t, s, ['computer helps', -.1], .7) * (1 - on(t, s, ['25.08', -.2], .4)); arrowG(ctx, 690, 510, 1300, 510, a1, { curve: -60, col: P.cream, lw: 4 });
      const tk = on(t, s, ['test', 0], .5) * (1 - on(t, s, ['25.08', -.2], .4)); if (tk > 0) for (let k = 0; k < 3; k++) { const ph = (t * .9 + k / 3) % 1; ctx.strokeStyle = rgba(CYAN.body, .6 * tk * Math.sin(Math.PI * ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1400, 520, 90 + ph * 90, 0, 7); ctx.stroke(); }
      const up = quartIO(clamp((t - at(s, 'hunch came') + .1) / 1.0)); if (rev > 0) thought(ctx, 1400, lerp(520, 360, up), lerp(10, 20, up), t, { a: rev });
      const a2 = on(t, s, ['from the computer', 0], .8); arrowG(ctx, 1330, 380, 720, 500, a2, { curve: 70, col: GOLD.lit, lw: 5 });
    }, { d: .01 })],
    out: IRIS(1400, 360, 30, { lead: .45, dur: 1.1 }) }));
  return [...P30, ...P29, ...P28, ...P27, ...P26, ...P25];
}
