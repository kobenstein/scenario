// Row 1.17: five lung doctors at breakfast behind five newspapers, all with the same front page. On "news" the papers sink together.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, osc, personF, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { box, contact, dust, foliage, shaft } from './s1a_parts.mjs';
import { dress, handShape } from '../../../../bausatz/person-parts.mjs';
import { crowd } from './look.mjs';
import { cableAt, CABLE_LINE, evening, ownWord, row, wire } from './s1a_parrots.mjs';

const INK = '#2c3334';
/** A printed lung as rows of dots, windpipe up. Middle of the drawing at 0, 0, about 300 × 300. Returns its outlines for the tree that grows out of it */
export const LOBES = [
  [[-26, -52], [-52, -118], [-96, -112], [-132, -40], [-150, 50], [-138, 118], [-86, 124], [-36, 92], [-24, 20]],
  [[26, -52], [50, -118], [94, -114], [132, -42], [152, 48], [142, 120], [90, 126], [44, 92], [30, 22]],
];
export const PIPE = [[0, -176], [0, -100], [0, -58]];
export function printedLung(c, colour = INK) {
  for (const [i, lobe] of LOBES.entries()) {
    c.save();
    c.beginPath();
    blob(c, lobe);
    c.clip();
    form(c, box(-170, -140, 340, 280), rgba(colour, 0.28));
    for (let y = -130; y < 140; y += 11) for (let x = -170 + ((y / 11) % 2 ? 5.5 : 0); x < 170; x += 11) { const r = 1.6 + 3.4 * clamp(0.25 + (Math.abs(x) / 170) * 0.8 + y / 420); form(c, circlePts(x, y, r, 8), colour); }
    c.restore();
    const side = i ? 1 : -1;
    for (const branch of [[[side * 6, -60], [side * 44, -20], [side * 84, 40]], [[side * 40, -24], [side * 52, 30], [side * 48, 78]], [[side * 60, 4], [side * 100, 0], [side * 126, 20]]]) form(c, limb(branch, [9, 6, 2.5], 24), '#efeadb');
  }
  form(c, limb(PIPE, [15, 15, 13], 24), colour);
  for (const y of [-164, -146, -128, -110, -92]) form(c, box(-15, y, 30, 5), '#efeadb');
}
/** The front page, origin at the middle of its lower edge, 560 wide and 700 high */
export const PAGE = { w: 560, h: 700, lung: [150, -232] };
export const frontPage = () => art('1a front page', PAGE.w + 20, PAGE.h + 20, (c) => {
  c.translate(PAGE.w / 2 + 10, PAGE.h + 10);
  form(c, box(-280, -700, 560, 700), '#cfccbd', sh(320, -300, -160, -420, '#fffbe9', 0.7), sh(-320, 40, 120, -340, '#6f8480', 0.75));
  form(c, box(-3, -700, 6, 700), 'rgba(80,96,92,0.35)');
  const random = prng(28);
  const lines = (x, y, w, count, gap = 13) => { for (let i = 0; i < count; i++) form(c, box(x, y + i * gap, w * (i === count - 1 ? 0.6 : mix(0.88, 1, random())), 4), 'rgba(44,51,52,0.5)'); };
  form(c, box(-256, -676, 512, 5), INK);
  for (let i = 0, x = -200; i < 9; i++) { const w = mix(24, 54, random()); form(c, box(x, -662, w, 24), INK); x += w + (i === 3 ? 26 : 7); } // the masthead, too small to read
  form(c, box(-256, -628, 512, 3), INK);
  type(c, '28', -262, -282, { size: 420, color: INK });
  scaled(c, ...PAGE.lung, 0.86, (q) => printedLung(q));
  lines(-256, -240, 220, 15);
  lines(40, -92, 216, 6);
  lines(150, -600, 106, 14);
}, 1.4);

/** x of the middle, y of the foot on the table, height of the paper */
const SEATS = [[250, 985, 690, 3], [735, 868, 520, 8], [1106, 782, 410, 12], [1398, 716, 330, 5], [1634, 664, 272, 10]];
const doctor = (who) => memo(`1a doctor ${who}`, () => { const { look, hair } = crowd(who); return { look: { ...dress(['#c9d2cc', '#ffffff', '#6d807c'], 'light', { hair: look.hair, jaw: look.jaw }), skin: look.skin }, hair }; });
const room = () => art('1a breakfast room', W + 120, H + 120, (c) => {
  c.drawImage(plate(W + 120, H + 120, (x, y) => clamp(0.98 - Math.hypot((x - 1720) * 0.62, y - 330) / 1120), [[0, '#17302f'], [0.4, '#365850'], [0.76, '#7c9d88'], [1, '#dfe8c2']], { grain: 0.28, seed: 17 }), 0, 0);
  c.translate(60, 60);
  // the wall runs away from us to the right: rail, tiles
  const slant = (x, y0, y1) => mix(y0, y1, x / W);
  form(c, [[-60, 500], [W + 60, 392], [W + 60, 406], [-60, 526]], '#c9d8bd', sh(0, 540, 0, 480, '#5a7a6a', 0.5));
  for (let i = 0; i < 17; i++) { const x = W * (1 - 0.87 ** i) * 1.12 - 60; form(c, [[x, slant(x, 516, 404)], [x + 5 - i * 0.2, slant(x, 516, 404)], [x + 5 - i * 0.2, H], [x, H]], 'rgba(24,52,50,0.28)'); }
  // window at the far end, right
  form(c, [[1560, 96], [1880, 62], [1880, 390], [1560, 392]], '#fbf7d6', sh(1500, 420, 1760, 200, '#b9d9b4', 0.6));
  for (const x of [1560, 1662, 1768, 1876]) form(c, [[x - 6, 96 - (x - 1560) * 0.106], [x + 6, 96 - (x - 1560) * 0.106], [x + 6, 392], [x - 6, 392]], '#5d7f70');
  form(c, [[1552, 236], [1888, 220], [1888, 230], [1552, 246]], '#5d7f70');
  // a clock and a rack with cups on the left
  form(c, circlePts(420, 170, 66, 60), '#dfe8cf', sh(320, 220, 440, 140, '#6d8b7a', 0.6));
  form(c, circlePts(420, 170, 54, 60), '#f6f4e0');
  form(c, limb([[420, 170], [420, 130]], [4, 3], 8), INK);
  form(c, limb([[420, 170], [394, 184]], [4, 3], 8), INK);
  form(c, [[700, 210], [1060, 190], [1060, 204], [700, 226]], '#7a5f4a', sh(1100, 180, 800, 220, '#f0dcae', 0.6));
  for (let i = 0; i < 6; i++) form(c, (q) => q.roundRect(722 + i * 56, 166 - i * 3, 34, 44, 6), i % 2 ? '#c9d9cf' : '#8fb0a2', sh(770 + i * 56, 150, 726 + i * 56, 200, '#fffbe0', 0.7));
}, 1);
/** The edge of the table towards the wall and the one towards us */
const TABLE = [[-160, 880], [1960, 560], [1960, 640], [-160, 1260]];
const tableTop = (ctx) => {
  form(ctx, TABLE, '#6f5a48', sh(1900, 480, 500, 1000, '#ecd9a4', 0.75), sh(-100, 1100, 700, 850, '#2b332f', 0.6));
  form(ctx, [[-160, 1260], [1960, 640], [1960, 666], [-160, 1330]], '#4a3d33', sh(1960, 600, 900, 900, '#d8b988', 0.5));
};
const cup = (ctx, x, y, r) => {
  form(ctx, (c) => c.ellipse(x - r * 1.2, y + r * 0.18, r * 1.9, r * 0.42, 0.08, 0, 6.29), 'rgba(22,34,32,0.4)');
  form(ctx, (c) => c.ellipse(x, y, r * 1.5, r * 0.42, 0, 0, 6.29), '#d6dfd0', sh(x - r, y + r * 0.4, x + r, y - r * 0.3, '#8ea397', 0.5));
  form(ctx, limb([[x + r * 0.8, y - r * 0.9], [x + r * 1.4, y - r * 0.8], [x + r * 0.9, y - r * 0.2]], [r * 0.13, r * 0.14, r * 0.1], 24), '#c5d2c6');
  form(ctx, (c) => blob(c, [[x - r, y - r * 1.2, 1], [x + r, y - r * 1.2, 1], [x + r * 0.7, y - r * 0.1], [x, y + r * 0.1], [x - r * 0.7, y - r * 0.1]], { k: 0.35 }), '#eef1e2', sh(x - r * 1.3, y, x + r * 0.4, y - r * 0.4, '#7e978c', 0.7));
  form(ctx, (c) => c.ellipse(x, y - r * 1.2, r, r * 0.22, 0, 0, 6.29), '#4a2f25', sh(x + r, y - r * 1.3, x - r, y - r, '#b98a5c', 0.6));
};
/** when = { start, news }. drop 0..1 how far the papers have sunk. paper(i) false leaves one out */
export const sunk = (t, when) => q4(lin(when.news - 0.08, when.news + 0.3, t)) - 0.12 * ring(t - when.news - 0.22, 2.6, 6);
/** Where the first page stands: middle of the lower edge, height, sinking */
export const firstPage = (t, when) => { const [x, y, h] = SEATS[0]; return { x: x + osc(t, 2), y: y + 0.44 * h * sunk(t, when), k: h / PAGE.h }; };
const walls = (ctx, t) => {
  ctx.drawImage(room(), -60, -60);
  shaft(ctx, [[1560, 96], [1880, 62], [1200, 1180], [100, 1180]], [1700, 160], [760, 900], '#fff3bd', 0.42);
  foliage(ctx, t, { area: [420, 60, 1100, 460], count: 34, size: [50, 120], colour: '#17302f', a: 0.3, seed: 9, flat: 0.7, sway: 1.3 }); // the tree in front of the window
  dust(ctx, t, { seed: 17, count: 50, from: [500, 150, 1200, 620], fly: [-70, 40], life: 5, sway: 26, size: [1.5, 5], colour: '#fff6cf', a: 0.6 });
};
/** The five behind the table. Once the papers are down they look to the neighbour on one side, then to the one on the other */
const doctors = (ctx, t, when) => {
  const low = sunk(t, when);
  SEATS.toReversed().forEach(([x, y, h, who], k) => {
    const { look, hair } = doctor(who);
    const high = h * 1.72;
    const side = k % 2 ? 1 : -1;
    const glance = side * (s2(lin(when.news + 0.4 + 0.07 * k, when.news + 0.65 + 0.07 * k, t)) - 1.9 * s2(lin(when.news + 1.1 + 0.06 * k, when.news + 1.4 + 0.06 * k, t)));
    personF(ctx, x + 4 + 0.012 * h * glance, y + high * 0.36, high, { look, hair, t: t + k, sit: 1, arms: 'none', l: 0.15, r: 1, shade: 0.5, turn: 0.1 * Math.sin(t * 0.9 + k) + 0.6 * low * glance, nod: -0.35 + 0.65 * low });
  });
};
const CUPS = [[640, 990, 48], [1022, 884, 35], [1334, 796, 27]];
/** rise(i) 0..1 = paper i opens upwards · set = the table is laid: 0 nothing on it yet, 1 all of it · table false: it is painted by somebody else */
export function papers(ctx, t, when, { wall = true, people = true, rise = () => 1, first = true, table = true, set = 1 } = {}) {
  if (wall) walls(ctx, t);
  const low = sunk(t, when);
  if (people) doctors(ctx, t, when);
  if (table) tableTop(ctx);
  SEATS.toReversed().forEach(([x, y, h, who], k) => {
    const i = 4 - k;
    const u = rise(i);
    if (u <= 0.01) return;
    const paper = h / PAGE.h;
    const sink = 0.44 * h * low;
    const tilt = -0.02 + 0.014 * Math.sin(t * 2.1 + i * 2);
    const px = x + osc(t, 2, i);
    form(ctx, [[px - h * 0.4, y + 4], [px + h * 0.4, y - 8], [px - h * 0.16, y + h * 0.2 * (1 - 0.4 * low)], [px - h * 0.98, y + h * 0.24 * (1 - 0.4 * low)]], 'rgba(24,36,34,0.42)');
    ctx.save();
    ctx.beginPath(); // it sinks behind the edge of its own shadow on the table
    ctx.rect(px - h, -100, 2 * h, y + 104 + h * 0.03);
    ctx.clip();
    ctx.translate(px, y + sink);
    ctx.rotate(tilt);
    ctx.transform(1, -0.07, 0, u, 0, 0);
    if (i || first) {
      scaled(ctx, 0, 0, paper, (c) => {
        for (const side of [-1, 1]) handShape(c, doctor(who).look, side * 292, -330, side > 0 ? -1.9 : -1.24, 1, 1.45, side);
        c.drawImage(frontPage(), -PAGE.w / 2 - 10, -PAGE.h - 10, PAGE.w + 20, PAGE.h + 20);
        form(c, box(-280, -700, 560, 700), null, sh(-300, 0, -40, 0, '#4d625c', 0.35), sh(20, 0, -14, 0, '#5a6b64', 0.4));
        for (const side of [-1, 1]) form(c, limb([[side * 290, -352], [side * 262, -344], [side * 244, -338]], [15, 14, 10], 12), doctor(who).look.skin[0], sh(340, -340, 200, -340, '#fff1cf', 0.5)); // thumbs in front
      });
    }
    ctx.restore();
  });
  CUPS.toReversed().forEach(([x, y, r], k) => { // they come sliding along the table from its far end
    const way = 1300 * (1 - q4(lin(0.12 * (2 - k), 0.76 + 0.12 * (2 - k), set)));
    if (set <= 0) return;
    const [px, py] = [x + way, y - 0.29 * way];
    const size = r * (1 - way / 2600);
    cup(ctx, px, py, size);
    for (const i of [0, 1]) { // steam
      const age = (((t * 0.42 + i * 0.5 + k * 0.3) % 1) + 1) % 1;
      const reed = Array.from({ length: 9 }, (_, m) => [px + size * (i - 0.5) * 0.8 + size * 0.3 * Math.sin(m * 0.9 + t * 2.4 + i * 2 + k), py - size * (1.3 + 0.32 * m + 1.1 * age)]);
      form(ctx, limb(reed, [0.02 * size, 0.13 * size, 0.02 * size], 24), rgba('#f6fbe8', 0.42 * Math.sin(Math.PI * age)));
    }
  });
}
const nearCup = () => soft('1a near pot', 460, 420, (c) => {
  form(c, (q) => blob(q, [[60, 120, 1], [290, 120, 1], [330, 300], [280, 430], [70, 430], [20, 300]], { k: 0.4 }), '#7fa396', sh(420, 160, 120, 260, '#f8f6d8', 0.75), sh(0, 440, 160, 260, '#2c4a46', 0.7));
  form(c, limb([[300, 190], [380, 180], [420, 110]], [26, 18, 13], 24), '#7fa396', sh(440, 120, 330, 190, '#f8f6d8', 0.7));
  form(c, (q) => blob(q, [[90, 118], [110, 80], [240, 80], [262, 118]]), '#92b5a6', sh(300, 80, 160, 110, '#fffbe0', 0.7));
}, 7);
export function breakfast(ctx, t, when, options) {
  papers(ctx, t, when, options);
  pot(ctx, t);
}
const pot = (ctx, t, away = 0) => {
  if (away > 620) return;
  contact(ctx, 1500 + away, 1120, 420, '#14201e', 0.5, 0.4);
  ctx.drawImage(nearCup(), 1420 + away + osc(t, 4), 720, 460, 420);
};

/** 1.16 ⇒ 1.17: the cable swells into a table, the wall comes down like a blind, and in front of every other parrot a newspaper opens */
export function parrotsToPapers(ctx, u, { before, after, t }, was, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  evening(ctx, t, was);
  ownWord(ctx, t, was, 330 * s2(lin(0, 0.4, u)));
  // the room comes down like a blind, with the light in it and the legs of those who sit at the table
  const edge = mix(-80, H + 80, s2(lin(0, 0.62, u)));
  const covered = u > 0.74; // every paper stands: now the doctors sit behind them, and nobody saw them come
  ctx.save();
  ctx.beginPath();
  trace(ctx, [[-60, -60], [W + 60, -60], [W + 60, edge - 60], [-60, edge + 60]]);
  ctx.clip();
  walls(ctx, t);
  if (!covered) {
    ctx.beginPath();
    trace(ctx, [TABLE[3], TABLE[2], [W + 60, H + 60], [-160, H + 200]]);
    ctx.clip();
  }
  doctors(ctx, t, when);
  ctx.restore();
  form(ctx, limb([[-60, edge + 60], [W + 60, edge - 60]], [9, 7], 10), '#c9d8bd');
  // cable ⇒ table
  const w = q4(lin(0.05, 0.72, u));
  if (w < 1) {
    const edgeOf = (sign) => CABLE_LINE.filter((_, i) => i % 5 === 0).map(([x, y]) => { const r = cableAt(x).r; const goal = sign < 0 ? mix(880, 560, (x + 160) / 2120) : mix(1260, 640, (x + 160) / 2120); return [x, mix(y + sign * r, goal, w)]; });
    if (u < 0.3) wire(ctx, t);
    const low = edgeOf(1);
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.04, 0.3, u));
    form(ctx, [...low, ...low.toReversed().map(([x, y]) => [x, y + mix(70, 26, (x + 160) / 2120) * w])], '#4a3d33', sh(1960, 600, 900, 900, '#d8b988', 0.5));
    form(ctx, [...edgeOf(-1), ...low.toReversed()], '#6f5a48', sh(1900, 480, 500, 1000, '#ecd9a4', 0.75), sh(-100, 1100, 700, 850, '#2b332f', 0.6));
    ctx.restore();
  } else tableTop(ctx);
  // a paper opens in front of the parrots, and they slip away behind it
  if (!covered) row(ctx, t, was, { bubbles: false, duck: (i) => s2(lin(0.34 + 0.03 * i, 0.5 + 0.03 * i, u)) });
  papers(ctx, t, when, { wall: false, people: false, table: false, rise: (i) => q4(lin(0.1 + 0.06 * i, 0.48 + 0.06 * i, u)), set: lin(0.4, 0.97, u) });
  pot(ctx, t, 640 * (1 - q4(lin(0.35, 0.97, u))));
}
