// 3.01 to 3.04: a music box as large as a hall, whose pins lift one arm, always the same way. Then the same arm at a line of cars: one spot, all day, every day. A hand moves the car, and it welds thin air.
import { art, at, clamp, even, form, H, halo, lin, mix, osc, P, personS, q4, ring, s2, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { glideTo, handShade, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { backdrop, drum, FRAME, pool, sparks, STEEL, TAR, veil, weldArm } from './s3.mjs';
import { crept } from './s2.mjs';
import { capsule, CAST, handT, label, matter, other, oval, palmOf, part, plank } from './signs.mjs';

const ULTRA = [[0, '#060922'], [0.3, '#101a5e'], [0.62, '#2a3fae'], [0.85, '#7d88d8'], [1, '#f2dcc0']];
const seen = (view, [x, y]) => [W / 2 + (x - view.x) * view.s, H / 2 + (y - view.y) * view.s];

// ── 3.01, 3.02: the music box ──
const HALL = { a: [-40, 500, 120], b: [1030, 440, 356], open: 0.3 };
const SKYLIGHT = [560, -520];
const turned = (t) => 1.15 * (t - 272);
const [RIDE, STEP] = [0.2, 0.42]; // where the finger of the arm rides on the drum, how far a pin takes it along (radians)
/** When the golden pins lift the arm: once to show it, then three times in a row */
const lifts = (s) => [s.w('one') + 0.18, s.r('3.02') + 0.02, s.r('3.02') + 0.4, s.r('3.02') + 0.78];
const markOf = (when, u) => ({ u, phi: RIDE + STEP - turned(when), tall: 1, glow: 0 });
/** How high the arm is, 0..1: a pin takes it up slowly, then it falls off and shakes */
const liftAt = (t, s) => lifts(s).reduce((high, when) => {
  const up = s2(lin(when - STEP / 1.15, when, t));
  return Math.max(high, t < when ? up : 1 - s2(lin(when, when + 0.13, t)) + 0.09 * ring(t - when - 0.13, 6, 9));
}, 0);
const boxView = (t, s) => glideTo({ s: 1.75, x: 800, y: 470 }, { s: 1.12, x: 1080, y: 500 }, s2(lin(s.a - 0.3, s.w('did') + 0.3, t)) * 0.93 + 0.07 * lin(s.a, s.a + 6, t));
/** The arm as numbers for weldArm(), on the screen */
function liftedArm(t, s) {
  const view = boxView(t, s);
  const high = liftAt(t, s);
  return { base: seen(view, [1650, 930]), tip: seen(view, [mix(916, 908, high), mix(374, 226, high)]), k: 1.16 * view.s, way: Math.PI - 0.12 + 0.34 * high, tall: 250 };
}
const girders = (c) => {
  const dark = matter('#111a56', '#3c55c4', '#060a2c', '#a9b8ff');
  for (let x = -160; x < 2200; x += 330) {
    part(c, plank(x, -300, 34, 860), dark, SKYLIGHT, { edge: 0.12 });
    for (let k = 0; k < 6; k++) form(c, [[x + 34, -260 + k * 130], [x + 330, -190 + k * 130], [x + 330, -182 + k * 130], [x + 34, -252 + k * 130]], '#0c1348');
  }
  for (const y of [-40, 250]) part(c, plank(-300, y, 2600, 22), dark, SKYLIGHT, { edge: 0.2 });
};
export function musicBox(ctx, t, s, { arm = true } = {}) {
  const view = boxView(t, s);
  through(ctx, view, (c) => {
    backdrop(c, 'box hall', (x, y) => 0.12 + 0.82 * pool(620, -140, 880, 0.9)(x, y) + 0.1 * pool(1500, 250, 500)(x, y), ULTRA, { over: 500 });
    c.drawImage(art('box girders', W + 1000, 1060, (q) => { q.translate(500, 300); girders(q); }), -500, -300);
    // shafts of light from the skylight
    c.save();
    c.globalAlpha *= 0.13;
    for (const [x, w] of [[180, 190], [560, 260], [1000, 150]]) form(c, [[x, -500], [x + w, -500], [x + w + 330 + osc(t, 14, x), 900], [x + 120 + osc(t, 14, x), 900]], '#ffe7bd');
    c.restore();
    // the floor of the hall, and what lies on it
    form(c, [[-500, 640], [2500, 640], [2500, 1700], [-500, 1700]], '#141d63', sh(960, 1240, 960, 700, '#070a28', 0.95), sh(300, 700, 1300, 1000, '#4257bf', 0.55));
    form(c, even([[-60, 700], [500, 720], [1330, 850], [1420, 930], [900, 980], [100, 860]], 80), null, sh(900, 960, 420, 700, '#05071f', 0.9));
    const say = lifts(s).slice(1);
    ['AGAIN', 'AGAIN', 'AGAIN'].forEach((word, i) => { // painted on the wall behind the arm
      const come = at(t, say[i] - 0.1, 0.16, s2);
      if (come > 0) type(c, word, 1392 - 10 * (1 - come), 186 + i * 142, { size: 148, color: i === 2 ? P.g1 : '#e6e2f4', a: come });
    });
    // two trestles carry it, the far one first
    part(c, [[-90, 520], [-20, 520], [10, 700], [-120, 700]], TAR, SKYLIGHT, { edge: 0.1 });
    const marks = lifts(s).map((when) => ({ ...markOf(when, 0.985), glow: s2(lin(when - 0.5, when - 0.2, t)) * (1 - s2(lin(when, when + 0.3, t))) }));
    drum(c, { ...HALL, turn: turned(t), marks, lamp: SKYLIGHT, bands: 9 });
    part(c, [[968, 470], [1092, 470], [1210, 930], [1130, 930], [1030, 600], [930, 930], [850, 930]], TAR, SKYLIGHT, { edge: 0.05 });
    part(c, oval([1030, 440], 44, 74), STEEL, SKYLIGHT, { edge: 0.08 });
    part(c, plank(820, 916, 430, 34, 4), TAR, SKYLIGHT, { edge: 0.2 });
    // you, next to it
    form(c, [[430, 962], [452, 960], [610, 1010], [560, 1016]], null, sh(440, 960, 610, 1012, '#05071f', 0.85));
    personS(c, 440, 966, 104, { ...CAST.you, t, nod: 0.9, turn: 0.7, l: 1, r: 0.5 });
  });
  if (arm) weldArm(ctx, liftedArm(t, s).base, liftedArm(t, s).tip, liftedArm(t, s).k, { ...liftedArm(t, s), lamp: seen(view, SKYLIGHT) });
}

/** 2.21 to 3.01: the number in his counter rolls on. What it stands on is the drum of the music box */
const COUNTER = crept(0.025, [782, 733, 48, 1]);
export const numberToDrum = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const window = (r) => plank(-r, -0.875 * r, 2 * r, 1.75 * r, 4);
    flight(ctx, u, before, after, {
      a: COUNTER(t, s).slice(0, 3), b: [600, 520, 300], m: [860, 540, 470], edge: window,
      carrier(c, [x, y, r], v) {
        const [come, gone] = [s2(lin(0.04, 0.3, v)), s2(lin(0.45, 0.56, v))]; // gone before the pins of both drums can be seen one over the other
        if (v <= 0.01 || gone >= 1) return;
        c.save();
        c.beginPath();
        c.rect(x - r, y - 0.875 * r, 2 * r, 1.75 * r);
        c.clip();
        c.globalAlpha *= 1 - gone;
        c.save();
        c.globalAlpha *= come; // the counter shows what it is made of: a drum with pins
        drum(c, { a: [x - 2.2 * r, y, 1.5 * r], b: [x + 2.2 * r, y, 1.5 * r], open: 0, turn: turned(t), lamp: [x - r, y - 6 * r], hub: false, bands: 5 });
        c.restore();
        const roll = 2.1 * r * s2(lin(0.2, 0.5, v));
        label(c, '1', x + 0.7 * r * come * 0, y + 0.61 * r - roll, { size: 1.92 * r, align: 'center', color: '#8ff0ff' });
        c.restore();
      },
    });
  },
});

// ── 3.03, 3.04: one spot on every car ──
const LINE = 690; // where the cars stand
const STOP = 700;
const SPOT = [545, -122]; // on the car
const PITCH = 1420;
const SUN = [380, -500];
const BARE = matter('#7787d2', '#ffefd2', '#262d7c', '#ffffff');
const arch = (x, r) => Array.from({ length: 13 }, (_, i) => [x + r * Math.cos((i / 12) * Math.PI), -44 - r * Math.sin((i / 12) * Math.PI)]);
const SHELL_OF_CAR = [...even([[-545, -60, 1], [-556, -150], [-520, -214], [-420, -232], [-300, -334], [-150, -382], [40, -384], [150, -352], [300, -246], [440, -222], [528, -186], [552, -122], [546, -60, 1], [0, -60]], 200, 0.42).filter(([, y]) => y < -61),
  [546, -60], [524, -44], ...arch(372, 86), [270, -40], [-250, -40], ...arch(-350, 86), [-460, -44], [-545, -60]];
/** The bare shell of a car from the side, nothing on it but metal. x = its middle, y = where it stands */
function car(ctx, x, y, lamp) {
  ctx.save();
  ctx.translate(x, y);
  const near = [lamp[0] - x, lamp[1] - y];
  part(ctx, plank(-470, -34, 960, 16, 4), TAR, near, { edge: 0.2 });
  for (const px of [-380, -120, 160, 400]) part(ctx, plank(px, -22, 46, 22), TAR, near);
  for (const px of [-350, 372]) form(ctx, oval([px, -44], 88), '#0a0f3c');
  part(ctx, SHELL_OF_CAR, BARE, near, { edge: 0.02, wrap: 0.4, dark: 0.45, deep: 260 });
  // through the windows: the other side of the shell, in shade
  for (const glass of [[[-386, -240, 1], [-282, -322], [-150, -362], [-128, -363, 1], [-128, -240, 1]], [[-96, -240, 1], [-96, -364, 1], [30, -364], [132, -336], [250, -244, 1], [240, -240, 1]]]) {
    const hole = even(glass, 80, 0.4);
    form(ctx, hole, '#141c60', sh(0, -230, 0, -300, '#0a0f3c', 0.9));
    ctx.save();
    ctx.lineWidth = 7;
    ctx.strokeStyle = BARE.dark;
    ctx.globalAlpha *= 0.8;
    ctx.beginPath();
    hole.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.lineCap = 'round';
  for (const [shift, colour, width] of [[0, BARE.dark, 4], [2.4, BARE.hot, 1.6]]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (const seam of [[[-112, -240], [-112, -60]], [[-262, -236], [-250, -150], [-262, -52]], [[258, -238], [262, -150], [250, -52]], [[290, -236], [420, -204], [532, -178]], [[-540, -160], [-300, -176], [250, -172], [460, -160]]]) {
      spline(seam, 14).forEach(([px, py], i) => (i ? ctx.lineTo(px + shift, py + shift) : ctx.moveTo(px + shift, py + shift)));
    }
    ctx.stroke();
  }
  ctx.restore();
  for (const px of [-196, 60]) part(ctx, capsule([px, -196], [px + 34, -196], 5), TAR, near, { edge: 0.2 });
  // the spot: a chalk cross, and the weld that is already there on cars that have been
  ctx.restore();
}
/** When it welds, and when the next car moves up in between */
const welds = (s) => [s.w('welds') + 0.02, s.w('car') - 0.42, s.w('all') + 0.12, s.w('every') + 0.12];
const beltAt = (t, s) => welds(s).slice(1).reduce((sum, when) => sum + q4(lin(when - 0.62, when - 0.1, t)), 0);
const dayAt = (t, s) => 1 - s2(lin(s.w('all') - 0.25, s.w('all') + 0.3, t)) * (1 - s2(lin(s.w('every') + 0.05, s.w('every') + 0.6, t)));
const HAND = 74; // the width of a hand in px of the hall
const pushed = (t, s) => HAND * s2(lin(s.w('hand’s') + 0.02, s.w('width') + 0.08, t));
const NEAR = { s: 2.5, x: 1214, y: 644 };
const lineView = (t, s) => glideTo({ s: 1.02, x: 960, y: 536 }, NEAR, s2(lin(s.r('3.04') - 0.06, s.w('hand’s') + 0.12, t)) * 0.96 + 0.04 * lin(s.r('3.03'), s.r('3.05'), t));
function weldingArm(t, s) {
  const view = lineView(t, s);
  const away = welds(s).slice(1).reduce((most, when) => Math.max(most, Math.sin(Math.PI * lin(when - 0.72, when - 0.02, t))), 0); // it draws back while the belt runs
  const air = lin(s.w('car', 1) - 0.1, s.w('car', 1) + 0.25, t) * (1 - s2(lin(s.w('welds', 1) - 0.4, s.w('welds', 1) - 0.06, t)));
  const back = Math.max(s2(away), 0.75 * s2(air));
  return { base: seen(view, [1700, 900]), tip: seen(view, [STOP + SPOT[0] + 6 + 120 * back, LINE + SPOT[1] - 6 - 90 * back]), k: 1.12 * view.s, way: Math.PI - 0.42 - 0.2 * back, tall: 230 };
}
const windows = (c, day) => {
  for (let x = -330; x < 2300; x += 372) {
    form(c, plank(x - 12, -60, 344, 424, 4), '#0a1048');
    form(c, plank(x, -48, 320, 400), day ? '#8ea4ee' : '#0d1450', sh(x, 360, x, -40, day ? '#ffe9c8' : '#253a96', day ? 0.95 : 0.6));
    if (!day) for (const [px, py] of [[60, 60], [210, 130], [130, 250]]) form(c, oval([x + px, py], 2.4), '#dfe6ff');
    for (const bar of [[x + 76, -48, 8, 400], [x + 156, -48, 8, 400], [x + 236, -48, 8, 400], [x, 82, 320, 8], [x, 212, 320, 8]]) form(c, plank(...bar), '#0a1048');
  }
};
const hallPicture = (day) => art(`car hall ${day}`, W + 800, H + 700, (c) => {
  c.translate(400, 300);
  backdrop(c, `car hall wall ${day}`, (x, y) => (day ? 0.16 + 0.62 * pool(500, 80, 1000, 0.8)(x, y) : 0.05 + 0.2 * pool(900, 700, 900, 0.8)(x, y)), [[0, '#070a28'], [0.35, '#141e6a'], [0.7, '#3a4db4'], [1, '#a9b2ea']], { over: 400 });
  windows(c, day);
  const iron = day ? matter('#1a2470', '#8b9af0', '#0a0f40', '#fff0d2') : matter('#0c1244', '#27368c', '#05082a', '#4a5cb8');
  part(c, plank(-400, 380, 2800, 26), iron, SUN, { edge: 0.2 }); // the gallery under the windows
  for (let x = -380; x < 2400; x += 62) form(c, plank(x, 330, 6, 52), iron.dark);
  part(c, plank(-400, 326, 2800, 8), iron, SUN, { edge: 0.2 });
  for (let x = -300; x < 2300; x += 372) part(c, plank(x, -300, 26, 990), iron, SUN, { edge: 0.12 });
  form(c, [[-400, 650], [2400, 650], [2400, 1400], [-400, 1400]], day ? '#2a3692' : '#0b1040', sh(900, 1200, 900, 720, '#070a28', 0.95), day && sh(500, 660, 1200, 900, '#8f9ae6', 0.55));
  if (day) for (let x = -260; x < 2000; x += 372) form(c, [[x + 300, 800], [x + 600, 800], [x + 960, 1300], [x + 580, 1300]], null, sh(x + 400, 760, x + 760, 1240, '#ffe7c4', 0.5));
});
/** What the arms behind do, small and far away */
function farArms(c, t, night) {
  for (const [x, k, shift] of [[250, 0.5, 0.3], [800, 0.46, 1.1], [1800, 0.5, 0.75]]) {
    const beat = ((t + shift) % 1.45) / 1.45;
    const back = Math.sin(Math.PI * lin(0.45, 1, beat));
    const tip = [x - 190 + 40 * back, 548 - 60 * back];
    weldArm(c, [x, 672], tip, k, { way: Math.PI - 0.6, lamp: SUN, who: matter('#2f3f9c', '#a9b2f0', '#141c62', '#fff0d2') });
    if (beat < 0.45) halo(c, ...tip, 70 + 60 * night, '#ffd88a', 0.8 * Math.sin(Math.PI * lin(0, 0.45, beat)));
  }
}
const FARMER = palmOf('#8f5f47', '#ffcf9c', '#4a2d3a', matter('#3d6a7e', '#c9e8e8', '#173048', '#f4fff8'));
export function carLine(ctx, t, s, { arm = true } = {}) {
  const view = lineView(t, s);
  const day = dayAt(t, s);
  const times = [...welds(s), s.w('welds', 1)];
  const gone = pushed(t, s);
  through(ctx, view, (c) => {
    c.drawImage(hallPicture(true), -400, -300);
    if (day < 1) {
      c.save();
      c.globalAlpha *= 1 - day;
      c.drawImage(hallPicture(false), -400, -300);
      c.restore();
    }
    farArms(c, t, 1 - day);
    veil(c, FRAME, '#0a1048', 0.16 + 0.2 * (1 - day));
    // the belt and the cars on it
    const belt = beltAt(t, s);
    for (let i = -1; i < 5; i++) {
      const x = STOP + (belt - i) * PITCH - gone;
      if (x > -700 && x < 2700) car(c, x, LINE, SUN);
    }
    part(c, plank(-400, LINE - 2, 2800, 14), TAR, SUN, { edge: 0.3 });
    form(c, plank(-400, LINE + 12, 2800, 118), '#232d82', sh(300, LINE, 1500, LINE + 150, '#6f7fdc', 0.6), sh(960, LINE + 150, 960, LINE + 40, '#0b1048', 0.8));
    for (let i = -4; i < 24; i++) form(c, oval([((i * 118 + belt * PITCH - gone) % 2832) - 300, LINE + 116], 9), '#0a0f3c');
    form(c, plank(-400, LINE + 130, 2800, 14), '#080c34');
    veil(c, FRAME, '#060926', 0.5 * (1 - day));
    // what it is about: the place it always welds, and how far the car is away from it now
    const show = at(t, s.w('width') - 0.12, 0.3, s2);
    if (show > 0) {
      const [x1, x0] = [STOP + SPOT[0], STOP + SPOT[0] - gone];
      const y = LINE + 34;
      c.save();
      c.globalAlpha *= show;
      c.strokeStyle = P.g1;
      c.lineWidth = 2.2;
      c.beginPath();
      for (const x of [x0, x1]) { c.moveTo(x, LINE + SPOT[1] + 16); c.lineTo(x, y + 9); }
      c.moveTo(x0, y);
      c.lineTo(x1, y);
      for (const [x, way] of [[x0, 1], [x1, -1]]) { c.moveTo(x + way * 9, y - 6); c.lineTo(x, y); c.lineTo(x + way * 9, y + 6); }
      c.stroke();
      c.restore();
      type(c, 'A HAND’S WIDTH', x1, LINE + 82, { size: 37, align: 'right', color: P.g1, a: show });
    }
  });
  const push = s2(lin(s.w('Move') - 0.05, s.w('hand’s') - 0.02, t));
  if (push > 0) {
    const rest = s2(lin(s.w('welds', 1) + 0.2, s.r('3.05') - 0.2, t));
    const [x, y] = [mix(760, 510, push) - gone * view.s - 30 * rest, mix(1420, 676, push) + 260 * rest];
    handShade(ctx, x + 26, y + 40, 1.92, { pose: 'flat', angle: -1.62, arm: 700, armR: [33, 58], alpha: 0.4 });
    handT(ctx, x, y, 1.92, { who: FARMER, pose: 'flat', angle: -1.62, lamp: [500, -600], arm: 700, armR: [33, 58] });
  }
  const torch = weldingArm(t, s);
  const hot = times.reduce((most, when) => Math.max(most, lin(when, when + 0.08, t) * (1 - lin(when + 0.6, when + 1, t))), 0);
  if (arm) weldArm(ctx, torch.base, torch.tip, torch.k, { ...torch, lamp: seen(view, SUN), hot });
  times.forEach((when, i) => {
    const last = i === times.length - 1;
    sparks(ctx, ...torch.tip, t, when, { long: last ? 0.72 : 0.42, power: (last ? 340 : 230) * (last ? 1 : view.s), floor: seen(view, [0, LINE])[1], seed: i + 1, way: last ? 1.9 : -1.9, wide: last ? 3.6 : 3, count: last ? 110 : 70 });
  });
  // something large and dark right in front of us
  if (view.s < 1.6) through(ctx, { x: 960 + (view.x - 960) * 2.4, y: view.y, s: view.s }, (c) => c.drawImage(art('dark arm in front', 520, 1300, (q) => {
    weldArm(q, [140, 1250], [420, 210], 1.5, { way: 0.5, bend: -1, who: matter('#0a0f3a', '#1d2a7c', '#05071f', '#5f72d8'), lamp: [900, -300] });
  }), -330, 40));
}
/** 3.02 to 3.03: the look sinks through the floor of one hall into the next one. The arm stays where it is and goes on */
const armGoesOn = (next) => ({
  k: 'fn', lead: 0.42, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const v = s2(u);
    const slab = 110;
    for (const [draw, y] of [[musicBox, -(H + slab) * v], [carLine, (H + slab) * (1 - v)]]) {
      ctx.save();
      ctx.translate(0, y);
      ctx.beginPath();
      ctx.rect(-W, 0, 3 * W, H);
      ctx.clip();
      draw(ctx, t, draw === musicBox ? s : next.s, { arm: false });
      ctx.restore();
    }
    // the ceiling between the two halls, sawn through
    const y = H - (H + slab) * v;
    part(ctx, plank(-20, y, W + 40, slab), TAR, [600, -900], { edge: 0.06 });
    form(ctx, plank(-20, y + 34, W + 40, 42), TAR.dark);
    for (let x = 40; x < W; x += 120) part(ctx, [[x, y + 34], [x + 16, y + 34], [x + 76, y + 76], [x + 60, y + 76]], TAR, [600, -900], { edge: 0.1 });
    const [old, now] = [liftedArm(t, s), weldingArm(t, next.s)];
    const between = (a, b) => (Array.isArray(a) ? a.map((value, i) => mix(value, b[i], v)) : mix(a, b, v));
    weldArm(ctx, between(old.base, now.base), between(old.tip, now.tip), between(old.k, now.k), { way: between(old.way, now.way), tall: between(old.tall, now.tall), lamp: between(seen(boxView(t, s), SKYLIGHT), seen(lineView(t, next.s), SUN)) });
  },
});

export const factory = (onwards) => [
  { id: '3.01', draw: musicBox, out: armGoesOn, fast: (s) => lifts(s).map((when) => [when, when + 0.16]) },
  { id: '3.03', draw: carLine, out: onwards, fast: (s) => welds(s).slice(1).map((when) => [when - 0.62, when - 0.1]) },
];
