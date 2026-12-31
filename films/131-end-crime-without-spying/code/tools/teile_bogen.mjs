// Musterbogen: node tools/teile_bogen.mjs  → docs/teile.jpg (Anleitung zu lib/f131_teile.mjs, jedes Teil mit seinem Aufruf)
import fs from 'node:fs';
import { canvas, plate, P, type, stage } from '../../../../bausatz/index.mjs';
import * as f from '../lib/f131_teile.mjs';

const [W, H] = [2400, 4560];
const [bild, c] = canvas(W, H);
c.drawImage(plate(W, H, (x, y) => 0.2 + 0.4 * (y / H), [[0, P.ink], [1, P.navy]]), 0, 0);
const note = (text, x, y) => type(c, text, x, y, { size: 24, color: '#c9d4f8', weight: 600, font: 'sans' });
const head = (text, y) => { c.fillStyle = '#33448c'; c.fillRect(40, y - 40, W - 80, 2); type(c, text, 40, y, { size: 32, color: '#ffffff', weight: 700, font: 'sans' }); };
const t = 1;

head('kamera(c, x, y, size, {…})   kameraPunkte(…)   lichtkegel(…)', 60);
f.kamera(c, 480, 290, 760, { tuch: 1, warm: 0.8, halter: { art: 'arm', nach: [640, 330] }, t }); note("tuch:1  halter:{art:'arm',nach:[700,330]}  warm:.8   (yaw -58, pitch 14, von 24)", 60, 640);
const eye = { yaw: -58, auge: 1, halter: { art: 'mast', nach: [120, 330] }, t };
const { linse, vorn } = f.kameraPunkte(1350, 200, 420, eye);
c.save(); c.beginPath(); c.rect(1080, 60, 560, 560); c.clip();
f.lichtkegel(c, linse, 20, [1090, 600], [1300, 620], { kraft: 0.6 }); f.kamera(c, 1350, 200, 420, eye); c.restore(); note("auge:1  halter 'mast'  + lichtkegel", 1100, 640);
f.kamera(c, 1800, 220, 460, { yaw: -8, pitch: 10, von: 12, auge: 1, t }); note('von vorn: yaw -8', 1710, 420);
f.kamera(c, 2150, 220, 460, { yaw: 160, pitch: 10, von: 10 }); note('von hinten: yaw 160', 2050, 420);
f.kamera(c, 1810, 530, 300, { yaw: 90, pitch: 0, von: 0 }); note('Seite: yaw 90', 1710, 640);
f.kamera(c, 2060, 540, 90, { tuch: 1, t }); f.kamera(c, 2160, 540, 60, { yaw: -20, auge: 1 }); f.kamera(c, 2270, 540, 120, { silhouette: '#33448c', yaw: 58 }); note('klein (90, 60), silhouette', 2030, 640);

head('tuch(c, art, {…})   stiche(…)   zipfel(…)   tuchBlende(c, u, t)', 740);
f.tuch(c, 'ausgebreitet', { x: 440, y: 960, b: 760, h: 320, falten: 0.6, t });
f.REGEL.forEach((word, i) => f.stiche(c, word, 110 + (i % 2) * 350, 930 + (i >> 1) * 100, 58, { u: i === 3 ? 0.6 : 1, nadel: i === 3, t }));
note("'ausgebreitet' {x,y,b,h}  +  stiche(c, REGEL[i], x, y, 58, {u, nadel:true})", 60, 1160);
f.tuch(c, 'haengend', { von: [900, 840], bis: [1290, 850], h: 200, t }); note("'haengend' {von,bis,h}", 940, 1160);
f.tuch(c, 'schnur', { von: [1380, 830], bis: [2340, 800], t }); note("'schnur' {von,bis,dick}", 1390, 900);
f.tuch(c, 'knoten', { x: 1450, y: 970, gross: 60, t }); note("'knoten' {x,y,gross}", 1390, 1160);
c.save(); c.beginPath(); c.rect(1840, 920, 500, 200); c.clip(); f.tuch(c, 'flaeche', { x: 2090, y: 1020, winkel: 32, t }); c.restore(); note("'flaeche' {winkel} · bildfüllend", 1840, 1160);

head('blase(c, x, y, w, {…})', 1260);
f.blase(c, 300, 1400, 440, { t }); note('Standardtext', 90, 1570);
f.blase(c, 720, 1400, 220, { tippt: 1, spitze: 'rechts', t }); note("tippt:1 spitze:'rechts'", 600, 1570);
f.blase(c, 1040, 1400, 220, { leer: true, t }); note('leer:true', 980, 1570);
f.blase(c, 1240, 1400, 60, {}); note('w 60', 1210, 1570);
f.blase(c, 1540, 1400, 380, { ton: 'matt' }); note("ton:'matt'", 1370, 1570);
f.blase(c, 1960, 1390, 260, { text: 'Home.', ton: 'papier', spitze: 'unten' }); note("text ton:'papier' spitze:'unten'", 1800, 1570);
f.blase(c, 2240, 1390, 200, { text: 'Hi', zeiger: true, t }); note('zeiger:true', 2170, 1570);

head("ki(c, 'claude'|'chatgpt'|'gemini', x, y, r, {…})", 1670);
f.ki(c, 'claude', 230, 1860, 140, { name: 'unten', t }); f.ki(c, 'chatgpt', 620, 1860, 140, { name: 'unten', dreh: 0.4, spricht: 1, t }); f.ki(c, 'gemini', 1010, 1860, 140, { name: 'unten', tuch: 1, dreh: -0.3, t });
note("name:'unten'", 160, 2130); note('spricht:1 dreh:.4', 540, 2130); note('tuch:1 dreh:-.3', 940, 2130);
f.ki(c, 'claude', 1330, 1780, 70, { wach: 0, name: 'rechts' }); note("wach:0 name:'rechts'", 1260, 1890);
f.ki(c, 'gemini', 1330, 1990, 60, { name: 'rechts', schrift: 44, denkt: 1, t }); note('denkt:1 schrift:44', 1260, 2100);
f.ki(c, 'chatgpt', 1840, 1860, 140, { wach: 0.5, namen: ['CHATGPT', null], name: 'rechts', schrift: 44, t }); note("wach:.5 namen:['CHATGPT',null]", 1760, 2130);

head('haustuer(c, x, y, h, {…})   faecher(…)   haus(…)   (x,y = Schwelle bzw. Boden)', 2230);
f.haustuer(c, 220, 2760, 360, { faecher: 1, stufen: 0, t }); note('faecher:1', 110, 2985);
f.haustuer(c, 560, 2760, 360, { auf: 0.6, licht: 0.4, stufen: 2, t }); note('auf:.6 stufen:2', 470, 2985);
f.haustuer(c, 880, 2760, 360, { von: 'innen', auf: 0.35, klein: 1, licht: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1], t }); note("von:'innen' klein:1", 780, 2985);
[0, 1, 2, 3, 4].forEach((i) => { f.haus(c, 1190 + i * 255, 2760, 225, { art: i, farbe: ['blau', 'pflaume', 'schiefer', 'petrol', 'backstein'][i], fenster: (k) => +(k % 3 === i % 3), tuer: 1, t }); note(`art:${i}`, 1150 + i * 255, 2800); });
f.haus(c, 1190, 2930, 70, { art: 1, fenster: () => 1, tuer: 1 }); f.haus(c, 1290, 2930, 70, { art: 3, tuer: 0 }); note('fenster:(i)=>0..1  tuer:0..1  auf:0..1  farbe  w 70', 1350, 2920);

head('strassenzug(c, S, {seite, licht(h,f), tuer(h), warm:[z,k]})   laterne(…)', 3030);
const S = stage({ x: 0, h: 1.6, d: 6, yh: 3220, f: 700, cx: 600 });
c.save(); c.beginPath(); c.rect(40, 3060, 1120, 340); c.clip();
f.strassenzug(c, S, { seite: -1, x: 6, seed: 2, licht: (h, k) => +((h * 7 + k) % 9 === 0), tuer: (h) => +(h === 2) }); f.strassenzug(c, S, { seite: 1, x: 6, seed: 5, licht: (h, k) => +((h * 5 + k) % 11 === 0), tuer: () => 0 }); c.restore();
['bogen', 'topf', 'peitsche', 'kaputt'].forEach((art, i) => { f.laterne(c, 1270 + i * 260, 3390, 300, { art, an: art === 'kaputt' ? 0 : 1, t }); note(`'${art}'${art === 'kaputt' ? ' an:0' : ''}`, 1230 + i * 260, 3440); });
note('seite:-1 / seite:1', 60, 3440); f.laterne(c, 2290, 3390, 90, { art: 'topf', t });

head("klinke(c, x, y, w, {…})   stiefel(c, x, y, h, {…})   spuren(c, weg, {…})", 3540);
f.klinke(c, 300, 3680, 210, { schild: true, nach: 'links' }); f.klinke(c, 560, 3660, 170, { material: 'licht' }); f.klinke(c, 720, 3640, 100, { material: 'holz', nach: 'rechts', druck: 1 }); f.klinke(c, 1080, 3650, 220, { tuch: 1, nach: 'links', t });
note('schild:true', 90, 3860); note("'licht'", 470, 3860); note("'holz' druck:1", 640, 3860); note('tuch:1', 960, 3860);
f.stiefel(c, 1320, 3820, 170, {}); f.stiefel(c, 1520, 3820, 170, { sicht: 'vorn' }); f.stiefel(c, 1660, 3820, 60, { nach: -1 }); f.stiefel(c, 1780, 3820, 130, { sicht: 'hinten' }); note("sicht 'seite' | 'vorn' | 'hinten', h 60", 1260, 3860);
f.spuren(c, [[1920, 3780], [2100, 3650], [2350, 3720]], { gross: 60, farbe: '#7f92dd', a: 1 }); f.spuren(c, [[1930, 3830], [2350, 3830]], { art: 'schuh', gross: 50, farbe: '#7f92dd', a: 1 }); note("spuren art 'stiefel' | 'schuh'", 1930, 3890);

head('schachtel(…)   mappe(…)   zettel(…)', 3980);
f.schachtel(c, 200, 4200, 270, {}); f.schachtel(c, 510, 4200, 240, { auf: 1, glimm: 1, t }); f.schachtel(c, 720, 4200, 80, { glimm: 0.6 }); note('zu', 90, 4240); note('auf:1 glimm:1', 420, 4240); note('w 80', 690, 4240);
f.mappe(c, 920, 4110, 190, { titel: 'CASE 6' }); f.mappe(c, 1330, 4110, 190, { auf: 1, titel: 'CASE 6' }); note("titel:'CASE 6'", 830, 4240); note('auf:1 blatt:(c)=>…', 1210, 4240);
f.zettel(c, 1680, 4110, 250, { winkel: -6 }); f.zettel(c, 2010, 4130, 240, { text: 'END CRIME', oese: 'oben', schnur: 90, hoch: 0.4 }); f.zettel(c, 2260, 4110, 90, {}); note('winkel:-6', 1600, 4240); note("oese:'oben' schnur:90", 1890, 4240); note('w 90', 2220, 4240);

head('WHO.<name>   crowd(i)   personOben(…)   USA   kreide() + bodenbild()', 4330);
const { personF } = await import('../../../../bausatz/index.mjs');
const names = ['du', 'home', 'boy', 'worthy', 'doorwoman', 'youngman', 'marke', 'muetze', 'mappe', 'child'];
names.forEach((name, i) => { const who = f.WHO[name]; const x = 80 + i * 112; personF(c, x, 4500, 150 * (who.gross ?? 1), { look: who.look, hair: who.hair }); type(c, name, x, 4530, { size: 19, color: '#c9d4f8', weight: 600, font: 'sans', align: 'center' }); });
for (let i = 0; i < 6; i++) { const who = f.crowd(i); personF(c, 1210 + i * 75, 4500, 150, { look: who.look, hair: who.hair }); } note('crowd(0…5)', 1330, 4530);
f.personOben(c, 1740, 4430, 100, { ph: 0.2, amp: 1 }); f.personOben(c, 1870, 4430, 60, { wer: f.WHO.home, richtung: 0 }); note('personOben', 1720, 4530);
c.fillStyle = '#3a56b8'; c.beginPath(); f.USA.forEach(([u, v]) => c.lineTo(1990 + u * 230, 4360 + v * 230)); c.fill(); note('USA', 2080, 4530);

fs.writeFileSync(new URL('../docs/teile.jpg', import.meta.url), await bild.encode('jpeg', 58));
console.log('docs/teile.jpg', Math.round(fs.statSync(new URL('../docs/teile.jpg', import.meta.url)).size / 1024), 'KB');
