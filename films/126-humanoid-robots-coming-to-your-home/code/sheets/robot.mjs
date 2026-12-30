// The machines on one sheet, under every picture the options that make it: node sheets/robot.mjs writes docs/robot.jpg
import fs from 'node:fs';
import { canvas, form, halo, P, personF, type } from '../../../../bausatz/index.mjs';
import { WHO } from '../lib/look.mjs';
import { ARM, chestDoor, giant, giantAt, giantBack, giantBelow, giantHead, pilot, pole, POSE, RUNG, thread, wipe } from '../lib/robot.mjs';
import { brush } from '../lib/things.mjs';

const WIDE = 2400;
const T = 1;
const day = { l: 1, r: 0.35, shade: 0.55, t: T, ground: 1 };
const against = { l: 1, r: 0.9, shade: 1, light: '#ffe39a', t: T };

// ── things in his hand: origin in the grip, the handle along y, its head at −y ──
const toiletBrush = (c) => brush(c, 0, -75, 235, { roll: -90, loose: 0.35, l: 0.9, r: 0.9, shade: 0.5 });
const board = (c) => {
  form(c, (q) => q.roundRect(-75, -170, 150, 200, 8), '#c98a4a');
  form(c, (q) => q.rect(-62, -150, 124, 166), P.cream);
};
const pen = (c) => form(c, (q) => q.roundRect(-4, -20, 8, 90, 4), P.navy);
const level = (c) => {
  form(c, (q) => q.roundRect(-13, -170, 26, 340, 6), P.g2);
  form(c, (q) => q.roundRect(-8, -26, 16, 52, 6), P.c1);
};
const case_ = (c) => form(c, (q) => q.roundRect(-70, 8, 140, 110, 12), '#8a4f33');

// ── grounds ──
const gold = (c, x, y, w, h) => {
  form(c, (q) => q.rect(x, y, w, h), P.g3);
  halo(c, x + w / 2, y + h * 0.4, w * 0.75, P.g1, 0.9);
};
const night = (c, x, y, w, h) => form(c, (q) => q.rect(x, y, w, h), '#0c1440');
const ultra = (c, x, y, w, h) => form(c, (q) => q.rect(x, y, w, h), P.ultra);

/** One cell of him: options, what is written below it, and the picture numbers it is for */
const him = (options, code, shots = '', { size = 330, dx = 0, ground = null } = {}) => ({ code: ['giant', ...code], shots, ground, draw: (c, x, y) => giant(c, x + dx, y, size, { ...day, ...options }) });
const free = (code, shots, draw, ground = null) => ({ code, shots, draw, ground });
const inHand = { ...ARM.brush, holds: toiletBrush };

const ROWS = [
  { title: 'giant(ctx, x, y, h, { t, yaw, l, r, shade, light, ground, eyes, … })   x, y = floor under him, h = his height', cols: 10, high: 440, cells: [
    him({}, ['yaw 0'], 'H.20 1.32 2.42 5.29'), him({ yaw: 45, eyes: 1 }, ['yaw 45 · eyes 1', 'eyes only with a person inside'], '3.46'), him({ yaw: 90 }, ['yaw 90'], '3.04 5.13'), him({ yaw: 135 }, ['yaw 135']), him({ yaw: 180 }, ['yaw 180']), him({ yaw: -45, think: 1 }, ['yaw -45 · think 1', 'software thinks'], ''),
    him({ yaw: 90, ph: 0.06, amp: 1 }, ['yaw 90 · amp 1', 'ph = way / (GIANT_STRIDE * h)'], '3.04 5.13'), him({ yaw: 180, ph: 0.3, amp: 1 }, ['yaw 180 · amp 1 · ph .3'], '2.64'),
    him({ yaw: 20, shade: 1, l: 1, r: 0.9, light: '#ffe39a', eyes: 1 }, ['shade 1 · l 1 · r .9', "light '#ffe39a', against the light"], 'H.01', { ground: gold }), him({ yaw: 20, l: 0.25, r: 1, light: '#ffd08a' }, ["l .25 · r 1 · light '#ffd08a'", 'evening from the right'], '3.04', { ground: night }),
  ] },
  { title: '…POSE.name   with an arm of your own: right: { ...ARM.brush, holds: (ctx) => … }', cols: 10, high: 440, cells: [
    him({ yaw: 40, turn: -0.9, eyes: 1, ...POSE.brush, right: inHand }, ['yaw 40 · turn -.9', '...POSE.brush'], 'H.01', { size: 285, dx: -15 }), him(POSE.wave, ['...POSE.wave'], '', { size: 285, dx: -25 }), him({ yaw: 25, ...POSE.hello }, ['yaw 25 · ...POSE.hello'], '4.67', { size: 285, dx: -30 }), him({ yaw: -30, ...POSE.offer }, ['yaw -30 · ...POSE.offer']), him(POSE.hip, ['...POSE.hip']),
    him({ yaw: 180, ...POSE.behind }, ['yaw 180 · ...POSE.behind'], '1.42'), him({ yaw: 10, ...POSE.level, right: { ...ARM.show, holds: level } }, ['yaw 10 · ...POSE.level'], '5.46', { size: 285 }), him({ ...POSE.clipboard, left: { ...ARM.board, holds: board }, right: { ...ARM.note, holds: pen } }, ['...POSE.clipboard'], '1.40'),
    him({ right: ARM.stop }, ['right: ARM.stop']), him({ left: { ...ARM.carry, holds: case_ }, right: ARM.chest }, ['left: ARM.carry', 'right: ARM.chest'], '', { dx: 20 }),
  ] },
  { title: 'bending, sitting, falling   bow, tip, lean in radians · crouch, sit, fours 0..1 · seat = height of the seat in his units', cols: 10, high: 440, cells: [
    him({ yaw: 60, ...POSE.bowl }, ['yaw 60 · ...POSE.bowl'], '1.07 1.11', { dx: -30, size: 310 }), him({ yaw: 60, ...POSE.scrub }, ['yaw 60 · ...POSE.scrub', 'best at yaw 50 to 90'], '1.14', { dx: -75, size: 235 }), him({ yaw: 180, ...POSE.sink }, ['yaw 180 · ...POSE.sink'], '5.45'), him({ yaw: 30, ...POSE.stoop }, ['yaw 30 · ...POSE.stoop'], '5.52', { dx: -20 }),
    him({ yaw: 70, ...POSE.press }, ['yaw 70 · ...POSE.press', 'right.on = spot of the button'], '5.56', { dx: -40 }), him({ yaw: 30, ...POSE.sit }, ['yaw 30 · ...POSE.sit'], '3.19 5.47'), him({ yaw: 20, ...POSE.lap }, ['yaw 20 · ...POSE.lap', 'a bucket between his hands'], '5.40'), him({ yaw: 180, ...POSE.kerb }, ['yaw 180 · ...POSE.kerb'], '5.55'),
    him({ yaw: 180, right: wipe(0.15) }, ['yaw 180 · right: wipe(u)'], '1.16 2.60', { dx: 25, size: 290 }), him({ yaw: 90, tip: 1.1, ground: 0 }, ['yaw 90 · tip 0..1.5'], '3.49', { dx: -95, size: 260 }),
  ] },
  { title: 'mode   ·   chest: { … }   ·   giantAt(x, y, h, same options) gives the points', cols: 10, high: 440, cells: [
    him({ mode: 'flat', yaw: 70, ...POSE.bowl, ground: 0 }, ["mode 'flat' · tint", '...POSE.bowl'], '1.12 3.08', { ground: gold, dx: -30 }), him({ mode: 'flat', eyes: 1, ground: 0 }, ["mode 'flat' · eyes 1"], '1.12', { ground: gold }), him({ mode: 'blueprint', power: 0.55, heart: 1, ground: 0 }, ["mode 'blueprint'", 'power .55 · heart 1'], 'H.12 H.13', { ground: ultra }),
    him({ mode: 'glass', level: 0.55, yaw: 15, think: 1, ground: 0 }, ["mode 'glass' · level .55", 'inside: (ctx) => …'], '', { ground: night }), him({ yaw: -10, eyes: 1, chest: { seam: 0.4 } }, ['chest: { seam: .4 }'], 'H.21'), him({ yaw: -10, eyes: 1, chest: { seam: 1, light: 1, shoes: 1 } }, ['chest: { seam: 1, light: 1,', 'shoes: 1 }'], 'H.21'), him({ yaw: -20, eyes: 1, chest: { open: 0.75, light: 1 } }, ['chest: { open: .75, light: 1 }'], '3.04'),
    free(['giantAt()', 'pink: hands.left, hands.right', 'gold: shoulders, chest, eyes, feet'], '', (c, x, y) => {
      const options = { ...day, yaw: 20, ...POSE.offer };
      giant(c, x, y, 330, options);
      const at = giantAt(x, y, 330, options);
      const dot = ([px, py], colour) => form(c, (q) => q.arc(px, py, 5, 0, 7), colour);
      for (const one of ['left', 'right']) {
        dot(at.hands[one].grip, '#ff8fd0');
        dot(at.shoulders[one], P.g1);
      }
      for (const point of [[at.chest.x, at.chest.y], ...at.eyes, ...['left', 'right'].map((one) => at.feet[one].toe)]) dot(point, P.g1);
    }),
    free(['a pilot on his shoulder', 'giantAt().shoulders.left'], '5.13', (c, x, y) => {
      const options = { ...day, yaw: 60, ...POSE.shoulder };
      giant(c, x, y, 330, options);
      const [px, py] = giantAt(x, y, 330, options).shoulders.left;
      pilot(c, px, py + 14, 62, { pose: 'sit', seat: 220, yaw: 60, t: T });
    }),
    free(['you: personF 250', 'he: giant 780, 3.1 times you', 'pole 210'], '', (c, x, y) => {
      personF(c, x - 70, y, 106, { ...WHO.you, back: 1 });
      giant(c, x + 25, y, 330, { ...day, yaw: -15 });
      pole(c, x - 100, y, 89, { yaw: 60, tag: null });
    }),
  ] },
  { title: 'close   the same figure with a large h, or a view of its own', cols: 5, high: 400, cells: [
    free(['giantBelow(ctx, x, y, h, { yaw 15, turn .25, right })', 'x, y = his belt, h = belt to crown in the picture'], 'H.09 H.10 4.65', (c, x, y) => giantBelow(c, x - 70, y + 20, 235, { ...against, yaw: 15, turn: 0.25, right: inHand }), gold),
    free(["giant h 1900 · only: ['legs'] · eye 60 · far 1100", 'ph .55 · amp 1 (heel: yaw 125, eye 120)'], 'H.11 1.28 3.36', (c, x, y) => giant(c, x, y - 40, 1900, { ...day, only: ['legs'], eye: 60, far: 1100, amp: 1, ph: 0.55 })),
    free(['giantHead(ctx, x, y, w, { yaw 25, reflect: (ctx, { w, h }) => … })', 'x, y = middle of the helmet, w = its width'], '2.07 2.21 5.08', (c, x, y) => giantHead(c, x, y - 165, 340, { ...day, ground: 0, yaw: 25, reflect: (q, { w, h }) => form(q, (e) => e.roundRect(-w * 0.12, -h * 0.2, w * 0.2, h * 0.4, 14), P.g2) }), night),
    free(['giantBack(ctx, { vents 0..1, screw 0..1, text, sweep -1..1 })', 'always the whole picture, LAST_SCREW = where a move goes on'], 'H.08', (c, x, y, { w, h, top }) => {
      c.save();
      c.translate(x - w / 2, top);
      c.scale(w / 1920, w / 1920);
      giantBack(c);
      c.restore();
    }),
    free(['giant h 1300 · chest: { seam: 1, light: 1, shoes: 1 }', 'x - giantAt(0, 0, h, o).chest.x puts the door in the middle'], 'H.21', (c, x, y) => {
      const options = { l: 0.3, r: 1, shade: 0.72, light: '#ffe08f', t: T, eyes: 1, yaw: 6, chest: { seam: 1, light: 1, shoes: 1 } };
      const { chest } = giantAt(0, 0, 1300, options);
      giant(c, x - chest.x, y - 190 - chest.y, 1300, options);
    }, night),
  ] },
  { title: 'chestDoor(ctx, x, y, w, { … })   x, y = its middle, w = width of the leaf, 1.73 times as high', cols: 8, high: 390, cells: [
    ...[[{ seam: 0.35 }, ['seam .35'], 'H.21'], [{ seam: 0.6 }, ['seam .6'], 'H.21'], [{ light: 1, shoes: 1 }, ['light 1 · shoes 1'], 'H.21'], [{ light: 1, open: 0.35 }, ['light 1 · open .35'], '4.70 5.50'], [{ light: 1, open: 1, hinge: 'left' }, ["light 1 · open 1", "hinge 'left'"], '3.04']]
      .map(([options, code, shots]) => free(['chestDoor', ...code], shots, (c, x, y) => chestDoor(c, x, y - 160, 165, options), (c, x, y, w, h) => form(c, (q) => q.rect(x, y, w, h), '#8e93c4'))),
    free(['chestDoor', 'open .8 · light 1 · inside: (ctx, { w, h }) => …'], '1.55', (c, x, y) => chestDoor(c, x, y - 160, 165, { light: 1, open: 0.8, inside: (q, { h }) => pilot(q, 4, -4, h * 0.84, { pose: 'open', t: T }) }), night),
    free(['chestDoor', "label 'SAM' · light 1 · shoes 1 · handle 1"], '5.27', (c, x, y) => chestDoor(c, x + 30, y - 160, 165, { light: 1, shoes: 1, handle: 1, label: 'SAM' }), night),
    free(['chestDoor', "intercom .6 · sign: [['STEERED BY SAM', 1], …]"], '5.38', (c, x, y) => chestDoor(c, x + 30, y - 160, 165, { light: 1, shoes: 1, intercom: 0.6, sign: [['STEERED BY SAM', 1], ['WATCHING: NOBODY', 1]] }), night),
  ] },
  { title: 'pilot(ctx, x, y, h, { pose, yaw, t, glow, hair, glasses, seat })   light in the shape of a person', cols: 13, high: 376, ground: night, cells: [
    ...[['stand', {}], ['steer', { yaw: 25 }], ['steer', { sit: 1, yaw: 180 }], ['walk', { yaw: 90, ph: 0.1 }], ['climb', { yaw: 180, ph: 0.2 }], ['wave', {}], ['point', { hair: 'bun' }], ['lean', { yaw: 50 }], ['sit', { yaw: 60 }], ['wall', { yaw: 90 }], ['open', {}], ['hush', {}]]
      .map(([pose, options]) => free([`pose '${pose}'`, Object.entries(options).map(([name, value]) => `${name} ${value}`).join(' · ')], '', (c, x, y) => {
        if (pose === 'climb') for (let i = 0; i < 6; i++) form(c, (q) => q.rect(x - 30, y + 20 - i * RUNG * 250, 60, 4), '#4f7be0');
        pilot(c, x, y, pose === 'open' ? 205 : 250, { pose, t: T, ...options });
      })),
    free(['h 40, 60, 90'], '', (c, x, y) => [[-50, 40], [-8, 60], [44, 90]].forEach(([dx, h]) => pilot(c, x + dx, y, h, { pose: 'steer', yaw: 30, t: 2 }))),
  ] },
  { title: 'thread(ctx, from, to, { slack, sway, t, pulse, glow, grown, width })   ·   pole(ctx, x, y, h, { yaw, lift, out, grip, … })', cols: 9, high: 440, cells: [
    free(['thread', 'slack .25 · pulse .6 · sway 10'], '', (c, x, y) => {
      thread(c, [x - 115, y - 300], [x + 115, y - 240], { slack: 0.25, pulse: 0.6, sway: 10, t: T });
      type(c, 'slack 0 · pulse [.2, .7]', x, y - 145, { size: 15, font: 'sans', align: 'center' });
      thread(c, [x - 120, y - 80], [x + 120, y - 120], { slack: 0, pulse: [0.2, 0.7], t: T });
      type(c, "glow 0, the light is out", x, y - 32, { size: 15, font: 'sans', align: 'center' });
      thread(c, [x - 120, y - 20], [x + 120, y - 20], { slack: 0.08, glow: 0, t: T });
    }, night),
    free(["thread · pose 'glide' at threadAt(…, u)", 'to null · length 170, cut off'], '', (c, x, y) => {
      thread(c, [x - 125, y - 310], [x + 60, y - 190], { slack: 0.12, t: T });
      pilot(c, x - 38, y - 118, 110, { pose: 'glide', t: T, yaw: 60 });
      thread(c, [x + 105, y - 320], null, { length: 170, t: 2, sway: 14 });
    }, night),
    free(['pole', 'yaw 40 · tag'], '3.44 4.07 5.04', (c, x, y) => pole(c, x - 20, y, 330, { yaw: 40, ground: 1, light: 1 })),
    free(['pole', 'yaw 90 · lift .8 · out 1 · light 1'], '', (c, x, y) => pole(c, x - 70, y, 330, { yaw: 90, lift: 0.8, out: 1, light: 1, spin: 1, ground: 1 })),
    free(['pole', 'yaw 20 · lift .2 · grip 1 · look -40 · nod .6'], '', (c, x, y) => pole(c, x, y, 330, { yaw: 20, lift: 0.2, grip: 1, look: -40, nod: 0.6, ground: 1 })),
    free(['pole', 'yaw 120 · hat: (ctx) => … · tag null'], '', (c, x, y) => pole(c, x, y, 330, { yaw: 120, ground: 1, tag: null, hat: (q) => {
      form(q, (e) => e.ellipse(0, 26, 74, 15, 0, 0, 7), '#7a5a34');
      form(q, (e) => e.roundRect(-40, -28, 80, 54, 26), '#8f6b40');
    } })),
    free(["pole h 1100 · only: ['gripper', 'arm'] · grip 0", 'x - poleAt(0, 0, h, o).grip[0]'], '', (c, x, y) => {
      c.save();
      c.translate(x + 5, y - 225);
      pole(c, -330, 590, 1100, { yaw: 60, only: ['gripper', 'arm'], lift: 0.4, out: 0.6, grip: 0 });
      c.restore();
    }),
    free(['pole h 900', 'door: { open: .7 } · note .5'], '4.10', (c, x, y) => pole(c, x - 30, y + 330, 900, { yaw: 25, door: { open: 0.7, light: 1 }, note: 0.5, lift: 0.6 })),
    free(["pole · tint '#0d1540'"], '', (c, x, y) => pole(c, x - 30, y, 330, { yaw: 60, tint: '#0d1540' }), gold),
  ] },
];

const HEAD = 46;
const FOOT = 74;
const HIGH = ROWS.reduce((sum, { high }) => sum + high + HEAD, 0);
const [sheet, ctx] = canvas(WIDE, HIGH);
form(ctx, (q) => q.rect(0, 0, WIDE, HIGH), P.blue);
let top = 0;
for (const { title, cols, high, cells, ground: below } of ROWS) {
  form(ctx, (q) => q.rect(0, top, WIDE, HEAD), P.navy);
  type(ctx, title, 20, top + 31, { size: 22, font: 'sans', weight: 600, color: P.g2 });
  top += HEAD;
  const w = WIDE / cols;
  cells.forEach(({ code, shots, draw, ground }, i) => {
    const [x, h] = [(i + 0.5) * w, high - FOOT];
    ctx.save();
    ctx.beginPath();
    ctx.rect(i * w, top, w, h);
    ctx.clip();
    (ground ?? below)?.(ctx, i * w, top, w, h);
    draw(ctx, x, top + h - 26, { w, h, top });
    ctx.restore();
    code.filter(Boolean).forEach((line, row) => type(ctx, line, x, top + h + 18 + 17 * row, { size: cols > 10 ? 13 : 14, font: 'sans', weight: row ? 400 : 600, align: 'center', color: row ? P.white ?? '#fff' : P.g1 }));
    if (shots) type(ctx, shots, x, top + h + 18 + 17 * code.length, { size: 13, font: 'sans', align: 'center', color: P.mist });
  });
  top += high;
}
fs.writeFileSync(new URL('../docs/robot.jpg', import.meta.url), await sheet.encode('jpeg', 68));
