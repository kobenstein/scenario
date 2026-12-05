// Film 88 kit · "When AI Breaks Encryption, No One's Safe" · owned by the LEAD (builders import, never edit; wishes go into the report,
// own helpers into lib/f88_b1.mjs / f88_b2.mjs / f88_b3.mjs). Base: lib/f10_editorial.mjs (Editorial-Nacht: palette P, glowText, halo,
// dust, du() = you in the yellow coat, person(), finish()), lib/f13_kit.mjs (maskLine, measure), lib/f16_kit.mjs (rise).
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern / gradient object kept per frame outside the call
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object
//   · colour code: OLD lock = brass gold · NEW lock = pale steel with lattice dots · the MACHINE (any AI) = cyan disc with rings ·
//     broken / fake = ONE crimson accent · you = the yellow coat · documents = cream paper with indigo ink · type = cream
import { Path2D } from '@napi-rs/canvas';
import * as E from './f10_editorial.mjs';
import { maskLine, measure } from './f13_kit.mjs';
import { rise } from './f16_kit.mjs';
export const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, prng, drift, glowText, halo, dust, du, person, stars } = E;
export const lin = E.lin;
export { maskLine, measure, rise };
export const PRINT88 = { grain: 12, floor: 3, vig: .5 };
export const back = (x) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };   // overshoot-and-settle (stamps, shackles)
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));
export const ease = { s: sineIO, q: quartIO, o: expoOut, i: expoIn, b: back };
export const OLD = { core: '#fff6d6', lit: '#f3d58a', base: '#d2a552', shade: '#8a6230', deep: '#4a3320', sh: '#e2cf9e', shShade: '#8d7a52' };
export const NEW = { core: '#ffffff', lit: '#e6f3ff', base: '#a9c8ea', shade: '#55719f', deep: '#27375f', sh: '#dbe9f7', shShade: '#6f86ad' };
export const CRIM = { core: '#ffe3ea', hot: '#ff4d6d', body: '#e0284f', deep: '#4c0a26' };
export const CYAN = { core: '#e8fbff', body: '#8fe6ff', deep: '#0a6f8c' };
export const PAPER = { body: '#efe6cf', lit: '#fbf5e4', edge: '#cbbd9a', ink: '#1b2a66', ink2: '#6a78a8', mark: '#f2b632' };
export const INK = { text: P.cream, sub: '#a9b2d8', faint: rgba('#a9b2d8', .5) };

// ---------------------------------------------------------------- ground
// the night ground of every explainer: deep blue with one soft pool of light (o.glow = [x, y, r, a]) and a few slow stars
export function ground(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, P.night1], [1, o.low || P.ind0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const [gx, gy, gr, ga] = o.glow || [W * .5, H * .45, 900, .5];
  ctx.fillStyle = rad(ctx, gx + drift(t, 10, 2), gy + drift(t, 6, 5), gr, [[0, rgba(o.col || P.blue0, ga)], [.6, rgba(o.col || P.blue0, ga * .25)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  if (o.stars !== 0) stars(ctx, o.seed || 3, o.stars || 70, t, [0, 0, W, H * .8], .5);
}

// ---------------------------------------------------------------- type
// T: plain text (no rise). o { size, serif, col, align, a, spacing (em), weight, glow }
export function T(ctx, s, x, y, o = {}) { if ((o.a ?? 1) <= 0) return; glowText(ctx, s, x, y, { glow: false, ...o }); }
// big(): serif line rising from an invisible baseline (u 0..1). segs = string or [[text, warm 0..1], …]
export function big(ctx, segs, x, y, size, u, o = {}) { if (u <= 0) return null; return maskLine(ctx, typeof segs === 'string' ? [[segs, o.warm ?? 0]] : segs, x, y, size, rise(u), { glow: true, ...o }); }
// caps(): small letter-spaced label (Inter 600) rising in
export function caps(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), size = o.size ?? 24;
  ctx.save(); ctx.globalAlpha *= k * (o.a ?? 1); glowText(ctx, s, x, y + (1 - k) * size * .6, { size, weight: 600, col: o.col || INK.sub, align: o.align, spacing: o.spacing ?? .16, glow: false }); ctx.restore();
}
export const capsW = (s, size = 24, sp = .16) => measure(s, size, false, 600) + s.length * size * sp;
// wordsIn(): a line whose words appear on their spoken times. words = [[text, time], …] (time = s.w('word')); returns nothing
export function wordsIn(ctx, t, words, x, y, size, o = {}) {
  let xx = x; const serif = o.serif ?? true, total = words.reduce((s, [w]) => s + measure(w + ' ', size, serif, o.weight), 0);
  if (o.align === 'center') xx = x - total / 2;
  for (const [w, tw, warm] of words) { const u = span(t, tw - .08, tw + .3); if (u > 0) maskLine(ctx, [[w, warm || 0]], xx, y, size, rise(u), { serif, glow: o.glow ?? true, col: o.col, weight: o.weight }); xx += measure(w + ' ', size, serif, o.weight); }
}
// wrap a string to lines of max width
export function wrap(s, size, maxW, serif = true, weight = 600) { const out = []; let cur = ''; for (const w of s.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (cur && measure(nx, size, serif, weight) > maxW) { out.push(cur); cur = w; } else cur = nx; } if (cur) out.push(cur); return out; }

// ---------------------------------------------------------------- the padlock (the film's main object)
// padlock(ctx, x, y, w, t, o): (x, y) = centre of the BODY, w = body width. o {
//   kind 'old' | 'new' (or mix 0..1 via o.k), open 0..1 (the shackle lifts and swings), swap 0..1 (old shackle leaves upward, a new one
//   drops in, the body turns from brass to steel), lit 0..1 (1 = in the hero light, 0 = night silhouette), a, glow (halo strength),
//   crack 0..1 (a crimson crack through the body), hole (false = no keyhole), mark 'RSA' | 'EC' | 'dots' | null (embossed sign),
//   pull (px, the shackle is pulled up without opening: "it holds") }
// returns { hole: [x, y], top: [x, y] (top of the shackle), w }
const shacklePath = (r, leg) => { const p = new Path2D(); p.moveTo(-r, leg); p.lineTo(-r, 0); p.arc(0, 0, r, Math.PI, 0); p.lineTo(r, leg); return p; };
export function padlock(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || w < 1.5) return { hole: [x, y], top: [x, y - w], w };
  const swap = clamp(o.swap ?? 0), K2 = o.swap != null ? smooth(span(swap, .45, .8)) : clamp(o.k ?? (o.kind === 'new' ? 1 : 0));
  const lit = clamp(o.lit ?? 1), C = (key) => mixHex(mixHex(OLD[key], NEW[key], K2), P.night1, (1 - lit) * .72);
  const bw = w, bh = w * .8, r = w * .3, sw = w * .13, top = y - bh / 2;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) halo(ctx, x, y - bh * .1, w * 2.6, .5 * o.glow * a, mixHex(P.halo0, NEW.base, K2), mixHex(P.core0, NEW.core, K2));
  // shackle(s)
  const drawSh = (kk, lift, ang, al) => {
    if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, top - w * .22 - lift); ctx.translate(r, w * .2); ctx.rotate(ang); ctx.translate(-r, -w * .2);
    const c1 = mixHex(mixHex(OLD.sh, NEW.sh, kk), P.night1, (1 - lit) * .7), c2 = mixHex(mixHex(OLD.shShade, NEW.shShade, kk), P.night1, (1 - lit) * .7);
    ctx.lineWidth = sw; ctx.lineCap = 'butt'; ctx.strokeStyle = lin(ctx, -r, 0, r, 0, [[0, c1], [.45, c1], [1, c2]]); ctx.stroke(shacklePath(r, w * .34)); ctx.restore();
  };
  const open = clamp(o.open ?? 0), pull = o.pull ?? 0;
  if (o.swap != null) { drawSh(0, w * 1.3 * expoIn(span(swap, .05, .45)) + w * .12 * span(swap, 0, .12), -.5 * span(swap, 0, .2), 1 - span(swap, .3, .45)); drawSh(1, w * 1.1 * (1 - expoOut(span(swap, .5, .85))), 0, span(swap, .5, .6)); }
  else drawSh(K2, w * .17 * back(open) + pull, -.62 * back(span(open, .25, 1)), 1);
  // body
  const g = lin(ctx, x - bw / 2, top, x + bw / 2, top + bh, [[0, C('lit')], [.5, C('base')], [1, C('shade')]]);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - bw / 2, top, bw, bh, w * .1); ctx.fill();
  ctx.fillStyle = rgba(C('core'), .5 * lit); ctx.beginPath(); ctx.roundRect(x - bw / 2 + w * .05, top + w * .04, bw - w * .1, w * .05, w * .025); ctx.fill();   // top light edge
  ctx.fillStyle = rgba(C('deep'), .35); ctx.beginPath(); ctx.roundRect(x - bw / 2, top + bh - w * .1, bw, w * .1, [0, 0, w * .1, w * .1]); ctx.fill();          // bottom shade band
  const hx = x, hy = y - bh * .08;
  if (o.hole !== false && w > 9) { ctx.fillStyle = C('deep'); ctx.beginPath(); ctx.arc(hx, hy - w * .04, w * .075, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx - w * .035, hy); ctx.lineTo(hx + w * .035, hy); ctx.lineTo(hx + w * .055, hy + w * .17); ctx.lineTo(hx - w * .055, hy + w * .17); ctx.closePath(); ctx.fill(); }
  if (o.mark && w > 40) {
    ctx.globalAlpha *= clamp(o.markA ?? 1);
    if (o.mark === 'dots') { ctx.fillStyle = rgba(C('deep'), .55); for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(x + i * w * .16 + (j ? w * .08 : 0), top + bh - w * (.2 + j * .11), w * .022, 0, 7); ctx.fill(); } }
    else T(ctx, o.mark, x, top + bh - w * .12, { size: w * .15, weight: 600, col: rgba(C('deep'), .75), align: 'center', spacing: .2 });
  }
  if (o.crack > 0) { const u = clamp(o.crack); ctx.strokeStyle = CRIM.hot; ctx.lineWidth = Math.max(1.5, w * .025); ctx.lineJoin = 'round'; ctx.shadowColor = CRIM.hot; ctx.shadowBlur = w * .1; const pts = [[.1, 0], [-.04, .22], [.12, .4], [-.08, .62], [.05, .8]]; ctx.beginPath(); pts.forEach(([px, py], i) => { if (i / (pts.length - 1) <= u + .001) (i ? ctx.lineTo(x + px * w, top + py * w) : ctx.moveTo(x + px * w, top + py * w)); }); ctx.stroke(); }
  ctx.restore();
  return { hole: [hx, hy], top: [x, top - w * .52 - w * .17 * open], w };
}
// a small flat padlock ICON for UI (address bar, bubbles): one colour, no gradient. s = height
export function lockIcon(ctx, x, y, s, col, open = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = s * .13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.roundRect(x - s * .36, y - s * .08, s * .72, s * .56, s * .08); ctx.fill();
  ctx.save(); ctx.translate(x + s * .2, y - s * .06); ctx.rotate(-.7 * open); ctx.translate(-s * .2, -s * .1 * open); ctx.beginPath(); ctx.moveTo(-s * .4, 0); ctx.lineTo(-s * .4, -s * .18); ctx.arc(-s * .2, -s * .18, s * .2, Math.PI, 0); ctx.lineTo(0, 0); ctx.stroke(); ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- the hall of locks (leitbild anchor: H.01, H.18-H.21, M.01, 5.01, 6.27-6.30)
// One hall = one floor, rows of hanging padlocks in real perspective, the vault-size lock at the back, you tiny in front of it.
// hall(ctx, t, o): o { cam: { x, z, y } (z 0 = wide; travel toward the back with z up to ~8), open(i, row, col) → 0..1 per small lock,
//   swap(i, row, col) → 0..1, bigOpen 0..1, bigSwap, bigPull, bigLit (hero light 0..1, default 1), you (false = no figure), youPose,
//   flash(i, row) → 0..1 warm flash on a lock, newBehind 0..1 (the new lock in scaffolding behind the big one, 6.29),
//   plain 0..1 (the hall dissolves into the plain night ground: only the big lock stays = lockAlone()), rowsA, youA }
// returns { big: {x, y, w, hole}, you: [x, y, h], rows: [[{x, y, w}]] } in screen px (for carriers and labels)
export const HALL = { F: 640, hor: 640, rows: 6, cols: 13, z0: 2.9, dz: 1.3, bigZ: 12.2, bigW: 6.4, floor: 1.0, ceil: -2.6 };
export function hall(ctx, t, o = {}) {
  const Hh = HALL, cam = { x: 0, y: 0, z: 0, ...(o.cam || {}) }, cx = W / 2, hor = Hh.hor + (o.horShift || 0);
  const pr = (X, Y, Z) => { const d = Z - cam.z; if (d < .25) return null; const s = Hh.F / d; return [cx + (X - cam.x) * s, hor + (Y - cam.y) * s, s]; };
  // room: back wall glow + floor
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.48, P.night1], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const bigLit = o.bigLit ?? 1, B = pr(0, Hh.floor - Hh.bigW * .43, Hh.bigZ), bw = Hh.bigW * B[2];
  ctx.fillStyle = rad(ctx, B[0], B[1], bw * 2.4, [[0, rgba(P.blue0, .75 * (.4 + .6 * bigLit))], [.5, rgba(P.ind1, .45)], [1, rgba(P.night0, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const fl = pr(0, Hh.floor, Hh.bigZ + .6), fy = fl ? fl[1] : hor;
  ctx.fillStyle = lin(ctx, 0, fy, 0, H + 200, [[0, mixHex(P.ind0, P.blue0, .25)], [.25, P.night1], [1, P.night0]]); ctx.fillRect(-W, fy, W * 3, H * 2);
  ctx.fillStyle = rgba(P.halo0, .1); ctx.fillRect(-W, fy - 1.5, W * 3, 3);
  const plain = clamp(o.plain ?? 0), rowsA = (o.rowsA ?? 1) * (1 - plain), youA = (o.youA ?? 1) * (1 - plain);
  // light pool under the big lock + its reflection
  if (plain > 0) { ctx.save(); ctx.globalAlpha = plain; ground(ctx, t, { glow: [B[0], B[1], 900, .5] }); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 1 - plain; ctx.translate(B[0], fy + bw * .05); ctx.scale(1, .16); ctx.fillStyle = rad(ctx, 0, 0, bw * 1.5, [[0, rgba(P.halo0, .42 * bigLit)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.arc(0, 0, bw * 1.5, 0, 7); ctx.fill(); ctx.restore();
  const out = { rows: [] };
  // the new lock in scaffolding, behind the big one
  if (o.newBehind > 0) { const N = pr(3.4, Hh.floor - Hh.bigW * .43, Hh.bigZ + 1.6), nw = Hh.bigW * .92 * N[2]; padlock(ctx, N[0], N[1], nw, t, { kind: 'new', lit: .85, a: o.newBehind, mark: 'dots', glow: .5 * o.newBehind }); ctx.save(); ctx.globalAlpha = o.newBehind * .8; ctx.strokeStyle = rgba(NEW.shade, .9); ctx.lineWidth = Math.max(1, nw * .012); for (let i = 0; i <= 4; i++) { const xx = N[0] - nw * .7 + i * nw * .35; ctx.beginPath(); ctx.moveTo(xx, N[1] - nw * 1.15); ctx.lineTo(xx, fy); ctx.stroke(); } for (let j = 0; j < 4; j++) { const yy = fy - (j + 1) * nw * .42; ctx.beginPath(); ctx.moveTo(N[0] - nw * .7, yy); ctx.lineTo(N[0] + nw * .7, yy); ctx.stroke(); } ctx.restore(); }
  // the big lock
  const bo = padlock(ctx, B[0], B[1] + drift(t, 1.2, 4), bw, t, { open: o.bigOpen ?? 0, swap: o.bigSwap, pull: (o.bigPull ?? 0) * bw * .05, lit: .55 + .45 * bigLit, glow: (.9 + .12 * Math.sin(t * .9)) * bigLit, mark: o.bigMark });
  out.big = { x: B[0], y: B[1], w: bw, hole: bo.hole, top: bo.top };
  if (bigLit > .2) dust(ctx, 21, 260, B[0], B[1], bw * .9, bw * .8, t, .5 * bigLit, P.halo0);
  // you
  if (o.you !== false && youA > 0) { ctx.save(); ctx.globalAlpha = youA; const Y = pr(o.youX ?? -.9, Hh.floor, Hh.bigZ - 2.6 + (o.youZ ?? 0)); if (Y) { const hgt = 1.05 * Y[2]; ctx.save(); ctx.translate(Y[0], Y[1]); ctx.scale(1, .2); ctx.fillStyle = rad(ctx, hgt * .5, 0, hgt * .8, [[0, rgba(P.night0, .7)], [1, rgba(P.night0, 0)]]); ctx.beginPath(); ctx.arc(hgt * .5, 0, hgt * .8, 0, 7); ctx.fill(); ctx.restore(); du(ctx, Y[0], Y[1], hgt * (1 + .006 * Math.sin(t * 1.9)), { pose: o.youPose || 'look', view: 'back', back: .6, look: .7 + .1 * Math.sin(t * .5) }); out.you = [Y[0], Y[1], hgt]; } ctx.restore(); }
  // rows of small locks, back to front
  for (let r = Hh.rows - 1; r >= 0 && rowsA > 0; r--) {
    const Z = Hh.z0 + r * Hh.dz, row = [];
    for (let c = 0; c < Hh.cols; c++) {
      const i = r * Hh.cols + c, X = (c - (Hh.cols - 1) / 2) * 1.02 + (r % 2 ? .51 : 0), sway = .02 * Math.sin(t * .8 + i * 1.7) + .012 * Math.sin(t * 1.9 + i);
      if (Math.abs(X) < Hh.bigW * .5 * Z / Hh.bigZ + .45) { row.push(null); continue; }   // the sight line to the big lock stays free   // the aisle to the big lock stays free
      const p = pr(X + sway * .3, -.95 + .42 * ((i * 7) % 4) - .12 * r, Z); if (!p || p[2] > 900) { row.push(null); continue; }
      const w = .5 * p[2], dep = clamp((Z - cam.z) / 9.5), al = clamp((Z - cam.z - .3) / .9) * (1 - .25 * dep) * rowsA;
      const top = pr(X, Hh.ceil, Z);
      ctx.strokeStyle = rgba(P.blue2, .5 * al * (1 - dep * .5)); ctx.lineWidth = Math.max(.6, w * .035); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(p[0], p[1] - w * .9); ctx.stroke();
      const fl2 = o.flash ? o.flash(i, r, c) : 0, op = o.open ? o.open(i, r, c) : 0, sw = o.swap ? o.swap(i, r, c) : null;
      if (fl2 > 0) halo(ctx, p[0], p[1], w * 2.2, .55 * fl2 * al);
      padlock(ctx, p[0], p[1], w, t, { open: op, swap: sw ?? undefined, lit: clamp(.1 + .16 * (1 - dep) + .7 * fl2 + (sw ? .45 * smooth(span(sw, .45, .9)) : 0)), a: al, hole: w > 26 });
      row.push({ x: p[0], y: p[1], w });
    }
    out.rows[r] = row;
  }
  out.floorY = fy; out.pr = pr;
  return out;
}

// lockAlone(): ONE lock on the plain night ground, exactly the last frame of the hall with plain = 1 (the hand-over c01 → c02 and back)
export function lockAlone(ctx, t, x, y, w, o = {}) {
  if (o.ground !== false) ground(ctx, t, { glow: [x, y, 900, .5] });
  const r = padlock(ctx, x, y + drift(t, 1.2, 4), w, t, { lit: 1, glow: .9 + .12 * Math.sin(t * .9), ...o });
  if (o.dust !== false) dust(ctx, 21, 260, x, y, w * .9, w * .8, t, .5 * (o.a ?? 1), P.halo0);
  return r;
}

// ---------------------------------------------------------------- your phone (H.02-H.12, 4.10, 6.22-6.26)
// phone(ctx, t, o, screen): o { x, y (centre), h (device height), rot, hand (false = no hand), glow }. screen(ctx, w, h, t) draws the UI in
// screen coordinates (0..w, 0..h; w = 400 at h = 820 design units, already clipped). Returns { x, y, w, h, k } of the screen rect (unrotated).
export const PHONE = { w: 400, h: 820 };
export function phone(ctx, t, o, screen) {
  const h = o.h ?? 760, k = h / 860, x = o.x ?? W / 2, y = o.y ?? 450, rot = (o.rot ?? -.035) + drift(t, .006, 3), dw = 440 * k, dh = 860 * k;
  ctx.save(); ctx.translate(x + drift(t, 3, 1), y + drift(t, 4, 6)); ctx.rotate(rot);
  if (o.glow !== 0) halo(ctx, 0, 0, dh * .95, .34 * (o.glow ?? 1), P.blue0, '#9db8ff');
  if (o.hand !== false) {   // fingers behind the left edge, sleeve below
    ctx.fillStyle = '#0c1436'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-dw / 2 - 2 * k, dh * (-.02 + i * .095), 30 * k, 36 * k, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = lin(ctx, -dw * .2, dh * .42, dw * .6, dh * .75, [[0, E.COAT.shade], [1, E.COAT.deep]]); ctx.beginPath(); ctx.moveTo(dw * .05, dh * .47); ctx.lineTo(dw * .78, dh * .4); ctx.lineTo(dw * 1.2, dh * .95); ctx.lineTo(dw * .32, dh * .95); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0c1436'; ctx.beginPath(); ctx.ellipse(dw * .25, dh * .44, dw * .5, dh * .09, -.12, 0, 7); ctx.fill();
  }
  ctx.fillStyle = lin(ctx, -dw / 2, -dh / 2, dw / 2, dh / 2, [[0, '#2a3566'], [.5, '#131b40'], [1, '#0a1030']]); ctx.beginPath(); ctx.roundRect(-dw / 2, -dh / 2, dw, dh, 46 * k); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .55); ctx.lineWidth = 2 * k; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-200 * k, -410 * k, 400 * k, 820 * k, 30 * k); ctx.clip(); ctx.translate(-200 * k, -410 * k); ctx.scale(k, k);
  ctx.fillStyle = '#0d1538'; ctx.fillRect(0, 0, 400, 820); screen(ctx, 400, 820, t);
  ctx.fillStyle = lin(ctx, 0, 0, 400, 820, [[0, 'rgba(190,210,255,.07)'], [.4, 'rgba(190,210,255,0)']]); ctx.fillRect(0, 0, 400, 820);
  ctx.restore();
  if (o.hand !== false) {   // thumb over the right edge
    ctx.fillStyle = '#0c1436'; ctx.save(); ctx.translate(dw * .5, dh * .2); ctx.rotate(-.5 + (o.thumb ?? 0)); ctx.beginPath(); ctx.ellipse(-20 * k, 0, 120 * k, 44 * k, 0, 0, 7); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(dw * .6, dh * .36, 110 * k, 130 * k, .3, 0, 7); ctx.fill();
  }
  ctx.restore();
  return { x: x - 200 * k, y: y - 410 * k, w: 400 * k, h: 820 * k, k, rot };
}
// UI pieces inside a phone screen (screen coordinates)
export function uiBar(ctx, x, y, w, h, col, a = 1, r = 6) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.restore(); }
export function uiCheck(ctx, x, y, s, col, u = 1) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const e = expoOut(u); ctx.beginPath(); ctx.moveTo(x - s * .4, y); ctx.lineTo(x - s * .4 + s * .3 * Math.min(1, e * 2), y + s * .3 * Math.min(1, e * 2)); if (e > .5) ctx.lineTo(x - s * .1 + s * .6 * (e - .5) * 2, y + s * .3 - s * .7 * (e - .5) * 2); ctx.stroke(); ctx.restore(); }

// ---------------------------------------------------------------- documents, posts, stamps (evidence plates: rebuilt, exact wording, no screenshots)
// doc(ctx, t, o): a paper document. o { x, y (top left), w, h, u (0..1 arrives: rises + settles), rot, head (small caps line), title (serif),
//   date, lines: [string | null (= grey filler bar)], size (body text px), marks: [{ line, from, to (fractions of that line's width), u }],
//   a }. Returns { lines: [{x, y, w}] } (design coords, for marks and carriers).
export function doc(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return { lines: [] };
  const e = expoOut(u), x = o.x, y = o.y + (1 - e) * 90, w = o.w, h = o.h, size = o.size ?? 26, pad = o.pad ?? 44, res = { lines: [] };
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.rot ?? 0) + (1 - e) * .05 + drift(t, .002, o.seed || 1)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  let yy = pad + 6;
  if (o.head) { T(ctx, o.head, pad, yy + 8, { size: 17, weight: 600, col: PAPER.ink2, spacing: .14 }); yy += 30; ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(pad, yy, w - pad * 2, 2); yy += 40; }
  if (o.title) { for (const ln of wrap(o.title, o.titleSize ?? 36, w - pad * 2)) { T(ctx, ln, pad, yy + 8, { size: o.titleSize ?? 36, serif: true, col: PAPER.ink }); yy += (o.titleSize ?? 36) * 1.15; } yy += 8; }
  if (o.date) { T(ctx, o.date, pad, yy + 4, { size: 16, weight: 600, col: PAPER.ink2, spacing: .12 }); yy += 36; }
  const r = prng(o.seed || 5);
  (o.lines || []).forEach((ln, i) => {
    const lw = ln ? measure(ln, size, true) : (w - pad * 2) * (.72 + r() * .28);
    const m = (o.marks || []).filter((k) => k.line === i);
    for (const k of m) if (k.u > 0) { ctx.fillStyle = rgba(PAPER.mark, .78); const x0 = pad + lw * (k.from ?? 0) - 6, x1 = pad + lw * (k.to ?? 1) + 6; ctx.fillRect(x0, yy - size * .82, (x1 - x0) * sineIO(k.u), size * 1.12); }
    if (ln) T(ctx, ln, pad, yy, { size, serif: true, col: PAPER.ink }); else { ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(pad, yy - size * .5, lw, size * .34); }
    res.lines.push({ x: x + pad, y: y + yy, w: lw }); yy += size * 1.42;
  });
  ctx.restore(); res.x = x; res.y = y; res.w = w; res.h = h;
  return res;
}
// postCard(): a rebuilt social post. o { x, y, w, u, rot, name, sub, text (wrapped), a, hot (0..1 gold edge) }. Returns its height.
export function postCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return 0; const w = o.w ?? 420, size = o.size ?? 24, lines = o.text ? wrap(o.text, size, w - 48, false, 500) : [], h = 86 + Math.max(lines.length, o.bars || 0) * size * 1.4 + 22;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(o.x + w / 2, o.y + h / 2); ctx.rotate(o.rot ?? 0); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, '#1d2a62'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.fill();
  ctx.strokeStyle = o.hot ? rgba(P.halo0, .4 + .5 * o.hot) : rgba('#7f93d6', .4); ctx.lineWidth = 1.5 + (o.hot || 0) * 1.5; ctx.stroke();
  ctx.fillStyle = rgba('#7f93d6', .7); ctx.beginPath(); ctx.arc(40, 42, 20, 0, 7); ctx.fill();
  if (o.name) { T(ctx, o.name, 72, 40, { size: 20, weight: 600, col: P.cream }); if (o.sub) T(ctx, o.sub, 72, 62, { size: 14, weight: 500, col: INK.sub, spacing: .08 }); } else { uiBar(ctx, 72, 26, 120, 12, rgba('#a9b2d8', .6)); uiBar(ctx, 72, 46, 80, 9, rgba('#a9b2d8', .3)); }
  lines.forEach((ln, i) => T(ctx, ln, 24, 104 + i * size * 1.4, { size, weight: 500, col: P.cream }));
  for (let i = lines.length; i < (o.bars || 0); i++) uiBar(ctx, 24, 92 + i * size * 1.4, (w - 48) * (i % 2 ? .6 : .9), 12, rgba('#a9b2d8', .35));
  ctx.restore(); return h;
}
// stamp(): a rubber stamp that lands (u 0..1) and can drop off (off 0..1). o { col, size, rot }
export function stamp(ctx, s, x, y, u, o = {}) {
  if (u <= 0 || (o.off ?? 0) >= .98) return; const size = o.size ?? 54, col = o.col || CRIM.hot, off = clamp(o.off ?? 0), k = 1 + (1 - expoOut(clamp(u * 1.6))) * 1.4, w = capsW(s, size, .18) + size * .9;
  ctx.save(); ctx.globalAlpha *= clamp(u * 4) * (1 - off); ctx.translate(x, y + expoIn(off) * 260); ctx.rotate((o.rot ?? -.1) + off * .5); ctx.scale(k, k);
  ctx.strokeStyle = col; ctx.lineWidth = size * .09; ctx.shadowColor = rgba(col, .6); ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .78, w, size * 1.36, size * .16); ctx.stroke(); ctx.shadowBlur = 0;
  T(ctx, s, 0, size * .28, { size, weight: 600, col, align: 'center', spacing: .18 }); ctx.restore();
}
// nameCard(): NAME (serif) + ROLE · DATE (caps) with a gold rule on the left; u rises. For every person named in the script.
export function nameCard(ctx, name, role, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), size = o.size ?? 64;
  ctx.fillStyle = rgba(P.halo0, k); ctx.fillRect(x - 26, y - size * .82 + (1 - k) * 20, 5, size * 1.5 * k);
  big(ctx, name, x, y, size, u, { glow: true }); caps(ctx, role, x + 2, y + size * .58, span(u, .25, 1), { size: o.sub ?? 22 });
}
// quoteCard(): a quote in the ORIGINAL wording, words appear as spoken. o { x, y, w, size, words: [[word, time, warm]] or text + u, who, src }
export function quoteCard(ctx, t, o) {
  const size = o.size ?? 60, x = o.x, w = o.w ?? 1100, u = clamp(o.u ?? 1); if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= u; T(ctx, '“', x - size * .55, o.y + size * .35, { size: size * 1.9, serif: true, col: P.halo0, a: .85 });
  const toks = o.words || o.text.split(' ').map((wd) => [wd, -1, 0]); let xx = x, yy = o.y;
  for (const [wd, tw, warm] of toks) { const ww = measure(wd + ' ', size, true); if (xx + ww - x > w && xx > x) { xx = x; yy += size * 1.2; } const k = tw < 0 ? 1 : span(t, tw - .08, tw + .28); if (k > 0) maskLine(ctx, [[wd, warm || 0]], xx, yy, size, rise(k), { glow: true }); xx += ww; }
  if (o.who) caps(ctx, o.who, x, yy + size * .85, 1, { size: 21 }); if (o.src) caps(ctx, o.src, x, yy + size * .85 + 32, 1, { size: 16, col: INK.faint });
  ctx.restore();
}
// source(): the small source line, bottom left above the subtitle band
export function source(ctx, s, u, o = {}) { caps(ctx, s, o.x ?? 110, o.y ?? 838, u, { size: 16, col: INK.faint, spacing: .14 }); }

// ---------------------------------------------------------------- the machine (ANY AI in this film: Claude, agents): a cyan disc with rings
export function machine(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, think = o.think ?? 0; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r * 3.2, [[0, rgba(CYAN.body, .35)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, CYAN.core], [.55, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  if (r > 5) for (let i = 0; i < 3; i++) { const ph = ((t * (.25 + .5 * think) + i / 3) % 1), rr = r * (2.3 - 1.25 * ph); ctx.strokeStyle = rgba(CYAN.body, .5 * Math.sin(Math.PI * ph)); ctx.lineWidth = Math.max(1, r * .05); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke(); }
  ctx.fillStyle = rgba(P.night0, .85); ctx.beginPath(); ctx.arc(x, y, r * .34 * (1 + .06 * Math.sin(t * 2.3)), 0, 7); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- the ladder / scale of key sizes (bits): 1.18, c03, c04, 4.04, the end picture
// ladder(ctx, t, o): a vertical scale. o { x, y0 (bottom, px), y1 (top), lo, hi (bits at y0 / y1), marks: [{ bits, label, sub, a, col, side }],
//   marker (bits, the gold record marker), markerA, wall 0..1 (the steepening wall above the marker), a }. Returns Y(bits) → px.
export function ladder(ctx, t, o) {
  const { x, y0, y1, lo = 768, hi = 2100 } = o, a = o.a ?? 1, Y = (b) => lerp(y0, y1, (b - lo) / (hi - lo));
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba('#a9b2d8', .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
  for (let b = Math.ceil(lo / 64) * 64; b <= hi; b += 64) { const yy = Y(b), maj = b % 256 === 0; ctx.strokeStyle = rgba('#a9b2d8', maj ? .6 : .28); ctx.beginPath(); ctx.moveTo(x - (maj ? 14 : 7), yy); ctx.lineTo(x, yy); ctx.stroke(); }
  if (o.wall > 0) { const mb = o.marker ?? lo, n = 40; ctx.fillStyle = lin(ctx, x, Y(hi), x + 420, Y(mb), [[0, rgba(P.blue0, .55 * o.wall)], [1, rgba(P.ind1, .15 * o.wall)]]); ctx.beginPath(); ctx.moveTo(x + 2, Y(mb)); for (let i = 0; i <= n; i++) { const f = i / n, bb = lerp(mb, hi, f * o.wall); ctx.lineTo(x + 2 + 380 * (1 - Math.pow(f, .35)) + 30, Y(bb)); } ctx.lineTo(x + 2, Y(lerp(mb, hi, o.wall))); ctx.closePath(); ctx.fill(); }
  for (const m of o.marks || []) { const ma = m.a ?? 1; if (ma <= 0) continue; const yy = Y(m.bits), sd = m.side ?? 1; ctx.save(); ctx.globalAlpha *= ma; ctx.strokeStyle = m.col || P.cream; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 18, yy); ctx.lineTo(x + 18, yy); ctx.stroke(); if (m.label) T(ctx, m.label, x + sd * 34, yy + 10, { size: m.size ?? 30, serif: true, col: m.col || P.cream, align: sd > 0 ? 'left' : 'right' }); if (m.sub) T(ctx, m.sub, x + sd * 34, yy + 36, { size: 15, weight: 600, col: INK.sub, spacing: .14, align: sd > 0 ? 'left' : 'right' }); ctx.restore(); }
  if (o.marker != null && (o.markerA ?? 1) > 0) { const yy = Y(o.marker); ctx.save(); ctx.globalAlpha *= o.markerA ?? 1; halo(ctx, x, yy, 70, .6); ctx.fillStyle = P.core1; ctx.beginPath(); ctx.moveTo(x - 30, yy); ctx.lineTo(x - 8, yy - 11); ctx.lineTo(x + 8, yy - 11); ctx.lineTo(x + 30, yy); ctx.lineTo(x + 8, yy + 11); ctx.lineTo(x - 8, yy + 11); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); return Y;
}

// ---------------------------------------------------------------- the lattice (the mathematics of the NEW locks): c05, 4.05
// lattice(ctx, t, o): o { x, y, w, h (box), u (0..1 points appear from the centre out), skew, a, path: [[i, j], …] grid nodes of a thin
//   line, pathU 0..1, col }. Returns node(i, j) → [x, y] and { nx, ny }.
export function lattice(ctx, t, o) {
  const nx = o.nx ?? 15, ny = o.ny ?? 8, a = o.a ?? 1, sk = o.skew ?? .32, u = clamp(o.u ?? 1);
  const node = (i, j) => [o.x + (i + sk * (j - ny / 2) + .5) / nx * o.w + drift(t + i, 1.5, j), o.y + (j + .5) / ny * o.h + drift(t + j, 1.5, i + 9)];
  ctx.save(); ctx.globalAlpha *= a;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = Math.hypot(i - nx / 2, (j - ny / 2) * 1.6) / (nx * .62), k = span(u, d * .8, d * .8 + .2); if (k <= 0) continue; const [px, py] = node(i, j); ctx.fillStyle = rgba(o.col || NEW.lit, .28 + .5 * k * (.7 + .3 * Math.sin(t * 1.3 + i * 2.1 + j))); ctx.beginPath(); ctx.arc(px, py, 3.2 * k, 0, 7); ctx.fill(); }
  if (o.path && o.pathU > 0) { const pts = o.path.map(([i, j]) => node(i, j)), n = (pts.length - 1) * clamp(o.pathU); ctx.strokeStyle = o.pathCol || CYAN.body; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.shadowColor = CYAN.body; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= Math.floor(n); i++) ctx.lineTo(pts[i][0], pts[i][1]); const f = n - Math.floor(n), i0 = Math.floor(n); if (f > 0 && i0 + 1 < pts.length) ctx.lineTo(lerp(pts[i0][0], pts[i0 + 1][0], f), lerp(pts[i0][1], pts[i0 + 1][1], f)); ctx.stroke(); }
  ctx.restore(); return Object.assign(node, { nx, ny });
}

// ---------------------------------------------------------------- the globe of locks (3.43, 4.01, the end picture)
// globe(ctx, t, o): Earth at night as a disc of small lights, every light a lock. o { x, y, r, swapped 0..1 (share of lights already NEW:
//   pale steel instead of brass), spin, a, icons (true = draw lock icons on the biggest lights) }
const GL = (() => { const r = prng(88), p = []; for (let i = 0; i < 900; i++) { const lon = r() * Math.PI * 2, lat = Math.asin(r() * 1.7 - .85) * (.55 + .45 * r()); p.push([lon, lat, r(), r()]); } return p; })();
export function globe(ctx, t, o) {
  const { x, y, r } = o, a = o.a ?? 1, spin = (o.spin ?? 0) + t * .03, sw = clamp(o.swapped ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 1.5, .25, P.blue0, P.blue0);
  ctx.fillStyle = rad(ctx, x - r * .35, y - r * .4, r * 1.5, [[0, '#17306f'], [.6, P.ind0], [1, P.night0]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .35); ctx.lineWidth = 1.5; ctx.stroke();
  for (const [lon, lat, m, q] of GL) { const l = lon + spin, cz = Math.cos(lat) * Math.cos(l); if (cz < .05) continue; const px = x + r * Math.cos(lat) * Math.sin(l), py = y - r * Math.sin(lat), isNew = q < sw, s = (1.6 + 3.2 * m) * (r / 300) * (.5 + .5 * cz), tw = .6 + .4 * Math.sin(t * (1 + m) + q * 9); ctx.fillStyle = rgba(isNew ? NEW.lit : OLD.lit, cz * tw); if (o.icons && m > .8 && s > 2) lockIcon(ctx, px, py, s * 5, rgba(isNew ? NEW.lit : OLD.lit, cz), 0, 1); else { ctx.beginPath(); ctx.arc(px, py, s, 0, 7); ctx.fill(); } }
  ctx.restore();
}

// ---------------------------------------------------------------- small graphic parts shared by all chunks
// dial(): a plain running hand on a ring (the clock of the hook: "for today"; the two clocks of c08). ang in turns.
export function dial(ctx, x, y, r, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const col = o.col || P.halo0;
  ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = Math.max(1.5, r * .05); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) { const q = i / 12 * Math.PI * 2; ctx.strokeStyle = rgba(col, i % 3 ? .3 : .7); ctx.beginPath(); ctx.moveTo(x + Math.sin(q) * r * .86, y - Math.cos(q) * r * .86); ctx.lineTo(x + Math.sin(q) * r * .96, y - Math.cos(q) * r * .96); ctx.stroke(); }
  const q = ang * Math.PI * 2; ctx.strokeStyle = o.hand || P.core1; ctx.lineWidth = Math.max(2, r * .07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(q) * r * .74, y - Math.cos(q) * r * .74); ctx.stroke();
  ctx.fillStyle = o.hand || P.core1; ctx.beginPath(); ctx.arc(x, y, r * .08, 0, 7); ctx.fill();
  if (o.label) T(ctx, o.label, x, y + r + 34, { size: o.size ?? 20, weight: 600, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
// folder(): one of the TWO FOLDERS (c05/c06, H.19, 6.19). o { open 0..1, sealed 0..1, a, w, label, papers (count shown when open) }
export function folder(ctx, t, x, y, o = {}) {
  const w = o.w ?? 360, h = w * .7, a = o.a ?? 1, op = clamp(o.open ?? 0); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + drift(t, 2, x));
  ctx.fillStyle = '#b08d4e'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2 - 22, w * .38, 34, 8); ctx.fill();
  for (let i = 0; i < (o.papers ?? 4); i++) { const k = span(op, .2 + i * .12, .6 + i * .12); if (k <= 0) continue; ctx.fillStyle = mixHex(PAPER.lit, PAPER.edge, i * .18); ctx.save(); ctx.translate(-w * .32 + i * w * .19, -h * .1 - k * h * .55); ctx.rotate((i - 1.5) * .05); ctx.fillRect(-w * .11, -h * .3, w * .22, h * .6); ctx.fillStyle = rgba(PAPER.ink2, .4); for (let j = 0; j < 4; j++) ctx.fillRect(-w * .08, -h * .22 + j * h * .11, w * .16 * (j === 3 ? .6 : 1), 4); ctx.restore(); }
  ctx.save(); ctx.translate(0, h / 2); ctx.transform(1, 0, -.25 * op, 1 - .45 * op, 0, 0); ctx.fillStyle = lin(ctx, 0, -h, 0, 0, [[0, '#e0bd72'], [1, '#c39a52']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h * .94, w, h * .94, 8); ctx.fill(); ctx.restore();
  if (o.sealed > 0) { ctx.globalAlpha *= o.sealed; ctx.fillStyle = CRIM.body; ctx.beginPath(); ctx.arc(0, 0, w * .09, 0, 7); ctx.fill(); ctx.fillStyle = rgba(CRIM.core, .6); ctx.beginPath(); ctx.arc(-w * .02, -w * .02, w * .04, 0, 7); ctx.fill(); ctx.fillStyle = CRIM.deep; ctx.fillRect(-w / 2, -5, w, 10); ctx.fillStyle = CRIM.body; ctx.beginPath(); ctx.arc(0, 0, w * .075, 0, 7); ctx.fill(); }
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, y + h / 2 + 46, a, { size: 20, align: 'center' });
}
// mark(): a gold highlighter bar behind type on the night ground (u = how far it is drawn)
export function mark(ctx, x, y, w, size, u, col = PAPER.mark) { if (u <= 0) return; ctx.fillStyle = rgba(col, .3); ctx.fillRect(x - 8, y - size * .82, (w + 16) * sineIO(u), size * 1.1); }
// lightCone(): a lamp cone from above onto (x, y) with radius r
export function lightCone(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -100, 0, y, [[0, rgba(P.halo0, .16 * a)], [1, rgba(P.halo0, .03 * a)]]); ctx.beginPath(); ctx.moveTo(x - r * .12, -100); ctx.lineTo(x + r * .12, -100); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.translate(x, y); ctx.scale(1, .22); ctx.fillStyle = rad(ctx, 0, 0, r * 1.15, [[0, rgba(P.halo0, .4 * a)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, 7); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- carriers (film.mjs calls them for shot.out; both shots are drawn live)
// All take drawA / drawB = (ctx) => draws the full 1920×1080 shot; they wrap them in ctx.transform, so shots must never setTransform.
const inFrame = (ctx, m, fn) => { ctx.save(); ctx.transform(m.k, 0, 0, m.k, m.e, m.f); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fn(ctx); ctx.restore(); };
// portal: the camera pushes INTO the rect win = [x, y, w, h] of A (a screen, a document line, a plate); B lives inside it.
export function portal(ctx, u, win, drawA, drawB, o = {}) {
  const e = quartIO(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, zEnd = Math.max(W / win[2], H / win[3]) * 1.02, z = Math.pow(zEnd, e);
  const ox = lerp(cx, W / 2, e), oy = lerp(cy, H / 2, e), mA = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mA.k, 0, 0, mA.k, mA.e, mA.f); drawA(ctx); ctx.restore();
  const kB = lerp(Math.max(win[2] / W, win[3] / H) * z, 1, smooth(span(e, .6, 1)));
  ctx.save(); ctx.beginPath(); ctx.roundRect(mA.e + win[0] * z, mA.f + win[1] * z, win[2] * z, win[3] * z, (o.radius ?? 0) * z * (1 - e)); ctx.clip(); ctx.globalAlpha = smooth(span(u, o.fadeFrom ?? 0, o.fadeTo ?? .35));
  inFrame(ctx, { k: kB, e: ox - W / 2 * kB, f: oy - H / 2 * kB }, drawB); ctx.restore();
}
// pull: the reverse. The camera pulls BACK: all of A shrinks into the rect win of B (A was "inside" that object of B).
export function pull(ctx, u, win, drawA, drawB, o = {}) {
  const e = quartIO(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, z0 = Math.max(W / win[2], H / win[3]), z = Math.pow(z0, 1 - e);
  const ox = lerp(W / 2, cx, e), oy = lerp(H / 2, cy, e), mB = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mB.k, 0, 0, mB.k, mB.e, mB.f); drawB(ctx); ctx.restore();
  const kA = Math.max(win[2] / W, win[3] / H) * z;
  ctx.save(); ctx.globalAlpha = 1 - smooth(span(u, o.fadeFrom ?? .55, o.fadeTo ?? .95)); ctx.beginPath(); ctx.roundRect(ox - W / 2 * kA, oy - H / 2 * kA, W * kA, H * kA, (o.radius ?? 0) * e); ctx.clip();
  inFrame(ctx, { k: kA, e: ox - W / 2 * kA, f: oy - H / 2 * kA }, drawA); ctx.restore();
}
// iris: B opens inside a growing circle that starts as a ROUND object of A at (cx, cy, r0) (a keyhole, a dial, the machine disc, the globe)
export function iris(ctx, u, [cx, cy, r0], drawA, drawB, o = {}) {
  const e = quartIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e));
  const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); drawA(ctx); ctx.restore();
  const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H); inFrame(ctx, { k, e: bx - W / 2 * k, f: by - H / 2 * k }, drawB); ctx.restore();
  if (o.rim !== false && e < .98) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
}
// slide: a plate / paper of A (drawn by o.plate(ctx, u)) sweeps across the frame and wipes B in behind its trailing edge (dir -1 = right→left)
export function slide(ctx, u, drawA, drawB, o = {}) {
  const dir = o.dir ?? -1, e = quartIO(clamp(u)), x = dir < 0 ? lerp(W + 40, -40, e) : lerp(-40, W + 40, e);
  drawA(ctx); ctx.save(); ctx.beginPath(); if (dir < 0) ctx.rect(x, 0, W - x, H); else ctx.rect(0, 0, x, H); ctx.clip(); drawB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, x - 60, 0, x + 60, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .35 * Math.sin(Math.PI * u))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - 60, 0, 120, H); ctx.restore();
}
