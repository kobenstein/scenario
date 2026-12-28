// Rows 1.50 to 1.52. Samuel's arm as a newborn, in a cotton mitten, with a band much too large: its back side says SPERM CELLS: 0.
// Then we lie under the microscope ourselves and look up: the lens stands over us like an open hatch, three heads lean into its light, the glass moves on field by field, and every field is empty. The lamp goes out.
import {
  art, blob, circlePts, flatLook, form, freeze, canvas, halo, kf, limb, lin, memo, mix, mixHex, orb, personF, plate, prng, q4, rgba, s2, scaled, sh, spline, type, H, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { porchStep, porchTimes } from './s1b_jersey.mjs';
import { AMBER, WHO } from './look.mjs';
import { ALL, box, grow, inside, lamp, motes, placed, way } from './s1b_kit.mjs';

const SKIN = ['#8f5d47', '#ffd3a4', '#5b3540'];
const linen = () => art('1b linen', W + 240, H + 200, (c) => {
  c.translate(120, 100);
  c.drawImage(memo('1b linen light', () => plate(W + 240, H + 200, (x, y) => 0.98 - 0.5 * ((x / 2200) ** 1.3) - 0.3 * Math.max(0, (y - 600) / 700), [[0, '#8d86bd'], [0.35, '#b9b2da'], [0.7, '#e6e1f0'], [1, '#fffdf6']], { grain: 0.3, seed: 50 })), -120, -100);
  // folds: each has a bright back and a dark side to the right
  const folds = [
    [[-140, 860], [260, 760], [620, 820], [980, 1010], [1240, 1220]], [[-140, 480], [180, 420], [430, 300], [560, 60], [600, -120]], [[2080, 260], [1780, 330], [1540, 300], [1380, 120], [1330, -120]],
    [[2080, 720], [1820, 700], [1560, 800], [1420, 960], [1380, 1200]], [[-140, 180], [120, 130], [300, -20], [340, -120]], [[2080, 1000], [1880, 980], [1700, 1080], [1640, 1200]],
  ];
  folds.forEach((points, i) => {
    const w = [44, 34, 40, 38, 22, 26][i];
    form(c, limb(points.map(([x, y]) => [x + w * 0.95, y + w * 0.8]), [w * 0.4, w, w * 1.1, w * 0.8, w * 0.3], 60), 'rgba(112,102,172,0.5)');
    form(c, limb(points.map(([x, y]) => [x + w * 0.4, y + w * 0.34]), [w * 0.3, w * 0.72, w * 0.8, w * 0.6, w * 0.2], 60), 'rgba(141,132,194,0.55)');
    form(c, limb(points, [w * 0.2, w * 0.62, w * 0.7, w * 0.5, w * 0.15], 60), '#fffdf7');
  });
  // hem with its stitches
  form(c, limb([[-140, 1010], [600, 1050], [1300, 1130]], [3, 3, 3], 30), '#b1a9d6');
  for (let i = 0; i < 44; i++) form(c, limb([[-120 + i * 34, 1026 + i * 2.4], [-104 + i * 34, 1027 + i * 2.4]], [1.8, 1.8], 4), '#a59dcf');
}, 1);
const BAND = { r: 356, h: 176, y: 604, x: 984, flat: 0.2 };
/** What is printed round the band: the name in front, the count behind */
const print = () => art('1b band print', Math.round(BAND.r * 6.2832), BAND.h, (c) => {
  const long = BAND.r * 6.2832;
  form(c, box(0, 0, long, BAND.h), '#f6f4fb');
  form(c, box(0, 12, long, 4), '#b7b0da'); form(c, box(0, BAND.h - 16, long, 4), '#b7b0da');
  type(c, 'SAMUEL', long * 0.25, 128, { size: 132, align: 'center', color: '#2d2450' });
  type(c, 'SPERM CELLS: 0', long * 0.75, 120, { size: 100, align: 'center', color: '#2d2450' });
  for (let i = 0; i < 22; i++) form(c, box(long * 0.46 + i * 7, 40, i % 3 ? 2.5 : 5, 96), '#5a5088');
  form(c, circlePts(long * 0.985, BAND.h / 2, 20, 24), '#c9c4e6');
}, 1.4);
/** The band as a ring: angle = how far it has turned, front | back = the half in front of or behind the arm */
function ringBand(ctx, x, y, angle, half) {
  const { r, h, flat } = BAND;
  const picture = print();
  const long = r * 6.2832;
  const dens = picture.width / long;
  if (half === 'back') {
    form(ctx, (c) => { c.ellipse(x, y - h / 2, r, r * flat, 0, Math.PI, 0); c.lineTo(x + r, y + h / 2); c.ellipse(x, y + h / 2, r, r * flat, 0, 0, Math.PI, true); c.closePath(); }, '#c6c0e2', sh(x + r, y, x - r * 0.4, y, '#fffdf6', 0.8), sh(x - r, y, x - r * 0.1, y, '#8279b8', 0.7));
    return;
  }
  const n = 120;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (i / n); // from the left edge over the front to the right one
    const [xa, xb] = [x - r * Math.cos(a), x - r * Math.cos(a + Math.PI / n)];
    const drop = r * flat * Math.sin(a + Math.PI / n / 2);
    const from = (((a / 6.2832 + angle / 6.2832) % 1) + 1) % 1;
    const sw = picture.width / (2 * n);
    const sx = Math.min(picture.width - sw - 0.5, from * picture.width);
    ctx.drawImage(picture, sx, 0, sw + 0.4, picture.height, xa - 0.4, y - h / 2 + drop, xb - xa + 0.9, h);
  }
  void dens;
  const strip = (c) => { c.ellipse(x, y - h / 2, r, r * flat, 0, Math.PI, 0, true); c.lineTo(x + r, y + h / 2); c.ellipse(x, y + h / 2, r, r * flat, 0, 0, Math.PI); c.closePath(); };
  form(ctx, strip, null, sh(x + r * 1.02, y, x + r * 0.5, y, '#7d74b6', 0.9), sh(x - r * 1.02, y, x - r * 0.72, y, '#ffffff', 0.7));
}
export const bandTimes = (s) => ({ start: s.a, end: s.b, born: s.w('was born'), left: s.w('left him'), without: s.w('without sperm') });

export function newborn(ctx, t, when, { band = true } = {}) {
  const u = lin(when.start, when.end, t);
  const z = mix(1.0, 1.06, u);
  ctx.save(); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960 - 10 * u, -560);
  ctx.drawImage(linen(), -120, -100, W + 240, H + 200);
  const { x, y } = BAND;
  // the little arm breathes and twitches
  const twitch = Math.exp(-(((t - when.born - 0.5) / 0.14) ** 2)) + 0.7 * Math.exp(-(((t - when.without - 1.1) / 0.16) ** 2));
  const lift = 5 * Math.sin(t * 1.5) - 16 * twitch;
  const tilt = 0.02 * Math.sin(t * 1.1) + 0.045 * twitch;
  const turn = q4(lin(when.left + 0.1, when.without + 0.75, t)) * Math.PI;
  // its shadow falls to the right
  const armShape = (dx, dy, more = 0) => limb([[x + 190 + dx, 1200 + dy], [x + 60 + dx, 930 + dy], [x - 6 + dx, 640 + dy + lift], [x - 20 + dx, 452 + dy + lift]], [190 + more, 172 + more, 128 + more, 104 + more], 70);
  const mitten = (dx, dy) => (c) => blob(c, [[x - 116 + dx, 462 + dy + lift], [x - 176 + dx, 330 + dy + lift], [x - 142 + dx, 196 + dy + lift], [x - 26 + dx, 142 + dy + lift], [x + 92 + dx, 190 + dy + lift], [x + 136 + dx, 322 + dy + lift], [x + 92 + dx, 462 + dy + lift]]);
  form(ctx, armShape(76, 58, 6), 'rgba(96,86,160,0.5)'); form(ctx, mitten(78, 60), 'rgba(96,86,160,0.5)');
  if (band) form(ctx, (c) => c.ellipse(x + 90, y + 80, BAND.r, BAND.r * 0.3, 0, 0, 6.29), 'rgba(96,86,160,0.45)');
  ctx.save(); ctx.translate(x, 1000); ctx.rotate(tilt); ctx.translate(-x, -1000);
  if (band) ringBand(ctx, x, y + lift * 0.4, turn, 'back');
  form(ctx, armShape(0, 0), SKIN[0], sh(x - 210, 700, x + 20, 700, SKIN[1], 0.95), sh(x + 330, 900, x + 70, 820, SKIN[2], 0.9));
  // the folds of a chubby arm
  for (const [fy, w, bend] of [[846, 178, 26], [520, 104, 12]]) form(ctx, limb([[x + 40 - w * 0.8 + (fy > 700 ? 14 : -50), fy + lift * 0.5 - 6], [x + 40 + (fy > 700 ? 10 : -46), fy + bend + lift * 0.5], [x + 40 + w * 0.82 + (fy > 700 ? 6 : -42), fy - 4 + lift * 0.5]], [2, 8, 2], 30), '#6d4038');
  // the mitten, soft cotton with a drawn cuff
  form(ctx, mitten(0, 0), '#efeaf6', sh(x - 200, 240, x + 10, 330, '#fffef8', 0.95), sh(x + 170, 420, x + 10, 330, '#968dc6', 0.85));
  form(ctx, limb([[x + 104, 416 + lift], [x + 156, 350 + lift], [x + 148, 268 + lift]], [34, 42, 34], 30), '#efeaf6', sh(x + 100, 260 + lift, x + 140, 330 + lift, '#fffef8', 0.9), sh(x + 210, 380 + lift, x + 140, 350 + lift, '#968dc6', 0.85));
  for (const [a, b] of [[-70, 236], [-20, 206], [34, 226]]) form(ctx, limb([[x + a, b + lift], [x + a - 10, b + 66 + lift]], [3, 6], 12), 'rgba(150,141,198,0.55)');
  form(ctx, limb([[x - 126, 454 + lift], [x - 10, 482 + lift], [x + 104, 452 + lift]], [27, 31, 27], 40), '#e2dcef', sh(x - 150, 440, x, 470, '#fffef8', 0.9), sh(x + 130, 500, x + 10, 470, '#8f86c0', 0.8));
  for (let i = 0; i < 13; i++) { const v = i / 12; form(ctx, limb([[x - 118 + 214 * v, 436 + 28 * Math.sin(v * 3.14) + lift], [x - 114 + 206 * v, 492 + 22 * Math.sin(v * 3.14) + lift]], [1.5, 2.8], 6), 'rgba(126,116,182,0.6)'); }
  for (const [dx, dy] of [[-52, 88], [30, 104]]) form(ctx, limb([[x - 14, 482 + lift], [x - 14 + dx * 0.7, 520 + lift], [x - 14 + dx * 1.7, 482 + dy + lift + 8 * Math.sin(t * 2 + dx)]], [6, 5, 4], 24), '#fffef8', sh(0, 600, 0, 500, '#a49ccf', 0.6));
  if (band) ringBand(ctx, x, y + lift * 0.4, turn, 'front');
  ctx.restore();
  motes(ctx, t, { seed: 50, count: 18, from: [100, 80, 1500, 700], fly: [30, 24], life: 7, colour: '#ffffff', a: 0.8 });
  ctx.restore();
  // a fold close to the lens
  form(ctx, (c) => blob(c, [[-80, 1160, 1], [-80, 900, 1], [170, 936], [420, 1012], [640, 1160, 1]]), '#d9d3ec', sh(-80, 880, 240, 1080, '#fffdf7', 0.95), sh(620, 1130, 380, 1060, '#8d86bd', 0.7));
  lamp(ctx, 820, 460, { a: 0.62, tone: '#6a62a8', near: 340, far: 1250 });
}
/** 1.49 ⇒ 1.50: the wind throws the petals at us, they cover everything and are the white sheet */
export const petalsToLinen = way(0.62, 1.35, (ctx, u, { t, s, next }) => {
  const when = porchTimes(s);
  if (u < 0.56) porchStep(ctx, t, when); else newborn(ctx, t, bandTimes(next));
  const random = prng(4950);
  for (let i = 0; i < 150; i++) {
    const [a, b, late, size, spin, tone] = [random(), random(), random(), random(), random(), random()];
    const come = s2(lin(0.3 * late, 0.3 * late + 0.24, u));
    const go = s2(lin(0.56 + 0.2 * late, 0.8 + 0.2 * late, u));
    if (come <= 0 || go >= 1) continue;
    const [gx, gy] = [-60 + 2040 * ((i * 0.618) % 1), -40 + 1160 * ((i + 0.5) / 150 + 0.02 * a) % 1160];
    const x = mix(1290 + 300 * (a - 0.5), gx, come) - 700 * go * (0.4 + b);
    const y = mix(330 + 220 * (b - 0.5), gy, come) + 200 * go * (tone - 0.5) - 160 * Math.sin(Math.PI * come) * (1 - b);
    const r = mix(8, 150 + 110 * size, come ** 1.5) * mix(1, 0.72, go);
    const white = Math.round(6 * s2(lin(0.3, 0.6, u))) / 6;
    ctx.save(); ctx.globalAlpha *= 1 - go; ctx.translate(x, y); ctx.rotate(6 * spin + 2.4 * u * (spin - 0.5) * 3);
    form(ctx, (c) => blob(c, [[-r, 0, 1], [-r * 0.3, -r * 0.62], [r * 0.7, -r * 0.55], [r * 0.84, -r * 0.08, 1], [r, r * 0.06], [r * 0.7, r * 0.5], [-r * 0.2, r * 0.56]]), mixHex(['#ffc4cf', '#f7b0c1', '#ffd9d6'][i % 3], '#f1ecf8', white), sh(-r, -r, r * 0.2, r * 0.2, '#fffaf4', 0.85), sh(r, r, 0, 0, mixHex('#d77d9c', '#7f74bb', white), 0.75));
    ctx.restore();
  }
  lamp(ctx, 820, 460, { a: 0.75 * s2(lin(0.22, 0.45, u)) * (1 - s2(lin(0.66, 0.95, u))), tone: '#6a5aa4', near: 260, far: 1150 }); // so that the white has a depth
});

// ── 1.51 and 1.52, from under the glass ──
const EYE = { x: 960, y: 478 };
export const scopeTimes = (s) => {
  const moves = [s.w('specialists') - 0.2, s.w('searched') + 0.25, s.w('microscope') - 0.2, s.w('hoping'), s.w('even a single') + 0.95];
  const off = s.w('they found nothing') + 0.12;
  return { start: s.a, end: s.b, moves, even: s.w('even a single'), cell: s.w('single cell'), off, gone: [off + 0.45, off + 0.8, off + 1.15] };
};
const HEADS = [ // where each leans in from: angle, distance, size, who, swing
  { a: 0.1, d: 62, h: 1700, who: () => WHO.colleague, wave: 0 }, { a: 2.2, d: 74, h: 1620, who: () => WHO.colleagueB, wave: 2 }, { a: -2.1, d: 70, h: 1680, who: () => WHO.colleagueC, wave: 4 },
];
const metal = (r, w, tone = 0) => (c) => { const ring2 = (q) => { q.arc(0, 0, r, 0, 6.29); q.arc(0, 0, r - w, 6.29, 0, true); }; form(c, ring2, mixHex('#4a4550', '#2a2632', tone), sh(-r, -r, 0, 0, '#ffcf94', 0.75), sh(r, r, 0, 0, '#12101a', 0.9)); };
/** near = how far the lens has been turned down to us, on = the lamp, glim = the rim that still glows */
export function underTheLens(ctx, t, when, { on: given = null } = {}) {
  const on = given ?? 1 - s2(lin(when.off, when.off + 0.22, t));
  const glim = s2(lin(when.off, when.off + 0.2, t)) * mix(1, 0.72, lin(when.off, when.end + 0.4, t));
  const near = s2(lin(when.even - 0.05, when.cell + 0.25, t));
  const drift = lin(when.start, when.end, t);
  const { x, y } = EYE;
  const z = mix(1, 1.17, near) * mix(1, 1.03, drift);
  form(ctx, ALL, '#1b1826', orb(x, y, 1200, '#6b5148', 0.85 * Math.round(on * 12) / 12), orb(x, y, 1100, '#2c3a66', 0.5));
  // the ceiling of the lab far above, its lamps are off
  for (let i = 0; i < 5; i++) form(ctx, [[-80 + i * 470, -80], [-60 + i * 470, -80], [150 + i * 400, H + 80], [136 + i * 400, H + 80]], 'rgba(120,120,170,0.13)');
  // barrel: rings inside each other, knurled
  scaled(ctx, x, y, z, (c) => {
    metal(560, 120, 0.4)(c);
    const turn = near * 0.9;
    for (let i = 0; i < 64; i++) { const a = (i / 64) * 6.283 + turn; const lit = Math.max(0, -Math.cos(a - 0.8)); form(c, limb([[552 * Math.cos(a), 552 * Math.sin(a)], [500 * Math.cos(a), 500 * Math.sin(a)]], [5, 5], 4), mixHex('#15121c', '#e8b67c', Math.round(lit * 8 * mix(0.25, 0.8, on)) / 8)); }
    metal(486, 34, 0)(c);
    metal(452, 26, 0.8)(c);
    inside(c, circlePts(0, 0, 428, 120), (q) => {
      form(q, box(-440, -440, 880, 880), '#2a2c48', orb(0, 0, 470, '#ffedc4', Math.round(on * 12) / 12), orb(0, 0, 440, '#46548e', 0.4 * (1 - Math.round(on * 12) / 12)));
      for (const [i, it] of HEADS.entries()) {
        const leave = q4(lin(when.gone[i] - 0.15, when.gone[i] + 0.35, t));
        if (leave >= 1) continue;
        const nod = Math.sin(t * 0.9 + it.wave);
        q.save();
        q.rotate(it.a + 0.035 * nod);
        const who = it.who();
        const dark = mixHex(who.look.coat[0], '#1c1830', 0.62);
        const look = { ...who.look, coat: [dark, '#ffcf94', '#0d0b16'], skin: [mixHex(who.look.skin[0], '#1f1726', 0.6), '#ffc98c', '#140f1c'], hair: mixHex(who.look.hair, '#0b0912', 0.6) };
        personF(q, 14 * nod, it.d + it.h + 640 * leave + 8 * Math.sin(t * 1.3 + it.wave) - 22 * near, it.h, { look, hair: who.hair, arms: 'none', t: t + it.wave, l: on, r: 0.5 * on, nod: -0.6, turn: 0.4 * nod, shade: 0.9 });
        q.restore();
      }
      // the light of the lamp comes down between them
      halo(q, 0, 0, 250, '#fff6dc', 0.7 * on);
      halo(q, 0, 0, 92, '#ffffff', 0.9 * on);
      form(q, circlePts(0, 0, 428, 90), null, sh(-400, -330, -190, -120, '#ffffff', 0.2 * on), sh(330, 380, 230, 260, '#9fb4ff', 0.35));
      form(q, limb(Array.from({ length: 14 }, (_, i) => [388 * Math.cos(3.5 + i * 0.09), 388 * Math.sin(3.5 + i * 0.09)]), [2, 12, 2], 40), `rgba(255,255,255,${(0.2 + 0.45 * Math.round(on * 10) / 10).toFixed(2)})`);
    });
    if (glim > 0) {
      const beat = 0.92 + 0.08 * Math.sin(t * 5);
      c.save(); c.globalAlpha *= glim * beat; form(c, (q) => { q.arc(0, 0, 434, 0, 6.29); q.arc(0, 0, 420, 6.29, 0, true); }, AMBER.light);
      c.globalCompositeOperation = 'screen'; for (const w of [16, 40, 90]) { c.lineWidth = w; c.strokeStyle = rgba(AMBER.base, 0.16); c.beginPath(); c.arc(0, 0, 427, 0, 6.29); c.stroke(); } c.restore();
    }
  });
  // a hand turns the ring
  const grip = s2(lin(when.even - 0.6, when.even - 0.1, t)) * (1 - s2(lin(when.cell + 0.3, when.cell + 0.85, t)));
  if (grip > 0) {
    const a = 0.32 - 0.34 * near;
    const [hx, hy] = [x + 640 * z * Math.cos(a) + 700 * (1 - grip), y + 640 * z * Math.sin(a) + 120 * (1 - grip)];
    hand(ctx, hx, hy, 560, { look: { ...WHO.colleague.look, coat: ['#55506a', '#ffd9a6', '#1b1828'], skin: ['#5b3a38', '#ffbe84', '#1f1420'] }, side: 'left', pose: POSE.pinch, yaw: 40, pitch: 0.6, roll: -70 + 20 * near, elbow: [2200, 1000], l: 1, r: 0.1, top: 0.2, shade: 0.9, t });
  }
  // the glass over us: etched lines, a frosted end, field after field
  const at = when.moves.reduce((sum, m, i) => sum + q4(lin(m, m + 0.55, t)) * (i === 4 ? 0 : 1), 0);
  const F = 760;
  ctx.save(); ctx.translate(-at * F, 5 * Math.sin(t * 0.8));
  const lineTone = `rgba(255,246,222,${(0.3 + 0.35 * Math.round(on * 10) / 10).toFixed(2)})`;
  for (let i = 0; i < 7; i++) {
    const gx = x - F * 1.5 + i * F;
    form(ctx, box(gx - 2.5, -80, 5, H + 160), lineTone); form(ctx, box(gx + 7, -80, 2, H + 160), 'rgba(30,24,44,0.45)');
    const mxid = gx + F / 2;
    form(ctx, (c) => { c.ellipse(mxid, y, 300, 292, 0, 0, 6.29); c.ellipse(mxid, y, 296, 288, 0, 6.29, 0, true); }, lineTone);
    // dust, a bubble, nothing else
    const random = prng(60 + i);
    for (let n = 0; n < 9; n++) { const [dx, dy, r] = [random() * F * 0.9, 90 + 780 * random(), 2 + 5 * random()]; form(ctx, circlePts(gx + 30 + dx, dy, r, 12), 'rgba(60,46,62,0.5)', sh(gx + dx, dy - 8, gx + 34 + dx, dy, '#fff0cc', 0.6 * on)); }
  }
  for (const gy of [118, 838]) form(ctx, box(-1200, gy, 7200, 4), lineTone);
  form(ctx, box(x - F * 1.5 - 460, -80, 460, H + 160), `rgba(226,222,236,${(0.35 + 0.35 * Math.round(on * 10) / 10).toFixed(2)})`, sh(x - F * 1.5 - 10, 0, x - F * 1.5 - 200, 0, '#ffffff', 0.4 * on));
  ctx.restore();
  lamp(ctx, x, y, { a: mix(0.5, 0.3, on), tone: '#3a3460', near: 380 * z, far: 1150 });
}
/** 1.50 ⇒ 1.51: the band gets wider and clear, it is the strip of glass that we lie under */
export const bandToGlass = way(0.5, 1.25, (ctx, u, { t, s, next }) => {
  const old = bandTimes(s);
  const v = q4(lin(0, 0.85, u));
  const z = mix(1, 1.5, v);
  placed(ctx, (c) => newborn(c, t, old), z, [BAND.x, BAND.y], [mix(BAND.x, 960, v), mix(BAND.y, 540, v)]);
  const [w, h] = [grow(BAND.r * 1.06, 1300, v), grow(BAND.h * 0.53, 760, s2(lin(0.12, 0.85, u)))];
  const sag = BAND.r * BAND.flat * (1 - v) * 1.0;
  const [cx, cy] = [mix(BAND.x, 960, v), mix(BAND.y + 6, 540, v)];
  const strip = (c) => { c.moveTo(cx - w, cy - h); c.quadraticCurveTo(cx, cy - h + 2 * sag, cx + w, cy - h); c.lineTo(cx + w, cy + h); c.quadraticCurveTo(cx, cy + h + 2 * sag, cx - w, cy + h); c.closePath(); };
  const clear = s2(lin(0.1, 0.62, u));
  inside(ctx, strip, (c) => {
    placed(c, (q) => underTheLens(q, t, scopeTimes(next)), mix(0.62, 1, v), [960, 478], [cx, mix(cy, 478, v)]);
    if (clear < 1) { c.save(); c.globalAlpha *= 1 - clear; form(c, ALL, '#f6f4fb', sh(cx + w, 0, cx, 0, '#b1a9d6', 0.6)); c.restore(); }
  });
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.7, 1, u)); ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); strip(ctx); ctx.stroke(); ctx.restore();
});
