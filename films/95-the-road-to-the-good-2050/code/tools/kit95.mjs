#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit95.mjs [dir=/tmp/claude-0/f95/kit] [filter]
// Contact sheet: python3 tools/sheet.py /tmp/claude-0/f95/kit /tmp/claude-0/f95/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f95_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { timing } from '../lib/kit.mjs';
import { TIMING } from '../film.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f95/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3, Tm = timing(TIMING), qK1 = Tm.quote('K1') || Tm.clip('K1') || { end: 0 };   // since the real clips the timing has no quote cards (gallery tile stays empty)
const pages = {
  '01-road': (c) => { K.roadView(c, t, { sun: .65, milestones: 1, levers: 1, throws: [1, 1, 0, 0, 0, 0, 0, 0], lit: [1, .4, .4, .4, .4, .4, .4, .4], you: { u: .1, h: 150, dx: -90 } }); K.caps(c, 'roadView · sun .65 · milestones · levers', 110, 160, 1); },
  '02-road-cold': (c) => { K.roadView(c, t, { cold: 1, sun: .4, milestones: 1, levers: 1 }); K.caps(c, 'roadView · cold 1 (2036, the road next to ours)', 110, 160, 1); },
  '03-street': (c) => { K.street2050(c, t, { people: 1, machine: 1, helpers: 1, yours: 1 }); K.caps(c, 'street2050 · people · machine · helpers · yours', 110, 160, 1); },
  '04-roadmap': (c) => { K.ground(c, t); K.roadMap(c, t, { levers: 1, tags: [1, 1, 1, 1, 1, 1, 1, 1], lit: [1], throws: [1, .5], now: 2029.5, you: 1, bracket: { y0: 2027, y1: 2035, u: 1, label: '2027 – 2035' }, labels: ['A PARENT', 'A PARLIAMENT', 'A COUNCIL'] }); K.yearCounter(c, t, { year: 2029.5, today: 1 }); K.caps(c, 'roadMap · yearCounter (HUD)', 110, 160, 1); },
  '05-card-tag-bill': (c) => { K.ground(c, t); K.switchCard(c, t, { n: 2, x: 90, y: 200, w: 760 }); K.priceTag(c, 1080, 160, 320, t, { n: 2, title: 'An income', lines: ['WHILE PEOPLE RETRAIN', 'NEW TAX BASE: 2030–2035 AT THE EARLIEST · ESTIMATE'] }); K.bill(c, 1580, 120, 420, t, { roll: 1, lines: [{ text: 'SCREEN TIME' }, { text: 'CONTRIBUTIONS · FOR A WHILE' }, { text: 'A YEAR OF STARTING OVER', u: .5 }], mine: 0, total: { text: 'Not free.' } }); },
  '06-kitchen-2027': (c) => { K.kitchenTable(c, t, { people: ['child', 'mother'], rent: 1, lever: { lit: 1 } }); K.caps(c, 'kitchenTable · warm 0 · people · rent', 110, 160, 1); },
  '07-kitchen-2050': (c) => { K.kitchenTable(c, t, { warm: 1, lever: { throw: 1, lit: 1 } }); K.caps(c, 'kitchenTable · warm 1 (2050) · lever thrown', 110, 160, 1); },
  '08-council': (c) => { K.council(c, t, { hand: 1, throw: 1, map: 1, parcels: 1, label: 1 }); },
  '09-parliament': (c) => { K.parliament(c, t, { hands: .7, throw: 1, label: 1 }); },
  '10-quote': (c) => { K.ground(c, t); K.quoteCard95(c, qK1.end, Tm, 'K1', {}); },
  '11-riders': (c) => { K.riderStreet(c, t, { off: .45, band: .6 }); K.caps(c, 'riderStreet · off .45 · band .6 · rider()', 110, 160, 1); },
  '12-gauges-net-cells': (c) => { K.ground(c, t); ['FIRST JOBS', 'WAGES IN EXPOSED FIELDS', 'LABOR SHARE OF INCOME'].forEach((l, i) => K.gauge(c, 300 + i * 330, 380, 130, t, { label: l, v: i === 0 ? .8 : .4 })); K.net(c, 160, 1100, 680, t, { span: 1, catch: .6, cx: 600 }); K.cells(c, t, { x: 1300, y: 240, k: 28 }); K.caps(c, 'gauge · net · cells', 110, 160, 1); },
  '13-strip-schematic': (c) => { K.ground(c, t); K.timeStrip(c, t, { y: 260, y0: 2026, y1: 2065, every: 5, hi: { a: 2032, b: 2065, label: 'A GAS PLANT APPROVED TODAY: 30–40 YEARS' }, now: 2027 }); K.schematic(c, t, { y: 400, h: 360, lines: [{ f: (p) => p ** .6, label: 'THE LABS PROMISE' }, { f: (p) => p ** 2 * .6, label: 'SOME ECONOMISTS', col: K.STEEL.lit, dash: true }] }); },
  '14-machine-lever': (c) => { K.ground(c, t); K.discHead(c, 500, 820, 480, t, { beam: { to: [1180, 330], u: 1, through: .7 } }); K.lever(c, 1100, 820, 520, t, { lit: .6, n: 1 }); K.lever(c, 1500, 820, 300, t, { throw: 1, lit: 1, n: 2 }); K.machine(c, 1720, 300, 60, t); },
  '15-hbars-units': (c) => { K.ground(c, t); K.hbars(c, t, { x: 520, y: 300, max: 2.3, L: 1000, rows: [{ label: '1990', v: 2.3, text: '2.3 billion' }, { label: '2026', v: .811, text: '811 million' }] }); K.unitGrid(c, t, { x: 220, y: 600, n: 40, cols: 20, k: 9 }); K.plate(c, 1300, 520, 480, 300, t, 1, { head: 'KARNATAKA · STATE LAW 2025', title: 'Welfare board', lines: ['RIDER SEATS SINCE 27 JAN 2026'] }); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); fn(c); c.restore(); finish(c, t, K.PRINT95); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
