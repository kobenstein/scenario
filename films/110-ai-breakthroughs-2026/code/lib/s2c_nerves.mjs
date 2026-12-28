// 2.60 and 2.61: behind the eyes. Two cables of golden light come from two eyes and cross, and on the crossing lies a pea, large as a boulder. Beyond it hardly any light arrives.
// On a fingertip in front of us lies the same pea, ACTUAL SIZE. Then a round instrument closes in, fine forceps lift the pea, and the cyan line goes along beside the cables like a railing.
import {
  art, at, bk, blob, circlePts, form, H, halo, limb, lin, memo, mix, mixHex, orb, osc, plate, q4, ring, s2, scaled, sh, spline, type, W,
} from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { BARS, BAR, CLOSE, onScreen } from './s2c_room.mjs';
import { sheet, spreading, through, way } from './s2c_parts.mjs';

const X = [960, 610];
/** Where the big pea rests, its middle, and its radius */
const PEA = [960, 430];
const R = 196;
/** Both cables as [x, y, radius], from the eye over the crossing to us */
const PATHS = [
  [[470, 214, 30], [700, 400, 40], [960, 610, 58], [1240, 812, 84], [1720, 1190, 128]],
  [[1450, 214, 30], [1220, 400, 40], [960, 610, 58], [680, 812, 84], [200, 1190, 128]],
];
/** The same cables when they still were the bars of the bed */
const OLD = BARS.map(([a, b]) => { const [p, q] = [onScreen(a), onScreen(b)]; return [0, 0.25, 0.5, 0.75, 1].map((u) => [mix(p[0], q[0], u), mix(p[1], q[1], u), (BAR * CLOSE) / 2]); });

const cave = () => memo('2c nerve cave', () => plate(W + 160, H + 160, (x, y) => {
  const [px, py] = [x - 80, y - 80];
  const fold = 0.05 * Math.sin(px * 0.009 + 2.2 * Math.sin(py * 0.006)) + 0.04 * Math.sin(py * 0.016 + px * 0.004);
  return 0.62 * Math.exp(-(((px - 960) / 900) ** 2) - ((py - 330) / 420) ** 2) + 0.14 + fold;
}, [[0, '#160a26'], [0.3, '#3d1b48'], [0.6, '#74375f'], [1, '#c07a78']], { grain: 0.3, seed: 60 }));
/** Folds of tissue on both sides, close to us and dark */
const folds = () => art('2c nerve folds', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  const fold = (points, colour, lit, side) => form(c, (q) => blob(q, points), colour, sh(side > 0 ? 1200 : 720, 300, side > 0 ? 1700 : 220, 420, lit, 0.55), sh(0, 1160, 0, 700, '#0d0618', 0.8));
  fold([[-90, 40, 1], [120, 120], [260, 330], [200, 560], [330, 760], [240, 1000], [300, 1170, 1], [-90, 1170, 1]], '#3a1a44', '#c98078', -1);
  fold([[-90, 420, 1], [60, 480], [150, 700], [90, 900], [180, 1170, 1], [-90, 1170, 1]], '#220f32', '#8a4a66', -1);
  fold([[2010, -20, 1], [1820, 90], [1690, 300], [1740, 520], [1610, 700], [1700, 960], [1650, 1170, 1], [2010, 1170, 1]], '#3a1a44', '#c98078', 1);
  fold([[2010, 380, 1], [1880, 470], [1790, 660], [1850, 880], [1790, 1170, 1], [2010, 1170, 1]], '#220f32', '#8a4a66', 1);
});
/** One eye seen from behind and above, looking away from us */
const eye = (side) => art(`2c nerve eye ${side}`, 420, 420, (c) => {
  c.translate(210, 210);
  c.scale(side, 1);
  form(c, (q) => q.ellipse(0, 0, 128, 124, 0, 0, 7), '#b79cc4', orb(-26, 60, 150, '#fff3dc', 1), sh(120, -130, 10, 30, '#4b2a5c', 0.75));
  form(c, (q) => q.ellipse(-46, -92, 74, 25, -0.42, 0, 7), '#2e6a86', sh(-120, -90, 0, -80, '#a4e6e0', 0.9));
  form(c, (q) => q.ellipse(-52, -100, 36, 11, -0.42, 0, 7), '#0e0c24');
  c.lineCap = 'round';
  c.strokeStyle = '#c4657a';
  for (const [a, b, d, e, f, g] of [[30, 60, 80, 40, 104, -6], [-10, 70, -66, 60, -104, 14], [20, 50, 40, 0, 74, -42]]) {
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo(d, e, f, g);
    c.stroke();
  }
}, 1.2);

/** How hard the pea presses at t, 0..1.1, and how far the forceps have lifted it, 0..1 */
const press = (t, s) => at(t, s.w('pressing') - 0.12, 0.7, bk) * (1 - 0.75 * lift(t, s));
const lift = (t, s) => at(t, s.w('tracked') - 0.1, 1.5, s2);
/** Everything that is alive in there moves a little: the crossing goes down under the pea and trembles when the forceps pull */
const sagOf = (t, s) => 52 * press(t, s) - 16 * lift(t, s) + 3 * Math.sin(t * 2.6);
function cableOf(which, sag, metal) {
  return PATHS[which].map(([x, y, r], i) => {
    const near = [0, 0.42, 1, 0.5, 0.06][i];
    const now = [x, y + sag * near, i === 2 ? r * (1 - 0.0035 * sag) : r];
    return metal > 0 ? now.map((v, k) => mix(v, OLD[which][i][k], metal)) : now;
  });
}
const PALE = ['#8e88ba', '#f5efff', '#2b2759'];
/** The two cables. light = how much of it gets past the crossing, metal 1..0 = they still are the bars */
function cables(ctx, t, s, { metal = 0, light = 1 } = {}) {
  const sag = sagOf(t, s);
  for (const which of [1, 0]) {
    const path = cableOf(which, sag, metal);
    const tone = (gold, dim, k) => mixHex(mixHex(dim, gold, light), PALE[k], metal);
    const draw = (from, to, colours) => {
      const piece = path.slice(from, to + 1);
      const [a, b] = [piece[0], piece.at(-1)];
      const points = piece.map(([x, y]) => [x, y]);
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const [nx, ny] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long].map((v) => v * (which ? -1 : 1));
      const m = piece[Math.floor(piece.length / 2)];
      form(ctx, limb(points, piece.map((p) => p[2])), colours[0],
        sh(m[0] + nx * m[2] * 1.1, m[1] + ny * m[2] * 1.1, m[0] - nx * m[2] * 0.4, m[1] - ny * m[2] * 0.4, colours[2], 0.8));
      // its fibres: light runs inside it
      for (const [off, wide, k] of [[-0.46, 0.17, 1], [-0.02, 0.09, 1], [0.38, 0.07, 1]]) {
        ctx.save();
        ctx.globalAlpha *= off < -0.4 ? 0.95 : 0.6;
        form(ctx, limb(piece.map(([x, y, r]) => [x + nx * r * off, y + ny * r * off]), piece.map((p) => Math.max(1.2, p[2] * wide))), colours[k]);
        ctx.restore();
      }
    };
    draw(2, 4, [tone('#e9ac3c', '#5b3345', 0), tone('#ffe79a', '#8d5a5e', 1), tone('#8f4a22', '#26122c', 2)]);
    draw(0, 2, [tone('#e9ac3c', '#e9ac3c', 0), tone('#ffeeb4', '#ffeeb4', 1), tone('#8f4a22', '#8f4a22', 2)]);
    if (metal > 0.5) continue;
    // the light that travels: from the eye it always comes, past the crossing only what gets through
    const track = spline(path.map(([x, y]) => [x, y]), 20);
    for (let i = 0; i < 5; i++) {
      const u = (((t * 0.25 + i / 5 + which * 0.1) % 1) + 1) % 1;
      const place = track[Math.min(track.length - 1, Math.floor(u * track.length))];
      const strong = (u < 0.47 ? 1 : light ** 1.5) * Math.sin(Math.PI * Math.min(1, u * 1.05)) * (1 - 2 * metal);
      if (strong > 0.03) halo(ctx, place[0], place[1], mix(50, 190, u), GOLD.light, 0.85 * strong, { grain: 0.1 });
    }
  }
}

/** The pea: r = radius in px, lit from below by the cables */
const peaArt = () => art('2c pea', 480, 480, (c) => {
  form(c, (q) => blob(q, circlePts(240, 240, 226, 9).map(([x, y], i) => [x + 5 * Math.sin(i * 2.3), y + 6 * Math.cos(i * 1.7)])), '#6f8f45', orb(190, 150, 210, '#d3e59a', 0.95), sh(240, 480, 250, 250, '#25401f', 0.9), sh(70, 470, 200, 300, '#ffd98a', 0.75));
  form(c, (q) => q.ellipse(318, 118, 34, 18, 0.6, 0, 7), '#3f5a2c', sh(290, 100, 330, 128, '#e9f2b4', 0.6));
}, 1.1);
function pea(ctx, x, y, r, { squash = 0, turn = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 + 0.6 * squash, 1 - squash);
  ctx.rotate(turn);
  ctx.drawImage(peaArt(), (-240 * r) / 226, (-240 * r) / 226, (480 * r) / 226, (480 * r) / 226);
  ctx.restore();
}

/** Where the big pea is at t: it falls, lands on the word, presses, and at last hangs in the forceps */
function boulder(t, s) {
  const land = s.w('pea') + 0.02;
  const u = lin(land - 0.42, land, t);
  const [up, pull] = [press(t, s), lift(t, s)];
  return { x: PEA[0] + 26 * pull + 3 * pull * Math.sin(t * 5), y: mix(-260, PEA[1], u * u) + 46 * up - 74 * pull, squash: 0.05 * up + 0.09 * ring(t - land, 2.6, 6), turn: 0.1 * pull, there: u > 0 };
}
const FINGER = { look: WHO.you.look, pose: POSE.point, yaw: 172, pitch: 30, roll: -14, l: 0.2, r: 0.1, top: 0.8, shade: 0.75, sleeve: 80 };
/** The fingertip in front of us with the pea as it really is */
function actualSize(ctx, t, s) {
  const come = q4(lin(s.w('size') - 0.55, s.w('size') + 0.25, t)) * (1 - q4(lin(s.w('sees') + 0.1, s.w('sees') + 0.8, t)));
  if (come <= 0) return;
  const land = s.w('pea') + 0.02;
  const [x, y] = [1652 + osc(t, 4, 1), mix(1210, 716, come) + osc(t, 4, 2)];
  const size = 760;
  const at0 = aim([x, y], 'index', size, FINGER);
  hand(ctx, ...at0, size, { ...FINGER, elbow: [1990, 1600], t });
  const u = lin(land - 0.36, land, t);
  if (u > 0) pea(ctx, x + 2, mix(-40, y - 30, u * u), 36, { squash: 0.12 * ring(t - land, 3, 6) });
  type(ctx, 'ACTUAL SIZE', x - 74, y - 16, { size: 42, font: 'sans', weight: 700, sp: 6, align: 'right', color: '#fff1d6', a: at(t, land - 0.1, 0.35) * come });
}

// ── 2.61: the round instrument ──
const TUBE = ['#2b2a52', '#b9b4e6', '#0b0a22'];
/** Everything outside a circle of radius r is the wall of the tube */
function tube(ctx, x, y, r) {
  const hole = (radius) => (q) => {
    q.rect(-2600, -2600, W + 5200, H + 5200); // so far that the picture can shrink into a lamp
    q.moveTo(x + radius, y);
    q.arc(x, y, radius, 0, 7, true);
  };
  form(ctx, hole(r), TUBE[0], sh(x - 900, y - 700, x + 500, y + 500, '#5a5694', 0.7), sh(W + 100, H + 100, x, y, TUBE[2], 0.95));
  const rim = (radius, wide, colour, from, to, a) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineWidth = wide;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, radius, from, to);
    ctx.stroke();
    ctx.restore();
  };
  rim(r + 9, 20, '#0b0a22', 0, 7, 1);
  rim(r + 46, 12, '#8f8ac8', 2.5, 5.2, 0.8);
  rim(r + 46, 5, '#f1edff', 3.1, 4.5, 0.9);
  rim(r + 120, 26, '#15142f', 0, 7, 0.75);
  rim(r + 142, 8, '#7b76b4', 2.6, 5, 0.7);
}
/** Fine forceps: two springy blades that meet at the tip (x, y), coming from `from`. gap = px between the tips */
function forceps(ctx, [x, y], from, gap) {
  const long = Math.hypot(x - from[0], y - from[1]);
  const [dx, dy] = [(x - from[0]) / long, (y - from[1]) / long];
  const [nx, ny] = [-dy, dx];
  for (const side of [-1, 1]) {
    const point = (u, off) => [from[0] + dx * long * u + nx * side * off, from[1] + dy * long * u + ny * side * off];
    form(ctx, limb([point(0, 64), point(0.45, 76), point(0.82, 34 + gap * 0.6), point(1, gap / 2)], [30, 25, 13, 6]), '#7f7bab', sh(...point(0.5, 96), ...point(0.5, 60), side < 0 ? '#ffffff' : '#2b2959', 0.9), sh(...point(0, 0), ...point(0.5, 0), '#17153a', 0.85));
  }
}

export function behindTheEyes(ctx, t, s, { metal = 0, only = null } = {}) {
  const work = s.r('2.61');
  const near = q4(lin(work - 0.7, work + 0.75, t));
  const breath = 1 + 0.085 * lin(s.a, work, t) + 0.06 * lin(work, s.b + 0.5, t);
  const zoom = breath * mix(1, 1.24, near);
  const ball = boulder(t, s);
  const light = 1 - 0.86 * press(t, s);
  const pull = lift(t, s);
  scaled(ctx, 960 - 960 * zoom, 540 - mix(540, 520, near) * zoom, zoom, (c) => {
    if (only === 'cables') {
      cables(c, t, s, { metal });
      return;
    }
    c.drawImage(cave(), -80 + 0.4 * osc(t, 8), -80);
    halo(c, 960, 330, 760, '#ffb98a', 0.42, { grain: 0.3 });
    c.drawImage(eye(1), 454 - 210, 190 - 210 + osc(t, 2, 4));
    c.drawImage(eye(-1), 1466 - 210, 190 - 210 + osc(t, 2, 5));
    if (metal <= 0) cables(c, t, s, { light });
    if (ball.there) {
      const low = lin(-200, PEA[1], ball.y);
      const sag = sagOf(t, s);
      // its shadow falls towards us, over both cables
      for (const [wide, flat] of [[430, 0.4], [250, 0.3]]) halo(c, 960, X[1] + sag + 34 + 40 * pull, wide * mix(0.6, 1, low), '#1d0a20', 0.95 * low * low, { op: 'source-over', flat, grain: 0.35 });
      halo(c, ball.x, ball.y + R * 0.9, 330, GOLD.light, 0.45 * low, { grain: 0.1 });
      pea(c, ball.x, ball.y, R, ball);
    }
    c.drawImage(folds(), -80, -80);
    if (t > work - 0.6) {
      rails(c, t, s);
      const reach = q4(lin(work - 0.1, s.w('tracked') - 0.1, t));
      const tip = [mix(1400, ball.x + R * 0.3, reach), mix(960, ball.y + R * 0.72, reach) + 4 * Math.sin(t * 7) * (1 - pull)];
      forceps(c, tip, [1900, 1210], mix(96, 34, at(t, s.w('tracked') - 0.3, 0.3, s2)));
    }
  });
  if (only) return;
  if (near > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.42 * near;
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = '#a58cf0';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    tube(ctx, 960 + osc(t, 3, 2), 540 + osc(t, 3, 3), mix(1180, 478, near));
    const on = at(t, s.w('live') - 0.12, 0.35);
    if (on > 0) {
      const blink = 0.55 + 0.45 * Math.cos((t - s.w('live')) * 6);
      form(ctx, (q) => q.arc(176, 546, 15, 0, 7), mixHex(LINE.deep, LINE.light, blink * on));
      halo(ctx, 176, 546, 70, LINE.base, 0.8 * on * blink, { grain: 0 });
      type(ctx, 'LIVE', 212, 568, { size: 62, font: 'sans', weight: 700, sp: 9, color: LINE.light, a: on });
    }
  }
  actualSize(ctx, t, s);
}
/** The cyan line lies beside both cables like a railing and goes along with every move */
function rails(c, t, s) {
  const grow = q4(lin(s.w('software') - 0.1, s.w('tracked') + 0.35, t));
  if (grow <= 0) return;
  const sag = sagOf(t, s);
  for (const which of [0, 1]) {
    const path = cableOf(which, sag, 0);
    const out = which ? 1 : -1;
    for (const [from, to] of [[0, 2], [2, 4]]) {
      const share = lin(from ? 0.45 : 0, from ? 1 : 0.5, grow);
      if (share <= 0) continue;
      const beside = path.slice(from, to + 1).map(([x, y, r]) => [x + (from ? -out : out) * -r * 0.98, y - r * 0.92]);
      const points = spline(beside, 30);
      const open = from ? points.slice(9) : points.slice(2, -9); // under the pea it is not seen
      line(c, open, { t: t + which, w: from ? 7 : 5, to: share, alive: 1, glow: 0.8 });
    }
  }
}

/** 2.59 → 2.60: the crossed bars under his hand fill with light, and the world behind the eyes opens out of their crossing */
export const barsToNerves = way(0.62, 1.1, (ctx, u, { before, t, next }) => {
  before(ctx);
  const open = q4(lin(0.12, 0.95, u));
  const [cx, cy] = onScreen([BARS[0][0][0] + 420, (BARS[0][0][1] + BARS[0][1][1]) / 2]);
  if (open > 0) through(ctx, spreading(circlePts(cx, cy, 34, 40), open), sheet(0, (c) => behindTheEyes(c, t, next, { metal: 1 })), lin(0.12, 0.2, u));
  ctx.save();
  ctx.globalAlpha *= lin(0.02, 0.22, u);
  behindTheEyes(ctx, t, next, { metal: 1 - s2(lin(0.2, 0.9, u)), only: 'cables' });
  ctx.restore();
});
