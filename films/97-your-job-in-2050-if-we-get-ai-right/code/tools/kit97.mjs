#!/usr/bin/env node
// Kit gallery #97: one still per shared kit part (lib/f97_kit.mjs), so builders see what exists before they draw.
//   node tools/kit97.mjs [dir=/tmp/claude-0/f97/kit] [filter]      → DIR/t<name>.jpg (960×540) + DIR/full/<name>.jpg (1920×1080)
//   contact sheet: python3 tools/sheet.py /tmp/claude-0/f97/kit /tmp/claude-0/f97/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f97_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f97/kit', only = process.argv[3];
fs.mkdirSync(`${dir}/full`, { recursive: true });
const { W, H, P, CH } = K, t = 7.3;
const label = (c, s) => K.caps(c, s, 110, 150, 1, { size: 20, col: K.rgba(P.cream, .85) });
const pages = {
  '01-world': (c) => { K.sheetWorld(c, t, { you: { x: 960, y: 1010, h: 150, walk: 300 } }); label(c, 'sheetWorld · thumbnail A · you (walk)'); },
  '02-world-dawn': (c) => { const r = K.sheetWorld(c, t, { cam: { x: -330, y: 40, z: 1.9, fx: 520, fy: 740 }, dawn: 1, home: 1 }); c.strokeStyle = '#7fffd4'; c.lineWidth = 2; c.strokeRect(...r.homeRect); label(c, 'sheetWorld · dawn 1 · home 1 · cam on your window (homeRect outlined)'); },
  '03-sheet-paper': (c) => {
    K.ground(c, t, { glow: [960, 520, 900, .35] });
    K.timesheet(c, t, { x: 560, y: 520, w: 560, lit: 0, lines: [{ fill: 1 }, { fill: 1 }, { fill: 0 }, { fill: 0 }], hi: 3, q4: 1 });
    K.timesheet(c, t, { x: 1370, y: 520, w: 560, lit: .55, ink: 1, lines: [{ fill: 1 }, { fill: 1 }, { fill: 1 }, { fill: 1 }], box: { text: 'YOUR CHOICE', u: 1 } });
    label(c, 'timesheet · paper (2 lines filled, hi 3, q4) · half sun (all filled, YOUR CHOICE)');
  },
  '04-card-1': (c) => { K.chapterCard(c, t, 1, { u: 1, text: 1 }); K.hudSheet(c, t, { fill: [0, 0, 0, 0], cur: 1 }); label(c, 'chapterCard 1 · hudSheet (cur 1)'); },
  '05-card-3-won': (c) => { K.chapterCard(c, t, 3, { u: 1, text: 1, fill: 1 }); K.hudSheet(c, t, { fill: [1, 1, .6, 0], cur: 3, box: 1 }); label(c, 'chapterCard 3 · fill 1 (won) · hudSheet (fills, box pale)'); },
  '06-cards-2-4': (c) => {
    K.ground(c, t);
    c.save(); c.translate(0, -170); c.scale(1, 1); K.chapterCard(c, t, 2, { u: 1, text: 1, ground: false, strip: 0 }); c.restore();
    c.save(); c.translate(0, 230); K.chapterCard(c, t, 4, { u: 1, text: 1, ground: false, strip: 0 }); c.restore();
    label(c, 'chapterCard 2 · chapterCard 4 (ground false, strip 0)');
  },
  '07-signs-units': (c) => {
    K.ground(c, t);
    for (let n = 1; n <= 4; n++) { K.chapterSign(c, n, 300 + (n - 1) * 260, 300, 170, 1, t, { col: CH[n].col, hot: '#ffffff' }); K.caps(c, CH[n].sign.toUpperCase(), 300 + (n - 1) * 260, 430, 1, { size: 18, col: P.cream, align: 'center' }); }
    for (let i = 0; i < 5; i++) K.hourBlock(c, 1300 + i * 100, 260, 90, 60, { glow: i === 4 ? 1 : 0 });
    K.noCard(c, t, { x: 1540, y: 540, w: 300, h: 200, glow: .8 });
    K.hourBar(c, t, { x: 300, y: 700, unit: 110, hours: 8, label: 'TODAY', value: '8 h', range: [8, 9.1] });
    K.bracket(c, 300 + 8 * 110, 300 + 9.1 * 110, 630, 1, 'UP TO +1.5 H');
    label(c, 'chapterSign 1–4 · hourBlock · noCard · hourBar (range) · bracket');
  },
  '08-street': (c) => { const r = K.street2050(c, t, { cam: { x: 700 }, shopLamp: 1, terminal: { text: 'IN · BY CHOICE', u: 1, card: 1 } }); K.you(c, r.terminal[0] - 70, r.gy, 230, { pose: 'reach', armR: [1.9, 2.1], dir: 1, view: 'side', look: .2 }); label(c, 'street2050 · open workshop (no door) · cardTerminal · you'); },
  '09-street-walk': (c) => { const r = K.street2050(c, t, { cam: { x: 0 }, dawn: .7 }); K.you(c, 700, r.gy, 230, { pose: 'walk', walk: K.walkPhase(420, 230), dir: 1 }); label(c, 'street2050 · dawn .7 · you walking (walkPhase)'); },
  '10-table': (c) => {
    K.tableTop(c, t, { light: 1 });
    K.receipt(c, t, { x: 760, y: 560, w: 330, rot: -.06, stamp: 1, checks: [1, 1] });
    K.timesheet(c, t, { x: 1250, y: 640, w: 300, lit: 0, rot: .08, headerText: 'TIME CARD · 2050' });
    label(c, 'tableTop · receipt (PAID, WORK ✓ NO WORK ✓) · timesheet as time card');
  },
  '11-workplaces': (c) => {
    K.ground(c, t);
    [['bench', 'A WORKSHOP'], ['till', 'A SHOP'], ['desk', 'AN OFFICE']].forEach(([k, l], i) => { const p = K.workplace(c, k, 150 + i * 560, 250, 500, 380, t, { label: l }); K.hourBlock(c, p[0] - 40, p[1] - 140, 80, 50, { glow: .8 }); });
    label(c, 'workplace · bench · till · desk (TODAY) · hour blocks lift from the screens');
  },
  '12-hours': (c) => {
    K.ground(c, t);
    K.hourBar(c, t, { x: 520, y: 400, unit: 130, hours: 7.6, label: 'NO A.I.', value: '7.6 h' });
    K.hourBar(c, t, { x: 520, y: 560, unit: 130, hours: 8.4, range: [8.4, 9.1], label: 'A.I. USERS', value: '8.4–9.1 h' });
    K.bracket(c, 520 + 7.6 * 130, 520 + 9.1 * 130, 300, 1, 'UP TO +1.5 H');
    K.source(c, 'ACTIVTRAK · KNOWLEDGE WORKERS · APR–SEP 2026 · CORRELATION', 1);
    label(c, 'hourBar · bracket · source');
  },
  '13-map': (c) => {
    K.ground(c, t);
    K.worldMap97(c, t, { x: 960, y: 470, w: 1500, hi: { MEX: CH[1].col, DEU: K.GOLD.lit, USA: K.STEEL.base, BEL: CH[2].col }, pins: [{ lon: 103.8, lat: 1.35, label: 'SINGAPORE', col: CH[2].col }, { lon: -99.1, lat: 19.4, label: 'MEXICO', align: 'right' }] });
    label(c, 'worldMap97 · hi · pins (Singapore = pin only, not in 110m)');
  },
  '14-charts': (c) => {
    K.ground(c, t);
    K.stepBars(c, t, { x: 140, y: 700, w: 90, gap: 30, unit: 8, vals: [48, 46, 44, 42, 40], labels: ['2026', '2027', '2028', '2029', '2030'], hi: 4 });
    K.hbars(c, t, { x: 1080, y: 330, max: 1800, L: 640, rows: [{ label: 'GERMANY', v: 1331, text: '1,331 h' }, { label: 'UNITED STATES', v: 1796, text: '1,796 h' }] });
    K.gauge(c, 1300, 760, 130, t, { v: .32, line: .5, label: 'TRAINING 55–65' });
    K.countryShape(c, 'BEL', 1580, 560, 220, 200, { col: CH[2].col });
    label(c, 'stepBars (no ladder) · hbars · gauge · countryShape');
  },
  '15-people-machines': (c) => {
    K.ground(c, t, { glow: [960, 520, 900, .3] });
    K.machine(c, 330, 420, 120, t, { think: .6 });
    for (let i = 0; i < 3; i++) K.robotArm(c, 700 + i * 150, 560, 150, t, { ph: i * 2, col: '#1c2a60' });
    K.you(c, 1240, 760, 300, { pose: 'stand', look: .2 });
    K.you(c, 1420, 760, 300, { pose: 'walk', walk: 2.2, dir: 1 });
    K.others(c, t, 1720, 760, 3, 260, { seed: 4 });
    K.seatedBack(c, 520, 900, 220, t);
    K.lowerThird(c, 'Juliet Schor', 'Boston College · co-led the four-day-week trials', 1, { x: 130, y: 700 });
    label(c, 'machine (disc) · robotArm (hall silhouettes only) · you · others · seatedBack · lowerThird');
  },
  '16-plate-question': (c) => {
    K.ground(c, t);
    K.plate(c, 140, 220, 560, 420, t, 1, { head: 'MEXICO · CONSTITUTION ART. 123', title: '48 → 40 hours a week', lines: ['IN STEPS · 2026–2030'] });
    K.question(c, 'Work you choose?', 1300, 420, 120, 1, { warm: 'choose', w: 900 });
    K.bigNum(c, '1,331', 1100, 760, 150, 1);
    label(c, 'plate · question (gold word) · bigNum');
  },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
for (const [name, fn] of Object.entries(pages)) {
  if (only && !name.includes(only)) continue;
  c.save(); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); fn(c); c.restore(); finish(c, t, K.PRINT97);
  fs.writeFileSync(`${dir}/full/${name}.jpg`, await cv.encode('jpeg', 88));
  sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name);
}
