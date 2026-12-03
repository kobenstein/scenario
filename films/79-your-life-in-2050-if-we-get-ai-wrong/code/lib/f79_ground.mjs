// Film 79 · THE GROUND of your street: one continuous surface under every card (fix of the "fragmented street", owner feedback 3.12.).
// Before, every card (far 7000 · mid 4200 · near 2600) painted its own road band in design coordinates. A card is a vertical plane, so on any
// camera move the bands slid at three different speeds: the road broke into offset pieces, seams opened between bands of different shade,
// the near patch ended mid-frame. Now the ground is drawn ONCE per frame, in screen space, as a surface whose every row lies at its own depth:
//   design row v (as seen from the home camera)  ↔  depth zOf(v), chosen so that each card's base line lies exactly on it:
//   far houses 600 ↔ 7000 · mid houses 668 ↔ 4200 · near houses 800 ↔ 2600 · the FOCUS objects (clock, you) 1010 ↔ 1700.
// At the home camera the picture is the old design pixel for pixel (road edges through VP 960/560); under any move the ground stays one
// rigid piece and the houses stay standing on it. A ground point (u, v) lives on card zOf(v) at design point (u, v).
// pinned(ctx, cam, Z, u, v, fn): inside a card at depth Z, draw fn with its design point (u, v) glued to the ground (trees, lamps, people,
// bay contents: they keep their card's size and draw order, only their foot follows the ground).
import * as E from './f10_editorial.mjs';
const { F0, cardM, clamp, lerp, mixHex, rgba, lin, prng } = E;
export const VP = [960, 560];
const ANCH = [[1700, 1010], [2600, 800], [4200, 668], [7000, 600]].map(([Z, v]) => [Math.log(Z), (v - VP[1]) * Z / F0]);
// A(Z) = (v - 560)·Z/F0: piecewise linear in ln Z through the anchors (it is nearly a straight line: A ≈ 450 − 200·ln(Z/1700))
export function aOf(Z) {
  const l = Math.log(Math.max(1, Z)); let i = 0;
  if (l > ANCH[ANCH.length - 1][0]) i = ANCH.length - 2; else while (i < ANCH.length - 2 && l > ANCH[i + 1][0]) i++;
  const [l0, a0] = ANCH[i], [l1, a1] = ANCH[i + 1];
  return Math.max(.05, a0 + (a1 - a0) * (l - l0) / (l1 - l0));
}
export const vOf = (Z) => VP[1] + aOf(Z) * F0 / Z;   // the design row of depth Z
const ZC = new Map();
export function zOf(v) {   // depth of the ground at design row v (monotone; cached)
  const key = Math.round(v * 8); if (ZC.has(key)) return ZC.get(key);
  let lo = Math.log(120), hi = Math.log(15800);
  for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (vOf(Math.exp(m)) > v) lo = m; else hi = m; }
  const z = Math.exp((lo + hi) / 2); if (ZC.size < 20000) ZC.set(key, z); return z;
}
// screen point (before carrier/roll) of ground point (u, v): [x, y, k, Z] or null (behind the camera)
export function projGround(cam, u, v, near = 30) { const Z = zOf(v), m = cardM(cam, Z); if (!m || Z - cam.z < near) return null; return [m.e + u * m.k, m.f + v * m.k, m.k, Z]; }
// draw fn (design coords of card Z, already inside that card's transform) with (u, v) glued to the ground
export function pinned(ctx, cam, Z, u, v, fn) {
  const mc = cardM(cam, Z), g = projGround(cam, u, v, 40);
  if (!mc || !g) return fn();
  // as the ground under it comes close to the camera (it is about to pass by), ease the correction out instead of switching it off (no pop)
  const w = E.smooth(clamp((g[3] - cam.z - 40) / 360));
  const dx = w * (g[0] - (mc.e + u * mc.k)) / mc.k, dy = w * (g[1] - (mc.f + v * mc.k)) / mc.k;
  if (Math.abs(dx) < .01 && Math.abs(dy) < .01) return fn();
  ctx.save(); ctx.translate(dx, dy); try { return fn(); } finally { ctx.restore(); }
}
// draw fn on the ground card of row v (a decal lying at its true depth); call from anywhere (sets its own transform like card())
export function atGround(ctx, cam, v, fn) { return E.card(ctx, cam, zOf(v), fn); }
// the parking bays along both kerbs, laid out once on the ground (design rows of the home view): [{ x, y, s, side, q, v0, v1, Z }]
const BAYC = new Map();
export function bays(v0 = 600, v1 = 1500, edge = 1.35) {
  const key = v0 + ':' + v1 + ':' + edge; if (BAYC.has(key)) return BAYC.get(key);
  const hw = (y) => Math.max(0, (y - VP[1]) * edge), out = [];
  for (const s of [-1, 1]) for (let y = v0; y < v1; y += Math.max(10, (y - VP[1]) * .42)) {
    const yb = Math.min(v1, y + Math.max(8, (y - VP[1]) * .3)), xa = VP[0] + s * hw(y) * .97, xb = VP[0] + s * hw(yb) * .97, xc = VP[0] + s * hw(yb) * .78, xd = VP[0] + s * hw(y) * .78;
    out.push({ x: (xa + xb + xc + xd) / 4, y: (y + yb) / 2, s: ((y + yb) / 2 - VP[1]) / 440, side: s, q: [xa, y, xb, yb, xc, xd], v0: y, v1: yb });
  }
  BAYC.set(key, out); return out;
}
// which street card a ground row belongs to (for things standing on the ground that keep their card's draw order)
export const cardOf = (v) => (v < 650 ? 7000 : v < 780 ? 4200 : 2600);

// ---------------------------------------------------------------- the ground pass
// Call inside a stage layer behind every street card (e.g. Z 15500, after the hills). Paints, in screen space and seamless:
// the verge/front gardens (full width), the pavements, the road, the kerb lines, the centre dashes, the painted bays (or garden beds), decals.
// o: v0 (design row where the street starts, 600), edge (road half width per row, 1.35), pav (pavement ×, 1.32), kerbA (.18), kerbCol,
//    dash (alpha of the centre dashes, 0 = none), bayLine (alpha), beds (#74: garden beds with shrubs instead of painted lines), haze (.35),
//    decal(ctx, cam) (extra decals drawn right after, e.g. cracks), cols { verge0, verge1, walk, road }
export function ground(ctx, cam, L, o = {}) {
  const ZR = 15500, mR = cardM(cam, ZR); if (!mR) return;
  const toD = (x, y) => [(x - mR.e) / mR.k, (y - mR.f) / mR.k];   // screen → design coords of the layer card we are drawing in
  const v0 = o.v0 ?? 600, edge = o.edge ?? 1.35, pav = o.pav ?? 1.32, hz = o.haze ?? .35;
  // depth samples: from the far end of the street to just in front of the camera, dense near
  const Zf = zOf(v0), Zn = cam.z + 32, rows = [];
  if (Zf - Zn < 5) return;
  const N = 72;
  for (let i = 0; i <= N; i++) {
    const u = i / N, Z = Zn + (Zf - Zn) * Math.pow(1 - u, 2.4);   // u 0 far … 1 near (spacing ∝ distance², so rows are dense up front)
    const m = cardM(cam, Z); if (!m) continue; const v = vOf(Z);
    const y = m.f + v * m.k; rows.push({ Z, v, m, y });
    if (y > 4 * E.H + 2000) break;   // far below the frame
  }
  if (rows.length < 2) return;
  const X = (r, k, off = 0) => r.m.e + (VP[0] + k * (r.v - VP[1]) + off * F0 / r.Z) * r.m.k;   // screen x of lateral slope k (+ a world offset)
  const far = (r) => clamp((r.Z - 1700) / (Zf - 1700));   // 0 near … 1 far end
  const yTop = rows[0].y, yBot = rows[rows.length - 1].y;
  const grad = (fn) => { const [, a] = toD(0, yTop), [, b] = toD(0, yBot), g = ctx.createLinearGradient(0, a, 0, b);
    const span = Math.max(1e-3, yBot - yTop); let last = -1;
    for (const r of rows) { const p = clamp((r.y - yTop) / span); if (p - last < .004 && p < 1) continue; g.addColorStop(p, fn(far(r))); last = p; }
    return g; };
  const poly = (kL, kR, offL = 0, offR = 0, rr = rows) => { ctx.beginPath(); rr.forEach((r, i) => { const [x, y] = toD(X(r, kL, offL), r.y); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    for (let i = rr.length - 1; i >= 0; i--) { const r = rr[i], [x, y] = toD(X(r, kR, offR), r.y); ctx.lineTo(x, y); } ctx.closePath(); };
  const C = o.cols || {}, verge0 = C.verge0 ?? mixHex(L.grass, L.walk, .25), verge1 = C.verge1 ?? mixHex(L.grass, L.walk, .45), walk = C.walk ?? L.walk, road = C.road ?? L.road;
  const hzC = (c, f, k = 1) => mixHex(c, L.haze, hz * k * Math.pow(f, .7));
  ctx.save();
  // 1 · the verge / front gardens: the whole width (no edges anywhere in frame)
  ctx.fillStyle = grad((f) => hzC(mixHex(verge0, verge1, f), f, .6));
  { const [xa, ya] = toD(-6000, yTop - .5), [xb, yb] = toD(E.W + 6000, Math.max(yBot, yTop + 1)); ctx.fillRect(xa, ya, xb - xa, yb - ya + 4000 / mR.k); }
  // 2 · pavements and 3 · the road (one polygon each, front to the far end)
  ctx.fillStyle = grad((f) => hzC(walk, f, .85)); poly(-edge * pav, edge * pav); ctx.fill();
  ctx.fillStyle = grad((f) => hzC(road, f)); poly(-edge, edge); ctx.fill();
  // 4 · kerb lines (world width constant: thin far, wider near)
  const kw = o.kerbW ?? 1.6;
  ctx.fillStyle = rgba(o.kerbCol ?? '#e8eefc', o.kerbA ?? .18);
  for (const s of [-1, 1]) { poly(s * edge, s * edge, -kw, kw); ctx.fill(); }
  // 5 · painted bays (2050) or garden beds (#74)
  const B = bays(v0, o.bayTo ?? 1500, edge);
  const rowsIn = (a, b) => { const out = []; const ra = rowAt(a), rb = rowAt(b); if (ra) out.push(ra); for (const r of rows) if (r.v > a && r.v < b) out.push(r); if (rb) out.push(rb); out.sort((p, q) => p.v - q.v); return out; };
  const rowAt = (v) => { const Z = zOf(v); if (Z - cam.z < 32) return null; const m = cardM(cam, Z); return m ? { Z, v, m, y: m.f + v * m.k } : null; };
  if (o.beds) {
    for (const b of B) { const rr = rowsIn(b.v0, b.v1); if (rr.length < 2) continue;
      ctx.fillStyle = hzC(mixHex('#7a5a3e', L.shade, .3), far(rr[0]), .8); poly(b.side * edge * .97, b.side * edge * .78, 0, 0, rr); ctx.fill(); }
  } else if ((o.bayLine ?? .1) > 0) {
    ctx.fillStyle = rgba('#e8eefc', o.bayLine ?? .1);
    for (const b of B) { const rr = rowsIn(b.v0, b.v1); if (rr.length < 2) continue; for (const k of [.97, .78]) { poly(b.side * edge * k, b.side * edge * k, -1.1, 1.1, rr); ctx.fill(); } }
  }
  // 6 · centre dashes at equal steps along the street (world spacing, so they shrink into the distance)
  if (o.dash) {
    ctx.fillStyle = rgba('#e8eefc', o.dash); const P = o.dashP ?? 300, D = o.dashL ?? 130, w = o.dashW ?? 2.6;
    for (let z0 = Math.floor(Zn / P) * P; z0 < Zf; z0 += P) {
      const a = Math.max(z0, Zn), b = Math.min(z0 + D, Zf); if (b <= a) continue;
      const ra = rowAt(vOf(b)), rb = rowAt(vOf(a)); if (!ra || !rb) continue;
      poly(0, 0, -w, w, [ra, rb]); ctx.fill();
    }
  }
  ctx.restore();
  if (o.decal) o.decal(ctx, cam);
}
// the colour of the ground at the far end of the street (the fields behind it), for the land card behind (see farField)
export function fieldCol(L, o = {}) { const C = o.cols || {}, v1 = C.verge1 ?? mixHex(L.grass, L.walk, .45); return mixHex(v1, L.haze, (o.haze ?? .35) * .6); }
// on the hills card (16000), below the hills' base: the land runs on into the field colour of the ground's far end, so that when the camera
// rises and the far edge of the street drops, no flat band of hill colour opens between the street and the hills
export function farField(ctx, L, y = 590, o = {}) { const c = fieldCol(L, o); ctx.fillStyle = lin(ctx, 0, y - 4, 0, y + 12, [[0, rgba(c, 0)], [1, rgba(c, 1)]]); ctx.fillRect(-3000, y - 4, E.W + 6000, 16); ctx.fillStyle = c; ctx.fillRect(-3000, y + 12, E.W + 6000, E.H + 2000); }
// cracks in the asphalt with grass growing through them, laid on the ground at their own depth (seeded, fixed in the world)
export function groundCracks(ctx, cam, t, L, grassFn, o = {}) {
  const r = prng(o.seed ?? 5), n = o.n ?? 12, gk = o.gk ?? 1, v0 = o.v0 ?? 604, v1 = o.v1 ?? 1250;
  for (let k = 0; k < n; k++) {
    const v = v0 + (v1 - v0) * Math.pow(r(), 1.6), side = r() * 2 - 1, gs = r();
    if (zOf(v) - cam.z < 60) continue;
    atGround(ctx, cam, v, () => {
      const s = (v - VP[1]) / 440, x = VP[0] + side * (v - VP[1]) * 1.35 * .7;
      ctx.strokeStyle = rgba('#0a0f30', .45); ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(x - 40 * s, v); ctx.lineTo(x - 10 * s, v - 4 * s); ctx.lineTo(x + 22 * s, v + 3 * s); ctx.lineTo(x + 50 * s, v - 2 * s); ctx.stroke();
      if (grassFn) grassFn(ctx, t, x, v, 34 * s * gk * (.7 + .6 * gs), L, 5, (o.seed ?? 5) + k);
    });
  }
}
export { lerp };
