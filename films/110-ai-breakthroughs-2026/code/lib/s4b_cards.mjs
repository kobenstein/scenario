// Row 4.28: the fine line punches a card out of the scan. On a workbench lie two cards with samples of paint, THE SPOT and RIGHT NEXT TO IT, almost the same grey.
// They change places, turn their backs on us, change places again, and nobody can say which was which.
import {
  art, form, H, lin, memo, mix, mixHex, plate, prng, resample, rrPts, s2, sh, soft, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { gateScene, lens, when as whenGate } from './s4b_gate.mjs';
import { camera, gloom, hair, onQuad, ROUND, scanAt, sheet, way } from './s4b_parts.mjs';
import { spotPts } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.28') - 0.05);
  return { a: s.r('4.28'), like: w('almost like'), around: w('around it'), trouble: w('the trouble'), e: s.r('4.29') };
};

// ── the bench, metres. The window stands behind us on the left ──
const cam = camera({ eye: [-0.42, 1.5, 1.12], at: [0.03, 0, -0.02], f: 1780, cx: 985, cy: 500 });
const at = (x, z, y = 0) => cam.put([x, y, z]).slice(0, 2);
const CARD = [0.4, 0.55];
const HOME = [[-0.31, 0.05], [0.33, -0.07]];
const TILT = [-0.1, 0.07];

const bench = () => art('4b bench', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  c.drawImage(memo('4b bench wood', () => plate(W + 160, H + 160, (x, y) => 0.2 + 0.42 * Math.exp(-((Math.hypot(x - 760, (y - 420) * 1.2) / 880) ** 2)), [[0, '#1c0f14'], [0.5, '#5f3524'], [1, '#a8683a']], { grain: 0.3, seed: 281 })), -80, -80);
  const random = prng(2801);
  for (let i = -7; i < 8; i++) { // planks run away from us to the right
    const z = i * 0.24;
    const [a, b, d, e] = [at(-3, z), at(3, z - 1.1), at(3, z - 1.1 + 0.24), at(-3, z + 0.24)];
    form(c, [a, b, d, e], null, sh(...a, ...e, i % 2 ? '#c98a54' : '#3a1e18', 0.16));
    form(c, [a, b, [b[0], b[1] + 4], [a[0], a[1] + 5]], '#1a0c10');
    for (let k = 0; k < 7; k++) { // the grain of the wood
      const [x0, long, off] = [mix(-1.6, 1.6, random()), mix(0.2, 0.9, random()), mix(0.03, 0.2, random())];
      const slope = (x) => z - ((x + 3) / 6) * 1.1 + off;
      c.lineWidth = mix(1.5, 4, random());
      c.strokeStyle = 'rgba(38,16,16,0.38)';
      c.beginPath();
      c.moveTo(...at(x0, slope(x0)));
      c.quadraticCurveTo(...at(x0 + long / 2, slope(x0 + long / 2) + 0.012), ...at(x0 + long, slope(x0 + long)));
      c.stroke();
    }
  }
  // the sun through a window with six panes
  for (const [px, pz] of [[-0.98, -0.62], [-0.28, -0.62], [0.42, -0.62], [-0.98, 0.02], [-0.28, 0.02], [0.42, 0.02]]) {
    const lean = (x, z) => at(x + 0.34 * (z + 0.62), z + 0.12 * x);
    const pane = [lean(px, pz), lean(px + 0.62, pz), lean(px + 0.62, pz + 0.56), lean(px, pz + 0.56)];
    c.save();
    c.globalCompositeOperation = 'screen';
    form(c, pane, '#8a5326', sh(...pane[0], ...pane[2], '#ffd9a0', 0.55));
    c.restore();
  }
}, 1);

/** A tin of paint with a brush across it, behind on the right */
const tin = () => art('4b tin', 620, 560, (c) => {
  form(c, (q) => { q.moveTo(330, 330); q.lineTo(610, 420); q.lineTo(610, 520); q.lineTo(230, 440); q.closePath(); }, null, sh(240, 380, 620, 480, '#160a10', 0.75));
  form(c, [[90, 150], [370, 150], [360, 400], [330, 430], [230, 446], [130, 430], [100, 400]], '#6b7186', sh(80, 0, 230, 0, '#e8edf6', 0.9), sh(380, 0, 230, 0, '#23273d', 0.95));
  form(c, [[92, 214], [368, 214], [362, 356], [98, 356]], '#d8cdb8', sh(80, 0, 220, 0, '#fff6e2', 0.9), sh(380, 0, 220, 0, '#62567a', 0.85));
  form(c, (q) => q.ellipse(230, 150, 140, 46, 0, 0, 7), '#aab0c2', sh(90, 130, 300, 170, '#ffffff', 0.8));
  form(c, (q) => q.ellipse(230, 153, 118, 36, 0, 0, 7), '#8b90a6', sh(330, 170, 160, 140, '#5f6580', 0.7));
  form(c, [[60, 60], [82, 44], [330, 158], [318, 178]], '#b8743c', sh(60, 40, 90, 110, '#ffd79c', 0.8));
  form(c, [[300, 146], [336, 138], [392, 176], [366, 206], [312, 182]], '#8b90a6', sh(300, 130, 350, 190, '#c9cede', 0.6));
}, 1.2);

const GREY = ['#8a8fa5', '#9196ab'];
/** A card with a sample of paint, both sides. face = the word on it, null = its back, all of one colour */
const PX = [600, 825];
const card = (i, face) => art(`4b card ${i} ${face}`, ...PX, (c) => {
  const strip = face ? 190 : 0;
  form(c, (q) => q.roundRect(0, 0, ...PX, 22), '#f1eadb', sh(600, 825, 260, 420, '#b9aec4', 0.55));
  form(c, (q) => q.roundRect(26, 26, 548, PX[1] - 52 - strip, 12), GREY[i], sh(0, 0, 420, 560, mixHex(GREY[i], '#ffffff', 0.32), 0.5), sh(620, 700, 300, 380, mixHex(GREY[i], '#1f2340', 0.35), 0.35));
  if (!face) return;
  const size = Math.min(58, (58 * 520) / widthOf(c, face, { size: 58, font: 'sans', weight: 700 }));
  type(c, face, 300, PX[1] - 92, { size, font: 'sans', weight: 700, align: 'center', color: '#2a2740' });
  form(c, [[210, PX[1] - 58], [390, PX[1] - 58], [390, PX[1] - 53], [210, PX[1] - 53]], '#b8ad9c');
}, 1.1);
const WORDS = ['THE SPOT', 'RIGHT NEXT TO IT'];

/** Corners of a card on the screen. [x, z] = its middle, y = how high it floats, spin = turned on the bench, flip in radians round its long axis */
function cornersOf({ x, z, y, spin, flip }, grow = 0) {
  const [hw, hh] = [CARD[0] / 2 + grow, CARD[1] / 2 + grow];
  return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([a, b]) => {
    const across = a * Math.cos(flip);
    const up = y + a * Math.sin(flip);
    return cam.put([x + across * Math.cos(spin) - b * Math.sin(spin), Math.max(0.002, up), z + across * Math.sin(spin) + b * Math.cos(spin)]).slice(0, 2);
  });
}
/** Where card i is at time t. Three times they walk round each other, on the first round they turn over */
function placeOf(i, t, m) {
  const starts = [m.around + 0.42, m.trouble - 0.02, m.trouble + 0.5];
  const DUR = 0.56;
  const rounds = starts.map((start) => s2(lin(start, start + DUR, t)));
  const turn = Math.PI * (rounds[0] + rounds[1] + rounds[2]) * -1;
  const mid = [(HOME[0][0] + HOME[1][0]) / 2, (HOME[0][1] + HOME[1][1]) / 2];
  const arm = [(HOME[0][0] - HOME[1][0]) / 2, (HOME[0][1] - HOME[1][1]) / 2].map((v) => v * (i ? -1 : 1));
  const [cx, cz] = [Math.cos(turn), Math.sin(turn)];
  const lift = rounds.reduce((sum, u, k) => sum + Math.sin(Math.PI * u) * ((k + i) % 2 ? 0.05 : 0.2), 0);
  const flip = Math.PI * s2(lin(starts[0] + 0.05 + 0.06 * i, starts[0] + 0.5 + 0.06 * i, t)) * (i ? 1 : -1);
  const come = i ? s2(lin(m.like - 0.42, m.like + 0.12, t)) : 1; // the second card slides in on "like"
  return {
    x: mid[0] + arm[0] * cx - arm[1] * cz + mix(1.5, 0, come), z: mid[1] + arm[1] * cx + arm[0] * cz * 0.62 - mix(0.5, 0, come),
    y: lift + 0.2 * Math.abs(Math.sin(flip)), spin: mix(TILT[i], TILT[1 - i], (1 - cx) / 2) + mix(0.5, 0, come), flip,
  };
}
function drawCard(ctx, i, place) {
  const quad = cornersOf(place);
  const y = place.y;
  const shade = cornersOf({ ...place, y: 0 }).map(([px, py]) => [px + 10 + 420 * y, py + 9 + 300 * y]);
  form(ctx, shade, '#160810', () => {});
  const back = Math.cos(place.flip) < 0;
  const order = back ? [quad[1], quad[0], quad[3], quad[2]] : quad;
  if (Math.abs(Math.cos(place.flip)) > 0.02) onQuad(ctx, card(i, back ? null : WORDS[i]), order, { nu: 6, nv: 6 });
  form(ctx, [quad[3], quad[2], [quad[2][0], quad[2][1] + 4], [quad[3][0], quad[3][1] + 4]], '#8f8496');
}
const fan = () => soft('4b fan', 900, 700, (c) => {
  const tones = ['#5b6480', '#a07f7a', '#c4a878', '#6f8c86', '#8f7aa6', '#7d91b4'];
  tones.forEach((tone, i) => {
    c.save();
    c.translate(60, 690);
    c.rotate(0.12 + i * 0.17);
    form(c, (q) => q.roundRect(-70, -640, 170, 660, 14), '#e9dfcc', sh(110, 0, -30, 0, '#5d4a5e', 0.8));
    form(c, (q) => q.roundRect(-56, -626, 142, 460, 8), tone, sh(-60, -600, 90, -200, '#fff2d8', 0.35), sh(110, 0, 0, 0, '#20183a', 0.6));
    c.restore();
  });
}, 9, 2);

function benchOnly(ctx, t) {
  ctx.drawImage(bench(), -80, -80);
  ctx.drawImage(tin(), 1420, -26, 560, 506);
}
const nearFan = (ctx, t, m) => ctx.drawImage(fan(), -190 + 10 * Math.sin(t * 0.5), 560 + 22 * s2(lin(m.a, m.e, t)), 760, 600);

/** The camera comes closer all the time: how much larger the bench gets, and how far it glides */
const PUSH = { zoom: 0.15, x: 40, y: 14 };
/** without = the card that is on its way and drawn by a transition */
export function cards(ctx, t, s, { without = -1 } = {}) {
  const m = when(s);
  const push = lin(m.a, m.e + 0.6, t);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(1 + PUSH.zoom * push, 1 + PUSH.zoom * push);
  ctx.translate(-W / 2 - PUSH.x * push, -H / 2 + PUSH.y * push);
  benchOnly(ctx, t);
  const places = [placeOf(0, t, m), placeOf(1, t, m)];
  const order = places[0].y > places[1].y + 0.004 || (Math.abs(places[0].y - places[1].y) < 0.004 && places[0].z > places[1].z) ? [1, 0] : [0, 1];
  for (const i of order) if (i !== without) drawCard(ctx, i, places[i]);
  ctx.restore();
  nearFan(ctx, t, m);
  gloom(ctx, 860, 430, { a: 0.55, near: 380, far: 1280, tone: '#4a2c4c' });
}
/** Corners on the screen of the card that lies on the left at the end, for the way into the body */
export function lastCard(t, s) {
  const m = when(s);
  const push = lin(m.a, m.e + 0.6, t);
  const k = 1 + PUSH.zoom * push;
  return { i: placeOf(0, t, m).x < 0 ? 0 : 1, quad: (i) => cornersOf(placeOf(i, t, m)).map(([x, y]) => [W / 2 + (x - W / 2 - PUSH.x * push) * k, H / 2 + (y - H / 2 + PUSH.y * push) * k]) };
}

// ── 4.27 ⇒ 4.28: for a moment still nothing moves, then the line becomes the edge of a card, and the card falls through its own hole onto the bench ──
const HOLD = 0.24;
export const punchOut = way(0, 1.5, (ctx, u, { before, after, t, s, next }) => {
  if (u <= HOLD) return before(ctx);
  if (u >= 1) return after(ctx);
  const g = whenGate(s);
  const { w, spot } = lens(t, g);
  const ring = resample(spotPts(...scanAt(spot, w), w, ROUND, 96), 160);
  const [wide, high] = [330, 452];
  const rect = rrPts(spot[0] - wide / 2, spot[1] - high * 0.46, wide, high, 14, 160);
  const e = s2(lin(HOLD, 0.42, u));
  const turned = alignStart(ring, rect);
  const outline = turned.map(([x, y], i) => [mix(x, rect[i][0], e), mix(y, rect[i][1], e)]);
  const fall = s2(lin(0.42, 0.99, u)); // slow enough that the hole grows by an eighth from picture to picture
  if (fall <= 0) {
    gateScene(ctx, t, s, {
      instead: (c) => {
        scanPiece(c, outline, e);
        hair(c, outline, 1, { wide: mix(7.5, 5.5, e), glow: 0.25 * (1 - e) });
      },
    });
    return null;
  }
  // the bench below, seen through the hole, and the card on its way down
  cards(ctx, t, next, { without: 0 });
  const goal = lastCard(t, next).quad(0);
  const from = [0, 1, 2, 3].map((i) => rect0(spot, wide, high, i));
  const quad = from.map((p, i) => [mix(p[0], goal[i][0], fall), mix(p[1], goal[i][1], fall)]);
  form(ctx, goal.map(([x, y]) => [x + 10 + 150 * (1 - fall), y + 9 + 110 * (1 - fall)]), `rgba(22,8,16,${0.75 * s2(lin(0.3, 1, fall))})`);
  onQuad(ctx, card(0, WORDS[0]), quad, { nu: 6, nv: 6 });
  // the scan flies past us with a hole in it
  const size = Math.exp(Math.log(8.4) * fall);
  const picture = sheet(2, (c) => {
    c.save();
    c.translate(spot[0], spot[1]);
    c.scale(size, size);
    c.translate(-spot[0], -spot[1]);
    gateScene(c, t, s, { instead: () => {} });
    c.restore();
    c.globalCompositeOperation = 'destination-out';
    form(c, rect.map(([x, y]) => [spot[0] + (x - spot[0]) * size, spot[1] + (y - spot[1]) * size]), '#000000');
  });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.78, 1, fall));
  ctx.drawImage(picture, 0, 0);
  hair(ctx, rect.map(([x, y]) => [spot[0] + (x - spot[0]) * size, spot[1] + (y - spot[1]) * size]), 1, { wide: 5.5, glow: 0 });
  ctx.restore();
  return null;
});
const rect0 = (spot, wide, high, i) => [spot[0] + (i === 1 || i === 2 ? wide / 2 : -wide / 2), spot[1] - high * 0.46 + (i > 1 ? high : 0)];
/** Both outlines start at the top and run clockwise */
function alignStart(points, like) {
  let best = 0;
  points.forEach(([x, y], i) => { if (y < points[best][1]) best = i; });
  const from = [...points.slice(best), ...points.slice(0, best)];
  const clockwise = (list) => list.reduce((sum, [x, y], i) => { const [a, b] = list[(i + 1) % list.length]; return sum + (a - x) * (b + y); }, 0) < 0;
  return clockwise(from) === clockwise(like) ? from : [from[0], ...from.slice(1).reverse()];
}
/** The piece inside the line turns into one plain grey and gets its white strip */
function scanPiece(ctx, outline, a) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const [x0, y0, x1, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  ctx.drawImage(card(0, WORDS[0]), x0, y0, x1 - x0, y1 - y0);
  ctx.restore();
}
