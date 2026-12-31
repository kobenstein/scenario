// Longer pieces of a life: newborns (6.33, 6.34), ten years for one vial (6.35), the river (6.36), one horse (6.37), your sister (6.38), the pie (6.39), the second band (6.40).
import { art, bk, dress, form, halo, lin, mix, orb, P, personF, personS, rgba, s2, sh, STRIDE, type, xo } from '../../../../bausatz/index.mjs';
import { chances, placed, WHO } from './signs.mjs';
import { filmed, gripArm, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { bulb, foldingChair } from './s3b_parts.mjs';
import { glow } from './s7_parts.mjs';
import { bass } from './s6_town.mjs';
import { air, APRICOT, blob, elder, folk, LAGOON, LILAC, little, mixHex, petals, ribbon, SPRING, tree, under } from './s6_parts.mjs';

// ── 6.33, 6.34 · every kid has a floor ──
const wardArt = () => art('129h ward', 2300, 1300, (c) => {
  c.drawImage(air('ward', 2300, 1300, [[1150, 760, 900, 1.8, 0.62]], { stops: LILAC, low: 0.03, seed: 1550 }), 0, 0, 2300, 1300);
  form(c, rect(0, 700, 2300, 600), '#544489', sh(0, 690, 0, 960, '#b888a4', 0.6));
}, 0.75);
/** A piece of the golden floor with its edge: x, y = middle of its front edge */
const plate = (ctx, x, y, w) => { const d = w * 0.26; halo(ctx, x, y - d * 0.4, w * 0.72, P.g1, 0.42); form(ctx, [[x - w * 0.42, y - d], [x + w * 0.42, y - d], [x + w / 2, y], [x - w / 2, y]], P.g2, sh(0, y - d, 0, y, P.g0, 0.85)); ctx.strokeStyle = rgba('#8a5626', 0.6); ctx.lineWidth = w * 0.008; for (let i = 1; i < 6; i++) { const u = i / 6 - 0.5; ctx.beginPath(); ctx.moveTo(x + u * w * 0.84, y - d); ctx.lineTo(x + u * w, y); ctx.stroke(); } form(ctx, rect(x - w / 2, y, w, w * 0.07), P.g3, sh(0, y, 0, y + w * 0.06, P.g1, 0.5)); };
const WRAPS = [SPRING.teal, SPRING.peach, SPRING.mint, SPRING.rose, SPRING.sky, SPRING.lav];
const SKINS = [['#f0c7a4', '#fff0da'], ['#8a5a44', '#d9a883'], ['#c08a68', '#f3cda6'], ['#6b4238', '#b98468'], ['#e0ae88', '#ffe6c8'], ['#a8745a', '#e3b894']];
/** A cot with a newborn that kicks. x, y = its feet, k = size */
function cot(ctx, x, y, k, i, t) {
  const wrap = WRAPS[i % 6]; const [skin, light] = SKINS[(i * 5) % 6];
  placed(ctx, x, y, k, 0, (c) => {
    for (const dx of [-150, 138]) form(c, rect(dx, -150, 12, 150), '#cdbcf0', sh(dx, 0, dx + 10, 0, '#ffffff', 0.8));
    form(c, (q) => q.arc(-144, 0, 13, 0, 7), SPRING.plum); form(c, (q) => q.arc(144, 0, 13, 0, 7), SPRING.plum);
    form(c, (q) => blob(q, [[-168, -196], [-150, -262], [-60, -272], [150, -262], [172, -196]]), '#d3c6ec', sh(-160, -280, 40, -180, '#fbf6ff', 0.75));
    const breath = 5 * Math.sin(t * 2.4 + i);
    // feet kick under the wrap
    for (const s of [0, 1]) { const kick = 18 * Math.max(0, Math.sin(t * 6 + i * 2 + s * 2.6)); form(c, (q) => q.ellipse(96 + s * 34, -262 - kick, 30, 34 + kick * 0.4, 0.3, 0, 7), wrap[1], sh(60, -310, 130, -250, wrap[2], 0.8)); }
    form(c, (q) => blob(q, [[-76, -216], [-70, -290 - breath], [0, -318 - breath], [90, -286], [140, -216]]), wrap[1], sh(-80, -330, 60, -220, wrap[2], 0.9), sh(150, -200, 60, -260, wrap[0], 0.5));
    form(c, (q) => q.arc(-104, -268 - breath * 0.4, 47, 0, 7), skin, sh(-150, -310, -90, -250, light, 0.9));
    form(c, (q) => blob(q, [[-148, -286], [-120, -322], [-78, -314], [-62, -282], [-100, -302]]), wrap[1], sh(-140, -330, -90, -290, wrap[2], 0.8));
    if (i % 3 === 0) { const wave = Math.sin(t * 5 + i) * 0.4; placed(c, -60, -300, 1, wave, (q) => { form(q, (p) => p.ellipse(0, -30, 13, 30, 0, 0, 7), wrap[1]); form(q, (p) => p.arc(0, -66, 15, 0, 7), skin, sh(-14, -80, 6, -60, light, 0.8)); }); }
    form(c, (q) => { q.moveTo(-172, -226); q.lineTo(172, -226); q.lineTo(158, -140); q.lineTo(-158, -140); q.closePath(); }, '#e3d6fa', sh(-170, -230, 40, -150, '#ffffff', 0.85), sh(180, -130, 60, -180, '#a08bd4', 0.7));
  });
}
const tag = (ctx, x, y, k, t, start) => { const u = bk(lin(start, start + 0.24, t), 2); if (u <= 0) return; const hang = 0.05 * Math.sin(t * 2.4 + x); placed(ctx, x, y, k, hang, (c) => { c.strokeStyle = '#7a62b8'; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, -52); c.lineTo(0, -92); c.lineTo(60, -52); c.stroke(); c.scale(1, Math.max(0.01, u)); form(c, (q) => q.roundRect(-150, -56, 300, 84, 14), '#fff4dc', sh(-150, -60, 60, 20, '#ffffff', 0.9), sh(160, 40, 60, -10, '#d9b9a8', 0.5)); type(c, 'RENT PAID', 0, 4, { size: 46, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#3a2a6e' }); }); };
export const wardShot = filmed(track((s) => [[s.a - 0.6, 900, 595, 1.1], [s.w('paid') + 0.1, 960, 570, 1.04], [s.w('no office') - 0.1, 960, 530, 0.98], [s.b + 0.6, 1000, 525, 1.05, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(wardArt(), -190, -110, 2300, 1300);
  // behind the glass: counter, form, waiting room, and one after the other rolls away
  const away = (phrase, late = 0) => { const at = s.w(phrase) - 0.08 + late; const u = Math.max(0, t - at); return 260 * u + 1500 * u * u; };
  ctx.save(); ctx.beginPath(); ctx.rect(150, 90, 1620, 470); ctx.clip();
  form(ctx, rect(150, 90, 1620, 470), '#435fa4', sh(0, 80, 0, 560, '#93a4dc', 0.6));
  form(ctx, rect(150, 500, 1620, 80), '#4a5aa6');
  const o = away('office'); placed(ctx, 450 + o, 505, 1, 0, (c) => { form(c, rect(-190, -150, 380, 150), SPRING.lav[0], sh(-190, -150, 60, 0, SPRING.lav[1], 0.9)); form(c, rect(-210, -168, 420, 22), '#ffe2b8'); form(c, rect(-170, -330, 340, 90), SPRING.plum); type(c, 'OFFICE', 0, -266, { size: 60, font: 'sans', weight: 800, sp: 6, align: 'center', color: '#fff1d6' }); for (const x of [-150, 150]) form(c, rect(x - 5, -240, 10, 80), SPRING.plum); });
  const f = away('no form', 0.12); placed(ctx, 880 + f, 500, 1, 0.05 * Math.sin(t * 3) + f * 0.0006, (c) => { form(c, rect(-130, -350, 260, 340), '#f6efff', sh(-130, -350, 80, -60, '#ffffff', 0.9), sh(150, 0, 20, -120, '#b0a0d8', 0.6)); type(c, 'FORM', 0, -282, { size: 56, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#3a2a6e' }); for (let i = 0; i < 6; i++) form(c, rect(-100, -246 + i * 36, i % 3 === 2 ? 130 : 200, 9), '#a99bd0'); });
  for (let i = 0; i < 4; i++) { const w = away('waiting', (3 - i) * 0.09); placed(ctx, 1190 + i * 150 + w, 512, 2.3, w ? 0.06 : 0, (c) => foldingChair(c, 1, i % 2 ? [SPRING.rose[1], SPRING.rose[2], SPRING.rose[0]] : [SPRING.teal[1], SPRING.teal[2], SPRING.teal[0]])); }
  form(ctx, [[500, 90], [700, 90], [440, 560], [240, 560]], rgba('#ffffff', 0.13)); form(ctx, [[1330, 90], [1390, 90], [1130, 560], [1070, 560]], rgba('#ffffff', 0.13));
  ctx.restore();
  ctx.strokeStyle = '#efe6ff'; ctx.lineWidth = 22; ctx.strokeRect(150, 90, 1620, 470); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(960, 90); ctx.lineTo(960, 560); ctx.stroke();
  const [rent, paid] = [s.w('rent') - 0.1, s.w('paid')];
  // two rows of cots, each on its own piece of floor
  for (let i = 0; i < 5; i++) { const x = 230 + i * 365; plate(ctx, x, 712, 300); cot(ctx, x, 690, 0.62, i + 4, t); }
  for (let i = 0; i < 4; i++) { const x = 250 + i * 475; plate(ctx, x, 985, 430); cot(ctx, x, 952, 1.02, i, t); tag(ctx, x + 10, 842, 1, t, mix(rent, paid, i / 3)); }
}, () => [960, 640, 1380, 0.48, '#2a1f5c']);

// ── 6.35 · ten years for one vial ──
const LAB = { win: [330, 130, 760, 560] };
const labArt = () => art('129h lab', 2400, 1300, (c) => {
  c.drawImage(air('lab', 2400, 1300, [[900, 520, 760, 1.4, 0.5], [1900, 700, 380, 1, 0.3]], { stops: LAGOON, low: 0.05, seed: 1556 }), 0, 0, 2400, 1300);
  const v = chances(1557, 60); for (const y of [240, 430]) { form(c, rect(1440, y, 900, 16), '#4f7f9c'); for (let i = 0; i < 11; i++) { const h = 50 + 70 * v[i + y / 10]; form(c, (q) => q.roundRect(1470 + i * 78, y - h, 44, h, 10), ['#2f7d8c', '#5f6fb8', '#3f9a90'][i % 3], sh(1460 + i * 78, y - h, 1510 + i * 78, y, '#c9f0e0', 0.45)); } }
}, 0.75);
/** Four seasons outside: sky, hill, crown, how full the crown is */
const SEASONS = [['#8fb4ee', '#7fcfae', '#eaa6c4', 1], ['#7fc8de', '#4fae90', '#5fb98a', 1.08], ['#b3a0dc', '#d9a56a', '#f0a457', 1], ['#7f8fc8', '#dfe6fb', '#c4cdf0', 0.62]];
const seasonAt = (year) => { const i = Math.floor(year); const u = s2(year - i); const [a, b] = [SEASONS[i % 4], SEASONS[(i + 1) % 4]]; return [0, 1, 2].map((k) => mixHex(a[k], b[k], u)).concat(mix(a[3], b[3], u)); };
const PETRI = { x: 1430, y: 818 };
export const labShot = filmed(track((s) => [[s.a - 0.6, 880, 540, 1.04], [s.w('ten years') + 0.3, 930, 545, 1.0], [s.w('rare') - 0.2, 1080, 590, 1.16], [s.b + 0.6, 1130, 600, 1.24, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(labArt(), -240, -110, 2400, 1300);
  const year = 10 * lin(s.w('somebody') - 0.4, s.w('rare') + 0.1, t) ** 0.95; // ten changes, softly
  const [sky, hill, crown, full] = seasonAt(year);
  const [wx, wy, ww, wh] = LAB.win;
  glow(ctx, wx + ww / 2, wy + wh / 2, 700, '#c9d8ff', 0.4);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  form(ctx, rect(wx, wy, ww, wh), sky, sh(0, wy + wh, 0, wy + 60, '#fff0d0', 0.6));
  form(ctx, (c) => blob(c, [[wx - 60, wy + wh + 40], [wx - 40, wy + 420], [wx + 240, wy + 350], [wx + 540, wy + 420], [wx + ww + 80, wy + 370], [wx + ww + 80, wy + wh + 40]]), hill, sh(0, wy + 340, 0, wy + 520, '#ffffff', 0.35));
  const [tx, ty] = [wx + 270, wy + 470];
  form(ctx, [[tx - 16, ty], [tx - 10, ty - 150], [tx - 80, ty - 250], [tx - 64, ty - 256], [tx, ty - 176], [tx + 66, ty - 270], [tx + 82, ty - 262], [tx + 14, ty - 148], [tx + 18, ty]], '#4a3f7c');
  const v = chances(1558, 80);
  form(ctx, (c) => { for (let i = 0; i < 13; i++) { const [px, py, r] = [tx + (v[i] - 0.5) * 260, ty - 270 + (v[i + 13] - 0.5) * 170, (42 + 34 * v[i + 26]) * full]; c.moveTo(px + r, py); c.arc(px, py, r, 0, 7); } }, crown, orb(tx - 60, ty - 330, 220, '#ffffff', 0.45));
  // what falls: petals, leaves, snow, always as much, only its colour changes
  for (let i = 0; i < 30; i++) { const u = (t * (0.35 + 0.25 * v[i]) + v[i + 30]) % 1; ctx.fillStyle = rgba(mixHex(crown, '#ffffff', 0.45), 0.85); ctx.beginPath(); ctx.arc(wx + ((v[(i * 7) % 80] * ww + 80 * u) % ww), wy + wh * u, 5 + 4 * v[i + 40], 0, 7); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#7fa8bc'; ctx.lineWidth = 20; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  // the bench, a lamp, she never leaves
  form(ctx, rect(-200, 820, 2500, 40), '#6fa0ae', sh(0, 812, 0, 856, '#e4fff2', 0.7)); form(ctx, rect(-200, 860, 2500, 400), '#16324f', sh(0, 850, 0, 1000, '#3a7a8c', 0.6));
  const h = 780;
  const x = 640;
  const nod = 0.05 * Math.sin(t * 2.2);
  for (const dx of [-60, 0, 46]) form(ctx, [[x - 30 + dx * 0.4, 830], [x - 14 + dx * 0.4, 830], [x - 14 + dx, 1034], [x - 30 + dx, 1034]], '#5f86a8'); form(ctx, (c) => c.ellipse(x - 26, 832, 92, 18, 0, 0, 7), '#7f92dc', sh(x - 110, 810, x, 840, '#eef2ff', 0.7));
  personS(ctx, x, 1030, h, { t, look: dress(['#c9d8f0', '#ffffff', '#6f86bc'], 'brown', { hair: mixHex('#2a1f3f', '#b9b2cc', lin(3, 10, year)) }), hair: 'bun', sit: 1, bow: 0.42 + nod, arms: 'desk', l: 0.8, r: 0.6 });
  // microscope
  placed(ctx, 905, 822, 1.15, 0, (c) => { form(c, (q) => q.roundRect(-90, -26, 190, 26, 10), '#4a5aa6', sh(-90, -30, 40, 0, '#c9d6ff', 0.8)); form(c, (q) => { q.moveTo(70, -20); q.bezierCurveTo(130, -130, 90, -230, 10, -240); q.lineTo(4, -206); q.bezierCurveTo(60, -190, 76, -120, 34, -20); q.closePath(); }, '#4a5aa6', sh(120, -200, 40, -100, '#c9d6ff', 0.7)); placed(c, -8, -176, 1, -0.45, (q) => { form(q, (p) => p.roundRect(-22, -96, 44, 170, 12), '#7f92dc', sh(-24, 0, 14, 0, '#eef2ff', 0.8)); form(q, rect(-15, -122, 30, 28), '#2a2f6e'); }); form(c, rect(-70, -78, 110, 12), '#2a2f6e'); });
  // a notebook for every year
  for (let i = 0; i < 10; i++) { const u = bk(lin(i + 0.35, i + 0.8, year), 1.2); if (u <= 0) continue; const tone = WRAPS[(i * 5) % 6]; const y = 818 - i * 27 - 90 * (1 - u); ctx.save(); ctx.globalAlpha *= Math.min(1, lin(i + 0.35, i + 0.55, year)); placed(ctx, 1170 + 9 * Math.sin(i * 2.3), y, 1, 0.02 * Math.sin(i * 4), (c) => { form(c, (q) => q.roundRect(-82, -25, 164, 25, 5), tone[1], sh(-84, -30, 40, 0, tone[2], 0.8)); form(c, rect(-76, -19, 152, 5), '#fff4e0'); }); ctx.restore(); }
  // one vial for it
  const fill = s2(lin(s.w('ten years') - 0.1, s.w('rare') + 0.05, t));
  const light = settle(s.w('rare') - 0.1, s.w('rare') + 0.3, t);
  const { x: vx, y: vy } = PETRI;
  halo(ctx, vx, vy - 110, 380, '#ffd9a0', 0.25 + 0.55 * light);
  placed(ctx, vx, vy, 1, 0, (c) => {
    form(c, (q) => q.roundRect(-66, -210, 132, 210, 26), rgba('#dff6ff', 0.5), sh(-70, 0, 0, 0, '#ffffff', 0.7));
    c.save(); c.beginPath(); c.roundRect(-56, -200, 112, 192, 20); c.clip(); const y = -10 - 150 * fill; form(c, (q) => { q.moveTo(-60, 0); q.lineTo(-60, y); q.quadraticCurveTo(-20, y - 7 * Math.sin(t * 4), 0, y); q.quadraticCurveTo(30, y + 7 * Math.sin(t * 4), 60, y); q.lineTo(60, 0); q.closePath(); }, '#f2a86e', orb(-10, y + 60, 130, '#fff0c0', 0.95)); c.restore();
    form(c, (q) => q.roundRect(-48, -262, 96, 56, 10), SPRING.lav[1], sh(-50, -270, 20, -210, SPRING.lav[2], 0.9)); c.fillStyle = rgba('#ffffff', 0.75); c.beginPath(); c.roundRect(-46, -190, 12, 140, 6); c.fill();
    form(c, (q) => q.roundRect(-64, -128, 128, 70, 8), '#fff6e4'); type(c, 'RARE', 0, -80, { size: 40, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#3a2a6e', a: settle(s.w('rare') - 0.12, s.w('rare') + 0.08, t) });
  });
}, () => [960, 560, 1320, 0.49, '#081a30']);
export const labWindow = labShot.on(() => rect(...LAB.win));

// ── 6.36 · carts out of the river ──
const riverArt = () => art('129h river', 2700, 1400, (c) => {
  c.drawImage(air('river sky', 2700, 1400, [[1500, 520, 800, 1.7, 0.7]], { stops: [[0, '#2f3a86'], [0.3, '#5c5aaa'], [0.55, '#a878b0'], [0.8, '#dc9a92'], [1, '#ffd0a0']], low: 0.08, seed: 1562 }), 0, 0, 2700, 1400);
  form(c, (q) => blob(q, [[-80, 640], [300, 540], [800, 590], [1300, 500], [1900, 560], [2780, 480], [2780, 900], [-80, 900]]), '#7d63b4', sh(0, 440, 0, 640, SPRING.lav[1], 0.8));
}, 0.75);
/** The bank rises out of the water, under water it falls steeply */
const bankTop = (x) => (x > 520 ? 888 - 0.17 * (x - 520) : 888 + 0.62 * (520 - x)) + 8 * Math.sin(x * 0.008);
const LEVEL = 880;
const CART = { k: 1.75, w: 320, h: 260 };
const cartArt = () => art('129h cart', 320, 260, (c) => {
  Object.assign(c, { lineCap: 'round', lineJoin: 'round' });
  const wire = (colour, width) => { Object.assign(c, { strokeStyle: colour, lineWidth: width }); c.beginPath(); c.moveTo(16, 30); c.lineTo(54, 34); c.lineTo(96, 190); c.lineTo(280, 190); c.stroke(); c.beginPath(); c.moveTo(62, 60); c.lineTo(300, 78); c.lineTo(280, 160); c.lineTo(88, 160); c.closePath(); c.stroke(); };
  form(c, [[62, 60], [300, 78], [280, 160], [88, 160]], rgba('#4a3f8c', 0.55));
  wire('#5a4c98', 13); wire('#f6efff', 8);
  Object.assign(c, { strokeStyle: '#d9ccf4', lineWidth: 4 }); for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(62 + i * 34, 62 + i * 2.6); c.lineTo(88 + i * 27.4, 160); c.stroke(); } for (const y of [92, 126]) { c.beginPath(); c.moveTo(70 + (y - 60) * 0.26, y); c.lineTo(296 - (y - 78) * 0.24, y + 6); c.stroke(); }
  for (const x of [118, 262]) { form(c, (q) => q.arc(x, 220, 22, 0, 7), SPRING.plum, sh(x - 22, 198, x, 220, '#a996dc', 0.8)); form(c, (q) => q.arc(x, 220, 7, 0, 7), '#d9ccf4'); }
}, 2.4);
/** Water weed over the edge of the basket. It swings behind */
const weed = (c, t, seed) => { const v = chances(1566 + seed, 12); for (let i = 0; i < 5; i++) { const x = -84 + 46 * i + 16 * v[i]; const l = 52 + 60 * v[i + 5]; const off = 10 * Math.sin(t * 5 + i); Object.assign(c, { strokeStyle: i % 2 ? '#2f8f86' : '#6cc49a', lineWidth: 11, lineCap: 'round', lineJoin: 'round' }); c.beginPath(); c.moveTo(x - 14, -152); c.quadraticCurveTo(x - 6, -190 + 4 * i, x + 4, -150); c.bezierCurveTo(x + 16, -150 + l * 0.4, x - 8, -150 + l * 0.6, x + 4 + off, -150 + l); c.stroke(); } };
/** A duck that sees no reason to get out. Origin under its belly */
const duck = (c, t) => { form(c, (q) => blob(q, [[-58, -16], [-66, -46], [-30, -34], [14, -44], [44, -26], [36, -2], [-20, 6]]), '#fff6ec', sh(0, -50, 10, 0, '#ffffff', 0.8), sh(0, 12, 0, -20, '#a898d0', 0.7)); placed(c, 32, -34, 1, 0.1 * Math.sin(t * 7), (q) => { form(q, (p) => blob(p, [[-16, 8], [-12, -34], [8, -52], [28, -38], [22, -18], [12, 8]]), '#fff6ec', orb(4, -40, 34, '#ffffff', 0.8)); form(q, [[24, -38], [56, -28], [24, -20]], SPRING.peach[1]); form(q, (p) => p.arc(14, -36, 4, 0, 7), SPRING.plum); }); };
export const riverShot = filmed(track((s) => [[s.a - 0.6, 700, 640, 1.22], [s.w('river'), 930, 560, 1.0], [s.b + 0.6, 1040, 540, 0.98, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(riverArt(), -340, -160, 2700, 1400);
  [[210, 0, 0.8], [1880, 2, 1.1]].forEach(([x, tone, k], i) => tree(ctx, x, 640 - 0.05 * x, k, tone, 0.02 * Math.sin(t * 1.5 + i)));
  form(ctx, (c) => { c.moveTo(-300, bankTop(-300)); for (let x = -300; x <= 2300; x += 40) c.lineTo(x, bankTop(x)); c.lineTo(2300, 1300); c.lineTo(-300, 1300); c.closePath(); }, '#4f9f8c', sh(0, 600, 0, 860, SPRING.mint[1], 0.8), sh(0, 1080, 0, 840, SPRING.teal[0], 0.8));
  const heave = (time) => 125 * (time - s.a) + 30 * Math.sin((time - s.a) * 5);
  const pull = heave(t);
  // three carts on one rope: one is out, one is coming, one shows its handle
  const at = (i) => { const x = 700 - i * 560 + pull; const y = bankTop(x); const slope = Math.atan2(bankTop(x + 110) - bankTop(x - 110), 220); return [x, y, slope]; };
  const onCart = ([x, y, slope], px, py) => [x + (px * Math.cos(slope) - py * Math.sin(slope)) * CART.k, y + (px * Math.sin(slope) + py * Math.cos(slope)) * CART.k];
  const people = [[1270, 3], [1480, null], [1690, 13]].map(([x, who], i) => ({ x: x + 0.35 * pull, h: [545, 560, 530][i], who }));
  const tug = 0.05 * Math.sin((t - s.a) * 5 + 1.2);
  const grips = people.map(({ x, h }) => [x - 0.216 * h, bankTop(x) + 4 - 0.63 * h]);
  const rope = (points, width = 11) => { for (const [colour, wide] of [['#6a4a5e', width + 4], ['#fff1d0', width]]) { Object.assign(ctx, { strokeStyle: colour, lineWidth: wide, lineCap: 'round', lineJoin: 'round' }); ctx.beginPath(); points.forEach((q) => ctx.lineTo(...q)); ctx.stroke(); } };
  for (let i = 2; i >= 0; i--) {
    const spot = at(i);
    if (i) rope([onCart(spot, 138, -150), onCart(at(i - 1), -96, -44)], 9);
    placed(ctx, spot[0], spot[1], CART.k, spot[2], (c) => {
      if (i === 0) placed(c, 26, -160, 1.15, -spot[2], (q) => duck(q, t));
      c.drawImage(cartArt(), -160, -242, 320, 260);
      weed(c, t, i);
    });
    // what was in it runs out again
    const v = chances(1563 + i, 40);
    for (let k = 0; k < 16; k++) { const u = (t * 1.7 + v[k]) % 1; const [x, y] = onCart(spot, -80 + 200 * v[k + 16], -82); ctx.fillStyle = rgba('#e4f7ff', 0.95 * (1 - u * u)); ctx.beginPath(); ctx.ellipse(x, y + 190 * u * u, 5, 13 + 9 * u, 0, 0, 7); ctx.fill(); }
  }
  under(ctx, at(0)[0], at(0)[1] + 6, 230, 0.4);
  people.forEach(({ x, h, who }, i) => { under(ctx, x, bankTop(x) + 6, 90, 0.35); personS(ctx, x, bankTop(x) + 4, h, { t: t + i, ...(who === null ? WHO.you : folk(who)), arms: 'desk', bow: -0.2 - tug, nod: 0.15, flip: true, ph: -(0.35 * pull + i * 70) / (STRIDE * h), amp: 0.75, l: 0.9, r: 0.5 }); });
  const last = grips[2];
  rope([onCart(at(0), 138, -150), ...grips, [last[0] + 200, last[1] + 60], [last[0] + 270, last[1] + 190], [last[0] + 330, bankTop(last[0] + 330)]]);
  people.forEach(({ h }, i) => { const [x, y] = grips[i]; const look = (i === 1 ? WHO.you : folk(people[i].who)).look; for (const dx of [-13, 15]) form(ctx, (c) => c.ellipse(x + dx, y, 0.026 * h, 0.03 * h, 0.2, 0, 7), look.skin[0], orb(x + dx - 5, y - 6, 0.03 * h, look.skin[1], 0.8)); });
  // the water in front, and rings where a cart breaks through
  const top = (x) => LEVEL + 7 * Math.sin(x * 0.012 + t * 2.6) + 90 * lin(500, 1500, x) ** 1.4 + 40 * lin(1100, 2300, x);
  form(ctx, (c) => { c.moveTo(-300, 1400); for (let x = -300; x <= 2300; x += 40) c.lineTo(x, top(x)); c.lineTo(2300, 1400); c.closePath(); }, rgba('#2f7a9c', 0.94), sh(0, LEVEL - 20, 0, LEVEL + 90, '#f0b8a8', 0.7), sh(0, 1140, 0, 960, '#143f66', 0.8));
  for (const i of [1, 2]) { const [x] = at(i); for (let k = 0; k < 2; k++) { const u = (t * 0.9 + k / 2) % 1; Object.assign(ctx, { strokeStyle: rgba('#fff4e4', 0.75 * (1 - u)), lineWidth: 7 * (1 - u) + 2 }); ctx.beginPath(); ctx.ellipse(x, top(x) + 14, 170 + 190 * u, 16 + 24 * u, 0, 0, 7); ctx.stroke(); } }
  for (let i = 0; i < 12; i++) { const v = chances(1569 + i, 4); const x = ((v[0] * 2400 + 60 * t * (0.5 + v[1])) % 2500) - 280; const y = top(x) + 40 + 130 * v[2]; ctx.strokeStyle = rgba('#ffe4d0', 0.45); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 50, y - 8, x + 60 + 80 * v[3], y); ctx.stroke(); }
}, () => [1050, 520, 1360, 0.51, '#1c1c52']);

// ── 6.37 · the same horse ──
/** A horse from the side, facing right, feet at y = 0, 1000 high to its ears. skill 0 = first try, 1 = he can do it */
function horse(ctx, x, y, h, skill, { seed = 1, t = 0, tones = ['#a8644e', '#ffc99a', '#5f3550'], mane = '#4a2a52', nod = 0, tail = 0 } = {}) {
  const v = chances(1580 + seed * 7, 60).map((value) => (value - 0.5) * 3.4 * (1 - skill) ** 1.2);
  let n = 0; const q = (px, py, much = 1) => [px + 90 * v[n++ % 60] * much, py + 90 * v[n++ % 60] * much];
  placed(ctx, x, y, h / 1000, 0, (c) => {
    const thin = mix(0.42, 1, skill);
    const limbs = (points, widths, tone) => { c.lineCap = 'round'; c.lineJoin = 'round'; for (let i = 1; i < points.length; i++) { const [[ax, ay], [bx, by]] = [points[i - 1], points[i]]; const [wa, wb] = [widths[i - 1] * thin, widths[i] * thin]; const a = Math.atan2(by - ay, bx - ax) + Math.PI / 2; const [cx, sy] = [Math.cos(a), Math.sin(a)]; form(c, [[ax + cx * wa, ay + sy * wa], [bx + cx * wb, by + sy * wb], [bx - cx * wb, by - sy * wb], [ax - cx * wa, ay - sy * wa]], tone, sh(0, -500, 0, -200, tones[1], 0.25)); form(c, (p) => p.arc(bx, by, wb, 0, 7), tone); } };
    const leg = (px, tone, back) => { const top = q(px, -430, 0.6); const knee = q(px + (back ? -34 : 6), -230, 0.6); const heel = q(px + (back ? -12 : 0), -40, 0.6); limbs([top, knee, heel], [back ? 66 : 50, 28, 20], tone); form(c, [[heel[0] - 28 * thin, heel[1] + 2], [heel[0] + 26 * thin, heel[1] + 2], [heel[0] + 42 * thin, 0], [heel[0] - 34 * thin, 0]], mane); };
    leg(-190, tones[2], true); leg(230, tones[2], false);
    // tail
    const [ta, tb, tc] = [q(-330, -590, 0.5), q(-440 - 40 * tail, -470), q(-400 - 110 * tail, -210)];
    c.strokeStyle = mane; c.lineCap = 'round'; c.lineWidth = 62 * thin; c.beginPath(); c.moveTo(...ta); c.quadraticCurveTo(...tb, ...tc); c.stroke();
    form(c, (p) => blob(p, [q(-350, -560), q(-290, -650), q(-120, -640), q(80, -625), q(250, -680), q(330, -560), q(280, -420), q(60, -368), q(-160, -400), q(-310, -410)]), tones[0], sh(-300, -720, -40, -480, tones[1], 0.9), sh(0, -330, 0, -500, tones[2], 0.75));
    leg(-270, tones[0], true); leg(290, tones[0], false);
    // neck and head
    const sway = nod * 60;
    form(c, (p) => blob(p, [q(170, -640), q(300, -800), q(400 + sway * 0.3, -930 + sway), q(500 + sway * 0.4, -880 + sway), q(450, -700), q(350, -500)]), tones[0], sh(200, -900, 380, -650, tones[1], 0.85));
    const big = mix(1.35, 1, skill);
    const [hx, hy] = q(430 + sway * 0.4, -900 + sway, 0.6);
    placed(c, hx, hy, big, 0.62 + 0.25 * nod + v[50] * 0.4, (p) => { form(p, (o) => blob(o, [[-60, -40], [20, -66], [130, -48], [240, -40], [262, 4], [236, 42], [130, 44], [20, 62], [-50, 40]]), tones[0], sh(0, -80, 90, 40, tones[1], 0.9), sh(260, 50, 160, 0, tones[2], 0.7)); form(p, (o) => o.arc(66, -14, 11, 0, 7), '#1d1238'); form(p, (o) => o.arc(234, 4, 7, 0, 7), '#1d1238'); });
    for (const dx of [0, 40]) form(c, [q(388 + dx + sway * 0.4, -930 + sway, 0.4), q(400 + dx + sway * 0.4, -1010 + sway, 0.4), q(436 + dx + sway * 0.4, -930 + sway, 0.4)], tones[0]);
    c.strokeStyle = mane; c.lineWidth = 58 * thin; c.beginPath(); c.moveTo(...q(394 + sway * 0.4, -950 + sway, 0.4)); c.quadraticCurveTo(...q(260, -850, 0.8), ...q(196, -660, 0.6)); c.stroke();
  });
}
const PICTURES = 4;
const easelAt = (i) => ({ x: 330 + i * 560, y: 860, w: 480, h: 400 });
const meadowArt = () => art('129h meadow', 4200, 1400, (c) => {
  c.drawImage(air('meadow', 4200, 1400, [[2900, 560, 1300, 2, 0.74]], { stops: [[0, '#2a3f86'], [0.35, '#4a70b0'], [0.65, '#8488c6'], [0.85, '#cc98ac'], [1, '#ffca98']], low: 0.1, seed: 1590, den: 0.6 }), 0, 0, 4200, 1400);
  form(c, (q) => blob(q, [[-100, 860], [500, 660], [1100, 740], [1800, 620], [2500, 730], [3200, 640], [4300, 740], [4300, 1000], [-100, 1000]]), SPRING.lav[1], sh(0, 600, 0, 860, SPRING.lav[2], 0.8));
  form(c, rect(0, 880, 4200, 520), '#43907f', sh(0, 870, 0, 1060, SPRING.mint[1], 0.7), sh(0, 1400, 0, 1050, SPRING.teal[0], 0.7));
}, 0.6);
const canvasArt = (i) => art(`129h horse picture ${i}`, 520, 440, (c) => {
  form(c, rect(10, 10, 500, 420), '#f3e6d0', sh(0, 0, 320, 300, '#fffaf0', 0.8)); const skill = [0, 0.42, 0.75, 1][i];
  if (i > 1) { form(c, rect(24, 24, 472, 270), i > 2 ? '#8fc0e4' : '#c9d6ee', sh(0, 300, 0, 60, '#ffe9c4', 0.8)); form(c, rect(24, 290, 472, 126), SPRING.mint[1], sh(0, 280, 0, 380, SPRING.mint[2], 0.7)); }
  horse(c, 236, 400, 340, skill, { seed: i + 1 });
}, 1.5);
export const horseShot = filmed(track((s) => [[s.a - 0.6, 600, 610, 1.14], [s.w('same') - 0.1, 800, 600, 1.08], [s.b - 0.55, 2250, 590, 1.0], [s.b + 0.6, 2400, 590, 1.04, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(meadowArt(), -240, -150, 4200, 1400);
  for (const [x, tone, k] of [[60, 0, 1.6], [1170, 2, 1.3], [2960, 1, 1.9], [3560, 0, 1.9]]) tree(ctx, x, 850, k, tone, 0.02 * Math.sin(t * 1.4 + x));
  for (let i = 0; i < PICTURES; i++) {
    const { x, y, w, h } = easelAt(i);
    under(ctx, x, y + 116, 230, 0.28);
    for (const dx of [-150, 150]) form(ctx, [[x + dx * 0.4 - 8, y - h - 60], [x + dx * 0.4 + 8, y - h - 60], [x + dx + 12, y + 116], [x + dx - 12, y + 116]], '#8a5a72', sh(x + dx * 0.4 - 10, 0, x + dx, 0, '#ffd9b8', 0.6));
    form(ctx, rect(x - 210, y, 420, 18), '#8a5a72', sh(0, y, 0, y + 16, '#ffd9b8', 0.8));
    ctx.save(); ctx.translate(x, y); ctx.drawImage(canvasArt(i), -260, -430, 520, 440); ctx.restore();
  }
  // the model has had enough
  const X = 2660;
  under(ctx, X, 968, 330, 0.35);
  horse(ctx, X, 966, 640, 1, { t, nod: 0.6 + 0.4 * Math.sin(t * 2.1), tail: Math.sin(t * 6), tones: ['#a8644e', '#ffd2a6', '#5f3550'] });
  // the painter at the last picture
  const px = 2250; under(ctx, px, 990, 120, 0.35);
  const stroke = 26 * Math.sin(t * 9);
  personS(ctx, px, 986, 640, { t, ...folk(12), flip: true, arms: 'none', l: 0.8, r: 0.6, nod: 0.1 });
  const palm = [px - 170, 640 + stroke]; ctx.strokeStyle = '#ffe2b8'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(palm[0] + 14, palm[1] + 10); ctx.lineTo(palm[0] - 84, palm[1] - 44); ctx.stroke(); form(ctx, (c) => c.ellipse(palm[0] - 92, palm[1] - 48, 18, 9, 0.5, 0, 7), SPRING.peach[1]);
  sleeveArm(ctx, [[px - 4, 986 - 0.755 * 640], [px - 66, 986 - 0.56 * 640], palm], 640, folk(12).look);
  petals(ctx, t, { count: 24, seed: 11, box: [900, 0, 2600, 1100], speed: 70, size: 8 });
}, () => [1000, 580, 1330, 0.49, '#1f2a62']);

// ── 6.38 · dinner with your sister ──
const SISTER = { look: dress(['#c77fa6', '#ffe0ee', '#6d3f72'], 'brown', { hair: '#241a3a' }), hair: 'curl' };
const dinnerArt = () => art('129h restaurant', 2300, 1300, (c) => {
  c.drawImage(air('restaurant', 2300, 1300, [[1240, 520, 700, 1.4, 0.7]], { stops: APRICOT, low: 0.05, seed: 1600 }), 0, 0, 2300, 1300);
  form(c, rect(150, 90, 520, 560), '#2f3a86', sh(150, 650, 400, 200, '#c79ad0', 0.7)); c.strokeStyle = '#8a5a72'; c.lineWidth = 18; c.strokeRect(150, 90, 520, 560); c.beginPath(); c.moveTo(410, 90); c.lineTo(410, 650); c.stroke();
}, 0.75);
export const dinnerShot = filmed(track((s) => [[s.a - 0.6, 940, 530, 1.02], [s.w('asks') - 0.1, 980, 520, 1.08], [s.b + 0.6, 1010, 510, 1.18, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(dinnerArt(), -190, -110, 2300, 1300);
  // a string of lamps, other guests
  ctx.strokeStyle = '#6d4a78'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 24; i++) ctx.lineTo(-60 + i * 90, 110 + 60 * Math.sin((i % 8) / 8 * Math.PI) + 5 * Math.sin(t * 1.5 + i)); ctx.stroke();
  for (let i = 0; i <= 24; i += 2) { const [x, y] = [-60 + i * 90, 128 + 60 * Math.sin((i % 8) / 8 * Math.PI) + 5 * Math.sin(t * 1.5 + i)]; halo(ctx, x, y, 80, '#ffd9a0', 0.5); bulb(ctx, x, y, 15); }
  for (const [x, i] of [[500, 4], [690, 9], [1660, 15], [1820, 20]]) { ctx.save(); ctx.globalAlpha *= 0.8; little(ctx, `guest ${i}`, x, 900, 420, 0.03 * Math.sin(t * 2 + i), { ...folk(i), arms: 'none', turn: x % 3 - 1, l: 0.5, r: 0.5 }); ctx.restore(); }
  form(ctx, rect(380, 720, 500, 30), '#a8605c', sh(0, 716, 0, 750, '#ffd9b0', 0.7)); form(ctx, rect(1540, 720, 460, 30), '#a8605c', sh(0, 716, 0, 750, '#ffd9b0', 0.7));
  // she leans over to you and asks
  const near = settle(s.w('sister') + 0.1, s.w('asks') + 0.2, t);
  const h = mix(980, 1120, near);
  const sx = 1230 - 40 * near;
  personF(ctx, sx, mix(1330, 1450, near), h, { t, ...SISTER, arms: 'none', turn: -0.22 - 0.1 * near, nod: -0.1 + 0.05 * Math.sin(t * 2.4), l: 1, r: 0.4 });
  const ask = settle(s.w('asks'), s.w('wrong') - 0.1, t);
  // the table, a small lamp on it
  form(ctx, (c) => c.ellipse(1080, 1010, 880, 190, 0, 0, 7), '#e8d6ee', sh(0, 820, 0, 1020, '#ffffff', 0.7), sh(1900, 1200, 1200, 950, '#a58cc8', 0.6));
  halo(ctx, 1560, 720, 340, '#ffe0a4', 0.7); form(ctx, rect(1552, 740, 16, 140), P.g3); form(ctx, (c) => c.ellipse(1560, 884, 60, 14, 0, 0, 7), P.g3); form(ctx, [[1510, 650], [1610, 650], [1650, 750], [1470, 750]], '#ffe6b0', orb(1560, 730, 110, '#ffffff', 0.9));
  form(ctx, (c) => c.ellipse(1010, 940, 170, 38, 0, 0, 7), '#f7f0ff', sh(840, 900, 1040, 960, '#ffffff', 0.9)); for (const [x, y, r, tone] of [[970, 916, 40, SPRING.mint], [1030, 912, 46, SPRING.peach], [1076, 926, 30, SPRING.teal]]) form(ctx, (c) => c.arc(x, y, r, 0, 7), tone[1], orb(x - 10, y - 14, r, tone[2], 0.9));
  // her hand lies on the table, palm up
  sleeveArm(ctx, [[sx + 0.1 * h, mix(1330, 1450, near) - 0.755 * h], [sx + 0.2 * h, 830], [sx - 10 + 30 * (1 - ask), 868 - 8 * Math.sin(t * 4) * ask]], h, SISTER.look);
  // the question
  const pop = bk(lin(s.w('wrong') - 0.22, s.w('wrong') + 0.06, t), 1.7);
  if (pop > 0) placed(ctx, 820, 330, Math.max(0.01, pop), 0.04 * Math.sin(t * 3), (c) => { form(c, (q) => { q.ellipse(0, 0, 150, 128, 0, 0, 7); }, '#fff6e6', sh(-140, -120, 40, 60, '#ffffff', 0.9), sh(160, 130, 40, 40, '#d9b3c8', 0.6)); form(c, [[84, 78], [190, 150], [128, 34]], '#fbe9dc'); type(c, '?', 0, 78, { size: 230, align: 'center', color: '#5f4fa6' }); });
  // you, from behind
  personF(ctx, 430, 1560, 1300, { t, ...WHO.you, back: 1, arms: 'none', turn: 0.3, nod: 0.05, l: 0.2, r: 1, shade: 0.7 });
}, () => [1100, 560, 1220, 0.49, '#2a1c4c']);

// ── 6.39 · all the way to the pie ──
const feastArt = () => art('129h feast', 2400, 1400, (c) => {
  c.drawImage(air('feast', 2400, 1400, [[1200, 430, 800, 1.3, 0.78]], { stops: APRICOT, low: 0.1, seed: 1604 }), 0, 0, 2400, 1400);
}, 0.75);
const pieArt = () => art('129h pie', 640, 640, (c) => {
  c.translate(320, 320);
  form(c, (q) => { for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * Math.PI; q.moveTo(276 * Math.cos(a) + 34, 276 * Math.sin(a)); q.arc(276 * Math.cos(a), 276 * Math.sin(a), 34, 0, 7); } }, '#d98f4e', sh(-300, -300, 100, 100, '#ffe6ae', 0.95), sh(320, 320, 60, 60, '#8f4f4a', 0.7));
  form(c, (q) => q.arc(0, 0, 272, 0, 7), '#eaa860', orb(-90, -110, 340, '#fff0be', 0.95), sh(260, 260, 40, 40, '#b0643e', 0.6));
  c.strokeStyle = '#b76f40'; c.lineWidth = 14; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * Math.PI - 1.57; c.beginPath(); c.moveTo(60 * Math.cos(a), 60 * Math.sin(a)); c.lineTo(170 * Math.cos(a), 170 * Math.sin(a)); c.stroke(); }
}, 1.25);
/** The table runs away from us: depth z ≥ 1 → [x, y, size] */
const seat = (side, z) => { const k = 1 / z; return [960 + side * 900 * k, 440 + 620 * k, k]; };
export const feastShot = filmed(track((s) => [[s.a - 0.6, 960, 590, 1.16], [s.w('pie'), 960, 530, 1.0], [s.b + 0.6, 970, 500, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(feastArt(), -240, -140, 2400, 1400);
  const long = mix(2.2, 6.4, s2(lin(s.a - 0.2, s.w('way') + 0.35, t))); // it gets longer and longer
  const rise = s2(lin(s.w('way') - 0.35, s.w('pie') + 0.1, t));
  // the pie comes up behind the far end like a moon
  const [px, py, pr] = [960, mix(760, 250, rise) + 6 * Math.sin(t * 2), 205];
  halo(ctx, px, py, 620, '#ffe2a0', 0.75 * rise);
  placed(ctx, px, py, pr / 300, 0.05 * Math.sin(t * 0.9), (c) => c.drawImage(pieArt(), -320, -320, 640, 640));
  form(ctx, (c) => c.ellipse(960, 640 - 60, 1500, 150, 0, 0, 3.15), 'rgba(0,0,0,0)');
  const floor = 470; form(ctx, rect(-300, floor + 60, 2600, 900), '#6a4488', sh(0, floor + 50, 0, floor + 300, '#e8a08c', 0.75));
  // the table
  const [lx, ly] = seat(-0.62, long); const [rx] = seat(0.62, long); const [nl, nb] = seat(-0.62, 0.8); const [nr] = seat(0.62, 0.8);
  // everybody: from the back to the front, children and grandparents
  const all = [];
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) all.push({ z: 1.25 + i * 0.62, side, i });
  all.sort((a, b) => b.z - a.z);
  const people = (front) => all.forEach(({ z, side, i }) => {
    if ((z < 1.8) !== front) return;
    const come = settle(z - 0.35, z + 0.1, long); if (come <= 0) return;
    const [x, y, k] = seat(side * mix(1.35, 0.94, come), z);
    const who = (i * 2 + (side > 0 ? 1 : 0)); const size = [0.98, 0.72, 1, 0.9, 0.62, 1, 0.8][who % 7];
    const look = who === 3 ? WHO.you : who % 5 === 2 ? elder(['#6d5fb8', '#e6dcff', '#3a2f7c'], who % 2 ? 'brown' : 'light') : folk(who * 3 + 1);
    little(ctx, `feast ${who}`, x, y + 330 * k, 980 * k * size * come, 0.04 * Math.sin(t * 3 + who * 1.7), { ...look, arms: ['down', 'pocket', 'carry'][who % 3], loadW: 150, turn: -side * 0.75, l: side > 0 ? 1 : 0.4, r: side > 0 ? 0.4 : 1 });
  });
  people(false);
  form(ctx, [[lx, ly], [rx, ly], [nr, nb], [nl, nb]], '#f3e4f0', sh(0, ly, 0, nb, '#fffaf0', 0.8), sh(nr, nb, 960, 700, '#b498cc', 0.5));
  form(ctx, [[mix(lx, rx, 0.36), ly], [mix(lx, rx, 0.64), ly], [mix(nl, nr, 0.64), nb], [mix(nl, nr, 0.36), nb]], SPRING.teal[1], sh(0, ly, 0, nb, SPRING.teal[2], 0.7));
  for (let i = 8; i >= 0; i--) { const z = 1.1 + i * 0.55; if (z > long) continue; for (const side of [-1, 1]) { const [x, y, k] = seat(side * 0.42, z); form(ctx, (c) => c.ellipse(x, y, 100 * k, 28 * k, 0, 0, 7), '#ffffff', sh(x, y + 28 * k, x, y - 10 * k, '#c4aee0', 0.6)); const tone = WRAPS[(i + (side > 0 ? 2 : 0)) % 6]; form(ctx, (c) => c.arc(x, y - 16 * k, 36 * k, 0, 7), tone[1], orb(x - 8 * k, y - 28 * k, 36 * k, tone[2], 0.9)); } }
  people(true);
  // somebody begins with the other subject, and a fork ends it
  const pop = s.w('without') + 0.14;
  const grow = bk(lin(s.w('makes') - 0.1, s.w('makes') + 0.3, t), 1.4) * (1 - lin(pop, pop + 0.07, t));
  const [bx, by] = [440, 270];
  if (grow > 0) placed(ctx, bx, by, Math.max(0.01, 1.35 * grow * (1 + 0.12 * lin(s.w('way'), pop, t))), 0.03 * Math.sin(t * 5), (c) => {
    form(c, [[-40, 90], [-96, 176], [24, 104]], '#aab8ea');
    form(c, (q) => q.ellipse(0, 0, 172, 122, 0, 0, 7), '#cfdcfb', sh(-150, -110, 30, 50, '#ffffff', 0.95), sh(170, 120, 40, 30, '#7f8bd0', 0.6));
    const say = Math.sin(t * 11); // somebody at a lectern who will not stop
    form(c, (q) => blob(q, [[-58, 34], [-50, -22], [-18, -40], [18, -40], [50, -22], [58, 34]]), '#5f4fa6', sh(-60, -40, 10, 20, '#b9a7f0', 0.8));
    form(c, (q) => q.ellipse(0, -66 + 2 * say, 25, 30, 0, 0, 7), '#5f4fa6', sh(-28, -90, 10, -60, '#b9a7f0', 0.8));
    const [hx, hy] = [74 + 6 * say, -62 - 16 * say]; Object.assign(c, { strokeStyle: '#5f4fa6', lineWidth: 18, lineCap: 'round', lineJoin: 'round' }); c.beginPath(); c.moveTo(44, -14); c.lineTo(76, -20); c.lineTo(hx, hy); c.stroke();
    form(c, [[-66, 22], [66, 22], [50, 92], [-50, 92]], '#3a2a6e', sh(-66, 20, 20, 80, '#7f6cc4', 0.7)); form(c, rect(-78, 8, 156, 17), '#2a1f56', sh(0, 4, 0, 26, '#9a88dc', 0.6));
    Object.assign(c, { strokeStyle: '#2a1f56', lineWidth: 5 }); c.beginPath(); c.moveTo(-32, 8); c.quadraticCurveTo(-34, -18, -22, -30); c.stroke(); form(c, (q) => q.arc(-20, -32, 7, 0, 7), '#2a1f56');
    Object.assign(c, { strokeStyle: '#5f4fa6', lineWidth: 6 }); for (const [n, a] of [[0, 2.75], [1, 3.14], [2, 3.53]]) { const far = 52 + 8 * Math.sin(t * 11 + n); c.beginPath(); c.moveTo(-0 + 42 * Math.cos(a), -66 + 42 * Math.sin(a)); c.lineTo((far + 26) * Math.cos(a), -66 + (far + 26) * Math.sin(a)); c.stroke(); }
  });
  // the neighbour ends it with a fork
  const stab = xo(lin(pop - 0.3, pop, t)) * (1 - s2(lin(pop + 0.2, pop + 0.55, t)));
  if (stab > 0) {
    const [fx, fy] = [mix(60, 330, stab), mix(1010, 440, stab)];
    placed(ctx, fx, fy, 1.15, 0.35, (c) => { Object.assign(c, { strokeStyle: '#efe8fb', lineCap: 'round', lineWidth: 20 }); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 250); c.stroke(); c.lineWidth = 11; for (const dx of [-30, -10, 10, 30]) { c.beginPath(); c.moveTo(dx, -110); c.lineTo(dx, -30); c.stroke(); } c.beginPath(); c.moveTo(-30, -34); c.quadraticCurveTo(0, 24, 30, -34); c.stroke(); });
    const hand = [fx - 78, fy + 212];
    gripArm(ctx, [[hand[0] - 250, hand[1] + 420], [hand[0] - 190, hand[1] + 210], hand], 1500, folk(1).look, { l: 0.8, r: 0.3, way: -0.5 });
  }
  if (t > pop) for (let i = 0; i < 12; i++) { const u = lin(pop, pop + 0.5, t); const a = i * 0.5236; const r = 110 + 160 * xo(u); form(ctx, (c) => c.arc(bx + r * Math.cos(a), by + r * 0.8 * Math.sin(a) + 90 * u * u, 13 * (1 - u), 0, 7), i % 2 ? '#d9e6ff' : '#fff6e0'); }
}, () => [960, 440, 1320, 0.49, '#2a1c4c']);

// ── 6.40 · a second band ──
const squareArt = () => art('129h two bands', 2500, 1400, (c) => {
  c.drawImage(air('bands', 2500, 1400, [[1250, 720, 620, 1.2, 0.86]], { stops: LAGOON, low: 0.12, seed: 1610 }), 0, 0, 2500, 1400);
}, 0.75);
const BANDS = [{ side: -1, tone: '#ffc79a', who: [3, 14, 7] }, { side: 1, tone: '#d9ccff', who: [20, 9, 12] }];
/** Who drums or plays the bass, painted once */
const bandsman = (i, flip) => art(`129h bandsman ${i} ${flip}`, 800, 1160, (c) => { c.translate(400, 1100); personS(c, 0, 0, 1000, { t: 1, ...folk(i), flip, arms: 'desk', bow: 0.07, l: 0.4, r: 1 }); }, 0.75);
/** A trumpet, held at its middle, bell to the right */
const trumpet = (c, x, y, k, rot, flip) => placed(c, x, y, k, rot, (q) => { if (flip) q.scale(-1, 1); form(q, (p) => { p.moveTo(-130, -7); p.lineTo(70, -9); p.quadraticCurveTo(120, -14, 150, -52); p.lineTo(150, 52); p.quadraticCurveTo(120, 14, 70, 9); p.lineTo(-130, 7); p.closePath(); }, P.g2, sh(0, -50, 0, 20, P.g0, 0.95)); q.strokeStyle = P.g3; q.lineWidth = 10; q.beginPath(); q.ellipse(-10, 24, 62, 26, 0, 0, 7); q.stroke(); });
export const bandsShot = filmed(track((s) => [[s.a - 0.6, 900, 580, 1.08], [s.w('second'), 1000, 550, 1.0], [s.b + 0.6, 960, 520, 1.06, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(squareArt(), -290, -160, 2500, 1400);
  const shut = (i) => settle(s.w('sadly') - 0.1 + 0.045 * i, s.w('sadly') + 0.06 + 0.045 * i, t);
  // one street, houses left and right, everything runs to the middle
  const [vx, vy] = [960, 600];
  let n = 0;
  for (const side of [-1, 1]) for (let k = 3; k >= 0; k--) {
    const near = 1 / (0.62 + k * 0.42); const far = 1 / (0.62 + (k + 1) * 0.42);
    const X = (d) => vx + side * 620 * d; const Y = (d, up) => vy + (260 - up) * d;
    const tone = [[SPRING.lav, SPRING.rose, SPRING.sky, SPRING.teal], [SPRING.peach, SPRING.teal, SPRING.lav, SPRING.mint]][side > 0 ? 1 : 0][k];
    form(ctx, [[X(near), Y(near, 0)], [X(far), Y(far, 0)], [X(far), Y(far, 700)], [X(near), Y(near, 760)]], tone[1], sh(X(far), 0, X(near), 0, tone[2], 0.75), sh(0, Y(near, 0), 0, Y(near, 300), tone[0], 0.5));
    for (const up of [260, 480]) for (const w of [0.28, 0.68]) { const d = mix(near, far, w); const e = mix(near, far, w + 0.17); const i = n++; const closed = shut(i % 9); const [a, b] = [X(d), X(e)]; form(ctx, [[a, Y(d, up)], [b, Y(e, up)], [b, Y(e, up + 140)], [a, Y(d, up + 140)]], mixHex('#ffe2a4', '#3a3178', closed)); const pane = (from, to) => { const [p, q] = [mix(a, b, from), mix(a, b, to)]; const [pd, qd] = [mix(d, e, from), mix(d, e, to)]; form(ctx, [[p, Y(pd, up)], [q, Y(qd, up)], [q, Y(qd, up + 140)], [p, Y(pd, up + 140)]], tone[0], sh(a, 0, b, 0, tone[1], 0.5)); }; pane(-0.5 + 0.5 * closed, 0 + 0.5 * closed); pane(1 - 0.5 * closed, 1.5 - 0.5 * closed); }
  }
  form(ctx, [[vx - 620 * 0.44, vy + 114], [vx + 620 * 0.44, vy + 114], [vx + 1400, 1300], [vx - 1400, 1300]], '#8d7ac4', sh(0, 700, 0, 1150, '#ffd9c0', 0.75));
  // two bands, face to face
  const start = [s.a - 0.4, s.w('second') - 0.35];
  BANDS.forEach(({ side, tone, who }, b) => {
    const come = xo(lin(start[b], start[b] + 0.5, t)); if (come <= 0) return;
    who.forEach((i, k) => {
      const x = 960 + side * (400 + k * 150) + side * 900 * (1 - come); const y = 960 + k * 26; const h = 560;
      const beat = Math.sin(t * 9 + k + b * 1.6);
      under(ctx, x, y + 4, 100, 0.35);
      if (k === 2 && b === 0) bass(ctx, x + side * 70, y + 4, 640, 0.06 * beat);
      if (k === 1) { form(ctx, (c) => c.ellipse(x - side * 90, y - 150, 100, 100, 0, 0, 7), b ? SPRING.teal[1] : SPRING.rose[1], orb(x - side * 120, y - 190, 120, '#fff4e0', 0.8)); ctx.strokeStyle = '#fff1d6'; ctx.lineWidth = 13; ctx.beginPath(); ctx.arc(x - side * 90, y - 150, 100, 0, 7); ctx.stroke(); }
      if (k) placed(ctx, x, y - 7 * Math.abs(beat), h / 1000, -side * 0.035 * beat, (c) => c.drawImage(bandsman(i, side > 0), -400, -1100, 800, 1160));
      else personS(ctx, x, y - 7 * Math.abs(beat), h, { t, ...folk(i), flip: side > 0, arms: 'none', bow: -0.1 + 0.05 * beat, l: 0.4, r: 1 });
      if (k === 0) { const lift = -0.16 + 0.08 * beat; const [tx, ty] = [x - side * 175, y - 0.84 * h + 10 * beat]; trumpet(ctx, tx, ty, 0.92, -side * -lift * 1, side > 0); sleeveArm(ctx, [[x - side * 4, y - 0.755 * h], [x - side * 80, y - 0.62 * h], [tx + side * 6, ty + 26]], h, folk(i).look); }
    });
    // their sound flies at the other one and crumples in the middle
    for (let k = 0; k < 4; k++) {
      const u = (t * 0.9 + k / 4) % 1; const both = b === 0 ? settle(start[1] + 0.3, start[1] + 0.7, t) : 1;
      const from = 960 + side * 560; const reach = mix(1500, 540, both); const pts = [];
      for (let j = 0; j <= 14; j++) { const q = j / 14; const d = q * reach * (0.4 + 0.6 * u); const x = from - side * d; const crash = both * lin(reach * 0.72, reach, d); pts.push([x, 480 - 70 * k + 44 * Math.sin(q * 9 - t * 9 + k) * (1 - crash) + crash * (j % 2 ? 60 : -60) - 60 * Math.sin(u * 3.1)]); }
      ribbon(ctx, pts, 26 * Math.sin(Math.PI * u) + 4, tone, 0.85 * Math.sin(Math.PI * u) * come);
    }
  });
  const clash = settle(start[1] + 0.35, start[1] + 0.6, t);
  if (clash > 0) for (let i = 0; i < 9; i++) { const u = (t * 2.2 + i / 9) % 1; const a = i * 2.4; const r = 40 + 190 * u; const [x, y] = [960 + r * Math.cos(a), 400 + 0.8 * r * Math.sin(a)]; ctx.save(); ctx.globalAlpha *= clash * (1 - u); placed(ctx, x, y, 1.1, a + t, (c) => { form(c, (q) => q.ellipse(0, 0, 15, 11, -0.4, 0, 7), i % 2 ? '#ffd9a0' : '#efe6ff'); form(c, rect(10, -56, 6, 56), i % 2 ? '#ffd9a0' : '#efe6ff'); }); ctx.restore(); }
}, () => [960, 600, 1360, 0.49, '#0f2a48']);
/** The light at the end of the street */
export const endOfStreet = bandsShot.on(() => rect(860, 560, 200, 200));
