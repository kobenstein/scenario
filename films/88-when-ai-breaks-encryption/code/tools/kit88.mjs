#!/usr/bin/env node
// Kit gallery: one still per shared kit part, so builders see what exists before they draw.  node tools/kit88.mjs [dir=/tmp/claude-0/f88/kit]
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f88_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import { clipPlate, CLIP_RECT } from '../scenes/clips.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f88/kit'; fs.mkdirSync(dir, { recursive: true });
const { W, H, P } = K, t = 7.3;
const fakeT = { clip: (id) => ({ start: t - 3, end: t + 4 }) };
const pages = {
  '01-locks': (c) => { K.ground(c, t); K.padlock(c, 260, 480, 260, t, { glow: 1, mark: 'RSA' }); K.padlock(c, 620, 480, 260, t, { open: 1 }); K.padlock(c, 980, 480, 260, t, { kind: 'new', mark: 'dots', glow: 1 }); K.padlock(c, 1340, 480, 260, t, { swap: .3 }); K.padlock(c, 1700, 480, 260, t, { crack: 1, lit: .5 }); ['old · RSA · glow', 'open 1', 'new · dots', 'swap .3', 'crack · lit .5'].forEach((s, i) => K.caps(c, s.toUpperCase(), 260 + i * 360, 760, 1, { align: 'center' })); },
  '02-hall': (c) => { K.hall(c, t, { cam: { z: .3 }, swap: (i, r) => (r < 2 ? 1 : null), newBehind: 1 }); K.big(c, [['Hall: rows 0-1 swapped, ', 0], ['newBehind 1', .9]], W / 2, 800, 70, 1, { align: 'center' }); },
  '03-ladder': (c) => { K.ground(c, t); K.ladder(c, t, { x: 700, y0: 820, y1: 120, marker: 896, wall: 1, marks: [{ bits: 829, label: 'RSA-250', sub: '829 BITS · FEB 2020', side: -1 }, { bits: 862, label: 'RSA-260', sub: '862 BITS', side: -1 }, { bits: 1024, label: '1024', sub: 'OUTDATED' }, { bits: 2048, label: '2048', sub: 'YOUR BANK’S LOCK', col: P.core1 }] }); K.padlock(c, 560, K.lerp(820, 120, (2048 - 768) / (2100 - 768)), 70, t, { glow: 1 }); },
  '04-lattice': (c) => { K.ground(c, t); const n = K.lattice(c, t, { x: 260, y: 200, w: 1400, h: 520, u: 1, path: [[1, 6], [3, 5], [4, 3], [6, 4], [8, 2], [10, 3], [12, 1]], pathU: .8 }); const [x, y] = n(12, 1); K.padlock(c, x + 90, y - 20, 150, t, { kind: 'new', mark: 'dots', glow: 1 }); K.machine(c, n(1, 6)[0] - 80, n(1, 6)[1] + 30, 40, t, { think: 1 }); K.caps(c, 'LATTICE + NEW LOCK + THE MACHINE (ANY AI)', 260, 800, 1); },
  '05-globe-folders': (c) => { K.ground(c, t); K.globe(c, t, { x: 520, y: 470, r: 330, swapped: .5, icons: true }); K.folder(c, t, 1200, 440, { open: 1, label: 'PUBLISHED · 30 NOV' }); K.folder(c, t, 1620, 440, { sealed: 1, label: 'NOT PUBLISHED' }); K.lightCone(c, 1620, 560, 260, 1); K.dial(c, 1200, 760, 50, .2, { label: 'QUANTUM' }); K.dial(c, 1620, 760, 50, .7, { label: 'A.I.', col: K.CYAN.body, hand: K.CYAN.core }); },
  '06-cards': (c) => { K.ground(c, t); K.nameCard(c, 'Vinod Vaikuntanathan', 'MIT · MEMBER OF THE REVIEW GROUP', 150, 220, 1); K.quoteCard(c, t, { x: 170, y: 420, w: 900, size: 64, text: 'There has been a discovery, and that discovery is new, and that discovery is valid.”', who: 'OLLIE WHITEHOUSE · CTO, UK NCSC · 3 DEC 2026', src: 'THE RECORD / THE REGISTER' }); K.postCard(c, t, { x: 1250, y: 150, w: 520, name: 'Name', sub: 'ROLE · 29 NOV 2026', text: 'A rebuilt post with the exact wording.', hot: 1 }); K.doc(c, t, { x: 1220, y: 400, w: 600, h: 400, head: 'ORG · DOCUMENT · DATE', title: 'Title of the document', lines: [null, 'the exact marked wording', null], marks: [{ line: 1, u: 1 }], size: 30 }); K.stamp(c, 'PUBLISHED', 1660, 760, 1, { size: 34, col: '#b8860b', rot: .05 }); K.source(c, 'SOURCE LINE · BOTTOM LEFT, ABOVE THE SUBTITLE BAND', 1); },
  '07-clip-footage': (c) => { K.ground(c, t); clipPlate(c, t, fakeT, 'C1', [800, 400, 320, 180], 1); },
  '08-phone': (c) => { K.ground(c, t); K.phone(c, t, { x: 960, y: 452, h: 770 }, (x, w, h) => { K.T(x, 'screen(ctx, 400, 820)', w / 2, 300, { size: 26, weight: 600, align: 'center' }); K.lockIcon(x, w / 2, 420, 80, P.core1); K.uiBar(x, 60, 520, 280, 14, P.halo0); K.uiCheck(x, w / 2, 620, 50, P.halo0, 1); }); },
};
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
for (const [name, fn] of Object.entries(pages)) { c.save(); fn(c); c.restore(); finish(c, t, K.PRINT88); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
