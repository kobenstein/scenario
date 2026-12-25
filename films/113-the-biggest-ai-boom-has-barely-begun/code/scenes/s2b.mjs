// scenes/s2b.mjs · film 113 · station 2 "The pace", part two: sentences 2.52 – 2.86. Places and things come from lib/s2b_parts.mjs; everything here is timing, camera and the carriers between the pictures.
import { W, H, P, rgba, clamp, lin, mix, q4, s2, xo, c3o, c3i, bk, ring, at, kf, form, sh, halo, trace, scaled, stage, type, widthOf, mixHex, personS, STRIDE, memo, canvas, freeze, flatLook, castShadow } from '../lib/kit.mjs';
import { WHO, stone, palm, tips, grip, pinch } from '../lib/props.mjs';
import { put, doer } from '../lib/sH_parts.mjs';
import { fall } from '../lib/s2a_parts.mjs';
import * as B from '../lib/s2b_parts.mjs';
import clipShots, { openInto, setClipOut } from './clip.mjs';

// a camera on a straight line through space from A to C = {x, h, d, yh}: the zoom grows in even steps. e is already eased
const dolly = (A, C, e) => { const d = A.d * (C.d / A.d) ** e, q = Math.abs(A.d - C.d) < 1e-6 ? e : (A.d - d) / (A.d - C.d); return { x: mix(A.x, C.x, q), h: mix(A.h, C.h, q), d, yh: mix(A.yh, C.yh, e) }; };
const ride = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return dolly(keys[i - 1][1], keys[i][1], (keys[i][2] || q4)(lin(keys[i - 1][0], keys[i][0], t))); return keys[keys.length - 1][1]; };
// a carrier that also knows the helper of the next shot
const carry = (lead, dur, fn) => (next) => ({ k: 'fn', lead, dur, fn: (ctx, u, dA, dB, t, s) => fn(ctx, u, dA, dB, t, s, next.h) });

export default (T, R) => {
  const w = (id, ph, n = 0) => T.G(ph, n, R[id] - .1), shots = [], add = (id, o) => shots.push({ id, ...o });

  // ═════ 2.52 – 2.57 · one place, one camera: down the wall of law books, back until it is a leg, down to the plug at his foot, back along the cable ═════
  const G = { a: R['2.52'], back: w('2.53', 'single') - .15, land: w('2.53', 'Thomson') + .1, giant: w('2.53', 'giant'), lost: w('2.53', 'lost'), num: w('2.53', 'fifth'), day: w('2.53', 'its'), dive: R['2.54'] - .34, plug: w('2.54', 'plug'), name: w('2.55', 'Add'), out: R['2.56'] - .46, legal: w('2.57', 'legal'), work: w('2.57', 'work') };
  const FAR = 640, BASE = 150, near = ([X, Z]) => [BASE + X, Z - FAR];
  const cam = (t) => { const c = ride(t, [[G.a - .2, { x: -16.6, h: 44.6, d: 11.4, yh: 520 }], [G.back, { x: -17.4, h: 33.2, d: 11, yh: 520 }, (u) => mix(u, s2(u), .4)], [G.land, { x: 9, h: 21, d: 229, yh: 690 }], [G.lost + .16, { x: 10, h: 21, d: 220, yh: 690 }, s2], [G.num + .12, { x: 47, h: 21, d: 222, yh: 690 }, s2], [G.dive, { x: 45, h: 22, d: 208, yh: 694 }, s2], [G.plug, { x: -7.92, h: .98, d: 2.86, yh: 372 }], [G.out, { x: -7.84, h: .97, d: 2.66, yh: 366 }, s2], [R['2.56'] + .55, { x: BASE, h: .82, d: FAR - 1.4, yh: 400 }], [R['2.58'] + .3, { x: BASE + .05, h: .82, d: FAR - 1.4, yh: 400 }, s2]]); return { ...c, d: c.d + 1.4 * c3o(lin(R['2.56'] + .05, R['2.56'] + 1.0, t)) + .25 * lin(R['2.56'] + .6, R['2.58'] + .3, t) }; };
  const LINE = [[-5.6, 0], [-3, 0], [3, -.4], [14, -12], [44, -60], [36, -170], [86, -330], [112, -470], [132, -590], near([-3.6, 12]), near([-1.1, 5.4]), near([-1.42, 3.3]), near([-1.36, 2.78])], CLICK = [['SALES', .58, 4.0], ['FINANCE', .18, 3.65], ['DATA', -.215, 3.3], ['MARKETING', -.61, 2.95], ['LEGAL', -1.01, 2.6]].map((q, i) => [...q, w('2.56', 'Anthropic') + .34 + .4 * i]);
  const ANTS = [[-30, -24, 1.3], [-52, -40, 1.5], [70, -30, -1.4], [92, -46, -1.25], [16, -58, 1.35], [120, -22, -1.5], [44, 14, 1.2], [-8, 22, -1.1], [104, 8, -1.3], [62, -66, -1.45], [-70, -18, 1.4]];
  const winter = (ctx, t) => {
    const c = cam(t), S = stage({ ...c, f: 1700 }), L = t - G.lost, hit = G.work + .06, L2 = t - hit;
    // he stands, on "giant" he shows how broad he is. On "lost" seven volumes break out of each leg, he drops by 18 % of his height, stays down and sways for a long time
    const gap = lin(G.lost + .08, G.lost + .46, t) ** 2.2, sway = (q, k) => (q <= 0 ? 0 : k * (1 - Math.exp(-1.3 * q) * Math.cos(2 * Math.PI * .38 * q))), tilt = .006 * Math.sin(t * .9) - sway(L - .40, .055) - .04 * ring(L2, .5, 1.1), out = .34 * s2(lin(.30, 1.0, L)) * (.75 + .25 * Math.sin(L * 2.4)) + .12 * ring(L2, .6, 1.4) + .15 * s2(lin(G.giant - .2, G.giant + .4, t)) * (1 - s2(lin(G.giant + 1, G.giant + 2.1, t))), jolt = 14 * ring(L - .46, 7, 7) * clamp(300 / c.d - .4);
    ctx.save(); ctx.translate(0, jolt);
    B.winterTown(ctx, S, (q) => { const u = lin(G.num - .30, G.num, t); if (u <= 0) return; const y = mix(-1000, 0, c3i(u)) + 16 * ring(t - G.num, 3, 6), d = lin(G.day - .1, G.day + .3, t), k = S.k(34) / 7.5; scaled(q, S.X(95, 34), S.Y(0, 34) - 372 * k, k, (v) => { put(v, B.sky18(), 0, y); if (d > 0) { v.save(); v.beginPath(); v.rect(-460, 20, 920, 150); v.clip(); type(v, 'IN ONE DAY', 0, 126 + 152 * (1 - xo(d)), { size: 138, align: 'center', color: '#1f2a6e', sp: 7 }); v.restore(); } }); });
    B.giantShadow(ctx, S, { gap, tilt });
    // a thin line stays where the top of his head was, an arrow shows how far he has come down
    const mark = s2(lin(G.lost - .1, G.lost + .35, t)) * (1 - lin(G.dive - .1, G.dive + .2, t)); if (mark > 0) { ctx.save(); ctx.strokeStyle = rgba('#2a3270', .8 * mark); ctx.lineWidth = 4; const y = S.Y(99.6), x = S.X(24), y2 = S.Y(99.6 - 18.2 * gap); ctx.beginPath(); if (y2 - y > 24) { ctx.moveTo(x, y); ctx.lineTo(x, y2); ctx.moveTo(x - 15, y2 - 17); ctx.lineTo(x, y2); ctx.lineTo(x + 15, y2 - 17); } ctx.stroke(); ctx.setLineDash([16, 12]); ctx.beginPath(); for (const X of [-34, 150]) { ctx.moveTo(S.X(0), y); ctx.lineTo(S.X(X * mark), y); } ctx.stroke(); ctx.restore(); }
    B.walkers(ctx, S, t - G.lost, ANTS.filter((q) => q[1] >= 0)); B.cable(ctx, S, LINE, .062, { pulse: lin(G.legal, hit, t) ** 1.9 || -1 });
    const books = (fn, Z) => S.on(ctx, 0, Z, (q) => scaled(q, 0, 0, .1, fn)); if (L2 > 0) books((v) => B.lastVolume(v, L2), 1);
    books((v) => B.giant(v, { gap, gone: L > 0 ? 1 : 0, tilt, out, tie: 9 * Math.sin(t * 1.3) - tilt * 500, shine: lin(G.land - .1, G.land + .75, t) }), 0); if (L > 0) books((v) => B.brokenOut(v, L), -1);
    B.walkers(ctx, S, t - G.lost, ANTS.filter((q) => q[1] < 0));
    // one volume tumbles towards us and is gone under the camera; dust stands where the legs broke
    if (L > 0 && c.d > 60) {
      const u = lin(0, 1.25, L), Z = -c.d * .86 * (1 - (1 - u) ** 1.5) * u ** .35, xs = mix(S.X(-17, 0), 250, s2(u)), y0 = B.TORTS.y / 10 + 1.3, Y = c.h + (y0 - c.h) * (1 - u) + 9 * Math.sin(Math.PI * Math.min(1, u * 1.15)) - 9.6 * u * u;
      for (const x of [-17, 17]) { S.on(ctx, x, -1, (q) => B.puff(q, 0, 0, 17, lin(.02, 1.7, L), { n: 16, seed: 4 + x }), 25); S.on(ctx, x, -2, (q) => B.puff(q, 0, 0, 13, lin(.44, 2.1, L), { n: 12, seed: 29 + x }), 18.5); }
      if (u < 1) S.on(ctx, c.x + (xs - 960) / S.k(Z), Z, (q) => scaled(q, 0, 0, .1, (v) => B.volume(v, 0, 13, B.TORTS.w, 26, { i: B.TORTS.i, title: B.TORTS.title, rot: -Math.PI * 1.9 * u })), Y);
    }
    // the plug in the lowest volume, and the cracks that run up from it
    if (c.d < 60) S.on(ctx, -8.32, -.02, (q) => { const u = s2(lin(G.dive + .95, G.plug + .9, t)); scaled(q, 0, 0, .01, (v) => { v.save(); v.translate(-9, -8); B.cracks(v, u, t); v.restore(); B.tail(v, 142, S.k(0)); scaled(v, 12, 0, 1.32, (z) => { B.plugSide(z, { name: '', glow: .8 + .2 * Math.sin(t * 3) }); const e = lin(G.name - .06, G.name + .34, t); if (e > 0) { z.save(); z.beginPath(); z.rect(0, -13, 78, 26); z.clip(); type(z, 'PLUG-IN', 39, 5.4 + 24 * (1 - xo(e)), { size: 14.5, font: 'inter', weight: 600, color: '#f4feff', align: 'center', sp: .9 }); z.restore(); } }); }); }, .60);
    B.flurry(ctx, c, t, lin(G.back + .3, G.land + .6, t) * (1 - s2(lin(G.dive, G.dive + .5, t)) + s2(lin(G.out + .3, G.out + .9, t)))); ctx.restore();
    // the calendar page sails down the wall with us and stays a small light spot in the air
    const fly = t - G.a + .9, pl = { X: -16.7 + 1.3 * Math.sin(fly * 1.35) + 1.3 * Math.sin(fly * .62) + 30 * c3i(lin(2.6, 9, fly)), Y: 44.75 - 4.5 * (fly - .9) - .2 * Math.cos(fly * 2.7), Z: -2.4 }; if (pl.Y > .2 && c.d > 3) { const k = S.k(pl.Z), im = B.dayPage('FEBRUARY 2026', '3', 'TUESDAY'), rot = .24 * Math.sin(fly * 1.35 + 1.2), bd = .42 + .22 * Math.sin(fly * 1.1), sx = S.X(pl.X, pl.Z), sy = S.Y(pl.Y, pl.Z); if (c.d < 60) { ctx.save(); ctx.globalAlpha *= .42; ctx.translate(sx + .42 * k, sy + .5 * k); ctx.rotate(rot); ctx.fillStyle = '#1d1440'; ctx.beginPath(); ctx.roundRect(-1.24 * k, -1.3 * k, 2.48 * k, 2.6 * k, .1 * k); ctx.fill(); ctx.restore(); } B.flutter(ctx, im, sx, sy, 2.5 * k, { rot, bend: bd, ph: fly * 2.2 }); }
    fall(ctx, t, 'snow', [0, 0, W, H], { n: 60, s: 1.1, a: .55 });
    const rush = s2(lin(G.out + .16, G.out + .40, t)) * (1 - s2(lin(G.out + .62, G.out + .95, t))); if (rush > 0) { ctx.fillStyle = rgba('#e7e1f2', .40 * rush); ctx.fillRect(-60, -60, W + 120, H + 120); }      // the camera flies back so fast that snow is in the air: the dark books flash by softly
    const src = lin(G.num + .15, G.num + .5, t) * (1 - lin(G.dive - .05, G.dive + .25, t)); if (src > 0) type(ctx, 'Thomson Reuters · Feb 3, 2026 · Reuters', 1836, 868, { size: 28, font: 'inter', weight: 500, color: '#2a3270', align: 'right', a: src });
    return S;
  };
  add('2.52', { draw: (ctx, t) => { winter(ctx, t); }, fast: () => [[G.back + .1, G.land], [G.lost + .05, G.num + .05], [G.dive + .2, G.plug], [G.out, R['2.56']]] });
  add('2.56', {
    draw(ctx, t) {
      const S = winter(ctx, t), hot = at(t, G.legal - .06, .4, s2), here = CLICK.map(([, , , c]) => s2(lin(c, c + .12, t))), beat = CLICK.reduce((q, [, , , c], i) => q + Math.exp(-5 * Math.max(0, t - c - .10)) * here[i], 0), hotAt = (i) => (i === 4 ? hot : .5 * Math.exp(-4 * Math.max(0, t - CLICK[i][3])) * here[i]);
      B.strip(ctx, S, near, CLICK.map(([, X, Z]) => [X, Z])); B.assistant(ctx, S, near([1.74, 4.5]), t, { beat: clamp(beat), lamps: here.reduce((a, b) => a + b, 0) });
      CLICK.forEach(([, X, Z], i) => { if (hotAt(i) > 0) S.on(ctx, ...near([X, Z]), (q) => halo(q, 0, -.27, .5, P.c1, .95 * hotAt(i)), .075); });      // the light stands behind the plug-ins
      CLICK.forEach(([name, X, Z, c], i) => { const last = i === 4, inn = last ? c3o(lin(R['2.56'] - .2, R['2.56'] + .5, t)) : s2(lin(c - .55, c - .12, t)); if (inn <= 0 || S.d + Z - FAR < .5) return; const push = c3i(lin(c - .10, c, t)), y = mix(last ? .24 : 1.9, last ? .20 : .17, inn) * (1 - push) + .012 * ring(t - c, 6, 9) + (last ? .012 * Math.sin(t * 2.4) * (1 - push) : 0), [a, b] = near([X, Z]); S.on(ctx, a, b, (q) => { scaled(q, .10, .02, .0044, (v) => { v.save(); v.globalAlpha *= .30 * inn; v.scale(1.2, .16); v.beginPath(); v.arc(20, 0, 60, 0, 7); v.fillStyle = '#23235e'; v.fill(); v.restore(); }); scaled(q, 0, -y, .0044, (v) => B.plugIn(v, name, { u: push, tail: last ? [[-8, -168], [-52, -168], [-76, -90], [-80 - y * 10, y / .0044 + 8]] : [[-6, -164 - 40 * (1 - inn)], [-44, -172 - 40 * (1 - inn)], [-78, -110], [-100, -10]], on: here[i] * (last ? 1 : 1 - .85 * hot), hot: hotAt(i) })); }, .075); });
      const a = lin(R['2.56'] + .9, R['2.56'] + 1.3, t); type(ctx, 'Anthropic plug-ins · Jan 30, 2026', 1836, 868, { size: 28, font: 'inter', weight: 500, color: '#2a3270', align: 'right', a });
    },
    fast: () => [[R['2.56'] - .1, R['2.56'] + .5]],
  });

  // 2.56 → 2.58: a page comes loose from the giant, blows at us, covers everything with TUESDAY and flies off to the right; behind it the sun has come up and there is a whole row of them
  const DRIVE = { a: R['2.58'] - .35, v: 17.5 }, zAt = (t) => 3.1 + DRIVE.v * (t - DRIVE.a) - 2.2 * Math.min(0, t - DRIVE.a);
  shots[1].out = carry(.66, 1.02, (ctx, u, dA, dB, t) => {
    const cov = .56; if (u < cov) dA(ctx); else dB(ctx); const g = lin(0, cov, u), e = g ** 2.6, w2 = u < cov ? 16 * (3000 / 16) ** (.25 * g + .75 * g * g) : 3000 * (1 + .9 * lin(cov, 1, u) ** 1.2), x = u < cov ? mix(566, 960, e) + 150 * Math.sin(g * 5) * (1 - g) : 960 + 4900 * lin(cov, 1, u) ** 1.35, y = u < cov ? mix(330, 520, e) - 120 * Math.sin(Math.PI * g) : 520 - 200 * lin(cov, 1, u); B.flutter(ctx, B.tuesday('FEBRUARY 2026'), x, y, w2, { rot: u < cov ? 1.4 * (1 - g) ** 1.4 * Math.sin(g * 7 + 1) : -.22 * lin(cov, 1, u), bend: .55 * (1 - .8 * e), ph: t * 9 });
  });
  // ═════ 2.58 · we drive along a row of Tuesdays ═════
  const lastSheet = Math.ceil((zAt(R['2.59'] - .46) + 3.2) / B.ROW.gap);
  add('2.58', { draw: (ctx, t) => B.tuesdays(ctx, t, zAt(t), {}), fast: (s) => [[s.a, s.b]],
    // the last sheet comes straight at us, fills the picture and is flipped up like a calendar page: under it the tap
    out: carry(.46, 1.04, (ctx, u, dA, dB, t) => {
      const im = B.tuesday(B.monthOf(lastSheet)), cov = .36, S = B.rowStage(), Z = Math.max(.7, lastSheet * B.ROW.gap - zAt(R['2.59'] - .46)), k = S.k(Z), w0 = B.ROW.w * k, from = [S.X(B.ROW.X, Z), S.Y(B.ROW.y, Z) - w0 * .46, w0], e = s2(lin(0, cov, u)), to = [960, 176, 2060]; if (u < cov) dA(ctx); else dB(ctx); const q = from.map((v, i) => (i < 2 ? mix(v, to[i], e) : v * (to[2] / v) ** e)), th = 1.62 * s2(lin(cov - .06, .98, u)) ** .8; if (th < 1.6) B.swingUp(ctx, im, q[0], q[1], q[2], th);
    }) });

  // ═════ 2.59 – 2.60 · the tap: one drop, a long wait, another one; then the handle turns ═════
  const D1 = w('2.59', 'model'), D2 = w('2.59', 'month'), MO = D2 - D1, DAY11 = MO * 11 / 30.4, turnT = w('2.60', 'shrank'), D3 = w('2.60', 'eleven'), DROPS = [D1, D2, D3 - DAY11, D3, D3 + DAY11], FALL = .30;
  const tapAt = (ctx, t, o = {}) => {
      const run = (t - D1) / MO, turn = 2.35 * bk(lin(turnT - .30, turnT + .42, t), .9), next = DROPS.findIndex((d) => t < d - FALL), nx = next < 0 ? 0 : DROPS[next], pv = next > 0 ? DROPS[next - 1] - FALL : D1 - 2.2, hang = next < 0 ? 0 : lin(pv + .12, nx - FALL, t), tense = lin(D1 + .4, D2 - FALL - .1, t) * (t < D2 ? 1 : 0), z = 1 + .10 * s2(tense) + (t < D2 ? 0 : .10 * (1 - s2(lin(D2 + .1, D2 + 1.1, t))));
      const say = (list, size, x, y, on, off, sp = 2) => { const u = xo(lin(on, on + .42, t)), v = c3i(lin(off, off + .26, t)); if (u <= 0 || v >= 1) return null; return (c) => { c.save(); c.beginPath(); c.rect(x - 20, y - size * .84, 1100, size * 1.0); c.clip(); type(c, list, x, y + size * (1 - u) - size * v, { size, color: '#f7f1dc', sp }); c.restore(); }; };
      const ws = [say('ONE', 285, 1080, 334, w('2.59', 'once') - .06, turnT + .05), say('A MONTH', 160, 1086, 506, D2 - .22, turnT + .10), say('EVERY', 176, 1136, 268, w('2.60', 'about') - .02, 1e9), say('11 DAYS', 268, 1130, 516, D3 - .14, 1e9)], src = lin(D2 + .2, D2 + .6, t);
      B.view(ctx, [mix(960, 910, (z - 1) * 10), mix(540, 585, (z - 1) * 10), z], (c) => { B.tapRoom(c, t, { run, turn, hang: hang ** 1.1, shake: next === 1 ? lin(.78, 1, hang) : 0, falls: DROPS.filter((d) => t >= d - FALL && t < d).map((d) => lin(d - FALL, d, t)), marks: DROPS.map((d, i) => [(d - D1) / MO, t - d, 2 + Math.min(5, i)]).filter((q) => q[1] > 0), words: (k) => { ws.forEach((f) => f?.(k)); }, ...o }); });
      if (src > 0) {      // on "eleven" the year in the source rolls on
        const o = { size: 28, font: 'inter', weight: 500, color: '#cfe6ea', align: 'right', a: src }, u = s2(lin(D3 - .10, D3 + .20, t)), wide = ['2023', 'Jan–Apr 2026'].map((s) => widthOf(ctx, s, o)); type(ctx, 'ARK · 5 US labs · median days between top models ·', 1828 - mix(...wide, u), 650, o);
        ctx.save(); ctx.beginPath(); ctx.rect(1500, 622, 400, 38); ctx.clip(); if (u < 1) type(ctx, '2023', 1836, 650 - 40 * u, o); if (u > 0) type(ctx, 'Jan–Apr 2026', 1836, 690 - 40 * u, o); ctx.restore();
      }
  };
  add('2.59', { draw: (ctx, t) => tapAt(ctx, t) });
  const TAPS = (t) => ({ run: (t - D1) / MO, marks: DROPS.map((d, i) => [(d - D1) / MO, t - d, 2 + Math.min(5, i)]).filter((q) => q[1] > 0) });

  // ═════ 2.61 · you carry a trunk through the years. A tree passes right in front of the lens, and behind it you already carry one twice as long ═════
  // the paper strip runs on without a break: as slowly as under the tap at first, then as fast as you walk. PAN = how far the camera has to go along it to find you
  const big = w('2.61', 'twice'), stopW = R['2.62'] - .86, TALL = 690, CAD = .72, off = R['2.61'] - .62, PASS = [big - .50, big - .10], heavy = (PASS[0] + PASS[1]) / 2, PAN = 2140, V0 = B.TAP.month / MO, V1 = STRIDE * TALL * CAD, strip0 = TAPS(off);
  const pace = (t) => { const q = Math.min(t, stopW) - off, x = clamp(q / .9); return V0 * q + (V1 - V0) * .9 * (x ** 3 - x ** 4 / 2 + Math.max(0, q / .9 - 1)) + (t > stopW ? V1 * .30 * (1 - Math.exp(-(t - stopW) / .30)) : 0); }, ampW = (t) => 1 - s2(lin(stopW - .05, stopW + .45, t));      // px walked with the short trunk, the long one makes the steps short: .6 of it
  const SHORT = .6, walked = (t) => { const p = pace(t), p0 = pace(heavy); return t < heavy ? p : p0 + SHORT * (p - p0); }, stride = (t) => pace(t) / (STRIDE * TALL);
  // the trunk on your shoulder. long = the second one: you go down in the knees, its ends swing on
  const logAt = (t, long = t > heavy) => { const s = t - heavy, step = ampW(t) * Math.abs(Math.cos(2 * Math.PI * stride(t))), dip = long ? 50 + 26 * Math.exp(-3 * Math.max(0, s)) * Math.cos(9 * s) : 0; return { long, len: long ? 1400 : 700, front: long ? 1490 : 1130, y: 822 - .775 * TALL + dip - 6 * step, bend: long ? 11 + 13 * Math.exp(-1.5 * Math.max(0, s)) * Math.cos(11 * s) + 6 * (ampW(t) - step) : 1, dip }; };
  const walk = (ctx, t, e = 1) => {      // e 0 … 1 = how far the camera has gone from the tap to you
    const d = walked(t), away = PAN * (1 - e), px = mix(W + 560, -560, lin(...PASS, t));
    const load = (c, X, y, q) => { B.loadShadow(c, X, y, q.front + away, q.len); B.trunk(c, q.front + away, q.y, q.len, 56, { bend: q.bend }); doer(c, X, y, TALL, { who: WHO.you, to: [[X + 176 + 44 * q.long, q.y + 44], [X + 250 + 36 * q.long, q.y + 32]], amp: ampW(t) * (q.long ? SHORT : 1), ph: stride(t), lean: q.long ? .8 : .4, bow: q.long ? .17 : 0, dip: q.dip * 1.32, t, l: .25, r: 1 }); };
    B.yearsWalk(ctx, t, { d: d - away, ph: .15 + (t - R['2.61']) * .92, run: strip0.run + (d + PAN * e) / B.TAP.month, marks: strip0.marks.map(([m, age, g]) => [m, age + t - off, g]), f: e, x0: 760 + away, log: (c, X, y) => { for (const long of [false, true]) { const [a, b] = long ? [px, W + 90] : [-90, px]; if (b > -80 && a < W + 80) { c.save(); c.beginPath(); c.rect(a, -90, b - a, H + 180); c.clip(); load(c, X, y, logAt(t, long)); c.restore(); } } } });
    if (t > PASS[0] && t < PASS[1]) B.nearTree(ctx, px);
  };
  add('2.61', { draw: (ctx, t) => walk(ctx, t), fast: () => [PASS],
    // the camera walks round to the front end: the cut grows from a sliver to a full round and fills the picture
    out: carry(.60, .84, (ctx, u, dA, dB, t) => {
      const e = q4(u), q = logAt(t), cy = q.y + q.bend, r = 56 * (B.CUT.r / 56) ** e, k = (r / 56 - 1) / (B.CUT.r / 56 - 1), x = mix(q.front, B.CUT.x, k ** .5), y = mix(cy, B.CUT.y, k ** .5), z = r / 56, f = mix(.22, 1, s2(lin(.12, .92, u))), bend = q.bend * z * (1 - f) / .78; if (u >= 1) return dB(ctx);
      scaled(ctx, x, y, z, (c) => { c.translate(-q.front, -cy); dA(c); });
      cutView(ctx, t, (c) => { if (e > .3) { c.save(); c.globalAlpha *= s2(lin(.3, .8, e)); B.cutBack(c); c.restore(); } c.save(); c.beginPath(); c.rect(x - (e < .26 ? 390 : 1400) * z, -90, W + 1400 * z, H + 180); c.clip(); B.trunk(c, x, y - bend, 1400 * z * (1 - f), r, { face: f, bend, wave: ringWave(t) }); c.restore(); years(c, t); });
    }),
  });
  // ═════ 2.62 · the years are in the wood ═════
  const cutZ = (t) => 1 + .05 * lin(R['2.62'] + .04, R['2.63'], t), cutView = (ctx, t, fn) => { const z = cutZ(t); B.view(ctx, [960 - 60 * (z - 1), 540, z], fn); }, ringWave = (t) => lin(R['2.62'] + .08, R['2.62'] + 1.35, t), years = (c, t) => scaled(c, B.CUT.x, B.CUT.y, 1, (k) => { const e = xo(lin(w('2.62', 'Years') + .02, w('2.62', 'Years') + .5, t)); if (e > 0) { k.save(); k.beginPath(); k.rect(-900, -250, 1800, 460); k.clip(); B.carved(k, 'YEARS', 0, 156 + 420 * (1 - e), 520); k.restore(); } });
  add('2.62', { draw: (ctx, t) => cutView(ctx, t, (c) => { B.cutBack(c); B.trunk(c, B.CUT.x, B.CUT.y, 0, B.CUT.r, { face: 1, wave: ringWave(t) }); years(c, t); }) });
  // 2.60 → 2.61: the camera follows the strip of paper to the right: the tiled wall ends, behind its edge the strip goes on through the open country
  shots[3].out = carry(.62, 1.20, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const e = mix(q4(u), s2(u), .5), dx = PAN * e, edge = W + 60 - dx; if (u <= 0) return dA(ctx); walk(ctx, t, e); if (edge < -80) return;
    ctx.save(); ctx.beginPath(); ctx.rect(-90, -90, edge + 90, H + 180); ctx.clip(); ctx.translate(-dx, 0); tapAt(ctx, t, { strip: 0 }); ctx.restore(); form(ctx, [[edge, -60], [edge + 54, -60], [edge + 54, 690], [edge, 690]], '#e6cfae', sh(edge, 0, edge + 40, 0, '#8f6f78', .8), sh(0, 690, 0, 200, '#a8808a', .6)); form(ctx, [[edge, 690], [edge + 54, 690], [edge + 54, H + 60], [edge, H + 60]], '#54709c', sh(edge, 0, edge + 44, 0, '#1b2350', .8));
    ctx.save(); ctx.beginPath(); ctx.rect(-90, -90, edge + 144, H + 180); ctx.clip(); B.timeStrip(ctx, t, { run: strip0.run + (walked(t) + dx) / B.TAP.month, marks: strip0.marks.map(([m, age, g]) => [m, age + t - off, g]), f: e }); ctx.restore();
  });
  // ═════ 2.63 · one season: snow to blossom, the model doubles ═════
  const need = w('2.63', 'need'), seas = w('2.63', 'one season'), twigCam = (t) => { const v = lin(R['2.63'], R['2.64'], t); return [960 + 20 * v, 540, 1 + .035 * v]; };
  add('2.63', {
    draw(ctx, t) {
      const thaw = s2(lin(R['2.63'] - .1, seas + .25, t)), bloom = lin(need + .1, seas + .75, t), grow = bk(lin(seas - .12, seas + .42, t), 1.1);
      B.view(ctx, twigCam(t), (c) => { B.twig(c, t, { thaw, bloom, grow, sink: grow }); const e = xo(lin(seas + .02, seas + .44, t)), f = xo(lin(seas + .22, seas + .62, t)); if (e > 0) { c.save(); c.beginPath(); c.rect(500, 540, 1500, 310); c.clip(); type(c, '×2', 560, 832 + 330 * (1 - e), { size: 400, color: '#222c78' }); type(c, 'IN ONE SEASON', 960, 786 + 330 * (1 - f), { size: 138, color: '#222c78', sp: 3 }); c.restore(); } type(c, 'METR · software & research tasks · Nov 2026 · doubling in about 3.6 months', 1836, 868, { size: 28, font: 'inter', weight: 500, color: '#2a3270', align: 'right', a: lin(need + .15, need + .5, t) }); });
    },
  });
  // 2.62 → 2.63: the cut we looked at is the stub of a sawn-off branch: the camera goes back and finds the young twig beside it
  shots[shots.length - 2].out = carry(.15, .94, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const e = q4(u), r = B.CUT.r * (B.STUB.r / B.CUT.r) ** e, q = (B.CUT.r - r) / (B.CUT.r - B.STUB.r), x = mix(B.CUT.x, B.STUB.x, q), y = mix(B.CUT.y, B.STUB.y, q), z = r / B.STUB.r, za = r / B.CUT.r, old = 1 - lin(.02, .20, u), a = 1 - s2(lin(.05, .42, e));
    scaled(ctx, x, y, z, (c) => { c.translate(-B.STUB.x, -B.STUB.y); dB(c); }); if (old > 0) { const [im, k] = memo('yearsA', () => canvas(W, H)); k.clearRect(0, 0, W, H); scaled(k, x, y, za, (c) => { c.translate(-B.CUT.x, -B.CUT.y); dA(c); }); ctx.save(); ctx.globalAlpha *= old; ctx.drawImage(freeze(im), 0, 0); ctx.restore(); }
    if (a > 0 && old < 1) scaled(ctx, x, y - 20 * (cutZ(t) - 1) * za, za * cutZ(t), (c) => B.carved(c, 'YEARS', 0, 156, 520, a));
  });

  // ═════ 2.64 – 2.67 · the type case: out of the gardener's box, into the roofer's, over to the dentist's, back to all of them ═════
  const box = w('2.64', 'shoebox'), q1 = w('2.65', 'quote'), b1 = w('2.66', 'billing'), tue = w('2.67', 'Tuesday'), [gx, gy] = B.cellAt(1, 1), [rx, ry] = B.cellAt(2, 1), [zx, zy] = B.cellAt(3, 1), K0 = W / 432;
  const flat = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const A = keys[i - 1][1], C = keys[i][1], e = (keys[i][2] || q4)(lin(keys[i - 1][0], keys[i][0], t)), k = A[2] * (C[2] / A[2]) ** e, q = Math.abs(A[2] / C[2] - 1) < 1e-3 ? e : (1 / A[2] - 1 / k) / (1 / A[2] - 1 / C[2]); return [mix(A[0], C[0], q), mix(A[1], C[1], q), k, mix(A[3], C[3], e), mix(A[4], C[4], e)]; } return keys[keys.length - 1][1]; };      // [x, y, k, vanishing point x, y]
  const caseCam = (t) => flat(t, [[R['2.64'] - .43, [gx, gy, K0, 960, 540]], [R['2.64'] + .62, [1300, 750, .96, 60, 330]], [R['2.65'] - .30, [1340, 765, .99, 110, 330], s2], [w('2.65', 'roofer') + .42, [rx + 2, ry - 2, 2.55, 700, 380]], [R['2.66'] - .22, [rx + 8, ry - 2, 2.62, 680, 380], s2], [w('2.66', 'dentist') + .40, [zx + 2, zy - 4, 2.55, 1180, 330]], [R['2.67'] - .24, [zx - 4, zy - 4, 2.62, 1200, 330], s2], [w('2.67', 'each') + .50, [1610, 800, 1.36, 620, 430]], [R['2.68'] + .6, [1570, 790, 1.42, 660, 430], s2]]);
  const inCase = (ctx, t, o = {}) => {
    const c = caseCam(t), z = s2(lin(R['2.64'] - .22, R['2.64'] + .5, t));
    return B.typeCase(ctx, t, { cam: c.slice(0, 3), vp: c.slice(3), dioZ: z, open: (i, j) => { const d = Math.hypot(i - 1.6, (j - 1) * .8); return i === 1 && j === 1 ? lin(box - .1, box + .3, t) : lin(box - .16 + .15 * d, box + .26 + .15 * d, t); }, day: (i, j) => lin(tue - .16 + .17 * ((i - 2) + (j - 1) * .8), tue + .44 + .17 * ((i - 2) + (j - 1) * .8), t),
      air: s2(lin(0, 1, (1 / c[2] - 1 / K0) * 1.25)), dio: (p) => B.view(p, twigCam(t), (q) => { B.twig(q, t, { thaw: 1, bloom: 1, grow: 1, sink: 1 }); const e = s2(lin(R['2.64'] - .02, R['2.64'] + .30, t)); if (e < 1) { q.save(); q.globalAlpha *= 1 - e; type(q, '×2', 560, 832, { size: 400, color: '#222c78' }); type(q, 'IN ONE SEASON', 960, 786, { size: 138, color: '#222c78', sp: 3 }); type(q, 'METR · software & research tasks · Nov 2026 · doubling in about 3.6 months', 1836, 868, { size: 28, font: 'inter', weight: 500, color: '#2a3270', align: 'right' }); q.restore(); } }),
      quote: lin(q1 - .16, q1 + .24, t), bite: t < b1 - .5 ? .25 + .75 * s2(lin(b1 - 1.0, b1 - .5, t)) : mix(1, .16, c3i(lin(b1 - .16, b1, t))) + .10 * ring(t - b1, 7, 9), bill: s2(lin(b1 - .52, b1 - .14, t)), ...o });
  };
  add('2.64', { draw: (ctx, t) => { inCase(ctx, t); }, fast: () => [[R['2.65'] - .2, w('2.65', 'roofer') + .35], [R['2.66'] - .1, w('2.66', 'dentist') + .3], [R['2.67'] - .1, w('2.67', 'each') + .3]] });
  add('2.65', { draw: (ctx, t) => { inCase(ctx, t); }, fast: () => [[R['2.65'] - .3, w('2.65', 'roofer') + .35], [R['2.66'] - .2, w('2.66', 'dentist') + .3]] });
  add('2.67', { draw: (ctx, t) => { inCase(ctx, t); }, fast: () => [[R['2.67'] - .2, w('2.67', 'each') + .35]] });
  shots[shots.length - 4].out = { k: 'fn', lead: .43, dur: .43, fn: (ctx, u, dA, dB, t) => { const e = caseCam(t)[2] / K0; if (u <= .001) return dA(ctx); inCase(ctx, t); if (e > .999) dA(ctx); } };
  // ═════ 2.68 · three trades at work: the light goes over their backs, nobody turns round ═════
  const nob = w('2.68', 'nobody'), lookW = w('2.68', 'is looking');
  const TR = (t) => { const v = lin(R['2.68'] - .4, R['2.69'] + .3, t), hit = [nob, nob + .38, lookW + .10]; return { L: [mix(.15, .9, v), .5 - .12 * Math.sin(v * 3), .62 + .06 * Math.sin(t * 1.3) + .55 * s2(lin(nob - .12, nob + .22, t))], ph: 1.5 * v, rim: (i) => .10 + .90 * s2(lin(hit[i] - .16, hit[i] + .10, t)) * mix(1, .45, s2(lin(hit[i] + .2, hit[i] + .8, t))) }; };
  add('2.68', { draw: (ctx, t) => { const z = 1 + .03 * lin(R['2.68'], R['2.69'], t); B.view(ctx, [mix(960, 940, (z - 1) * 20), 540, z], (c) => B.trades(c, t, TR(t))); } });
  // 2.67 → 2.68: the shelves of the case fall down as slats, close the picture and swing to the side: they are the shutters of the shops
  shots[shots.length - 2].out = carry(.60, 1.12, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const g = lin(0, .42, u), e = q4(lin(.27, 1, u)), full = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], q = full.map((p, i) => [mix(p[0], B.SHUT[i][0], e), mix(p[1], B.SHUT[i][1], e)]); if (g < 1) dA(ctx); else dB(ctx);
    const a = 1 - s2(lin(.80, 1, u)), [im, k] = memo('slatsOver', () => canvas(W, H)), over = (c) => B.slats(c, q, { grow: (i) => bk(lin(.05 * Math.abs(i - 6), .05 * Math.abs(i - 6) + .62, g), .8), dark: s2(lin(.25, .62, u)), light: [TR(t).L[0], TR(t).L[1], s2(lin(.3, .5, u)) * TR(t).L[2]], open: .30 });
    if (a >= 1) return over(ctx); k.clearRect(0, 0, W, H); over(k); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(freeze(im), 0, 0); ctx.restore();
  });
  // ═════ 2.69 – 2.72 · the page, the stroke, the tear: and behind it page after page ═════
  const M = { was: w('2.69', 'there'), ago: w('2.69', 'a couple'), never: w('2.70', 'never'), rip: R['2.71'] - .16, every: w('2.71', 'every'), model: w('2.71', 'model'), who: R['2.72'], first: w('2.72', 'it first') };
  const wayCam = (t) => { const e = q4(lin(M.rip + .06, M.rip + 1.22, t)), g = B.WAY.close, z = B.WAY.wide, p = .10 * lin(R['2.69'] - .4, M.rip, t), v = lin(M.rip + 1, R['2.73'] + .6, t); return { x: mix(g.x, z.x, e) + .10 * v, h: mix(g.h - p, z.h, e), d: mix(g.d - p * .5, z.d - .30 * v, e), yh: mix(g.yh + p * 60, z.yh, e) }; };
  const glint = (t) => Math.exp(-4 * Math.max(0, t - M.first)) * s2(lin(M.first - .04, M.first + .04, t));      // the eye of the periscope flashes once
  const way = (ctx, t, o = {}) => {
    const cam = wayCam(t), at0 = [M.rip, R['2.71'] + .30, M.every, M.model], on = (n) => at0[n] ?? M.model + .13 * (n - 3), dark = 1 - s2(lin(M.rip, M.rip + .5, t)), S = B.pages(ctx, t, { cam, dawn: s2(lin(M.rip + .3, M.who, t)), cross: s2(lin(M.never - .06, M.never + .44, t)), spark: 1 - s2(lin(M.never + .44, M.never + .8, t)), open: (n) => bk(lin(on(n), on(n) + .5, t), .8), rise: (n) => lin(on(n) + .14, on(n) + .8, t), peri: [bk(lin(M.who - .30, M.who + .22, t), 1), q4(lin(M.first - .42, M.first + .04, t)), glint(t)], ...o });
    if (dark > 0) { const lampOn = s2(lin(R['2.69'] - .10, R['2.69'] + .40, t)), A = B.wordAt(S, 'there was'), C = B.wordAt(S, 'one moment'), E = B.wordAt(S, 'couple of years'), p = kf(t, [[M.was - .5, [A[0] - 700, A[1] + 60, 620]], [M.was + .22, [A[0] - 120, A[1] + 40, 640]], [w('2.69', 'moment') + .16, [C[0] + 40, C[1] - 10, 560]], [M.ago - .30, [C[0] + 40, C[1] - 10, 560]], [M.ago + .40, [E[0], E[1] + 10, 600]], [M.never - .75, [E[0], E[1] + 10, 600]], [M.never - .06, [C[0], C[1] - 10, 600]]]); B.lampOnPage(ctx, p[0], p[1], p[2] * 1.25, .80 * dark * lampOn); }
    return S;
  };
  add('2.69', { draw: (ctx, t) => { way(ctx, t); }, fast: () => [[M.rip, M.rip + 1.2]], out: { k: 'fn', lead: .30, dur: .40, fn: (ctx, u, dA, dB, t) => { way(ctx, t); } } });
  add('2.71', { draw: (ctx, t) => { way(ctx, t); }, fast: () => [[M.rip, M.rip + 1.2]] });
  // ═════ 2.73 · the newest model in one hand, the job from your desk in the other ═════
  const N = { new: w('2.73', 'newest'), hands: w('2.73', 'in their'), week: w('2.73', 'that week'), real: w('2.73', 'a real'), from: w('2.73', 'from'), desk: w('2.73', 'desk') }, HOME = [560, 486, 166], LET = N.desk - .30;
  // on "newest" the older stones go out, one after the other, the farthest first
  const lamp = (t) => (n) => 1 - s2(lin(0, .34, t - mix(N.week - .30, N.new + .10, (n - 1) / 7)));
  // while the older stones go out, night falls over the lake
  const behind = (ctx, t) => { B.wayBlur(ctx, lamp(t)); ctx.fillStyle = rgba('#141a5a', .16 + .26 * lin(N.new - .1, N.week + .1, t) + .06 * s2(lin(N.desk - .3, N.desk + .3, t))); ctx.fillRect(-60, -60, W + 120, H + 120); };
  // e 0 … 1: the stone comes from its place over the page (from) to us, the hand comes up under it
  const hands = (ctx, t, e = 1, from = HOME) => {
    const lift = s2(lin(N.new - .14, N.new + .50, t)), over = s2(lin(N.from - .12, N.desk - .36, t)), tip = s2(lin(LET - .22, LET + .08, t)), away = s2(lin(LET + .10, LET + .48, t)), mid = q4(lin(N.from - .12, N.desk - .16, t)), inn = 1 - (1 - lin(N.week - .06, N.real + .06, t)) ** 2.4, lit = xo(lin(N.desk - .06, N.desk + .7, t));
    const bob = 6 * Math.sin(t * 1.5), bx = mix(mix(2420, 1372, inn), 960, mid), bw = mix(690, 800, mid), by = 850 + bob * .5 + 20 * ring(t - N.desk, 3, 5) + 9 * ring(t - N.real, 2.6, 5);
    const home = [HOME[0] - 26 * inn * (1 - over), HOME[1] + bob - 74 * lift], low = c3i(1 - lin(.25, 1, e)), seat = [mix(mix(from[0], home[0], e), 770, over), mix(mix(from[1], home[1], e), 296, over) - 46 * Math.sin(Math.PI * over)], r = mix(from[2], HOME[2], e) * (1 + .07 * ring(t - N.new - .1, 1.6, 3)) * mix(1, .93, over);
    const u = lin(LET, N.desk, t), at = [mix(seat[0], bx + 6, 1 - (1 - u) ** 2), mix(seat[1], by - bw * .35 + r * 1.02, u ** 2.1)], jewel = (c) => stone(c, ...at, r, { gen: 4, t, spin: t * .16 + 6.8 + 1.5 * c3o(lin(N.new - .14, N.new + 2.4, t)) + 1.1 * u, glow: .3 });
    const box = (c) => B.litBox(c, bx, by, bw, t, { u: lit * (1 + .05 * Math.sin((t - N.desk) * 3) * lit), glow: .5 * lit }), left = xo(lin(N.desk + .18, N.desk + .72, t));
    if (inn > 0) grip(ctx, bx + bw * .43, by - bw * .15, 1.30, { l: .6, hold: (c) => scaled(c, -(bx + bw * .43) / 1.30, -(by - bw * .15) / 1.30, 1 / 1.30, box) });
    if (u < 1) halo(ctx, ...at, r * 2.7, P.c2, mix(.4, .55, lift) * (1 - u));
    if (away < 1) B.bowl(ctx, [seat[0] - 760 * away, seat[1] + 1100 * low + 620 * away ** 2], r, { close: s2(lin(.62, 1, e)) * mix(.75, 1, s2(lin(N.hands - .1, N.hands + .35, t))) * (1 - tip), tip, out: over, near: clamp(1 - 9 * low), drawn: u > 0 ? null : jewel });
    if (u > 0 && u < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, W + 160, H + 160); ctx.rect(bx - bw * .5, by - bw * .35, bw, H); ctx.clip('evenodd'); jewel(ctx); ctx.restore(); }      // it falls in behind the front of the box
    if (left > 0) grip(ctx, bx - bw * .43 - 700 * (1 - left), by - bw * .15 + 300 * (1 - left), 1.30, { l: .6, flip: true, hold: (c) => scaled(c, (bx - bw * .43 - 700 * (1 - left)) / 1.30, -(by - bw * .15 + 300 * (1 - left)) / 1.30, 1 / 1.30, (v) => { v.save(); v.scale(-1, 1); v.beginPath(); v.rect(bx - bw * .62, by - bw * .36, bw * .57, bw * .5); v.clip(); box(v); v.restore(); }) });
  };
  add('2.73', { draw(ctx, t) { behind(ctx, t); hands(ctx, t); } });
  // 2.71 → 2.73: a hand comes up and takes the first stone out of the picture
  shots[shots.length - 2].out = carry(.52, 1.04, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const e = q4(lin(.12, 1, u)), S = way(ctx, t, { first: .99 * (1 - s2(lin(0, .3, u))), peri: [1 - c3i(lin(0, .40, u)), 1, glint(t)] }); ctx.save(); ctx.globalAlpha *= s2(lin(.2, 1, u)); behind(ctx, t); ctx.restore(); hands(ctx, t, e, B.stoneAt(S, t));
  });
  // ═════ 2.75 + 2.76 · open the tin, write into it what you want ═════
  const O = { open: w('2.75', 'Open'), app: w('2.75', 'an app'), gpt: w('2.75', 'ChatGPT'), give: w('2.76', 'Give'), off: w('2.76', 'putting'), off2: w('2.76', 'off'), plain: w('2.76', 'in plain'), ask: w('2.76', 'ask'), col: w('2.76', 'colleague') };
  const ASK = ['CAN YOU SORT', 'THESE RECEIPTS', 'BY MONTH?'];
  const tinAt = (ctx, t, { hand = 1 } = {}) => {
    const open = .075 * xo(lin(O.open, O.open + .45, t)) + .925 * q4(lin(O.gpt + .16, O.gpt + 1.02, t)), lift = s2(lin(O.open - .30, O.open, t)), z = 1.10 - .10 * s2(lin(O.gpt, O.give + .4, t)) + .03 * lin(O.gpt, R['2.77'], t), sent = bk(lin(O.col - .06, O.col + .36, t), 1);
    B.view(ctx, [mix(760, 960, s2(lin(O.gpt + .1, O.give + .4, t))), 530, z], (c) => {
      B.table(c); const k = B.tin(c, t, { open, lift, body: (v) => { const go = [[O.give + .05, O.off], [O.off2 + .1, O.plain + .70], [O.ask - .4, O.col - .02]], now = go.findIndex((g) => t < g[1]), line = now < 0 ? 2 : now; ASK.forEach((l, i) => { const q = lin(...go[i], t) * l.length, n = Math.floor(q), s = l.slice(0, n), y = B.TIN.y + 196 + i * 142, o = { size: 95, font: 'inter', weight: 600 }; type(v, s, B.TIN.x + 66, y, { ...o, color: '#16245e' }); if (q > n) type(v, l[n], B.TIN.x + 66 + widthOf(v, s, o), y, { ...o, color: '#16245e', a: q - n }); if (i === (now > 0 && t < go[now][0] ? now - 1 : line)) { const x = B.TIN.x + 74 + mix(widthOf(v, s, o), widthOf(v, l.slice(0, n + 1), o), q - n); if ((q > 0 && q < l.length) || Math.sin(t * 7) > -.2) { v.fillStyle = '#e09a28'; v.fillRect(x, y - 78, 8, 94); } } }); } });
      [[1466, 300, 1, -.10, 'JAN', O.off], [1640, 560, 2, .07, 'FEB', O.plain], [1430, 800, 3, -.04, 'MAR', O.ask - .48]].forEach(([x, y, seed, rot, tag, at0], i) => { const flat = bk(lin(at0 - .12, at0 + .90, t), .5), T2 = [1376 + i * 178, 520 + 14 * i], q = s2(sent); c.save(); c.translate(mix(x, T2[0], q) + 3 * Math.sin(t * 2 + i) * (1 - flat), mix(y, T2[1], q)); c.rotate(mix(rot * 2 + .5 * (1 - flat), -.05 + .05 * i, q)); B.receipt(c, flat, seed, { w: mix(228, 210, q), h: mix(330, 400, q), tag, on: sent }); c.restore(); });
      if (hand && t < O.gpt + 1.6) { const u = s2(lin(O.gpt + .95, O.gpt + 1.5, t)); pinch(c, k[0] + 14 + 420 * u, k[1] + 1050 * u + 900 * (1 - hand), 1.35, { rot: 1.05, open: .3 * u }); }
    });
  };
  // ═════ 2.74 · the step ═════
  // a cliff and a ladybird at its foot. On "never used one" the camera goes back, on "that" your boots come down in front of it, and it is a step; on "small" you stand on it with one foot
  const ST = { used: w('2.74', 'never used'), that: w('2.74', 'that'), step: w('2.74', 'step'), small: w('2.74', 'small') }, DOWN = [ST.that - .04, ST.that + .08];
  const stepCam = (t) => { const e = q4(lin(ST.used + .14, ST.used + 1.04, t)), z = 7 ** (1 - e), q = (1 - 1 / z) / (1 - 1 / 7); return [mix(960, 1000, q), mix(540, 793, q), z]; };
  const stepAt = (ctx, t, o = {}) => {
    const [x, y, z] = stepCam(t), jolt = DOWN.reduce((s, d, i) => s + (i ? 5 : 9) * ring(t - d, 6, 7), 0) / z ** .5, hit = (d) => Math.max(0, ring(t - d, 2.4, 9)), up = lin(ST.step - .02, ST.small, t);
    B.view(ctx, [x, y + jolt, z], (c) => {
      B.doorstep(c, t, { up, down: DOWN.map((d) => lin(d - .36, d, t) ** 2), weight: [1.6 * hit(DOWN[0]), 1.6 * hit(DOWN[1]) + 1.2 * hit(ST.small)], go: s2(lin(ST.small + .06, ST.small + .62, t)), floor: (v) => tinAt(v, R['2.75'] - .5, { hand: 0 }), bug: { x: mix(936, 958, s2(lin(R['2.74'] - .1, DOWN[0] - .2, t))), hop: Math.sin(Math.PI * lin(DOWN[0], DOWN[0] + .34, t)), walk: lin(DOWN[0] - .2, DOWN[0] - .4, t) }, ...o });
    });
  };
  add('2.74', { draw: (ctx, t) => { stepAt(ctx, t); }, fast: () => [[ST.used + .3, DOWN[1] + .04]] });
  add('2.75', { draw: (ctx, t) => { tinAt(ctx, t); } });
  // 2.73 → 2.74: the box is lifted over our heads; it gets as big as a house, because we have become as small as a ladybird, and under it stands a cliff
  shots[shots.length - 3].out = carry(.56, 1.10, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const z = 1 + 3.2 * q4(lin(0, .86, u)) ** .8, cy = 570 + 150 * s2(lin(0, .40, u)) - 2300 * s2(lin(.24, 1, u)) ** 1.5, edge = cy + 282 * z;
    if (u > .48 && edge < H + 40) { ctx.save(); ctx.translate(0, .16 * Math.max(0, edge)); dB(ctx); ctx.restore(); form(ctx, [[-60, edge - 40], [W + 60, edge - 40], [W + 60, edge + 330], [-60, edge + 330]], null, sh(0, edge, 0, edge + 330, '#1d1040', .42 * lin(-60, 300, edge))); }
    if (edge > -40) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, W + 160, u > .48 ? edge + 80 : H + 160); ctx.clip(); scaled(ctx, 960, cy, z, (c) => { c.translate(-960, -570); dA(c); }); const shade = .44 * s2(lin(.10, .42, u)); if (shade > 0) { ctx.fillStyle = rgba('#8a5434', shade); ctx.fillRect(-80, -80, W + 160, edge + 80); } ctx.restore(); }
  });
  // 2.74 → 2.75: the camera goes over the step and looks down: on the boards behind it lies the tin
  shots[shots.length - 2].out = carry(.44, 1.02, (ctx, u, dA, dB, t) => { if (u >= 1) return dB(ctx); stepAt(ctx, t, { tilt: q4(u), floor: (v) => tinAt(v, t, { hand: s2(lin(.2, .85, u)) }) }); });
  // 2.68 → 2.69: the sheet under the roofer's hand comes up to us and is the page of the story
  shots[shots.length - 6].out = carry(.52, 1.08, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const e = q4(u), z = 9.5 ** e, a = [752, 806], to = [960, 540], p = [mix(a[0], to[0], s2(e)), mix(a[1], to[1], s2(e))]; scaled(ctx, p[0], p[1], z, (c) => { c.translate(-a[0], -a[1]); dA(c); }); const f = s2(lin(.06, .20, e)); if (f > 0) { const full = s2(lin(.30, .98, e)), far = [[-90, -90], [W + 90, -90], [W + 90, H + 90], [-90, H + 90]], q = [[644, 782], [836, 778], [868, 830], [628, 834]].map(([x, y], i) => [mix(p[0] + (x - a[0]) * z, far[i][0], full), mix(p[1] + (y - a[1]) * z, far[i][1], full)]); ctx.save(); ctx.beginPath(); trace(ctx, q); ctx.clip(); ctx.globalAlpha *= f; scaled(ctx, p[0], p[1], mix(.34, 1, clamp((q[1][0] - q[0][0] - 190) / 1500)), (c) => { c.translate(-to[0], -to[1]); dB(c); }); ctx.restore(); }
  });
  // ═════ 2.77 – 2.79 · the lecture hall: back from the screen, out through the door, over the heads to the screen again ═════
  const A7 = { sam: w('2.77', 'Sam'), alt: w('2.77', 'Altman'), ai: w('2.77', 'OpenAI'), gpt: w('2.77', 'ChatGPT') }, clicks = [w('2.78', 'beginner') + .12, w('2.78', 'customer') + .1, w('2.78', 'him') + .1], C1 = T.clip('C1'), CLIP = clipShots(T)[0];
  const FULLSCR = { x: 0, h: 5.506, d: 7.431, yh: 540 }, BACK = { x: .1, h: 6.86, d: 24, yh: 268 }, ENTRY = { x: -.25, h: 7.62, d: 34, yh: 515 }, NEAR = { x: 0, h: 5.62, d: 13.9, yh: 446 }, dive = [R['2.79'] - .50, C1.start - .62], pass = dive[0] + .99;
  // on the way out the camera goes over the heads and past the counter at the entrance and comes down behind them, on the way in it slips between two people
  const OUT = [R['2.78'] - .86, R['2.78'] + .50], soft = (u) => mix(q4(u), s2(u), .55), over = (t) => .95 * s2(lin(OUT[0] + .25, OUT[0] + .80, t)) * (1 - s2(lin(OUT[0] + .86, OUT[1] + .12, t)));
  const hallCam = (t) => { const c = ride(t, [[R['2.77'] + .52, BACK], [OUT[0], { ...BACK, d: 23.5 }, s2], [OUT[1], ENTRY, soft], [dive[0], { ...ENTRY, d: 33.7 }, s2], [dive[1], NEAR, soft]]); return { ...c, h: c.h + over(t), x: kf(t, [[OUT[0], BACK.x], [OUT[0] + .80, -.75, s2], [OUT[1] + .10, -.29, s2], [dive[0] - .2, -.25, s2], [pass, .03, s2], [dive[1], 0, s2]]) }; };
  const slide = (c, t) => { form(c, [[0, 0], [W, 0], [W, H], [0, H]], '#efe6d2', sh(0, H, 0, 300, '#c4b4c8', .6), sh(0, 0, 900, 500, '#fffdf2', .8)); const one = (s, x, y, o, at0) => { const u = xo(lin(at0 - .06, at0 + .36, t)); if (u <= 0) return; c.save(); c.beginPath(); c.rect(0, y - o.size * .9, W, o.size * 1.15); c.clip(); type(c, s, x, y + o.size * (1 - u), o); c.restore(); }; one('SAM', 170, 470, { size: 360, color: '#1b2350' }, A7.sam); one('ALTMAN', 760, 470, { size: 360, color: '#1b2350' }, A7.alt); one('CEO, OpenAI', 184, 690, { size: 128, font: 'inter', weight: 600, color: '#a8661c' }, A7.ai - .08); one('the company behind ChatGPT', 186, 860, { size: 84, font: 'inter', weight: 500, color: '#2a3270' }, A7.gpt - .5); };
  const onScreen = (c, t) => { const u = q4(lin(dive[0] + .75, dive[0] + 1.75, t)); if (u < 1) slide(c, t); if (u > 0) { c.save(); c.beginPath(); c.rect(0, H * (1 - u), W, H * u); c.clip(); CLIP.draw(c, C1.start - .01); c.restore(); if (u < 1) form(c, [[0, H * (1 - u) - 10], [W, H * (1 - u) - 10], [W, H * (1 - u) + 6], [0, H * (1 - u) + 6]], '#ffd98a'); } };
  const QUEUE = [['grandma', 1.62], ['plumber', 1.76], ['you', 1.75], ['student', 1.66], ['baker', 1.68], ['roofer', 1.78]], THROUGH = [...clicks, clicks[2] + 1.02, clicks[2] + 2.04, clicks[2] + 3.06], PACE = 1.36, LONG = 1.25, HX = .55, PZ = -30;      // when each of them is at the bars, how fast they walk, how long their steps are
  const entry = (ctx, S, t) => {
    const D = PZ + S.d; if (D < .55) return; const F = stage({ x: hallCam(t).x, h: S.h - B.HALL.floor, d: S.d, yh: S.yh, f: B.HALL.f }), hub = S.pt(HX, B.HALL.floor + .98, PZ + .4), k = S.k(PZ + .4), turn = THROUGH.reduce((q, c) => q + s2(lin(c - .51, c + .51, t)), 0), o = { turn, plus: (i) => lin(clicks[i] - .02, clicks[i] + .36, t) };
    const folk = QUEUE.map(([who, h], i) => { const X = HX + .02 + PACE * (t - THROUGH[i]); return { X, x: S.X(X, PZ), y: S.Y(B.HALL.floor, PZ), h: h * S.k(PZ), o: { ...WHO[who], arms: 'down', ph: (X - HX) / (STRIDE * LONG * h) + i * .37, amp: LONG, t } }; }).filter((q) => q.x > -1500 && q.x < W + 700);
    for (const q of folk) castShadow(ctx, F, q.X, PZ, { a: .55, col: '#5a2f52', tip: [q.x + 1.15 * q.h, q.y - .42 * q.h], fig: (c) => personS(c, 0, 0, 1000, { ...q.o, look: flatLook('#5a2f52') }) });
    B.turnstile(ctx, ...hub, k, o); for (const q of folk) personS(ctx, q.x, q.y, q.h, { ...q.o, l: 1, r: .25 }); B.turnstile(ctx, ...hub, k, { ...o, part: 1 });
  };
  const inHall = (ctx, t, o = {}) => { const film = s2(lin(dive[0] + .9, dive[0] + 1.7, t)), d = hallCam(t).d; B.hall(ctx, t, { cam: hallCam(t), screen: (c) => onScreen(c, t), light: mixHex('#dfe8ff', '#ffd9a8', film), spots: 1 - s2(lin(dive[0] + .62, dive[0] + 1.25, t)), veil: .55 * s2(lin(28, 33, d)), entry: (c, S) => entry(c, S, t), ...o }); };
  const NEARRECT = B.screenRect(B.hallStage(NEAR)), warm = { prepare: (t) => CLIP.prepare(Math.max(C1.start, Math.min(t, C1.end))) };
  add('2.77', { ...warm, draw: (ctx, t) => { inHall(ctx, t); }, fast: () => [[OUT[0] + .2, OUT[1]]], out: { k: 'fn', lead: .3, dur: .5, fn: (ctx, u, dA, dB, t) => { inHall(ctx, t); } } });
  add('2.78', { ...warm, draw: (ctx, t) => { inHall(ctx, t); }, out: { k: 'fn', lead: .3, dur: .5, fn: (ctx, u, dA, dB, t) => { inHall(ctx, t); } } });
  add('2.79', { ...warm, draw: (ctx, t) => { inHall(ctx, t); }, fast: () => [[dive[0] + .4, dive[1] - .8]], out: openInto(NEARRECT) });
  // 2.75 → 2.77: what we saw is the picture on the big screen of the hall
  shots[shots.length - 4].out = carry(.50, 1.02, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const e = q4(u), up = q4(lin(.30, .95, u)); B.hall(ctx, t, { cam: dolly(FULLSCR, BACK, e), spots: s2(lin(.12, .7, u)), screen: (c) => { if (up < 1) dA(c); if (up > 0) { c.save(); c.beginPath(); c.rect(0, H * (1 - up), W, H * up); c.clip(); slide(c, t); c.restore(); } } });
  });
  // ═════ 2.80 · the clip is the picture on a calendar page that stands on a plate; it tears off, and the belt starts to run ═════
  const Q = { tear: w('2.80', 'Tuesday'), go: w('2.80', 'Tuesday') + .16, look: w('2.80', 'looking') - .06, x: 806, v: 488 };
  const ran = (t) => { const q = t - Q.go; return q <= 0 ? 0 : q < .6 ? Q.v * q * q / 1.2 : Q.v * (q - .3); };
  const lastFrame = (c) => { form(c, [[0, 0], [440, 0], [440, 405], [0, 405]], P.paper, sh(440, 405, 140, 160, '#b9a88e', .8)); type(c, 'MONDAY', 220, 372, { size: 104, color: '#1b2350', align: 'center' }); scaled(c, 20, 40, 400 / W, (k) => CLIP.draw(k, C1.end)); };
  const bar = (ctx, t) => {
    const s = ran(t), q = t - Q.look, inn = c3o(lin(Q.look - .72, Q.look, t)), held = q > 0 ? { x: Q.x + 3 * B.BELT.gap - ran(Q.look) - Q.v * .17 * (1 - Math.exp(-q / .17)), up: s2(lin(.05, .60, q)) } : null;
    B.sushiBar(ctx, t, { shift: s, x0: Q.x, on: (c, x, i) => { if (((i % 3) + 3) % 3 || (i === 3 && inn > 0)) return; const first = i === 0, u = lin(Q.tear, Q.tear + .85, t); B.deskLeaf(c, x, B.BELT.y, { page: first && u < 1 ? lastFrame : null, u: first ? u : 0, glow: first ? s2(lin(Q.tear + .1, Q.tear + .5, t)) : 1 }); } });
    if (inn <= 0) return; const lx = held ? held.x : Q.x + 3 * B.BELT.gap - s, up = held ? held.up : 0, z = 1 + .12 * up, X = lx + 40 * up, Y = B.BELT.y - 104 * up, off = 1 - inn; scaled(ctx, X, Y, z, (c) => { const at0 = [178, -128], leaf0 = (v) => B.deskLeaf(v, 0, 0, { glow: 1 + .5 * up, shadow: 1 - lin(0, .25, up) }); grip(c, at0[0] + 560 * off, at0[1] + 800 * off, 1.32, { thumb: 1 - s2(lin(Q.look - .14, Q.look + .02, t)), hold: (v) => scaled(v, -(at0[0] + 560 * off) / 1.32, -(at0[1] + 800 * off) / 1.32, 1 / 1.32, leaf0) }); }, -.045 * up);
  };
  setClipOut(B.leafPic(Q.x)); add('2.80', { pre: R['2.80'] - C1.end - .02, prepare: (t) => CLIP.prepare(Math.min(t, C1.end)), draw: bar });      // the picture shrinks as soon as he has finished
  // ═════ 2.81 + 2.82 · the fruit hangs just right for the hand, then the branch is gone ═════
  const F8 = { hand: R['2.81'] + .10, touch: w('2.81', 'easy'), grab: w('2.82', 'And'), snap: w('2.82', 'is') - .02 };
  add('2.81', { draw: (ctx, t) => {
    const q = t - F8.snap, up = q < 0 ? -.03 * s2(lin(F8.grab, F8.snap, t)) : q < .17 ? mix(-.03, 1.05, (q / .17) ** 1.7) : 1 + .10 * ring(q - .17, 3.2, 3.4), tip = tips(2), reach = c3o(lin(F8.hand, F8.touch, t)), shut = s2(lin(.05, .24, q)), s = .97, go = s2(lin(F8.grab, F8.snap, t)), nudge = 9 * s2(lin(F8.touch - .06, F8.touch + .10, t)) * (1 - .4 * s2(lin(F8.touch + .10, F8.touch + .6, t))) + 14 * go;
    B.orchard(ctx, t); const X = B.FRUIT.x + 10 - tip[0] * s, Y = B.FRUIT.y + B.FRUIT.r * .93 - nudge - tip[1] * s + 640 * (1 - reach) - 78 * go * (1 - shut) - 96 * shut + 14 * ring(q - .2, 4, 6);
    palm(ctx, X, Y, s, { spread: mix(mix(.75, 1.12, go), .8, shut), curl: [.15, .06, 0, .05, .12].map((v, i) => mix(mix(v, .22, go), [.75, .95, 1, .95, .9][i], shut)), rot: .03 * Math.sin(t * 1.1) }); B.branch(ctx, t, { up, nudge: q < 0 ? nudge : 0, sway: .05 * Math.sin(t * 1.6) * (1 - go) + .06 * ring(t - F8.touch, 1.6, 2.2) }); B.leafRain(ctx, q);
  }, fast: () => [[F8.snap - .05, F8.snap + .3]] });
  // 2.80 → 2.81: you lift the page, the look goes up with it, past the beam of the roof into the tree
  shots[shots.length - 2].out = carry(.44, 1.02, (ctx, u, dA, dB, t) => {
    if (u >= 1) return dB(ctx); const y = 1330 * q4(u); ctx.save(); ctx.translate(0, y); dA(ctx); form(ctx, [[-90, -300], [W + 90, -300], [W + 90, -56], [-90, -56]], '#4a2c40', sh(0, -300, 0, -180, '#e0a070', .8), sh(0, -56, 0, -120, '#1d1230', .8)); ctx.restore(); if (y > 240) { ctx.save(); ctx.beginPath(); ctx.rect(-90, -90, W + 180, y - 160); ctx.clip(); ctx.translate(0, y - 1330); dB(ctx); ctx.restore(); }
  });
  // ═════ 2.83 + 2.84 · the opening from the front: it comes down, and more and more people squeeze under it ═════
  const O8 = { an: w('2.83', 'an opening'), stay: w('2.83', 'stay'), open: w('2.83', 'open', 1), find: w('2.84', 'Others'), too: w('2.84', 'too') };
  const gapAt = (t) => kf(t, [[R['2.83'] - .4, 3.05], [O8.stay - .1, 2.72, s2], [O8.open + .10, 1.95, q4], [O8.find, 1.80, s2], [O8.too, 1.58, s2], [R['2.85'] - .10, 1.34, s2], [R['2.85'] + .22, 0, c3i]]);
  const FOLK = [['you', -1.6, -.4, O8.an + .10], ['plum', 5.0, 1.7, O8.stay + .2], ['student', -5.2, -2.4, O8.open + .3], ['slate', 4.4, 3.0, O8.find - .02], ['coder', -4.4, .4, O8.find + .24], ['grandma', 2.6, 1.3, O8.find + .42, 1.6], ['indigo', -5.6, -3.4, O8.find + .50], ['coderHood', 5.6, 2.3, O8.find + .64], ['student', 1.2, -.7, O8.find + .78, 1.66], ['plum', -3.4, -1.7, O8.find + .88], ['slate', 4.0, .7, O8.find + 1.0], ['indigo', 6.0, 3.6, O8.find + 1.08], ['coder', -5.4, -2.7, O8.find + 1.16], ['grandma', -1.6, -.1, O8.find + 1.26, 1.6], ['plum', 2.6, 1.7, O8.find + 1.34], ['coderHood', -4.6, -1.3, O8.find + 1.44], ['indigo', 3.4, 2.7, O8.find + 1.50], ['student', -2.4, -3.6, O8.find + 1.60, 1.66], ['slate', 1.7, .5, O8.find + 1.68], ['plum', -5.8, -3.0, O8.find + 1.86], ['indigo', 5.6, 3.2, O8.find + 1.96], ['grandma', -3.8, -2.0, O8.find + 2.06, 1.6], ['coder', 3.2, 1.6, O8.find + 2.14], ['student', 6.4, 4.0, O8.find + 2.30, 1.66], ['coderHood', -1.9, -.8, O8.find + 2.42], ['slate', -6.4, -3.8, O8.find + 2.6]].map(([who, X0, X, a, h]) => ({ who, X0, X, a, h }));
  const shut = (ctx, t) => { const q = lin(R['2.83'] - .4, R['2.85'], t); B.shutter(ctx, t, { cam: { h: 1.05, d: mix(12.8, 10.5, q ** 1.15), yh: mix(622, 632, q) }, gap: gapAt(t), gapAt, folk: FOLK }); };
  add('2.83', { draw: shut });
  shots[shots.length - 2].out = carry(.42, 1.0, (ctx, u, dA, dB) => { if (u >= 1) return dB(ctx); B.gust(ctx, q4(u) * .6 + u * .4, dA, dB); });
  // ═════ 2.85 + 2.86 · the engraving: the wheel of the last wagon turns faster and faster until it is a circle of light ═════
  const E8 = { nu: w('2.86', 'new'), sp: w('2.86', 'speed') }, wheel = (t) => { const a0 = R['2.85'] - .5, q = Math.max(0, t - E8.nu), v = .32 + 21 * lin(0, E8.sp + .3 - E8.nu, q) ** 2.2, step = .02; let a = .32 * (Math.min(t, E8.nu) - a0); for (let x = 0; x < q; x += step) a += Math.min(step, q - x) * (.32 + 21 * lin(0, E8.sp + .3 - E8.nu, x) ** 2.2); return { a: -a, w: v / 30 * .9 }; };
  const old = (ctx, t, o = {}) => { const k = wheel(t); B.engraving(ctx, t, { a: k.a, w: k.w, creep: 60 * s2(lin(R['2.85'], R['2.86'] + 2, t)), glow: s2(lin(E8.sp - .18, E8.sp + .62, t)), ...o }); };
  add('2.85', { draw: (ctx, t) => old(ctx, t), fast: () => [[E8.nu, E8.sp + .6]], out: carry(.48, 1.10, (ctx, u, dA, dB, t) => { if (u <= 0) return dA(ctx); dB(ctx); if (u < 1) old(ctx, t, { glow: 1, dx: 2160 * mix(q4(u), s2(u), .35) }); }) });
  shots[shots.length - 2].out = carry(.42, 1.0, (ctx, u, dA, dB) => { if (u >= 1) return dB(ctx); B.turnPage(ctx, mix(q4(u), s2(u), .4), dA, dB); });
  return shots;
};
