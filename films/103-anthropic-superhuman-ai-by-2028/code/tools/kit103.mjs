#!/usr/bin/env node
// Kit gallery film 103: node tools/kit103.mjs [dir=/tmp/claude-0/f103/kit] [filter] → one still per kit part; sheet: python3 tools/sheet.py DIR OUT 4
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f103_kit.mjs';
import { finish } from '../lib/f10_editorial.mjs';
const dir = process.argv[2] || '/tmp/claude-0/f103/kit'; fs.mkdirSync(dir, { recursive: true });
const t = 7.3, { W, H } = K;
const pages = (await import('./kit103_pages.mjs')).pages(K, t);
const cv = createCanvas(W, H), c = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
const only = process.argv[3];
for (const [name, fn] of Object.entries(pages)) { if (only && !name.includes(only)) continue; c.save(); c.fillStyle = '#0b0f2a'; c.fillRect(0, 0, W, H); fn(c); c.restore(); finish(c, t, K.PRINT95); sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(`${dir}/t${name}.jpg`, await small.encode('jpeg', 85)); console.log(name); }
