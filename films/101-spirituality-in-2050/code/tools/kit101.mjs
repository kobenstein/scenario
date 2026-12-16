#!/usr/bin/env node
// Kit gallery (film 101): one still per shared kit part, so builders see what exists before they draw.
//   node tools/kit101.mjs [dir=/tmp/claude-0/f101/kit] [filter]      contact sheet: python3 tools/sheet.py DIR DIR.jpg 3
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f101_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { timing } from '../lib/kit.mjs';
import { TIMING } from '../film.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f101/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3, Tm = timing(TIMING);
const lab = (c, s) => K.caps(c, s, 110, 160, 1, { col: '#ffffff' });
const pages = {
  '01-hill': (c) => { K.hillScene(c, t, { stars: .55, bubble: 1 }); lab(c, 'hillScene (thumbnail A) · stars .55 · bubble 1'); },
  '02-hill-stars': (c) => { K.hillScene(c, t, { stars: 1, milky: 1, dim: .85, bubble: 0, pairO: { look: .9 } }); lab(c, 'hillScene · stars 1 · milky 1 · dim .85 (the stars are back)'); },
  '03-table': (c) => { K.sundayTable(c, t, { spoon: 0, ai: { look: Math.PI * .9, turn: .6, listen: .8 } }); lab(c, 'sundayTable · spoon 0 · ai listens'); },
  '04-table-open': (c) => { const r = K.sundayTable(c, t, { spoon: 1, youArms: 'open', girlTurn: -1, dim: .4 }); K.bubble(c, r.youHands.R[0] - 10, r.youHands.R[1] - 70, 60, t, {}); lab(c, 'sundayTable · youArms open · dim .4 · bubble in your hands'); },
  '05-table-evening': (c) => { K.sundayTable(c, t, { evening: .8, clear: 1, adults: 0 }); lab(c, 'sundayTable · evening .8 · clear 1 · adults 0'); },
  '06-candle-chip': (c) => { K.candleChip(c, t, { q: 1, ribbon: 1, words: [['TO BELIEVE', 1], ['TO DOUBT', 1], ['TO SEARCH', 1]] }); lab(c, 'candleChip (thumbnail B) · q · ribbon · words'); },
  '07-library-oracle': (c) => { K.ground(c, t); K.library(c, t, { x1: 1180, reader: 1, point: 1 }); K.oracle(c, 1520, 820, 520, t, { beam: 1, answer: 'THE ANSWER.', struck: 1 }); lab(c, 'library · oracle (beam, struck)'); },
  '08-lanterns': (c) => { K.ground(c, t); K.bubble(c, 960, 330, 90, t, {}); K.lanterns(c, t, { n: 4, weights: 1 }); lab(c, 'lanterns · n 4 · weights 1 · bubble'); },
  '09-chapter': (c) => { K.ground(c, t); K.chapterCard(c, t, { n: 3 }); lab(c, 'chapterCard n 3'); },
  '10-signs': (c) => { K.ground(c, t); for (let n = 1; n <= 4; n++) { K.waySign(c, n, 300 + (n - 1) * 440, 420, 120, t); K.wayPips(c, 300 + (n - 1) * 440, 640, n, t); } lab(c, 'waySign 1-4 · wayPips'); },
  '11-quote-Q1': (c) => { K.ground(c, t); K.quoteCard101(c, Tm.quote('Q1').end, Tm, 'Q1', {}); },
  '12-quote-Q3': (c) => { K.ground(c, t); K.quoteCard101(c, 30, Tm, 'Q3', { t0: 20 }); },
  '13-bubbles': (c) => { K.ground(c, t); K.bubble(c, 400, 420, 150, t, {}); K.bubble(c, 960, 420, 150, t, { lines: ['Why are', 'we here?'] }); K.bubble(c, 1500, 420, 120, t, { col: 'cyan', text: '' }); K.bubble(c, 960, 760, 70, t, { col: 'paper', text: 'YES', tail: null }); lab(c, 'bubble gold · lines · cyan · paper'); },
  '14-people': (c) => { K.ground(c, t); K.you101(c, 500, 820, 520, {}); K.girl(c, 760, 820, 360, t, { turn: -1 }); K.girl(c, 1000, 820, 360, t, { turn: 1 }); K.seatedBack(c, 1340, 820, 260, t, { hair: 'short' }); K.seatedBack(c, 1560, 820, 240, t, { hair: 'long', turn: -.4 }); K.familyAI(c, 1760, 520, 40, t, { look: Math.PI, turn: .8, listen: 1 }); lab(c, 'you101 · girl (turn -1 / 1) · seatedBack short / long · familyAI'); },
  '15-chat-outline': (c) => { K.ground(c, t); K.chatWindow(c, t, { x: 120, y: 200, w: 760, h: 560, msgs: [{ who: 'you', text: 'Has God given up on me?' }, { who: 'ai', text: 'I am a machine. Here is a person you can call tonight.' }], input: 'Why are we here', typing: 1 }); K.countryOutline(c, 'california', 1060, 220, 420); K.countryOutline(c, 'europe', 1420, 260, 420, { col: K.STEEL.lit }); lab(c, 'chatWindow · countryOutline california / europe'); },
  '16-town-dawn': (c) => { K.sky(c, t, { dawn: .7, hor: 700 }); K.town(c, t, { y: 700, dawn: .7, lit: .3 }); K.machine(c, 1300, 260, 90, t); lab(c, 'sky dawn .7 · town dawn .7 · machine'); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); fn(c); c.restore(); finish(c, t, K.PRINT95); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
