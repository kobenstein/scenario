// S.05: the poster from Geneva is rolled up, under it lies a much older notebook. S.06: Frithjof Bergmann in front of his students, seen from behind.
import { art, form, H, lin, mix, personF, q4, rgba, s2, sh, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { crowd, WHO } from './signs.mjs';
import { glow, ground } from './s7_parts.mjs';
import { beam, BOOK, motes, notebook, placed, rect, RUST, RUST_STOPS, run, TONE } from './sa_parts.mjs';
import { extra } from './s3b_parts.mjs';

import { filmed, inside, nightfall, track } from './s4_parts.mjs';

// ── S.05 ──
const CLOTH = { x: 60, y: 40, w: 1800, h: 1000 };
const BOOK_AT = { x: 1120, y: 548, w: 560, rot: 0.05 };
const deskArt = () => art('129j desk', 2300, 1400, (c) => {
  c.drawImage(ground('j desk', 2300, 1400, [[1300, 700, 520, 1.5, 0.62], [600, 300, 420, 1.6, 0.18]], { stops: RUST_STOPS, low: 0.12, seed: 905 }), 0, 0);
  for (let i = 0; i < 8; i++) { form(c, rect(0, 40 + i * 178, 2300, 5), rgba('#150f1e', 0.75), sh(0, 47 + i * 178, 0, 40 + i * 178, '#c98640', 0.35)); }
  Object.assign(c, { strokeStyle: rgba('#1c1220', 0.35), lineWidth: 3 });
  for (let i = 0; i < 34; i++) { const y = 60 + ((i * 137) % 1300); const x = (i * 311) % 2000; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 140, y + 9, x + 300, y - 8, x + 460, y + 3); c.stroke(); }
}, 1);
const clothArt = () => art('129j poster', CLOTH.w, CLOTH.h, (c) => {
  form(c, rect(0, 0, CLOTH.w, CLOTH.h), '#d9c9a4', sh(1500, -100, 500, 800, '#fff3d6', 0.8), sh(-100, 1100, 500, 500, '#8a7890', 0.6));
  for (const y of [330, 660]) form(c, rect(0, y, CLOTH.w, 3), rgba('#7a6680', 0.4));
  const style = { size: 250, align: 'center', color: '#17121f' };
  type(c, 'WHAT WOULD YOU DO', CLOTH.w / 2, 290, { ...style, size: 214 });
  type(c, 'IF YOUR INCOME WERE', CLOTH.w / 2, 590, { ...style, size: 192 });
  type(c, 'TAKEN CARE OF?', CLOTH.w / 2, 890, style);
}, 1);
/** Three twigs with leaves as one outline, they hang down from x, y and sway */
function leaves(c, x, y, t) {
  for (const [dx, long, lean] of [[0, 900, 0.5], [-520, 620, 0.42], [-1080, 460, 0.62]]) {
    const at = (u) => { const a = lean + 0.05 * Math.sin(t * 1.2 + dx) + 0.35 * u; return [x + dx - Math.sin(a) * long * u, y + Math.cos(a) * long * u]; };
    for (let i = 1; i <= 9; i++) {
      const [px, py] = at(i / 9);
      const turn = (i % 2 ? 0.35 : 2.2) + 0.12 * Math.sin(t * 2.1 + i * 1.3 + dx);
      const size = 96 - 5 * i;
      const [tx, ty] = [px + Math.cos(turn) * 2 * size, py + Math.sin(turn) * 2 * size];
      const [nx, ny] = [-Math.sin(turn) * size * 0.62, Math.cos(turn) * size * 0.62];
      c.moveTo(px, py);
      c.quadraticCurveTo((px + tx) / 2 + nx, (py + ty) / 2 + ny, tx, ty);
      c.quadraticCurveTo((px + tx) / 2 - nx, (py + ty) / 2 - ny, px, py);
    }
  }
}
/** A page that somebody filled long ago: lines of handwriting too small to read, one line underscored twice. share 0..1 = how far the light has come over it */
function notes(c, share) {
  c.save();
  Object.assign(c, { strokeStyle: rgba('#1f4a5a', 0.8 * Math.min(1, share * 2)), lineWidth: 3.6, lineCap: 'round', lineJoin: 'round' });
  for (let row = 0; row < 11; row++) {
    const y = -262 + row * 54;
    const end = [370, 336, 380, 190, 0, 360, 382, 320, 376, 344, 230][row];
    let x = 0;
    for (let word = 0; x < end; word++) {
      const long = 34 + ((row * 37 + word * 53) % 62);
      c.beginPath();
      for (let i = 0; i <= long; i += 1.5) { const a = i * 0.46 + word; c.lineTo(-206 + x + i + 4 * Math.cos(a), y + (5 + 4 * Math.max(0, Math.sin(i * 0.11 + row + word * 2)) * 2) * Math.sin(a)); }
      c.stroke();
      x += long + 20;
    }
  }
  c.lineWidth = 4;
  for (const dy of [0, 9]) { c.beginPath(); c.moveTo(-204, -76 + dy); c.quadraticCurveTo(-90, -82 + dy, 10, -74 + dy); c.stroke(); }
  c.restore();
}
const opened = (t, s) => q4(lin(s.w('a poster') - 0.05, s.w('a poster') + 0.8, t));
const pageRect = () => { const { x, y, w } = BOOK_AT; const k = w / BOOK.w; return rect(x - 262 * k, y - 350 * k, 544 * k, 712 * k); };
export const posterShot = filmed(track((s) => [[s.a - 0.7, 1130, 640, 1.12], [s.w('question') + 0.2, 965, 545, 0.99, (u) => u], [s.w('before anybody') + 0.3, 1040, 548, 1.03, (u) => u], [s.b + 0.5, 1150, 548, 1.26, (u) => u ** 1.4]]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), -190, -160, 2300, 1400);
  // a pencil that was there first
  const roll = s2(lin(s.w('long before') - 0.25, s.w('a poster') + 0.1, t));
  const edge = mix(CLOTH.x + CLOTH.w, -190, roll); // where the cloth ends now
  const open = opened(t, s);
  const { x, y, w, rot } = BOOK_AT;
  placed(ctx, 1640, 700, 1, 1.25, (c) => { form(c, rect(-190, 14, 400, 24), rgba('#0c0814', 0.4)); form(c, rect(-190, -12, 330, 24), '#2f6a62', sh(0, -16, 0, 4, '#9fd0b8', 0.8)); form(c, [[140, -12], [196, 0], [140, 12]], '#e3c594', sh(0, -14, 0, 4, '#fff0cc', 0.8)); form(c, [[180, -4], [198, 0], [180, 4]], '#1a1428'); form(c, rect(-214, -12, 28, 24), TONE.brass[0], sh(0, -14, 0, 4, TONE.brass[1], 0.9)); });
  const band = 1 - s2(lin(0, 0.12, open));
  notebook(ctx, x, y, w, { rot, den: 1.5, band });
  if (open > 0) placed(ctx, x, y, w / BOOK.w, rot, (c) => { // the cover swings over its spine, below it lies the first page
    form(c, rect(-262, -350, 544, 712), '#cdb98e', sh(330, -400, -60, 100, '#fff3d6', 0.85), sh(-280, 0, -160, 0, '#7a5a58', 0.7));
    notes(c, lin(0.3, 1, open));
    const lean = Math.cos(Math.PI * open);
    const hang = Math.sin(Math.PI * open) * 90;
    const flap = [[-278, -368], [-278 + 560 * lean, -368 - hang], [-278 + 560 * lean, 372 + hang * 0.6], [-278, 372]];
    form(c, flap, open > 0.5 ? '#b9a57e' : '#1f6270', open > 0.5 ? sh(-900, -300, -300, 200, '#fff0cc', 0.6) : sh(-278, 0, 200, 300, '#6fb0b0', 0.4), sh(-278, 0, -278 + 200 * lean, 0, '#0c2c40', 0.7));
    if (lean > 0.02) inside(c, flap, (q) => { q.translate(-278, -368); q.transform(lean, -hang / 560, 0, 1, 0, 0); q.translate(278, 368); notebook(q, 0, 0, BOOK.w, { den: 1.5, band }); form(q, rect(-278, -368, 560, 740), rgba('#0c2c40', 0.45 * (1 - lean))); });
  });
  motes(ctx, t, { x: 700, y: 100, w: 1100, h: 800, count: 18, seed: 9, a: 0.5 });
  if (edge > CLOTH.x - 150) {
    const r = (46 + 78 * Math.sqrt(roll)) * s2(lin(0, 0.03, roll));
    inside(ctx, rect(-300, -200, edge + 300, 1500), (c) => {
      form(c, [[CLOTH.x + 24, CLOTH.y + 30], [CLOTH.x + CLOTH.w + 30, CLOTH.y + 30], [CLOTH.x + CLOTH.w + 30, CLOTH.y + CLOTH.h + 34], [CLOTH.x + 24, CLOTH.y + CLOTH.h + 34]], rgba('#0c0814', 0.45));
      c.drawImage(clothArt(), CLOTH.x, CLOTH.y, CLOTH.w, CLOTH.h);
      // it lies outside: the shadows of leaves drift over it
      inside(c, rect(CLOTH.x, CLOTH.y, CLOTH.w, CLOTH.h), (q) => form(q, (g) => leaves(g, CLOTH.x + 1880 - 30 * (t - s.a), CLOTH.y - 120, t), rgba('#4a3a5c', 0.2)));
    });
    if (roll > 0) { // the roll itself: the back of the cloth, turning
      form(ctx, rect(edge - 8, CLOTH.y + 10, r * 3.4, CLOTH.h + 30), null, sh(edge + r * 1.7, 0, edge + r * 3.2, 0, '#0c0814', 0.6 * Math.min(1, roll * 8)));
      form(ctx, rect(edge - r, CLOTH.y - 14, 2 * r, CLOTH.h + 28), '#b9a88c', sh(edge - r * 0.1, 0, edge - r * 1.05, 0, '#fff3da', 0.95), sh(edge + r * 1.05, 0, edge, 0, '#4a3448', 0.95));
      const turn = (edge * 0.016) % 1;
      for (let i = 0; i < 5; i++) { const a = ((i / 5 + turn + 1) % 1) * Math.PI; form(ctx, rect(edge - r * Math.cos(a), CLOTH.y - 10, 2 + 3 * Math.sin(a), CLOTH.h + 20), rgba('#5a4458', 0.35 * Math.sin(a))); }
      for (const py of [CLOTH.y - 14, CLOTH.y + CLOTH.h + 14]) form(ctx, (c) => c.ellipse(edge, py, r, r * 0.3, 0, 0, 7), '#8d7a70', sh(edge - r, 0, edge + r, 0, '#fff0d0', 0.5));
    }
  }
}, (t, s) => [1080, 520, 1450, 0.62, '#120a18']);
export const pageOutline = posterShot.on(pageRect());

// ── S.06 ──
const ROWS = [ // back to front: y of the desk in the middle, height of the people, how many, how much it bends
  { y: 470, h: 190, n: 13, bend: 46 }, { y: 566, h: 232, n: 11, bend: 62 }, { y: 690, h: 288, n: 9, bend: 84 }, { y: 852, h: 366, n: 8, bend: 112 },
];
const WIDE = 2300;
const hallArt = () => art('129j lecture hall', WIDE, 620, (c) => {
  c.drawImage(ground('j lecture wall', WIDE, 620, [[470, 300, 300, 1.2, 0.55], [1830, 300, 300, 1.2, 0.7], [1150, 260, 420, 1.8, 0.3]], { stops: RUST_STOPS, low: 0.12, seed: 906 }), 0, 0);
  form(c, rect(0, 46, WIDE, 104), '#4a2c2a', sh(0, 40, 0, 100, '#c98a52', 0.5), sh(0, 160, 0, 110, '#1c1018', 0.8)); // the frieze
  for (let x = 40; x < WIDE; x += 118) form(c, rect(x, 154, 42, 18), '#5a3630', sh(x - 4, 0, x + 26, 0, '#c98a52', 0.5));
  for (const x of [230, 440, 1860, 2070]) { // tall windows with round heads
    const shape = (q, g = 0) => { q.moveTo(x - 82 - g, 560); q.lineTo(x - 82 - g, 290); q.arc(x, 290, 82 + g, Math.PI, 0); q.lineTo(x + 82 + g, 560); q.closePath(); };
    form(c, (q) => shape(q, 14), '#3a2230', sh(x + 100, 0, x, 0, '#e0a060', 0.6));
    form(c, (q) => shape(q), '#f0bf74', sh(x, 200, x, 430, '#fff3d0', 0.95), sh(x, 600, x, 420, '#b8683a', 0.6));
    form(c, rect(x - 5, 206, 10, 360), '#3a2230'); for (const y of [290, 380, 470]) form(c, rect(x - 84, y, 168, 8), '#3a2230');
  }
}, 1);
/** The banner on the wall that announces who speaks tonight: petrol cloth on a brass rod, it sways a little */
const BANNER = { x: 600, y: 196, w: 1100, h: 236 };
function banner(c, t) {
  const { x, y, w, h } = BANNER;
  const hem = (u) => y + h + 7 * Math.sin(u * 9 + t * 1.6) + 4 * Math.sin(u * 21 - t * 1.1);
  const cloth = (q, dx = 0, dy = 0) => { q.moveTo(x + dx, y + dy); q.lineTo(x + w + dx, y + dy); for (let i = 22; i >= 0; i--) q.lineTo(x + (w * i) / 22 + dx, hem(i / 22) + dy); q.closePath(); };
  form(c, (q) => cloth(q, -14, 18), rgba('#150f1e', 0.45));
  form(c, (q) => cloth(q), '#1d4650', sh(x + w + 60, y - 60, x + 300, y + h, '#6fb0a8', 0.5), sh(x - 40, y + h + 40, x + 420, y, '#0c2430', 0.7));
  for (let i = 0; i < 7; i++) { const fx = x + 70 + i * 160 + 10 * Math.sin(t * 1.2 + i); form(c, [[fx, y], [fx + 26, y], [fx + 34, hem((fx - x) / w)], [fx - 8, hem((fx - x) / w)]], rgba('#0c2430', 0.13)); }
  form(c, rect(x - 36, y - 12, w + 72, 16), TONE.brass[0], sh(0, y - 14, 0, y, TONE.brass[1], 0.9));
  for (const px of [x - 36, x + w + 36]) form(c, (q) => q.arc(px, y - 4, 15, 0, 7), TONE.brass[0], sh(px + 12, y - 18, px - 4, y + 4, TONE.brass[1], 0.9));
}
const deskLine = ({ y, bend }, x) => y + bend * ((x - WIDE / 2) / (WIDE / 2)) ** 2 * -1 + bend * 0.5;
const rowArt = (row, i) => art(`129j row ${i}`, WIDE, 260, (c) => {
  const y = (x) => deskLine(row, x) - row.y + 90;
  form(c, (q) => { q.moveTo(0, y(0)); for (let x = 0; x <= WIDE; x += 50) q.lineTo(x, y(x)); q.lineTo(WIDE, 260); q.lineTo(0, 260); }, ['#4a2d2c', '#53322d', '#5d382f', '#683f31'][i], sh(0, 60, 0, 170, '#c98a50', 0.4), sh(0, 270, 0, 150, '#1c1018', 0.85));
  form(c, (q) => { q.moveTo(0, y(0)); for (let x = 0; x <= WIDE; x += 50) q.lineTo(x, y(x)); for (let x = WIDE; x >= 0; x -= 50) q.lineTo(x, y(x) + 16 + 4 * i); }, '#b97a48', sh(0, 40, 0, 120, '#ffd9a0', 0.7));
}, 1);
/** The window through which the plant in Flint is seen */
const FLINT_WINDOW = [1860, 0];
const hallCam = (t, s) => { const u = run(t, s); return { x: mix(-70, 90, u), z: mix(1.0, 1.07, u) }; };
const place = (cam, depth) => ({ z: 1 + (cam.z - 1) * (0.4 + depth), dx: -cam.x * depth });
const onPlane = (cam, depth, [x, y]) => { const { z, dx } = place(cam, depth); return [W / 2 + (x - WIDE / 2) * z + dx, 470 + (y - 470) * z]; };
export const windowOutline = (t, s) => { const cam = hallCam(t, s); const [x] = FLINT_WINDOW; return [[x - 82, 560], [x - 82, 290], [x - 58, 232], [x, 208], [x + 58, 232], [x + 82, 290], [x + 82, 560]].map((p) => onPlane(cam, 0.3, p)); };
export function hallShot(ctx, t, s) {
  const cam = hallCam(t, s);
  form(ctx, rect(0, 0, W, H), RUST.ink);
  const plane = (depth, draw) => { const { z, dx } = place(cam, depth); ctx.save(); ctx.translate(W / 2 + dx, 470); ctx.scale(z, z); ctx.translate(-WIDE / 2, -470); draw(ctx); ctx.restore(); };
  plane(0.3, (c) => {
    c.drawImage(hallArt(), 0, 0);
    banner(c, t);
    const uni = lin(s.w('university') - 0.1, s.we('Michigan'), t);
    if (uni > 0) inside(c, rect(560, 40, 1190 * uni, 120), (q) => type(q, 'UNIVERSITY OF MICHIGAN', WIDE / 2, 120, { size: 56, font: 'sans', weight: 700, sp: 17, align: 'center', color: '#ffe0aa' }));
    words(c, t, [{ w: 'FRITHJOF', t: s.w('Frithjof') }, { w: 'BERGMANN', t: s.w('Bergmann') }], WIDE / 2, 324, { size: 118, align: 'center', color: '#f6ead0' });
    const kind = xo(lin(s.w('philosophy') - 0.1, s.w('philosophy') + 0.4, t));
    if (kind > 0) type(c, 'PHILOSOPHER', WIDE / 2, 396 + 14 * (1 - kind), { size: 40, font: 'sans', weight: 600, sp: 13, align: 'center', color: '#d9b98a', a: kind });
  });
  ROWS.forEach((row, i) => plane(0.42 + 0.17 * i, (c) => {
    for (let n = 0; n < row.n; n++) {
      const x = WIDE / 2 + (n - (row.n - 1) / 2) * (WIDE / (row.n + 0.4)) + 26 * Math.sin(n * 4.1 + i);
      const who = i * 13 + n * 5 + 2;
      const nods = 0.013 * Math.sin(t * (0.8 + 0.1 * (n % 4)) + n * 1.9);
      extra(c, `j student ${who % 24} ${x > WIDE / 2}`, x, deskLine(row, x) + row.h * 0.56, row.h, nods, (q) => personF(q, 0, 0, 1000, { ...crowd(who), turn: x > WIDE / 2 ? -0.4 : 0.4, nod: 0.1, l: x > WIDE / 2 ? 0.3 : 1, r: x > WIDE / 2 ? 1 : 0.3, shade: 0.6 }));
    }
    c.drawImage(rowArt(row, i), 0, row.y - 90);
    form(c, rect(0, row.y - 100, WIDE, 260), rgba('#150f1e', 0.05 * i));
  }));
  beam(ctx, [onPlane(cam, 0.3, [1778, 210]), onPlane(cam, 0.3, [1942, 300])], [[760, 1080], [1500, 1080]], { a: 0.32, colour: '#ffd99a' });
  // he stands in front of them, we stand behind him
  const [bx, by] = [345 - cam.x * 1.5, 1290];
  const speaks = 0.5 + 0.5 * Math.sin((t - s.a) * 2.3);
  glow(ctx, bx + 60, 480, 620, '#e0a060', 0.35);
  personF(ctx, bx, by, 1090, { t, ...WHO.bergmann, back: 1, away: 1, arms: 'hold', raise: 0.35 + 0.4 * s2(speaks), turn: 0.25 * Math.sin((t - s.a) * 0.9), lean: 14 * Math.sin((t - s.a) * 0.8), l: 0.35, r: 1, shade: 0.7 });
  motes(ctx, t, { x: 900, y: 150, w: 900, h: 700, count: 20, seed: 6, a: 0.55 });
  nightfall(ctx, 1150, 480, 1500, 0.55, '#120a18');
}
