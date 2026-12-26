// Jack Clark's house at night: a steep front with one large round window under its ridge. Its frame is the golden ring of his own year.
// Behind it a warm light flickers, slowly, like a candle, whatever happens outside. (1.32, 1.33, S.17, S.25, S.26)
//
//   clarksHouse(ctx, x, y, k, t, { inside, glow, cold, bars })   the house from the front, (x, y) = on the ground under its middle, k = px per metre
//   roundWindow(x, y, k) → { x, y, r, frame }                    where its round window is then on the screen, for a camera that flies up to it or through it
//   houseAt({ x, y, r }) → [x, y, k]                             the other way round: where the house has to stand so that the pane has its middle and its radius there
//   flicker(t) → 0.74 … 1                                        the light of the candle, for everything outside that is lit by it as well
//
// With a camera from eye.mjs: const [x, y, k] = see([0, 0, 0]); clarksHouse(ctx, x, y, k, t). The house is flat towards us, so it only fits a camera that looks at it from the front.
// Through the window: let r grow over the picture (r = 1300 covers it) and draw the room with `inside`, it is clipped to the pane. inside(c) works in metres, origin = middle of the pane, 1.15 = its edge, y downwards.
import {
  blob, circlePts, clamp, form, halo, limb, mix, mixHex, P, rgba, scaled, sh,
} from '../../../../bausatz/index.mjs';
import { yearBand } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
/** The round window in metres, y upwards negative, origin on the ground under the middle of the house. frame = outer edge of its golden ring */
export const ROUND = { x: 0, y: -5.55, r: 1.15, frame: 1.61 };
export const flicker = (t) => 0.87 + 0.075 * Math.sin(2.3 * t) + 0.055 * Math.sin(5.1 * t + 1.3 + 0.8 * Math.sin(1.1 * t));
export const roundWindow = (x, y, k) => ({ x: x + ROUND.x * k, y: y + ROUND.y * k, r: ROUND.r * k, frame: ROUND.frame * k });
export const houseAt = ({ x, y, r }) => { const k = r / ROUND.r; return [x - ROUND.x * k, y - ROUND.y * k, k]; };

const GABLE = [[-4.1, 0.4], [-4.1, -4.35], [0, -9.75], [4.1, -4.35], [4.1, 0.4]];
const WALL = { base: '#2e2b70', dark: '#141241', cool: '#5a62bd' };

/**
 * The room as we see it from outside: curtains, and a candle somewhere below, at `candle` [x, y] in metres from the middle of the pane.
 * figure(c) stands between the light and the curtains, in metres · open 0..1 = 0 half drawn as usual … 1 the curtains have been drawn back out of the window
 */
export function candlelight(c, t, { glow = 1, figure = null, candle = [-0.42, 0.56], open = 0 } = {}) {
  const light = flicker(t) * glow;
  const [cx, cy] = [candle[0] + 0.03 * Math.sin(t * 1.7), candle[1]];
  form(c, (q) => q.arc(0, 0, 1.2, 0, TURN), mixHex('#4b2350', '#f29a3e', Math.round(light * 24) / 24), sh(0, -1.4, 0, 0.35, '#a34a35', 0.8));
  halo(c, cx, cy, 1.75, '#ffe6a0', 0.85 * light, { grain: 0 });
  if (figure) figure(c);
  if (open >= 1) return;
  for (const side of [-1, 1]) { // the curtains hang in folds and are drawn half back
    const X = (dx) => side * (dx + 1.02 * open);
    form(c, (q) => { q.moveTo(X(1.3), -1.3); q.lineTo(X(0.3), -1.3); blob(q, [[X(0.3), -1.3, 1], [X(0.42), -0.5], [X(0.72), 0.12], [X(0.8), 0.32], [X(0.74), 0.7], [X(0.78), 1.3, 1]], { close: false, move: false }); q.lineTo(X(1.3), 1.3); q.closePath(); },
      '#c4602f', sh(X(1.25), 0, X(0.42), 0, '#6f2a3f', 0.95), sh(X(0.1), 0.6, X(0.92), 0.5, '#ffc36b', 0.85 * light));
    for (const [from, to] of [[0.44, 0.84], [0.62, 0.93], [0.82, 1.02]]) form(c, limb([[X(from), -1.25], [X(mix(from, to, 0.6)), -0.3], [X(to), 0.3], [X(to - 0.03), 1.2]], [0.012, 0.022, 0.012, 0.024], 24), rgba('#6f2a3f', 0.75));
  }
}

/**
 * inside(c) = what we see through the round window, as a default the curtains with the candle behind them (candlelight) · glow 0..1 = how much light there is in the house
 * cold 0..1 = turquoise light from the machines in front of it, on the lower part of the house · bars 0..1 = how far the cross of the window has grown in from the frame
 */
export function clarksHouse(ctx, x, y, k, t, { inside = null, glow = 1, cold = 0, bars = 1 } = {}) {
  const light = flicker(t) * glow;
  const grain = k > 160 ? 0 : 0.35; // from close by its grain would be as big as snowflakes
  scaled(ctx, x, y, k, (c) => {
    // chimney with its smoke, behind the roof
    for (let i = 0; i < 6; i++) {
      const rise = (t * 0.13 + i / 6) % 1;
      form(c, circlePts(2.55 + 1.5 * rise ** 1.5 + 0.16 * Math.sin(t * 0.8 + i * 2), -9.75 - 4.6 * rise, 0.24 + 0.85 * rise, 28), rgba('#8088d6', 0.26 * (1 - rise) * Math.min(1, rise * 6)));
    }
    form(c, (q) => q.rect(2.1, -9.6, 0.9, 3.6), '#3a2f74', sh(2.05, 0, 2.6, 0, '#7f78cc', 0.8), sh(0, -6, 0, -8.6, '#15123f', 0.7));
    form(c, (q) => q.rect(2.0, -9.78, 1.1, 0.24), '#5a4f9c', sh(3.2, 0, 2.3, 0, '#2a2460', 0.8));
    // the lower wing on the right
    form(c, [[3.6, 0.4], [3.6, -4.4], [8.3, -2.75], [8.3, 0.4]], WALL.base, sh(0, 0.6, 0, -2.6, WALL.dark, 0.95), sh(8.6, 0, 4.2, 0, WALL.dark, 0.85), cold > 0.01 && sh(0, 0.7, 0, -2.2, '#35c3dd', 0.5 * cold));
    form(c, (q) => q.rect(5.2, -2.15, 1.5, 1.05), '#5650a4');
    form(c, (q) => q.rect(5.3, -2.05, 1.3, 0.85), '#131743', sh(5.2, -2.2, 6.1, -1.2, '#4a5cb8', 0.7));
    form(c, (q) => q.rect(5.92, -2.05, 0.06, 0.85), '#5650a4');
    form(c, [[3.5, -4.86], [8.9, -2.96], [8.9, -2.56], [3.5, -4.42]], '#17143f', sh(3.5, -5.0, 3.62, -4.62, '#6f7cdc', 0.9));
    // the front with its boards
    form(c, GABLE, WALL.base, sh(0, 0.6, 0, -3.6, WALL.dark, 0.95), sh(4.5, 0, 0.8, 0, WALL.dark, 0.6), sh(-4.5, -2, -2.4, -2, WALL.cool, 0.55), cold > 0.01 && sh(0, 0.7, 0, -2.4, '#35c3dd', 0.55 * cold));
    c.save();
    c.beginPath();
    c.moveTo(...GABLE[0]);
    GABLE.slice(1).forEach((point) => c.lineTo(...point));
    c.closePath();
    c.clip();
    halo(c, ROUND.x, ROUND.y, 4.6, '#ff9b4a', 0.8 * light, { grain });
    halo(c, ROUND.x, ROUND.y, 2.7, '#ffc070', 0.55 * light, { grain });
    for (let bx = -3.9; bx < 4; bx += 0.39) form(c, (q) => q.rect(bx, -9.8, 0.028, 10.3), rgba('#0d0b33', 0.55));
    // under the roof the light catches the ends of the rafters
    form(c, [[-4.6, -3.3], [0, -9.36], [4.6, -3.3], [4.6, -4.4], [0, -10.4], [-4.6, -4.4]], rgba('#0d0b33', 0.5));
    c.restore();
    // door with two steps and a small roof, on the left
    form(c, (q) => q.rect(-3.3, -0.12, 2.3, 0.5), '#3c3a8c', sh(0, 0.42, 0, -0.1, '#121040', 0.9));
    form(c, (q) => q.rect(-3.1, -0.34, 1.9, 0.3), '#4a489e', sh(0, 0, 0, -0.32, '#1a1852', 0.85));
    form(c, (q) => q.rect(-2.86, -2.7, 1.42, 2.38), '#5650a4', sh(-1.4, 0, -2.3, 0, '#2a2664', 0.9));
    form(c, (q) => q.rect(-2.74, -2.58, 1.18, 2.26), '#2b4b6e', sh(-1.5, 0, -2.6, 0, '#111d47', 0.9), sh(0, -0.3, 0, -1.6, '#0f1740', 0.7));
    form(c, (q) => { for (const [px, py] of [[-2.6, -2.44], [-2.1, -2.44], [-2.6, -1.36], [-2.1, -1.36]]) q.rect(px, py, 0.4, 0.86); }, rgba('#0f1740', 0.55));
    form(c, (q) => q.arc(-1.7, -1.4, 0.055, 0, TURN), P.g2);
    form(c, [[-3.35, -2.92], [-2.15, -3.72], [-0.95, -2.92], [-0.95, -2.74], [-3.35, -2.74]], '#1b1848', sh(-3.4, -3.6, -2.4, -3.1, '#6f7cdc', 0.7), sh(0, -4, 0, -3, '#ff9b4a', 0.4 * light));
    // a wide window beside it, everybody else is asleep
    form(c, (q) => q.rect(0.72, -2.75, 2.5, 1.5), '#5650a4', sh(3.4, 0, 1.6, 0, '#2a2664', 0.9));
    form(c, (q) => q.rect(0.86, -2.61, 2.22, 1.22), '#131743', sh(0.6, -2.9, 2.1, -1.5, '#4a5cb8', 0.75));
    form(c, (q) => { q.rect(1.92, -2.61, 0.09, 1.22); q.rect(0.86, -2.05, 2.22, 0.07); }, '#5650a4');
    form(c, (q) => q.rect(0.6, -1.27, 2.74, 0.14), '#6a66bd', sh(3.4, 0, 1.8, 0, '#2a2664', 0.8));
    // the round window: first what is behind it, then the cross, then the golden frame
    c.save();
    c.beginPath();
    c.arc(ROUND.x, ROUND.y, ROUND.r + 0.02, 0, TURN);
    c.clip();
    c.translate(ROUND.x, ROUND.y);
    if (inside) inside(c);
    else candlelight(c, t, { glow });
    if (bars > 0) {
      const long = 1.2 * clamp(bars);
      form(c, (q) => { q.rect(-0.036, -1.2, 0.072, long); q.rect(-0.036, 1.2 - long, 0.072, long); q.rect(-1.2, -0.036, long, 0.072); q.rect(1.2 - long, -0.036, long, 0.072); }, '#7d3b2c', sh(0.06, 0, -0.03, 0, '#4b1f33', 0.6));
    }
    c.restore();
    const picture = yearBand('gold', 300, 420);
    const half = (430 / 420) * ROUND.frame;
    c.drawImage(picture, ROUND.x - half, ROUND.y - half, 2 * half, 2 * half);
    // the roof hangs over it
    const slope = (out, high) => [[-4.98 - out, -3.62 - high], [0, -10.18 - high], [4.98 + out, -3.62 - high]];
    const [upper, lower] = [slope(0, 0.12), slope(0, -0.42)];
    form(c, [...upper, ...lower.toReversed()], '#1b1849', sh(-5.4, -7.2, -2.0, -5.4, '#7482e2', 0.85), sh(0, -9.3, 0, -5.8, '#0f0d38', 0.4));
    for (const side of [-1, 1]) form(c, limb([[side * 4.98, -3.2], [0, -9.76]], [0.03, 0.03], 8), rgba('#ffb060', 0.65 * light));
  });
}
