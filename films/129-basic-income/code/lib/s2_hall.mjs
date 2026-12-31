// The gym in the morning: three fresh booths and an empty field for the amount (2.01, 2.02), then a flat in chalk on its floor (2.03, 2.04).
import { art, castShadow, form, glide, H, halo, lin, mix, orb, personF, personS, plate, q4, rgba, s2, sh, spoken, stage, orbitStage, type, W, words } from '../../../../bausatz/index.mjs';
import { ballpoint, chances, placed, stamp, TONE } from './signs.mjs';
import { ai, THREE } from './s2_ais.mjs';
import { chalk, DAY, floorWords, INK, onFloor, rect, view } from './s2_parts.mjs';

// ── 2.01, 2.02 ──
const HALL = stage({ x: 0, h: 1.7, d: 7.5, yh: 430, f: 1500 });
const BACK = 6;
const FLOOR_Y = HALL.Y(0, BACK);
const WINDOWS = [-7.4, -4.5, -1.6, 1.3, 4.2, 7.1]; // left edges in metres, each 2.1 wide
const LEAN = -0.42; // the sun stands behind the wall, a little to the right: its light runs towards us and to the left
const skyGlass = (c, x, y, w, h) => {
  form(c, rect(x, y, w, h), DAY.glow, sh(0, y - 10, 0, y + h * 0.9, '#b9c8ec', 0.9), orb(x + w * 0.7, y + h, w * 1.4, DAY.white, 0.95));
  c.fillStyle = DAY.shade;
  for (const u of [0.33, 0.66]) c.fillRect(x + w * u - 3, y, 6, h);
  for (let i = 1; i < 6; i++) c.fillRect(x, y + (h * i) / 6 - 2, w, 5);
};
const hallArt = () => art('129 morning hall', W + 400, H + 200, (c) => {
  c.translate(200, 100);
  c.drawImage(plate(W + 400, H + 200, (x, y) => {
    const sy = y - 100;
    return sy < FLOOR_Y ? 0.2 + 0.26 * Math.exp(-((Math.hypot((x - 1300) * 0.5, sy - 300) / 420) ** 2)) : 0.16 + 0.42 * Math.exp(-(((sy - FLOOR_Y) / 260) ** 1.3)) * Math.exp(-(((x - 1300) / 1000) ** 2));
  }, [[0, DAY.ink], [0.22, DAY.deep], [0.45, DAY.shade], [0.75, DAY.dove], [1, DAY.peach]], { grain: 0.26, seed: 301 }), -200, -100);
  const k = HALL.k(BACK);
  for (const x of WINDOWS) skyGlass(c, HALL.X(x, BACK), HALL.Y(6.6, BACK), 2.1 * k, 4.4 * k);
  // wall bars between floor and windows, and the skirting
  form(c, rect(-220, FLOOR_Y - 0.62 * k, W + 440, 8), rgba(DAY.peach, 0.6));
  form(c, rect(-220, FLOOR_Y - 10, W + 440, 12), DAY.ink);
  // the boards of the floor, and what the windows throw on it
  c.lineWidth = 2;
  c.strokeStyle = rgba(DAY.ink, 0.3);
  for (let x = -14; x <= 14; x += 0.7) { c.beginPath(); c.moveTo(...HALL.pt(x, 0, BACK)); c.lineTo(...HALL.pt(x, 0, -6.2)); c.stroke(); }
  for (const x of WINDOWS) for (const [u0, u1] of [[0.02, 0.31], [0.35, 0.64], [0.68, 0.98]]) for (const [z0, z1] of [[4.4, 2.9], [2.7, 1.1], [0.9, -0.9], [-1.15, -3.1], [-3.4, -5.6]]) {
    const at = (u, z) => [x + 2.1 * u + LEAN * (BACK - z), z];
    form(c, onFloor(HALL, [at(u0, z0), at(u1, z0), at(u1, z1), at(u0, z1)]), rgba(DAY.peach, 0.5), sh(0, HALL.Y(0, 4), 0, HALL.Y(0, -4.6), DAY.glow, 0.5));
  }
}, 1);
/** The light in the air: beams from the windows down to the floor */
function beams(ctx, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  WINDOWS.forEach((x, i) => {
    const [a, b] = [HALL.pt(x, 6.6, BACK), HALL.pt(x + 2.1, 6.6, BACK)];
    const foot = (dx) => HALL.pt(x + dx + LEAN * 8.4, 0, BACK - 8.4);
    ctx.globalAlpha = 0.13 + 0.035 * Math.sin(t * 0.7 + i * 1.9);
    form(ctx, [a, b, foot(2.1), foot(0)], null, sh(a[0], -100, a[0] - 260, 900, DAY.peach, 1, 1.4));
  });
  ctx.restore();
}

const BOOTH = { w: 420, h: 800 };
/** A fresh booth in light wood. open 0..1 = curtain drawn aside, inside(c) = who is in it (units: 420 × 800, feet at y 700) */
function freshBooth(ctx, x, y, h, name, open, t, inside) {
  view(ctx, { size: h / BOOTH.h, at: [210, 800], to: [x, y] }, (c) => {
    form(c, [[-60, 806], [420, 806], [260, 980], [-280, 980]], rgba(DAY.ink, 0.5)); // its shadow comes towards us
    c.save();
    c.beginPath();
    c.rect(34, 96, 352, 640);
    c.clip();
    form(c, rect(34, 96, 352, 640), DAY.ink, orb(210, 460, 330, DAY.plum, 0.9));
    inside?.(c);
    const width = 352 * (1 - 0.8 * s2(open));
    for (let i = 0; i < 9; i++) {
      const wide = width / 9;
      const sway = 4 * Math.sin(t * 1.1 + i * 0.8) + 16 * Math.sin(Math.PI * open);
      c.save();
      c.transform(wide / 60, 0, sway / 640, 1, 34 + i * wide, 96);
      stamp(c, 'morning fold', 60, 640, (q) => form(q, rect(0, 0, 60, 640), '#8fa3d8', sh(-6, 0, 30, 0, '#e8edff', 0.8), sh(66, 0, 26, 0, '#4c5a9c', 0.95), sh(0, 660, 0, 470, '#4c5a9c', 0.6)), 0, 0, 1, 1);
      c.restore();
    }
    c.restore();
    stamp(c, `morning booth ${name}`, BOOTH.w, BOOTH.h, (q) => {
      const wood = ['#b98a68', DAY.glow, '#5a4070'];
      form(q, (p) => { p.rect(8, 40, 404, 760); p.rect(386, 96, -352, 640); }, wood[0], sh(430, 0, 300, 60, wood[1], 0.8), sh(-20, 820, 190, 520, wood[2], 0.85));
      form(q, rect(0, 14, 420, 84), wood[0], sh(0, 6, 0, 46, wood[1], 0.9), sh(0, 110, 0, 76, wood[2], 0.8));
      type(q, name, 210, 78, { size: 66, align: 'center', color: INK });
    }, 0, 0, 1);
  });
}

/** What is left of the first try: the old bills swept to a heap, the broom leaning over them, close to the lens */
const heapArt = (c) => {
  const random = chances(77, 160);
  form(c, (q) => q.ellipse(300, 520, 430, 60, 0, 0, 7), rgba(DAY.ink, 0.5));
  for (let i = 0; i < 34; i++) {
    const row = i < 15 ? 0 : i < 26 ? 1 : 2;
    const x = [-30, 70, 170][row] + random[i] * [620, 440, 250][row];
    const y = 480 - row * 96 - 60 * random[i + 40];
    const r = 54 + 26 * random[i + 80];
    const edge = Array.from({ length: 9 }, (_, n) => { const a = (n / 9) * 6.283 + random[i]; const reach = r * (0.8 + 0.34 * random[(i * 9 + n) % 160]); return [x + Math.cos(a) * reach, y + Math.sin(a) * reach * 0.8]; });
    form(c, edge, '#cdb9a6', sh(x + r, y - r, x - r * 0.2, y + r * 0.1, DAY.white, 0.95), sh(x - r, y + r, x + r * 0.1, y, '#5b5590', 0.9));
    c.strokeStyle = rgba('#5b5590', 0.5);
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(...edge[1]); c.lineTo(x, y); c.lineTo(...edge[5]); c.moveTo(x, y); c.lineTo(...edge[7]);
    c.stroke();
  }
  for (const [x, y, rot, label] of [[150, 420, -0.3, 'GOES OUT'], [430, 470, 0.24, 'COMES IN']]) placed(c, x, y, 1, rot, () => {
    form(c, rect(-120, -60, 240, 130), '#e3cfae', sh(130, -70, 0, 0, DAY.white, 0.9), sh(-140, 80, 10, 10, '#6a5a96', 0.7));
    type(c, label, 0, -4, { size: 44, align: 'center', color: INK });
    c.fillStyle = rgba(INK, 0.45);
    for (let n = 0; n < 2; n++) c.fillRect(-92, 20 + n * 20, 184 - n * 50, 6);
  });
};
const ballArt = (c) => {
  const edge = [[-54, -10], [-34, -46], [6, -56], [44, -36], [56, 4], [38, 42], [0, 54], [-40, 40]];
  form(c, edge, '#cdb9a6', sh(60, -60, -10, 10, DAY.white, 0.95), sh(-60, 60, 10, 0, '#5b5590', 0.9));
  c.strokeStyle = rgba('#5b5590', 0.5); c.lineWidth = 3;
  c.beginPath(); c.moveTo(-34, -46); c.lineTo(4, -4); c.lineTo(56, 4); c.moveTo(4, -4); c.lineTo(0, 54); c.stroke();
};
const broomArt = (c) => {
  form(c, rect(88, 0, 24, 640), '#a87850', sh(118, 0, 96, 0, DAY.white, 0.9), sh(82, 0, 102, 0, '#4a3568', 0.7));
  form(c, [[40, 632], [160, 632], [172, 690], [28, 690]], '#6d4a5c', sh(180, 640, 90, 660, DAY.peach, 0.8));
  form(c, [[26, 690], [174, 690], [206, 860], [-6, 860]], '#d2a25c', sh(210, 700, 90, 760, DAY.white, 0.85), sh(-10, 860, 80, 780, '#6a3f5c', 0.8));
  c.strokeStyle = rgba('#6a3f5c', 0.5);
  c.lineWidth = 3;
  for (let i = 0; i < 15; i++) { c.beginPath(); c.moveTo(34 + i * 9.6, 692); c.lineTo(2 + i * 14, 858); c.stroke(); }
};

/** The easel with the fresh sheet */
const EASEL = { x: 2.1, z: -0.6, w: 1.52, h: 1.78, foot: 0.66 };
const EK = HALL.k(EASEL.z);
const SHEET = { x: HALL.X(EASEL.x - EASEL.w / 2, EASEL.z), y: HALL.Y(EASEL.foot + EASEL.h, EASEL.z), w: EASEL.w * EK, u: (EASEL.w * EK) / 660 }; // u = px per unit of the sheet, 660 units wide
const LINE_Y = 716; // the line under the last words, in units of the sheet
const easelArt = (c) => { // units of the sheet, with 90 units margin around it
  c.translate(90, 90);
  for (const [x0, x1] of [[70, -40], [590, 700]]) form(c, [[x0, -50], [x0 + 26, -50], [x1 + 30, 1070], [x1, 1070]], '#8a6070', sh(x1 + 40, 0, x1 + 6, 0, DAY.glow, 0.8));
  form(c, rect(-30, 772, 720, 34), '#8a6070', sh(0, 764, 0, 790, DAY.glow, 0.85));
  form(c, rect(0, 0, 660, 772), '#ecd9ba', orb(480, 180, 620, DAY.white, 0.9), sh(-40, 800, 240, 520, '#a592b8', 0.8));
  form(c, rect(240, -26, 180, 40), TONE.steel[0], sh(0, -30, 0, 4, TONE.steel[1], 0.9));
  type(c, 'AMOUNT', 48, 96, { size: 50, font: 'sans', weight: 700, sp: 9, color: INK });
};

const walkers = [[1.42, 1.02, 0], [-0.06, 0.02, 0.12], [-1.54, -0.98, 0.24]]; // booth, place beside the easel, delay: each comes straight out, so nobody stands under another name
/** Zoom of the camera onto the sheet */
const nearness = (t, s) => s2(lin(s.w('and this time') - 0.4, s.w('I left') + 0.45, t));
const camera = (t, s) => {
  const near = nearness(t, s);
  const late = lin(s.w('I left') + 1, s.b, t);
  return { size: mix(1.0 + 0.05 * lin(s.a, s.w('and this time'), t), 1.5 + 0.05 * late, near), at: [1420, 470], to: [mix(1420, 1118, near), mix(470, 500, near)], rot: mix(0, -0.012, near) };
};
/** The chalk line that leaves the sheet and runs over the edge of the picture: it comes in at the top of the next one, at the same x */
const LINE_X = 1392;
export function hallShot(ctx, t, s) {
  const cam = camera(t, s);
  view(ctx, cam, (c) => {
    c.drawImage(hallArt(), -200, -100);
    beams(c, t);
    const fresh = s.w('fresh') - 0.75;
    THREE.forEach((who, i) => {
      const [from, to, late] = walkers[i];
      const open = q4(lin(fresh + late, fresh + late + 0.55, t));
      const u = lin(fresh + late + 0.3, fresh + late + 2.1, t);
      const x = HALL.X(from, 3.4);
      const tall = 2.45 * HALL.k(3.4);
      const go = s2(u);
      const Z = mix(3.3, 0.15 - 0.1 * i, go);
      const X = mix(from, to, s2(lin(0.12, 1, u)));
      const k = HALL.k(Z);
      const [fx, fy] = HALL.pt(X, 0, Z);
      walkers[i].place = { fx, fy, k, u, Z };
      freshBooth(c, x, HALL.Y(0, 3.4), tall, ['CLAUDE', 'ASTRA', 'GEMINI'][i], open, t, u <= 0 ? (q) => ai(q, 210, 742, 560, who, { t: t + i, l: 0.2, r: 0.4 }) : null);
    });
    // you come in from the right with the pen
    const arrive = lin(s.a - 0.95, s.w('in fresh') + 0.2, t);
    const way = arrive < 0.8 ? arrive * 1.12 : 0.896 + 0.104 * Math.sin(((arrive - 0.8) / 0.2) * Math.PI / 2);
    const you = { X: mix(5.3, 3.45, way), Z: -0.75 };
    const yk = HALL.k(you.Z);
    const tall = 1.75 * yk;
    const [yx, yy] = HALL.pt(you.X, 0, you.Z);
    const order = [2, 1, 0]; // the last one stands furthest back
    const toss = s.w('to them', 0) - 0.12;
    for (const i of order) {
      const { fx, fy, k, u } = walkers[i].place;
      if (u <= 0) continue;
      const h = 1.74 * k;
      const catches = i === 0 ? s2(lin(toss + 0.1, toss + 0.42, t)) : 0;
      castShadow(c, HALL, (fx - 960) / k, walkers[i].place.Z, { h: 1.7, light: [(fx - 960) / k + 2.2, 3.6, 7], col: DAY.ink, a: 0.75 * s2(lin(0, 0.28, u)) });
      ai(c, fx, fy, h, THREE[i], {
        t: t + i * 1.7, ph: u * 2.6 + i * 0.3, amp: u < 1 ? 1 - s2(lin(0.86, 1, u)) : 0, turn: 0.75 * lin(0.6, 1, u), nod: 0.15, l: 0.3, r: 0.95,
        tilt: 0.1 * Math.sin(t * 1.2 + i * 2) * lin(0.9, 1, u), arms: i === 0 ? 'hold' : 'down', raise: 0.1 + 0.75 * catches,
        thing: catches > 0.92 ? (q) => ballpoint(q, -60, -90, 210, 0.9) : null,
      });
    }
    // the easel
    form(c, onFloor(HALL, [[EASEL.x - 0.9, EASEL.z], [EASEL.x + 0.85, EASEL.z], [EASEL.x - 0.4, EASEL.z - 3], [EASEL.x - 2.5, EASEL.z - 3]]), rgba(DAY.ink, 0.42));
    view(c, { size: SHEET.u, at: [0, 0], to: [SHEET.x, SHEET.y] }, (q) => {
      stamp(q, 'morning easel', 840, 1200, easelArt, -90, -90, 1, 2);
      // the field for the amount stays empty
      const ask = s.w('amount');
      const calls = 0.5 + 0.5 * s2(lin(ask - 0.2, ask + 0.2, t));
      q.save();
      q.strokeStyle = rgba('#c0743a', 0.6 + 0.4 * calls);
      q.lineWidth = 8;
      q.setLineDash([30, 20]);
      q.lineDashOffset = -t * 22;
      form(q, rect(46, 132, 568, 208), rgba('#fff6e2', 0.9 * calls));
      q.strokeRect(46, 132, 568, 208);
      q.restore();
      type(q, '$', 78, 296, { size: 170, color: INK });
      const told = [spoken(s.T, 'what the money', undefined, s.r('2.02')), spoken(s.T, 'has to do', undefined, s.r('2.02'))];
      words(q, t, told[0].map((word) => ({ ...word, w: word.w.replace('.', '') })), 48, 496, { size: 86, color: INK });
      words(q, t, told[1].map((word) => ({ ...word, w: word.w.replace('.', '') })), 48, 630, { size: 86, color: INK });
    });
    // you, and the pen on its way over the sheet
    const out = s2(lin(toss - 0.75, toss - 0.3, t)) * (1 - s2(lin(toss + 0.35, toss + 0.95, t)));
    castShadow(c, HALL, you.X, you.Z, { h: 1.75, light: [you.X + 2.6, 3.4, 6.4], col: DAY.ink, a: 0.75, step: arrive * 20 });
    personS(c, yx, yy, tall, { t, flip: true, ph: ((5.3 - you.X) * yk) / (0.6 * tall), amp: 1 - s2(lin(0.86, 1, arrive)), arms: 'carry', hold: s2(lin(toss - 0.8, toss - 0.35, t)), low: -0.85 * out, nod: 0.12, l: 0.95, r: 0.5 });
    const hand = [yx - 0.33 * tall, yy - 0.72 * tall];
    const goal = [walkers[0].place.fx + 0.17 * 1.74 * walkers[0].place.k, walkers[0].place.fy - 0.66 * 1.74 * walkers[0].place.k];
    const fly = lin(toss, toss + 0.42, t);
    if (out > 0.4 && fly < 1) placed(c, mix(hand[0], goal[0], fly), mix(hand[1], goal[1], fly) - 330 * 4 * fly * (1 - fly) * 0.5, 1, 0, (q) => ballpoint(q, -38 * Math.cos(0.9 - 6.28 * fly), -38 * Math.sin(0.9 - 6.28 * fly), 76, 0.9 - 6.28 * fly));
    // in front of everything: the first try, swept up
    view(c, { size: 1.12, at: [0, 0], to: [-70 - 26 * lin(s.a, s.b, t) * 4, 520] }, (q) => {
      stamp(q, 'old bills', 760, 620, (p) => { p.translate(60, 20); heapArt(p); }, -60, -20, 1, 1.5);
      const tips = t - s.a - 0.1; // just let go: it tips over onto the heap and rocks to rest, and a ball of paper rolls off
      const lean = tips < 0.6 ? mix(-0.3, 0.34, lin(0, 0.6, tips) ** 2) : 0.34 - 0.1 * Math.exp(-3.4 * (tips - 0.6)) * Math.abs(Math.sin(7.5 * (tips - 0.6)));
      placed(q, 250, 60, 1, lean + 0.01 * Math.sin(t), (p) => stamp(p, 'broom', 260, 880, (r) => { r.translate(20, 0); broomArt(r); }, -120, -420, 1, 1.5));
      const rolls = lin(s.a + 0.66, s.a + 2.1, t);
      const far = 1 - (1 - rolls) ** 2;
      if (rolls > 0) {
        const [bx, by] = [mix(470, 960, far), 100 + 330 * Math.min(1, rolls * 3.4) ** 2 - 60 * Math.max(0, Math.sin(Math.PI * lin(0.3, 0.56, rolls)))];
        form(q, (p) => p.ellipse(bx - 20, 484, 66, 13, 0, 0, 7), rgba(DAY.ink, 0.5));
        placed(q, bx, by, 1, 7 * far, (p) => stamp(p, 'loose ball', 130, 130, (r) => { r.translate(65, 65); ballArt(r); }, -65, -65, 1, 1.5));
      }
    });
  });
  // the line under the words leaves the sheet
  const draws = lin(s.we('to do') - 0.25, s.we('to do') + 0.5, t);
  if (draws > 0) {
    const on = (ux, uy) => { const [x, y] = [SHEET.x + ux * SHEET.u, SHEET.y + uy * SHEET.u]; const [dx, dy] = [(x - cam.at[0]) * cam.size, (y - cam.at[1]) * cam.size]; return [cam.to[0] + dx * Math.cos(cam.rot) - dy * Math.sin(cam.rot), cam.to[1] + dx * Math.sin(cam.rot) + dy * Math.cos(cam.rot)]; };
    const [a, b] = [on(48, LINE_Y), on(560, LINE_Y)];
    const curve = Array.from({ length: 16 }, (_, i) => { const u = i / 15; return [mix(b[0], LINE_X, 1 - (1 - u) ** 2), mix(b[1], 1100, u ** 1.6)]; });
    chalk(ctx, [a, ...curve], { share: s2(draws), wide: 9, color: '#c8743c', a: 1 });
  }
}

// ── 2.03, 2.04 · the flat in chalk ──
const PLAN = { x0: -3.1, x1: 3.1, z0: -0.95, z1: 2.45 };
const DOOR = { x0: 0.5, x1: 3.3, z: 9.5, h: 3.3 };
const floorCam = (t, s) => {
  const leave = s.r('2.04');
  const [k, tilt, px, py, x, z] = glide(t, [[s.a - 0.5, [186, 0.7, 960, 500, 0, 0.75]], [leave - 0.3, [198, 0.62, 960, 500, 0.05, 0.75]], [leave + 0.6, [160, 0.17, 985, 700, 0.6, 1.6]], [s.b + 0.6, [186, 0.14, 985, 720, 0.9, 2.6]]]);
  return orbitStage({ at: [x, z], px: [px, py], k, tilt, f: 3000 });
};
export const doorOutline = (t, s) => {
  const S = floorCam(t, s);
  return [S.pt(DOOR.x0, DOOR.h, DOOR.z), S.pt(DOOR.x1, DOOR.h, DOOR.z), S.pt(DOOR.x1, 0, DOOR.z), S.pt(DOOR.x0, 0, DOOR.z)];
};
/** The things a decent life needs, as chalk lines in metres. Each belongs to a moment 0..1 of the drawing. */
const { x0, x1, z0, z1 } = PLAN;
const oval = (cx, cz, rx, rz) => Array.from({ length: 25 }, (_, i) => [cx + rx * Math.cos((i / 24) * 6.283), cz + rz * Math.sin((i / 24) * 6.283)]);
const box = (x, z, w, d) => [[x, z], [x + w, z], [x + w, z + d], [x, z + d], [x, z]];
const THINGS = [
  [box(-2.9, 0.9, 1.9, 1.35), box(-2.8, 1.57, 0.42, 0.56), box(-2.8, 0.97, 0.42, 0.56), [[-1.7, 0.9], [-1.85, 1.55], [-1.7, 2.25]]], // bed
  [oval(-1.9, -0.1, 0.56, 0.42), oval(-2.75, -0.1, 0.2, 0.2), oval(-1.05, -0.1, 0.2, 0.2)], // table, two stools
  [box(1.35, 1.4, 1.55, 0.85), oval(2.12, 1.82, 0.62, 0.3), oval(1.6, 1.82, 0.06, 0.05)], // bathtub
];
export function chalkShot(ctx, t, s) {
  const S = floorCam(t, s);
  const horizon = S.Y(0, DOOR.z);
  form(ctx, rect(-20, -20, W + 40, H + 40), DAY.shade, sh(0, Math.max(-200, horizon), 0, 900, DAY.dove, 0.75), sh(0, 1160, 0, 720, DAY.deep, 0.9));
  // boards of the gym floor
  ctx.save();
  ctx.strokeStyle = rgba(DAY.ink, 0.26);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = -13; x <= 15; x += 0.5) { ctx.moveTo(...S.pt(x, 0, DOOR.z)); ctx.lineTo(...S.pt(x, 0, 0.4 - S.d)); }
  ctx.stroke();
  ctx.restore();
  // window light runs over the floor
  const drift = 0.05 * (t - s.a);
  for (let i = -3; i < 5; i++) for (const [u0, u1] of [[0, 0.62], [0.72, 1.34], [1.44, 2.06]]) for (const [near, far] of [[-4.6, -2.8], [-2.55, -0.75], [-0.5, 1.3], [1.55, 3.35], [3.6, 5.4]]) {
    const at = (u, z) => [i * 3.1 + u - LEAN * 1.3 * z + drift, z];
    const patch = onFloor(S, [at(u0, far), at(u1, far), at(u1, near), at(u0, near)]);
    if (patch[1][0] < -10 || patch[3][0] > W + 10) continue;
    form(ctx, patch, rgba(DAY.peach, 0.5), sh(patch[0][0], patch[0][1] - 10, patch[3][0], patch[3][1], DAY.glow, 0.55));
  }
  halo(ctx, 960, 480, 900, DAY.peach, 0.22, { flat: 0.6 });
  // the wall with the open door, seen when the camera looks up
  if (horizon > -10) {
    const top = -20;
    form(ctx, rect(-20, top, W + 40, horizon - top), DAY.shade, sh(0, horizon + 10, 0, horizon - 420, DAY.rose, 0.55), sh(-40, 0, 700, 0, DAY.deep, 0.8), sh(W + 40, 0, W - 300, 0, DAY.deep, 0.7));
    for (const x of [-9.4, -6.4, -3.4, 4.6, 7.6]) {
      const [wx, wy] = S.pt(x, 7.4, DOOR.z);
      const k = S.k(DOOR.z);
      skyGlass(ctx, wx, wy, 2.2 * k, 4.6 * k);
    }
    const [a, , c] = doorOutline(t, s);
    const shines = s2(lin(-10, 220, horizon)); // its light comes over the floor as the camera looks up
    form(ctx, rect(a[0], a[1], c[0] - a[0], c[1] - a[1]), DAY.glow, sh(0, a[1], 0, c[1], '#c3d0f0', 0.8));
    halo(ctx, (a[0] + c[0]) / 2, c[1] - 40, 560, DAY.glow, 0.75 * shines);
    for (const side of [-1, 1]) { // the two wings stand open
      const x = side < 0 ? DOOR.x0 : DOOR.x1;
      const wing = [S.pt(x, DOOR.h, DOOR.z), S.pt(x + side * 0.5, DOOR.h, DOOR.z - 1.5), S.pt(x + side * 0.5, 0, DOOR.z - 1.5), S.pt(x, 0, DOOR.z)];
      form(ctx, wing, '#7a5c86', sh(wing[0][0], 0, wing[1][0], 0, DAY.glow, 0.8));
    }
    const [wx, wy] = S.pt(DOOR.x0 - 0.7, 1.15, DOOR.z);
    words(ctx, t, spoken(s.T, 'to last', undefined, s.r('2.04')).map((word) => ({ ...word, w: word.w.replace('.', '') })), wx, wy - 66, { size: 176, align: 'right', color: '#fff3dc' });
    form(ctx, onFloor(S, [[DOOR.x0, DOOR.z], [DOOR.x1, DOOR.z], [DOOR.x1 + 0.9, DOOR.z - 6], [DOOR.x0 - 2.2, DOOR.z - 6]]), rgba(DAY.glow, 0.5 * shines), sh(0, horizon, 0, horizon + 190, DAY.white, 0.7 * shines));
  }
  // the line comes in and draws the walls, then the things in them
  const wide = 9 * (S.k(0) / 200);
  const line = (points, share, thick = wide, seed = 1) => chalk(ctx, onFloor(S, points), { share, wide: thick, seed });
  const enter = lin(s.a - 0.2, s.w('thirty') + 0.1, t);
  const entry = 0.04 * enter;
  const topX = (LINE_X - 960) / S.k(4.2) + S.x;
  if (t < s.r('2.04')) line([[topX, 5.2], [x1, z1]], s2(lin(0, 0.4, enter)), wide, 2);
  const start = s.a + 0.25;
  const wall = s2(lin(start, s.w('enough') + 0.15, t));
  line([[x1, z1], [0.45, z1], [x0, z1], [x0, z0], [-0.55, z0]], wall + entry * 0, wide * 1.1, 3);
  line([[0.4, z0], [x1, z0], [x1, z1]], s2(lin(s.w('enough') - 0.2, s.w('enough') + 0.3, t)), wide * 1.1, 4);
  line([[0.45, z1], [0.45, 1.1]], s2(lin(s.w('enough') - 0.1, s.w('enough') + 0.3, t)), wide, 5);
  line([[1.05, 1.1], [x1, 1.1]], s2(lin(s.w('enough'), s.w('enough') + 0.4, t)), wide, 6);
  const live = s.w('to live');
  THINGS.forEach((strokes, i) => strokes.forEach((points, n) => line(points, s2(lin(live + i * 0.34 + n * 0.09, live + 0.42 + i * 0.34 + n * 0.09, t)), wide * 0.72, 7 + i * 4 + n)));
  // the front door and the way it swings
  const door = s2(lin(s.w('life') - 0.1, s.w('life') + 0.35, t));
  line([[-0.55, z0], [-0.55, z0 + 0.95]], door, wide, 21);
  line(Array.from({ length: 13 }, (_, i) => [-0.55 + 0.95 * Math.sin((i / 12) * 1.571), z0 + 0.95 * Math.cos((i / 12) * 1.571)]), door, wide * 0.5, 22);
  // what the money has to do
  const say = (text, x, z, size, word, a = 1) => floorWords(ctx, S, text, x, z, size, { color: '#fff8ea', share: s2(lin(word - 0.12, word + 0.32, t)), a });
  say('BY 2030', -3.15, 2.72, 0.95, s.w('twenty'));
  say('ENOUGH', -3.3, -2.2, 0.86, s.w('enough'));
  say('FOR EVERYONE', -0.78, -2.2, 0.86, s.w('for everyone'));
  say('WITH DIGNITY', 0.5, -0.42, 0.5, s.w('with dignity') + 0.1);
  // you stand upright in it
  const leave = s.r('2.04');
  const up = s2(lin(s.w('dignity') - 0.5, s.w('dignity') + 0.3, t));
  const k = S.k(0.1);
  const [x, y] = S.pt(-0.42, 0, 0.1);
  castShadow(ctx, S, -0.42, 0.1, { light: [1.6, 4.2, 5.5], col: DAY.ink, a: 0.8 });
  personF(ctx, x, y, 1.75 * k * (0.985 + 0.015 * up), { t, turn: mix(-0.5, 0, up) + 0.5 * s2(lin(leave - 0.2, leave + 0.5, t)), nod: mix(-0.55, 0.3, up), l: 0.55, r: 0.95 });
  // and it goes on, out of the door
  const on = lin(leave - 0.15, leave + 0.95, t);
  if (on > 0) {
    line([[x1, z1], [2.95, 3.6], [2.4, 5.4], [1.98, 7.6], [1.9, DOOR.z]], s2(on), wide * 1.2, 31);
  }
}
