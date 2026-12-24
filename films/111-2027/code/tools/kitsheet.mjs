#!/usr/bin/env node
// Film 111 · kit test sheet: draws every shared building block of lib/f111_kit.mjs once (2x3 panels) → /tmp/claude-0/f111/kitsheet.jpg
//   node tools/kitsheet.mjs [t=12.3]   Builders: run it after any kit change and look at the picture.
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f111_kit.mjs';
const t = Number(process.argv[2] ?? 12.3), cv = createCanvas(1920, 1080), ctx = cv.getContext('2d'), out = createCanvas(1920 * 1.5, 1080), ox = out.getContext('2d');
const panels = [
  (c) => { K.night(c, t, { glow: [700, 500, 900, .5] }); K.wallCalendar(c, 760, 140, t, { w: 520, page: 0, flip: .35 }); K.you(c, 1180, 900, 260, t, { pose: 'look' }); K.label(c, 'KALENDERBLATT · FIGUR', 120, 120, 1); },
  (c) => { K.night(c, t); K.lightCalendar(c, 700, 520, t, { flips: K.flipsAt(t, 11, 3), count: 10, label: 'THE MACHINES' }); K.wallCalendar(c, 1300, 260, t, { w: 360, page: 2 }); K.machine(c, 700, 900, 40, t, { pupil: false }); },
  (c) => { K.night(c, t, { snow: .5 }); K.monthStrip(c, t, { active: 6, circle: 6, circleU: 1 }); K.bulbWire(c, t, { y: 300, lit: [1, 1, 1, 1, .5, 1, 1, 1, 0, 0], tags: ['GAME', '', '', '', '', '', '', 'NOBEL', 'PULITZER', 'OSCAR'], big: [8, 9, 10] }); K.stakes(c, t, { base: 860, unit: 36, amounts: ['$20,000', '$2,000'], names: ['BRUNDAGE', 'MARCUS'] }); },
  (c) => { K.night(c, t); K.hourTiles(c, 600, 800, { n: 100, cols: 10, s: 22 }); K.hourTiles(c, 1300, 800, { n: 60, cols: 10, s: 22, dashed: true }); K.yearRoll(c, t, t - .5, { x: 960, y: 330, size: 200 }); K.strike(c, 1100, 700, 1500, 1); },
  (c) => { const Tm = { clip: () => null }; const I = K.clipInfo('C4'); K.audioCard(c, t, { start: t - 6, end: t + 4 }, I); },
  (c) => { K.endCard(c, t, t - 8); },
];
panels.forEach((f, i) => { ctx.save(); f(ctx); ctx.restore(); ox.drawImage(cv, (i % 3) * 960, Math.floor(i / 3) * 540, 960, 540); });
fs.mkdirSync('/tmp/claude-0/f111', { recursive: true }); fs.writeFileSync('/tmp/claude-0/f111/kitsheet.jpg', await out.encode('jpeg', 85)); console.log('/tmp/claude-0/f111/kitsheet.jpg');
