// Station D, 5.22 and 5.23: the front door opens on a winter morning, and you walk out into the snow with a warm light in your chest.
import { art, canvas, clamp, even, form, H, halo, lin, memo, mix, morph, P, prng, q4, resample, s2, spline, W, xo } from '../../../../bausatz/index.mjs';
import { lobePts, storm } from './d_nave.mjs';
import { valley } from './e_valley.mjs';
import { blendOf } from './e_kit.mjs';
import { rope } from './rope.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { box, clipTo, faded, laySky, lineOf, sky, smooth } from './d_kit.mjs';

// ── the door ──
const DOOR = [640, 86, 640, 860]; // left, top, width, height of the opening
const [DX, DY, DW, DH] = DOOR;
/** Outline of one wing of the closed door, 160 points */
const wingPts = (side) => { const x = side < 0 ? DX : DX + DW / 2; return resample([[x + DW / 4, DY], [x + DW / 2, DY], [x + DW / 2, DY + DH], [x, DY + DH], [x, DY], [x + DW / 4, DY]], 160); };
const WOOD = ['#4a4aa6', '#a9b4ff', '#1e1e5c'];
/** The front of one wing: planks, two panels, and in each a pale leaf cut into the wood */
const wingArt = (side) => art(`d door wing ${side}`, DW / 2, DH, (c) => {
  const [w, h] = [DW / 2, DH];
  body(c, box(0, 0, w, h), WOOD[0], fade(side < 0 ? w : 0, 0, side < 0 ? 0 : w, h, WOOD[1], 0.6), fade(side < 0 ? 0 : w, h, w / 2, h / 3, WOOD[2], 0.8));
  for (const [y, high] of [[60, 480], [600, 200]]) {
    body(c, (q) => q.roundRect(42, y, w - 84, high, 10), '#3d3d96', fade(42, y, w - 60, y + high, WOOD[1], 0.45), rim((q) => q.roundRect(42, y, w - 84, high, 10), WOOD[2], 9, 0.8));
  }
  c.save();
  c.translate(w / 2 - side * 26 * 3.4, 300); // each half in the middle of its panel
  c.scale(3.4, 3.4);
  body(c, smooth(lobePts(side)), '#6a70d0', fade(-60, -60, 40, 50, '#dfe6ff', 0.8), rim(smooth(lobePts(side)), '#e4eaff', 3, 0.9));
  c.restore();
  form(c, (q) => q.arc(side < 0 ? w - 26 : 26, 566, 15, 0, 7), P.g2);
});
/** One wing on its hinge, open 0 closed … 1 folded back outwards */
function wing(ctx, side, open) {
  const turn = open * 1.42;
  const wide = (DW / 2) * Math.cos(turn);
  const deep = 0.16 * Math.sin(turn);
  const hinge = side < 0 ? DX : DX + DW;
  const picture = wingArt(side);
  const strips = 16;
  for (let i = 0; i < strips; i++) { // it gets smaller away from us
    const [a, b] = [i / strips, (i + 1) / strips];
    const x = hinge - side * wide * a;
    const k = 1 - deep * (a + b) * 0.5;
    const from = side < 0 ? a : 1 - b;
    ctx.drawImage(picture, from * (DW / 2), 0, DW / 2 / strips, DH, side < 0 ? x : x - wide / strips - 0.6, DY + (DH * (1 - k)) * 0.45, wide / strips + 0.8, DH * k);
  }
}
const hall = () => art('d hall', W + 240, H + 240, (c) => { // the wall on the inside, still dark
  c.translate(120, 120);
  c.beginPath();
  c.rect(-120, -120, W + 240, H + 240);
  c.rect(DX + DW, DY, -DW, DH);
  c.clip('evenodd');
  body(c, box(-120, -120, W + 240, H + 240), '#5d4a92', fade(960, 500, 200, 500, '#c9b4e4', 0.75), fade(960, 500, 1720, 500, '#c9b4e4', 0.75), fade(-120, 0, 400, 500, '#2f2662', 0.8), fade(2040, 0, 1500, 500, '#2f2662', 0.8));
  body(c, box(-120, DY + DH, W + 240, 260), '#4a3a80', fade(960, DY + DH, 960, 1160, '#e4dcff', 0.85));
  for (const [x, y, w, h] of [[DX - 48, DY - 48, 48, DH + 48], [DX + DW, DY - 48, 48, DH + 48], [DX - 48, DY - 48, DW + 96, 48]]) body(c, box(x, y, w, h), '#7a68b8', fade(960, 500, x < 960 ? x : x + w, 500, '#f2ecff', 0.85));
  // hooks with a hat and a bag, a small bench with boots
  body(c, box(150, 330, 330, 26), '#3a2f74', fade(480, 330, 150, 340, '#c9b4e4', 0.6));
  lineOf(c, [[232, 480], [250, 380], [275, 338], [300, 380], [318, 480]], [[15, '#2a5f78']], { curved: true });
  body(c, smooth([[196, 470, 1], [354, 470, 1], [372, 660], [340, 690], [210, 690], [178, 660]]), '#3f8f94', fade(380, 460, 230, 640, '#d4fff0', 0.7));
  body(c, smooth([[192, 466, 1], [358, 466, 1], [352, 566], [275, 596], [198, 566]]), '#347a88', fade(370, 460, 240, 580, '#d4fff0', 0.6));
  form(c, (q) => q.arc(275, 578, 11, 0, 7), P.g2);
  body(c, smooth([[400, 372], [452, 372], [470, 420], [382, 420]]), '#b8a4d8', fade(470, 370, 400, 420, '#ffffff', 0.7));
  body(c, box(1440, 780, 360, 30), '#3a2f74', fade(1440, 780, 1800, 800, '#c9b4e4', 0.7));
  for (const x of [1460, 1762]) body(c, box(x, 810, 22, 140), '#2f2662');
  for (const x of [1540, 1610]) body(c, smooth([[x, 830, 1], [x + 40, 830, 1], [x + 42, 900], [x + 78, 926], [x + 76, 948, 1], [x, 948, 1]]), '#241d54', fade(x, 830, x + 40, 900, '#a99ad8', 0.6));
});

// ── the winter outside ──
const firs = () => art('d winter firs', 3200, 620, (c) => {
  const random = prng(44);
  for (let i = 0; i < 34; i++) {
    const [x, h] = [random() * 3200, 150 + 270 * random()];
    const foot = 600 - 40 * random();
    const tiers = [0, 1, 2, 3].map((k) => [h * (0.1 + 0.075 * k), foot - h * (1 - (k + 1) / 4.6)]);
    body(c, (q) => { q.moveTo(x, foot - h); for (const [w, y] of tiers) { q.lineTo(x + w, y); q.lineTo(x + w * 0.55, y - 3); } q.lineTo(x + h * 0.05, foot); q.lineTo(x - h * 0.05, foot); for (const [w, y] of tiers.toReversed()) { q.lineTo(x - w * 0.55, y - 3); q.lineTo(x - w, y); } q.closePath(); }, '#5d74b8', fade(x - h * 0.3, foot - h, x + h * 0.1, foot, '#f2f6ff', 0.9));
  }
});
const drifts = () => art('d winter drifts', 3400, 560, (c) => {
  body(c, smooth([[0, 560, 1], [0, 130], [420, 70], [900, 130], [1500, 60], [2100, 130], [2700, 70], [3400, 120], [3400, 560, 1]]), '#c9d4f6', fade(1500, 20, 1500, 420, '#ffffff', 0.9), fade(1500, 560, 1500, 260, '#8d9cd8', 0.6));
  const random = prng(45);
  for (let i = 0; i < 40; i++) { const [x, y] = [random() * 3400, 170 + 330 * random()]; form(c, smooth([[x, y], [x + 90 + 130 * random(), y - 10], [x + 260, y + 4], [x + 120, y + 9]]), i % 3 ? '#eef3ff' : '#a4b3e6'); }
});
/** go = px you have walked to the right */
function winterLand(ctx, t, go) {
  laySky(ctx, sky('winter morning', 1500, 420, 1300, [[0, '#8fa2de'], [0.4, '#b9c4ee'], [0.7, '#e2ddf2'], [0.9, '#ffe9d0'], [1, '#fff8e8']], { base: 0.12, flat: 0.6 }));
  halo(ctx, 1500 - go * 0.02, 420, 420, '#fff4d6', 0.8, { grain: 0.3 });
  form(ctx, smooth([[-200, 900, 1], [-200, 560], [200, 480], [700, 560], [1200, 470], [1700, 540], [2200, 480], [2200, 900, 1]]), '#b4c0ec', fade(1400, 420, 900, 760, '#ffffff', 0.7));
  ctx.drawImage(firs(), -240 - go * 0.25, 190);
  storm(ctx, t, 1, 0, { slant: 0.5, speed: 0.7 });
  ctx.drawImage(drifts(), -300 - go * 0.8, 700);
}
/** Where you are on the page while you walk out */
const WALKER = { x: 930, y: 992, h: 800 };
/** The end of the scarf … your neck, seven points like the rope of 5.24. (x, y, h) = you */
const scarfLine = (t, { x, y, h }, out = 1) => Array.from({ length: 7 }, (_, i) => { const u = i / 6; const long = 0.86 * h * out; return [x - 0.02 * h - long * (1 - u), y - 0.785 * h - 0.1 * h * out * (1 - u) + 0.045 * h * Math.sin(u * 7 + t * 7) * (1 - u) ** 0.7]; });
/** A knitted scarf along seven points. knit 1 = scarf … 0 = already the rope of the next picture */
function scarf(ctx, line, wide, knit = 1) {
  if (knit > 0) {
    const [[x0, y0], [x1, y1]] = line;
    const long = Math.hypot(x1 - x0, y1 - y0);
    const [dx, dy] = [(x0 - x1) / long, (y0 - y1) / long];
    for (let i = -2; i <= 2; i++) { // fringes at the free end
      const from = [x0 - dy * i * wide * 0.2, y0 + dx * i * wide * 0.2];
      lineOf(ctx, [from, [from[0] + dx * wide * (0.62 + 0.1 * (i % 2)) - dy * i * wide * 0.07, from[1] + dy * wide * 0.62 + dx * i * wide * 0.07]], [[wide * 0.13, '#8a5a34'], [wide * 0.09, '#e9c27a']]);
    }
    lineOf(ctx, line, [[wide * 1.16, '#8a5a34', 0.5], [wide, '#e9c27a', 1], [wide * 0.4, '#fff3cc', 0.75]], { curved: true, cap: 'butt' });
    const dense = resample([...line, ...line.toReversed()], 80).slice(0, 40);
    for (let i = 1; i < 39; i += 3) lineOf(ctx, [[dense[i][0] - wide * 0.1, dense[i][1] - wide * 0.46], [dense[i][0] + wide * 0.1, dense[i][1] + wide * 0.46]], [[wide * 0.16, '#5f7fc8', 0.85]]);
  }
  if (knit < 1) faded(ctx, 1 - knit, (c) => rope(c, line, wide, { strands: 22, turns: 9, gold: 0.95, count: 200 }));
}
/** You on your way out and through the snow, with the light in your chest */
function walker(ctx, t, { out, turn, go, tied }) {
  const e = s2(out);
  const nearer = (1 - lin(0, 0.46, out)) ** 2; // you come past the camera on its left, large first, your head stays at the height of our eyes
  const me = { x: mix(960, WALKER.x, e) - 1620 * nearer, y: mix(1090, WALKER.y, e) + 1300 * nearer + 5 * Math.sin(t * 9) * turn, h: mix(1010, WALKER.h, e) * (1 + 1.3 * nearer) };
  form(ctx, (c) => c.ellipse(me.x, me.y + 2, me.h * 0.2, me.h * 0.022, 0, 0, 7), 'rgba(80,96,170,.45)');
  const late = turn * out;
  if (tied === 1 && late > 0.4) scarf(ctx, scarfLine(t, me, s2(clamp((late - 0.4) / 0.6))), me.h * 0.056);
  const seen = (yaw) => (c) => you(c, me.x, me.y, me.h, { t, age: 60, yaw, stoop: 0, ph: go / (me.h * 0.6), amp: s2(clamp(out * 4)), wind: 0.55, l: 0.5, r: 1, top: 0.8, arms: 'down', nod: 0.12 });
  blendOf(ctx, s2(lin(0.04, 0.14, turn)), seen(2), seen(mix(1.7, 1, s2(turn))));
  const [cx, cy] = [me.x + 0.045 * me.h * turn, me.y - 0.655 * me.h]; // the light in the chest
  const warm = s2(clamp(turn * 1.6 - 0.4));
  if (warm > 0) {
    halo(ctx, cx, cy, me.h * 0.36, '#ffb43c', 0.95 * warm, { grain: 0.3 });
    halo(ctx, cx, cy, me.h * 0.12, '#fff3cc', 0.95 * warm, { grain: 0.15 });
    for (const [size, tone] of [[1.15, '#ffd873'], [0.6, '#fffbe4']]) faded(ctx, warm, (c) => form(c, smooth([[cx + 3 * Math.sin(t * 8), cy - me.h * 0.05 * size, 1], [cx + me.h * 0.02 * size, cy + me.h * 0.004], [cx, cy + me.h * 0.028], [cx - me.h * 0.02 * size, cy + me.h * 0.004]]), tone));
    if (tied > 0) faded(ctx, warm * tied, (c) => lineOf(c, [[me.x - me.h * 0.052, me.y - me.h * 0.79], [me.x, me.y - me.h * 0.772], [me.x + me.h * 0.05, me.y - me.h * 0.782]], [[me.h * 0.05, '#8a5a34', 0.6], [me.h * 0.044, '#e9c27a'], [me.h * 0.014, '#fff3cc', 0.6]], { curved: true }));
  }
}
/**
 * out 0..1 = you have gone through the door and it lies behind us · open 0..1 = its wings · turn 0..1 = from behind to the side · go = px you have walked · tied 1 = with the scarf … 0 = without, its long end goes first
 */
export function winterDoor(ctx, t, { open, out, turn, go, tied = 1 }) {
  const near = 1 + 2.4 * out ** 1.5; // the door gets larger and is gone
  winterLand(ctx, t, go);
  if (near < 3.3) frontDoor(ctx, near, open);
  if (out > 0) walker(ctx, t, { out, turn, go, tied });
  faded(ctx, s2(lin(0.3, 0.75, out)), (c) => storm(c, t, 1, 1, { slant: 0.5, speed: 0.75 })); // in front of us it only snows outside
}
/** The wall of the hall with the open door, near = how close the camera is to it */
function frontDoor(ctx, near, open) {
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(near, near);
  ctx.translate(-960, -560);
  // snow on the threshold
  body(ctx, smooth([[DX - 10, DY + DH + 6, 1], [DX + 60, DY + DH - 46], [DX + 210, DY + DH - 24], [DX + 390, DY + DH - 52], [DX + 560, DY + DH - 30], [DX + DW + 10, DY + DH + 6, 1]]), '#eef3ff', fade(960, DY + DH - 60, 960, DY + DH + 20, '#ffffff', 0.8), fade(DX, DY + DH, DX + 300, DY + DH - 30, '#a4b3e6', 0.5));
  for (const side of [-1, 1]) wing(ctx, side, open);
  ctx.drawImage(hall(), -120, -120);
  form(ctx, [[DX + 20, DY + DH], [DX + DW - 20, DY + DH], [DX + DW + 330, 1210], [DX - 330, 1210]], null, (c) => { c.globalAlpha *= 0.85 * open; fade(960, DY + DH, 960, 1240, '#fbfcff', 0.95)(c); });
  ctx.restore();
}
/** The two halves of the large leaf on their way to the two wings. leaf = [x, y, width] on the page */
export function leafToWings(ctx, [x, y, w], share) {
  for (const side of [-1, 1]) {
    const line = morph(even(spline(lobePts(side), 200).map(([px, py]) => [x + (px * w) / 100, y + (py * w) / 100])), even(wingPts(side)), share);
    const [cx, cy] = [mix(x + side * w * 0.26, 960 + side * DW * 0.25, share), mix(y, DY + DH / 2, share)];
    const reach = mix(w * 0.5, DH * 0.5, share);
    faded(ctx, s2(clamp(share * 9)), (c) => body(c, line, '#f0a42c', fade(cx - reach, cy - reach, cx + reach * 0.4, cy + reach * 0.3, '#fffbdc', 0.9), rim(line, '#fff6cc', 14, 0.9)));
    const wood = clamp(share * 1.9 - 0.35); // the wood grows up through the gold, the two colours never mix to a third
    if (wood > 0) faded(ctx, 1, (c) => {
      if (wood < 1) { c.beginPath(); c.rect(0, cy + reach * 1.15 - 2.3 * reach * wood, W, H * 2); c.clip(); }
      body(c, line, WOOD[0], fade(960, cy - reach, 960 + side * DW * 0.5, cy + reach, WOOD[1], 0.6), rim(line, '#c9d0ff', 8, 0.6));
    });
    faded(ctx, s2(lin(0.8, 1, share)), (c) => { // the panels of the door show in the wood
      clipTo(c, line);
      c.drawImage(wingArt(side), side < 0 ? DX : DX + DW / 2, DY);
    });
  }
}
/** The state of 5.22 and 5.23 at the second t, s = helpers of that shot */
export const doorState = (t, s) => {
  const [simple, winter, comes, stay] = [s.w('simple'), s.w('Winter'), s.w('comes'), s.w('stay')];
  return { open: xo(lin(s.a + 0.28, simple + 0.5, t)), out: lin(simple + 0.1, comes + 0.35, t), turn: s2(lin(winter + 0.1, stay - 0.1, t)), go: 300 * Math.max(0, t - simple - 0.1) };
};
const VALLEYROPE = [[-200, 372], [180, 500], [640, 610], [1100, 640], [1560, 540], [1960, 300], [2230, 158]]; // the rope of 5.24 as Station E hangs it
/** A page that comes in from the right to x, soft from edgeX on */
function pageFromRight(ctx, x, edgeX, draw) {
  const [page, c] = memo('d page from right', () => canvas());
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  c.translate(x, 0);
  draw(c);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  const edge = c.createLinearGradient(edgeX, 0, edgeX + 480, 0);
  for (const [at, share] of [[0, 0], [0.25, 0.1], [0.5, 0.5], [0.75, 0.9], [1, 1]]) edge.addColorStop(at, `rgba(0,0,0,${share})`);
  c.fillStyle = edge;
  c.fillRect(-200, -200, W + 400, H + 400);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(page, 0, 0);
  ctx.restore();
}
/** The scarf gets longer and longer: along it the camera goes to the right, out of the snow and into the evening valley, where it is the rope */
export function scarfToRope(ctx, t, u, after, state, next) {
  const pan = s2(lin(0.02, 0.9, u));
  const slide = 620 * pan;
  const edge = mix(2020, -390, pan);
  if (pan < 1) { ctx.save(); ctx.translate(-slide, 0); winterDoor(ctx, t, { ...state, tied: 1 - s2(lin(0.1, 0.3, u)) }); ctx.restore(); }
  if (pan > 0) pageFromRight(ctx, (edge + Math.hypot(edge, 150)) / 2, edge - 100, (c) => valley(c, t, { near01: xo(lin(next.a - 0.5, next.w('muscle') - 0.35, t)), lit: 0, broken: () => 0, lift: 0, away: 1, name: 0 }));
  const line = scarfLine(t, WALKER).map(([x, y], i) => { // its free end on the right runs ahead
    const share = q4(lin(0, 0.86 - 0.4 * (i / 6), u));
    return [mix(x - slide * (1 - share), VALLEYROPE[i][0], share), mix(y, VALLEYROPE[i][1] + 4 * Math.sin(t * 0.9 + i), share)];
  });
  faded(ctx, s2(lin(0, 0.1, u)), (c) => scarf(c, line, mix(WALKER.h * 0.056, 152, q4(lin(0, 0.8, u))), 1 - s2(lin(0.2, 0.55, u))));
  faded(ctx, s2(lin(0.86, 1, u)), after);
}
