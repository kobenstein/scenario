// Rows 2.40 to 2.42: inside the car, seen from its nose towards the back. First the two front seats, the wheel that turns by itself, the buckled belt round nobody, and your head between the seats.
// Then between the seats to the back bench: you, and Tekedra Mawakana, who looks out of the window and counts down on her fingers until you say it.
import {
  art, blob, circlePts, form, halo, limb, lin, memo, mix, orb, osc, personF, plate, prng, q4, rrPts, s2, sh, spoken, type, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { box, contact, gloom, heard, inside, placed, put, ramp, way } from './s2b_parts.mjs';

const times = (s) => {
  const [a, b] = [heard(s, '2.40'), heard(s, '2.41')];
  return { start: s.r('2.40') - 0.3, car: a('car'), door: a('door'), noOne: a('no one'), seat: a("driver's seat"), back: s.r('2.41'), name: b('Tekedra'), company: b('company'), knows: b('so she knows'), say: b('say'), e: s.r('2.43') };
};
/** The side window: exactly 16:9, the interview opens out of it */
export const PANE = { x: 1226, y: 150, w: 640, h: 360 };
const PANE_MIDDLE = [PANE.x + PANE.w / 2, PANE.y + PANE.h / 2];
const NEARER = 1.09; // so much larger is the bench when the interview opens
export const SCREEN = [PANE_MIDDLE[0] - (PANE.w / 2) * NEARER, PANE_MIDDLE[1] - (PANE.h / 2) * NEARER, PANE.w * NEARER];

// ── outside: desert at night rushes past. x0 = the left edge of a pane, speed in px per second ──
const dusk = (key, w, h) => memo(`2b dusk ${key}`, () => plate(w, h, (x, y) => 0.12 + 0.8 * Math.exp(-(((y - h * 0.74) / (h * 0.3)) ** 2)) * (y < h * 0.78 ? 1 : 0.35), [[0, '#141a48'], [0.35, '#3a3478'], [0.65, '#a8567a'], [1, '#ffae68']], { grain: 0.25, seed: 41 }));
const cactus = (c, x, y, h, colour) => {
  const w = h * 0.075;
  form(c, limb([[x, y], [x, y - h]], [w, w * 0.92], 12), colour);
  form(c, limb([[x, y - h * 0.4], [x - h * 0.2, y - h * 0.44], [x - h * 0.22, y - h * 0.76]], [w * 0.7, w * 0.72, w * 0.62], 24), colour);
  form(c, limb([[x, y - h * 0.28], [x + h * 0.18, y - h * 0.34], [x + h * 0.2, y - h * 0.6]], [w * 0.66, w * 0.68, w * 0.6], 24), colour);
};
export function outside(ctx, t, { x, y, w, h }, speed = 260, seed = 1) {
  ctx.drawImage(dusk(`${w}`, 480, 270), x, y, w, h);
  const random = prng(seed * 31);
  for (let i = 0; i < 26; i++) { const [px, py, r] = [random(), random(), random()]; form(ctx, circlePts(x + px * w, y + py * h * 0.4, w * (0.0012 + 0.002 * r), 8), '#dfe6ff'); }
  const ridge = Array.from({ length: 25 }, (_, i) => { const u = i / 24; const v = u * 5 + (t * speed) / (w * 9) + seed; return [x + u * w, y + h * (0.72 - 0.07 * Math.sin(v * 1.7) - 0.04 * Math.sin(v * 4.1))]; });
  form(ctx, [...ridge, [x + w, y + h], [x, y + h]], '#2a2358');
  form(ctx, box(x, y + h * 0.83, w, h * 0.2), '#141333');
  for (let i = 0; i < 5; i++) {
    const far = 0.55 + 0.45 * ((i * 0.37) % 1);
    const span = w * 1.7;
    const px = ((((i * span) / 5 - t * speed * far + seed * 77) % span) + span) % span;
    cactus(ctx, x + px - w * 0.3, y + h * (0.84 + 0.12 * far), h * (0.42 + 0.34 * far), '#0e0e2a');
  }
}

// ── the back bench, seen from the front seats ──
const LEATHER = ['#9a5a38', '#ffd9a0', '#361628'];
const benchArt = () => art('2b back bench', 3400, 900, (c) => { // its upper edge at y 60, the middle of the picture at x 1700
  form(c, (q) => q.roundRect(-20, 60, 3440, 900, 60), LEATHER[0], sh(2900, 60, 1300, 420, LEATHER[1], 0.6), sh(0, 0, 1500, 0, LEATHER[2], 0.8), sh(0, 900, 0, 300, LEATHER[2], 0.9));
  for (let i = 0; i < 14; i++) { // broad soft panels, not slats
    const x = 90 + i * 236;
    form(c, limb([[x, 74], [x - 8, 480], [x, 900]], [3, 5, 4], 30), 'rgba(54,22,40,0.75)');
    form(c, box(x + 4, 66, 90, 840), null, sh(x + 4, 0, x + 80, 0, LEATHER[1], 0.3));
    form(c, box(x - 100, 66, 98, 840), null, sh(x - 4, 0, x - 90, 0, LEATHER[2], 0.5));
  }
  for (const x of [1700 - 960 + 400, 1700 - 960 + 1010]) form(c, (q) => q.roundRect(x - 170, -30, 340, 150, 56), '#a9623c', sh(x + 170, -30, x - 60, 60, LEATHER[1], 0.6), sh(x - 170, 120, x, 20, LEATHER[2], 0.8));
});
const YOURS = { x: 350, y: 1296, h: 1330 };
const HERS = { x: 1010, y: 1262, h: 1270 };
/** Fingers she still holds up: 3, 2, 1, 0 */
const COUNT = {
  3: { ...POSE.fist, thumb: POSE.scissors.thumb, index: POSE.spread.index, middle: POSE.open.middle, ring: POSE.spread.ring },
  2: { ...POSE.scissors }, 1: { ...POSE.point }, 0: { ...POSE.fist },
};
const counted = (t, m) => {
  const steps = [m.knows + 0.0, m.knows + 0.62, m.knows + 1.18, m.say + 0.02]; // three, two, one, and now
  const moves = [[0, 3], [3, 2], [2, 1], [1, 0]];
  let pose = COUNT[0];
  steps.forEach((start, i) => { if (t >= start - 0.12) pose = mixPose(COUNT[moves[i][0]], COUNT[moves[i][1]], s2(lin(start - 0.12, start + 0.14, t))); });
  return { pose, up: q4(lin(m.knows - 0.45, m.knows - 0.02, t)), beat: steps.reduce((sum, start) => sum + (t > start ? Math.exp(-(t - start) * 9) : 0), 0) };
};
/** Everything behind the front seats. only the drawing, no darkness in front: the picture of 2.40 looks at it through the gap between the seats */
export function backBench(ctx, t, s, { names = true } = {}) {
  const m = times(s);
  form(ctx, box(-1800, -900, 5400, 3000), '#23153a');
  // the lining of the roof and the rear window
  form(ctx, [[-1700, -900], [3600, -900], [3600, 40], [1196, 74], [-1700, 74]], '#3b2648', sh(1500, 60, 900, -500, '#e2a184', 0.45));
  inside(ctx, (q) => q.roundRect(20, 120, 1060, 260, 50), (c) => { outside(c, t, { x: 20, y: 110, w: 1080, h: 300 }, 40, 5); form(c, box(0, 100, 1100, 300), 'rgba(18,14,50,0.35)'); });
  // the door on her side with its window
  form(ctx, [[1130, -100], [3600, -160], [3600, 2000], [1130, 2000]], '#4a2d52', sh(1500, 520, 1500, 900, '#d08a78', 0.5), sh(2000, 1300, 1500, 700, '#170e2c', 0.8));
  form(ctx, (q) => q.roundRect(PANE.x - 24, PANE.y - 24, PANE.w + 48, PANE.h + 48, 40), '#1c1230', sh(PANE.x - 20, 0, PANE.x + 60, 0, '#c98a86', 0.5));
  inside(ctx, (q) => q.rect(PANE.x, PANE.y, PANE.w, PANE.h), (c) => outside(c, t, { ...PANE, h: PANE.h }, 420, 2));
  const glow = 0.8 + 0.2 * Math.sin(t * 1.9) + 0.35 * Math.max(0, Math.sin(t * 2.6)) ** 8; // a street lamp goes by now and then
  halo(ctx, 1500, 340, 900, '#ff9a70', 0.32 * glow, { grain: 0.3 });
  form(ctx, limb([[1190, 560], [1920, 556]], [15, 15], 8), '#7d4d5c', sh(0, 540, 0, 566, '#ffcfa8', 0.7));
  form(ctx, (q) => q.roundRect(1240, 600, 640, 190, 30), '#38224a', sh(0, 596, 0, 700, '#a5687c', 0.4));
  inside(ctx, (q) => q.roundRect(-1700, 400, 2866, 1500, 46), (c) => c.drawImage(benchArt(), 960 - 1700, 440, 3400, 900));
  form(ctx, box(1160, 470, 60, 1500), null, sh(1160, 0, 1220, 0, '#140a22', 0.75));
  // Tekedra, her head towards the window
  contact(ctx, HERS.x - 60, 760, 330, '#1c0d22', 0.6, 0.9);
  const inhale = ramp(m.knows, m.say - 0.05, t) * (1 - ramp(m.say, m.say + 0.4, t));
  personF(ctx, HERS.x, HERS.y, HERS.h, { ...WHO.mawakana, t, sit: 1, turn: 0.92, nod: 0.12 + 0.04 * osc(t, 1, 1, 1), arms: 'none', l: 0.1, r: 1, shade: 0.8 });
  arm3(ctx, WHO.mawakana.look, HERS, 1);
  // you hold your breath, then you say it
  contact(ctx, YOURS.x - 60, 800, 360, '#1c0d22', 0.6, 0.9);
  put(ctx, YOURS.x, YOURS.y, 1, (c) => { c.scale(1 + 0.012 * inhale, 1 + 0.022 * inhale); personF(c, 0, 0, YOURS.h, { ...WHO.you, t, sit: 1, turn: mix(0.35, 0.78, ramp(m.name, m.company, t)), nod: 0.05 + 0.2 * inhale, arms: 'none', l: 0.1, r: 1, shade: 0.9 }); });
  arm3(ctx, WHO.you.look, YOURS, -1);
  const count = counted(t, m);
  const lifted = [mix(830, 720, count.up), mix(1400, 640 + 14 * Math.min(1, count.beat), count.up)];
  raised(ctx, WHO.mawakana.look, [HERS.x - 122, 612], [HERS.x - 176, 960], lifted, 62, 310, { pose: count.pose, side: 'right', yaw: 178, pitch: 0.6, roll: -5, l: 0.12, r: 1, t });
  const says = xo(lin(m.say - 0.16, m.say + 0.12, t));
  const yours = [mix(560, 486, says), mix(1400, 700, says)];
  raised(ctx, WHO.you.look, [YOURS.x + 134, 640], [YOURS.x + 226, 1010], yours, 70, 330, { pose: mixPose(POSE.relaxed, POSE.point, says), side: 'left', yaw: 164, pitch: 0.6, roll: -4, l: 0.12, r: 1, t });
  if (names) {
    words(ctx, t, spoken(s.T, 'Tekedra', 'Mawakana', s.r('2.41') - 0.05, { 0: 'TEKEDRA', 1: 'MAWAKANA' }), 1560, 700, { size: 66, align: 'center', color: '#ffe9c8' });
    type(ctx, 'CO-CEO, WAYMO', 1560, 752, { size: 30, font: 'sans', weight: 600, sp: 3, align: 'center', color: '#e9c7c0', a: xo(lin(m.company - 0.1, m.company + 0.35, t)) });
  }
}
/** An arm that is held up in front of the body: the upper arm hangs down first, the forearm with its hand comes up over it */
function raised(ctx, look, [sx, sy], elbow, palm, wide, size, options) {
  const [coat, light, dark] = look.coat;
  form(ctx, limb([[sx, sy], [mix(sx, elbow[0], 0.45), mix(sy, elbow[1], 0.55)], elbow], [wide, wide * 0.96, wide * 0.84]), coat, sh(sx - wide * 1.6, 0, sx + wide * 0.3, 0, dark, 0.85), sh(elbow[0] + wide, 0, sx, 0, light, 0.4));
  hand(ctx, ...palm, size, { look, elbow, sleeve: 40, shade: 0.8, ...options });
}
/** The arm that only rests in the lap: s = side of the body */
function arm3(ctx, look, { x, y, h }, side) {
  const k = h / 1000;
  const [coat, light, dark] = look.coat;
  const from = [x + side * 104 * k, y - 545 * k];
  form(ctx, limb([from, [x + side * 150 * k, y - 380 * k], [x + side * 120 * k, y - 220 * k]], [48 * k, 46 * k, 42 * k], 30), coat, sh(from[0] + 60 * k, 0, from[0] - 20 * k, 0, side > 0 ? light : coat, side > 0 ? 0.8 : 0), sh(from[0] - 60 * k, 0, from[0] + 10 * k, 0, dark, side > 0 ? 0.3 : 0.9));
}
export function ride(ctx, t, s) {
  const m = times(s);
  placed(ctx, (c) => backBench(c, t, s), 1 + (NEARER - 1) * lin(m.back + 0.85, s.r('2.42') - 0.35, t), PANE_MIDDLE, PANE_MIDDLE);
  // the shoulders of the front seats stay at the edges, dark
  form(ctx, (q) => blob(q, [[-60, 1160, 1], [-60, 760], [40, 700], [118, 800], [132, 1160, 1]]), '#120b22', sh(130, 800, 60, 860, '#c98a78', 0.6));
  gloom(ctx, 1240, 420, { near: 420, far: 1500, a: 0.58, tone: '#2c1a48' });
}

// ── from the front through the windscreen ──
const SEAT = ['#4a3f7c', '#ffd0a0', '#171336'];
const frontSeat = (key) => art(`2b front seat ${key}`, 760, 980, (c) => {
  c.translate(380, 0);
  for (const x of [-46, 46]) form(c, box(x - 9, 150, 18, 90), '#8d92b8', sh(x - 9, 0, x + 6, 0, '#ffffff', 0.7));
  form(c, (q) => blob(q, [[-122, 176, 1], [-136, 60], [-92, 0], [0, -8], [92, 0], [136, 60], [122, 176, 1], [0, 190]], { k: 0.42 }), SEAT[0], orb(0, 0, 150, SEAT[1], 0.35), sh(0, 200, 0, 60, SEAT[2], 0.85));
  form(c, (q) => blob(q, [[-250, 980, 1], [-266, 520], [-226, 270], [-120, 214], [0, 206], [120, 214], [226, 270], [266, 520], [250, 980, 1]], { k: 0.44 }), SEAT[0], sh(0, 200, 0, 420, SEAT[1], 0.32), sh(-280, 0, -120, 0, SEAT[2], 0.8), sh(280, 0, 120, 0, SEAT[2], 0.8), sh(0, 980, 0, 560, '#8d9ce0', 0.35));
  form(c, (q) => blob(q, [[-150, 980, 1], [-158, 560], [-120, 330], [0, 300], [120, 330], [158, 560], [150, 980, 1]], { k: 0.44 }), '#5a4d92', sh(0, 300, 0, 520, SEAT[1], 0.3), sh(0, 980, 0, 560, '#a4b2f0', 0.4), sh(-170, 0, -60, 0, SEAT[2], 0.5));
  for (const y of [420, 520, 620, 720, 820]) form(c, limb([[-140, y + 12], [0, y], [140, y + 12]], [3, 4, 3], 20), 'rgba(18,14,50,0.6)');
});
/** The steering wheel seen from the front, r = its radius. turn in radians */
export function wheel(ctx, x, y, r, turn) {
  put(ctx, x, y, r / 230, (c) => {
    c.scale(1, 0.86);
    c.rotate(turn);
    const ring = (q, radius, wide) => { q.arc(0, 0, radius + wide, 0, 6.2832); q.moveTo(radius - wide, 0); q.arc(0, 0, radius - wide, 0, 6.2832, true); };
    form(c, (q) => ring(q, 230, 23), '#1b1a3c', orb(-60, -210, 240, '#ffcf9c', 0.65), orb(40, 260, 200, '#8fa2ee', 0.5));
    for (const a of [0.12, Math.PI - 0.12, Math.PI / 2]) form(c, limb([[60 * Math.cos(a), 60 * Math.sin(a)], [212 * Math.cos(a), 212 * Math.sin(a)]], [40, 22], 14), '#25234e', sh(0, -90, 0, 60, '#e4b094', 0.4));
    form(c, rrPts(-92, -66, 184, 132, 54, 60), '#2c2a5c', sh(0, -80, 0, 40, '#f0bd9a', 0.5), sh(0, 90, 0, 0, '#0c0b24', 0.7));
    form(c, circlePts(0, 218, 13, 20), '#ffe9c4'); // a light mark on the rim, so everybody sees it turn
  });
}
const steer = (t) => 0.95 * Math.sin((t - 500) * 1.15) + 0.35 * Math.sin((t - 500) * 2.7 + 1);
const GAP = { k: 0.73, from: [YOURS.x, 420], to: [946, 420] }; // the back bench, seen through the gap
/** pull 0..1 = the camera has glided between the seats: they and the wheel leave the picture */
export function noDriver(ctx, t, s, { pull = 0 } = {}) {
  const m = times(s);
  const nearer = 0.09 * lin(m.start, m.back + 0.85, t);
  const k = Math.exp(mix(Math.log(GAP.k * (1 + 0.6 * nearer)), Math.log(1.0), pull));
  const lands = [mix(GAP.to[0], YOURS.x, pull), mix(GAP.to[1] + 5 * osc(t, 1, 0, 3), 420, pull)];
  placed(ctx, (c) => backBench(c, t, s, { names: pull > 0.6 }), k, GAP.from, lands);
  if (pull < 0.98) {
    ctx.save();
    ctx.globalAlpha *= 1 - pull;
    halo(ctx, 948, 60, 520, '#ffd9a0', 0.55, { grain: 0.3 }); // the little lamp over your head
    form(ctx, (q) => q.roundRect(888, 18, 120, 24, 12), '#fff1cf');
    ctx.restore();
  }
  const out = 1 + nearer + 1.5 * pull;
  const seat = (x, key, extra) => put(ctx, 960 + (x - 960) * out * (1 + pull * 0.7), 300 - 220 * pull, out, (c) => { c.drawImage(frontSeat(key), -380, 0, 760, 980); extra?.(c); });
  seat(456, 'left');
  seat(1440, 'right', (c) => { // the belt is closed over nobody
    form(c, limb([[206, 214], [70, 470], [-128, 800]], [19, 19, 19], 40), 'rgba(12,10,36,0.6)');
    form(c, limb([[196, 206], [58, 460], [-140, 790]], [18, 18, 18], 40), '#b9aedd', sh(200, 200, -60, 640, '#ffffff', 0.6));
    form(c, limb([[-150, 800], [240, 770]], [17, 17], 10), '#a79ccf');
    form(c, rrPts(-190, 770, 74, 66, 14, 40), '#26244f', sh(-190, 770, -130, 830, '#dcd2f4', 0.6));
    form(c, rrPts(-172, 786, 38, 13, 5, 24), '#ffd59a');
  });
  if (pull < 0.9) {
    wheel(ctx, 1420 + 900 * pull, 838 + 700 * pull, 236 * out, steer(t));
    // the dashboard from its front, light from its instruments
    form(ctx, (q) => blob(q, [[-80, 1200, 1], [-80, 1010 + 400 * pull], [420, 968 + 400 * pull], [960, 956 + 400 * pull], [1500, 968 + 400 * pull], [2000, 1010 + 400 * pull], [2000, 1200, 1]]), '#17143a', sh(960, 940, 960, 1060, '#9fb0f4', 0.5));
  }
}
/** The windscreen itself: pillars and roof round the picture, lamps of the street glide over the glass */
export function windscreenFrame(ctx, t, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 3; i++) {
    const u = (t * 0.42 + i / 3) % 1;
    const y = mix(1000, -260, u);
    halo(ctx, 480 + i * 480, y, 620, '#ffce9a', 0.42 * a * Math.sin(Math.PI * u), { flat: 0.07, rot: i === 0 ? -0.1 : i === 1 ? 0 : 0.1, grain: 0.15 });
  }
  ctx.restore();
  const wide = 1 + 0.5 * (1 - a);
  put(ctx, 960, 540, wide, (c) => {
    c.translate(-960, -540);
    const [pillar, light] = ['#0b0a22', '#a47a9c'];
    form(c, [[-900, -900], [2820, -900], [2820, 38], [-900, 38]], pillar, sh(960, 42, 960, 10, light, 0.45));
    for (const s of [-1, 1]) {
      const at = (x, y) => [960 + s * x, y];
      form(c, (q) => blob(q, [[...at(1900, -100), 1], [...at(660, 20), 1], [...at(745, 52)], [...at(772, 120)], [...at(900, 1140), 1], [...at(1900, 1140), 1]], { k: 0.4 }), pillar, sh(...at(800, 500), ...at(850, 500), light, 0.4));
    }
  });
}
export function emptySeat(ctx, t, s) {
  noDriver(ctx, t, s);
  gloom(ctx, 948, 360, { near: 330, far: 1350, a: 0.6, tone: '#241c50' });
  windscreenFrame(ctx, t);
}
/** Between the front seats to the back bench: wheel and seats leave the picture, you grow and move over to your side */
export const betweenTheSeats = way(0.5, 1.35, (ctx, u, { t, s }) => {
  const pull = q4(lin(0.02, 0.98, u));
  noDriver(ctx, t, s, { pull });
  gloom(ctx, mix(948, 1240, pull), mix(360, 420, pull), { near: mix(330, 420, pull), far: mix(1350, 1500, pull), a: 0.59, tone: '#281b4c' });
  windscreenFrame(ctx, t, 1 - q4(lin(0, 0.6, u)));
});
