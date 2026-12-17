#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit98.mjs [dir=/tmp/claude-0/f98/kit] [filter]
// Contact sheet: python3 tools/sheet.py /tmp/claude-0/f98/kit /tmp/claude-0/f98/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f98_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { timing } from '../lib/kit.mjs';
import { TIMING } from '../film.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f98/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H } = K, t = 7.3, Tm = timing(TIMING), q1 = Tm.quote('Q1') || { start: 0, end: 0 };
const lab = (c, s) => K.caps(c, s, 110, 1010, 1);
const pages = {
  '01-leitbild-euro': (c) => { K.capsuleTown(c, t, { lit: .6, spread: .5, you: { box: 1 } }); lab(c, 'capsuleTown · euro · lit .6 · spread .5 · you + box (thumb A)'); },
  '02-leitbild-both': (c) => { K.capsuleTown(c, t, { both: true, lit: .7, spread: 1, capsule: { x: 960, y: 250, L: 560, ang: 0 }, you: null }); lab(c, 'capsuleTown · both (thumb B) · spread 1'); },
  '03-kisumu-dark': (c) => { K.capsuleTown(c, t, { style: 'kisumu', lit: .15, spread: 0, capsule: { glow: .5 } }); lab(c, 'capsuleTown · kisumu · lit .15 (before)'); },
  '04-board': (c) => { K.ground(c, t); K.arrivalsBoard(c, t, { x: 220, y: 200, w: 1480, rows: [{ where: 'RICH COUNTRIES', status: '~3 YEARS', f: 1 }, { where: 'POOREST COUNTRIES', status: '8 YEARS LATE', f: 1 }, { where: 'GOAL 2050', from: '8 YEARS LATE', status: 'ON TIME', f: .55, warm: true }], bar: .6 }); lab(c, 'arrivalsBoard · 3 rows · last row flipping (f .55)'); },
  '05-box-tag-rx': (c) => { K.ground(c, t); K.prescription(c, 160, 200, 420, t, { u: 1, cap: 1, lines: ['A BRAND-NEW MEDICINE'], rot: -.04 }); K.medicineBox(c, 960, 760, 360, t, { open: .7, label: 'NEW MEDICINE', glow: 1 }); K.priceTag(c, 1480, 220, 300, t, { head: 'PRICE', title: 'Set today', lines: ['AT THE MOMENT OF DISCOVERY'] }); lab(c, 'prescription · medicineBox open .7 · priceTag'); },
  '06-pharmacy': (c) => { K.pharmacy(c, t, { door: 1, you: { x: 760, y: 800, h: 190, walk: 1 } }); lab(c, 'pharmacy · door 1 · you walking'); },
  '07-counter': (c) => { K.counter(c, t, { slide: .6, hand: 1, box: { w: 220 } }); lab(c, 'counter · slide .6 · hand'); },
  '08-backpack-akinyi': (c) => { K.ground(c, t); K.akinyi(c, 420, 820, 420, { pose: 'stand' }); K.backpack(c, 960, 800, 300, t, { open: 1, items: 1 }); K.kitScale(c, 1380, 260, 300, t); K.thermometer(c, 1600, 600, 160, t); K.muacTape(c, 1760, 260, 400, t); lab(c, 'akinyi · backpack open · kitScale · thermometer · muacTape'); },
  '09-phone-outline': (c) => { K.ground(c, t); K.phoneTriage(c, t, { x: 480, y: 470, h: 700, u: 1, lines: [['TEMPERATURE', '38.9 °C'], ['BREATHS', '44 / MIN'], ['MUAC', 'GREEN']], ok: 1, video: .6 }); K.outline(c, 'kenya', 1150, 480, 520, t, { u: 1, fill: .6, dots: [[...K.KISUMU, 1]] }); K.outline(c, 'england', 1650, 400, 360, t, { u: 1 }); lab(c, 'phoneTriage · outline kenya (Kisumu dot) · england'); },
  '10-healthy-years': (c) => { K.ground(c, t); K.healthyYears(c, t, { x: 700, base: 800, H: 640, u: 1, gap: 1, fill: .5 }); lab(c, 'healthyYears · gap 1 · fill .5'); },
  '11-globe-rule': (c) => { K.ground(c, t); K.globe(c, 420, 480, 260, t, { ring: 1 }); K.ruleCard(c, t, { x: 860, y: 180, w: 900, u: 1, bar: 1, aim: 1, split: 1 }); lab(c, 'globe ring · ruleCard bar · aim · split'); },
  '12-goal-road': (c) => { K.ground(c, t); K.goalRoad(c, t, { x0: 160, x1: 1760, y: 640, u: 1, posts: [1, 1, .6, 0] }); lab(c, 'goalRoad · posts 1 1 .6 0'); },
  '13-todo-step': (c) => { K.ground(c, t); K.todoList(c, t, { x: 1080, y: 140, w: 660, u: 1, lines: [{ text: 'Ask where your medicines come from', u: 1, tick: 1, mine: true }, { text: 'Back the people who carry the backpack', u: 1, tick: .4 }, { text: 'Ask for the rule before the emergency', u: .6 }] }); K.stepCard(c, t, { n: 2, x: 140, y: 200, w: 760, u: 1 }); lab(c, 'stepCard n 2 · todoList'); },
  '14-quote': (c) => { K.ground(c, t); K.quoteCard98(c, q1.end - .1, Tm, 'Q1', {}); lab(c, 'quoteCard98 Q1 (end)'); },
  '15-molecule-caps': (c) => { K.ground(c, t); K.molecule(c, 520, 480, 260, t, { u: 1 }); K.capsule(c, 1250, 420, 420, -.5, t, { glow: 1 }); K.capsule(c, 1600, 720, 200, .3, t, { split: .8, glow: .4 }); lab(c, 'molecule · capsule · capsule split .8'); },
  '16-footage': (c) => { c.fillStyle = '#2a2f3a'; c.fillRect(0, 0, W, H); K.footageTag(c, 'CLEO ABRAM · APR 2026', 1); K.lowerThird(c, 'Demis Hassabis', 'CEO, ISOMORPHIC LABS', 1); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); try { fn(c); } catch (e) { console.error(name, e.stack.split('\n').slice(0, 3).join(' | ')); } c.restore(); finish(c, t, K.PRINT98); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
