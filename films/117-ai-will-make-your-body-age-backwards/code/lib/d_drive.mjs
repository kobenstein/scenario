// Station D, 5.07 to 5.09: the drive home through rain at night, seen over your shoulder. First everything is only soft light, then the road gets its edges back.
import { art, circlePts, clamp, form, H, halo, mix, P, prng, s2, scaled, soft, W } from '../../../../bausatz/index.mjs';
import { onRoad, perspective } from './road.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, sky, smooth, TAU } from './d_kit.mjs';

const VAN = [1090, 392]; // where the road goes
export const SPINE = perspective({ x: 1010, y: 1130, half: 900 }, { x: VAN[0], y: VAN[1] + 14, half: 9 }, [[0.35, -60]], 60);
const alongSide = (side, from, to, count = 40) => Array.from({ length: count + 1 }, (_, i) => onRoad(SPINE, mix(from, to, i / count), side));

// ── outside ──
const outside = (c, sharp) => {
  laySky(c, sky('drive night', VAN[0], VAN[1] + 30, 760, [[0, '#0c1040'], [0.4, '#232266'], [0.7, '#5a3f88'], [0.9, '#a4648a'], [1, '#e79a80']], { base: 0.08, flat: 0.55 }));
  // houses and trees on both sides
  const random = prng(12);
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
    const far = i / 9;
    const x = VAN[0] + side * mix(1240, 60, far ** 0.55);
    const high = mix(520, 40, far ** 0.6) * (0.75 + 0.5 * random());
    const wide = mix(300, 30, far ** 0.6);
    const foot = VAN[1] + mix(210, 14, far ** 0.6);
    const tone = ['#17174f', '#1e1b5a', '#29236a', '#372c78'][Math.min(3, Math.floor(far * 4))];
    if (i % 3 === 1) form(c, smooth([[x - wide * 0.6, foot], [x - wide * 0.7, foot - high * 0.7], [x, foot - high], [x + wide * 0.7, foot - high * 0.65], [x + wide * 0.6, foot]]), tone);
    else {
      body(c, [[x - wide / 2, foot], [x - wide / 2, foot - high * 0.7], [x, foot - high], [x + wide / 2, foot - high * 0.7], [x + wide / 2, foot]], tone, fade(x - side * wide * 0.5, foot, x + side * wide * 0.2, foot, '#6d4a88', 0.6));
      if (far < 0.8) for (let k = 0; k < 3; k++) form(c, box(x - wide * 0.3 + k * wide * 0.23, foot - high * (0.3 + 0.16 * (k % 2)), wide * 0.13, high * 0.12), random() > 0.35 ? '#ffc66a' : '#2f2a6c');
    }
  }
  form(c, [[-200, VAN[1] + 60], [W + 200, VAN[1] + 60], [W + 200, 1300], [-200, 1300]], '#1a1a52', fade(VAN[0], VAN[1] + 40, VAN[0], 900, '#4a3a80', 0.7));
  const ground = [...alongSide(-1, 0, 1), ...alongSide(1, 0, 1).toReversed()];
  body(c, ground, '#2a2866', fade(VAN[0], VAN[1], 960, 760, '#b0708a', 0.75), fade(900, 1200, 960, 700, '#14133f', 0.7));
  for (let i = 0; i < 26; i++) { // wet: lights stand upside down in it
    const [x, y] = onRoad(SPINE, 0.25 + 0.72 * random(), random() * 1.8 - 0.9);
    const long = 20 + (y - VAN[1]) * 0.5 * random();
    form(c, (q) => q.ellipse(x, y, 5 + (y - VAN[1]) * 0.016, long, 0, 0, 7), null, (q) => { q.globalAlpha *= 0.4; fade(x, y - long, x, y + long, ['#ffcf8a', '#8fd0ee', '#ffb060'][i % 3], 0.9)(q); });
  }
  if (sharp) for (let i = 0; i < 14; i++) { const u = 0.3 + (i / 14) ** 1.3 * 0.7; lineOf(c, [onRoad(SPINE, u, 0.01), onRoad(SPINE, Math.min(1, u + 0.022), 0.01)], [[2 + 13 * u ** 2, '#cfc4e8', 0.55]]); }
};
const softOutside = () => soft('d drive soft', W + 240, H + 240, (c) => { c.translate(120, 120); outside(c, false); }, 30, 6);
const sharpOutside = () => art('d drive sharp', W + 240, H + 240, (c) => { c.translate(120, 120); outside(c, true); });
/** The lights of the town, soft as they are without edges. size 1 … 0.25 when the eye gets clearer */
function bokeh(ctx, t, size) {
  const seeds = chance(401, 400);
  for (let i = 0; i < 54; i++) {
    const near = (seeds[i * 5] + t * 0.055) % 1; // they come towards us
    const side = i % 2 ? 1 : -1;
    const far = near ** 2.2;
    const x = VAN[0] + side * (30 + far * (700 + 900 * seeds[i * 5 + 1]));
    const y = VAN[1] - 6 - far * 620 * (seeds[i * 5 + 2] - 0.18);
    const r = (16 + 100 * near ** 1.6 * (0.6 + 0.6 * seeds[i * 5 + 3])) * size;
    const tone = ['#ffb85a', '#ffd9a0', '#8fd4ee', '#ff9a4a', '#c9b4ff'][i % 5];
    const alpha = clamp(near * 6) * clamp((1 - near) * 6) * (0.62 + 0.12 * Math.sin(t * 2 + i));
    faded(ctx, alpha, (c) => { form(c, (q) => q.arc(x, y, r, 0, 7), tone, fade(x - r, y - r, x + r * 0.4, y + r * 0.4, '#fff6dc', 0.35)); lineOf(c, circlePts(x, y, r * 0.95, 40).concat([[x, y - r * 0.95]]), [[Math.max(1.5, r * 0.06), '#fff4d6', 0.55]]); });
    faded(ctx, alpha * 0.35, (c) => form(c, (q) => q.ellipse(x, 2 * (VAN[1] + 30) - y + far * 200, r * 0.6, r * 1.7, 0, 0, 7), tone));
  }
}
/** One golden edge of the road, drawn from here to the horizon 0..1 */
function goldenEdge(ctx, side, drawn, t) {
  if (drawn <= 0) return;
  const line = alongSide(side, 1, 1 - drawn, 60);
  for (let i = 0; i < 60; i++) {
    const wide = 2.4 + 15 * (1 - (i / 60) * drawn) ** 2.4;
    lineOf(ctx, [line[i], line[i + 1]], [[wide * 4, '#ff9a34', 0.16], [wide * 1.9, '#ffb84a', 0.4], [wide, P.g2, 1], [wide * 0.4, '#fffbe4', 1]]);
  }
  if (drawn < 1) halo(ctx, line[60][0], line[60][1], 130, '#ffdf9a', 0.95, { grain: 0.3 });
  else for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; halo(ctx, ...onRoad(SPINE, 1 - u, side).slice(0, 2), 20 + 70 * (1 - u), '#fff0c0', 0.7, { grain: 0.2 }); }
}
/** The kerb on the right: stone by stone, wet and sharp */
function curb(ctx, t, there) {
  if (there <= 0) return;
  faded(ctx, there, (c) => {
    for (let i = 0; i < 20; i++) {
      const place = ((i + ((t * 1.1) % 1)) / 20) ** 0.62;
      const [a, b] = [0.12 + 0.95 * place, 0.12 + 0.95 * place + 0.042 * (0.4 + place)].map((u) => Math.min(1, u));
      const [ax, ay, aw] = onRoad(SPINE, a, 1.03);
      const [bx, by, bw] = onRoad(SPINE, b, 1.03);
      const up = (w) => w * 0.15;
      const face = [[ax, ay], [bx, by], [bx, by - up(bw)], [ax, ay - up(aw)]];
      const top = [[ax, ay - up(aw)], [bx, by - up(bw)], [bx + bw * 0.24, by - up(bw)], [ax + aw * 0.24, ay - up(aw)]];
      body(c, top, '#7c74b8', fade(ax, ay - up(aw), ax + aw * 0.2, ay, '#ffe6b8', 0.85));
      body(c, face, '#4a4290', fade(ax, ay, bx, by - up(bw), '#ffcf8a', 0.7));
      lineOf(c, [[ax, ay - up(aw)], [bx, by - up(bw)]], [[1 + bw * 0.013, '#fffaf0', 0.95]]);
      form(c, (q) => q.ellipse((ax + bx) / 2 - bw * 0.05, (ay + by) / 2 + bw * 0.02, bw * 0.05, bw * 0.012, 0, 0, 7), 'rgba(255,236,190,.7)');
    }
  });
}
/** Someone on a bike from behind. (x, y) = the ground, h = height of rider and bike */
export function cyclist(ctx, x, y, h, t, { light = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => q.ellipse(0, 8, 190, 22, 0, 0, 7), 'rgba(10,8,40,.55)');
    faded(c, 0.5 * light, (q) => form(q, (p) => p.ellipse(0, 130, 34, 150, 0, 0, 7), null, fade(0, 0, 0, 260, '#ffa02e', 0.9)));
    body(c, (q) => q.roundRect(-13, -330, 26, 334, 13), '#12103c', fade(16, 0, -8, 0, '#ffd9a0', 0.6)); // the wheel
    const pedal = Math.sin(t * 6.5);
    for (const side of [-1, 1]) {
      const foot = [side * 58, -150 + 62 * pedal * side];
      const knee = [side * 78, -330 + 40 * pedal * side];
      lineOf(c, [[side * 34, -450], knee, foot], [[62, '#232a6e'], [18, '#6f7ad0', 0.4]]);
      form(c, (q) => q.roundRect(foot[0] - 30, foot[1] - 8, 60, 30, 10), '#0d0c30');
    }
    body(c, smooth([[-62, -470], [62, -470], [30, -430], [-30, -430]]), '#12103c');
    const sway = 6 * pedal;
    const back = smooth([[-96 + sway, -470], [-132 + sway, -640], [-112 + sway, -800], [0 + sway, -838], [112 + sway, -800], [132 + sway, -640], [96 + sway, -470], [0 + sway, -446]]);
    for (const side of [-1, 1]) lineOf(c, [[side * 108 + sway, -770], [side * 176 + sway, -610], [side * 150, -480]], [[58, '#2b8f8c'], [16, '#a6efd8', 0.5]]);
    body(c, back, '#35a39c', fade(-150, -860, 20, -600, '#c4f5e0', 0.8), fade(160, -440, 20, -620, '#17506a', 0.8));
    lineOf(c, [[-104 + sway, -640], [104 + sway, -640]], [[26, '#fff3c4', 0.95]]);
    lineOf(c, [[-196, -486], [-140, -492]], [[20, '#12103c']]);
    lineOf(c, [[140, -492], [196, -486]], [[20, '#12103c']]);
    body(c, (q) => q.ellipse(sway * 1.4, -900, 62, 66, 0, 0, 7), '#8a5638');
    body(c, smooth([[-78 + sway * 1.4, -900], [-70 + sway * 1.4, -968], [0 + sway * 1.4, -1000], [70 + sway * 1.4, -968], [78 + sway * 1.4, -900], [0 + sway * 1.4, -884]]), '#e9e2f4', fade(-80, -1000, 30, -900, '#ffffff', 0.8), fade(90, -880, 0, -940, '#7a70b8', 0.7));
    form(c, (q) => q.arc(0, -392, 25, 0, 7), '#ffa02e', fade(-20, -410, 14, -384, '#fff0b8', 0.95));
    halo(c, 0, -392, 300 * (0.86 + 0.14 * Math.sin(t * 9)), '#ffa63a', light, { grain: 0.3 });
  });
}

// ── the pane ──
/** Drops on the glass: small ones that sit, some that run. wiped(x, y) 0..1 = how clean the wiper has just left the place */
function rain(ctx, t, wiped) {
  const seeds = chance(77, 1500);
  for (let i = 0; i < 230; i++) {
    const [x, y] = [seeds[i * 4] * W, 40 + seeds[i * 4 + 1] * 800];
    const born = clamp((((t * 0.8 + seeds[i * 4 + 2] * 3) % 3) / 3) * 4) * (1 - wiped(x, y));
    const r = (4 + 11 * seeds[i * 4 + 3] ** 2) * born;
    if (r > 1.5) glassDrop(ctx, x, y, r);
  }
  for (let i = 0; i < 9; i++) {
    const u = (t * (0.32 + 0.2 * seeds[i + 900]) + seeds[i + 950]) % 1;
    const x = 120 + i * 205 + 14 * Math.sin(u * 14 + i);
    const y = -40 + u * u * 1000;
    if (wiped(x, y) > 0.5) continue;
    lineOf(ctx, [[x - 6, y - 130], [x + 3, y - 60], [x, y]], [[7, '#dfe6ff', 0.2]]);
    glassDrop(ctx, x, y, 13);
  }
}
/** A drop on the pane: the lights stand upside down in it */
export function glassDrop(ctx, x, y, r) {
  form(ctx, (c) => c.ellipse(x, y, r * 0.86, r * 1.08, 0, 0, 7), 'rgba(30,26,92,.62)');
  form(ctx, (c) => c.ellipse(x, y + r * 0.42, r * 0.58, r * 0.4, 0, 0, 7), 'rgba(255,214,150,.85)');
  form(ctx, (c) => c.ellipse(x - r * 0.3, y - r * 0.5, r * 0.22, r * 0.18, 0, 0, 7), 'rgba(255,255,255,.95)');
}
const HUB = [980, 1010];
const LONG = 860;
/** The wiper goes there and back every 1.7 s, 0 = lying on the left … 1 = up on the right */
const wiperAt = (t) => 0.5 - 0.5 * Math.cos(clamp(((t % 1.7) / 1.25)) * TAU);
const wiperAngle = (t) => mix(-Math.PI * 0.965, -Math.PI * 0.2, wiperAt(t));

// ── inside ──
const cabin = () => art('d drive cabin', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  // roof, posts and dashboard as one frame
  c.beginPath();
  c.rect(-120, -120, W + 240, H + 240);
  smooth([[118, 806, 1], [250, 190], [420, 62], [960, 34], [1540, 58], [1730, 180], [1850, 806, 1], [1400, 772], [960, 764], [520, 776]])(c);
  c.save();
  c.clip('evenodd');
  body(c, box(-120, -120, W + 240, H + 240), '#15133f', fade(960, 740, 960, 1080, '#3d2f74', 0.75), fade(960, 100, 960, -60, '#26225c', 0.8));
  rim(smooth([[118, 806, 1], [250, 190], [420, 62], [960, 34], [1540, 58], [1730, 180], [1850, 806, 1], [1400, 772], [960, 764], [520, 776]]), '#d98f7a', 20, 0.75)(c);
  c.restore();
  body(c, smooth([[-120, 900, 1], [300, 838], [960, 812], [1600, 834], [2040, 900, 1], [2040, 1300, 1], [-120, 1300, 1]]), '#1c1950', fade(1000, 800, 1000, 940, '#8a5a8c', 0.7));
  // the round dials behind the wheel, a mirror at the roof
  for (const [x, r] of [[520, 74], [690, 74]]) { body(c, (q) => q.ellipse(x, 906, r, r * 0.72, 0, 0, 7), '#0e0d34', rim((q) => q.ellipse(x, 906, r, r * 0.72, 0, 0, 7), '#ffbf5a', 9, 0.85)); lineOf(c, [[x, 916], [x + 34, 876]], [[5, '#ffd98a']]); }
  body(c, (q) => q.roundRect(1010, 46, 300, 92, 34), '#0f0e36', rim((q) => q.roundRect(1010, 46, 300, 92, 34), '#8a78c0', 7, 0.8));
  body(c, (q) => q.roundRect(1026, 58, 268, 66, 24), '#3a3278', fade(1290, 60, 1100, 120, '#ffb87a', 0.6));
  for (const [x, w] of [[1360, 190], [1580, 150]]) body(c, (q) => q.roundRect(x, 872, w, 40, 14), '#100f38', rim((q) => q.roundRect(x, 872, w, 40, 14), '#5a4a98', 5, 0.8));
});
const driver = () => art('d driver', 1100, 1200, (c) => {
  // the wheel, the hand on it, then you from behind
  lineOf(c, Array.from({ length: 41 }, (_, i) => { const a = Math.PI * (1.02 + 0.96 * (i / 40)); return [606 + 330 * Math.cos(a), 760 + 270 * Math.sin(a)]; }), [[44, '#0c0b2e'], [12, '#7a68b4', 0.7]]);
  you(c, 420, 2560, 2300, { age: 60, yaw: 2.14, dark: 0.62, l: 0.25, r: 1, top: 0.9, shade: 0.6, stoop: 0.06, arms: 'down' });
  lineOf(c, [[700, 1010], [830, 890], [896, 690]], [[132, '#a8741e'], [30, '#ffdf8a', 0.55]]);
  form(c, (q) => q.ellipse(902, 652, 62, 52, 0.5, 0, 7), '#8a5638', fade(960, 600, 890, 660, '#ffcf9a', 0.8));
});
/**
 * drive(ctx, t, options): clear 0..1 = how sharp the world outside is · right, left 0..1 = the golden edges · curb 0..1 · bike −1..0 = a soft light comes, 0..1 = it turns out to be a cyclist
 * aside 0..1 = you give way, everything outside moves to the right
 */
export function drive(ctx, t, { clear, right, left, kerb, bike, aside = 0 }) {
  const angle = wiperAngle(t);
  const wiped = (x, y) => {
    const [dx, dy] = [x - HUB[0], y - HUB[1]];
    if (Math.hypot(dx, dy) > LONG || Math.hypot(dx, dy) < 180) return 0;
    const a = Math.atan2(dy, dx);
    const since = [0, 0.12, 0.25, 0.4, 0.6].find((back) => Math.abs(wiperAngle(t - back) - a) < 0.34);
    return since === undefined ? 0 : 1 - since;
  };
  ctx.save();
  ctx.translate(150 * aside, 0);
  ctx.rotate(-0.012 * aside + 0.0016 * Math.sin(t * 5));
  const jolt = 2.4 * Math.sin(t * 7.3) + 1.6 * Math.sin(t * 11.1);
  ctx.translate(0, jolt);
  ctx.drawImage(softOutside(), -300, -120, W + 420, H + 240);
  faded(ctx, clear, (c) => c.drawImage(sharpOutside(), -300, -120, W + 420, H + 240));
  halo(ctx, 1000, 800, 560, '#ffcf8a', 0.55, { flat: 0.5, grain: 0.4 }); // our own light on the wet road
  bokeh(ctx, t, mix(1, 0.34, clear));
  goldenEdge(ctx, 1, right, t);
  goldenEdge(ctx, -1, left, t);
  curb(ctx, t, kerb);
  if (bike > -1) {
    const [x, y] = onRoad(SPINE, 0.62 + 0.03 * Math.sin(t * 0.8), 0.46);
    const sharp = s2(clamp(bike));
    faded(ctx, (1 - sharp) * s2(clamp(bike + 1)), (c) => { for (const [dx, dy, r, tone] of [[0, -150, 70, '#ffa63a'], [-14, -270, 52, '#8fe0d0'], [16, -60, 46, '#ffcf8a']]) faded(c, 0.72, (q) => { form(q, (p) => p.arc(x + dx, y + dy, r, 0, 7), tone, fade(x + dx - r, y + dy - r, x + dx + r * 0.4, y + dy + r * 0.4, '#fff6dc', 0.35)); lineOf(q, circlePts(x + dx, y + dy, r * 0.95, 40).concat([[x + dx, y + dy - r * 0.95]]), [[4, '#fff4d6', 0.55]]); }); halo(c, x, y - 150, 190, '#ffa63a', 0.8, { grain: 0.3 }); });
    faded(ctx, sharp, (c) => cyclist(c, x, y, 430, t));
  }
  ctx.restore();
  rain(ctx, t, wiped);
  lineOf(ctx, [HUB, [HUB[0] + LONG * Math.cos(angle), HUB[1] + LONG * Math.sin(angle)]], [[20, '#0c0b30'], [5, '#6a5aa8', 0.8]]);
  ctx.drawImage(cabin(), -120, -120);
  ctx.drawImage(driver(), -130 + 3 * Math.sin(t * 1.1), 40 + jolt * 0.6);
}
