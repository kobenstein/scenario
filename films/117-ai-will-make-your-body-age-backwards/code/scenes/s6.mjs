// Station E, second part, 11:48 to 12:43, rows 6.01 to 6.15: a measure you can trust, twenty years against two, and the man who put nine tests to the test.
import { filmed } from '../lib/e_camera.mjs';
import { between, carry, change, faded, inAndOut, lineOf, on, shot, swept, through, way } from '../lib/e_kit.mjs';
import { doorLeaves, CHAIRS, chairX, GAP, levelAtCandle, manInDoor, NARROW, waitingRoom, walls, wallWords } from '../lib/e_wait.mjs';
import { hanging, hisDrop, HISTIP, KIT, kitOnMat, nineLetters, onTheBed, SCREEN, TIP } from '../lib/e_test.mjs';
import { labWall, LEFTBOX, promiseBox, STALL, stall, TILTED } from '../lib/e_lab.mjs';
import { FRAME, nineShadows } from '../lib/e_nine.mjs';
import { joins } from '../lib/joins.mjs';
import { body, fade } from '../lib/signs.mjs';
import { bk, clamp, halo, lin, mix, mixHex, morph, openInto, q4, s2, W, xo, zoomTo } from '../../../../bausatz/index.mjs';

// ── 6.01 · the same candle, sober ──
const levelShot = (ctx, t, s) => {
  const trust = s.w('trustworthy');
  const put = lin(s.a + 0.1, s.a + 0.75, t); // it is put to the band, rocks once, and its bubble comes to rest on the word
  const rest = Math.exp(-3.4 * Math.max(0, t - s.a - 0.7)) * Math.cos(7.5 * (t - s.a - 0.7));
  shot(ctx, on(1140, 540, 1 + 0.05 * lin(s.a, s.b + 0.7, t), 1140, 540), (c) => levelAtCandle(c, t, { come: xo(put), off: 0.085 * rest * put, bubble: t < s.a + 0.7 ? 1 : clamp(1.05 * rest, -1, 1) * (1 - 0.9 * s2(lin(trust, trust + 0.3, t))) }));
};
const BAND = { x: 1228, y: 740, long: 1000, high: 188 };
const SEATS = { x: 960, y: 648, long: CHAIRS * 92, high: 224 };
/** The band of the candle lies down and gets as long as the row of chairs */
const bandToChairs = between((ctx, u, before, after) => {
  change(ctx, u, before, after, 0.24, 0.72);
  const e = q4(lin(0, 0.86, u));
  const [long, high] = [mix(BAND.long, SEATS.long, e), mix(BAND.high, SEATS.high, e)];
  faded(ctx, inAndOut(u, 0.08, 0.76), (c) => {
    c.save();
    c.translate(mix(BAND.x, SEATS.x, e), mix(BAND.y, SEATS.y, e) - 60 * Math.sin(Math.PI * e));
    c.rotate((Math.PI / 2) * (1 - e));
    body(c, (q) => q.rect(-long / 2, -high / 2, long, high), '#4a3f86', fade(-long / 2, 0, long * 0.2, 0, '#d9a24a', 0.85));
    for (let i = 0; i <= CHAIRS; i++) lineOf(c, [[(i / CHAIRS - 0.5) * long, high / 2], [(i / CHAIRS - 0.5) * long, high / 2 - high * mix(0.4, 1, e)]], [[mix(5, 9, e), '#ffe2bc']]);
    c.restore();
  });
});

// ── 6.02 · twenty chairs, then two ──
const roomShot = (ctx, t, s) => {
  const [hold, proving, two, twenty] = [s.w('hold up'), s.w('proving'), s.w('two years'), s.w('twenty')];
  const start = proving + 0.35;
  const shut = lin(start, two + 0.1, t); // slow against the weight, then they roll, and stop dead on „two"
  const e = shut < 1 ? shut ** 1.9 : 1;
  const knock = t > two + 0.1 ? 7 * Math.exp(-9 * (t - two - 0.1)) * Math.sin(48 * (t - two - 0.1)) : 0;
  const s0 = mix(1, 1.4, s2(lin(start + 0.4, two + 0.1, t)));
  const cam = on(960, 890, s0, 960 + knock, mix(890, 1045, (s0 - 1) / 0.4));
  const half = mix(1040, NARROW, e);
  const first = Math.max(0, Math.ceil((960 - half - chairX(0)) / 92 - 0.6)); // whoever the walls have passed is gone
  shot(ctx, cam, (c) => waitingRoom(c, t, { seated: (i) => (shut >= 1 && Math.abs(i - 9.5) > 1 ? 1 - lin(two + 0.1, two + 0.25, t) : bk(lin(s.a + 0.15 + 0.03 * i, s.a + 0.45 + 0.03 * i, t))), calm: s2(lin(hold - 0.2, hold + 0.3, t)) * (0.8 + 0.2 * Math.sin(t * 2)), from: first, to: CHAIRS - 1 - first }));
  walls(ctx, through(cam, [960 - half, 0])[0], through(cam, [960 + half, 0])[0]);
  wallWords(ctx, bk(lin(two - 0.02, two + 0.3, t)), bk(lin(twenty - 0.08, twenty + 0.2, t)), q4(lin(twenty + 0.18, twenty + 0.46, t)));
};
/** What is left of the room shuts and is a door */
const gapToDoor = between((ctx, u, before, after) => {
  if (u > 0.5) return after(ctx);
  before(ctx);
  doorLeaves(ctx, 1 - q4(lin(0, 0.5, u)));
  faded(ctx, s2(lin(0, 0.2, u)), (c) => walls(c, ...GAP));
  return wallWords(ctx, 1, 1, 1);
});

// ── 6.03 · the critic ──
const doorShot = (ctx, t, s) => {
  const [stubborn, comes] = [s.w('stubborn'), s.w('comes')];
  shot(ctx, on(960, 560, 1 + 0.06 * lin(s.a + 0.6, s.b + 0.4, t), 960, 560), (c) => {
    manInDoor(c, t, { open: 0.06 * s2(lin(s.a + 0.35, s.a + 0.7, t)) + 0.94 * q4(lin(stubborn - 0.4, stubborn + 0.35, t)), come: s2(lin(comes - 0.35, comes + 0.95, t)) });
    walls(c, ...GAP);
    const words = 1 - s2(lin(s.a + 0.1, s.a + 0.5, t));
    wallWords(c, words, words, words > 0 ? 1 : 0);
  });
};

// ── 6.04, 6.05 · the wall of books ──
const BOOKAT = 690; // page x of the tilted book when both stand still: he stands exactly where he will stand at the stall
const booksShot = (ctx, t, s) => {
  const [career, not, science] = [s.w('career'), s.r('6.05'), s.w('science')];
  const stop = not + 0.2;
  const go = mix(-90, TILTED.x - BOOKAT, s2(lin(s.a - 0.6, stop, t)));
  const walk = go + mix(-330, BOOKAT - 260, xo(lin(s.a + 0.2, stop, t), 2)); // he comes after us, we walk along, and at the tilted book both stop
  labWall(ctx, t, { go, walk, amp: 1 - s2(lin(stop - 0.3, stop + 0.1, t)), strip: mix(-300, 2300, lin(s.a - 0.1, not + 0.4, t)), name: s2(lin(s.a + 0.9, s.a + 1.2, t)) * (1 - s2(lin(not - 0.1, not + 0.3, t))), reach: s2(lin(not + 0.05, not + 0.5, t)) * (1 - s2(lin(science + 0.6, science + 1, t))), right: xo(lin(science - 0.35, science + 0.15, t)) });
};
/** We turn from the door along the wall: one long pan, its light runs ahead */
const doorToBooks = between((ctx, u, before, after) => {
  const e = q4(u);
  ctx.save();
  ctx.translate(-W * e, 0);
  before(ctx);
  ctx.restore();
  ctx.save();
  ctx.translate(W * (1 - e), 0);
  ctx.beginPath();
  ctx.rect(0, -20, W + 40, 1120);
  ctx.clip();
  after(ctx);
  ctx.restore();
  const post = W * (1 - e);
  faded(ctx, inAndOut(u, 0.05, 0.9), (c) => body(c, [[post - 34, -20], [post + 20, -20], [post + 20, 1100], [post - 34, 1100]], '#8f6f9c', fade(post - 34, 0, post + 20, 0, '#ffe2c4', 0.85)));
  const x = mix(960, 1500, Math.sin(Math.PI * 0.5 * u)); // the light of the door
  faded(ctx, inAndOut(u, 0.2, 0.7) * 0.6, (c) => halo(c, x, 460, 760, '#ffe6bc', 0.8, { flat: 1.3, grain: 0.3 }));
});
/** Fifteen of the spines jump out of their rows and are boxes on the stall */
const booksToBoxes = between((ctx, u, before, after) => {
  change(ctx, u, before, after, 0.24, 0.72);
  for (let row = 0; row < 3; row++) for (let i = 2; i < 7; i++) {
    const e = q4(lin(0.03 * (i - 2) + 0.03 * row, 0.74 + 0.02 * i, u));
    const [bx, low] = [330 + i * 210 + 40 * row, [448, 680, 912][row]];
    const [x, y] = [STALL.x - STALL.w / 2 + 110 + i * 195, STALL.y + 180 + row * 184];
    const [cx, cy] = [mix(bx, x, e), mix(low, y, e) - 70 * Math.sin(Math.PI * e)];
    const [w, h] = [mix(44, 150, e), mix(186, 108, e)];
    const tone = mixHex(['#8f6fa6', '#c79a9a', '#e2a63f'][(i + row) % 3], '#e9a83c', Math.round(e * 8) / 8);
    faded(ctx, inAndOut(u, 0.08, 0.86) * (1 - s2(lin(0.5, 0.8, e))), (c) => body(c, [[cx - w / 2, cy], [cx - w / 2, cy - h], [cx + w / 2, cy - h], [cx + w / 2, cy]], tone, fade(cx + w / 2, cy - h, cx - w / 2, cy, '#ffe9bc', 0.7)));
    if (e > 0.5) faded(ctx, s2(lin(0.5, 0.8, e)) * (1 - s2(lin(0.86, 1, u))), (c) => promiseBox(c, cx, cy, w));
  }
});

// ── 6.06 · the stall ──
const stallShot = (ctx, t, s) => {
  const [selling, before, works] = [s.w('selling'), s.w('before'), s.w('works')];
  const down = 0.1 * s2(lin(selling, before, t)) + 0.9 * lin(before - 0.05, works - 0.05, t) ** 1.6;
  const knock = t > works - 0.05 ? 8 * Math.exp(-8 * (t - works + 0.05)) * Math.sin(42 * (t - works + 0.05)) : 0;
  shot(ctx, on(1100, 700, 1 + 0.05 * lin(s.a + 0.7, s.b + 0.4, t), 1100, 700 + knock), (c) => stall(c, t, { down, open: bk(lin(works, works + 0.4, t)), boxes: 1 }));
};
/** The box that stayed outside, from above it is the parcel on your mat */
const boxToKit = (ctx, u, before, after) => carry(ctx, u, before, after, {
  from: [LEFTBOX[0] + 17, LEFTBOX[1] - 82, 262], to: [KIT.x, KIT.y + KIT.h / 2, KIT.w + 12], fade: [0.62, 0.86], keep: 0, land: [0.2, 0.94], // both pictures keep the size of the parcel, so that there is only ever one
  draw: (c, x, y, w, share) => {
    const h = w * mix(0.72, KIT.h / (KIT.w + 12), s2(lin(0.35, 0.85, share)));
    const tone = mixHex('#e9a83c', '#efe2cc', Math.round(s2(lin(0.2, 0.7, share)) * 10) / 10);
    body(c, (q) => q.rect(x - w / 2, y - h / 2, w, h), tone, fade(x + w / 2, y - h / 2, x - w / 2, y + h / 2, '#fffaf0', 0.85));
  },
});

// ── 6.07, 6.08 · the kit and the verdict ──
const kitShot = (ctx, t, s) => {
  const [order, blunt, statistically, meaningless] = [s.w('order online'), s.w('blunt'), s.w('statistically'), s.w('meaningless')];
  const end = s.r('6.09');
  const folds = 1 - s2(lin(end - 0.66, end - 0.36, t)); // the words go before the lid leaves the box
  const lift = 0.05 * s2(lin(order, order + 0.4, t)) + 0.95 * q4(lin(blunt - 0.25, statistically - 0.1, t));
  const cam = on(KIT.x, 400, 1 + 0.045 * lin(s.a + 0.8, blunt, t) - 0.045 * s2(lin(blunt - 0.2, statistically, t)) + 0.04 * lin(statistically, end + 0.5, t), KIT.x, 400);
  shot(ctx, cam, (c) => kitOnMat(c, t, { lift, label: s2(lin(s.a + 0.62, s.a + 0.9, t)), hands: xo(lin(s.a + 0.5, s.a + 1.1, t)), off: s2(lin(end - 0.36, end - 0.2, t)), words: folds, verdict: 0.5 * s2(lin(statistically - 0.05, statistically + 0.35, t)) + 0.5 * s2(lin(meaningless - 0.05, meaningless + 0.3, t)), name: folds * s2(lin(meaningless + 0.2, meaningless + 0.5, t)), snout: xo(lin(statistically + 0.2, statistically + 1.3, t)) }));
};
const COVER = [[330, 690], [730, 690], [730, 850], [320, 850]]; // the part of the cover left of him
/** The lid folds over and is the cover of his bed */
const lidToBed = between((ctx, u, before, after) => {
  change(ctx, u, before, after, 0.12, 0.62);
  const e = q4(lin(0, 0.88, u));
  const lid = [[KIT.x - 540, KIT.y - KIT.h], [KIT.x + 540, KIT.y - KIT.h], [KIT.x + 540, KIT.y], [KIT.x - 540, KIT.y]];
  const now = morph(lid, COVER, e).map(([x, y], i) => [x + (i < 2 ? 60 : 0) * Math.sin(Math.PI * e), y - (i < 2 ? 130 : 20) * Math.sin(Math.PI * e)]);
  const tone = mixHex('#fbeed6', '#8a5a9c', Math.round(s2(lin(0.25, 0.75, u)) * 10) / 10);
  faded(ctx, inAndOut(u, 0.1, 0.84), (c) => body(c, now, tone, fade(now[1][0], now[1][1], now[3][0] + 200, now[3][1], '#ffe6cc', 0.75)));
});

// ── 6.09, 6.10 · his own blood, one take: from the edge of his bed right up to his fingertip ──
const NEARER = 2.5;
/** share 0..1 = how close the camera is to his hand */
const bedCam = (share, slow = 0) => zoomTo(on(HISTIP[0], 560, 1 + 0.05 * slow, HISTIP[0], 560), on(HISTIP[0], HISTIP[1], NEARER, ...TIP), share);
const REST = [754, 520, 50]; // where the one drop hangs before it is nine
/** The drop from its first bead to the middle of the next picture. go = second it lets go */
const dropAt = (t, go, grow) => {
  const from = hanging(grow);
  const e = lin(go, go + 0.8, t);
  const swing = t > go + 0.8 ? 26 * Math.exp(-4 * (t - go - 0.8)) * Math.sin(13 * (t - go - 0.8)) : 0; // it lands in the air and swings to rest
  return [mix(from[0], REST[0], s2(e)), mix(from[1], REST[1], e ** 1.7) + swing, mix(from[2], REST[2], s2(e))];
};
const letGo = (s) => s.r('6.11') - 0.2;
const bedShot = (ctx, t, s) => {
  const [tested, himself, go] = [s.w('tested'), s.w('himself'), letGo(s)];
  const close = q4(lin(s.r('6.10') - 0.62, tested + 0.35, t));
  const grow = 0.42 * xo(lin(tested + 0.05, tested + 0.55, t)) + 0.58 * s2(lin(himself - 0.15, go - 0.05, t)) + 0.03 * Math.sin(t * 6);
  shot(ctx, bedCam(close, lin(s.a + 0.5, s.a + 2, t)), (c) => onTheBed(c, t, { roll: s2(lin(s.a + 0.2, s.a + 1.15, t)), cover: s2(lin(s.a + 0.42, s.a + 0.62, t)), out: s2(lin(s.a + 0.75, s.a + 1.35, t)), close }));
  hisDrop(ctx, t, { grow: grow * s2(lin(tested, tested + 0.15, t)), at: dropAt(t, go, grow) });
};
const dropFalls = between((ctx, u, before, after) => change(ctx, u, before, after, 0.2, 0.8));

// ── 6.11 · nine tubes, nine letters, one mailbox ──
const lettersShot = (ctx, t, s) => {
  const [sent, several, makers] = [s.w('sent'), s.w('several'), s.w('test makers')];
  const splits = sent - 0.12;
  const post = (i) => (i === 4 ? 0 : lin(0, 0.6, t - (makers - 0.1 + 0.075 * (i < 4 ? 7 - i : 8 - i))));
  const [x, y, r] = dropAt(t, letGo(s), 1);
  const left = 1 - s2(lin(splits + 0.15, splits + 0.5, t));
  nineLetters(ctx, t, { one: left > 0.02 ? [x, y, r * left * (1 + 0.04 * Math.sin(t * 7))] : null, split: lin(splits, several - 0.2, t), fill: s2(lin(splits + 0.2, several, t)), into: lin(several - 0.12, makers + 0.05, t), post, screen: lin(s.b - 1, s.b - 0.42, t) });
};

// ── 6.13 to 6.15 · one body, one day, nine shadows ──
const shadowsShot = (ctx, t, s) => {
  const [day, spread, almost, years] = [s.r('6.14'), s.w('spread'), s.w('almost'), s.w('years')];
  const cast = (i) => lin(0, 0.42, t - (day + 0.2 + 0.125 * i));
  shot(ctx, on(960, 860, 1 + 0.02 * lin(spread, s.b + 0.5, t), 960, 860), (c) => nineShadows(c, t, { sun: lin(day - 0.15, spread + 0.75, t), cast, count: (i) => bk(lin(0, 0.24, t - (day + 0.5 + 0.125 * i))), span: q4(lin(almost - 0.3, almost + 0.55, t)), said: s2(lin(almost, years - 0.3, t)), pane: 1 - s2(lin(s.a + 0.5, day, t)) }));
};

export default () => filmed([
  { id: '6.01', draw: levelShot, out: way(swept(bandToChairs, 0.24, 0.72, { angle: 0 }), 0.4, 1.2) },
  { id: '6.02', draw: roomShot, out: way(gapToDoor, 0.5, 1) },
  { id: '6.03', draw: doorShot, out: way(doorToBooks, 0.35, 1.2) },
  { id: '6.04', draw: booksShot, out: way(swept(booksToBoxes, 0.24, 0.72, { angle: 0 }), 0.4, 1) },
  { id: '6.06', draw: stallShot, out: way(boxToKit, 0.2, 1) },
  { id: '6.07', draw: kitShot, out: way(swept(lidToBed, 0.12, 0.62), 0.45, 1) },
  { id: '6.09', draw: bedShot, out: way(swept(dropFalls, 0.2, 0.8), 0.2, 1) },
  { id: '6.11', draw: lettersShot, out: openInto(SCREEN) },
  { id: '6.13', screen: FRAME, draw: shadowsShot, out: joins['6.15'] },
]);
