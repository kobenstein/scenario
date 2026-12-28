// Place three, rows 4.05 and 4.06. A bookshop of today: among BE CALMER and START MONDAY stands the black lump, and you look for the writing on its back.
// Then the shelf grows into a wall of lozenges with a black roll in each. You go along it and take one after the other, and every time something of you stays behind: the boots, the hood, the coat.
// When the golden one lies before you, you are only a shadow, and its hand goes through.
import { art, blob, circlePts, clamp, flatLook, form, glide, halo, lin, memo, mix, mixHex, orb, osc, personF, personS, prng, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { lump } from './coal.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, arm, box, camera, contact, H, sheet, way } from './s4a_parts.mjs';

export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return { a: s.r('4.05'), over: w('over', '4.05'), old: w('old', '4.05'), better: w('better', '4.05'), b: s.r('4.06'), search: w('search', '4.06'), says: w('says', '4.06'), not: w('not', '4.06'), forget: w('forget', '4.06'), who: w('who', '4.06'), e: s.r('4.07') };
};

// ── row 4.05 ──
const SPINES = [ // text, width, height, cloth, letters
  ['HOW TO REST', 96, 560, '#7a3e4e', '#ffe6c0'], ['', 46, 510, '#d8c49a', '#3c2a2a'], ['BE CALMER', 118, 610, '#2f6f78', '#f6ecd0'], ['LESS', 74, 520, '#c9b27c', '#2c3a34'], ['BE KINDER', 124, 640, '#5a3f7c', '#ffe9c4'], [null, 392, 0], ['START MONDAY', 130, 630, '#365a86', '#f4ead0'], ['SMILE MORE', 92, 545, '#96505c', '#ffe8c8'], ['', 52, 590, '#46704e', '#f0e4b4'], ['WAKE EARLIER', 116, 600, '#d3bd92', '#33283a'], ['', 60, 500, '#7a5a88', '#ffe9c4'], ['BREATHE', 110, 575, '#2c5c58', '#f2e8c8'], ['YOU AGAIN', 104, 620, '#8a6a3a', '#fff0d0'], ['', 58, 515, '#3f3a6c', '#ffe8c0'], ['SLOW DOWN', 118, 600, '#6d3f58', '#ffe8cc'], ['', 72, 560, '#c9b88c', '#33302e'], ['SAY NO', 108, 635, '#2f5f7c', '#f4ecd2'], ['', 90, 540, '#7a5236', '#ffe9c0'],
];
const FOOT = 706; // where the books stand
const shop = () => art('4a shop', 2300, H + 200, (c) => {
  c.translate(100, 100);
  form(c, box(-100, -100, 2300, H + 200), '#17302b', orb(1180, 40, 1100, '#8a6a3c', 0.75), sh(-100, 0, 700, 0, '#0a1816', 0.7));
  const random = prng(515);
  const row = (foot, k, seed) => { // the shelves above and below, only colours
    let x = -90;
    const r = prng(seed);
    while (x < 2200) {
      const [w, high] = [(40 + 70 * r()) * k, (420 + 190 * r()) * k];
      const tone = ['#5a3642', '#2c5a58', '#8a7a52', '#3f3560', '#2d4a6a', '#6a4a34', '#47603c'][Math.floor(r() * 7)];
      form(c, box(x, foot - high, w - 3, high), tone, sh(x + w, foot - high, x, foot, '#ffd9a0', 0.34), sh(x, 0, x + w * 0.5, 0, '#0c1414', 0.55), sh(0, foot - high - 120, 0, foot - high + 260, '#0a1212', 0.7));
      form(c, box(x + w * 0.2, foot - high * 0.8, w * 0.55, 6), rgba('#ffe6b8', 0.4));
      x += w;
    }
  };
  row(64, 1, 3);
  row(H + 330, 1, 9);
  // the boards
  for (const y of [64, FOOT]) {
    form(c, box(-100, y, 2300, 74), '#6a4527', sh(0, y - 6, 0, y + 40, '#f0b878', 0.75), sh(0, y + 78, 0, y + 30, '#24140f', 0.8));
    form(c, box(-100, y + 74, 2300, 40), rgba('#050d0c', 0.6));
  }
  // the books of our shelf, and between them the gap for the lump
  let x = -58;
  for (const [text, w, high, cloth, ink] of SPINES) {
    if (text !== null) {
      const top = FOOT - high;
      form(c, (q) => blob(q, [[x + 3, FOOT, 1], [x + 3, top + 10, 1], [x + w * 0.2, top, 1], [x + w * 0.8, top, 1], [x + w - 3, top + 10, 1], [x + w - 3, FOOT, 1]]), cloth, sh(x + w, 0, x + w * 0.45, 0, mixHex(cloth, '#fff0cc', 0.55), 0.8), sh(x, 0, x + w * 0.42, 0, mixHex(cloth, '#0a1016', 0.72), 0.9), sh(0, FOOT + 10, 0, FOOT - 150, '#0c1214', 0.5));
      for (const y of [top + 34, top + 46, FOOT - 48]) form(c, box(x + 6, y, w - 12, 4), rgba(ink, 0.75));
      if (text) { c.save(); c.translate(x + w / 2, top + 78); c.rotate(Math.PI / 2); type(c, text, 0, w * 0.17, { size: Math.min(w * 0.56, (high - 190) / (text.length * 0.47)), color: ink }); c.restore(); }
    } else {
      form(c, box(x, 178, w, FOOT - 178), '#0d1c1a', sh(x + w, 200, x + 60, FOOT, '#6d5230', 0.4));
      form(c, [[x, 178], [x + 58, 250], [x + 58, FOOT - 24], [x, FOOT]], rgba('#050a0a', 0.6));
    }
    x += w;
  }
  for (let i = 0; i < 50; i++) form(c, box(random() * 2200 - 80, FOOT + 6 + 60 * random(), 60 + 160 * random(), 1.6), rgba('#2c1710', 0.4));
}, 1);
const GAP = -58 + 96 + 46 + 118 + 74 + 124; // left edge of the gap
export function books(ctx, t, s) {
  const m = when(s);
  const [x, y, z] = glide(t, [[m.a - 0.5, [930, 505, 1.02]], [m.old + 0.2, [905, 500, 1.1]], [m.better + 0.6, [900, 492, 1.17]], [m.b + 0.6, [925, 490, 1.22]]]);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(z, z);
  ctx.translate(-x, -y);
  ctx.drawImage(shop(), -100, -100, 2300, H + 200);
  const [lx, lw] = [GAP + 196, 366];
  // the sign of the shelf
  form(ctx, box(520, 84, 560, 82), '#f1e4c0', sh(1080, 84, 700, 166, '#fffbe6', 0.7), sh(0, 170, 0, 130, '#a98a62', 0.5));
  form(ctx, circlePts(548, 125, 7, 14), '#8a6a42');
  form(ctx, circlePts(1052, 125, 7, 14), '#8a6a42');
  type(ctx, 'SELF-HELP', 800, 150, { size: 72, align: 'center', color: '#21443b' });
  // the lump stands between the books like one of them
  contact(ctx, lx - 30, FOOT - 2, 230, '#04090a', 0.85);
  const settle = Math.exp(-5 * Math.max(0, t - m.a)) * Math.sin(t * 24) * 0.03;
  lump(ctx, lx, FOOT - 252, lw * 1.32, { roll: 0.9, rot: -1.5 + settle, light: -0.75, colour: '#ffdca4', power: 0.95, back: '#2c6a5c' });
  // the little sign on the board
  const sign = s2(lin(m.over - 0.02, m.over + 0.28, t));
  if (sign > 0) {
    ctx.save();
    ctx.translate(lx + 6, FOOT + 8);
    ctx.scale(1, sign);
    form(ctx, box(-262, 0, 524, 72), '#fbf3d9', sh(262, 0, 60, 70, '#ffffff', 0.7), sh(-262, 80, -100, 20, '#b99a70', 0.5));
    type(ctx, 'OVER 2,000 YEARS OLD', 0, 52, { size: 53, align: 'center', color: '#2a1d1c' });
    ctx.restore();
  }
  // you, from behind, with your head on one side
  const tilt = 0.2 + 0.05 * osc(t, 1, 2, 2.4) + 0.05 * s2(lin(m.better - 0.3, m.better + 0.3, t));
  const [bx, by, h] = [1168, 1560, 1330]; // so near that your hand lies on the lump
  const k = h / 1000;
  form(ctx, (c) => blob(c, [[bx - 380, 1200], [bx - 330, 760], [bx - 250, 640], [bx - 210, 470], [bx - 90, 420], [bx - 10, 520], [bx + 10, 700], [bx + 120, 1200]]), rgba('#07100f', 0.42)); // his shadow on the books
  ctx.save();
  ctx.translate(bx, by - 760 * k);
  ctx.rotate(-tilt * 0.62);
  ctx.translate(-bx, -(by - 760 * k));
  personF(ctx, bx, by, h, { ...WHO.you, t, back: 1, arms: 'none', lean: -30, turn: -0.75, nod: 0.25 + 0.2 * osc(t, 1, 5, 2), l: 0.5, r: 1, shade: 0.7 });
  scaled(ctx, bx, by, k, (c) => { // one hand is on its way to the lump, the other holds on to the board
    const touch = s2(lin(m.old - 0.6, m.old + 0.3, t));
    arm(c, WHO.you.look, [-112, -766], [mix(-206, -372, touch), mix(-560, -836, touch) + 16 * Math.sin(t * 1.9) * touch], { bend: -1, rim: 1, lit: 0.7 });
    arm(c, WHO.you.look, [96, -766], [212, -560], { bend: 1, rim: 1, lit: 1 });
  });
  ctx.restore();
  ctx.restore();
  halo(ctx, 1500, -60, 1100, '#ffd9a0', 0.26, { grain: 0.4 });
}

// ── row 4.06: the wall of lozenges. Metres: the wall is Z = 0, X runs along it, we stand at +Z ──
const CELL = 0.92; // half a diagonal of a lozenge
const STOPS = [[-4.6, 0], [-3.05, 1], [-1.5, 2], [-0.05, 3]]; // where you stand when something stays behind: 1 boots, 2 hood, 3 coat
const GOLDEN = [1.84, 1.38];
const HOLDS = { '-4,1': 'boots', '-2,1': 'hood', '0,1': 'coat' };
const BEHIND = ['1,2', '1,0']; // the compartments behind head and hips of the shadow
const purple = { base: '#4d2a4c', lit: '#c98a8e', dark: '#1c0f26', hole: '#140a1c' };
function lozenge(ctx, cam, i, j, t, m, gold) {
  const [x, y] = [i * CELL, 1.38 + (j - 1) * CELL];
  const corner = (k, z = 0) => [[x, y + CELL * k, z], [x + CELL * k, y, z], [x, y - CELL * k, z], [x - CELL * k, y, z]];
  const [px, py, k] = cam.put([x, y, 0]);
  if (px < -300 || px > W + 300 || py < -330 || py > H + 330) return;
  const warm = clamp(1.25 - Math.hypot(x - GOLDEN[0], (y - GOLDEN[1]) * 0.8) / 5.2);
  const round = (v) => Math.round(v * 12) / 12;
  cam.face(ctx, corner(0.985), mixHex(purple.base, '#d08a62', round(0.6 * warm * gold)), cam.sh([x + CELL, y, 0], [x - CELL * 0.6, y, 0], purple.lit, 0.35 + 0.5 * warm), cam.sh([x - CELL, y - 0.4, 0], [x, y, 0], purple.dark, 0.7));
  const empty = BEHIND.includes(`${i},${j}`); // nothing lies in there, only the golden light: against it the shadow keeps its head
  cam.face(ctx, corner(0.86), empty ? mixHex(purple.hole, '#c47f50', round(0.9 * warm * gold)) : purple.hole, empty ? cam.sh([x - CELL * 0.8, y + 0.5, 0], [x + 0.2, y, 0], purple.hole, 0.7) : null);
  // two inner sides that we can see: the left ones and the lower ones catch the golden light
  cam.face(ctx, [[x - CELL * 0.86, y, 0], [x, y - CELL * 0.86, 0], [x, y - CELL * 0.7, -0.55], [x - CELL * 0.7, y, -0.55]], mixHex('#2c1730', '#e09a5c', round(0.72 * warm * gold)), cam.sh([x, y, -0.6], [x - 0.3, y - 0.4, 0], purple.hole, 0.8));
  cam.face(ctx, [[x - CELL * 0.86, y, 0], [x, y + CELL * 0.86, 0], [x, y + CELL * 0.7, -0.55], [x - CELL * 0.7, y, -0.55]], mixHex('#25122b', '#b36f52', round(0.5 * warm * gold)), cam.sh([x, y, -0.6], [x - 0.3, y + 0.4, 0], purple.hole, 0.8));
  const at = cam.put([x, y - 0.24, -0.06]);
  if ((i === 2 && j === 1) || empty) return;
  const what = HOLDS[`${i},${j}`];
  const [taken, left] = what ? gone(what, t, m) : [0, 0];
  if (taken < 1) scaled(ctx, at[0], at[1] - 40 * taken, k, (c) => blackRoll(c, warm * gold, i * 7 + j, taken));
  if (left > 0) scaled(ctx, at[0], at[1], k * left, (c) => LEFT[what](c, warm, t));
}
const gone = (what, t, m) => { const at = moments(m)[{ boots: 1, hood: 2, coat: 3 }[what]]; return [lin(at - 0.32, at - 0.02, t), s2(lin(at - 0.04, at + 0.26, t))]; };
const moments = (m) => [m.search - 1, m.search + 0.32, m.says - 0.02, m.not - 0.62];
function blackRoll(c, warm, seed, taken) {
  if (taken > 0) { c.globalAlpha *= 1 - taken; c.translate(0.5 * taken, 0); }
  const r = 0.27;
  const pts = circlePts(0, 0, r, 28).map(([x, y], i) => [x * (1 + 0.05 * Math.sin(i * 1.3 + seed)), y * (0.94 + 0.05 * Math.sin(i * 2.1 + seed))]);
  form(c, pts, '#15101a', sh(r, -r * 0.2, -r * 0.4, 0, '#ffc98a', 0.25 + 0.65 * warm), sh(-r, r, 0, 0, '#06040a', 0.8));
  c.lineWidth = 0.016;
  c.lineCap = 'round';
  for (const [tone, off] of [['#040306', 0], [mixHex('#4c3c4a', '#ffd9a0', Math.round(warm * 8) / 8), 0.013]]) {
    c.strokeStyle = tone;
    c.beginPath();
    for (let i = 0; i <= 90; i++) { const a = i * 0.24 + seed; const q = r * (0.9 - 0.84 * (i / 90)); c.lineTo(Math.cos(a) * q + off, Math.sin(a) * q * 0.94 - off * 0.4); }
    c.stroke();
  }
}
const [YB, YL, YD] = WHO.you.look.coat;
const LEFT = { // what of you stays in the compartments
  boots: (c) => { for (const x of [-0.16, 0.13]) form(c, (q) => blob(q, [[x - 0.1, -0.3, 1], [x + 0.06, -0.3, 1], [x + 0.07, -0.04], [x + 0.2, 0.06], [x + 0.2, 0.17, 1], [x - 0.1, 0.17, 1]]), YB, sh(x + 0.22, -0.2, x - 0.04, 0, YL, 0.9), sh(x - 0.12, 0.2, x + 0.05, 0, YD, 0.8)); },
  hood: (c) => { form(c, (q) => blob(q, [[-0.3, 0.2, 1], [-0.33, -0.12], [-0.08, -0.4], [0.2, -0.3], [0.3, -0.02], [0.34, 0.2, 1]]), YB, sh(0.36, -0.2, -0.06, 0, YL, 0.9), sh(-0.36, 0.2, 0, 0, YD, 0.8)); form(c, (q) => blob(q, [[-0.02, 0.18], [-0.05, -0.1], [0.11, -0.22], [0.24, -0.06], [0.25, 0.18]]), '#3a2412'); },
  coat: (c) => { // it hangs from the upper corner by its loop, both sleeves down
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 0.1, -0.44], [side * 0.27, -0.36], [side * 0.37, 0.0], [side * 0.36, 0.3], [side * 0.25, 0.32], [side * 0.2, 0.0]]), YB, sh(0.4 * side + 0.06, -0.3, 0.2 * side - 0.05, 0, side > 0 ? YL : YD, 0.8));
    form(c, (q) => blob(q, [[-0.1, -0.48], [0.1, -0.48], [0.24, -0.36], [0.24, 0.1], [0.32, 0.58, 1], [0, 0.62], [-0.32, 0.58, 1], [-0.24, 0.1], [-0.24, -0.36]]), YB, sh(0.34, -0.3, -0.05, 0, YL, 0.9), sh(-0.34, 0.5, 0, 0, YD, 0.8));
    form(c, (q) => blob(q, [[-0.012, -0.4], [0.018, 0.1], [0.012, 0.61, 1], [-0.016, 0.61, 1], [-0.01, 0.1], [-0.03, -0.4]]), YD);
    form(c, (q) => q.ellipse(0, -0.45, 0.1, 0.045, 0, 0, 7), '#5a3a14');
  },
};
/** The golden roll in the compartment in front of us. It is the lamp of the whole wall. gone 0..1 = it falls to chalk dust */
function goldRoll(c, t, dust = 0) {
  const r = 0.34;
  form(c, circlePts(0, 0, r, 40), mixHex(GOLD.base, '#efe6d2', dust), orb(0.05, -0.05, r * 1.1, GOLD.core, 0.8), sh(-r, r, 0, 0, GOLD.deep, 0.75 * (1 - dust)));
  c.lineWidth = 0.02;
  c.strokeStyle = mixHex(GOLD.deep, '#bdb0a4', dust);
  c.beginPath();
  for (let i = 0; i <= 110; i++) { const a = i * 0.26 + 0.6; const q = r * (0.94 - 0.88 * (i / 110)); c.lineTo(Math.cos(a) * q, Math.sin(a) * q * 0.97); }
  c.stroke();
}
export const viewAt = (t, m) => { const [ex, ey, ez, ax, ay, f] = glide(t, [[m.b - 0.6, [0.4, 1.25, 4.4, -3.5, 1.25, 1180]], [m.search + 0.4, [0.9, 1.2, 4.35, -2.7, 1.25, 1200]], [m.not - 0.4, [2.1, 1.12, 4.1, -0.2, 1.32, 1250]], [m.not + 0.6, [2.45, 1.12, 3.75, 0.45, 1.36, 1300]], [m.forget + 0.1, [2.5, 1.14, 3.7, 0.4, 1.36, 1300]], [m.who + 0.5, [2.45, 1.2, 3.75, 0.0, 1.36, 1180]], [m.e + 0.4, [2.5, 1.2, 3.65, 0.3, 1.36, 1260]]]); return camera({ eye: [ex, ey, ez], at: [ax, ay, 0], f }); };
export const goldAt = (t, m) => viewAt(t, m).put([GOLDEN[0], GOLDEN[1] - 0.2, -0.02]);
const SHADOW = memo('4a last shadow', () => ({ look: flatLook('#1a0d24'), hair: WHO.you.hair }));
const BARE = { // after the boots · after the hood · after the coat
  look: { ...WHO.you.look },
  grey: { ...WHO.you.look, coat: ['#3a2440', '#c08a8a', '#1a0f22'] },
};
export function lozenges(ctx, t, s, { dust = 0 } = {}) {
  const m = when(s);
  const cam = viewAt(t, m);
  const gold = 1;
  form(ctx, ALL, '#2a1430');
  // the boards of the floor run along the wall
  for (let i = 0; i < 9; i++) {
    const [z0, z1] = [i * 0.5, i * 0.5 + 0.49];
    cam.face(ctx, [[-30, -0.02, z0], [6, -0.02, z0], [6, -0.02, z1], [-30, -0.02, z1]], i % 2 ? '#5a3044' : '#643850', cam.sh([2.6, 0, 0.6], [-5, 0, 2], '#f0a86c', 0.7), cam.sh([-14, 0, 1], [-2, 0, 1], '#1a0d22', 0.8));
  }
  for (let j = 3; j >= -1; j--) for (let i = -17; i <= 5; i++) if ((i + j) % 2 !== 0) lozenge(ctx, cam, i, j, t, m, gold);
  cam.face(ctx, [[-30, 0, 0.02], [6, 0, 0.02], [6, 0.16, 0.02], [-30, 0.16, 0.02]], '#3a1c36', cam.sh([2, 0.2, 0], [-6, 0, 0], '#e09a68', 0.7)); // skirting board
  // where you are
  const T0 = moments(m);
  const stop = (n) => STOPS[n][0];
  const walk = [[m.b - 0.5, stop(0) + 0.5], [T0[1] - 0.24, stop(1) - 0.55], [T0[1] + 0.05, stop(1) - 0.5], [T0[2] - 0.24, stop(2) - 0.5], [T0[2] + 0.05, stop(2) - 0.45], [T0[3] - 0.2, stop(3) - 0.38], [T0[3] + 0.05, stop(3) - 0.35], [m.not + 0.05, 1.5], [m.e + 1, 1.52]];
  const x = glide(t, walk);
  const speed = Math.abs(glide(t + 0.05, walk) - x) / 0.05;
  const state = t < T0[1] ? 0 : t < T0[2] ? 1 : t < T0[3] ? 2 : 3;
  const place = [x, 0, 0.86];
  const [px, py, k] = cam.put(place);
  const h = 1.72 * k;
  const amp = clamp(speed / 0.9);
  // his long shadow on the wall behind him: the gold is in front of him
  const [wx, wy, wk] = cam.put([x - 0.75, 0, 0.03]);
  ctx.save();
  ctx.globalAlpha *= 0.5 * (1 - s2(lin(T0[3] - 0.15, T0[3] + 0.1, t))); // a shadow throws none
  personS(ctx, wx, wy, 1.95 * wk, { ...SHADOW, t, ph: x / 1.03, amp, shade: 0 });
  ctx.restore();
  const back = s2(lin(m.forget - 0.1, m.forget + 0.5, t)); // it turns round to what is lying there
  const grabs = T0.slice(1).findIndex((at) => Math.abs(t - at + 0.1) < 0.42);
  const reach = grabs >= 0 ? s2(1 - Math.abs(t - T0[grabs + 1] + 0.1) / 0.42) : 0;
  const passes = s2(lin(m.not - 0.1, m.not + 0.25, t)) * (1 - back); // the hand goes through the gold
  const through = (at) => (1 - Math.cos(clamp((at - m.not - 0.02) / 1.5) * Math.PI * 3)) / 2; // in on the left, out on the right, back, and through once more
  const clothes = (n) => (n === 3 ? SHADOW.look : n === 0 ? WHO.you.look : { ...BARE.look, shoe: '#c98f6e' });
  const fades = s2(lin(T0[3] - 0.04, T0[3] + 0.3, t)); // the colour goes out of it, only the shadow is left
  const alpha = mix(1, 0.88, s2(lin(T0[3] + 0.3, m.not + 0.5, t)));
  const [gx, gy, gk] = cam.put([GOLDEN[0], GOLDEN[1] - 0.2, 0.1]);
  const to = ([sx, sy]) => [(sx - px) / (h / 1000), (sy - py) / (h / 1000)];
  const handAt = (at) => { const v = through(at); return [gx + mix(-0.5, 0.27, v) * gk, gy + (0.12 - 0.26 * Math.sin(Math.PI * v)) * gk]; };
  const target = passes > 0 ? to([mix(px + 200, handAt(t)[0], passes), mix(py - 0.6 * h, handAt(t)[1], passes)]) : null;
  const holdAt = grabs >= 0 ? cam.put([[-4, -2, 0][grabs] * CELL, 1.3, 0.05]) : null;
  const drawArm = (c, look) => {
    if (target) arm(c, look, [-10, -762], target, { bend: 1, rim: 1, lit: 0.9 });
    else if (reach > 0) arm(c, look, [-10, -762], [mix(110, to(holdAt)[0], reach), mix(-560, to(holdAt)[1], reach)], { bend: 1, rim: 1, lit: 0.9 });
    else arm(c, look, [-10, -762], [120 + 60 * amp * Math.sin((x / 1.03) * 6.283), -500], { bend: 1, rim: 1, lit: 0.9 });
  };
  const figure = (n) => (c) => {
    const look = clothes(n);
    personS(c, px, py, h, { look, hair: WHO.you.hair, hood: n < 2 ? 1 : 0, t, ph: x / 1.03, amp, arms: 'none', turn: mix(1, -1, back), nod: 0.1 + 0.25 * passes - 0.2 * back, l: n === 3 ? 0 : 0.2, r: n === 3 ? 0 : 1, shade: n === 3 ? 0 : 0.8, front: 1 });
    scaled(c, px, py, h / 1000, (q) => drawArm(q, look));
  };
  if (fades < 1) figure(Math.min(state, 2))(ctx);
  if (fades > 0) { // all of the shadow at once, so that no part of it is darker than another
    const picture = sheet(3, figure(3));
    ctx.save();
    ctx.globalAlpha *= fades * alpha;
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
  }
  // the golden one, in front of the hand: it goes in behind the light
  const [ax, ay, ak] = goldAt(t, m);
  halo(ctx, ax, ay, 2.1 * ak, GOLD.base, 0.6 * (1 - dust), { grain: 0.35 });
  scaled(ctx, ax, ay, ak, (c) => goldRoll(c, t, dust));
  if (passes > 0.2) { ctx.save(); ctx.globalAlpha *= 0.72 * passes * alpha; scaled(ctx, px, py, h / 1000, (c) => drawArm(c, SHADOW.look)); ctx.restore(); }
  halo(ctx, ax, ay, 0.8 * ak, GOLD.core, 0.5 * (0.9 + 0.1 * Math.sin(t * 5)) * (1 - dust), { grain: 0.2 });
  if (t > m.not && back < 1) for (let i = 0; i < 34; i++) { // the light flows round the hand like water and closes behind it
    const v = (t * 1.7 + i * 0.618) % 1;
    const born = t - v * 0.55;
    const [hx, hy] = handAt(born);
    const inside = 1 - Math.hypot(hx - gx, hy - gy) / (0.42 * gk);
    if (born < m.not + 0.02 || inside <= 0) continue;
    const side = i % 2 ? 1 : -1;
    form(ctx, circlePts(hx + 26 * Math.sin(i * 2.4) + 0.1 * gk * v, hy + side * (12 + 0.3 * gk * v ** 0.7) + 60 * v * v, (4 + 6 * ((i * 0.37) % 1)) * (1 - v), 9), rgba(i % 3 ? GOLD.light : GOLD.core, (1 - v) * (1 - back)));
  }
  // on „who you are" what you left behind lights up once more
  const call = s2(lin(m.who - 0.15, m.who + 0.3, t)) * (1 - dust);
  if (call > 0) for (const i of [-4, -2, 0]) { const [qx, qy, qk] = cam.put([i * CELL, 1.2, 0]); halo(ctx, qx, qy, 0.95 * qk, WHO.you.look.coat[1], 0.6 * call); }
}
/** Into 4.06: the shelf gets longer to the left and its compartments tilt until they stand on their corners */
export const intoWall = way(0.35, 0.95, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = s2(u);
  before(ctx);
  // lozenge after lozenge opens in the shelf, from the right to the left
  ctx.save();
  ctx.beginPath();
  const [nx, ny, size] = [9, 6, 300];
  for (let j = 0; j <= ny; j++) for (let i = -1; i <= nx; i++) {
    const [x, y] = [i * size * 0.86 + (j % 2) * size * 0.43, j * size * 0.72 - 60];
    const q = s2(lin(0, 0.42, v * 1.5 - 0.62 * (1 - x / W) - 0.2 * Math.abs(y / H - 0.5)));
    if (q <= 0) continue;
    const r = size * 0.92 * q;
    const a = (1 - q) * 0.785;
    for (let c = 0; c < 4; c++) { const w = a + c * 1.5708 - 1.5708; ctx[c ? 'lineTo' : 'moveTo'](x + Math.cos(w) * r, y + Math.sin(w) * r); }
    ctx.closePath();
  }
  ctx.clip();
  after(ctx);
  ctx.restore();
  return null;
});
/** Into 4.07: the golden roll falls to dust under the hand, white as chalk, and behind the dust lies the schoolyard */
export const crumbles = way(0.5, 1.15, (ctx, u, { after, before, t, s }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(s);
  const [gx, gy] = goldAt(t, m);
  const pale = s2(lin(0, 0.4, u));
  lozenges(ctx, t, s, { dust: pale });
  const run = lin(0.22, 1, u) ** 1.5 * 2600;
  const edge = Array.from({ length: 60 }, (_, i) => { // a front of dust that starts at the roll and is blown to the left first
    const a = (i / 60) * 6.2832;
    const r = run * (0.72 + 0.4 * Math.cos(a - 2.7) + 0.09 * Math.sin(a * 5 + 1) + 0.06 * Math.sin(a * 11));
    return [gx + Math.cos(a) * r * 1.15, gy + Math.sin(a) * r * 0.8];
  });
  if (run > 5) {
    ctx.save();
    ctx.beginPath();
    edge.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    after(ctx);
    ctx.restore();
  }
  const random = prng(4711);
  for (let i = 0; i < 420; i++) {
    const [a, q, r, late] = [random() * 6.2832, random(), random(), random()];
    const n = Math.floor((a / 6.2832) * 60);
    const [ex, ey] = edge[n % 60];
    const [x, y] = [mix(gx, ex, 0.86 + 0.22 * q) + 20 * Math.sin(i), mix(gy, ey, 0.86 + 0.22 * q) + 130 * u * u * late + (1 - pale) * -20];
    const size = (3 + 13 * r * r) * Math.min(1, u * 5);
    form(ctx, circlePts(x, y, size, 7, i), rgba(mixHex('#ffe79a', '#fbf4e4', pale), 0.85 - 0.5 * q * u));
  }
  return null;
});
