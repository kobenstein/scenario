// Part 1b, 1.35 to 1.68: who is really inside? From the puppeteers of 1959 to the hands that teach the machine. The things in it are drawn in lib/s1b_parts.mjs and lib/ridge.mjs.
import { bk, clamp, form, glide, H, lin, mix, P, q4, rgba, ring, s2, scaled, sh, spoken, W, words, xo } from '../../../../bausatz/index.mjs';
import { atTheDoor, backstage, basket, BIG_MIRROR, chamber, CHEST_DOOR, contract, dome, doormat, FIRST_BASKET, FIRST_STACK, FLOOR52, flyInto, holdingHand, GLASS, inTheMirror, inYourHand, ladderAt, laundry, LIT_TOWEL, madeOfGlass, minutes, outTheDoor, straightFingers, teachingHall, twentyHomes, mirrorRect, moscowBanner, PHONE, rolledUp, rungs, SHEET, WINDOW, yourPhone } from '../lib/s1b_parts.mjs';

export default (T) => [
  // ── 1.35 · behind every show robot hides somebody ──
  {
    id: '1.35',
    draw(ctx, t, s) {
      const itch = s.w('robots') - 0.25;
      const scratch = bk(lin(itch, itch + 0.45, t), 1.1) * (1 - s2(lin(itch + 1.5, itch + 2, t)));
      const twitch = bk(lin(itch + 0.16, itch + 0.6, t), 1.5) * (1 - s2(lin(itch + 1.66, itch + 2.2, t))) + 0.05 * Math.sin(17 * (t - 0.13)) * (lin(itch + 0.6, itch + 0.7, t) - lin(itch + 1.5, itch + 1.6, t));
      backstage(ctx, t, { scratch, twitch, near: s2(lin(s.a, s.b, t)) });
    },
    // the golden collar of the last robot unfolds: its triangles become the dome
    out: {
      k: 'fn', lead: 0.85, dur: 1.35, fn(ctx, u, before, after, t, s) {
        if (u >= 1) return after(ctx);
        before(ctx);
        moscow(ctx, t, { ...s, a: s.r('1.36'), w: (word, nth) => s.T.G(word, nth, s.r('1.36') - 0.3) }, { open: Math.max(u, 0.001), from: [1612, 362], rise: 1 - (1 - lin(0.35, 1, u)) ** 3 });
      },
    },
  },
  // ── 1.36, 1.37 · one place: up into the dome, then down onto the floor where a machine cleans all by itself ──
  {
    id: '1.36',
    draw(ctx, t, s) { moscow(ctx, t, s); },
    out: throughTheGlass((c, t, s, u) => moscow(c, t, s, { bright: 1 - s2(lin(0, 0.45, u)) }), mirrorRect(400), WINDOW),
  },
  // ── 1.38 · behind the mirror sits somebody with a radio ──
  {
    id: '1.38',
    draw(ctx, t, s) { behindTheMirror(ctx, t, s); },
    out: throughTheGlass(behindTheMirror, WINDOW, BIG_MIRROR),
  },
  // ── 1.39 · in the mirror they see only themselves, for a moment he shines through ──
  {
    id: '1.39',
    draw(ctx, t, s) {
      const [person, secret] = [s.w('person'), s.w('secret')];
      inTheMirror(ctx, t, { ...ride(t, s), ghost: s2(lin(person - 0.35, person + 0.35, t)) * (1 - s2(lin(secret + 0.45, secret + 0.95, t))) });
    },
    // the glass goes blind, and what comes out of the fog are the lines of a contract
    out: {
      k: 'fn', lead: 0.5, dur: 1.5, fn(ctx, u, before, after, t, s) {
        const fog = s2(lin(0, 0.32, u));
        if (u < 0.4) return flyInto(ctx, BIG_MIRROR, s2(lin(0.05, 0.4, u)), (c) => inTheMirror(c, t, { ...ride(t, s), fog, gold: 1 - fog, sheet: (q, r) => print(q, r, t, u) }));
        const back = s2(lin(0.4, 1, u));
        flyInto(ctx, SHEET, 1 - back, (c) => atTheDoor(c, t, { near: 0, held: s2(lin(0.62, 1, u)), paper: (q, r) => print(q, r, t, u) }));
      },
    },
  },
  // ── 1.40 · the contract, as big as your house ──
  {
    id: '1.40',
    draw(ctx, t, s) { theContract(ctx, t, s); },
    // the frame shrinks into your hand and is the bright screen
    out: {
      k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
        const e = q4(lin(0.05, 0.85, u));
        const rect = SHEET;
        const [w, h] = [mix(rect[2] - rect[0], PHONE.w, e), mix(rect[3] - rect[1], PHONE.h, e)];
        const [x, y] = [mix((rect[0] + rect[2]) / 2, PHONE.x, e), mix((rect[1] + rect[3]) / 2, PHONE.y, e)];
        // the old place moves off to the left as the camera comes over your shoulder
        if (u < 0.5) flyInto(ctx, [560, 330, 1060, 612], 0.8 * s2(lin(0, 0.5, u)), (c) => atTheDoor(c, t, { near: 1, sheet: false }));
        const place = s2(lin(0.22, 0.6, u));
        ctx.save();
        ctx.globalAlpha *= place;
        flyInto(ctx, [660, 300, 1260, 640], 0.5 * (1 - s2(lin(0.22, 1, u))), (c) => inYourHand(c, t, { shown: false }));
        ctx.restore();
        const [there, tilt, edge] = [s2(lin(0.84, 1, u)), PHONE.tilt * e, mix(38, 16, e)];
        if (u > 0.35) { // your hand is there, first only a shimmer, always right behind the sheet
          ctx.save();
          ctx.globalAlpha *= s2(lin(0.35, 0.62, u));
          yourPhone(ctx, t, { dx: x - PHONE.x, dy: y - PHONE.y + 40 * (1 - s2(lin(0.35, 0.85, u))), size: mix(0.8, 1, e), turn: tilt - PHONE.tilt });
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha *= 1 - there;
        ctx.translate(x, y + 5 * Math.sin(1.2 * t) * e);
        ctx.rotate(tilt);
        form(ctx, (c) => c.roundRect(-w / 2 - edge, -h / 2 - edge, w + 2 * edge, h + 2 * edge, mix(2, 58, e)), '#1f1a50');
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, mix(0, 42, e));
        ctx.clip();
        ctx.save();
        ctx.scale(w / 760, h / 776);
        contract(ctx, [-380, -388, 380, 388]);
        ctx.restore();
        form(ctx, [[-w, -h], [w, -h], [w, h], [-w, h]], rgba('#fffdf2', s2(lin(0.45, 0.8, u))));
        ctx.restore();
        holdingHand(ctx, t, 1 - s2(lin(0, 0.3, u)));
      },
    },
  },
  // ── 1.41 · you ticked, you scrolled, you agreed ──
  {
    id: '1.41',
    draw(ctx, t, s) {
      const [checked, scrolled, bottom, agreed] = [s.w('checked'), s.w('scrolled'), s.w('bottom'), s.w('agreed')];
      const press = (at) => Math.sin(Math.PI * lin(at - 0.16, at + 0.2, t));
      inYourHand(ctx, t, {
        near: lin(s.a, s.b, t), scroll: q4(lin(scrolled - 0.12, bottom + 0.22, t)), tick: xo(lin(checked + 0.12, checked + 0.45, t)), agreed: s2(lin(agreed, agreed + 0.2, t)),
        press: press(checked + 0.12) + press(agreed) + 0.8 * press(scrolled),
      });
    },
    fast: (s) => [[s.w('scrolled') - 0.12, s.w('bottom') + 0.22]],
    // the phone turns round, and its dark back is his back
    out: {
      k: 'fn', lead: 0.45, dur: 1.05, fn(ctx, u, before, after, t, s) {
        const turn = s2(lin(0.02, 0.5, u));
        if (u < 0.5) {
          inYourHand(ctx, t, { near: 1, shown: false });
          yourPhone(ctx, t, { near: 1, scroll: 1, tick: 1, agreed: 1, wide: Math.cos(Math.PI * turn), size: 1 + 0.5 * turn });
        }
        // his back with its vents is already on the dark card that turns up
        const near = [190, 80, 770, 406];
        if (u >= 0.5) return flyInto(ctx, near, 1 - s2(lin(0.5, 1, u)), after);
        const size = s2(lin(0.26, 0.5, u));
        if (size <= 0) return;
        const [w, h] = [mix(300, W + 60, size), mix(900, H + 60, size)];
        ctx.save();
        ctx.translate(mix(PHONE.x, 960, size), mix(PHONE.y, 540, size));
        ctx.rotate(PHONE.tilt * (1 - size));
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, mix(58, 0, size));
        ctx.clip();
        ctx.translate(-960, -540);
        flyInto(ctx, near, 1, after);
        ctx.restore();
      },
    },
  },
  // ── 1.42, 1.43 · nobody lied: straight fingers, and in them the stranger, in writing ──
  {
    id: '1.42',
    draw(ctx, t, s) {
      const [nobody, stranger, writing] = [s.w('nobody'), s.r('1.43'), s.T.G('writing', undefined, s.r('1.43'))];
      straightFingers(ctx, t, { open: s2(lin(nobody - 0.12, nobody + 0.5, t)), wound: 0.6 * lin(stranger, writing + 0.6, t) + 0.4 * s2(lin(stranger, writing + 0.6, t)), near: lin(s.a, s.e('1.43'), t) });
    },
    // the tape falls off, somebody is gone, and what lies on the floor is a striped mat
    out: {
      k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
        const fall = lin(0, 0.42, u);
        flyInto(ctx, [1060, 730, 1660, 1067], s2(lin(0.05, 0.6, u)), (c) => straightFingers(c, t, { open: 1, wound: 1, near: 1, loose: fall * fall * 1.6 }));
        // the front door swings past, the mat rolls out with it
        const e = s2(lin(0.3, 1, u));
        if (e <= 0) return;
        const edge = mix(-160, W + 200, e);
        ctx.save();
        ctx.beginPath();
        ctx.rect(-10, -10, edge + 10, H + 20);
        ctx.clip();
        shoes(ctx, t, s, edge);
        ctx.restore();
        form(ctx, [[edge - 40, -20], [edge + 90, -20], [edge + 90, 575], [edge - 40, 555]], '#1b3a9a', sh(edge - 44, 0, edge + 30, 0, '#ffe2a0', 0.95), sh(edge + 100, 0, edge + 20, 0, '#0c1a55', 0.8));
        rolledUp(ctx, edge + 6, 625, 910, 150 * (1 - 0.5 * e));
      },
    },
  },
  // ── 1.44 to 1.49 · one mat, one walk of the camera along it ──
  {
    id: '1.44',
    draw(ctx, t, s) { shoes(ctx, t, s); },
    // the light comes back and runs up the socks: they are glass
    out: {
      k: 'fn', lead: 0.4, dur: 1.3, fn(ctx, u, before, after, t, s) {
        const e = q4(lin(0.2, 1, u));
        const near = 2.95; // the feet of both pictures lie on top of each other
        if (u < 0.6) scaled(ctx, 1525 - 1525 * mix(1, 1 / near, e), 800 - 800 * mix(1, 1 / near, e), mix(1, 1 / near, e), before);
        const lit = s2(lin(0.02, 0.5, u));
        ctx.save();
        ctx.globalAlpha *= lit;
        const k = mix(near, 1, e);
        scaled(ctx, mix(1525, GLASS.x, e) - GLASS.x * k, mix(800, GLASS.y, e) - GLASS.y * k, k, after);
        ctx.restore();
      },
    },
  },
  // ── 1.50, 1.51 · a few years, and the software has risen up to his eyes ──
  {
    id: '1.50',
    draw(ctx, t, s) {
      const [few, gets, better, person, goes] = [s.w('few'), s.w('gets'), s.w('better'), s.T.G('person', undefined, s.r('1.51')), s.T.G('goes', undefined, s.r('1.51'))];
      const year = (i) => lin(few - 0.35 + 0.42 * i, few + 0.55 + 0.42 * i, t);
      madeOfGlass(ctx, t, {
        years: [0, 1, 2, 3, 4].map(year), mended: 1 + [0, 1, 2, 3, 4].reduce((sum, i) => sum + [1, 2, 4, 6, 9][i] * year(i), 0),
        level: s2(lin(gets - 0.3, better + 0.45, t)), think: lin(better + 0.2, better + 0.6, t),
        door: s2(lin(better + 0.3, person + 0.15, t)), down: s2(lin(person - 0.15, goes + 0.1, t)), jacket: s2(lin(person - 0.25, goes - 0.05, t)),
        climb: t < goes - 0.05 ? null : 2.3 * (t - goes + 0.05),
      });
    },
    // the ladder he climbs down becomes a slim pillar
    out: {
      k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
        const e = q4(lin(0.05, 0.75, u));
        const [x, top, foot] = ladderAt(t);
        const pillar = [1125, FLOOR52 - 560, FLOOR52 - 40];
        const [px, y0, y1] = [mix(x, pillar[0], e), mix(top, pillar[1], e), mix(foot, pillar[2], e)];
        const there = s2(lin(0.18, 0.62, u));
        if (there < 1) scaled(ctx, px - x, 0, 1, before);
        ctx.save();
        ctx.globalAlpha *= there;
        ctx.translate((px - pillar[0]) * 1, 0);
        laundry(ctx, t, { x: pillar[0], way: 0, robot: u > 0.62 });
        ctx.restore();
        const solid = s2(lin(0.2, 0.55, u));
        ctx.save();
        ctx.globalAlpha *= 1 - s2(lin(0.68, 0.95, u));
        rungs(ctx, px, y0, y1, mix(25, 46, e), 1);
        ctx.globalAlpha *= solid;
        form(ctx, (c) => c.roundRect(px - 52 * mix(0.55, 1, e), y0, 104 * mix(0.55, 1, e), y1 - y0, 42 * e), '#5fa79b', sh(px + 56, 0, px - 20, 0, '#1c4a60', 0.75), sh(px - 56, 0, px, 0, '#efffe4', 1));
        ctx.restore();
      },
    },
  },
  // ── 1.52 · one robot looks like proof ──
  {
    id: '1.52',
    draw(ctx, t, s) { theProof(ctx, t, s); },
    // she sets her basket down, and beside it stand nineteen more
    out: {
      k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
        const down = s2(lin(0, 0.24, u));
        if (u < 0.24) return theProof(ctx, t, s, { down });
        // the camera goes sideways through the wall, only the basket stays in the picture
        const e = s2(lin(0.24, 1, u));
        const [x, y, w] = [1330, 869, 280].map((v, i) => mix(v, FIRST_BASKET()[i], e));
        scaled(ctx, -(W + 90) * e, 0, 1, (c) => theProof(c, t, s, { down: 1, holds: false }));
        scaled(ctx, (W + 90) * (1 - e), 0, 1, (c) => alongTheHomes(c, t, s, { first: false }));
        const post = (W + 45) - (W + 90) * e;
        form(ctx, [[post - 48, -20], [post + 48, -20], [post + 48, H + 20], [post - 48, H + 20]], '#d9b48e', sh(post + 50, 0, post - 10, 0, '#4a3a7a', 0.8), sh(post - 50, 0, post - 10, 0, '#fff2cc', 0.9));
        basket(ctx, x, y, w, { seed: 0 });
      },
    },
  },
  // ── 1.53 · twenty homes in a row ──
  {
    id: '1.53',
    draw(ctx, t, s) { alongTheHomes(ctx, t, s); },
    // into the first stack: its layers are the layers of a wall
    out: {
      k: 'fn', lead: 0.55, dur: 1.5, fn(ctx, u, before, after, t, s) {
        const stack = FIRST_STACK();
        const pile = [15 + 126 * 3 + 9, 8 + 104 * 6 + 10, 15 + 126 * 4 - 9, 8 + 104 * 7 - 10];
        if (u < 0.45) flyInto(ctx, stack, s2(lin(0, 0.45, u)), before);
        const there = s2(lin(0.26, 0.45, u));
        if (there <= 0) return;
        ctx.save();
        ctx.globalAlpha *= there;
        flyInto(ctx, pile, 1 - s2(lin(0.26, 1, u)), (c) => minutes(c, t, { built: 0.18 + 0.82 * lin(0.42, 1, u), sharp: 3 }));
        ctx.restore();
      },
    },
  },
  // ── 1.54 · 480 minutes, one of them amber ──
  {
    id: '1.54',
    draw(ctx, t, s) {
      const [count, one, minute, eight] = [s.w('person'), s.w('one'), s.w('minute'), s.w('eight')];
      scaled(ctx, 960, 540, 1 + 0.03 * lin(s.a, s.b, t), (c) => {
        c.translate(-960, -540);
        minutes(c, t, { sharp: 3, lit: s2(lin(count - 0.15, count + 0.35, t)), label: [lin(one - 0.2, minute + 0.15, t), s2(lin(eight - 0.12, eight + 0.25, t))], walk: 90 * s2(lin(s.a + 0.7, s.a + 2.2, t)), sweep: lin(eight - 0.2, eight + 0.9, t) * 2.2 - 1 });
      });
    },
    // the one towel is the gap of a door in her chest
    out: {
      k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t) {
        const [x0, y0, x1, y1] = LIT_TOWEL;
        const mid = 0.5;
        const [d0, e0, d1, e1] = CHEST_DOOR;
        const rect = (a, b, e) => a.map((v, i) => mix(v, b[i], e));
        const e = s2(lin(0, 0.62, u));
        const light = rect([x0, y0, x1, y1], [d0, e0, d1, e1], e);
        if (u < mid) flyInto(ctx, [x0 - 420, y0 - 240, x1 + 420, y1 + 240], s2(lin(0, mid, u)) * 0.7, before);
        const there = s2(lin(0.3, 0.62, u));
        ctx.save();
        ctx.globalAlpha *= there;
        after(ctx);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha *= 1 - s2(lin(0.62, 0.92, u));
        form(ctx, [[light[0], light[1]], [light[2], light[1]], [light[2], light[3]], [light[0], light[3]]], P.amber, sh(light[0], 0, light[2], 0, P.g0, 0.9));
        ctx.restore();
      },
    },
  },
  // ── 1.55, 1.56 · half out of the door, and behind it more than a thousand ──
  {
    id: '1.55',
    draw(ctx, t, s) { atTheThreshold(ctx, t, s); },
  },
];
/** edge = px, so far has the mat rolled out */
function shoes(ctx, t, s, edge = null) {
  const [first, plumber, sitter, came, face, name, one, next] = [s.r('1.44'), s.r('1.45'), s.r('1.46'), s.r('1.47'), s.T.G('face', undefined, s.r('1.47')), s.T.G('name', undefined, s.r('1.47')), s.r('1.48'), s.r('1.49')];
  const sentence = s.T.G('sentence', undefined, one);
  const cam = glide(t, [
    [first - 0.5, [284, 742, 2.38]],
    [came - 0.15, [290, 738, 2.46]],
    [face + 0.15, [216, 985, 0.91]],
    [name + 0.5, [226, 980, 0.92]],
    [sentence - 0.2, [1700, 800, 1.42]],
    [next - 0.05, [1760, 800, 1.46]],
    [next + 1.15, [2330, 800, 1.13]],
    [s.r('1.50'), [2360, 800, 1.13]],
  ]);
  doormat(ctx, t, {
    cam, edge, shoes: [lin(first + 0.35, first + 0.95, t), lin(first + 0.95, first + 1.55, t)],
    tools: [lin(plumber - 0.08, plumber + 0.4, t), lin(sitter - 0.08, sitter + 0.4, t)], there: lin(came - 0.1, came + 0.4, t), tag: bk(lin(sentence - 0.25, sentence + 0.35, t), 1.4),
  });
}


/** The lines of the contract come out of the fog. It covers the rect, however wide that is */
function print(ctx, [x0, y0, x1, y1], t, u) {
  const [w, h] = [SHEET[2] - SHEET[0], SHEET[3] - SHEET[1]];
  const k = Math.max((x1 - x0) / w, (y1 - y0) / h);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.14, 0.42, u));
  ctx.translate((x0 + x1) / 2, (y0 + y1) / 2);
  ctx.scale(k, k);
  contract(ctx, [-w / 2, -h / 2, w / 2, h / 2], { lines: lin(0.1, 0.6, u), title: lin(0.4, 0.8, u), said: [0, 0, 0, 0, 0] });
  ctx.restore();
}
function theContract(ctx, t, s) {
  const quote = s.w('straight');
  const at = ['A', 'person', 'is', 'controlling', 'it'].map((word) => s.T.G(word, undefined, quote + 0.3));
  atTheDoor(ctx, t, {
    near: lin(s.a, s.b, t), look: s2(lin(quote - 0.2, quote + 0.6, t)),
    paper: (c, r) => contract(c, r, { said: at.map((said) => s2(lin(said - 0.12, said + 0.26, t))) }),
  });
}

/** Where the machine is behind the glass, from 1.36 to 1.39 one ride there and back */
function ride(t, s) {
  const from = s.T.G('cleans', undefined, s.r('1.37') - 0.3);
  const [u, way] = [Math.sin(0.62 * (t - from) - 0.75), clamp(4 * Math.cos(0.62 * (t - from) - 0.75), -1, 1)];
  return { u: 0.62 * u, way };
}
function behindTheMirror(ctx, t, s) {
  const somebody = s.T.G('somebody', undefined, s.r('1.38') - 0.3);
  const { u, way } = ride(t, s);
  chamber(ctx, t, { u, way, wave: s2(lin(somebody + 0.1, somebody + 0.7, t)), push: way });
}
/** The camera flies through a sheet of glass: the window grows until it is the picture, then it shrinks again and hangs on the other side */
function throughTheGlass(before, from, to) {
  return {
    k: 'fn', lead: 0.6, dur: 1.2, fn(ctx, u, _, b, t, s) {
      if (u < 0.5) flyInto(ctx, from, s2(u * 2), (c) => before(c, t, s, u));
      else flyInto(ctx, to, 1 - s2(u * 2 - 1), b);
      const flash = Math.max(0, 1 - Math.abs(u - 0.5) / 0.22);
      const x = -700 + 3300 * lin(0.28, 0.72, u);
      form(ctx, [[x, -60], [x + 420, -60], [x + 60, H + 60], [x - 360, H + 60]], rgba('#fff6e0', 0.5 * flash));
    },
  };
}


/** bright 1..0 = lamp and darkness go away again (the flight into the mirror) */
function moscow(ctx, t, s, { bright = 1, ...options } = {}) {
  const [maidWord, cleans] = [s.w('mechanical', 0), s.w('cleans')];
  const down = q4(lin(maidWord - 0.5, cleans - 0.05, t));
  dome(ctx, t, {
    look: down, near: lin(s.a, s.r('1.38'), t),
    dark: bright * s2(lin(maidWord - 0.35, maidWord + 0.4, t)), spot: Math.max(0.01, bright) * s2(lin(maidWord + 0.35, cleans - 0.1, t)),
    seen: ride(t, s),
    run: mix(-0.72, 0.3, s2(lin(cleans - 0.1, s.r('1.38') + 0.6, t)) * 0.75 + 0.25 * lin(cleans - 0.1, s.r('1.38') + 0.6, t)),
    banner: moscowBanner((c) => {
      const [first] = spoken(s.T, 'Moscow', undefined, s.a - 0.3, { 0: 'MOSCOW,' });
      words(c, t, [first, { w: '1959', t: s.w('nineteen'), e: 0 }], 0, 62, { size: 200, align: 'center', color: P.g1 });
    }, t),
    ...options,
  });
}
/** 1.52: she rolls in, stops, the light finds her */
function theProof(ctx, t, s, options) {
  const proof = s.T.G('proof', undefined, s.r('1.52') - 0.3);
  const u = q4(lin(s.r('1.52') + 0.1, proof - 0.35, t));
  const x = mix(1125, 1330, u);
  laundry(ctx, t, { x, way: x - 1125, proof: s2(lin(proof - 0.2, proof + 0.4, t)), near: lin(s.r('1.52'), s.r('1.53'), t), ...options });
}
function alongTheHomes(ctx, t, s, options) {
  const [rolls, twenty, end] = [s.r('1.53'), s.T.G('twenty', undefined, s.r('1.53')), s.r('1.54')];
  twentyHomes(ctx, t, { at: 0.02 + 1.6 * lin(rolls + 0.3, rolls + 1.6, t) + 9 * lin(rolls + 1.2, end + 0.5, t) ** 1.6, shown: s2(lin(twenty - 0.1, twenty + 0.3, t)), ...options });
}
/** 1.55, 1.56: one foot in the air, then the camera goes past the figure into the hall */
function atTheThreshold(ctx, t, s) {
  const [but, thousand, teach] = [s.r('1.56'), s.T.G('thousand', undefined, s.r('1.56')), s.T.G('teach', undefined, s.r('1.56'))];
  const into = q4(lin(but - 0.05, thousand - 0.35, t));
  const hall = [CHEST_DOOR[0] - 0, CHEST_DOOR[1] + 252, CHEST_DOOR[2] + 0, CHEST_DOOR[1] + 463];
  if (into < 1) flyInto(ctx, hall, into, (c) => outTheDoor(c, t, { out: s2(lin(s.r('1.55') + 0.1, but, t)), open: mix(0.35 + 0.1 * Math.sin(1.1 * t), 1, s2(lin(but - 0.25, but + 0.5, t))), hall: s2(lin(but - 0.3, but + 0.3, t)) }));
  const there = s2(lin(0.72, 1, into));
  if (there <= 0) return;
  ctx.save();
  ctx.globalAlpha *= there;
  teachingHall(ctx, t, { near: lin(but, s.r('1.57'), t), text: [lin(thousand - 0.25, thousand + 0.35, t), s2(lin(teach, teach + 0.4, t))] });
  ctx.restore();
}
