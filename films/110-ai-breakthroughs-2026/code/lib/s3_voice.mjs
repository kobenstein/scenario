// Place four, rows 3.38 and 3.39: the same evening, the room by lamplight. Her old voice comes out of a home video as a golden ribbon, passes a chip no bigger than a shirt button
// and leaves through a loudspeaker. Then we lie on the rug behind her dog and see what she has to say.
import {
  art, bk, blob, clamp, even, flatLook, form, H, halo, kf, lin, memo, mix, mixHex, personF, personS, plate, prng, ring, rrPts, s2, scaled, sh, limb, soft, spline, trace, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import * as my from './s3_parts.mjs';
import { heardFrom, LAP, sceneLap } from './s3_mary.mjs';

const when = (s) => memo('moments of her voice', () => {
  const { w } = heardFrom(s, '3.38');
  return {
    a: s.r('3.38'), chip: w('A chip'), brain: w('brain'), speaks: w('speaks'), old: w('old voice'), rebuilt: w('rebuilt'), video: w('home video'), b: s.r('3.39'), first: w('The first'), said: w('she said'),
    said1: w('Okay'), c: s.r('3.40'),
  };
});

// ── the loudspeaker ──
/** A small box with a round grille, its middle at (x, y), r = radius of the grille. beat 0..1 = it speaks */
export function speaker(ctx, x, y, r, { beat = 0, glow = 0 } = {}) {
  scaled(ctx, x, y, r / 100, (c) => {
    form(c, rrPts(-128, -136, 256, 290, 34), '#2b3772', sh(170, -40, 60, 0, AMBER.light, 0.9), sh(0, 170, 0, 40, '#0c1236', 0.85), sh(0, -150, 0, -90, '#8fa0dc', 0.7));
    c.save();
    c.scale(1 + 0.03 * beat, 1 + 0.03 * beat);
    form(c, (q) => q.arc(0, 0, 100, 0, 7), '#0f1536', sh(-70, -90, 30, 20, '#04061c', 0.9));
    if (glow > 0) halo(c, 0, 0, 104, GOLD.base, glow, { grain: 0.25 });
    c.fillStyle = glow > 0.5 ? '#3a2b1c' : '#27316a';
    c.beginPath();
    for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) {
      const [px, py] = [i * 11 + (j % 2 ? 5.5 : 0), j * 10];
      if (px * px + py * py > 90 * 90) continue;
      c.moveTo(px + 3.6, py);
      c.arc(px, py, 3.6, 0, 7);
    }
    c.fill();
    c.strokeStyle = '#8fa0dc';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(0, 0, 100, 0, 7);
    c.stroke();
    c.restore();
  });
}
/** Her voice as a golden band along a line. from, to 0..1 = the part of it that is there. It swells and thins like a voice */
export function voice(ctx, points, { t, from = 0, to = 1, wide = 26, a = 1 } = {}) {
  if (to - from < 0.004 || a <= 0) return;
  const total = points.length - 1;
  const cut = points.filter((_, i) => i / total >= from && i / total <= to);
  if (cut.length < 3) return;
  const first = Math.ceil(from * total);
  const edge = (side) => cut.map(([x, y], i) => {
    const [px, py] = cut[Math.max(0, i - 1)];
    const [nx, ny] = cut[Math.min(cut.length - 1, i + 1)];
    const long = Math.hypot(nx - px, ny - py) || 1;
    const at = (first + i) / total;
    const ends = Math.min(1, i / 9, (cut.length - 1 - i) / 9);
    const swell = 0.42 + 0.58 * Math.abs(Math.sin(at * 23 - t * 3.1) * Math.sin(at * 9.3 - t * 1.7 + 1));
    const w = wide * swell * (0.15 + 0.85 * ends);
    const twist = 0.35 * wide * Math.sin(at * 31 - t * 4.2);
    return [x - ((ny - py) / long) * (side * w + twist), y + ((nx - px) / long) * (side * w + twist)];
  });
  const [upper, lower] = [edge(1), edge(-1)];
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = 'rgba(247,190,80,.05)';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const w of [6, 5.2, 4.5, 3.9, 3.3, 2.8, 2.3, 1.8]) {
    ctx.lineWidth = wide * w;
    ctx.beginPath();
    trace(ctx, cut, false);
    ctx.stroke();
  }
  ctx.restore();
  form(ctx, [...upper, ...lower.toReversed()], GOLD.base);
  ctx.fillStyle = GOLD.light;
  ctx.beginPath();
  trace(ctx, [...upper, ...cut.toReversed()], true);
  ctx.fill();
  ctx.strokeStyle = GOLD.core;
  ctx.lineWidth = Math.max(2, wide * 0.13);
  ctx.beginPath();
  trace(ctx, upper, false);
  ctx.stroke();
  ctx.restore();
}

// ── the room by lamplight, seen from the side ──
const LAMP = [1700, 372];
const night = () => memo('her wall at night', () => plate(W + 200, H + 200, (x, y) => {
  const far = Math.hypot((x - LAMP[0] - 100) / 1.25, (y - LAMP[1] - 60) / 1.05);
  return 1.05 - far / 1420 + 0.03 * Math.sin(x * 0.05); // a striped wallpaper that you hardly notice
}, [[0, '#0b1033'], [0.24, '#18235c'], [0.48, '#31397c'], [0.68, '#7a5d86'], [0.86, '#e3a07c'], [1, '#ffdca4']], { grain: 0.3, seed: 38 }));
const MARY = { x: 1080, y: 1240, h: 1220 };
const sitting = { sit: 1, turn: 1, nod: 0.14, arms: 'none', shade: 0.6 };
/** Her shadow on the wall, thrown by the lamp */
const herShadow = () => soft('her shadow on the wall', 1500, 1500, (c) => {
  personS(c, 640, 1560, 1560, { ...sitting, look: flatLook('#0a0e2e'), hair: 'bob' });
  form(c, rrPts(330, 560, 270, 940, 110), '#0a0e2e');
}, 14, 3);
const lampShade = [[-120, 70], [-74, -92], [74, -92], [120, 70]];
function lamp(ctx, x, y) {
  form(ctx, my.box(x - 9, y + 60, 18, 270), '#2a2450', sh(x - 14, 0, x + 4, 0, AMBER.light, 0.7));
  form(ctx, (c) => c.ellipse(x, y + 334, 78, 18, 0, 0, 7), '#1d1a42', sh(0, y + 310, 0, y + 340, AMBER.light, 0.6));
  form(ctx, lampShade.map(([px, py]) => [x + px, y + py]), '#ffc27e', sh(0, y + 90, 0, y - 60, '#fff0cc', 0.9), sh(x - 130, 0, x - 60, 0, '#c46f4a', 0.5));
  halo(ctx, x, y + 10, 430, AMBER.light, 0.5, { grain: 0.3 });
  halo(ctx, x, y - 10, 150, '#fff3d4', 0.7, { grain: 0.1 });
}
/** Her armchair from the side, she looks to the right */
const chairSide = (part) => art(`her chair from the side ${part}`, 1100, 1240, (c) => {
  if (part === 'back') {
    form(c, limb([[250, 1130], [196, 700], [150, 330]], [120, 118, 96]), '#4a2149', sh(330, 500, 130, 480, '#e79a86', 0.55), sh(20, 0, 150, 0, '#160a2a', 0.8));
    return;
  }
  form(c, (q) => { // the arm, the side below it
    q.moveTo(210, 1240);
    q.lineTo(210, 860);
    q.quadraticCurveTo(212, 770, 310, 768);
    q.lineTo(640, 768);
    q.quadraticCurveTo(740, 772, 738, 860);
    q.lineTo(716, 1240);
    q.closePath();
  }, '#5b2a55', sh(780, 900, 560, 930, '#ffb48e', 0.85), sh(0, 750, 0, 850, '#ffb48e', 0.75), sh(0, 1240, 0, 980, '#1c0c30', 0.8));
});

// ── the camcorder ──
const SCREEN = { w: 800, h: 560 };
/** What it filmed one summer: a garden, washing on a line, and her from behind, much younger, laughing */
const garden = () => art('the garden in the home video', SCREEN.w + 80, SCREEN.h + 60, (c) => {
  const random = prng(383);
  form(c, my.box(0, 0, 880, 620), '#8fd0c4', sh(0, 0, 0, 330, '#e9f3c6', 0.9));
  halo(c, 700, 60, 420, '#fff6c8', 0.9, { grain: 0.2 });
  for (let i = 0; i < 15; i++) {
    const [a, b] = [random(), random()];
    form(c, (q) => q.arc(i * 66 - 20, 252 - 60 * a, 74 + 34 * b, 0, 7), mixHex('#2c7d66', '#1d5a58', a), sh(i * 66 + 90, 130, i * 66 - 40, 280, '#c4e58e', 0.7));
  }
  form(c, [[0, 292], [880, 270], [880, 620], [0, 620]], '#4c9c56', sh(0, 270, 0, 420, '#d3e87e', 0.9), sh(0, 640, 0, 460, '#1f5f50', 0.8));
  form(c, [[330, 620], [520, 284], [560, 284], [560, 620]], '#e8d9a4', sh(300, 0, 560, 0, '#a9b178', 0.6));
  for (let i = 0; i < 90; i++) {
    const [a, b, d] = [random(), random(), random()];
    const y = 330 + 280 * b;
    const x = 880 * a;
    if (x > 340 && x < 580) continue;
    c.fillStyle = ['#fff3c4', '#f3b6c4', '#ffffff', '#c9a7ea'][Math.floor(d * 4)];
    c.beginPath();
    c.arc(x, y, 3 + 6 * b, 0, 7);
    c.fill();
  }
}, 1.3);
const young = { ...WHO.mary, look: { ...WHO.mary.look, hair: '#6b4128' } };
function film(c, t, m) {
  c.save();
  c.translate(-40 + 14 * Math.sin(t * 0.9), -30 + 8 * Math.sin(t * 1.3 + 1)); // somebody holds it in his hand
  c.drawImage(garden(), 0, 0, SCREEN.w + 80, SCREEN.h + 60);
  const laugh = Math.sin(t * 9.5) * (0.4 + 0.6 * Math.max(0, Math.sin(t * 1.4)));
  my.contact(c, 560, 640, 190, '#1c4a40', 0.6, 0.2);
  form(c, [[470, 640], [600, 640], [330, 500], [270, 520]], 'rgba(24,74,64,.55)'); // her shadow: the sun stands on the right
  personF(c, 540, 650 + 3 * laugh, 560, { ...young, t, back: 1, arms: 'reach', raise: 0.74 + 0.16 * Math.sin(t * 5.2), turn: 0.5, away: 0.8, nod: 0.5 + 0.1 * laugh, lean: 5 * laugh, wind: 0.25, l: 0.35, r: 1, shade: 0.5 });
  c.restore();
  // the way old cameras see: a little veil and lines
  c.fillStyle = 'rgba(8,20,40,.1)';
  for (let y = 0; y < SCREEN.h; y += 7) c.fillRect(0, y, SCREEN.w, 2.6);
  c.fillStyle = `rgba(255,196,110,${(0.35 + 0.65 * s2(0.5 + 0.9 * Math.sin(t * 3.4))).toFixed(2)})`;
  c.beginPath();
  c.arc(58, 60, 15, 0, 7);
  c.fill();
  type(c, 'REC', 88, 74, { size: 42, font: 'sans', weight: 600, sp: 4, color: '#fffaf0' });
  type(c, 'HOME VIDEO', 44, SCREEN.h - 84, { size: 44, font: 'sans', weight: 600, sp: 5, color: '#fffaf0', a: lin(m.video - 0.08, m.video + 0.2, t) });
}
const CAMERA = { x: 474, y: 640, turn: -0.055 };
function camcorder(ctx, t, m, come) {
  const { x, y, turn } = CAMERA;
  ctx.save();
  ctx.translate(x - 1250 * (1 - come), y + 170 * (1 - come));
  ctx.rotate(turn - 0.1 * (1 - come));
  halo(ctx, 90, 120, 820, '#060a26', 0.75, { grain: 0.1, op: 'source-over' });
  // body, lens, strap: they run out of the picture on the left
  form(ctx, rrPts(-900, -190, 520, 520, 60), '#232b5c', sh(-370, 0, -470, 0, '#0c1030', 0.8), sh(0, -210, 0, -110, '#7f8fd0', 0.6));
  form(ctx, rrPts(-450, -120, 70, 380, 22), '#141a44', sh(0, -130, 0, -40, '#7f8fd0', 0.5));
  // the little screen that folds out
  const { w, h } = SCREEN;
  form(ctx, rrPts(-w / 2 - 34, -h / 2 - 34, w + 68, h + 82, 40), '#2c3670', sh(w / 2 + 50, 0, w / 2 - 60, 0, AMBER.light, 0.95), sh(0, -h / 2 - 44, 0, -h / 2 + 6, '#98a7e6', 0.75), sh(-w / 2 - 40, 0, -w / 2 + 60, 0, '#0c1030', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 12);
  ctx.clip();
  ctx.translate(-w / 2, -h / 2);
  film(ctx, t, m);
  ctx.restore();
  halo(ctx, 0, 0, 900, '#9fe0b0', 0.14, { grain: 0.3 }); // the garden shines into the room
  ctx.restore();
}

// ── where the voice goes ──
const CHIP = [1036, 330];
const SPEAKER = [1580, 760, 92];
const wayIn = () => memo('from the video to the chip', () => spline([[560, 600], [700, 430], [650, 250], [820, 160], [960, 250], CHIP], 160));
const wayOut = () => memo('from the chip to the speaker', () => spline([CHIP, [1130, 330], [1210, 440], [1330, 370], [1440, 520], [1530, 640], [SPEAKER[0], SPEAKER[1]]], 160));

/** What the lens looks at: [x, y, zoom]. First her head, then the way out, then the whole room */
const lens = (t, m) => [
  kf(t, [[m.a - 0.3, 1070], [m.brain + 0.3, 1090, s2], [m.speaks + 1.2, 1290, s2], [m.old + 0.1, 1270, s2], [m.rebuilt + 0.35, 960, s2]]),
  kf(t, [[m.a - 0.3, 372], [m.brain + 0.3, 380, s2], [m.speaks + 1.2, 560, s2], [m.old + 0.1, 560, s2], [m.rebuilt + 0.35, 540, s2]]),
  kf(t, [[m.a - 0.3, 2.5], [m.brain + 0.3, 2.25, s2], [m.speaks + 1.2, 1.62, s2], [m.old + 0.1, 1.55, s2], [m.rebuilt + 0.35, 1, s2]]),
];
const through = (ctx, [x, y, zoom], draw) => {
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-Math.min(Math.max(x, W / 2 / zoom), W - W / 2 / zoom), -Math.min(Math.max(y, H / 2 / zoom), H - H / 2 / zoom));
  draw(ctx);
  ctx.restore();
};
function chip(ctx, t, m) {
  const on = s2(lin(m.chip - 0.1, m.chip + 0.35, t));
  const speaks = lin(m.speaks - 0.1, m.speaks + 0.3, t);
  if (on <= 0) return;
  const [x, y] = CHIP;
  halo(ctx, x, y, 120 + 14 * Math.sin(t * 5) * speaks, GOLD.base, 0.6 * on, { grain: 0.35 });
  halo(ctx, x, y, 46, GOLD.core, 0.8 * on, { grain: 0 });
  ctx.save();
  ctx.globalAlpha *= on;
  form(ctx, (c) => c.arc(x, y, 14, 0, 7), GOLD.light, sh(x - 16, y - 12, x + 4, y + 4, '#fffdf0', 1), sh(x + 16, y + 14, x, y, GOLD.deep, 0.8));
  ctx.fillStyle = GOLD.dark;
  ctx.beginPath();
  for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) {
    ctx.moveTo(x + dx + 1.8, y + dy);
    ctx.arc(x + dx, y + dy, 1.8, 0, 7);
  }
  ctx.fill();
  ctx.restore();
}
function room(ctx, t, m, { flies = 1 } = {}) {
  ctx.drawImage(night(), -100, -100);
  const flicker = 0.01 * Math.sin(t * 7.3);
  ctx.save();
  ctx.globalAlpha *= 0.72 + flicker;
  ctx.drawImage(herShadow(), 60, -330, 1500, 1500);
  ctx.restore();
  // the side table with its lamp and the loudspeaker
  my.contact(ctx, 1640, 868, 330, '#0a0a28', 0.5, 0.1);
  lamp(ctx, ...LAMP);
  form(ctx, my.box(1380, 860, 1000, 40), '#8a5a5c', sh(0, 850, 0, 884, '#ffd9a4', 0.95), sh(1360, 0, 1500, 0, '#2c1c46', 0.6));
  form(ctx, my.box(1420, 898, 34, 300), '#33204a', sh(1460, 0, 1436, 0, '#e79a7a', 0.7));
  form(ctx, my.box(1392, 898, 980, 60), '#2a1a40');
  const beat = t > m.speaks ? Math.abs(Math.sin(t * 11)) * Math.abs(Math.sin(t * 3.7)) : 0;
  my.contact(ctx, SPEAKER[0] - 60, 862, 190, '#1c1030', 0.7, 0.09);
  speaker(ctx, ...SPEAKER, { beat, glow: 0.7 * lin(m.speaks + 0.1, m.speaks + 0.5, t) });
  // she
  ctx.drawImage(chairSide('back'), MARY.x - 560, MARY.y - 1220, 1100, 1240);
  personS(ctx, MARY.x, MARY.y, MARY.h, { ...WHO.mary, ...sitting, t, nod: 0.14 + 0.04 * Math.sin(t * 0.8), l: 0.12, r: 1 });
  scaled(ctx, MARY.x, MARY.y, MARY.h / 1000, (c) => { // the blanket on her knees, her hand on the arm of the chair
    form(c, (q) => {
      q.moveTo(-10, -372);
      q.bezierCurveTo(80, -404, 190, -398, 238, -330);
      q.bezierCurveTo(262, -250, 240, -120, 250, 20);
      q.lineTo(60, 30);
      q.bezierCurveTo(60, -120, 40, -230, -20, -260);
      q.closePath();
    }, '#1c4f47', sh(290, -300, 150, -260, '#a9d08c', 0.9), sh(40, 0, 130, -90, '#0c2432', 0.8));
  });
  ctx.drawImage(chairSide('front'), MARY.x - 560, MARY.y - 1220, 1100, 1240);
  scaled(ctx, MARY.x, MARY.y, MARY.h / 1000, (c) => {
    my.armTo(c, WHO.mary.look, [-34, -548], [96, -392], { bend: 1, rim: 1, lit: 0.9, hand: false });
  });
  my.contact(ctx, MARY.x + 150, MARY.y - 448, 110, '#1c0c30', 0.6, 0.16);
  hand(ctx, MARY.x + 158, MARY.y - 484, 200, { look: WHO.mary.look, pose: POSE.rest, yaw: -98, roll: 84, elbow: [MARY.x - 60, MARY.y - 500], t, l: 0.1, r: 1, top: 0.7, shade: 0.8 });
  chip(ctx, t, m);
  if (flies <= 0) return;
  const out = xo(lin(m.speaks - 0.1, m.speaks + 1.1, t));
  const inn = s2(lin(m.old + 0.05, m.rebuilt + 0.55, t));
  voice(ctx, wayOut(), { t, to: out, wide: 17, a: flies });
  voice(ctx, wayIn(), { t, to: inn, wide: 26, a: flies });
}
export function sceneVoice(ctx, t, s, { flies = 1 } = {}) {
  const m = when(s);
  through(ctx, lens(t, m), (c) => {
    room(c, t, m, { flies });
    camcorder(c, t, m, s2(lin(m.old - 0.15, m.rebuilt + 0.3, t)));
  });
}

// ── from the rug ──
const wallBehind = () => memo('the room from the rug', () => plate(W + 120, H + 120, (x, y) => {
  const far = Math.hypot((x - 1880) / 1.15, y - 470);
  return 1.02 - far / 1300;
}, [[0, '#090d2c'], [0.3, '#141d52'], [0.55, '#2b3172'], [0.74, '#6b5486'], [0.9, '#d8937a'], [1, '#ffd49c']], { grain: 0.32, seed: 39 }));
const VOICE = [1236, 690, 58]; // the loudspeaker from down here
/** Every word with the x of its left edge, its baseline and its size: two lines, both from the left margin */
const SAYS = [['“Okay,', 158, 274, 234], ...['I', 'have', 'a', 'lot', 'to', 'say.”'].map((word, i, line) => {
  const before = line.slice(0, i).reduce((sum, other) => sum + widthOf(my.IDLE, other, { size: 200 }) + 47, 0);
  return [word, 194 + before, 476, 200];
})];
const saidAt = (s) => memo('when she says what', () => {
  const first = s.T.words.findIndex((word) => word.s >= when(s).said1 - 0.02);
  return SAYS.map((_, i) => s.T.words[first + i].s);
});
/** The words leave the speaker small and stand there big, and they are the light in this room */
function saysIt(ctx, t, s) {
  const times = saidAt(s);
  let light = 0;
  SAYS.forEach(([text, x, y, size], i) => {
    const u = lin(times[i] - 0.1, times[i] + 0.34, t);
    if (u <= 0) return;
    const go = xo(u);
    const wide = widthOf(ctx, text, { size });
    const middle = [x + wide / 2, y - size * 0.32];
    const [px, py] = [mix(VOICE[0], middle[0], go), mix(VOICE[1], middle[1], go) - 60 * Math.sin(Math.PI * go) * (1 - go)];
    const k = mix(0.12, 1, go) * (1 + 0.03 * Math.max(0, ring(t - times[i] - 0.25, 2.4, 5)));
    light += go;
    halo(ctx, px, py, (wide * 0.62 + 120) * k, GOLD.base, 0.3 * go, { flat: clamp(size / wide + 0.35, 0.4, 1), grain: 0.35 });
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(k, k);
    ctx.rotate(-0.2 * (1 - go));
    for (const [d, colour] of [[7, '#8a5520'], [3.5, '#d79a3c'], [0, '#fff6d8']]) type(ctx, text, -wide / 2 + d * 0.6, size * 0.32 + d, { size, color: colour });
    ctx.restore();
  });
  return clamp(light / 7);
}
const FUR = { base: '#4b3040', lit: '#ffd592', dark: '#1a1128', cool: '#6f6aa8' };
/** Her dog, huge in front of us. It lies there and lifts its head. up 0..1, light 0..1 = how much of what she says shines on it */
function dog(ctx, t, up, light, twitch) {
  ctx.save();
  ctx.translate(-130, 0);
  const breathing = 6 * Math.sin(t * 1.7);
  const rim = 0.35 + 0.65 * light;
  halo(ctx, 480, 1075, 980, '#050820', 0.8, { flat: 0.18, grain: 0.1, op: 'source-over' });
  const fur = (seed, points, tuft) => { // tufts along the upper edge
    const random = prng(seed);
    return points.map(([x, y], i) => (i % 2 && y < 1040 ? [x + tuft * (random() - 0.2), y - tuft * random()] : [x, y]));
  };
  // the tufts are fixed to the fur; only then does the back rise and fall with its breath
  const back = memo('the back of the dog', () => fur(3, even([[-180, 1180], [-160, 860], [60, 742], [330, 716], [560, 764], [760, 850], [900, 1010], [930, 1180]], 130), 13));
  form(ctx, back.map(([x, y]) => [x, y - breathing * clamp((620 - x) / 260) * clamp((1000 - y) / 140)]), FUR.base, sh(0, 690, 0, 880, FUR.lit, 0.95 * rim), sh(0, 1140, 0, 880, FUR.dark, 0.85));
  // foreleg on the rug
  form(ctx, limb([[700, 1010], [900, 1052], [1130, 1050]], [92, 58, 50]), '#553748', sh(0, 980, 0, 1050, FUR.lit, 0.75 * rim), sh(0, 1110, 0, 1040, FUR.dark, 0.8));
  for (let i = 0; i < 2; i++) form(ctx, limb([[1140 + i * 4, 1034 + i * 22], [1176, 1040 + i * 22]], [4, 3], 8), FUR.dark);
  // neck and head turn round the shoulders
  ctx.save();
  ctx.translate(740, 900);
  ctx.rotate(mix(0.5, -0.2, up));
  form(ctx, limb([[-90, 70], [60, -40], [150, -92]], [170, 140, 112]), FUR.base, sh(20, -240, 90, -40, FUR.lit, 0.95 * rim), sh(0, 150, 60, -20, FUR.dark, 0.8));
  form(ctx, limb([[4, -160], [84, -60], [122, 40], [130, 96]], [15, 16, 16, 12], 24), '#b06f78', sh(40, -160, 100, -20, '#ffe0c0', 0.7)); // its collar
  ctx.translate(186, -108);
  ctx.rotate(mix(0.12, 0.06, up));
  form(ctx, (c) => blob(c, [[-120, 20], [-96, -92], [10, -138], [104, -104], [150, -52], [262, -26], [306, 14], [290, 62], [180, 92], [70, 118], [-50, 108]]), '#573a4a',
    sh(40, -170, 60, -20, FUR.lit, rim), sh(330, -40, 240, 10, FUR.lit, 0.8 * rim), sh(60, 140, 60, 20, FUR.dark, 0.85));
  form(ctx, (c) => c.ellipse(292, -2, 27, 21, 0.2, 0, 7), '#120c1c', sh(280, -30, 292, 0, '#ffe7b8', 0.8));
  ctx.strokeStyle = FUR.dark;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(288, 40);
  ctx.quadraticCurveTo(220, 66, 150, 50);
  ctx.stroke();
  form(ctx, (c) => c.ellipse(112, -40, 11, 12, 0, 0, 7), '#120c1c'); // its eye with the light in it
  ctx.fillStyle = `rgba(255,240,200,${(0.4 + 0.6 * light).toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(116, -45, 4, 0, 7);
  ctx.fill();
  ctx.translate(-20, -84);
  ctx.rotate(0.1 - 0.5 * twitch - 0.16 * up);
  form(ctx, (c) => blob(c, [[-34, -26], [34, -30], [58, 60], [40, 168], [-20, 196], [-64, 120], [-62, 30]]), '#38233a', sh(80, -30, 10, 40, FUR.lit, 0.8 * rim), sh(-70, 170, 0, 60, FUR.dark, 0.8));
  ctx.restore();
  ctx.restore();
}
const lookFromRug = (t, m) => 1 + 0.035 * s2(lin(m.b - 0.5, m.c, t));
export function sceneRug(ctx, t, s, { words: speaks = true } = {}) {
  const m = when(s);
  const near = lookFromRug(t, m);
  ctx.save();
  ctx.translate(VOICE[0], VOICE[1]);
  ctx.scale(near, near);
  ctx.translate(-VOICE[0], -VOICE[1]);
  ctx.drawImage(wallBehind(), -60, -60);
  // rug and floor run to the table
  form(ctx, [[-80, 800], [W + 80, 780], [W + 80, H + 80], [-80, H + 80]], '#1a1a4a', sh(W, 760, 700, 940, '#c98a74', 0.6), sh(0, H + 60, 0, 900, '#080a28', 0.8));
  form(ctx, [[260, 850], [1560, 836], [2100, H + 80], [-300, H + 80]], '#3a2558', sh(1700, 830, 900, 980, '#e79a7a', 0.5), sh(0, H + 40, 0, 930, '#100a30', 0.7));
  ctx.strokeStyle = 'rgba(214,160,150,.35)';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-160, H + 60);
  ctx.lineTo(330, 872);
  ctx.lineTo(1520, 860);
  ctx.lineTo(1960, H + 60);
  ctx.stroke();
  // she sits on the right by her lamp, and looks at what comes out of there
  const talk = lin(m.said1 - 0.1, m.said1 + 0.3, t) * (1 - lin(m.c - 0.4, m.c, t));
  halo(ctx, 1880, 380, 700, AMBER.light, 0.45, { grain: 0.4 });
  form(ctx, rrPts(1430, 420, 520, 640, 130), '#4a2149', sh(1960, 420, 1700, 560, '#ffb48e', 0.7), sh(1400, 0, 1530, 0, '#150a2c', 0.75));
  personF(ctx, 1690, 1140, 920, { ...WHO.mary, t, sit: 1, arms: 'none', turn: -0.5 - 0.1 * talk, nod: 0.3 * talk, lean: -5 * talk, l: 0.25 + 0.7 * talk, r: 1, shade: 0.6 });
  form(ctx, (q) => {
    q.moveTo(1520, 850);
    q.quadraticCurveTo(1690, 770, 1866, 850);
    q.lineTo(1900, 1120);
    q.lineTo(1490, 1120);
    q.closePath();
  }, '#1c4f47', sh(1900, 800, 1720, 880, '#a9d08c', 0.8), sh(0, 1100, 0, 900, '#0a1f30', 0.8));
  for (const side of [-1, 1]) {
    form(ctx, rrPts(1690 + side * 212 - 66, 742, 132, 400, 60), '#5b2a55', sh(0, 726, 0, 800, '#ffb48e', 0.8), sh(0, 1100, 0, 860, '#1c0c30', 0.8));
    scaled(ctx, 1690, 1140 + 0.92 * 214, 0.92, (c) => my.armTo(c, WHO.mary.look, [side * 98, -768], [side * 214, -640 + 10], { bend: side, rim: side, lit: 0.8, far: false, cuff: 27, turn: Math.PI / 2 - side * 0.2 }));
  }
  // the table: we see it from below
  my.contact(ctx, 1230, 900, 260, '#070a26', 0.7, 0.14);
  form(ctx, my.box(1076, 760, 320, 22), '#6d4a62', sh(0, 752, 0, 776, '#ffd9a4', 0.8));
  for (const x of [1096, 1360]) form(ctx, my.box(x, 780, 16, 118), '#2a1c48', sh(x + 20, 0, x + 4, 0, '#e79a7a', 0.7));
  const beat = talk * Math.abs(Math.sin(t * 13)) * (0.4 + 0.6 * Math.abs(Math.sin(t * 4.1)));
  speaker(ctx, ...VOICE, { beat, glow: 0.75 * lin(m.said - 0.1, m.said + 0.5, t) });
  halo(ctx, VOICE[0], VOICE[1], 190, GOLD.base, 0.3 * lin(m.said - 0.1, m.said + 0.5, t) + 0.25 * beat, { grain: 0.3 });
  const light = speaks ? saysIt(ctx, t, s) : 1;
  if (light > 0) halo(ctx, 900, 1000, 1000, GOLD.base, 0.16 * light, { flat: 0.3, grain: 0.5 });
  const up = bk(lin(m.said1 - 0.12, m.said1 + 0.55, t), 1.1);
  const twitch = ring(t - m.first - 0.25, 2.2, 4) + 0.6 * ring(t - m.said1, 2, 3.4);
  dog(ctx, t, t < m.said1 - 0.12 ? 0 : up, 0.25 * lin(m.said, m.said + 0.5, t) + 0.75 * light, twitch);
  ctx.restore();
}

// ── transitions ──
/** 3.37 → 3.38: we go close to the wool, then it comes undone row by row, and the thread that is left becomes the way of her voice */
export const comesUndone = () => ({
  k: 'fn',
  lead: 0.5,
  dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    const close = s2(lin(0, 0.42, u));
    const undone = lin(0.26, 0.94, u);
    const zoom = mix(1, 1.9, close);
    const focus = [960, 560];
    const place = (x, y) => [mix(focus[0], W / 2, close) + (x - focus[0]) * zoom, mix(focus[1], H / 2, close) + (y - focus[1]) * zoom];
    const rowHigh = LAP.cell[1] * zoom;
    const front = mix(H + 60, -80, undone); // rows go from below, everything above it is still knitted
    if (undone > 0) ctx.drawImage(my.sheet(1, after), 0, 0);
    ctx.save();
    ctx.beginPath();
    if (undone > 0) {
      const teeth = 48 * zoom / 2; // the loops that hang open
      ctx.moveTo(-20, -20);
      ctx.lineTo(W + 20, -20);
      ctx.lineTo(W + 20, front);
      for (let x = W + 20, k = 0; x > -40; x -= teeth, k++) ctx.quadraticCurveTo(x - teeth / 4, front + (k % 2 ? 1 : -1) * rowHigh * 0.5, x - teeth, front);
      ctx.closePath();
    } else ctx.rect(-10, -10, W + 20, H + 20);
    ctx.clip();
    ctx.translate(...place(0, 0));
    ctx.scale(zoom, zoom);
    sceneLap(ctx, t, s, { hands: 1 - s2(lin(0, 0.34, u)), bare: true });
    ctx.restore();
    if (undone <= 0 || undone >= 1) return;
    // the thread: along the open row, to the place where it is being pulled, and away over the picture
    const run = undone * 9;
    const right = Math.floor(run) % 2 === 0;
    const x = mix(80, W - 80, right ? run % 1 : 1 - (run % 1));
    const pull = [mix(x, W / 2, 0.4), front + 190];
    const thread = spline([[right ? W + 40 : -40, front], [x, front + 6], [x + (right ? 60 : -60), front + 70], pull, [W / 2 + 260 * Math.sin(u * 7), front + 420], [W * 0.62, H + 60]], 70);
    const golden = s2(lin(0.3, 0.8, undone));
    for (const [w, colour] of [[15, '#12081c'], [12, mixHex('#b06f78', GOLD.base, Math.round(golden * 8) / 8)], [4.5, mixHex('#fff0dc', GOLD.core, Math.round(golden * 8) / 8)]]) {
      ctx.strokeStyle = colour;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      trace(ctx, thread, false);
      ctx.stroke();
    }
  },
});
/** 3.38 → 3.39: into the loudspeaker, and out of it again, down on the rug */
const intoTheSpeaker = {
  k: 'fn',
  lead: 0.75,
  dur: 1.45,
  fn(ctx, u, before, after, t, s) {
    const half = 0.52;
    const [x, y, r] = u < half ? SPEAKER : VOICE;
    const go = u < half ? lin(0, half, u) : 1 - lin(half, 1, u);
    const zoom = Math.exp(Math.log(1280 / r) * s2(go) * (0.35 + 0.65 * go)); // at the turn the grille is the whole picture
    const hold = s2(clamp(go * 1.5));
    const at = [mix(x, W / 2, hold), mix(y, H / 2, hold)];
    ctx.save();
    ctx.translate(...at);
    ctx.scale(zoom, zoom);
    ctx.translate(-x, -y);
    if (u < half) sceneVoice(ctx, t, s);
    else after(ctx);
    if (zoom > 1.6) speaker(ctx, x, y, r, { beat: 0.3, glow: 0.7 });
    ctx.restore();
    halo(ctx, W / 2, H / 2, 1500, GOLD.base, 0.25 * s2(lin(0.6, 1, go)), { grain: 0.4 });
  },
};

export const voiceShots = (out) => [
  { id: '3.38', draw: sceneVoice, out: intoTheSpeaker },
  { id: '3.39', draw: sceneRug, out, fast: (s) => [[when(s).said1 - 0.1, when(s).c]] },
];
