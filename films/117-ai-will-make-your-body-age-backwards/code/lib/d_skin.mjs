// Station D, 5.10 to 5.13: skin as hills in the morning, the dressing table that gets switched off, and the cut that closes while a child falls off a bike and rides on.
import { art, bk, clamp, form, H, halo, LOOK, mix, mixHex, P, prng, s2, scaled, W } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { CUT, cutOutline } from './hook_parts.mjs';
import { gate } from './d_body.mjs';
import { crate, perspective, road, stopSign } from './road.mjs';
import { body, fade, relief, rim, you } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, sky, smooth, TAU } from './d_kit.mjs';

// ── skin from close by ──
const LANE = perspective({ x: 560, y: 1130, half: 420 }, { x: 1010, y: 520, half: 9 }, [[0.55, 190], [0.25, -240]], 60);
const HILL = [[-160, 690], [120, 610], [420, 640], [760, 560], [1080, 520], [1400, 570], [1720, 500], [2080, 560]];
const skinHills = () => art('d skin hills', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.save();
  c.beginPath();
  smooth([[-160, 1300, 1], ...HILL, [2080, 1300, 1]])(c);
  c.clip();
  const lines = (x, y) => Math.sin(x * 0.045 + Math.sin(y * 0.02) * 2.2 + y * 0.03) * Math.sin(y * 0.052 - x * 0.021);
  relief(c, 'd skin hills', [-120, 380, W + 240, H - 260], (x, y) => 120 * Math.sin(x * 0.0043 + 1.2 + y * 0.002) * Math.sin(y * 0.0058 + 0.6) + 60 * Math.sin(x * 0.0021 + 2) + (y - 520) * -0.32 + 5.5 * lines(x, y) * clamp((y - 480) / 300), { x: 1500, y: -300, z: 720, reach: 1900, wrap: 0.1 }, [[0, '#6b3f6e'], [0.2, '#a0607a'], [0.4, '#d98a76'], [0.6, '#f6b98a'], [0.8, '#ffdcae'], [1, '#fff4d6']], { soft: 0, grain: 0.3, seed: 14, tone: (value) => value * 1.5 });
  c.restore();
  rim((q) => smooth(HILL, { close: false })(q), '#fff0c4', 16, 0.8, { open: true })(c);
});
/** stroke 0..1 = a warm breath of wind runs over the hairs from left to right · hop 0..1 = the crate makes its one step through the gate · hazy 0..1 = the far stops stand out in the haze */
export function skinLand(ctx, t, { hop, hazy, stroke = 0 }) {
  const wave = stroke > 0 && stroke < 1 ? mix(-300, 2300, stroke) : null;
  laySky(ctx, sky('skin morning', 1500, 300, 1200, [[0, '#8f86c8'], [0.35, '#c6a4c4'], [0.62, '#f6bfa6'], [0.85, '#ffe0b0'], [1, '#fffae4']], { base: 0.1, flat: 0.7 }));
  halo(ctx, 1500, 300, 560, '#fff3cc', 0.8, { grain: 0.35 });
  form(ctx, (c) => c.arc(1500, 300, 66, 0, 7), '#fffbe8');
  // the mountains of the other stops, far away in the haze
  for (const [points, tone, lit] of [[[[-160, 520], [140, 330], [360, 410], [560, 300], [800, 450], [1080, 390], [1300, 470], [2080, 420]], '#a893cc', '#e6c4d0'], [[[-160, 600], [200, 470], [520, 520], [860, 440], [1200, 520], [1560, 440], [2080, 520]], '#b995c0', '#f2cdbf']]) form(ctx, smooth([[-160, 900, 1], ...points, [2080, 900, 1]]), tone, fade(1500, 260, 500, 620, lit, 0.9));
  [[2, 560, 306, 128], [3, 168, 336, 96]].forEach(([stop, x, y, h], i) => stopSign(ctx, x, y + 4, h * mix(0.86, 1, bk(hazy)), stop, { name: 0, side: 1, lit: 0.8, glow: 0.7 * s2(clamp(hazy * 2 - i * 0.5)) * (1 - 0.3 * Math.sin(t * 3 + i)), t }));
  ctx.drawImage(skinHills(), -120, -120);
  road(ctx, LANE, { tone: '#d59a68', lit: '#fff3cc', shade: '#8a4d6c', go: 0 });
  hair(ctx, t, 0, wave);
  stopSign(ctx, 1500, 1016, 800, 1, { side: 1, rot: 0.008 * Math.sin(t * 1.2), t });
  // the gate and the crate right in front of it
  gate(ctx, 700, 922, 330, 1);
  const jump = Math.sin(Math.PI * clamp(hop));
  const x = mix(392, 700, s2(hop));
  form(ctx, (c) => c.ellipse(x + 20, 940, 104 - 26 * jump, 17 - 5 * jump, 0, 0, 7), 'rgba(80,40,96,.45)');
  ctx.save();
  ctx.translate(x, 940 - 92 * jump);
  ctx.rotate(0.1 * jump * Math.cos(Math.PI * hop));
  crate(ctx, 0, 0, 176, { on: 0.55 + 0.45 * s2(hop), side: 1 });
  ctx.restore();
  hair(ctx, t, 1, wave);
}
/** Fine hairs like grass, all bent the same way. row 0 = on the hills, 1 = in front */
function hair(ctx, t, row, wave = null) {
  const seeds = chance(230 + row, 900);
  const blades = Array.from({ length: row ? 54 : 150 }, (_, i) => [seeds[i * 4] * 2060 - 70, row ? 1100 : 600 + 420 * seeds[i * 4 + 1] ** 1.3, seeds[i * 4 + 2], seeds[i * 4 + 3]]).toSorted((a, b) => a[1] - b[1]);
  for (const [x, y, size, tone] of blades) {
    if (!row && Math.abs(x - 700) < 230 && y > 760) continue;
    const high = (row ? 210 : 40 + (y - 560) * 0.3) * (0.6 + 0.7 * size);
    const wide = row ? 9 : 2.4 + (y - 560) * 0.008;
    const near = wave === null ? 0 : Math.exp(-(((x - wave) / 230) ** 2)); // the wind lies on this one now
    const bend = high * (0.62 + 0.16 * Math.sin(t * 1.5 + x * 0.006 + size) + 0.55 * near);
    form(ctx, smooth([[x - wide, y, 1], [x + bend * 0.24 - wide * 0.4, y - high * 0.6], [x + bend, y - high * (1 - 0.22 * near), 1], [x + bend * 0.34 + wide * 0.5, y - high * 0.55], [x + wide, y, 1]]), mixHex(row ? (tone > 0.6 ? '#b8607a' : '#5a3270') : (tone > 0.55 ? '#fff0c8' : '#7a4470'), row ? '#e2876c' : '#ffd98a', Math.round(near * 9) / 10));
  }
}
/** Middle of the front of the crate when it stands in the gate, and its width */
export const CRATE = [700, 870, 176];

// ── the dressing table ──
const BULBS = [...Array.from({ length: 8 }, (_, i) => [470 + i * 140, 84]), ...[0, 1, 2, 3].flatMap((i) => [[404, 170 + i * 132], [1516, 170 + i * 132]])];
export const LASTBULB = 10; // on the left, the second from above
export const lastBulb = () => BULBS[LASTBULB];
const TABLE = 806;
const jar = (c, x, y, w, h, [tone, lit, dark], cap) => {
  form(c, (q) => q.ellipse(x + w * 0.1, y + 4, w * 0.6, h * 0.08 + 6, 0, 0, 7), 'rgba(40,18,70,.45)');
  body(c, (q) => q.roundRect(x - w / 2, y - h, w, h, w * 0.14), tone, fade(x - w / 2, y - h, x + w * 0.1, y, lit, 0.9), fade(x + w / 2, y, x + w * 0.05, y - h * 0.4, dark, 0.8));
  body(c, (q) => q.roundRect(x - w * 0.54, y - h * 1.02 - cap, w * 1.08, cap, 7), P.g3, fade(x - w / 2, 0, x + w * 0.1, 0, P.g0, 0.9), fade(x + w / 2, 0, x + w * 0.1, 0, P.g5, 0.7));
};
/** The first jar stands where the crate stood: middle and width */
export const JAR = [640, 772, 190];
const firstJar = (c, x = JAR[0], y = TABLE + 34, k = 1) => { jar(c, x, y, JAR[2] * k, 128 * k, ['#f3dcd8', '#ffffff', '#a8708c'], 40 * k); form(c, (q) => q.roundRect(x - 58 * k, y - 92 * k, 116 * k, 52 * k, 6), '#fffaf0'); form(c, (q) => q.arc(x, y - 66 * k, 15 * k, 0, 7), '#d98a76'); };
const jars = () => art('d jars', W, 420, (c) => {
  c.translate(0, -TABLE + 260);
  const tones = [['#c9b4e0', '#ffffff', '#6a4f9a'], ['#f0b8a0', '#fff0dc', '#a85a6a'], ['#8fc8c4', '#eafff6', '#3a6a86'], ['#f5d79a', '#fffbe4', '#b8783e']];
  const random = prng(8);
  [170, 268, 372, 486, 812, 906, 1440, 1530, 1640, 1760].forEach((x, i) => jar(c, x, TABLE + 14 + 26 * (i % 2), 60 + 46 * random(), 74 + 130 * random(), tones[i % 4], 18 + 30 * random()));
  firstJar(c);
});
const darkJars = () => art('d jars dark', W, 420, (c) => { c.drawImage(jars(), 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#231d5a'; c.fillRect(0, 0, W, 420); });
/** lit(i) 0..1 = every bulb · walk = seconds since you turned to go */
export function dressingTable(ctx, t, { lit, walk }) {
  const mean = BULBS.reduce((sum, _, i) => sum + lit(i), 0) / BULBS.length;
  const step = Math.round(mean * 12) / 12;
  laySky(ctx, sky('vanity dark', 960, 360, 900, [[0, '#17143f'], [0.5, '#2f2664'], [1, '#54407e']], { base: 0.1 }));
  faded(ctx, mean, (c) => laySky(c, sky('vanity lit', 960, 330, 1050, [[0, '#6a3f78'], [0.4, '#b0647e'], [0.7, '#e8a080'], [1, '#ffd9a4']], { base: 0.12, seed: 7 })));
  // the mirror
  body(ctx, (c) => c.roundRect(350, 30, 1220, 700, 40), mixHex('#241d56', '#c98a6a', step), fade(350, 30, 960, 500, mixHex('#4a3a80', '#ffe4b8', step), 0.8));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(454, 134, 1012, 540, 18);
  ctx.clip();
  form(ctx, box(454, 134, 1012, 540), mixHex('#1b184c', '#a9789c', step), fade(454, 134, 1200, 700, mixHex('#3a3478', '#ffd9b4', step), 0.85));
  for (const x of [560, 760, 1180]) form(ctx, [[x, 134], [x + 120, 134], [x - 90, 674], [x - 210, 674]], `rgba(255,250,235,${0.05 + 0.13 * step})`);
  if (walk < 0.9) you(ctx, 940 + 900 * Math.max(0, walk) ** 1.3, 1120, 900, { t, age: 60, yaw: s2(clamp(walk * 2.6)), l: 0.7 * mean, r: 0.7 * mean, top: 0.8 * mean, dark: mix(0.8, 0.12, mean), ph: walk * 1.1, amp: s2(clamp(walk * 3)) });
  ctx.restore();
  BULBS.forEach(([x, y], i) => {
    const on = lit(i);
    if (on > 0) halo(ctx, x, y, 150, '#ffe2a0', 0.85 * on, { grain: 0.3 });
    form(ctx, (c) => c.arc(x, y, 31, 0, 7), mixHex('#4a4080', '#fff6d4', Math.round(on * 10) / 10), fade(x - 30, y - 30, x + 10, y + 10, on > 0.5 ? '#ffffff' : '#8a7cc0', 0.8));
  });
  // the table with all its jars, and you in front of it
  body(ctx, box(-140, TABLE, W + 280, 420), mixHex('#231c54', '#b06a72', step), fade(960, TABLE, 960, 1120, mixHex('#4a3a84', '#ffd2a4', step), 0.75), rim(box(-140, TABLE, W + 280, 420), mixHex('#6a5aa8', '#fff0cc', step), 10, 0.7));
  ctx.drawImage(jars(), 0, TABLE - 260);
  if (mean < 1) faded(ctx, 0.66 * (1 - mean), (c) => c.drawImage(darkJars(), 0, TABLE - 260));
  if (walk < 2.4) {
    const turn = s2(clamp(walk * 2.6));
    you(ctx, 1190 + 760 * Math.max(0, walk) ** 1.25, 1420, 1250, { t, age: 60, yaw: mix(2, 1, turn), l: mix(0.3, 0.8, mean), r: mix(0.4, 0.9, mean), top: mix(0.4, 1, mean), dark: mix(0.55, 0.2, mean), arms: walk < 0 ? { l: ['down', 'reach', s2(clamp(1 + walk * 4))], r: 'down' } : 'down', raise: 0.7, ph: walk * 1.1, amp: s2(clamp(walk * 3)) });
  }
}

// ── the cut closes, the child rides on ──
/** The back of your hand in the morning sun: middle of the palm, length, options for hand() */
const YOURHAND = [470, 700, 900, { pose: POSE.spread, look: LOOK.yellow, side: 'right', yaw: 180, roll: -4, l: 0.15, r: 1, top: 0.6, shade: 0.55 }];
const HANDAT = { x: 494, y: 1010, k: 0.92, rot: 0.1 }; // the cut lies on it, in the units of the hand of the hook
const onHand = ([x, y]) => { const { x: hx, y: hy, k, rot } = HANDAT; return [hx + k * (x * Math.cos(rot) - y * Math.sin(rot)), hy + k * (x * Math.sin(rot) + y * Math.cos(rot))]; };
/** The middle of the cut on the page */
export const CUTAT = onHand([(CUT[0][0] + CUT[1][0]) / 2, (CUT[0][1] + CUT[1][1]) / 2]);
const RIDGE = [[700, 800], [980, 742], [1260, 716], [1560, 734], [1840, 700], [2080, 706]];
/** Height of the ridge at x */
const ridgeAt = (x) => { const k = Math.max(0, Math.min(RIDGE.length - 2, RIDGE.findIndex(([rx]) => rx > x) - 1)); const [[ax, ay], [bx, by]] = [RIDGE[k], RIDGE[k + 1]]; return mix(ay, by, s2(clamp((x - ax) / (bx - ax)))); };
const meadow = () => art('d day meadow', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  form(c, smooth([[-160, 1300, 1], [-160, 720], [260, 640], [760, 690], [1200, 610], [1640, 640], [2080, 580], [2080, 1300, 1]]), '#7f79b8', fade(1500, 500, 800, 900, '#f2c6b0', 0.8));
  body(c, smooth([[-160, 1300, 1], [-160, 880], [300, 850], ...RIDGE, [2080, 1300, 1]]), '#4f7f8c', fade(1560, 640, 1100, 1080, '#ffe0a0', 0.85), fade(-100, 1240, 500, 860, '#2a2a6e', 0.8));
  const random = prng(21);
  for (let i = 0; i < 260; i++) { const x = 640 + 1400 * random(); const y = ridgeAt(x) + 8 + 330 * random() ** 1.4; const high = 14 + (y - 680) * 0.12; form(c, [[x - 4, y], [x + 4, y], [x + 7, y - high]], ['#ffe7a8', '#2f5a78', '#e8f0b0', '#38648a'][i % 4]); }
  for (let i = 0; i < 46; i++) { const x = 760 + 1200 * random(); const y = ridgeAt(x) + 40 + 280 * random(); form(c, (q) => q.arc(x, y, 4 + 5 * random(), 0, 7), ['#ffd86a', '#fff6e0', '#e8a0b8'][i % 3]); }
});
/** heal 0..4 = days that have gone · ride = place of the child, see kid() */
export function cutAndKid(ctx, t, { heal, ember = 1, kid }) {
  laySky(ctx, sky('day by day', 1500, 260, 1300, [[0, '#7f86cc'], [0.35, '#b3a4d4'], [0.6, '#f0bfb4'], [0.85, '#ffe3b4'], [1, '#fffae8']], { base: 0.12, flat: 0.7 }));
  for (let i = 0; i < 4; i++) { // one small sun for every day that went by
    const there = clamp(heal - i);
    if (there <= 0) continue;
    const [x, y] = [1050 + i * 220, 330 - 70 * Math.sin((i + 0.5) * 0.78) + 330 * (1 - bk(there, 1.2))];
    halo(ctx, x, y, 170, '#ffe9a8', 0.75 * there, { grain: 0.3 });
    form(ctx, (c) => c.arc(x, y, 50, 0, 7), '#ffc84e', fade(x + 40, y - 46, x - 20, y + 20, '#fffdf0', 0.9));
  }
  ctx.drawImage(meadow(), -120, -120);
  kidOnBike(ctx, t, kid);
  const gap = [1, 0.72, 0.42, 0.16, 0][Math.floor(clamp(heal, 0, 4))];
  const next = [1, 0.72, 0.42, 0.16, 0][Math.min(4, Math.floor(heal) + 1)];
  const wide = mix(gap, next, s2(clamp((heal % 1) * 1.6)));
  const { x, y, k, rot } = HANDAT;
  ctx.drawImage(art('d your hand', 1100, 1300, (c) => hand(c, ...YOURHAND)), 0, 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(k, k);
  if (wide > 0.01) openCut(ctx, t, wide, ember * (1 - 0.7 * clamp(heal / 4)));
  if (heal >= 2.6) faded(ctx, s2(clamp((heal - 2.6) / 0.8)) * (1 - 0.55 * s2(clamp((heal - 3.6) / 0.4))), (c) => lineOf(c, [CUT[0], CUT[1]], [[8, '#ffdcb0', 0.8]])); // what is left of it, a pale line
  ctx.restore();
}
/** The open cut: dark inside, with a glow at its bottom and two golden lips */
function openCut(ctx, t, wide, ember) {
  const line = smooth(cutOutline(wide));
  const [from, to] = CUT;
  const [cx, cy] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  faded(ctx, clamp(wide * 6), (c) => {
    halo(c, cx, cy, 210, '#ff9d3c', 0.5 * ember * (0.85 + 0.15 * Math.sin(t * 2.6)), { flat: 0.6, grain: 0.4 });
    body(c, line, '#4d2738', fade(cx, cy + 26 * wide, cx, cy - 20 * wide, '#ffae48', 0.95 * ember));
    lineOf(c, cutOutline(wide).concat([cutOutline(wide)[0]]), [[16, '#ff9a34', 0.22], [5, P.g1, 0.95]]);
  });
}

// ── the child ──
const KID = 330; // height of child and bike
/** The front wheel of the bike when the child is at x: middle and radius */
export const wheelAt = (x) => [x + KID * 0.31, ridgeAt(x) - KID * 0.185, KID * 0.185];
/** One wheel with its spokes, the same drawing turns into a button */
export function wheel(c, x, y, r, turn, { tyre = '#1b1a50', spoke = '#fff0cc' } = {}) {
  lineOf(c, Array.from({ length: 49 }, (_, i) => [x + r * 0.92 * Math.cos((i / 48) * TAU), y + r * 0.92 * Math.sin((i / 48) * TAU)]), [[r * 0.17, tyre], [r * 0.05, '#c8bce8', 0.8]]);
  for (let i = 0; i < 10; i++) { const a = turn + (i / 10) * TAU; lineOf(c, [[x, y], [x + r * 0.84 * Math.cos(a), y + r * 0.84 * Math.sin(a)]], [[r * 0.03, spoke]]); }
  form(c, (q) => q.arc(x, y, r * 0.12, 0, 7), P.g2);
}
/** x = place on the ridge, fallen 0..1, go = px it has rolled, bits = seconds since it fell */
function kidOnBike(ctx, t, { x, fallen = 0, go = 0, bits = -1 }) {
  const foot = ridgeAt(x);
  const f = Math.max(0, fallen);
  const r = KID * 0.185;
  form(ctx, (c) => c.ellipse(x + 10, foot + 4, KID * 0.5, 11, 0, 0, 7), 'rgba(24,36,80,.4)');
  ctx.save();
  ctx.translate(x, foot + 2);
  const tip = [1, 0.16 * f, 0.6 * f, 1 - 0.42 * f]; // it tips over away from us
  ctx.transform(...tip, 0, 0);
  const turn = go / r;
  const u = KID / 1000;
  const [back, front] = [[-0.31 * KID, -r], [0.31 * KID, -r]];
  wheel(ctx, ...back, r, turn);
  wheel(ctx, ...front, r, turn);
  const teal = [[17 * u * 2, '#1f8f8c'], [5 * u * 2, '#b4fff0', 0.7]];
  const [crank, seat, head] = [[-40 * u, -190 * u], [-130 * u, -470 * u], [215 * u, -500 * u]];
  lineOf(ctx, [back, crank, head, seat, crank], teal);
  lineOf(ctx, [back, seat], teal);
  lineOf(ctx, [front, [205 * u, -540 * u]], teal);
  lineOf(ctx, [[205 * u, -540 * u], [150 * u, -585 * u]], [[14 * u * 2, '#1b1a50']]);
  form(ctx, (c) => c.roundRect(-190 * u, -505 * u, 130 * u, 34 * u, 14 * u), '#1b1a50');
  // the child on it
  const hop = 8 * u * Math.sin(turn * 2);
  const pedal = [crank[0] + 62 * u * Math.cos(turn), crank[1] + 62 * u * Math.sin(turn)];
  const hip = [-120 * u, -530 * u + hop];
  const knee = [mix(hip[0], pedal[0], 0.5) + 120 * u, mix(hip[1], pedal[1], 0.5) - 40 * u];
  lineOf(ctx, [hip, knee, pedal], [[70 * u, '#2f3f9c'], [18 * u, '#8fa4f0', 0.6]]);
  form(ctx, (c) => c.ellipse(pedal[0] + 20 * u, pedal[1] + 14 * u, 52 * u, 26 * u, 0, 0, 7), '#f3ead8');
  const chest = [0, -790 * u + hop];
  body(ctx, smooth([[hip[0] - 60 * u, hip[1] + 20 * u], [chest[0] - 100 * u, chest[1] + 20 * u], [chest[0] + 20 * u, chest[1] - 50 * u], [chest[0] + 80 * u, chest[1] + 40 * u], [hip[0] + 90 * u, hip[1] + 20 * u]]), '#e58aa0', fade(80 * u, chest[1], -60 * u, hip[1], '#ffe0d0', 0.8));
  lineOf(ctx, [[chest[0] + 20 * u, chest[1] + 30 * u], [120 * u, -660 * u], [160 * u, -590 * u]], [[56 * u, '#e58aa0'], [14 * u, '#ffe0d0', 0.6]]);
  form(ctx, (c) => c.arc(162 * u, -590 * u, 28 * u, 0, 7), '#c98a5c');
  // the head stays round while the rest lies flat
  const neck = [70 * u, -850 * u + hop];
  const flat = tip[0] * tip[3] - tip[1] * tip[2];
  ctx.translate(...neck);
  ctx.transform(tip[3] / flat, -tip[1] / flat, -tip[2] / flat, tip[0] / flat, 0, 0);
  ctx.rotate(0.75 * f);
  ctx.translate(-neck[0], -neck[1]);
  form(ctx, (c) => c.ellipse(70 * u, -910 * u + hop, 82 * u, 88 * u, 0.1, 0, 7), '#c98a5c', fade(150 * u, -960 * u, 40 * u, -880 * u, '#ffd9a8', 0.8));
  body(ctx, smooth([[-40 * u, -880 * u + hop], [-34 * u, -985 * u + hop], [60 * u, -1035 * u + hop], [150 * u, -990 * u + hop], [160 * u, -930 * u + hop], [60 * u, -938 * u + hop]]), '#f7c02e', fade(150 * u, -1030 * u, 0, -930 * u, '#fff3b8', 0.8));
  ctx.restore();
  if (bits >= 0 && bits < 0.9) { // grass that flies up
    const seeds = chance(311, 90);
    for (let i = 0; i < 26; i++) { const a = -Math.PI * (0.12 + 0.76 * seeds[i * 3]); const far = (90 + 240 * seeds[i * 3 + 1]) * bits ** 0.6; const [px, py] = [x + far * Math.cos(a), foot + far * Math.sin(a) + 460 * bits * bits]; faded(ctx, 1 - bits / 0.9, (c) => scaled(c, px, py, 1, (q) => form(q, [[-4, 8], [4, 8], [2, -14]], i % 2 ? '#cfe08a' : '#3f7f8a'), a + bits * 9)); }
  }
}
