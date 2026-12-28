// A.05 to A.07: the drawing table from above. A hand draws you, colours you in, and then the lamp comes over: SKETCH, SHAPE, LIGHT. Now you are real enough to step out of the sheet,
// and the next sheet beside you says where the list is.
import {
  art, blob, canvas, circlePts, clamp, flatLook, form, H, halo, kf, lin, limb, memo, mix, mixHex, osc, personF, plate, prng, q4, rgba, s2, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { GOLD, WHO } from './look.mjs';
import { box, dusk, graded, inside, sheet, tube, way } from './s2c_parts.mjs';

// ── the table, in px of the picture. The camera moves over it ──
const PAPER = { x: 180, y: 70, w: 880, h: 940 };
const YOU = { x: 600, y: 900, h: 700 }; // feet and height of the drawn figure
const NOTE = { x: 1330, y: 120, w: 1500, h: 860 };
const STRIPS = [['SKETCH', 390], ['SHAPE', 540], ['LIGHT', 690]];

const wood = () => art('2c desk wood', 3200, 1300, (c) => {
  c.drawImage(plate(3200, 1300, (x, y) => 0.5 + 0.16 * Math.sin(y * 0.021 + 1.4 * Math.sin(x * 0.0011)) + 0.1 * Math.sin(y * 0.093 + 2 * Math.sin(x * 0.0023 + 1)) + 0.06 * Math.sin(y * 0.31), [[0, '#5b2f33'], [0.5, '#8a4d3e'], [1, '#b87450']], { grain: 0.35, seed: 811 }), 0, 0);
  for (const y of [420, 1010]) form(c, box(0, y, 3200, 5), '#44222b');
}, 0.7);
const paper = () => art('2c desk paper', PAPER.w + 80, PAPER.h + 80, (c) => {
  form(c, box(40, 40, PAPER.w, PAPER.h), '#efe4cd', sh(40, 40, 520, 420, '#fffaf0', 0.8), sh(PAPER.w + 40, PAPER.h + 40, 500, 600, '#cbb79c', 0.6));
  c.strokeStyle = 'rgba(120,130,170,.34)';
  c.lineWidth = 1.6;
  c.beginPath();
  for (const y of [240, 392, 660, 868]) { c.moveTo(70, y + 3 * Math.sin(y)); c.lineTo(PAPER.w + 10, y - 3 * Math.sin(y)); } // his lines of measure
  c.moveTo(460, 80); c.lineTo(463, 940);
  c.stroke();
  c.beginPath();
  c.ellipse(460, 318, 74, 88, 0, 0, 7); c.moveTo(566, 520); c.ellipse(460, 520, 106, 170, 0, 0, 7);
  c.stroke();
  for (const [x, y, a] of [[40, 40, -0.8], [PAPER.w + 40, 40, 0.8], [40, PAPER.h + 40, 0.8], [PAPER.w + 40, PAPER.h + 40, -0.8]]) { // strips of tape at the corners
    c.save();
    c.translate(x, y);
    c.rotate(a);
    form(c, box(-62, -20, 124, 40), rgba('#e3c27c', 0.86), sh(0, -24, 0, 10, '#fff1c4', 0.6));
    c.restore();
  }
}, 1);

/** The figure as the hand makes it: step 0 = only its lines, 1 = flat colours, 2 = light, grain and shadow */
const FLAT = { l: 0, r: 0, shade: 0 };
function figure(c, t, { stage, ph = 0, amp = 0, wave = 1 }) {
  const raise = 0.78 + 0.2 * Math.sin(t * 6.2) * wave;
  personF(c, YOU.x, YOU.y, YOU.h, { ...WHO.you, t, arms: wave > 0.02 ? 'reach' : 'down', raise: raise * wave, lean: 4 * Math.sin(t * 3.1) * wave, turn: 0.12, nod: 0.18, ph, amp, ...(stage < 2 ? FLAT : { l: 0.1, r: 1, shade: 0.85 }) });
}
const CUT = { x: 330, y: 130, w: 560, h: 800 };
/** Pencil lines: wherever two colours of the flat figure meet. Read from a small picture of it, painted afresh in every frame because it waves */
const small = memo('2c desk small', () => canvas(CUT.w, CUT.h));
const lines = memo('2c desk lines', () => canvas(CUT.w, CUT.h));
const toothOf = () => memo('2c desk tooth', () => { const random = prng(812); return Uint8Array.from({ length: CUT.w * CUT.h }, () => 120 + 135 * random()); });
function pencil(t, options) {
  const [, a] = small;
  a.reset();
  a.translate(-CUT.x, -CUT.y);
  figure(a, t, { ...options, stage: 0 });
  const { data } = a.getImageData(0, 0, CUT.w, CUT.h);
  const [to, b] = lines;
  b.reset();
  const out = b.createImageData(CUT.w, CUT.h);
  const tooth = toothOf();
  const wide = CUT.w * 4;
  for (let y = 0; y < CUT.h - 3; y++) {
    for (let x = 0; x < CUT.w - 3; x++) {
      const i = (y * CUT.w + x) * 4;
      let edge = 0;
      for (const j of [i + 12, i + 3 * wide]) edge += Math.abs(data[i] - data[j]) + Math.abs(data[i + 1] - data[j + 1]) + Math.abs(data[i + 2] - data[j + 2]) + Math.abs(data[i + 3] - data[j + 3]);
      if (edge < 26) continue;
      out.data[i] = 52;
      out.data[i + 1] = 50;
      out.data[i + 2] = 82;
      out.data[i + 3] = (Math.min(255, edge * 3) * tooth[y * CUT.w + x]) / 255;
    }
  }
  b.putImageData(out, 0, 0);
  return to;
}

// ── things on the table ──
const things = () => art('2c desk things', 3200, 1300, (c) => {
  const lie = (x, y, a, long, colours, tip) => { // pencils and a brush
    c.save();
    c.translate(x, y);
    c.rotate(a);
    form(c, box(-long / 2 + 12, 10, long, 20), 'rgba(40,16,30,.5)');
    form(c, box(-long / 2, -11, long, 22), colours[0], sh(0, -12, 0, 2, colours[1], 0.8), sh(0, 14, 0, 0, colours[2], 0.8));
    form(c, [[-long / 2, -11], [-long / 2 - 42, 0], [-long / 2, 11]], '#e9c79b', sh(0, 12, 0, 0, '#a77a52', 0.7));
    form(c, [[-long / 2 - 26, -4], [-long / 2 - 44, 0], [-long / 2 - 26, 4]], tip);
    c.restore();
  };
  lie(1170, 1070, -0.12, 340, ['#7a5cb4', '#d9c8ff', '#35245c'], '#7a5cb4');
  lie(1140, 1130, -0.05, 380, ['#2f7f86', '#a9e4d8', '#123f4c'], '#2f7f86');
  lie(120, 1100, 0.4, 320, ['#3f5fc0', '#b9ccff', '#1b2c6c'], '#3f5fc0');
  // a pot of golden paint seen from above, and shavings
  form(c, circlePts(98, 236, 92, 50), 'rgba(40,16,30,.5)');
  form(c, circlePts(76, 216, 92, 50), '#cfd6ea', sh(150, 130, 70, 220, '#ffffff', 0.9), sh(0, 300, 70, 220, '#6d7396', 0.8));
  form(c, circlePts(76, 216, 72, 50), '#8a5c20');
  form(c, circlePts(76, 222, 68, 50), GOLD.base, sh(20, 280, 70, 210, GOLD.deep, 0.8), sh(130, 160, 90, 210, GOLD.core, 0.9));
  const random = prng(815);
  for (let i = 0; i < 16; i++) form(c, (q) => q.ellipse(1096 + 90 * random(), 780 + 150 * random(), 11, 5, random() * 6, 0, 4), i % 2 ? '#f0c88f' : '#c98f5e');
});

/** The lamp: how far its circle has come over the picture. Everything outside it sinks into the evening */
const lampAt = (t, s) => {
  const over = s2(lin(LIGHT(s) - 0.35, LIGHT(s) + 0.45, t));
  const to = s2(lin(STEP(s), s.w('waitlist') + 0.35, t));
  return [mix(mix(760, 690, over), 2060, to), mix(mix(470, 430, over), 500, to), mix(mix(560, 700, over), 1050, to)];
};
function evening(ctx, x, y, r, z, a) {
  const dark = sheet(3, (c) => {
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, W, H);
    const round = c.createRadialGradient(x, y, r * z * 0.5, x, y, r * z * 2.1);
    for (const [at, colour] of [[0, '#fff6e2'], [0.28, '#f0d3b4'], [0.42, '#9a86a8'], [0.68, '#4f5088'], [1, '#2c3068']]) round.addColorStop(at, colour);
    c.fillStyle = round;
    c.fillRect(0, 0, W, H);
  });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(dark, 0, 0);
  ctx.restore();
}
const hood = () => soft('2c desk hood', 900, 760, (c) => { // the lamp itself, cropped and close to us
  form(c, limb([[900, -40], [700, 130], [560, 240]], [30, 30, 30]), '#1a2050', sh(700, 60, 760, 160, '#7f92e2', 0.6));
  form(c, (q) => blob(q, [[640, 120, 1], [420, 170], [250, 330], [210, 500, 1], [330, 560], [520, 520], [660, 400], [740, 250, 1]]), '#20285f', sh(380, 160, 470, 340, '#8fa2ee', 0.75), sh(700, 420, 520, 330, '#0a0e30', 0.8));
  form(c, (q) => q.ellipse(392, 476, 214, 74, 0.32, 0, 7), '#ffdf94', sh(300, 420, 420, 500, '#fffbe8', 1));
}, 12, 2);

// ── when ──
const DRAWN = (s) => s.w('how') + 0.25; // the lines are finished, A.05
const SHAPE = (s) => s.r('A.06') + 0.16;
const LIGHT = (s) => s.w('knowledge') + 0.28;
const STEP = (s) => s.w('soon') + 0.35;
const PIN = (s) => s.w('pinned') + 0.06;

/** A hand from the lower right with a tool in it, its tip at [x, y] on the table */
function toolHand(c, tip, t, { long = 620, colours = ['#f0b02c', '#fff0b0', '#8c5a1c'], brush = false, size = 520, tilt = 0 }) {
  const options = { look: WHO.you.look, t, side: 'right', pose: POSE.pinch, yaw: 118, pitch: 8, roll: -46 + tilt, l: 0.9, r: 0.2, top: 0.6, shade: 0.8 };
  const at = handAt(0, 0, size, options).grip;
  const [dx, dy] = [0.6, -0.8]; // the tool leans away from its tip like this
  const reach = brush ? 210 : 170;
  const [x, y] = [tip[0] + dx * reach - at.x, tip[1] + dy * reach - at.y];
  const elbow = [x + 1250, y + 980];
  // shadow of hand and arm on the paper
  c.save();
  c.globalAlpha *= 0.32;
  form(c, limb([[tip[0] + 60, tip[1] + 30], [x + 120, y + 190], [x + 1100, y + 1160]], [26, 120, 130]), '#2a1838');
  c.restore();
  hand(c, x, y, size, { ...options, elbow, only: 'behind' });
  const [fx, fy] = [tip[0] + dx * 46, tip[1] + dy * 46];
  tube(c, [fx, fy], [tip[0] + dx * long, tip[1] + dy * long], brush ? 22 : 25, colours);
  if (brush) {
    form(c, limb([[tip[0] + dx * 84, tip[1] + dy * 84], [tip[0] + dx * 40, tip[1] + dy * 40]], [13, 15]), '#c9ced9', sh(fx - 20, fy, fx + 14, fy, '#ffffff', 0.8));
    form(c, limb([[tip[0] + dx * 44, tip[1] + dy * 44], [tip[0] + dx * 20, tip[1] + dy * 20], tip], [16, 19, 3]), GOLD.base, sh(tip[0] - 20, tip[1] - 30, tip[0] + 20, tip[1], GOLD.core, 0.8));
  } else {
    form(c, limb([[fx, fy], tip], [12.5, 1.5]), '#ebc79c', sh(fx - 16, fy, fx + 12, fy, '#fff0d4', 0.8));
    form(c, limb([[mix(fx, tip[0], 0.62), mix(fy, tip[1], 0.62)], tip], [4.6, 1.2]), '#34325a');
  }
  hand(c, x, y, size, { ...options, elbow, only: 'before' });
}

/** A strip of paper with the name of the step. It is laid down at its moment */
function strip(c, word, y, t, at, lit) {
  const come = q4(lin(at - 0.18, at + 0.26, t));
  if (come <= 0) return;
  const [x, w] = [96, 300];
  c.save();
  c.translate(x - 660 * (1 - come), y - 40 * (1 - come));
  c.rotate(0.16 * (1 - come) + (y % 7) * 0.004 - 0.012);
  form(c, box(12 + 30 * (1 - come), 14 + 40 * (1 - come), w, 116), 'rgba(40,16,30,.42)');
  form(c, box(0, 0, w, 116), mixHex('#e4d8c4', '#ffd66e', lit), sh(0, 0, 160, 60, '#fffaf0', 0.7), sh(w, 130, 160, 70, '#a98c74', 0.5));
  type(c, word, w / 2, 77, { size: 58, font: 'sans', weight: 700, sp: 1, align: 'center', color: '#2a2450' });
  c.restore();
}

/** The sheet with the way to the list, as wide as the picture once the camera is there */
const noteSheet = () => art('2c desk note', NOTE.w + 40, NOTE.h + 60, (c) => {
  form(c, (q) => blob(q, [[10, 14, 1], [NOTE.w / 2, 6], [NOTE.w, 12, 1], [NOTE.w + 4, NOTE.h / 2], [NOTE.w - 4, NOTE.h, 1], [NOTE.w / 2, NOTE.h - 8], [8, NOTE.h + 4, 1]]), '#ffd35e', sh(NOTE.w * 0.4, -80, NOTE.w * 0.5, NOTE.h * 0.7, '#fff2c0', 0.9), sh(NOTE.w, NOTE.h + 60, NOTE.w * 0.6, NOTE.h * 0.5, '#c07e2e', 0.65));
  form(c, [[NOTE.w - 4, NOTE.h], [NOTE.w - 130, NOTE.h - 4], [NOTE.w - 2, NOTE.h - 120]], '#b87a30', sh(NOTE.w, NOTE.h, NOTE.w - 90, NOTE.h - 80, '#ffe9a4', 0.8)); // its corner has turned up
});
function note(c, t, s) {
  const at = s.w('waitlist');
  const down = q4(lin(at - 0.5, at + 0.02, t));
  if (down <= 0) return;
  const pinned = PIN(s);
  const flap = Math.exp(-Math.max(0, t - at) * 3) * Math.sin(Math.max(0, t - at) * 13) * (t < pinned ? 1 : 0.3);
  c.save();
  c.translate(NOTE.x + NOTE.w / 2, NOTE.y);
  c.rotate(-0.012 + 0.2 * (1 - down) + 0.012 * flap);
  c.scale(1, 1 - 0.05 * Math.abs(flap));
  c.translate(-NOTE.w / 2 + 700 * (1 - down), -760 * (1 - down));
  form(c, box(26 + 60 * (1 - down), 34 + 90 * (1 - down), NOTE.w, NOTE.h - 10), 'rgba(40,16,30,.45)');
  c.drawImage(noteSheet(), 0, 0);
  type(c, 'WAITLIST', 740, 470, { size: 268, font: 'serif', align: 'center', color: '#33245a', a: lin(at - 0.1, at + 0.06, t) });
  const [first, second] = [s.w('pinned'), s.w('comment')];
  const small2 = { size: 92, font: 'sans', weight: 700, sp: 2, color: '#6b3d1c' };
  type(c, 'PINNED', 318, 660, { ...small2, a: lin(first - 0.05, first + 0.1, t) });
  type(c, 'COMMENT', 742, 660, { ...small2, a: lin(second - 0.05, second + 0.1, t) });
  if (t > first) form(c, box(318, 700, 906 * q4(lin(first, second + 0.4, t)), 9), '#33245a');
  c.restore();
}
/** The pin: it drops, bites and trembles */
function pin(c, t, s) {
  const at = PIN(s);
  const fall = lin(at - 0.34, at, t);
  if (fall <= 0) return;
  const high = 420 * (1 - fall ** 2.2);
  const shake = Math.exp(-Math.max(0, t - at) * 6) * Math.sin(Math.max(0, t - at) * 52) * 0.12;
  const [x, y] = [NOTE.x + NOTE.w / 2 - 10, NOTE.y + 96];
  form(c, limb([[x + 4, y + 4], [x + 60 + high * 0.6, y + 46 + high * 0.5]], [5, 22]), rgba('#28101e', 0.42 * s2(lin(0, 0.6, fall))));
  c.save();
  c.translate(x, y - high * 0.8);
  c.rotate(0.3 + shake);
  form(c, limb([[0, 0], [0, -64]], [2.5, 4]), '#c9d2ee');
  form(c, circlePts(0, -92, 40, 40), '#3f5fc0', sh(-34, -130, 6, -84, '#cfdcff', 0.95), sh(40, -50, 0, -96, '#16235c', 0.8));
  form(c, circlePts(-13, -108, 9, 16), '#fff3e4');
  c.restore();
}

/** Where the camera looks on the table and how close it is */
const lens = (t, s) => kf(t, [
  [s.a - 0.7, [712, 540, 1.16]], [DRAWN(s), [730, 540, 1.1]], [LIGHT(s) + 0.3, [760, 540, 1.06]], [STEP(s), [790, 540, 1.05]], [s.w('waitlist') + 0.2, [1905, 560, 0.985]], [s.b + 0.6, [1935, 556, 1.02]],
]);
const LATE = { x: 960, y: 500, r: 1250, near: '#f0e4d6', far: '#5c3c60' };
export const drawingTable = graded(table, LATE);
/** painted(c) lies on the sheet, over the lines and under the hand, dark 0..1 = how far the evening round the lamp is there */
function table(ctx, t, s, { painted = null, dark = 1 } = {}) {
  const [drawn, shape, light, step, wait] = [DRAWN(s), SHAPE(s), LIGHT(s), STEP(s), s.w('waitlist')];
  const [cx, cy, z] = lens(t, s);
  const out = lin(step, step + 1.0, t); // you step out of the sheet and over to the note
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(z, z);
  ctx.translate(-cx, -cy);
  ctx.drawImage(wood(), -400, -120, 3700, 1300);
  ctx.drawImage(things(), 0, 0, 3200, 1300);
  form(ctx, box(PAPER.x + 16, PAPER.y + 20, PAPER.w, PAPER.h), 'rgba(40,16,30,.42)');
  ctx.drawImage(paper(), PAPER.x - 40, PAPER.y - 40);
  note(ctx, t, s);

  strip(ctx, ...STRIPS[0], t, drawn - 0.1, 1 - lin(shape - 0.2, shape, t));
  strip(ctx, ...STRIPS[1], t, shape + 0.05, lin(shape, shape + 0.2, t) * (1 - lin(light - 0.1, light + 0.1, t)));
  strip(ctx, ...STRIPS[2], t, light + 0.05, lin(light, light + 0.2, t));

  // the figure: lines from the top down, then colour behind the brush, then light from the lamp
  const waving = 1 - s2(lin(step - 0.25, step + 0.1, t));
  const walk = { ph: out * 1.6, amp: Math.sin(Math.PI * clamp(out)) ** 0.5, wave: Math.max(waving, s2(lin(step + 1.0, step + 1.35, t)) * 0.92) };
  const [mx, my] = [mix(0, 720, s2(out)), -46 * Math.sin(Math.PI * out) + 30 * s2(out)];
  const lined = s2(lin(s.a - 0.1, drawn + 0.1, t)); // 0..1 from hair to shoes
  const edge = mix(CUT.y + 30, CUT.y + CUT.h, lined);
  const reveal = [[CUT.x - 40, CUT.y - 40], [CUT.x + CUT.w + 40, CUT.y - 40], [CUT.x + CUT.w + 40, edge - 24 * Math.sin(t * 9)], [CUT.x - 40, edge + 24 * Math.sin(t * 9)]];
  const filled = s2(lin(shape - 0.22, shape + 0.5, t));
  const brushX = mix(CUT.x - 30, CUT.x + CUT.w + 50, filled);
  const glow = s2(lin(light - 0.2, light + 0.42, t));
  if (t < step + 0.05 || out < 0.25) {
    ctx.save();
    if (out > 0) ctx.globalAlpha *= 1 - lin(0, 0.25, out) * 0.55;
    if (t < light + 0.5 || out > 0) inside(ctx, reveal, (c) => c.drawImage(pencil(t, { wave: waving }), CUT.x, CUT.y));
    ctx.restore();
  }
  ctx.save();
  ctx.translate(mx, my);
  if (filled > 0 && glow < 1) inside(ctx, (q) => { // wet edge of the paint
    q.moveTo(0, 0);
    for (let i = 0; i <= 12; i++) q.lineTo(brushX + 16 * Math.sin(i * 2.1 + 1) + 14 * Math.sin(i * 0.9), i * 90);
    q.lineTo(0, 1080);
    q.closePath();
  }, (c) => { figure(c, t, { stage: 1, ...walk }); c.globalAlpha *= 0.55; c.drawImage(pencil(t, { wave: waving }), CUT.x, CUT.y); });
  if (glow > 0) {
    const lift = s2(lin(step - 0.3, step + 0.25, t)); // he comes off the paper: his shadow lets go of his feet
    const shadow = sheet(2, (c) => personF(c, YOU.x, YOU.y, YOU.h, { ...WHO.you, look: flatLook('#2a1838'), t, arms: 'down', ph: walk.ph, amp: walk.amp }));
    ctx.save();
    ctx.translate(YOU.x, YOU.y);
    ctx.transform(1, 0, 0.62, 0.34 + 0.1 * lift, -26 * lift, 6);
    ctx.translate(-YOU.x, -YOU.y);
    ctx.globalAlpha *= 0.42 * glow;
    ctx.drawImage(shadow, 0, 0);
    ctx.restore();
    const mask = [[CUT.x + CUT.w + 400, -200], [CUT.x + CUT.w + 400, 1300], [mix(CUT.x + CUT.w + 200, CUT.x - 700, glow), 1300], [mix(CUT.x + CUT.w + 700, CUT.x - 100, glow), -200]];
    inside(ctx, mask, (c) => figure(c, t, { stage: 2, ...walk }));
  }
  ctx.restore();
  pin(ctx, t, s);
  if (painted) {
    ctx.save();
    painted(ctx);
    ctx.restore();
  }

  // the hand
  const away = (from, to) => s2(lin(from, to, t));
  if (t < shape - 0.12) {
    const gone = away(drawn + 0.12, shape - 0.12);
    const [x, y] = [612 + 176 * Math.sin(t * 7.4) * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, lined * 1.1))), Math.min(edge, YOU.y + 10)];
    toolHand(ctx, [x + 900 * gone, y + 620 * gone], t, { tilt: 5 * Math.sin(t * 7.4) });
  } else if (t < light + 0.1) {
    const come = 1 - away(shape - 0.42, shape - 0.18);
    const gone = away(shape + 0.44, light + 0.1);
    toolHand(ctx, [brushX - 6 + 700 * (gone + come), 560 + 250 * Math.sin(t * 15) * (1 - gone) + 620 * (gone + come)], t, { brush: true, long: 700, colours: ['#3a4590', '#b6c4ff', '#141a4c'], tilt: 6 * Math.sin(t * 15) });
  }
  ctx.restore();

  const [lx, ly, lr] = lampAt(t, s);
  const [px, py] = [960 + (lx - cx) * z, 540 + (ly - cy) * z];
  evening(ctx, px, py, lr, z, dark);
  halo(ctx, px, py, lr * z * 1.1, '#ffdf9a', 0.16);
  const swing = s2(lin(light - 0.35, light + 0.45, t));
  ctx.drawImage(hood(), 1330 - 90 * swing + 5 * osc(t, 0.7) + 500 * s2(lin(step, wait, t)), -330 + 60 * swing - 260 * s2(lin(step, wait, t)), 900, 760);
}

/** A.04 → A.05: we go back, and the film we were in is painted on a sheet on the drawing table. Then the sheet is empty again, and a hand begins */
export const filmToPaper = way(0.62, 1.25, (ctx, u, { before, t, next }) => {
  const film = sheet(0, before);
  const e = q4(lin(0, 0.86, u));
  const wide = 1000; // of the painting on the table
  const [px, py] = [PAPER.x + PAPER.w / 2, PAPER.y + PAPER.h / 2];
  const [cx, cy, z] = lens(t, next);
  const [x, y] = [960 + (px - cx) * z, 540 + (py - cy) * z]; // the middle of the sheet in the finished picture
  const k = Math.exp(mix(Math.log(W / (wide * z)), 0, e));
  const dark = s2(lin(0.1, 0.8, u));
  ctx.save();
  ctx.translate(mix(960, x, e), mix(540, y, e));
  ctx.scale(k, k);
  ctx.translate(-x, -y);
  table(ctx, t, next, { dark, painted: (c) => {
    const half = mix(wide / 2, PAPER.w / 2 - 34, s2(lin(0.1, 0.6, e)));
    c.globalAlpha *= 1 - s2(lin(0.66, 0.98, u));
    inside(c, box(px - half, py - (wide * H) / W / 2, 2 * half, (wide * H) / W), (q) => q.drawImage(film, px - wide / 2, py - (wide * H) / W / 2, wide, (wide * H) / W));
  } });
  ctx.restore();
  dusk(ctx, { ...LATE, near: mixHex('#ffffff', LATE.near, dark), far: mixHex('#ffffff', LATE.far, dark) });
});
