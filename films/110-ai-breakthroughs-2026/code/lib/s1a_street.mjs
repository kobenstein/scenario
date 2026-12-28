// Rows 1.20 to 1.22: your neighbor polishes a car for $50,000. The digits rattle down to $69, and it stands in every driveway. Then its number plate: 27.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, osc, personF, personS, plate, prng, q4, resample, rgba, ring, s2, scaled, sh, soft, spline, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { arm, box, still } from './s1a_parts.mjs';
import { crackLine } from './s1a_lungs.mjs';
import { crowd, GOLD, WHO } from './look.mjs';

const PAINT = { base: '#1f5563', light: '#ffc59a', dark: '#0b2233', chrome: '#d9d3e0' };
/** Where the light runs over the hood, in units of the car. It is the crack of the row before */
const GLEAM = spline([[-452, -300], [-400, -372], [-250, -418], [0, -432], [250, -418], [400, -372], [452, -300]], 14);
export const NUMBER = { x: 0, y: -132, w: 268, h: 92 }; // the plate

/** A long new car from the front, wheels on y = 0, 1000 units wide. glass(c) paints on the windscreen */
export function car(c, { glass = null, gleam = 1, plateText = true, lamps = 0 } = {}) {
  const l = (x0, y0, x1, y1, a = 0.8) => sh(x0, y0, x1, y1, PAINT.light, a);
  for (const s of [-1, 1]) form(c, (q) => q.roundRect(s * 392 - 62, -170, 124, 172, 26), '#0d1220', sh(s * 392 - 90, -60, s * 392 - 10, -60, '#8d6a80', 0.5));
  form(c, box(-420, -112, 840, 60), '#070b16');
  // roof and windscreen
  form(c, (q) => blob(q, [[-352, -424], [-300, -560], [-252, -652], [-120, -684], [120, -684], [252, -652], [300, -560], [352, -424]], { k: 0.4 }), PAINT.base, l(-420, -640, -180, -560, 0.9), sh(420, -500, 220, -560, PAINT.dark, 0.7));
  form(c, [[-318, -430], [-240, -632], [240, -632], [318, -430]], '#27365f', sh(-360, -700, 60, -470, '#f7b893', 0.75), sh(360, -420, 120, -520, '#141b3c', 0.8));
  form(c, [[-250, -436], [-150, -628], [-70, -628], [-150, -436]], 'rgba(255,226,196,0.16)');
  glass?.(c);
  for (const s of [-1, 1]) { form(c, limb([[s * 330, -450], [s * 392, -470]], [9, 10], 10), PAINT.dark); form(c, (q) => q.roundRect(s * 424 - 46, -512, 92, 60, 24), PAINT.base, l(s * 424 - 70, -530, s * 424 + 10, -480), sh(s * 424 + 60, -450, s * 424, -480, PAINT.dark, 0.7)); }
  // hood and body
  form(c, (q) => blob(q, [[-486, -120], [-492, -250], [-452, -330], [-380, -404], [-200, -440], [200, -440], [380, -404], [452, -330], [492, -250], [486, -120], [440, -62], [-440, -62]], { k: 0.42 }), PAINT.base, l(-560, -420, -240, -260, 0.85), sh(0, -40, 0, -220, PAINT.dark, 0.85), sh(560, -300, 300, -300, PAINT.dark, 0.6));
  for (const s of [-1, 1]) form(c, limb([[s * 116, -434], [s * 150, -372], [s * 236, -326]], [2, 4, 2], 20), rgba(PAINT.dark, 0.8));
  form(c, limb(GLEAM.map(([x, y]) => [x * 0.97, y + 13]), [2, 8, 11, 8, 2], 70), rgba('#ffd9a8', 0.95 * gleam));
  form(c, limb(GLEAM.map(([x, y]) => [x * 0.97, y + 12]), [0.8, 3, 5, 3, 0.8], 70), rgba('#fff7e0', gleam));
  // grille, headlights
  form(c, (q) => q.roundRect(-226, -312, 452, 112, 34), '#0c1424', sh(-250, -330, 20, -240, '#8c7f9a', 0.6));
  for (let i = 0; i < 6; i++) form(c, box(-206, -300 + i * 17, 412, 5), PAINT.chrome, sh(260, 0, -60, 0, '#5a5670', 0.7));
  for (const s of [-1, 1]) {
    form(c, (q) => blob(q, [[s * 262, -304], [s * 330, -318], [s * 446, -296], [s * 462, -262], [s * 400, -238], [s * 280, -246]]), '#141c30', sh(s * 262, -340, s * 400, -250, PAINT.chrome, 0.4));
    form(c, circlePts(s * 330, -277, 25, 36), '#f4ecd8', sh(s * 330 - 40, -310, s * 330 + 10, -270, '#ffffff', 0.8), sh(s * 330 + 34, -250, s * 330, -276, '#8d86a4', 0.6));
    form(c, circlePts(s * 398, -274, 18, 30), '#d9d2de', sh(s * 398 - 30, -300, s * 398 + 6, -270, '#ffffff', 0.7));
    if (lamps > 0) halo(c, s * 330, -277, 160, '#fff0c4', 0.7 * lamps);
  }
  form(c, (q) => q.roundRect(-452, -192, 904, 26, 13), PAINT.chrome, sh(-500, -210, -100, -170, '#ffe0bd', 0.7), sh(0, -160, 0, -184, '#5e5872', 0.7));
  if (plateText) numberPlate(c);
}
/** 27, stamped into the metal */
export function numberPlate(c, text = '27') {
  const { x, y, w, h } = NUMBER;
  form(c, (q) => q.roundRect(x - w / 2 + 4, y - h / 2 + 6, w, h, 9), 'rgba(6,12,24,0.6)');
  form(c, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, 9), '#d6cfe4', sh(x - w * 0.7, y - h, x + w * 0.1, y + 10, '#fff0dc', 0.85), sh(x + w * 0.7, y + h, x, y, '#8f86b0', 0.55));
  c.lineWidth = 2.4;
  c.strokeStyle = '#3c3560';
  c.beginPath();
  c.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, 6);
  c.stroke();
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) form(c, circlePts(x + dx * (w / 2 - 17), y + dy * (h / 2 - 17), 4, 16), '#8f86a8', sh(x + dx * (w / 2 - 17) - 5, y + dy * (h / 2 - 17) - 5, x + dx * (w / 2 - 17) + 1, y + dy * (h / 2 - 17) + 1, '#ffffff', 0.8));
  const style = { size: 92, font: 'sans', weight: 800, sp: 14, align: 'center' };
  type(c, text, x + 8.6, y + 34.4, { ...style, color: '#ffffff' });
  type(c, text, x + 6, y + 31.6, { ...style, color: '#5b5284' });
  type(c, text, x + 7, y + 33, { ...style, color: '#2b2450' });
}

const heaven = () => memo('1a suburb sky', () => plate(W + 400, 900, (x, y) => clamp(0.1 + 0.55 * (y / 760) + 0.55 * Math.exp(-(((x - 300) / 640) ** 2) - (((y - 620) / 330) ** 2))), [[0, '#5a4a92'], [0.3, '#a679a8'], [0.55, '#f0a08c'], [0.8, '#ffc88f'], [1, '#fff0bd']], { grain: 0.26, seed: 26 }));
/** Seven houses in a row, each with a driveway: [x of the driveway, y of its foot, size of a car there] */
const DRIVES = [[-20, 640, 0.27], [212, 648, 0.29], [462, 655, 0.3], [1330, 668, 0.33], [1614, 676, 0.35], [1890, 684, 0.37]];
const street = () => art('1a suburb', W + 400, H + 200, (c) => {
  c.translate(200, 100);
  c.drawImage(heaven(), -200, -100);
  for (const [x, y, long, r] of [[60, 110, 700, 15], [900, 70, 620, 12], [1300, 210, 560, 16], [420, 260, 420, 10]]) form(c, limb([[x, y], [x + long / 2, y - 10], [x + long, y + 4]], [2, r, 2], 24), '#c98ab0', sh(x, y + 24, x + long * 0.5, y - 10, '#ffd3a0', 0.7));
  form(c, box(-200, 600, W + 400, 700), '#8f7ba6', sh(-100, 600, 1200, 900, '#f7b08a', 0.7));
  const random = prng(20);
  DRIVES.concat([[760, 660, 0.31], [1040, 664, 0.32]]).toSorted((a, b) => a[0] - b[0]).forEach(([x, y, k], i) => {
    const w = 900 * k;
    const wall = ['#b98fa6', '#a88bb8', '#c49a94', '#9c90b4'][i % 4];
    form(c, [[x - w * 0.62, y - 6], [x - w * 0.62, y - w * 0.62], [x - w * 0.1, y - w * 1.02], [x + w * 0.42, y - w * 0.62], [x + w * 0.42, y - 6]], wall, sh(x - w, y, x, y - w * 0.4, '#ffd9a8', 0.75), sh(x + w * 0.6, y, x + w * 0.1, y - 40, '#5a4a80', 0.6));
    form(c, [[x - w * 0.72, y - w * 0.58], [x - w * 0.1, y - w * 1.09], [x + w * 0.52, y - w * 0.58], [x + w * 0.42, y - w * 0.58], [x - w * 0.1, y - w * 0.98], [x - w * 0.62, y - w * 0.58]], '#5e4a80', sh(x - w, y - w, x, y - w * 0.6, '#ffc08c', 0.6));
    form(c, box(x - w * 0.4, y - w * 0.46, w * 0.2, w * 0.22), i % 2 ? '#ffe2a0' : '#6a5a90');
    form(c, box(x - w * 0.02, y - w * 0.4, w * 0.36, w * 0.4), '#7a6496', sh(x - w * 0.1, y, x + w * 0.2, y - 30, '#e9b49c', 0.5)); // the garage
    form(c, (q) => blob(q, [[x + w * 0.44, y + 2], [x + w * 0.42, y - w * (0.3 + 0.14 * random())], [x + w * 0.56, y - w * 0.5], [x + w * 0.68, y - w * 0.3], [x + w * 0.66, y + 2]]), '#4d5a72', sh(x + w * 0.3, y - w * 0.4, x + w * 0.56, y - w * 0.2, '#f2b98c', 0.6));
    form(c, [[x - w * 0.02, y], [x + w * 0.34, y], [x + w * 0.9, 760], [x + w * 0.1, 760]], '#cfa6b0', sh(x, y, x + 50, 760, '#ffd8b4', 0.4));
  });
  form(c, box(-200, 742, W + 400, 26), '#e9bfae'); // kerb
  form(c, box(-200, 766, W + 400, 96), '#5b4d7c', sh(-100, 760, 1500, 860, '#d58f8c', 0.6)); // the road
  for (let i = 0; i < 12; i++) form(c, box(-180 + i * 200, 808, 108, 7), '#f1d3bb');
  form(c, box(-200, 860, W + 400, 30), '#e2b0a4');
  form(c, box(-200, 888, W + 400, 500), '#b18ba4', sh(-100, 880, 1300, 1100, '#ffbf94', 0.75), sh(W + 200, 1200, 900, 940, '#4d3f70', 0.8)); // our side
  for (let i = -8; i < 12; i++) form(c, [[960 + i * 150, 888], [964 + i * 150, 888], [966 + i * 330, 1300], [956 + i * 330, 1300]], 'rgba(74,56,104,0.35)');
  for (const y of [930, 1000, 1110]) form(c, box(-200, y, W + 400, 4 + (y - 900) * 0.02), 'rgba(74,56,104,0.35)');
}, 1);
const hedge = () => art('1a hedge', 760, 640, (c) => {
  const random = prng(3);
  form(c, (q) => blob(q, [[30, 640], [20, 130], [120, 70], [300, 86], [470, 60], [640, 84], [780, 70], [780, 640]]), '#3f5a50', sh(-60, 100, 300, 300, '#f0b98a', 0.6), sh(800, 640, 300, 400, '#1c2440', 0.8));
  for (let i = 0; i < 420; i++) { const [x, y, a] = [random() * 760, 60 + random() ** 0.8 * 580, random() * 6.3]; if (x < 40 && y < 140) continue; form(c, limb([[x, y], [x + 17 * Math.cos(a), y + 17 * Math.sin(a)]], [6, 1], 6), random() > 0.55 ? 'rgba(214,190,130,0.45)' : 'rgba(24,34,54,0.4)'); }
}, 1);
const fender = () => soft('1a near mailbox', 420, 620, (c) => {
  form(c, box(150, 260, 44, 380), '#54407a', sh(120, 0, 186, 0, '#ffb98a', 0.6));
  form(c, (q) => q.roundRect(20, 90, 330, 190, [95, 95, 10, 10]), '#7a68a4', sh(-20, 60, 200, 200, '#ffd2a4', 0.75), sh(380, 300, 200, 200, '#33285a', 0.7));
}, 8);

/** when = { start, price, car, driveway, now, sixty: the digits have arrived, dollars, down: towards the plate, number } */
const camera = (t, when) => {
  const back = q4(lin(when.now - 0.15, when.now + 0.85, t));
  const down = s2(lin(when.down, when.number + 0.1, t));
  const creep = 0.02 * lin(when.start, when.now, t);
  const k0 = mix(1.4 + creep, 0.93, back);
  // [size of the car, x and y of its foot], then straight at the plate
  const k = Math.exp(mix(Math.log(k0), Math.log(6.5 + 0.12 * lin(when.number, when.number + 2, t)), down));
  const share = (k - k0) / (6.5 - k0);
  const [x0, y0] = [mix(700, 790, back), mix(1016, 984, back)];
  return { k, back, x: mix(x0, 960, clamp(share)) - NUMBER.x * k * 0, y: mix(y0, 540 - NUMBER.y * 6.5, clamp(share)), k0, x0, y0 };
};
const price = (ctx, t, when) => (c) => {
  const run = lin(when.now - 0.05, when.sixty + 0.02, t);
  const value = run <= 0 ? 50000 : run >= 1 ? 69 : Math.round(Math.exp(mix(Math.log(50000), Math.log(69), run ** 1.15)) + (1 - run) * 400 * Math.abs(Math.sin(t * 60)));
  const text = `$${value.toLocaleString('en-US')}`;
  const shake = run > 0 && run < 1 ? 3 * Math.sin(t * 90) : 0;
  const land = 1 + 0.16 * ring(t - when.sixty - 0.02, 3, 7);
  const written = t < when.price + 0.6 ? s2(lin(when.price - 0.15, when.price + 0.45, t)) : 1;
  const style = { size: 148 };
  const w = widthOf(c, text, style);
  const size = Math.min(1.08, 500 / w) * land;
  c.save();
  c.beginPath();
  c.rect(-320, -640, 60 + 580 * written, 220);
  c.clip();
  c.translate(shake, -478 + Math.abs(shake) * 0.6);
  c.scale(size, size);
  type(c, text, 0, 0, { ...style, align: 'center', color: '#fffaf0' });
  c.restore();
};
export function driveway(ctx, t, when, { gleam = 1 } = {}) {
  const cam = camera(t, when);
  // the street behind moves half as much as the car in front
  const far = 1 + 0.16 * (1 - cam.back) + 0.9 * clamp((cam.k - cam.k0) / 5);
  ctx.save();
  ctx.translate(960, 640);
  ctx.scale(far, far);
  ctx.translate(-960, -640);
  ctx.drawImage(street(), -200, -100);
  halo(ctx, 96, 520, 420, '#fff0b4', 0.8);
  // the same car, one driveway after the other
  DRIVES.forEach(([x, y, k], i) => {
    const u = lin(when.sixty - 0.42 + 0.09 * i, when.sixty + 0.09 * i, t) ** 1.6; // they fall from the sky, one after the other
    if (u <= 0) return;
    const px = x + 900 * k * 0.3;
    form(ctx, [[px - 420 * k, y + 60], [px + 440 * k, y + 60], [px + 900 * k, y + 60 + 130 * k], [px, y + 60 + 130 * k]], rgba('#3a2e60', 0.45 * u));
    scaled(ctx, px, y + 62 - 760 * (1 - u) + 20 * ring(t - when.sixty - 0.09 * i, 4, 8), k, (c) => c.drawImage(small(), -540, -720, 1080, 760));
  });
  ctx.restore();
  const withCar = (draw) => { // what stands beside the car comes nearer together with it
    if (cam.k > 6) return;
    ctx.save();
    ctx.translate(cam.x, cam.y);
    ctx.scale(cam.k / cam.k0, cam.k / cam.k0);
    ctx.translate(-cam.x0, -cam.y0);
    draw();
    ctx.restore();
  };
  withCar(() => { // your side of the hedge: only the hood
    const peek = 14 * Math.sin(t * 1.4) - 40 * s2(lin(when.sixty, when.sixty + 0.4, t));
    const [hx, hy] = [mix(1618, 1560, cam.back), mix(500, 520, cam.back)];
    personF(ctx, hx + mix(160, 200, cam.back), hy + 610 + peek, 640, { ...WHO.you, hood: 1, t, turn: -0.4, l: 1, r: 0.1 });
    ctx.drawImage(hedge(), hx, hy, 760, 640);
  });
  const { x, y, k } = cam;
  form(ctx, [[x - 470 * k, y + 4], [x + 470 * k, y + 4], [x + 1000 * k, y + 170 * k], [x - 60 * k, y + 190 * k]], 'rgba(44,32,76,0.55)');
  scaled(ctx, x, y + 0.004 * k * 100 * ring(t - when.sixty, 4, 6), k, (c) => car(c, { glass: price(ctx, t, when), gleam }));
  withCar(() => {
    neighbor(ctx, t, when, cam);
    ctx.drawImage(fender(), -120 - 260 * cam.back + osc(t, 4), 600 + 120 * cam.back, 420, 620);
  });
}
const small = () => art('1a small car', 1080, 760, (c) => { c.translate(540, 720); car(c, { glass: (q) => type(q, '$69', 0, -478, { size: 160, align: 'center', color: '#fffaf0' }), plateText: false }); }, 0.6);
/** He polishes with a tiny cloth, until he hears the price */
function neighbor(ctx, t, when, cam) {
  const { look, hair } = crowd(9);
  const [x, y, h] = [mix(1486, 1330, cam.back), mix(1004, 990, cam.back), mix(760, 560, cam.back)];
  const shock = q4(lin(when.sixty - 0.1, when.sixty + 0.25, t));
  form(ctx, [[x - 70, y], [x + 90, y], [x + 560, y + 110], [x + 380, y + 120]], 'rgba(44,32,76,0.45)');
  scaled(ctx, x, y, h / 1000, (c) => {
    const a = t * 7.5;
    const rub = [250 + 44 * Math.cos(a), -560 + 26 * Math.sin(a)];
    const palm = [mix(rub[0], 200, shock), mix(rub[1], -640, shock)];
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', bow: 0.2 * (1 - shock), turn: mix(1, 0.4, shock), nod: mix(-0.35, 0.25, shock), lean: 0.3 * shock, l: 0.25, r: 1, shade: 0.6 });
    const sx = 0.2 * (1 - shock) * 260;
    arm(c, look, [-6 + sx, -756 + 0.05 * sx], palm, { bend: 1, rim: 1, lit: 0.9, held: shock < 0.5 ? (q, [px, py]) => form(q, (p) => blob(p, [[px - 26, py - 6], [px + 4, py - 24], [px + 40, py - 4], [px + 34, py + 26], [px - 14, py + 24]]), '#f3d3e2', sh(px + 50, py - 20, px, py + 10, '#ffffff', 0.7)) : null });
  }, 0, true);
  if (shock >= 0.5) { // the cloth sails to the ground
    const fall = clamp((t - when.sixty - 0.07) / 0.9);
    const [px, py] = [x - 0.2 * h + 34 * Math.sin(fall * 9), mix(y - 0.62 * h, y + 6, fall ** 1.5)];
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(0.9 * Math.sin(fall * 8) * (1 - fall));
    form(ctx, (c) => blob(c, [[-24, -4], [0, -13 + 6 * fall], [27, -3], [22, 9], [-18, 9]]), '#f3d3e2', sh(30, -20, 0, 8, '#ffffff', 0.7));
    ctx.restore();
  }
}
/** Outline of the plate on the screen, for the way into the sign of the pump */
export const plateOnScreen = (t, when) => { const { x, y, k } = camera(t, when); return { x: x + (NUMBER.x - NUMBER.w / 2) * k, y: y + (NUMBER.y - NUMBER.h / 2) * k, w: NUMBER.w * k, h: NUMBER.h * k }; };

/** 1.19 ⇒ 1.20: the bark breaks open along the crack, and the light in it lies down on the hood of a car */
export function crackToGleam(ctx, u, { before, after, t }, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  driveway(ctx, t, when, { gleam: s2(lin(0.8, 1, u)) });
  const bark = still(0, before);
  const v = q4(lin(0.05, 0.95, u));
  const crack = crackLine();
  halo(ctx, 1100, 540, 900 * (1 - u) + 200, GOLD.base, 0.6 * (1 - u));
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * (side < 0 ? 1240 : 960) * v, 0);
    ctx.beginPath();
    trace(ctx, side < 0 ? [[-80, -80], ...crack, [-80, H + 80]] : [[W + 80, -80], ...crack, [W + 80, H + 80]]);
    ctx.clip();
    ctx.drawImage(bark, 0, 0);
    ctx.restore();
  }
  const { k, x, y } = camera(t, when);
  const goal = resample([...GLEAM, ...GLEAM.toReversed()], 121).slice(0, 60).map(([px, py]) => [x + px * 0.97 * k, y + (py + 13) * k]);
  const from = resample([...crack, ...crack.toReversed()], 121).slice(0, 60).toReversed();
  const w = s2(lin(0.1, 0.88, u));
  const now = from.map(([px, py], i) => [mix(px, goal[i][0], w), mix(py, goal[i][1], w)]);
  form(ctx, limb(now, [3, 13, 17, 13, 3], 70), GOLD.light);
  form(ctx, limb(now, [1, 5, 8, 5, 1], 70), GOLD.core);
}
