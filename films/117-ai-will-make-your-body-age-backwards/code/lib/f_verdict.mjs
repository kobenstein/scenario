// S.01 to S.04: the gavel lies down softly, sceptics stand around an empty pedestal, the candle goes out into the night as a compass, and stands beside the dish.
import { blob, form, halo, lin, mix, personF, prng, q4, s2, scaled, soft, type, W, H } from '../../../../bausatz/index.mjs';
import { handleOf, theGavel } from './a_places.mjs';
import { aged, blendOf, blot, cone, dusk, faded, lineOf, LOOKS, page, paged } from './f_kit.mjs';
import { carriedCandle, waxAt, wickAt } from './f_hold.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { body, dish, fade, flame, hoop, rim } from './signs.mjs';

export const EDGE = 640; // the far edge of the table of S.01
// ── S.01 ──
/** The table of the verdict under one lamp. gavel = null leaves it empty; down 0..1 = the gavel sinks, lie 0..1 = its handle comes to rest */
export function verdictTable(ctx, t, { gavel = true, down = 1, lie = 1 } = {}) {
  page(ctx, 'verdict room', (c) => {
    dusk(c, 900, 420, 980, [[0, '#17153f'], [0.3, '#2e2566'], [0.58, '#6d4a86'], [0.82, '#c98288'], [1, '#ffcf98']], { flat: 0.7, base: 0.05 });
    for (let i = 0; i < 6; i++) { const x = -90 + i * 372; body(c, (q) => q.roundRect(x, -40, 300, 600, 10), '#3a2c6c', fade(x + (x < 900 ? 320 : -20), 200, x + (x < 900 ? 60 : 240), 300, '#c98288', 0.55), rim((q) => q.roundRect(x, -40, 300, 600, 10), '#1d184a', 14, 0.6)); }
    form(c, (q) => q.rect(-140, EDGE, W + 280, 640), '#6b3b46', fade(900, EDGE - 60, 900, 1180, '#ffc07a', 0.9), fade(-100, 900, 560, 860, '#241544', 0.9), fade(W + 100, 900, 1420, 860, '#241544', 0.9));
    const random = prng(71);
    for (let i = 0; i < 16; i++) { const y = EDGE + 24 + i * i * 1.9; form(c, (q) => { q.moveTo(-140, y); q.bezierCurveTo(500, y + 10 * random(), 1300, y - 12 * random(), W + 140, y + 6); q.lineTo(W + 140, y + 9); q.bezierCurveTo(1300, y - 6, 500, y + 14, -140, y + 3); }, 'rgba(60,24,56,.35)'); }
    form(c, (q) => q.rect(-140, EDGE - 4, W + 280, 9), '#ffd79c', fade(-140, 0, 520, 0, '#4a2c56', 1), fade(W + 140, 0, 1440, 0, '#4a2c56', 1));
  });
  if (!gavel) return;
  const y = mix(470, 836, down);
  blot(ctx, 880, 846, mix(640, 520, down), mix(80, 40, down), '#1d103a', mix(0.2, 0.85, down));
  scaled(ctx, 0, 0, 1, (c) => theGavel(c, 880, y, t, mix(-0.17, 0, s2(lie))));
}
// ── S.02 ──
export const STAND = { x: 1010, y: 930, w: 330, h: 330 };
export const CANDLE = [STAND.x, STAND.y - STAND.h - 235, 285]; // its wick on the pedestal, and the size of the hand that will take it
/** The pedestal at the origin, 330 × 330, its middle below at (0, 0) */
export function pedestal(c, { name = 1 } = {}) {
  const [w, h] = [STAND.w, STAND.h];
  body(c, (q) => { q.moveTo(-w / 2, -h); q.lineTo(-w / 2, 0); q.ellipse(0, 0, w / 2, 34, 0, Math.PI, 0, true); q.lineTo(w / 2, -h); q.closePath(); }, '#8d78a8', fade(-w / 2, 0, -w * 0.05, 0, '#2d2460', 0.85), fade(w / 2, 0, w * 0.3, 0, '#4a3a7c', 0.8), fade(0, -h - 40, 0, -h * 0.35, '#ffe4b4', 0.75));
  for (const [y, k] of [[-h + 34, 1.1], [-26, 1.12]]) body(c, (q) => { q.moveTo((-w * k) / 2, y - 26); q.lineTo((-w * k) / 2, y + 8); q.ellipse(0, y + 8, (w * k) / 2, 36, 0, Math.PI, 0, true); q.lineTo((w * k) / 2, y - 26); q.closePath(); }, '#a48dba', fade((-w * k) / 2, 0, 0, 0, '#372a68', 0.8), fade((w * k) / 2, 0, w * 0.3, 0, '#55438a', 0.8), fade(0, y - 60, 0, y + 30, '#fff0cc', 0.6));
  body(c, (q) => q.ellipse(0, -h + 8, (w * 1.1) / 2, 36, 0, 0, 7), '#e8cdb8', fade(-w * 0.5, -h + 40, w * 0.1, -h - 20, '#9a80b0', 0.7), rim((q) => q.ellipse(0, -h + 8, (w * 1.1) / 2, 36, 0, 0, 7), '#fff3d4', 7, 0.8));
  if (name) { type(c, 'the proof', 0, -h * 0.4 + 3, { size: 78, align: 'center', color: '#fff0d0', a: 0.55 }); type(c, 'the proof', 0, -h * 0.4, { size: 78, align: 'center', color: '#2a1c50' }); }
}
const FAR = [[-640, 0, 'teal', 'short'], [-420, 1, 'rose', 'bun'], [-215, 0, 'slate', 'curl'], [205, 1, 'moss', 'short'], [410, 0, 'plum', 'bob'], [640, 0, 'sky', 'short']];
/** nod 0..1 as angle, given per person · stand = the pedestal · candle: 0 gone, 1 there */
export function sceptics(ctx, t, { nod = () => 0, stand = 1, dark = 1 }) {
  page(ctx, 'sceptics hall', (c) => {
    dusk(c, 1010, 560, 900, [[0, '#15143e'], [0.3, '#2a2464'], [0.6, '#5a4288'], [0.85, '#a06c94'], [1, '#d99a94']], { flat: 0.8, base: 0.04 });
    form(c, (q) => q.rect(-140, 720, W + 280, 520), '#2a2360', fade(1010, 760, 1010, 1240, '#5a4286', 0.8));
    body(c, (q) => q.ellipse(1010, 930, 760, 150, 0, 0, 7), '#8a6194', fade(1010, 700, 1010, 1090, '#ffd9a0', 0.85), rim((q) => q.ellipse(1010, 930, 760, 150, 0, 0, 7), '#3c2f72', 60, 0.8));
  });
  cone(ctx, STAND.x, -60, STAND.x, 930, 560, { amount: 0.42, top: 90 });
  FAR.forEach(([dx, old, look, hair], i) => {
    const y = 852 + 90 * (dx / 640) ** 2;
    const h = 500 + 60 * (dx / 640) ** 2;
    blot(ctx, STAND.x + dx, y + 2, 105, 13, '#1a1040', 0.7);
    personF(ctx, STAND.x + dx, y, h, { t: t + i, look: old ? aged(look) : LOOKS[look], hair, arms: ['pocket', 'down'][i % 2], turn: -Math.sign(dx) * mix(0.55, 0.9, Math.abs(dx) / 640), nod: -0.12 - 0.75 * nod(i), l: dx > 0 ? 1 : 0.25, r: dx > 0 ? 0.25 : 1, shade: 0.75 });
  });
  if (stand) { blot(ctx, STAND.x, STAND.y + 12, 300, 34, '#1a1040', 0.75); scaled(ctx, STAND.x, STAND.y, 1, (c) => pedestal(c)); }
  if (dark <= 0) return;
  for (const [x, y, h, look, hair, i] of [[262, 1392, 1130, aged('indigo', 'grey'), 'short', 6], [1716, 1440, 1210, LOOKS.sand, 'bun', 7]]) personF(ctx, x, y, h, { t: t + i, back: 1, look, hair, arms: 'down', nod: -0.9 * nod(i), lean: 0, l: x > 960 ? 0.95 : 0, r: x > 960 ? 0 : 0.95, shade: 0.95 });
}
/** The gavel turns into the pedestal: both stretched to the box that lies between them */
export function gavelToStand(ctx, t, e) {
  const [w, h] = [mix(1040, STAND.w, e), mix(400, STAND.h, e)];
  const [x, y] = [mix(880, STAND.x, e), mix(836, STAND.y, e)];
  blot(ctx, x, y + 10, w * mix(0.5, 0.9, e), 40, '#1a1040', 0.8);
  const stretched = (width, height, draw) => (c) => { c.save(); c.translate(x, y); c.scale(w / width, h / height); draw(c); c.restore(); };
  const out = lin(0, 0.3, e); // the handle slides out of it to the right
  if (out < 1) stretched(1040, 400, (c) => handleOf(c, [[440 + 1300 * out, -196 - 160 * out], [1500 + 1300 * out, -330 - 160 * out]], [44, 38]))(ctx);
  blendOf(ctx, s2(lin(0.3, 0.75, e)), stretched(1040, 400, (c) => theGavel(c, 0, 0, t, 0, false)), stretched(STAND.w, STAND.h, (c) => pedestal(c, { name: 1 })));
}

// ── the candle in your hand, the same through S.02 to S.04 ──
/** (x, y) = its wick, size as in hand(). needle = where the flame points, in radians from upright · arrive 0..1 = the hand comes from the left and closes at 1 */
export function handCandle(ctx, t, x, y, size, { needle = 0, arrive = 1, glow = 3.4, lit = 1 } = {}) {
  const [ox, oy] = wickAt(0, 0, size);
  if (glow) halo(ctx, x, y - size * 0.2, size * 2.6, '#c9792c', 0.4 * lit, { grain: 0.4 });
  if (arrive >= 1) carriedCandle(ctx, x - ox, y - oy, size, { t });
  else {
    const reach = { pose: mixPose(POSE.relaxed, POSE.bottle, s2(lin(0.35, 1, arrive))), t };
    const far = 1300 * (1 - q4(arrive));
    if (arrive > 0) carriedCandle(ctx, x - ox - far, y - oy, size, { ...reach, holds: null });
    waxAt(ctx, x, y, size);
    if (arrive > 0.86) faded(ctx, s2(lin(0.86, 1, arrive)), (c) => paged(c, (q) => carriedCandle(q, x - ox, y - oy, size, { t }))); // the fingers close in front of it
  }
  ctx.save();
  ctx.translate(x, y + size * 0.012);
  ctx.rotate(needle);
  flame(ctx, 0, 0, size * 0.52, { t, lit, glow, lean: 3 * Math.sin(t * 5) });
  ctx.restore();
}
// ── S.03 ──
const farHills = () => soft('f night far', W + 900, 520, (c) => {
  body(c, (q) => blob(q, [[-40, 260, 1], [300, 170], [700, 230], [1200, 120], [1700, 200], [2300, 90], [2860, 190, 1], [2860, 560, 1], [-40, 560, 1]]), '#2e2a72', fade(2300, 60, 1300, 420, '#a0689a', 0.55));
}, 5);
/** pan = px the view has gone to the right · open 0..1 = the night there grows wide and light · ring 0..1 = the hoop is lit, at = its place on the page [x, y, r, tilt] */
export function wideNight(ctx, t, { pan = 0, open = 0, ring = 0, at = [0, 0, 0, 0.2] }) {
  ctx.save();
  ctx.translate(-pan * 0.18, 0);
  page(ctx, 'compass night', (c) => {
    dusk(c, 1720, 760, 1150, [[0, '#121238'], [0.3, '#201f5c'], [0.55, '#3b3080'], [0.8, '#7a5298'], [1, '#d58a92']], { flat: 0.62, base: 0.05 });
    const random = prng(73);
    for (let i = 0; i < 190; i++) form(c, (q) => q.arc(-100 + random() * (W + 300), -100 + random() * 800, 0.9 + random() * 2.1, 0, 7), `rgba(255,241,214,${0.25 + 0.6 * random()})`);
  });
  ctx.restore();
  if (open > 0) halo(ctx, 1560 - pan * 0.18, 770, 1050, '#f2a56a', 0.62 * open, { flat: 0.55, grain: 0.5 });
  ctx.drawImage(farHills(), -260 - pan * 0.34, 560, W + 900, 520);
  if (ring > 0) hoop(ctx, at[0], at[1], at[2], { tilt: at[3], lit: ring, t, part: 'back', thick: 0.013 });
  if (ring > 0) hoop(ctx, at[0], at[1], at[2], { tilt: at[3], lit: ring, t, part: 'front', thick: 0.013 });
  ctx.save();
  ctx.translate(-pan * 0.8, 0);
  page2(ctx, 'compass land', (c) => { // the plain, twice as wide as the page
    body(c, (q) => blob(q, [[-200, 880, 1], [500, 838], [1200, 872], [2000, 822], [2900, 858, 1], [2900, 1240, 1], [-200, 1240, 1]]), '#211d58', fade(2300, 780, 1500, 1160, '#8a5a90', 0.65));
    const random = prng(74);
    for (let i = 0; i < 260; i++) { const [x, y] = [random() * 2900 - 100, 868 + 230 * random()]; const h = (18 + 34 * random()) * (1 + (y - 860) / 260); lineOf(c, [[x, y], [x + 5, y - h * 0.6], [x + 14 + 10 * random(), y - h]], [[2.6, random() > 0.5 ? '#4c3f8c' : '#17153f', 0.9]], { curved: true }); }
  });
  ctx.restore();
}
const page2 = (ctx, key, draw) => ctx.drawImage(soft(`f ${key}`, 3100, H + 240, (c) => { c.translate(200, 120); draw(c); }, 0.01, 1), -200, -120);

// ── S.04 ──
export const BOWL = { x: 1130, y: 650, w: 1020, tilt: 0.42 };
/** The dish on the dark bench */
export function dishTable(ctx, t, { young = 1, lit = 0.9, glass = 1, slosh = 0 }) {
  page(ctx, 'dish bench', (c) => {
    dusk(c, 1000, 640, 1080, [[0, '#17153f'], [0.3, '#2b2563'], [0.6, '#5e4488'], [0.84, '#a86f92'], [1, '#e8a88f']], { flat: 0.68, base: 0.04 });
    form(c, (q) => q.rect(-140, 470, W + 280, 780), '#3f2f70', fade(1100, 420, 900, 1160, '#d98f80', 0.72), fade(-140, 800, 420, 740, '#191644', 0.9), fade(W + 140, 900, 1500, 800, '#191644', 0.8));
    form(c, (q) => q.rect(-140, 466, W + 280, 7), '#e8a88f', fade(-140, 0, 500, 0, '#3f2f70', 1), fade(W + 140, 0, 1560, 0, '#3f2f70', 1));
  });
  ctx.drawImage(bottles(), 1130, 84, 760, 400);
  blot(ctx, BOWL.x + 20, BOWL.y + 90, 620, 190, '#140f38', 0.75);
  dish(ctx, BOWL.x, BOWL.y, BOWL.w, { t, tilt: BOWL.tilt, young, lit, cells: 1, glass, slosh, spin: 0.05 * t });
}
const bottles = () => soft('f dish shelf', 760, 400, (c) => {
  for (const [x, w, h, colour] of [[70, 90, 210, '#5a6ab8'], [200, 60, 290, '#a87aa8'], [330, 120, 180, '#6a7fc4'], [480, 70, 250, '#c98a98'], [620, 110, 200, '#5f58a8']]) form(c, (q) => q.roundRect(x - w / 2, 384 - h, w, h, 16), colour, fade(x + w / 2, 0, x - w * 0.2, 0, '#ffd9b0', 0.7), fade(x, 400, x, 384 - h * 0.6, '#231f5c', 0.8));
}, 11);
