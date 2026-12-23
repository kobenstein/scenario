#!/usr/bin/env node
// Film 113 · kit sheet: renders every block of lib/f113_kit.mjs at 1920×1080 (one panel per block group) for review against scenario-motion
// and REGELN §13.14, then a contact sheet. node tools/kitsheet113.mjs [OUTDIR=/tmp/claude-0/f113/kitsheet] [t=6.5]
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createCanvas } from '@napi-rs/canvas';
await import('../engine.mjs');   // fonts
const K = await import('../lib/f113_kit.mjs');
const { finish } = await import('../lib/f10_editorial.mjs');
await K.loadPlate();
const OUT = process.argv[2] || '/tmp/claude-0/f113/kitsheet', t = Number(process.argv[3] ?? 6.5);
fs.mkdirSync(OUT, { recursive: true });
const { W, H, GOLD, CYAN, P } = K;
const panels = {
  'A-leitbild': (c) => K.leitbild(c, t, { cam: { z: 1.04 }, wake: 1, wave: .5, boats: [{ u: .7 }], open: .4 }),
  'A2-leitbild-away-rise': (c) => { K.leitbild(c, t, { away: .7, rise: .6, glint: 1 }); K.skyTitle(c, 99, [{ words: [['THE', 0], ['BIGGEST', 0], ['BOOM', 0, 1]], y: 250, size: 120 }, { words: [['IS', 0], ['AHEAD', 0], ['OF', 0], ['YOU', 0]], y: 340, size: 54, serif: false, spacing: .2 }]); },
  'B-people': (c) => { K.night(c, t, { stars: 40 }); K.floorPool(c, 960, 820, 900); K.FOLK_KINDS.forEach((k, i) => { K.folk(c, 260 + i * 200, 820, 300, { kind: k, t, pose: i === 2 ? 'phone' : 'stand', glow: 1 }); K.label(c, k.toUpperCase(), 260 + i * 200, 870, 1, { align: 'center', size: 18 }); });
    ['stand', 'phone', 'carry', 'hand', 'look'].forEach((p, i) => K.you(c, 360 + i * 280, 430, 260, { t, pose: p, box: (cc, x, y) => K.shoebox(cc, x, y + 40, .4, t) })); },
  'C-type-strike': (c) => { K.night(c, t); K.big(c, [['4 IN 5', .7]], 960, 300, 190, 1, { align: 'center' }); K.label(c, 'OF WORKING AGE · DON\'T USE A.I. YET', 960, 380, 1, { align: 'center', size: 26, col: P.cream, rule: true });
    K.T(c, 'IN SAN FRANCISCO', 500, 620, { size: 64, serif: true, col: P.cream }); K.strike(c, 500, 600, K.measure('IN SAN FRANCISCO', 64), 1); K.goldWrite(c, 'on your street', 520, 540, 1, { size: 54 });
    K.tag(c, 'SAT 14', 1300, 600, 1); K.tag(c, 'NO NUTS', 1460, 600, 1); K.tag(c, '$45', 1590, 600, 1, { col: GOLD.shade }); K.countLine(c, '0 OF 5', '1 OF 5', 1700, 760, 60, .6); },
  'D-story': (c) => { K.night(c, t); K.story(c, t, { write: [1, 1, 1, 1, 1, 1], icons: [1, 1, 1, 1, 1, 0], strike: { sf: 1, moment: 1, young: 1 }, replace: { sf: 1, moment: 1, young: .6 }, stamp: 1 }); },
  'E-ratio-flow': (c) => { K.night(c, t); const G = K.ratioBar(c, 460, 200, 1000, 520, t, { fill: .8, outline: .5, you: { seg: 2, u: 1 } }); K.label(c, 'BILLIONS', 960, 790, 1, { align: 'center', col: GOLD.lit, size: 30 });
    K.flow(c, K.rectDots([100, 850, 1700, 120], 80, 3), K.rectDots(G.segs[0], 80, 4), .5, { col: CYAN.body, r: 3 }); },
  'F-sea-chart': (c) => K.seaChart(c, t, { pools: [{ x: 900, y: 420, r: 200, open: 1, fill: .5 }, { x: 1450, y: 300, r: 160, dark: true }, { x: 1300, y: 700, r: 140, open: 1 }], boats: [{ x: 700, y: 600, ang: -.5 }, { x: 1600, y: 520, ang: .2 }], gate: .5 }),
  'G-street': (c) => K.street(c, t, { win: { bakery: { light: .9, goldEdge: 1 }, van: { cyanSpark: 1 }, office: { light: 1, tue: .7 } }, calls: [{ from: 'office', to: 'bakery', u: 1 }], people: [{ x: 700, kind: 'coat' }] }),
  'G2-office': (c) => K.office(c, t, { snow: .6, plate: 'BOOKKEEPING', screenFn: (cc, x, y, w, h) => K.disc(cc, x + w / 2, y + h / 2, 34, t, { think: .8 }) }),
  'G3-bakery': (c) => K.bakery(c, t, { list: 1, moon: .6 }),
  'G4-openOffice': (c) => K.openOffice(c, t, { tue: 1, queue: 1 }),
  'G5-town': (c) => K.town(c, t, { lit: (i) => (i === K.TOWN.you ? ['gold', 1] : i % 5 === 0 ? ['cyan', 1] : i % 7 === 0 ? ['page', 1] : null), pool: .6, snow: .3 }),
  'H-shoebox-ledger': (c) => { K.night(c, t); K.shoebox(c, 960, 900, 1.2, t, { open: 1, spill: 1, sort: 1, match: 1, year: '2019', redact: 1 }); K.shoebox(c, 1650, 900, .7, t, { trade: 'roof' }); K.ledgerPage(c, 120, 520, 420, 380, t, { ticks: .7, pencil: .5, marks: [8] }); },
  'I-models-labs': (c) => { K.labs(c, t, { swap: { i: 2, u: .7 }, fire: 1 }); K.modelRow(c, t, { y: 960, n: 8, u: 1, today: 7, gold: [0, 0, 1, 0, 1, 0, 0, 1] }); },
  'J-week-tue': (c) => { K.night(c, t); K.weekStrip(c, 360, 200, 1200, t, { days: [{ fill: 'box', mark: 'x' }, { fill: 'gold', mark: 'tick' }, { fill: 'cyan' }, { fill: 'cyan', label: 'DONE BY THE MACHINE' }, { fill: 'box', u: .5 }], tue: 1 });
    K.tueTile(c, 700, 720, 160, 0, { dim: true }); K.tueTile(c, 1000, 720, 160, .5); K.tueTile(c, 1300, 720, 160, 1); },
  'K-phones': (c) => { K.night(c, t); K.phoneUI(c, t, { x: 330, y: 480, h: 640, screen: 'notes', items: [{ title: 'IDEA', hi: true }, { title: 'GROCERIES' }, { title: 'CALL MUM', done: 1 }, { title: 'TRIP' }] });
    K.phoneUI(c, t, { x: 760, y: 480, h: 640, screen: 'chat', bubbles: [{ side: 'in', cake: true, chips: [['SAT 14', 1], ['NO NUTS', 1], ['$45', 1]], draft: 1 }, { side: 'in', cake: true }], send: .8 });
    K.phoneUI(c, t, { x: 1190, y: 480, h: 640, screen: 'contacts', rings: [1, 0, 1, 0, 1, 0], glowI: 3 }); K.phoneUI(c, t, { x: 1620, y: 480, h: 640, screen: 'app', name: 'CHATGPT', bubble: 1, photo: 1 }); },
  'L-charts': (c) => { K.night(c, t); K.barH(c, 200, 200, 900, 50, 1, { label: 'SOFTWARE', value: '$1', col: CYAN.body, track: true, max: 1400 }); K.barH(c, 200, 330, 1300, 50, 1, { label: 'SERVICES', value: '$6' });
    K.timeBar(c, 200, 1700, 520, 1, { ticks: [{ at: .05, text: 'JUNE 2025', col: GOLD.lit }, { at: .9, text: 'MAY 2026' }] }); K.tickRow(c, 220, 700, 10, 60, 1, { marks: ['tick', 'x', 'tick', 'x', 'tick', 'tick', 'x', 'x', 'tick', 'x'] });
    K.valueTower(c, 1100, 860, 200, 44, 5, t, { fall: { i: 4, u: .55 }, label: 'THOMSON REUTERS' }); K.slips(c, 1360, 760, 6, 1, { text: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'] }); },
  'M-N-yearline-twospeeds': (c) => { K.night(c, t); K.yearLine(c, t, { y: 360, box: 1, you: 1, youH: 180, sweep: .55 }); K.twoSpeeds(c, t, { y: 820, fast: 1, slow: .6 }); },
};
const files = [];
for (const [name, fn] of Object.entries(panels)) {
  const cv = createCanvas(W, H), c = cv.getContext('2d'); c.fillStyle = '#080b27'; c.fillRect(0, 0, W, H);
  c.save(); fn(c); c.restore(); finish(c, t, K.PRINT113);
  const f = `${OUT}/${name}.jpg`; fs.writeFileSync(f, await cv.encode('jpeg', 86)); files.push(f); console.log(f);
}
execFileSync('python3', ['-c', `
import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob('${OUT}/*-*.jpg')); fs=[f for f in fs if not f.endswith('sheet.jpg')]
ims=[Image.open(f).resize((640,360)) for f in fs]; cols=3; rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*640,rows*360)); D=ImageDraw.Draw(S)
for i,(f,im) in enumerate(zip(fs,ims)):
  x,y=(i%cols)*640,(i//cols)*360; S.paste(im,(x,y)); D.rectangle([x,y,x+230,y+20],fill='#000'); D.text((x+5,y+4),f.split('/')[-1][:-4],fill='#ff0')
S.save('${OUT}/sheet.jpg',quality=85); print('${OUT}/sheet.jpg')`], { stdio: 'inherit' });
