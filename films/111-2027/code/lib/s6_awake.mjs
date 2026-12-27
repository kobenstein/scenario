// S.16 · The key under your finger is the switch of the lamp beside your bed. You already lay under the blanket, now the light is on again. Through the window one sees a house far away that is not asleep either.
import { art, blob, circlePts, form, glide, H, halo, limb, lin, orb, prng, rgba, scaled, sh, spline, W } from '../../../../bausatz/index.mjs';
import { smooth, timesOf } from './passage.mjs';
import { drawnBus } from './s6_bus.mjs';
import { clarksNight } from './s6_clarks.mjs';
import { finger, KEY } from './s6_everybody.mjs';
import { inSteps, underneath } from './s6_teile.mjs';

/** The window in the wall opposite your bed: the glass, x0, x1, y0, y1. Its sill and its cross belong to the room */
export const PANE = { x0: 292, x1: 812, y0: 96, y1: 560 };

const wall = () => art('wall of your bedroom', W, H, (c) => {
  form(c, (q) => q.rect(0, 0, W, H), '#3a2a62', sh(W, 0, 700, 0, '#7a4a62', 0.7), sh(0, 0, 900, 0, '#1a1746', 0.95), sh(0, H, 0, 420, '#1c1540', 0.8));
  const random = prng(61);
  for (let row = 0; row < 8; row++) for (let i = 0; i < 13; i++) { // small stars on the wallpaper
    const [x, y, r] = [90 + 156 * i + (row % 2) * 78, 40 + 96 * row, 5 + 2 * random()];
    form(c, [[x, y - r], [x + 0.3 * r, y - 0.3 * r], [x + r, y], [x + 0.3 * r, y + 0.3 * r], [x, y + r], [x - 0.3 * r, y + 0.3 * r], [x - r, y], [x - 0.3 * r, y - 0.3 * r]].map(([a, b]) => [a, b, 1]), rgba('#d9b0c8', 0.12 + 0.24 * (x / W)));
  }
}, 1);

function windowFrame(c) {
  const { x0, x1, y0, y1 } = PANE;
  const f = 30;
  form(c, (q) => { q.rect(x0 - f, y0 - f, x1 - x0 + 2 * f, f); q.rect(x0 - f, y1, x1 - x0 + 2 * f, f); q.rect(x0 - f, y0, f, y1 - y0); q.rect(x1, y0, f, y1 - y0); q.rect((x0 + x1) / 2 - 9, y0, 18, y1 - y0); q.rect(x0, y0 + 0.36 * (y1 - y0) - 8, x1 - x0, 16); },
    '#8a6f9e', sh(x1 + f + 10, 0, x0, 0, '#ffd2a0', 0.8), sh(x0 - 60, 0, x0 + 220, 0, '#4a3f86', 0.8));
  form(c, (q) => q.roundRect(x0 - 74, y1 + f - 4, x1 - x0 + 148, 34, 8), '#a5859f', sh(x1 + 90, 0, x0 + 100, 0, '#ffe0b4', 0.85), sh(0, y1 + f + 34, 0, y1 + f + 4, '#4a2f5c', 0.7));
  // curtains, drawn to the sides
  for (const side of [-1, 1]) {
    const from = side < 0 ? x0 - 150 : x1 + 40;
    const X = (share) => from + (side < 0 ? share : 1 - share) * 118;
    form(c, (q) => blob(q, [[X(0), 16, 1], [X(1.12), 16, 1], [X(1.0), 260], [X(0.72), 420], [X(0.9), 640], [X(1.02), 706, 1], [X(-0.02), 706, 1], [X(0.02), 380]]), side < 0 ? '#4a3a86' : '#7d5488', sh(from + 130, 0, from + 10, 0, side < 0 ? '#8a6aa0' : '#ffc592', 0.8), sh(from - 10, 0, from + 60, 0, '#2a2058', 0.7));
    for (const share of [0.3, 0.55, 0.8]) form(c, limb([[X(share), 20], [X(share * 0.96), 260], [X(share * 0.74), 420], [X(share * 0.94), 700]], [3, 6, 4, 7], 30), rgba('#1f1748', 0.4));
  }
  form(c, (q) => q.roundRect(x0 - 176, 4, x1 - x0 + 352, 17, 8), '#c98a4a', sh(x1 + 180, 0, x0, 0, '#ffe2a8', 0.8));
}

/** The lamp: a large shade, a foot of brass. on 0..1. Its button lies exactly where the finger is, on the left of the foot */
const FOOT = [KEY.press[0] + 156, KEY.press[1] + 40];
function bedsideLamp(c, on) {
  const [x, y] = FOOT;
  form(c, (q) => q.ellipse(x, y + 18, 236, 52, 0, 0, 7), '#5a3416', sh(x - 240, 0, x, 0, '#c98a3a', 0.6));
  form(c, (q) => q.ellipse(x, y, 230, 50, 0, 0, 7), '#d79f38', sh(x - 220, y - 40, x + 40, y + 20, '#ffeeb4', 0.95), sh(x + 240, y + 40, x + 20, y, '#7a4a1e', 0.9), on > 0 && orb(x - 30, y - 24, 260, '#fff3c4', 0.55 * on));
  form(c, limb([[x, y - 10], [x + 2, y - 60], [x, y - 150], [x + 2, y - 240], [x, y - 420]], [66, 30, 44, 26, 24], 40), '#c98f32', sh(x - 60, 0, x + 10, 0, '#fff0b8', 0.95), sh(x + 60, 0, x + 6, 0, '#6b3f1a', 0.9));
  for (const [dy, wide] of [[-66, 36], [-232, 32]]) form(c, (q) => q.roundRect(x - wide, y + dy - 8, 2 * wide, 16, 8), '#e9b64e', sh(x + wide, 0, x - 8, 0, '#7a4a1e', 0.8));
  // the button
  form(c, (q) => q.ellipse(KEY.press[0], KEY.press[1] + 14, 46, 19, 0, 0, 7), '#6b3f1a');
  form(c, (q) => q.ellipse(KEY.press[0], KEY.press[1] + 6, 37, 15, 0, 0, 7), inSteps('#8f6126', '#ffe08a', on), sh(KEY.press[0], KEY.press[1] + 22, KEY.press[0], KEY.press[1], '#8a4d1e', 0.7));
  // the shade, close to us
  const shade = [[x - 236, -90], [x + 236, -90], [x + 452, 432], [x - 452, 432]];
  form(c, (q) => q.ellipse(x, 432, 452, 60, 0, 0, 7), inSteps('#4a2a4a', '#fff0c0', on), sh(0, 372, 0, 470, '#ffcf7a', 0.8 * on));
  form(c, (q) => { q.moveTo(...shade[0]); q.lineTo(...shade[1]); q.lineTo(...shade[2]); q.quadraticCurveTo(x, 520, ...shade[3]); q.closePath(); }, inSteps('#54305a', '#f3a242', on), on > 0 && orb(x, 250, 420, '#fff2bd', on), sh(x - 470, 0, x - 190, 0, inSteps('#2a1c4a', '#b04f1f', on), 0.75), sh(x + 470, 0, x + 190, 0, inSteps('#2a1c4a', '#b04f1f', on), 0.75), sh(0, -40, 0, 90, inSteps('#2a1c4a', '#cf6a28', on), 0.6));
  for (let i = -7; i <= 7; i++) form(c, limb([[x + i * 32, -88], [x + i * 61.5, 436 + 40 * (1 - (i / 7) ** 2)]], [4, 6], 6), rgba('#a34516', 0.34));
  form(c, (q) => { q.moveTo(x - 452, 422); q.quadraticCurveTo(x, 510, x + 452, 422); q.lineTo(x + 456, 440); q.quadraticCurveTo(x, 532, x - 456, 440); q.closePath(); }, inSteps('#3a2148', '#ffd98c', on), sh(x + 456, 0, x + 100, 0, '#a34516', 0.6 * on));
}

/** The blanket over your legs, golden like in the first picture of the film. At its end your two feet look up, and they are not tired at all: awake 0..1 */
function blanket(c, t, awake) {
  const GOLD = ['#e39c26', '#ffeaa4', '#944f13'];
  const breath = 5 * Math.sin(1.5 * t);
  // the wooden foot of the bed
  form(c, (q) => { q.moveTo(70, 900); q.lineTo(104, 752); q.quadraticCurveTo(500, 672, 900, 752); q.lineTo(934, 900); q.closePath(); }, '#7d4220', sh(930, 0, 420, 0, '#efb163', 0.85), sh(60, 0, 460, 0, '#35184a', 0.85));
  form(c, limb([[88, 756], [500, 676], [916, 756]], [13, 16, 13], 40), '#a85f2c', sh(930, 0, 520, 0, '#ffd694', 0.9), sh(60, 0, 420, 0, '#4a2450', 0.8));
  underneath(c, 500, 850, 460, '#2a1238', 0.6, 0.3);
  const low = 806 - breath;
  const body = (q) => {
    q.moveTo(-140, 1190);
    q.bezierCurveTo(-60, 1000, 90, 872, 236, low + 18);
    q.bezierCurveTo(340, low - 14, 690, low - 14, 790, low + 18);
    q.bezierCurveTo(930, 872, 1100, 1000, 1210, 1190);
    q.closePath();
  };
  form(c, body, GOLD[0], sh(1240, 960, 640, 900, GOLD[1], 0.95), sh(-150, 1000, 380, 900, GOLD[2], 0.95), sh(0, 1190, 0, 960, '#7a3d14', 0.75));
  const feet = [[416, 1, 0], [606, 1.05, 2.2]].map(([x, size, phase]) => {
    const lean = 24 * awake * Math.sin(8.6 * t + phase);
    return { x, size, X: (dx, dy) => x + size * dx + (lean * Math.max(0, -dy)) / 150, Y: (dy) => low + size * dy };
  });
  for (const { X, Y } of feet) { // two feet, their toes point to the ceiling
    form(c, (q) => blob(q, [[-126, 74], [-104, -8], [-84, -84], [-42, -142], [16, -152], [64, -116], [88, -44], [108, 24], [136, 82], [4, 130]].map(([dx, dy]) => [X(dx, dy), Y(dy)])), GOLD[0], orb(X(96, -70), Y(-70), 150, GOLD[1], 1, 1.1), orb(X(-110, -24), Y(-24), 142, GOLD[2], 1, 1.1));
    form(c, limb([[X(-30, -132), Y(-132)], [X(-6, -70), Y(-70)], [X(-22, 20), Y(20)]], [2, 8, 3], 24), rgba('#a65f18', 0.42));
  }
  // the hollow between the legs: a fold, from which the shadow runs out to both sides
  const fold = spline([[512, 858], [504, 930], [498, 1020], [506, 1190]], 30);
  for (const [side, far, alpha] of [[-1, 168, 0.8], [1, 96, 0.9]]) form(c, [...fold, ...fold.map(([x, y]) => [x + side * far * lin(840, 1060, y), y]).toReversed()], null, sh(504, 1020, 504 + side * far * 0.92, 1020, '#7f4014', alpha));
  for (const [a, b, d] of [[[20, 1000], [240, 912], [452, 962]], [[566, 962], [770, 912], [1010, 1000]]]) form(c, (q) => blob(q, limb([a, b, d], [2.5, 4, 2.5], 50)), rgba('#fff0c0', 0.42)); // a seam
}

/** What the lamp stands on */
function table(c, on) {
  form(c, [[1040, 836], [1980, 836], [1980, 1160], [960, 1160]].map(([x, y]) => [x, y, 1]), inSteps('#3a2350', '#a8612c', on), sh(1000, 0, 1500, 0, inSteps('#4a2f60', '#ffc070', on), 0.8), sh(0, 1140, 0, 880, '#3a1a34', 0.85));
  form(c, (q) => q.rect(1034, 830, 1000, 16), inSteps('#54356a', '#ffcf86', on), sh(1960, 0, 1300, 0, '#a5602c', 0.7));
}
const drawing = () => art('her drawing on your wall', 360, 250, (c) => {
  scaled(c, 180, 125, 1, (q) => {
    form(q, (b) => b.rect(-142, -80, 300, 180), rgba('#140f38', 0.45));
    form(q, (b) => b.rect(-150, -92, 300, 180), '#f0e2cc', sh(150, 90, -30, -40, '#c08fa0', 0.6));
    q.save();
    q.beginPath();
    q.rect(-144, -86, 288, 162);
    q.clip();
    q.translate(-144, -86);
    q.scale(0.15, 0.15);
    drawnBus(q, 0);
    q.restore();
    for (const x of [-138, 138]) form(q, circlePts(x, -80, 7, 14), '#d79f38');
  }, -0.035);
}, 1);

export function awakePlan(s) {
  return { start: s.r('S.16'), bed: s.w('go to bed'), end: s.r('S.17') };
}
/** 0..1 = how far your finger has gone away again from the switch, once the light is on. The way in from the microphone goes on with it */
export const letsGo = (t, start) => smooth(start + 0.48, start + 1.06, t);
/** The end of the wall, on the left of this room: we pass it when we come in from outside. In the measures of the picture */
export const WALL_ENDS = { from: -236, to: -64 };
function endOfWall(c, on) {
  const { from, to } = WALL_ENDS;
  form(c, (q) => q.rect(from, -60, to - from, H + 120), '#231b58', sh(from - 30, 0, from + 0.55 * (to - from), 0, '#8d5c50', 0.5), sh(to + 10, 0, to - 0.6 * (to - from), 0, inSteps('#120f3c', '#e08a4a', on), 0.75), sh(0, H + 60, 0, 420, '#0d0b30', 0.7));
  form(c, (q) => { q.rect(from, -60, 7, H + 120); q.rect(to - 7, -60, 7, H + 120); }, inSteps('#6a5aa8', '#ffcf8f', 0.5 * on), sh(0, H, 0, 200, '#2a2060', 0.7));
}
/** As long as the lamp is off, the night lies over everything in the room. Only the glass stays as it is */
const nightOver = (c, on) => { if (on < 1) form(c, (q) => q.rect(-2 * W, -60, 5 * W, H + 120), rgba('#0b0c3a', 0.62 * (1 - on))); };
/**
 * S.16. on 0..1 = the lamp · touch = whether your finger is drawn here
 * For the ways: away = px the room is still away on the right, what is nearer to us is further away · view = whether the night is drawn in the window
 */
export function awake(ctx, t, s, { on = 1, touch = true, view = true, away = 0 } = {}) {
  const p = awakePlan(s);
  const { x0, x1, y0, y1 } = PANE;
  const at = (nearer, draw) => { ctx.save(); ctx.translate(nearer * away, 0); draw(); ctx.restore(); };
  if (view) at(1, () => {
    ctx.beginPath();
    ctx.rect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
    ctx.clip();
    ctx.translate(-0.7 * away, 0); // the night is far behind the window
    clarksNight(ctx, t, timesOf(s, 'S.17', 'S.18'));
  });
  const round = (draw) => { // everything but the glass
    ctx.save();
    ctx.beginPath();
    ctx.rect(-400, -400, W + 800, H + 800);
    ctx.rect(x1, y0, x0 - x1, y1 - y0);
    ctx.clip('evenodd');
    draw();
    ctx.restore();
  };
  at(1, () => {
    round(() => {
      ctx.drawImage(wall(), 0, 0);
      halo(ctx, FOOT[0], 260, 1250, '#ff9d4a', 0.55 * on, { grain: 0.5 });
    });
    windowFrame(ctx);
    ctx.drawImage(drawing(), 930, 498);
    round(() => halo(ctx, FOOT[0], 230, 1080, '#ffab52', 0.8 * on, { grain: 0.4 }));
  });
  at(1.12, () => blanket(ctx, t, glide(t, [[p.start + 0.2, 0], [p.bed, 1], [p.end + 0.1, 0.5]])));
  at(1.24, () => {
    table(ctx, on);
    bedsideLamp(ctx, on);
  });
  at(1, () => round(() => nightOver(ctx, on)));
  if (away > 0) at(1, () => endOfWall(ctx, on));
  if (touch) finger(ctx, t, { press: p.start - 0.28 }, letsGo(t, p.start));
}
