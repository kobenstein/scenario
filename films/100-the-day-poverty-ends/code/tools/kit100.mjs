#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit100.mjs [dir=/tmp/claude-0/f100/kit] [filter]
// Contact sheet: python3 tools/sheet.py /tmp/claude-0/f100/kit /tmp/claude-0/f100/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f100_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f100/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3;
const lab = (c, s) => K.caps(c, s, 110, 160, 1, { size: 20, col: K.INK.sub, spacing: .16 });
const pages = {
  '01-village': (c) => { K.village(c, t, { dawn: .35, ring: 1, crowd: 1, lift: 1 }); },
  '02-village-counter': (c) => { K.village(c, t, { dawn: 0, ring: .9, crowd: 1, lift: .2, counter: 0, you: { look: .7 } }); lab(c, 'village · counter 0 inside the ring · lift .2'); },
  '03-four-screens': (c) => { K.fourScreens(c, t, { v: 811000000 }); },
  '04-market-square': (c) => { K.marketSquare(c, t, { v: 3, lift: .9 }); },
  '05-counter': (c) => { K.ground(c, t); K.bigCounter(c, t, { v: 811000000, y: 470, sub: 'TODAY · 2026' }); K.hudCounter(c, t, { v: 405000000, label: 'SCENARIO · 2035' }); K.dotField(c, t, { x: 330, y: 760, cols: 60, rows: 3, k: 60 }); lab(c, 'bigCounter · hudCounter (HUD) · dotField'); },
  '06-coin-goods': (c) => { K.ground(c, t); K.cloth(c, 160, 200, 760, 520, t); [0, 1, 2].forEach((i) => K.coin(c, 320 + i * 220, 460, 80, t, { label: '$1', tilt: .6 })); K.coin(c, 1380, 380, 190, t, { sliver: { frac: .02, lift: .8 }, label: '$1' }); K.GOODS.forEach((g, i) => K.goods(c, g, 1100 + i * 150, 760, 90, 1, { label: g.toUpperCase() })); },
  '07-phones-money': (c) => { K.ground(c, t); K.miniPhone(c, 300, 450, 300, t, { text: 'MONEY RECEIVED', coin: .5 }); K.miniPhone(c, 560, 450, 300, t, { lit: 0, off: 1 }); K.moneyPath(c, [[800, 600], [1000, 300], [1300, 320], [1500, 620], [800, 600]], .7, t); K.streams(c, t, { x0: 160, x1: 1700, y: 780, lines: [{ w: 10, dy: -40, label: 'REMITTANCES', u: 1 }, { w: 4, dy: 20, label: 'AID', u: .7, mute: 1 }] }); },
  '08-maps': (c) => { K.ground(c, t); const Pj = K.worldMap(c, t, { box: [160, 180, 1600, 640] }); for (const n of ['togo', 'nigeria', 'kenya', 'india', 'mexico', 'barbados', ...K.INDONESIA]) K.outline(c, n, Pj, { fill: K.rgba(K.GOLD.base, .7), stroke: K.GOLD.lit, lw: 1 }); const [x, y] = Pj(1, 8); K.pin(c, x, y, t, { label: 'TOGO', pulse: 1 }); },
  '09-roofs-register': (c) => { K.ground(c, t); K.roofs(c, t, { x: 120, y: 200, w: 1000, h: 560, dots: 1, cells: .6, select: .7 }); K.register(c, 1200, 260, 600, 440, t, { fill: .4, head: 'REGISTER OF THE POOREST' }); K.dayTiles(c, 1210, 770, 6, t, { s: 60, k: 3.5 }); },
  '10-plank-ladder': (c) => { K.ground(c, t); K.plank(c, 260, 1660, 760, t, { label: 'A FLOOR UNDER EVERYONE' }); K.ladder(c, 960, 760, 260, t, { labels: { 0: 'SCHOOL', 2: 'FIRST JOB', 4: 'SERVICES' }, gone: { 4: .5 }, cut: { i: 3, u: .6 } }); K.plank(c, 260, 700, 420, t, { dashed: 1 }); },
  '11-plan-chapters': (c) => { K.ground(c, t); K.planChain(c, t, { y: 360, tick: [1, 1, 0], dashed: 1, stamp: 1 }); [1, 2, 3, 4, 5].forEach((n) => K.chapterSign(c, n, 360 + n * 200, 720, 90, 1, t)); K.chapterStrip(c, t, { n: 3 }); },
  '12-chapter-card': (c) => { K.ground(c, t); K.chapterCard(c, t, { n: 2 }); },
  '13-price-debt': (c) => { K.ground(c, t); K.worldField(c, t, { x: 120, y: 240, cols: 30, rows: 20, s: 18, lit: 4.6, label: 'THE WORLD ECONOMY · 1 CELL = 0.1 %' }); K.block(c, 900, 760, 140, 400, t, { value: '$318B', label: 'THE FLOOR', note: 'A YEAR' }); K.dropBar(c, t, { x: 1150, w: 140, h: 420, drop: .23, du: 1, ghost: .07, gu: 1, label: 'AID', value: '−23 %' }); K.rateGap(c, t, { x: 1450, w: 380, lo: 100, hi: 260, value: '+' }); },
  '14-canopy-river': (c) => { K.ground(c, t); K.canopy(c, t, { x: 160, y: 260, cols: 12, rows: 8, s: 38, lost: .3, label: 'FOREST · FROM ABOVE' }); K.riverChart(c, t, { x: 760, y: 220, w: 1000, h: 380, u: 1, f: 1, pay: 1 }); },
  '15-people-machine': (c) => { K.ground(c, t); K.people(c, t, { x0: 300, x1: 1300, y: 800, n: 10, lit: 3, you: 7 }); K.machine(c, 1600, 450, 90, t); K.question(c, 'So who does?', 1500, 760, 70, 1, { w: 500 }); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); fn(c); c.restore(); finish(c, t, K.PRINT100); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
