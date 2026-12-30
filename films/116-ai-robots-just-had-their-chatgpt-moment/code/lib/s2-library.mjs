// 2.08 to 2.13, the library: a plate full of letters and an empty one, a soup of letters as large as a sea, a hundred thousand years of reading, and the pot for movement, in which there is nothing.
import { art, bk, canvas, clamp, even, form, freeze, halo, limb, lin, memo, mix, P, personF, personS, prng, rgba, s2, scaled, sh, spline, trace, W, xi, zoomTo } from '../../../../bausatz/index.mjs';
import { capsule, CAST, GOLD, label, matter, oval, part, plank, robotS, SHELL, YOURS } from './signs.mjs';
import { put } from './matter.mjs';
import { sleeve } from './hook-parts.mjs';
import { flight, looking, lookOn, seenIn, source } from './s4.mjs';
import { guest } from './s5-guest.mjs';
import { ground, lay, roundJoin, shade, spots } from './s1.mjs';
import { FOOT_SPOT } from './s2-body.mjs';

const came = (t, start, long = 0.25) => s2(lin(start, start + long, t));
const ABC = 'etaoinshrdlucmfwypvbgkqxzETAOSINRHB&?;';
/** One letter of the soup, x, y = its middle */
export const letter = (ctx, sign, x, y, size, angle, colour, a = 1) => scaled(ctx, x, y, 1, (c) => label(c, sign, 0, size * 0.28, { size, align: 'center', color: colour, a }), angle);

// ── 2.08: two guests ──
const DINER = { floor: 1006, top: 646, mid: 880, rx: 470 };
const LEFT_PLATE = [640, DINER.top - 10, 178];
const RIGHT_PLATE = [1120, DINER.top - 10, 168];
const ROBOT = { x: 1500, h: 930 };
const EVENING = [[0, '#17184e'], [0.35, '#3f3b8c'], [0.7, '#9a7fb4'], [1, '#ffd9a2']];
const dinerWall = () => ground('wall of the two guests', spots(0.12, [880, 380, 760, 520, 0.8, 1.5]), EVENING, { grain: 0.28 });
const LINEN_EVE = matter('#d8c8d8', '#fff4dc', '#7a6cae', '#ffffff');
const HEAP_COLOURS = ['#fff2d4', '#ffd98a', '#bfeefa', '#e9dcff', '#6fd6ee'];
/** The heap of letters on the plate: 600 × 420, its foot in the middle of the lower edge */
const heap = () => art('heap of letters', 640, 460, (c) => {
  const random = prng(208);
  for (let row = 0; row < 15; row++) {
    const v = row / 14; // from the top to the foot, the front ones last
    const wide = 70 + 205 * Math.sqrt(v);
    const count = 4 + Math.round(8 * Math.sqrt(v));
    for (let i = 0; i < count; i++) {
      const x = 320 + ((i + 0.5) / count * 2 - 1) * wide + 26 * (random() - 0.5);
      const y = 100 + v * 300 + 26 * (random() - 0.5) + 46 * ((i + 0.5) / count * 2 - 1) ** 2 * (1 - v);
      const size = 74 + 34 * random();
      const sign = ABC[Math.floor(random() * ABC.length)];
      const turn = (random() - 0.5) * 1.5;
      const colour = HEAP_COLOURS[Math.floor(random() * HEAP_COLOURS.length)];
      letter(c, sign, x + 4, y + 6, size, turn, '#2a2468', 0.8);
      letter(c, sign, x, y, size, turn, colour);
    }
  }
}, 1.5);
function dinnerPlate(ctx, [x, y, r], lamp) {
  shade(ctx, oval([x, y + 14], r * 1.04, r * 0.2), [x, y], [x, y + 50], '#3a2f78', 0.7);
  part(ctx, oval([x, y + 6], r, r * 0.2, 0, 90), LINEN_EVE, lamp, { edge: 0.05 });
  part(ctx, oval([x, y], r, r * 0.19, 0, 90), matter('#f2e8e4', '#ffffff', '#9a8cc4', '#ffffff'), lamp, { edge: 0.04 });
  part(ctx, oval([x, y + 1], r * 0.68, r * 0.115, 0, 80), matter('#e3d6e0', '#fffaf0', '#8577b6', '#ffffff'), [x * 2 - lamp[0], y + 900], { edge: 0.04 });
}
function twoGuests(ctx, t, s) {
  const { floor, top, mid, rx } = DINER;
  const lamp = [880, 150];
  lay(ctx, dinerWall());
  form(ctx, plank(-120, floor - 70, W + 240, 400), '#2b2a6c', sh(880, floor - 70, 880, 1160, '#8a6fae', 0.7));
  form(ctx, oval([mid, floor + 6], 760, 66, 0, 90), null, sh(mid, floor - 60, mid, floor + 70, '#ffd9a2', 0.35));
  // the lamp over the table
  form(ctx, plank(877, -120, 6, 180), '#17184e');
  form(ctx, [[mid - 100, 158], [mid + 100, 158], [mid + 620, top], [mid - 620, top]], null, sh(mid, 158, mid, top + 80, '#ffe6b4', 0.4));
  part(ctx, even([[mid - 112, 160, 1], [mid - 86, 96], [mid - 26, 58], [mid + 26, 58], [mid + 86, 96], [mid + 112, 160, 1]], 70, 0.5), matter('#3f3b8c', '#b7a4e0', '#17184e', '#ffe6b4'), [mid, 600], { edge: 0.06 });
  halo(ctx, mid, 172, 240, '#ffe6b4', 0.8, { flat: 0.5, grain: 0.3 });
  // chairs
  for (const [x, way] of [[330, -1], [ROBOT.x + 14, 1]]) {
    const seat = floor - 0.274 * ROBOT.h + 34;
    for (const dx of [-86, 86]) part(ctx, capsule([x + dx, seat], [x + dx * 1.14, floor], 11, 8), matter('#5a4a94', '#c9a0cc', '#231f5c'), lamp);
    part(ctx, plank(x - 112, seat - 14, 224, 30, 12), matter('#6b58a6', '#f0c4c0', '#2b2566', '#ffe6b4'), lamp, { edge: 0.08 });
    part(ctx, limb(spline([[x + way * 98, seat], [x + way * 124, seat - 170], [x + way * 130, seat - 320]], 14), [12, 12, 15], 40), matter('#6b58a6', '#f0c4c0', '#2b2566', '#ffe6b4'), lamp);
  }
  // the chatbot has its light on, the robot sits where his foot already was
  const eats = Math.sin(t * 5.2);
  guest(ctx, 344, floor - 0.274 * ROBOT.h + 22, 1.55, { lean: 0.06 + 0.03 * eats, t, turn: t * 0.6 });
  const nothing = s.w('nothing');
  const sad = came(t, nothing - 0.1, 0.4);
  const tap = Math.max(0, Math.sin((t - nothing) * 9)) * lin(nothing, nothing + 0.1, t) * (1 - lin(nothing + 1.0, nothing + 1.2, t));
  const spoonAt = [RIGHT_PLATE[0] + 96, top - 46 - 26 * tap];
  robotS(ctx, ROBOT.x, floor, ROBOT.h, { who: SHELL.day, lamp, flip: true, sit: 1, mind: 1, nod: 0.1 + 0.26 * sad, bow: 0.06, near: { to: [((ROBOT.x - spoonAt[0] - 40) / ROBOT.h) * 1000, ((spoonAt[1] - 60 - floor) / ROBOT.h) * 1000 - 178], pose: 'closed' } });
  // the table
  part(ctx, plank(mid - 24, top + 60, 48, floor - top - 60), matter('#5a4a94', '#c9a0cc', '#231f5c'), lamp);
  part(ctx, oval([mid, floor], 170, 20), matter('#5a4a94', '#c9a0cc', '#231f5c'), lamp);
  const hem = Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * Math.PI; return [mid + rx * 1.02 * Math.cos(a), top + 118 + 52 * Math.sin(a) + 11 * Math.sin(i * 1.55)]; });
  part(ctx, [[mid - rx, top], ...Array.from({ length: 2 }, (_, i) => [mid - rx + i, top]), [mid + rx, top], ...hem], { ...LINEN_EVE, ground: '#a897c8' }, [880, 0], { edge: 0, wrap: 0.5, dark: 0.5 });
  part(ctx, oval([mid, top], rx, 62, 0, 120), LINEN_EVE, lamp, { edge: 0.03, wrap: 0.6 });
  dinnerPlate(ctx, RIGHT_PLATE, lamp);
  halo(ctx, RIGHT_PLATE[0] - 30, top - 14, 120, '#ffffff', 0.45 + 0.3 * tap, { flat: 0.2, grain: 0.3 });
  // his spoon
  scaled(ctx, spoonAt[0], spoonAt[1], 1, (c) => { part(c, capsule([44, -78], [0, 0], 5, 5), GOLD, [-200, -500], { edge: 0.2 }); part(c, put(oval([0, 0], 13, 24), [-9, 16], 0.5), GOLD, [-200, -500], { edge: 0.2 }); });
  dinnerPlate(ctx, LEFT_PLATE, lamp);
  const swell = 1 + 0.14 * s2(lin(s.a, s.w('read'), t)) + 0.01 * eats;
  const wide = 440 * swell;
  ctx.drawImage(heap(), LEFT_PLATE[0] - wide / 2, LEFT_PLATE[1] + 26 - wide * 0.72 * swell, wide, wide * 0.72 * swell);
  // they run over: over the hem, down to the floor
  for (let i = 0; i < 26; i++) {
    const start = s.a - 1.6 + i * 0.2;
    const u = (t - start) / 1.15;
    if (u < 0) continue;
    const way = (i * 0.618) % 1;
    const x0 = LEFT_PLATE[0] - 170 + 320 * way;
    const v = Math.min(1, u);
    const ends = floor - 10 + 40 * ((i * 0.38) % 1);
    const x = x0 + (way - 0.5) * 120 * v + 14 * Math.sin(i);
    const y = mix(top + 10, ends, v * v) - 60 * Math.sin(Math.PI * Math.min(1, v * 1.6)) * (v < 0.625 ? 1 : 0);
    letter(ctx, ABC[(i * 7) % ABC.length], x, y, 62 + 26 * ((i * 0.27) % 1), i + 3 * v, HEAP_COLOURS[i % 5]);
  }
}
/** Outline of the foot and the shin that fill 2.07, round FOOT_SPOT, 1 = its radius */
const FOOT_OUTLINE = even([[-0.72, 0.61, 1], [-0.7, 0.2], [-0.1, -0.25], [0.19, -0.37, 1], [-0.17, -2.1, 1], [0.87, -2.1, 1], [0.94, -0.4, 1], [1.2, 0], [1.26, 0.61, 1]], 260, 0.3);
/** While it grows, the foot becomes a round opening. r in px */
const footEdge = (r) => {
  const round = s2(lin(1.15, 3, r / FOOT_SPOT[2]));
  return FOOT_OUTLINE.map(([x, y]) => { const a = Math.atan2(y, x); return [r * mix(x, 1.25 * Math.cos(a), round), r * mix(y, 1.25 * Math.sin(a), round)]; });
};
/** Up along the leg: the foot that filled the picture is under the table. The new evening comes out of the foot itself */
export const footToTable = {
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after) {
    const same = [ROBOT.x - 0.2135 * ROBOT.h, DINER.floor - 0.04 * ROBOT.h, 0.0676 * ROBOT.h]; // his foot under the table lies exactly on the outline
    const open = lin(0, 0.56, u);
    if (open < 1) before(ctx);
    if (open <= 0) return;
    const look = zoomTo(lookOn(same, FOOT_SPOT), { s: 1, x: 0, y: 0 }, s2(lin(0.16, 1, u)));
    const [x, y, r] = seenIn(look, same);
    ctx.save();
    if (open < 1) {
      ctx.beginPath();
      trace(ctx, put(footEdge(r * (1 + 7 * open ** 2.6)), [x, y]));
      ctx.clip();
      ctx.globalAlpha *= lin(0, 0.12, u);
    }
    looking(ctx, look, after);
    ctx.restore();
  },
};

// ── 2.09, 2.10: the sea of letters ──
const HORIZON = 330;
const seaSky = () => ground('sky over the soup', (x, y) => clamp(0.12 + 0.75 * Math.exp(-(((y - HORIZON) / 230) ** 2)) * (0.45 + 0.55 * Math.exp(-(((x - 1260) / 760) ** 2)))), [[0, '#0d1144'], [0.3, '#2b2f86'], [0.6, '#8a6fb8'], [0.85, '#ffb98a'], [1, '#ffe6b0']], { grain: 0.26 });
/** Rows of waves from the back to the front: [height of the crest line, size of its letters, height of the swell, tone] */
const ROWS = [[338, 18, 5, 0], [362, 28, 9, 0.12], [398, 42, 16, 0.24], [452, 62, 26, 0.38], [532, 92, 40, 0.54], [650, 134, 56, 0.72], [820, 196, 74, 0.9]];
const TONES = [['#e08f8a', '#ffd9a0'], ['#a878b0', '#ffc9a0'], ['#7a66b6', '#e6b4c4'], ['#5058b0', '#b7b4ee'], ['#3448a0', '#8fb8ee'], ['#22388c', '#62a8e2'], ['#142a74', '#3f8cd0']];
const crest = (x, i) => { const [, size, swell] = ROWS[i]; return swell * (Math.sin(x / (size * 4.4) + i * 1.7) + 0.5 * Math.sin(x / (size * 2.1) + i)); };
const STRIP = 2700;
/** One wave as a strip: its body and the letters that swim on it */
const strip = (i) => {
  const [, size, swell] = ROWS[i];
  const tall = Math.round(size * 2.6 + swell * 3.4);
  const line = swell * 1.7 + size * 0.7;
  return [art(`soup wave ${i}`, STRIP, tall, (c) => {
    const random = prng(900 + i);
    const [body, lit] = TONES[i];
    const outline = [...Array.from({ length: 136 }, (_, n) => [n * 20, line + crest(n * 20, i)]), [STRIP, tall], [0, tall]];
    form(c, outline, body, sh(0, line - swell, 0, line + size * 1.4, lit, 0.75));
    // letters that lie behind each other, the ones in front darker below
    for (let row = 0; row < 3; row++) {
      const step = size * (0.62 + 0.1 * row);
      for (let x = -size; x < STRIP + size; x += step) {
        const px = x + step * 0.5 * random();
        const py = line + crest(px, i) + size * (0.08 + 0.62 * row) + size * 0.24 * (random() - 0.5);
        const sign = ABC[Math.floor(random() * ABC.length)];
        const turn = (random() - 0.5) * 1.3;
        const bright = random();
        letter(c, sign, px + size * 0.05, py + size * 0.07, size * (0.9 + 0.3 * bright), turn, body, 0.9);
        letter(c, sign, px, py, size * (0.9 + 0.3 * bright), turn, bright > 0.86 ? '#8ff0ff' : bright > 0.7 ? '#ffd98a' : row === 0 ? '#fff4dc' : row === 1 ? lit : body === TONES[6][0] ? '#5f9fdc' : lit, row === 2 ? 0.7 : 1);
      }
    }
  }, i > 4 ? 1 : 1.2), tall, line];
};
/** The soup. fromRow, toRow = which waves, so that something can swim between them */
function soup(ctx, t, fromRow = 0, toRow = ROWS.length, rise = 0) {
  for (let i = fromRow; i < toRow; i++) {
    const [y, size, swell] = ROWS[i];
    const [picture, tall, line] = strip(i);
    const near = (i + 1) / ROWS.length;
    const drift = -390 + 130 * Math.sin(t * 0.32 + i * 2.1) * near + 40 * near * (t - 224);
    ctx.drawImage(picture, drift, y - line + swell * 0.35 * Math.sin(t * 1.5 + i * 1.3) - rise * near, STRIP, tall);
  }
}
const RIM = [[-160, 700], [90, 742], [330, 842], [540, 1010], [640, 1200]];
const CYAN_AT = [214, 640];
/** The rim of the pot goes round the whole sea: far away as the horizon, close by under the disc */
function potRim(ctx, lamp) {
  const line = spline(RIM, 40);
  const lower = [...line, [-160, 1300]];
  part(ctx, lower, matter('#3a3480', '#a678b4', '#14123f', '#ffd9a0'), lamp, { edge: 0.02 });
  part(ctx, limb(line, [40, 40], 80), matter('#8a6fb8', '#ffe0b0', '#2f2a72', '#fff4dc'), lamp, { edge: 0.12 });
}
const FALLS = (s) => [
  { x: 430, at: s.w('article') - 0.1, what: 'news' },
  { x: 1010, at: s.w('forum') - 0.1, what: 'forum' },
  { x: 1560, at: s.w('recipe') - 0.1, what: 'recipe' },
];
const PAPER = matter('#e9dccb', '#fffaf0', '#8f7fb4', '#ffffff');
/** What lies in the ladles: 300 wide, its middle at 0, 0 */
function paperThing(ctx, what) {
  const lamp = [700, -900];
  const row = (x, y, w, h = 7) => form(ctx, plank(x, y, w, h, 2), '#4a4486');
  if (what === 'news') {
    part(ctx, plank(-150, -200, 300, 400, 4), PAPER, lamp, { edge: 0.02 });
    label(ctx, 'THE NEWS', 0, -138, { size: 60, align: 'center', color: '#1d1a52' });
    row(-128, -118, 256, 4);
    part(ctx, plank(-128, -98, 150, 120, 2), matter('#8d86c6', '#ffd9a0', '#3a3480'), lamp, { edge: 0 });
    form(ctx, [[-128, 22], [-80, -40], [-46, -6], [-14, -56], [22, 22]], '#3a3480');
    for (let i = 0; i < 6; i++) row(40, -96 + i * 21, i % 3 === 2 ? 60 : 88);
    for (let i = 0; i < 7; i++) for (const x of [-128, -40, 48]) row(x, 44 + i * 20, (i + x) % 4 ? 78 : 56);
  } else if (what === 'forum') {
    [[-86, -92, -0.3, '#cfd4f8'], [70, -110, 0.22, '#ffe2b0'], [-96, 60, 0.18, '#ffe2b0'], [92, 40, -0.16, '#d9ccf0'], [-4, 118, 0.06, '#cfeefa'], [0, -20, -0.08, '#fff4e0']].forEach(([x, y, turn, colour], i) => scaled(ctx, x, y, 1, (c) => {
      part(c, even([[-104, -54], [-90, -66], [90, -66], [104, -54], [104, 40], [90, 52], [-46, 52, 1], [-78, 84, 1], [-76, 52, 1], [-90, 52], [-104, 40]], 80, 0.2), matter(colour, '#ffffff', '#7a6cb8', '#ffffff'), lamp, { edge: 0.03 });
      part(c, oval([-74, -30], 17), matter(['#e0a63c', '#6d78c4', '#4d8f9a'][i % 3], '#ffe9c0', '#3a3480'), lamp);
      for (let n = 0; n < 4; n++) form(c, plank(n ? -86 : -46, n ? -4 + (n - 1) * 17 : -38, [110, 166, 140, 90][n], 8, 3), '#4a4486');
    }, turn));
  } else {
    part(ctx, plank(-170, -118, 340, 236, 5), PAPER, lamp, { edge: 0.03 });
    label(ctx, 'Lemon cake', -146, -58, { size: 60, color: '#1d1a52' });
    form(ctx, plank(-146, -42, 292, 4), '#c98a5a');
    for (let i = 0; i < 6; i++) row(-146, -18 + i * 22, [180, 150, 196, 120, 170, 90][i]);
    part(ctx, oval([110, 50], 42, 36, 0.4, 50), matter('#f0b83e', '#fff2b4', '#a0643e'), lamp, { edge: 0.06 });
    form(ctx, oval([112, 52], 27, 23, 0.4, 40), '#fff0b8');
  }
}
function ladle(ctx, x, y, r, tilt, lamp) {
  // it hangs from its bowl, the long handle goes up out of the picture
  scaled(ctx, x, y, r / 100, (c) => {
    const near = [(lamp[0] - x) / (r / 100), (lamp[1] - y) / (r / 100)];
    const steel = matter('#a8747e', '#ffe6b0', '#402a68', '#fff6e0');
    part(c, limb(spline([[96, -4], [128, -160], [120, -420], [150, -900]], 16), [11, 9, 10], 50), steel, near, { edge: 0.12 });
    part(c, even([[-100, 0, 1], [-88, 50], [-50, 88], [0, 100], [50, 88], [88, 50], [100, 0, 1]], 80, 0.5), steel, near, { edge: 0.06, wrap: 0.5 });
    part(c, oval([0, 0], 100, 22, 0, 60), matter('#3a3480', '#c99ab4', '#14123f', '#ffe0b0'), [near[0], 900], { edge: 0.08 });
  }, tilt);
}
/** What falls dissolves from below into letters, which go under in the soup */
function pour(ctx, t, { x, at: start, what }, lamp, sea) {
  const come = came(t, start - 0.55, 0.42);
  if (come <= 0) return;
  const tip = s2(lin(start - 0.06, start + 0.4, t));
  const away = s2(lin(start + 1.05, start + 1.6, t));
  const y = mix(-260, 236, come) - 640 * away;
  const falling = (t - start - 0.12) * 0.82;
  if (falling <= 0) {
    scaled(ctx, x - 6, y - 66, 0.92, (c) => paperThing(c, what), -0.12);
    ladle(ctx, x, y, 200, -1.2 * tip, lamp);
    return;
  }
  const fy = 170 + 360 * falling * falling + 130 * falling;
  const spin = -0.12 - 0.45 * falling;
  const px = x - 6 - 200 * s2(Math.min(1, falling * 1.8));
  const gone = s2(lin(0.3, 1.0, falling));
  if (gone < 1) {
    scaled(ctx, px, fy, 0.92, (c) => {
      c.beginPath();
      // the lower edge is eaten away in steps, like letters that drop out of it
      const edge = mix(230, -230, gone);
      trace(c, [[-300, -400], [300, -400], ...Array.from({ length: 25 }, (_, i) => { const u = 24 - i; return [-300 + 25 * u, edge + 34 * Math.sin(u * 2.3) + 18 * Math.sin(u * 5.1)]; })]);
      c.clip();
      paperThing(c, what);
    }, spin);
  }
  ladle(ctx, x, y, 200, -1.2 * tip, lamp); // always in front of what slides out of it
  for (let i = 0; i < 46; i++) {
    const [u, v] = [(i * 0.7548) % 1, (i * 0.5698) % 1];
    const leaves = 0.3 + 0.7 * (1 - v);
    const since = falling - leaves + 0.05;
    if (since < 0) continue;
    const from = [px + (u - 0.5) * 280, 176 + 360 * leaves ** 2 + 130 * leaves + (v - 0.5) * 380];
    const ly = from[1] + (360 * leaves + 60) * since + 620 * since * since;
    if (ly > sea + 40) continue;
    letter(ctx, ABC[(i * 11) % ABC.length], from[0] + (u - 0.5) * 260 * since, ly, 62 + 44 * ((i * 0.37) % 1), i + since * (u - 0.5) * 9, HEAP_COLOURS[i % 5]);
  }
}
const FLOATS = [980, 640]; // the page that swims up at the end
/** The one wave that is larger than all others, smooth, and carries the name */
const greatWave = () => art('great wave of the soup', 1700, 560, (c) => {
  const top = spline([[0, 520], [180, 360], [420, 170], [760, 66], [1080, 60], [1360, 150], [1560, 330], [1700, 520]], 60);
  part(c, [...top, [1700, 560], [0, 560]], matter('#26409a', '#b7b4ee', '#142a74', '#ffd9a0'), [980, -500], { edge: 0.02, wrap: 0.5, dark: 0.3 });
  const random = prng(77);
  top.forEach(([x, y], i) => {
    for (let n = 0; n < 2; n++) letter(c, ABC[Math.floor(random() * ABC.length)], x + 24 * (random() - 0.5), y + 4 + n * 26 * random(), 50 + 34 * random(), (random() - 0.5) * 1.6, HEAP_COLOURS[(i + n) % 5]);
  });
}, 1.1);
function sea(ctx, t, s) {
  const lamp = [1260, 250];
  lay(ctx, seaSky());
  halo(ctx, 1260, HORIZON - 6, 330, '#fff0c4', 0.8, { flat: 0.6, grain: 0.3 });
  // the far side of the rim is the horizon, with a handle as large as a mountain
  part(ctx, limb(spline([[560, HORIZON + 4], [580, HORIZON - 92], [700, HORIZON - 118], [820, HORIZON - 92], [846, HORIZON + 4]], 24), [15, 17, 15], 70), matter('#6d5aa8', '#ffc9a0', '#2f2a72'), lamp, { edge: 0.1 });
  part(ctx, plank(-120, HORIZON - 14, W + 240, 30, 4), matter('#7a62a8', '#ffd9a0', '#2f2a72', '#fff4dc'), lamp, { edge: 0.1 });
  const beats = FALLS(s);
  const typed = s.w('anyone');
  // everybody pours: far away a whole row of tiny ladles
  for (let i = 0; i < 13; i++) {
    const start = typed - 0.2 + 0.07 * ((i * 5) % 13);
    const come = came(t, start - 0.3, 0.35);
    if (come <= 0) continue;
    const x = 90 + i * 146 + 24 * Math.sin(i * 3);
    const y = mix(-60, 200 + 34 * Math.sin(i * 2), come);
    ladle(ctx, x, y, 34, -1.9 * s2(lin(start, start + 0.35, t)), lamp);
    for (let n = 0; n < 9; n++) {
      const u = t - start - 0.2 - n * 0.055;
      if (u > 0 && u < 0.5) letter(ctx, ABC[(n * 5 + i) % ABC.length], x - 30 + 12 * Math.sin(n * 2 + i), y + 20 + 560 * u * u + 40 * u, 30, n + u * 5, HEAP_COLOURS[(n + i) % 5]);
    }
  }
  const rise = 26 * s2(lin(s.r('2.10'), s.b, t)); // it gets even fuller
  soup(ctx, t, 0, 4, rise);
  pour(ctx, t, beats[1], lamp, 560);
  soup(ctx, t, 4, 6, rise);
  // THE LIBRARY swims on the waves, every letter on its own
  const word = s.w('library') - 0.12;
  const sinks = s2(lin(s.r('2.10') - 0.1, s.r('2.10') + 0.5, t));
  if (t > word - 0.7 && sinks < 1) {
    const swellUp = s2(lin(word - 0.7, s.w('big') + 0.3, t));
    ctx.drawImage(greatWave(), 250, 940 - 520 * swellUp + 560 * sinks + 8 * Math.sin(t * 1.3), 1580, 520);
    [...'THE LIBRARY'].forEach((sign, i) => {
      const x = [560, 672, 772, 0, 912, 992, 1074, 1190, 1306, 1420, 1530][i] + 12;
      const up = bk(lin(word + i * 0.04, word + i * 0.04 + 0.4, t));
      if (sign === ' ' || up <= 0) return;
      const y = 1082 - 520 * swellUp + 150 * (1 - up) + 560 * sinks + 11 * Math.sin(t * 1.9 + i * 0.8);
      letter(ctx, sign, x + 6, y + 9, 196, 0.07 * Math.sin(t * 1.5 + i), '#101d5c');
      letter(ctx, sign, x, y, 196, 0.07 * Math.sin(t * 1.5 + i), '#fff4dc');
    });
  }
  pour(ctx, t, beats[0], lamp, 760);
  pour(ctx, t, beats[2], lamp, 760);
  const swims = came(t, typed + 0.3, 0.6);
  if (swims > 0) scaled(ctx, FLOATS[0], FLOATS[1] + 420 * (1 - swims) + 8 * Math.sin(t * 1.7), 1, (c) => blankPage(c, 0, 0, 190), -0.1 + 0.05 * Math.sin(t * 1.3));
  soup(ctx, t, 6, 7, rise);
  // on the rim somebody tiny with a spoon
  potRim(ctx, lamp);
  const dip = 0.12 * Math.sin(t * 2.1);
  const [cx, cy] = [CYAN_AT[0], CYAN_AT[1] + 4 * Math.sin(t * 2.1)];
  halo(ctx, cx, cy, 190, P.c2, 0.75, { grain: 0.3 });
  scaled(ctx, cx + 66, cy + 24, 1, (c) => {
    part(c, capsule([-40, -160], [96, 96], 8, 8), GOLD, [900, -500], { edge: 0.2 });
    part(c, put(oval([0, 0], 27, 44), [112, 128], -0.5), GOLD, [900, -500], { edge: 0.14 });
  }, dip);
  guest(ctx, cx, cy + 86, 0.72, { t, lean: 0.1 + 0.4 * dip, turn: t * 0.5 });
}
function blankPage(ctx, x, y, w) {
  part(ctx, plank(x - w / 2, y - w * 0.68, w, w * 1.36, 3), PAPER, [x + 500, y - 700], { edge: 0.03 });
  for (let i = 0; i < 7; i++) form(ctx, plank(x - w * 0.36, y - w * 0.5 + i * w * 0.15, w * [0.7, 0.62, 0.72, 0.5, 0.68, 0.72, 0.4][i], w * 0.035, 1), '#4a4486');
}
const heapToSea = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [LEFT_PLATE[0], LEFT_PLATE[1] - 150, 110], b: [1010, 610, 330], m: [960, 560, 520], swap: 0.13, edge: (r) => Array.from({ length: 80 }, (_, i) => { const a = (i / 80) * 2 * Math.PI; const k = r * (1 + 0.12 * Math.sin(5 * a) + 0.07 * Math.sin(11 * a + 1)); return [k * 1.2 * Math.cos(a), k * Math.sin(a)]; }) });
  },
};

// ── 2.11, 2.12: a hundred thousand years ──
const YOU = { x: 760, floor: 880, h: 700 };
const BOOK = [YOU.x + 150, YOU.floor - 256];
/** Three ages that go by behind you, each with its own light: how much of [ice, steppe, forest] there is */
const ages = (t, s) => {
  const [a, b] = [s.a - 0.5, s.w('years')];
  const u = lin(a, b, t);
  const ice = 1 - s2(lin(0.3, 0.52, u));
  const forest = s2(lin(0.56, 0.72, u));
  return { u, ice, forest, steppe: clamp(1 - ice - forest) };
};
const skies = {
  ice: () => ground('sky of the ice', (x, y) => clamp(0.2 + 0.0009 * y + 0.35 * Math.exp(-((Math.hypot((x - 1400) / 700, (y - 300) / 380)) ** 1.6))), [[0, '#2f3f94'], [0.4, '#7f9be0'], [0.8, '#dce8fa'], [1, '#ffffff']]),
  steppe: () => ground('sky of the steppe', (x, y) => clamp(0.16 + 0.0008 * y + 0.4 * Math.exp(-((Math.hypot((x - 1400) / 700, (y - 380) / 380)) ** 1.6))), [[0, '#6a4a9a'], [0.4, '#d08aa8'], [0.8, '#ffd0a0'], [1, '#fff2cc']]),
  forest: () => ground('sky of the forest', (x, y) => clamp(0.12 + 0.0009 * y + 0.4 * Math.exp(-((Math.hypot((x - 1400) / 700, (y - 300) / 420)) ** 1.6))), [[0, '#1f5a78'], [0.4, '#5fa8a8'], [0.8, '#e6e6b0'], [1, '#fff8d8']]),
};
const ICE = matter('#a9c4f0', '#ffffff', '#4a62b4', '#ffffff');
const MAMMOTH = [[-132, 4, 1], [-128, -60], [-140, -110], [-118, -168], [-60, -196], [-6, -186], [34, -206], [72, -232], [112, -216], [128, -170], [140, -110], [148, -50], [168, -10], [156, 4], [136, -8], [122, -58], [108, -102], [92, -84], [84, -40], [82, 4, 1], [44, 4, 1], [40, -54], [-20, -60], [-62, -56], [-70, 4, 1]];
function mammoth(ctx, x, y, size, t, material, lamp) {
  const step = Math.sin(t * 5);
  scaled(ctx, x, y - 3 * Math.abs(step) * size, size, (c) => {
    const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
    for (const [lx, way] of [[-104, 1], [62, -1]]) part(c, capsule([lx, -70], [lx + 20 * step * way, 0], 25, 20), material, near, { s: 0.6 });
    part(c, even(MAMMOTH, 150, 0.45), material, near, { edge: 0.05, wrap: 0.45 });
    part(c, limb(spline([[106, -118], [132, -62], [178, -52], [204, -88]], 16), [8, 7, 2], 40), matter('#fff0d4', '#ffffff', '#b090a0'), near, { edge: 0.14 });
    form(c, oval([76, -162], 20, 30, 0.2), rgba('#2a1848', 0.28));
    form(c, oval([108, -168], 4), '#1a1238');
  });
}
const FIRS = Array.from({ length: 17 }, (_, i) => ({ x: -40 + i * 126 + 40 * Math.sin(i * 2.7), size: 0.75 + 0.55 * ((i * 0.618) % 1), late: (i * 0.38) % 1 }));
function fir(ctx, x, y, h, material, lamp) {
  part(ctx, plank(x - h * 0.02, y - h * 0.2, h * 0.04, h * 0.21), matter('#5a3a5a', '#d09a80', '#2a1c44'), lamp);
  for (let i = 0; i < 4; i++) {
    const [w, low] = [h * (0.23 - i * 0.045), y - h * (0.13 + i * 0.19)];
    part(ctx, [[x - w, low], [x - w * 0.5, low + h * 0.025], [x, low], [x + w * 0.5, low + h * 0.025], [x + w, low], [x, low - h * 0.31]], material, lamp, { edge: 0.04, wrap: 0.5 });
  }
}
const HILLS = [[-160, 640], [160, 560], [520, 610], [900, 540], [1320, 600], [1700, 530], [2080, 600]];
/** Snow, steppe or moss: one ground, its colour goes with the age */
const landColour = ({ ice, steppe, forest }) => [`#${mixHex(['#c9d8f4', '#c98a78', '#4f8a78'], [ice, steppe, forest])}`, `#${mixHex(['#ffffff', '#ffd49a', '#d6e6a0'], [ice, steppe, forest])}`, `#${mixHex(['#6a7ec8', '#6a3f78', '#1d4a66'], [ice, steppe, forest])}`];
const mixHex = (colours, shares) => [1, 3, 5].map((i) => Math.round(colours.reduce((sum, colour, n) => sum + parseInt(colour.slice(i, i + 2), 16) * shares[n], 0) / Math.max(1e-6, shares.reduce((a, b) => a + b, 0))).toString(16).padStart(2, '0')).join('');
function reader(ctx, t, s, age, lamp) {
  // the stone, with whatever the age leaves on it
  const { x, floor, h } = YOU;
  const seat = floor - 0.274 * h + 8;
  shade(ctx, oval([x - 10, floor + 12], 240, 30), [x, floor - 16], [x, floor + 44], '#241a4e', 0.6);
  part(ctx, even([[x - 176, floor + 10, 1], [x - 168, seat + 70], [x - 120, seat + 8], [x - 10, seat], [x + 92, seat + 14], [x + 126, seat + 86], [x + 140, floor + 10, 1]], 90, 0.4), matter('#7a72a4', '#e8dcea', '#332c64', '#ffffff'), lamp, { edge: 0.05, wrap: 0.5 });
  if (age.forest > 0) form(ctx, even([[x - 172, seat + 78], [x - 122, seat + 6], [x - 70, seat], [x - 84, seat + 44], [x - 120, seat + 64], [x - 140, seat + 120]], 50, 0.5), rgba('#6fa070', 0.9 * age.forest));
  personS(ctx, x, floor, h, { ...CAST.you, t, lamp, sit: 1, arms: 'carry', load: openBook(t), bow: 0.1, nod: -0.95, l: 0.05, r: 1 });
  if (age.ice > 0.02) { // snow on your shoulders and on the stone
    ctx.save();
    ctx.globalAlpha *= age.ice;
    part(ctx, even([[x - 172, seat + 62], [x - 128, seat - 6], [x - 78, seat - 10], [x - 88, seat + 22], [x - 130, seat + 46]], 50, 0.5), ICE, lamp, { edge: 0.05 });
    ctx.restore();
  }
}
/** The book in your hands, it turns page after page. For arms: 'carry', units of 1000 = you */
const openBook = (t) => (q, bx, by) => scaled(q, bx + 30, by + 128, 1.5, (c) => {
    const near = [500, -600];
    part(c, [[-104, -34], [0, 14], [104, -44], [104, -32], [0, 28], [-104, -20]], matter('#3a3480', '#b7a4e0', '#17184e'), near);
    part(c, even([[-100, -42, 1], [-50, -40], [0, 8, 1], [0, 18, 1], [-52, -24], [-100, -28, 1]], 60, 0.3), PAPER, near, { edge: 0.04 });
    part(c, even([[100, -52, 1], [48, -46], [0, 8, 1], [0, 18, 1], [50, -30], [100, -38, 1]], 60, 0.3), PAPER, near, { edge: 0.04 });
    for (let i = 0; i < 2; i++) {
      const u = (t * 2.3 + i * 0.5) % 1;
      const a = mix(-0.42, Math.PI + 0.38, s2(u));
      const tip = [98 * Math.cos(a), 6 - 98 * Math.sin(a) - 16 * Math.sin(Math.PI * u)];
      part(c, limb(spline([[0, 8], [tip[0] * 0.5 - 14 * Math.sin(a) * Math.cos(Math.PI * u), tip[1] * 0.5 - 8], tip], 14), [2.6, 2.4, 2], 24), PAPER, near, { edge: 0.2 });
    }
});
/** The land with you in it, drawn in px of 2.11 */
function eons(ctx, t, s, lamp) {
  const age = ages(t, s);
  const turning = (t - s.a) * 1.0;
  // the sun goes over again and again, in the beat of the ages, never blinking
  const sun = (0.18 + turning * 0.42) % 1;
  const low = s2(lin(s.w('hundred') - 0.6, s.w('hundred') + 0.2, t)); // once the number stands in the sky, it goes along behind the trees
  const [sx, sy] = [mix(-80, 2000, sun), 420 - mix(330, 20, low) * Math.sin(Math.PI * sun)];
  part(ctx, oval([sx, sy], 58, undefined, 0, 60), matter('#ffe9b8', '#ffffff', '#ffb890', '#ffffff'), [sx, sy - 300], { edge: 0 });
  halo(ctx, sx, sy, 260, '#fff0c4', 0.7, { grain: 0.3 });
  // the wall of ice comes, stands over you, and goes
  const [ground0, light, dark] = landColour(age);
  const land = matter(ground0, light, dark, '#ffffff');
  if (age.ice > 0) {
    const comes = s2(lin(s.a - 0.5, s.a + 0.7, t));
    const edge = mix(1660, 1090, comes) + 1300 * s2(lin(0, 1, 1 - age.ice));
    const top = (u) => 96 + 40 * Math.sin(u * 5) + 24 * Math.sin(u * 13);
    part(ctx, [[edge + 210, 760], [edge + 150, 560], [edge + 176, 420], [edge + 110, 300], [edge + 140, 200], ...Array.from({ length: 12 }, (_, i) => [edge + 170 + i * 90, top(i / 6)]), [edge + 1240, 760]], ICE, [-200, 200], { edge: 0.03, wrap: 0.4 });
    for (let i = 0; i < 5; i++) form(ctx, [[edge + 260 + i * 170, 130 + 30 * Math.sin(i)], [edge + 300 + i * 170, 140], [edge + 244 + i * 176, 470], [edge + 290 + i * 172, 760], [edge + 220 + i * 176, 760], [edge + 200 + i * 172, 460]], rgba('#5a78cc', 0.5));
    part(ctx, [[edge + 60, 770], [edge + 30, 640], [edge + 100, 520], [edge + 190, 600], [edge + 260, 540], [edge + 380, 700], [edge + 420, 770]], ICE, [-200, 200], { edge: 0.05, s: 0.9 });
  }
  part(ctx, [[-7000, 640], ...spline(HILLS, 60), [7000, 600], [7000, 3600], [-7000, 3600]], land, lamp, { edge: 0, wrap: 0.35, dark: 0.35, deep: 300 });
  // forest: it grows, and the first ones fall
  if (age.forest > 0) {
    const wood = matter('#3f8076', '#cfe6a0', '#143a5a', '#fff8d0');
    FIRS.forEach(({ x, size, late }) => {
      const grown = bk(lin(late * 0.5, late * 0.5 + 0.5, age.forest));
      const falls = xi(lin(s.r('2.12') - 1.3 + late * 0.9, s.r('2.12') - 0.6 + late * 0.9, t));
      if (grown <= 0 || falls >= 1) return;
      scaled(ctx, x, 664 + 30 * size, Math.max(0.02, grown), (c) => fir(c, 0, 0, 400 * size, wood, [lamp[0] - x, lamp[1] - 660]), falls * 1.55 * (late > 0.5 ? 1 : -1));
    });
  }
  // the mammoths walk through on their way from ice to forest
  const walk = lin(s.w('text') - 0.5, s.w('hundred') + 0.5, t);
  if (walk > 0 && walk < 1) [[0, 0.86, 660], [420, 0.62, 640], [-420, 1.16, 712]].forEach(([dx, size, y], i) => mammoth(ctx, mix(-700, 2360, walk) + dx, y, size, t + i * 0.7, matter('#8a5a80', '#ffc9a0', '#3a2458', '#ffe6c0'), lamp));
  part(ctx, [[-7000, 760], ...spline([[-160, 760], [360, 716], [900, 740], [1500, 700], [2080, 752]], 40), [7000, 752], [7000, 3600], [-7000, 3600]], land, lamp, { edge: 0, wrap: 0.4, dark: 0.3, deep: 500 });
}
/** Large slow flakes in front of everything */
function snowfall(ctx, t, age) {
  if (age.ice > 0.02) for (let i = 0; i < 46; i++) { // snow, large slow flakes
    const [u, v] = [(i * 0.7548) % 1, (i * 0.5698 + t * (0.16 + 0.1 * ((i * 0.38) % 1))) % 1];
    form(ctx, oval([u * 2000 + 40 * Math.sin(t + i), v * 1000], 4 + 5 * ((i * 0.27) % 1), undefined, 0, 12), rgba('#ffffff', 0.85 * age.ice));
  }
}
const LINE = { from: 110, to: 1810, y: 600 };
const FARMS = 11.7 / 100; // 11,700 of 100,000 years
const FIELD = LINE.to - (LINE.to - LINE.from) * FARMS;
const TINY = 0.3;
function readingForAges(ctx, t, s) {
  const age = ages(t, s);
  lay(ctx, skies.forest());
  for (const [name, a] of [['steppe', 1 - age.forest], ['ice', age.ice]]) if (a > 0) { ctx.save(); ctx.globalAlpha *= a; lay(ctx, skies[name]()); ctx.restore(); }
  const lamp = [1400, 200];
  const out = s2(lin(s.r('2.12') - 0.45, s.r('2.12') + 0.5, t));
  // back and back, until all of it is one line with you at its end
  const from = (draw) => scaled(ctx, mix(YOU.x, FIELD - 90, out), mix(YOU.floor, LINE.y - 8, out), mix(1, TINY, out), (c) => { c.translate(-YOU.x, -YOU.floor); draw(c); });
  if (out < 1) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.6, 1, out)); from((c) => eons(c, t, s, lamp)); ctx.restore(); }
  if (out > 0.45) timeLine(ctx, t, s, s2(lin(0.45, 0.95, out)), lamp);
  from((c) => reader(c, t, s, age, lamp));
  snowfall(ctx, t, age);
  const years = s.w('hundred') - 0.1;
  const go = s2(lin(s.r('2.12') - 0.3, s.r('2.12') + 0.4, t));
  years100(ctx, t, years, go);
  source(ctx, ['KEN GOLDBERG · ROBOTICIST, UC BERKELEY · 2025'], 90, 86, { a: came(t, s.w('sat') + 0.6, 0.3) * (1 - s2(lin(s.r('2.12') + 0.2, s.r('2.12') + 0.5, t))), color: '#1d1a52' });
}
/** ≈ 100,000 YEARS: first large over you, then it lies on the line */
function years100(ctx, t, start, go) {
  const a = came(t, start, 0.3);
  if (a <= 0) return;
  scaled(ctx, mix(210, LINE.from, go), mix(290, LINE.y - 150, go), mix(1, 0.6, go), (c) => {
    label(c, '≈ 100,000 YEARS', 5, 7, { size: 190, color: '#fff6e0', a: 0.75 * a });
    label(c, '≈ 100,000 YEARS', 0, 0, { size: 190, color: '#2a2468', a });
  });
}
function timeLine(ctx, t, s, a, lamp) {
  const { from, to, y } = LINE;
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, plank(-120, y, W + 240, 700), '#3f8076', sh(0, y, 0, 1040, '#17405e', 0.85), sh(1400, y, 1100, y + 380, '#cfe6a0', 0.4));
  // the ground cut open, layer under layer
  for (const [i, tone] of [[0, '#2f6c70'], [1, '#235868'], [2, '#1a4560']]) form(ctx, [...spline([[-160, y + 96 + i * 120], [400, y + 74 + i * 124], [1000, y + 112 + i * 118], [1500, y + 84 + i * 122], [2080, y + 104 + i * 120]], 30), [2080, 1300], [-160, 1300]], tone, sh(0, y + 90 + i * 120, 0, y + 190 + i * 120, '#4f8f86', 0.4));
  const long = to - from;
  for (const [u0, u1, colour, light] of [[0, 0.42, '#c9d8f4', '#ffffff'], [0.42, 0.66, '#d79a80', '#ffd9a0'], [0.66, 1 - FARMS, '#5f9a7e', '#d6e6a0']]) {
    part(ctx, plank(from + u0 * long, y - 12, (u1 - u0) * long, 26), matter(colour, light, '#4a4486', '#ffffff'), lamp, { edge: 0.1 });
  }
  // tiny on it: the wall of ice, the herd, the wood
  part(ctx, [[from, y - 12], [from + 20, y - 96], [from + 90, y - 128], [from + 170, y - 104], [from + 250, y - 134], [from + 340, y - 86], [from + 420, y - 60], [from + 500, y - 12]], ICE, lamp, { edge: 0.05 });
  [[870, 0.2], [946, 0.28], [1040, 0.24]].forEach(([x, size], i) => mammoth(ctx, x, y - 12, size, t + i, matter('#8a5a80', '#ffc9a0', '#3a2458'), lamp));
  for (let i = 0; i < 10; i++) fir(ctx, 1200 + i * 29, y - 10, 74 + 30 * ((i * 0.618) % 1), matter('#3f8076', '#cfe6a0', '#143a5a'), lamp);
  // the last short piece: the first field
  const grown = s2(lin(s.w('farms') - 0.55, s.w('farms') + 0.05, t));
  part(ctx, plank(FIELD, y - 12, to - FIELD, 26), GOLD, lamp, { edge: 0.1 });
  if (grown > 0) {
    halo(ctx, (FIELD + to) / 2, y - 40, 210, P.g2, 0.8 * grown, { grain: 0.3 });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 17; i++) {
      const x = FIELD + 8 + i * ((to - FIELD - 14) / 16);
      const h = (54 - row * 11) * bk(lin(i / 34, i / 34 + 0.5, grown));
      const bend = 5 * Math.sin(t * 2 + i * 0.5);
      form(ctx, limb(spline([[x, y - 8], [x + bend * 0.4, y - 8 - h * 0.6], [x + bend, y - 10 - h]], 8), [1.8, 1.8, 4], 16), ['#c98a34', '#f0b83e', '#ffe08a'][row]);
    }
    const built = Math.max(0.02, bk(lin(0.3, 0.9, grown)));
    part(ctx, [[-30, 0], [-30, -58], [0, -86], [30, -58], [30, 0]].map(([bx, by]) => [to - 44 + bx, y - 12 + by * built]), matter('#b0603e', '#ffd9a0', '#5a2f5a'), lamp, { edge: 0.06 });
  }
  // dimension lines: the whole, and the last piece
  form(ctx, plank(FIELD, y + 40, to - FIELD, 7), '#ffe08a');
  for (const x of [FIELD, to - 7]) form(ctx, plank(x, y + 26, 7, 34), '#ffe08a');
  label(ctx, 'FARMS ≈ 11,700 YEARS', to, y + 178, { size: 118, align: 'right', color: '#fff0b8', a: came(t, s.w('farms') - 0.08) });
  ctx.restore();
}
/** The page that swims in the soup is the page you read */
const pageToBook = roundJoin(() => [...FLOATS, 128, 1.36], () => [BOOK[0], BOOK[1], 70, 0.5], { m: [960, 520, 380], lead: 0.42, dur: 1.05, edge: (r) => plank(-r * 0.75, -r, r * 1.5, r * 2, r * 0.04), draw(ctx, [x, y, r]) {
  blankPage(ctx, x, y, r * 1.5);
} });

// ── 2.13: the pot for movement ──
const POT = { x: 960, y: 566, rx: 800, ry: 172 };
const IRONS = { body: matter('#4a3f86', '#c98a9a', '#17143f', '#ffd9a0'), rim: matter('#8a6fb0', '#ffe0b0', '#332c72', '#fff4dc'), inside: matter('#1c1a50', '#4a3f86', '#0a0a2a', '#8a6fb0') };
const potWall = () => ground('dark round the pot', spots(0.08, [960, 260, 900, 440, 0.6, 1.5]), [[0, '#0b0c30'], [0.35, '#1f1e5c'], [0.7, '#4f4190'], [1, '#a8789c']], { grain: 0.28 });
const lightAt = (t, s) => {
  const look = lin(s.w('looking') - 0.1, s.b - 0.1, t);
  return [POT.x + 330 * Math.sin(look * Math.PI * 1.9) * (1 - look ** 3), POT.y + 66, mix(250, 86, s2(lin(0.72, 1, look)))];
};
function potOfMovement(ctx, t, s) {
  const { x, y, rx, ry } = POT;
  lay(ctx, potWall());
  const up = s2(lin(s.a - 0.1, s.w('looking') + 0.15, t));
  const strain = 5 * Math.sin(t * 19) * (1 - up);
  const lidY = mix(y - 96, 84, up) + strain;
  const lidLean = mix(0, -0.075, up);
  const torch = [x + 190, 396];
  // the lid over you, we look at it from below
  scaled(ctx, x, lidY, 1, (c) => {
    part(c, even([[-rx * 0.98, 0, 1], [-rx * 0.8, -84], [-rx * 0.3, -128], [rx * 0.3, -128], [rx * 0.8, -84], [rx * 0.98, 0, 1]], 120, 0.4), IRONS.body, [0, 700], { edge: 0.03 });
    part(c, oval([0, 0], rx * 0.99, 58, 0, 120), IRONS.inside, [100, 800], { edge: 0.03, wrap: 0.6 });
    part(c, oval([0, -140], 80, 28), IRONS.rim, [300, -900]);
  }, lidLean);
  // the back of the rim, you behind it
  const you = { x: x - 20, foot: 784, h: 620 };
  const hold = (dx) => [x + dx, lidY + dx * Math.sin(lidLean) + 22];
  if (up > 0.02) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-120, lidY + 8, W + 240, 1400);
    ctx.clip();
    const lifted = [you.x, you.foot + 210 * (1 - up)];
    personF(ctx, ...lifted, you.h, { ...CAST.you, t, arms: 'none', turn: 0.4 * Math.sin((t - s.a) * 2), nod: -0.7 });
    ctx.restore();
    const [hx, hy] = hold(-112);
    sleeve(ctx, [lifted[0] - 58, lifted[1] - 0.745 * you.h], [hx, hy + 56], { who: YOURS, wide: [36, 25], size: 0.66, bend: -1, long: [88, 82], pose: 'rest', lamp: torch });
  }
  const [lx, ly, lr] = lightAt(t, s);
  // the torch in your other hand: it comes up behind the rim with you, only then it reaches over it
  const over = s2(lin(0.75, 1, up));
  const down = 210 * (1 - up) - 110 * (1 - over);
  const light = () => {
    sleeve(ctx, [you.x + 58, you.foot + 210 * (1 - up) - 0.745 * you.h], [torch[0] + 26, torch[1] - 8 + down], { who: YOURS, wide: [35, 25], size: 0.66, bend: 1, long: [96, 88], pose: 'closed', lamp: [x, 700] });
    scaled(ctx, torch[0] + 4, torch[1] + 14 + down, 1, (c) => { part(c, plank(-15, -44, 30, 60, 6), matter('#4a4486', '#e8b49a', '#1b1846'), [-300, -300], { edge: 0.12 }); part(c, [[-15, 12], [15, 12], [24, 36], [-24, 36]], GOLD, [-300, -300], { edge: 0.14 }); }, clamp((torch[0] - lx) / 700, -0.6, 0.6));
  };
  if (up > 0.02 && over <= 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-120, lidY + 8, W + 240, 1400);
    ctx.clip();
    light();
    ctx.restore();
  }
  // the pot: inside, bottom, and your light on it
  const inside = oval([x, y], rx, ry, 0, 140);
  part(ctx, inside, IRONS.inside, [x, y + 900], { edge: 0.02, wrap: 0.5 });
  const on = came(t, s.w('looking') + 0.02, 0.2);
  ctx.save();
  ctx.beginPath();
  trace(ctx, inside);
  ctx.clip();
  form(ctx, oval([x, y + 86], rx * 0.93, ry * 0.76, 0, 120), '#24206a', sh(x, y - 60, x, y + 130, '#0c0c34', 0.7));
  if (on > 0) {
    ctx.globalAlpha *= on;
    halo(ctx, lx, ly, lr * 2.1, '#ffd98a', 0.7, { flat: 0.3, grain: 0.35 });
    form(ctx, oval([lx, ly], lr * 1.25, lr * 0.3, 0, 90), '#8f84c6', sh(lx - lr * 0.6, ly - 60, lx + lr * 0.9, ly + 40, '#fff2c8', 0.9));
    // bare metal, only a few old scratches of a spoon
    ctx.beginPath();
    trace(ctx, oval([lx, ly], lr * 1.25, lr * 0.3, 0, 90));
    ctx.clip();
    ctx.strokeStyle = rgba('#5a4a94', 0.45);
    ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(x + 90 * Math.sin(i * 2.3), y + 60 + 14 * Math.sin(i * 4), 150 + i * 62, 26 + i * 8, 0, 0.6 + i * 1.9, 1.3 + i * 1.9); ctx.stroke(); }
  }
  ctx.restore();
  if (over > 0) {
    ctx.save();
    ctx.globalAlpha *= on;
    form(ctx, [[torch[0] - 6, torch[1] + 40 + down], [torch[0] + 20, torch[1] + 36 + down], [lx + lr * 1.22, ly], [lx - lr * 1.22, ly]], null, sh(torch[0], torch[1] + down, lx, ly + 60, '#ffe6a8', 0.55));
    ctx.restore();
    light();
  }
  // its front, large as a house, with the sign
  const front = [...Array.from({ length: 41 }, (_, i) => { const a = Math.PI - (i / 40) * Math.PI; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; }), [x + rx * 0.97, 1240], [x - rx * 0.97, 1240]];
  part(ctx, front, IRONS.body, [500, 0], { edge: 0.01, wrap: 0.4, dark: 0.5 });
  form(ctx, (c) => { trace(c, oval([x, y], rx * 1.02, ry * 1.05, 0, 140)); trace(c, oval([x, y - 2], rx * 0.975, ry * 0.95, 0, 140).reverse()); }, '#8a6fb0', sh(300, 300, 1500, 800, '#ffe0b0', 0.8));
  for (const side of [-1, 1]) part(ctx, limb(spline([[x + side * rx * 0.985, y + 80], [x + side * (rx + 90), y + 90], [x + side * (rx + 100), y + 210], [x + side * rx * 0.98, y + 230]], 20), [24, 26, 24], 50), IRONS.rim, [500, 0], { edge: 0.08 });
  const named = came(t, s.w('movement') - 0.1, 0.25);
  scaled(ctx, x, 834, 1 + 0.03 * Math.sin(Math.PI * named), (c) => {
    part(c, plank(-372, -88, 744, 150, 10), matter('#e9dccb', '#fffaf0', '#8f7fb4', '#ffffff'), [-300, -700], { edge: 0.02, dark: 0.4 });
    for (const dx of [-348, 348]) part(c, oval([dx, -12], 9), GOLD, [-300, -700]);
    label(c, 'MOVEMENT', 0, 36, { size: 142, align: 'center', color: '#2a2468', a: named });
  }, -0.012);
}
const STRIPE = 8; // px of the frame, how finely the old picture is cut while it bends
/** The line of all those years is the slit between a pot and its lid: it opens like a mouth, the sky goes up, the ground goes down, and the pot stands behind it */
const lineToPot = {
  k: 'fn', lead: 0.42, dur: 1.05,
  fn(ctx, u, before, after) {
    if (u >= 1) { after(ctx); return; }
    if (u <= 0) { before(ctx); return; }
    after(ctx);
    const { width, height } = ctx.canvas;
    const [old, c] = memo(`old land ${width}`, () => canvas(width, height));
    c.reset();
    c.setTransform(ctx.getTransform());
    before(c);
    freeze(old); // it is drawn in several hundred slices
    const { a: k, e, f } = ctx.getTransform();
    const [gap, wide] = [860 * lin(0, 0.94, u) ** 2.4, mix(1010, 2600, lin(0.1, 0.9, u) ** 2)];
    const opened = (x) => gap * Math.sqrt(Math.max(0, 1 - ((x - 960) / wide) ** 2)); // how far it stands open to each side, x in the picture
    const slit = Math.round(LINE.y * k + f);
    ctx.save();
    ctx.resetTransform();
    const step = Math.max(2, Math.round(STRIPE * k));
    for (let x = 0; x < width; x += step) {
      const far = opened((x + step / 2 - e) / k) * k;
      const w = Math.min(step, width - x);
      if (far < slit) ctx.drawImage(old, x, 0, w, slit, x, -far, w, slit);
      if (slit + far < height) ctx.drawImage(old, x, slit, w, height - slit, x, slit + far, w, height - slit);
    }
    ctx.restore();
    // both lips are iron, like the pot
    const thick = 12 * s2(lin(0, 0.25, u));
    if (thick <= 0) return;
    for (const side of [-1, 1]) part(ctx, limb(Array.from({ length: 61 }, (_, i) => { const x = -80 + i * 34.7; return [x, LINE.y + side * opened(x)]; }), [thick, thick], 90), IRONS.rim, [960, side < 0 ? 1200 : -200], { edge: 0.2 });
  },
};

/** The spot of light in the empty pot, for the way into the dark */
export const LAST_LIGHT = (t, s) => { const [x, y, r] = lightAt(t, s); return [x, y, r * 1.1, 0.26]; };

export const library = (onwards) => [
  { id: '2.08', draw: twoGuests, out: heapToSea },
  { id: '2.09', draw: sea, out: pageToBook },
  { id: '2.11', draw: readingForAges, out: lineToPot },
  { id: '2.13', draw: potOfMovement, out: onwards },
];
