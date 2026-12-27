// 3.16–3.18 · How such a film is made: a stencil and blue paint, a stencil and gold, and there is the airfield with you. A last stencil writes the title of the poster. Then the note with the needle.
import {
  art, blob, c3o, canvas, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, prng, rgba, s2, sh, spline, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { timesOf } from './passage.mjs';
import { PIN, pinnedNote } from './pinned_note.mjs';
import { type } from './s3_teile.mjs';
import { gripAtTheEnd, groundAlone, wandInHand } from './s3_wand.mjs';

const PAPER = { x: 960, y: 456, wide: 1250, high: 806, tilt: -0.028 };
const PICTURE = { x: -585, y: -363, wide: 1170, high: 548 }; // seen from the middle of the paper
const TITLE = { x: -585, y: 196, wide: 1170, high: 180 };
const PAINTS = [['#2f55c8', '#9fc0ff', '#16277c'], ['#ffd884', '#fffbe2', '#cf8a3a'], ['#1d2a7c', '#8b9cf0', '#0c1248']]; // blue, gold, and the ink of the title
const COAT = ['#f2a91c', '#ffe08a', '#a85f14']; // yours, on the stencil for the gold
const LAST = 2; // the stencil with the title

/** When what happens in 3.16 to 3.18. A pass = { come, lies: the stencil, from, till: the paint, gone: the stencil is away } */
export function stencilPlan(s) {
  const own = s.id === '3.16';
  const a = own ? s.a : s.r('3.16');
  const w = (word) => s.T.G(word, 0, a);
  const share = w('share');
  const passes = [
    { come: a - 9, lies: a - 8, from: a + 0.2, till: a + 0.74, gone: a + 1.24 }, // the light of 3.15 has painted most of it already
    { come: a + 0.92, lies: a + 1.4, from: a + 1.42, till: a + 2.06, gone: a + 2.52 },
    { come: share - 0.46, lies: share + 0.12, from: share + 0.16, till: share + 0.62, gone: share + 0.98 },
  ];
  return { a, passes, soon: w('soon'), note: w('waitlist') - 0.12, pin: w('pinned') + 0.03, end: own ? s.b : s.r('3.19') };
}

// ── the picture, taken apart into its paints ──
const YOU = { x: 585, y: 540, h: 212 };
/** Path of somebody from behind with both arms up. part: 'coat' | 'rest' | 'wands' */
function figure(q, { x, y, h }, part, grow = 0) {
  const at = (px, py) => [x + px * h, y + py * h];
  const g = grow / h;
  const thick = (points, radii) => {
    const line = limb(points.map(([px, py]) => at(px, py)), radii.map((r) => (r + g) * h));
    q.moveTo(...line[0]);
    line.slice(1).forEach((point) => q.lineTo(...point));
    q.closePath();
  };
  if (part === 'coat') {
    blob(q, [at(-0.15 - g, -0.77), at(-0.07, -0.85 - g), at(0.07, -0.85 - g), at(0.15 + g, -0.77), at(0.17 + g, -0.5), [...at(0.2 + g, -0.25 + g), 1], [...at(-0.2 - g, -0.25 + g), 1], at(-0.17 - g, -0.5)]);
    for (const side of [-1, 1]) thick([[side * 0.12, -0.76], [side * 0.26, -0.84], [side * 0.36, -0.99]], [0.055, 0.05, 0.037]);
  } else if (part === 'rest') {
    const [hx, hy] = at(0, -0.93);
    q.moveTo(hx + 0.076 * h, hy);
    q.ellipse(hx, hy, (0.072 + g) * h, (0.085 + g) * h, 0, 0, 7);
    for (const side of [-1, 1]) {
      thick([[side * 0.075, -0.27], [side * 0.075, -0.02]], [0.055, 0.045]);
      thick([[side * 0.378, -1.02], [side * 0.4, -1.055]], [0.034, 0.034]);
    }
  } else {
    for (const side of [-1, 1]) thick([[side * 0.425, -1.09], [side * 0.6, -1.33]], [0.026, 0.028]);
  }
}
const DISC = { x: 585, y: 158, r: 146 };
const SPAN = 2.42; // px per unit of the plane
/** The plane from the front as a path, k = px per metre of its span / 100 */
function plane(q, { x, y }, k, grow = 0) {
  const round = (px, py, r) => {
    q.moveTo(x + px * k + r * k + grow, y + py * k);
    q.arc(x + px * k, y + py * k, r * k + grow, 0, 7);
  };
  round(0, 0, 9.5);
  const wing = (points) => {
    q.moveTo(x + points[0][0] * k, y + points[0][1] * k - grow);
    points.slice(1).forEach(([px, py], i) => q.lineTo(x + px * k, y + py * k + (i > 0 ? grow : -grow)));
    q.closePath();
  };
  wing([[-56, -9.5], [0, -7], [56, -9.5], [56, -8], [0, -1.5], [-56, -8]]);
  wing([[-1.4, -24], [1.4, -24], [1.8, -8], [-1.8, -8]]);
  for (const px of [-37, -19, 19, 37]) round(px, -2.4, 4.3);
}
const HORIZON = 372;
/** The people of the crowd in the picture, from the horizon to us: [x, y of the head, radius] */
const crowdOf = () => {
  const random = prng(58);
  const rows = [[380, 4, 13], [390, 6, 20], [406, 9, 30], [431, 13, 46], [470, 18, 70]];
  return rows.flatMap(([y, r, step], row) => {
    const list = [];
    for (let x = -20 + step * random(); x < 1190; x += step * (0.9 + 0.35 * random())) if (row < 3 || Math.abs(x - YOU.x) > (row < 4 ? 88 : 118)) list.push([x, y + r * (random() - 0.5), r * (0.92 + 0.16 * random()), random()]);
    return list;
  });
};
function person(q, [x, y, r], grow = 0) {
  q.moveTo(x + 0.92 * r + grow, y);
  q.ellipse(x, y, 0.92 * r + grow, r * 1.1 + grow, 0, 0, 7);
  const [wide, top] = [2.15 * r + grow, y + 1.32 * r - grow]; // neck, shoulders, coat
  q.moveTo(x - wide, y + 11 * r);
  q.lineTo(x - wide, top + 1.5 * r);
  q.bezierCurveTo(x - wide, top + 0.4 * r, x - 0.9 * r - grow, top + 0.12 * r, x - 0.42 * r - grow, top - 0.1 * r);
  q.lineTo(x - 0.42 * r - grow, y + 0.4 * r);
  q.lineTo(x + 0.42 * r + grow, y + 0.4 * r);
  q.lineTo(x + 0.42 * r + grow, top - 0.1 * r);
  q.bezierCurveTo(x + 0.9 * r + grow, top + 0.12 * r, x + wide, top + 0.4 * r, x + wide, top + 1.5 * r);
  q.lineTo(x + wide, y + 11 * r);
  q.closePath();
}
const erase = (c, path) => {
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.fillStyle = '#000';
  c.beginPath();
  path(c);
  c.fill();
  c.restore();
};
/** One paint of the picture. crisp: as the hole in the stencil, without grain */
const layer = (i, crisp = false) => art(`print ${i} ${crisp}`, PICTURE.wide, PICTURE.high, (c) => {
  const [base, lit, dark] = PAINTS[i];
  const paint = (path, ...steps) => form(c, path, base, ...(crisp ? [] : steps));
  if (i === 0) {
    paint((q) => q.rect(0, 0, PICTURE.wide, HORIZON - 6), sh(0, 0, 0, 250, dark, 0.95), sh(0, HORIZON, 0, 210, lit, 0.7));
    erase(c, (q) => q.arc(DISC.x, DISC.y, DISC.r, 0, 7));
    const random = prng(12);
    erase(c, (q) => {
      for (let n = 0; n < 46; n++) {
        const [x, y, r] = [random() * PICTURE.wide, random() ** 1.4 * 250, 1.1 + 2.3 * random() ** 2];
        if (Math.hypot(x - DISC.x, y - DISC.y) < DISC.r + 10) continue;
        q.moveTo(x + r, y);
        q.arc(x, y, r, 0, 7);
      }
    });
    paint((q) => plane(q, DISC, SPAN), sh(0, DISC.y + 40, 0, DISC.y - 40, dark, 0.8));
    for (const one of crowdOf()) { // each with a thin line of paper round it
      erase(c, (q) => person(q, one, 1.3 + one[2] * 0.09));
      paint((q) => person(q, one), sh(0, one[1] + 9 * one[2], 0, one[1], dark, 0.85), sh(one[0], one[1] - 1.4 * one[2], one[0], one[1] + 0.4 * one[2], lit, 0.45));
    }
    erase(c, (q) => figure(q, YOU, 'coat', 3.5));
    erase(c, (q) => figure(q, YOU, 'rest', 3));
    erase(c, (q) => figure(q, YOU, 'wands', 3));
    paint((q) => figure(q, YOU, 'rest'), sh(0, YOU.y, 0, YOU.y - 60, dark, 0.8));
  } else {
    paint((q) => q.arc(DISC.x, DISC.y, DISC.r, 0, 7), sh(DISC.x, DISC.y + 150, DISC.x, DISC.y - 60, dark, 0.7), sh(DISC.x, DISC.y - 150, DISC.x, DISC.y, lit, 0.9));
    erase(c, (q) => plane(q, DISC, SPAN, 2.6));
    paint((q) => {
      for (const [x, y, r, chance] of crowdOf()) if (r > 9 && chance > 0.25) for (const side of [-1, 1]) if (chance > 0.6 || side > 0) {
        const [px, py] = [x + side * 1.75 * r, y - 0.2 * r];
        const line = limb([[px, py], [px + side * 0.7 * r, py - 3 * r]], [0.3 * r, 0.32 * r]);
        q.moveTo(...line[0]);
        line.slice(1).forEach((point) => q.lineTo(...point));
        q.closePath();
      }
    });
    paint((q) => figure(q, YOU, 'wands'));
    erase(c, (q) => figure(q, YOU, 'coat', 4));
    form(c, (q) => figure(q, YOU, 'coat'), COAT[0], ...(crisp ? [] : [sh(YOU.x + 60, YOU.y, YOU.x - 10, YOU.y - 120, COAT[2], 0.75), sh(YOU.x - 60, YOU.y - 200, YOU.x, YOU.y - 120, COAT[1], 0.9)]));
  }
}, 1);
/** The title of the poster, letters with the bridges that a stencil needs */
const title = (crisp = false) => art(`print title ${crisp}`, TITLE.wide, TITLE.high, (c) => {
  const style = { size: 182, font: 'sans', weight: 700, sp: 0 };
  const widths = [...'SOON'].map((letter) => widthOf(c, letter, style));
  let x = (TITLE.wide - widths.reduce((sum, w) => sum + w, 0) - 3 * 74) / 2;
  [...'SOON'].forEach((letter, i) => {
    type(c, letter, x, 152, { ...style, color: PAINTS[LAST][0] });
    if (letter === 'O') erase(c, (q) => q.rect(x + widths[i] / 2 - 5, 0, 10, TITLE.high)); // without these bridges the middle of an O would fall out of the card
    x += widths[i] + 74;
  });
  if (!crisp) {
    c.save();
    c.globalCompositeOperation = 'source-atop';
    form(c, (q) => q.rect(0, 0, TITLE.wide, TITLE.high), null, sh(0, 0, 0, 120, '#4c62d8', 0.75));
    c.restore();
  }
}, 1);
const CARD = ['#7a6cc0', '#c4b8f4', '#40357f'];
const placeOf = (i) => (i === LAST ? TITLE : PICTURE);
const printOf = (i, crisp) => (i === LAST ? title(crisp) : layer(i, crisp));
/** The stencil for paint i: a sheet of card with the holes, already stained by its paint */
const stencil = (i) => art(`stencil ${i}`, placeOf(i).wide + 120, placeOf(i).high + 100, (c) => {
  const place = placeOf(i);
  const [w, h] = [place.wide + 120, place.high + 100];
  const holes = printOf(i, true);
  form(c, (q) => q.roundRect(0, 0, w, h, 14), CARD[0], sh(w, h, w * 0.2, h * 0.1, CARD[2], 0.6), sh(0, 0, w * 0.35, h * 0.5, CARD[1], 0.75));
  // the paint has gone over the edges of the holes
  const stain = [[[300, 160, 420], [800, 200, 460], [600, 480, 520]], [[645, 210, 300], [330, 480, 260], [645, 430, 230], [960, 480, 260]], [[330, 130, 210], [630, 130, 230], [930, 130, 210]]][i];
  c.save();
  c.globalCompositeOperation = 'source-atop';
  for (const [x, y, r] of stain) halo(c, x, y, r, PAINTS[i][0], 0.75, { op: 'source-atop', grain: 0.6 });
  c.restore();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.drawImage(holes, 60, 50);
  c.restore();
  form(c, circlePts(w / 2 - 260, 25, 11, 24), '#2a2264');
  form(c, circlePts(w / 2 + 260, 25, 11, 24), '#2a2264');
}, 1);

// ── the table ──
const table = () => art('stencil table', W + 160 + PAN, H + 160, (c) => {
  const [w, h] = [W + 160 + PAN, H + 160];
  form(c, (q) => q.rect(0, 0, w, h), '#20306b', sh(w, h, w * 0.35, h * 0.2, '#0d1440', 0.95), sh(0, 0, w * 0.5, h * 0.75, '#5a78c4', 0.7));
  c.save(); // a cutting mat with its fine grid
  c.translate(w / 2, h / 2);
  c.rotate(0.05);
  for (let k = -28; k <= 28; k++) {
    form(c, (q) => q.rect(k * 60, -1100, k % 5 ? 1.6 : 3.4, 2200), rgba('#a9c4ff', k % 5 ? 0.17 : 0.34));
    form(c, (q) => q.rect(-1700, k * 60, 3400, k % 5 ? 1.6 : 3.4), rgba('#a9c4ff', k % 5 ? 0.17 : 0.34));
  }
  c.restore();
  // what has been cut out lies around: the plane, you
  const piece = (x, y, turn, path) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.save();
    c.translate(12, 15);
    form(c, path, rgba('#080c30', 0.55));
    c.restore();
    form(c, path, CARD[0], sh(120, 150, -60, -60, CARD[2], 0.8), sh(-140, -150, 0, 10, CARD[1], 0.9));
    c.restore();
  };
  piece(212, 236, -0.32, (q) => plane(q, { x: 0, y: 0 }, 2.9));
  piece(1880, 370, 0.42, (q) => { for (const part of ['coat', 'rest']) figure(q, { x: 0, y: 150, h: 300 }, part); });
  piece(196, 930, 0.5, (q) => q.arc(0, 0, 118, 0, 7));
  piece(1925, 975, -0.5, (q) => plane(q, { x: 0, y: 0 }, 1.9));
  piece(2330, 250, 0.7, (q) => plane(q, { x: 0, y: 0 }, 2.6));
}, 1);
/** The empty sheet of the poster */
const sheet = () => art('stencil sheet', PAPER.wide + 60, PAPER.high + 60, (c) => {
  form(c, (q) => q.rect(38, 42, PAPER.wide, PAPER.high), rgba('#070b2c', 0.5));
  form(c, (q) => q.rect(14, 12, PAPER.wide, PAPER.high), '#f6eeda', sh(PAPER.wide, PAPER.high, PAPER.wide * 0.2, PAPER.high * 0.1, '#b9abd2', 0.65), sh(0, 0, PAPER.wide * 0.4, PAPER.high * 0.5, '#ffffff', 0.8));
}, 1);

/** Where the paint falls during pass i, on the screen */
const LANES = [
  [[330, 170], [620, 520], [900, 170], [1200, 520], [1590, 190]],
  [[1510, 500], [1200, 360], [960, 220], [930, 470], [640, 520], [390, 490]],
  [[430, 770], [700, 740], [960, 760], [1240, 730], [1540, 720]],
];
const BEGIN = [0.6, 0, 0]; // from this point of its lane the can does the work
const laneAt = (i, u) => {
  const line = spline(LANES[i], 60);
  const at = clamp(u) * (line.length - 1);
  const k = Math.min(line.length - 2, Math.floor(at));
  return [0, 1].map((axis) => mix(line[k][axis], line[k + 1][axis], at - k));
};
/** The print of pass i as far as the can has come: its edge is as soft as the mist */
function wet(i, spray) {
  const place = placeOf(i);
  const [picture, c] = memo(`wet paint ${i === LAST}`, () => canvas(place.wide, place.high));
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, picture.width, picture.height);
  c.restore();
  c.save();
  const [cos, sin] = [Math.cos(-PAPER.tilt), Math.sin(-PAPER.tilt)];
  const reach = i === LAST ? 190 : 330;
  const count = Math.max(1, Math.round(spray * 22));
  for (let k = 0; k <= count; k++) {
    const [x, y] = laneAt(i, (spray * k) / count);
    const [dx, dy] = [x - PAPER.x, y - PAPER.y];
    halo(c, dx * cos - dy * sin - place.x, dx * sin + dy * cos - place.y, reach, '#ffffff', 1, { op: 'source-over', grain: 0.7 });
  }
  const rest = s2(lin(0.8, 1, spray)); // the last thin places close
  if (rest > 0) form(c, (q) => q.rect(0, 0, place.wide, place.high), rgba('#ffffff', rest));
  c.globalCompositeOperation = 'source-in';
  c.drawImage(printOf(i), 0, 0);
  c.restore();
  return picture;
}
const NOZZLE = [-266, 42]; // from the grip to the nozzle, at the size of 3.16
const SIZE = 0.62;
const AIM = [-108, 66]; // from the nozzle to the paint on the paper

/** How far pass i is: land 0..1 = the stencil comes and lies, spray 0..1 = its lane is painted so far, lift 0..1 = it is taken away */
function passAt(plan, i, t) {
  const { come, lies, from, till, gone } = plan.passes[i];
  const painted = lin(from, till, t);
  return { land: lin(come, lies, t), spray: painted <= 0 && i > 0 ? 0 : mix(BEGIN[i], 1, painted), lift: lin(till + 0.04, gone, t) };
}
const OUT = [2010, 1240]; // here the hand is no longer in the picture
/** The hand with the can: where the paint falls, whether it comes out, and which paint. For every pass it brings a new can */
function canAt(plan, t) {
  const i = Math.max(0, plan.passes.findIndex(({ till }) => t < till + 0.36));
  if (t >= plan.passes[LAST].till + 0.36) return { at: OUT, on: 0, paint: PAINTS[LAST], gone: true };
  const { from, till } = plan.passes[i];
  const painted = lin(from, till, t);
  const away = i > 0 && t < from ? 1 - s2(lin(from - 0.42, from, t)) : s2(lin(till, till + 0.36, t));
  const lane = laneAt(i, mix(BEGIN[i], 1, painted));
  return { at: [mix(lane[0], OUT[0], away), mix(lane[1], OUT[1], away) - 60 * Math.sin(Math.PI * away)], on: painted > 0 && painted < 1 ? Math.min(1, 9 * painted, 9 * (1 - painted)) : 0, paint: PAINTS[i], gone: away >= 1 };
}
/** Where the hand holds the can when its paint hits the paper at `at`: [x, y] */
export const gripOf = (at) => [at[0] - AIM[0] - NOZZLE[0], at[1] - AIM[1] - NOZZLE[1]];

/** Where the stencils come from and where they go: [px, px, radians] */
const WAYS = [[[0, 0, 0], [-1900, -620, -0.24]], [[1850, 150, 0.16], [1900, -560, 0.24]], [[90, 620, 0.12], [-120, 640, -0.1]]];
/** The table with everything on it. hand: false = without the can */
export function workbench(ctx, t, plan, { hand = true } = {}) {
  ctx.drawImage(table(), -80, -80);
  ctx.save();
  ctx.translate(PAPER.x, PAPER.y);
  ctx.rotate(PAPER.tilt);
  ctx.drawImage(sheet(), -PAPER.wide / 2 - 14, -PAPER.high / 2 - 12);
  ctx.restore();
  const onPaper = (draw) => {
    ctx.save();
    ctx.translate(PAPER.x, PAPER.y);
    ctx.rotate(PAPER.tilt);
    draw(ctx);
    ctx.restore();
  };
  for (let i = 0; i <= LAST; i++) {
    const { land, spray, lift } = passAt(plan, i, t);
    if (land <= 0) continue;
    const place = placeOf(i);
    if (spray >= 1) onPaper((c) => c.drawImage(printOf(i), place.x, place.y));
    else if (spray > 0) onPaper((c) => c.drawImage(wet(i, spray), place.x, place.y));
    if (lift >= 1) continue;
    const [comes, goes] = WAYS[i];
    const [still, off] = [1 - c3o(land), lift ** 2.2];
    const high = Math.max(1 - s2(lin(0.45, 1, land)), s2(lin(0, 0.4, lift))); // how far it is above the paper
    onPaper((c) => {
      const [w, h] = [place.wide + 120, place.high + 100];
      c.translate(place.x + place.wide / 2 + comes[0] * still + goes[0] * off, place.y + place.high / 2 + comes[1] * still + goes[1] * off);
      c.rotate([0.02, -0.025, -0.012][i] + comes[2] * still + goes[2] * off);
      c.scale(1 + 0.1 * high, 1 + 0.1 * high);
      const away = 10 + 80 * high;
      // its shadow, only beside the card
      form(c, (q) => {
        q.rect(-w / 2 + away * 0.8, -h / 2 + away, w, h);
        q.rect(w / 2, -h / 2, -w, h);
      }, rgba('#0a0d38', 0.45 * (1 - 0.6 * clamp(high))));
      c.drawImage(stencil(i), -w / 2, -h / 2);
    });
  }
  if (!hand) return;
  const can = canAt(plan, t);
  if (can.gone) return;
  spraying(ctx, t, can);
}
/** The hand, the can and the mist. can = see canAt() */
function spraying(ctx, t, { at, on, paint }) {
  const [gx, gy] = gripOf(at);
  if (on > 0) mist(ctx, at, [gx + NOZZLE[0], gy + NOZZLE[1]], paint[0], on, t);
  wandInHand(ctx, gx, gy, SIZE, { can: 1, tube: 0, paint, warm: 0, thumb: 1, push: on, l: 1, r: 0.4, t });
}
function mist(ctx, [x, y], [nx, ny], colour, on, t) {
  const wobble = 14 * Math.sin(t * 47);
  const long = Math.hypot(x - nx, y - ny);
  const [ux, uy] = [(x - nx) / long, (y - ny) / long];
  const angle = Math.atan2(uy, ux);
  halo(ctx, nx + ux * (long * 0.55 + 20), ny + uy * (long * 0.55 + 20), long * 0.95, colour, 0.8 * on, { op: 'source-over', grain: 0.7, flat: 0.42, rot: angle });
  halo(ctx, x + ux * 20, y + uy * 20, 350 + wobble, colour, 0.92 * on, { op: 'source-over', grain: 0.8 });
}

/** 3.16 to 3.18. pinned = false: the note without its needle, cast 0..1 = its shadow on the note is still there */
export function stencils(ctx, t, s, { pinned = true, cast = 0 } = {}) {
  const plan = stencilPlan(s);
  const over = s2(lin(plan.note - 0.16, plan.note + 0.5, t)); // the camera goes over to the note
  const near = 1 + 0.028 * lin(plan.a + 0.62, plan.note, t) * (1 - over); // until then it slowly comes closer
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(near, near);
  ctx.translate(-W / 2 - PAN * over, -H / 2);
  workbench(ctx, t, plan);
  noteOnIt(ctx, t, plan, pinned, cast);
  ctx.restore();
}
/** Where the needle is at the end of 3.18, on the screen: its point, its direction, how far it is to the middle of its head, and the radius of the head */
export function needleInTheNote() {
  const [cos, sin] = [Math.cos(NOTE_AT.tilt), Math.sin(NOTE_AT.tilt)];
  const spot = (x, y) => [NOTE_AT.x + NOTE_AT.size * (x * cos - y * sin), NOTE_AT.y + NOTE_AT.size * (x * sin + y * cos)];
  const [point, head] = [spot(PIN.x, PIN.y), spot(...PIN.head)];
  return { point, angle: Math.atan2(head[1] - point[1], head[0] - point[0]), long: Math.hypot(head[0] - point[0], head[1] - point[1]), r: PIN.r * NOTE_AT.size };
}
/** Where the note lies in 3.18 */
export const NOTE_AT = { x: 1390, y: 556, size: 0.98, tilt: 0.055 }; // on the screen
const PAN = 470;
function noteOnIt(ctx, t, plan, pinned = true, cast = 0) {
  if (t < plan.note) return;
  const come = xo(lin(plan.note, plan.note + 0.42, t));
  const pin = lin(plan.pin - 0.2, plan.pin, t);
  const after = t - plan.pin;
  const shake = after < 0 ? 0 : 1.1 * Math.exp(-after * 4.2) * Math.sin(after * 17);
  pinnedNote(ctx, PAN + mix(2250, NOTE_AT.x, come), mix(900, NOTE_AT.y, come), {
    size: NOTE_AT.size * mix(1.25, 1, come), tilt: mix(0.5, NOTE_AT.tilt, come), lift: 1 - come + 0.12 * (1 - pin), pin: !pinned || t < plan.pin - 0.6 ? null : pin ** 2 * 0.999 + 0.001 * (pin >= 1), cast, shake, curl: 0.62 + 0.2 * shake,
  });
}

// ── 3.15 → 3.16 · the light of the wand is paint ──
/** The front of a cloud: [x, y, radius, chance] of the puffs on its edge. It stands around [x, y] with the radius r. least = how large a puff is at least */
const puffs = ([x, y], r, least = 50) => {
  const random = prng(316);
  return Array.from({ length: 19 }, (_, k) => {
    const [angle, out, size, chance] = [((k + 0.7 * random()) / 19) * 2 * Math.PI, 0.86 + 0.2 * random(), 0.24 + 0.14 * random(), random()];
    return [x + out * r * Math.cos(angle), y + out * r * Math.sin(angle), least + size * r, chance];
  });
};
const round = (c, x, y, r, stops) => {
  const colour = c.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([stop, alpha]) => colour.addColorStop(stop, `rgba(255,255,255,${alpha})`));
  form(c, (q) => q.rect(x - r, y - r, 2 * r, 2 * r), colour);
};
/** What the cloud has already gone over: draw() paints it, and it is seen only as far as the front has come */
function behindTheFront(ctx, middle, r, least, draw) {
  if (r < 1) return;
  const [picture, c] = memo('behind the front', () => canvas(W, H));
  const [mask, m] = memo('mask of the front', () => canvas(W, H));
  for (const one of [c, m]) one.clearRect(0, 0, W, H);
  round(m, middle[0], middle[1], r * 1.02, [[0, 1], [0.8, 1], [1, 0]]);
  for (const [x, y, size] of puffs(middle, r, least)) round(m, x, y, size * 0.86, [[0, 1], [0.45, 0.9], [1, 0]]);
  draw(c);
  c.save();
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(mask, 0, 0);
  c.restore();
  ctx.drawImage(picture, 0, 0);
}
/** The light of the wand spreads as a front, and what it has gone over is painted blue: it is the paint of a spray can. */
export const lightIsPaint = {
  k: 'fn', lead: 0.36, dur: 0.98,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const plan = stencilPlan(timesOf(s, '3.16', '3.19'));
    const move = s2(lin(0.1, 0.97, u));
    const end = canAt(plan, t);
    const from = gripAtTheEnd(t);
    const to = gripOf(end.at);
    const grip = [mix(from[0], to[0], move), mix(from[1], to[1], move) - 40 * Math.sin(Math.PI * move)];
    const size = Math.exp(mix(0, Math.log(SIZE), move));
    const can = s2(lin(0.26, 0.8, u));
    const mouth = [grip[0] + mix(-780, NOZZLE[0] / SIZE - 90, can) * size, grip[1] + mix(118, NOZZLE[1] / SIZE + 50, can) * size];
    const grown = lin(0, 0.84, u);
    const born = s2(lin(0, 0.14, u)); // it swells out of the end of the wand
    const r = 60 * born + 2260 * grown ** 1.75;
    const middle = [mix(mouth[0], 900, s2(grown)), mix(mouth[1], 500, s2(grown))];
    if (grown < 1) {
      groundAlone(ctx, t, s);
      behindTheFront(ctx, middle, r, 50 * born, (c) => workbench(c, t, plan, { hand: false }));
      // the front itself: first light, then a mist of paint
      const paint = s2(lin(0.22, 0.6, u));
      const colour = mixHex(mixHex('#fff3cf', '#dbe6ff', Math.round(s2(lin(0.12, 0.4, u)) * 16) / 16), PAINTS[0][0], Math.round(paint * 16) / 16);
      const a = s2(lin(0, 0.12, u));
      for (const [x, y, wide, chance] of puffs(middle, r, 50 * born)) {
        if (wide < 2 || x < -wide || x > W + wide || y < -wide || y > H + wide) continue;
        if (paint < 1) halo(ctx, x, y, wide * 1.5, '#ffd58c', 0.6 * a * (1 - paint), { grain: 0.35 });
        halo(ctx, x, y, wide * (0.85 + 0.3 * chance), colour, 0.78 * a, { op: 'source-over', grain: 0.75 });
      }
    } else workbench(ctx, t, plan, { hand: false });
    const spray = s2(lin(0.74, 0.96, u)); // the last of it comes out of the can
    if (spray > 0 && end.on > 0) mist(ctx, end.at, [grip[0] + NOZZLE[0], grip[1] + NOZZLE[1]], end.paint[0], end.on * spray, t);
    wandInHand(ctx, grip[0], grip[1], size, { can, tube: 1150 * (1 - s2(lin(0.08, 0.6, u))), lit: 1 - s2(lin(0.45, 0.85, u)), run: 1, paint: PAINTS[0], warm: 1 - can, thumb: 1, push: mix(0.45, end.on, u), l: 1, r: mix(0.5, 0.4, u), t });
    return undefined;
  },
};
