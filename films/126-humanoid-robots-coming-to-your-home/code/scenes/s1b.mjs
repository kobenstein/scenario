// Part 1b, 1.35 to 1.68: who is really inside? From the puppeteers of 1959 to the hands that teach the machine. The things in it are drawn in lib/s1b_parts.mjs and lib/ridge.mjs.
import { bk, clamp, form, glide, H, lin, mix, mixHex, openInto, P, q4, rgba, ring, s2, scaled, sh, spoken, W, words, xo } from '../../../../bausatz/index.mjs';
import { BOARD, hikingBoard, ridge, ridgeAt, ridgeMap, sign } from '../lib/ridge.mjs';
import { drape } from '../lib/home.mjs';
import { aTopOfTowels, atTheDoor, backstage, basket, BIG_MIRROR, catInTheTub, chamber, CHEST_DOOR, COLUMN, contract, CURTAIN, disc, DISC, dome, doormat, duck, DUCK_AT, duckInHand, FIRST_BASKET, FIRST_STACK, FLOOR52, flyInto, GLASS, harp, holdingHand, inTheMirror, inYourHand, ladderAt, laundry, LIT_TOWEL, madeOfGlass, minutes, mirrorRect, moscowBanner, notepad, onTheSlope, outTheDoor, PAD, PHONE, RAIL, rolledUp, rungs, SHEET, shirt, SHIRT, stoneAt, straightFingers, teachingHall, twentyHomes, underTheSofa, wheel, WINDOW, yourPhone } from '../lib/s1b_parts.mjs';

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
      const person = s.w('person');
      inTheMirror(ctx, t, { ...ride(t, s), ghost: s2(lin(person - 0.35, person + 0.35, t)) });
    },
    // the glass goes blind, and what comes out of the fog are the lines of a contract
    out: {
      k: 'fn', lead: 0.5, dur: 1.5, fn(ctx, u, before, after, t, s) {
        const fog = s2(lin(0, 0.32, u));
        const ghost = 1 - s2(lin(0, 0.2, u));
        if (u < 0.4) return flyInto(ctx, BIG_MIRROR, s2(lin(0.05, 0.4, u)), (c) => inTheMirror(c, t, { ...ride(t, s), ghost, fog, gold: 1 - fog, sheet: (q, r) => print(q, r, t, u) }));
        const back = s2(lin(0.4, 1, u));
        flyInto(ctx, SHEET, 1 - back, (c) => atTheDoor(c, t, { near: lin(s.r('1.40'), s.r('1.41'), t), held: s2(lin(0.62, 1, u)), paper: (q, r) => print(q, r, t, u) }));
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
        if (u < 0.5) flyInto(ctx, [560, 330, 1060, 612], 0.8 * s2(lin(0.02, 0.5, u)), (c) => theContract(c, t, s, { sheet: u < 0.06 }));
        const place = s2(lin(0.22, 0.6, u));
        const thumbNear = lin(s.r('1.41'), s.r('1.42'), t);
        ctx.save();
        ctx.globalAlpha *= place;
        flyInto(ctx, [660, 300, 1260, 640], 0.5 * (1 - s2(lin(0.22, 1, u))), (c) => inYourHand(c, t, { near: thumbNear, shown: false }));
        ctx.restore();
        const [there, tilt, edge] = [s2(lin(0.84, 1, u)), PHONE.tilt * e, mix(38, 16, e)];
        if (u > 0.35) { // your hand is there, first only a shimmer, always right behind the sheet
          ctx.save();
          ctx.globalAlpha *= s2(lin(0.35, 0.62, u));
          yourPhone(ctx, t, { near: thumbNear, dx: x - PHONE.x, dy: y - PHONE.y + 40 * (1 - s2(lin(0.35, 0.85, u))), size: mix(0.8, 1, e), turn: tilt - PHONE.tilt, ...ticked(t, s, '1.41') });
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha *= (1 - there) * lin(0, 0.06, u);
        ctx.translate(x, y + 5 * mix(Math.sin(1.1 * t), Math.sin(1.2 * t), e));
        ctx.rotate(tilt + 0.004 * Math.sin(0.9 * t) * (1 - e));
        if (e < 0.5) form(ctx, [[-w / 2 - 70, -h / 2 + 60], [w / 2 + 10, -h / 2 + 60], [w / 2 + 10, h / 2 + 110], [-w / 2 - 70, h / 2 + 110]], rgba('#1f2a70', 0.4 * (1 - 2 * e)));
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
        if (u >= 0.06) holdingHand(ctx, t, 1 - s2(lin(0.06, 0.36, u)));
      },
    },
  },
  // ── 1.41 · you ticked, you scrolled, you agreed ──
  {
    id: '1.41',
    draw(ctx, t, s) {
      inYourHand(ctx, t, { near: lin(s.a, s.b, t), ...ticked(t, s, '1.41') });
    },
    fast: (s) => [[s.w('scrolled') - 0.12, s.w('bottom') + 0.22]],
    // the phone turns round, and its dark back is his back
    out: {
      k: 'fn', lead: 0.45, dur: 1.05, fn(ctx, u, before, after, t, s) {
        const turn = s2(lin(0.02, 0.5, u));
        if (u < 0.5) {
          const near = lin(s.a, s.b, t);
          inYourHand(ctx, t, { near, shown: false });
          yourPhone(ctx, t, { near, ...ticked(t, s, '1.41'), wide: Math.cos(Math.PI * turn), size: 1 + 0.5 * turn });
        }
        // his back with its vents is already on the dark card that turns up
        const vents = [190, 80, 770, 406];
        if (u >= 0.5) return flyInto(ctx, vents, 1 - s2(lin(0.5, 1, u)), after);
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
        flyInto(ctx, vents, 1, after);
        ctx.restore();
      },
    },
  },
  // ── 1.42, 1.43 · nobody lied: straight fingers, and in them the stranger, in writing ──
  {
    id: '1.42',
    draw(ctx, t, s) { theStranger(ctx, t, s); },
    // the tape falls off, somebody is gone, and what lies on the floor is a striped mat
    out: {
      k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
        const fall = lin(0, 0.42, u);
        flyInto(ctx, [1060, 730, 1660, 1067], s2(lin(0.05, 0.6, u)), (c) => theStranger(c, t, s, { loose: fall * fall * 1.6 }));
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
      k: 'fn', lead: 0.5, dur: 1.05, fn(ctx, u, before, after, t, s) {
        const e = q4(lin(0.05, 0.75, u));
        const [x, top, foot] = ladderAt(t);
        const pillar = [proofX(t, s), FLOOR52 - 560, FLOOR52 - 40];
        const [px, y0, y1] = [mix(x, pillar[0], e), mix(top, pillar[1], e), mix(foot, pillar[2], e)];
        // the room opens out of the pillar to both sides, like a sliding door
        const [left, right] = [mix(px, -60, s2(lin(0.2, 0.72, u))), mix(px, W + 60, s2(lin(0.2, 0.72, u)))];
        if (u < 0.72) scaled(ctx, px - x, 0, 1, before);
        if (u > 0.2) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(left, 0, right - left, H);
          ctx.clip();
          theProof(ctx, t, s, { robot: s2(lin(0.55, 0.8, u)) });
          ctx.restore();
          for (const edge of [left, right]) form(ctx, [[edge - 16, -20], [edge + 16, -20], [edge + 16, H + 20], [edge - 16, H + 20]], '#d9b48e', sh(edge + 18, 0, edge - 4, 0, '#4a3a7a', 0.8), sh(edge - 18, 0, edge - 2, 0, '#fff2cc', 0.9));
        }
        const solid = s2(lin(0.2, 0.55, u));
        ctx.save();
        ctx.globalAlpha *= s2(lin(0, 0.15, u)) * (1 - s2(lin(0.68, 0.95, u)));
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
      k: 'fn', lead: 0.4, dur: 1.15, fn(ctx, u, before, after, t, s) {
        const down = s2(lin(0, 0.24, u));
        if (u < 0.24) return theProof(ctx, t, s, { down });
        // the camera goes sideways through the wall, only the basket stays in the picture
        const e = s2(lin(0.24, 1, u));
        const slide = (W + 90) * (1 - e);
        const near = s2(lin(0.24, 0.88, u));
        const [x1, y1, w1] = FIRST_BASKET();
        const [x, y, w] = [mix(1348, x1 + slide, near), mix(970, y1, near ** 3), mix(294, w1, near)];
        scaled(ctx, -(W + 90) * e, 0, 1, (c) => theProof(c, t, s, { down: 1, holds: false }));
        scaled(ctx, slide, 0, 1, (c) => alongTheHomes(c, t, s, { first: u >= 0.88 }));
        const post = (W + 45) - (W + 90) * e;
        form(ctx, [[post - 48, -20], [post + 48, -20], [post + 48, H + 20], [post - 48, H + 20]], '#d9b48e', sh(post + 50, 0, post - 10, 0, '#4a3a7a', 0.8), sh(post - 50, 0, post - 10, 0, '#fff2cc', 0.9));
        ctx.globalAlpha *= 1 - lin(0.88, 1, u);
        basket(ctx, x, y, w, { seed: 0, neat: lin(0.05, 0.75, rolled(t, s)) });
      },
    },
  },
  // ── 1.53 · twenty homes in a row ──
  {
    id: '1.53',
    draw(ctx, t, s) { alongTheHomes(ctx, t, s); },
    // into the first stack: its layers are the layers of a wall
    out: {
      k: 'fn', lead: 0.65, dur: 1.7, fn(ctx, u, before, after, t, s) {
        const stack = FIRST_STACK();
        const pile = [15 + 126 * 3 + 9, 8 + 104 * 6 + 10, 15 + 126 * 4 - 9, 8 + 104 * 7 - 10];
        if (u < 0.45) flyInto(ctx, stack, s2(lin(0, 0.45, u)), before);
        const there = s2(lin(0.26, 0.45, u));
        if (there <= 0) return;
        ctx.save();
        ctx.globalAlpha *= there;
        flyInto(ctx, pile, 1 - s2(lin(0.26, 1, u)), (c) => theWall(c, t, s, 1, { built: 0.34 + 0.66 * lin(0.42, 1, u) }));
        form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#d9c3cf', 0.42 * (1 - s2(lin(0.55, 0.95, u))))); // a haze that clears: the piles rush by without flicker
        ctx.restore();
      },
    },
  },
  // ── 1.54 · 480 minutes, one of them amber ──
  {
    id: '1.54',
    draw(ctx, t, s) { theWall(ctx, t, s, 1); },
    // the one towel is the gap of a door in her chest
    out: {
      k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
        const [x0, y0, x1, y1] = LIT_TOWEL;
        const mid = 0.64;
        const [d0, e0, d1, e1] = CHEST_DOOR;
        const rect = (a, b, e) => a.map((v, i) => mix(v, b[i], e));
        const e = s2(lin(0, 0.62, u));
        const light = rect([x0, y0, x1, y1], [d0, e0, d1, e1], e);
        if (u < mid) flyInto(ctx, [x0 - 420, y0 - 240, x1 + 420, y1 + 240], s2(lin(0, mid, u)) * 0.7, (c) => theWall(c, t, s, 1 - lin(0, 0.22, u)));
        const there = s2(lin(0.3, 0.62, u));
        ctx.save();
        ctx.globalAlpha *= there;
        after(ctx);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha *= lin(0, 0.12, u) * (1 - s2(lin(0.62, 0.92, u)));
        form(ctx, [[light[0], light[1]], [light[2], light[1]], [light[2], light[3] + 32 * e], [light[0], light[3] + 32 * e]], P.amber, sh(light[0], 0, light[2], 0, P.g0, 0.9));
        ctx.restore();
      },
    },
  },
  // ── 1.55, 1.56 · half out of the door, and behind it more than a thousand ──
  {
    id: '1.55',
    draw(ctx, t, s) { atTheThreshold(ctx, t, s); },
    // the rows of the hall become the lines of a page
    out: {
      k: 'fn', lead: 0.5, dur: 1.3, fn(ctx, u, before, after, t, s) {
        if (u < 0.6) before(ctx);
        const there = s2(lin(0.28, 0.5, u));
        if (there > 0) {
          ctx.save();
          ctx.globalAlpha *= there;
          thePad(ctx, t, s, { fingers: lin(0.72, 1, u) });
          ctx.restore();
        }
        const e = s2(lin(0.12, 0.72, u));
        const seen = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.72, 0.95, u)));
        const [cos, sin] = [Math.cos(PAD.tilt), Math.sin(PAD.tilt)];
        PAD.lines.forEach((y, i) => {
          const row = 330 + 700 * (i / 12) ** 1.7;
          const end = (x) => [mix(960 + x * 1.2, PAD.x + x * cos - y * sin, e), mix(row, PAD.y + x * sin + y * cos, e)];
          ctx.strokeStyle = mixHex(P.g0, '#7f9ad0', e);
          ctx.lineWidth = mix(7, 3, e);
          ctx.save();
          ctx.globalAlpha *= seen;
          ctx.beginPath();
          ctx.moveTo(...end(-850));
          ctx.lineTo(...end(850));
          ctx.stroke();
          ctx.restore();
        });
      },
    },
  },
  // ── 1.57 · one word, under a folded corner ──
  {
    id: '1.57',
    draw(ctx, t, s) { thePad(ctx, t, s); },
    out: openInto([1130, 660, 520]),
  },
  // ── 1.59, 1.60 · the curve is a real mountain, then the whole land tips ──
  {
    id: '1.59',
    pre: 0.98,
    screen: BOARD,
    draw(ctx, t, s) { theRidge(ctx, t, s); },
    // a stone comes loose at the summit, rolls all the way down and vanishes under your sofa
    out: {
      k: 'fn', lead: 0.55, dur: 1.35, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const down = s2(lin(0.3, 0.8, u));
        const roll = xiSoft(lin(0, 0.52, u));
        const x = mix(1640, 330, roll);
        const { y } = ridgeAt(x, { tilt: 1 });
        const r = 34 * lin(0, 0.1, u);
        if (down < 1) {
          ctx.save();
          ctx.translate(0, -H * down);
          theRidge(ctx, t, s, { over: down > 0 ? null : (c) => rolling(c, x, y - r + 4, r, -x / r) });
          ctx.restore();
        }
        if (down <= 0) return;
        const v = lin(0.52, 1, u);
        ctx.save();
        ctx.translate(0, ABOVE * (1 - down));
        const cam = ridgeCam(t, s);
        const seen = [960 + (x - cam.x - 960) * cam.z, 540 + (y - r + 4 - 540) * cam.z]; // where it lies in the picture of the ridge
        const on = s2(lin(0, 0.45, v)); // from the crest onto the rug, there it bounces and goes behind the disc
        theVacuum(ctx, t, { ...s, a: s.r('1.61'), b: s.r('1.62') }, { stone: [mix(seen[0], 860, xo(v)), mix(seen[1] - H * down - ABOVE * (1 - down), 640, on) - 70 * Math.abs(Math.sin(8 * v)) * (1 - v) * on, mix(r, 38, on), -x / r + 9 * v] });
        ctx.restore();
      },
    },
  },
  // ── 1.61 · a stone rolls down into the valley, there lies your rug: the vacuum under your sofa has nobody in it ──
  {
    id: '1.61',
    draw(ctx, t, s) { theVacuum(ctx, t, s); },
    // the camera climbs, the flat disc comes along and grows into the column
    out: {
      k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const next = { ...s, a: s.r('1.62'), b: s.r('1.63') };
        const e = s2(lin(0, 0.86, u));
        ctx.save();
        ctx.translate(0, -H * (1 - e));
        theHelper(ctx, t, next, { machine: 0, sign: null });
        ctx.restore();
        ctx.save();
        ctx.translate(0, ABOVE * e);
        theVacuum(ctx, t, s, { machine: false, glow: 1 - s2(lin(0, 0.3, u)) });
        ctx.restore();
        const grow = q4(lin(0.1, 0.8, u));
        const body = { x: mix(DISC.x, COLUMN.x, e), y: mix(DISC.y, COLUMN.bottom, e), w: mix(DISC.w, COLUMN.w, grow), h: mix(DISC.h, COLUMN.bottom - COLUMN.top, grow) };
        const there = s2(lin(0.74, 0.96, u));
        ctx.save();
        ctx.globalAlpha *= 1 - there;
        disc(ctx, body, { open: lid(t, s), eye: 0.35 });
        ctx.restore();
        if (there > 0) { ctx.save(); ctx.globalAlpha *= there; after(ctx); ctx.restore(); }
      },
    },
  },
  // ── 1.62 · higher up: the one that folds the laundry, now and then a person leans in ──
  {
    id: '1.62',
    draw(ctx, t, s) { theHelper(ctx, t, s); },
    // the shirt becomes the shower curtain
    out: {
      k: 'fn', lead: 0.75, dur: 1.55, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const grow = q4(lin(0, 0.45, u));
        const away = q4(lin(0.36, 0.98, u));
        if (u < 0.44) theHelper(ctx, t, s, { shirtThere: u < 0.12 });
        else bathroomTop(ctx, t, { ...s, a: s.r('1.63'), b: s.r('1.64') }, { curtain: 0 });
        const w = SHIRT.w * 0.92;
        const from = [SHIRT.x - w / 2, SHIRT.x + w / 2, SHIRT.y - 10, SHIRT.y + 1.4 * SHIRT.w];
        const [x0, x1, y0, y1] = from.map((v, i) => mix(v, [-60, RAIL[1], -60, 1160][i], grow));
        const colours = ['#9a86b4', '#f3ead8', '#fffdf2'].map((colour, i) => mixHex(colour, CURTAIN[i], s2(lin(0.12, 0.6, u))));
        ctx.save();
        ctx.globalAlpha *= s2(lin(0, 0.12, u));
        drape(ctx, mix(x0, RAIL[0], away), x1, mix(y0, -40, away), y1, { closed: 1, folds: 6, t, light: 'evening', cloth: colours, sway: 14 * Math.sin(Math.PI * u) });
        ctx.restore();
        ctx.save();
        ctx.globalAlpha *= lin(0, 0.1, u) * (1 - s2(lin(0.12, 0.24, u)));
        shirt(ctx, SHIRT.x, SHIRT.y, SHIRT.w * (1 + 2.2 * grow), { sway: 30 * grow });
        ctx.restore();
      },
    },
  },
  // ── 1.63 · at the top: the giant before everything a bathroom has, a person steers ──
  {
    id: '1.63',
    draw(ctx, t, s) { bathroomTop(ctx, t, s); },
    // the curtain runs across the picture and opens on the tub
    out: {
      k: 'fn', lead: 0.75, dur: 1.55, fn(ctx, u, before, after) {
        const shut = q4(lin(0, 0.44, u));
        const open = q4(lin(0.32, 0.96, u));
        if (u < 0.41) before(ctx);
        else after(ctx);
        if (u <= 0 || u >= 1) return;
        drape(ctx, mix(RAIL[0], -60, shut) - 140 * open, mix(RAIL[1], -80, open), -40, 1150, { closed: 1, folds: 6, t: 0, light: 'evening', cloth: CURTAIN, sway: 22 * Math.sin(Math.PI * u) });
      },
    },
  },
  // ── 1.64 · a cat sleeps in the tub: for that the machine has no answer ──
  {
    id: '1.64',
    draw(ctx, t, s) { theCat(ctx, t, s); },
    // the hand fishes the duck out of the tub, the camera goes back until the whole giant stands there
    out: {
      k: 'fn', lead: 1, dur: 1.18, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const grab = s2(lin(0, 0.36, u));
        const back = s2(lin(0.34, 1, u));
        const small = duckInHand(t);
        const big = [DUCK_AT[0], DUCK_AT[1] + 4 * Math.sin(1.4 * t) - 160 * s2(lin(0.3, 0.6, u)), DUCK_AT[2]];
        const [x, y, w] = big.map((v, i) => mix(v, small[i], back));
        const there = s2(lin(0.36, 0.5, u));
        if (there < 1) theCat(ctx, t, s, { grab, withDuck: false, hover: 1 });
        if (there > 0) {
          ctx.save();
          ctx.globalAlpha *= there;
          ctx.translate(x, y);
          ctx.scale(w / small[2], w / small[2]);
          ctx.translate(-small[0], -small[1]);
          theHarp(ctx, t, s, { duckThere: false });
          ctx.restore();
        }
        duck(ctx, x, y, w, { turn: mix(0.04 * Math.sin(1.4 * t), 0.09 * Math.sin(2.2 * t), back) });
      },
    },
  },
  // ── 1.65 · against the last light: a duck, a bathtub, and out of one thread become a hundred ──
  {
    id: '1.65',
    draw(ctx, t, s) { theHarp(ctx, t, s); },
  },
  // ── 1.66 · on one single thread sits a person, all the others run into the floor ──
  {
    id: '1.66',
    draw(ctx, t, s) { theHarp(ctx, t, s); },
    // the camera sinks after them, down there they end in hands
    out: {
      k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const down = s2(u);
        const [sink, lower] = [(H + 700) * down, H * (1 - lin(0.3, 1, down))];
        theHarp(ctx, t, s, { sink, only: 1, dive: false });
        ctx.save();
        ctx.translate(0, lower);
        theWheel(ctx, t, s, { sunk: [sink, lower, u] });
        ctx.restore();
      },
    },
  },
  // ── 1.67, 1.68 · a robot arm folds a shirt, behind it a wheel of human hands. All go out but two ──
  {
    id: '1.67',
    draw(ctx, t, s) { theWheel(ctx, t, s); },
  },
];
/** 1.41: what your thumb has done on the screen by now */
function ticked(t, s, row) {
  const [checked, scrolled, bottom, agreed] = ['checked', 'scrolled', 'bottom', 'agreed'].map((word) => s.T.G(word, undefined, s.r(row) - 0.3));
  const press = (at) => Math.sin(Math.PI * lin(at - 0.16, at + 0.2, t));
  return {
    scroll: q4(lin(scrolled - 0.12, bottom + 0.22, t)), tick: xo(lin(checked + 0.12, checked + 0.45, t)), agreed: s2(lin(agreed, agreed + 0.2, t)),
    press: press(checked + 0.12) + press(agreed) + 0.8 * press(scrolled),
  };
}
/** 1.42, 1.43 */
function theStranger(ctx, t, s, options) {
  const [nobody, stranger, writing] = [s.w('nobody'), s.r('1.43'), s.T.G('writing', undefined, s.r('1.43'))];
  const u = lin(stranger, writing + 0.6, t);
  straightFingers(ctx, t, { open: s2(lin(nobody - 0.12, nobody + 0.5, t)), wound: 0.6 * u + 0.4 * s2(u), near: lin(s.a, s.e('1.43'), t), ...options });
}
/** edge = px, so far has the mat rolled out */
function shoes(ctx, t, s, edge = null) {
  const [first, plumber, sitter, came, face, name, one, next] = [s.r('1.44'), s.r('1.45'), s.r('1.46'), s.r('1.47'), s.T.G('face', undefined, s.r('1.47')), s.T.G('name', undefined, s.r('1.47')), s.r('1.48'), s.r('1.49')];
  const sentence = s.T.G('sentence', undefined, one);
  const cam = glide(t, [
    [first - 0.5, [284, 728, 2.38]],
    [came - 0.15, [290, 726, 2.46]],
    [face + 0.15, [216, 985, 0.91]],
    [name + 0.5, [226, 980, 0.92]],
    [sentence - 0.2, [1700, 800, 1.42]],
    [next - 0.05, [1760, 800, 1.46]],
    [next + 1.15, [2330, 800, 1.13]],
    [s.r('1.50'), [2360, 800, 1.13]],
  ]);
  doormat(ctx, t, {
    cam, edge, shoes: [lin(first + 0.35, first + 0.95, t), lin(first + 0.95, first + 1.55, t)],
    tools: [lin(plumber - 0.08, plumber + 0.4, t), lin(sitter - 0.08, sitter + 0.4, t)], there: lin(came - 0.1, came + 0.4, t), tag: bk(lin(sentence - 0.25, sentence + 0.35, t), 1.4) * (1 - s2(lin(next + 0.1, next + 0.6, t))),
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
function theContract(ctx, t, s, options) {
  const quote = s.T.G('straight', undefined, s.r('1.40') - 0.3);
  const at = ['A', 'person', 'is', 'controlling', 'it'].map((word) => s.T.G(word, undefined, quote + 0.3));
  atTheDoor(ctx, t, {
    near: lin(s.r('1.40'), s.r('1.41'), t), look: s2(lin(quote - 0.2, quote + 0.6, t)),
    paper: (c, r) => contract(c, r, { said: at.map((said) => s2(lin(said - 0.12, said + 0.26, t))) }), ...options,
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
      const x = -700 + 3300 * lin(0.28, 0.72, u);
      if (u < 0.65) flyInto(ctx, from, s2(lin(0, 0.5, u)), (c) => before(c, t, s, u));
      if (u > 0.35) { // the light on the glass wipes the other side into the picture
        ctx.save();
        if (u < 0.65) {
          ctx.beginPath();
          for (const [px, py] of [[-60, -60], [x + 210, -60], [x - 150, H + 60], [-60, H + 60]]) ctx.lineTo(px, py);
          ctx.clip();
        }
        flyInto(ctx, to, 1 - s2(lin(0.5, 1, u)), b);
        ctx.restore();
      }
      const flash = Math.max(0, 1 - Math.abs(u - 0.5) / 0.22);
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
    dark: 0.72 * bright * s2(lin(maidWord - 0.35, maidWord + 0.4, t)), spot: Math.max(0.01, bright) * s2(lin(maidWord + 0.35, cleans - 0.1, t)),
    seen: ride(t, s),
    run: mix(-0.72, 0.3, s2(lin(cleans - 0.1, s.r('1.38') + 0.6, t)) * 0.75 + 0.25 * lin(cleans - 0.1, s.r('1.38') + 0.6, t)),
    banner: moscowBanner((c) => {
      const [first] = spoken(s.T, 'Moscow', undefined, s.a - 0.3, { 0: 'MOSCOW,' });
      words(c, t, [first, { w: '1959', t: s.w('nineteen') - 0.05 }], 0, 62, { size: 200, align: 'center', color: P.g1 });
    }, t),
    ...options,
  });
}
/** 1.52: she rolls in, stops, the light finds her */
const proofX = (t, s) => mix(1125, 1330, s2(lin(s.r('1.52') - 0.1, s.T.G('proof', undefined, s.r('1.52') - 0.3) + 0.15, t)));
function theProof(ctx, t, s, options) {
  const proof = s.T.G('proof', undefined, s.r('1.52') - 0.3);
  const x = proofX(t, s);
  laundry(ctx, t, { x, way: x - 1125, proof: s2(lin(proof - 0.2, proof + 0.4, t)), near: lin(s.r('1.52'), s.r('1.53'), t), ...options });
}
/** 1.53: at which of the twenty homes the robot is */
const rolled = (t, s) => 0.02 + 1.6 * lin(s.r('1.53') + 0.3, s.r('1.53') + 1.6, t) + 9 * lin(s.r('1.53') + 1.2, s.r('1.54') + 0.5, t) ** 1.6;
function alongTheHomes(ctx, t, s, options) {
  const twenty = s.T.G('twenty', undefined, s.r('1.53'));
  twentyHomes(ctx, t, { at: rolled(t, s), shown: s2(lin(twenty - 0.1, twenty + 0.3, t)), ...options });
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
/** 1.54. said 1..0 = the label goes again */
function theWall(ctx, t, s, said, options) {
  const word = (w) => s.T.G(w, undefined, s.r('1.54') + 0.3);
  const [count, one, minute, eight] = [word('person'), word('one'), word('minute'), word('eight')];
  scaled(ctx, 960, 540, 1 + 0.07 * lin(s.r('1.54'), s.r('1.55'), t), (c) => {
    c.translate(-960, -540);
    minutes(c, t, { sharp: 3, lit: s2(lin(count - 0.15, count + 0.35, t)), label: [said * lin(one - 0.2, minute + 0.15, t), s2(lin(eight - 0.12, eight + 0.25, t))], walk: 90 * s2(lin(s.r('1.54') + 0.7, s.r('1.54') + 2.2, t)), sweep: lin(eight - 0.2, eight + 0.9, t) * 2.2 - 1, ...options });
  });
}
/** 1.57. The corner stays down until „word“ */
function thePad(ctx, t, s, options) {
  const [word, that] = ['word', 'that'].map((said) => s.T.G(said, undefined, s.r('1.57')));
  notepad(ctx, t, { near: lin(s.r('1.57'), s.r('1.58'), t), open: 0.03 * Math.sin(2 * t) * (1 - lin(word - 0.8, word - 0.6, t)) + s2(lin(word - 0.75, that + 0.35, t)) * 0.97, ...options });
}
const ridgeCam = (t, s) => ({ x: mix(-60, 30, lin(s.r('1.59') - 1, s.r('1.61'), t)), z: 1.03 });
/** 1.59, 1.60: away from the board, there is the same ridge in the evening light. On „other way around“ it tips over */
function theRidge(ctx, t, s, options) {
  const said = (row, word) => s.T.G(word, undefined, s.r(row) - 0.2);
  const [more, people, other, around] = [said('1.59', 'more'), said('1.59', 'people'), said('1.60', 'other'), said('1.60', 'around')];
  const away = lin(more - 0.75, more + 0.45, t);
  const tip = s2(lin(other - 0.35, around + 0.45, t));
  ridge(ctx, t, {
    tilt: mix(-1, 1, tip) + 0.05 * Math.sin(Math.PI * lin(around + 0.45, around + 0.95, t)),
    labels: { can: lin(said('1.59', 'robot') + 0.05, said('1.59', 'robot') + 0.55, t), people: lin(people - 0.45, people + 0.1, t) },
    cam: ridgeCam(t, s), ...options,
  });
  if (away < 1) hikingBoard(ctx, t, { away, map: (c) => c.drawImage(ridgeMap(), 0, 0, W, H) });
}
/** So high is the picture of 1.61 with the back of the sofa that stands out above the frame, px */
const ABOVE = H + 440;
/** 1.61. When the lid opens, how far it is open */
const opens = (s) => s.T.G('sofa', undefined, s.r('1.61')) + 0.35;
const lid = (t, s) => lin(opens(s), opens(s) + 0.5, t) * (1 - s2(lin(s.r('1.62') - 0.95, s.r('1.62') - 0.5, t)));
/** 1.61. The lid opens on „job“, nobody is in there */
function theVacuum(ctx, t, s, options) {
  const [job, nobody] = [s.T.G('job', undefined, s.r('1.61')), s.T.G('nobody', undefined, s.r('1.61'))];
  const from = opens(s);
  underTheSofa(ctx, t, { open: lid(t, s), since: t - from - 0.2, hums: 1 - lin(from - 0.2, from, t), near: lin(s.r('1.61'), s.r('1.62'), t), ...options });
  sign(ctx, 1440, 1010, '0 PEOPLE', { size: 76, share: lin(job - 0.05, job + 0.5, t), high: 190, turn: -0.02 + 0.02 * Math.sin(1.3 * (t - nobody)) });
}
/** 1.62. On „now“ the light goes on, on „then“ off, on „person“ somebody leans in again */
function theHelper(ctx, t, s, options) {
  const word = (w) => s.T.G(w, undefined, s.r('1.62') + 0.2);
  const [now, then, person, end] = [word('now'), word('then'), word('person'), s.r('1.63')];
  const somebody = s2(lin(now - 0.35, now + 0.15, t)) * (1 - s2(lin(then + 0.05, then + 0.3, t))) + s2(lin(person - 0.15, person + 0.3, t)) * (1 - s2(lin(end - 0.55, end - 0.1, t)));
  onTheSlope(ctx, t, { somebody, near: lin(s.r('1.62'), end, t), sign: (c) => sign(c, 520, 1140, 'NOW AND THEN', { size: 62, share: lin(now - 0.1, now + 0.45, t), high: 320, turn: 0.015 }), ...options });
}
/** 1.63 */
function bathroomTop(ctx, t, s, options) {
  const word = (w) => s.T.G(w, undefined, s.r('1.63'));
  const [whatever, there, person] = [word('whatever'), word('there'), word('person')];
  aTopOfTowels(ctx, t, {
    lit: s2(lin(s.r('1.63') - 0.1, s.r('1.63') + 0.5, t)) * (0.7 + 0.3 * s2(lin(person - 0.2, person + 0.3, t))), look: s2(lin(whatever - 0.1, there + 0.2, t)), near: lin(s.r('1.63'), s.r('1.64'), t),
    sign: (c) => sign(c, 420, 1140, 'A PERSON STEERS', { size: 58, share: lin(person - 0.3, person + 0.25, t), high: 320, turn: -0.012 }), ...options,
  });
}
/** 1.64. The three points run, on „answers“ they go out one after the other */
function theCat(ctx, t, s, options) {
  const word = (w) => s.T.G(w, undefined, s.r('1.64'));
  const [bath, answers] = [word('bathtub'), word('answers')];
  catInTheTub(ctx, t, { hover: xo(lin(bath + 0.1, bath + 0.9, t)), dots: 1 - s2(lin(answers - 0.1, answers + 0.4, t)), near: lin(s.r('1.64'), s.r('1.65'), t), ear: Math.max(0, Math.sin(9 * (t - bath))) * (1 - lin(bath + 0.5, bath + 0.7, t)) * lin(bath - 0.2, bath, t), ...options });
}
const xiSoft = (u) => u ** 1.7;
/** The stone that rolls */
const rolling = (c, x, y, r, turn) => form(c, stoneAt(x, y, r, turn), '#8a5a82', sh(x - r, y - r, x, y, '#ffcf96', 0.9), sh(x + r, y + r, x, y, '#2c1a55', 0.8));
/** 1.65, 1.66 */
function theHarp(ctx, t, s, options) {
  const word = (row, w) => s.T.G(w, undefined, s.r(row) - 0.2);
  const [bigger, more, one] = [word('1.65', 'bigger'), word('1.65', 'more'), word('1.66', 'one')];
  harp(ctx, t, {
    reach: s2(lin(bigger + 0.12, bigger + 0.52, t)), lift: bk(lin(bigger + 0.5, bigger + 1.22, t), 1.05), harp: xo(lin(more - 0.1, more + 1.1, t)),
    only: s2(lin(s.r('1.66') - 0.1, one + 0.2, t)), pluck: 2 + 7 * Math.exp(-2.5 * Math.max(0, t - more - 0.3)), ...options,
  });
}
/** 1.67, 1.68 */
function theWheel(ctx, t, s, options) {
  const word = (row, w) => s.T.G(w, undefined, s.r(row));
  const [folds, human, whose, last] = [word('1.67', 'folds'), word('1.67', 'human'), word('1.68', 'whose'), word('1.68', 'hands')];
  const wave = (from, to, ring) => s2(lin(from + 0.05 * ring, to + 0.05 * ring, t));
  wheel(ctx, t, {
    grown: lin(s.r('1.67') - 0.15, folds + 1.2, t), fold: s2(lin(folds, folds + 1.25, t)),
    beat: (ring) => wave(folds + 0.1, folds + 1, ring) - wave(human - 0.35, human + 0.15, ring) + wave(human + 0.5, human + 1.3, ring),
    out: lin(whose - 0.35, last + 0.7, t), two: lin(whose - 0.05, last + 0.95, t), ...options,
  });
}
