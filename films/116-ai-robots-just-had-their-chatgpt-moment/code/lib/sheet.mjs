// Writes docs/signs.jpg: everything from signs.mjs with its states and the call that draws it.   node lib/sheet.mjs
import fs from 'node:fs';
import { canvas, H, personF, personS, stage, type, W } from '../../../../bausatz/index.mjs';
import {
  above, battery, BOX, card, cardAt, CAST, cloth, coil, COIL, cup, cupRing, cupTop, dayPlate, drawer, eveningSlice, FRONT, giant, grainsAt, handS, handT, head, kernel, label, LINEN, lunchbox,
  lunchboxTop, mindDisc, openHand, other, page, panCut, PITCH, place, places, POPCORN, popped, popStorm, POSES, remote, robotF, robotS, robotT, SHELL, skillet, steam, tableOn, tomato, TOPS, trail, tv, YOURS,
} from './signs.mjs';

const note = (ctx, text, x, y, options) => type(ctx, text, x, y, { size: 22, font: 'sans', weight: 500, color: '#ffdf9c', align: 'center', ...options });
const small = (ctx, x, y, share, draw) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(share, share);
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};

const panels = {
  'ROBOTS · robotS robotF robotT head mindDisc': (c) => {
    robotS(c, 170, 640, 540, { who: SHELL.flame, lamp: [420, 500], eye: 1, near: { to: [300, -520], pose: 'closed' }, apron: '#23234f', bow: 0.06, nod: 0.3, flow: 0.8, mind: 1 });
    note(c, 'robotS flow .8', 200, 690);
    robotS(c, 460, 640, 540, { who: SHELL.day, lamp: [900, -300], eye: 1, mind: 1, ph: 0.15, amp: 1, look: 0.4 });
    note(c, 'SHELL.day, walks', 460, 690);
    robotS(c, 740, 640, 540, { who: SHELL.moon, lamp: [300, -300], eye: 0.4, ph: 0.4, amp: 1, flip: true, disc: false });
    note(c, 'SHELL.moon, no disc', 740, 690);
    robotF(c, 1020, 640, 540, { who: SHELL.day, lamp: [1500, -300], eye: 1, apron: '#efe6d2', turn: 0.3 });
    note(c, 'robotF', 1020, 690);
    robotF(c, 1280, 640, 540, { who: SHELL.hall, lamp: [1500, -300], back: true, ph: 0.2, amp: 1, apron: '#efe6d2', right: { to: [200, -640], pose: 'flat' } });
    note(c, 'back, SHELL.hall', 1280, 690);
    [1, 0.6, 0, -0.5].forEach((turn, i) => {
      head(c, 1570 + (i % 2) * 230, 160 + Math.floor(i / 2) * 270, 0.95, { who: SHELL.flame, lamp: [1900, 600], turn, mind: 1 });
      note(c, `head turn ${turn}`, 1570 + (i % 2) * 230, 300 + Math.floor(i / 2) * 270);
    });
    robotT(c, 1240, 880, 540, { who: SHELL.day, lamp: [1500, 0], left: { to: [240, -90], pose: 'flat' }, right: { to: [230, 120], pose: 'grab' }, mind: 1 });
    note(c, 'robotT from above', 1250, 1050);
    [0, 0.17, 0.33, 0.5, 0.67, 0.83].forEach((ph, i) => robotS(c, 100 + i * 170, 1030, 300, { who: SHELL.day, lamp: [900, 0], ph, amp: 1 }));
    mindDisc(c, 1640, 850, 110, {});
    note(c, 'mindDisc', 1640, 1010);
  },
  'THE GIANT · giant openHand head(detail 1)': (c) => {
    giant(c, 330, 1010, 920, { who: SHELL.flame, lamp: [760, 640] });
    note(c, 'giant at the stove', 330, 1060);
    head(c, 930, 430, 3.4, { who: SHELL.moon, lamp: [300, 900], turn: -1, angle: -0.12, mind: 1, eye: 1, detail: 1 });
    openHand(c, 1560, 260, 1, { who: SHELL.flame, open: 1, reach: 400 });
    [0.75, 0.5, 0.25, 0].forEach((open, i) => {
      openHand(c, 1130 + i * 230, 900, 0.56, { who: i % 2 ? SHELL.day : SHELL.moon, open, reach: 200 });
      note(c, `open ${open}`, 1130 + i * 230, 1060);
    });
  },
  'HANDS FROM THE SIDE · handS': (c) => Object.keys(POSES).forEach((pose, i) => {
    const [x, y] = [170 + (i % 4) * 470, 150 + Math.floor(i / 4) * 250];
    handS(c, x, y, 1, { who: YOURS, pose, lamp: [300, -300] });
    handS(c, x, y + 530, 1, { who: [SHELL.flame, SHELL.day, SHELL.moon, SHELL.hall][i % 4], pose, lamp: [300, -300], glow: i === 7 ? 1 : 0 });
    note(c, pose, x + 110, y + 130);
  }),
  'HANDS FROM ABOVE · handT': (c) => {
    Object.keys(TOPS).forEach((pose, i) => {
      const [x, y] = [170 + (i % 4) * 470, 150 + Math.floor(i / 4) * 250];
      handT(c, x, y, 1, { who: YOURS, pose, lamp: [x + 300, y - 300] });
      handT(c, x, y + 530, 1, { who: [SHELL.flame, SHELL.day, SHELL.moon, SHELL.hall][i % 4], pose, lamp: [x + 300, y + 230], mirror: i > 3 });
      note(c, pose, x + 110, y + 130);
    });
    handT(c, 1580, 400, 1, { who: YOURS, pose: 'open', palm: true, lamp: [1880, 90] });
    note(c, 'palm: true', 1690, 530);
  },
  'THE TABLE · stage/above → tableOn → cloth, places, place, cardAt, page': (c) => {
    small(c, 20, 80, 0.49, (q) => {
      q.fillStyle = '#3b2f6e';
      q.fillRect(0, 0, W, H);
      const S = stage({ x: -0.9, h: 1.9, d: 2.2, yh: 300, f: 1500 });
      const T = tableOn(S, { at: [0, 0], angle: Math.PI / 2 - 0.12, length: 51 * PITCH, lamp: [6, 4, 12] });
      cloth(q, T, { light: LINEN.dusk });
      places(T, 51, (i, u) => place(q, T, u, { light: 'dusk', fill: i % 3 ? 0 : 0.6, napkins: '#d9893d' }));
      cardAt(q, T, 2.5 * PITCH, 0.3, { text: ['≈ 7 MIN', 'DECEMBER 2026'] });
    });
    small(c, 970, 80, 0.49, (q) => {
      q.fillStyle = '#3b2f6e';
      q.fillRect(0, 0, W, H);
      const S = stage({ x: 1.6, h: 1.55, d: 3.6, yh: 330, f: 1900 });
      const T = tableOn(S, { at: [0, 0], angle: 0, length: 5 * PITCH, lamp: [5, 3, 1] });
      cloth(q, T, { light: LINEN.dusk, hem: 0.3 });
      places(T, 5, (i, u) => place(q, T, u, { light: 'dusk', fill: i % 2 ? 0 : 0.6, napkins: '#d9893d', drop: [1, 1, 1, 0.7, 0.3][i], roll: [0, 0, 0.12, 0, 0.3][i], turn: i === 1 ? 2.6 : 0 }));
      cardAt(q, T, 4.5 * PITCH, 0.3, { text: '≈ 40 SEC' });
      cardAt(q, T, 0.5 * PITCH, 0.3, { text: 'EXPECTED', dashed: true });
    });
    small(c, 20, 630, 0.41, (q) => {
      q.fillStyle = '#0e1a50';
      q.fillRect(0, 0, W, H);
      const S = above({ at: [1.5, 0], k: 560, rot: -0.1 });
      const plates = tableOn(S, { at: [0, 0.55], angle: 0, length: 5 * PITCH, lamp: [-1, 3, 3] });
      cloth(q, plates, { light: LINEN.moon });
      places(plates, 5, (i, u) => place(q, plates, u, { light: 'moon', fill: 0.5 }));
      const sheets = tableOn(S, { at: [0, -0.55], angle: 0, length: 5 * PITCH, lamp: [-1, 3, 3] });
      cloth(q, sheets, { light: LINEN.moon });
      places(sheets, 5, (i, u) => page(q, sheets, u, 0, { light: 'moon', angle: [0.05, -0.04, 0.1, 0, -0.08][i], written: i === 4 ? 0.5 : 1, code: i % 2 }));
    });
    label(c, 'label(): ≈ 7 MIN · π1', 900, 720, { size: 80 });
    Object.entries(LINEN).forEach(([key, light], i) => {
      c.fillStyle = light.ground;
      c.fillRect(900 + i * 160, 760, 140, 60);
      note(c, `LINEN.${key}`, 970 + i * 160, 850);
    });
    card(c, 1040, 1040, 250, { text: ['≈ 7 MIN', 'DECEMBER 2026'] });
    card(c, 1400, 1040, 250, { text: 'EXPECTED', dashed: true });
    note(c, 'card(ctx, x, y, w)', 1700, 980);
  },
  'KITCHEN · cup skillet panCut popped popStorm drawer dayPlate eveningSlice tomato tv': (c) => {
    cup(c, 110, 240, 120, {});
    cup(c, 290, 240, 120, { angle: 1.1 });
    cup(c, 450, 240, 120, { angle: Math.PI, flip: true });
    steam(c, 110, 130, 100, 1.2);
    note(c, 'cup, angle = tipped over', 280, 290);
    cupTop(c, 610, 170, 58, {});
    cupRing(c, 730, 170, 42, { alpha: 1 });
    note(c, 'cupTop, cupRing', 670, 290);
    skillet(c, 1040, 240, 220, { lid: [0, 0, 0], lamp: [1000, 500], hot: 0.6 });
    skillet(c, 1360, 240, 220, { lid: [18, -26, 0.5], flip: true });
    note(c, 'skillet, lid [dx, dy, angle], hot', 1210, 290);
    panCut(c, 330, 600, 420, { grains: grainsAt(26, (g, i) => (i % 7 === 3 ? { pop: 1, dy: -8, dx: 2 } : {})), t: 1 });
    note(c, 'panCut + grainsAt', 330, 660);
    [0, 0.25, 0.6, 1].forEach((open, i) => popped(c, 700 + i * 120, 400, 110, { open, seed: i }));
    [3, 4, 5].forEach((seed, i) => popped(c, 720 + i * 130, 540, 120, { seed, light: POPCORN.night }));
    kernel(c, 1100, 540, 60, { angle: 0.4 });
    note(c, 'popped open 0..1, POPCORN.night, kernel', 880, 640);
    drawer(c, 330, 810, 420, { skew: 0.03 });
    drawer(c, 330, 980, 300, { out: 0.8, chip: false, light: FRONT.dusk });
    note(c, 'drawer skew / out', 330, 1060);
    dayPlate(c, 820, 860, 180, { slice: 0.6 });
    eveningSlice(c, 1200, 960, 190, { thick: 14, angle: 0.2 });
    note(c, 'dayPlate slice .6, eveningSlice', 960, 1065);
    tomato(c, 1260, 440, 150, { turn: 7 });
    tomato(c, 1400, 640, 110, { turn: 40, roll: 0.7 });
    note(c, 'tomato turn = minutes', 1330, 700);
    tv(c, 1700, 600, 330, { t: 0.4, static: 0.35, screen: (q) => { q.fillStyle = '#d79f38'; q.fillRect(0, 0, 62, 47); } });
    note(c, 'tv screen, static, on', 1700, 660);
    small(c, 1460, 760, 0.22, (q) => popStorm(q, 0.45));
    note(c, 'popStorm u .45', 1680, 1040);
  },
  'THINGS · lunchbox coil remote battery trail': (c) => {
    lunchbox(c, 200, 370, 280, {});
    lunchbox(c, 540, 370, 280, { open: 1, inside: (q) => coil(q, [0, 6], [6, -64], 15, { turns: 5 }) });
    lunchbox(c, 860, 370, 240, { open: 0.35 });
    note(c, 'lunchbox open 0..1, inside', 540, 430);
    lunchbox(c, 1160, 370, 210, { light: BOX.plum, tag: 'PAYS LITTLE', dents: 1, angle: -0.06, lift: 20 });
    lunchbox(c, 1430, 370, 210, { light: BOX.slate, tag: 'COOK' });
    lunchbox(c, 1700, 370, 210, { light: BOX.petrol, squash: 0.6 });
    note(c, 'BOX.*, tag, dents, angle, lift, squash', 1430, 430);
    lunchboxTop(c, 200, 590, 230, { angle: 0.2 });
    note(c, 'lunchboxTop', 200, 730);
    coil(c, [420, 710], [420, 490], 46, {});
    coil(c, [560, 710], [560, 640], 46, {});
    coil(c, [680, 700], [900, 560], 40, { light: COIL.cyan, turns: 8 });
    note(c, 'coil + coilOut(t, start)', 640, 780);
    remote(c, 1150, 590, 360, { levers: [[0.4, -0.6], [-0.5, 0.2]], lit: 1 });
    remote(c, 1590, 590, 360, { back: true, batteries: 1, angle: -0.1 });
    battery(c, 1400, 750, 150, { angle: 0.3 });
    note(c, 'remote levers, lit / back, batteries, cover · battery', 1370, 830);
    trail(c, [[100, 900], [300, 830], [420, 950], [250, 1010], [180, 900], [420, 850], [700, 930]], { w: 13 });
    trail(c, [[860, 990], [1060, 870], [1260, 1010], [1560, 910]], { w: 18, from: 0.2, to: 0.9 });
    note(c, 'trail from..to, only for people', 860, 1060);
  },
  'PEOPLE · { ...CAST.you, arms }': (c) => {
    Object.entries(CAST).forEach(([who, wears], i) => {
      personF(c, 130 + i * 236, 560, 440, { ...wears, turn: i % 2 ? -0.4 : 0.4, arms: 'down' });
      note(c, who, 130 + i * 236, 610);
    });
    for (let i = 0; i < 9; i++) personS(c, 120 + i * 210, 1010, 360, { ...other(i), ph: i / 9, amp: 1, arms: 'down' });
    note(c, 'other(0) … other(8)', 960, 1060);
  },
};

const share = 0.62;
const names = Object.keys(panels);
const rows = Math.ceil(names.length / 2);
const [picture, ctx] = canvas(2 * W * share + 12, rows * (H * share + 12));
ctx.fillStyle = '#05081f';
ctx.fillRect(0, 0, picture.width, picture.height);
names.forEach((name, i) => small(ctx, (i % 2) * (W * share + 12), Math.floor(i / 2) * (H * share + 12), share, (c) => {
  c.fillStyle = '#141b52';
  c.fillRect(0, 0, W, H);
  panels[name](c);
  type(c, name, 30, 46, { size: 30, font: 'sans', weight: 700 });
}));
fs.writeFileSync(new URL('../docs/signs.jpg', import.meta.url), picture.toBuffer('image/jpeg', 88));
