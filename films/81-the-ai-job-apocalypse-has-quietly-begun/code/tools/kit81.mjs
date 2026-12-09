#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit81.mjs [dir=/tmp/claude-0/f81/kit] [filter]
// Contact sheet: python3 tools/sheet.py /tmp/claude-0/f81/kit /tmp/claude-0/f81/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f81_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { clipPlate } from '../scenes/clips.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f81/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3;
const fakeT = { clip: () => ({ start: t - 3, end: t + 4 }) };
const pages = {
  '01-glass-door': (c) => { K.glassDoor(c, t, {}); K.big(c, 'The AI job apocalypse', 110, 430, 96, 1); K.big(c, [['has ', 0], ['quietly', .9], [' begun', 0]], 110, 540, 96, 1); },
  '02-glass-door-open': (c) => { K.glassDoor(c, t, { open: 1, sign: 0, machine: .5, guest: .6, you: { x: 1180, y: 900, h: 170, look: .1 } }); K.caps(c, 'GLASSDOOR · OPEN 1 · SIGN 0 · GUEST .6', 110, 160, 1); },
  '03-street': (c) => { K.street(c, t, { lit: [1, .6, .3], open: [0, 0, .4], heavy: [0, 0, 1], shut: [0, 1, 0], names: [1, 1, 1], you: { x: 1260, h: 110 } }); },
  '04-counter-card': (c) => { K.ground(c, t); K.chapterCard(c, t, 0, 1, { x: 560 }); K.chapterCard(c, t, 2, 1, { x: 1300 }); K.doorCounter(c, t, { st: [{ shut: 1, label: 'CLOSING' }, { lit: 1, label: 'OPEN?' }, { heavy: 1, label: 'HEAVY' }], cur: 1 }); },
  '05-office': (c) => { K.office(c, t, { queue: 1, empty: (f, k) => f === 2 && k === 1, who: (f, k) => (f === 1 && k === 3 ? 'you' : null) }); },
  '06-desk-app-tv': (c) => { K.ground(c, t); K.desk(c, 420, 760, 420, t, { who: 'person' }); K.desk(c, 960, 760, 360, t, { empty: true, lamp: 1 }); [0, 1, 2].forEach((i) => K.appCard(c, 1300 + i * 60, 300 + i * 40, 150, t, { rot: -.1 + i * .08, label: 'APPLICATION' })); K.appCard(c, 1600, 600, 150, t, { ghost: true, label: 'NO' }); K.tvPlate(c, 200, 120, 560, 315, t, (x, X, Y, w, h) => K.factoryGate(x, X + w / 2, Y + h - 70, 260, 160, .5, t), { bar: 'EVENING NEWS' }); },
  '07-tiles-band': (c) => { K.ground(c, t); K.monthTiles(c, t, { x: 140, y: 380, fill: 1, minus: 1 }); K.band(c, 140, 1780, 760, t, { wave: .7 }); K.bigNum(c, '−4.2 %', 1600, 320, 90, 1, { align: 'right' }); },
  '08-units-bars': (c) => { K.ground(c, t); K.unitGrid(c, t, { x: 160, y: 260, k: 28, col: K.AMBER.base }); K.hbars(c, t, { x: 1500, y: 420, max: 5, L: 420, dir: -1, rows: [{ label: 'AGES 22–25', v: 4.2, text: '−4.2 %' }, { label: 'AGES 26–30', v: 3.4, text: '−3.4 %' }] }); },
  '09-gate-plate': (c) => { K.ground(c, t); K.countGate(c, t, { x: 700, y: 760, pass: .5, door: .5, n0: 120 }); K.plate(c, 1250, 200, 560, 420, t, 1, { head: 'STANFORD DIGITAL ECONOMY LAB · AUG 2026', title: 'Canaries in the Coal Mine?', lines: ['BRYNJOLFSSON · CHANDAR · CHEN'] }); },
  '10-machine-signs': (c) => { K.ground(c, t); K.seatedMachine(c, 700, 800, 520, t); K.machine(c, 1250, 420, 70, t); [0, 1, 2, 3].forEach((i) => K.doorSign(c, i, 1150 + i * 180, 760, 110, 1)); },
  '11-clip': (c) => { K.ground(c, t); clipPlate(c, t, fakeT, 'C1', [800, 400, 320, 180], 1); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); fn(c); c.restore(); finish(c, t, K.PRINT81); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
