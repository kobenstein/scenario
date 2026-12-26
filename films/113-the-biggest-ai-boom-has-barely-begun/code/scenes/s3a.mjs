// scenes/s3a.mjs · film 113, station 3, part one (3.01–3.43): being first does not help when everybody holds the same stone; the machine is everywhere in weeks, trust walks from door to door;
// the money lies in the finished result. Places and things: lib/s3a_parts.mjs; here only what happens when.
import { W, H, P, morph, even, rrPts, q4, s2, xo, c3o, c3i, bk, spring, ring, at, osc, kf, glide, lin, mix, clamp, rgba, mixHex, form, sh, orb, halo, circlePts, stage, scaled, type, personF, personS, personT, flatLook, STRIDE, memo, canvas } from '../lib/kit.mjs';
import { WHO, stone, palm, grip, pinch, phone, leaf, lolly, twoClock, storyPage, storyBox, spot, rolls, rollAt, roll } from '../lib/props.mjs';
import { street, bakery, busy } from '../lib/s1_parts.mjs';
import { ropeBridge, bridgeStage, bridgeY, BRIDGE, fall, motes } from '../lib/s2a_parts.mjs';
import { rnd, word } from '../lib/sH_parts.mjs';
import * as B from '../lib/s3a_parts.mjs';

export default (T, R) => {
  const shots = [], add = (id, o) => shots.push({ id, ...o }), { mid } = B, BK = { skin: WHO.baker.look.skin, cuff: WHO.baker.look.coat };
  // a spoken word of a given sentence: w('3.02', 'everybody')
  const seenW = new Map(), w = (row, ph, nth = 0) => { const k = row + ph + nth; if (!seenW.has(k)) seenW.set(k, T.G(ph, nth, R[row] - .05)); return seenW.get(k); };
  const soft = (x) => .55 * s2(x) + .45 * q4(x);

  // 3.01 · the first one planted a flag; the water does not care
  add('3.01', {
    draw(ctx, t) { const a = R['3.01'], al = w('3.01', 'alone'), p = w('3.01', 'plan'); B.sandbank(ctx, t, { R: glide(t, [[a, 800], [w('3.01', 'first'), 700], [al, 420], [al + .40, 0]]), level: glide(t, [[al + .16, 0], [al + .60, 110], [p - .10, 300], [p + .50, 512], [p + 1.4, 536]]), lean: .19 * s2(lin(al + .1, p + .7, t)), push: .05 * s2(lin(a, p + .8, t)) }); },
    out: { k: 'fn', lead: .44, dur: .98, fn: (ctx, u, dA, dB, t) => B.flood(ctx, t, u, dA, dB) },
  });

  // 3.02 + 3.03 · a year later: everybody in your street holds the same stone, so do you; your other hand opens and is empty
  const folk = [[-5.85, 'grandma', 1.62], [-4.72, 'baker', 1.66], [-.66, 'plumber', 1.78], [1.32, 'student', 1.64], [3.62, 'roofer', 1.76]];
  add('3.02', {
    draw(ctx, t, s) {
      const a = R['3.02'], ev = w('3.02', 'everybody'), you = R['3.03'], open = w('3.03', 'have'), dn = w('3.03', "don't"), on = folk.map((_, i) => lin(ev - .16 + .2 * i, ev + .24 + .2 * i, t)), up = (d) => 1 - c3o(lin(you - .30 + d, you + .30 + d, t)), gone = c3i(lin(R['3.04'] - .42, R['3.04'] + .05, t)), dim = .30 * s2(lin(you - .2, you + .3, t)) + .28 * s2(lin(dn - .25, dn + .15, t));
      const S = street(ctx, t, { mood: 'rain', fore: 0, cam: { x: glide(t, [[a - .6, -1.42], [you, -1.14], [dn + 1, -1.08]]), y: glide(t, [[a - .6, 1.9], [you, 1.62], [dn + 1, 1.58]]), k: glide(t, [[a - .6, 164], [you, 184], [dn + 1, 190]]) },
        walk: (c, S) => folk.forEach(([x, who, h], i) => { const q = on[i], z = -.55, [X, Y] = S.pt(x, 0, z), k = S.k(z), g = clamp(q * 1.4); if (g > 0) { halo(c, X, Y - .95 * k, 1.25 * k, P.c2, .75 * g); halo(c, X, Y + .5 * k, .34 * k, P.c2, .55 * g, { flat: 2.6, grain: .5 }); }
          S.on(c, x, z, (m) => { personF(m, 0, 0, h, { ...WHO[who], arms: 'carry', wide: 236, hold: s2(clamp(q * 1.6 + .2)), t: t + i, l: .5 + .4 * g, r: .5 + .4 * g, nod: .3 * Math.sin(Math.PI * clamp(q)) }); }); if (q > 0) stone(c, X, Y - .60 * h * k, .17 * k * bk(clamp(q), 1.8), { gen: 6, t: t + i * .7, glow: .8 }); }) });
      if (dim > 0) { ctx.fillStyle = rgba('#06122e', dim); ctx.fillRect(-60, -60, W + 120, H + 120); }
      if (t > you - .4) {
        const yL = 846 + 760 * up(0) + 700 * gone + osc(t, 5), yR = 852 + 780 * up(.12) + 700 * gone + osc(t, 5, 2), o = bk(lin(open - .02, open + .46, t), .9), cl = (v, z) => mix(v, z, o);
        halo(ctx, 584, yL - 40, 520, P.c2, .75); palm(ctx, 584, yL, 1.02, { curl: [.35, .5, .55, .55, .6], rot: -.04, l: .7 }); halo(ctx, 584, yL - 30, 230, P.c2, .42); stone(ctx, 584, yL - 30, 124, { gen: 6, t, glow: .5 });
        halo(ctx, 1392, yR - 60, 620 * clamp(o), P.g1, .34 * clamp(o)); palm(ctx, 1392, yR, 1.06 + .03 * s2(lin(dn - .1, dn + .4, t)), { flip: true, rot: .04, spread: mix(.7, 1.05, o), curl: [cl(.8, .04), cl(1, .05), cl(1, .02), cl(1, .08), cl(1, .1)], l: 1 });
        const wet = s2(lin(open + .3, dn + .4, t)) * (1 - gone); if (wet > 0) { form(ctx, (c) => c.ellipse(1394, yR + 34, 58 * wet, 25 * wet, 0, 0, 7), rgba('#8fd0dc', .55), sh(1340, yR + 10, 1420, yR + 50, '#f0ffff', .9)); B.hits(ctx, t, [[1392, yR + 30], [1352, yR - 40], [1440, yR - 20], [1400, yR + 70]], { h: 620, rate: 2.0 }); }
      }
    },
    // the two halves of the jacket close over the street
    out: { k: 'fn', lead: .46, dur: .92, fn: (ctx, u, dA, dB, t) => { if (u >= 1) return dB(ctx); dA(ctx); j04(ctx, t, 1180 * (1 - mid(u)), 1, s2(lin(.62, 1, u))); } },
  });

  // 3.04 · snap, snap, snap: one side ends too high, the last button finds nothing
  const snapT = (i) => w('3.04', 'something') - .14 + .19 * i, j04 = (ctx, t, apart = 0, cap = 1, neck = 1) => {
    const no = w('3.04', "doesn't"), fit = w('3.04', 'fit'), G = B.jacket(ctx, t, { apart, cap, neck, snap: (i) => bk(lin(snapT(i), snapT(i) + .13, t), 2.2), cam: glide(t, [[snapT(0) - .3, 1010], [snapT(1), 860], [snapT(3), 330], [no + .1, 70], [fit + 1, 40]]), tug: kf(t, [[no - .12, 0], [no + .08, 1, c3o], [no + .2, 1], [no + .28, 0, c3i]]) + kf(t, [[fit - .1, 0], [fit + .06, 1.15, c3o], [fit + .14, 1.15], [fit + .22, 0, c3i]]) - .5 * ring(Math.max(0, t - fit - .2), 2.6, 4) });
    for (let i = 0; i < 4; i++) { const cam = glide(t, [[snapT(0) - .3, 1010], [snapT(1), 860], [snapT(3), 330], [no + .1, 70], [fit + 1, 40]]); B.snapSpray(ctx, 960 - apart, B.CAPS[i] - cam, lin(snapT(i) + .05, snapT(i) + .42, t)); } return G; };
  add('3.04', {
    draw(ctx, t) { j04(ctx, t); }, fast: () => [[snapT(0), snapT(3) + .3]],
    // it springs open again, the button that fits nowhere falls onto the baker's table and is dough
    out: { k: 'fn', lead: .40, dur: .95, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); dB(ctx); const G = j04(ctx, t, 1260 * mid(clamp(u * 1.15)), 0, 1 - s2(lin(0, .30, u))), p0 = [G.cap[0] + 1260 * mid(clamp(u * 1.15)), G.cap[1]], v = lin(0, .74, u), to = ball05(t); if (v >= 1) return;
      const e = c3i(v), x = mix(p0[0], to[0], s2(v)), y = mix(p0[1], to[1], e) - 120 * Math.sin(Math.PI * v), r = mix(1.12, 2.5, s2(v)), m = s2(lin(.25, .85, v)); scaled(ctx, x, y, r, (c) => { if (m < 1) B.capArt(c, 1 - s2(lin(0, .3, v))); if (m > 0) flatDough(c, m); });
    } },
  });
  const cam05 = (t) => { const k = glide(t, [[R['3.05'] - .5, 0], [w('3.06', 'kind'), .45], [w('3.06', 'ago') + .6, 1]]); return { x: mix(-3.38, -3.18, k), y: 1.42, k: mix(800, 836, k) }; }, ball05 = (t) => { const c = cam05(t); return [960 + (-3.31 - c.x) * c.k, 540 + (c.y - .9) * c.k - 154]; };      // ball05 = where the ball of dough lands
  const flatDough = (c, m) => { c.save(); c.globalAlpha *= m; form(c, circlePts(0, 0, 66), '#f0d5a8', sh(70, 40, -20, -20, '#a5694a', .9), sh(-66, -60, 0, 0, '#fff3d6', .95)); c.restore(); };

  // 3.05 + 3.06 · light races through the shop, the dough takes its time; then one of the streaks turns into the quill of the shoe ad and writes the answer she still writes herself
  add('3.05', {
    draw(ctx, t) {
      const a = R['3.05'], kind = w('3.06', 'kind'), jas = w('3.06', "Jasper's"), dr = w('3.06', 'drafted'), yrs = w('3.06', 'years'), ago = w('3.06', 'ago'), land = a + .30, sp = s2(lin(a - .1, a + .25, t)) * (1 - s2(lin(kind - .45, kind + .15, t))), cam = cam05(t), push = Math.sin(t * 1.7);
      const S = bakery(ctx, t, { mood: 'dawn', chair: false, cam, behind: (c, S) => { S.on(c, -4.2, 0, (k) => busy(k, 0, 0, 1.68, { ...WHO.baker, near: [326 + 10 * push, -588 + 9 * push], far: [388 + 10 * push, -598 + 9 * push], bow: .16 + .015 * push, l: .35, r: .9, t })); B.streaks(c, t, { a: sp, n: 8, seed: 3, y0: 60, y1: 690, w: 8 }); } }).S;
      const X = (x) => S.X(x, 0), dy = S.Y(.9, 0); B.dough(ctx, X(-3.31), dy + 6, 386, { ball: t < land ? null : 1 - bk(lin(land, land + .20, t), 1.4), rise: .30 + .70 * s2(lin(land, ago, t)), press: .5 * ring(t - land, 2.2, 5) + .10 * push, t });
      const ad = s2(lin(kind - .1, kind + .3, t)) * (1 - .8 * s2(lin(dr, dr + .5, t))), CX = X(-2.86), CY = dy - 226; B.shoeAd(ctx, X(-3.02), 246, 226, { lit: ad, rot: -.03 });
      const wrote = (t) => lin(dr - .30, yrs + .05, t), wr = wrote(t), age = s2(lin(yrs - .1, ago + .5, t)), tip = [0, 0]; for (let i = -4; i <= 4; i++) { const p = B.penAt(ctx, CX, CY, 478, wrote(t + i * .024), -.02); tip[0] += p[0] / 9; tip[1] += p[1] / 9; } B.replyCard(ctx, CX, CY, 478, { write: wr, age, t, rot: -.02, hot: 1 - s2(lin(yrs, yrs + .4, t)) });
      // the years come off the block, two a second
      const y0 = dr + .30, n = clamp((t - y0) / .46, 0, 4), i = Math.min(3, Math.floor(n)), tear = n >= 4 ? 0 : s2(clamp((n - i) * 1.25)); leaf(ctx, X(-2.43), 292, 262, { day: String(2022 + (n >= 4 ? 4 : i)), next: String(2023 + i), tear, t });
      B.streaks(ctx, t, { a: sp, n: 6, seed: 50, y0: 160, y1: 820, w: 15, v: 4600, len: 1300 });
      // the last streak slows down, curls and is a quill
      const q0 = kind - .62, q = lin(q0, kind + .10, t); if (q > 0 && t < ago + 1) { const pA = [X(-3.02) + 40, 330], e = c3o(q), hop = s2(lin(jas + .45, dr - .28, t)), out = c3i(lin(yrs + .1, ago + .25, t)), sc = 14 * Math.sin(t * 9) * (1 - hop) * e, x0 = mix(-300, pA[0], e) + sc, yy0 = mix(520, pA[1], s2(q)) - 90 * Math.sin(Math.PI * q) + 8 * Math.cos(t * 9), x = mix(x0, tip[0], hop) + 1100 * out, y = mix(yy0, tip[1], hop) - 150 * Math.sin(Math.PI * hop) - 700 * out; if (q < 1) form(ctx, [[x - 900 * (1 - e) - 40, y - 60], [x + 20, y - 34], [x + 40, y - 20], [x - 10, y - 8]], null, sh(x + 20, y, x - 900 * (1 - e) - 40, y - 40, P.c1, .9)); B.quill(ctx, x, y, mix(.62, .86, hop) * mix(.7, 1, e), { t, rot: mix(1.0 * (1 - e), 0, hop) + .06 * Math.sin(t * 9) * (hop < 1 ? 1 : .6) + .5 * out }); }
    },
    fast: (s) => [[R['3.05'] - .3, R['3.06'] + .3]],
    // she steps in front of us; the old card goes over into her phone as the next question
    out: { k: 'fn', lead: .52, dur: .98, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), D = W * 1.02 * (1 - e); ctx.save(); ctx.translate(-260 * e, 0); dA(ctx); ctx.restore(); B.flat(ctx, s2(lin(.60, .97, e)), (c) => { c.translate(D, 0); dB(c); });
      ctx.save(); ctx.beginPath(); B.backPath(ctx, D + BX, 2700, 2600); ctx.rect(D + BX, -60, W + 400, H + 120); ctx.clip(); ctx.translate(D, 0); dB(ctx); ctx.restore();
    } },
  });

  // 3.07 · she still types every answer herself, letter by letter, with flour on her finger
  const BX = 654, PH = [1118, 424, 3.35], shopCam = (t) => { const a = R['3.07'], b = R['3.08']; return { x: glide(t, [[a - .6, 4.30], [b - .35, 4.34], [b + .55, 4.35], [w('3.08', 'nobody') - .3, 4.38], [R['3.09'] + .5, 4.62]]), y: glide(t, [[a - .6, 1.52], [b - .35, 1.54], [b + .55, 1.40], [w('3.08', 'nobody') - .3, 1.42], [R['3.09'] + .5, 1.70]]), k: Math.exp(glide(t, [[a - .6, Math.log(740)], [b - .35, Math.log(716)], [b + .55, Math.log(436)], [w('3.08', 'nobody') - .3, Math.log(452)], [R['3.09'] + .5, Math.log(520)]])) }; };
  const phoneScene = (ctx, t, away) => {
    const u = lin(w('3.07', 'still') - .25, w('3.07', 'hand') + .55, t), q = B.typing(u), [X, Y, k] = PH, y = Y + 1500 * away + osc(t, 4), rot = -.035;
    grip(ctx, X - 149, y + 296, 1.03, { flip: true, ...BK, rot: rot, l: .6, hold: (c) => { c.save(); c.scale(-1, 1); phone(c, 149 / 1.03, -296 / 1.03, k / 1.03, { light: '#dff3ff', glow: .5, screen: (g) => B.chatScreen(g, t, u) }); c.restore(); } });
    const cr = Math.cos(rot), sr = Math.sin(rot), dx = q.at[0] * k + 149, dy = q.at[1] * k - 296, px = X - 149 + dx * cr - dy * sr, py = y + 296 + dx * sr + dy * cr; B.pointer(ctx, px + 3, py + 20 - 17 * q.down, .80, { ...BK, flour: 1, rot: .16 + .03 * Math.sin(t * 5), l: 1, press: q.down, up: 84, cl: .55 });
  };
  add('3.07', {
    pre: .12,
    draw(ctx, t) { shop(ctx, t, 1, 0, 0); },
    // she lowers the phone and looks up: the same room, the camera steps back
    out: { k: 'fn', lead: .42, dur: 1.0, fn: (ctx, u, dA, dB, t) => { if (u >= 1) return dB(ctx); shop(ctx, t, 1 - s2(lin(.25, 1, u)), mid(u), c3i(lin(0, .62, u))); } },
  });

  // 3.08 · from inside: the seasons race past her door, the bell above it does not move
  // near 1 = we stand right behind her in the evening, 0 = she waits in the middle of the shop and the days fly by
  // away 0 = she holds her phone in front of her, we look over her shoulder; 1 = it is gone
  // one day for each season, all of the same length; the winter day stays until its patch of sun has become the page
  const days = (t) => { const a = R['3.08'] - .5, b = R['3.08'] + .55, e = R['3.09'] - .44, sp = 3.025 / (e - b), s = lin(a, b, t); return t < b ? -.46 * (2 * s ** 3 - 3 * s * s + 1) + sp * (b - a) * (s ** 3 - s * s) : t < e ? sp * (t - b) : 3.025 + .12 * (1 - Math.exp((e - t) * sp / .12)); };
  const shop = (ctx, t, dusk, back, away = 1) => {
    const cam = shopCam(t), v = days(t), night = B.nightOf(v), dark = Math.max(.80 * dusk, .15 * night);
    bakery(ctx, t, { mood: 'day', chair: false, cam, outside: (c, S) => { B.racing(c, S, t, v); if (dusk > 0) { c.fillStyle = rgba('#0a1244', .20 * dusk); c.fillRect(-60, -60, W + 120, H + 120); } },
      behind: (c, S) => {
        // the sun runs over floor and wall, once a day
        const ang = ((v + .5) % 1 + 1) % 1 * 2 - 1, day = (1 - night) * (1 - dusk), k = S.k(1.84); c.save(); c.globalCompositeOperation = 'screen'; for (const [x0, x1] of [[1.7, 2.75], [2.9, 3.95], [4.72, 5.44]]) form(c, [S.pt(x0 - ang * 1.1, 0, 1.2), S.pt(x1 - ang * 1.1, 0, 1.2), S.pt(x1 - ang * 2.6, 0, -1.3), S.pt(x0 - ang * 2.6, 0, -1.3)], null, sh(0, S.Y(0, 1.2), 0, S.Y(0, -1.5), '#ffd79a', .85 * day, 1.5)); c.restore();
        if (dark > 0) { c.fillStyle = rgba('#0b1240', dark); c.fillRect(-60, -60, W + 120, H + 120); }
        B.shopBell(c, S.X(5.32, 1.84), S.Y(2.93, 1.84), .33 * k, { lit: 1 - .62 * dark, rot: 0 });
        const h = mix(2600 / S.k(0), 1.66, back), x = mix(4.30 + (BX - 960) / S.k(0), 3.12, back), yF = mix((2700 - S.Y(0, 0)) / S.k(0), 0, back); const her1 = (c, arms) => S.on(c, x, 0, (m) => personF(m, 0, yF, h, { ...WHO.baker, back: true, arms, t, l: mix(.2, .25 + .6 * day * clamp(-ang + .4), back), r: mix(1, .25 + .6 * day * clamp(ang + .4), back), nod: .35 * s2(lin(w('3.08', 'her') - .2, w('3.08', 'her') + .3, t)) })); const arm = s2(lin(.22, .78, back)), her = (c) => { if (arm <= 0 || arm >= 1) return her1(c, arm ? 'down' : 'none'); const mx = S.X(x, 0); c.save(); c.translate(mx, 0); c.scale(mix(.66, 1, s2(lin(0, .72, arm))), 1); c.translate(-mx, 0); her1(c, 'down'); c.restore(); B.flat(c, 1 - s2(lin(.72, 1, arm)), (k0) => her1(k0, 'none')); };      // her arms come out from behind her body while we step back
        // the screen lights her hair, her neck and the shoulder next to it
        if (away >= 1) return her(c); phoneScene(c, t, away); const k0 = S.k(0), bx = S.X(x, 0), by = S.Y(0, 0) + yF * k0, bh = h * k0; B.lit(c, her, (c) => form(c, (q) => q.rect(bx - .2 * bh, by - 1.05 * bh, .4 * bh, .7 * bh), null, sh(bx + .150 * bh, by - .80 * bh, bx + .043 * bh, by - .80 * bh, '#cdeeff', .9 * (1 - away)))); } });
  };
  add('3.08', {
    draw(ctx, t) { shop(ctx, t, 0, 1); },
    // the patch of sun on the wall comes up as a sheet of paper: the page of that Tuesday
    out: { k: 'fn', lead: .44, dur: .98, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), [x, y, pw, ph] = leafAt();
      if (e >= .5) { const q = 2 * e - 1, z = mix(2.2, 1, q); pageBack(ctx, t); leafShade(ctx, mix(960, x, q), y, pw * z / 2, ph * z / 2, q); B.sheet(ctx, mix(960, x, q), y, pw * z, ph * z, .03 * osc(t, 1) * q, B.tuesday(), B.tuesday()); return; }
      const w2 = pw * 1.1, h2 = ph * 1.1, q = [[1010, 960], [1290, 960], [1050, 1090], [690, 1090]].map((p, i) => [mix(p[0], 960 + (i % 3 ? w2 : -w2), 2 * e), mix(p[1], y + (i < 2 ? -h2 : h2), 2 * e)]), cx = q.reduce((k, p) => k + p[0], 0) / 4, cy = q.reduce((k, p) => k + p[1], 0) / 4, ww = q[1][0] - q[0][0], hh = q[3][1] - q[0][1];
      dA(ctx); ctx.save(); ctx.globalAlpha *= s2(lin(0, .16, u)); form(ctx, q, '#f3ead6', sh(q[2][0], q[2][1], q[0][0], q[0][1], '#c9b293', .7)); ctx.beginPath(); ctx.moveTo(...q[0]); for (const p of q.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.clip(); ctx.globalAlpha *= s2(lin(.12, .4, e)); ctx.drawImage(B.tuesday(), cx - ww / 2, cy - hh / 2, ww, hh); ctx.restore();
    } },
  });

  // 3.09 · the lawyers' Tuesday turns over, there is a drawing on its back
  const leafAt = () => [790, 556, 1034, 940], pageBack = (ctx) => ctx.drawImage(B.lawWall(), -80, -80);
  const leafShade = (ctx, x, y, a, b, k = 1) => form(ctx, [[x - a + 30, y - b + 40], [x + a + 30, y - b + 40], [x + a + 50, y + b + 40], [x - a + 10, y + b + 40]], rgba('#0b0f34', .45 * k));      // a, b = half its width and height
  const lampInk = () => memo('s3a lampInk', () => { const [im, c] = canvas(W, H); c.fillStyle = '#f0e6d0'; c.fillRect(0, 0, W, H); form(c, [[0, 0], [W, 0], [W, H], [0, H]], null, sh(W, H, 700, 300, '#c4ab88', .7)); B.lampRow(c, 0, { line: 1 }); return im; });
  add('3.09', {
    draw(ctx, t) {
      const f0 = w('3.09', "lawyers'") + .20, turn = q4(lin(f0, f0 + .92, t)), [x, y, pw, ph] = leafAt(t), z = s2(lin(f0 + .30, f0 + .98, t)); pageBack(ctx, t);
      const Wd = mix(pw, W * 1.0, z), Hd = mix(ph, H * 1.0, z); if (turn < 1) leafShade(ctx, x, y, Wd * .5 * Math.abs(Math.cos(Math.PI * turn)), Hd / 2);
      B.sheet(ctx, mix(x, 960, z), mix(y, 540, z) - 40 * Math.sin(Math.PI * turn), Wd, Hd, Math.PI * turn + .03 * osc(t, 1) * (1 - turn), B.tuesday(), lampInk());
    },
    // ink wash runs down the sheet and the drawing becomes the room
    out: { k: 'fn', lead: .34, dur: .98, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); dA(ctx); const y = mix(-160, H + 190, soft(u)), wv = (x) => 46 * Math.sin(x * .006 + 1) + 28 * Math.sin(x * .017 + t * 2) + 60 * Math.max(0, Math.sin(x * .0111 + 2)) ** 3, path = (c, d) => { c.moveTo(-60, -80); c.lineTo(-60, y + d + wv(-60)); for (let x = -60; x <= W + 60; x += 24) c.lineTo(x, y + d + wv(x)); c.lineTo(W + 60, -80); c.closePath(); };
      form(ctx, (c) => path(c, 34), null, sh(0, y + 90, 0, y - 60, '#3b2f6e', .0), (c) => { c.fillStyle = rgba('#5a4a86', .55); c.fillRect(-80, -80, W + 160, H + 200); }); ctx.save(); ctx.beginPath(); path(ctx, 0); ctx.clip(); dB(ctx); ctx.restore();
    } },
  });

  // 3.10 · the largest lamp crashes down by a fifth, the others follow and go out
  const num = (size, c0 = '#fff1d0', c1 = '#ffb35c') => (c) => word(c, size, c0, { key: 'n' + c1 }, sh(0, size * .12, 0, -size * .66, c1, .85));
  const lampDown = (t) => { const hit = w('3.10', 'fifth'), f = lin(hit - .30, hit, t); return .92 * (f < 1 ? c3i(f) : 1 - .10 * Math.abs(Math.sin((t - hit) * 11)) * Math.exp(-5 * (t - hit))); }, lampSwing = (t) => .055 * ring(t - w('3.10', 'fifth'), .55, .75) + .004 * Math.sin(t * .9), hallCam = (t) => B.lampStage({ x: glide(t, [[R['3.10'] - .6, -.10], [w('3.10', 'fifth'), 0], [R['3.11'], .22]]), f: glide(t, [[R['3.10'] - .6, 1130], [R['3.11'], 1185]]) });
  const hall = (ctx, t, first = 0) => {
    const hit = w('3.10', 'fifth'), tt = [w('3.10', 'not') - .02, w('3.10', 'only') + .02, w('3.10', 'one') + .06, w('3.10', 'hit') + .08], v0 = hit + .10;
    B.lampRow(ctx, t, { S: hallCam(t), first, down: (i) => (i === 0 ? lampDown(t) : i <= 4 ? [0, .42, .40, .38, .36][i] * bk(lin(tt[i - 1], tt[i - 1] + .24, t), 1.4) : 0), swing: (i) => (i === 0 ? lampSwing(t) : (i <= 4 ? .05 * ring(t - tt[i - 1], .8, 1.1) * (i % 2 ? -1 : 1) : 0) + .004 * Math.sin(t * .9 + i)), dust: lin(hit, hit + 1.1, t), on: (i) => (i === 0 ? 1 - .62 * s2(lin(hit - .02, hit + .16, t)) : i <= 4 ? 1 - .94 * s2(lin(tt[i - 1] + .02, tt[i - 1] + .2, t)) : 1) });
    B.rollIn(ctx, '−18%', 1122, 404, 330, (i) => xo(lin(v0 + .10 * i, v0 + .5 + .10 * i, t)), num(330)); type(ctx, 'one day · Feb 3, 2026', 1150, 474, { size: 34, font: 'inter', weight: 500, color: '#e6dffa', a: s2(lin(v0 + .6, v0 + 1.0, t)) });
  };
  add('3.10', {
    draw(ctx, t) { hall(ctx, t); }, fast: () => [[w('3.10', 'fifth') - .3, w('3.10', 'fifth') + .2]],
    // the cable breaks: we fall with the lamp, out of the hall and behind the ridge of the mountain
    out: { k: 'fn', lead: .46, dur: 1.16, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), S = hallCam(t), [lx, ly, lr] = B.lampAt(S, 0, lampDown(t)), y0 = 1210 * (1 - e), q = s2(lin(0, .8, u)), x = mix(lx, 1172, q), y = mix(ly, 420, s2(lin(0, .6, u))) + 330 * c3i(lin(.55, 1, u)), r = mix(lr, 58, q), rot = 1.5 * c3i(lin(.08, .95, u)), k = S.k(.5), cut = ly - 1.22 * lr - 70, own = s2(lin(0, .09, u)), lamp = (c) => { c.save(); c.globalAlpha *= own; c.translate(x, y); c.rotate(rot + lampSwing(t) * (1 - q)); B.hangLamp(c, 0, 0, r, { on: .38, len: 1.22 * r + 70 * r / lr, name: 'THOMSON REUTERS' }); c.restore(); };
      ctx.save(); ctx.translate(0, -1210 * e); hall(ctx, t, 1); if (own < 1) B.flat(ctx, 1 - own, (c) => hall(c, t)); ctx.strokeStyle = '#0a0f2c'; ctx.lineWidth = lr * .035; ctx.beginPath(); ctx.moveTo(lx - 20 * Math.sin(u * 9) * u, cut + 40 * u); ctx.lineTo(lx, ly - 3.65 * k - 900); ctx.stroke(); ctx.restore();
      form(ctx, [[-60, y0 - 460], [W + 60, y0 - 460], [W + 60, y0 + 40], [-60, y0 + 40]], null, sh(0, y0 - 90, 0, y0 - 440, '#33245c', s2(lin(0, .24, u)), 1)); flank(ctx, t, { up: y0, lamp });
    } },
  });

  // 3.11 · a whole flank breaks out of the mountain; the number stands in the fresh rock
  const hitT = R['3.11'] + .60, ink = (size) => (c) => word(c, size, '#2c1b52', { key: 'rock' }, sh(0, size * .1, 0, -size * .7, '#6a2f5a', .8));
  const flank = (ctx, t, { up = 0, lamp = null, q = 0 } = {}) => {
    const c0 = w('3.11', 'software') - .16, ts = w('3.11', 'stocks') + .10, c1 = ts - .08, cr = lin(c0, c1, t), rip = (i) => lin(mix(c0, c1, [0, .20, .36, .49, .62, .76, 1][i]) + .01, ts, t), sl = t - ts, e8 = w('3.11', 'eight'), bi = w('3.11', 'billion'), sp = R['3.12'], ta = 1 - s2(lin(.10, .55, q));
    B.mountain(ctx, t, { up, crack: cr, slide: sl, q, spring: s2(lin(.12, 1, q)), push: .045 * s2(lin(R['3.11'] - .4, sp, t)) * (1 - q), shake: 7 * ring(t - hitT, 9, 6) + (sl > 0 ? 6 * Math.sin(sl * 47) * Math.exp(-1.7 * sl) : 0), tuft: lin(sp - .1, sp + 1.6, t), rip,
      behind: (c) => { const d = t - hitT; if (d > 0 && d < 2.4) for (let i = 0; i < 18; i++) { const u = clamp(d / (1.3 + rnd(i))), h = rnd(i + 2), r = (34 + 74 * rnd(i + 4)) * c3o(u) * (1.25 - .5 * h); orb(1172 + 330 * (rnd(i + 9) - .5) * (.25 + .75 * u) * (1.2 - h), 214 - 190 * c3o(u) * h + up, r, i % 3 ? '#e9cdb4' : '#b9a0c4', .85 * (1 - u) ** 1.3, 1)(c); } lamp?.(c); },
      text: (c) => { if (ta <= 0) return; c.save(); c.globalAlpha *= ta; type(c, 'MORE THAN', 1010, 470, { size: 92, align: 'center', color: '#5a2f5a', sp: 8 }); B.rollIn(c, '$800 BILLION', 1016, 690, 236, (i) => xo(i < 5 ? lin(e8 - .10 + .07 * i, e8 + .26 + .07 * i, t) : lin(bi - .12 + .035 * (i - 5), bi + .22 + .035 * (i - 5), t)), ink(236), { align: 'center' }); type(c, 'software stocks · one week · Feb 2026', 1016, 756 + 14 * (1 - c3o(lin(bi, bi + .4, t))), { size: 36, font: 'inter', weight: 600, align: 'center', color: '#4a2850', a: s2(lin(bi, bi + .4, t)) }); c.restore(); }, plant: q > 0 ? (c) => shoot(c, t) : null });
    if (q < .5) B.flock(ctx, 1560, 900 + up, t - ts + .1, 13);
  };
  const valley = (ctx, t, q) => { const h = w('3.12', 'hundred'), z = glide(t, [[R['3.12'] - .4, 1], [R['3.12'] + .95, 1.40], [w('3.12', 'young') - .2, 1.34], [h - .25, 1], [R['3.13'], .985]]); ctx.save(); ctx.translate(1262, 905); ctx.scale(z, z); ctx.translate(-1262, -905); flank(ctx, t, { q }); ctx.restore(); };
  add('3.11', {
    draw(ctx, t) { flank(ctx, t); }, fast: () => [[w('3.11', 'lost') - .3, w('3.11', 'hundred') + .3]],
    // down into the valley, and it is spring: green climbs the flank
    out: { k: 'fn', lead: .50, dur: 1.36, fn: (ctx, u, dA, dB, t) => (u >= 1 ? dB(ctx) : valley(ctx, t, mid(u))) },
  });

  // 3.12 · in the rubble something grows; the sum stands up out of the stones beside it
  const GROW = (t) => kf(t, [[w('3.12', 'spring') - .10, 0], [w('3.12', 'crash'), .20], [w('3.12', 'young'), .34, s2], [w('3.12', 'called') + .1, .56, s2], [w('3.12', 'hundred'), .70, s2], [w('3.12', 'year') + .3, 1, s2]]);
  const shoot = (c, t) => { const b = w('3.12', 'spring') - .10, le = w('3.12', 'Legora'), hu = w('3.12', 'hundred'), mi = w('3.12', 'million'), ye = w('3.12', 'year'), r = c3o(lin(b, b + .5, t));
    { const v = s2(lin(hu - .3, hu + .2, t)); if (v > 0) { c.save(); c.translate(500, 730); c.scale(1, .42); orb(0, 0, 800, '#21164c', .95 * v, .8)(c); c.restore(); } }
    B.rollIn(c, '$100M', 92, 770, 348, (i) => xo(i < 4 ? lin(hu - .12 + .07 * i, hu + .32 + .07 * i, t) : lin(mi - .12, mi + .30, t)), num(348, '#fffaf0', '#ffcf7a')); type(c, 'A YEAR', 112, 860 + 30 * (1 - c3o(lin(ye - .22, ye + .1, t))), { size: 104, color: '#fff3d6', sp: 6, a: s2(lin(ye - .22, ye - .02, t)) }); type(c, 'April 2026', 520, 856, { size: 40, font: 'inter', weight: 600, color: '#ffe9c4', a: s2(lin(ye + .1, ye + .5, t)) });
    B.sprout(c, 1262, 950, 640, GROW(t), t); c.save(); c.translate(1300 + 74 * r, 946 + 8 * r); c.rotate(1.1 * r); B.boulder(c, 0, 0, 58, 41); c.restore(); B.label(c, 1640, 930, .92, 'LEGORA', bk(lin(le - .16, le + .12, t), 1.1)); };
  add('3.12', {
    draw(ctx, t) { valley(ctx, t, 1); },
    // we rise along the stem, and it grows past us
    out: { k: 'fn', lead: .46, dur: 1.12, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), Y = 1160 * e, Yn = Y - 10 * (1 - e) + 360 * Math.min(1, e * 4, (1 - e) * 5), dy = Math.min(0, Yn - 1160), z = 1 + 1.7 * e, tx = 1262 + 26 * Math.sin(2.6) + 14 * Math.sin(t * 1.1);
      ctx.save(); ctx.translate(1262, Y); ctx.scale(z, z); ctx.translate(-1262, 0); dA(ctx); ctx.restore(); B.feather(ctx, (c) => { c.translate(0, dy); stem(c, t, 0); }, [0, Yn - 360 * Math.min(1, e * 4, (1 - e) * 5) - 2], [0, Yn]);
      const top = mix(Y + 330 * z, -80, s2(lin(0, .22, u))); ctx.save(); ctx.beginPath(); ctx.rect(-80, top, W + 160, H + 200 - top); ctx.clip(); ctx.translate(0, dy); stem(ctx, t, 1, [1262 + (tx - 1262) * z, Y + 330 * z - dy, 8 * z]); ctx.restore();
    } },
  });

  // 3.13 + 3.14 · eighteen knots, eighteen months; then one leaf unrolls and carries the sign of the law
  const stemDy = (t) => glide(t, [[w('3.13', 'took') - .6, 0], [w('3.13', 'there') + .1, 26], [R['3.15'], 60]]);
  const stem = (ctx, t, only = null, foot = null, bare = 0) => {
    const a = w('3.13', 'took'), en = w('3.13', 'there') + .1, ei = w('3.13', 'eighteen'), mo = w('3.13', 'months'), wk = w('3.14', 'works'), la = w('3.14', 'law'), o = c3i(lin(wk - .34, wk + .02, t)), g = lin(wk - .10, la + .16, t);
    B.stalk(ctx, t, { only, foot, dy: stemDy(t), on: (i) => lin(a - .05 + (en - a) * (i / 18) ** .92, a + .16 + (en - a) * (i / 18) ** .92, t), front: (c) => { if (g > 0 && !bare) lawLeaf(c, t, g); } });
    if (only === 1 || o >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - o * o; const dy = 260 * o; B.rollIn(ctx, '18', 250, 640 + dy, 560, (i) => xo(lin(ei - .12 + .09 * i, ei + .34 + .09 * i, t)), (c) => word(c, 560, '#0f4a6a', { key: '18' }, sh(0, 60, 0, -420, '#1f7a5a', .8))); type(ctx, 'MONTHS', 262, 772 + dy + 30 * (1 - c3o(lin(mo - .16, mo + .14, t))), { size: 124, color: '#0f4a6a', sp: 10, a: s2(lin(mo - .16, mo + .04, t)) }); ctx.restore();
  };
  const LEAF = [1218, 640, Math.PI + .20, 900], lawLeaf = (c, t, g) => B.sproutLeaf(c, ...LEAF, g, { t, still: 1, over: (k, l, wd) => { const v = lin(w('3.14', 'law') - .14, w('3.14', 'law') + .16, t); if (v <= 0) return; k.save(); k.translate(l * .46, 0); k.rotate(-LEAF[2]); halo(k, 0, 0, 330 * v, P.g1, .7 * v); type(k, '§', 0, 122, { size: 400 * bk(v, 1.2), align: 'center', color: '#fff8dc' }); k.restore(); } });
  add('3.13', {
    draw(ctx, t) { stem(ctx, t); },
    // the leaf lets go, sails over to the cliff and is the cover of a law book
    out: { k: 'fn', lead: .78, dur: 1.04, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), o = Math.min(1, e * 5, (1 - e) * 4), X = (W + 80) * (1 - e) - 480 * o; ctx.save(); ctx.translate(-(W + 80) * e, 0); stem(ctx, t, null, null, 1); ctx.restore(); B.feather(ctx, (c) => { c.translate(X, 0); cliff(c, t, { green: 0 }); }, [X - 80 + 560 * o, 0], [X - 80, 0]);
      const [bx, by, bw, bh] = B.STAND[1], m = s2(lin(.06, .74, u)), sq = Math.cos(2 * Math.PI * m), PT = morph(leafPts(t), B.bookPts(bx, by, bw, bh), m), cx = PT.reduce((p, a) => p + a[0], 0) / PT.length, cy = PT.reduce((p, a) => p + a[1], 0) / PT.length, ty = -130 * Math.sin(Math.PI * s2(lin(.06, 1, u))), sx = Math.abs(sq) < .09 ? .09 : Math.abs(sq), f = s2(lin(.68, .84, u));
      const vein = 1 - s2(lin(0, .20, u)), place = (c) => { c.translate(cx, cy + ty); c.scale(sx, 1); c.translate(-cx, -cy); }; ctx.save(); place(ctx); if (f < 1) { form(ctx, PT, mixHex('#6fbf5a', B.LEG[0], m), sh(cx + 300, cy + 260, cx, cy, mixHex('#256a4a', B.LEG[2], m), .85), sh(cx - 420, cy - 260, cx - 60, cy, mixHex('#e6f7a8', B.LEG[1], m), .8)); if (sx > .2) type(ctx, '§', cx, cy + mix(122, 36, m), { size: mix(400, 230, m), align: 'center', color: mixHex('#fff8dc', P.g1, m) }); } if (f > 0) { ctx.save(); ctx.globalAlpha *= f; ctx.translate(bx, by); B.face(ctx, bw, bh, B.LEG, ['LEGORA'], 1); ctx.restore(); } ctx.restore(); if (vein > 0) B.flat(ctx, vein, (c) => { place(c); c.translate(0, stemDy(t)); lawLeaf(c, t, 1); });
    } },
  });
  const leafPts = (t) => { const [x, y, a, L] = LEAF, dy = stemDy(t), w0 = L * .30, q = []; for (let i = 0; i <= 24; i++) { const u = i / 24, b = (p0, p1, p2, p3) => (1 - u) ** 3 * p0 + 3 * (1 - u) ** 2 * u * p1 + 3 * (1 - u) * u * u * p2 + u ** 3 * p3; q.push([b(0, L * .14, L * .7, L), b(0, -w0 * 1.34, -w0 * 1.3, 0)]); } for (let i = 1; i < 24; i++) { const u = i / 24, b = (p0, p1, p2, p3) => (1 - u) ** 3 * p0 + 3 * (1 - u) ** 2 * u * p1 + 3 * (1 - u) * u * u * p2 + u ** 3 * p3; q.push([b(L, L * .74, L * .16, 0), b(0, w0 * 1.16, w0 * 1.34, 0)]); } const c = Math.cos(a), s = Math.sin(a); return even(q.map(([X, Y]) => [x + X * c - Y * s, y + dy + X * s + Y * c]), 72); };

  // 3.15 … 3.18 · one book falls, one flies; light falls through both: this one is empty, in that one there are people, and they get out
  const cliff = (ctx, t, o = {}) => {
    const fe = w('3.15', 'fell'), fl = w('3.16', 'flew'), wh = w('3.17', 'What'), di = w('3.17', 'different'), le = w('3.18', 'Legora'), wi = w('3.18', 'with'), a = R['3.15'], back = s2(lin(wh - .30, wh + .12, t)), v = o.dive ?? 0;
    B.cliff(ctx, t, { fall: Math.max(0, t - fe + .06), fly: Math.max(0, t - fl + .10), land: back, down: Math.max(0, t - wh + .34), scan: lin(wh + .02, di + .62, t), open: lin(le - .10, wi + .10, t), out: t - wi + .02, dim: s2(lin(le - .2, le + .3, t)), ...o,
      cam: { x: mix(glide(t, [[a - .5, 960], [wh - .34, 962], [wh + .46, 940], [le - .34, 948], [wi + .36, 1214], [R['3.19'], 1240]]), 1296, v), y: mix(glide(t, [[a - .5, 540], [wh - .34, 540], [wh + .46, 838], [le - .34, 836], [wi + .36, 590], [R['3.19'], 588]]), 536, v), z: glide(t, [[a - .5, 1], [wh - .34, 1.01], [wh + .46, .78], [le - .34, .79], [wi + .36, 1.36], [R['3.19'], 1.42]]) * Math.exp(1.85 * v) } });
  };
  add('3.15', {
    draw(ctx, t) { cliff(ctx, t); }, fast: () => [[w('3.15', 'fell') - .1, w('3.17', 'different')]],
    // into the open book: inside it is the hall of the law firm
    out: { k: 'fn', lead: .46, dur: 1.10, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u); if (e > .994) return dB(ctx); const z = 1 / (1.42 * Math.exp(1.85 * e)), k = mix(.42, 1, s2(lin(0, 1, e))) * z; cliff(ctx, t, { dive: e, hold: (c) => { c.save(); c.translate(0, -234); c.scale(k, k); c.translate(-960, -540); c.save(); c.globalAlpha *= s2(lin(.02, .34, u)); hallway(c, t); c.restore(); c.restore(); } });
    } },
  });

  // 3.19 · its own people sit inside, down the hall
  const d19 = (t) => glide(t, [[R['3.19'] - .5, 3.4], [w('3.19', 'inside'), .2], [w('3.19', 'down'), -6.8], [w('3.19', 'lawyers') + .4, -10.6]]), hallway = (ctx, t, o = {}) => { const la = w('3.19', 'lawyers'); B.corridor(ctx, t, { d: d19(t) - (o.go || 0), walk: glide(t, [[w('3.19', 'inside') - .22, 0], [la - .55, .84], [la - .06, 1]]), give: lin(la - .24, la + .36, t), shut: c3i(lin(la + .40, la + .93, t)), off: o.off }); };
  add('3.19', {
    draw(ctx, t) { hallway(ctx, t); },
    // the blind is down, a level strip of light is left; it comes to us, cools down and lies on the glass of a copier, and only its light brings the copier out of the dark. Then it shrinks to the lamp that starts to scan
    out: { k: 'fn', lead: .48, dur: 1.02, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const m = mid(lin(.10, .70, u)), go = 2.6 * m, [a, b, y, h] = B.strip19(d19(t) - go), X0 = mix(a, B.GLASS[0], m), X1 = mix(b, B.GLASS[1], m), Y = mix(y, 601, m), k = (X1 - X0) / (b - a), v = mid(lin(.72, 1, u)), R0 = 2100 * c3i(lin(.40, .98, u)), wide = 1.6 + 7 * (1 - s2(lin(.40, .74, u)));
      ctx.save(); ctx.translate(X0 - a * k, Y - y * k); ctx.scale(k, k); hallway(ctx, t, { go, off: s2(lin(.12, .52, u)) }); ctx.restore();
      if (R0 > 1) B.lampIn(ctx, dB, mix((X0 + X1) / 2, 1100, v), Y, 40 + R0, wide);
      const x0 = mix(X0, 902, v), x1 = mix(X1, 950, v), hh = mix(h * k, 16, m), al = s2(lin(0, .14, u)) * (1 - s2(lin(.90, 1, u))), col = mixHex('#ffe3ae', '#f4fdff', s2(lin(.25, .70, u))); if (al > 0) { ctx.save(); ctx.globalAlpha *= al; halo(ctx, (x0 + x1) / 2, Y, Math.max(260, (x1 - x0) * .85), mixHex('#ffcf8a', P.c1, s2(lin(.25, .70, u))), .75, { flat: mix(.24, 1, v) }); form(ctx, (c) => c.roundRect(x0, Y - hh / 2, x1 - x0, hh, Math.min(5, hh / 2)), col); ctx.restore(); }
    } },
  });

  // 3.20 + 3.21 · the feature is there twice, four times, eight times in one night; a person does not come out of the machine
  const PASS = () => { const cp = w('3.20', 'copy'), fe = w('3.20', 'feature'), ov = w('3.20', 'overnight'), cl = w('3.21', 'client'), tr = w('3.21', 'trusts'); return [[cp - .34, cp + .02], [fe - .26, fe + .04], [ov - .34, ov + .02], [cl - .06, tr - .04]]; };
  const SHEETS = (i) => [172 + 204 * (i % 4), 200 + 260 * Math.floor(i / 4)], blankAt = (t) => { const tr = w('3.21', 'trusts'), a = c3o(lin(tr - .06, tr + .26, t)), b = s2(lin(tr + .26, tr + .92, t)), dn = w('3.21', 'down'); return { on: t > tr - .06, x: mix(mix(B.SLOT[0] + 60, 742, a), 470, b), y: mix(mix(B.SLOT[1], 742, a), 596 - 10 * Math.sin((t - dn) * 1.4), b), w: mix(mix(150, 176, a), 396, b), h: mix(.24, 1, b), rot: mix(-.16, -.035 + .012 * Math.sin(t * 1.7), b) }; };
  const near20 = (t) => 1 + .03 * s2(lin(R['3.20'], R['3.22'], t)), night = (ctx, t, bare = 0) => {
    const P4 = PASS(), k = P4.findIndex(([a, b]) => t > a - .08 && t < b + .10), pass = k < 0 ? (t < P4[0][0] ? 0 : null) : clamp(lin(P4[k][0], P4[k][1], t)), on = k > 0 ? Math.max(P4[k][0] - .08, P4[k - 1][1] + .10) : P4[0][0] - .08, beam = k < 0 ? .55 : Math.min(1, lin(on, on + .10, t) + (k ? 0 : .55)) * (1 - lin(P4[k][1], P4[k][1] + .10, t)), a = R['3.20'], pe = w('3.21', 'person'), dawn = s2(lin(w('3.20', 'overnight') + .45, R['3.21'] + .5, t));
    B.copyRoom(ctx, t, { pass, beam, dawn, moon: lin(a - .6, w('3.20', 'overnight') + .9, t), push: near20(t) - 1,
      sheets: (c) => { for (let i = 0; i < 8; i++) { const n = i === 0 ? -1 : i < 2 ? 0 : i < 4 ? 1 : 2, t0 = n < 0 ? -1e3 : P4[n][1] - .10 + .055 * (i - [1, 2, 4][n]), u = lin(t0, t0 + .36, t); if (u <= 0) continue; const [x, y] = SHEETS(i), e = c3o(u), q = 1 - e; B.feature(c, mix(B.SLOT[0], x, e), mix(B.SLOT[1], y, e) - 130 * Math.sin(Math.PI * e), mix(120, 182, e), { rot: -1.2 * q + .02 * Math.sin(i * 2.4) + .03 * ring(t - t0 - .36, 2, 5), lit: mix(.86, 1, dawn) }); } },
      sit: (c) => { const h = 640, x0 = 1226, w0 = pe - .98, w1 = pe - .20, X = mix(2120, x0, 1 - (1 - lin(w0, w1, t)) ** 1.25), who = B.TEAM[0], sit = s2(lin(pe - .02, pe + .22, t)), y = mix(1012, 604 + .265 * h, sit) - 40 * Math.sin(Math.PI * lin(pe - .06, pe + .22, t)); if (t < w0) return;
        if (t < w1) personS(c, X, 1012, h, { ...who, arms: 'down', flip: true, ph: (2120 - X) / (STRIDE * h), amp: 1 - lin(w1 - .16, w1, t), t, l: 1, r: .3 }); else if (t < pe - .02) personT(c, x0, 1012, h, { ...who, u: s2(lin(w1, pe - .02, t)), side: -1, t, l: 1, r: .5 }); else personF(c, x0, y, h, { ...who, arms: 'down', sit, t, nod: .3 * ring(Math.max(0, t - pe - .2), 2.4, 4) + .16 * Math.sin(t * 2.1), turn: -.5 * s2(lin(w('3.21', 'sitting') - .2, w('3.21', 'sitting') + .3, t)), l: k === 3 ? mix(.7, 1, beam) : .7, r: 1 }); },
      front: (c) => { if (bare) return; const q = blankAt(t); if (q.on) { c.save(); if (t < w('3.21', 'trusts') + .26) { c.beginPath(); c.rect(-90, 0, 90 + 890, H); c.clip(); } c.translate(q.x, q.y); c.rotate(q.rot); c.scale(1, q.h); B.feature(c, 0, 0, q.w, { blank: 1 }); c.restore(); } } });
  };
  add('3.20', {
    draw(ctx, t) { night(ctx, t); }, fast: () => [[w('3.20', 'copy') - .4, w('3.20', 'overnight') + .4]],
    // the white sheet comes towards us and is a clock face; its fast hand sweeps the room away
    out: { k: 'fn', lead: .56, dur: 1.42, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); night(ctx, t, 1); const p = near20(t), b = blankAt(t), q = { ...b, x: 1100 + (b.x - 1100) * p, y: 620 + (b.y - 620) * p, w: b.w * p }, [x, y, r] = CLOCK, m = s2(lin(0, .50, u)), f = FAST(t), A = even(rrPts(-q.w / 2, -q.w * .65, q.w, q.w * 1.3, 3), 240), C = even(circlePts(0, 0, r, 240), 240), PT = morph(A, C, m), cx = mix(q.x, x, m), cy = mix(q.y, y, m) - 60 * Math.sin(Math.PI * m), g = s2(lin(.36, .56, u));
      if (f > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 2600, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.min(1, f)); ctx.closePath(); ctx.clip(); B.beams(ctx, x, y, f, SLOW(t)); ctx.restore(); }
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(q.rot * (1 - m)); ctx.scale(1, mix(q.h, 1, m)); form(ctx, PT.map(([a, b]) => [a + 14 + 20 * m, b + 16 + 16 * m]), rgba('#0a0f34', .4)); form(ctx, PT, mixHex('#fdf8ea', '#f0e6cf', m), sh(mix(.6 * q.w, .9 * r, m), mix(.75 * q.w, .9 * r, m), mix(-.2 * q.w, 0, m), mix(-.15 * q.w, 0, m), mixHex('#c3bcc6', '#b3a07c', m), .6)); ctx.restore(); if (g > 0) { ctx.save(); ctx.globalAlpha *= g; ctx.translate(cx, cy); ctx.scale(mix(.92, 1, g), mix(.92, 1, g)); twoClock(ctx, 0, 0, r, { fast: Math.max(0, f), slow: SLOW(t), t, trail: .22 * clamp(f * 3) }); ctx.restore(); }
    } },
  });

  // 3.22 · one clock, two speeds
  const CLOCK = [1330, 600, 600], FAST = (t) => { const v = t - R['3.22'] - .02; return v <= 0 ? 0 : 1.16 * v ** 1.12; }, SLOW = (t) => .095 + .011 * (t - R['3.22']);
  const twoText = (ctx, t, dx = 0) => { const a = w('3.22', 'two'), b = w('3.22', 'speeds'); B.rollIn(ctx, 'TWO', 84 + dx, 520, 340, (i) => xo(lin(a - .14 + .05 * i, a + .24 + .05 * i, t)), (c) => word(c, 340, '#e2f8ff', { key: 'two' }, sh(0, 40, 0, -230, P.c2, .9))); B.rollIn(ctx, 'SPEEDS', 90 + dx, 740, 214, (i) => q4(lin(b - .10 + .05 * i, b + .46 + .05 * i, t)), num(214, '#fff3d6', '#ffab4a')); };
  add('3.22', {
    draw(ctx, t) { B.beams(ctx, CLOCK[0], CLOCK[1], FAST(t), SLOW(t)); twoClock(ctx, ...CLOCK, { fast: FAST(t), slow: SLOW(t), t }); twoText(ctx, t); },
    // the clock lies in the pavement of your square: we rise
    out: { k: 'fn', lead: .42, dur: 1.18, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), z = Math.exp(mix(Math.log(CLOCK[2] / B.DIAL), Math.log(camDay(t).z), e)), px = mix(CLOCK[0], 960, e), py = mix(CLOCK[1], 540, e), v = s2(lin(0, .46, u)); B.townView(ctx, { cam: { x: (960 - px) / z, y: (540 - py) / z, z } }); if (v < 1) B.flat(ctx, 1 - v, (c) => { const k = z / (CLOCK[2] / B.DIAL); B.beams(c, px, py, FAST(t), SLOW(t)); c.save(); c.translate(px, py); c.scale(k, k); c.translate(-CLOCK[0], -CLOCK[1]); twoText(c, t); c.restore(); });
      twoClock(ctx, px, py, B.DIAL * z, { fast: FAST(t), slow: SLOW(t), t });
    } },
  });

  // 3.23 · what the machine can do: through every street within a second
  const RUN = (t) => { const v = t - w('3.23', 'spreads') + .06; return v <= 0 ? 0 : 1150 * v + 900 * v * v; };
  const flooded = (ctx, t, cam, eve = 0, o = {}) => B.townView(ctx, { cam, eve, over: (c) => {
    const run = RUN(t), dk = s2(lin(0, 900, run)) * (1 - eve); if (dk > 0) { c.fillStyle = rgba('#0b1f4e', .50 * dk); c.fillRect(-1080, -630, 2160, 1260); } if (run < 90 && eve <= 0) twoClock(c, 0, 0, B.DIAL, { fast: FAST(t), slow: SLOW(t), t }); B.ink(c, t, run, { a: mix(1, .26, eve), glow: eve < .3 }); if (run > 500) B.traffic(c, t, clamp((run - 500) / 600) * (1 - .8 * eve)); o.over?.(c); } });
  const weeks = (ctx, t, k = 1, a = 1) => { const wk = w('3.23', 'weeks'), n = [...'WEEKS']; if (t < wk - .2 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(960, 540); ctx.scale(k, k); ctx.translate(-960, -540); const v = s2(lin(wk - .2, wk + .1, t)); ctx.save(); ctx.translate(960, 560); ctx.scale(1, .42); orb(0, 0, 1050, '#071238', .88 * v, .7)(ctx); ctx.restore(); B.rollIn(ctx, 'WEEKS', 960, 706, 470, (i) => xo(lin(wk - .16 + .035 * i, wk + .20 + .035 * i, t)), (c) => word(c, 470, '#f2fdff', { key: 'weeks' }, sh(0, 60, 0, -330, P.c2, .9)), { align: 'center', sp: 14 }); ctx.restore(); };
  const camDay = (t) => ({ x: 0, y: 0, z: glide(t, [[R['3.23'] - .5, 1], [R['3.24'], 1.045]]) });
  add('3.23', {
    draw(ctx, t) { flooded(ctx, t, camDay(t)); weeks(ctx, t); }, fast: () => [[w('3.23', 'spreads') - .1, w('3.23', 'weeks') + .3]],
    // down into one street; meanwhile it is evening
    out: { k: 'fn', lead: .50, dur: 1.30, fn: (ctx, u, dA, dB, t) => { if (u >= 1) return dB(ctx); const e = mid(u), A = camDay(t), C = camEve(t), z = Math.exp(mix(Math.log(A.z), Math.log(C.z), e)), f = (z - A.z) / (C.z - A.z) * A.z / z, q = 1 - (1 - f), cam = { x: mix(A.x, C.x, clamp(e < 1 ? (1 / A.z - 1 / z) / (1 / A.z - 1 / C.z) : 1)), y: 0, z }; street3(ctx, t, cam, s2(lin(.18, .72, e))); weeks(ctx, t, 1 + 3.2 * c3i(lin(0, .6, u)), 1 - s2(lin(.10, .42, u))); } },
  });

  // 3.24 · what people let into their shop: on foot, from door to door, with a jar of sourdough
  const camEve = (t) => { const a = R['3.24']; return { x: glide(t, [[a, 236], [w('3.24', 'shop'), 240], [w('3.24', 'only'), 276], [w('3.24', 'trust') + .3, 306]]), y: 0, z: Math.exp(glide(t, [[a, Math.log(6.5)], [w('3.24', 'shop'), Math.log(6.2)], [w('3.24', 'trust') + .2, Math.log(4.7)]])) }; };
  const WALK = () => { const a = R['3.24'], s1 = w('3.24', 'shop'), s2t = w('3.24', 'only'), s3 = w('3.24', 'trust'); return [[a - .7, 140, 0], [s1 - .40, 208, 5], [s1 + .16, 208, 5], [s2t - .22, 270, -5], [s2t + .22, 270, -5], [s3 - .22, 330, 2]]; };
  const street3 = (ctx, t, cam, eve) => {
    const K = WALK(), x = glide(t, K.map(([a, b]) => [a, b])), y = glide(t, K.map(([a, , c]) => [a, c])), s1 = w('3.24', 'shop'), so = w('3.24', 'only'), s3 = w('3.24', 'trust'), face = kf(t, [[s1 - .62, 0], [s1 - .40, -1, s2], [s1 + .12, -1], [s1 + .34, 0, s2], [so - .40, 0], [so - .18, 1, s2], [so + .16, 1], [so + .38, 0, s2], [s3 - .40, 0], [s3 - .18, -1, s2]]), mv = Math.max(1 - lin(s1 - .60, s1 - .42, t), lin(s1 + .12, s1 + .3, t) * (1 - lin(so - .40, so - .22, t)), lin(so + .18, so + .36, t) * (1 - lin(s3 - .40, s3 - .22, t))), SZ = 18;
    const lit = [[2, s1, 'grandma', 1], [5, so, 'plumber', -1], [6, s3, 'baker', 1], [7, s3 + .10, 'student', -1]]; flooded(ctx, t, cam, eve, { over: (c) => { if (eve <= 0) return; c.save(); c.globalAlpha *= eve; for (const [i, t0] of lit) B.warmHome(c, i, s2(lin(t0 - .04, t0 + .34, t)), t, { awning: i === 6 }); if (t < s3 - .5) B.warmHome(c, 6, 0, t, { awning: 1 });
      for (const [i, t0, who, d] of lit) { const h = B.HOME(i), v = s2(lin(t0 - .86, t0 - .36, t)), eave = h.h / 2 + (i === 6 ? 5 : 0), out = i === 6 ? 27 : 25; if (v <= 0) continue;      // they come out from under the edge of their own roof, she from under her awning
        c.save(); c.beginPath(); c.rect(h.x - 90, d > 0 ? h.y + eave : h.y - eave - 90, 180, 90); c.clip(); B.overhead(c, h.x + 3, h.y + d * mix(eave - 8, out, v), 16, { a: d * Math.PI / 2 - .25 * d, amp: 0, t, who: WHO[who], hands: s2(lin(t0 - .3, t0 - .05, t)), shadow: 3.3, thing: null }); c.restore(); const f = lin(t0 - .30, t0, t), aa = d * Math.PI / 2 - .25 * d; if (f > 0) { const j0 = face * Math.PI / 2, e = .5 * f + .5 * s2(f), gx = mix(x + 12 * Math.cos(j0), h.x + 3 + Math.cos(aa) * 16 * .74, e), gy = mix(y + 12 * Math.sin(j0), h.y + d * out + Math.sin(aa) * 16 * .74, e), r = (3.4 + 1.1 * Math.sin(Math.PI * f)) * s2(lin(0, .4, f)); halo(c, gx, gy, 15 * s2(lin(0, .4, f)), P.g1, .9); if (r > .3) form(c, circlePts(gx, gy, r), '#f8e8c4', sh(gx + 4, gy + 4, gx - 1, gy - 1, '#c99a62', .8)); } }
      B.overhead(c, x, y, SZ, { a: face * Math.PI / 2, ph: (x - 150) / (STRIDE * SZ * 3.4), amp: mv, t, thing: (q) => B.jarTop(q, 5.4, { t, side: face < -.3 ? 1 : 1 }) }); c.restore(); } });
  };
  add('3.24', {
    draw(ctx, t) { street3(ctx, t, camEve(t), 1); },
    // the fast ones come through: every streak of light tears a strip of the picture away, behind them is the bakery
    out: { k: 'fn', lead: .40, dur: .92, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); dA(ctx); const N = 11, hs = Array.from({ length: N }, (_, i) => .6 + .8 * rnd(i + 3)), sum = hs.reduce((p, q) => p + q, 0); let y = -40; const B2 = hs.map((q, i) => { const h = q / sum * (H + 80), y0 = y; y += h; const d = .34 * rnd(i * 5 + 2), v = lin(d, d + .62, u); return [y0, h, mix(-260, W + 420, v * v * .35 + v * .65), v]; });
      ctx.save(); ctx.beginPath(); for (const [y0, h, x] of B2) { ctx.moveTo(-80, y0 - 1); ctx.lineTo(x - h * 1.5, y0 - 1); ctx.quadraticCurveTo(x - h * .3, y0, x, y0 + h / 2); ctx.quadraticCurveTo(x - h * .3, y0 + h, x - h * 1.5, y0 + h + 1); ctx.lineTo(-80, y0 + h + 1); ctx.closePath(); } ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [y0, h, x, v] of B2) { if (v <= 0 || v >= 1) continue; const m = y0 + h / 2; for (const [w2, col, al, L] of [[h * .5, P.c3, .9, 1500], [h * .22, P.c1, .95, 900]]) form(ctx, [[x - L, m - 2], [x - h * .6, m - w2], [x, m], [x - h * .6, m + w2], [x - L, m + 2]], null, sh(x, 0, x - L, 0, col, al, 1.3)); halo(ctx, x - h * .3, m, h * 1.5, P.c1, .9); } ctx.restore();
    } },
  });

  // 3.25 + 3.26 · they race past her window; one comes in and holds out his card, and she folds her arms
  const cam25 = (t) => { const a = R['3.26'], q = s2(lin(a - .55, a + .45, t)); return { x: mix(1.36, .82, q) + .03 * (t - a), y: 1.42, k: mix(552, 612, q) + 5 * (t - a) }; }, CAM27 = { x: 2.82, y: 1.92, k: 900 };
  const guest = (t) => { const a = R['3.26'], tr = w('3.26', 'trust'), fa = w('3.26', 'fast'); return { x: mix(5.2, 1.86, c3o(lin(a - .46, a + .20, t))) - .12 * s2(lin(fa - .1, fa + .2, t)), run: 1 - c3o(lin(a - .3, a + .3, t)), reach: bk(lin(a + .06, a + .42, t), 1.1), on: t > a - .5, card: [.98 - .16 * s2(lin(fa - .1, fa + .2, t)), 1.42] }; };
  const counter = (ctx, t, cam, mood = 'evening', people = 1) => bakery(ctx, t, { mood, chair: false, cam, outside: (c, S) => { const day = mood === 'day'; B.streaks(c, t, { n: 12, seed: 7, a: day ? 0 : 1, y0: S.Y(2.7, 3), y1: S.Y(1.02, 3), w: 13 * cam.k / 560, v: 4200, len: 1100 }); },
    behind: (c, S) => { if (!people) return; const a = R['3.26'], g = guest(t), no = lin(a + .5, a + 1.5, t); S.on(c, HER(t), .05, (m) => personF(m, 0, 0, 1.68, { ...WHO.baker, arms: 'none', t, lean: -26 * folds(t), turn: mix(.75 + .25 * Math.sin(t * 5.2), .8 + .8 * Math.sin(no * Math.PI * 4) * (1 - no), s2(lin(a - .1, a + .3, t))), nod: .1, l: .5, r: 1 })); if (g.on) { const k = S.k(0); B.fastOne(c, S.X(g.x, 0), S.Y(0, 0), 1.74 * k, t, { reach: g.reach, hx: S.X(g.card[0] + .16, 0), hy: S.Y(g.card[1] - .02, 0), run: g.run }); } },
    over: (c, S) => { if (!people) return; const g = guest(t), k = S.k(0); for (let i = 0; i < 2; i++) roll(c, S.X(.44 + .28 * i, -.05), S.Y(1.09, -.05), .125 * k); S.on(c, HER(t), .05, (m) => scaled(m, -26 * folds(t) * .00168, 0, .00168, (q) => B.twoArms(q, B.ARMS.rest, B.ARMS.cross, folds(t), { t, l: .5 }))); if (g.on && people === 1) { const [qx, qy] = B.fastHand(S.X(g.x, 0), S.Y(0, 0), 1.74 * k, t, { reach: g.reach, hx: S.X(g.card[0] + .16, 0), hy: S.Y(g.card[1] - .02, 0) }), r = mix(-1.25, -.06, clamp(g.reach)), cr = Math.cos(r), sr = Math.sin(r); B.fastCard(c, qx + (-.1585 * cr + .0296 * sr) * k + 2 * Math.sin(t * 33), qy + (-.1585 * sr - .0296 * cr) * k, .32 * k, { rot: r + .015 * Math.sin(t * 27), t }); } } });      // the card hangs in his hand and comes up with it
  const folds = (t) => { const tr = w('3.26', 'trust'); return bk(lin(tr - .36, tr + .08, t), .9); }, HER = (t) => -.02 - .07 * folds(t);
  add('3.25', {
    draw(ctx, t) { counter(ctx, t, cam25(t)); }, fast: () => [[R['3.25'] - .4, R['3.27']]],
    // nobody takes the card: it comes to us, thin and clear, while the camera goes to the window and the day begins
    out: { k: 'fn', lead: .46, dur: 1.16, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const e = mid(u), A = cam25(t), cam = { x: mix(A.x, CAM27.x, e), y: mix(A.y, CAM27.y, e), k: Math.exp(mix(Math.log(A.k), Math.log(CAM27.k), e)) }, d = s2(lin(.22, .72, u)), g = guest(t), v = s2(lin(0, .66, u)), F = foilAt(t); if (d < 1) counter(ctx, t, cam, 'evening', u < .07 ? 1 : 2); if (d >= 1) day27(ctx, t, cam); else if (d > 0) { const X = mix(W + 900, -100, d); B.feather(ctx, (c) => day27(c, t, cam), [X, 300], [X - 900, 700]); }
      const k = A.k, x0 = 960 + (g.card[0] - A.x) * k, y0 = 540 + (A.y - g.card[1]) * k, x = mix(x0, F.a[0], v), y = mix(y0, F.a[1], v) - 60 * Math.sin(Math.PI * v), wd = mix(.32 * k, B.FOIL[0], v ** 1.4), hh = mix(.192 * k, B.FOIL[1], v ** 1.4), rot = mix(-.06, F.a[2], v) + .3 * Math.sin(Math.PI * v), f = s2(lin(.18, .60, u));
      foils(ctx, t, { rise: s2(lin(.22, .64, u)), left: u < .66 && ((c) => { c.save(); c.globalAlpha *= s2(lin(0, .07, u)); B.fastCard(c, x, y, wd, { rot, t, foil: f, h: hh }); c.restore(); if (f > 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(wd / B.FOIL[0], hh / B.FOIL[1]); B.foilSheet(c, 0, { a: f, text: s2(lin(.45, .66, u)) }); c.restore(); } }) });
    } },
  });

  // 3.27 … 3.29 · each sheet of film alone says nothing; on top of each other they say both
  const foilAt = (t) => { const a = R['3.27'], tr = w('3.27', 'true'), bo = w('3.27', 'both'), q = q4(lin(bo - .16, tr - .02, t)), snap = .5 * ring(Math.max(0, t - tr), 3.2, 6), iB = 1 - c3o(lin(a - .42, a + .52, t)), dn = c3i(lin(w('3.29', 'head') - .42, w('3.29', 'head') + .06, t)); return { a: [mix(560, 960, q) + 6 * snap, mix(430, 476, q) + osc(t, 5) + 1250 * dn, mix(-.085, 0, q)], b: [mix(1380, 960, q) - 10 * snap + 1500 * iB, mix(560, 476, q) + osc(t, 5) + 420 * iB + 1250 * dn, mix(.075, 0, q) + .2 * iB], q }; };
  const day27 = (c, t, cam = CAM27) => { bakery(c, t, { mood: 'day', chair: false, cam }); const z = clamp((cam.k - 560) / 340); c.fillStyle = rgba('#fff6df', .30 * z); c.fillRect(-60, -60, W + 120, H + 120); };
  // a hand has the sheet by its lower outer corner. sheet() draws in picture coordinates, rise 0…1 = the hand comes up to it
  const held = (ctx, m, [x, y, r], sheet, rise = 1) => { const d = m ? 1 : -1, tx = 590 * d, ty = 290, X = x + tx * Math.cos(r) - ty * Math.sin(r), Y = y + tx * Math.sin(r) + ty * Math.cos(r), M = ctx.getTransform(); grip(ctx, X + 200 * d * (1 - rise), Y + 640 * (1 - rise), 1.02, { flip: !m, rot: r * .5 * d, hold: (k) => { k.save(); k.setTransform(M); sheet(k); k.restore(); } }); };
  const laid = (k, m, [x, y, r], o) => { k.save(); k.translate(x, y); k.rotate(r); B.foilSheet(k, m, o); k.restore(); };
  const foils = (ctx, t, { left = null, rise = 1 } = {}) => {
    const F = foilAt(t), a = R['3.27'], tr = w('3.27', 'true'), go = w('3.28', 'Gone'), mo = w('3.28', 'months'), ba = w('3.28', 'barely'), be = w('3.28', 'begun'), z = 1 + .11 * s2(lin(go - .5, go + .4, t)) + .008 * Math.max(0, t - a), fuse = s2(lin(tr - .02, tr + .20, t)), o = { text: 1 - fuse }; if (F.a[1] > H + 400) return;
    ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540); held(ctx, 0, F.a, left || ((k) => laid(k, 0, F.a, o)), rise); held(ctx, 1, F.b, (k) => laid(k, 1, F.b, o));
    if (fuse > 0) { ctx.translate(F.a[0], F.a[1]); halo(ctx, 0, 0, 900, '#ffffff', .8 * Math.sin(Math.PI * lin(tr - .02, tr + .44, t))); B.sentence(ctx, t, { fuse, crumble: t - mo - .10, grow: bk(lin(ba - .08, be + .1, t), .8) }); } ctx.restore();
  };
  // … and the head start itself, in the same sun: it melts from the top and lays the months bare
  const ICE = { x: 948, y: 1108, h: 1010 }, iceUp = (t) => { const h = w('3.29', 'head'); return 1180 * (1 - bk(lin(h - .32, h + .16, t), .9)); }, melt = (t) => glide(t, [[w('3.29', 'start') - .10, 0], [w('3.29', 'lasts'), .36], [w('3.29', 'months'), .64], [w('3.29', 'months') + .62, .885], [R['3.30'] - .30, .89], [R['3.30'] - .16, 1]]);
  const ice = (ctx, t) => { const up = iceUp(t); if (up > 1150) return; const M = ctx.getTransform(), r = .02 * Math.sin(t * 1.7); grip(ctx, ICE.x + 40, ICE.y - 120 + up, 1.0, { rot: -.12, hold: (k) => { k.save(); k.setTransform(M); lolly(k, ICE.x, ICE.y + up, ICE.h, { melt: melt(t), t, rot: r, marks: ['JAN', 'FEB', 'MAR', 'APR'], floor: .2 }); k.restore(); } }); };
  const hang = (t) => { const a = R['3.30'], q = Math.max(0, t - a + .3); return .16 * Math.exp(-q * 1.1) * Math.cos(q * 6.2) + .012 * Math.sin(t * 1.9); }, BELL = [1450, 356, 430];
  const sill = (ctx, t) => { const a = R['3.30']; for (const [i, x0, y0, s] of Array.from({ length: 34 }, (_, i) => [i, rnd(i) * 2300, rnd(i + 50) * 1300, .6 + .9 * rnd(i + 9)])) { const v = year(t), k = Math.floor(v + .1 * rnd(i) - .05), m = ((k % 4) + 4) % 4, x = ((x0 - 520 * (t - a) * s) % 2300 + 2300) % 2300 - 180, y = ((y0 + 260 * (t - a) * s) % 1300 + 1300) % 1300 - 100; if (m === 1 && i % 3) continue; B.speck(ctx, x, y, (m === 3 ? 7 : 15) * s, t * (1 + s) + i, m); } };
  const year = (t) => glide(t, [[R['3.30'] - .5, 0], [w('3.30', 'waiting'), .8], [w('3.30', 'years') + .3, 3.4], [R['3.31'], 3.62]]);
  const LOOSE = R['3.31'] - .25;      // the moment the clapper falls out of the bell
  const shop30 = (ctx, t, { bell = 1 } = {}) => B.waiting(ctx, t, year(t), { over: (S, q) => { const [X, Z] = [-1.0, 4.7], k = S.k(Z), x = S.X(X, Z), y = S.Y(0, Z), fig = (m, o) => personF(m, 0, 0, 1.68, { ...WHO.baker, arms: 'none', t, turn: .32 + .1 * Math.sin(t * .9), nod: -.35, l: .7, r: 1, ...o }); B.flat(ctx, .72, (c) => { c.translate(x, y - 6); c.transform(1, 0, .42, .56, 0, 0); c.scale(k, k); personF(c, 0, 0, 1.68, { look: flatLook('#241a4e'), hair: 'bun', arms: 'down', t }); });
    S.on(ctx, X, Z, (m) => { fig(m); scaled(m, 0, 0, .00168, (c) => B.twoArms(c, B.ARMS.fold, B.ARMS.fold, 0, { t, l: .7 })); }); sill(ctx, t); if (bell) { hook30(ctx, 1); bell30(ctx, t); } } });
  const hook30 = (ctx, u) => { if (u <= 0) return; ctx.save(); ctx.translate(BELL[0] + 620 * (1 - u), BELL[1]); ctx.scale(-1, 1); B.shopBell(ctx, 0, 0, BELL[2], { bell: 0 }); ctx.restore(); };
  const bell30 = (ctx, t, [x, y, s] = BELL, nestU = lin(R['3.30'] + .74, R['3.30'] + 1.40, t)) => { const ye = w('3.30', 'years'), fl = lin(ye, ye + .15, t) * (1 - lin(ye + .5, ye + .75, t)); ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); B.shopBell(ctx, 0, 0, s, { rot: -hang(t), wall: 0, tongue: t < LOOSE }); ctx.restore(); ctx.save(); ctx.translate(x, y + B.HOOK * s); ctx.rotate(hang(t)); ctx.translate(0, -B.HOOK * s); B.nest(ctx, 0, 0, s, t, { u: nestU, look: -1, flap: Math.max(fl, 1 - s2(lin(.75, 1, nestU))) }); ctx.restore(); };
  add('3.27', {
    draw(ctx, t) { day27(ctx, t); foils(ctx, t); ice(ctx, t); },
    // spring blows the picture away; what is left of the ice is a bell
    out: { k: 'fn', lead: .34, dur: 1.18, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); dA(ctx); B.gust(ctx, lin(.06, .92, u), (c) => shop30(c, t, { bell: 0 })); const m = s2(lin(0, .16, u)), v = mid(lin(.10, .86, u)); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; hook30(ctx, bk(lin(.52, .90, u), .8)); bell30(ctx, t, [mix(ICE.x, BELL[0], v), mix(ICE.y - 470, BELL[1], v), mix(168, BELL[2], v)]); ctx.restore(); }
    } },
  });

  // 3.30 · a bird has built its nest on the bell of her door; the seasons go across the floor and she waits
  add('3.30', {
    draw(ctx, t) { shop30(ctx, t); },
    // nobody rang for years: the clapper drops out, rolls up to us and is a coin, and the coin rolls the shop away
    out: { k: 'fn', lead: .30, dur: 1.12, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const x0 = BELL[0], y0 = BELL[1] + .93 * BELL[2], n = lin(.20, .50, u) ** 2.2, go = lin(.46, 1, u), r = mix(37, 800, n), hop = 60 * Math.sin(Math.PI * lin(.20, .34, u)), x = x0 + 90 * n - 2560 * (go * go * .4 + go * .6), y = mix(y0, 940, lin(0, .20, u) ** 2) - hop - 400 * n, over = r > 760; dA(ctx); if (over) { ctx.save(); ctx.beginPath(); ctx.rect(x, -80, W * 2, H + 160); ctx.clip(); dB(ctx); ctx.restore(); }
      if (r < 300) form(ctx, (c) => c.ellipse(x, Math.max(960, y + r), r * 1.1, r * .16, 0, 0, 7), rgba('#1c1234', .5 * lin(0, .14, u))); ctx.save(); ctx.globalAlpha *= s2(lin(0, .045, u)); B.coin(ctx, x, y, r, -(x0 - x) / 300, { flat: mix(.8, 1, lin(.2, .5, u)) }); ctx.restore();
    } },
  });

  // 3.31 · every coin in the evening rolls down to where the people are
  const FIRST = R['3.31'] + .10, gold31 = (t) => .45 * s2(lin(R['3.31'] + .7, w('3.31', 'most'), t)) + .55 * s2(lin(w('3.31', 'money') - .25, w('3.31', 'money') + .15, t));
  // the dollar of 3.32: somebody flips it, it hangs over the table, lands on the tray and is a loaf
  const FLIP = R['3.32'] - .42, dollar = (t) => { const d = w('3.32', 'dollar'), so = w('3.32', 'software'), up = c3o(lin(FLIP, d, t)), dn = lin(so - .46, so, t), [bx, by] = rollAt(0, B.TR.x, B.TR.y, B.TR.w), f = dn * dn; return { x: mix(mix(430, 900, up), bx, dn), y: mix(mix(800, 380, up) + 12 * Math.sin((t - d) * 3), by, f), r: mix(mix(35, 190, up), 98, dn), flat: Math.cos(2 * Math.PI * (3 * up + dn) + .32 * Math.sin((t - d) * 4) * lin(d, d + .3, t) * (1 - dn)), dn, up }; };
  add('3.31', {
    draw(ctx, t) { B.downhill(ctx, t, { t0: FIRST, gold: gold31(t), toss: t >= FLIP }); if (t >= FLIP) { const c = dollar(t); B.coin(ctx, c.x, c.y, c.r, 0, { flat: c.flat, sign: '$1' }); } }, fast: () => [[R['3.31'], R['3.32']]],
    // the eyes follow the coin, then look down: the hill leaves at the top, a table turns up to us
    out: { k: 'fn', lead: .34, dur: 1.02, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const q = s2(lin(0, 1, u)) * .6 + .4 * q4(u), Y = mix(H + 60, -60, q), v = (H + 60 - Y) / (H + 120); ctx.save(); ctx.translate(0, -1080 * q); B.downhill(ctx, t, { t0: FIRST, gold: gold31(t), toss: 1 }); ctx.restore(); if (v > .01) { form(ctx, [[-60, Y - 70], [W + 60, Y - 70], [W + 60, Y + 4], [-60, Y + 4]], null, sh(0, Y + 4, 0, Y - 70, '#2a1838', .75 * (1 - q))); ctx.save(); ctx.translate(0, Y + 60 * v); ctx.scale(1, v); tray32(ctx, t, 0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(-60, Y, W + 120, H + 120); ctx.clip(); lamp32(ctx, s2(lin(.30, 1, u))); ctx.restore(); } const c = dollar(t); B.coin(ctx, c.x, c.y, c.r, 0, { flat: c.flat, sign: '$1' });
    } },
  });

  // 3.32 + 3.33 · one loaf is the software, six are the services; and the six are people who get a job done
  const lands = (i) => (i === 0 ? w('3.32', 'software') : mix(w('3.32', 'spend', 1), w('3.32', 'six') + .22, (i - 1) / 5)), peopleAt = (i, t) => lin(w('3.33', 'people') - .10 + .075 * i, w('3.33', 'people') + .30 + .075 * i, t), done33 = (t) => bk(lin(w('3.33', 'done') - .06, w('3.33', 'done') + .22, t), .8);
  const cam32 = (t) => { const p = w('3.33', 'people'), q = s2(lin(p - .30, p + .72, t)); return { z: 1 + .46 * q + .012 * Math.max(0, t - p), x: mix(960, 1112, q), y: mix(540, 604, q) }; }, see32 = ([x, y], c) => [960 + (x - c.x) * c.z, 540 + (y - c.y) * c.z];
  const tray32 = (ctx, t, coin = 1) => {
    const so = w('3.32', 'software'), six = w('3.32', 'six'), se = w('3.32', 'services'), [x0, y0] = rollAt(0, B.TR.x, B.TR.y, B.TR.w), x6 = rollAt(2, B.TR.x, B.TR.y, B.TR.w)[0]; B.table(ctx); B.tray(ctx); const c = dollar(t); if (c.dn < 1) B.dropShade(ctx, mix(c.x + 150, x0 + 14, c.dn), mix(c.y + 330, y0 + 16, c.dn), mix(150, 98, c.dn), .58 * c.up);
    for (let i = 0; i < 7; i++) { const T = lands(i), p = i ? peopleAt(i - 1, t) : 0; if (p <= 0) B.landing(ctx, i, i ? lin(T - .34, T, t) ** 1.7 : t >= T ? 1 : 0, t - T); }
    for (let i = 0; i < 6; i++) { const p = peopleAt(i, t); if (p > 0) B.worker(ctx, i, p, t, done33(t)); }
    const lab = (x, s, name, at, at2) => { B.rollIn(ctx, s, x - 14, 196, 176, (i) => xo(lin(at - .22 + .05 * i, at + .16 + .05 * i, t)), num(176, '#4a2340', '#8a3f3a'), { align: 'right' }); type(ctx, name, x + 14, 190 + 26 * (1 - xo(lin(at2 - .1, at2 + .3, t))), { size: 46, font: 'inter', weight: 600, color: '#4a2340', sp: 3, a: s2(lin(at2 - .1, at2 + .12, t)) }); };
    lab(x0, '$1', 'SOFTWARE', so, so + .10); lab(x6, '$6', 'SERVICES', six, se); type(ctx, 'Sequoia estimate · 2026', x0 + 30, 842, { size: 30, font: 'inter', weight: 600, color: '#4a2340', align: 'center', a: s2(lin(six - .06, six + .30, t)) * (1 - s2(lin(w('3.33', 'people') - .3, w('3.33', 'people') + .05, t))) }); if (coin && t < so) B.coin(ctx, c.x, c.y, c.r, 0, { flat: c.flat, sign: '$1' });
  };
  // the lamp hangs over the tray, towards the edges the table gets darker
  const lamp32 = (ctx, a = 1) => form(ctx, [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], null, sh(-140, 860, 470, 600, '#3a1a3c', .56 * a, 1.5), sh(W + 140, 860, 1500, 600, '#3a1a3c', .48 * a, 1.5), sh(960, H + 230, 960, 800, '#3a1a3c', .5 * a, 1.5)), draw32 = (ctx, t) => { const c = cam32(t); if (c.z < 1.001) tray32(ctx, t); else scaled(ctx, 960, 540, c.z, (k) => { k.translate(-c.x, -c.y); tray32(k, t); }); lamp32(ctx); };
  add('3.32', {
    draw: draw32,
    // back to the single loaf: it shrinks to the full stop behind the last line of the story
    out: { k: 'fn', lead: .44, dur: 1.0, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const c = cam32(t), p0 = see32(rollAt(0, B.TR.x, B.TR.y, B.TR.w), c), p1 = dot34(t), q = mid(lin(0, .94, u)), p = [mix(p0[0], p1[0], q), mix(p0[1], p1[1], q) + 90 * Math.sin(Math.PI * q)], z = Math.exp(Math.log(2.3) * s2(lin(0, .5, u))), r = Math.exp(kf(u, [[0, Math.log(98 * c.z)], [.44, Math.log(98 * c.z * 2.0), s2], [.94, Math.log(13), s2]])), f = lin(.12, .56, u), k2 = Math.exp(Math.log(8) * (1 - s2(lin(.30, 1, u))));
      if (f < 1) { const o = rollAt(0, B.TR.x, B.TR.y, B.TR.w); scaled(ctx, p[0], p[1], c.z * z, (m) => { m.translate(-o[0], -o[1]); tray32(m, t); }); lamp32(ctx); } const page = (m) => scaled(m, p[0], p[1], k2, (n) => { n.translate(-p1[0], -p1[1]); story34(n, t, s2(lin(.30, .9, u))); });
      if (f >= 1) page(ctx); else if (f > 0) { const X = mix(-500, W + 60, f); B.feather(ctx, page, [X, 0], [X + 460, 60]); } if (u < .98) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(.90, .98, u)); B.lit(ctx, (c) => roll(c, p[0], p[1], r, { seed: 0 }), (c) => lamp32(c, 1 - s2(lin(.10, .55, u)))); ctx.restore(); }      // it leaves the dark edge of the table and comes into the light
    } },
  });

  // 3.34 · the page once more. Its last claim, in the light of the lamp
  const PW = 2500, line34 = memo('s3a line34', () => storyBox(canvas(8, 8)[1], 0, 0, PW, 'they took all of it')[0]), all34 = memo('s3a all34', () => storyBox(canvas(8, 8)[1], 0, 0, PW, 'all of it')[0]);
  const cam34 = (t) => ({ x: mix(line34.x + line34.w * .42, line34.x + line34.w * .60, s2(lin(R['3.34'], w('3.34', 'all') + .1, t))), y: line34.y - 60, rot: -.055, z: 1.02 + .02 * (t - R['3.34']) }), see34 = ([x, y], c) => { const X = (x - c.x) * c.z, Y = (y - c.y) * c.z, a = Math.cos(c.rot), b = Math.sin(c.rot); return [960 + X * a - Y * b, 520 + X * b + Y * a]; }, dot34 = (t) => see34([line34.x + line34.w - 19, line34.y - 12], cam34(t));
  const cut34 = (t) => s2(lin(w('3.34', 'of') + .10, w('3.34', 'it') + .24, t));
  const story34 = (ctx, t, lamp = 1) => { const c = cam34(t), [lx, ly] = see34([mix(line34.x + line34.w * .4, all34.x + all34.w * .5, s2(lin(R['3.34'], w('3.34', 'all'), t))), line34.y - 60], c); form(ctx, [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], '#1a1440'); scaled(ctx, 960, 520, c.z, (m) => { m.translate(-c.x, -c.y); storyPage(m, 0, 0, PW, { struck: { 'in San Francisco': 1, 'one moment': 1, 'all of it': Math.min(.9995, cut34(t)) }, t }); }, c.rot); if (lamp > 0) spot(ctx, lx, ly, 900, { a: .86 * lamp, col: '#120c34', flat: .66, warm: .5 }); };
  add('3.34', {
    draw(ctx, t) { story34(ctx, t); }, fast: () => [[w('3.34', 'of'), R['3.35']]],
    // the page falls back and is the paper on the tray; the full stop is a loaf again, the only one they see
    out: { k: 'fn', lead: .22, dur: .96, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const q = mid(u), p0 = dot34(t), th = turn35(t), Q = B.paper35(th), A = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], pts = A.map((a, i) => [mix(a[0], Q[i][0], q), mix(a[1], Q[i][1], q)]), y0 = pts[0][1], y1 = pts[3][1]; low35(ctx, t, { things: 0 });
      ctx.save(); ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.clip(); ctx.save(); ctx.translate(0, y0); ctx.scale(1, (y1 - y0) / (H + 120)); ctx.translate(0, 60); dA(ctx); ctx.restore(); const f = s2(lin(.30, .85, u)); if (f > 0) { ctx.globalAlpha *= f; form(ctx, pts, ...B.PAPER35); } ctx.restore();
      const b = loaf35(t), r = Math.exp(mix(Math.log(13), Math.log(b.r), q)), x = mix(p0[0], b.x, q), y = mix(p0[1] + 8, b.y, q); low35(ctx, t, { ground: 0, loafAt: { ...b, x, y, r, a: s2(lin(0, .08, u)) }, far: s2(lin(.45, .95, u)) });
    } },
  });

  // 3.35 + 3.36 · three of them tear at the one; then your hands take the round tray by its rim and turn it, and the six lie in front of you
  const T35 = { a: R['3.35'], one: w('3.35', 'one'), dollar: w('3.35', 'dollar'), turn: w('3.36', 'turn'), end: w('3.36', 'yourself') + .10 };
  const turn35 = (t) => { const q = lin(T35.turn - .08, T35.end, t); return Math.PI * (.62 * s2(q) + .38 * q4(q)); };
  // to the left, to the right, then both at once: it rips; after that they pull on, more slowly
  const tug = (t) => glide(t, [[T35.a + .58, 0], [T35.a + .86, -42], [T35.one + .12, 44], [T35.dollar + .02, -8], [T35.dollar + .56, -30], [T35.dollar + 1.02, 26], [T35.turn + .15, 0]]) / 44;
  const tear35 = (t) => { const v = T35.dollar; return kf(t, [[T35.one, 0], [v - .10, .22, s2], [v + .10, 1, bk], [v + .56, .84, s2], [v + 1.02, 1.05, s2], [T35.turn + .2, .92, s2]]); };
  const loaf35 = (t) => { const [X, Z] = B.onTray(0, 2.35, turn35(t)), k = B.LOW.k(Z), v = tug(t); return { x: B.LOW.X(X, Z) + 44 * v * k / 303, y: B.LOW.Y(.16, Z), r: .78 * k, k, Z, sx: 1 + .035 * Math.abs(v) + .02 * tear35(t), tear: tear35(t) }; };
  const GRAB = [[[-66, -115], [-50, -127]], [[74, -112], [58, -124]]], TOP3 = [[-30, -134], [42, -133]];
  // the two at the sides: feet braced against the loaf, knees bent, the body hangs back, both hands in the crust
  const puller = (ctx, t, b, i, sha = 0) => {
    const f = loaf35(t), d = i ? -1 : 1, a = T35.a, come = c3o(lin(a + .04 + .05 * i, a + .60 + .05 * i, t)), g = s2(lin(a + .46 + .05 * i, a + .62 + .05 * i, t)), k = f.k, h = 1.72 * k, run = 3.3 * (1 - come) * k, pull = -d * tug(t), go = s2(lin(T35.turn, T35.turn + .2, t)) * (1 - s2(lin(T35.end - .2, T35.end + .05, t)));
    const fx = f.x - 31 * tug(t) * k / 303 - d * ((.86 + .12 * b.tear) * k + run), fy = f.y + .02 * k, ro = (.10 + .05 * pull) * g, L = -(1.1 + .8 * pull + .3 * b.tear) * g + .9 * (1 - come), u = h / 1000;
    const to = (p) => { const [X, Y] = B.crust(b.x, b.y, b.r, p, b), dx = (X - fx) * d, dy = Y - fy, c = Math.cos(ro), q = Math.sin(ro); return [(dx * c - dy * q) / u, (dx * q + dy * c) / u]; }, air = [[286, -690], [300, -740]];
    const [N, F] = [0, 1].map((j) => { const q = to(GRAB[i][j]); return [mix(air[j][0], q[0], g), mix(air[j][1], q[1], g)]; }), ph = .06 - run / (STRIDE * h) + .10 * go * Math.sin((t - T35.turn) * 22) + .012 * pull;
    if (sha) return form(ctx, (c) => c.ellipse(fx - d * .10 * k, fy + 4, .40 * k, .075 * k, 0, 0, 7), rgba('#1c1234', .5)); ctx.save(); ctx.translate(fx, fy); ctx.rotate(-d * ro); B.tugger(ctx, 0, 0, h, { ...WHO.coderHood, near: N, far: F, dig: mix(.1, .55, g), flip: d < 0, lean: L, dip: (34 + 26 * pull) * g, ph, amp: mix(1, .80, come), nod: .3 * g, t: t + i, l: 1, r: .5 }); ctx.restore();
  };
  const trio = (ctx, t, b) => {
    // the third one comes up from behind the loaf, hands first, and holds on to it from above
    const K = WHO.coderHood.look, a = T35.a, S = B.LOW, f = loaf35(t), g = s2(lin(a + .54, a + .64, t)), up = bk(lin(a + .56, a + .88, t), .8), Z3 = f.Z + .56, k = S.k(Z3), h = 1.72 * k, u = h / 1000, x = f.x - 20 * tug(t) * f.k / 303, y = S.Y(.16, Z3) + 250 * u * 2 * (1 - up), tilt = -.05 * tug(t), top = f.y - f.r * 1.25;
    const at3 = (c, y1, fn) => { c.save(); c.beginPath(); c.rect(-60, -60, W + 120, y1 + 60); c.clip(); c.translate(x, y); c.rotate(tilt); fn(c); c.restore(); };
    if (g > 0) at3(ctx, f.y - f.r * .5, (c) => personF(c, 0, 0, h, { ...WHO.coderHood, arms: 'none', nod: .5, turn: .25 * tug(t), t, l: .8, r: .8 }));
    for (const i of [1, 0]) puller(ctx, t, b, i, 1);
    B.loaf(ctx, b.x, b.y, b.r, { mark: '$1', sx: b.sx, lit: .8, tear: b.tear, dents: g > 0 ? [...GRAB.flat(), ...TOP3].map((p) => [p[0] * .94, p[1] + 6, g]) : null });
    const P3 = TOP3.map((p, i) => { const [X, Y] = B.crust(b.x, b.y, b.r, p, b), dx = X - x, dy = Y - y - 8, c = Math.cos(tilt), q = Math.sin(tilt); return [[(i ? 1 : -1) * 232, -650], [(dx * c + dy * q) / u, (dy * c - dx * q) / u]]; });
    if (up > 0) at3(ctx, mix(top, f.y, s2(lin(.8, 1, up))), (c) => scaled(c, 0, 0, u, (m) => B.twoArms(m, P3, P3, 0, { K, flour: 0, t, l: .8 }))); if (g > 0) at3(ctx, H, (c) => { c.globalAlpha *= g; scaled(c, 0, 0, u, (m) => P3.forEach(([, q], i) => B.digIn(m, [q[0], q[1] + 2], i ? 1.75 : 1.39, K, .8))); });
    for (const i of [1, 0]) puller(ctx, t, b, i);
  };
  // your two hands on the rim: they push it round, let it run through under the thumbs, and stop it again
  const HAND35 = (d, t) => { const th = turn35(t), la = kf(th, d < 0 ? [[0, .56], [.40, .16, (x) => x], [2.5, .50, s2], [Math.PI, .37, s2]] : [[0, .16], [.52, .68, (x) => x], [2.5, .22, s2], [Math.PI, .37, s2]]), up = c3o(lin(T35.turn - .46, T35.turn - .10, t)), [x, y, k] = B.rimAt(d, la); return { x: x - d * 26, y: y + 420 * (1 - up), s: .80 * (k / 250) ** .7, rot: -d * (la - .37) * .55 + d * .06 }; };
  const glow = (t) => .5 + .5 * s2(lin(w('3.36', 'toward') - .1, w('3.36', 'yourself') + .1, t));
  const low35 = (ctx, t, { ground = 1, things = 1, loafAt = null, far = 1, taken = 0 } = {}) => {
    const th = turn35(t), S = B.LOW, b = loafAt || loaf35(t); if (ground) B.lamplit(ctx, t);
    const inner = (c0) => {
      if (ground) B.tray35(c0, th); if (!things) return; const list = [];
      for (let i = 0; i < 6; i++) { const here = i === 4 ? 1 - taken : 1; if (!here) continue; const [X, Z] = B.onTray(-.88 + .88 * (i % 3), i < 3 ? 5.35 : 6.4, th); halo(c0, S.X(X, Z), S.Y(.16, Z) - .32 * S.k(Z), 1.2 * S.k(Z), P.g1, .75 * glow(t) * far * here); list.push([Z, () => { c0.save(); c0.globalAlpha *= here; const k = S.k(Z), x = S.X(X, Z), y = S.Y(.16, Z), g = glow(t); B.loaf(c0, x, y, .46 * k * bk(far, 1), { sx: 1 + .02 * Math.sin(t * 2 + i) }); if (far > .4) B.steam(c0, x, y, .46 * k, t, (.5 + .5 * g) * s2(lin(.4, 1, far)), i); c0.restore(); }]); }
      list.push([loaf35(t).Z, () => (b.a === undefined || b.a >= 1 ? trio(c0, t, b) : B.flat(c0, b.a, (m) => trio(m, t, b)))]); list.sort((p, q) => q[0] - p[0]).forEach((q) => q[1]());
      // the crumbs come out of the tear, a burst when it rips and a few with every pull after that
      if (!loafAt) for (const [t0, n, v0, m] of [[T35.dollar - .06, 26, 1, 0], [T35.dollar + .30, 9, .62, 40], [T35.dollar + .80, 9, .62, 60]]) { const v = t - t0; if (v > 0 && v < 1.1) for (let i = 0; i < n; i++) { const s1 = rnd(i + m), d = i % 2 ? 1 : -1, c = B.crust(b.x, b.y, b.r, [8 + d * 6, -40 - 84 * rnd(i * 3 + m)], b), x = c[0] + d * (40 + 430 * s1) * v0 * v, y = c[1] - (240 + 400 * rnd(i * 5 + m)) * v0 * v + 1500 * v * v; if (y < b.y + 26) form(c0, [0, 1, 2, 3, 4, 5, 6].map((j) => { const q = (5 + 9 * rnd(i * 7 + m)) * s2(lin(0, .06, v)) * (.7 + .5 * rnd(j + i * 3)), an = j * .9 + v * 9 * (s1 - .5); return [x + q * Math.cos(an), y + q * Math.sin(an)]; }), i % 3 ? '#ffe9bd' : '#e6b066'); } }
    };
    if (!ground || !things || t < T35.turn - .47) return inner(ctx);
    // fingers under the rim, then the tray and all that stands on it, the thumbs on top
    const M = ctx.getTransform(), SK = WHO.you.look.skin, then = (fn) => (c) => { c.save(); c.setTransform(M); fn(c); c.restore(); form(c, [[52, -66], [30, -30], [30, 40], [62, 120], [112, 110], [108, 0], [88, -60]], SK[0], sh(40, -20, 90, 40, SK[2], .35)); }, one = (d, hold) => { const q = HAND35(d, t); grip(ctx, q.x, q.y, q.s, { flip: d < 0, rot: q.rot, hold }); }; one(-1, then(() => one(1, then(inner))));
  };
  add('3.35', {
    draw(ctx, t) { low35(ctx, t); },
    // we lift the nearest loaf: the tray sinks away, a workbench comes down to us, and what stands on it is of copper
    out: { k: 'fn', lead: .40, dur: 1.10, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const S = B.LOW, [X, Z] = B.onTray(0, 6.4, Math.PI), k = S.k(Z), q = mid(lin(0, .82, u)), D = H + 60, [px, py, pr] = B.POT, x = mix(S.X(X, Z), px, q), y = mix(S.Y(.16, Z), py, q) - 70 * Math.sin(Math.PI * q), r = mix(.46 * k, pr, q), v = lin(.24, .70, u), e = D * q;
      ctx.save(); ctx.translate(0, e); low35(ctx, t, { taken: s2(lin(.04, .12, u)) }); ctx.restore(); if (e > 1) B.feather(ctx, (c) => { c.translate(0, e - D); B.workshop(c, t, { hang: (i) => lin(.30 + .03 * i, 1, u), glow: s2(lin(.2, .8, u)) }); }, [0, e - 230 + 290 * s2(lin(.6, .95, q))], [0, e + 290 * s2(lin(.6, .95, q))]);
      if (u < .28) { ctx.save(); ctx.globalAlpha *= s2(lin(0, .06, u)) * (1 - s2(lin(.12, .28, u))); B.loaf(ctx, x, y, r, { glow: 1, sx: 1 + .02 * Math.sin(t * 2 + 4) }); ctx.restore(); if (u < .2) B.steam(ctx, x, y, r, t, s2(lin(0, .06, u)) * (1 - u / .2), 4); } ctx.save(); ctx.globalAlpha *= s2(lin(.02, .16, u)); B.kettle(ctx, x, y, r, { v, u: lin(.52, .98, u), skin: s2(lin(.44, .70, u)) }); ctx.restore();
    } },
  });

  // 3.37 · the tools hang in the dark; the light lies on what is finished
  const band = (t) => c3o(lin(w('3.37', 'result') - .22, w('3.37', 'result') + .26, t)), glint = (t) => lin(w('3.37', 'already') - .1, w('3.37', 'sell') + .2, t);
  // the camera slowly comes closer to the kettle, the dust hangs in the light
  const cam37 = (t) => glide(t, [[R['3.37'] + .72, 1], [w('3.37', 'sell'), 1.050], [R['3.38'] + .70, 1.085]]), shop37 = (ctx, t, over) => { const [px, py] = B.POT; scaled(ctx, px, py, cam37(t), (c) => { c.translate(-px, -py); B.workshop(c, t); c.save(); c.globalAlpha *= s2(lin(R['3.37'] + .70, R['3.37'] + 1.30, t)); motes(c, t, [520, 160, 980, 640], { n: 26, col: '#ffdca6' }); c.restore(); over?.(c); }); };
  add('3.37', {
    draw(ctx, t) { shop37(ctx, t, (c) => B.kettle(c, ...B.POT, { gl: glint(t), band: band(t) })); },
    // the roof closes over it; the kettle is the pail that nobody needs
    out: { k: 'fn', lead: .34, dur: 1.02, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const q = mid(lin(.05, .80, u)), sh2 = c3o(lin(.10, .74, u)), [px, py, pr] = B.POT, x = mix(px, 830, q), y = mix(py, 966, q) - 60 * Math.sin(Math.PI * q), r = mix(pr * cam37(t), 172, q), v = 1 + lin(.20, .64, u); shop37(ctx, t); B.attic(ctx, t, { cam: camAttic(t), shut: sh2, pail: 0, bead: () => 0 }); const off = lin(.02, .20, u); B.kettle(ctx, x, y, r, { u: 1 - s2(off), band: 1 - s2(lin(0, .14, u)), v, skin: 1 - s2(lin(.06, .30, u)) }); if (u > .72) { ctx.save(); ctx.globalAlpha *= s2(lin(.72, .9, u)); B.bucket(ctx, x, y, r, t, s2(lin(.80, .98, u))); ctx.restore(); }
    } },
  });

  // 3.38 + 3.39 · rain on the roof and a cobweb in the pail; next to it the books add up
  const camAttic = (t) => { const a = R['3.39'], q = soft(lin(a - .34, a + .52, t)); return { x: mix(960, 1486, q), y: mix(540, 522, q) + 8 * lin(R['3.38'], a, t) * (1 - q), z: Math.exp(mix(Math.log(1 + .03 * lin(R['3.38'], a, t)), Math.log(1.95), q)) }; };
  const slide = (i) => { const a = w('3.39', 'books'), e = w('3.39', 'up') + .02; return (now) => lin(mix(a + .10, e - .24, i / 3), mix(a + .34, e, i / 3), now); };
  const glow38 = (ctx, t, cam, a = 1) => { const e = w('3.39', 'up'), g = a * lin(e, e + .12, t) * (1 - .55 * lin(e + .2, e + .8, t)); if (g > 0) halo(ctx, 960 + (1476 - cam.x) * cam.z, 540 + (456 - cam.y) * cam.z, 560 * cam.z / 1.95, P.g1, .55 * g, { flat: .6 }); };
  const draw38 = (ctx, t, cam = camAttic(t)) => { B.attic(ctx, t, { cam, bead: (i) => slide(i)(t) }); glow38(ctx, t, cam); };
  const HERO = [1655, 539], camRise = (t) => { const a = R['3.40'], si = w('3.40', 'six'), do2 = w('3.40', 'dollars'), z = Math.exp(glide(t, [[a - .2, Math.log(40)], [w('3.40', 'standing'), Math.log(33)], [si + .10, Math.log(11)], [do2 + .12, Math.log(5.9)], [w('3.40', 'along') + .7, Math.log(5.25)]])), q = lin(Math.log(11), Math.log(5.9), Math.log(z)), v = lin(Math.log(33), Math.log(11), Math.log(z)); return { x: mix(B.SUM.eye[0], 0, s2(q)), y: mix(mix(B.SUM.eye[1], 2, s2(v)), -3, s2(q)), z }; };
  add('3.38', {
    draw(ctx, t) { draw38(ctx, t); },
    // the last bead that clicked into its place is you
    out: { k: 'fn', lead: .40, dur: 1.14, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const A = camAttic(t), z = Math.exp(kf(u, [[0, Math.log(A.z)], [.34, Math.log(9.5), s2], [.54, Math.log(64), c3i]])), f = clamp((1 / A.z - 1 / z) / (1 / A.z - 1 / 9.5)), cam = { x: mix(A.x, HERO[0], f), y: mix(A.y, HERO[1], f), z }, C = camRise(t), g = s2(lin(.42, .62, u)), z2 = Math.exp(mix(Math.log(74), Math.log(C.z), s2(lin(.45, 1, u)))), you = [960 + (B.SUM.eye[0] - C.x) * z2, 540 + (B.SUM.eye[1] - C.y) * z2], q = s2(lin(.40, .60, u)), bx = mix(960 + (HERO[0] - cam.x) * z, you[0], q), by = mix(540 + (HERO[1] - cam.y) * z, you[1], q), r = 18.5 * Math.min(z, 9.5);
      if (g < 1) { B.attic(ctx, t, { cam, bead: (i) => slide(i)(t), hold: 0 }); glow38(ctx, t, cam, 1 - s2(lin(0, .30, u))); } if (g > 0) B.flat(ctx, g, (c) => square40(c, t, { ...C, z: z2 }, 0)); const v = s2(lin(.50, .78, u)); if (v > 0) B.overhead(ctx, you[0], you[1], YOU40 * z2 * mix(.72, 1, v), { a: 1.15, amp: 0, t, hands: 0, shadow: 3.4 * v, sun: .16, dark: '#8a7b98' });
      const k = 1 - s2(lin(.54, .74, u)); if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k * 1.6); const h = r * mix(24 / 18.5, 1, q); form(ctx, (c) => c.ellipse(bx, by, r, h, 0, 0, 7), '#f5b82e', sh(bx + r, by + h, bx - r * .3, by - h * .3, '#9a5a1c', .85), sh(bx - r, by - h, bx, by, '#fff0c8', .85)); ctx.restore(); }
    } },
  });

  // 3.40 · the camera goes straight up: you have been standing in it all along
  const PASS40 = [['plum', -58, -40, .3, 5], ['student', -66, 34, -.4, 4], ['slate', 66, -44, 2.6, 5], ['grandma', 10, 74, 3.3, 3], ['indigo', -8, -78, .1, 4], ['plumber', 74, 30, -1.9, 4]];
  const YOU40 = 6.6, square40 = (ctx, t, cam = camRise(t), you = 1) => { const al = w('3.40', 'all'), g = s2(lin(al - .1, al + .3, t)); B.townView(ctx, { cam, plaza: 1, over: (c) => { B.square(c, t, { glow: .8 * g }); for (const [who, x, y, a, v] of PASS40) { const d = v * (t - R['3.40'] - 1.5); B.overhead(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 5.2, { a, ph: d / (STRIDE * 5.2 * 3.4), amp: 1, t, who: WHO[who], hands: 0, sun: .16 }); } if (you) { const [x, y] = B.SUM.eye; if (g > 0) halo(c, x + 1, y, 21, '#fffbe0', g); B.overhead(c, x, y, YOU40, { a: 1.15 - .35 * s2(lin(R['3.40'] + .6, R['3.40'] + 1.6, t)), amp: 0, t, hands: 0, shadow: 3.4, sun: .16, dark: '#8a7b98' }); } } }); };
  const FLY41 = [w('3.41', 'somebody') + .10, w('3.41', 'paid') - .12], fly41 = (t) => lin(...FLY41, t), CAP = [...B.pipeAt(1).slice(0, 2), .8 * B.pipeAt(1)[2]];      // CAP = where it leaves the pipe
  add('3.40', {
    draw(ctx, t) { square40(ctx, t); },
    // the whole square is a sheet of paper: it rolls up from both sides and goes into the capsule
    out: { k: 'fn', lead: .34, dur: 1.16, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const v = mid(lin(.52, .92, u)); office41(ctx, t, { load: v >= 1 }); if (v >= 1) return; const c = s2(lin(0, .56, u)), a = mix(-150, 960, c), b = mix(W + 150, 960, c), r0 = 16 + 50 * Math.sqrt(c), sc = mix(1, .115, v), X = mix(960, B.pipeAt(0)[0], v), Y = mix(540, B.pipeAt(0)[1] + load41(t), v) - 120 * Math.sin(Math.PI * v);
      if (c < .995) { ctx.save(); ctx.beginPath(); ctx.rect(a, -80, b - a, H + 160); ctx.clip(); dA(ctx); ctx.restore(); form(ctx, [[a - 120, -60], [a, -60], [a, H + 60], [a - 120, H + 60]], null, sh(a, 0, a - 130, 0, '#1c1440', .5)); form(ctx, [[b, -60], [b + 120, -60], [b + 120, H + 60], [b, H + 60]], null, sh(b, 0, b + 130, 0, '#1c1440', .5)); }
      ctx.save(); ctx.translate(X, Y); ctx.scale(sc * mix(1, 1.5, v), sc); ctx.translate(-960, -540); for (const [x, d] of [[a, 1], [b, -1]]) { const r = r0, m = c > .995 && d < 0; if (m) continue; form(ctx, (k) => k.roundRect(x - r, -62, 2 * r, H + 124, 20), '#f3e6c8', sh(x + r * 1.1, 0, x - r * .3, 0, '#8d6a52', .9), sh(x - r, 0, x - r * .3, 0, '#c9a988', .6)); form(ctx, (k) => k.rect(x - r * .62, -62, r * .2, H + 124), rgba('#fffaf0', .8)); } ctx.restore(); if (v > .9) B.capsule(ctx, X, Y, .8 * B.pipeAt(0)[2] * s2(lin(.9, 1, v)), -Math.PI / 2, { stretch: 1.25 });
    } },
  });

  // 3.41 · somebody pushes a capsule into the pipe, it flies over all the heads into your hand, and what you pull out is your payslip
  const load41 = (t) => { const so = w('3.41', 'somebody'); return 96 - 96 * c3i(lin(so - .16, so + .10, t)); };
  const pan41 = (t) => 430 * mid(lin(w('3.41', 'somebody') + .30, w('3.41', 'paid') - .02, t)), OUT41 = [w('3.41', 'same') - .30, w('3.41', 'same') + .16];
  const office41 = (ctx, t, { load = 1, hands = 1 } = {}) => {
    const so = w('3.41', 'somebody'), u = fly41(t), run = u * u * (3 - 2 * u) * .35 + u * .65, on = s2(lin(w('3.41', 'company') - .1, w('3.41', 'company') + .3, t)), free = s2(lin(so + .12, so + .5, t)), lite = s2(lin(FLY41[0], FLY41[0] + .24, t)) * (1 - s2(lin(FLY41[1], FLY41[1] + .30, t)));
    ctx.save(); ctx.translate(-pan41(t), 0); B.office(ctx, t, { run: u > 0 && (u < 1 || lite > 0) ? run : null, fly: u > 0 && u < 1, lite, load: load && u <= 0 ? load41(t) : null, right: on }); B.sender(ctx, t, { hold: 1 - free, load: load41(t), look: s2(lin(so - .1, so + .2, t)) }); B.yourTable(ctx, on); ctx.restore(); if (hands) hands41(ctx, t);
  };
  // your hands, in px of the screen: the right one catches the capsule and closes, the left one pulls the strip out of it
  const grab41 = (t) => { const pa = w('3.41', 'paid'), v = t - pa, turn = s2(lin(pa + .06, OUT41[0] + .04, t)), up = c3o(lin(w('3.41', 'company') - .1, w('3.41', 'company') + .5, t)), dip = v > 0 ? 30 * Math.exp(-v * 7) * Math.sin(v * 16) : 0, X = mix(1348 - pan41(t), 1366, turn), Y = 706 + 740 * (1 - up) + dip; return { X, Y, turn, v, up }; };
  const hands41 = (ctx, t, { go = 0, strip = null } = {}) => {
    const { X, Y, turn, v, up } = grab41(t); if (up <= 0) return; const [a, b] = OUT41, M = ctx.getTransform(), then = (fn) => (c) => { c.save(); c.setTransform(M); fn(c); c.restore(); };
    const fall = clamp(1 + v / .12), u = fly41(t), r = mix(CAP[2], 92, fall), an = -Math.PI / 2 - turn * Math.PI / 2 + (v > 0 ? .05 * Math.sin(v * 12) * Math.exp(-v * 4) : 0), cx = mix(CAP[0] - pan41(t), X - 8, fall) + 700 * go, cy = mix(CAP[1], Y - 8, fall * fall) + 560 * go, open = c3o(lin(a - .16, a + .06, t));
    const out = c3o(lin(a, b, t)), mx = cx + Math.cos(an) * r * 1.24, my = cy + Math.sin(an) * r * 1.24, near = c3o(lin(a - .42, a - .02, t)), px = mix(mix(-420, mx + 6, near), 470, out) - 700 * go, py = mix(mix(900, my + 4, near), 716, out) + 260 * go + (near >= 1 ? osc(t, 3) * out : 0);
    const inner = (c) => { if (u >= 1) { halo(c, cx, cy, r * 3.2, '#ffcf7a', .45 * (1 - .6 * turn) * s2(lin(FLY41[1], FLY41[1] + .22, t)), { flat: .2 }); B.capsule(c, cx, cy, r, an, { stretch: mix(1.25, 1, fall), open, side: -1 }); } if (strip) strip(c); else if (out > 0) B.payslip(c, px, py, mx, my); };
    const right = (c) => grip(c, X + 700 * go, Y + 560 * go, 1.04, { rot: mix(.62, -.30, turn), thumb: 1.5 * (1 - s2(lin(-.02, .10, v))), hold: then(inner) });
    if (near > 0) pinch(ctx, px, py, .98, { flip: true, rot: mix(-.35, .06, near), open: 1 - s2(lin(a - .10, a, t)) + 1.4 * s2(lin(0, .3, go)), hold: then(right) }); else right(ctx);
  };
  add('3.41', {
    draw(ctx, t) { office41(ctx, t); },
    // the hall sinks away under the strip of paper, the gorge comes down behind it, and the strip is the first board of the bridge
    out: { k: 'fn', lead: .44, dur: 1.0, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const D = H + 60, q = mid(lin(.02, .90, u)), e = D * q, g = mid(lin(.04, .92, u)), go = c3i(lin(0, .62, u)), seam = 330 * s2(lin(.62, .96, q)), new42 = (fn) => B.feather(ctx, (c) => { c.translate(0, e - D); fn(c); }, [0, e - 120 + seam], [0, e + seam]);
      ctx.save(); ctx.translate(0, e); office41(ctx, t, { hands: 0 }); ctx.restore(); if (e > 1) new42((c) => bridge42(c, t));
      const S = bridgeStage(cam42(t)), Z = BRIDGE.z0, y = bridgeY(Z), T = [[-.95, Z + .36], [.95, Z + .36], [.95, Z - .36], [-.95, Z - .36]].map(([X, z]) => S.pt(X, y, z)), { X, Y } = grab41(t), x0 = 470, y0 = 716 + osc(t, 3), x1 = X - 8 - 92 * 1.24, y1 = Y - 8, an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), P4 = [[-22, -1], [L, -1], [L, 1], [-22, 1]].map(([a, b]) => [x0 + a * Math.cos(an) - b * B.PAY.h / 2 * Math.sin(an), y0 + a * Math.sin(an) + b * B.PAY.h / 2 * Math.cos(an)]), fl = Math.cos(g * Math.PI * 2), pts0 = P4.map((p, i) => [mix(p[0], T[i][0], g), mix(p[1], T[i][1], g)]), my = (pts0[0][1] + pts0[2][1]) / 2;
      const strip = (c) => { if (fl > 0 && g < .25) { c.save(); c.translate(0, my); c.scale(1, fl); c.translate(0, -my); const s0 = (pts0[1][0] - pts0[0][0]) / (P4[1][0] - P4[0][0]); c.translate((pts0[0][0] + pts0[3][0]) / 2, (pts0[0][1] + pts0[3][1]) / 2); c.scale(s0, s0); c.rotate(an * (1 - g)); B.payslip(c, 22, 0, 22 + L, 0); c.restore(); } else { const pts = pts0.map((p) => [p[0], my + (p[1] - my) * fl]); form(c, pts, '#a66a42', sh(pts[1][0], pts[1][1], mix(pts[1][0], pts[0][0], .6), pts[3][1], '#ffd9a0', .8)); } };
      ctx.save(); ctx.globalAlpha *= 1 - s2(lin(.88, .98, u)); if (go < 1) hands41(ctx, t, { go, strip }); else strip(ctx); ctx.restore(); if (u > .3) new42((c) => gran42(c, S, t));
    } },
  });

  // 3.42 · she stands at the edge; every board is there before her foot is, so she simply walks
  const cam42 = (t) => ({ z: 1.16 + .05 * (t - R['3.42']) }), LAID = R['3.42'] + .44, GRAN = 1.62, STEP = w('3.42', 'somebody') - .12;
  const granZ = (t) => { const v = Math.max(0, t - STEP), e = R['3.43'] - .32 - STEP, f = (x) => (x < .3 ? x * x / .6 : x - .15); return .10 + 1.30 * (v < e - .3 ? f(v) : f(e - .3) + .15 - Math.max(0, e - v) ** 2 / .6); }, stop42 = (t) => s2(lin(STEP, STEP + .25, t)) * (1 - s2(lin(R['3.43'] - .62, R['3.43'] - .32, t)));
  const gran42 = (c, S, t) => { const Z = granZ(t), k = S.k(Z); personF(c, S.X(0, Z), S.Y(bridgeY(Z), Z), GRAN * k, { ...WHO.grandma, back: 1, arms: 'down', ph: Z / (STRIDE * GRAN), amp: stop42(t), t, l: .5, r: 1 }); };
  const HIM = 1.762, bridge42 = (ctx, t) => { const near = granZ(t) < BRIDGE.z0, wave = Math.sin(Math.PI * lin(w('3.42', 'rely') - .30, R['3.43'] - .44, t)) * (.86 + .10 * Math.sin(t * 13)); ropeBridge(ctx, t, { mood: 'morning', cam: cam42(t), sway: 0, planks: (i) => (i === 0 ? (t >= LAID ? 1 : 0) : c3o(lin(LAID - .42 + .10 * i, LAID + .02 + .10 * i, t))),
    on: (c, S, Z0, Z1) => { const Z = granZ(t), k = S.k(12.9); if (Z1 < 12.9 && Z0 > 12.9) personF(c, S.X(0, 12.9), S.Y(bridgeY(12.9), 12.9), HIM * k, { ...WHO.you, arms: 'up', raise: [0, wave], t, l: .8, r: 1 }); if (!near && Z >= Z1 && Z < Z0) gran42(c, S, t); }, near: (c, S) => { if (near) gran42(c, S, t); } }); };
  // the place without its bridge, sliding out to the right; left of its edge comes its own mirror image, so there is never a hole
  const bare42 = (ctx, t) => { const S = bridgeStage(cam42(t)); ropeBridge(ctx, t, { mood: 'morning', planks: () => 0, posts: 0, stage: { ...S, X: (X, Z = 0) => (Z >= 0 && Z < BRIDGE.far + .1 && Math.abs(X) > .5 && Math.abs(X) < 1.2 ? -9e3 : S.X(X, Z)) } }); };
  const slide42 = (ctx, t, d) => { ctx.save(); ctx.translate(d, 0); bare42(ctx, t); ctx.restore(); if (d < 1) return; ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, d + 61, H + 120); ctx.clip(); ctx.translate(d, 0); ctx.scale(-1, 1); bare42(ctx, t); ctx.restore(); };
  const turn42 = (ctx, t, q) => { const [sway, dip] = sway43(t), v = s2(lin(.08, .92, q)), hold = lin(.70, .86, q); B.turnBridge(ctx, q, t, { S: bridgeStage(cam42(t)), Zh: granZ(t), Xh: walk43(t), sway, dip, who: (a, b) => {
    if (hold < 1) personT(ctx, b[0], b[1], 1.24 * b[2], { ...WHO.you, u: 1 - v, side: -1, t, l: 1, r: .7 }); if (hold > 0) { ctx.save(); ctx.globalAlpha *= hold; him43(ctx, b, t, sway); ctx.restore(); }
    personT(ctx, a[0], a[1], 1.14 * a[2], { ...WHO.grandma, u: 1 - v, side: 1, back: 1, t, l: .6, r: 1 }); } }); };
  add('3.42', {
    draw(ctx, t) { bridge42(ctx, t); },
    // the camera walks a quarter round her: from behind to the side, and there are all the other bridges
    out: { k: 'fn', lead: .30, dur: 1.30, fn: (ctx, u, dA, dB, t) => {
      if (u >= 1) return dB(ctx); const q = mid(u), X = mix(-420, W + 420, q), end = s2(lin(.87, 1, u)), start = lin(0, .045, u);
      if (start < 1) dA(ctx); else slide42(ctx, t, 1500 * q); if (X > -300) B.feather(ctx, (c) => { c.translate(-1000 * (1 - q) ** 3, 0); gorge43(c, t); }, [X - 300, 0], [X + 300, 0]);
      B.flat(ctx, start, (c) => turn42(c, t, q)); B.flat(ctx, end, (c) => dB(c));
    } },
  });

  // 3.43 · one bridge of glass after the other breaks, nearer and nearer. The one of wood and rope swings, and holds
  const FALL43 = [[20, 'hold', -.02], [13.5, 'when', -.18], [9.2, 'when', .22], [6.2, 'little', .02], [4.1, 'else', 0], [2.5, 'does', .06]].map(([Z, ph, d]) => [Z, w('3.43', ph, ph === 'does' ? 1 : 0) + d]), HIT = FALL43[5][1] + .16;
  // every fall shakes yours a little, the last one a lot; then it calms down by itself
  const sway43 = (t) => { let a = .03 * Math.sin(t * 1.5), b = .01 * Math.sin(t * 2.1); FALL43.forEach(([, T], i) => { const v = t - T - .16, A = [.03, .04, .06, .10, .16, .62][i]; if (v > 0) { const e = A * Math.min(1, v * 6) * Math.exp(-v * 1.25); a += e * Math.sin(v * 5.2); b += .42 * e * Math.cos(v * 9.6); } }); return [a, b]; };
  const GO43 = R['3.43'] + 1.02, walk43 = (t) => { const f = (x) => (x < .3 ? x * x / .6 : x - .15), v = Math.max(0, t - GO43), e = HIT - GO43 - .02, x = v < e - .3 ? f(v) : f(e - .3) + .15 - Math.max(0, e - v) ** 2 / .6; return -2.1 + .74 * (x + f(Math.max(0, t - HIT - .72))); }, step43 = (t) => Math.max(s2(lin(GO43, GO43 + .25, t)) * (1 - s2(lin(HIT - .30, HIT - .04, t))), s2(lin(HIT + .72, HIT + .97, t)));
  const him43 = (c, [x, y, k], t, sway) => personS(c, x, y, 1.24 * k, { ...WHO.you, arms: 'pull', flip: true, t, lean: .2 + sway * .8, l: 1, r: .5 });
  const gorge43 = (ctx, t) => { B.gorge(ctx, t); FALL43.forEach(([Z, T], i) => B.glassBridge(ctx, Z, t - T, i, t)); const f = lin(HIT + .1, HIT + 2.6, t); if (f > 0) B.flock(ctx, mix(300, 1180, f), 170 - 60 * f, t * 2, 9, '#3a3a78'); };
  add('3.43', {
    draw(ctx, t) { const [sway, dip] = sway43(t), X = walk43(t); gorge43(ctx, t); B.woodBridge(ctx, t, { sway, dip, on: (c, at) => { him43(c, at(2.95), t, sway); const [x, y, k] = at(X); personS(c, x, y, 1.14 * k, { ...WHO.grandma, arms: 'down', ph: X / (STRIDE * 1.14), amp: step43(t), t, lean: -sway * 1.6, l: .6, r: 1 }); } }); },
    fast: () => FALL43.map(([, T]) => [T, T + .9]), out: { k: 'cut' },
  });
  return shots;
};
