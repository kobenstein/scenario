#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit90.mjs [dir=/tmp/claude-0/f90/kit]
// Contact sheet: python3 tools/sheet.py /tmp/claude-0/f90/kit /tmp/claude-0/f90/kit.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f90_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { clipPlate } from '../scenes/clips.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f90/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3;
const fakeT = { clip: () => ({ start: t - 3, end: t + 4 }) };
const pages = {
  '01-town': (c) => { K.town(c, t, { door: .5, you: { x: 820, y: 900, h: 70 } }); K.big(c, 'America is turning against AI', W / 2, 260, 104, 1, { align: 'center' }); },
  '02-town-close': (c) => { K.town(c, t, { cam: { z: 1.9, fx: 1175, fy: 760, x: 60 }, door: 1, figures: .8, you: { x: 900, walk: t * 4.6, h: 64 } }); K.caps(c, 'TOWN · CAM Z 1.9 · DOOR 1 · FIGURES', 120, 140, 1); },
  '03-booth': (c) => { K.booth(c, t, { pen: { lift: 1, at: [.12, .78] }, ballot: (x, w, h) => K.ballotFace(x, t, w, h, { text: 'Shall a large AI data center be built at the edge of town?', yes: .6 }) }); },
  '04-booth-rest': (c) => { K.booth(c, t, { pen: { lift: 0, swing: 1 }, ballot: (x, w, h) => K.ballotFace(x, t, w, h, { text: 'AI: yes or no?', strike: 1 }) }); },
  '05-ballot-cards-urn': (c) => { K.ground(c, t); for (let i = 0; i < 55; i++) K.card55(c, 160 + (i % 11) * 64, 210 + Math.floor(i / 11) * 96, 46, t, { flip: i < 52 ? 1 : 0 }); K.big(c, [['52', .9], [' of 55', 0]], 160, 760, 110, 1); K.urn(c, 1420, 760, 380, t, { slot: 1 }); K.source(c, 'SOURCE: BALLOTPEDIA, DEC 3', 1); },
  '06-senate': (c) => { K.senate(c, t, { board: (x, w, h) => { K.T(x, 'VOTES TAKEN', 30, 70, { size: 26, weight: 600, col: K.STEEL.lit, spacing: .16 }); K.T(x, '0', 30, 190, { size: 110, serif: true }); } }); K.nameCard(c, 'Bernie Sanders', 'U.S. SENATOR (I-VERMONT) · DEC 2, 2026', 160, 420, 1); },
  '07-week-clock': (c) => { K.ground(c, t); K.weekClock(c, t, { x: 700, y: 470, r: 300, day: 2, lit: [0, 1], levers: [{ day: 0, pull: 1 }, { day: 1, pull: 1 }, { day: 2, pull: .4 }] }); K.lever(c, 1450, 520, 200, t, { pull: 1, col: K.CYAN.body }); K.lever(c, 1700, 520, 200, t, { pull: .7, two: true }); },
  '08-brakes': (c) => { K.ground(c, t); K.chapterCard(c, t, 0, 1, { x: 700 }); K.chapterBar(c, t, 1, 1); K.brakeSign(c, 1, 1450, 500, 140, 1); K.brakeSign(c, 2, 1700, 500, 140, 1); },
  '09-post-quote': (c) => { K.ground(c, t); K.post(c, t, { x: 110, y: 130, w: 860, name: 'Sam Altman', handle: '@sama', date: 'NOV 30, 2026', text: 'We need limits on how smart superintelligence can get relative to people', mark: [2, 2], via: 'X · REBUILT, EXACT WORDING' }); K.quote(c, t, { x: 1110, y: 300, w: 700, size: 52, text: 'The only way to ensure universal compliance is to mandate it in law.', who: 'DARIO AMODEI · CEO, ANTHROPIC · NOV 30, 2026', src: 'DARIOAMODEI.COM' }); K.titlePlate(c, t, { x: 1110, y: 560, w: 300, title: 'Bernie Declares a National Emergency on AI', size: 28 }); },
  '10-lanes-bar': (c) => { K.ground(c, t); K.lanes(c, t, { pos: [.7, .45, .8], brake: [-2, .8, -2] }); K.brakeBar(c, 300, 1620, 470, 1, t, { label: 'A LIMIT THAT BINDS THEM ALL' }); ['ANTHROPIC', 'OPENAI', 'MICROSOFT AI'].forEach((n, i) => K.labPlate(c, n, 380 + i * 580, 800, 1)); },
  '11-locator-fronts': (c) => { K.ground(c, t); K.locator(c, t, 'TRENTON', { x: 330, y: 330, s: 360 }); K.locator(c, t, 'CLARKSVILLE', { x: 330, y: 760, s: 240, sub: 'DEC 1' }); K.front(c, 980, 520, 440, 'court', t, { label: 'OHIO SUPREME COURT' }); K.front(c, 1520, 520, 520, 'white', t, { label: 'THE WHITE HOUSE' }); K.front(c, 980, 860, 380, 'cityhall', t); K.front(c, 1520, 860, 480, 'capitol', t); },
  '12-figures-dc': (c) => { K.ground(c, t); K.dataCenter(c, 900, 520, 900, 170, t); K.you(c, 300, 760, 300); K.others(c, t, 640, 760, 3, 260); K.clipboard(c, 740, 560, 120, .6, t); K.senator(c, 1300, 860, 300, t); K.machine(c, 1700, 760, 60, t); },
  '14-report': (c) => { K.ground(c, t); K.report(c, t, { x: 520, title: 'When AI builds itself', org: 'ANTHROPIC', date: 'JUNE 2026' }); K.report(c, t, { x: 1400, open: .45, title: 'When AI builds itself', org: 'ANTHROPIC', date: 'JUNE 2026' }); },
  '13-clip': (c) => { K.ground(c, t); clipPlate(c, t, fakeT, 'C1', [800, 400, 320, 180], 1); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); fn(c); c.restore(); finish(c, t, K.PRINT90); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
