// scenes/sS.mjs · film 113 · the ending, S.01 to S.50 and the end card (15:56 to 18:30). Places and things: lib/sS_parts.mjs; here only what happens when.
import {
  W, H,                                                     // size of the picture
  at, bk, c3i, c3o, clamp, glide, lin, mix, ring, s2, xo,   // time
  circlePts, form, rgba, scaled, trace, type,               // shapes and words
} from '../lib/kit.mjs';
import { WHO } from '../lib/props.mjs';
import { note } from '../lib/s2a_parts.mjs';
import { harbour, rowboat } from '../lib/sH_parts.mjs';
import * as B from '../lib/sS_parts.mjs';

export default (T, R) => {
  const shots = [], add = (id, o) => shots.push({ id, ...o }), s5 = (u) => u * u * u * (u * (6 * u - 15) + 10);      // s5 = a tracking camera: starts and stops softly, never whips
  // start and end of a spoken word: w('S.01', 'stairs'); k = how the word begins, n = which one of several
  const hit = (id, k, n = 0) => { const q = T.row(id).filter((v) => v.k.startsWith(k))[n]; if (!q) throw new Error(`${id}: no word "${k}"`); return q; }, w = (id, k, n) => hit(id, k, n).s;

  // a carrier takes a thing out of picture A: while `without` draws A, that thing is left out
  const bare = { on: 0 }, without = (d, v = 1) => (c) => { bare.on = v; d(c); bare.on = 0; };

  // ── S.01 – S.04 one flight: up the front of your house, through the window, over the desk ──
  const a1 = R['S.01'], a2 = R['S.02'], a3 = R['S.03'], a4 = R['S.04'], a5 = R['S.05'];
  const fly = (t) => { const g = (...k) => glide(t, k); return B.cam3({
    at: [g([a1 + .1, 7.0], [a1 + 2.0, 5.7], [a2, 5.42], [a2 + 1.2, 5.55], [a3 - .1, 5.42], [a3 + .4, 5.36]), g([a1 + .1, 3.55], [a1 + 1.1, 4.4], [a1 + 2.2, 5.30], [a2, 5.42], [a2 + 1.2, 5.62], [a3 - .1, 5.30], [a3 + .4, 5.08]), g([a2 + 1.2, 0], [a3 + .4, 1.35])],
    d: g([a1 + .1, 8.4], [a1 + 2.2, 5.5], [a2 + .1, 5.0], [a2 + .8, 2.9], [a2 + 1.25, 2.62], [a3 + .4, 1.32], [a4 - .4, 1.22]), pitch: g([a1 + .1, -.34], [a1 + 1.1, -.24], [a1 + 2.2, -.02], [a2, 0], [a2 + 1.25, 0], [a3 + .4, .34], [a4 - .4, .38]), yaw: g([a1 + .1, -.10], [a1 + 2.2, 0]) }); };
  const over = (t) => B.cam3({ at: glide(t, [[a4 - .45, [B.BOX[0], 5.08, 1.35]], [a4 + .7, [B.BOX[0], B.DESK, .96]], [a5, [B.BOX[0] - .05, B.DESK, .94]]]), d: glide(t, [[a4 - .45, 1.22], [a4 + .15, 1.55], [a4 + .8, 1.66], [a5, 1.54]]), pitch: glide(t, [[a4 - .45, .38], [a4 + .75, 1.5706], [a5, 1.5706]]) });
  const tearAt = w('S.02', 'tues') - .06;
  const up = (ctx, t) => { const C = t < a4 - .45 ? fly(t) : over(t), got = a3 + .28, thru = a3 + 1.36, z = glide(t, [[a3 - .3, 1.92], [got, 1.80], [thru, 1.24], [thru + .3, .92], [a4 + .3, .56], [a4 + .8, .44]]), fall = lin(thru - .02, thru + .24, t), push = s2(lin(a4 + 1.12, a4 + 1.72, t)), stairs = [a1 + .35, w('S.01', 'stairs') + .1, w('S.01', 'the', 1) - .1], tear = lin(tearAt, tearAt + 1.15, t);
    B.climb(ctx, C, t, { sun: glide(t, [[a1 - 1, 5.35], [a1 + 2.4, 4.35], [a3, 4.1]]), stair: (i) => at(t, stairs[i], .22, s2), walk: lin(w('S.01', 'stairs') + .15, w('S.01', 'off') + .25, t), lamp: .25 + .75 * at(t, w('S.01', 'off') + .02, .3, s2), glow: .35 + .65 * at(t, w('S.01', 'off'), .5, s2), tear, gust: Math.sin(Math.PI * lin(tearAt - .35, tearAt + 1.1, t)),
      neat: (i) => bk(lin(got + .06 + i * .118, got + .34 + i * .118, t), 1.2), gem: t > a3 - .3 && [B.BOX[0] + .06 * Math.sin((z - 1.2) * 5) + .62 * s2(lin(thru + .2, a4 + .5, t)), glide(t, [[a3 - .3, 5.02], [got, 5.40], [thru, 5.38]]) - .50 * fall * fall + .10 * Math.sin(Math.PI * lin(thru + .24, thru + .52, t)) * (t > thru + .24), z, .082],
      cards: t > a4 - .3 && ((c, C) => B.dayCards(c, C, t, { land: (i) => lin(a4 - .22 + i * .15, a4 + .42 + i * .15, t), push })),
      hand: t > a4 + .5 && ((c, C) => { const p = C.pt([B.cardAt(0, push)[0], B.DESK, B.cardAt(0, push)[2] - .10]), e = xo(lin(a4 + .62, a4 + 1.16, t)); B.pointer(c, p[0] + 60 * (1 - e), p[1] + 700 * (1 - e) - 10 * Math.sin(Math.PI * lin(a4 + 1.02, a4 + 1.14, t)), .86, { rot: .10 + .05 * push }); }) }); };
  add('S.01', { pre: 1.2, draw(ctx, t, s) { up(ctx, t); note(ctx, 250, 132, 'SCENARIO', { u: xo(lin(w('S.01', 'above'), w('S.01', 'above') + .4, t)) * (1 - s2(lin(s.b - .75, s.b - .2, t))) }); } });
  add('S.03', { draw: up });
  add('S.04', { draw: up });      // hard cut into the advertising break

  // ── S.05 + S.06 the telephone; the camera follows the receiver up until both of you are in the picture, a street hangs on the cord between ──
  const a6 = R['S.06'], a7 = R['S.07'], grab = a6 + .06, call5 = w('S.06', 'and');
  add('S.05', { draw(ctx, t) { const lift = lin(grab + .06, grab + 1.18, t), [z, x, y] = glide(t, [[a5 - .1, [3.75, 596, 1604]], [grab + .1, [3.55, 600, 1596]], [grab + .55, [2.2, 700, 1190]], [grab + 1.12, [1.03, 950, 556]], [a7 + .5, [1, 960, 540]]]);
    scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-x, -y); B.phoneCall(c, t, { ray: lin(w('S.05', 'simplest') + .35, w('S.05', 'is') + .1, t), hand: lin(grab - .42, grab + .02, t), lift, call: lin(call5 + .1, w('S.06', 'baker') + .1, t), her: s2(lin(w('S.06', 'baker') - .1, w('S.06', 'baker') + .42, t)) }); }); },
    // the ice grows over this picture: we have been looking through a windscreen, the car closes in around it
    out: { k: 'fn', lead: .62, dur: 1.15, fn: (ctx, u, dA, dB, t) => B.car(ctx, t, { behind: dA, cold: lin(.04, .92, u), close: s2(lin(.12, 1, u)) }) } });
  // ── S.07 to S.09 · her car on a winter morning. The mirror shows last year in full, the glass ahead is frozen: she rubs a peephole, then one stroke clears it ──
  const [a8, a9, a10, a11] = [8, 9, 10, 11].map((n) => R[`S.${String(n).padStart(2, '0')}`]), street = { f: 1180, cy: 566, pitch: .012, d: 9.4, at: [0, 1.75, 8] }, ahead = B.cam3(street);
  const winter = (c, t) => { B.avenueSky(c, ahead, t); B.avenueGround(c, ahead, t); B.band(c, ahead, t, { e: 0 }); B.avenue(c, ahead, t); };
  add('S.07', {
    draw(ctx, t) {
      const rub0 = a8 + .05, rub1 = rub0 + .95, looking = t > rub0;      // before the first rub there is nothing behind the ice, and her hand is still on its way up
      B.car(ctx, t, {
        behind: (c) => { if (looking) winter(c, t); }, rub: lin(rub0, rub1, t), away: looking ? lin(rub1, rub1 + .4, t) : lin(rub0, rub0 - .42, t),
        wipe: s2(lin(a9 - .10, a9 + .40, t)), melt: lin(a9 + .28, a9 + .9, t), sun: s2(lin(a9 + .02, a9 + .62, t)),
      });
    },
    // out through the glass and down onto the road: the houses sink away and the dashes of the middle line grow into the weeks of a year
    out: { k: 'fn', lead: .54, dur: 1.14, fn(ctx, u, mine, next, t) {
      if (u <= 0 || u >= 1) return (u <= 0 ? mine : next)(ctx);
      const dive = s2(u), sinking = s2(lin(0, .75, u)), C = B.cam3(B.camMix(street, weeksFrom(t), dive));
      const land = (c) => {
        B.avenueSky(c, C, t); B.avenueGround(c, C, t, { grass: dive }); B.hills(c, C, dive); B.furrows(c, C, t, s2(lin(.4, 1, u))); B.band(c, C, t, { up: standing(t), e: dive });
        c.save(); c.globalAlpha *= s2(lin(.98, .62, sinking)); B.avenue(c, C, t, { high: 1 - sinking }); c.restore();
      };
      B.car(ctx, t, { behind: land, cold: 0, sun: s2(lin(.95, .3, u)), close: s2(lin(.6, 0, u)) });
    } },
  });

  // ── S.10 · one page a week: fifty-two of them lie along the road to the horizon and stand up, the first alone, then faster and faster ──
  const firstPage = w('S.10', 'one') - .10, weeksFrom = (t) => { const x = glide(t, [[a10 - .5, -1.15], [a11 + .5, -.72]]), z = glide(t, [[a10 - .5, 7.6], [a10 + 1.2, 8.0], [a11 + .5, 8.7]]); return { f: 1420, cy: 560, pitch: .20, d: 9.4, at: [x, .95, z] }; };
  const standing = (t) => (week) => { const [begin, lasts] = week === 0 ? [firstPage, .46] : [firstPage + 1.32 - .98 * Math.exp((1 - week) / 9), .40]; return bk(lin(begin, begin + lasts, t), 1.2); };
  add('S.10', {
    draw(ctx, t) { const C = B.cam3(weeksFrom(t)); for (const [paint, ...more] of [[B.avenueSky, t], [B.avenueGround, t, { grass: 1 }], [B.hills], [B.furrows, t], [B.band, t, { up: standing(t), e: 1 }]]) paint(ctx, C, ...more); },
    // week one comes towards us and settles on her table
    out: { k: 'fn', lead: .46, dur: .92, fn(ctx, u, mine, next, t) { const sheet = [[-.5, 0], [.5, 0], [.5, 1.36], [-.5, 1.36]].map(([x, z]) => [x, .004, z]); B.handover(ctx, u, mine, next, { start: .42, lift: 150, qa: B.weekAt(B.cam3(weeksFrom(t)), 0).box, qb: B.cam3(TABLE(t)).poly(sheet) }); } },
  });

  // ── S.11 – S.15 the page on her table: what came in, what went out, what is due. She asks one thing ──
  const a12 = R['S.12'], a13 = R['S.13'], a14 = R['S.14'], a15 = R['S.15'], a16 = R['S.16'], inn = w('S.11', 'in'), outw = w('S.12', 'out'), duew = w('S.13', 'due'), tap = w('S.14', 'thing') - .02;
  const TABLE = (t) => { const [x, z, d, pitch, yaw] = glide(t, [[a11 - .4, [0, .80, 1.62, 1.16, .10]], [a12, [.02, .74, 1.60, 1.10, .06]], [a13 + .3, [.06, .56, 1.42, 1.02, 0]], [a14 + .7, [.16, .52, 1.52, .92, -.05]], [a15 - .2, [.34, .50, 1.50, .92, -.06]], [a15 + .42, [1.50, .56, 1.50, 1.16, 0]], [a16 + .5, [1.60, .58, 1.40, 1.24, 0]]]); return { at: [x, 0, z], d, pitch, yaw, f: 1500 }; };
  add('S.11', { draw(ctx, t) { const C = B.cam3(TABLE(t)), z = B.ROW, drop = lin(tap - .02, tap + .16, t), wr = lin(a15 - .06, a15 + .80, t), lift = s2(lin(a15 - .42, a15 - .04, t));
    B.pageTable(ctx, C, t, { label: (i) => s2(lin([a11 - .3, a12 - .1, a13 - .1][i], [a11 + .1, a12 + .25, a13 + .2][i], t)), num: (i) => lin([inn - .06, outw - .22, duew - .06][i], [inn + .46, outw + .30, duew + .40][i], t), due: s2(lin(duew + .05, duew + .4, t)), write: wr,
      coins: (c) => { for (let i = 0; i < 6; i++) { const u = lin(inn - .42 + i * .07, inn + .02 + i * .07, t); if (u > 0 && u < 1) B.coin3(c, C, mix(-1.1, -.02 + i * .085, c3o(u)), .75 * (1 - u) * (1 - u) + .28 * Math.sin(Math.PI * u) * (1 - u), z[0] + .05 + .3 * (1 - u), .062 * (1 - s2(lin(.74, 1, u))), 7 * (1 - u)); } for (let i = 0; i < 6; i++) { const u = lin(outw - .24 + i * .06, outw + .40 + i * .06, t); if (u > 0 && u < 1) B.coin3(c, C, mix(-.02 + i * .085, 1.9, c3i(u)), .62 * u * u + .12 * Math.sin(Math.PI * u), z[1] + .05 - .1 * u, .062 * s2(lin(0, .24, u)), 6 * u); }
        if (t > duew - .30) { const u = lin(duew - .30, duew + .12, t), v = t - duew - .12; B.coin3(c, C, -.02, .46 * (1 - u * u) + .03 * Math.max(0, ring(v, 2.4, 5)), z[2] + .055, .088 * s2(lin(0, .3, u)), v < 0 ? 5 * (1 - u) : .5 * ring(v, 2.6, 4)); } } });
    if (t > tap - .6) { const n = C.pt([.30, 0, B.ROW[2] - .045]), e = xo(lin(tap - .5, tap, t)), f = B.FLOUR, W2 = [f[0] - .74 + 1.50 * wr, f[1] - .06 + .12 * Math.sin(wr * 17)], p = lift > 0 ? C.pt([mix(.30, W2[0], lift), 0, mix(B.ROW[2] - .045, W2[1], lift)]) : n, up2 = Math.sin(Math.PI * lift) * 90 + 260 * s2(lin(a15 + .84, a15 + 1.2, t));
      B.pointer(ctx, p[0] + 640 * (1 - e) - 6, p[1] + 330 * (1 - e) - .3 * up2 + 5 * drop + 1.1 * Math.max(0, up2 - 120), .92, { rot: mix(-1.12, -.92, lift), look: WHO.baker.look, dust: .9, shade: 1 + up2 / 60 }); } },
    // the page itself comes with us, onto your desk
    out: { k: 'fn', lead: .40, dur: 1.0, fn: (ctx, u, dA, dB, t) => B.handover(ctx, u, dA, dB, { qa: B.cam3(TABLE(t)).poly([[-.5, .004, 0], [.5, .004, 0], [.5, .004, 1.36], [-.5, .004, 1.36]]), qb: B.box4(...SHEET, -.05), from: 'left', start: .06, turn: .7 }) } });

  // ── S.16 you check every page: your shadow on the paper, your finger under every line ──
  const a17 = R['S.17'], SHEET = [820, 540, 700, 900], yes = w('S.16', 'yes'), every = w('S.16', 'every'), goes = w('S.16', 'goes'), L0 = yes + .30, go16 = [every + .02, every + .52, goes + .06], line16 = (n, i) => (n === 0 ? (i === 4 ? yes : L0 + i * .27) : go16[n - 1] + .16 + i * .062);
  add('S.16', { draw(ctx, t) { B.desk16(ctx, t); const cur = t < go16[0] ? 0 : t < go16[1] ? 1 : 2, tk = (n) => (i) => lin(line16(n, i), line16(n, i) + .20, t); for (const n of [2, 1, 0]) { const g = n < 2 ? c3i(lin(go16[n], go16[n] + .46, t)) : 0; if (g >= 1 || (n === 2 && bare.on)) continue; const s0 = 1 - .012 * n; scaled(ctx, SHEET[0] + 10 * n * (cur < n) + 1700 * g, SHEET[1] + 8 * n * (cur < n) - 60 * g, s0, (c) => B.sheet16(c, n, { ticks: tk(n) }), -.05 + [0, .035, -.03][n] * (cur < n ? 1 : 0) + .16 * g); }
    B.shade16(ctx, t, { nod: 16 * Math.sin(Math.PI * lin(yes - .1, yes + .4, t)) + 7 * Math.sin(t * 2.1) }); const rows = B.LINES, q = glide(t, [[a16 - .2, [1230, 1100]], [yes - .02, [1010, 860]], ...[0, 1, 2, 3].flatMap((i) => [[line16(0, i) - .15, [560, 560 + rows[i]]], [line16(0, i) + .02, [1000, 546 + rows[i]]]]), [go16[0] + .04, [1050, 600]], [go16[0] + .20, [600, 380]], [go16[0] + .44, [1010, 840]], [go16[1] + .06, [1060, 620]], [go16[1] + .20, [600, 380]], [go16[1] + .44, [1010, 840]], [goes, [1120, 680]], [goes + .5, [1500, 660]]]); if (t < goes + .5) B.pointer(ctx, q[0] + 420 * c3i(lin(goes + .1, goes + .5, t)), q[1] + 26, .94, { rot: -.42, cuff: 470 }); },
    // the last page goes out, the camera goes with it: it stands on her counter
    out: { k: 'fn', lead: .52, dur: .98, fn: (ctx, u, dA, dB, t) => { if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); const e = s5(u), p = B.PAGE17; ctx.save(); ctx.translate(-W * e, 0); without(dA)(ctx); ctx.restore(); ctx.save(); ctx.translate(W * (1 - e), 0); ctx.beginPath(); ctx.rect(-40 * s2(lin(.10, .35, u)), -60, W + 200, H + 120); ctx.clip(); without(dB)(ctx); ctx.restore(); const q = [mix(SHEET[0], p[0], s2(u)), mix(SHEET[1], p[1], s2(u)) - 90 * Math.sin(Math.PI * u), mix(.976, .33, s2(u))], rot = mix(-.05, 0, u) + .16 * Math.sin(Math.PI * u); scaled(ctx, ...q, (c) => B.sheet16(c, 2, { ticks: () => 1 }), rot);
      if (u < .5) { ctx.save(); ctx.beginPath(); trace(ctx, B.box4(q[0], q[1], 700 * q[2], 900 * q[2], rot)); ctx.clip(); ctx.translate(-W * e, 0); ctx.globalAlpha *= 1 - s2(lin(.05, .5, u)); B.shade16(ctx, t, { nod: 7 * Math.sin(t * 2.1) }); ctx.restore(); } } } });

  // ── S.17 one page on top, the whole machine under the counter ──
  const a18 = R['S.18'], a19 = R['S.19'], tilt18 = (t) => -.06 * s2(lin(a18 - .28, a18 + .5, t));      // the page starts to lean only once the two drawings of it are one
  add('S.17', { draw(ctx, t) { B.counterCut(ctx, t, { run: t - a17, her: .5 + .5 * Math.sin(t * 1.6), page: !bare.on }); },
    out: { k: 'fn', lead: .40, dur: .95, fn: (ctx, u, dA, dB, t) => B.handover(ctx, u, u > .11 ? without(dA) : dA, dB, { qa: B.box4(...B.PAGE17), qb: B.box4(780, 560, 252, 324, tilt18(t)), from: 'down', start: .22, hold: .11 }) } });

  // ── S.18 bread for a page; outside her window the years go by ──
  const cam18 = (t) => glide(t, [[a18, [1, 0]], [a19 + .5, [1.05, 16]]]), a20 = R['S.20'], cam19 = (t) => glide(t, [[a19 - .4, 1.0], [a20 + .4, 1.045]]);      // zoom, drop
  add('S.18', { draw(ctx, t) { const g = w('S.18', 'result'), p = w('S.18', 'person'), y0 = w('S.18', 'trusted'), [z, d] = cam18(t); scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-W / 2, -H / 2 - d); B.trade(c, t, { loaf: !bare.on, tilt: tilt18(t), grab: lin(a18 + .02, a18 + .24, t), give: lin(g - .10, g + .80, t), back: lin(p + .10, p + 1.0, t), year: glide(t, [[p + .45, 1.12], [w('S.18', 'years') + .35, 2.38]]), nod: Math.sin(Math.PI * lin(y0, y0 + .6, t)), thanks: s2(lin(p + .8, p + 1.3, t)) }); }); },
    // the loaf in your hand is the receiver in your hand, while the empty wall slides in behind it
    out: { k: 'fn', lead: .50, dur: .98, fn: (ctx, u, dA, dB, t) => { if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); const g = s2(lin(0, .74, u)), X = -260 + 2600 * g, [z, d] = cam18(t), k = cam19(t), at = (v, c) => c + (v - c) * z / k; ctx.save(); ctx.translate(140 * g, 0); without(dA)(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); trace(ctx, [[-400, -60], [X, -60], [X + 20, H * .5], [X - 190, H + 60], [-400, H + 60]]); ctx.clip(); ctx.translate(-220 * (1 - g), 0); without(dB)(ctx); ctx.restore();
      scaled(ctx, W / 2, H / 2, k, (c) => { c.translate(-W / 2, -H / 2); B.loafToPhone(c, t, u, [at(770, W / 2) + 140 * g, at(700 - d, H / 2), 1.02 * z / k, -.05]); }); } } });

  // ── S.19 · the cake with all the questions on it gets its answers over the phone ──
  const a21 = R['S.21'], a22 = R['S.22'], answers = w('S.19', 'tell') - .05, swaps = ['those', 'cake', 'messages'].map((word) => w('S.19', word));
  add('S.19', {
    draw(ctx, t) {
      const lit = swaps[2] + .45, rises = Array.from({ length: 17 }, (_, i) => [lin(answers + .10 * i, answers + .10 * i + .55, t), i]);
      scaled(ctx, W / 2, H / 2, cam19(t), (c) => { c.translate(-W / 2, -H / 2); B.cakeCall(c, t, { arm: !bare.on, fly: rises, swap: swaps.map((from) => s2(lin(from - .02, from + .34, t))), ringing: lin(a19 + .48, a19 + .8, t), answered: lin(answers + .3, swaps[2] + .35, t), candle: at(t, lit, .3, s2) }); });
    },
    // this whole picture turns out to be what stands on her phone: it shrinks into the screen, the case closes around it, a hand takes hold
    out: { k: 'fn', lead: .50, dur: .95, fn(ctx, u, mine, next) {
      if (u <= 0) return mine(ctx); next(ctx); if (u >= 1) return;
      const e = s2(u), aim = s2(lin(0, .6, u)), [px, py, size, tilt] = B.PH20, to = (big, small) => mix(big, small * size, e);
      scaled(ctx, mix(W / 2, px, e), mix(H / 2, py, e), 1, (c) => {
        c.scale(mix(1, B.TURN20, e), 1); B.phoneBody(c, to(W / 2 + 40, 44), to(H / 2 + 40, 97), to(64, 6.5), to(40, 10), size * B.EDGE20 * s2(lin(.3, 1, u)));
        scaled(c, 0, 0, (194 * size / 1010) ** e, (d) => { d.translate(-mix(W / 2, 1210, aim), -mix(H / 2, 560, aim)); mine(d); });
        const swap = lin(.8, 1, u); if (swap > 0) { c.globalAlpha *= swap; scaled(c, 0, 0, size, B.screen20); }
      }, tilt * e);
      if (u > .7) B.grip20(ctx, s2(lin(.7, .95, u)));
    } },
  });

  // ── S.20 + S.21 the chair is taken. Outside, the plumber picks up in his van and drives on ──
  const vx = (t) => glide(t, [[a21 - .34, -2300], [a21 + .60, 250], [a21 + 1.26, 340], [a21 + 2.10, 3000]]);
  add('S.20', { draw(ctx, t) { scaled(ctx, W / 2, H / 2, glide(t, [[a20 - .4, 1.0], [a21 + .6, 1.05]]), (c) => { c.translate(-W / 2, -H / 2); B.chairTaken(c, t, { nod: Math.sin(Math.PI * lin(w('S.20', 'shown') - .1, w('S.20', 'shown') + .5, t)) }); B.awning20(c); }); if (t > a21 - .3) { const x = vx(t); B.vanSide(ctx, x, 1010, .98, { t, roll: x / 126, ring: at(t, w('S.21', 'call'), .3, s2) }); } },
    // it drives out of the picture, and behind it the whole street is open
    out: { k: 'fn', lead: .42, dur: .95, fn: (ctx, u, dA, dB, t) => { const x = vx(t) - 392 * .98 - 6, k = 1 - s2(lin(0, .20, u)); if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); dB(ctx); for (const [x0, w0, a] of [[-80, x + 80, k], [x, W * 2, 1]]) { if (a <= 0 || w0 <= 0) continue; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x0, -60, w0, H + 120); ctx.clip(); dA(ctx); ctx.restore(); } } } });

  // ── S.22 + S.23 the street opens, house by house, to the very back; then every door pays ──
  const a23 = R['S.23'], a24 = R['S.24'], a25 = R['S.25'], AVE22 = (t) => ({ at: [glide(t, [[a22 - .5, -.7], [a24, 0]]), glide(t, [[a22 - .5, 4.1], [a23 - .1, 3.6], [a24 - .3, 1.05], [a24 + .5, 1.0]]), glide(t, [[a22 - .5, 8], [a24 + .4, 10.4]])], d: 9.6, pitch: glide(t, [[a22 - .5, .20], [a23 - .1, .17], [a24 - .3, .055], [a24 + .5, .05]]), yaw: glide(t, [[a22 - .5, .05], [a24, 0]]), f: 1240, cy: 560 }), o22 = (i, s) => a22 + .24 + i * .15 + (s > 0 ? .075 : 0);
  const COIN = Array.from({ length: 11 }, (_, i) => ({ s: i % 2 ? 1 : -1, i: (i / 2 | 0), t0: w('S.23', 'put') - .02 + i * .065 }));
  const HERO = [w('S.23', 'put') + .10, a24 - .46], eye22 = (t) => B.cam3(AVE22(t)).eye[2], hero = (t) => { const u = lin(...HERO, t), e = u * (1.25 - .25 * u); return [mix(-4.7, -.62, c3o(lin(0, .8, u))), mix(17, eye22(t) + 3.3, e), .52, -26 * e]; };
  add('S.22', { draw(ctx, t) { const C = B.cam3(AVE22(t)); B.avenueSky(ctx, C, t); B.avenueGround(ctx, C, t); B.band(ctx, C, t, { e: 0 }); B.avenue(ctx, C, t, { open: (i, s) => c3o(lin(o22(i, s), o22(i, s) + .50, t)), awn: (i, s) => bk(lin(o22(i, s) + .16, o22(i, s) + .62, t), 1.2), mid: (c, C) => { B.keepers(c, C, t, (i, s) => lin(o22(i, s) + .30, o22(i, s) + .95, t));
      if (t > HERO[0] && !bare.on) { const [x, z, r, a] = hero(t); B.roller(c, C, x, z, r, a, .84); } for (const q of [...COIN].reverse()) { const u = lin(q.t0, q.t0 + 1.30, t); if (u <= 0) continue; const z0 = 1 + q.i * 7.4 + 6, e = c3o(lin(0, .5, u)), x = q.s * mix(4.9, .5 + .42 * (q.i % 3), e) , z = z0 - 5.8 * u - 5.5 * u * u; B.roller(c, C, x, z, .40, -q.s * u * 9, mix(.85, .5, e)); } } }); },
    // the coin in front turns into an egg
    out: { k: 'fn', lead: .46, dur: .92, fn: (ctx, u, dA, dB, t) => { const C = B.cam3(AVE22(HERO[1])), [x, z, r] = hero(HERO[1]), p = C.pt([x, r, z]), k = r * C.k([x, r, z]); const un = u > 0 && u < 1 ? without : (d) => d; B.handover(ctx, u, un(dA), un(dB), { qa: circlePts(p[0], p[1], k, 80).map(([a, b]) => [p[0] + (a - p[0]) * .84 + (a > p[0] ? .134 * k : 0), b]), qb: B.eggPts(...EGG0), from: 'down', start: .30, lift: 90, own: (c, e, o) => B.coinEgg(c, o, e) }); if (u > 0 && u < 1) B.layEggs(ctx, t, CART[0], up24, low24, [0]); } } });      // the first hand closes over the egg

  // ── S.24 each of the six lays an egg above and an egg below: twelve golden eggs a year instead of one ──
  const CART = [[960, 600, 1.20], [638, 640, .90]], EGG0 = [CART[0][0] - 490 * CART[0][2], CART[0][1] - 154 * CART[0][2], .94 * CART[0][2]], wh = w('S.24', 'where'), up24 = (i) => w('S.24', 'pays') - .05 + i * .064, low24 = (i) => w('S.24', 'every') + .04 + i * .064, once24 = w('S.24', 'once') - .02;
  add('S.24', { draw(ctx, t) { const e = s2(lin(wh - .08, wh + .74, t)), c1 = CART[0].map((v, i) => mix(v, CART[1][i], e)), on = (k, d = 0) => at(t, w('S.24', k) - .12 + d, .36, s2), cup = [c1[0] + 1029 * c1[2], c1[1], 1.58 * c1[2]]; B.eggTable(ctx, t);      // the cup stood beside them all along: the camera draws back and finds it
    if (e > 0) B.eggCup(ctx, ...cup, t > once24 + .03); B.carton(ctx, ...c1, { full: (i) => (i === 0 ? !bare.on : t > (i < 6 ? up24(i) : low24(i - 6)) + .03) }); B.panes24(ctx); B.monthNames(ctx, ...c1);
    type(ctx, 'EVERY MONTH', c1[0], mix(232, 330, e), { size: mix(196, 138, e), align: 'center', color: '#fff2cc', a: on('every') }); if (e > 0) type(ctx, 'ONCE A YEAR', 1564, 330, { size: 96, align: 'center', color: '#ffffff', a: on('once') }); B.layEggs(ctx, t, c1, up24, low24, bare.on ? [1, 2, 3, 4, 5] : undefined); B.layOnce(ctx, t, [cup[0], cup[1] - 40], once24); },
    fast: () => [[up24(0) - .3, up24(5)], [low24(0) + .15, low24(5) + .5], [wh, wh + .66], [once24 - .60, once24 - .08], [once24 + .18, once24 + .70]],
    // the camera lifts its head: over the far edge of the table up the wall behind it
    out: { k: 'fn', lead: .46, dur: .95, fn: (ctx, u, dA, dB) => { if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); const e = s5(u) * H, k = s2(lin(.6, 1, u)); for (const [d, y] of [[dA, e], [dB, e - H]]) { ctx.save(); ctx.translate(0, y); ctx.beginPath(); ctx.rect(-80, d === dB ? -80 : 0, W + 160, H + (d === dB ? 80 + 24 * k : 160)); ctx.clip(); d(ctx); ctx.restore(); } B.farEdge(ctx, e + 24 * k, 1 - k); } } });

  // ── S.25 · the five days of the week fold into seats, and the people you used to send away sit down on them ──
  const a26 = R['S.26'], a27 = R['S.27'], [gave, makes, forYou, used] = ['gave', 'makes', 'you', 'used'].map((word) => w('S.25', word));
  add('S.25', {
    draw(ctx, t) {
      const wave = (from, lasts, apart, shape = s2) => (i) => { const begin = from + apart * i; return shape(lin(begin, begin + lasts, t)); };      // the same thing five times, one after the other
      B.waiting(ctx, t, { gold: wave(gave - .08, .38, .07), roll: wave(makes - .24, .66, .16), sit: wave(makes + .30, .48, .16, (v) => v), flip: s2(lin(forYou - .30, forYou + .04, t)), open: s2(lin(used + .06, used + .64, t)), step: lin(used + .16, used + .96, t) });
    },
    // we look down onto the table in front of them: the row of people leaves upwards, and out of every lap a roll lands on the tray
    out: { k: 'fn', lead: .48, dur: .94, fn(ctx, u, mine, next, t) {
      if (u <= 0 || u >= 1) return (u <= 0 ? mine : next)(ctx);
      const down = s2(u), left = 1 - down;
      ctx.save(); ctx.translate(0, -.6 * H * down); mine(ctx); ctx.restore();
      ctx.save(); ctx.translate(0, (H + 90) * left); ctx.beginPath(); ctx.rect(-80, 0, W + 160, H + 120); ctx.clip(); B.tray26(ctx, t, { num: 0, six: 0 }); form(ctx, B.R4(-80, 0, W + 160, 12 * left), '#d9fff0'); ctx.restore();
      if (u <= .02) return; const grown = .10 + .6 * s2(lin(.02, .20, u));
      B.LAP25.slice(0, 6).forEach(([x0, y0], i) => { const roll = [1, 4, 2, 5, 3, 6][i], [x1, y1] = B.ROLL26(roll), way = s2(lin(.02 + .03 * i, .82 + .03 * i, u)); B.banded(ctx, mix(x0, x1, way), mix(y0, y1, way) - 120 * Math.sin(Math.PI * way), .068 * B.TRAY[2] * mix(grown, 1, way), roll); });
    } },
  });

  // ── S.26 the tray: the six are the six dollars ──
  const six = w('S.26', 'six');
  add('S.26', { draw(ctx, t) { B.tray26(ctx, t, { light: s2(lin(six - .24, six + .56, t)), num: at(t, six - .12, .4), skip: bare.on ? 3 : -1 }); },
    // one glowing roll rises and is the noon sun
    out: { k: 'fn', lead: .42, dur: .95, fn: (ctx, u, dA, dB) => B.handover(ctx, u, u > .11 ? without(dA) : dA, dB, { qa: circlePts(...B.ROLL26(3), 104, 80), qb: circlePts(...B.SUN27, 80), from: 'down', start: .26, lift: 70, glow: ['#ffd98a', 3.4] }) } });

  // ── S.27 by summer the ice has gone ──
  const a28 = R['S.28'], gone = w('S.27', 'gone');
  add('S.27', { draw(ctx, t) { B.hotDay(ctx, t, { melt: glide(t, [[a27 - .5, .36], [w('S.27', 'head'), .62], [gone + .06, 1]]), dry: .8 * s2(lin(gone - .5, a28 + .5, t)), stick: !bare.on, shade: 1 - lin(0, .4, bare.on) }); },
    // the bare stick is the post of the first sign
    out: { k: 'fn', lead: .44, dur: .95, fn: (ctx, u, dA, dB, t) => B.stickToSign(ctx, u, u > 0 ? without(dA, u) : dA, dB, B.cam3(WOOD(t))) } });

  // ── S.28 – S.30 the same sign everywhere; the camera sinks below them, and there everybody walks to one door ──
  const a29 = R['S.29'], a30 = R['S.30'], a31 = R['S.31'], click = w('S.28', 'click'), soft = w('S.28', 'soft'), WOOD = (t) => { const [x, y, z, yaw, pitch] = glide(t, [[a28 - .5, [-.10, 3.30, -1.45, .06, .0]], [a29 - .2, [-.02, 3.34, -1.15, .05, .0]], [a30 - .08, [-.10, 1.66, 2.75, -.66, -.035]], [a31 + .5, [-.50, 1.62, 3.35, -.72, -.03]]]); return { at: [x, y, z], d: 0, yaw, pitch, f: 1240, cy: 560 }; };
  add('S.28', { draw(ctx, t) { const C = B.cam3(WOOD(t)), hit28 = click + .02; B.forest(ctx, C, t, { up1: (far, q) => (q.x === B.HERO28.x ? 1 : bk(lin(a28 + .62 + far * .034, a28 + 1.12 + far * .034, t), 1.1)), up2: (far) => bk(lin(hit28 + far * .016, hit28 + .42 + far * .016, t), 1.1), press: lin(hit28 - .02, hit28 + .05, t) * (1 - s2(lin(hit28 + .40, hit28 + .66, t))), on: s2(lin(a29 + .5, a30, t)), walk: t - w('S.30', 'you', 1) + B.TAKEN30 });
    if (t > soft - .1 && t < click + 1.0) { const p = C.pt(B.BUTTON), e = xo(lin(soft, soft + .75, t)), d = Math.sin(Math.PI * lin(hit28 - .10, hit28 + .16, t)), o = c3i(lin(click + .42, click + .95, t)); B.pointer(ctx, p[0] + 60 + 620 * (1 - e) + 700 * o - 34 * d, p[1] + 70 + 560 * (1 - e) + 500 * o - 58 * d, 1.02, { rot: -.44, look: WHO.slate.look, shade: 1.6 - 1.2 * d, cuff: 430 }); if (t > hit28 && t < hit28 + .6) { const u = lin(hit28, hit28 + .6, t); ctx.save(); ctx.strokeStyle = rgba('#7fe6ff', 1 - u); ctx.lineWidth = 16 * (1 - u); ctx.beginPath(); ctx.ellipse(p[0], p[1], 120 + 620 * xo(u), 60 + 420 * xo(u), 0, 0, 7); ctx.stroke(); ctx.restore(); } } },
    // in through your door
    out: { k: 'fn', lead: .46, dur: .95, fn: (ctx, u, dA, dB, t) => B.enter(ctx, u, dA, dB, { quad: B.cam3(WOOD(t)).poly([[-4.94, 0, 6.75], [-4.94, 0, 7.95], [-4.94, 2.62, 7.95], [-4.94, 2.62, 6.75]]), b: [640, 640] }) } });

  // ── S.31 the next stone falls into its setting and cuts the next piece out of the week; you hand it out of your door ──
  const a32 = R['S.32'], w31 = (k, n) => w('S.31', k, n);
  add('S.31', { draw(ctx, t) { const over = w31('over'), go = over + .16, you31 = w31('you', 1);
    B.slicer(ctx, t, { fall: lin(w31('next') - .10, w31('model') + .10, t), beam: c3o(lin(w31('model') + .10, w31('takes') + .12, t)), tint: s2(lin(w31('takes') - .02, over + .12, t)), slice: t > go && glide(t, [[go, [852, 676, 0]], [w31('piece') - .02, [934, 676, 0]], [w31('your') - .04, [938, 676, 0]], [w31('they') - .12, [1022, 654, .10]], [w31('get') + .10, [1352, 560, .02]], [you31 + .30, [1452, 540, -.02]], [a32 + .6, [1474, 536, -.02]]]),
      you: s2(lin(w31('piece') + .02, w31('week'), t)) - s2(lin(you31 - .05, you31 + .45, t)), they: s2(lin(w31('they') - .06, w31('get') + .08, t)), reachT: at(t, w31('get'), .4, s2) }); },
    fast: () => [[w31('next') + .1, w31('model') + .12], [w31('piece') + .12, w31('week') - .04], [w31('they') - .02, w31('get') + .12], [w31('you', 1), w31('you', 1) + .42]],
    // the light that cut the bread is the sea: the wave from the beginning of the film
    out: { k: 'fn', lead: .50, dur: 1.10, fn: (ctx, u, dA, dB, t) => B.surge(ctx, t, u, dA, dB) } });

  // ── S.32 the wave of the first minute stands over the year again. It breaks and takes every tower; when the water has gone, people stand there hand in hand ──
  const a33 = R['S.33'], blow = w('S.32', 'year') - .02, cant = w('S.32', 'can'), wiped = w('S.32', 'wiped'), WAVE = (t) => glide(t, [[a32 - .8, 1.0], [blow - .34, 1.02], [blow + .02, 1.35], [blow + .42, 2.0], [blow + .74, 2.03], [cant + .12, 2.62], [wiped + .02, 3]]);
  const CAM32 = (t) => ({ z: glide(t, [[a32 - .6, 1.0], [blow - .1, 1.05], [cant - .3, 1.05], [a33 + .3, 1.0]]), x: glide(t, [[blow, 0], [a33 + .3, 14]]), y: glide(t, [[blow, 0], [a33 + .3, 40]]) + (t > blow ? 16 * Math.exp(-(t - blow) * 5) * Math.sin((t - blow) * 34) : 0) });
  const UP32 = (t) => s2(lin(wiped - .1, wiped + .5, t));      // their hands go up
  add('S.32', { draw(ctx, t) { B.dayAfter(ctx, t, { wave: WAVE(t), cam: CAM32(t), gone: lin(1.93, 2.0, WAVE(t)) * (t > blow ? 1 : 0), hitT: t - blow, up: UP32(t), people: !bare.on }); }, fast: () => [[blow - .3, blow + .6]],
    // the sun behind them is the clock
    out: { k: 'fn', lead: .44, dur: .95, fn: (ctx, u, dA, dB, t) => { if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); B.sunToClock(ctx, t, u, without(dA), without(dB), { cam: CAM32(t), up: UP32(t), clock: (c, m, r) => B.clockUp(c, t, m, r, HANDS33(t)) }); } } });

  // ── S.33 + S.34 the clock with the two speeds becomes the ground you stand on; then close: one hand on the stone, one hand in a hand ──
  const a34 = R['S.34'], a35 = R['S.35'], person = w('S.33', 'person');
  const HANDS33 = (t) => ({ fast: t * .85, slow: .13 + .006 * (t - a33), trail: .24 * s2(lin(a33 - .43, a33 + .30, t)) });
  add('S.33', { draw(ctx, t) { B.axis33(ctx, t, { e: s2(lin(w('S.33', 'in') - .42, person + .18, t)), ...HANDS33(t), clock: !bare.on }); },
    // towards your face; counter and desk come up in front of you
    out: { k: 'fn', lead: .40, dur: 1.0, fn: (ctx, u, dA, dB) => { if (u <= 0) return dA(ctx); if (u >= 1) return dB(ctx); const e = s2(lin(0, .66, u)), k = 1720 / (650 * Math.cos(.40)), h = B.HEAD33.map((v, i) => mix(v, B.HEAD34[i], e)), z = k ** e, Y = mix(H + 300, -330, s2(lin(.34, 1, u))); scaled(ctx, ...h, z, (c) => { c.translate(-B.HEAD33[0], -B.HEAD33[1]); dA(c); }); ctx.save(); ctx.beginPath(); trace(ctx, [[-60, Y - 240], [W / 2, Y + 60], [W + 60, Y - 240], [W + 60, H + 400], [-60, H + 400]]); ctx.clip(); dB(ctx); ctx.restore(); } } });
  // the camera goes close to the hand on the stone, along your arms to the other hand, and back until counter and desk are both in the picture
  const newest = w('S.34', 'newest'), model34 = w('S.34', 'model'), trustT = w('S.34', 'trust'), cnt = w('S.34', 'counter'), dsk = w('S.34', 'desk'), CAM34 = (t) => glide(t, [[a34 + .52, [960, 540, 1]], [model34 + .06, [1326, 676, 1.56]], [model34 + .56, [1320, 676, 1.58]], [(model34 + .56 + trustT + .26) / 2, [950, 628, 1.42]], [trustT + .26, [566, 680, 1.62]], [cnt + .42, [560, 680, 1.66]], [dsk + .02, [960, 538, 1.03]], [a35 + .5, [960, 536.7, 1.05]]]);
  add('S.34', { fast: () => [[a34 + .7, model34 + .06], [model34 + .56, trustT + .26], [cnt + .42, dsk + .02]], draw(ctx, t) { const [cx, cy, z34] = CAM34(t); scaled(ctx, W / 2, H / 2, z34, (c) => { c.translate(-cx, -cy); B.trust(c, t, { hand: xo(lin(newest - .62, newest + .06, t)), shake: lin(trustT - .56, trustT + .74, t), left: .58 * s2(lin(trustT - .9, trustT + .2, t)) + .42 * s2(lin(cnt - .30, cnt + .10, t)), right: s2(lin(dsk - .42, dsk + .06, t)), offer: s2(lin(dsk - .1, dsk + .5, t)), turn: glide(t, [[trustT - .7, -.001], [trustT, -.7], [dsk - .5, -.6], [dsk, .7], [a35, .6]]), nod: .10 * Math.sin(Math.PI * lin(trustT, trustT + .5, t)) + .10 * Math.sin(Math.PI * lin(dsk + .1, dsk + .6, t)) }); }); },
    out: { k: 'fn', lead: .44, dur: .95, fn: (ctx, u, dA, dB) => B.handover(ctx, u, dA, dB, { qa: circlePts(B.STONE34[0] + 10, B.STONE34[1] + 14, B.STONE34[2] * 1.05, 80), qb: B.PHONE35, from: 'right', start: .22 }) } });

  // ── S.35 your list: one line is still empty ──
  const a36 = R['S.36'], first = w('S.35', 'first');
  add('S.35', { draw(ctx, t) { B.contacts(ctx, t, { scroll: glide(t, [[a35 - .5, 560], [w('S.35', 'already') + .1, 40], [first - .1, 0], [a36 + .5, -14]]), on: s2(lin(first - .10, first + .32, t)) }); },
    // the empty line is the line of the story that the light is reading
    out: { k: 'fn', lead: .44, dur: .95, fn: (ctx, u, dA, dB) => B.handover(ctx, u, dA, dB, { qa: B.ROWBOX35, qb: B.box4(702, 424, 880, 214), from: 'up', start: .24, roll: .26 }) } });

  // ── S.36 – S.38 the light goes along the lines like a finger, waits, and falls on "The end." with the voice · it is struck through, and behind the page stands the whole planet, lit all round ──
  const a37 = R['S.37'], a38 = R['S.38'], a39 = R['S.39'], four = w('S.38', 'four'), come = w('S.38', 'come'), wrong = w('S.38', 'wrong'), all38 = w('S.38', 'all');
  const PAGE = (t) => glide(t, [[a36 - .5, [960, 96, 1540, 0]], [a37, [960, 116, 1512, 0]], [a37 + .50, [960, -420, 2160, 0]], [a38 - .34, [960, -432, 2190, 0]], [a38 + .62, [560, 300, 960, -.055]], [wrong + .35, [560, 306, 960, -.055]], [all38 + .10, [540, 330, 960, -.075]], [a39 + .42, [-420, 1500, 960, -.9]]]), GLOBE = (t) => glide(t, [[a38 - .34, [1500, 760, 420]], [a38 + .75, [1392, 520, 356]], [a39 + .4, [1376, 512, 364]]]);
  const w36 = (k) => w('S.36', k), READ = (t) => glide(t, [[a36 - .5, [-.20, .090, 1000]], [a36 + .08, [-.20, .092, 820]], [w36('two') - .06, [.05, .094, 690]], [w36('words') + .08, [-.25, .208, 640]], [w36('story') + .12, [-.06, .210, 620]], [a37 - .30, [-.02, .212, 610]], [a37 + .07, [0, .426, 690]], [a37 + .46, [0, .426, 900]]]);      // where the light is: across and down in widths of the page, radius in px
  add('S.36', { draw(ctx, t) { const [x, y, pw, rot] = PAGE(t), dark = 1 - s2(lin(a38 - .30, a38 + .22, t)), [lx, ly, lr] = READ(t); B.lastPage(ctx, t, { page: [x, y, pw], rot, dark, end: lin(wrong - .16, wrong + .26, t), pool: [x + lx * pw, y + ly * pw, lr], globe: [...GLOBE(t), .2 + .8 * s2(lin(four - .02, come + .12, t))], left: bare.on }); },
    out: { k: 'fn', lead: .50, dur: 1.05, fn: (ctx, u, dA, dB, t) => B.planetToSun(ctx, u, u > 0 ? without(dA, u) : dA, dB, t, GLOBE(t)) } });

  // ── S.39 + S.40 the harbour of the first picture, now by day, the sun fills its whole circle. The next book lies open on the water, and it is blank ──
  const a40 = R['S.40'], a41 = R['S.41'], a42 = R['S.42'], a43 = R['S.43'], a44 = R['S.44'], opens = w('S.40', 'open');
  add('S.39', { draw(ctx, t) { const o = c3o(lin(opens - .95, opens + .04, t)); harbour(ctx, t, { sun: 1, day: glide(t, [[a39 - .6, .62], [a40, .9], [a41, 1]]), glow: .3 * s2(lin(w('S.39', 'ahead') - .2, w('S.39', 'ahead') + .5, t)), boats: glide(t, [[a39 + .1, 1], [a40 + .3, .46], [a41 + .5, .42]]), cam: { z: glide(t, [[a39 - .6, 1.0], [a41 + .5, 1.07]]) }, boat: false, sky: (c) => B.goldDay(c, t, .8), front: (c) => { B.blankBook(c, t, o, lin(opens - .95, opens - .78, t)); rowboat(c, W / 2, mix(850, 838, o) + 2.4 * Math.sin(t * 1.1), .56, { t, row: t * .46, light: 1, day: 1 }); } }); },
    // the page turns
    out: { k: 'fn', lead: .50, dur: 1.05, fn: (ctx, u, dA, dB) => B.turnLeaf(ctx, u, dA, dB) } });

  // ── S.41 the five of the first minute cast off, you row with them. The light goes from boat to boat until it has reached every one ──
  const f4 = w('S.41', 'four'), light41 = (t) => glide(t, [[a41 - .6, 1330], [w('S.41', 'everyone'), 1310], [f4 - .16, 1290], [f4 + .16, 1010], [w('S.41', 'five'), 780], [w('S.41', 'included') + .22, 420], [w('S.41', 'included') + .8, -520]]);
  add('S.41', { draw(ctx, t) { scaled(ctx, W / 2, H / 2, glide(t, [[a41 - .6, 1.0], [a42 + .5, 1.06]]), (c) => { c.translate(-W / 2, -H / 2); B.fleet(c, t, { t4: f4, X: light41(t), glow: s2(lin(w('S.41', 'super') - .1, w('S.41', 'super') + 1.0, t)) }); }); },
    // towards the baker, whom the light has reached last
    out: { k: 'fn', lead: .48, dur: 1.0, fn: (ctx, u, dA, dB, t) => { const [x, y, s] = B.at41(4, t, f4), z = glide(t, [[a41 - .6, 1.0], [a42 + .5, 1.06]]), p = [W / 2 + (x + 14 * s - W / 2) * z, H / 2 + (y - 236 * s - H / 2) * z]; B.pushIn(ctx, u, dA, dB, { ha: [...p, 34 * s * z], hb: B.HEAD42 }); } } });

  // ── S.42 + S.43 she asks us; the wind answers ──
  const sub = w('S.43', 'subscribe');
  const z42 = (t) => glide(t, [[a42 - .5, 1.05], [a43 - .2, 1.03], [a43 + .5, 1.0], [a44 + .5, .985]]);
  add('S.42', { draw(ctx, t) { const you = w('S.42', 'you'), too = w('S.42', 'too'); scaled(ctx, 700, 560, z42(t), (c) => { c.translate(-700, -560); B.herBoat(c, t, { look: glide(t, [[you - .34, .85], [you + .04, 0]]), nod: .10 * Math.sin(Math.PI * lin(too - .08, too + .42, t)), pull: bk(lin(sub - .46, sub - .06, t), 1.1), fill: clamp(bk(lin(sub - .40, sub + .10, t), 1.2), 0, 1.06), cloth: !bare.on }); }); },
    // the sail comes off its spars and is a piece of paper
    out: { k: 'fn', lead: .46, dur: .98, fn: (ctx, u, dA, dB, t) => { const z = z42(t), cam = ([x, y]) => [700 + (x - 700) * z, 560 + (y - 560) * z], to = B.sail44().map(on44(t)), un = u > 0 && u < 1 ? without : (d) => d; B.handover(ctx, u, un(dA), un(dB), { qa: B.box4(...cam([1290, 420]), 1176 * z, 744 * z), qb: to, from: 'left', start: .20, turn: .7, own: (c, e) => B.sailToPaper(c, t, e, { cam, zoom: z, to, z: CAM44(t)[2], rig: 1 - s2(lin(.03, .20, u)) }) }); } } });

  // ── S.44 – S.50 one desk from above, one flight over it: the light table on which this harbour is made of paper, the pinned comment, the drawer with the old note ──
  const a45 = R['S.45'], a46 = R['S.46'], a47 = R['S.47'], a48 = R['S.48'], a49 = R['S.49'], a50 = R['S.50'], END = a50 + 1.46, soon = w('S.45', 'soon'), pinT = w('S.46', 'pinned'), model = w('S.49', 'model'), yet = w('S.49', 'yet');
  const CAM44 = (t) => glide(t, [[a44 - .6, [930, 520, 1.0]], [a45 - .1, [940, 520, 1.05]], [a45 + .8, [985, 530, 1.26]], [a46 - .42, [985, 530, 1.28]], [a46 + .22, [2440, 566, 1.0]], [a47 - .36, [2446, 572, 1.03]], [a47 + .34, [2486, 1822, .90]], [a48 - .1, [2486, 1822, .93]], [a48 + .8, [2486, 1776, 1.75]], [a49 - .1, [2486, 1776, 1.80]], [a49 + .9, [2487, 1815, 2.60]], [END, [2487, 1815, 2.72]]]), on44 = (t) => { const [x, y, z] = CAM44(t); return (p) => [W / 2 + (p[0] - x) * z, H / 2 + (p[1] - y) * z]; };
  const LAND = [-1, -1, -1, -1, .98, 1.20, 1.36, 1.62, .76].map((v) => a44 + v - .30), boat44 = (t) => { const e = s2(lin(a45 - .20, soon - .02, t)); return [mix(1050, 0, e), mix(640, 0, e) - 90 * Math.sin(Math.PI * e), .34 * (1 - e), 1 - s2(lin(soon - .22, soon + .02, t))]; }, gem = (t) => (t < model - .62 ? null : glide(t, [[model - .62, -1150], [model - .05, 40], [yet + .02, 1452], [yet + .30, 1476]])), cover = (t) => s2(lin(a50 + .08, a50 + .66, t));
  const desk = (ctx, t) => { const [cx, cy, z] = CAM44(t); scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-cx, -cy); if (t > a47 - .5) B.drawer(c, t, { open: bk(lin(a47 + .04, a47 + .80, t), .7), asleep: s2(lin(a48 - .15, a48 + .45, t)) - s2(lin(a49 - .10, a49 + .50, t)), mirror: glide(t, [[a48 - .15, 66], [a48 + .72, 5], [a49 - .12, -5], [a49 + .55, -70]]), gem: gem(t), gold: gem(t) === null ? 0 : clamp((gem(t) - 410) / 1066), still: s2(lin(model, yet, t)) });
      if (t < a47 + .5) { B.lightDesk(c, t, { cloth: !bare.on, land: (i) => lin(LAND[i], LAND[i] + .46, t), boat: boat44(t), live: s2(lin(soon + .2, soon + 1.0, t)), snip: Math.sin(Math.PI * lin(w('S.44', 'made') - .20, w('S.44', 'made') + .16, t)) + Math.sin(Math.PI * lin(w('S.44', 'made') + .2, w('S.44', 'made') + .5, t)) }); if (t > a45 - .3 && t < a46) B.boatHand(c, boat44(t), lin(soon + .02, soon + .2, t), c3i(lin(soon + .14, soon + .74, t)));
        if (t > a46 - .5) { const [x, y] = B.pinned(c, t, { pin: lin(pinT - .15, pinT + .02, t), jig: t > pinT ? .016 * Math.exp(-(t - pinT) * 7) * Math.sin((t - pinT) * 30) : 0 }), e = xo(lin(pinT - .60, pinT - .15, t)), o = c3i(lin(pinT + .20, pinT + .66, t)), k = 1 - e + o; if (t < pinT + .7) B.pointer(c, x + 330 * k, y - 760 * k - 6, .98, { rot: Math.PI + .42, cuff: 430, shade: 1 + k }); } }
      B.deskEdge(c); }); }, fast44 = () => [[a46 - .42, a46 + .24], [a47 - .36, a47 + .36], [a48 - .05, a48 + .6], [a49 - .05, a49 + .7]];
  const thumb50 = (ctx, t) => { if (t < a50 - .5) return; const [cx, cy, z] = CAM44(t), [x, y] = B.press50, e = xo(lin(a50 - .42, a50 - .02, t)), o = c3i(lin(a50 + .14, a50 + .60, t)); scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-cx, -cy); B.thumb(c, x + 190 * (1 - e) + 60 * o, y + 330 * (1 - e) + 260 * o, .50 * (1 - .05 * Math.sin(Math.PI * lin(a50 - .06, a50 + .14, t)))); }); };
  add('S.44', { draw: desk, fast: fast44 });
  add('S.46', { draw: desk, fast: fast44 });
  add('S.47', { draw: desk, fast: fast44 });
  // "Open it." your thumb opens the note like a book, and behind it lies the harbour: the last picture, until the music ends
  add('S.49', { draw(ctx, t) { const u = lin(a50 + .14, END, t); if (u >= 1) return B.finale(ctx, t, t - END); const q = B.noteQuad(1).map(on44(t)), a = cover(t); B.enter(ctx, u, (c) => { desk(c, t); if (u <= 0) { B.coverPage(c, q, a); thumb50(c, t); } }, (c) => B.finale(c, t, t - END), { quad: q, b: [960, 520], k: 2.35, s: 1.16, over: (c) => { B.coverPage(c, q, a); thumb50(c, t); } }); }, fast: () => [...fast44(), [a50 - .3, END]] });

  return shots;
};
