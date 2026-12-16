// Film 102 · the shared worlds of the middle acts (imported by the chunks, not a chunk itself):
//   THE SCALE ON THE HILL (1.01–3.14): the brass scale stands behind your hill; TAKES (left) · GIVES BACK (right); weights fly in from the
//   explainer graphics and land in the pans; the beam's tilt over the whole film comes from ONE function of the row times (tiltFn), so
//   every chunk shows the same scale in the same state.
//   THE WORLD MAP frame (1.10; C3 pulls into its Louisiana dot).
import * as K from '../lib/f102_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut } = K;

export const SC = { x: 960, y: 1010, s: 1.05 };          // the scale: base hidden behind the hill
export const HILLP = [960, 868];                         // the hill's summit (= TWO.hill of c01): you stand here
export const PLANE = .85;                                // the scale's depth plane (the hill is 1, the sky .15)
export const SLOTS = [-72, 0, 72];                       // weight slots on a pan (× s)
export const slotX = (i) => ((i ?? 1) - 1) * 72;          // any slot number (floats allowed): 0 → -72, 1 → 0, 2 → 72
export const WORLD = { view: { lon0: -168, lon1: 192, lat0: -52, lat1: 74 }, rect: [40, 80, 1840, 700] };
export const LA = [-91.7, 32.3];                         // Richland Parish, Louisiana (the Meta site)

// tilt of the beam (tilt > 0: TAKES, the left pan, goes down) as a function of t, from the row times. A damped spring for the small
// moves; the one heavy hit "It drops" (1.15) is a fall with a hard stop and a short bounce.
export function tiltFn(Tm, R) {
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  const has = (id) => R[id] != null, ev = [], ev2 = [];
  if (has('1.01')) { const l = R['1.01'] + 1.25; ev.push([l, .05], [l + .22, 0]); }
  if (has('1.14')) { const a = R['1.14']; ev.push([a + .75, .08], [a + 1.05, .16], [a + 1.35, .24]); }
  const td = has('1.15') ? G('drops', R['1.15'] - .6, R['1.15'] + .2) : null;
  if (has('1.20')) ev2.push([R['1.20'] + 1.55, .9]);                  // the efficiency piece lands: barely moves
  if (has('2.02')) ev2.push([R['2.02'] + 2.7, .8]);                   // Japan is 3 % of the world: a little lighter
  if (has('2.12')) ev2.push([R['2.12'] + .75, .36]);                  // the gains land: it swings back
  if (has('2.13')) ev2.push([R['2.13'] + .15, .42]);                  // … but not level
  const rel = ev2.map(([a, v]) => [a, v - 1]), FALL = .34;
  return (t) => {
    if (td == null || t < td) return K.springTilt(t, ev);
    const k0 = K.springTilt(td, ev), f = span(t, td, td + FALL);
    if (f < 1) return lerp(k0, 1, f * f * f);
    const tl = td + FALL;
    return 1 - .075 * Math.exp(-(t - tl) * 4.2) * Math.sin((t - tl) * 13) + K.springTilt(t, rel, { zeta: .34, period: 1.5 });
  };
}
// the hit of the drop (for camera shake and dust): seconds since the pan hit its stop, or null
export function hitAge(Tm, R, t) {
  if (R['1.15'] == null) return null; let td; try { td = Tm.G('drops', 0, R['1.15'] - .6); } catch { td = R['1.15'] + .2; }
  const tl = td + .34; return t >= tl ? t - tl : null;
}

// a weight item: { kind, u (0 = not yet, 0..1 flying in, ≥ 1 in the pan), from: [x, y, s0] screen, slot (0..2), out (0..1 lifted away) }
function panItems(ctx, t, list, x, y, s) {
  for (const it of list || []) if ((it.u ?? 0) >= 1 && (it.out ?? 0) <= 0) K.weight(ctx, it.kind, x + slotX(it.slot) * s, y, s * .82, t, { a: it.a ?? 1 });
}
// scaleWorld(ctx, t, o): the whole picture. o { cam {x, y, z, fx, fy}, tilt, u (build), back (0..1 the soft light behind the scale),
//   hill (default 1), you (0..1), dir, pose, glowL, glowR, labL, labR, drop, needle, needleRot, wL, wR (weight items),
//   inScale(ctx, G) (drawn in the scale's plane after the scale), after(ctx, G, cam) (screen space, last) }
export function scaleWorld(ctx, t, o = {}) {
  const cam = o.cam || { x: 0, y: 0, z: 1 };
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#070a26'], [.55, '#0c1850'], [1, '#14246a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  K.view(ctx, cam, .15, () => K.stars(ctx, 102, 150, t, [-100, -60, W + 200, H * .9], .9));
  const bk = o.back ?? 1;
  if (bk > 0) K.view(ctx, cam, .55, () => { ctx.fillStyle = K.rad(ctx, 960, 440, 980, [[0, rgba('#2a4fb0', .34 * bk)], [.6, rgba('#2a4fb0', .1 * bk)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); });
  let G = null;
  K.view(ctx, cam, PLANE, () => {
    const pans = { L: o.panL || ((c, x, y, s) => panItems(c, t, o.wL, x, y, s)), R: o.panR || ((c, x, y, s) => panItems(c, t, o.wR, x, y, s)) };
    G = K.scale102(ctx, t, { x: SC.x, y: SC.y, s: SC.s, tilt: o.tilt ?? 0, u: o.u ?? 1, pans, glowL: o.glowL, glowR: o.glowR, labL: o.labL, labR: o.labR, drop: o.drop, needle: o.needle, needleRot: o.needleRot });
    if (o.inScale) o.inScale(ctx, G || K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: o.tilt ?? 0 }));   // (also before the scale has risen: the two Earths of H.19 must not blink out)
  });
  if (!G) G = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: o.tilt ?? 0 });
  // weights in flight: from their graphic (screen) to their slot on the pan (scale plane → screen), on an arc; light on the way, heavy on landing
  for (const [list, side] of [[o.wL, 'L'], [o.wR, 'R']]) for (const it of list || []) {
    const u = it.u ?? 0; if (u <= 0 || u >= 1) continue;
    const p = side === 'L' ? G.pL : G.pR, [tx, ty, tz] = K.viewPt(cam, PLANE, p[0] + slotX(it.slot) * G.s, p[1] + 4 * G.s);
    const [fx, fy, s0] = it.from, e = sineIO(u), cx = (fx + tx) / 2, cy = Math.min(fy, ty) - 180;
    const x = (1 - e) * (1 - e) * fx + 2 * (1 - e) * e * cx + e * e * tx, y = (1 - e) * (1 - e) * fy + 2 * (1 - e) * e * cy + e * e * ty;
    K.weight(ctx, it.kind, x, y, lerp(s0, G.s * .82 * tz, e), t, { a: it.a ?? 1 });
  }
  if ((o.hill ?? 1) > 0) K.view(ctx, cam, 1, () => {
    const [hx, hy] = K.hill(ctx, t, { x: HILLP[0], y: HILLP[1], rim: .7 });
    const yu = o.you ?? 1; if (yu > 0) { ctx.save(); ctx.globalAlpha *= clamp(yu); K.du(ctx, hx, hy + 2, 104, { pose: o.pose || 'look', dir: o.dir ?? 1, light: 1, back: .7, look: o.look ?? .9 }); ctx.restore(); }
    if (o.onHill) o.onHill(ctx, hx, hy);
  });
  if (o.after) o.after(ctx, G, cam);
  return G;
}
// the screen position of a point in the scale's plane
export const scalePt = (cam, x, y) => K.viewPt(cam, PLANE, x, y);
// dust puffs at a point (the pan's hit): age in s
export function dustHit(ctx, x, y, age, s = 1) {
  if (age == null || age > 1.6) return; const r = K.prng(11);
  for (let i = 0; i < 14; i++) { const q = Math.PI * (1 + r()), sp = (60 + 160 * r()) * s, k = expoOut(clamp(age / 1.3)), px = x + Math.cos(q) * sp * k, py = y + Math.sin(q) * sp * k * .35 - 30 * k * r();
    ctx.fillStyle = rgba(K.ASH.lit, .32 * (1 - clamp(age / 1.6)) * (.5 + .5 * r())); ctx.beginPath(); ctx.arc(px, py, (8 + 22 * k) * s * (.6 + .6 * r()), 0, 7); ctx.fill(); }
}
// camera shake after the hit (pixels): decays in ~.6 s
export const shake = (age) => (age == null || age > .7 ? [0, 0] : [Math.sin(age * 63) * 11 * Math.exp(-age * 6), Math.cos(age * 51) * 7 * Math.exp(-age * 6)]);
