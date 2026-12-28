// Row 1.28: late in the evening on your sofa, seen from behind it. Only the tablet shines. Beside you sits a Roman, and he calmly shuts you in.
import {
  art, blob, circlePts, form, H, halo, limb, lin, mix, personF, q4, rgba, ring, s2, sh, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { box, oneSheet, still } from './s1a_parts.mjs';
import { GOLD, WHO } from './look.mjs';
import { ABOVE } from './s1a_museum.mjs';
import { NODES, onStone, stone, stoneShadow } from './stone.mjs';

// ── the room ──
const BACK = [430, 120, 1490, 760]; // the wall opposite: left, top, right, bottom
const room = () => art('1a living room', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  const [l, o, r, u] = BACK;
  form(c, [[-40, -40], [W + 40, -40], [r, o], [l, o]], '#5a76c4', sh(960, 130, 960, -60, '#3d4f9c', 0.7));
  form(c, [[-40, -40], [l, o], [l, u], [-40, H + 40]], '#4964b4', sh(-80, 300, 380, 420, '#263274', 0.9), sh(440, 560, 260, 560, '#a8d9f2', 0.35));
  form(c, [[W + 40, -40], [r, o], [r, u], [W + 40, H + 40]], '#4560b0', sh(W + 80, 300, 1540, 420, '#232e6e', 0.9), sh(1480, 560, 1660, 560, '#a8d9f2', 0.35));
  form(c, box(l, o, r - l, u - o), '#34478f', sh(960, 90, 960, 640, '#25316f', 0.7));
  form(c, [[l, u], [r, u], [W + 40, H + 40], [-40, H + 40]], '#2a3676', sh(960, 1100, 960, 740, '#6f93cf', 0.6));
  form(c, box(l - 4, u - 22, r - l + 8, 22), '#53699f');
  // the window: roofs under a late sky, single windows still lit
  const [wx, wy, ww, wh] = [500, 172, 330, 420];
  form(c, box(wx - 16, wy - 16, ww + 32, wh + 32), '#6b83bd', sh(wx - 30, wy, wx + 60, wy + 40, '#b9cdf0', 0.6));
  form(c, box(wx, wy, ww, wh), '#1c2766', sh(0, wy + wh, 0, wy + 60, '#7a5fae', 0.85));
  halo(c, wx + 246, wy + 78, 120, '#dfe6ff', 0.5);
  form(c, circlePts(wx + 246, wy + 78, 30, 40), '#f3efe0', sh(wx + 290, wy + 100, wx + 240, wy + 80, '#a9a7cf', 0.7));
  form(c, [[wx, wy + 230], [wx + 60, wy + 190], [wx + 120, wy + 230], [wx + 120, wy + 270], [wx + 200, wy + 270], [wx + 200, wy + 214], [wx + 330, wy + 214], [wx + 330, wy + wh], [wx, wy + wh]], '#141a48');
  for (const [x, y] of [[30, 270], [70, 270], [230, 250], [280, 292], [150, 320]]) form(c, box(wx + x, wy + y, 18, 26), '#ffcf8a');
  form(c, box(wx + ww / 2 - 7, wy, 14, wh), '#6b83bd');
  // curtain, shelf, picture
  form(c, (q) => blob(q, [[846, 140, 1], [946, 140, 1], [934, 400], [952, 726, 1], [850, 726, 1], [862, 420]]), '#6a4f94', sh(836, 0, 900, 0, '#b79ad2', 0.6), sh(960, 0, 910, 0, '#36265f', 0.8));
  form(c, box(1050, 330, 390, 20), '#7a5a72', sh(1050, 300, 1050, 344, '#d2b2b8', 0.6));
  for (const [x, w, h, colour] of [[1066, 34, 118, '#3b8079'], [1102, 26, 96, '#b4657e'], [1130, 40, 128, '#8874bd'], [1172, 24, 104, '#d0b48e'], [1200, 32, 86, '#4a77b0']]) form(c, box(x, 330 - h, w, h), colour, sh(x + w, 0, x, 0, '#1f2a60', 0.6));
  form(c, (q) => blob(q, [[1318, 262, 1], [1392, 262, 1], [1380, 330, 1], [1330, 330, 1]]), '#c98a74', sh(1400, 0, 1340, 0, '#4a305a', 0.8));
  for (const [a, long] of [[-2.5, 120], [-2.1, 150], [-1.6, 160], [-1.1, 146], [-0.7, 116]]) form(c, limb([[1355, 264], [1355 + 0.6 * long * Math.cos(a), 264 + 0.75 * long * Math.sin(a)], [1355 + long * Math.cos(a), 264 + 0.8 * long * Math.sin(a)]], [5, 18, 2], 24), '#2f7f6a', sh(1300, 120, 1400, 300, '#a3dfb4', 0.5));
}, 1);

/** What the two throw on walls and ceiling. hood 0..1 */
function shadows(ctx, t, hood) {
  const breath = 5 * Math.sin(t * 1.6);
  const on = (x, y, k, lean, draw) => oneSheet(ctx, 0.42, (c) => { c.save(); c.translate(x, y + breath); c.transform(k, lean * k, 0, k, 0, 0); draw(c); c.restore(); });
  const colour = '#121a4c';
  const body = (c) => form(c, (q) => { q.ellipse(0, 0, 100, 126, 0, 0, 6.29); blob(q, [[-52, 90], [52, 90], [210, 170], [270, 330], [280, 900, 1], [-280, 900, 1], [-270, 330], [-210, 170]]); }, colour);
  on(196, 236, 1.32, 0.34, (c) => { body(c); if (hood > 0) form(c, (q) => blob(q, [[-60 - 52 * hood, 130], [-98 - 30 * hood, 0], [-62 - 8 * hood, -94 - 66 * hood], [6, -122 - 78 * hood], [66 + 14 * hood, -90 - 50 * hood], [98 + 28 * hood, 10], [60 + 52 * hood, 130]]), colour); });
  on(1722, 236, 1.32, -0.34, (c) => { body(c); for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.33; form(c, limb([[96 * Math.cos(a), 118 * Math.sin(a)], [138 * Math.cos(a - 0.12), 160 * Math.sin(a - 0.12)]], [16, 3], 12), colour); } });
}

// ── the tablet ──
export const SCREEN = { x: 530, y: 226, w: 860, h: 640, r: 34 };
const BOARD = [960, 604, 760];
const put = onStone(...BOARD);
const frame = (ctx, { x, y, w, h, r }, edge = 26) => {
  form(ctx, (c) => c.roundRect(x - edge + 10, y - edge + 16, w + 2 * edge, h + 2 * edge, r + edge * 0.7), 'rgba(10,14,48,0.5)');
  form(ctx, (c) => c.roundRect(x - edge, y - edge, w + 2 * edge, h + 2 * edge, r + edge * 0.7), '#1a2150', sh(x - edge - 8, 0, x + 6, 0, '#8fb8e6', 0.7), sh(x + w + edge + 8, 0, x + w - 6, 0, '#8fb8e6', 0.6));
};
const face = () => art('1a tablet face', SCREEN.w, SCREEN.h, (c) => {
  form(c, box(0, 0, SCREEN.w, SCREEN.h), '#dcefe9', sh(0, 0, 0, 260, '#ffffff', 0.8), sh(860, 700, 500, 360, '#a9d3d8', 0.7));
  c.translate(-SCREEN.x, -SCREEN.y);
  stoneShadow(c, ...BOARD, { long: 40, sun: [-1, -0.8], colour: '#2f5f74', a: 0.4 });
  stone(c, ...BOARD, { worn: 0.6 });
}, 1.2);
const piece = (yours) => art(`1a piece ${yours}`, 120, 110, (c) => {
  c.translate(60, 52);
  form(c, (q) => q.ellipse(4, 14, 46, 34, 0, 0, 6.29), 'rgba(60,50,60,0.4)');
  form(c, (q) => q.ellipse(0, 0, 45, 38, 0, 0, 6.29), yours ? '#c78a1c' : '#134a60');
  form(c, (q) => q.ellipse(0, -9, 45, 36, 0, 0, 6.29), yours ? GOLD.base : '#22809a', sh(-50, -50, 10, 0, yours ? '#fff6c8' : '#a8ecf6', 0.8));
}, 1.5);
/** when = { start, likely, board, tonight, lose, online } */
const MOVES = (when) => [ // which piece goes from where to where, and when it arrives
  [0, 'b', when.start - 9], [1, 'l', when.start - 9], [2, 'd', when.start - 9], [3, 'c', when.start - 9],
  [1, 'p', when.start + 0.42], [3, 'r', when.tonight - 0.35], [1, 'q', when.tonight + 0.25], [2, 'c', when.lose + 0.02],
];
function game(ctx, t, when) {
  ctx.drawImage(face(), SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h);
  // the sentence comes word by word
  const words = [['MOST LIKELY', when.likely - 0.25], ['A BOARD GAME', when.board - 0.2]];
  const options = { size: 50, font: 'sans', weight: 700, sp: 1.5, color: '#173a56' };
  const [first, second] = words.map(([text]) => widthOf(ctx, text, options));
  const left = 960 - (first + 17 + second) / 2;
  words.forEach(([text, said], i) => {
    const u = q4(lin(said, said + 0.3, t));
    if (u <= 0) return;
    ctx.save();
    ctx.globalAlpha *= u;
    type(ctx, text, left + i * (first + 17), 306 + 12 * (1 - u), options);
    ctx.restore();
  });
  const caught = lin(when.lose, when.lose + 0.3, t);
  if (caught > 0) for (const name of ['b', 'q', 'c']) { // the three ways out are shut
    const [a, b] = [put(NODES.r), put(NODES[name])];
    form(ctx, limb([a, [mix(a[0], b[0], s2(caught)), mix(a[1], b[1], s2(caught))]], [9, 9], 12), rgba('#22809a', 0.85));
  }
  for (const i of [0, 1, 2, 3]) {
    const mine = MOVES(when).filter(([who]) => who === i);
    const next = mine.findLastIndex(([, , at]) => t >= at - 0.32);
    const [to, from] = [mine[Math.max(0, next)], mine[Math.max(0, next - 1)]];
    const u = s2(lin(to[2] - 0.32, to[2], t));
    const [a, b] = [put(NODES[from[1]]), put(NODES[to[1]])];
    const [x, y] = [mix(a[0], b[0], u), mix(a[1], b[1], u) - 16 * Math.sin(Math.PI * u)];
    const yours = i === 3;
    const shaking = yours ? caught * Math.exp(-3 * Math.max(0, t - when.lose)) * 9 * Math.sin((t - when.lose) * 46) : 0;
    const tipped = yours ? s2(lin(when.lose + 0.28, when.lose + 0.6, t)) : 0;
    ctx.save();
    ctx.translate(x + shaking, y + 12 * tipped);
    ctx.rotate(-0.5 * tipped);
    ctx.scale(1, 1 - 0.36 * tipped);
    ctx.drawImage(piece(yours), -54, -48, 108, 99);
    ctx.restore();
  }
}

// ── the two on the sofa ──
const YOU = [262, 2352, 2000];
const HE = [1660, 2316, 2000];
const ROMAN = { skin: ['#a8734e', '#ffe0ac', '#5f3a34'], coat: ['#d9cdb8', '#fff6dd', '#8d7a76'], legs: ['#8d7a76', '#fff6dd', '#5f3a34'], shoe: '#5f3a34', hair: '#2a1a1c', jaw: 1 };
/** The Roman from behind: neck, wreath, a tunic that leaves the arms bare. look 0..1 = he glances at you */
function roman(c, t, look) {
  const [x, y, h] = HE;
  c.save();
  c.translate(x, y + 5 * Math.sin(t * 1.5));
  c.scale(h / 1000, h / 1000);
  const [skin, lit, dark] = ROMAN.skin;
  for (const side of [-1, 1]) form(c, limb([[side * 104, -760], [side * 150, -650], [side * 158, -480]], [44, 42, 38], 40), skin, sh(-170, 0, -60, 0, lit, 0.8), sh(190, 0, 90, 0, dark, 0.8));
  form(c, limb([[0, -890], [0, -780]], [40, 54], 20), dark);
  const [coat, coatLit, coatDark] = ROMAN.coat;
  form(c, (q) => blob(q, [[-46, -826], [0, -808], [46, -826], [122, -806], [158, -742], [150, -690], [128, -670], [134, -420, 1], [-134, -420, 1], [-128, -670], [-150, -690], [-158, -742], [-122, -806]]), coat, sh(-170, -700, -40, -700, coatLit, 0.9), sh(180, -700, 40, -700, coatDark, 0.75));
  for (const [a, b] of [[[-40, -812], [-70, -430]], [[8, -806], [6, -430]], [[52, -816], [80, -430]]]) form(c, limb([a, [mix(a[0], b[0], 0.5) + 9, mix(a[1], b[1], 0.5)], b], [2, 7, 4], 30), rgba(coatDark, 0.55));
  form(c, limb([[-118, -808], [-40, -700], [60, -560], [130, -452]], [20, 24, 25, 22], 50), '#8a3f7c', sh(-120, -760, 40, -640, '#f0b6df', 0.7), sh(150, -440, 60, -560, '#3e1a49', 0.7)); // a sash over the shoulder
  c.translate(0, -922);
  c.rotate(-0.03 * look + 0.014 * Math.sin(t * 0.9));
  headF(c, ROMAN, 'short', -1, -0.1, { l: 1, r: 0.15, back: 1 - 0.5 * look });
  for (const side of [-1, 1]) for (let i = 0; i < 7; i++) { // the wreath, leaf by leaf round the back of the head
    const a = i / 6.6;
    const [px, py] = [side * 53 * Math.sin(a * 1.62), 0 - 26 * a * a];
    form(c, limb([[px, py], [px + side * (13 - 8 * a), py - 14 - 4 * a], [px + side * (22 - 18 * a), py - 26 - 9 * a]], [2, 8, 1], 16), side < 0 ? '#67a35c' : '#3d7a50', sh(px - 14, 0, px + 12, 0, '#dcf0a4', side < 0 ? 0.8 : 0.35));
  }
  form(c, limb([[-3, 4], [-13, 34], [-8, 62]], [4, 6, 3], 16), '#8a3f7c');
  form(c, limb([[3, 4], [12, 30], [18, 52]], [4, 6, 3], 16), '#a9579a');
  c.restore();
}
/** You from behind. pull 0..1 = the hood comes up over the head, down 0..1 = and into the face */
function you(c, t, pull, down) {
  const [x, y, h] = YOU;
  const sink = 46 * down + 5 * Math.sin(t * 1.9 + 1);
  const same = { t, back: 1, arms: 'none', look: WHO.you.look, hair: WHO.you.hair, l: 0.15, r: 1, shade: 0.6, nod: -0.75 * down };
  personF(c, x, y + sink, h, { ...same, hood: 0 });
  const k = h / 1000;
  const edge = mix(-812, -1062, pull);
  if (pull > 0) {
    c.save();
    c.beginPath();
    blob(c, [[x - 420, y + sink + (edge + 60) * k], [x - 120, y + sink + (edge + 12) * k], [x, y + sink + edge * k], [x + 120, y + sink + (edge + 12) * k], [x + 420, y + sink + (edge + 60) * k], [x + 420, H + 80, 1], [x - 420, H + 80, 1]]);
    c.clip();
    if (pull < 0.2) { // the hood on the back does not vanish at once, it is gathered up
      c.globalAlpha *= s2(lin(0, 0.2, pull));
      c.drawImage(still(2, (own) => personF(own, x, y + sink, h, { ...same, hood: 1 })), 0, 0);
    } else personF(c, x, y + sink, h, { ...same, hood: 1 });
    c.restore();
  }
  const lift = s2(lin(0, 0.3, pull)) * (1 - s2(lin(0.45, 1, down))); // arms from the lap to the neck, then they take the cloth along and sink again
  if (lift <= 0.02) return;
  c.save();
  c.globalAlpha *= s2(lin(0.02, 0.3, lift)); // they melt into the coat instead of vanishing
  for (const side of [-1, 1]) {
    const at = [side * mix(150, mix(88, 62, pull), lift), mix(-560, Math.min(-800, edge + 34), lift) + 90 * down];
    const p = ([px, py]) => [x + px * k, y + sink + py * k];
    if (down < 0.75) form(c, circlePts(...p([at[0] - side * 4, at[1] - 4]), 27 * k, 30), WHO.you.look.skin[0], sh(...p([at[0] + 34, at[1]]), ...p([at[0] - 12, at[1]]), WHO.you.look.skin[1], 0.7));
    const bones = [[side * 104, -752], [side * mix(150, 172, lift), mix(-640, -820 - 44 * pull, lift)], [at[0] + side * 10, at[1] + 10]];
    form(c, limb(bones.map(([px, py]) => p([px - 6, py + 9])), [44 * k, 38 * k, 25 * k], 50), rgba(WHO.you.look.coat[2], 0.7));
    form(c, limb(bones.map(p), [42 * k, 36 * k, 24 * k], 50), WHO.you.look.coat[0], sh(...p([side * 100 + 110, -800]), ...p([side * 100 - 20, -780]), WHO.you.look.coat[1], 0.75), sh(...p([side * 130, -690]), ...p([side * 130, -800]), WHO.you.look.coat[2], 0.6));
  }
  c.restore();
}
const holding = (c, x, y, shade) => {
  const options = { look: WHO.you.look, side: 'left', pose: POSE.phoneFar, yaw: 0, pitch: 0.6, roll: 50, elbow: [x - 250, y + 400], l: 0.1, r: 0.9, top: 0.6, shade };
  hand(c, x, y, 380, options);
};
const sofa = () => art('1a sofa back', W + 80, 260, (c) => {
  form(c, (q) => blob(q, [[0, 60, 1], [60, 30], [500, 22], [930, 40], [1000, 52], [1070, 40], [1500, 22], [1940, 30], [2000, 60, 1], [2000, 260, 1], [0, 260, 1]]), '#4b3a86', sh(1000, 0, 1000, 150, '#a59be8', 0.65), sh(0, 260, 0, 90, '#221a52', 0.8));
  form(c, limb([[1000, 50], [1004, 150], [1000, 262]], [3, 6, 5], 20), '#221a52');
}, 1);

/** How bright the tablet makes the room: with every move of the game its light jumps, and when you have lost it blinks at you */
const glow = (t, when) => 1 + 0.13 * Math.sin(t * 3.4) + 0.06 * Math.sin(t * 7.9) + 0.22 * s2(lin(when.lose + 0.3, when.lose + 0.9, t)) * (1 - Math.cos((t - when.lose) * 6.5)) + MOVES(when).filter(([, , at]) => at > when.start).reduce((sum, [, , at]) => sum + 0.3 * s2(lin(at - 0.32, at - 0.1, t)) * Math.exp(-2.4 * Math.max(0, t - at)), 0);
/** when: see above. screen false: without what is on the tablet · people false: nobody there */
export function onTheSofa(ctx, t, when, { screen = true, people = true } = {}) {
  const pull = s2(lin(when.lose + 0.2, when.online + 0.1, t));
  ctx.drawImage(room(), -40, -40, W + 80, H + 80);
  shadows(ctx, t, pull);
  const flicker = glow(t, when);
  halo(ctx, 960, 540, 1050, '#9fe6f2', 0.42 * flicker);
  frame(ctx, SCREEN);
  if (screen) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, SCREEN.r);
    ctx.clip();
    game(ctx, t, when);
    ctx.restore();
  }
  if (people) theTwo(ctx, t, when);
}
/** The two and the back of the sofa. apart = px they still have to come in from their sides */
function theTwo(ctx, t, when, apart = 0) {
  const pull = s2(lin(when.lose + 0.2, when.online + 0.1, t));
  const down = s2(lin(when.online + 0.05, when.online + 0.55, t));
  const him = still(0, (c) => {
    // his finger: comes, touches, rests
    const to = put(NODES.c);
    const tap = q4(lin(when.lose - 0.95, when.lose - 0.36, t)) - s2(lin(when.lose + 0.35, when.lose + 1.1, t));
    const from = put(NODES.d);
    const slide = s2(lin(when.lose - 0.3, when.lose + 0.02, t));
    const press = 9 * Math.sin(Math.PI * lin(when.lose - 0.4, when.lose + 0.1, t));
    const tip = [mix(1420, mix(from[0] + 40, to[0], slide), tap), mix(1010, to[1] + press, tap)];
    hand(c, tip[0] + 114, tip[1] + 236, 420, { look: ROMAN, sleeve: false, side: 'left', pose: POSE.point, yaw: 200, pitch: 0.6, roll: -38, elbow: [tip[0] + 430, tip[1] + 640], l: 0.9, r: 0.1, top: 0.7, shade: 0.8, t });
    roman(c, t, s2(lin(when.lose + 0.45, when.lose + 0.95, t)));
  });
  ctx.drawImage(him, apart, 0.3 * apart);
  const yours = still(1, (c) => {
    // your thumb on the edge of the tablet, until the hood is more important
    const away = 420 * s2(lin(when.lose + 0.05, when.lose + 0.35, t));
    if (away < 400) {
      const [x, y] = [506 - 0.5 * away, 700 + away];
      c.save();
      c.beginPath();
      c.rect(0, 0, SCREEN.x - 26, H + 100);
      blob(c, limb([[x - 50, y - 6], [x + 92, y - 112]], [44, 30], 24));
      c.clip();
      holding(c, x, y, 0.7);
      c.restore();
    }
    you(c, t, pull, down);
  });
  ctx.drawImage(yours, -apart, 0.3 * apart);
  // the room swallows their outer sides
  if (apart < 1) {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    form(ctx, box(-40, 300, 420, H), null, sh(-60, 0, 330, 0, '#4a55a8', 0.75, 0.6));
    form(ctx, box(1560, 300, 420, H), null, sh(W + 60, 0, 1590, 0, '#4a55a8', 0.75, 0.6));
    ctx.restore();
  }
  ctx.drawImage(sofa(), -40, 926 + 0.4 * 46 * down + 0.6 * apart, W + 80, 260);
  halo(ctx, 960, 900, 420, '#9fe6f2', 0.2 * glow(t, when));
}

/** 1.27 ⇒ 1.28: the picture of the stone shrinks onto the tablet that you both look at */
export function stoneToTablet(ctx, u, { before, after, t }, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = s2(lin(0, 0.86, u));
  const zoom = mix(1.62, 1, v);
  const zoomed = (draw) => { ctx.save(); ctx.translate(960, 546); ctx.scale(zoom, zoom); ctx.translate(-960, -546); draw(); ctx.restore(); };
  zoomed(() => onTheSofa(ctx, t, when, { screen: false, people: false })); // the room comes nearer to its place while the picture gets small
  const rect = { x: mix(-40, SCREEN.x, v), y: mix(-40, SCREEN.y, v), w: mix(W + 80, SCREEN.w, v), h: mix(H + 80, SCREEN.h, v), r: mix(10, SCREEN.r, v) };
  frame(ctx, rect);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, rect.r);
  ctx.clip();
  const k = mix(1, BOARD[2] / ABOVE.wide, v);
  ctx.save();
  ctx.translate(mix(ABOVE.x, BOARD[0], v), mix(ABOVE.y, BOARD[1], v));
  ctx.scale(k, k);
  ctx.translate(-ABOVE.x, -ABOVE.y);
  before(ctx);
  ctx.restore();
  const swap = s2(lin(0.5, 0.86, u));
  if (swap > 0) oneSheet(ctx, swap, (c) => { // the drawn board lies exactly on the stone while both get smaller
    const same = (k * ABOVE.wide) / BOARD[2];
    form(c, box(rect.x, rect.y, rect.w, rect.h), '#dcefe9', sh(0, rect.y, 0, rect.y + 0.4 * rect.h, '#ffffff', 0.8), sh(rect.x + rect.w, rect.y + 1.1 * rect.h, rect.x + 0.6 * rect.w, rect.y + 0.55 * rect.h, '#a9d3d8', 0.7));
    c.translate(mix(ABOVE.x, BOARD[0], v), mix(ABOVE.y, BOARD[1], v));
    c.scale(same, same);
    c.translate(-BOARD[0], -BOARD[1]);
    game(c, t, when);
  });
  ctx.restore();
  zoomed(() => theTwo(ctx, t, when, 760 * (1 - s2(lin(0.12, 0.92, u))))); // the two lean in from both sides
}
