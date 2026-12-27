// 3.05–3.07 · A planetarium. The machine throws millions of make-believe stars at the dome while the real furnace stands behind the open door, dark. Then the lamp goes out, and the sky is plaster. It takes a hand.
import {
  art, at, blob, c3o, clamp, form, H, halo, lin, memo, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, scaled, sh, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handPath, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { furnace } from './s3_ring.mjs';
import { clipped, CREW, CREW_BROWN, GLOVED, helmet, sign, tiny, type } from './s3_teile.mjs';
import { valley } from './s3_valley.mjs';

// ── the dome ──
// We sit low in the room and look up a little. The picture is the one of a real camera, so every line on the dome is where it belongs.
const F = 900;
const PITCH = (28.2 * Math.PI) / 180;
const RIM = (24.4 * Math.PI) / 180; // so high above our eyes the dome begins
/** A place on the dome: az = radians to the right, el = radians above the horizon → [x, y, how far in front of the lens] */
const onDome = (az, el) => {
  const [x, y, z] = [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)];
  const [up, deep] = [y * Math.cos(PITCH) - z * Math.sin(PITCH), z * Math.cos(PITCH) + y * Math.sin(PITCH)];
  return [960 + (F * x) / deep, 540 - (F * up) / deep, deep];
};
/** The lower edge of the dome. It is the same curve as the bottom of the valley in 3.04 */
const rim = (x) => 600 - 1986 + Math.sqrt(1986 ** 2 - (x - 960) ** 2);
const underTheRim = (more = 0, to = H + 400) => (c) => {
  for (let x = -140; x <= W + 140; x += 20) c[x === -140 ? 'moveTo' : 'lineTo'](x, rim(x) + more);
  c.lineTo(W + 140, to);
  c.lineTo(-140, to);
  c.closePath();
};
const overTheRim = (more = 0) => underTheRim(more, -1400);
const TALL = 1860; // the dome is painted this high, its lower end is at y = 640
const HIGH = 640 - TALL;

/** So far the camera goes up between 3.06 and 3.07 */
const LIFT = 1090; // so far that the shadow of the machine has left the picture

const night = () => memo('dome night', () => plate(W + 200, 860, (x, y) => {
  const down = clamp((y + 0) / 760);
  const warm = Math.exp(-((Math.hypot(x - 1760, (y - 720) * 1.3) / 380) ** 1.4));
  return 0.04 + 0.5 * down ** 1.9 + 0.12 * warm;
}, [[0, '#030925'], [0.2, '#07174a'], [0.42, '#123478'], [0.6, '#2359a6'], [1, '#4f94cf']], { grain: 0.3, seed: 505 }));

/** The seams between the plates of the dome. White plaster by day, hardly to be seen at night */
const seams = (day) => art(`dome seams ${day}`, W + 200, TALL, (c) => {
  c.translate(100, -HIGH);
  const line = (points, wide, colour) => {
    c.strokeStyle = colour;
    c.lineWidth = wide;
    c.lineJoin = 'round';
    c.beginPath();
    let pen = false;
    for (const [x, y, deep] of points) {
      if (deep < 0.12 || Math.abs(x - 960) > 2600 || y < -1400) {
        pen = false;
        continue;
      }
      c[pen ? 'lineTo' : 'moveTo'](x, y);
      pen = true;
    }
    c.stroke();
  };
  const many = (count, make) => Array.from({ length: count + 1 }, (_, i) => make(i / count));
  for (let i = -8; i <= 8; i++) {
    const az = ((i + 0.5) * 13 * Math.PI) / 180;
    const run = many(40, (u) => onDome(az, mix(RIM, 1.5, u)));
    line(run, day ? 3.4 : 3, day ? '#9a8ec2' : rgba('#5d93e2', 0.24));
    if (day) line(run.map(([x, y, d]) => [x + 3, y, d]), 2, '#fff8ea');
  }
  for (const degrees of [36, 48, 60, 72]) {
    const run = many(90, (u) => onDome(mix(-1.5, 1.5, u), (degrees * Math.PI) / 180));
    line(run, day ? 3 : 2.6, day ? '#a094c6' : rgba('#5d93e2', 0.2));
    if (day) line(run.map(([x, y, d]) => [x, y + 3, d]), 2, '#fff8ea');
  }
  if (!day) return;
  // screws in every corner of the plates, a few repaired places, one long crack
  for (let i = -8; i <= 8; i++) for (const degrees of [27, 34, 38, 46, 50, 58, 62, 70]) for (const side of [-1, 1]) {
    const [x, y, deep] = onDome(((i + 0.5) * 13 * Math.PI) / 180 + side * 0.03, (degrees * Math.PI) / 180);
    if (deep > 0.15) form(c, (q) => q.arc(x, y, 3.4, 0, 7), '#8f83ba');
  }
  for (const [i, low, high, tone] of [[-3, 36, 48, '#dcd2e6'], [1, 24.4, 36, '#d3c9e2'], [4, 48, 60, '#e6dcea'], [-5, 24.4, 36, '#c2b7da']]) {
    const [a, b] = [i - 0.5, i + 0.5].map((k) => (k * 13 * Math.PI) / 180);
    const [d, e] = [low, high].map((v) => (v * Math.PI) / 180);
    form(c, [...many(8, (u) => onDome(mix(a, b, u), d).slice(0, 2)), ...many(8, (u) => onDome(mix(b, a, u), e).slice(0, 2))], rgba(tone, 0.55));
  }
  const random = prng(512);
  let [x, y] = [1236, 560];
  const crack = [[x, y, 1]];
  for (let i = 0; i < 26; i++) crack.push([x += mix(-15, 21, random()), y -= mix(8, 26, random()), 1]);
  line(crack, 3, '#8c80b8');
  line(crack.slice(9, 18).map(([px, py], i) => [px - i * 7, py + i * 1.5, 1]), 2, '#8c80b8');
}, 1);
/** White plaster in the light of one strong lamp that stands behind the open door */
const plaster = () => memo('dome plaster', () => plate(W + 200, TALL, (x, y) => {
  const [px, py] = [x - 100, y + HIGH];
  const spot = Math.exp(-((Math.hypot((px - 900) / 1.1, py - clamp(py, -500, -190)) / 860) ** 2.2)); // bright all the way the camera goes
  const door = 0.45 * Math.exp(-((Math.hypot(px - 1720, (py - 560) * 1.2) / 360) ** 1.5));
  return clamp(0.12 + 0.84 * spot + door);
}, [[0, '#6f64ab'], [0.22, '#9a8dc8'], [0.45, '#c6bade'], [0.68, '#e8dce6'], [0.86, '#fdeedd'], [1, '#fff8e8']], { grain: 0.3, seed: 506 }));

/** Everything below the dome except door, seats and people: the ledge that runs round, and the wall */
const wall = (day) => art(`dome wall ${day}`, W + 200, 820, (c) => {
  c.translate(100, -300);
  form(c, underTheRim(0, 1140), day ? '#6a5aa0' : '#0c1547',
    sh(0, 1100, 0, 700, day ? '#3b2f74' : '#060a28', 0.95),
    sh(1820, 0, 1180, 0, day ? '#f0c6a4' : '#4a3a7c', day ? 0.75 : 0.55), day && sh(-120, 0, 500, 0, '#493c84', 0.8));
  for (let i = -9; i <= 9; i++) { // panels
    const x = 960 + 3300 * Math.tan(i * 0.053);
    c.strokeStyle = day ? '#4d3f88' : rgba('#03061c', 0.8);
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x, rim(x) + 30);
    c.lineTo(x + (x - 960) * 0.05, 1140);
    c.stroke();
  }
  const ledge = (from, to) => (q) => {
    for (let x = -140; x <= W + 140; x += 20) q[x === -140 ? 'moveTo' : 'lineTo'](x, rim(x) + from);
    for (let x = W + 140; x >= -140; x -= 20) q.lineTo(x, rim(x) + to);
    q.closePath();
  };
  form(c, ledge(-12, 26), day ? '#b7a7d6' : '#1d3b86', sh(0, 640, 0, 470, day ? '#7d6db4' : '#0c1a52', 0.8), sh(1800, 0, 900, 0, day ? '#fff0dc' : '#8d78c8', 0.85));
  form(c, ledge(-14, -8), day ? '#fffaf0' : '#7db4f2', sh(-100, 0, 700, 0, day ? '#a99bd0' : '#1f4a9c', 0.9));
  form(c, ledge(26, 44), day ? '#40347a' : '#050926');
}, 1);

// ── the door, and behind it the real one ──
const DOOR = { at: [[1494, 566], [1842, 524], [1842, H + 60], [1494, H + 60]], x: 1668, y: 772, r: 196 };
const hallOutside = (day) => art(`dome door ${day}`, 460, 640, (c) => {
  c.translate(-1440, -500);
  form(c, (q) => q.rect(1440, 500, 460, 660), day ? '#3b3488' : '#171b5e', sh(0, 1100, 0, 640, day ? '#7a5a9c' : '#4b3a80', 0.9), orb(1800, 960, 420, day ? '#f6b684' : '#b9785c', 0.95), sh(0, 480, 0, 700, '#0c1046', 0.85));
  furnace(c, DOOR.x, DOOR.y, DOOR.r, { moon: day ? 1 : 0.7 });
  form(c, (q) => q.arc(DOOR.x, DOOR.y, DOOR.r * 0.6, 0, 7), '#0a0d38', sh(DOOR.x + 130, DOOR.y + 130, DOOR.x - 40, DOOR.y - 40, '#1e1c58', 0.9));
}, 1);
/** A colour on its way from the show to the light of the lamp, in 16 steps: nothing in the hall may change its colour from one frame to the next */
const lampOn = (day) => (dark, light) => mixHex(dark, light, Math.round(day * 16) / 16);
/** The board falls into its chains when she says “on”. high = so far above its place it still is, swing = its angle, there 0..1 = its light on the ring behind it */
function board(t, plan) {
  const since = t - plan.board; // the moment the chains are tight
  if (since < 0) return { high: 380 * (1 - clamp(1 + since / 0.27) ** 2), swing: 0, there: clamp(1 + since / 0.27) ** 2 };
  return { high: 15 * Math.abs(Math.sin(18 * since)) * Math.exp(-8 * since), swing: 0.09 * Math.sin(5.4 * since) * Math.exp(-0.85 * since) + 0.008 * Math.sin(1.9 * since) * (1 - Math.exp(-since)), there: 1 };
}
/** Door frame, and in it the ring of 3.01, dark, with its board */
function door(ctx, t, plan, day) {
  clipped(ctx, DOOR.at, (c) => {
    c.drawImage(hallOutside(false), 1440, 500);
    if (day > 0) {
      c.save();
      c.globalAlpha *= day;
      c.drawImage(hallOutside(true), 1440, 500);
      c.restore();
    }
    // the board hangs in front of it on two chains that come down from the crane
    const { high, swing, there } = board(t, plan);
    scaled(c, DOOR.x, 500 - high, 1, (q) => {
      for (const side of [-1, 1]) {
        q.strokeStyle = '#8f86c8';
        q.lineWidth = 5;
        q.setLineDash([9, 5]);
        q.beginPath();
        q.moveTo(side * 74, -30);
        q.lineTo(side * 74, 224);
        q.stroke();
        q.setLineDash([]);
      }
      sign(q, 0, 278, 236, 124, { legs: 0, from: 1, face: '#f6ecd6', shade: '#9a83b4', light: '#fff7de', edge: '#4c3f86', write: (p) => type(p, 'OFF', 0, 34, { size: 98, font: 'sans', weight: 800, align: 'center', color: '#1d1a5a', sp: 3 }) });
    }, swing);
    halo(c, DOOR.x + 8, 782, 210, '#ffd9a0', 0.14 + 0.28 * there, { grain: 0.3 });
  });
  // one leaf of it stands open towards us, a round window in it
  const by = lampOn(day);
  form(ctx, [[1474, 570], [1372, 612], [1372, H + 60], [1474, H + 60]], by('#232a78', '#8a72b4'), sh(1360, 0, 1452, 0, by('#0e1450', '#5a478f'), 0.9), sh(1480, 0, 1446, 0, '#ffcf9c', 0.7));
  form(ctx, [[1372, 612], [1358, 606], [1358, H + 60], [1372, H + 60]], by('#46479c', '#c9a9bd'));
  form(ctx, (c) => c.ellipse(1424, 716, 25, 38, 0, 0, 7), by('#0b0f3e', '#3a2f78'), sh(1452, 690, 1414, 716, '#d9a27f', 0.7));
  form(ctx, (c) => c.roundRect(1390, 822, 9, 78, 4), '#e8b98c');
  // the frame
  const frame = [[1470, 548], [1866, 500], [1866, H + 60], [1842, H + 60], [1842, 524], [1494, 566], [1494, H + 60], [1470, H + 60]];
  form(ctx, frame, by('#1a1f66', '#4b3d88'), sh(1500, 0, 1476, 0, '#ffc894', 0.85), sh(0, 566, 0, 536, '#ffc894', 0.6));
}

// ── seats and who sits there ──
const ROWS = [
  { y: 926, wide: 96, bend: 46, from: -9, to: 9, shift: 0 },
  { y: 1000, wide: 138, bend: 62, from: -7, to: 7, shift: 0.5 },
  { y: 1104, wide: 204, bend: 84, from: -5, to: 5, shift: 0 },
];
/** One row: every seat bends round the middle of the room */
const seatRow = (k, day) => art(`dome seats ${k} ${day}`, W + 260, 420, (c) => {
  const { y, wide, bend, from, to, shift } = ROWS[k];
  c.translate(130, 130 - y);
  const [base, lit, dark] = day ? ['#5a3f86', '#ffdcc0', '#281c56'] : [['#20205f', '#1a1a54', '#14143f'][k], '#5f9fe6', '#080a2a'];
  for (let i = from; i <= to; i++) {
    const x = 960 + (i + shift) * wide * 1.13;
    const deep = y + bend * ((x - 960) / 960) ** 2;
    scaled(c, x, deep, wide / 100, (q) => {
      form(q, (p) => blob(p, [[-50, 160, 1], [-49, 14], [-40, -6], [0, -12], [40, -6], [49, 14], [50, 160, 1]]), base,
        sh(0, 130, 0, 10, dark, 0.95), sh(0, -16, 0, 8, lit, day ? 0.8 : 0.6), sh(56, 0, 30, 6, day ? '#ffe3c0' : '#d49a86', day ? 0.9 : 0.55));
      form(q, (p) => blob(p, [[-27, -6], [-30, -34], [-22, -50], [22, -50], [30, -34], [27, -6]]), base,
        sh(0, 4, 0, -30, dark, 0.8), sh(0, -54, 0, -36, lit, day ? 0.9 : 0.75), sh(34, 0, 16, 0, day ? '#ffe3c0' : '#d49a86', day ? 0.9 : 0.5));
      form(q, (p) => p.rect(-1.2, 8, 2.4, 160), dark);
    });
  }
}, 1);
/** Some of the crew watch their machine practise. [row, seat, look, hair] */
const CROWD = [[0, -4, CREW, 'short'], [0, -3, CREW_BROWN, 'bun'], [0, 3, CREW, 'bun'], [1, -4, CREW_BROWN, 'short'], [1, 1, CREW, 'short'], [1, -2, CREW, 'bun'], [0, -7, CREW_BROWN, 'short']];
/** Where somebody in the seats looks: when the board falls, at the door (0.6 = to the right), then at the machine; up = 0..1 to the stars. In steps, because every step is a cached picture */
const gaze = (x, i, t, plan) => {
  const late = 0.05 * ((i * 5) % 7);
  const atTheDoor = smooth(plan.board + 0.04 + 0.5 * late, plan.board + 0.32 + 0.5 * late, t) * (1 - smooth(plan.spin + late, plan.spin + 0.42 + late, t));
  const turn = mix(clamp((960 - x) / 1100, -0.35, 0.35), 0.62, atTheDoor);
  return [Math.round(turn * 12) / 12, Math.round(6 * smooth(plan.first + late, plan.first + 0.5 + late, t)) / 6];
};
function seats(ctx, t, plan, day, rise) {
  ROWS.forEach(({ y, wide, bend, shift }, k) => {
    const down = (1 - rise) * (240 + 120 * k);
    CROWD.forEach(([row, seat, look, hair], i) => {
      if (row !== k) return;
      const x = 960 + (seat + shift) * wide * 1.13;
      const deep = y + bend * ((x - 960) / 960) ** 2 + down;
      const h = wide * 3.5;
      const [turn, up] = gaze(x, i, t, plan);
      const who = (light) => tiny(ctx, `at the dome ${i} ${light} ${turn} ${up}`, x, deep + 0.735 * h, h, (c, px, foot, high) => {
        personF(c, px, foot, high, { back: 1, nod: 0.45 + 0.4 * up, turn, look, hair, l: light ? 0.7 : 0.35, r: light ? 1 : 0.5 });
        helmet(c, px, foot - 0.945 * high, 0.062 * high, { back: 1, turn: -turn, l: light ? 0.9 : 0.5, r: light ? 1 : 0.6, tilt: -0.04 });
      }, { sway: 0.012 * Math.sin(t * 0.9 + i * 2.1) });
      if (day < 1) who(0);
      if (day > 0) { // the same figure once more, in the light of the lamp
        ctx.save();
        ctx.globalAlpha *= day;
        who(1);
        ctx.restore();
      }
    });
    ctx.drawImage(seatRow(k, false), -130, y - 130 + down);
    if (day > 0) {
      ctx.save();
      ctx.globalAlpha *= day;
      ctx.drawImage(seatRow(k, true), -130, y - 130 + down);
      ctx.restore();
    }
  });
}

// ── the projector ──
const MACHINE = { x: 960, y: 690, r: 156 };
function projector(ctx, t, plan, lit, day, down) {
  const { x, r } = MACHINE;
  const y = MACHINE.y + down;
  const by = lampOn(day);
  const [base, edge, dark] = [by('#16246a', '#4a4388'), by('#6fb7f0', '#ffe8cf'), by('#070b30', '#201a50')];
  // a fork holds it, two screws let it tilt
  form(ctx, (c) => blob(c, [[x - 58, y + 400, 1], [x - 44, y + r + 34], [x - 26, y + r + 26], [x + 26, y + r + 26], [x + 44, y + r + 34], [x + 58, y + 400, 1]]), base, sh(x + 60, 0, x + 6, 0, edge, 0.7), sh(x - 70, 0, x, 0, dark, 0.8));
  form(ctx, (c) => {
    c.arc(x, y, r + 40, 0, Math.PI);
    c.arc(x, y, r + 14, Math.PI, 0, true);
    c.closePath();
  }, base, sh(x, y + r + 44, x, y + 40, dark, 0.7), sh(x + r + 44, y, x + r + 10, y + 10, edge, 0.85), sh(x - r - 44, y, x - r - 14, y + 10, edge, 0.4));
  for (const side of [-1, 1]) form(ctx, (c) => c.roundRect(x + side * (r + 27) - 17, y - 27, 34, 46, 12), base, sh(x + side * (r + 27) + 20, 0, x + side * (r + 27) - 10, 0, edge, 0.9));
  const turning = lin(plan.spin, plan.spin + 1.2, t) * (1 - lin(plan.off, plan.off + 0.9, t));
  const turn = spin(Math.min(t, plan.off), plan.spin, 7, 1.3) + 7 * (t > plan.off ? (1 - Math.exp(-3.2 * (t - plan.off))) / 3.2 : 0);
  turbine(ctx, x, y, r, { turn, blur: 0.75 * turning, lit, glow: 1.1 });
}

// ── stars that somebody made up ──
/** Fine dust of stars, several sheets that twinkle against each other. They are denser along one bow */
const manyStars = (k) => art(`dome stars ${k}`, W + 200, 800, (c) => {
  c.translate(100, 100);
  const random = prng(520 + k);
  for (let i = 0; i < 4200; i++) {
    const [az, el] = [mix(-1.35, 1.35, random()), Math.asin(mix(Math.sin(RIM + 0.01), 1, random()))];
    const [x, y, deep] = onDome(az, el);
    if (deep < 0.1 || x < -90 || x > W + 90 || y < -90 || y > 690) continue;
    const bow = Math.exp(-(((y - (430 - 0.32 * (x - 960) - ((x - 960) / 62) ** 2 * 0.35)) / 130) ** 2));
    if (random() > 0.3 + 0.9 * bow) continue;
    const size = (0.8 + 2.3 * random() ** 5) * (1 + 0.35 * bow);
    c.fillStyle = rgba(['#ffffff', '#c9f1ff', '#8fe0ff', '#c8c4ff'][Math.floor(random() * 4)], 0.45 + 0.55 * random());
    c.beginPath();
    c.arc(x, y, size, 0, 7);
    c.fill();
  }
}, 1);
/** The big ones flare up and go out again, more and more of them: [x, y, size, share of the time until all are there] */
const FLARES = (() => {
  const random = prng(531);
  const list = [[560, 330, 1.5, 0], [1310, 214, 1.25, 0.1], [258, 214, 1.05, 0.18], [1106, 452, 0.95, 0.25], [770, 128, 1.15, 0.31], [1486, 420, 0.8, 0.36], [406, 486, 0.85, 0.42]];
  while (list.length < 58) {
    const [az, el] = [mix(-0.95, 0.95, random()), mix(RIM + 0.06, 1.1, random())];
    const [x, y] = onDome(az, el);
    if (y < 24 || x < 30 || x > W - 30) continue;
    list.push([x, y, mix(0.32, 0.85, random() ** 2), 0.42 + 0.58 * ((list.length - 7) / 51) ** 0.8]);
  }
  return list;
})();
function flare(ctx, x, y, size, power, turn, gold = false) {
  if (power <= 0.01) return;
  halo(ctx, x, y, 170 * size * (0.55 + 0.45 * power), gold ? P.g2 : P.c2, 0.75 * power, { grain: 0.5 });
  const long = 118 * size * power;
  for (const [angle, share] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, 0.42], [-Math.PI / 4, 0.42]]) {
    const [dx, dy] = [Math.cos(angle + turn), Math.sin(angle + turn)];
    const [w, l] = [5.4 * size * (0.4 + 0.6 * power), long * share];
    form(ctx, [[x + dx * l, y + dy * l], [x - dy * w, y + dx * w], [x - dx * l, y - dy * l], [x + dy * w, y - dx * w]], rgba('#eafaff', clamp(power * 1.3)));
  }
  form(ctx, (c) => c.arc(x, y, 13 * size * (0.35 + 0.65 * power), 0, 7), '#ffffff');
}
/** The light of the machine on its way to a place on the dome */
function ray(ctx, [x, y], wide, alpha) {
  if (alpha <= 0) return;
  const [mx, my] = [MACHINE.x, MACHINE.y];
  const away = Math.hypot(x - mx, y - my);
  const [dx, dy] = [(x - mx) / away, (y - my) / away];
  const from = [mx + dx * 0.8 * MACHINE.r, my + dy * 0.8 * MACHINE.r];
  const fade = ctx.createLinearGradient(...from, x, y);
  fade.addColorStop(0, rgba('#bff4ff', 0.75 * alpha));
  fade.addColorStop(0.35, rgba('#6fd6f7', 0.34 * alpha));
  fade.addColorStop(1, rgba('#4cc3ee', 0.1 * alpha));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[from[0] - dy * 5, from[1] + dx * 5], [x - dy * wide, y + dx * wide], [x + dy * wide, y - dx * wide], [from[0] + dy * 5, from[1] - dx * 5]], fade);
  ctx.restore();
}

/** PRACTICE STARS, written round the dome: every letter arrives as a star */
const TITLE = [['PRACTICE', 356], ['STARS', 512]];
function title(ctx, t, plan, gone) {
  const style = { size: 158, weight: 600 };
  const zenith = 540 - F * Math.tan(Math.PI / 2 - PITCH);
  TITLE.forEach(([word, y], row) => {
    const radius = y - zenith;
    const letters = [...word].map((letter) => widthOf(ctx, letter, style) + 15);
    const whole = letters.reduce((sum, w) => sum + w, 0);
    let along = -whole / 2;
    letters.forEach((wide, i) => {
      const middle = along + wide / 2;
      along += wide;
      const born = plan.words[row] + 0.055 * i;
      const u = lin(born, born + 0.4, t);
      if (u <= 0) return;
      const angle = middle / radius;
      const [px, py] = [960 + radius * Math.sin(angle), zenith + radius * Math.cos(angle)];
      const fade = 1 - lin(0.06 * i + 0.1 * row, 0.06 * i + 0.1 * row + 0.45, gone * 1.05);
      scaled(ctx, px, py, 1, (c) => {
        type(c, word[i], 0, 0, { ...style, align: 'center', color: '#c8f3ff', a: xo(u) * fade });
      }, -angle);
      flare(ctx, px, py - 54, 0.8, (u < 0.3 ? u / 0.3 : (1 - (u - 0.3) / 0.7) ** 2) * fade, 0);
    });
  });
}

// ── the picture ──
/** When what happens in 3.05 to 3.07 */
export function domePlan(s) {
  const [dark, takes] = [s.r('3.06'), s.r('3.07')];
  return {
    start: s.a, board: s.w('on') + 0.04, spin: s.w('artificial') - 0.35, lit: s.w('artificial') - 0.1,
    first: s.w('practice') - 0.32, words: [s.w('practice') - 0.02, s.w('practice') + 0.5], many: s.w('millions') - 0.16,
    off: dark + 0.3, day: dark + 0.86,
    up: takes - 0.92, there: takes + 0.06,
    hand: takes - 0.06, holds: takes + 0.56,
  };
}
/** The hand of 3.07. It keeps its numbers while the camera goes away from it in 3.08 */
export const REACH = { x: 968, y: 548, size: 800 };
/** Where that hand is at the time t: { x, y, size, options } for hand() */
export const reaching = (t, plan) => {
  const u = lin(plan.hand, plan.holds, t);
  const come = 1 - (1 - u) ** 3;
  return {
    x: REACH.x + 1240 * (1 - come), y: REACH.y + 830 * (1 - come), size: REACH.size,
    options: {
      look: GLOVED, side: 'right', plain: true, girth: 1.07, yaw: mix(-84, -38, s2(u)), roll: mix(-62, -47, s2(u)), pitch: mix(-14, 8, s2(u)), pose: mixPose(POSE.reach, POSE.spread, clamp(c3o(lin(0.3, 1, u)) * 0.9)),
      elbow: [REACH.x + 1240 * (1 - come) + 1050, REACH.y + 830 * (1 - come) + 960], l: 0.3, r: 1, under: 0.45, shade: 0.8, t,
    },
  };
};
/** The hand itself. shadow 0..1 = how much of its shadow lies on the plaster */
export function reachingHand(ctx, t, plan, shadow = 1) {
  const { x, y, size, options } = reaching(t, plan);
  if (x > 1900) return;
  if (shadow > 0) { // its shadow on the plaster, away from the lamp
    ctx.save();
    ctx.globalAlpha *= shadow;
    form(ctx, handPath(x - 150, y - 118, size * 1.04, { ...options, elbow: [options.elbow[0] - 150, options.elbow[1] - 118] }), '#a698cc', sh(x - 700, y - 300, x + 300, y + 300, '#c4b8dc', 0.9));
    ctx.restore();
  }
  hand(ctx, x, y, size, options);
}

/** So far the camera has gone up, in px */
const liftAt = (t, plan) => LIFT * smooth(plan.up, plan.there, t);
/** How bright it is in the hall: 0 = the show, 1 = the lamps are on */
const dayAt = (t, plan) => s2(lin(plan.day, plan.day + 0.56, t));

/**
 * 3.05 to 3.07. rise 0..1: seats and machine come up from below · between(ctx) draws what still stands between dome and seats, before(ctx) what lies over the bare dome (the sky of the valley)
 * down = so many px the wall below the dome still hangs too low · withHand: false leaves the hand to somebody else
 */
export function dome(ctx, t, s, { rise = 1, between = null, before = null, down = 0, withHand = true } = {}) {
  const plan = domePlan(s);
  const day = dayAt(t, plan);
  const gone = lin(plan.off, plan.off + 0.62, t);
  const lit = s2(lin(plan.lit, plan.lit + 0.7, t)) * (1 - s2(lin(plan.off, plan.off + 0.5, t)));
  const up = liftAt(t, plan);
  const near = 1 + 0.055 * smooth(plan.start + 0.6, plan.day, t) * (1 - smooth(plan.up, plan.there, t)); // all the time we lean a little closer
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(near, near);
  ctx.translate(-960, up - 540);
  if (day < 1) {
    ctx.drawImage(night(), -100, -100);
    ctx.drawImage(seams(false), -100, HIGH);
    before?.(ctx);
  }
  if (lit > 0) {
    clipped(ctx, overTheRim(), (c) => {
      halo(c, MACHINE.x, MACHINE.y - 40, 900, '#2f8fd0', 0.62 * lit, { grain: 0.2 });
      const wave = lin(plan.many, plan.many + 1.5, t);
      if (wave > 0) {
        clipped(c, (q) => q.arc(MACHINE.x, MACHINE.y, 120 + 1500 * wave ** 1.4, 0, 7), (q) => {
          for (let k = 0; k < 4; k++) {
            q.save();
            q.globalAlpha *= lit * (0.72 + 0.28 * Math.sin(t * (2.3 + 0.5 * k) + k * 1.7)) * clamp(wave * 4 - k * 0.6);
            q.drawImage(manyStars(k), -100, -100);
            q.restore();
          }
        });
        if (wave < 1) halo(c, MACHINE.x, MACHINE.y, 200 + 1500 * wave ** 1.4, '#7fdcff', 0.3 * (1 - wave), { grain: 0.6 });
      }
    });
  }
  // the first ones are attempts: they flare up and go out. From “millions” on they come faster than they go
  const span = plan.many + 1.7 - plan.first;
  if (t > plan.first && gone < 1) {
    clipped(ctx, overTheRim(), (c) => {
      FLARES.forEach(([x, y, size, share], i) => {
        const born = plan.first + share * span;
        const age = t - born;
        if (age <= 0) return;
        const life = 0.95 + 0.4 * ((i * 7) % 5) / 4;
        const again = i < 7 ? age : age % (life + 0.5); // later they come back
        const power = again < 0.13 ? again / 0.13 : Math.max(0, 1 - (again - 0.13) / life) ** 1.7;
        const shown = power * (1 - s2(gone));
        ray(c, [x, y], 26 * size, 0.85 * shown * lit);
        flare(c, x, y, size, shown, 0.06 * Math.sin(i * 2.2));
      });
    });
  }
  title(ctx, t, plan, gone);
  if (day > 0) {
    ctx.save();
    ctx.globalAlpha *= day;
    ctx.drawImage(plaster(), -100, HIGH);
    ctx.drawImage(seams(true), -100, HIGH);
    ctx.restore();
    if (up < H) shadowOnTheDome(ctx, day);
  }
  if (up < 760) {
    ctx.drawImage(wall(false), -100, 300 + down);
    if (day > 0) {
      ctx.save();
      ctx.globalAlpha *= day;
      ctx.drawImage(wall(true), -100, 300);
      ctx.restore();
    }
    if (day > 0) shadowOnTheWall(ctx, day);
    door(ctx, t, plan, day);
    between?.(ctx);
    projector(ctx, t, plan, lit, day, (1 - rise) * 560);
    seats(ctx, t, plan, day, rise);
  }
  ctx.restore();
  if (withHand) reachingHand(ctx, t, plan);
}
/** By day the machine is only a thing in a room, and throws a shadow like any other: disc, fork and foot, up over the wall and onto the dome */
function shadowOnTheDome(ctx, day) {
  const [x, y, r] = [548, 262, 208];
  const lean = 0.5; // the lamp stands low on the right
  const shape = (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(-lean);
    c.moveTo(r, 0);
    c.arc(0, 0, r, 0, 7);
    c.closePath();
    c.moveTo(r + 52, 0);
    c.arc(0, 0, r + 52, 0, Math.PI);
    c.arc(0, 0, r + 17, Math.PI, 0, true);
    c.closePath();
    for (const side of [-1, 1]) c.roundRect(side * (r + 34) - 24, -36, 48, 62, 16);
    c.moveTo(-44, r + 40);
    c.lineTo(44, r + 40);
    c.lineTo(92, 1000);
    c.lineTo(-92, 1000);
    c.closePath();
    c.restore();
  };
  ctx.save();
  ctx.globalAlpha *= day;
  clipped(ctx, overTheRim(-12), (c) => form(c, shape, '#a596cc', sh(x - 300, y - 240, x + 200, y + 200, '#8d80bc', 0.55), sh(x + 420, y + 420, x + 60, y + 60, '#cbbfe0', 0.45)));
  ctx.restore();
}
/** Its lower part falls on the wall */
function shadowOnTheWall(ctx, day) {
  ctx.save();
  ctx.globalAlpha *= 0.55 * day;
  clipped(ctx, underTheRim(26), (c) => {
    c.translate(548, 262);
    c.rotate(-0.5);
    form(c, [[-70, 300], [70, 300], [96, 1000], [-96, 1000]], '#33276a');
  });
  ctx.restore();
}

// ── 3.04 → 3.05 · the landscape sinks like the scenery of a theatre, its sky arches into a dome ──
export const valleyIsADome = {
  k: 'fn', lead: 0.3, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.05', '3.08');
    const start = s.b - 0.3;
    const sink = 1120 * smooth(start, start + 1.02, t) ** 1.15;
    const arch = s2(lin(start + 0.1, start + 0.85, t));
    dome(ctx, t, next, {
      rise: xo(lin(start + 0.62, start + 1.25, t)),
      before: (c) => valley(c, t, s, { only: 'sky', shown: 1 - arch }),
      between: sink > 1100 ? null : (c) => valley(c, t, s, { only: 'land', sink }),
      down: 60 * (1 - s2(lin(start, start + 0.5, t))), // at first the wall waits behind the hills
    });
    return undefined;
  },
};
