// The parking lot of the clinic from straight above, low evening sun from the lower left. NORMAL lies on the asphalt as white road paint, every letter as long as a car.
//   parking(ctx, t, { at: [x, y], leaps: [22.8, 23.6], … })   the whole picture: someone walks across with the phone at the ear, and the long shadow cannot keep still
//   lot(ctx, 'O')                                             only the ground with the word and the cars, a cached picture. A letter named here is left out
//   paint(ctx, colour, 'O')                                   only the word, drawn live, for a camera that flies in
//   LETTERS[i] = { char, x, w }, BASE, CAP                    where the letters lie: left edge and width, baseline, height in px
//   letterO(count, hole), BAR                                 outline of the O as points, and the upright of the L as [x, y, w, h]: a shape can start from there
//   walker(ctx, x, y, size, { look, t, calling })             a person from above, size = width of the shoulders in px, walks to the right
//   cheer(ctx, foot, long, { arms, hop, crouch, gap })        the shadow alone as an upright figure · joy(t, leaps) = what it does at time t
//   crowns()                                                  the blurred tree tops in front of the lens
import { art, blob, canvas, circlePts, clamp, form, H, limb, lin, memo, mix, mixHex, orb, osc, plate, prng, rgba, rrPts, s2, scaled, sh, soft, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { AMBER, WHO } from './look.mjs';

// ── the word ──
const SIZE = 500;
export const BASE = 868;
export const CAP = SIZE * 0.7;
const measured = memo('parking letters', () => {
  const [, ctx] = canvas(8, 8);
  const [gap, chars] = [14, [...'NORMAL']];
  const wide = chars.map((char) => widthOf(ctx, char, { size: SIZE }));
  let x = (W - wide.reduce((sum, w) => sum + w + gap, -gap)) / 2;
  return chars.map((char, i) => {
    const letter = { char, x, w: wide[i] };
    x += wide[i] + gap;
    return letter;
  });
});
export const LETTERS = measured;
export const paint = (ctx, colour = '#fdeedb', without = '') => {
  for (const { char, x } of LETTERS) if (char !== without) type(ctx, char, x, BASE, { size: SIZE, color: colour });
};
/** The upright of the L */
export const BAR = [LETTERS[5].x + SIZE * 0.075, BASE - CAP, SIZE * 0.062, CAP];
/** Clockwise from the top. hole: true = its inner outline */
export const letterO = (count = 96, hole = false) => memo(`parking O ${count} ${hole}`, () => {
  const { x, w } = LETTERS[1];
  const [picture, ctx] = canvas(Math.ceil(w), SIZE);
  type(ctx, 'O', 0, SIZE * 0.85, { size: SIZE, color: '#ffffff' });
  const { data, width, height } = ctx.getImageData(0, 0, picture.width, picture.height);
  const [cx, cy] = [w / 2, SIZE * 0.85 - CAP / 2];
  const outwards = Array.from({ length: SIZE }, (_, i) => i / 2);
  const search = hole ? outwards : outwards.toReversed();
  return Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (i / count) * 2 * Math.PI;
    for (const reach of search) {
      const [px, py] = [Math.round(cx + Math.cos(angle) * reach), Math.round(cy + Math.sin(angle) * reach)];
      if (px >= 0 && py >= 0 && px < width && py < height && data[(py * width + px) * 4 + 3] > 127) return [x + px, BASE - SIZE * 0.85 + py];
    }
    return [x + cx, BASE - SIZE * 0.85 + cy];
  });
});

// ── the ground ──
/** Direction in which all shadows fall */
const FALL = [0.3, -0.954];
const CARS = [ // x of the middle, y of the front, colour, lit edge
  [118, 206, '#3e5f86', '#f3d3b4'], [452, 176, '#d9c7b4', '#fff0d8'], [1452, 194, '#5b4a86', '#f6cdb4'], [1786, 214, '#2c6f74', '#f4dcb8'],
];
export const lot = (ctx, without = '') => ctx.drawImage(art(`parking lot ${without}`, W + 160, H + 160, (c) => {
  c.translate(80, 80);
  c.drawImage(plate(W + 160, H + 160, (x, y) => clamp(0.1 + 0.62 * (y / (H + 160)) ** 1.15 + 0.32 * (1 - x / (W + 160)) * (y / (H + 160)) - 0.1 * (x / W)),
    [[0, '#3a2f63'], [0.3, '#5f4577'], [0.6, '#96607a'], [0.85, '#c98570'], [1, '#e7a673']], { grain: 0.24 }), -80, -80);
  const random = prng(8);
  for (let i = 0; i < 900; i++) { // stones in the asphalt
    const [x, y, r] = [random() * (W + 160) - 80, random() * (H + 160) - 80, mix(0.8, 2.2, random())];
    form(c, [[x - r, y], [x, y - r], [x + r, y], [x, y + r]], rgba(random() < 0.5 ? '#2a2150' : '#ffd9b8', 0.32));
  }
  const crack = (points) => {
    c.save();
    c.lineJoin = 'round';
    c.lineWidth = 2.6;
    c.strokeStyle = rgba('#251c4a', 0.6);
    c.beginPath();
    trace(c, points, false);
    c.stroke();
    c.restore();
  };
  crack([[610, 1130], [640, 1050], [622, 985], [668, 930], [655, 890]]);
  crack([[1330, 262], [1300, 330], [1322, 372], [1286, 430], [1296, 470]]);

  // bays, seen from above, and the cars in them
  for (let x = -48; x < W + 100; x += 334) {
    form(c, rrPts(x - 5, -90, 10, 330, 3), '#f3d9cd', sh(x, 260, x, 0, '#7b5c86', 0.6));
  }
  form(c, rrPts(-90, 236, W + 180, 9, 3), rgba('#f3d9cd', 0.85));
  for (const [x, y, colour, edge] of CARS) car(c, x, y, colour, edge);

  // the word: thick paint, worn where the wheels go
  const [wordPic, w] = canvas(W, H);
  paint(w, undefined, without);
  w.globalCompositeOperation = 'source-atop';
  sh(0, 480, 0, 900, '#c9a4b4', 0.5)(w);
  const worn = prng(31);
  for (let i = 0; i < 26; i++) orb(mix(200, 1720, worn()), mix(520, 868, worn()), mix(40, 120, worn()), '#a96f7a', 0.34, 1)(w);
  w.globalCompositeOperation = 'destination-out';
  for (const [x0, y0, x1, y1] of [[250, 640, 560, 612], [1180, 800, 1460, 772], [930, 560, 1080, 700]]) {
    w.lineWidth = 2.4;
    w.beginPath();
    trace(w, [[x0, y0], [mix(x0, x1, 0.4), y0 - 14], [mix(x0, x1, 0.6), y1 + 12], [x1, y1]], false);
    w.stroke();
  }
  c.drawImage(wordPic, 0, 0);

  // a lamp post, all of it but the shadow is a dot
  const [lx, ly] = [1652, 470];
  form(c, [[lx - 5, ly], [lx + FALL[0] * 640 - 2, ly + FALL[1] * 640], [lx + FALL[0] * 640 + 2, ly + FALL[1] * 640], [lx + 6, ly]], rgba('#241a4d', 0.5));
  form(c, circlePts(lx, ly, 17, 24), '#2d2453', sh(lx - 14, ly + 14, lx + 4, ly - 6, AMBER.light, 0.9));
  // the roof of the clinic throws its shadow in from the right
  form(c, [[W + 80, 330], [W - 212, 1240], [W + 80, 1240]], rgba('#241a4d', 0.42));
  // a drain
  form(c, circlePts(388, 404, 42, 40), '#4c3a6b', orb(376, 420, 60, '#b47c82', 0.7), (q) => {
    for (let y = 370; y < 446; y += 14) form(q, rrPts(352, y, 72, 6, 3), '#261d4b');
  });
}), -80, -80);

/** A car from above, its front at y, 136 px wide and 324 long, its rear upwards out of the picture */
function car(c, x, y, colour, edge) {
  const [half, long] = [68, 330];
  const body = [[x - half, y - 58], [x - half + 7, y - 20], [x - half + 30, y - 4], [x, y], [x + half - 30, y - 4], [x + half - 7, y - 20], [x + half, y - 58], [x + half - 3, y - 180], [x + half, y - long + 40], [x + half - 18, y - long], [x - half + 18, y - long], [x - half, y - long + 40], [x - half + 3, y - 180]];
  form(c, (q) => blob(q, [...body.slice(0, 7), ...body.slice(7).map(([px, py]) => [px + 40, py - 60])].map(([px, py]) => [px + 26, py - 60])), rgba('#1d1545', 0.55));
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[x + side * 62, y - 118], [x + side * 84, y - 126], [x + side * 86, y - 138], [x + side * 62, y - 138]]), colour, side < 0 ? sh(x - 92, y - 110, x - 66, y - 134, edge, 0.95) : sh(x + 90, y - 140, x + 66, y - 120, '#17123e', 0.8));
  form(c, (q) => blob(q, body), colour, sh(x + half + 10, 0, x - 10, 0, '#17123e', 0.66), sh(x - half - 26, y + 40, x - half + 56, y - 76, edge, 0.95));
  for (const side of [-1, 1]) { // creases of the bonnet, lamps, side windows
    form(c, [[x + side * 34, y - 22], [x + side * 37, y - 22], [x + side * 46, y - 100], [x + side * 42, y - 100]], rgba('#17123e', 0.45));
    form(c, (q) => blob(q, [[x + side * 58, y - 26], [x + side * 46, y - 10], [x + side * 30, y - 8], [x + side * 42, y - 20]]), '#fff6df');
    form(c, [[x + side * 55, y - 128], [x + side * 58, y - 270], [x + side * 47, y - 262], [x + side * 45, y - 158]], '#161a40', side < 0 ? sh(x - 60, y - 120, x - 48, y - 200, AMBER.light, 0.6) : null);
  }
  form(c, (q) => blob(q, [[x - 54, y - 112, 1], [x, y - 99], [x + 54, y - 112, 1], [x + 43, y - 154, 1], [x, y - 147], [x - 43, y - 154, 1]]), '#161a40', sh(x - 60, y - 98, x + 20, y - 150, AMBER.light, 0.85));
  form(c, [[x - 45, y - 266], [x + 45, y - 266], [x + 50, y - 296], [x - 50, y - 296]], '#161a40', sh(x - 50, y - 266, x + 20, y - 296, AMBER.light, 0.4));
}

/** Tree tops close to the lens, out of focus: they frame the light. Belongs at (-80, -80, W + 160, H + 160) */
export const crowns = () => soft('parking crowns', W + 160, H + 160, (c) => {
  const random = prng(17);
  const crown = (cx, cy, r) => {
    for (let i = 0; i < 16; i++) {
      const [angle, away] = [random() * 6.28, r * 0.62 * Math.sqrt(random())];
      const [x, y, size] = [cx + Math.cos(angle) * away, cy + Math.sin(angle) * away, r * mix(0.3, 0.5, random())];
      form(c, circlePts(x, y, size, 26), '#1b1640', sh(x - size, y + size, x + size * 0.1, y - size * 0.1, '#a85d5a', 0.55));
    }
  };
  crown(30, 1150, 270);
  crown(2010, 1160, 220);
}, 16, 3);

// ── the person ──
/** calling 0..1 = the phone on its way to the ear. Steps fit a walk of 1.4 sizes per second */
export function walker(ctx, x, y, size, { look = WHO.you.look, t = 0, calling = 1 } = {}) {
  const step = Math.sin(t * 5.4);
  const { coat: [coat, lit, dark], skin: [skin], hair } = look;
  scaled(ctx, x, y, size / 100, (c) => {
    c.rotate(0.05 * Math.sin(t * 5.4 + 0.6));
    for (const side of [-1, 1]) form(c, circlePts(0, 0, 15, 18).map(([px, py]) => [px * 1.6 + side * step * 30 + 12, py + side * 17]), '#0f1236');
    form(c, (q) => blob(q, [[-24, -52], [14, -48], [27, -16], [27, 18], [13, 48], [-26, 52], [-38, 22], [-38, -22]]), coat, sh(-6, 66, 4, 4, lit, 0.95), sh(24, -76, 0, -14, dark, 0.8));
    // one arm swings, the other lifts the phone
    form(c, limb([[-4, 46], [6 - step * 18, 61], [16 - step * 32, 53]], [15, 13, 10], 14), coat, sh(0, 78, 0, 50, lit, 0.9));
    form(c, circlePts(20 - step * 36, 51, 8, 14), skin);
    const lift = (down, up) => down.map((value, i) => mix(value, up[i], calling));
    const palm = lift([20 + step * 36, -51], [24, -29]);
    form(c, limb([[-4, -46], lift([6 + step * 18, -61], [24, -62]), lift([16 + step * 32, -53], [22, -30])], [15, 14, 10], 14), coat, sh(0, -80, 0, -44, dark, 0.7));
    if (calling > 0.02) form(c, rrPts(palm[0] - 20, palm[1] - 7, 32, 10, 3), '#10143a');
    form(c, circlePts(...palm, 9, 14), skin);
    form(c, (q) => blob(q, [[-40, -17], [-24, -28], [-6, -22], [-6, 22], [-24, 28], [-40, 17]]), mixHex(coat, dark, 0.3), sh(-16, 36, -14, -2, lit, 0.8), sh(-10, -34, -24, 0, dark, 0.7)); // the hood hangs behind
    form(c, circlePts(3, 0, 25, 30), skin, sh(0, 30, 0, 0, '#ffd7a8', 0.7));
    form(c, (q) => blob(q, [[-25, 0], [-18, -20], [3, -26], [19, -18], [13, 0], [19, 18], [3, 26], [-18, 20]]), hair, sh(-12, 34, 0, 2, '#d99a78', 0.65));
  });
}

// ── the shadow ──
const turned = (points) => (points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) < 0 ? points.toReversed() : points);
/**
 * foot    [x, y] where the person stands · long = length of the shadow in px · dark 0..1
 * arms    0 hanging … 1 thrown up · hop 0..1 in the air, off the feet · crouch 0..1 before the leap and after it · kick -1..1 which leg flies out
 * gap     0..1 a small piece in the middle is missing, there the evening light gets through
 */
export function cheer(ctx, foot, long, { arms = 0, hop = 0, crouch = 0, kick = 0, gap = 0, dark = 0.72, t = 0 } = {}) {
  const [dx, dy] = FALL;
  const k = long / 1000;
  const low = 105 * crouch;
  const put = ([x, y]) => {
    const up = -y + 210 * hop;
    return [foot[0] + (x * 0.94 * -dy + up * dx) * k, foot[1] + (x * 0.94 * dx * 0.35 + up * dy) * k];
  };
  const tuck = clamp(hop * 1.3);
  const parts = [circlePts(8 * kick, -908 + low, 80, 26), [[-60, -838], [-122, -768], [-104, -610], [-158, -395], [158, -395], [104, -610], [122, -768], [60, -838]].map(([x, y]) => [x + 14 * kick * tuck * (y / -800), y + low])];
  for (const side of [-1, 1]) {
    const flies = tuck * (0.55 + 0.45 * side * kick);
    const heel = [side * mix(64, 190, flies), mix(0, -150, flies)];
    const knee = [side * (mix(56, 128, flies) + 70 * crouch), mix(-215, -262, flies) + low * 0.55];
    parts.push(limb([[side * 52, -440 + low], knee, heel], [54, 40, 27], 18), limb([[heel[0] - side * 4, heel[1] - 12], [heel[0] + side * 46, heel[1] - 8]], [25, 19], 8));
    const wave = arms * osc(t, 26, side, 2.6);
    const elbow = [side * mix(150, 206, arms), mix(-600, -912, arms) + low];
    const hand = [side * mix(138, 236, arms) + wave, mix(-440, -1146, arms) + low];
    parts.push(limb([[side * 96, -762 + low], elbow, hand], [44, 34, 28], 18), circlePts(hand[0], hand[1], 38, 16));
  }
  ctx.save();
  if (gap > 0.02) {
    const hole = circlePts(0, 0, 1, 30).map(([x, y]) => put([14 + x * 58 * gap, -585 + low + y * 44 * gap]));
    ctx.beginPath();
    ctx.rect(-200, -200, W + 400, H + 400);
    trace(ctx, hole);
    ctx.clip('evenodd');
  }
  ctx.fillStyle = rgba('#1c1444', dark);
  ctx.beginPath();
  for (const points of parts) trace(ctx, turned(points.map(put)));
  ctx.fill();
  ctx.restore();
}

/** What the shadow does at time t if it leaps at every time in `leaps`: it ducks, flies with its arms up, lands. [time, 0.4] = only a small hop with half the arms */
export function joy(t, leaps, { high = 1, long = 0.62 } = {}) {
  const state = { arms: 0, hop: 0, crouch: 0, kick: 0 };
  const list = leaps.map((leap) => (Array.isArray(leap) ? leap : [leap, 1]));
  list.forEach(([start, power], i) => {
    const u = lin(start, start + long, t);
    if (u > 0 && u < 1) {
      state.hop = power * high * 4 * u * (1 - u);
      state.kick = power * (i % 2 ? -1 : 1) * Math.sin(Math.PI * u);
    }
    state.crouch = Math.max(state.crouch, power * Math.sin(Math.PI * lin(start - 0.2, start + 0.04, t)), 0.9 * power * Math.sin(Math.PI * lin(start + long - 0.03, start + long + 0.26, t)));
    const rest = power < 1 ? 0 : 0.7; // after a real leap the arms stay up for a while, and until the next leap if that comes soon
    const next = power === 1 && list[i + 1]?.[0] - start < 1.6 ? list[i + 1][0] : null;
    state.arms = Math.max(state.arms, power * s2(lin(start - 0.14, start + 0.1, t)) * (1 - s2(next ? lin(next - 0.1, next, t) : lin(start + long + rest, start + long + rest + 0.5, t))));
  });
  return state;
}

/**
 * who     from WHO · at = [x, y] on the picture, walk by changing x · size = width of the shoulders in px
 * leaps   times at which the shadow leaps · high 0..1.4 how high · long = length of the shadow in px
 * gap     0..1 a small piece in the middle of the shadow is missing · calling 0..1 the phone is at the ear
 */
export function parking(ctx, t, { who = WHO.you, at = [960, 700], size = 80, leaps = [], high = 1, long = 470, gap = 0, calling = 1 } = {}) {
  lot(ctx);
  cheer(ctx, [at[0] + 2, at[1] - 4], long, { ...joy(t, leaps, { high }), gap, t });
  walker(ctx, at[0], at[1], size, { look: who.look, t, calling });
  ctx.drawImage(crowns(), -80, -80, W + 160, H + 160);
}
