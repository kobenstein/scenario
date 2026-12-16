// Film 82 · c02 HOOK II (H.11–H.26).
// S5 'H.11' THE PAID FEW: the wide world of S4 (identical first frame), the camera leans into the city; gold threads run OUT of the machine to
//    a PLATFORMS tower (H.12) and to one author's window ($3,000 · PER BOOK, H.13); H.14 they pass you by: NOT YOU
//                                                                     carrier: IRIS out of your head on the rooftop →
// S6 'H.15' NOT FORGOTTEN: three rows PLATFORMS ✓ · AUTHORS ✓ · YOU (a dashed line with no end); H.16 the check: PAY TO empty: NO NAME ·
//    NO PROOF                                                          carrier: REVEAL from the check: the city opens around it →
// S7 'H.17' BILLIONS: the night city, every lit window a person; H.18 threads from all windows blend into one stream: NO RECORD; H.19 the
//    check searches over the roofs; H.20 it folds into a slice; H.21 three windows get checks: A FEW; H.22 the slice joins a ring of equal
//    slices over the city, a thread to every window: A SHARE FOR EVERYONE           carrier: IRIS out of the ring's hole →
// S8 'H.23' THE CORE (W, preview of the wow): the whole globe over the people; H.24 its segments draw, ONE lights, its thread runs down to you
//                                                                     carrier: PAN right to the machine →
// S9 'H.25' SAW IT CLEARLY: the machine's face, one gold office window; H.26 a gold slice slides out onto the table: ON THE TABLE
// Hand-over to c03 (1.01): PORTAL into the machine's round port.
import * as K from '../lib/f82_kit.mjs';
import { PORT, YOU_HEAD } from './c01.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL } = K;
const { lab, env, push, zoomAt, zr, head } = K;
const cp = (z, f, p) => [f[0] + (p[0] - f[0]) * z, f[1] + (p[1] - f[1]) * z];
const qb = (a, c, b, u) => { const q = 1 - u; return [q * q * a[0] + 2 * q * u * c[0] + u * u * b[0], q * q * a[1] + 2 * q * u * c[1] + u * u * b[1]]; };

// money drops travelling along a thread a → b (sag like thread())
function dropsOn(ctx, t, a, b, u, sag, n = 4, s = 5) {
  if (u <= 0) return; const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
  for (let i = 0; i < n; i++) { const ph = (t * .32 + i / n) % 1; if (ph > u) continue; const [x, y] = qb(a, c, b, ph); K.drop(ctx, x, y, s, Math.sin(Math.PI * ph)); }
}
// a tall platform tower (posts stacked in its windows); lit 0..1
function tower(ctx, t, x, y, w, h, lit) {
  ctx.fillStyle = K.mixHex(NIGHT.b, NIGHT.d, .4); ctx.fillRect(x - w / 2, y - h, w, h + 400);
  ctx.fillStyle = rgba(GOLD.lit, .35 * lit); ctx.fillRect(x - w / 2, y - h, w, 3);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const wx = x - w / 2 + 14 + i * (w - 28) / 3, wy = y - h + 26 + j * 46, ww = (w - 28) / 3 - 8;
    ctx.fillStyle = rgba(lit > 0 && (i + j) % 3 !== 1 ? GOLD.lit : '#f5dca0', lit > 0 && (i + j) % 3 !== 1 ? .35 + .55 * lit : .3); ctx.fillRect(wx, wy, ww, 26);
    ctx.fillStyle = rgba(NIGHT.a, .5); ctx.fillRect(wx + 4, wy + 6, ww * .6, 3); ctx.fillRect(wx + 4, wy + 13, ww * .4, 3); }
}

export default async function c02(Tm, R) {
  // ================================================================ S5 THE PAID FEW
  const F5 = [1150, 720], z5 = (t) => 1 + .1 * sineIO(span(t, R['H.11'] + .3, R['H.15'] + .4));
  const TOW = [1505, 1000, 150, 360], AUTH = [800, 812];
  const S5 = { id: 'H.11', out: { k: 'iris', lead: .5, dur: 1.2, c: (t) => [...cp(z5(t), F5, YOU_HEAD), 46] },
    draw(ctx, t, s) {
      const t12 = s.r('H.12'), t13 = s.r('H.13'), t14 = s.r('H.14'), z = z5(t);
      ctx.save(); zoomAt(ctx, z, ...F5);
      K.world(ctx, t, { globe: { mine: 0 }, you: { look: lerp(.85, .2, span(t, t14 - .2, t14 + .8)) } });
      tower(ctx, t, ...TOW, span(t, t12 + .5, t12 + 1.4));
      // the author's window with a book
      const ua = span(t, t13 + .3, t13 + 1.1); ctx.fillStyle = rgba(GOLD.lit, .3 + .65 * ua); ctx.fillRect(AUTH[0] - 22, AUTH[1] - 16, 44, 32); if (ua > 0) K.halo(ctx, AUTH[0], AUTH[1], 90, .5 * ua, GOLD.lit, GOLD.core);
      // threads OUT of the machine (from its face) to the receivers, money drops along them
      const src = [1745, 610], u1 = span(t, s.a + .5, s.a + 2.0), u2 = span(t, t12 + .2, t12 + 1.4), u3 = span(t, t13 + .1, t13 + 1.3);
      K.thread(ctx, src, [1240, 640], u1, { sag: -40, w: 2.4 }); dropsOn(ctx, t, src, [1240, 640], u1, -40);
      K.thread(ctx, src, [TOW[0], TOW[1] - TOW[3]], u2, { sag: -60, w: 2.4 }); dropsOn(ctx, t, src, [TOW[0], TOW[1] - TOW[3]], u2, -60);
      K.thread(ctx, src, AUTH, u3, { sag: -150, w: 2.4 }); dropsOn(ctx, t, src, AUTH, u3, -150);
      const hl = span(t, t14 - .1, t14 + .6); if (hl > 0) K.halo(ctx, YOU_HEAD[0], YOU_HEAD[1] + 40, 200, .35 * hl, AMBER.base, AMBER.lit);
      ctx.restore();
      const tp = cp(z, F5, [TOW[0], TOW[1] - TOW[3] - 50]);
      K.nameplate(ctx, 'PLATFORMS', tp[0], tp[1], env(t, t12 + .3, s.b + 1, .5), { size: 22 });
      const ap = cp(z, F5, [AUTH[0] - 40, AUTH[1] - 120]);
      K.bookC(ctx, t, ap[0] - 150, ap[1] + 20, 96 * span(t, t13, t13 + .5) + 1e-3, { a: env(t, t13, s.b + 1, .5) });
      head(ctx, [['$3,000', .6]], ap[0] + 30, ap[1] - 10, 66, env(t, t13 + .4, s.b + 1, .5), { align: 'left' });
      lab(ctx, 'PER BOOK', ap[0] + 34, ap[1] + 30, env(t, t13 + .7, s.b + 1, .5), { size: 22, align: 'left' });
      lab(ctx, 'NOT YOU', ...cp(z, F5, [YOU_HEAD[0], YOU_HEAD[1] - 90]), env(t, t14 + .1, s.b + 1, .4), { size: 30, col: P.cream });
    } };

  // ================================================================ S6 NOT FORGOTTEN · THE EMPTY CHECK
  const CK = [960, 650, 600];
  const S6 = { id: 'H.15', out: { k: 'fn', lead: .45, dur: 1.3, fn: K.revealFn([CK[0] - CK[2] / 2, CK[1] - CK[2] * .22, CK[2], CK[2] * .44]) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 420, 900, .3], stars: 40 });
      const t16 = s.r('H.16'), up = sineIO(span(t, t16 - .3, t16 + .6)), z = push(t, s, .04);
      ctx.save(); zoomAt(ctx, z, 960, 500); ctx.translate(0, -70 * up);
      const rows = [['PLATFORMS', 1], ['AUTHORS', 1], ['YOU', 0]], y0 = 250;
      rows.forEach(([name, paid], i) => {
        const y = y0 + i * 110, u = span(t, s.a + .15 + i * .35, s.a + .8 + i * .35);
        K.caps(ctx, name, 640, y + 10, u, { size: 34, col: paid ? GOLD.lit : P.coat, align: 'right', spacing: .2 });
        if (paid) { K.thread(ctx, [680, y], [1180, y], span(t, s.a + .4 + i * .35, s.a + 1.2 + i * .35), { sag: 0, w: 2.6 }); K.uiCheck?.(ctx, 1230, y, 40, GOLD.lit, span(t, s.a + 1 + i * .35, s.a + 1.5 + i * .35)); }
        else { const d = span(t, s.a + 1.0, s.a + 2.4); ctx.save(); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3; ctx.setLineDash([12, 12]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.moveTo(680, y); ctx.lineTo(680 + 560 * sineIO(d), y); ctx.stroke(); ctx.restore();
          const g = ctx.createLinearGradient(0, 0, 1, 0); void g; ctx.fillStyle = K.lin(ctx, 1000, 0, 1260, 0, [[0, rgba(P.night0, 0)], [1, rgba(P.night0, 1)]]); ctx.fillRect(1000, y - 20, 300, 40); }
      });
      ctx.restore();
      K.check(ctx, t, { x: CK[0], y: CK[1], w: CK[2], u: span(t, t16 - .1, t16 + .7), payee: '', rot: -.02 });
      lab(ctx, 'NO NAME', 470, 640, env(t, t16 + .9, s.b + 1, .4), { size: 30, col: P.cream });
      lab(ctx, 'NO PROOF', 1450, 640, env(t, t16 + 1.3, s.b + 1, .4), { size: 30, col: P.cream });
    } };

  // ================================================================ S7 BILLIONS · NO RECORD · A SHARE FOR EVERYONE
  const RG = { x: 960, y: 250, R: 210, r0: 88, squash: .46 };
  const S7 = { id: 'H.17', out: { k: 'iris', lead: .5, dur: 1.3, c: [RG.x, RG.y, 40] },
    draw(ctx, t, s) {
      const t18 = s.r('H.18'), t19 = s.r('H.19'), t20 = s.r('H.20'), t21 = s.r('H.21'), t22 = s.r('H.22');
      const z = lerp(1.16, 1, sineIO(span(t, s.a - .3, s.a + 3.5)));
      ctx.save(); zoomAt(ctx, z, 960, 600);
      K.sky(ctx, t, { hor: 640, stars: 90 });
      const win = K.city(ctx, t, { y: 1110, lit: lerp(.25, .8, span(t, s.a, s.a + 2.4)), seed: 44, depth: 1.25 });
      K.hull(ctx, t, { x: 1760, y: 300, r: 110, glow: .8, feed: .7 });
      // H.18 threads from many windows converge into one stream to the port
      const nr = span(t, t18, t18 + 1.6) * (1 - span(t, t21 - .5, t21 + .2)), pick = win.filter((_, i) => i % 7 === 0).slice(0, 34);
      if (nr > 0) pick.forEach((w, i) => K.thread(ctx, [w[0], w[1]], [1720, 300], span(nr, i / 60, i / 60 + .5), { sag: -120 - (i % 5) * 30, w: 1.4, a: .55, col: GOLD.lit }));
      // H.21 three windows get checks
      const few = [win[11], win[52], win[95]].filter(Boolean), fu = env(t, t21 + .1, t22 + .6, .5);
      few.forEach((w, i) => { if (fu > 0) { K.halo(ctx, w[0], w[1], 70, .6 * fu, GOLD.lit, GOLD.core); K.check(ctx, t, { x: w[0], y: w[1] - 90 - 10 * Math.sin(t + i), w: 170, u: span(t, t21 + .1 + i * .15, t21 + .8 + i * .15) * (1 - span(t, t22, t22 + .5)), payee: 'J. DOE', amount: '3,000', rot: -.05 + i * .04 }); } });
      // H.22 the ring of equal slices over the city, a thread to every window
      const ru = span(t, t22 - .1, t22 + 1.0), cen = K.ring(ctx, t, { ...RG, n: 12, u: ru, lit: 0, litU: span(t, t22 - .3, t22 + .3) });
      const tu = span(t, t22 + .6, t22 + 2.2);
      if (tu > 0) win.filter((_, i) => i % 5 === 0).slice(0, 60).forEach((w, i) => { const c = cen[i % 12]; if (c) K.thread(ctx, c, [w[0], w[1]], span(tu, (i % 20) / 40, (i % 20) / 40 + .5), { sag: 30, w: 1.2, a: .5 }); });
      ctx.restore();
      // the check: from S6's place up into the sky, it searches over the roofs (H.19), folds into a slice (H.20) and joins the ring (H.22)
      const up = sineIO(span(t, s.a + .2, s.a + 1.6)), sr = span(t, t19 - .2, t20), wv = sineIO(span(t, t19 - .4, t19 + .6));
      let cx = lerp(CK[0], 1480, up), cy = lerp(CK[1], 170, up), cw = lerp(CK[2], 230, up);
      if (wv > 0) { cx = lerp(cx, 760 + 380 * Math.sin(sr * 5.2), wv); cy = lerp(cy, 470 + 70 * Math.sin(sr * 8.3), wv); cw = lerp(cw, 300, wv); }
      const fo = span(t, t20 + .1, t20 + 1.0), fl = sineIO(span(t, t22 - .3, t22 + .7));
      if (fo > 0) { cx = lerp(cx, 960, sineIO(fo)); cy = lerp(cy, 470, sineIO(fo)); }
      if (fl > 0) { cx = lerp(cx, RG.x, fl); cy = lerp(cy, RG.y - RG.R * RG.squash * .7, fl); cw = lerp(cw, 120, fl); }
      if (wv > 0 && fo < 1) K.halo(ctx, cx, cy + 160, 220, .14 * wv * (1 - fo), STEEL.lit, STEEL.core);
      K.check(ctx, t, { x: cx, y: cy, w: cw, u: 1, a: 1 - span(t, t22 + .5, t22 + .9), payee: '', fold: fo, rot: -.02 + .08 * Math.sin(sr * 6) * (1 - fo) });
      head(ctx, 'BILLIONS', 960, 200, 120, env(t, s.a + .5, t18 + .6, .6));
      lab(ctx, 'NO RECORD', 960, 560, env(t, t18 + .5, t19 - .1, .4), { size: 32, col: P.cream });
      lab(ctx, 'A FEW', 960, 560, env(t, t21 + .4, t22 + .2, .4), { size: 32, col: P.cream });
      lab(ctx, 'A SHARE FOR EVERYONE', 960, 470, env(t, t22 + .7, s.b - .2, .5), { size: 34, col: GOLD.lit });
    } };

  // ================================================================ S8 THE CORE (preview of the wow)
  const G8 = { x: 960, y: 420, r: 300 };
  const S8 = { id: 'H.23', out: { k: 'fn', lead: .55, dur: 1.4, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t24 = s.r('H.24'), z = push(t, s, .05, 1.0), spin = .2 + t * .05, n = 12, li = K.facingSeg(spin + .55, n);
      ctx.save(); zoomAt(ctx, z, 960, 500);
      K.sky(ctx, t, { hor: 820, stars: 80 });
      K.city(ctx, t, { y: 1120, lit: .45, seed: 17, depth: .8, a: .8 });
      const pe = K.crowd(ctx, t, { x0: -60, x1: W + 60, yN: 1000, yF: 860, rows: 4, per: 30, h: 96, seed: 7, lit: (i, px) => .55 * span(t, s.a + .4 + Math.abs(px - 960) / 900, s.a + 1.4 + Math.abs(px - 960) / 900), skip: (i, px, py) => Math.abs(px - 1210) < 60 && py > 930 });
      void pe;
      K.globe(ctx, t, { ...G8, spin, bite: 0, seg: span(t, t24 - .2, t24 + 1.0), n, lit: li, litU: span(t, t24 + .7, t24 + 1.5) });
      const yh = 900; K.du(ctx, 1210, yh, 118, { pose: 'look', look: .8, hood: false, light: 1, back: .6 });
      // the lit segment's light runs down to you
      const L = K.luneScreen(li, n, { ...G8, spin, tilt: .32 }), low = L.reduce((m, p) => (p[2] > 0 && p[1] > m[1] ? p : m), [G8.x, G8.y, 0]);
      K.thread(ctx, [low[0], low[1]], [1210, yh - 118], span(t, t24 + 1.2, t24 + 2.4), { sag: 40, w: 3 });
      ctx.restore();
      lab(ctx, 'ALL OF US', 960, 800, env(t, s.a + .8, t24, .5), { size: 30, col: P.cream });
      lab(ctx, 'A PIECE FOR EACH', 960, 800, env(t, t24 + 1.0, s.b - .2, .5), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ S9 SAW IT CLEARLY · ON THE TABLE
  const HB = { x: 560, y: 450, r: 240 };
  const zc9 = (t) => { const a = R['H.25'], b = R['H.26']; return 1 + .32 * sineIO(span(t, a + .3, a + 3.2)) * (1 - sineIO(span(t, b - .2, b + 1.4))); };
  const WIN9 = [1232, 422];
  const S9 = { id: 'H.25', out: { k: 'portal', lead: .55, dur: 1.4, win: (t) => zr([HB.x - 76, HB.y - 43, 152, 86], zc9(t), ...WIN9) },
    draw(ctx, t, s) {
      const t26 = s.r('H.26'), z = zc9(t);
      ctx.save(); zoomAt(ctx, z, ...WIN9);
      K.sky(ctx, t, { hor: 900, stars: 70 });
      K.city(ctx, t, { y: 1150, lit: .4, seed: 5, depth: .7, a: .7 });
      // the table: a dark plane in front of the machine
      const pu = span(t, t26 - .4, t26 + .6); K.plane(ctx, t, { y0: 690, y1: 1080, w0: 1500, w1: 2800, cx: 1100, a: pu });
      const hr = K.hull(ctx, t, { ...HB, win: span(t, s.a, s.a + 1.2), litWin: 16, glow: .7, feed: .5 });
      const wv = hr.win || WIN9;
      if (wv) { const g = env(t, s.a + 1.0, s.b + 2, .8); K.halo(ctx, wv[0], wv[1], 160, .5 * g, GOLD.lit, GOLD.core); }
      // H.26 a gold slice slides out of the window onto the table
      const sl = span(t, t26 + .2, t26 + 2.2), e = quartIO(sl);
      if (sl > 0) { const x = lerp(wv[0], 1180, e), y = lerp(wv[1], 770, e), sc = lerp(.15, 1, e); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc * lerp(1, .55, e));
        const pts = K.wedge(0, 10, { x: 0, y: 150, R: 260, r0: 90, rot: -Math.PI / 2 - Math.PI / 10, gap: 0 }); ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
        ctx.fillStyle = K.rad(ctx, 0, 0, 220, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fill(); ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); K.halo(ctx, x, y, 200 * sc, .4 * sl, GOLD.lit, GOLD.core); }
      ctx.restore();
      lab(ctx, 'SAW IT CLEARLY', 1232, 250, env(t, s.w('saw it', 0, s.a + 2) - .1, t26 - .3, .5), { size: 32, col: P.cream });
      K.nameplate(ctx, 'COMPANIES', 1500, 200, env(t, t26 + .2, s.b + 1, .5), { size: 22 });
      lab(ctx, 'ON THE TABLE', 1180, 640, env(t, t26 + 1.6, s.b + 1, .5), { size: 32, col: GOLD.lit });
    } };

  return [S5, S6, S7, S8, S9];
}
