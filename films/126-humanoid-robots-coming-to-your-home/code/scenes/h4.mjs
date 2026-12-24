// scenes/h4.mjs · hook of film 126, fourth part: H.19 (the report from San Francisco)
import { S, M, V } from '../lib/solid.mjs';
import * as K from '../lib/f126_kit.mjs';
import { C, E, seg, kf, mono, clamp, lerp, v3, drift, type, rgba, path3, mixHex } from '../engine.mjs';

// the strip of light in the child's door closes to a point; round the point lies San Francisco
export function report(T, H, GL) {
  const w = (x, k) => T.w('H.19', x, k), s19 = T.row('H.19').s, frz = w('freeze'), rly = w('really'), hap = w('happened'), cus = w('customer'), san = w('San'), s20 = T.row('H.20').s, D = [K.SFDOT[0], K.LANDH + .012, K.SFDOT[1]], stop = frz + .34, lands = s19 + .02, tOut = s20 - .19, tBell = s20 + .10;   // tOut: card and label have been read, everything but the point goes; tBell: the point is the bell
  const CAM = [[s19 - .5, [D[0] + .10, .50, D[2] + .46, D[0] + .07, 0, D[2] + .02]], [frz + .25, [D[0] + .12, .56, D[2] + .52, D[0] + .09, 0, D[2] + .02]], [hap, [D[0] + .22, .92, D[2] + .86, D[0] + .20, 0, D[2] + .03]], [cus - .15, [.47, 1.66, 1.50, .46, 0, .07]], [tOut, [.47, 1.58, 1.41, .46, 0, .07]]], END = [D[0] + .055, 1.02, D[2] + .90, D[0] + .035, 0, D[2] + .02];
  const cam = (t) => { const u = K.even((t - tOut) / (tBell - tOut), .34, .40), k = mono(Math.min(t, tOut), CAM).map((q, i) => lerp(q, END[i], u)); return { pos: [k[0] + drift(t, .008), k[1] + drift(t, .006, 2), k[2]], look: [k[3] + drift(t, .004, 4), k[4], k[5]], fov: 34 }; };
  const dot = (t) => { S.begin(cam(t), { t }); return S.project(D); };
  const draw = (ctx, t, h, nodot = false) => {
    const key = seg(t, rly - .05, hap + .45, E.io2) * (1 - seg(t, tOut + .02, tBell - .02, E.io2)), glow = seg(t, lands - .14, lands + .22, E.out3) * (.90 + .10 * Math.sin(t * 2.1)) * (1 - .94 * seg(t, tOut + .04, tBell, E.io2)), c = cam(t); K.sfMap(ctx, S, c, t, { key: .10 + .90 * key, dot: K.SFDOT, glow }); K.mapFog(ctx, S, t, .25 + .75 * key);
    // the pulse of the dot stops dead on "freeze"
    const tt = Math.min(t, stop), hold = t > stop ? .86 + .14 * Math.sin(t * 23) * Math.sin(t * 7) : 1, off = 1 - seg(t, hap - .05, hap + .5, E.io2), RS = [lands - .02, lands + .26].map((b) => { const u = clamp((tt - b) / 1.0); return { r: .014 + .30 * (1 - (1 - u) ** 2), a: u <= 0 ? 0 : (1 - u) ** .8 * off * hold, w: 7 - 4 * u }; }); K.mapRings(ctx, S, K.SFDOT, RS);
    const q = S.project(D); if (t > s19 && !nodot) light(ctx, q[0], q[1], 13 + 1.2 * Math.sin(t * 3.1), 1);
    // the slip of paper
    const u = E.out5(clamp((t - cus + .30) / .62)), away = seg(t, tOut, tOut + .34, E.io2); if (u > 0 && away < 1) slip(ctx, t, h, c, u, away, key);
    // one label, large and alone first; card and place follow. All of it goes together when the camera moves into the point
    const n = E.out5(clamp((t - s19 - .20) / .50)), o = 1 - seg(t, tOut, tOut + .22, E.io2), sa = E.out5(clamp((t - san + .04) / .55)); if (n * o > 0) { ctx.save(); ctx.globalAlpha *= clamp(n * 1.2) * o; const g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, 'rgba(6,8,34,.80)'); g.addColorStop(.55, 'rgba(6,8,34,.52)'); g.addColorStop(1, 'rgba(6,8,34,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 330); ctx.restore(); }
    h.over((x) => { if (n * o > 0) type(x, 'REAL FREEZE \u00b7 DRAMATIZED HOME', 96, 150, { size: 54, w: 600, track: .035, col: C.cream, p: n, a: o }); K.label(x, 'SAN FRANCISCO', 1130, 704, { p: sa, a: o, from: [q[0] + 26, q[1] + 9] }); });
  };
  // a cream slip with a pinned look: lit by the same light as the map, type set on top in the same slant
  const SW = 760, SH = 372; function slip(ctx, t, h, c, u, away, key) {
    const f = 540 / Math.tan(c.fov * Math.PI / 360), F = V.norm(V.sub(c.look, c.pos)), R = V.norm(V.cross(F, [0, 1, 0])), U = V.cross(R, F), z = 1.45, px = z / f, cx = lerp(2400, 1500, u) + 860 * away, cy = lerp(560, 398, u) - 60 * away + 3 * Math.sin(t * .9), o = V.add(V.add(V.add(c.pos, V.mul(F, z)), V.mul(R, (cx - 960) * px)), V.mul(U, -(cy - 540) * px)), m = new M(R, U, V.mul(F, -1), o, false).rz(lerp(-13, 1.6, u) + .35 * Math.sin(t * .8)).rx(-9 + 14 * (1 - u)).ry(-5 * (1 - u));
    const hw = SW / 2 * px, hh = SH / 2 * px, P = (x, y) => S.project(m.p([x, y, .002])), sh = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => P(a * hw, b * hh)), k = ctx.getTransform().a; ctx.save(); ctx.filter = `blur(${Math.max(1, 20 * k)}px)`; ctx.fillStyle = 'rgba(3,5,26,.62)'; const dx = lerp(70, 26, u), dy = lerp(84, 30, u); ctx.beginPath(); sh.forEach((q, i) => (i ? ctx.lineTo(q[0] + dx, q[1] + dy) : ctx.moveTo(q[0] + dx, q[1] + dy))); ctx.fill(); ctx.restore();
    S.begin(c, { t, ambTop: '#8f97c8', ambBot: '#4a5290', ambI: .75, ao: 0 }); S.box(m, [hw, hh, .0015], { col: '#efe6d2', stip: .3 }); S.dir({ dir: V.add(V.mul(F, -1), V.add(V.mul(U, .55), V.mul(R, -.45))), col: '#fff0d6', i: .95, shadow: false, stip: .5 }); S.render(ctx);
    const a = P(-hw, hh), b = P(hw, hh), d = P(-hw, -hh); h.over((x) => { if (away > .9) return; x.save(); x.transform((b[0] - a[0]) / SW, (b[1] - a[1]) / SW, (d[0] - a[0]) / SH, (d[1] - a[1]) / SH, a[0], a[1]); const ink = '#141b4a'; type(x, 'A CUSTOMER\u2019S REPORT', 46, 94, { size: 52, w: 600, track: .035, col: ink }); x.fillStyle = '#c8872f'; x.fillRect(46, 120, 668 * E.out5(clamp((t - cus + .05) / .6)), 4); x.fillStyle = 'rgba(38,48,110,.30)'; [[0, 640], [1, 590], [2, 400]].forEach(([i, l]) => x.fillRect(46, 154 + i * 28, l * E.out3(clamp((t - cus - .02 - i * .09) / .4)), 9)); type(x, 'Source: MIT Technology Review', 46, 284, { size: 42, w: 500, track: 0, col: '#2b3474' }); type(x, '6 Nov 2026', 46, 336, { size: 42, w: 500, track: 0, col: '#2b3474' }); x.restore(); }, { blur: true });
  }
  // the hand-over: a strip of light becomes a point
  const strip = (ctx, t, s) => { const u = E.io3(clamp((t - (s19 - .32)) / .37)), q = dot(t), cx = lerp((s.x0 + s.x1) / 2, q[0], u), cy = lerp((s.y0 + s.y1) / 2, q[1], u), a = lerp((s.x1 - s.x0) / 2, 13, E.io2(clamp(u * 1.3))), b = lerp((s.y1 - s.y0) / 2, 13, u), r = Math.min(a, b) * E.io2(clamp(u * 1.6)); ctx.save(); ctx.globalAlpha *= E.io2(clamp((t - (s19 - .58)) / .14)); K.spark(ctx, cx, cy, lerp(60, 120, u), .55 * u); ctx.fillStyle = mixHex(mixHex('#fad67e', '#ffce86', E.io2(clamp((t - (s19 - .46)) / .22))), '#ffd796', u); ctx.beginPath(); ctx.roundRect(cx - a, cy - b, 2 * a, 2 * b, r); ctx.fill(); ctx.restore(); };
  let S0 = null; const pre = (ctx, t, h) => { // end of H.18 and first frames of H.19: the glass goes dark, the strip shrinks to a point and the city opens round it
    const f = seg(t, s19 - .22, s19 + .30, E.io2); if (f >= 1) return draw(ctx, t, h); GL(ctx, t, h); if (t < s19 - .58) return; if (t < s19 - .30 || !S0) S0 = GL.strip() || S0; const q = dot(t), u = E.io3(clamp((t - (s19 - .32)) / .37)), x = S0 ? lerp((S0.x0 + S0.x1) / 2, q[0], u) : q[0], y = S0 ? lerp((S0.y0 + S0.y1) / 2, q[1], u) : q[1];
    if (f > 0) { const d = K.layer(ctx); draw(d, t, h, true); K.unlayer(ctx, d, 1, { x, y, r: 40 + 2700 * f, s: 40 + 560 * f }); } if (u < 1 && S0) strip(ctx, t, S0); else light(ctx, q[0], q[1], 13 + 1.2 * Math.sin(t * 3.1), 1); };
  return { draw, dot, cam, pre, tPre: s19 + .30, tOut, tBell };
}
// the point of light that stays on screen from the map to the front door
export function light(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; K.spark(ctx, x, y, r * 8, .75); ctx.fillStyle = '#ffe0a8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillStyle = '#fff6df'; ctx.beginPath(); ctx.arc(x, y, r * .55, 0, 7); ctx.fill(); ctx.restore(); }
