// Your best year, and the letter: the company photo between the panes (5.17), the competitor across the street and the row of doors (5.18), the letter (5.19 to 5.21).
import { art, blob, form, halo, lin, mix, mixHex, orb, P, personF, personS, personT, rgba, ring, s2, sh, STRIDE, trace, type, words, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, machine, placed, showerDoor, SHOWER, stamp, WHO } from './signs.mjs';
import { extra } from './s3b_parts.mjs';
import { filmed, inside, longShadow, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { becomes, night, PRINT, SEA, sheet, smallPrint, under } from './s5b_parts.mjs';

// ── 5.17, 5.18 · the photo, the street, the year ──
const PANES = [380, 1540]; // the seam from 5.16: middle x, y 470, 420 px wide
const GATE = [-46, -60, 2012, 1066]; // the open side of your hall, we look into it from the street
const GROUND = 1006;
const HALL = { x0: -760, x1: 2680, top: -760 };
const OTHER = { x0: 3420, x1: 5820, top: -560 };
const photoHall = () => night('photo hall', 2012, 1066, [[1006, 420, 520, 1.4, 0.62], [1006, 960, 300, 3, 0.2]], { seed: 517 });
const streetSky = () => night('street sky', 8200, 5600, [[1500, 3500, 1500, 1.8, 0.5], [6000, 3700, 1100, 1.4, 0.32]], { seed: 518, den: 0.25 });
/** The town of factories behind the two, with their chimneys, and a low moon */
const works = () => art('129f works', 8200, 2920, (c) => { // origin −1700 / −1900
  const v = chances(521, 80);
  halo(c, 4720, 900, 890, '#7fd6c4', 0.4); // stays inside the plate, or its edge shows in the sky
  form(c, (q) => q.arc(4720, 900, 330, 0, 7), '#bfe6d2', sh(4300, 500, 4800, 1000, '#fffbe2', 0.8), sh(5150, 1300, 4760, 900, '#3f8d8a', 0.8));
  for (const [row, base] of [[0, '#123250'], [1, '#0d2440']].map(([r, col]) => [r, col])) for (let i = 0; i < 17; i++) {
    const n = row * 17 + i;
    const [x, w, h] = [i * 500 - 100 * row, 380 + 260 * v[n], 900 + 620 * v[n + 34] - 260 * row];
    form(c, rect(x, 2920 - h, w, h), base, sh(x - 20, 2920 - h - 40, x + w * 0.5, 2920 - h + 420, '#2b7c84', 0.4 - 0.15 * row));
    if (i % 3 === 0) { form(c, [[x + 60, 2920 - h - 620], [x + 150, 2920 - h - 620], [x + 180, 2920 - h + 10], [x + 30, 2920 - h + 10]], base, sh(x + 20, 0, x + 110, 0, '#3f8d8a', 0.5)); }
    for (let k = 0; k < 7; k++) if (v[(n * 7 + k * 3) % 80] > 0.62) form(c, rect(x + 50 + k * 46, 2920 - h + 110 + 90 * (k % 3), 26, 44), v[(n + k) % 80] > 0.5 ? '#e0b060' : '#2b5a78');
  }
}, 0.25);
const facade = (key, { x0, x1, top }, gate, sign) => art(`129f facade ${key}`, x1 - x0 + 80, GROUND - top + 60, (c) => { // origin x0 − 40 / top − 60
  c.translate(40 - x0, 60 - top);
  const wall = (q) => { trace(q, rect(x0, top, x1 - x0, GROUND - top)); if (gate) { const [x, y, w, h] = gate; trace(q, [[x, y], [x, y + h], [x + w, y + h], [x + w, y]]); } };
  form(c, wall, '#16304c', sh(gate ? 960 : x1 + 100, GROUND, gate ? 960 : x0, top + 200, '#3f8d8a', 0.42), sh(0, top - 60, 0, top + 380, '#0a1730', 0.85));
  for (let y = top + 60; y < GROUND; y += 74) form(c, rect(x0, y, x1 - x0, 5), rgba('#081226', 0.4));
  if (gate) c.clearRect(gate[0], gate[1], gate[2], gate[3]);
  form(c, rect(x0 - 30, top - 34, x1 - x0 + 60, 50), '#23496a', sh(0, top - 40, 0, top + 8, '#a9e4d2', 0.7));
  if (gate) { const [x, y, w, h] = gate; form(c, (q) => { q.rect(x - 44, y - 44, w + 88, h + 44); trace(q, [[x, y], [x, y + h], [x + w, y + h], [x + w, y]]); }, '#3a5f78', sh(0, y - 50, 0, y + 10, '#d8fff0', 0.7), sh(x + w + 60, 0, x + w - 40, 0, '#0a1730', 0.6)); }
  const mid = (x0 + x1) / 2;
  form(c, (q) => q.roundRect(mid - sign.w / 2, sign.y - 250, sign.w, 330, 18), '#0f2440', sh(0, sign.y - 260, 0, sign.y, '#4f8fa0', 0.6));
  type(c, sign.text, mid, sign.y, { size: sign.size, align: 'center', color: P.g1 });
}, 0.5);
const drawFacade = (ctx, key, place, gate, sign) => ctx.drawImage(facade(key, place, gate, sign), place.x0 - 40, place.top - 60, place.x1 - place.x0 + 80, GROUND - place.top + 60);
const PEOPLE = [[-300, 0], [-205, 1], [-105, 0], [105, 0], [205, 1], [300, 0], [-155, 2], [155, 2]].map(([x, row], i) => ({ x: 960 + x, row, i })); // your people from before. row 2 = on the bench behind
const YEAR = [230, 290, 370, 480, 620, 800].reduce((list, w) => { const x = list.length ? list.at(-1).x + list.at(-1).w / 2 + w / 2 + 34 : HALL.x0 + 160 + w / 2; return [...list, { x, w, h: w * (SHOWER.h / SHOWER.w) }]; }, []);
const LAST = YEAR.at(-1);
const grownAt = (i, t, s) => { const from = s.w('it turned') + 0.02 + 0.11 * i; return lin(from, from + 0.34, t); };
const camera = (ctx) => { // the photographer's camera on its tripod, from behind. origin on the floor
  for (const x of [-130, 20, 150]) form(ctx, [[-14, -420], [14, -420], [x + 9, 40], [x - 9, 40]], '#0a1a30', sh(x + 30, 0, x - 10, 0, '#3f8d8a', 0.45));
  form(ctx, (q) => q.roundRect(-96, -590, 192, 170, 16), '#0d2038', sh(110, -600, -10, -500, '#5fb6ac', 0.7));
  form(ctx, (q) => q.roundRect(-58, -556, 116, 92, 8), '#050b18');
  form(ctx, (q) => q.ellipse(66, -640, 46, 40, 0, 0, 7), '#23496a', sh(110, -690, 40, -630, '#d8fff0', 0.8));
  form(ctx, rect(58, -606, 14, 26), '#0d2038');
};
export const yearShot = filmed(track((s) => [[s.a - 0.7, 960, 540, 1], [s.a + 0.72, 960, 540, 1], [s.w('replace') + 0.35, 960, 556, 1.1], [s.w('Your competitor') - 0.05, 968, 550, 1.08, (u) => u], [s.w('bought the') + 0.35, 2530, 60, 0.285], [s.w('bought the', 1) + 0.25, 2480, 90, 0.292, (u) => u], [s.w('the best') + 0.25, 1500, -960, 0.42], [s.w('ever had') + 0.1, LAST.x - 90, HALL.top - LAST.h / 2 + 30, 0.6], [s.b + 0.7, LAST.x - 40, HALL.top - LAST.h / 2 + 30, 0.64, (u) => u]]), (ctx, t, s) => {
  const [flash, theirs, mine] = [s.w('replace') - 0.12, s.w('bought the') - 0.1, s.w('bought the', 1) - 0.12];
  const out = t > s.w('Your competitor') - 0.3;
  if (out) {
    ctx.drawImage(streetSky(), -1700, -4000, 8200, 5600);
    ctx.drawImage(works(), -1700, -1900, 8200, 2920);
  }
  form(ctx, rect(-1700, GROUND - 2, 8200, 1200), '#0b1a30', sh(960, GROUND - 20, 960, GROUND + 420, '#2b7c84', 0.5), sh(0, GROUND + 1200, 0, GROUND + 500, SEA.ink, 0.9)); // the street lies in front of the gate from the start
  // inside your hall
  ctx.drawImage(photoHall(), GATE[0], GATE[1]);
  const v = chances(519, 40);
  ctx.drawImage(art('129f photo doors', 2240, 700, (c) => { c.translate(160, -120); for (let i = 0; i < 7; i++) showerDoor(c, 130 + i * 290, 430 + 26 * (i % 2), 250, { squash: 0.1 + 0.5 * v[i], den: 1 }); }, 1), -160, 120, 2240, 700);
  form(ctx, rect(GATE[0], 830, GATE[2], GATE[3] - 890), '#0f2c40', sh(960, 820, 960, 960, '#6fc4b4', 0.65), sh(0, 1016, 0, 930, '#071226', 0.7));
  const cyan = lin(mine, mine + 0.5, t);
  halo(ctx, 960, 420, 900, P.amber, 0.24 * (1 - cyan));
  halo(ctx, 960, 420, 1300, P.c1, 0.4 * cyan);
  // the machines come down on rods and take the places
  [[520, 330, 150], [960, 250, 170], [1400, 330, 150]].forEach(([x, y, r], i) => {
    const come = xo(lin(mine + 0.12 * i, mine + 0.75 + 0.12 * i, t));
    if (come <= 0) return;
    const at = mix(-400, y, come) + 8 * Math.sin(t * 1.4 + i);
    form(ctx, rect(x - 9, -400, 18, at + 400 - r), '#2c5a78', sh(x - 12, 0, x + 4, 0, '#c9fff0', 0.6));
    machine(ctx, x, at, r, { t: t + i, glow: 0.7, den: 1 });
  });
  form(ctx, rect(690, 846, 540, 26), '#5d4738', sh(0, 842, 0, 870, '#f0c890', 0.8)); // the bench for the row behind
  for (const x of [716, 1190]) form(ctx, rect(x, 870, 20, 74), '#3b2c30');
  // they leave through the gate, along the street
  const leave = (i) => Math.max(0, t - mine - 0.32 - 0.13 * Math.abs(PEOPLE[i].x - 700) / 100);
  [...PEOPLE].sort((a, b) => a.row % 2 - b.row % 2 || b.row - a.row).forEach(({ x, row, i }) => {
    const foot = row === 2 ? 852 : row === 1 ? 962 : 928;
    const high = row === 2 ? 480 : 500;
    const gone = leave(i);
    under(ctx, x - gone * 560, Math.max(foot, 926) + 4, 74, 0.4);
    if (gone <= 0) { extra(ctx, `f photo ${i}`, x, foot, high, 0.008 * Math.sin(t * 1.1 + i), (c) => personF(c, 0, 0, 1000, { t: 0, ...crowd(i + 2), turn: 0.3 * Math.sign(960 - x), arms: i % 3 === 0 ? 'pocket' : 'down', l: 0.75, r: 0.75, shade: 0.6 })); return; }
    const turn = lin(0, 0.2, gone);
    const walked = Math.max(0, gone - 0.12) * 620;
    if (turn < 1) personT(ctx, x - walked, mix(foot, 962, turn), high, { t, ...crowd(i + 2), side: -1, u: 1 - turn, l: 0.7, r: 0.7 });
    else personS(ctx, x - walked, mix(962, 1040, lin(200, 900, walked)), high, { t, ...crowd(i + 2), flip: true, ph: walked / (STRIDE * high), amp: 1, arms: 'carry', hold: 1, nod: -0.3, l: 0.7, r: 0.4, load: (c, lx, ly, lw, lh) => form(c, rect(lx - lw / 2, ly, lw, lh * 0.8), '#a77a4e', sh(lx - lw, ly - 10, lx, ly + lh, '#eac593', 0.8)) });
  });
  under(ctx, 960, 988, 90, 0.45);
  personF(ctx, 960, 984, 560, { t, turn: 0.12 * Math.sin(t) - 0.6 * lin(mine + 0.4, mine + 0.9, t), arms: 'down', nod: 0.15, l: 0.85, r: 0.85, shade: 0.55 });
  PANES.forEach((x) => showerDoor(ctx, x, 470, 420, { glow: 0.25, den: 1.5 }));
  placed(ctx, 640 - 130 * lin(s.a + 0.7, flash, t), 1130, 0.86, 0, camera);
  const burst = t > flash ? Math.exp(-6 * (t - flash)) * lin(flash, flash + 0.07, t) : 0;
  if (burst > 0.01) { halo(ctx, 610, 590, 1500, '#fff6da', 0.85 * burst); halo(ctx, 960, 560, 1100, '#fff6da', 0.5 * burst); }
  if (!out) return;
  // the street: your house front, and theirs
  halo(ctx, 960, 1160, 1500, mixHex('#7fd6c4', P.c1, Math.round(cyan * 8) / 8), 0.35 * lin(s.w('Your competitor') - 0.3, s.w('Your competitor') + 0.4, t), { flat: 0.2 });
  drawFacade(ctx, 'yours', HALL, GATE, { text: 'SHOWER DOORS', y: -330, size: 280, w: 2000 });
  drawFacade(ctx, 'theirs', OTHER, null, { text: 'ALSO SHOWER DOORS', y: -140, size: 190, w: 1840 });
  for (let i = 0; i < 6; i++) {
    const x = OTHER.x0 + 150 + i * 366;
    const on = lin(theirs + 0.07 * i, theirs + 0.07 * i + 0.2, t);
    form(ctx, rect(x, 190, 280, 600), '#0a1a30', sh(x, 180, x + 200, 500, '#23496a', 0.6));
    if (on > 0) { halo(ctx, x + 140, 480, 560, P.c1, 0.45 * on); inside(ctx, rect(x, 190, 280, 600), (c) => { c.globalAlpha *= on; form(c, rect(x, 190, 280, 600), '#0e4a66', orb(x + 140, 480, 380, P.c1, 0.8)); machine(c, x + 140, 470 + 12 * Math.sin(t * 2 + i), 112, { t: t + i, glow: 0.4, den: 0.5 }); }); }
    form(ctx, rect(x + 134, 190, 12, 600), '#16304c');
  }
  halo(ctx, 4600, 1140, 1200, P.c1, 0.3 * lin(theirs, theirs + 0.6, t), { flat: 0.2 });
  // the year: every door taller than the one before
  YEAR.forEach(({ x, w, h }, i) => {
    const up = grownAt(i, t, s);
    if (up <= 0) return;
    const high = xo(up) + 0.03 * ring(t - s.w('it turned') - 0.02 - 0.11 * i - 0.25, 3, 6);
    halo(ctx, x, HALL.top - h * 0.45, h * 0.95, P.amber, (0.18 + 0.07 * i) * up);
    inside(ctx, rect(x - w, HALL.top - 40 - h * 1.3, 2 * w, h * 1.3 + 12), (c) => showerDoor(c, x, HALL.top - 30 - h / 2 + h * (1 - high), w, { den: 1.5 }));
  });
  if (grownAt(5, t, s) > 0) placed(ctx, LAST.x, HALL.top - 30 - LAST.h / 2, 1, 0, (c) => [['BEST', 'the best', 0.32], ['YEAR', 'best year', 0.45], ['EVER', 'ever had', 0]].forEach(([w, at, late], i) => words(c, t, [{ w, t: s.w(at) + late }], -40, -250 + i * 290, { size: 258, align: 'center', color: P.cream })));
}, (t, s) => [960, 470, 1350, 0.35]);
const yearDoor = yearShot.on(rect(LAST.x - LAST.w / 2, HALL.top - 30 - LAST.h, LAST.w, LAST.h));

// ── 5.19 to 5.21 · the letter ──
const LETTER = { x: 1190, y: 480, w: 640, h: 860, rot: 0.03 };
const BARS = [0.16, 0.24, 0.34, 0.5, 0.72, 1]; // the year once more, in print
const barsAt = (i) => [58 + i * 90, 700 - 380 * BARS[i], 78, 380 * BARS[i]];
const CUT = [[322, 700], [322, 470], [412, 470], [412, 390], [502, 390], [502, 284], [608, 284], [608, 700]]; // the large piece of it
const letterPage = (c) => { // 640 × 860
  form(c, rect(0, 0, 640, 860), '#e2d6b8', sh(-60, -60, 420, 520, '#fff8e4', 0.7), sh(700, 920, 330, 420, '#8d7f96', 0.6));
  type(c, 'TO: THE OWNER', 54, 100, { size: 76, color: PRINT });
  smallPrint(c, 58, 136, 460, 3, { step: 24 });
  type(c, 'YOUR YEAR', 56, 262, { size: 64, color: '#7a5a2a' });
  BARS.forEach((_, i) => { const [x, y, w, h] = barsAt(i); form(c, rect(x, y, w, h), P.g3, sh(x - 6, y - 20, x + 50, y + h * 0.7, P.g1, 0.9), sh(x + w + 10, 0, x + 40, 0, P.g4, 0.6)); });
  form(c, rect(48, 704, 548, 5), PRINT);
  smallPrint(c, 58, 740, 520, 4, { step: 26, seed: 3 });
};
const pieceArt = (c) => inside(c, CUT, (q) => letterPage(q));
const letterHall = () => night('letter hall', 2700, 1500, [[1500, 420, 640, 1.2, 0.62], [900, 1190, 420, 3, 0.25]], { seed: 519 });
const YOU = { x: 610, y: 948, h: 600 };
/** The folds where the paper gives way under his fist: [1 = lies in the light, corners from the fist on …] */
const CREASES = [[0, [0, 0], [96, -64], [150, -20], [60, 8]], [1, [0, 0], [40, -130], [104, -176], [96, -64]], [1, [96, -64], [104, -176], [236, -150], [150, -20]], [0, [0, 0], [60, 8], [128, 66], [54, 120]], [1, [60, 8], [150, -20], [262, 38], [128, 66]], [0, [128, 66], [262, 38], [330, 120], [170, 164]], [1, [54, 120], [128, 66], [170, 164], [84, 236]]];
const crushAt = (t, s) => lin(s.w('furious') - 0.12, s.w('furious') + 0.32, t);
export const rosette = (c, size, text = true) => placed(c, 0, 0, size / 100, 0, (q) => { // origin in its middle, 100 = its width
  for (const side of [-1, 1]) form(q, [[side * 4, 24], [side * 30, 30], [side * 44, 108], [side * 26, 96], [side * 16, 114]], P.g4, sh(side * 4 - 20, 20, side * 40, 90, P.g2, 0.8));
  form(q, Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.283; const r = i % 2 ? 50 : 43; return [r * Math.cos(a), r * Math.sin(a)]; }), P.g3, sh(-50, -50, 20, 20, P.g1, 0.9), sh(56, 56, 6, 6, P.g5, 0.6));
  form(q, (k) => k.arc(0, 0, 34, 0, 7), '#f3e2b0', sh(-36, -36, 20, 20, '#fffbe6', 0.8));
  if (text) { type(q, 'BEST', 0, -2, { size: 23, align: 'center', color: PRINT }); type(q, 'YEAR', 0, 19, { size: 23, align: 'center', color: PRINT }); }
});
const ticket = (c) => { // 300 × 170, origin in the middle
  form(c, rect(-146, -78, 300, 170), rgba('#2a1420', 0.4));
  form(c, rect(-150, -85, 300, 170), '#ece1c4', sh(-160, -100, 60, 60, '#fffaf0', 0.8), sh(170, 100, 20, 10, '#9a8c9c', 0.5));
  form(c, rect(-150, -85, 300, 26), '#2b7c84');
  type(c, 'PENALTY', 0, 8, { size: 68, align: 'center', color: PRINT });
  smallPrint(c, -120, 34, 240, 3, { step: 15, thick: 5 });
};
const slapAt = (t, s) => lin(s.w('punished') - 0.22, s.w('punished') + 0.02, t) ** 2;
const TICKET = { x: -6, y: -530, w: 0.86, rot: -0.13 }; // on his coat, in units of the body
export const letterShot = filmed(track((s) => [[s.a - 0.7, 1130, 500, 1.0], [s.w('wants a') - 0.1, 1080, 520, 1.03, (u) => u], [s.w('of that') + 0.1, 1030, 530, 1.04], [s.w('furious') + 0.35, 910, 512, 1.13], [s.w('being') + 0.1, YOU.x + 96, 606, 1.74], [s.b + 0.7, YOU.x + 60, 598, 1.88, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(letterHall(), -300, -160);
  const v = chances(520, 40);
  for (let i = 0; i < 9; i++) showerDoor(ctx, -120 + i * 290, 560, 230, { squash: 0.2 + 0.6 * v[i], den: 0.5 });
  form(ctx, rect(-300, 780, 2700, 560), '#0c2136', sh(1200, 760, 1180, 980, '#5fb0a6', 0.6), sh(0, 1300, 0, 1000, SEA.ink, 0.8));
  const cut = settle(s.w('large') - 0.05, s.w('that year') + 0.25, t);
  const crush = crushAt(t, s);
  const shake = crush * 0.012 * Math.sin(t * 27) * (1 - lin(s.w('furious') + 0.4, s.w('furious') + 1, t));
  // its shadow falls towards us
  form(ctx, [[LETTER.x - 300, 936], [LETTER.x + 320, 930], [LETTER.x + 180, 1180], [LETTER.x - 560, 1180]], rgba('#040a18', 0.45 * (1 - lin(s.w('think') - 0.3, s.w('being'), t))));
  halo(ctx, LETTER.x + 40, 430, 860, '#a9e4d2', 0.32);
  const drop = lin(s.w('think') - 0.3, s.w('being') + 0.2, t) ** 2; // he lets go of it, it falls out of the picture
  if (drop < 1) placed(ctx, LETTER.x + 160 * drop, LETTER.y + 1000 * drop, 1, LETTER.rot + shake + 0.3 * drop, (c) => {
    c.translate(-LETTER.w / 2, -LETTER.h / 2);
    const hold = 508; // here he grips it
    const edge = [[0, 0], [640, 0], [640, 860], [0, 860], [0, hold + 150], [34 * crush, hold + 70], [70 * crush, hold], [30 * crush, hold - 60], [0, hold - 130]];
    inside(c, (q) => { trace(q, edge); if (cut > 0) trace(q, CUT.toReversed()); }, (q) => {
      stamp(q, 'owner letter', 640, 860, letterPage, 0, 0, 1, 1.5);
      if (crush > 0) for (const [i, [tone, ...facet]] of CREASES.entries()) { const out = s2(lin(0.03 * i, 0.4 + 0.03 * i, crush)); if (out > 0) form(q, facet.map(([px, py]) => [70 + px * out, hold + py * out]), rgba(tone ? '#fffdf2' : '#7d6f8c', tone ? 0.55 : 0.3)); }
    });
    { c.save(); Object.assign(c, { strokeStyle: PRINT, lineWidth: 4, lineCap: 'butt' }); c.setLineDash([14, 10]); c.lineDashOffset = 0; c.globalAlpha *= lin(s.w('wants a') - 0.1, s.w('wants a') + 0.2, t) * (1 - 0.65 * cut); c.beginPath(); trace(c, CUT); c.stroke(); c.restore(); }
    const taken = lin(s.w('furious') - 0.55, s.w('furious') + 0.25, t) ** 2; // then it is gone for good
    if (cut > 0 && taken < 1) placed(c, 465 + 330 * cut + 1000 * taken, 500 - 90 * cut - 260 * taken, 1 + 0.12 * cut, 0.16 * cut + 0.02 * Math.sin(t * 1.4), (q) => { // the piece goes away
      q.translate(-465, -500);
      form(q, CUT.map(([x, y]) => [x + 16 * cut, y + 20 * cut]), rgba('#040a18', 0.4 * cut));
      stamp(q, 'owner letter piece', 640, 860, pieceArt, 0, 0, 1, 1.5);
      words(q, t, [{ w: 'A LARGE', t: s.w('large') + 0.1 }], 600, 600, { size: 64, align: 'right', color: PRINT });
      words(q, t, [{ w: 'PIECE', t: s.w('piece') + 0.05 }], 600, 666, { size: 64, align: 'right', color: PRINT });
    });
  });
  // you: first you look up at it, then you grip it, then you turn to us
  const { x, y, h } = YOU;
  const k = h / 1000;
  const turn = settle(s.w('think') - 0.3, s.w('being') + 0.15, t);
  const grip = settle(s.a - 0.1, s.a + 0.5, t) * (1 - settle(s.w('think') - 0.35, s.w('think') + 0.05, t));
  longShadow(ctx, x, y, h, -0.95, 0.26, '#040a18', 0.5);
  const bristle = crush * (1 - turn) * 3 * Math.sin(t * 31);
  const reach = [x + 262 * grip * 0.98 + 60 * (1 - grip) + 34 * crush, y - 0.62 * h + 60 * (1 - grip)];
  if (turn <= 0) personS(ctx, x + bristle, y, h, { t, arms: grip > 0.02 ? 'none' : 'down', nod: 0.45 - 0.5 * crush, lean: 0.12 - 0.2 * crush, l: 0.35, r: 1, front: 1, shade: 0.7 });
  else personT(ctx, x, y, h, { t, side: 1, u: turn, nod: -0.15 * turn - 0.4 * slapAt(t, s) * turn, l: 0.4, r: 1 });
  const chest = [x + mix(70, 46, turn) * k, y - 676 * k];
  placed(ctx, ...chest, 1, 0.05 * Math.sin(t * 2), (c) => { c.scale(mix(0.4, 1, turn), 1); rosette(c, 236 * k, turn > 0.5); });
  if (grip > 0.02 && turn <= 0) sleeveArm(ctx, [[x + 12 * k, y - 765 * k], [mix(x + 40 * k, mix(x, reach[0], 0.48), grip), mix(y - 560 * k, reach[1] + 60 * k, grip)], reach], h, WHO.you.look, { lit: 0.45 });
  const slap = slapAt(t, s);
  if (slap > 0) placed(ctx, x + TICKET.x * k + 320 * (1 - slap), y + TICKET.y * k - 200 * (1 - slap), TICKET.w * k * mix(2.1, 1, slap) * (1 + 0.05 * ring(t - s.w('punished') - 0.02, 5, 9)), TICKET.rot - 0.7 * (1 - slap), ticket);
}, (t, s) => [960, 470, 1300, 0.5]);
const letterOutline = letterShot.on(rect(LETTER.x - LETTER.w / 2, LETTER.y - LETTER.h / 2, LETTER.w, LETTER.h));
/** The ticket on your coat, for the way out: its lower half under the word */
export const ticketOutline = letterShot.on(() => { const k = YOU.h / 1000; const [cx, cy] = [YOU.x + TICKET.x * k, YOU.y + TICKET.y * k]; const [cos, sin] = [Math.cos(TICKET.rot), Math.sin(TICKET.rot)]; return [[-150, -85], [150, -85], [150, 85], [-150, 85]].map(([px, py]) => [cx + (px * cos - py * sin) * TICKET.w * k, cy + (px * sin + py * cos) * TICKET.w * k]); });
/** The tallest door turns into the letter */
export const doorToLetter = becomes({
  from: yearDoor, to: letterOutline, lead: 0.5, dur: 1.15,
  paint(ctx, { x, y, w, h }, share) {
    placed(ctx, x, y, 1, LETTER.rot * share, (c) => {
      if (share < 0.72) { form(c, rect(-w / 2, -h / 2, w, h), rgba('#0b1d36', 1 - s2(lin(0.55, 0.72, share)))); c.save(); c.scale(w / SHOWER.w, h / SHOWER.h); showerDoor(c, 0, 0, SHOWER.w, { den: 1.5 }); c.restore(); }
      const last = 1 - lin(0.04, 0.4, share); // what stood on the door goes, it does not vanish
      if (last > 0) { c.save(); c.scale(w / 800, w / 800); ['BEST', 'YEAR', 'EVER'].forEach((word, i) => type(c, word, -40, -250 + i * 290, { size: 258, align: 'center', color: P.cream, a: last })); c.restore(); }
      c.save();
      c.globalAlpha *= settle(0.15, 0.7, share);
      c.scale(w / 640, h / 860);
      c.translate(-320, -430);
      stamp(c, 'owner letter', 640, 860, letterPage, 0, 0, 1, 1.5);
      c.restore();
    });
  },
});
