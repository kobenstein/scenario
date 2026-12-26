// scenes/s3b.mjs · film 113 · station 3, second half: 3.44 – 3.92. Places and things come from lib/s3b_parts.mjs, everything here is timing, camera and the carriers between the pictures.
import { W, H, P, rgba, clamp, lin, mix, s2, xo, c3o, c3i, bk, ring, at, glide, mixHex, form, sh, halo, blob, trace, limb, spline, circlePts, even, scaled, stage, orbitStage, type, personS, STRIDE } from '../lib/kit.mjs';
import { WHO, storyPage, storyBox, strike } from '../lib/props.mjs';
import { ROOM } from '../lib/s2a_parts.mjs';
import { doer } from '../lib/sH_parts.mjs';
import * as B from '../lib/s3b_parts.mjs';
import { soft, mixV } from '../lib/s3b_parts.mjs';

export default (T, R) => {
  const shots = [], add = (id, o) => shots.push({ id, ...o });
  // a camera on a flat picture: the spot (x, y) sits in the middle, z = zoom. px = where a point of that picture lands on the screen
  const look = (ctx, [z, x, y], fn) => scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-x, -y); fn(c); }), px = ([z, x, y], [a, b]) => [W / 2 + (a - x) * z, H / 2 + (b - y) * z];
  const edges = (q, n = 24) => q.flatMap((p, i) => Array.from({ length: n }, (_, k) => mixV(p, q[(i + 1) % q.length], k / n)));      // an outline with n points on every edge: corners stay corners while it changes
  // a carrier that knows the helpers of both shots: fn(ctx, u, dA, dB, t, s of A, s of B)
  const carry = (lead, dur, fn) => (next) => ({ k: 'fn', lead, dur, fn: (ctx, u, dA, dB, t, s) => fn(ctx, u, dA, dB, t, s, next.h) });

  // ── 3.44 + 3.45 the roofer in the first light: the quote unrolls down the roof to us and writes itself, he puts the pencil away ──
  add('3.44', {
    draw(ctx, t, s) {
      const q = s.r('3.45'), go = s.w('model') - .20, inks = [.10, .55, 1.0], back = s2(lin(s.b - .64, s.b - .18, t));
      look(ctx, glide(t, [[s.a - .1, [1.30, 748, 420]], [q + .1, [1.24, 770, 436]], [q + 1.45, [1.01, 952, 536]], [s.b + .3, [1, 960, 540]]]), (c) => B.dawnRoof(c, t, { sun: lin(s.a - 1, s.b, t), len: s2(lin(go, go + 1.05, t)) * (1 - back), ink: (i) => lin(go + inks[i], go + inks[i] + .36, t), lit: at(t, go - .1, .3, s2) * (1 - back), pencil: lin(s.w('quote') - .35, s.w('quote') + .55, t), nod: .5 * at(t, go, .5, s2), turn: mix(.25, .7, at(t, go - .2, .5, s2)) }));
    },
    // the camera draws back: this roof is one of two
    out: carry(.42, 1.15, (ctx, u, dA, dB) => { const roof = B.roofOutline(B.TWIN.x[0]); B.outof(ctx, soft(u), dA, dB, { a: [560, B.RIDGE], b: [348, B.TWIN.ridge], k: 2.63, cuts: [[(c) => c.rect(-900, -700, 3700, 2500), .06, .60], [(c) => trace(c, roof), .55, 1]] }); }),
  });

  // ── 3.46 + 3.47 two houses, one of them good. The boards change places, then three winters: only the third one tells ──
  const cam46 = (t, s) => glide(t, [[s.a, [1, 960, 540]], [s.r('3.47'), [1.02, 960, 542]], [s.w('third') + .1, [1.07, 1000, 548]], [s.b + .3, [1.11, 1040, 556]]]);
  add('3.46', {
    draw(ctx, t, s) {
      const g = s.w('good') - .08, b = s.w('bad') - .08, l = s.w('look') + .02, th = s.r('3.47'), w3 = s.w('third') - .20, w = [th - .32, th + .26, w3], leak = s2(lin(w3 + .12, w3 + .9, t)), snow = w.reduce((q, x) => q + s2(lin(x + .05, x + .45, t)), 0), X = B.TWIN.x;
      const swap = s2(lin(l, l + .42, t)), swap2 = s2(lin(l + .44, l + .86, t)), over = s2(lin(l + .92, l + 1.16, t)), show = s2(lin(w3 + .42, w3 + .74, t)), p = swap - swap2;
      const bd = (i, text, t0) => { const m = i ? 1 - p : p, arc = Math.sin(Math.PI * m); return { x: mix(X[0], X[1], m), y: 150 - 300 * (1 - bk(lin(t0 - .3, t0 + .12, t), 1.1)) + (i ? -46 : 34) * arc, s: 1 + (i ? -.10 : .10) * arc, text, blank: over > .5 && show < .5, turn: Math.cos(Math.PI * over) * Math.cos(Math.PI * show) }; };
      const gi = [0, 1, 2].findLast((i) => t > w[i] - .3) ?? -1, gust = gi < 0 ? -1 : lin(w[gi] - .28, w[gi] + .62, t);
      look(ctx, cam46(t, s), (c) => B.twins(c, t, { snow, cold: s2(lin(w[0] - .1, w[0] + .45, t)), leak, gust, boards: [bd(1, 'BAD', b), bd(0, 'GOOD', g)],
        figure: (k) => { const q = s2(lin(s.a + .75, s.a + 2.1, t)), dn = s2(lin(w[0] - .5, w[0] + .1, t)); if (dn < 1) B.clipTo(k, B.R4(-200, -400, 2400, 400 + B.TWIN.ridge - 6), (c) => personS(c, 348 + 382 * q, B.TWIN.ridge - 4 + 210 * dn, 190, { ...WHO.roofer, t, arms: 'down', ph: 382 * q / (STRIDE * 190), amp: Math.min(1, 6 * q, 6 * (1 - q)), l: 1, r: .2 })); },
        label: (k) => w.forEach((x, i) => { const u = bk(lin(x + .02, x + .28, t), 1.1), o = i < 2 ? s2(lin(w[i + 1] - .1, w[i + 1] + .06, t)) : 0; if (u > 0 && o < 1) { k.save(); k.globalAlpha *= (1 - o) * clamp(u * 2); type(k, 'WINTER ' + (i + 1), 960, 176 - 40 * (1 - u) + 30 * o, { size: 118, align: 'center', color: '#1c2360' }); k.restore(); } }) }));
    },
    // the drop falls out of the wet ceiling and we fall with it: it hangs as the first lamp of the corridor
    out: carry(.30, 1.05, (ctx, u, dA, dB, t, s, n) => { const a = px(cam46(t, s), [B.TWIN.x[1] + B.TWIN.win[0] + 74, B.TWIN.win[1] + 78]), S = B.corridorStage(cam48(t, n)), L = B.LAMPS[0], b = S.pt(L.X, 2.62, .8); B.through(ctx, s2(u), dA, dB, { a, b, k: 7, hole: (c, e) => { const r = 5 * Math.exp(4.6 * e); c.moveTo(a[0], a[1] - r * 1.9); c.bezierCurveTo(a[0] + r * .5, a[1] - r * .8, a[0] + r, a[1] - r * .2, a[0] + r, a[1] + r * .35); c.arc(a[0], a[1] + r * .35, r, 0, Math.PI); c.bezierCurveTo(a[0] - r, a[1] - r * .2, a[0] - r * .5, a[1] - r * .8, a[0], a[1] - r * 1.9); } }); }),
  });

  // ── 3.48 the corridor: the later the proof, the weaker the light. At the dark end somebody works on ──
  const cam48 = (t, s) => { const [cx, k] = glide(t, [[s.a - .3, [6.6, 118]], [s.w('late'), [7.5, 122]], [s.w('models'), [8.3, 128]], [s.w('weakest') + .4, [11.9, 172]], [s.b + .4, [12.6, 182]]]); return { cx, k }; };
  add('3.48', {
    pre: -.30,
    draw(ctx, t, s) {
      const a = s.a, k = at(t, s.w('models'), .6, s2); B.corridor(ctx, t, { ...cam48(t, s), on: (i) => (i ? s2(lin(a + .10 + i * .15, a + .34 + i * .15, t)) * (i === 6 && t < a + 1.9 ? .4 + .6 * Math.abs(Math.sin(t * 17)) : 1) : 1), curve: s2(lin(a + .1, s.w('late') + .35, t)), axis: s2(lin(a, s.w('late'), t)), beam: at(t, s.w('late') + .1, .3, s2) });
      type(ctx, 'TIME UNTIL PROOF', 130, 845, { size: 84, a: at(t, s.w('proof') - .45, .5, s2) }); type(ctx, 'METR · Nov 2026', 134, 878, { size: 27, font: 'inter', weight: 500, color: '#9fb2e2', a: k });
    },
    // into the light of the headlamp: the tile it lies on is the tile under his hand by day
    out: carry(.34, 1.05, (ctx, u, dA, dB, t, s) => { const S = B.corridorStage(cam48(t, s)), a = S.pt(14.2, .72, .1); B.through(ctx, s2(u), dA, dB, { a, b: [1120, 700], k: 8, hole: (c, e) => B.swell(c, [[-150, 66], [-60, -34], [70, -78], [96, -30], [-20, 54]].map(([x, y]) => [a[0] + x * s2(lin(0, .2, e)), a[1] + y * s2(lin(0, .2, e))]), 620 * c3i(e) + 60 * e) }); }),
  });

  // ── 3.49 his hand on the tiles, the rain still far away ──
  const hand49 = (t, s) => glide(t, [[s.a - .3, [560, 800]], [s.w('know'), [690, 760]], [s.w('tight') - .14, [1000, 676]], [s.w('tight') + .16, [1012, 690]], [s.w('long') + .4, [1004, 684]], [s.b - .5, [990, 690]], [s.b + .25, [420, 1180]]]);
  add('3.49', {
    draw(ctx, t, s) { const h = s.w('tight') + .02; look(ctx, glide(t, [[s.a - .3, [1.10, 900, 590]], [h, [1.05, 960, 560]], [s.w('rain'), [1.01, 962, 540]], [s.b + .3, [1.02, 966, 542]]]), (c) => B.rainRoof(c, t, { front: s2(lin(s.w('long'), s.b + .6, t)), hand: hand49(t, s), press: bk(lin(h - .10, h + .12, t), 1.6) })); },
    out: carry(.34, .95, (ctx, u, dA, dB) => { const cam = [1.02, 966, 542], O = B.TILE.map((p) => px(cam, p)), a = [(O[0][0] + O[1][0]) / 2, (O[1][1] + O[12][1]) / 2]; B.through(ctx, soft(u), dA, dB, { a, b: [860, 590], k: 3.4, hole: (c, e) => B.swell(c, O.map((p) => mixV(a, p, s2(lin(0, .3, e)))), 800 * c3i(e)) }); }),
  });

  // ── 3.50 the worn handle and the hand that fits ──
  add('3.50', {
    pre: .25,
    draw(ctx, t, s) { const c0 = s.w('experience') - .20; look(ctx, glide(t, [[s.a - .3, [1.06, 940, 560]], [c0 + .3, [1.02, 960, 545]], [s.b + .4, [1.05, 990, 556]]]), (c) => B.handle(c, t, { close: lin(c0, c0 + .62, t) * (1 - lin(s.b - .45, s.b + .22, t)), cuts: (i) => lin(c0 + .26 + i * .022, c0 + .46 + i * .022, t), years: lin(c0 + .50, c0 + 1.0, t) * (1 - lin(s.b - .42, s.b - .22, t)) })); },
    // he lets go, the camera draws back, day breaks around the handle: it is a bar with thirty parts
    out: carry(.36, 1.04, (ctx, u, dA, dB) => { const e = soft(u), bar = (c) => { const L = mix(2100, 712, s2(lin(.30, .85, e))), g = -.11 * (1 - e); trace(c, [[-L, -53], [L, -53], [L, 53], [-L, 53]].map(([x, y]) => [960 + x * Math.cos(g) - y * Math.sin(g), 658 + x * Math.sin(g) + y * Math.cos(g)])); };
      B.outof(ctx, e, (c) => { c.save(); c.translate(860, 590); c.rotate(.11 * e); c.translate(-860, -590); dA(c); c.restore(); }, dB, { a: [860, 590], b: [960, 658], k: 2, cuts: [[(c) => c.rect(-2600, -2600, 7000, 6000), .28, .72], [bar, .58, 1]] }); }),
  });

  // ── 3.51 installing experience: thirty years left. The updates of the machine rush past every eleven days ──
  const packs = (t, s) => { const e = s.w('every'), P2 = [[e - .55, 180, .80, 1.5, 0], [e - .05, 110, .60, 1.35, 0], [e + .38, 200, .84, 1.4, 0], [e + .86, 130, .66, 1.5, 0]].map(([t0, y, k, d, near]) => { const u = lin(t0, t0 + d, t); return [mix(W + 420, -520, u), y + 40 * Math.sin(u * 3), k, -.06, near, u > 0 && u < 1]; }).filter((p) => p[5]);
    const t0 = s.b - 1.0, u = lin(t0, s.b + .15, t); if (u > 0) P2.push([mix(W + 700, 960, c3o(u)), mix(300, 400, u), 1.5 + .5 * u, -.05 * (1 - u), 1]); return P2; };
  add('3.51', {
    pre: -.30,
    draw(ctx, t, s) { B.installer(ctx, t, { fill: .034, title: at(t, s.w('version') - .25, .6, (x) => x) * (1 - s2(lin(s.b - 1.0, s.b - .6, t))), sub: at(t, s.w('experience') + .25, .6, (x) => x), packs: packs(t, s), bite: Math.max(0, Math.sin((t - s.a) * 1.9)) ** 1.5 }); },
    // the tag of the last parcel comes so close that it is the page of the story
    out: carry(.10, .95, (ctx, u, dA, dB, t, s, n) => { const [x, y, k] = packs(Math.min(t, s.b + .15), s).at(-1), a = [x, y + 74 * k], turn = (c, w, h) => [[-w, -h], [w, -h], [w, h], [-w, h]].map(([X, Y]) => [c[0] + X * Math.cos(-.05) - Y * Math.sin(-.05), c[1] + X * Math.sin(-.05) + Y * Math.cos(-.05)]), cam = cam52(t, n, word53(ctx));
      B.turnsInto(ctx, soft(u), dA, dB, { a, b: px(cam, PG), k: PG[2] * cam[0] / (224 * k), from: even(turn(a, 112 * k, 36 * k), 80, 0), to: even(turn(PG, PG[2] / 2, PG[2] * .59).map((p) => px(cam, p)), 80, 0), melt: .3, dusk: '#1a1030' }); }),
  });

  // ── 3.52 + 3.53 the old story in the lamp light: one more word goes ──
  const PG = [900, 760, 1240], word53 = (ctx) => { const b = storyBox(ctx, ...PG, 'young')[0]; return [b.x + b.w / 2, b.y - b.size * .3, b.w]; }, cut53 = (s) => s.r('3.53') - .02;
  const cam52 = (t, s, q) => { const y = cut53(s); return glide(t, [[s.a - .1, [.86, 940, 765]], [s.w('word'), [.94, 960, 715]], [y, [1.28, mix(960, q[0], .75), mix(600, q[1], .8) + 65]], [s.b + .5, [1.36, mix(960, q[0], .86), mix(600, q[1], .88) + 65]]]); };
  add('3.52', {
    draw(ctx, t, s) { const y = cut53(s), q = word53(ctx), u = s2(lin(s.w('word') - .3, s.w('winners') + .45, t)), cam = cam52(t, s, q);
      look(ctx, cam, (c) => { c.save(); c.translate(PG[0], PG[1]); c.rotate(-.05); c.translate(-PG[0], -PG[1]); form(c, B.R4(-900, -900, 3800, 3400), '#2b1c40', sh(1900, -300, 300, 900, '#8a4b3c', .8), sh(-500, 1700, 500, 700, '#120d2c', .9)); form(c, B.R4(PG[0] - 700, PG[1] - 690, 1300, 1560), null, sh(PG[0] - 640, 0, PG[0] - 480, 0, '#0c0a24', .1)); storyPage(c, ...PG, { t, struck: ['in San Francisco', 'one moment', 'all of it'] });
        const k = s2(lin(y, y + .46, t)), w = storyBox(c, ...PG, 'young'), [b] = w; if (k > 0) { B.clipTo(c, B.R4(b.x - 30, b.y - b.size, (b.w + 60) * k, 2 * b.size), (o) => strike(o, w, 1)); halo(c, b.x - 30 + (b.w + 60) * k, b.y - b.size * .24, b.size * 1.1, P.g1, .6 * Math.sin(Math.PI * k)); } c.restore(); });
      const l = px(cam, [mix(1050, q[0] + 20, u), mix(420, q[1], u)]); B.lampLight(ctx, l[0], l[1], mix(760, 520, u), { a: .84, col: '#0b0a28', warm: .5 }); },
    // the gold stroke does not stop at the end of the word: it runs out of the page and is the vine the giant hangs on
    out: carry(.42, 1.2, (ctx, u, dA, dB, t, s) => { const e = soft(u), q = word53(ctx), cam = cam52(t, s, q), a = px(cam, [q[0] + q[2] * .5, q[1] - 3]), r = s.r, V = B.vinePts(cam54(t, { r, a: r('3.54'), b: r('3.59') }).S, .84).reverse(), k = V.findIndex((p) => p[0] > -40);
      B.pan(ctx, e, dA, dB, [1, 0], (c, X, Y, oa, ob) => { form(c, (q) => blob(q, [...Array.from({ length: 9 }, (_, i) => [X - 120 - 46 * Math.sin(i * 2.3), -120 + i * 165]), ...Array.from({ length: 9 }, (_, i) => [X + 120 + 46 * Math.sin(i * 1.9), 1200 - i * 165])]), '#33472c'); for (let i = 0; i < 8; i++) for (const m of [0, 1, 2]) B.vineLeaf(c, X + [-60, 60, -10][m] + 24 * Math.sin(i * 2.1 + m), -20 + i * 158 + m * 62, 1.85 + .25 * Math.sin(i * 3 + m), [2.7, .3, -1.4][m] + .5 * Math.sin(i * 1.7 + m), ['#3c5230', '#4f6a34', '#64803c'][m]);
        const A = [a[0] + oa, a[1]], G = V.slice(k).map(([x, y]) => [x + ob, y]), P2 = spline([A, [mix(A[0], G[0][0], .35), A[1] - 26], [mix(A[0], G[0][0], .75), mix(A[1], G[0][1], .8)], G[0]], 40), n = Math.round(40 * s2(lin(0, .55, e))); if (n < 2) return; for (let i = 0; i < n; i++) { const v = i / 40; form(c, limb([P2[i], P2[Math.min(40, i + 1)]], [mix(10, 18, v), mix(10, 18, v)], 3), mixHex(P.g3, '#5c7034', s2(v * 1.2)), sh(0, P2[i][1] - 26, 0, P2[i][1] + 14, mixHex(P.g0, '#dcd98a', v), .8)); } if (n >= 40) return; halo(c, ...P2[n], 90, P.g1, .8); }, 345); }),
  });

  // ── 3.54 – 3.58 the pumpkin field, one unbroken crane: the giant with office windows, who has grown it, the two beds, and the same field counted from above ──
  const cam54 = (t, s) => { const r = s.r, K = [[s.a - .8, [2.1, 0, 640, 806, 348, .13]], [r('3.55') - .35, [2.2, 0, 600, 806, 362, .13]], [r('3.56') + .25, [-3.6, 1.2, 960, 690, 134, .36]], [r('3.57') + .05, [-3.2, 1.3, 960, 690, 140, .37]], [r('3.57') + 1.15, [4.4, 1.3, 960, 690, 140, .38]], [r('3.58') - .05, [4.6, 1.4, 960, 690, 143, .39]], [r('3.58') + 1.25, [0, 5.4, 650, 372, 50, 1]], [s.b + .5, [0, 5.4, 650, 372, 53, 1]]];
    const g = (i, f = (x) => x) => glide(t, K.map(([q, v]) => [q, f(v[i])])), tilt = g(5); return { S: orbitStage({ at: [g(0), g(1)], px: [g(2), g(3)], k: Math.exp(g(4, Math.log)), tilt }), tilt }; };
  add('3.54', {
    draw(ctx, t, s) {
      const r = s.r, { S, tilt } = cam54(t, s), fg = s.w('fastest'), age = s.w('forty-five') - .06, t30 = s.w('thirty') - .10, t50 = s.w('fifty') - .10, cnt = r('3.58') + 1.0, hx = B.HERO.X, flat = 1 - s2(lin(.46, .74, tilt)), upr = (c) => { if (flat < 1) c.scale(1, Math.max(.04, flat)); };
      const gone = (q) => s2(lin(s.a + .35, s.a + 1.1, q)) * .45 + s2(lin(fg + .7, age - .1, q)) * .55, home = (q) => s2(lin(r('3.55') - .45, r('3.55') + .55, q)), pace = (q) => Math.min(1, 5 * (gone(q) - gone(q - .1)) + 5 * home(q) * (1 - home(q))), walk = gone(t), back = home(t), X = hx + mix(-.1, 1.62, walk) - 1.5 * back, Z = mix(1.5, -.35, s2(lin(.42, 1, walk))) + 1.9 * back, go = Array.from({ length: 13 }, (_, i) => s2(lin(.02, .10, pace(t + (i - 6) * .02)))).reduce((a, b) => a + b) / 13;      // go 1 = he walks, half turned to where he goes, 0 = he stands and faces us
      const people = [{ X, Z, draw: (c) => { if (back < 1) S.on(c, X, Z, (k) => B.grower45(k, t, { face: 1 - go, dir: back > 0 ? -1 : 1, ph: (X - hx) / (STRIDE * 1.76) + Z * .3, amp: pace(t) })); } }];
      // 30 drives his spade in, 50 waters: only then their pumpkins shoot up
      const work = (who, k) => { if (who === 'g30') B.grower30(k, t, { set: s2(lin(t30 - .50, t30 - .20, t)), stab: c3i(lin(t30 - .10, t30 + .02, t)), flew: t - t30 }); else B.grower50(k, t, { tip: s2(lin(t50 - .50, t50 - .06, t)), pour: lin(t50 - .10, t50 + .10, t) * (flat > .6 ? 1 : lin(.4, .6, flat)) }); };
      if (t > r('3.55')) for (const [who, x] of [['g30', -6.3], ['g50', 6.5]]) people.push({ X: x, Z: -2.5, draw: (c) => S.on(c, x, -2.5, (k) => { if (flat > .02) { k.save(); upr(k); scaled(k, 0, 0, 1.76 / 1000, (q) => work(who, q)); k.restore(); } if (flat < 1) B.asOne(k, 1 - flat, (q) => B.topFig(q, B.FOLK[who], 1.5), 2); }) });
      const g0 = (b) => (b.side ? t50 + .10 : t30 + .04) + b.row * .10, grown = (b) => (b === B.HERO ? mix(.84, 1, bk(lin(s.a + .1, fg + .5, t), 1.3)) : b.big ? mix(.32, 1, bk(lin(g0(b), g0(b) + .55, t), 1.4)) : 1);
      B.field(ctx, t, S, tilt, { grown, people, wins: lin(fg + .25, fg + 1.5, t), ribbon: s2(lin(fg - .08, fg + .62, t)) * (1 - s2(lin(r('3.55') + .1, r('3.55') + .7, t))), sign: (i) => lin((i ? t50 : t30) - .26, (i ? t50 : t30) + .16, t), glow: (b) => (b.big ? s2(lin(cnt + b.row * .30, cnt + .35 + b.row * .30, t)) : 0), dim: s2(lin(cnt - .2, cnt + 1.0, t)) });
      const out = 1 - s2(lin(r('3.55') - .45, r('3.55') - .1, t)); if (out > 0) { type(ctx, 'AGE 45', 1390, 400 + 40 * (1 - at(t, age, .5)), { size: 184, a: clamp(lin(age - .02, age + .14, t)) * out, color: '#341548' }); ['average, USA', 'Azoulay et al. 2020'].forEach((q, i) => type(ctx, q, 1396, 452 + 40 * i, { size: 30, font: 'inter', weight: 600, color: '#341548', a: at(t, age + .5, .5, s2) * out })); }
      const two = s.w('twice') - .06, u = at(t, two, .55); if (u > 0) { B.clipTo(ctx, B.R4(1180, 250, 760, 330), (c) => type(c, '1.8×', 1222, 524 + 330 * (1 - u), { size: 340, color: '#fff0c4' })); type(ctx, 'Azoulay et al. 2020 · USA', 1240, 610, { size: 28, font: 'inter', weight: 500, color: '#f3d3b4', a: at(t, two + .5, .5, s2) }); }
    },
    // the field opens along its middle path like two halves of a curtain: underneath is stone, and light
    out: carry(.42, 1.15, (ctx, u, dA, dB) => { const e = soft(u), o = c3i(u) * .35 + .65 * s2(lin(.10, 1, u)), Y = Array.from({ length: 13 }, (_, i) => -90 + i * 105), jag = (i, s) => 650 + s * (22 + 60 * B.rnd(i * 3 + s)) * Math.min(1, o * 6);
      scaled(ctx, 960, 470, mix(1.16, 1, e), (c) => { c.translate(-960, -470); dB(c); });
      for (const s of [-1, 1]) { const D = (s < 0 ? 900 : 1520) * o * 1.08, E = Y.map((y, i) => [jag(i, s), y]), half = [...E, [s < 0 ? -900 : W + 900, 1200], [s < 0 ? -900 : W + 900, -120]], lip = [...E, ...Y.map((y, i) => [jag(i, s) - s * (90 * B.rnd(i + 40) + 130) * Math.min(1, o * 5), y]).reverse()];
        ctx.save(); ctx.translate(s * D, 0); form(ctx, lip, '#4a2424', sh(650 - s * 240, 0, 650, 0, '#e0924a', .8)); B.clipTo(ctx, half, (c) => { dA(c); form(c, B.FULL, null, sh(650, 0, 650 + s * 900, 0, '#2a1320', .9 * s2(lin(.05, .6, e)))); }); ctx.restore(); } }),
  });

  // ── 3.59 what is slow: two stones that grow towards each other, drop by drop ──
  add('3.59', {
    draw(ctx, t, s) { const m = s.w('slow') - .02, d0 = s.a + .55, i = Math.floor((t - d0) / .42), f = t - d0 - .42 * i; look(ctx, glide(t, [[s.a - .5, [1.04, 960, 520]], [m, [1.10, 960, 470]], [s.b + .6, [1.0, 960, 540]]]), (c) => B.cave(c, t, { gap: 1 - s2(lin(s.a + .3, m, t)), fall: i < 0 ? 0 : lin(0, .32, f), land: f >= .32 ? f - .32 : i > 0 ? f + .10 : 0, touch: s2(lin(m - .05, m + .3, t)), word: lin(m - .1, m + .85, t) })); },
    // up through the ground: on top of the column a yard, and out of its paving come strings
    out: carry(.50, 1.0, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [0, -1], (c, X, Y) => { const y = Y + H; form(c, [[-90, y - 26], [W + 90, y - 26], [W + 90, y + 70], ...Array.from({ length: 14 }, (_, i) => [W + 90 - i * 162, y + 150 + 60 * B.rnd(i + 5)]), [-90, y + 70]], '#2a1320', sh(0, y - 20, 0, y + 170, '#7a4a3c', .9)); for (let i = 0; i < 22; i++) form(c, (k) => k.roundRect(-60 + i * 96 + 8 * B.rnd(i), y - 40, 88, 52, 16), mixHex('#8fb0b4', '#5f8492', B.rnd(i + 9)), sh(0, y - 44, 0, y, '#f4f4dc', .85)); }, 212, 44)),
  });

  // ── 3.60 windows open, tins go up to ears ──
  add('3.60', {
    pre: .15,
    draw(ctx, t, s) { const o = s.a + .08, k = s.w('pick') - .10; look(ctx, glide(t, [[s.a - .6, [1, 960, 540]], [s.b + .7, [1.05, 960, 520]]]), (c) => B.yard(c, t, { open: (i) => lin(o + [0, .18, .09, .27][i], o + .42 + [0, .18, .09, .27][i], t), up: (i) => lin(k + [0, .62, .31, .93][i], k + .5 + [0, .62, .31, .93][i], t), pulse: (i) => lin(k + .42 + [0, .62, .31, .93][i], k + 1.1 + [0, .62, .31, .93][i], t) })); },
    // past the corner of the house, inside the wall runs the pipe
    out: carry(.25, 1.1, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => { B.clipTo(c, B.R4(X - 130, -90, 260, H + 180), (k) => { form(k, B.FULL, '#a35a4a', sh(X - 130, 0, X + 60, 0, '#ffc79a', .8), sh(X + 140, 0, X, 0, '#5a2f3c', .7)); for (let r = 0; r < 20; r++) for (let i = 0; i < 4; i++) form(k, B.R4(X - 124 + i * 86 - (r % 2) * 40, -80 + r * 62, 78, 54), rgba(B.rnd(r * 5 + i) > .5 ? '#c4745a' : '#8a4540', .55)); }); form(c, B.R4(X - 26, -90, 52, H + 180), '#b9764a', sh(X - 28, 0, X + 20, 0, '#ffd29a', .9), sh(X + 28, 0, X, 0, '#5b3a34', .8)); }, 130)),
  });

  // ── 3.61 he feels along the wall until it hurts ──
  add('3.61', {
    draw(ctx, t, s) { const h = s.w('hurts') - .04; look(ctx, glide(t, [[s.a - .4, [1.10, 820, 560]], [h, [1.03, 1000, 530]], [s.b + .6, [1.06, 1040, 540]]]), (c) => B.wallFeel(c, t, { feel: glide(t, [[s.a + .15, 0], [s.w('trade'), .42], [h, 1]]), hurt: s2(lin(h - .05, h + .28, t)), hand: [1, 1 - s2(lin(s.a - .25, s.a + .2, t))] })); },
    // what leaks out there falls, warm, through the roof of the train into five breast pockets
    out: carry(.34, 1.05, (ctx, u, dA, dB, t, s) => { const e = soft(u); B.pan(ctx, e, dA, dB, [0, 1], (c, X, Y, oa, ob) => { form(c, B.R4(-90, Y - 70, W + 180, 60), '#5a7a80', sh(0, Y - 70, 0, Y - 10, '#cfe4d6', .8)); form(c, (k) => blob(k, [[-90, Y + 40, 1], [-90, Y - 10, 1], [300, Y - 34], [1600, Y - 34], [2010, Y - 10, 1], [2010, Y + 40, 1]]), '#7f93bc', sh(0, Y - 34, 0, Y + 30, '#f0f4ff', .9)); for (let i = 0; i < 24; i++) form(c, circlePts(i * 86 - 30, Y + 18, 6, 12), '#3a4f7c');
        const L0 = px(glide(t, [[0, [1.06, 1040, 540]], [1, [1.06, 1040, 540]]]), B.LEAK); B.RIDERS.forEach(([, x], i) => { const v = lin(.12 + i * .05, .80 + i * .05, u), A = [L0[0], L0[1] + oa], E = [x + B.POCKET[0] * .83, 1092 + B.POCKET[1] * .83 + ob]; if (v <= 0 || v >= 1) return; const p = [mix(A[0], E[0], v ** .7), mix(A[1], E[1], v * v) - 150 * Math.sin(Math.PI * v) * (1 - v)], q = s2(lin(0, .08, v)) * (1 - s2(lin(.84, 1, v))); halo(c, ...p, 90, P.g1, .9 * q); form(c, circlePts(...p, 15 * q, 24), P.g0, sh(p[0] + 14, p[1] + 14, p[0] - 4, p[1] - 4, P.g2, .8)); }); }, 70, 40); }),
  });

  // ── 3.62 + 3.63 the morning train: everybody carries some, you count yours ──
  const cam62 = (t, s) => glide(t, [[s.a - .3, [1, 960, 540]], [s.w('those'), [1.04, 960, 560]], [s.r('3.63') + .3, [1.24, 960, 520]], [s.b + .5, [1.28, 960, 470]]]), view62 = (t, s) => 340 * (t - s.a) + 900;
  add('3.62', {
    draw(ctx, t, s) { const q = s.r('3.63'); look(ctx, cam62(t, s), (c) => B.train(c, t, { view: view62(t, s), on: (i) => 1 + .5 * Math.sin(Math.PI * lin(s.w('those') - .1 + i * .06, s.w('those') + .5 + i * .06, t)), rise: 3 * lin(q - .02, q + .95, t), nod: .5 * at(t, q - .25, .4, s2) })); },
    // through the window: behind a passing tree the hills are already the next ones
    out: carry(.62, 1.05, (ctx, u, dA, dB, t, s) => { const e = soft(lin(.12, 1, u)), cam = cam62(t, s), O = px(cam, [960, 150]), b = [960, 470], z = Math.exp(Math.log(3.4) * e), f = [mix(O[0], b[0], e), mix(O[1], b[1], e)], X = mix(1800, 60, s2(lin(0, .44, u))), [x0, y0, x1, y1] = [...px(cam, [486, 102]), ...px(cam, [1434, 462])], gx = 1200 * c3i(lin(.3, .9, e));
      scaled(ctx, f[0], f[1], z, (c) => { c.translate(-O[0], -O[1]); look(c, cam, (k) => B.train(k, t, { only: 'place', view: view62(t, s) })); B.clipTo(c, (k) => k.roundRect(x0 - gx, y0 - gx, x1 - x0 + 2 * gx, y1 - y0 + 2 * gx, 40 * cam[0]), (k) => { B.clipTo(k, B.R4(X, -900, 4000, 3000), (q) => scaled(q, O[0], O[1], 1 / 3.4, (v) => { v.translate(-b[0], -b[1]); dB(v); })); if (e < .5) { const w = 46; form(k, B.R4(X - w / 2, -200, w, 1400), '#3a2f4c', sh(X + w / 2, 0, X - w / 2, 0, '#b98a6a', .8)); for (const [a, d, r] of [[-60, 30, 120], [70, 10, 130], [0, -60, 130]]) form(k, circlePts(X + a, y0 + d, r, 40), '#2f6a4c', sh(X + a + r, y0 + d - r, X + a - r * .3, y0 + d + r * .3, '#9cc06a', .8)); } }); });
      const zr = z ** 1.7, pr = [mix(960, b[0], e), mix(120, 330, e)], P0 = px(cam, [960, 130]); if (zr < 9) scaled(ctx, pr[0], pr[1] + (P0[1] - 120) * (1 - e), zr, (c) => { c.translate(-P0[0], -P0[1]); const q = s.r('3.63'); look(c, cam, (k) => B.train(k, t, { only: 'riders', rise: 3 * lin(q - .02, q + .95, t), nod: .5 })); }); }),
  });

  // ── 3.64 seven strings, three of them answer ──
  add('3.64', {
    draw(ctx, t, s) { const c0 = s.w('call') - .42, T3 = { 1: c0 + .10, 3: c0 + .38, 5: c0 + .68 }; look(ctx, glide(t, [[s.a - .7, [1.08, 960, 540]], [c0, [1.02, 960, 540]], [s.b + .8, [1.0, 960, 540]]]), (c) => B.hills(c, t, { call: lin(s.a + .1, c0 + .12, t), taut: (i) => (T3[i] ? lin(T3[i], T3[i] + .7, t) : 0) })); },
    // into the dark of the tin, down to what lies under all of this
    out: carry(.12, 1.05, (ctx, u, dA, dB) => { const e = s2(u), a = [255, 867]; B.through(ctx, e, dA, dB, { a, b: [960, 470], k: 11, hole: (c) => { const g = c3i(lin(.25, .95, e)); c.ellipse(a[0], a[1], 24 * s2(lin(0, .1, e)) + 40 * s2(lin(0, .5, e)) + 200 * g, 100 + 170 * g, -.42 * (1 - e), 0, 7); } }); }),
  });

  // ── 3.65 the fear under all of this: a board is pushed aside, the lamp falls on black water ──
  add('3.65', {
    draw(ctx, t, s) { const f = s.w('under') - .25; B.underFloor(ctx, t, { deep: glide(t, [[s.a, .98], [f + .8, .86], [s.b + .6, .56]]), dy: glide(t, [[s.a - .3, -330], [s.a + .7, -210], [f + .5, 0], [s.b + .6, 26]]), plank: s2(lin(f, f + .62, t)), reach: s2(lin(f - .12, f + .55, t)) }); },
    // along the foundation, past a post: on the other side it is day and the same water climbs a wall
    out: carry(.35, 1.05, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => { form(c, B.R4(X - 150, -90, 300, H + 180), '#3a2748', sh(X + 150, 0, X - 60, 0, '#d59a6c', .85), sh(X - 150, 0, X - 20, 0, '#120d2c', .8)); for (let i = 0; i < 5; i++) { c.fillStyle = rgba('#1d1230', .5); c.fillRect(X - 110 + i * 56 + 8 * Math.sin(i * 3), -90, 5, H + 180); } }, 150)),
  });

  // ── 3.66 the gauge on the wall counts in seasons, and you up there step back ──
  add('3.66', {
    draw(ctx, t, s) { const k = [s.w('moves') - .14, s.w('every') - .14, s.w('season') - .06], G = (v, a, b) => glide(t, [[s.a - .5, a[0]], [s.a + .8, a[1]], [k[0], a[2]], [k[0] + .46, b[0]], [k[1], b[0] - v], [k[1] + .38, b[1]], [k[2], b[1] - v], [k[2] + .46, b[2]], [s.b + .4, b[2] - 3 * v]]);
      look(ctx, glide(t, [[s.a - .4, [1.05, 980, 570]], [s.b + .4, [1, 960, 540]]]), (c) => B.quay(c, t, { level: G(4, [842, 812, 806], [688, 564, 440]), sea: G(0, [0, 0, 0], [1, 2, 3]), back: lin(k[2] - .05, k[2] + .85, t) })); },
    // it is what you see from your office window, and behind you the night has begun
    // the open book lies on the desk in front of that window: while we draw back it comes up from below, the view stays clear of it
    out: carry(.32, 1.10, (ctx, u, dA, dB, t, s, n) => {
      const S = cam67(t, n), [x0, sill, w, h] = ROOM.win, p = S.pt(x0, sill + h, 1.5), q = S.pt(x0 + w, sill, 1.5), wide = .82 * S.k(.12);
      const left = S.X(-.42, .12) - .512 * wide, page = S.Y(.62, .12) - .36 * S.k(.12) - .364 * wide, sunk = (1 - c3o(lin(0, .3, u))) * (q[1] - page), top = page + sunk;
      const view = (c) => trace(c, [[p[0], p[1]], [q[0], p[1]], [q[0], top], [left, top], [left, q[1]], [p[0], q[1]]]);
      const book = (c) => { c.beginPath(); c.rect(left, top, q[0] - left, q[1] - top); c.rect(q[0], page - 3, left + 1.04 * wide - q[0], q[1] - page + 3); c.clip(); c.translate(0, sunk); dB(c); };      // right of the window frame it takes the bit of wall above it along
      B.outof(ctx, soft(u), dA, dB, { a: [960, 560], b: mixV(p, q, .5), k: W / (q[0] - p[0]), cuts: [[view, .58, 1]], over: sunk > .5 ? book : null });
    }),
  });

  // ── 3.67 – 3.70 the water stands in your office: feet up, then the ticks go cyan, then the boards change places by themselves ──
  const cam67 = (t, s) => { const c = s.r('3.68'), w = s.r('3.70'), g = (i) => glide(t, [[s.a - .4, [-.30, 1.25, 300]], [c - .42, [-.27, 1.26, 312]], [c + .20, [.76, 1.36, 482]], [w - .22, [.84, 1.38, 496]], [w + .55, [-.30, 1.22, 306]], [w + 2.0, [-.30, 1.20, 312]]].map(([q, v]) => [q, v[i]])); return B.wetStage({ x: g(0), y: g(1), k: g(2) }); };
  add('3.67', {
    draw(ctx, t, s) { const ch = s.w('checking') - .12, ju = s.w('judging') - .10, wl = s.w('will') - .16, S = cam67(t, s);
      B.flood(ctx, t, S, { level: glide(t, [[s.a - .6, .06], [s.r('3.68'), .33], [s.r('3.71') + .6, .56]]), lift: s2(lin(s.w('day') + .05, s.w('day') + .65, t)), tick4: (i) => lin(ch + i * .30, ch + .24 + i * .30, t), swap: s2(lin(ju, ju + .62, t)), lit: s2(lin(ju - .15, ju + .2, t)) });
      B.wetWord(ctx, t, 'SOME OF IT WILL', 560, S.Y(.47, -1.5), 150, lin(wl, wl + .6, t)); },
    // down under the surface, where it is dark: a hall
    out: carry(.42, 1.10, (ctx, u, dA, dB, t) => B.pan(ctx, soft(u), dA, dB, [0, 1], (c, X, Y) => { form(c, B.R4(-900, Y - 130, W + 1800, 260), '#0d0d34'); for (let i = 0; i < 16; i++) { const v = (t * .5 + B.rnd(i)) % 1; c.save(); c.globalAlpha *= .5 * Math.sin(Math.PI * v); c.strokeStyle = '#8fb4ff'; c.lineWidth = 3; c.beginPath(); c.arc(80 + i * 118 + 14 * Math.sin(t * 2 + i), Y + 120 - 330 * v, 5 + 9 * B.rnd(i + 4), 0, 7); c.stroke(); c.restore(); } }, 130)),
  });

  // ── 3.71 one man, two lamps: he calls people in, and he is the one who puts his hand up ──
  add('3.71', {
    draw(ctx, t, s) {
      const al = s.w('Altman'), st = s.w('start'), wa = s.w('warning');
      look(ctx, glide(t, [[s.a - .6, [1.10, 960, 560]], [st, [1.02, 930, 540]], [wa - .5, [1.02, 940, 540]], [wa + .5, [1.0, 990, 540]], [s.b + .6, [1.04, 1000, 530]]]), (c) => B.speaker(c, t, {
        gold: s2(lin(al + .05, al + .95, t)), call: s2(lin(st - .85, st + .02, t)), w1: lin(st - .16, st + .45, t), copper: s2(lin(wa - .55, wa, t)), stop: bk(lin(wa - .42, wa + .12, t), 1.1), w2: lin(wa - .10, wa + .46, t) }));
    },
    // past the edge of the curtain into the open air
    out: carry(.34, 1.05, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => { for (let i = 0; i < 5; i++) { const x = X - 210 + i * 84, w = 88; form(c, (k) => { k.moveTo(x, -90); k.lineTo(x + w, -90); k.bezierCurveTo(x + w - 12, 380, x + w + 18, 760, x + w + 4, H + 90); k.lineTo(x + 4, H + 90); k.bezierCurveTo(x + 18, 760, x - 12, 380, x, -90); }, i % 2 ? '#4a357e' : '#38286a', sh(x + w, 0, x + 6, 0, mixHex('#7a62b4', '#ffd9a0', i / 4), .85)); } form(c, B.R4(X + 196, -90, 14, H + 180), P.g2, sh(X + 210, 0, X + 196, 0, P.g0, .9)); }, 220)),
  });

  // ── 3.72 + 3.73 the bet, the roller, and the next table ──
  add('3.72', {
    draw(ctx, t, s) { const run = s.w('run') - .02, n = s.r('3.73'), drum = -.25 + 2 * (t - run), g = (i) => glide(t, [[s.a - .4, [.55, 214, .17, 800]], [run - .2, [.35, 200, .19, 800]], [run + .5, [.75, 196, .20, 800]], [n + .75, [3.4, 152, .25, 720]], [s.b + .6, [4.6, 146, .26, 716]]].map(([q, v]) => [q, v[i]]));
      B.betRoad(ctx, t, B.betStage({ x: g(0), k: g(1), tilt: g(2), py: g(3) }), { x: drum, shake: .8 * s2(lin(run - 2.6, run - .6, t)), flee: 3.3 * Math.max(0, t - run + .34) - .5 * lin(run - .34, run + .2, t) }); },
    // past a tall poplar at the roadside, behind it lies a meadow
    out: carry(.34, 1.05, (ctx, u, dA, dB, t) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => B.poplar(c, t, X), 330)),
  });

  // ── 3.74 a big top shoots up, one pennant for every day ──
  add('3.74', {
    draw(ctx, t, s) { const g = s.a + .15, nm = s.w('Anything') - .12, two = s.w('two', 1) - .10;
      look(ctx, glide(t, [[s.a - .5, [1.06, 960, 560]], [nm + .4, [1, 960, 540]], [s.b + .8, [1.03, 960, 552]]]), (c) => B.fair(c, t, { grow: lin(g, g + 2.35, t), day: (i) => lin(g + .55 + i * .15, g + .85 + i * .15, t), name: lin(nm, nm + .5, t), tool: lin(nm + .55, nm + .95, t), bulb: (i) => lin(g + 2.3 + Math.abs(i - 7.5) * .05, g + 2.6 + Math.abs(i - 7.5) * .05, t) }));
      const u = lin(two, two + .5, t); if (u > 0) { B.clipTo(ctx, B.R4(1200, 170, 700, 176), (c) => type(c, '$2M A YEAR', 1252, 318 + 170 * (1 - xo(u)), { size: 138, color: '#24407e' })); type(ctx, 'company figure · Sept 2025', 1258, 366, { size: 28, font: 'inter', weight: 500, color: '#2a4a86', a: at(t, two + .4, .5, s2) }); } },
    // in through the entrance
    out: carry(.40, 1.05, (ctx, u, dA, dB) => B.through(ctx, soft(u), dA, dB, { a: [960, 726], b: [960, 600], k: 7, hole: (c, e) => B.mouthOf(c, -92 * (1 - s2(lin(0, .16, e))) + 130 * c3i(e)) })),
  });

  // ── 3.75 in the ring: the machine writes programs, they pile up to a house ──
  add('3.75', {
    pre: .12,
    draw(ctx, t, s) { const p = s.w('tool') - .10; look(ctx, glide(t, [[s.a - .5, [1.05, 960, 580]], [s.b + .7, [1, 960, 540]]]), (c) => B.circus(c, t, { put: (i) => lin(p + i * .235, p + .54 + i * .235, t), hit: lin(p - .3, p, t) * (1 - lin(p + 1.5, p + 1.8, t)) })); },
    // out again: it is winter, and night
    out: carry(.42, 1.05, (ctx, u, dA, dB) => B.outof(ctx, s2(u), dA, dB, { a: [960, 600], b: [960, 726], k: 7, cuts: [[(c, e) => B.mouthOf(c, 130 * (1 - s2(lin(0, .5, e)))), .60, 1]] })),
  });

  // ── 3.76 + 3.77 the rope is let go, only the tool comes down. Then we see where the tent has stood all the time ──
  const cam76 = (t, s) => glide(t, [[s.a - .5, [1, 960, 540]], [s.r('3.77') - .36, [1.02, 960, 552]], [s.r('3.77') + .82, [.40, 960, -120]], [s.b + .6, [.385, 960, -132]]]);
  add('3.76', {
    draw(ctx, t, s) { const r = s.r, sh0 = s.w('shut') - .08, z = r('3.77'), dec = s.w('December') + .05, off = s.w('twenty-six') + .05, on = s.w('sell') + .02;
      B.fair(ctx, t, { night: 1, cam: cam76(t, s), slack: lin(sh0, sh0 + .8, t), fall: lin(sh0 + .22, sh0 + 1.25, t), bulb: (i) => 1 - s2(lin(off + (7.5 - Math.abs(i - 7.5)) * .13, off + .22 + (7.5 - Math.abs(i - 7.5)) * .13, t)), shops: { on: (i) => { const q = on + (i < 5 ? 0 : .42) + .10 * Math.abs(i % 5 - 2); return s2(lin(q, q + .45, t)); }, sign: lin(z + .10, z + .85, t) },
        crew: (c) => { const lt = s2(lin(sh0 - .1, sh0 + .25, t)), k = 1 - s2(lin(sh0 + .3, sh0 + .9, t)); doer(c, 236 + 30 * (1 - k), 814, 205, { who: WHO.coder, t, flip: true, bow: .42 * k + .04, nod: .3, l: .8, r: .2, shade: .8, to: [[mix(122, 150, lt), mix(772, 690, lt)], [mix(130, 176, lt), mix(780, 716, lt)]], elbow: 1 }); } });
      const u = xo(lin(dec, dec + .5, t)) - c3i(lin(z - .5, z - .16, t)); if (u > 0) B.clipTo(ctx, B.R4(80, 120, 760, 190), (c) => type(c, 'DEC 2026', 118, 270 + 190 * (1 - u), { size: 156, color: '#dfe6ff' })); },
    // the white heap of cloth on the ground is a floe on the water
    out: carry(.36, 1.15, (ctx, u, dA, dB, t, s, n) => { const cam = cam76(t, s), S = B.iceStage(...cam78(t, n)), O = B.floe(S), heap = Array.from({ length: 40 }, (_, i) => { const a = Math.PI + i / 40 * 2 * Math.PI, y = Math.sin(a); return px(cam, [960 + 590 * Math.cos(a), 806 + (y < 0 ? 96 : 16) * y]); }), a = px(cam, [960, 780]), b = S.pt(0, 0, 0);
      B.turnsInto(ctx, soft(u), dA, dB, { a, b, k: (O[5][0] - O[11][0]) / (1180 * cam[0]), from: even(heap, 96, 0), to: even(O, 96, 0), hold: .6, melt: .4, also: [B.houseOnFloe(S)] }); }),
  });

  // ── 3.78 a house on free ground ──
  const cam78 = (t, s) => glide(t, [[s.a - .4, [118, 0]], [s.b + .6, [110, .25]]]);
  add('3.78', {
    draw(ctx, t, s) { const f = s.w('free') - .10, g = s.w('no') - .05; B.iceHouse(ctx, t, B.iceStage(...cam78(t, s)), { free: s2(lin(f, f + .45, t)), stoneLit: s2(lin(f - .2, f + .3, t)), crack: lin(g, g + .5, t), apart: lin(g + .5, s.b + .3, t) }); },
    // the piece in front floats off: it is a sheet of paper
    out: carry(.36, 1.10, (ctx, u, dA, dB, t, s) => { const O = B.floePiece(B.iceStage(...cam78(t, s)), 2, lin(s.w('no') + .45, s.b + .3, t)), a = O.reduce((q, p) => [q[0] + p[0] / O.length, q[1] + p[1] / O.length], [0, 0]); B.turnsInto(ctx, soft(u), dA, dB, { a, b: [950, 526], k: 2.9, from: even(O, 96, 0), to: even(B.sheetRect().map((p) => px(cam79(t, s.b), p)), 96, 0), hold: .6, melt: .35 }); }),
  });

  // ── 3.79 a guarantee with two empty lines. The pen comes, waits, and leaves nothing but a blot ──
  const cam79 = (t, a) => glide(t, [[a - .4, [1, 960, 540]], [a + 5.6, [1.05, 960, 570]]]);
  add('3.79', {
    draw(ctx, t, s) { const m = s.w('how', 0), l = s.w('long') - .28, [p, q] = B.BLANKS, n = (i, d = 0) => [B.BLANKS[i][0] + 390 + d, B.BLANKS[i][1] - 12], pen = [0, 1].map((i) => glide(t, [[s.a + .2, [1900, 900][i]], [m + .05, n(0)[i]], [m + 1.0, n(0, 26)[i] - 6 * i], [l - .1, n(0, 10)[i] - 14 * i], [l + .42, n(1)[i]], [s.b - .2, n(1, 10)[i]], [s.b + .5, [1500, 560][i]]]));
      look(ctx, cam79(t, s.a), (c) => B.guarantee(c, t, { pen, lift: .35 + .3 * Math.sin(t * 2.6) ** 2, drop: lin(l + .55, l + 1.15, t), lines: (i) => lin([m, l][i] - .12, [m, l][i] + .4, t) })); },
    // the empty line is a slot in a wall
    out: carry(.34, 1.10, (ctx, u, dA, dB, t, s) => { const [cx, cy, w, h] = B.SLOT, z = cam80(t, s.b), L = B.blankLine(1).map((p) => px(cam79(t, s.a), p)); B.turnsInto(ctx, soft(u), dA, dB, { a: mixV(L[0], L[2], .5), b: px(z, [cx, cy]), k: 1.42, from: even(L, 80, 0), to: even(B.R4(cx - w / 2, cy - h / 2, w, h).map((p) => px(z, p)), 80, 0), hold: .6, melt: .3, dusk: '#141338', grow: 1 }); }),
  });

  // ── 3.80 + 3.81 one slot, two sleeves ──
  const cam80 = (t, a) => glide(t, [[a - .4, [1.12, 960, 500]], [a + 2.0, [1, 960, 540]], [a + 6, [1.03, 960, 530]]]);
  add('3.80', {
    draw(ctx, t, s) { const c0 = s.w('choose'), wh = s.w('hands') - .55, y = s.r('3.81'), o = s.w('somebody') - .06, near = s2(lin(wh, wh + .75, t)), G = (k) => glide(t, k);
      look(ctx, cam80(t, s.a), (c) => B.slotWall(c, t, { scan: lin(c0 - .1, c0 + .65, t), L: at(t, s.a + .30, .9, s2) * .34 + near * .46 + G([[y - .14, 0], [y + .20, .17], [o, .17], [o + .32, 0]]), R: at(t, s.a + .52, .9, s2) * .34 + s2(lin(wh + .12, wh + .87, t)) * .46 + G([[o, 0], [o + .34, .17], [s.b + .1, .17]]) })); },
    // through the slot: on the other side is your own door
    out: carry(.32, 1.05, (ctx, u, dA, dB, t, s) => { const z = cam80(t, s.a); B.through(ctx, soft(u), dA, dB, { a: px(z, B.SLOT), b: [960, 520], k: 4.4, hole: (c, e) => { const g = 760 * c3i(e) + 40 * e - 57 * (1 - s2(lin(0, .16, e))), [x, y, w, h] = B.slotHole(g), p = px(z, [x, y]); c.roundRect(p[0], p[1], w * z[0], Math.max(1, h * z[0]), 16); } }); }),
  });

  // ── 3.82 with your back against the door: every new stone is bad news ──
  add('3.82', {
    draw(ctx, t, s) { const wave = [.80, 1.70, 2.54, 3.26].map((d) => s.a + d), T0 = ([, , , w, j]) => wave[w] + .08 + .055 * j, fl = wave.reduce((m, q) => Math.max(m, t < q ? s2(lin(q - .16, q, t)) : (1 - lin(q, q + .6, t)) ** 1.6), 0);
      look(ctx, glide(t, [[s.a - .4, [1.46, 690, 566]], [s.a + 1.4, [1.42, 716, 562]], [s.b + .5, [1.20, 810, 548]]]), (c) => B.badNews(c, t, { shove: s2(lin(s.a, s.a + .6, t)) * (1 + .12 * Math.sin(t * 7)), flash: fl, news: (i) => lin(T0(B.PAPERS[i]), T0(B.PAPERS[i]) + .62, t) })); },
    // the picture closes to a slot: back in front of the wall
    out: carry(.34, 1.05, (ctx, u, dA, dB, t, s) => { const z = cam83(t, s.b), [x, y, w, h] = B.slotHole(), p = px(z, [x, y]), q = px(z, [x + w, y + h]); B.outof(ctx, soft(u), dA, dB, { a: [960, 540], b: mixV(p, q, .5), k: W / (q[0] - p[0]), cuts: [[(c, e) => { const g = 158 * (1 - s2(lin(0, .66, e))); c.roundRect(p[0] - .3 * g, p[1] - g, q[0] - p[0] + .6 * g, q[1] - p[1] + 2 * g, 16); }, .62, 1]] }); }),
  });

  // ── 3.83 you hand it over yourself: the light behind the slot turns gold, the slot opens, five days lie there ──
  const cam83 = (t, a) => glide(t, [[a - .4, [1, 960, 540]], [a + 3.4, [1.03, 960, 526]], [a + 7, [1.06, 960, 522]]]);
  add('3.83', {
    draw(ctx, t, s) { const ov = s.w('over'), be = s.w('before'), an = s.w('anyone'), wk = s.w('week'), d0 = wk - .22, open = c3o(lin(wk - .95, wk + .10, t)) * .35 + .65 * s2(lin(wk - .95, wk + .10, t)), k = (q) => glide(t, q);
      const week = (c) => B.goldenWeek(c, t, { sun: s2(lin(wk - 1, s.b, t)), day: (i) => lin(d0 + i * .30, d0 + .60 + i * .30, t), step: s2(lin(s.w('frees'), s.b - .1, t)), walk: s2(lin(s.w('frees'), s.b - .1, t)), word: lin(s.w('yours', 1) - .30, s.w('yours', 1) + .35, t) });
      look(ctx, cam83(t, s.a), (c) => (open >= 1 ? week(c) : B.slotWall(c, t, { L: k([[s.a - .4, .80], [s.a + .05, .90], [ov + .62, 2], [ov + 1.62, 3]]), R: k([[be - .30, .10], [be + .45, .84], [an + .45, .86], [an + 1.10, 0]]), gold: s2(lin(ov + .55, ov + 1.35, t)), scan: lin(ov + .50, ov + 1.0, t), open, view: open > 0 ? week : null }))); },
    // the golden road is the light that falls out of a door on a wet morning
    out: carry(.36, 1.15, (ctx, u, dA, dB, t, s) => { const z = cam83(t, s.a), q = [[864, 470], [1056, 470], [1337, 906], [583, 906]].map((p) => px(z, p)); B.turnsInto(ctx, soft(u), dA, dB, { a: [960, 720], b: [960, 440], k: 1.06, from: edges(q), to: edges([[720, 150], [1200, 150], [1480, 720], [440, 720]]), hold: .6, melt: .5 }); }),
  });

  // ── 3.84 one of many in the morning, umbrellas from above ──
  add('3.84', {
    pre: .10,
    draw(ctx, t, s) { look(ctx, glide(t, [[s.a - .5, [1.03, 960, 550]], [s.b + .6, [1, 960, 536]]]), (c) => B.square(c, t, { flow: t - s.a + .9, sunny: s2(lin(s.a, s.b, t)) })); },
    // the yellow one of many is you, at a desk among many
    out: carry(.36, 1.10, (ctx, u, dA, dB, t, s) => { const m = B.meAt(t - s.a + .9); B.turnsInto(ctx, soft(u), dA, dB, { a: m, b: [790, 700], k: 2.4, from: even(circlePts(...m, 96, 32), 96, 0), to: even([[1010, 780], [985, 815], [905, 820], [985, 935], [635, 930], [655, 700], [640, 560], [665, 505], [720, 494], [790, 490], [815, 560], [850, 700], [960, 745]], 96, 0), hold: .6, melt: .42 }); }),
  });

  // ── 3.85 a row of desks, one of them is yours ──
  add('3.85', {
    pre: -.22,
    draw(ctx, t, s) { const m = s.w('stand'), o = s.w('company'); B.deskRow(ctx, t, stage({ x: glide(t, [[s.a - .4, .30], [m, .32], [o + .1, .10], [s.b + .8, .55]]), h: glide(t, [[m, 1.18], [o + .1, 1.62], [s.b + .8, 1.66]]), d: glide(t, [[s.a - .4, 2.45], [m, 2.60], [o + .1, 6.4], [s.b + .8, 6.7]]), yh: glide(t, [[m, 470], [o + .1, 420]]), f: 1500 }), { mine: s2(lin(s.a + .1, s.a + .7, t)) }); },
    // past a pillar, on along the tables
    out: carry(.36, 1.05, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => { form(c, B.R4(X - 120, -90, 240, H + 180), '#e4e9ee', sh(X - 120, 0, X + 60, 0, '#ffffff', .8), sh(X + 124, 0, X - 10, 0, '#7f95b0', .8)); }, 120)),
  });

  // ── 3.86 nobody wants the monthly report: two hands round it, it is shoved from seat to seat, until it lies in front of you and stays under your hands ──
  const HOPS = (s) => [s.w('shoebox') + .05, s.w('monthly') - .12, s.w('nobody') - .22, s.w('nobody') + .66], PLACE = [0, 1, 2, 3, 4].map((i) => 330 + 700 * i);
  const pack86 = (t, s) => HOPS(s).reduce((o, h, i) => { const u = s2(lin(h, h + .42, t)); return { x: o.x + (PLACE[i + 1] - PLACE[i]) * u, hop: o.hop + 10 * Math.sin(Math.PI * u) }; }, { x: PLACE[0], hop: 0 });
  const cam86 = (t, s) => { const h = HOPS(s); return glide(t, [[s.a - .5, 600], [h[0], 700], [h[0] + .62, 1080], [h[1] + .62, 1780], [h[2] + .62, 2480], [h[3] + .66, 3060], [s.b + .8, 3110]]); };
  const seat86 = (t, s, gone = 0) => { const h = HOPS(s), f = (a, d) => s2(lin(a, a + d, t)); return (i) => { const g = h[i - 1], q = h[i]; return { open: i < 1 ? 1 : f(g - .04, .28) * (i < 4 ? 1 : 1 - f(g + .80, .20)), hold: i < 1 ? 1 : i < 4 ? f(g + .38, .20) : 0, lay: i < 4 ? 0 : f(g + .36, .42) * (1 - gone), ...(i < 4 && { push: f(q - .10, .22) * (1 - f(q + .26, .36)), letR: f(q + .06, .30), letL: f(q + .19, .36), away: f(q + .34, .46) }) }; }; };
  const draw86 = (ctx, t, s, only, gone) => { const p = pack86(t, s), h = HOPS(s); B.reportTable(ctx, t, { cam: cam86(t, s), at: p.x, hop: p.hop, only, seat: seat86(t, s, gone), glow: s2(lin(h[3] + .3, h[3] + .9, t)) }); };
  add('3.86', {
    draw(ctx, t, s) { draw86(ctx, t, s); },
    // the packet stays in front of us, the room behind it changes, your hands stay behind with the room
    out: carry(.36, 1.05, (ctx, u, dA, dB, t, s, n) => { const e = soft(u), gone = s2(lin(.16, .46, u)); B.pan(ctx, e, (c) => draw86(c, t, s, 'room', gone), (c) => draw87(c, t, n, 0), [1, 0], (c, X) => form(c, B.R4(X - 90, -90, 180, 900), '#dfe8ec', sh(X + 92, 0, X - 40, 0, '#8fb0c4', .8), sh(X - 90, 0, X, 0, '#ffffff', .7)), 90); B.packet(ctx, mix(W / 2 + pack86(t, s).x - cam86(t, s), 560, e), mix(836, 826, e), .92); if (e < 1) { ctx.save(); ctx.translate(-(W + 180) * e, 0); draw86(ctx, t, s, 'front', gone); ctx.restore(); } }),
  });

  // ── 3.87 on a Tuesday the stack goes through the light and comes out as one page ──
  const draw87 = (ctx, t, s, pack = 1, sheet = 1) => { const m = s.w('newest'), r = s.w('model') + .10; look(ctx, glide(t, [[s.a + .3, [1, 960, 540]], [r, [1, 960, 540]], [s.b + .2, [1.05, 1010, 552]]]), (c) => B.tuesday(c, t, { pack, sheet, tear: lin(s.a + .16, s.a + .86, t), lit: s2(lin(m - .08, m + .3, t)), run: lin(r, r + 1.05, t) })); };
  add('3.87', {
    draw(ctx, t, s) { draw87(ctx, t, s); },
    // down to the sheet that came out of the gate, until the camera lies just above it
    out: carry(.34, 1.0, (ctx, u, dA, dB, t, s, n) => { const z = glide(t, [[s.w('model') + .10, [1, 960, 540]], [s.b + .2, [1.05, 1010, 552]]]), q = view88(t, n), v = q.look, cam = q.cam, on = (p) => px(v, p); const e = soft(u), old = e <= 0 ? dA : (c) => draw87(c, t, s, 1, 1 - s2(lin(.16, .30, e))); B.turnsInto(ctx, e, old, dB, { a: px(z, [1501, 771]), b: on(B.onPage(cam)(0, -270)), k: 5.4, from: edges([[1300, 828], [1336, 748], [1668, 748], [1696, 828]].map((p) => px(z, p))), to: edges(B.PAGE(cam).map(on)), hold: .6, melt: .2 }); }),
  });

  // ── 3.88 you check every line: the camera lies just above the paper and gives way to your ruler, at the end it rises ──
  const scan = (e) => s2(lin(.60, .97, e));
  const view88 = (t, s) => { const c0 = s.r('3.88') + .16, n = B.LINES.length, d = .285, top = s.r('3.89') - .17, q = (t - c0) / d, i = Math.floor(q), row = clamp(i + s2(lin(.40, 1, q - i)), 0, n - 1); return { row, done: (k) => lin(c0 + d * k, c0 + .20 + d * k, t), cam: B.checkCam(row, s2(lin(top - .74, top, t))), look: glide(t, [[s.a - .5, [1.04, 940, 540]], [s.b + .6, [1, 960, 540]]]) }; };
  add('3.88', {
    pre: .32,
    draw(ctx, t, s) { const v = view88(t, s); look(ctx, v.look, (c) => B.checkPage(c, t, v.cam, v)); },
    // the page is the one on your screen: a line of light reads it in
    out: carry(.36, 1.05, (ctx, u, dA, dB) => B.outof(ctx, soft(u), dA, dB, { a: [895, 420], b: [960, 470], k: 1.74, cuts: [[(c, e) => { const [p, q, r, v] = B.screenQuad(-.25, 260 * (1 - s2(lin(0, .56, e)))), y = scan(e); trace(c, [mixV(p, v, y), mixV(q, r, y), r, v]); }, .985, 1]], over: (c) => { const e = soft(u), y = scan(e); if (y <= 0 || y >= 1) return; const [p, q, r, v] = B.screenQuad(-.25), l = [mixV(p, v, y), mixV(q, r, y)]; halo(c, ...mixV(...l, .5), 420, '#ffffff', .5 * Math.sin(Math.PI * y)); c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.beginPath(); trace(c, l, false); c.stroke(); c.restore(); } })),
  });

  // ── 3.89 you turn the screen, and the light goes over to her face ──
  add('3.89', {
    pre: -.20,
    draw(ctx, t, s) { const q = s.w('turn') + .02, sh0 = s.w('show') - .30; look(ctx, glide(t, [[s.a - .5, [1.05, 930, 520]], [q, [1.03, 930, 524]], [q + 1.3, [1.03, 990, 524]], [s.b + .6, [1.07, 1010, 520]]]), (c) => B.screenTurn(c, t, { turn: glide(t, [[q + .28, -.25], [q + .56, -.46], [q + 1.60, 1]]), see: s2(lin(q + 1.22, q + 1.80, t)), lean: s2(lin(sh0, sh0 + .8, t)) })); },
    // past the pillar: a month later, morning
    out: carry(.36, 1.05, (ctx, u, dA, dB) => B.pan(ctx, soft(u), dA, dB, [1, 0], (c, X) => form(c, B.R4(X - 110, -90, 220, H + 180), '#8a5f86', sh(X - 110, 0, X, 0, '#1d1f58', .95), sh(X + 112, 0, X - 20, 0, '#ffe9c4', .95)), 110)),
  });

  // ── 3.90 they come with their own boxes ──
  add('3.90', {
    draw(ctx, t, s) { const st = s.w('people') - .35, adv = (i, q = t) => -1 + s2(lin(st + i * .11, st + .95 + i * .11, q)), gv = s.w('desk') + .15; look(ctx, glide(t, [[s.a - .5, [1.05, 980, 560]], [s.b + .6, [1, 960, 540]]]), (c) => B.queue(c, t, { adv, amp: (i) => clamp(6 * (adv(i, t + .05) - adv(i, t - .05))), give: lin(gv - .1, gv + .95, t), push: lin(gv + .425, gv + 1.5, t) })); },
    // the picture on the wall behind them is the chart of the company
    out: carry(.34, 1.10, (ctx, u, dA, dB) => { const [x, y, w, h] = B.POSTER; B.through(ctx, soft(u), dA, dB, { a: [x + w / 2, y + h / 2], b: [960, 540], k: W / w, far: 0, melt: .25, hole: (c, e) => c.rect(x - 6 * e, y - 6 * e, w + 12 * e, h + 12 * e) }); }),
  });

  // ── 3.91 + 3.92 all lines leave their boxes and hang on you, they get warm, a hand lies in yours ──
  add('3.91', {
    draw(ctx, t, s) { const b0 = s.w('title') - .12, w0 = s.w('know') - .16, me = s.w('you') - .10, c0 = s.w('looked') - .62; look(ctx, glide(t, [[s.a - .6, [1.02, 960, 540]], [w0, [1.04, 960, 552]], [c0, [1.03, 960, 556]], [c0 + 1.0, [.88, 960, 560]], [s.b + 1, [.86, 960, 560]]]), (c) => B.chart(c, t, { bend: (i) => s2(lin(b0 + i * .055, b0 + .95 + i * .055, t)), warm: (i) => lin(w0 + i * .06, w0 + .60 + i * .06, t), mine: s2(lin(me, me + .5, t)) }));
      const cl = lin(c0, c0 + 1.0, t); if (cl > 0) B.clasp(ctx, 960, 624, .86, { close: cl, t }); },
    // the warm lines run out of your hands, through the ground and up your house: they are the ivy
    out: carry(0, 1.12, (ctx, u, dA, dB, t) => B.rootsUp(ctx, u, dA, dB, t)),
  });
  return shots;
};
