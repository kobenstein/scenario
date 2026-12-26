// scenes/sH.mjs · film 113 · the hook, H.01 to H.35 (0:00 to 1:42). Places and things: lib/sH_parts.mjs; here only what happens when.
import {
  H, STRIDE, W, P,                                          // sizes and colours
  at, bk, c3i, c3o, clamp, glide, lin, mix, osc, q4, s2, xo,      // time
  blob, circlePts, form, limb, orb, rgba, sh, halo,         // shapes and light
  canvas, freeze, layer, memo, scaled, stage,               // sheets and space
  personF, personS, personT, type,                          // people and words
} from '../lib/kit.mjs';
import { WHO } from '../lib/props.mjs';
import * as S from '../lib/sH_parts.mjs';

export default () => {
  const shots = [], add = (id, o) => shots.push({ id, ...o }), sky = '#091238';
  const soft = (x) => .55 * s2(x) + .45 * q4(x);         // when a whole picture moves: a pure quart is faster than the eye can follow
  const nextPage = () => memo('nextPage', () => canvas(W, H));      // scratch canvas for the picture that comes
  // a figure fades as one flat layer: its legs must not shine through the coat
  const fade = (ctx, a, fn) => { if (a <= 0) return; if (a >= 1) { ctx.save(); fn(ctx); return ctx.restore(); } const [im, b] = memo('fadePage', () => canvas(W, H)); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H); fn(b); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(im, 0, 0); ctx.restore(); };

  // H.01 · night harbour: only a sliver of the sun is up, the fine circle shows how big it will be
  const line1 = () => S.word('THE BIGGEST AI BOOM', 194, P.cream, { gap: [18, rgba(sky, .8)] }, sh(0, 30, 0, -120, '#ffdf9c', .55)), line2 = () => S.word('HAS BARELY BEGUN', 194, '#ffcf48', { gap: [18, rgba('#0d1848', .8)] }, sh(0, 20, 0, -90, '#fff0ae', .8), sh(0, -150, 0, -60, '#f0a83a', .5)), hot = () => S.word('HAS BARELY BEGUN', 194, '#fff3c0', { key: 'hot' });
  add('H.01', {
    draw(ctx, t, s) {
      const big = s.w('biggest'), boom = s.w('boom'), bare = s.w('barely'), run = c3o(lin(big - .12, big + .8, t)), pulse = lin(boom, boom + .9, t), go = at(t, bare, .5, c3o), glow = go * (.72 + .28 * Math.exp(-3 * Math.max(0, t - bare - .3))), dream = Math.min(1.03, bk(lin(big - .06, big + .62, t), .7)) * (1 - s2(lin(bare - .10, bare + .26, t))), trail = mix(mix(.52, 1, s2(lin(bare + .16, bare + 1.05, t))), 1, clamp(dream)), k = glide(t, [[0, 0], [5.6, 1]]);
      S.harbour(ctx, t, { sun: .088 + .012 * go + .002 * Math.sin(t * 1.3), ring: mix(.055, 1, run), ringA: .5, glow, trail, dream, day: .34 * clamp(dream), cam: { z: 1 + .06 * k, y: -8 * k, x: osc(t, 5) }, boat: { y: 852 - 14 * k, s: .56 - .02 * k },
        sky: (c) => {
          if (pulse > 0 && pulse < 1) for (const d of [0, .16]) { const u = clamp(pulse - d); if (u <= 0) continue; c.save(); c.strokeStyle = rgba('#ffd97e', .7 * (1 - u) ** 2); c.lineWidth = 5 * (1 - u) + 1; c.beginPath(); c.arc(S.SUN.x, S.SUN.y, S.SUN.r * (1 + .5 * c3o(u)), 0, 7); c.stroke(); c.restore(); }
          S.put(c, line1(), 960, 292); halo(c, 960, 430, 900, P.g2, .5 * glow, { flat: .22, grain: .3 }); S.put(c, line2(), 960, 474); S.put(c, hot(), 960, 474, { a: .75 * Math.exp(-2.2 * Math.max(0, t - bare - .35)) * go });
        } });
    },
    // the light opens like a fan from the sun: night folds away to both sides, the gold on the water becomes the stone path
    out: { k: 'fn', lead: .42, dur: .95, fn: (ctx, u, dA, dB) => {
      const an = Math.PI * 1.004 * q4(u), y0 = S.HZ - 2, L = 2600, edge = (q, a) => [960 + q * Math.sin(a) * L, y0 + Math.cos(a) * L]; if (an >= Math.PI) return dB(ctx); dA(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(960, y0); for (let i = 0; i <= 16; i++) ctx.lineTo(...edge(-1, an * (1 - i / 8))); ctx.closePath(); ctx.clip(); dB(ctx); ctx.restore();
      for (const q of [-1, 1]) for (const [w, a] of [[.09, .22], [.045, .35], [.016, .9]]) form(ctx, [[960, y0], edge(q, an - w), edge(q, an + .006)], rgba('#fff0b8', a * Math.sin(Math.PI * clamp(u / .85))));
    } },
  });

  // H.02 · five people you know walk towards us out of the low sun
  const moleCam = (s, t) => stage({ h: 1.1, d: 5, yh: glide(t, [[s.r('H.02') - .4, 640], [s.r('H.02') + .75, 470], [s.r('H.03') + .4, 462]]), f: glide(t, [[s.r('H.02') - .4, 1440], [s.r('H.03') + .3, 1530]]) });
  // the count of H.03: when number i + 1 lands, how its hand comes up
  const count = (s) => ['count', 'ones', 'really', 'use', 'artificial'].map((w) => s.w(w)), hands = (s, t) => { const n = count(s), a = s.r('H.03'); return { rise: (i) => xo(lin(a - .02 + .05 * i, a + .62 + .05 * i, t)), num: (i) => bk(lin(n[i] - .16, n[i] + .16, t), 1.1), on: (i) => at(t, n[i] - .02, .28, s2), look: (i) => .8 * Math.sin(Math.PI * lin(n[i] - .22, n[i] + .2, t)) }; };
  add('H.02', {
    draw(ctx, t, s) { const see = s.w('see'); S.mole(ctx, t, moleCam(s, t), { up: glide(t, [[s.a - .4, 56], [s.b, 236]]), ph: t * .78, tint: (i) => at(t, see - .05 + i * .22, .5, s2), name: (i) => lin(see + .12 + i * .22, see + .5 + i * .22, t) }); },
    out: { k: 'fn', lead: .38, dur: .74, fn: (ctx, u, dA, dB, t, s) => {         // every figure widens into a stripe of its own colour
      dA(ctx); const G = moleCam(s, t), box = (i) => { const e = q4(clamp(u * 1.35 - .07 * Math.abs(i - 2))), x = S.knownAt(G, i)[0], v = c3o(clamp(e * 1.5)); return [mix(x - 40, i * 384, e), mix(640, 0, v), mix(x + 40, i * 384 + 384, e), mix(640, H, v)]; }; S.panels(ctx, t, { box, ...hands(s, t) });
    } },
  });

  const LIFT = .48;             // so long before "Now count the whole world" the lit tile leaps out of its row
  // H.03 + H.04 · five hands, five phones, the same tile, counted 1 to 5 · then into the fifth phone: the app is still wrapped and sealed, four of five go out
  const row = (i) => [150 + 118 * i, 806];
  add('H.03', {
    draw(ctx, t, s) {
      const a4 = s.r('H.04'), H4 = hands(s, t), e = soft(lin(a4 - .42, a4 + .62, t)), z = Math.exp(Math.log(3.3) * e) * (1 + .03 * s2(lin(a4, s.b, t))), dn = s.w("doesn't"), off = (i) => (i ? at(t, dn - .10 + .09 * (4 - i), .16, s2) : 0), cx = mix(1725, 1300, e), cy = mix(649, 452, e), film = s2(lin(a4 - .1, a4 + .4, t)), left = 1536 - 1700 * s2(lin(a4 - .1, a4 + .45, t));
      scaled(ctx, cx - 1725 * z, cy - 649 * z, z, (c) => { S.panels(c, t, { ...H4, num: (i) => (i < 4 ? H4.num(i) : e > 0 ? 0 : H4.num(4)), on: (i) => H4.on(i) * (i < 4 ? 1 : 1 - .85 * off(4)), box: (i) => (i < 4 ? [i * 384, 0, Math.min(i * 384 + 384, left), H] : [left, 0, 2520, H]), mid: (i) => i * 384 + 192, view: [1725 - (cx + 40) / z, 1725 + (W + 40 - cx) / z] }); });
      if (film > 0) S.wrapped(ctx, cx, cy, 72.6 * z, { t, film, seal: bk(lin(s.w('unopened') - .14, s.w('unopened') + .16, t), 1.2), dust: film, glint: lin(a4 - .1, a4 + 1.2, t) });
      // the big number turns over once, like a sign, when the fourth tile is out: 5 → 1
      if (e > 0) { const f = q4(lin(a4 - .36, a4 + .5, t)), v = s2(lin(dn + .30, dn + .56, t)), k = mix(400, 640, f), look = (d) => S.word(String(d), 640, '#ffd04e', {}, sh(0, 30, 0, -360, '#e2902f', .85), sh(0, -470, 0, -270, '#fff3bf', .8)), w5 = look(5).w, w1 = look(1).w; scaled(ctx, mix(1728, 196 + w5 / 2, f) - .5 * (w5 - w1) * f * v, mix(372, 690, f), k / 640, (c) => { c.scale(Math.max(.02, Math.abs(Math.cos(Math.PI * v))), 1); S.put(c, look(v < .5 ? 5 : 1), 0, 0); });
        for (let i = t < s.b - LIFT ? 0 : 1; i < 5; i++) { const g = q4(lin(a4 - .30 + .03 * i, a4 + .48 + .03 * i, t)), [x, y] = row(i), q = off(i); S.tile(ctx, mix(cx + (384 * i - 1536) * z, x, g), mix(cy + [4, 22, -6, 18, 0][i] * z, y, g) - 60 * Math.sin(Math.PI * g), mix(72.6 * z, 46, g) * (1 - .16 * q) * (i ? 1 : 1 + .16 * at(t, dn + .3, .3, s2)), { on: 1 - q, a: clamp(g * 60) }); } }
    },
    fast: (s) => [[s.r('H.04') - .25, s.r('H.04') + .4]],
    // the one lit tile is a ball: it leaps out of the row, we look up after it, the green wall sinks away like a hill and up in the sky the ball grows into the whole world
    out: { k: 'fn', lead: LIFT, dur: 1.32, fn: (ctx, u, dA, dB, t, s) => {
      const e = .35 * s2(u) + .65 * q4(u), D = 1580 * e, top = -430 + D, xc = 1240, R = 2700; sky05(ctx, t, s, -330 * (1 - e));
      ctx.save(); ctx.beginPath(); ctx.arc(xc, top + R, R, 0, 7); ctx.clip(); ctx.save(); ctx.translate(0, D); dA(ctx); ctx.restore(); form(ctx, [[-20, top - 10], [W + 20, top - 10], [W + 20, top + 520], [-20, top + 520]], null, sh(0, top - 10, 0, top + 460, '#cfe07a', .75)); ctx.restore();
      globe05(ctx, t, s);
    } },
  });

  // H.05 – H.07 · the ball is a planet full of people · water rises until only one fifth is left in the light · "4 IN 5" stands in the water
  const YL = 366;
  // where the ball is: tile in the row → world in the sky (on "world") → up out of the sea, to the left of the words
  const ball05 = (t, s) => { const a = s.r('H.05'), w = s.T.G('world', 0, a), six = s.r('H.06'), f5 = s.T.G('five', 0, six), sev = s.r('H.07'), eight = s.r('H.08'), go = a - LIFT, [x0, y0] = row(0);
    const r = Math.exp(glide(t, [[go, Math.log(53.4)], [go + .10, Math.log(52)], [w - .30, Math.log(340)], [w + .1, Math.log(350)], [six + .1, Math.log(356)], [f5 + .35, Math.log(462)], [eight + .5, Math.log(476)]]));
    const cx = glide(t, [[go, x0], [go + .10, x0 - 5], [w - .36, 960], [six, 960], [f5 + .5, 610], [sev - .5, 596], [sev + .3, 424], [eight + .5, 410]]), cy = glide(t, [[go, y0], [go + .10, y0 + 7], [go + .52, 452], [w - .22, 552], [w + .1, 546], [six + .1, 546], [f5 + .35, 594], [eight + .5, 602]]);
    return { a, w, six, f5, go, r, cx, cy, spin: .05 * (t - a) + .10 * Math.sin(t * .2) - 2.6 * (1 - c3o(lin(go + .08, w + .15, t))), face: 1 - s2(lin(go + .22, go + .74, t)) }; };
  const level05 = (t, s) => { const six = s.r('H.06'); return mix(1240, YL, s2(lin(six - .1, s.T.G('five', 0, six) + .25, t))) + 4 * Math.sin(t * .9); };
  const sky05 = (ctx, t, s, dy = 0) => { const { cx } = ball05(t, s), lv = level05(t, s), hz = Math.min(lv, 1080), low = lin(1080, YL, lv), X = t < s.r('H.06') ? 960 : cx; S.day(ctx, t, { x: (X - 960) * .6, hz: hz + dy, tall: mix(1080, 640, low), sun: [X, hz + 20 + dy, 620 + 120 * low], n: 4 }); };
  const globe05 = (ctx, t, s) => { const { a, w, f5, r, cx, cy, spin, face } = ball05(t, s), lv = level05(t, s); S.planet(ctx, cx, cy, r, { t, line: lv < H ? lv : cy + r + 20, spin, people: lin(a + .16, w + .28, t), known: lin(a - .06, a + .5, t), phones: at(t, f5, .8, s2) });
    if (face > 0) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(spin + .05 * LIFT - .10 * Math.sin((a - LIFT) * .2) + 2.6); S.tile(ctx, 0, 0, r, { a: face }); ctx.restore(); } };
  add('H.05', {
    draw(ctx, t, s) {
      const f5 = s.w('five', 0), sev = s.r('H.07'), lv = level05(t, s);
      sky05(ctx, t, s); S.water(ctx, t, lv, 0); globe05(ctx, t, s); S.water(ctx, t, lv, 1, { a: .22 }); if (lv < 900) S.bubbles(ctx, t, 34, lv + 10, { a: .7 * lin(900, 600, lv) });
      // the words: above the water golden, below it blue and shifted, as water shows things
      // "4 IN 5" drops into the sea, dives and settles so that only its top looks out
      const still = s.w('still'), big = s.w('four', 1), dt = t - big, u = lin(big - .24, big, t), dive = dt < 0 ? -760 * (1 - u * u) : 104 * Math.sin(dt * 7.6) * Math.exp(-3.6 * dt), tilt = dt < 0 ? -.03 : -.03 * Math.cos(dt * 5) * Math.exp(-3 * dt), num = (col, k, ...st) => S.word('4 IN 5', 440, col, { key: k }, ...st), X = 1404;
      const cut = (hi, fn) => { ctx.save(); ctx.beginPath(); hi ? ctx.rect(-50, -50, W + 100, lv + 52) : ctx.rect(-50, lv + 2, W + 100, H); ctx.clip(); if (!hi) ctx.translate(26 + 5 * Math.sin(t * 1.9), 0); fn(ctx, hi); ctx.restore(); };
      if (u > 0) { cut(1, (c) => S.put(c, num('#f6ab1f', 'hi', sh(0, 0, 0, -230, '#c7641a', .75), sh(0, -330, 0, -190, '#ffd768', .7)), X, 604 + dive, { rot: tilt })); cut(0, (c) => S.put(c, num('#b4cfff', 'lo', sh(0, 20, 0, -170, '#5b86dc', .9)), X, 604 + dive, { rot: tilt })); ctx.save(); ctx.globalAlpha *= s2(u * 3); S.water(ctx, t, lv, 1, { a: 0 }); ctx.restore(); S.splash(ctx, X, lv, 350, lin(0, .85, dt)); }
      const l1 = at(t, f5 + .3, .5), l2 = at(t, still - .05, .5), go = q4(lin(big - .55, big - .05, t)); if (l1 > 0) { ctx.save(); ctx.beginPath(); ctx.rect(900, 120, 900, 150); ctx.clip(); type(ctx, 'use it', 1064, 250 + 130 * (1 - l1) - 190 * go, { size: 132, color: '#14337f' }); ctx.restore(); }
      if (l2 > 0) { const y = mix(560, 768, go); ctx.save(); ctx.beginPath(); ctx.rect(900, y - 130, 1000, 166); ctx.clip(); type(ctx, "still don't use it", 1064, y + 150 * (1 - l2), { size: mix(132, 118, go), color: '#cfe0ff' }); ctx.restore(); }
      const so = at(t, still, .5); if (so > 0) type(ctx, 'Microsoft · June 2026 · generative AI, ages 15–64', 1064, 846 + 10 * (1 - so), { size: 27, font: 'inter', weight: 500, color: '#a9c2f4', a: so });
    },
    fast: (s) => [[s.a, s.w('world') + .1]],
    out: { k: 'fn', lead: .40, dur: .86, fn: (ctx, u, dA, dB, t) => { const e = q4(u), y = -H * e; ctx.save(); ctx.translate(0, y); dA(ctx); ctx.restore(); ctx.save(); ctx.translate(0, y + H); ctx.beginPath(); ctx.rect(0, 0, W, H + 4); ctx.clip(); dB(ctx); ctx.restore(); S.murk(ctx, y + H, s2(u * 5) * (1 - s2(lin(.55, 1, u)))); S.bubbles(ctx, t * 3, 40, -40, { a: .8 * Math.sin(Math.PI * u), seed: 9 }); } },
  });

  // H.08 · we dive along the dark flank: billions, row under row
  const LET = [...'BILLIONS'];
  add('H.08', {
    draw(ctx, t, s) {
      const b = s.w('billions'); S.flank(ctx, t, 40 + 160 * (t - s.a) + 40 * s2(lin(s.b - .6, s.b, t)), (c) => {
        let x = 300; LET.forEach((l, i) => { const q = S.word(l, 400, '#e6eeff', { key: 'deep' }, sh(0, 20, 0, -230, '#6f96e8', .85)), u = Math.min(1, xo(lin(b - .18 + .035 * i, b + .5 + .035 * i, t)) / .999); S.put(c, q, x + (1 - u) * 1500 - 38 * (t - b), 596 - 60 * (t - b) + 16 * Math.sin(t * 1.5 - i * .55), { align: 'left', rot: .035 * Math.sin(t * 1.3 - i * .6) }); x += q.w + 8; });
      }); S.bubbles(ctx, t, 26, -40, { a: .55, seed: 5 });
    },
    out: { k: 'fn', lead: .64, dur: 1.28, fn: (ctx, u, dA, dB) => { const y = H * soft(u); ctx.save(); ctx.translate(0, y); dA(ctx); ctx.restore(); ctx.save(); ctx.translate(0, y - H); ctx.beginPath(); ctx.rect(0, -4, W, H + 5); ctx.clip(); dB(ctx); ctx.restore(); S.murk(ctx, y, s2(u * 3) * (1 - s2(lin(.62, .95, u)))); } },
  });

  // H.09 · up again, out of the water: the lit tip is a printing press, every front page says AI
  const cam09 = (t, s) => { const a = s.r('H.09'), one = s.T.G('one', 0, a); return glide(t, [[a - .1, [1, 960, 540]], [a + .95, [1.86, 1392, 318]], [s.T.G('so far', 0, a) - .1, [1.92, 1360, 322]], [one + .1, [1.24, 672, 610]], [s.r('H.10') + .5, [1.27, 660, 616]]]); };
  // the planet in the sea, on the screen: middle x y, radius r, waterline. After the headlines the camera pulls back and the other four fifths come up too
  const tip = (t, s) => { const a = s.r('H.10'), [z, X, Y] = cam09(t, s), k = soft(lin(a - PULL, a + .68, t)), up = mix(268 / 900, 698 / 330, soft(lin(a - .12, a + 1.05, t))), r = Math.exp(mix(Math.log(900 * z), Math.log(330), k)), line = mix(540 + (936 - Y) * z, 806, k); return { x: mix(960 + (505 - X) * z, 1372, k), y: line + (1 - up) * r, r, line, up, spin: (.52 + .004 * (t - s.r('H.09'))) * (1 - s2(lin(a - PULL, a + 1.05, t))) }; }, PULL = .48;
  add('H.09', {
    draw(ctx, t, s) {
      const { x, r, line, up, spin } = tip(t, s), z = r / 900, X = 505 - (x - 960) / z, Y = 936 - (line - 540) / z, top = 936 - 900 * up, run = .38 * (t - s.a) + .9 * c3o(lin(s.a - .2, s.a + .8, t)), hz = 936 + (540 - Y) * .5 * z;
      const glow = at(t, s.w('one'), .6) * (1 - s2(lin(s.b - PULL, s.b - PULL + .4, t))), off = lin(s.b - PULL - .1, s.b - PULL + .5, t);             // off: the last pages fly away, the press sinks behind the hill
      S.day(ctx, t, { x: (960 - X) * .16, hz, tall: Math.max(1000 + 160 * (z - 1), hz + 20), sun: [x, H / 2 + (900 - Y) * z, 820], n: 3 }); S.water(ctx, t, line, 0, { rays: 0 });
      scaled(ctx, W / 2, H / 2, z, (c) => { c.translate(-X, -Y); S.planet(c, 505, top + 900, 900, { t, line: 936, spin, rows: 1 }); c.save(); c.beginPath(); c.rect(-900, -900, 2800, 2600); c.arc(505, top + 900, 899, 0, 7); c.clip('evenodd'); S.press(c, 527, top + 6 + 300 * s2(off), .62, t, t * 3); c.restore(); S.web(c, t, run, clamp(.25 + 1.1 * lin(s.a - .3, s.a + .7, t)), off ** 2);
        if (glow > 0) { c.save(); c.beginPath(); c.rect(200, 740, 700, 172); c.clip(); S.put(c, S.word('1 IN 5', 190, '#14245f', { key: 'hill' }, sh(0, 10, 0, -120, '#2c4fae', .6)), 515, 888 + 170 * (1 - glow)); c.restore(); } });
      S.water(ctx, t, line, 1, { a: .3 });
    },
    // evening falls on the same planet in the same sea
    out: { k: 'fn', lead: PULL, dur: PULL + .62, fn: (ctx, u, dA, dB) => { const v = s2(lin(.26, .86, u)), [im, b] = nextPage(); dA(ctx); if (v <= 0) return; b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H); dB(b); ctx.save(); ctx.globalAlpha *= v; ctx.drawImage(im, 0, 0); ctx.restore(); } },
  });

  // H.10 + H.11 · the whole planet rises from the sea and its dark part gets a golden outline · then down to one of the four: you
  const ME = 36, MA = ME / 56 * 2 * Math.PI, turn = (s) => s.r('H.12') - .06, youAt = [1190, 842, 546];
  // you turn round where you stand: front, profile, back; the world behind you changes meanwhile
  const youTurns = (ctx, t, s, [x, y, h] = youAt) => { const m = turn(s); t < m ? personT(ctx, x, y, h, { ...WHO.you, t, u: 1 - s2(lin(m - .44, m, t)), side: -1, l: .8, r: .5 }) : personT(ctx, x, y, h, { ...WHO.you, t, u: s2(lin(m, m + .46, t)), side: -1, back: 1, l: 1, r: .4, nod: .5 * s2(lin(m + .9, m + 1.4, t)) }); };
  add('H.10', {
    draw(ctx, t, s) {
      const four = s.w('four'), come = s.w('still'), h11 = s.r('H.11'), you = s.w('you'), T = tip(t, s), e = q4(lin(h11 - .22, you + .62, t)), r = Math.exp(mix(Math.log(T.r), Math.log(3000), e)), cy = T.y + 7 * Math.sin(t * 1.1) * lin(s.a + .6, s.a + 1.4, t), foot = [mix(T.x + T.r * Math.sin(MA), 1190, e), mix(cy - T.r * Math.cos(MA), 842, e)];
      const ball = (c) => { c.save(); c.translate(...foot); c.rotate((2 * Math.PI - MA) * e); S.planet(c, -r * Math.sin(MA), r * Math.cos(MA), r, { t, light: .2, spin: T.spin, inner: lin(s.a + .1, s.a + 1, t), edge: c3o(lin(come - .15, come + .75, t)), you: ME, skip: t > turn(s) - .4 ? ME : null, phones: 1 - e }); c.restore(); };
      if (e < .97) S.riseSea(ctx, t, T.x, cy, T.r, { hz: T.line, run: 1 - lin(four + .5, h11, t) }, (c) => {
        const x = 104 - 1150 * c3i(lin(0, .62, e)), rise = (key, w, y, ...look) => { const u = at(t, w - .14, .62); if (u > 0 && e < .62) S.put(c, S.word(key, 270, ...look), x, mix(1020, y, u), { align: 'left' }); }; rise('STILL', come, 400, P.cream, {}, sh(0, 30, 0, -170, '#f7a987', .7)); rise('TO COME', s.w('to come'), 640, '#ffd04e', {}, sh(0, 30, 0, -170, '#e98a3c', .8)); if (e <= 0) ball(c);
      });
      if (e > 0) { ctx.save(); ctx.globalAlpha *= s2(e * 1.5); ctx.fillStyle = '#070d33'; ctx.fillRect(-20, -20, W + 40, H + 40); ctx.restore(); ball(ctx); } fade(ctx, s2(lin(turn(s) - .5, turn(s) - .4, t)), (c) => youTurns(c, t, s));
    },
    fast: (s) => [[s.r('H.11') - .1, s.w('you') + .5]],
    out: { k: 'fn', lead: .50, dur: .86, fn: (ctx, u, dA, dB, t, s) => {
      const e = q4(u), arc = (x) => 3842 - Math.sqrt(9e6 - (x - 1190) ** 2), edge = (x) => mix(arc(x), 838, s2(u * 1.6)), row = (f) => Array.from({ length: 25 }, (_, i) => { const x = -40 + 2000 * i / 24; return [x, f(x)]; }), draw = (L) => { ctx.beginPath(); L.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); };
      dA(ctx); ctx.save(); draw([...row((x) => edge(x) - 960 * e), ...row((x) => Math.max(edge(x) + 420 * e, arc(x) + 260 * u)).reverse()]); ctx.closePath(); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.globalAlpha *= lin(0, .1, u) * (1 - s2(lin(.7, 1, u))); ctx.strokeStyle = '#ffe39c'; ctx.lineWidth = 9 - 3 * e; draw(row(edge)); ctx.stroke(); ctx.restore(); youTurns(ctx, t, s);
    } },
  });

  // H.12 · the golden line under your feet straightens into the edge of a quay: the ferry leaves without you
  const shadow = (col, o) => (c) => personF(c, 0, 0, 1000, { ...S.dark('you', col), arms: 'down', back: 1, ...o });
  add('H.12', {
    draw(ctx, t, s) { const late = s.w('late'), alone = t < s.b - .44; S.quayside(ctx, t, { gone: lin(s.a - .5, s.b + 1.4, t), ramp: bk(lin(s.a + .1, late, t), .6) }); S.drop(ctx, 1190, 850, 546, shadow('#16265e', { t }), { len: .30, dx: -.3, a: .34 * (1 - lin(s.b - .6, s.b - .4, t)) }); if (alone) youTurns(ctx, t, s); },
    // the harbour was a painted backdrop: it is pulled up, behind it stands the podium; you stay where you are
    out: { k: 'fn', lead: .44, dur: 1.16, fn: (ctx, u, dA, dB, t) => { const y = -(H + 90) * soft(u); dB(ctx); ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 60 + y + 40); ctx.clip(); ctx.translate(0, y); dA(ctx); ctx.restore(); form(ctx, [[-60, H + y + 40], [W + 60, H + y + 40], [W + 60, H + y + 130], [-60, H + y + 130]], null, sh(0, H + y + 40, 0, H + y + 130, '#0c0828', .8)); form(ctx, [[-60, H + y + 10], [W + 60, H + y + 10], [W + 60, H + y + 46], [-60, H + y + 46]], '#8a5a34', sh(0, H + y + 8, 0, H + y + 40, '#ffd9a2', .9)); youBack(ctx, t, s2(u * 1.1)); } },
  });

  // H.13 + H.14 · the winners are already picked, the confetti is being swept up · they were cardboard: block 1 opens, a microphone stands ready to launch
  const youBack = (ctx, t, e) => personT(ctx, mix(1190, 1640, e), mix(842, 1128, e), mix(546, 640, e), { ...WHO.you, t, u: 1, side: -1, back: 1, l: 1, r: .3, nod: .5 });
  const LOOK_ = (s) => s.r('H.14') + .08, FAST = (s) => s.r('H.14') + 1.11, GO = (s) => s.r('H.15') + .79;                       // "look", "fast", "launched"
  const hallCam = (t, s) => { const k = LOOK_(s), z = q4(lin(k - .5, k + .55, t)); return { q: z, z: 1 + .035 * lin(s.r('H.13'), k, t) + .045 * z + .03 * lin(k, k + 3, t), y: -70 * z }; };
  const padAt = (t, s) => { const c = hallCam(t, s); return [960, (S.FLOOR + 22 - S.PAD_H - H / 2 - c.y) * c.z + H / 2, S.MIC * c.z]; };        // where the microphone stands on the screen: [x, y of its nozzle, size]
  const inHall = (ctx, t, s) => {
    const k = LOOK_(s), cam = hallCam(t, s), z = cam.q, go = GO(s), win = s.r('H.13') + .35, pull = at(t, FAST(s), .3, bk), burn = pull * (.35 + .65 * lin(FAST(s), go, t) ** 2), lv = mix(.35, 1.15, pull), lx = 1420, ly = 756, hand = [lx + 150 * Math.sin(lv), ly - 150 * Math.cos(lv)], back = s2(lin(go - .3, go, t)), lift = Math.min(1, xo(lin(k + .40, k + 1.0, t)) / .999), fast = FAST(s), away = lin(fast + .5, go - .1, t), ret = s2(away);
    layer(ctx, cam, 1, (c) => {
      S.podium(c, t, { lamp: 1 - .55 * s2(lin(s.r('H.13') + .9, s.r('H.13') + 1.9, t)) + .55 * z, fall: lin(k - .56, k + .42, t), lid: lin(k + .22, k + .8, t), lift, low: z, flash: (i) => Math.sin(Math.PI * lin(win - .05 + .16 * i, win + .4 + .16 * i, t)), fire: burn * (.85 + .15 * Math.sin(t * 40)), plug: lin(fast - .02, fast + .42, t) });
      // four quick people: three run in with the cable and plug it into the block, then back away from the fire; one is already at the lever
      const run = lin(k + .2, fast - .04, t), X = (i) => mix(-160, 700, c3o(run)) - 150 * i - 230 * ret;
      if (run > 0) { const sp = Math.max(clamp((1 - run) * 2.4), .9 * Math.sin(Math.PI * away)), hold = (i) => [X(i) + 30, 676 - 6 * Math.sin(t * 9 + i) + 26 * ret], end = q4(lin(.66, .98, run)), E = [mix(X(0) + 76, 812, end), mix(724, 632, end)], an = .5 * (1 - end); c.lineCap = 'round'; c.beginPath(); blob(c, [[-900, 772], [X(2) - 420, 772], [X(2) - 190, 770], ...[2, 1, 0].flatMap((i) => [[X(i) - 45, 744], hold(i)]), ...(ret > 0 ? [[mix(X(0) + 80, 740, ret), mix(700, 772, ret)]] : []), E], { close: false, k: .8 }); c.strokeStyle = '#04121f'; c.lineWidth = 15; c.stroke(); c.strokeStyle = rgba('#ffe2a8', .7); c.lineWidth = 4; c.stroke();
        c.save(); c.translate(...E); c.rotate(an); form(c, [[14, -9], [34, -9], [34, -4], [14, -4]], '#ffd98a'); form(c, [[14, 5], [34, 5], [34, 10], [14, 10]], '#ffd98a'); form(c, (q) => q.roundRect(-30, -19, 48, 38, 9), '#d9632f', sh(0, -20, 0, 14, '#ffc98a', .9)); c.restore();
        for (const i of [2, 1, 0]) S.doer(c, X(i), 808, 196, { who: [WHO.plum, WHO.slate, WHO.indigo][i], hair: ['bob', 'short', 'curl'][i], to: [along(i ? hold(i) : along(hold(0), [E[0] - 26, E[1] + 4], s2(lin(.6, .8, run)) * (1 - lin(0, .3, away))), [X(i) + 32, 808 - 196 * .87], ret), hold(i)], ph: (X(i) + 600) / (STRIDE * 196), amp: sp, lean: 1.5 * clamp((1 - run) * 2.4) + .2 - 1.1 * Math.max(back, .7 * ret), t, l: .4, r: 1 }); }
      if (z > 0) { c.save(); c.translate(0, 540 * (1 - z)); form(c, [[lx - 60, 808], [lx - 44, 742], [lx + 44, 742], [lx + 60, 808]], '#0c3049', sh(lx - 60, 0, lx + 20, 0, '#bfe3d8', .8)); form(c, limb([[lx, ly], [lx + 75 * Math.sin(lv), ly - 75 * Math.cos(lv)], hand], [9, 8, 8], 6), '#d9dcf0', sh(0, ly - 150, 0, ly, '#ffffff', .6)); form(c, circlePts(...hand, 20), '#e0a03a', sh(hand[0] - 20, hand[1] - 20, hand[0] + 8, hand[1] + 8, P.g0, .9)); const px = hand[0] + mix(60, 46, pull); S.doer(c, px, 808, 210, { who: WHO.indigo, hair: 'bun', flip: true, to: [hand, hand], ph: px / (STRIDE * 210), amp: Math.sin(Math.PI * clamp(pull)), lean: .3 - 1.4 * pull, t, l: .6, r: .8 }); c.restore(); }
      if (z < 1) { const x = -120 + 300 * (t - s.r('H.13')); c.translate(0, 700 * z); S.confetti(c, t, S.sweeper(c, x, 838, 330, t, x / (STRIDE * 330))); }
    });
    if (lift >= 1 && t < go - .05) { const [x, y, m] = padAt(t, s), q = 3.4 * burn; S.mic(ctx, x + q * Math.sin(t * 61), y + q * .5 * Math.sin(t * 47), m, { t }); }
  };
  add('H.13', {
    draw(ctx, t, s) { inHall(ctx, t, s); const z = hallCam(t, s).q; if (z < 1) { S.cordon(ctx, 868 + 520 * z, t); if (t > s.a + .58) { ctx.save(); ctx.translate(0, 640 * z); youBack(ctx, t, 1); ctx.restore(); } } },
    fast: (s) => [[LOOK_(s) - .3, LOOK_(s) + .4]],
  });

  // H.15 – H.18 · one golden track: exhaust of the microphone rocket, sign over the sleeping town, timeline of twelve months, flat line
  const night2 = (key, size, col = P.cream) => S.word(key, size, col, {}, sh(size * 4, 0, size * 1.6, 0, '#ffcf6a', .9), sh(0, 20, 0, -size * .6, '#8f7fd8', .55));
  const MON = ['JUNE 2025', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY 2026'];
  // the camera leaves "+1 DAY" along the water (H.18 → H.19); out there you row to the left and tow the question: (x, y) = your boat, the word stands in the water behind it
  // "+1 DAY" on the waterline, the two dates next to it. x0 = where the day ends, u 0 … 1 = it rises out of the water
  const LINE = S.HZ - 40;
  const oneDay = (ctx, x0, u) => { if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, W + 120, LINE + 57); ctx.clip(); S.put(ctx, S.word('+1 DAY', 430, '#ffcf48', {}, sh(0, 30, 0, -260, '#fff0ae', .7)), x0 - 22, LINE - 14 + 380 * (1 - u), { align: 'right' }); ctx.restore(); };
  const dates18 = (ctx, x0, u, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = P.cream; ctx.fillRect(x0 - 4, LINE - 100, 8, 200); type(ctx, 'MAY 2026', x0 + 4, LINE + 164, { size: 58, font: 'inter', weight: 600, color: P.cream, align: 'right', sp: 1 }); if (u > 0) { ctx.fillStyle = '#ffcf48'; ctx.fillRect(x0 - 4 + 42 * u, LINE - 100 * u, 8, 200 * u); } ctx.restore(); };
  const pan19 = (t, s) => { const a = s.r('H.19'); return glide(t, [[a - .52, 0], [a + 1.0, 1900]]); };
  const tow19 = (ctx, t, s, lift = 0) => { const a = s.r('H.19'), dx = pan19(t, s); if (dx <= 0) return; const st = t * .62, x = 2190 - dx - 34 * (t - a - 1), Y = 752 + lift, k = 1.02, q = S.word('LATE?', 500, '#ffe7b8', { key: 'tow' }, sh(0, 40, 0, -205, '#e8865c', .95), sh(0, -360, 0, -180, '#fffaf0', .8)), x0 = x + 398, pull = .5 + .5 * Math.cos(st * 2 * Math.PI), bob = 5 * Math.sin(t * 1.9), X = x0 + q.w / 2;
    if (x0 < W + 60) { ctx.save(); ctx.beginPath(); ctx.rect(-60, -400, W + 120, Y + 400); ctx.clip(); S.put(ctx, q, X, Y + 8 + bob, { rot: .007 * Math.sin(t * 1.4) }); ctx.restore(); S.mirrored(ctx, t, q, X, Y + 8 + bob, Y, { h: 300, a: .55 });
      for (let i = 0; i < 22; i++) { const v = (i + .5) / 22, w = 30 + 46 * S.rnd(i + 3), X1 = x0 + v * q.w + 14 * Math.sin(t * 1.3 + i * 2); ctx.fillStyle = rgba(i % 3 ? '#fff1cf' : '#d9b6e8', .5 + .3 * Math.sin(t * 3 + i * 1.7)); ctx.beginPath(); S.lens(ctx, X1, Y + 3 + 9 * S.rnd(i + 40), w, 3); ctx.fill(); } }
    S.rowboat(ctx, x, Y, k, { t, row: st, view: 'side', light: .9 });
    const A = [x + 206 * k, Y - 82 * k], B = [x0 + 46, Y - 128 + bob], sag = 16 + 46 * (1 - pull); ctx.save(); ctx.lineCap = 'round'; for (const [w, col, d] of [[13, '#4a2a3c', 2], [8, '#f0c886', 0]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(A[0], A[1] + d); ctx.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 2 * sag + d, B[0], B[1] + d); ctx.stroke(); for (const j of [-13, 0, 13]) { ctx.beginPath(); ctx.moveTo(B[0] - 6, B[1] + j + d); ctx.lineTo(B[0] + 66, B[1] + j - 7 + d); ctx.stroke(); } } ctx.restore(); };
  // Where everything is while the microphone flies: straight up out of the hall (H.15), then the camera tips over its nose and we look down the track into a hole in the clouds (H.16),
  // then the day comes and the track lies down as a line of months (H.17), the big rocket passes, and the last stretch of the line sinks onto one single day on the water (H.18)
  const flight = (t, s) => {
    const said = Object.fromEntries(['podcasts', 'artificial', 'early', 'year', 'later', 'Spotify', 'own', 'shut', 'next'].map((word) => [word, s.w(word)])), launch = GO(s), [h16, h17, h18] = [16, 17, 18].map((n) => s.r(`H.${n}`));
    const { podcasts, early, year, later, own, shut, next } = said, keys = (...stops) => glide(t, stops), ease = (from, to) => q4(lin(from, to, t)), smooth = (from, to) => s2(lin(from, to, t));
    const over = ease(h16 - .44, early - .06), tilt = over * (1 - ease(h17 - .10, year + .26)), stay = over * (1 - ease(year - .10, later + .06)), swing = ease(h17 - .12, year + .3), drift = lin(early, h17 + .4, t), pad = padAt(t, s);
    const size = keys([launch - .05, pad[2]], [podcasts + .1, .62], [h16 - .45, .64], [early, 1.24], [h17, 1.32], [later, .40], [own + .3, .40], [h18 + .48, .44], [h18 + 1.5, .44]);
    const outside = keys([launch - .05, pad.slice(0, 2)], [podcasts + .1, [1330, 500]], [h16 - .45, [1322, 476]], [h17, [1322, 476]], [year + .2, [1530, 322]], [own + .3, [1550, 300]], [h18 + .48, [1330, LINE]], [h18 + 1.5, [1290, LINE]]);
    // from behind the nose: the head of the microphone holds the middle, so its foot, where the sound comes out, hangs one length away from it
    const head = keys([h16 - .45, [1322, 151]], [early, [1446, 262]], [h17, [1440, 256]], [year + .26, [1640, 300]]), length = 508 * size * (1 + .1 * tilt) * Math.cos(tilt * Math.PI / 2), lean = swing * Math.PI / 2;
    const foot = [mix(outside[0], head[0] - length * Math.sin(lean), tilt), mix(outside[1], head[1] + length * Math.cos(lean), tilt)], gate = S.tipOver(over, drift).at(S.HOLE), hole = [mix(foot[0], gate[0], s2(lin(0, .22, over))), gate[1]], depth = Math.hypot(hole[0] - foot[0], hole[1] - foot[1]);
    const course = lean + Math.PI / 2, bow = keys([h17, 0], [year + .3, 250], [own + .3, 250], [h18 + .48, 0]);
    // Seen from above, the track is a straight line down to its hole. When the day comes, its near end lies down first; the far end stays in the hole until the light has passed it
    const sunk = (d) => { if (over <= 0 || Math.max(tilt, stay) <= 0) return [0, 0]; return [mix(Math.min(1, d / depth), 1 - 270 / (270 + d), tilt), t < h17 - .1 ? 1 : mix(tilt, stay, d / (d + 330))]; };
    const track = (d) => { const flat = [foot[0] + d * Math.cos(course), foot[1] + d * Math.sin(course) + bow * (d / 1500) ** 2], [far, share] = sunk(d); return share > 0 ? flat.map((v, axis) => mix(v, mix(foot[axis], hole[axis], far), share)) : flat; };
    return {
      ...said, launch, h16, h17, h18, over, tilt, stay, swing, drift, size, foot, track, lean, scale: Math.min(1.25, size / .64), pan: pan19(t, s),
      rise: keys([launch - .05, 0], [launch + .3, 400], [podcasts + .1, 1290], [podcasts + 1, 1400], [h16, 1540], [early, 1600]), slim: (d) => { const [far, share] = sunk(d); return 1 - far * share * s2(over * 5); },
      shake: Math.sin(Math.PI * lin(said.Spotify, own + .7, t)), morning: lin(h17 - .08, later + .02, t), dusk: smooth(own + .30, h18 + .42), last: smooth(h18 - .1, h18 + .15),
      silent: lin(shut + .5, shut + .62, t), hush: (d) => { const wait = .62 * (1 - d / 1350); return 1 - smooth(shut - .1 + wait, shut + .12 + wait); }, sink: lin(next + .02, next + 1.2, t) ** 2,
    };
  };
  // The sky we climb into: the words hang between the clouds and we rise up to them; when the camera tips over, all of it leaves over the upper edge
  const wordsInTheSky = (ctx, t, F) => {
    const { podcasts, h16, over, foot, scale, size, rise } = F, wait = 620 * (h16 - podcasts), climbed = rise + glide(t, [[podcasts - .2, 0], [podcasts + .5, 330], [h16 - .8, wait - 476], [h16 + .2, wait - 336]]), up = rise - 1400;
    const clouds = (list) => { for (const [kind, x, start, speed, big, flip] of list) { const y = (start + climbed * speed) % 1900; S.cloud(ctx, kind, x, (y + 1900) % 1900 - 360, big, flip); } };
    ctx.save(); if (over > 0) ctx.translate(0, -1500 * over); else { ctx.translate(...foot); ctx.scale(size / .64, size / .64); ctx.translate(-1322, -476); }
    clouds([[3, 250, 700, .22, .30, 1], [0, 900, 1500, .22, .34, -1], [1, 1700, 300, .26, .36, 1], [2, 640, 1050, .5, .58, 1], [1, 1610, 1700, .5, .60, -1], [0, 1130, 200, .5, .50, -1], [2, 40, 1560, 1.1, 1.0, 1]]);
    S.put(ctx, night2('AI PODCASTS', 206), 104, 392 + up, { align: 'left' });
    const shown = at(t, F.artificial - .06, .5);
    if (shown > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 424 + up, 1100, 190); ctx.clip(); S.put(ctx, S.word('JUNE 2025', 150, '#ffcf48', {}, sh(0, 20, 0, -90, '#fff0ae', .7)), 108, 726 + up - 170 * shown, { align: 'left' }); ctx.restore(); }
    clouds([[0, 1890, 700, 1.4, 1.05, -1], [1, 1960, 1750, 1.4, .9, 1]]); ctx.restore();
  };
  // One slat for every month in the air. The slipstream of the big rocket knocks them over like a fence, JUNE first; only the twelfth one stays
  const months = (ctx, t, F, shown) => {
    const flown = 11 * c3o(lin(F.year - .3, F.later + .3, t)); if (shown <= 0) return;
    MON.slice(0, 12).forEach((name, i) => {
      const edge = i % 11 === 0, lastOne = i === 11, hit = lastOne ? 0 : lin(F.Spotify + .06 + .026 * i, F.Spotify + .50 + .026 * i, t); if (hit >= 1 || flown < i - .4 || (lastOne && F.last >= 1)) return;
      const d = 60 + 124 * (flown - i), [x, y] = F.track(d), then = F.track(d + 124), apart = Math.hypot(then[0] - x, then[1] - y), room = F.stay > 0 ? clamp(3 * apart / 124 - 1.8) : 1, alpha = shown * room * clamp(3 * (flown - i + .4)) * (1 - lin(.75, 1, hit)); if (alpha <= 0) return;
      const to = x < 1000 ? -1 : 1, hop = hit < .5 ? 60 * Math.sin(Math.PI * clamp(2 * hit)) : 0, tall = edge ? 104 : 92;
      ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x + 150 * to * hit * hit, y + tall + 760 * hit ** 2.4 - hop); ctx.rotate(1.9 * to * hit ** 1.6); ctx.fillStyle = P.cream; ctx.fillRect(-3, -2 * tall, 6, 2 * tall);
      type(ctx, name, edge ? -24 : 0, edge ? 60 : 42, { font: 'inter', weight: 600, size: edge ? 54 : 34, align: edge ? 'left' : 'center', color: P.cream, sp: 1, a: lastOne ? 1 - lin(F.Spotify + .1, F.Spotify + .3, t) : 1 }); ctx.restore();
    });
  };
  add('H.15', {
    draw(ctx, t, s) {
      const F = flight(t, s), { launch, podcasts, h16, h17, h18, early, own, shut, next, over, size, foot, dusk, morning, silent, rise } = F;
      S.climb(ctx, glide(t, [[launch, 0], [podcasts + .1, 640], [h16 - .45, 720], [early, 330]]));
      if (rise > 0 && over < .97) wordsInTheSky(ctx, t, F);
      if (t < launch + .7) { ctx.save(); ctx.translate(0, rise); inHall(ctx, t, s); ctx.restore(); if (rise > 0) form(ctx, [[-60, rise + 6], [-60, rise - 250], [W + 60, rise - 250], [W + 60, rise + 6]], '#051527', sh(0, rise + 10, 0, rise - 120, '#2f7f88', .8)); }
      if (morning < 1) S.cloudTop(ctx, t, over, lin(early - .26, early + .22, t), F.drift);
      if (morning > 0 && dusk < 1) { ctx.save(); ctx.globalAlpha *= 1 - dusk; S.daybreak(ctx, morning, (c) => S.day(c, t, { x: 60 * (h17 - t), noon: 1 })); ctx.restore(); }
      S.giant(ctx, 1060, glide(t, [[F.Spotify - .14, 1160], [F.Spotify + .46, -860], [own + .22, -912], [h18 + .16, -3560]]), t); S.exhaust(ctx, t, lin(own + .34, h18 + 1.0, t), dusk);
      if (t > launch) {      // the voice it leaves behind: a wave along the whole track, slower once the line lies there, and quiet from the far end on when the shop is shut
        const born = c3o(lin(launch, launch + .24, t)), long = born * mix(mix(1300, 1700, F.swing), 4400, F.tilt), gap = glide(t, [[h16 - .45, 20], [h17, 20], [F.later, 17], [own + .3, 17], [h18 + .45, 22]]), loud = glide(t, [[h16 - .45, 165], [early, 215], [h17, 215], [F.later, 84], [own + .3, 84], [h18 + .45, 128]]);
        halo(ctx, ...F.track(130), 420 * F.scale, P.g2, .75 * born * (1 - silent), { grain: .25 });
        S.sound(ctx, t, F.track, { len: long, gap, w: mix(5, 10, lin(7, 20, gap)), shift: 460 * (Math.min(t, h17) - launch) + 285 * Math.max(0, t - h17), line: mix(2, 7, s2(lin(own + .5, shut + .4, t))), amp: (d) => loud * F.slim(d) * F.hush(d) * clamp(d / (1 + 60 * F.scale)) * clamp((long - d) / 90) * (1 - .4 * F.shake * Math.abs(Math.sin(d + 23 * t))) });
      }
      months(ctx, t, F, lin(h17 + .25, h17 + .42, t));
      if (dusk > 0) {      // evening: the line of light is the water now, the microphone goes down in it, and one day is left
        const { sink, pan } = F, calm = s2(lin(shut + .3, next + .5, t)), day = foot[0] - 60 - pan, u = at(t, next - .04, .34, (x) => bk(x, 1.2)); S.still(ctx, t, LINE, { a: calm, dx: pan });
        if (calm > 0) { ctx.fillStyle = rgba('#ffd978', calm); ctx.fillRect(foot[0], LINE - 3, calm * (W + 40 - foot[0]), 7); }
        oneDay(ctx, day, u); S.mic(ctx, foot[0] - pan + 40 * sink, foot[1] + 540 * sink, size, { t, on: 1 - silent, rot: Math.PI / 2 + s2(lin(next, next + .9, t)) * Math.PI * 78 / 180 });
        S.still(ctx, t, LINE, { part: 1, a: calm, dx: pan }); dates18(ctx, day, u, F.last); tow19(ctx, t, s); return;
      }
      if (t < launch - .05) return; const tremble = lin(launch + .12, launch - .05, t); S.micOver(ctx, foot[0] + 3.3 * tremble * Math.sin(61 * t), foot[1] + 1.6 * tremble * Math.sin(47 * t), size, F.tilt, { t, rot: F.lean + .05 * F.shake * Math.sin(27 * t) });
    },
    fast: (s) => { const { launch, podcasts, h16, early, h17, later, Spotify, own, h18 } = flight(s.r('H.15'), s); return [[launch - .05, podcasts + .3], [h16 - .3, early], [h17 - .1, later], [Spotify - .2, Spotify + .55], [own + .2, h18 + .3]]; },
  });

  // H.19 · along the waterline: you row, and behind you on a rope you tow the question
  add('H.19', {
    draw(ctx, t, s) {
      const y = S.HZ - 40, dx = pan19(t, s); S.climb(ctx, 330 + 14 * (t - s.a)); halo(ctx, 960, y, 1050, '#ff9e6a', .5 * s2(lin(s.a - .1, s.a + 1.1, t)), { flat: .42, grain: .3 }); S.still(ctx, t, y, { dx }); ctx.fillStyle = '#ffd978'; ctx.fillRect(-20, y - 3, W + 40, 5);
      if (dx < 1240) { oneDay(ctx, 1230 - dx, 1); dates18(ctx, 1230 - dx, 1); }                                 // the one day leaves on the same water while the question comes in
      if (t < s.b - 2 / 30) tow19(ctx, t, s);
    },
    out: { k: 'fn', lead: .46, dur: 1.05, fn: (ctx, u, dA, dB, t, s) => S.overLens(ctx, t, u, S.HZ - 40, dA, dB, null) },
  });

  // H.20 – H.22 · a year of sand towers, the wave of one day stands over them · down into the sand: a clue · the rocket has been washed up, its glass goes out
  const planted = (t, s) => { const year = s.w('a year') + .1, f = lin(year, year + .55, t), go = q4(lin(year - .55, year, t)), [x, y] = S.towerTop(11), a = f > 0 ? .34 * (1 - xo(f)) : mix(.12, .34, go), foot = [mix(1664, x, go), mix(700, y - 10, go) - 90 * Math.sin(Math.PI * go) + 42 * xo(f * 1.6)], on = (k) => [foot[0] + Math.sin(a) * k + 5, foot[1] - Math.cos(a) * k]; return { f, a, foot, done: year + .6, hands: [on(mix(38, 62, xo(f))), on(mix(66, 90, xo(f)))] }; };
  add('H.20', {
    draw(ctx, t, s) {
      const start = s.w('start'), can = s.w('can’t'), day = s.w('a day'), h21 = s.r('H.21'), clue = s.w('clue'), h22 = s.r('H.22'), save = s.w('save'), team = s.w('team'), F = planted(t, s), f = F.f, can2 = c3i(lin(can + .3, day - .05, t)), scare = s2(lin(can + .2, day, t));
      const [z, x, y] = glide(t, [[s.a - .4, [1.05, 0, 14]], [s.a + 1.2, [1, 0, 0]], [h21 - .22, [1.03, 0, 0]], [clue + .02, [1.12, 20, 590]], [h22 - .12, [1.13, 30, 604]], [h22 + .62, [1.62, 260, 60]], [s.b + .5, [1.66, 276, 56]]]);
      S.beach(ctx, t, { cam: { z, x, y }, towers: (i) => at(t, start - .12 + .158 * i, .5), flag: f ? [...F.foot, F.a] : null, wave: glide(t, [[can - .28, 0], [can + .5, .5], [day + .04, 1], [s.b + 1, 1.03]]), day1: lin(day - .12, day + .5, t),
        sky: (c) => { const u = at(t, s.w('a year') + .02, .5); S.put(c, S.word('1 YEAR', 520, '#ffe9c0', {}, sh(0, 40, 0, -300, '#f08a5c', .85)), 830, 560 + 700 * Math.max(1 - u, can2)); },
        front: (c) => {
          if (!f) S.pennant(c, t, ...F.foot, F.a);
          const X = 1724 + 8 * scare, Y = S.groundY(1724), lean = (f ? .5 : .2) * (1 - scare) - .8 * scare, free = s2(lin(F.done, F.done + .45, t));                 // the flag stands: he lets go and the arms sink to his sides
          S.doer(c, X, Y, 300, { flip: true, to: F.hands.map((h, i) => (free < 1 ? along(h, [X - 10.8 * lean - 4.8 * (i + 1), Y - 139.8], free) : null)), lean, nod: -.5 * scare, t, l: .4, r: 1 });
          if (y > 0) { const u = at(t, clue - .1, .5, (v) => bk(v, 1.1)), g = lin(clue, clue + .55, t); halo(c, 1300, 1030, 560, P.g1, .5 * u, { grain: .3 }); S.ruleEnd(c, 1400 - 30 * u, 1420 + 210 * (1 - u), -.62 + .30 * u, 560, g < 1 ? g : -1); S.put(c, S.word('ONE CLUE', 262, '#ffe3a0', {}, sh(900, 0, 300, 0, '#fffaf0', .7)), 222, 1225, { align: 'left', a: lin(clue - .06, clue + .06, t) }); }
        } });
      // close to the sand: the rocket has been washed ashore; the thin water of the wave runs over it and the glass goes dark
      const near = soft(lin(h22 - .10, h22 + .62, t)); if (near > 0) { const run = lin(save - .35, team + .15, t), x1 = mix(-260, 2300, s2(run)), wet = (X) => clamp((x1 - X) / 220), dy = 980 * (1 - near), v = 1 + .012 * Math.sin(t * 31) * (1 - wet(1320)); ctx.save(); ctx.translate(-18 * lin(h22, s.b, t), dy);
        form(ctx, (c) => blob(c, [[-80, 830, 1], [240, 806], [640, 846], [1060, 822], [1480, 838], [2000, 800, 1], [2000, 1300, 1], [-80, 1300, 1]]), '#7c4650', sh(960, 1180, 960, 800, '#22143e', .95), sh(1950, 830, 900, 900, '#ffb878', .75));
        S.gauge(ctx, 1330, 560, 1, { rot: .16, v, on: 1 - wet(1330) }); S.mic(ctx, 250, 792, 1.02, { rot: 1.16, on: 1 - wet(760), t }); S.heap(ctx, 1370, 850, 400, 74); S.heap(ctx, 330, 858, 300, 96); S.heap(ctx, 760, 850, 210, 40); S.film(ctx, t, x1, 812); ctx.restore(); }
    },
    fast: (s) => [[s.r('H.21') - .15, s.w('clue') + .02], [s.r('H.22') - .08, s.r('H.22') + .62]],
    // the clue is a ruler: it shoots in across the water, somebody of twenty stands on it, behind it is morning
    out: { k: 'fn', lead: .64, dur: .86, fn: (ctx, u, dA, dB, t, s) => { if (u >= 1) return dB(ctx); const n = { ...s, w: (p) => s.T.G(p, 0, s.b - 1), b: s.r('H.24') }; S.rulerIn(ctx, t, u, dA, (c) => ages23(c, t, n, 1), (c) => ages23(c, t, n, 2)); } },
  });

  // the card of H.24: it turns on "opposite" and makes room for the crown on "told"
  const pose24 = (t, s) => { const op = s.w('opposite'), told = s.w('told'), h25 = s.r('H.25'), room = q4(lin(told - .62, told + .1, t)) * (1 - s2(lin(h25 - .18, h25 + .3, t))); return { rot: Math.PI * soft(lin(op, op + .72, t)) + .008 * Math.sin(t * .9), s: (1 - .20 * Math.sin(Math.PI * lin(op, op + .72, t))) * (1 - .115 * room) * (1 + .012 * lin(s.r('H.24'), s.r('H.26'), t)), y: S.CARD[1] + 46 * room }; };
  // H.23 · the ruler of ages: one person walks from 20 to 45, a tower for every year; on "forty-five" the tower of 45 shoots up under the feet
  const ages23 = (ctx, t, s, part = 0) => {
    const go = s.r('H.23') - .1, land = s.w('forty-five'), stop = land - .12, age = 20.6 + 24.4 * lin(go, stop, t) ** 1.02, k = q4(lin(land - .78, land + .34, t)), top = t < land - .04 ? 0 : t < land + .5 ? bk(lin(land - .04, land + .5, t), 1.1) : 1, z = mix(1.22, .56, k) * (1 + .012 * lin(land, s.b, t));
    const mid = mix(age - 160 / S.YEAR / 1.22, 45 - 110 / S.YEAR / .56, k), avg = s.w('average');
    S.ages(ctx, t, { mid, z, age, part, walk: clamp((stop - t) * 7), top, num: k, nx: mix(120, 236, k), tag: lin(avg - .06, avg + .4, t), src: s2(lin(land + .5, land + .9, t)), on: lin(land + .2, land + 1, t), curve: s2(lin(land + .5, land + 1.25, t)),
      grown: (a) => { const dt = (stop - go) / 24.4, pass = go + (a - 20.6) * dt; return a <= 45 ? at(t, pass + .05, .5) : at(t, land - .1 + .028 * (a - 45), .5); } });
  };
  add('H.23', {
    draw: (ctx, t, s) => ages23(ctx, t, s),
    fast: (s) => [[s.w('forty-five') - .5, s.w('forty-five') + .4]],
    // the golden tower was the edge of a card: it turns to face us
    out: { k: 'fn', lead: .5, dur: .78, fn: (ctx, u, dA, dB, t, s) => { const e = soft(u), q = pose24(t, s), w = mix(78, S.CARD[2] * q.s, c3i(clamp(u * 1.12)) * .5 + .5 * e), h = mix(426, S.CARD[3] * q.s, s2(u * 1.3)), x = mix(1070, S.CARD[0], e), y = mix(513, q.y, s2(u * 1.3)); if (u > .98) return dB(ctx); dA(ctx); ctx.save(); ctx.globalAlpha *= s2(lin(.5, .86, u)); S.table(ctx); ctx.restore(); ctx.save(); ctx.globalAlpha *= s2(u * 6); ctx.translate(x, y); ctx.rotate(q.rot * e); ctx.scale(w / S.CARD[2], h / S.CARD[3]); ctx.translate(-S.CARD[0], -S.CARD[1]); S.face(ctx, 0); ctx.fillStyle = rgba('#eba52e', 1 - s2(lin(.12, .8, u))); ctx.fillRect(S.CARD[0] - S.CARD[2] / 2 - 2, S.CARD[1] - S.CARD[3] / 2 - 2, S.CARD[2] + 4, S.CARD[3] + 4); ctx.restore(); } },
  });

  // H.24 + H.25 · a playing card, 45 on top, the young one upside down: on "opposite" it turns, on "told" the young one gets the crown · its back is the cover of the story
  add('H.24', {
    draw(ctx, t, s) {
      const told = s.w('told'), h25 = s.r('H.25'), flip = soft(lin(h25 - .18, h25 + .5, t)), dt = t - told, q = pose24(t, s), CROWN = 398;          // CROWN = height of the hood above the middle of the card
      const over = (c) => { const v = lin(told - .3, told, t); if (v <= 0) return; c.save(); c.rotate(Math.PI); const hop = dt < 0 ? -620 * (1 - v * v) : -34 * Math.abs(Math.sin(dt * 9)) * Math.exp(-5 * dt); S.shine(c, lin(told + .02, told + .8, t)); S.crown(c, 0, -CROWN + hop, .92, dt < 0 ? .5 * (1 - v) : .05 * Math.sin(dt * 14) * Math.exp(-5 * dt)); c.restore(); };
      S.table(ctx); S.face(ctx, flip > .5 ? 1 : 0, { ...q, rot: flip > .5 ? .006 * Math.sin(t * .9) : q.rot, turn: Math.PI * flip, over: flip > .5 ? null : over });
    },
    fast: (s) => [[s.w('opposite') + .1, s.w('opposite') + .65], [s.r('H.25') - .1, s.r('H.25') + .42]],
    // the cover swings open, the picture grows out of the book
    out: { k: 'fn', lead: .90, dur: 1.04, fn: (ctx, u, dA, dB, t, s) => {
      const m = s2(lin(.28, .95, u)), q = pose24(t, s), g = mix(S.CARD[2] / W * q.s, 1, m), gy = mix(S.CARD[3] / H * q.s, 1, m); S.table(ctx); ctx.save(); ctx.translate(960, mix(S.CARD[1], H / 2, m)); ctx.rotate(.006 * Math.sin(t * .9) * (1 - m)); ctx.scale(g * W / S.CARD[2], gy * H / S.CARD[3]); S.under(ctx, 1 - m);
      ctx.save(); ctx.scale(S.CARD[2] / W, S.CARD[3] / H); ctx.beginPath(); ctx.rect(-W / 2, -H / 2, W, H); ctx.clip(); ctx.translate(-W / 2, -H / 2); dB(ctx); ctx.restore(); ctx.translate(-S.CARD[0], -S.CARD[1]); S.swingCover(ctx, OPEN * mix(u, s2(u), .5)); ctx.restore();
    } },
  });

  // H.26 + H.27 · San Francisco folds up out of the book, one ray falls on one spot · gold rains only there, three young people catch all of it
  add('H.26', {
    draw(ctx, t, s) {
      const ago = s.w('ago'), sf = s.w('San Francisco'), one = s.w('one moment'), h27 = s.r('H.27'), few = s.w('young'), right = s.w('right'), U = (t0, d = .55) => bk(lin(t0, t0 + d, t), 1.2);
      const [z, x, y] = glide(t, [[s.a - .4, [1.06, 0, 0]], [one, [1, 0, 0]], [h27 + .1, [1.04, 6, 8]], [few + .75, [1.70, 50, 190]], [s.b + .5, [1.80, 58, 192]]]), dim = s2(lin(one - .3, one + .25, t)), pop = bk(lin(few - .1, few + .35, t), 1.2), f = bk(lin(right - .06, right + .22, t), 1.4), they = s.w('they'), full = lin(right + .1, they + .1, t), rain = (v) => lin(right - .55, right - .25, v) * (1 - lin(they - .55, they - .25, v)), heavy = lin(right, right + .3, t) * (1 - lin(they - .1, they + .25, t)), go = Math.max(0, t - they), dx = 235 * (go - .3 * (1 - Math.exp(-go / .3))), amp = 1 - Math.exp(-go / .2), step = (h) => dx / (STRIDE * h);
      S.popup(ctx, t, { cam: { z, x, y }, dim, up: (n) => ({ hill: U(s.a - .2), slope: U(s.w('couple') - .04), row: U(s.w('years') - .06), tree: U(ago - .06), bridge: U(sf - .1, .65) })[n],
        on: (c) => {
          // the umbrella over three heads is turned over the moment it rains gold: all three hold its rim like a jumping sheet, then they carry the full bowl away
          if (pop <= 0) return; const [X, Y] = S.SPOT, turn = Math.min(1.04, bk(s2(lin(right - .30, right + .28, t)), 1.1)), v = clamp(turn), grab = s2(lin(right - .04, right + .20, t)), wide = s2(lin(right - .36, right + .16, t)), greed = s2(lin(right + .5, they, t)), load = full * v, k = .5, R = 290 * k, jolt = 2.4 * heavy * Math.sin(t * 33) + 3.5 * amp * Math.sin(4 * Math.PI * step(204)), mid = mix(Y - 212, Y - 170, turn) - 30 * Math.sin(Math.PI * v) + 9 * load + jolt * v, rim = mid + 75 * k;
          S.goldRain(c, t, X, 122, -420, mix(Y - 318, rim + 4, v), rain); c.save(); c.translate(X + dx, Y); c.scale(1, pop); c.rotate(.018 * amp * Math.sin(4 * Math.PI * step(204))); c.translate(-X, -Y); form(c, (q) => q.ellipse(X, Y + 12, mix(120, R + 74, wide), 24, 0, 0, 7), rgba('#3a2a5c', .34));
          const xl = X - mix(82, R + 38, wide) + 12 * greed, xr = X + mix(86, R + 42, wide) - 12 * greed, on = (q, far) => [X + q * R * (far ? .95 : .90), rim + (far ? -5 : 9)], hang = (x) => [x, Y - 88], hands = (x, q) => [along(hang(x + 5 * q), on(-q, 0), grab), along(hang(x + 9 * q), on(-q, 1), grab)], walk = { amp: Math.max(amp, .8 * Math.sin(Math.PI * wide)), t };
          S.doer(c, xl, Y + 4, 204, { who: WHO.coderHood, to: hands(xl, 1), lean: .2 + .5 * greed + .4 * amp, nod: .5 * greed, ph: step(204) - (X - xl) / (STRIDE * 204), ...walk, l: .4, r: 1 }); S.doer(c, xr, Y + 3, 208, { who: WHO.coder, flip: true, to: hands(xr, -1), lean: .2 + .5 * greed - .3 * amp, nod: .5 * greed, ph: -step(208) - (xr - X) / (STRIDE * 208), ...walk, t: t + 1, l: 1, r: .4 });
          halo(c, X, rim - 30, 260, P.g1, .55 * load, { grain: .3 }); const [K0, K1, K2] = WHO.coder.look.coat, x0 = X + 2, y0 = Y + 20, arms = () => { for (const q of [-1, 1]) { const E = [mix(x0 + q * 29, X + q * 52, grab), mix(y0 - 124, y0 - 116, grab)], h = along([x0 + q * 10, y0 - 130], [X + q * 62, rim + 18], grab); form(c, limb([[x0 + q * 19, y0 - 154], E, h], [9.4, 8.8, 6.4], 10), K0, sh(E[0] - q * 4, E[1] + 14, E[0], E[1] - 14, K2, .7), sh(E[0] + q * 12, 0, E[0] - q * 4, 0, K1, .8)); form(c, circlePts(...h, 7, 14), WHO.coder.look.skin[0], sh(h[0], h[1] - 8, h[0], h[1] + 4, WHO.coder.look.skin[1], .8)); } };
          if (grab < .3) arms(); S.brolly(c, X + 2, mid, k, { turn, full: load }); personF(c, x0, y0, 202, { ...WHO.coder, back: 1, arms: 'none', ph: step(202), amp: .8 * amp, lean: 14 * amp, t, l: .8, r: .8 }); if (grab >= .3) arms(); c.restore();
        } });
      const u = at(t, one - .06, .5), gone = c3i(lin(few - .12, few + .3, t)); if (u > 0 && gone < 1) layer(ctx, { z, x, y }, .3, (c) => { c.beginPath(); c.rect(-200, -400, 2400, 696); c.clip(); S.put(c, S.word('ONE MOMENT', 232, '#ffe3a0', {}, sh(0, 20, 0, -140, '#fffaf0', .7)), 120, 262 + 260 * (1 - u) - 420 * gone, { align: 'left' }); });
    },
    fast: (s) => [[s.w('young') - .1, s.w('young') + .75], [s.w('right') - .30, s.w('right') + .28]],
    // the town folds flat, the page comes up to us
    out: { k: 'fn', lead: .52, dur: .8, fn: (ctx, u, dA, dB) => { const e = q4(u), [x, y, w] = S.CARD; if (u >= 1) return dB(ctx); dA(ctx); ctx.save(); ctx.globalAlpha *= s2(lin(.5, .95, u)); S.table(ctx); S.swingCover(ctx, OPEN); ctx.restore(); ctx.save(); ctx.globalAlpha *= s2(u * 6); S.lastPage(ctx, x, mix(880, y, e), mix(1300 / w, 1, e), mix(.004, 1, e)); ctx.restore(); } },
  });

  // H.28 · "The end.", the book slams shut
  const SHUT = .12, ON_BACK = .85 * .95 - SHUT, OPEN = Math.PI * .99, slamDust = (ctx, t, s) => { const hit = s.w('end') + .72, [x, y, w, h] = S.CARD; S.dust(ctx, x, y, w - 60, h - 60, lin(hit, hit + .8, t), { n: 26, r: 118, spread: 170 }); };
  // the table jumps under the slam and comes a little closer (k)
  const jolt = (ctx, t, s, k) => { const d = t - s.w('end') - .72, j = d < 0 ? 0 : 5 * Math.exp(-7 * d); ctx.translate(960 + j * Math.sin(t * 83), 540 + j * Math.sin(t * 67)); ctx.scale(k, k); ctx.translate(-960, -540); };
  add('H.28', {
    draw(ctx, t, s) { const hit = s.w('end') + .72, phi = OPEN * (1 - lin(hit - .66, hit, t) ** 1.4); ctx.save(); jolt(ctx, t, s, 1 + .012 * lin(s.a + .26, hit, t)); S.table(ctx); if (t < hit) { S.lastPage(ctx, S.CARD[0], S.CARD[1]); S.swingCover(ctx, phi); } else S.face(ctx, 1); ctx.restore(); slamDust(ctx, t, s); },
    fast: (s) => [[s.w('end') + .3, s.w('end') + .8]],
    // the closed book turns its spine to us and lands on your back
    out: { k: 'fn', lead: SHUT, dur: .95, fn: (ctx, u, dA, dB, t, s) => { const [bx, by, bk2, br] = S.loadAt(X29, walk29(t, s.r('H.29'))), q = u / .85, e = soft(Math.min(1, q)), k = mix(1, bk2, e), x = mix(960, bx, e), y = mix(S.CARD[1], by, e) - 60 * Math.sin(Math.PI * Math.min(1, q)), v = s2(lin(.12, .62, u)), R = br * s2(lin(.3, .85, u)); if (u < .55) { ctx.save(); jolt(ctx, t, s, 1.012); S.table(ctx); ctx.restore(); ctx.save(); ctx.globalAlpha *= s2(u / .5); dB(ctx); ctx.restore(); } else dB(ctx); ctx.save(); ctx.globalAlpha *= 1 - s2(lin(.86, 1, u)); if (u < .55) jolt(ctx, t, s, mix(1.012, 1, s2(u / .5))); ctx.translate(x, y); ctx.rotate(R); ctx.translate(-x, -y); const fh = S.CARD[3] * k * Math.cos(v * Math.PI / 2), sp = 300 * k * Math.sin(v * Math.PI / 2); if (fh > 2) { ctx.save(); ctx.translate(x, y - sp / 2); ctx.scale(1, Math.max(.004, Math.cos(v * Math.PI / 2))); S.face(ctx, 1, { s: k, x: 0, y: 0 }); ctx.restore(); } if (sp > 2) S.slab(ctx, x, y + fh / 2, k, 0, sp / 300 / k); ctx.restore(); slamDust(ctx, t, s); } },
  });

  // H.29 · the closed story on your back, uphill · H.30 · it slides off and crashes across the path like a barrier
  const walk29 = (t, a) => { const v = (t - a) * .92; return v + .045 * Math.sin(4 * Math.PI * v); }, X29 = 930, along = (a, b, e) => a.map((v, i) => mix(v, b[i], e)), LIES = [960, 798, .98, .022], OFF = .24, ring2 = (d) => (d > 0 ? 1.6 * (1 - Math.exp(-14 * d)) * Math.exp(-2.6 * d) + .5 * (1 - Math.exp(-4 * d)) : 0);
  add('H.29', {
    draw(ctx, t, s) { const ph = walk29(t, s.a), off = s.b - OFF; S.uphill(ctx, t, ph * STRIDE * 440, s2(lin(s.w('why'), s.w('late') + .5, t))); S.carrying(ctx, t, X29, ph, { slip: s2(lin(off, off + .3, t)), bare: t < s.a + ON_BACK || t > off, load: s2(lin(s.a + ON_BACK - .2, s.a + ON_BACK + .12, t)) * (1 - s2(lin(off, off + .28, t))) }); },
    out: { k: 'fn', lead: OFF, dur: OFF + .64, fn: (ctx, u, dA, dB, t, s) => { const from = S.loadAt(X29, walk29(s.b - OFF, s.a)), near = [950, 543, 4.05, -.06], M = .50; u < M ? dA(ctx) : dB(ctx); S.slab(ctx, ...(u < M ? along(from, near, s2(u / M)) : along(near, LIES, ((u - M) / (1 - M)) ** 1.7))); fade(ctx, 1 - s2(u / .14), (c) => S.carrying(c, t, X29, walk29(t, s.a), { slip: s2(lin(s.b - OFF, s.b - OFF + .3, t)), bare: 1, cast: 0 })); } },
  });

  // evening falls on the path (u 0 … 1): the sun shrinks to the spark of an idea, the closed story becomes the desk you sit down at
  const DUSK = .42, NIGHT = .53, evening = (t, s) => lin(s.b - DUSK, s.b + NIGHT, t), sunset = (u) => { const e = q4(u); return [mix(960, S.IDEA_AT[0], e), mix(392, S.IDEA_AT[1], e) - 120 * Math.sin(Math.PI * e), 300 * Math.exp(-3.6 * s2(u * 1.1))]; }, lies = (u) => along(LIES, [960, S.DESK + 183, 1.22, 0], q4(u));
  add('H.30', {
    draw(ctx, t, s) { const hit = s.a + .64, on = t >= hit, dt = Math.max(0, t - hit), hop = 26 * Math.abs(Math.sin(dt * 13)) * Math.exp(-7 * dt), u = evening(t, s), [x, y, k, rot] = lies(u); S.barrier(ctx, t, { sun: sunset(u), you: u < .14, shadow: 1 - s2(u * 4), book: on ? [x, y - hop, k, rot + .02 * Math.sin(dt * 13) * Math.exp(-6 * dt)] : null, crash: lin(hit, hit + 1.15, t), shake: on ? 12 * Math.exp(-6 * dt) : 0, ph: on ? .25 : .25 - (hit - t) * .9, step: on ? (1.7 + .05 * Math.sin(t * 9)) * (1 - s2(lin(s.b - .7, s.b - .42, t))) : mix(1, 1.7, s2(lin(hit - .4, hit, t))), back: ring2(dt) * (1 - s2(lin(s.b - .75, s.b - .42, t))) }); },
    out: { k: 'fn', lead: DUSK, dur: DUSK + NIGHT, fn: (ctx, u, dA, dB, t) => {
      const e = q4(u), v = s2(u * 1.1), [x, y, r] = sunset(u), book = lies(u), f = along([960, 634, 486], S.SEAT, e); (u < .5 ? dA : dB)(ctx); ctx.fillStyle = rgba('#060a26', s2(1 - Math.abs(2 * u - 1))); ctx.fillRect(-20, -20, W + 40, H + 40);
      ctx.save(); ctx.beginPath(); ctx.rect(-20, -20, W + 40, y + r > 588 ? 608 : H + 40); ctx.clip(); ctx.save(); ctx.globalAlpha *= s2(u * 2.5) * (1 - v); S.sunDisc(ctx, x, y, r); ctx.restore(); const spark = v * (1 - s2(lin(.78, .92, u))); halo(ctx, x, y, 74, P.g1, .95 * spark, { grain: 0 }); form(ctx, circlePts(x, y, r), rgba('#fffbe6', spark)); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(-20, -20, W + 40, book[1] - 140 * book[2] + mix(20, -12, s2(lin(.7, .85, u)))); ctx.clip(); fade(ctx, s2(u / .14) * (1 - s2(lin(.88, 1, u))), (c) => (u < .56 ? personT(c, ...f, { ...WHO.you, t, u: 1 - s2(u / .56), side: 1, sit: s2(lin(.28, .84, u)), l: mix(1, .3, v), r: 1 }) : S.doer(c, ...f, { sit: s2(lin(.28, .84, u)), t, l: .3, r: 1 }))); ctx.restore();
      ctx.save(); ctx.globalAlpha *= 1 - s2(lin(.78, 1, u)); S.slab(ctx, ...book); ctx.restore();
    } },
  });

  // H.31 · your desk between the piles: one line of light runs out of your head and draws a machine. It starts up, eats the pile and hands it back sorted
  const cam31 = (t, s) => { const [z, x, y] = glide(t, [[s.a + NIGHT, [1, 0, 0]], [s.b + .35, [1.07, 46, -10]]]); return { z, x, y }; }, FED = (s) => s.w('machine') + .1, turned = (t, s) => { const d = Math.max(0, t - s.w('machine')); return 2.6 * (d - .3 * (1 - Math.exp(-d / .3))); };
  add('H.31', {
    draw(ctx, t, s) {
      const a = s.a + NIGHT, able = s.w('able'), feed = FED(s), g = s2(lin(a, a + .45, t)), up = at(t, able - .1, .5, s2) * (1 - s2(lin(s.b - .5, s.b - .1, t))), cam = cam31(t, s), away = lin(s.b - .55, s.b, t), draw = glide(t, [[s.w('thought') - .04, .0003], [s.w('something'), .30], [s.w('work'), .66], [s.w('machine') + .03, 1]]);
      S.deskRoom(ctx, t, { cam, glow: (.2 + .8 * draw) * (1 - away), cut: 14 * lin(feed, s.b - 1.2, t), dim: .34 * (1 - s2(draw * 1.6)) + .5 * s2(lin(s.b - .55, s.b + .35, t)),
        you: (c) => fade(c, lin(a - .14, a - .09, t), (k) => S.doer(k, ...S.SEAT, { sit: 1, nod: -.7 * g + .9 * s2(away), lean: .5 * up, to: [[mix(mix(516, 640, g), 742, up), mix(mix(864, 796, g), 640, up)], [mix(538, 690, g), mix(864, 800, g)]], t, l: .3, r: 1 })) });
      layer(ctx, cam, 1, (c) => { if (away <= 0) S.notes(c, t, [...S.PHONE_AT, .92], { sq: .05, typed: 0, glow: 0 }); S.sorter(c, ...S.M31, { run: turned(t, s), full: (k) => lin(feed + .78 + .1 * k, s.b - .45 + .1 * k, t), fall: lin(s.b - .5, s.b - .05, t), line: { draw, flow: away, from: S.FROM_HEAD, to: S.TO_PHONE, tip: 1 - .5 * lin(feed, feed + .4, t) } }); S.feeding(c, t, feed, s.b - 1.2); });
    },
    // the line runs down into the phone, the phone comes up from the desk to our eyes
    out: { k: 'fn', lead: .55, dur: .9, fn: (ctx, u, dA, dB, t, s) => { const e = q4(lin(.24, 1, u)), cam = cam31(t, s), [px, py] = S.PHONE_AT, x0 = (px - W / 2 - cam.x) * cam.z + W / 2, y0 = (py - H / 2 - cam.y) * cam.z + H / 2, size = Math.exp(mix(Math.log(.92 * cam.z), Math.log(S.FULL[2]), e)); dA(ctx); S.notes(ctx, t, [mix(x0, S.FULL[0], e), mix(y0, S.FULL[1], e) - 520 * Math.sin(Math.PI * e), size], { typed: 0, sq: mix(.05, 1, s2(lin(.12, .5, u))), rot: -.16 * Math.sin(Math.PI * e), glow: 1 - e }); } },
  });

  // H.32 · the thought becomes a note. Three newer ones push it down and it goes grey
  add('H.32', {
    draw(ctx, t, s) { const ty = s.w('typed'), n = [s.w('note'), s.w('never'), s.w('again')]; S.nightDesk(ctx, 1 + .012 * lin(s.a + .35, s.b, t)); S.notes(ctx, t, S.FULL, { typed: lin(ty, n[0] - .3, t), push: n.map((w) => c3o(lin(w - .12, w + .3, t))), age: s2(lin(n[0], n[2] + .3, t)), glow: 0 }); },
    // the notes are the front of a shutter: slat by slat they tip away from the top down, warm light comes through, and it runs up in front of a lit window
    out: { k: 'fn', lead: .46, dur: 1.02, fn: (ctx, u, dA, dB, t, s) => { const d = t - s.b + .46, v = lin(.27, 1.0, d), [im, b] = nextPage(); if (d < .5) { b.reset(); dA(b); freeze(im); } if (d < .30) form(ctx, (c) => c.rect(0, 0, W, H), '#e8954a', orb(960, 560, 1150, '#ffe0a0', .95)); else dB(ctx); S.shutter(ctx, im, (i) => s2((d - .013 * i) / .17), 1190 * (.45 * v + .55 * s2(v))); } },
  });

  // H.33 · exactly your machine stands finished in a lit window, a ribbon on it, people queue; you walk past with your head down
  const cam33 = (t, s) => { const [z, x, y] = glide(t, [[s.a - .1, [1.12, 40, 30]], [s.b + .3, [1, 0, 0]]]); return { z, x, y }; };
  add('H.33', {
    draw(ctx, t, s) { const sure = s.w('surely'), done = s.w('done'), x = mix(760, 176, lin(s.a - .1, s.b + .3, t)); S.shopNight(ctx, t, { cam: cam33(t, s), you: [x, (1400 - x) / (STRIDE * 548)], cue: 62 * s2(lin(sure - .1, sure + .5, t)), stamp: bk(lin(done - .14, done + .14, t), 1.6) }); },
    // the old story comes down over the window like a printed paper blind, lit from behind; the sheet leans towards us and is the page of H.34. The words stand still from the first moment
    out: { k: 'fn', lead: .50, dur: .96, fn: (ctx, u, dA, dB, t, s) => {
      if (u > .98) return dB(ctx);
      const e = q4(lin(.22, 1, u)), cam = cam33(t, s), [x0, y0, x1, y1] = S.SHOW, A = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [(x - W / 2 - cam.x) * cam.z + W / 2, (y - H / 2 - cam.y) * cam.z + H / 2]), Q = S.SHEET34.map((q, i) => along(A[i], S.leanAt(look34(t, { ...s, a: s.b }), q), e));
      const down = q4(lin(-.04, .56, u)), L = along(Q[0], Q[3], down), R = along(Q[1], Q[2], down), r = 24 * s2(lin(0, .16, u)) * (1 - s2(lin(.5, .64, u))), lit = s2(lin(1, .55, u)), poly = (c, pts) => { c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); }, [im, b] = nextPage(); b.reset(); dB(b);
      (u < .7 ? dA : dB)(ctx); ctx.save(); ctx.beginPath(); ctx.rect(-20, -20, W + 40, H + 40); Q.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.clip('evenodd'); ctx.fillStyle = rgba('#100e33', u < .7 ? s2(u * 1.5) : lin(.95, .7, u)); ctx.fillRect(-20, -20, W + 40, H + 40); halo(ctx, W / 2, 560, 1200, P.g1, .45 * Math.sin(Math.PI * u), { grain: .3 }); ctx.restore();
      if (r > 0) { ctx.save(); poly(ctx, Q); ctx.clip(); form(ctx, [L, R, [R[0], R[1] + 90], [L[0], L[1] + 90]], null, sh(0, L[1], 0, L[1] + 90, '#4a2433', .55 * s2(lin(0, .16, u)), 1.3)); ctx.restore(); }          // the shadow the blind throws on what is still visible
      ctx.save(); poly(ctx, [Q[0], Q[1], R, L]); ctx.clip(); ctx.fillStyle = '#e6d9bd'; ctx.fillRect(-20, -20, W + 40, H + 40); ctx.save(); poly(ctx, S.SHEET34.map((q) => S.leanAt(look34(t, { ...s, a: s.b }), q))); ctx.clip(); ctx.drawImage(im, 0, 0); ctx.restore(); halo(ctx, W / 2, 470, 900, '#ffe2a0', .5 * lit, { op: 'multiply', grain: .3 }); ctx.restore();
      if (r > .5) form(ctx, [[L[0] - 10, L[1] - r], [R[0] + 10, R[1] - r], [R[0] + 10, R[1] + r], [L[0] - 10, L[1] + r]], '#e9cf9a', sh(0, L[1] - r, 0, L[1] + r, '#7a4a3c', .85, .9), sh(0, L[1] - r * .1, 0, L[1] - r, '#fff6dc', .9, .8));          // the roll it comes from
    } },
  });

  // H.34 + H.35 · the old story from a low angle: gold strokes run through it word by word and towards us · it stands up, at "The end." the paper tears, behind it lies the harbour in the light
  const look34 = (t, s) => { const wrong = s.w('wrong'), end = s.w('ending'); return [...glide(t, [[s.a - .4, [1.87, 517]], [wrong + .1, [1.93, 522]], [end - .12, [1.25, 713]], [end + 1, [1.27, 700]]]), .82 * (1 - q4(lin(wrong + .16, end - .12, t)))]; };      // "The end." stays below the picture until the sheet stands up
  const lean34 = (t, s) => .005 * Math.sin((t - s.w('ending') + .12) * 1.1), dawn = (c, t) => { c.save(); c.translate(-92, 0); S.harbour(c, t, { sun: .36, glow: 1, boats: 0, ringA: 0, boat: { x: 960, y: 806, s: .42 } }); c.restore(); };
  add('H.34', {
    draw(ctx, t, s) {
      const every = s.w('every'), wrong = s.w('wrong'), end = s.w('ending'), look = look34(t, s), open = lin(end - .14, end + .42, t); if (open <= 0) return S.leaning(ctx, look, (i) => lin(0, .17, t - (every - .05 + (wrong - every) * i / (S.WORD_N - 1))));
      scaled(ctx, 960, 540, look[0], (c) => {
        c.translate(-960, -look[1]);
        const y0 = mix(1180, -260, open ** 1.5), k = .194 * s2(open * 1.2) + .006 * lin(end + .4, s.b - .45, t); S.tear(c, y0, k, { paper: S.sheet34, behind: (b) => dawn(b, t) }); halo(c, 960, 640, 900, P.g1, .30 * s2(open), { grain: .3, flat: 1.1 });
      }, lean34(t, s)); },
    fast: (s) => [[s.w('wrong') + .4, s.w('ending') + .4]],
    // the tear closes from top to bottom like a zip fastener, the page behind it is whole and clean again and lies in the light of the lamp
    out: { k: 'fn', lead: .45, dur: .8, fn: (ctx, u, dA, dB, t, s) => {
      if (u > .985) return dB(ctx); const e = q4(u), [z0, y0] = look34(t, s), z = mix(z0, 1, e), y = mix(y0, 540, q4(clamp(u * 1.5))), whole = s2(lin(.1, .5, u)), zip = mix(-260, 1240, s2(lin(0, .84, u))), k = .2, [im, b] = nextPage(); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H); dB(b);
      scaled(ctx, 960, 540, z, (c) => { c.translate(-960, -y); S.tear(c, zip, k, { paper: (p) => { S.sheet34(p); p.save(); p.globalAlpha *= whole; p.drawImage(im, 0, 0); p.restore(); }, behind: (h) => dawn(h, t) }); halo(c, 960, 640, 900, P.g1, .30 * (1 - whole), { grain: .3, flat: 1.1 }); }, lean34(t, s) * (1 - e));
    } },
  });
  return shots;
};
