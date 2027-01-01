// Part 1b, 1.35 to 1.68: who is really inside? From the puppeteers of 1959 to the hands that teach the machine. The things in it are drawn in lib/s1b_parts.mjs and lib/ridge.mjs.
import { bk, clamp, form, glide, H, lin, mix, mixHex, openInto, P, q4, rgba, ring, s2, scaled, sh, spoken, W, words, xo } from '../../../../bausatz/index.mjs';
import { BOARD, hikingBoard, ridge, ridgeAt, ridgeMap, sign } from '../lib/ridge.mjs';
import { drape } from '../lib/home.mjs';
import { aTopOfTowels, atTheDoor, backstage, backstagePush, basket, BIG_MIRROR, catInTheTub, chamber, CHEST_DOOR, COLUMN, contract, CURTAIN, darkAround, DISC, disc, dome, doormat, FIRST_BASKET, FIRST_STACK, flight, flyInto, glow, harp, holdingHand, inTheMirror, inYourHand, ladderAt, laterSide, laundry, LAUNDRY_PUSH, LIT_TOWEL, minutes, mirror, mirrorAt, mirrorRect, moscowBanner, notepad, onTheSlope, outTheDoor, outToTheStreet, PHONE, PHONE_PUSH, PHONE_SEEN, RAIL, rolledUp, SHEET, shirtNow, shirtSpreads, sinkToTheFloor, stoneAt, straightFingers, swept, swingTo, teachingHall, turnedPage, twentyHomes, underTheSofa, unzipped, wheel, WINDOW, yearsGoBy, yourPhone } from '../lib/s1b_parts.mjs';

export default (T) => [
  // ── 1.35 · behind every show robot hides somebody ──
  {
    id: '1.35',
    draw(ctx, t, s) {
      const itch = s.w('robots') - 0.25;
      const scratch = bk(lin(itch - 0.1, itch + 0.42, t) ** 1.7, 1.1) * (1 - s2(lin(itch + 1.5, itch + 2, t))); // a hand has weight: it sets off gently and is at the head as early as before
      const twitch = bk(lin(itch + 0.16, itch + 0.6, t), 1.5) * (1 - s2(lin(itch + 1.66, itch + 2.2, t))) + 0.05 * Math.sin(17 * (t - 0.13)) * (lin(itch + 0.6, itch + 0.7, t) - lin(itch + 1.5, itch + 1.6, t));
      backstage(ctx, t, { scratch, twitch, near: lin(s.a, s.b, t) });
    },
    // the golden collar of the last robot unfolds: its triangles become the dome
    out: {
      k: 'fn', lead: 0.85, dur: 1.35, fn(ctx, u, before, after, t, s) {
        if (u >= 1) return after(ctx);
        before(ctx);
        const z = backstagePush(lin(s.a, s.b, t));
        moscow(ctx, t, { ...s, a: s.r('1.36'), w: (word, nth) => s.T.G(word, nth, s.r('1.36') - 0.3) }, { open: Math.max(u, 0.001), from: [960 + 630 * z, 780 - 404 * z], rise: 1 - (1 - lin(0.35, 1, u)) ** 3 });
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
      inTheMirror(ctx, t, { ...ride(t, s), near: toTheGlass(t, s), ghost: s2(lin(person - 0.35, person + 0.35, t)) });
    },
    // the glass goes blind, and what comes out of the fog are the lines of a contract
    out: {
      k: 'fn', lead: 0.5, dur: 1.5, fn(ctx, u, before, after, t, s) {
        const fog = s2(lin(0, 0.32, u));
        const ghost = 1 - s2(lin(0, 0.2, u));
        if (u < 0.4) return flyInto(ctx, mirrorAt(toTheGlass(t, s)), s2(lin(0.05, 0.4, u)), (c) => inTheMirror(c, t, { ...ride(t, s), near: toTheGlass(t, s), ghost, fog, gold: 1 - fog, sheet: (q, r) => print(q, r, t, u) }));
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
        const e = q4(lin(0.05, 0.68, u));
        const rect = SHEET;
        const thumbNear = lin(s.r('1.41'), s.r('1.42'), t);
        const grown = 1 + PHONE_PUSH * thumbNear; // as in yourPhone(): in the end the sheet lies exactly on the phone
        const [w, h] = [mix(rect[2] - rect[0], PHONE_SEEN.w * grown, e), mix(rect[3] - rect[1], PHONE_SEEN.h * grown, e)];
        const [x, y] = [mix((rect[0] + rect[2]) / 2, PHONE.x, e), mix((rect[1] + rect[3]) / 2, PHONE.y, e)];
        // the camera comes over your shoulder: the old place goes out to the left, your hall follows. The sheet leaves it at u = .06, at exactly the same spot
        const loose = u >= 0.06;
        if (!loose) return theContract(ctx, t, s);
        const hall = [[660, 300, 1260, 640], 0.2 * (1 - s2(lin(0.1, 1, u)))];
        const [left, , size] = flight(...hall);
        swingTo(ctx, s2(lin(0.08, 0.58, u)), 34 * s2(lin(0.06, 0.32, u)),
          (q) => flyInto(q, [560, 330, 1060, 612], 0.45 * s2(lin(0.06, 0.6, u)), (c) => theContract(c, t, s, { sheet: false, shadow: 1 - s2(lin(0.06, 0.36, u)) })), // the shadow stays on the wall and fades
          (q) => flyInto(q, ...hall, (c) => inYourHand(c, t, { near: thumbNear, shown: false })), left - 80 * size);
        // your open hand comes up behind the sheet. When the sheet is as big as the phone it is the phone, the fingers close round its edges and the new text comes up
        const [closed, there, tilt] = [s2(lin(0.63, 0.9, u)), s2(lin(0.68, 0.84, u)), PHONE.tilt * e];
        const [side, top] = [mix(38, PHONE_SEEN.side * grown, e), mix(38, PHONE_SEEN.top * grown, e)]; // the frame of the sheet becomes the rim of the phone
        const come = 1 - (1 - lin(0.24, 0.6, u)) ** 3; // not before you have left the picture at the door
        if (come > 0) yourPhone(ctx, t, { near: thumbNear, dx: x - PHONE.x - 130 * (1 - come), dy: y - PHONE.y + 1000 * (1 - come), size: mix(0.8, 1, e), turn: tilt - PHONE.tilt, empty: come < 1, closed, blank: 1 - there, ...ticked(t, s, '1.41') });
        if (e >= 1) return;
        const lean = 0.004 * Math.sin(0.9 * t) * (1 - e); // it swings about the corner of the picture, as in atTheDoor()
        const [cx, cy] = [(rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2];
        const now = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]; // drawn in the coordinates it has at the door, so that its grain stays the same when it leaves
        const put = () => {
          ctx.translate(x - y * lean + PHONE_SEEN.dx * grown * e, y + x * lean + PHONE_SEEN.dy * grown * e + 5 * mix(Math.sin(1.1 * t), Math.sin(1.2 * t), e));
          ctx.rotate(PHONE_SEEN.tilt * e + lean);
          ctx.translate(-cx, -cy);
        };
        ctx.save();
        put();
        const rim = rgba(mixHex('#1f1a50', '#35418e', lin(0.34, 0.56, u)), 1 - s2(lin(0.6, 0.675, u))); // in the end it is the rim of the phone that lies under it
        form(ctx, (c) => c.roundRect(now[0] - side, now[1] - top, w + 2 * side, h + 2 * top, mix(2, PHONE_SEEN.corner, e)), rim);
        ctx.beginPath();
        ctx.roundRect(now[0], now[1], w, h, mix(0, PHONE_SEEN.glass, e));
        ctx.clip();
        const white = s2(lin(0.36, 0.56, u));
        if (white < 1) { // under the white screen nothing is left of it, or it would shine through at the end
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(w / (rect[2] - rect[0]), h / (rect[3] - rect[1]));
          ctx.translate(-cx, -cy);
          contract(ctx, rect, { said: quoted(t, s) });
          ctx.restore();
        }
        form(ctx, [[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h], [cx - w, cy + h]], rgba('#fffdf2', white));
        ctx.restore();
        if (e < 0.2) { // the wooden frame it still has at the door
          ctx.save();
          put();
          ctx.globalAlpha *= 1 - s2(lin(0.02, 0.2, e));
          mirror(ctx, now, null, { gold: 0, wide: side / w, hollow: true });
          ctx.restore();
        }
        holdingHand(ctx, t, 1 - s2(lin(0.06, 0.36, u)));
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
        const wide = Math.cos(Math.PI * turn);
        const near = lin(s.a, s.b, t);
        if (u < 0.5) inYourHand(ctx, t, { near, shown: false });
        if (wide > 0) yourPhone(ctx, t, { near, ...ticked(t, s, '1.41'), wide, size: 1 + 0.5 * turn });
        // his back with its vents is already on the dark card that turns up
        const vents = [190, 80, 770, 406];
        if (u >= 0.5) return flyInto(ctx, vents, 1 - s2(lin(0.5, 1, u)), after);
        if (wide >= 0) return;
        // on edge you see neither page nor hand. What turns up after that is exactly the back of the phone, and it grows until it is all there is
        const size = s2(lin(0.3, 0.5, u));
        const k = (1 + 0.5 * turn) * (1 + PHONE_PUSH * near);
        const [w, h] = [mix((PHONE_SEEN.w + 2 * PHONE_SEEN.side) * k, W + 60, size), mix((PHONE_SEEN.h + 2 * PHONE_SEEN.top) * k, H + 60, size)];
        ctx.save();
        ctx.translate(mix(PHONE.x + PHONE_SEEN.dx * k, 960, size), mix(PHONE.y + 5 * Math.sin(1.2 * t) + PHONE_SEEN.dy * k, 540, size));
        ctx.rotate(PHONE_SEEN.tilt * (1 - size));
        ctx.scale(mix(-wide, 1, size), 1); // still turning towards you
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, PHONE_SEEN.corner * k * (1 - size));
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
      k: 'fn', lead: 0.42, dur: 1.19, fn(ctx, u, before, after, t, s) {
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
        const [, floor, k] = matCam(t, s);
        form(ctx, [[edge - 40, -20], [edge + 90, -20], [edge + 90, floor - 66 * k], [edge - 40, floor - 74.5 * k]], '#1b3a9a', sh(edge - 44, 0, edge + 30, 0, '#ffe2a0', 0.95), sh(edge + 100, 0, edge + 20, 0, '#0c1a55', 0.8));
        rolledUp(ctx, edge + 6, floor - 43.3 * k, floor + 76.5 * k, 64.7 * k * (1 - 0.5 * e));
      },
    },
  },
  // ── 1.44 to 1.49 · one mat, one walk of the camera along it ──
  {
    id: '1.44',
    draw(ctx, t, s) { shoes(ctx, t, s); },
    // the light of the next year comes from the left and is the edge between now and later: same mat, same socks
    out: {
      k: 'fn', lead: 0.4, dur: 1, fn(ctx, u, before, after, t, s) {
        const [[at]] = yearsOf(t, s).bands;
        before(ctx);
        ctx.save();
        laterSide(ctx, at);
        after(ctx);
        ctx.restore();
      },
    },
  },
  // ── 1.50, 1.51 · a few years go over the mat, then the software rises up to his eyes ──
  {
    id: '1.50',
    draw(ctx, t, s) { fewYears(ctx, t, s); },
    // the ladder shoots up and opens like a zip, and between its two halves stands a slim robot
    out: {
      k: 'fn', lead: 0.45, dur: 1.05, fn(ctx, u, before, after, t, s) {
        const [x, top, , wide] = ladderAt(t, himAt(matCam(t, s)));
        const gap = 1360 * s2(lin(0.2, 1, u));
        if (gap <= 0) {
          before(ctx);
          return unzipped(ctx, x, { wide, from: top, y0: mix(top, -60, s2(lin(0, 0.2, u))), y1: top + 4 });
        }
        fewYears(ctx, t, s, { down: 0, climb: 9, slide: 900 });
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - gap, -20, 2 * gap, H + 40);
        ctx.clip();
        scaled(ctx, (x - proofX(t, s)) * (1 - s2(u)), 0, 1, (c) => theProof(c, t, s));
        const deep = Math.min(110, 0.45 * gap); // the halves cast a shadow into the room behind them
        for (const side of [-1, 1]) form(ctx, [[x + side * gap, -20], [x + side * (gap - deep), -20], [x + side * (gap - deep), H + 20], [x + side * gap, H + 20]], null, sh(x + side * gap, 0, x + side * (gap - deep), 0, '#26326e', 0.5));
        ctx.restore();
        unzipped(ctx, x, { gap, wide, from: top, y0: -60, y1: H + 60, teeth: 1 - s2(lin(0.45, 0.95, u)) });
      },
    },
  },
  // ── 1.52 · one robot looks like proof ──
  {
    id: '1.52',
    draw(ctx, t, s) { theProof(ctx, t, s); },
    // she sets her basket down, and beside it stand nineteen more
    out: {
      k: 'fn', lead: 0.36, dur: 1.11, fn(ctx, u, before, after, t, s) {
        const down = s2(lin(0, 0.24, u));
        if (u < 0.24) return theProof(ctx, t, s, { down });
        // the camera goes sideways through the wall, the robot and its basket come along into the street
        const e = s2(lin(0.24, 1, u));
        const slide = (W + 90) * (1 - e);
        const near = s2(lin(0.24, 0.94, u));
        const [x1, y1, w1] = FIRST_BASKET();
        const zoom = 1 + LAUNDRY_PUSH * lin(s.r('1.52'), s.r('1.53'), t); // so close is the laundry by now
        scaled(ctx, -(W + 90) * e, 0, 1, (c) => theProof(c, t, s, { robot: false }));
        scaled(ctx, slide, 0, 1, (c) => alongTheHomes(c, t, s, { first: false, robot: false }));
        const post = (W + 45) - (W + 90) * e;
        form(ctx, [[post - 48, -20], [post + 48, -20], [post + 48, H + 20], [post - 48, H + 20]], '#d9b48e', sh(post + 50, 0, post - 10, 0, '#4a3a7a', 0.8), sh(post - 50, 0, post - 10, 0, '#fff2cc', 0.9));
        const x0 = proofX(t, s);
        outToTheStreet(ctx, t, near, { x: 960 + (x0 - 960) * zoom, way: x0 - 1125, proof: 1, down: 1 }, rolled(t, s), [0, slide * (1 - near)]);
        const rise = s2(lin(0.4, 1, near)); // it slides over the floor of the laundry until the door post has passed, only then up to its place on the pavement
        const [bx, by, bw] = [mix(960 + (x0 - 960) * zoom, x1, near), mix(540 + (928.6 - 540) * zoom, y1, rise), mix(280 * zoom, w1, near)];
        const m = bw / 0.92; // px per metre there, the low sun of the street gives the basket its shadow
        form(ctx, [[bx - 0.3 * m, by - 3], [bx + 0.3 * m, by - 3], [bx + 0.1 * m, by + 0.35 * m], [bx - 0.55 * m, by + 0.35 * m]], rgba('#3a3474', 0.3 * near));
        basket(ctx, bx, by - 12 * Math.sin(Math.PI * near), bw, { seed: 0, neat: lin(0.05, 0.75, rolled(t, s)) });
      },
    },
  },
  // ── 1.53 · twenty homes in a row ──
  {
    id: '1.53',
    draw(ctx, t, s) { alongTheHomes(ctx, t, s); },
    // up to the first stack: a shelf full of such stacks rolls in front of it, and from there the camera goes back
    out: {
      k: 'fn', lead: 0.65, dur: 1.7, fn(ctx, u, before, after, t, s) {
        const rolls = s2(lin(0.14, 0.5, u));
        const z = streetCam(t, s);
        const stack = FIRST_STACK().map((v, i) => (i % 2 ? 470 : 1180) * (1 - z) + z * v); // where the camera of the street sees it
        if (rolls < 1) flyInto(ctx, stack, 0.42 * s2(lin(0, 0.54, u)), before);
        if (rolls <= 0) return;
        const there = [[155, 470, 755, 807.5], 1 - s2(lin(0.3, 1, u))]; // three stacks wide: closer up its boards would flash by
        const [x, , k] = flight(...there);
        const off = (W + 290) * (1 - rolls);
        const post = x + 137 * k + off; // the board at its left end
        ctx.save();
        if (rolls < 1) {
          form(ctx, [[post - 170, 0], [post + 4, 0], [post + 4, H], [post - 170, H]], null, sh(post + 4, 0, post - 170, 0, '#2a1650', 0.6));
          ctx.beginPath();
          ctx.rect(post, 0, W + 400, H);
          ctx.clip();
          ctx.translate(off, 0);
        }
        flyInto(ctx, ...there, (c) => theWall(c, t, s, 1, { built: 0.53 + 0.47 * lin(0.42, 1, u) }));
        ctx.restore();
      },
    },
  },
  // ── 1.54 · 480 minutes, one of them amber ──
  {
    id: '1.54',
    draw(ctx, t, s) { theWall(ctx, t, s, 1); },
    // everything goes dark but the one towel, it grows: it is the gap of the door in the robot's chest
    out: {
      k: 'fn', lead: 0.5, dur: 1.3, fn(ctx, u, before, after, t, s) {
        const [ox, oy, z] = wallCam(t, s);
        const [x0, y0, x1, y1] = LIT_TOWEL;
        const towel = [ox + z * (x0 - 16), oy + z * (y0 - 8), ox + z * (x1 + 16), oy + z * (y1 + 3)];
        const e = s2(lin(0.02, 0.56, u));
        const [cx, cy, wide] = doorCam(t, s);
        const light = towel.map((v, i) => mix(v, CHEST_DOOR[i] * wide + (i % 2 ? cy : cx), e)); // in the end exactly the opening
        const [mx, my] = [(light[0] + light[2]) / 2, (light[1] + light[3]) / 2];
        if (u < 0.52) {
          const near = mix(1, 2.4, e); // the camera goes to it
          scaled(ctx, mx - near * (towel[0] + towel[2]) / 2, my - near * (towel[1] + towel[3]) / 2, near, (c) => theWall(c, t, s, 1 - lin(0, 0.2, u), { towel: 1 - s2(lin(0.06, 0.24, u)) }));
          form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#0d0c33', s2(lin(0.12, 0.5, u))));
        } else atTheThreshold(ctx, t, s, { only: 'place' });
        const reach = mix(330, 2300, s2(lin(0.52, 1, u)) ** 1.6);
        if (u >= 0.52) darkAround(ctx, 930, 490, reach, 1 - s2(lin(0.86, 1, u)));
        const glare = s2(lin(0, 0.14, u)) * (1 - s2(lin(0.56, 0.8, u)));
        if (glare > 0) {
          glow(ctx, mx, my, mix(300, 760, e), 0.5 * glare);
          form(ctx, (c) => c.roundRect(light[0], light[1], light[2] - light[0], light[3] - light[1], mix(14, 0, e)), rgba(mixHex(P.amber, '#ffd98c', e), glare), sh(light[2], 0, light[0], 0, P.g0, 0.7 * glare));
        }
        if (u >= 0.52) atTheThreshold(ctx, t, s, { only: 'leaver' }); // the light is behind him: nobody ever shines through
      },
    },
  },
  // ── 1.55, 1.56 · half out of the door, and behind it more than a thousand ──
  {
    id: '1.55',
    draw(ctx, t, s) { atTheThreshold(ctx, t, s); },
    // the hall was the top page of a notepad: it is turned over, and there are the notes
    out: {
      k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
        const turn = s2(lin(0, 0.96, u));
        scaled(ctx, 960 * (1 - mix(1.22, 1, s2(u))), 700 * (1 - mix(1.22, 1, s2(u))), mix(1.22, 1, s2(u)), (c) => thePad(c, t, s, { fingers: lin(0.66, 1, u) }));
        turnedPage(ctx, before, turn);
      },
    },
  },
  // ── 1.57 · one word, under a folded corner ──
  {
    id: '1.57',
    draw(ctx, t, s) { thePad(ctx, t, s); },
    out: { ...openInto([1130, 660, 520]), dur: 0.765 }, // it ends between two pictures of the clip, not in the moment in which the clip changes its own
  },
  // ── 1.59, 1.60 · the curve is a real mountain, then the whole land tips ──
  {
    id: '1.59',
    pre: 0.98,
    screen: BOARD,
    draw(ctx, t, s) { theRidge(ctx, t, s); },
    // a stone comes loose at the summit, rolls all the way down and vanishes under your sofa
    out: {
      k: 'fn', lead: 0.42, dur: 1.22, fn(ctx, u, before, after, t, s) {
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
    // the camera climbs, the flat disc comes along and grows into a sleeve. Up there it is lifted off, and in it stands the robot
    out: {
      k: 'fn', lead: 0.55, dur: 1.45, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const next = { ...s, a: s.r('1.62'), b: s.r('1.63') };
        const e = s2(lin(0, 0.64, u));
        ctx.save();
        ctx.translate(0, -H * (1 - e));
        theHelper(ctx, t, next, { machine: e >= 1, sign: null });
        ctx.restore();
        if (e < 1) {
          ctx.save();
          ctx.translate(0, ABOVE * e);
          theVacuum(ctx, t, s, { machine: false, glow: 1 - s2(lin(0, 0.24, u)) });
          ctx.restore();
        }
        const grow = q4(lin(0.06, 0.62, u));
        const off = s2(lin(0.66, 1, u)) ** 1.3;
        disc(ctx, { x: mix(DISC.x, COLUMN.x, e), y: mix(DISC.y, COLUMN.bottom, e) - (COLUMN.bottom + 90) * off, w: mix(DISC.w, COLUMN.w, grow), h: mix(DISC.h, COLUMN.bottom - COLUMN.top, grow) }, { open: lid(t, s), eye: 0.35, inside: swept(t - opens(s) - 0.2) });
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
        const grow = s2(lin(0.1, 0.48, u));
        const away = q4(lin(0.34, 0.98, u));
        if (u < 0.44) theHelper(ctx, t, s, { shirtThere: u < 0.1 });
        else bathroomTop(ctx, t, { ...s, a: s.r('1.63'), b: s.r('1.64') }, { curtain: 0 });
        const held = shirtNow(t, lin(s.r('1.62'), s.r('1.63'), t), shaken(t, s));
        const from = [held.x - 0.76 * held.w, held.x + 0.76 * held.w, held.y - 0.1 * held.w, held.y + 1.5 * held.w];
        const [x0, x1, y0, y1] = from.map((v, i) => mix(v, [-60, RAIL[1], -60, 1160][i], grow));
        const colours = ['#9a86b4', '#f3ead8', '#fffdf2'].map((colour, i) => mixHex(colour, CURTAIN[i], s2(lin(0.12, 0.6, u))));
        const sheet = [mix(x0, RAIL[0], away), x1, mix(y0, -40, away), y1];
        const hang = (c) => drape(c, ...sheet, { closed: 1, folds: 6, t, light: 'evening', cloth: colours, sway: 14 * Math.sin(Math.PI * u) });
        const spread = s2(lin(0.08, 0.3, u));
        if (spread >= 1) return hang(ctx);
        ctx.save();
        ctx.globalAlpha *= s2(lin(0, 0.1, u)); // the same shirt at the same place, only its hands go behind it
        shirtSpreads(ctx, spread, held, sheet, hang);
        ctx.restore();
      },
    },
  },
  // ── 1.63 · at the top: the giant before everything a bathroom has, a person steers ──
  {
    id: '1.63',
    draw(ctx, t, s) { bathroomTop(ctx, t, s); },
    // the curtain runs once across the picture: before it the mountain, behind it already the tub
    out: {
      k: 'fn', lead: 0.75, dur: 1.3, fn(ctx, u, before, after) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const tail = s2(lin(0.24, 1, u));
        const [x0, x1] = [mix(RAIL[0], -900, s2(lin(0, 0.74, u))), mix(RAIL[1], -190, tail)];
        const middle = (x0 + x1) / 2;
        const side = (from, to, push, draw) => {
          if (to - from < 1) return;
          ctx.save();
          ctx.beginPath();
          ctx.rect(from, 0, to - from, H);
          ctx.clip();
          ctx.translate(push, 0);
          draw(ctx);
          ctx.restore();
        };
        side(0, middle, -110 * s2(lin(0, 0.7, u)), before);
        side(Math.max(0, middle), W, 170 * (1 - tail), after);
        ctx.save();
        ctx.transform(1, 0, 0.075 * Math.sin(Math.PI * lin(0.04, 0.9, u)), 1, 0, 0); // the hem lags behind the rail
        drape(ctx, x0, x1, -40, 1150, { closed: 1, folds: 6, t: 0, light: 'evening', cloth: CURTAIN, sway: 22 * Math.sin(Math.PI * u) });
        ctx.restore();
      },
    },
  },
  // ── 1.64 · a cat sleeps in the tub: for that the machine has no answer ──
  {
    id: '1.64',
    draw(ctx, t, s) { theCat(ctx, t, s); },
    // the hand fishes the duck out of the tub, the camera sinks from above down to the floor and goes back until the whole giant stands there
    out: {
      k: 'fn', lead: 1.1, dur: 1.45, fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const grab = s2(lin(0, 0.24, u));
        const e = s2(lin(0.21, 1, u));
        if (e <= 0) return theCat(ctx, t, s, { grab, hover: 1 });
        const near = lin(s.r('1.64'), s.r('1.65'), t);
        sinkToTheFloor(ctx, t, { e, near, figures: (c, seen) => theHarp(c, t, s, { seen }) });
        theCat(ctx, t, s, { grab: 1, hover: 1, away: lin(0.2, 0.56, u) ** 1.8, e });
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
        theHarp(ctx, t, s, { sink, only: 1, dive: false }); // the threads under the floor go on in the wheel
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
    scroll: q4(lin(scrolled - 0.12, bottom + 0.22, t)), tick: xo(lin(checked + 0.46, checked + 0.8, t)), agreed: s2(lin(agreed, agreed + 0.2, t)),
    press: press(checked + 0.46) + press(agreed) + 0.8 * press(scrolled),
  };
}
/** 1.42, 1.43. He is all there on „in your home“, so that he stands for a moment before the camera goes on */
function theStranger(ctx, t, s, options) {
  const [nobody, from, done] = [s.w('nobody'), s.r('1.43') - 0.1, s.T.G('home', undefined, s.r('1.43')) + 0.5];
  const [u, runs] = [lin(from, done, t), lin(from - 0.2, done + 0.1, t)];
  straightFingers(ctx, t, {
    open: s2(lin(nobody - 0.12, nobody + 0.5, t)), tied: s2(lin(from - 0.25, from + 0.06, t)), wound: 0.6 * u + 0.4 * s2(u),
    run: 0.5 * (runs + s2(runs)), since: t - done - 0.1, near: lin(s.a, s.e('1.43'), t), ...options,
  });
}
/** 1.50, 1.51: the years, the software, and he goes home */
function fewYears(ctx, t, s, options) {
  const clever = s.r('1.51');
  const [gets, better, person, goes, home] = ['gets', 'better', 'person', 'goes', 'home'].map((word) => s.T.G(word, undefined, clever));
  yearsGoBy(ctx, t, {
    cam: matCam(t, s), ...yearsOf(t, s), sun: s2(lin(clever + 0.4, better, t)),
    level: glide(t, [[clever, 0], [gets, 0.24], [better + 0.5, 1]]), think: lin(better + 0.2, better + 0.6, t),
    door: s2(lin(better + 0.3, person + 0.15, t)), down: s2(lin(person - 0.15, goes + 0.1, t)), jacket: s2(lin(person - 0.25, goes - 0.05, t)),
    climb: t < goes - 0.05 ? null : 2.3 * (Math.min(t, home + 0.09) - goes + 0.05), slide: 620 * Math.max(0, t - home - 0.09) ** 2, ...options,
  });
}
/** The camera over the mat, 1.44 to 1.51: along the shoes, on to the socks, and in the end up along him. [which spot of the mat is in the middle, y of the floor, px per unit] */
function matCam(t, s) {
  const [first, came, one, next, few] = ['1.44', '1.47', '1.48', '1.49', '1.50'].map((row) => s.r(row));
  const [face, name, sentence] = [s.T.G('face', undefined, came), s.T.G('name', undefined, came), s.T.G('sentence', undefined, one)];
  const [clever, better] = [s.r('1.51'), s.T.G('better', undefined, s.r('1.51'))];
  return glide(t, [
    [first - 0.5, [262, 728, 2.28]],
    [came - 0.15, [262, 726, 2.4]],
    [face + 0.02, [172, 1700, 1.5]], // up to the two, so near that their faces and their names can be read
    [name + 0.3, [180, 1706, 1.52]], // and back early enough that the striped mat does not rush past
    [sentence, [1690, 800, 1.4]],
    [next - 0.05, [1775, 800, 1.5]],
    [next + 1.15, [2370, 800, 1.13]],
    [few, [2650, 800, 1.13]],
    [few + 0.9, [2800, 803, 1.12]],
    [clever + 0.1, [2850, 815, 1.09]],
    [better + 0.35, [2600, 1556, 0.62]],
    [s.r('1.52') + 0.8, [2590, 1590, 0.635]],
  ]);
}
const himAt = ([mx, floor, k]) => [960 + (2860 - mx) * k, floor - 4 * k, 2350 * k];
/** 1.50: four years, each one a band of light. Behind it the socks have more patches and the plant is taller. Closer together the bands would flash more than three times a second */
function yearsOf(t, s) {
  const start = s.r('1.50') - 0.4;
  const year = (i) => lin(start + 0.54 * i, start + 0.54 * i + 1.1, t);
  const stays = s2(lin(start + 2.05, start + 3.05, t)); // the last light stays
  const bands = [0, 1, 2].map((i) => [mix(-700, W + 1030, year(i)), 520]);
  bands.push([mix(-700, 1240, s2(year(3))), mix(520, 3200, stays)]);
  const passed = [0, 1, 2, 3].map((i) => lin(0.42, 0.8, year(i)));
  return { bands, mended: passed.reduce((sum, on, i) => sum + [3, 4, 6, 7][i] * on, 0), grown: passed.reduce((sum, on, i) => sum + [0.05, 0.13, 0.3, 0.52][i] * s2(on), 0) };
}
/** 1.44 to 1.49. edge = px, so far has the mat rolled out */
function shoes(ctx, t, s, edge = null) {
  const [first, plumber, sitter, came, one] = ['1.44', '1.45', '1.46', '1.47', '1.48'].map((row) => s.r(row));
  const sentence = s.T.G('sentence', undefined, one);
  const [face, name] = ['face', 'name'].map((word) => s.T.G(word, undefined, came));
  const swings = lin(sentence, sentence + 0.7, t); // the label on its string goes a little too far and back
  const cam = matCam(t, s);
  doormat(ctx, t, {
    cam, edge, shoes: [lin(first + 0.34, first + 0.94, t), lin(first + 0.95, first + 1.55, t)],
    tools: [lin(plumber - 0.08, plumber + 0.4, t), lin(sitter - 0.08, sitter + 0.4, t)], there: lin(came - 0.1, came + 0.4, t), looks: s2(lin(face - 0.3, face + 0.08, t)), called: [lin(name - 0.08, name + 0.3, t), lin(name + 0.08, name + 0.46, t)], tag: s2(lin(sentence - 0.38, sentence + 0.08, t)) + 0.11 * (1 - swings) * Math.sin(2 * Math.PI * swings),
  });
}

/** The lines of the contract come out of the fog. It covers the rect, however wide that is */
function print(ctx, [x0, y0, x1, y1], t, u) {
  const [w, h] = [SHEET[2] - SHEET[0], SHEET[3] - SHEET[1]];
  const k = Math.max((x1 - x0) / w, (y1 - y0) / h);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.08, 0.3, u));
  ctx.translate((x0 + x1) / 2, (y0 + y1) / 2);
  ctx.scale(k, k);
  contract(ctx, [-w / 2, -h / 2, w / 2, h / 2], { lines: lin(0.04, 0.5, u), title: lin(0.3, 0.7, u), said: [0, 0, 0, 0, 0] });
  ctx.restore();
}
/** Which of the five words of the quotation are lit by now, 0..1 each */
function quoted(t, s) {
  const quote = s.T.G('straight', undefined, s.r('1.40') - 0.3);
  return ['A', 'person', 'is', 'controlling', 'it'].map((word) => s.T.G(word, undefined, quote + 0.3)).map((said) => s2(lin(said - 0.12, said + 0.26, t)));
}
function theContract(ctx, t, s, options) {
  const [humanoid, francisco, contracts, quote] = ['humanoid', 'francisco', 'contract', 'straight'].map((word) => s.T.G(word, undefined, s.r('1.40') - 0.3));
  atTheDoor(ctx, t, {
    near: lin(s.r('1.40'), s.r('1.41'), t), look: s2(lin(quote - 0.2, quote + 0.6, t)),
    steps: lin(francisco - 0.2, contracts + 0.75, t), sheen: lin(humanoid + 0.7, quote - 0.2, t),
    paper: (c, r) => contract(c, r, { said: quoted(t, s) }), ...options,
  });
}

/** Where the machine is behind the glass, from 1.36 to 1.39 one ride there and back */
function ride(t, s) {
  const from = s.T.G('cleans', undefined, s.r('1.37') - 0.3);
  const [u, way] = [Math.sin(0.62 * (t - from) - 0.75), clamp(4 * Math.cos(0.62 * (t - from) - 0.75), -1, 1)];
  return { u: 0.62 * u, way };
}
/** 1.39: the camera comes closer to the glass, 0..1 */
const toTheGlass = (t, s) => { const from = s.r('1.39') + 0.55; const u = Math.max(0, t - from) / (s.r('1.40') + 0.2 - from); return Math.min(1, u < 0.2 ? 2.5 * u * u : u - 0.1); };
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
      words(c, t, [first, { w: '1959', t: s.w('nineteen') - 0.05 }], 0, 50, { size: 192, align: 'center', color: P.g1 });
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
  const z = streetCam(t, s);
  scaled(ctx, 1180 * (1 - z), 470 * (1 - z), z, (c) => twentyHomes(c, t, { at: rolled(t, s), shown: s2(lin(twenty - 0.1, twenty + 0.3, t)), ...options }));
}
/** The camera follows it slowly down the street, as soon as it has arrived there */
const streetCam = (t, s) => { const u = Math.max(0, t - s.r('1.53') - 0.8) / (s.r('1.54') + 0.6 - s.r('1.53') - 0.8); return 1 + 0.09 * Math.min(1, u < 0.2 ? 2.5 * u * u : u - 0.1); };
/** A slow step back before he goes: [x, y, size] */
const doorCam = (t, s) => { const wide = 1 + 0.07 * (1 - s2(lin(s.r('1.55') - 0.4, s.r('1.56'), t))); return [930 * (1 - wide), 500 * (1 - wide), wide]; };
/** 1.55, 1.56: one foot in the air, then the camera goes past the figure into the hall. The hall is far away: it hardly grows while the door frame rushes by */
function atTheThreshold(ctx, t, s, { only = null } = {}) {
  const [so, but, thousand, teach] = [s.r('1.55'), s.r('1.56'), s.T.G('thousand', undefined, s.r('1.56')), s.T.G('teach', undefined, s.r('1.56'))];
  const out = s.T.G('out', undefined, so);
  const into = s2(lin(but - 0.12, thousand - 0.75, t));
  const hall = (c) => {
    const far = mix(0.8, 1, s2(lin(0, 0.55, into)));
    scaled(c, 810 * (1 - far), 340 * (1 - far), far, (q) => teachingHall(q, t, { near: lin(but, s.r('1.57'), t), text: [lin(thousand - 0.25, thousand + 0.35, t), s2(lin(teach, teach + 0.4, t))] }));
  };
  if (into >= 1) return hall(ctx);
  const [cx, cy, wide] = doorCam(t, s);
  const [x, y, z] = flight([CHEST_DOOR[0] + 6, CHEST_DOOR[1] + 250, CHEST_DOOR[0] + 126, CHEST_DOOR[1] + 318], into);
  outTheDoor(ctx, t, {
    cam: [x + z * cx, y + z * cy, z * wide], only, inside: hall, shown: s2(lin(but - 0.5, but + 0.1, t)),
    come: lin(so + 0.18, so + 1.35, t), out: s2(lin(out - 0.35, but - 0.2, t)),
    open: mix(0.35 + 0.1 * Math.sin(1.1 * t), 1, s2(lin(but - 0.45, but + 0.3, t))),
  });
}
/** 1.54: the camera goes slowly up to the one towel: [x, y, size] */
const wallCam = (t, s) => { const z = 1 + 0.15 * s2(lin(s.r('1.54') - 0.6, s.r('1.55') + 0.4, t)); return [1000 * (1 - z), 620 * (1 - z), z]; };
/** said 1..0 = the label goes again */
function theWall(ctx, t, s, said, options) {
  const word = (w) => s.T.G(w, undefined, s.r('1.54') + 0.3);
  const [count, one, minute, eight] = [word('person'), word('one'), word('minute'), word('eight')];
  scaled(ctx, ...wallCam(t, s), (c) => minutes(c, t, {
    sharp: 3, lit: s2(lin(count - 0.1, count + 0.45, t)), night: s2(lin(count - 0.45, count + 0.35, t)),
    label: [said * lin(one - 0.2, minute + 0.15, t), s2(lin(eight - 0.12, eight + 0.25, t))], walk: 90 * s2(lin(s.r('1.54') + 0.7, s.r('1.54') + 2.2, t)),
    hours: Array.from({ length: 8 }, (_, row) => { const from = eight - 0.2 + 0.11 * row; return s2(lin(from, from + 0.12, t)) * (1 - 0.86 * s2(lin(from + 0.14, from + 0.6, t))); }), ...options,
  }));
}
/** 1.57. The corner stays down until „word“ */
function thePad(ctx, t, s, options) {
  const [word, that] = ['word', 'that'].map((said) => s.T.G(said, undefined, s.r('1.57')));
  notepad(ctx, t, { near: lin(s.r('1.57'), s.r('1.58'), t), open: 0.03 * Math.sin(2 * t) * (1 - lin(word - 0.8, word - 0.6, t)) + s2(lin(word - 0.75, that + 0.35, t)) * 0.97, ...options });
}
const ridgeCam = (t, s) => ({ x: mix(-60, 60, lin(s.r('1.59') - 1, s.r('1.61'), t)), z: 1.03 + 0.05 * s2(lin(s.r('1.59') + 1, s.r('1.61') + 1, t)) });
/** 1.59, 1.60: away from the board, there is the same ridge in the evening light. On „other way around“ it tips over */
function theRidge(ctx, t, s, options) {
  const said = (row, word) => s.T.G(word, undefined, s.r(row) - 0.2);
  const [more, people, other, around] = [said('1.59', 'more'), said('1.59', 'people'), said('1.60', 'other'), said('1.60', 'around')];
  const away = lin(more - 0.75, more + 0.45, t);
  const tip = s2(lin(other - 0.42, around + 0.2, t));
  ridge(ctx, t, {
    tilt: mix(-1, 1, tip) + 0.05 * Math.sin(Math.PI * lin(around + 0.2, around + 0.7, t)),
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
/** 1.61. The lid opens, nobody is in there, and on „there's nobody“ a sign says so */
function theVacuum(ctx, t, s, options) {
  const nobody = s.T.G('nobody', undefined, s.r('1.61'));
  const from = opens(s);
  underTheSofa(ctx, t, { open: lid(t, s), since: t - from - 0.2, hums: 1 - lin(from - 0.2, from, t), near: lin(s.r('1.61'), s.r('1.62'), t), ...options });
  sign(ctx, 1440, 1010, '0 PEOPLE', { size: 76, share: lin(nobody - 0.55, nobody, t), high: 190, turn: -0.02 + 0.02 * Math.sin(1.3 * (t - nobody)) });
}
/** 1.62. A man comes along the ridge, on „now“ he and the robot look at each other, on „person takes over“ he lays his hands on its hands and they go on together */
const shaken = (t, s) => lin(s.T.G('takes', undefined, s.r('1.62')) + 0.06, s.r('1.63') - 0.78, t);
function theHelper(ctx, t, s, options) {
  const row = s.r('1.62');
  const word = (w) => s.T.G(w, undefined, row + 0.2);
  const [now, then, person, takes, end] = [word('now'), word('then'), word('person'), word('takes'), s.r('1.63')];
  onTheSlope(ctx, t, {
    come: s2(lin(row - 0.1, now - 0.25, t)), glance: s2(lin(now - 0.3, now + 0.1, t)) * (1 - s2(lin(person - 0.3, person + 0.1, t))), takes: s2(lin(person - 0.3, takes, t)), shake: shaken(t, s),
    arms: s2(lin(row + 0.62, row + 1.25, t)), near: lin(row, end, t),
    sign: (c) => sign(c, 520, 1140, 'NOW AND THEN', { size: 62, share: lin(now - 0.1, now + 0.45, t), high: 320, turn: 0.015 }), ...options,
  });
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
  const [bath, runs, answers] = [word('bathtub'), word('runs'), word('answers')];
  // it reaches for the cat, shrinks back, tries again and stops
  const dare = glide(t, [[bath + 0.7, 0], [bath + 1.08, 1], [runs + 0.02, 0.86], [runs + 0.3, -0.35], [answers + 0.02, 0.5], [answers + 0.3, 0.1]]);
  catInTheTub(ctx, t, { hover: xo(lin(bath + 0.1, bath + 0.9, t)), dare, dots: 1 - s2(lin(answers - 0.1, answers + 0.4, t)), near: lin(s.r('1.64'), s.r('1.65'), t), ear: Math.max(0, Math.sin(9 * (t - bath))) * (1 - lin(bath + 0.5, bath + 0.7, t)) * lin(bath - 0.2, bath, t), ...options });
}
const xiSoft = (u) => u ** 1.7;
/** The stone that rolls */
const rolling = (c, x, y, r, turn) => form(c, stoneAt(x, y, r, turn), '#8a5a82', sh(x - r, y - r, x, y, '#ffcf96', 0.9), sh(x + r, y + r, x, y, '#2c1a55', 0.8));
/** 1.65, 1.66 */
function theHarp(ctx, t, s, options) {
  const word = (row, w) => s.T.G(w, undefined, s.r(row) - 0.2);
  const [bigger, more, one] = [word('1.65', 'bigger'), word('1.65', 'more'), word('1.66', 'one')];
  harp(ctx, t, {
    reach: s2(lin(bigger + 0.26, bigger + 0.68, t)), lift: bk(lin(bigger + 0.66, bigger + 1.32, t), 1.05), harp: lin(more - 0.06, more + 1.4, t),
    gone: t - bigger - 0.1, up: bk(lin(bigger + 0.48, bigger + 0.74, t), 1.4), // the duck falls back into the tub and the cat is awake
    only: s2(lin(s.r('1.66') - 0.1, one + 0.2, t)), ...options,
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
    out: lin(whose - 0.35, last + 0.7, t), two: lin(whose - 0.05, last + 1.05, t), push: lin(last + 0.6, s.e('1.68'), t), closer: lin(folds, whose, t) * (1 - s2(lin(whose - 0.05, last + 1.05, t))), ...options,
  });
}
