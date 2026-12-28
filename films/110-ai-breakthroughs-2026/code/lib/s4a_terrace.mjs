// Place three, row 4.02: an afternoon by the sea, two thousand years ago. Somebody in a white tunic reads a scroll at the parapet. Then the mountain covers the sun, hot wind goes into the paper, it turns black from the edge and closes like a fist.
import { art, blob, circlePts, clamp, dress, form, glide, halo, limb, lin, memo, mix, mixHex, orb, osc, personS, plate, prng, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { lump } from './coal.mjs';
import { AMBER } from './look.mjs';
import { ALL, arm, box, H, sheet, way } from './s4a_parts.mjs';

export const SUN = [1440, 372];
const READER = { look: { ...dress(['#e6dccb', '#fffdf4', '#8f7f9c'], 'tan', { hair: '#2a1a1c' }), legs: ['#a8694c', '#ffd8ae', '#5e3440'], shoe: '#5a3426' }, hair: 'curl' }; // bare legs and sandals
export const when = (s) => ({ a: s.a, scroll: s.w('scroll'), volcano: s.w('volcano'), buried: s.w('buried'), burned: s.w('burned'), black: s.w('black'), e: s.b });

const sky = (ash) => memo(`4a sea sky ${ash}`, () => plate(W + 400, 700, (x, y) => clamp(0.08 + 0.55 * (y / 640) + 0.5 * Math.exp(-(((x - SUN[0] - 200) / 620) ** 2) - ((y - SUN[1] - 40) / 330) ** 2)), ash
  ? [[0, '#2a2733'], [0.5, '#5b5058'], [0.8, '#8a6a5e'], [1, '#c98a62']]
  : [[0, '#3c8f9e'], [0.4, '#8dbfae'], [0.68, '#f7cf9a'], [1, '#fff0c4']], { grain: 0.25, seed: 5 }));
const HORIZON = 486;
/** Sea, mountain, floor and columns, once in the sun and once under the ash */
const place = (ash) => art(`4a terrace ${ash}`, W + 400, H + 200, (c) => {
  c.translate(200, 100);
  const tone = (day, dark) => (ash ? dark : day);
  c.drawImage(sky(ash), -200, -100);
  // the mountain across the bay
  form(c, (q) => blob(q, [[-160, HORIZON, 1], [120, 420], [360, 300], [500, 196], [548, 208], [590, 200], [640, 226], [800, 340], [1040, 440], [1260, HORIZON, 1]]), tone('#7d93a8', '#352c38'), sh(1200, 300, 460, 420, tone('#ffd8a8', '#9a5a4a'), 0.7), sh(100, 300, 560, 420, tone('#4d6f93', '#1d1822'), 0.6));
  // the sea, a road of light under the sun
  form(c, box(-200, HORIZON, W + 400, 250), tone('#3b96a0', '#3a3a46'), sh(0, HORIZON, 0, HORIZON + 150, tone('#8fd0c2', '#6c5a5c'), 0.7), orb(SUN[0], HORIZON + 30, 520, tone('#ffe4a8', '#b9705a'), 0.75));
  const random = prng(66);
  for (let i = 0; i < 90; i++) { const y = HORIZON + 6 + 150 * random() ** 1.4; const w = (16 + 70 * random()) * (0.4 + (y - HORIZON) / 130); const x = SUN[0] + (random() - 0.5) * (260 + 3 * (y - HORIZON)); form(c, box(x - w / 2, y, w, 2 + (y - HORIZON) / 40), rgba(tone('#fff4cc', '#d58f6a'), 0.55)); }
  // the parapet
  form(c, box(-200, 626, W + 400, 96), tone('#d9c3a6', '#6b5a60'), sh(0, 720, 0, 640, tone('#8d7590', '#2f2834'), 0.75), orb(SUN[0], 610, 700, tone('#fff3d2', '#c08a70'), 0.6));
  form(c, box(-200, 606, W + 400, 28), tone('#f3e2c4', '#8c7672'), sh(-200, 0, 1000, 0, tone('#b89aa0', '#463c48'), 0.6));
  for (let i = -2; i < 20; i++) form(c, (q) => blob(q, [[i * 118 + 34, 716, 1], [i * 118 + 34, 672], [i * 118 + 59, 648], [i * 118 + 84, 672], [i * 118 + 84, 716, 1]]), tone('#4f9aa2', '#37333f'), sh(0, 650, 0, 716, tone('#2d6f84', '#1f1b26'), 0.6)); // small openings, the sea shows through
  // marble slabs running to the parapet
  form(c, box(-200, 720, W + 400, H - 520), tone('#d8bfa4', '#5f5058'), orb(SUN[0] - 60, 720, 900, tone('#fff0cc', '#b07a66'), 0.75), sh(0, H + 100, 0, 780, tone('#7d6488', '#241e2a'), 0.75));
  c.strokeStyle = rgba(tone('#8f7488', '#2c2532'), 0.6);
  c.lineWidth = 3;
  for (let i = -9; i < 24; i++) { c.beginPath(); c.moveTo(1100 + (i * 150 - 1100) * 0.62, 722); c.lineTo(1100 + (i * 150 - 1100) * 2.1, H + 100); c.stroke(); }
  for (const y of [742, 776, 826, 900, 1012]) { c.beginPath(); c.moveTo(-200, y); c.lineTo(W + 200, y); c.stroke(); }
}, 1);
/** A fluted column, foot at y, half width r */
function column(ctx, x, y, r, ash) {
  const tone = (day, dark) => (ash ? dark : day);
  const top = -120;
  form(ctx, [[x - r, y], [x - r * 0.9, top], [x + r * 0.9, top], [x + r, y]], tone('#dcc4ab', '#5d5058'), sh(x + r, 0, x - r * 0.1, 0, tone('#fff4d8', '#c08a72'), 0.85), sh(x - r, 0, x + r * 0.2, 0, tone('#7c6690', '#251f2c'), 0.85));
  for (let i = -3; i <= 3; i++) {
    const at = Math.sin((i / 4) * 1.45);
    form(ctx, [[x + at * r - r * 0.05, y - 40], [x + at * r * 0.9 - r * 0.045, top], [x + at * r * 0.9 + r * 0.035, top], [x + at * r + r * 0.04, y - 40]], rgba(tone('#7c6690', '#1f1a26'), 0.45));
  }
  form(ctx, (c) => blob(c, [[x - r * 1.28, y + 30, 1], [x - r * 1.3, y - 6], [x - r * 1.06, y - 44], [x + r * 1.06, y - 44], [x + r * 1.3, y - 6], [x + r * 1.28, y + 30, 1]]), tone('#e6cfb2', '#64565c'), sh(x + r * 1.3, 0, x, 0, tone('#fff6de', '#c89a80'), 0.8), sh(x - r * 1.3, 0, x, 0, tone('#7c6690', '#251f2c'), 0.8));
}
const TEXT = memo('4a columns of text', () => { const random = prng(31); return Array.from({ length: 5 }, (_, j) => Array.from({ length: 11 }, (_, i) => ({ x: j, y: i, w: 0.72 + 0.2 * random(), gaps: [random(), random()] }))).flat(); });
/** The scroll, middle at 0, 0: sheet and two rolls, units = 1000 per metre of paper. dark 0..1 = how far the black has come in from the edge, shut 0..1 = it draws itself together, wind 0..1 */
export function papyrus(c, t, { dark = 0, shut = 0, wind = 0, glow = 1 } = {}) {
  const w = mix(330, 34, shut ** 1.2);
  const h = mix(250, 196, shut);
  const wave = (v, q) => (wind * 26 * (1 - shut)) * Math.sin(v * 7 - t * 15 + q) * (0.35 + Math.abs(v));
  const edge = (y, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const v = -1 + (2 * i) / n; return [v * w, y + wave(v, y * 0.003) + 10 * (1 - v * v) * Math.sign(y) + shut * 14 * Math.sin(i * 2.3)]; });
  const outline = [...edge(-h), ...edge(h).toReversed()];
  form(c, outline, '#f3dfb6', sh(w, -h, -w * 0.4, h * 0.5, '#fffbe4', 0.8 * glow), sh(-w, h, w * 0.1, 0, '#b88f78', 0.75));
  const lit = Math.round(clamp(dark * 1.4) * 8) / 8;
  if (dark < 0.98) for (const { x, y, w: long, gaps } of TEXT) { // five columns of writing
    const [px, py] = [(-0.86 + x * 0.355) * w, (-0.74 + y * 0.145) * h];
    const at = (u) => px + u * 0.3 * w * long;
    for (const [a, b] of [[0, gaps[0] * 0.6 + 0.2], [gaps[0] * 0.6 + 0.26, 1]]) form(c, box(at(a), py + wave(at(a) / w, 0), at(b) - at(a), h * 0.034), mixHex('#6d4630', '#1b1418', lit));
  }
  if (dark > 0) { // black from the edge inwards, a hot rim in front of it
    const inner = (k) => Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * 6.2832;
      const q = Math.max(0, 1.1 - dark * 1.2 * (1 + 0.1 * Math.sin(a * 3 + 0.6) + 0.07 * Math.sin(a * 7 + 2) + 0.035 * Math.sin(a * 17))) * k;
      const [cx, cy] = [Math.cos(a), Math.sin(a)];
      const square = 1 / Math.max(Math.abs(cx), Math.abs(cy));
      return [cx * square * w * q, cy * square * h * q + wave(cx * q, 0)];
    });
    for (const [k, colour] of [[1.0, '#8a3c1e'], [1.035, '#ffb35c'], [1.06, '#1a1217']]) {
      const hole = dark < 0.95 ? inner(k) : [];
      form(c, (q) => { outline.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); hole.toReversed().forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); }, colour, colour === '#1a1217' ? sh(w, -h, 0, 0, AMBER.light, 0.4 * glow) : null);
    }
  }
  const black = Math.round(clamp(dark * 1.7 - 0.2) * 12) / 12;
  for (const side of [-1, 1]) { // the two rolls
    const [x, r] = [side * (w + 6), mix(36, 62, shut)];
    const y0 = wave(side, 0);
    form(c, (q) => blob(q, [[x - r, -h - 14 + y0, 1], [x, -h - 26 + y0], [x + r, -h - 14 + y0, 1], [x + r * 1.02, 0], [x + r, h + 14 + y0, 1], [x, h + 26 + y0], [x - r, h + 14 + y0, 1], [x - r * 1.02, 0]]), mixHex('#e2c596', '#1a1217', black), sh(x + r, 0, x - r * 0.2, 0, mixHex('#fffbe4', AMBER.light, black), mix(0.85, 0.5, black) * glow), sh(x - r, 0, x + r * 0.3, 0, mixHex('#9a7468', '#050306', black), 0.85));
    form(c, (q) => q.ellipse(x, -h - 14 + y0, r * 0.94, 10, 0, 0, 7), mixHex('#c79f74', '#0b070b', black));
  }
}

const HELD = [1010, 560]; // where the scroll is while he reads
const viewAt = (t, m) => glide(t, [[m.a - 0.6, [HELD[0], HELD[1], 960, 556, 1.0]], [m.scroll + 0.6, [HELD[0], HELD[1], 950, 552, 1.12]], [m.volcano - 0.1, [HELD[0], HELD[1], 1080, 638, 1.0]], [m.buried - 0.12, [HELD[0], HELD[1], 1100, 640, 1.02]], [m.burned - 0.02, [HELD[0], HELD[1], 900, 530, 2.7]], [m.e + 0.4, [HELD[0], HELD[1], 860, 520, 2.95]]]);
export const sunAt = (t, s) => { const [x, y, sx, sy, z] = viewAt(t, when(s)); return [sx + (SUN[0] - x) * z, sy + (SUN[1] - y) * z]; };
/** What is left of the scroll, as it leaves the picture */
export const REST = { x: 860, y: 520, w: 640 };

/** The mountain goes up on its word: a black column shoots out of the peak, spreads under the sky, and glowing stones fly out of it in bows */
function eruption(ctx, t, m) {
  const q = t - (m.volcano - 0.22);
  if (q <= 0) return;
  const [px, py] = [545, 200];
  const power = s2(lin(0, 0.2, q));
  halo(ctx, px, py + 6, 210, '#ff9a4a', 0.95 * power, { grain: 0.3 });
  const puffs = memo('4a column of ash', () => { const r = prng(17); return Array.from({ length: 44 }, (_, i) => ({ up: i / 43, side: r() - 0.5, big: r(), tone: r() })); });
  const high = 268 * (1 - (1 - lin(0, 0.75, q)) ** 2.4);
  for (const { up, side, big, tone } of puffs) {
    const rises = high * up;
    if (rises > high || q < 0.05 + 0.1 * up) continue;
    const crown = s2(lin(0.55, 1, up)) * s2(lin(0.25, 1.1, q)); // up there it spreads like a pine
    const churn = 7 * Math.sin(t * 4 + up * 14 + side * 9);
    const r = (22 + 26 * up + 20 * big) * (0.55 + 0.45 * s2(lin(0.05 + 0.1 * up, 0.5 + 0.1 * up, q))) * (1 + 0.8 * crown);
    const [x, y] = [px + side * (34 + 46 * up) + churn + crown * side * 330, py - rises - 6 * big];
    form(ctx, circlePts(x, y, r, 24), mixHex('#2a232c', '#4a3c42', Math.round(tone * 5) / 5), orb(px, py + 26, 150 + 60 * power, '#ffa45c', 0.9 * (1 - 0.7 * up)), sh(x + r, y - r, x - r * 0.2, y + r * 0.2, '#a98a7c', 0.6), sh(x - r, y + r, x, y, '#120e16', 0.6));
  }
  form(ctx, (c) => c.ellipse(px, py + 2, 40, 9, 0, 0, 7), '#ffe0a0');
  for (let i = 0; i < 14; i++) { // stones
    const v = (q - 0.04 - 0.09 * (i % 6)) / (0.75 + 0.05 * (i % 4));
    if (v <= 0 || v >= 1) continue;
    const spread = (((i * 0.618) % 1) - 0.5) * 2;
    const at = (u) => [px + spread * 330 * u, py - (190 + 24 * (i % 5)) * 4 * u * (0.78 - u) * 0.9];
    const [a, b] = [at(Math.max(0, v - 0.09)), at(v)];
    form(ctx, limb([a, b], [1, 4.4 - 2 * v], 6), '#ffc56e');
  }
}
function world(ctx, t, m, ash, shade) {
  ctx.drawImage(place(ash), -200, -100, W + 400, H + 200);
  if (!ash) { form(ctx, circlePts(SUN[0], SUN[1], 58, 40), '#fffbe2'); halo(ctx, SUN[0], SUN[1], 420, '#ffe2a0', 0.75, { grain: 0.3 }); }
  eruption(ctx, t, m);
  const cloud = lin(m.volcano + 0.1, m.volcano + 1.7, t);
  if (cloud > 0) { // out of the mountain and over the sun
    const random = memo('4a plume', () => { const r = prng(5); return Array.from({ length: 58 }, () => [r(), r(), r(), r()]); });
    for (const [a, b, c, d] of random) {
      const v = clamp(cloud * 1.35 - a * 0.7);
      if (v <= 0) continue;
      const rise = Math.min(1, v * 1.6);
      const [x, y] = [545 + (b - 0.36) * 1900 * s2(a) * v + 24 * Math.sin(t * 1.5 + c * 9), 196 - rise * (60 + 190 * a) + 60 * (d - 0.5)];
      const r = (40 + 190 * s2(a) * (0.5 + c)) * s2(Math.min(1, v * 2.2));
      form(ctx, circlePts(x, y, r, 26), mixHex('#3a3038', '#5c4a4c', Math.round(d * 6) / 6), orb(x + r * 0.5, y + r * 0.5, r * 1.1, '#c4785a', 0.5), sh(x - r, y - r, x, y, '#1a151d', 0.6));
    }
  }
  column(ctx, 1700, 830, 84, ash);
  // his shadow and the column's come towards us
  const grey = ash ? '#1f1a24' : '#5e4a76';
  form(ctx, [[1626, 846], [1774, 846], [1290, H + 160], [860, H + 160]], rgba(grey, 0.42));
  form(ctx, (c) => blob(c, [[1150, 876], [1250, 880], [1110, 990], [900, H + 160], [560, H + 160], [860, 980]]), rgba(grey, 0.5));
  // the reader
  const [fx, fy, h] = [1210, 884, 640];
  const k = h / 1000;
  const to = ([x, y]) => [-(x - fx) / k, (y - fy) / k];
  const wind = s2(lin(m.volcano + 0.1, m.volcano + 0.7, t));
  const shuts = s2(lin(m.black - 0.1, m.e - 0.05, t)); // his hands stay on both rolls and are drawn together with them
  const grip = (mix(330, 34, shuts ** 1.2) + 6) * 0.31;
  const [bob, shake] = [4 * osc(t, 1, 2, 1.4), 2.4 * Math.sin(t * 13) * wind];
  const far = to([HELD[0] - grip - 4, HELD[1] + 22 + bob - shake]);
  const near = to([HELD[0] + grip + 2, HELD[1] + 26 + bob + shake]);
  scaled(ctx, fx, fy, k, (c) => {
    c.scale(-1, 1);
    arm(c, READER.look, [16, -764], far, { far: true, bend: 1, rim: -1, lit: 0.8 });
    personS(c, 0, 0, 1000, { ...READER, t, arms: 'none', nod: mix(-0.6, 0.7, s2(lin(m.volcano + 0.05, m.volcano + 0.5, t))), wind: 0.25 + 0.75 * wind, l: 1, r: 0.35, bow: 0.05 });
    form(c, limb([[-40, -520], [30, -506], [70, -520]], [15, 17, 14]), '#a9654e'); // his belt
  });
  const dark = Math.pow(lin(m.burned - 0.25, m.black + 0.12, t), 1.1);
  const shut = s2(lin(m.black - 0.1, m.e - 0.05, t));
  const flown = wind * (1 - dark);
  if (shut < 0.96) scaled(ctx, HELD[0], HELD[1] + 4 * osc(t, 1, 2, 1.4), 0.31, (c) => papyrus(c, t, { dark, shut, wind: 0.12 + flown, glow: 1 - 0.6 * shade }), -0.05 + 0.03 * Math.sin(t * 13) * flown);
  scaled(ctx, fx, fy, k, (c) => { c.scale(-1, 1); arm(c, READER.look, [-8, -762], near, { bend: 1, rim: -1, lit: 0.9 }); });
  column(ctx, 96, 1010, 190, ash);
}
/** Row 4.02. bare = without what is left at the end, the way into 4.03 draws that itself */
export function terrace(ctx, t, s, { bare = false } = {}) {
  const m = when(s);
  const [x, y, sx, sy, z] = viewAt(t, m);
  const shade = s2(lin(m.volcano + 0.32, m.volcano + 1.12, t)); // first the column stands in the sun
  const look = (c, ash) => {
    c.save();
    c.translate(sx, sy);
    c.scale(z, z);
    c.translate(-x, -y);
    world(c, t, m, ash, shade);
    c.restore();
  };
  if (shade < 1) look(ctx, 0);
  if (shade > 0) { // the shadow of the cloud runs over everything from the left, its edge is a front of ash
    if (shade >= 1) look(ctx, 1);
    else {
      const picture = sheet(2, (c) => look(c, 1));
      ctx.save();
      ctx.beginPath();
      const front = mix(-420, W + 420, shade);
      ctx.moveTo(-90, -90);
      for (let i = 0; i <= 24; i++) ctx.lineTo(front + 90 * Math.sin(i * 0.9 + t * 2) + 40 * Math.sin(i * 2.1) - i * 12, -90 + i * 52);
      ctx.lineTo(-90, H + 90);
      ctx.clip();
      ctx.drawImage(picture, 0, 0);
      ctx.restore();
      halo(ctx, front - 80, 520, 700, '#3a3038', 0.6, { flat: 1.2, op: 'source-over', grain: 0.4 });
    }
  }
  const fist = lin(m.e - 0.32, m.e - 0.04, t);
  if (fist > 0 && !bare) {
    ctx.save();
    ctx.globalAlpha *= Math.min(1, fist * 2.5);
    lump(ctx, REST.x, REST.y, REST.w * mix(0.86, 1, s2(fist)), { roll: 0.2, rot: 1.45, light: -0.6, colour: AMBER.light, power: 0.8, back: '#6a4a4a' });
    ctx.restore();
  }
  const storm = s2(lin(m.volcano + 0.2, m.volcano + 1, t));
  for (let i = 0; i < 46 && storm > 0; i++) { // ash
    const v = (t * (0.5 + 0.5 * ((i * 0.37) % 1)) + i * 0.173) % 1;
    const [px, py, r] = [mix(-100, W + 200, v), ((i * 263) % 1200) - 60 + 160 * v + 30 * Math.sin(t * 3 + i), 3 + ((i * 7) % 9)];
    form(ctx, circlePts(px, py, r, 7, i + t * 3), i % 5 ? rgba('#d8c4b8', 0.75 * storm) : rgba('#ffb878', 0.9 * storm));
  }
  if (storm > 0) form(ctx, ALL, null, sh(0, -90, 0, 700, '#1a151d', 0.5 * storm));
}
/** Into 4.03: the camera walks round what is left of the scroll. A column passes close to us, behind it the room is another one. next.scene(ctx, t, s, { bare }) draws it without the roll */
export const round = (scene, target) => way(0.3, 1.05, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = s2(u);
  const x = mix(W + 520, -520, v);
  const burnt = s2(lin(0, 0.2, u)); // under the ash the two rolls bake together into one lump
  terrace(ctx, t, s, { bare: burnt >= 1 });
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, -90, W + 1200, H + 180);
  ctx.clip();
  scene(ctx, t, next, { bare: true });
  ctx.restore();
  const to = target(t, next);
  // the column itself, out of focus because it is so near
  form(ctx, box(x - 230, -90, 460, H + 180), '#5b4c56', sh(x + 230, 0, x - 40, 0, '#c8977c', 0.8), sh(x - 230, 0, x + 60, 0, '#1d1822', 0.9));
  for (let i = -2; i <= 2; i++) form(ctx, box(x + 200 * Math.sin(i * 0.62) - 16, -90, 26, H + 180), rgba('#1f1a26', 0.4));
  ctx.save();
  ctx.globalAlpha *= burnt * (1 - s2(lin(0.87, 1, u)));
  lump(ctx, mix(REST.x, to.x, v), mix(REST.y, to.y, v), REST.w * Math.exp(v * Math.log((to.r * 5.6) / REST.w)), { roll: 0.2 + 0.4 * v, rot: mix(1.45, 0.1, s2(lin(0, 0.8, u))), open: s2(lin(0.1, 1, u)) * 0.98, light: mix(-0.6, -2.4, v), colour: mixHex(AMBER.light, '#dff0e4', Math.round(v * 8) / 8), power: 0.85, back: '#4a5a58' });
  ctx.restore();
  const close = lin(0.77, 0.88, u);
  if (close > 0) { ctx.save(); ctx.globalAlpha *= close; to.draw(ctx); ctx.restore(); }
  const lands = lin(0.88, 1, u);
  if (lands > 0) { ctx.save(); ctx.globalAlpha *= lands; ctx.drawImage(sheet(1, after), 0, 0); ctx.restore(); }
  return null;
});
