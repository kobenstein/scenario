// Station C, how the drug came about: molecules tried at a notch, the short bridge over the old road, and the tablet with its name.
import { art, blob, circlePts, clamp, form, halo, lin, memo, mix, mixHex, P, personF, q4, s2, scaled, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { body, fade, hoop, rim, you } from './signs.mjs';
import { box, faded, ground, near } from './c_kit.mjs';
import { KITTEL, molecule, moleculeOf, RENTO, small, tablet } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);

// ── the block with the notch ──
export const POCKET = [560, 470, 2.05]; // where the right molecule comes to lie, and its size
const BLOCK = [[-140, 96], [150, 70], [330, 118], [560, 92], [668, 196], [690, 330], [716, 470], [686, 640], [664, 780], [540, 884], [300, 868], [120, 912], [-140, 880]];
const block = () => art('c pocket block', 960, 960, (q) => {
  q.translate(140, 0);
  form(q, smooth(BLOCK.map(([x, y]) => [x + 26, y + 34])), 'rgba(3,10,24,.55)');
  body(q, smooth(BLOCK), P.g3, fade(60, 20, 330, 420, '#ffe9a6', 0.95), fade(700, 940, 380, 520, '#7a3a20', 0.95), rim(smooth(BLOCK), '#fff0bc', 14, 0.75));
  q.lineCap = 'round';
  for (const [points, a] of [[[[30, 250], [180, 210], [300, 290], [250, 420], [110, 420]], 0.5], [[[60, 610], [210, 560], [330, 660], [250, 770], [90, 740]], 0.45], [[[300, 180], [420, 210], [470, 300]], 0.4], [[[360, 760], [470, 730], [560, 780]], 0.4]]) { // folds of the protein
    q.strokeStyle = '#8a4a20';
    q.globalAlpha = a;
    q.lineWidth = 15;
    q.beginPath();
    blob(q, points, { close: false });
    q.stroke();
    q.strokeStyle = '#fff0bc';
    q.lineWidth = 5;
    q.beginPath();
    blob(q, points.map(([x, y]) => [x + 3, y + 10]), { close: false });
    q.stroke();
  }
  q.globalAlpha = 1;
  // the notch: the shape of one molecule and no other, open to the right
  const [px, py, k] = POCKET;
  const hollow = (grow) => (p) => {
    for (const [x, y, r] of RENTO.atoms) { p.moveTo(px + x * k + (r + grow) * k, py + y * k); p.arc(px + x * k, py + y * k, (r + grow) * k, 0, 7); }
    for (const [cx, cy, r] of [[-40, 0, 38], [30, -10, 36], [70, -2, 26], [31, 32, 17]]) { p.moveTo(px + cx * k + (r + grow) * k, py + cy * k); p.arc(px + cx * k, py + cy * k, (r + grow) * k, 0, 7); }
    p.rect(px + 60 * k, py - 26 * k - grow, 130 * k, 44 * k + 2 * grow);
  };
  form(q, hollow(11), '#6a3218');
  form(q, hollow(6), '#2a1430', fade(px + 150, py + 160, px - 60, py - 60, '#5a2c30', 0.7));
}, 1);
const TRIES = [[1, 0], [2, 1], [3, 2], [4, 3], [5, 4], [7, 5]].map(([seed]) => moleculeOf(seed));
const HOOP2 = [1236, 236, 212];
/** One attempt lasts from 0 to 1: drawn below the hoop, over to the notch, no fit, down. The last one stays. */
function attempt(c, t, mol, u, fits, k) {
  if (u <= 0) return;
  const drawn = lin(0, 0.34, u);
  const go = q4(lin(0.34, 0.6, u));
  const [px, py, size] = POCKET;
  const stop = fits ? 0 : 168;
  let [x, y] = [mix(HOOP2[0], px + stop, go), mix(HOOP2[1] + 230, py, go) - 70 * Math.sin(Math.PI * go)];
  let rot = mix(0.5 + 0.3 * k, fits ? 0 : 0.3 * Math.sin(k * 2.1), go);
  if (!fits && u > 0.58) {
    x += 10 * Math.sin((u - 0.58) * 90) * Math.exp(-(u - 0.58) * 16);
    const fall = lin(0.7, 1, u);
    y += 760 * fall * fall;
    x += 110 * fall;
    rot += 1.7 * fall;
  }
  const gold = fits ? s2(lin(0.58, 0.75, u)) : 0;
  if (gold > 0) halo(c, px, py, 560, P.g1, 0.8 * gold, { grain: 0.35 });
  molecule(c, mol, x, y, mix(1.5, size, go), { rot, drawn, gold, glow: fits ? 0.5 + 0.4 * gold : 0.4 * (1 - lin(0.8, 1, u)) });
}
/** tries = progress of each attempt, last = that of the one that fits · chemist 0..1 = light on the person with the empty pad · second 0..1 = the hoop is there */
export function pocket(c, t, { tries, last, chemist, second, still = 0 }) {
  ground(c, 'pocket room', (x, y) => 0.08 + 0.5 * near(x, y, 1236, 420, 560, 1.1, 1.5) + 0.22 * near(x, y, 420, 480, 520), [[0, '#040d20'], [0.35, '#0b2946'], [0.7, '#1f5f78'], [1, '#7cc4bc']]);
  c.drawImage(art('c pocket floor', W + 240, 240, (q) => form(q, box(0, 0, W + 240, 240), '#071a30', fade(1350, 0, 1350, 180, '#3c8290', 0.75), fade(2160, 0, 1700, 40, '#040c1c', 0.8))), -120, 930, W + 240, 240);
  // the chemist, big and dark at the right edge, the pad is white and empty
  personF(c, 1716, 1290, 1080, { t, look: KITTEL, arms: 'carry', loadW: 250, l: 1, r: 0.05, shade: 0.9, turn: -0.75, nod: -0.32, load: (q, x, y) => {
    const page = [[x - 128, y - 62], [x + 122, y - 78], [x + 134, y + 184], [x - 120, y + 200]];
    form(q, page.map(([px, py]) => [px + 10, py + 14]), 'rgba(3,10,24,.5)');
    body(q, page, mixHex('#a9b4c4', '#fffaf0', Math.round(chemist * 8) / 8), fade(x + 150, y + 218, x - 10, y + 48, '#7f8ab0', 0.6), rim(page, '#ffffff', 5, 0.8));
    for (let i = 0; i < 9; i++) form(q, circlePts(x - 108 + i * 27, y - 64 - i * 1.7, 5, 12), '#2a3a62');
  } });
  c.drawImage(block(), -140, 0, 960, 960);
  if (second > 0) hoop(c, ...HOOP2, { tilt: 0.24, part: 'back', t, lit: second });
  tries.forEach((u, k) => { if (u > 0 && u < 1) attempt(c, t, TRIES[k % TRIES.length], u, false, k); });
  if (last > 0) attempt(c, t, RENTO, last, true, 6);
  if (second > 0) hoop(c, ...HOOP2, { tilt: 0.24, part: 'front', t, lit: second, scan: 0.7 * (1 - still), scanDepth: 1.0 });
}

// ── the bridge and the road ──
const [LX, RX, DECK] = [420, 1486, 392];
export const PEAK = [1586, 232, 0.92]; // the molecule on the right summit
const ROAD = memo('c old road', () => spline([[300, 520], [150, 640], [330, 740], [620, 700], [760, 800], [560, 900], [700, 1010], [1010, 960], [1130, 850], [1000, 760], [1160, 652], [1420, 684], [1640, 636], [1560, 560], [1690, 450], [1610, 380]], 260));
/** piers 0..20.4 = the building, the last of the 18 stands at the end · road 0..1 = how much of the old road shines · cart 0..1 = the way of the waggon · labels [bridge, road, source] · blank, molecule 0..1 */
export function bridge(c, t, { piers, road, cart, labels, blank, mol, drift }) {
  ground(c, 'bridge sky', (x, y) => 0.12 + 0.7 * near(x, y, 1500, 330, 820, 0.62, 1.4), [[0, '#050f24'], [0.35, '#123254'], [0.7, '#3a7f94'], [1, '#d6e8c0']]);
  c.drawImage(art('c bridge far', W + 240, 700, (q) => {
    q.translate(120, -200);
    const far = [[-160, 520], [160, 440], [420, 520], [700, 430], [960, 500], [1250, 420], [1500, 480], [1800, 400], [2080, 500]];
    body(q, smooth([...far, [2080, 960, 1], [-160, 960, 1]]), '#1e4c6c', fade(0, 420, 0, 700, '#6fa9ac', 0.7), rim(open(far), '#bfe0c8', 5, 0.6, { open: true }));
  }), -120 - 6 * drift, 200, W + 240, 700);
  c.save();
  c.translate(-14 * drift, 0);
  c.drawImage(art('c bridge valley', W + 300, 1200, (q) => {
    q.translate(150, 60);
    const left = [[-160, 330], [70, 350], [230, 392], [420, 396], [470, 470], [560, 620], [720, 760], [840, 1160, 1], [-160, 1160, 1]];
    const right = [[2080, 250], [1840, 270], [1700, 300], [1486, 392], [1440, 480], [1330, 630], [1180, 760], [1080, 1160, 1], [2080, 1160, 1]];
    form(q, box(-160, 700, W + 320, 460), '#0c2a48', fade(1000, 640, 1000, 1000, '#3f8290', 0.6));
    body(q, smooth(left), '#123a5c', fade(560, 360, 100, 620, '#4f97a0', 0.75), fade(-100, 1160, 200, 640, '#061830', 0.85), rim(open(left.slice(0, 7)), '#d4ecc8', 7, 0.8, { open: true }));
    body(q, smooth(right), '#143e60', fade(1440, 340, 1840, 640, '#64acac', 0.7), fade(2060, 1160, 1700, 640, '#061830', 0.8), rim(open(right.slice(0, 7)), '#eaf6d0', 7, 0.8, { open: true }));
  }), -150, -60, W + 300, 1200);
  // the old road through the whole valley
  const dim = (width, colour, a, share = 1) => { c.strokeStyle = colour; c.globalAlpha = a; c.lineWidth = width; c.beginPath(); ROAD.slice(0, Math.max(2, Math.round(share * ROAD.length))).forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); };
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  dim(34, '#071c36', 0.8);
  dim(25, '#54789a', 0.9);
  if (road > 0) dim(25, '#c9b48a', 0.95, road);
  c.setLineDash([16, 18]);
  dim(2.6, '#eef4e0', 0.6);
  c.setLineDash([]);
  c.restore();
  if (cart > 0) faded(c, s2(clamp(cart * 60)), (q) => waggon(q, t, cart));
  span(c, piers);
  c.restore();
  if (blank > 0) sheetOnRock(c, s2(blank));
  if (mol > 0) molecule(c, RENTO, PEAK[0], PEAK[1] + 6 * Math.sin(t * 1.4), PEAK[2], { gold: 1, glow: 0.9, drawn: mol });
  const [first, second, source] = labels;
  if (first > 0) { type(c, '18', 880, 268 + 16 * (1 - q4(first)), { size: 178, align: 'center', color: P.g0, a: s2(first * 1.5) }); type(c, 'MONTHS', 880, 322 + 16 * (1 - q4(first)), { size: 38, font: 'sans', weight: 700, sp: 8, align: 'center', color: P.g1, a: s2(first * 1.5) }); }
  const low = 16 * (1 - q4(second));
  if (second > 0) {
    type(c, '2.5 to 4', 1500, 794 + low, { size: 112, align: 'center', color: P.cream, a: s2(second * 1.5) });
    type(c, 'YEARS', 1500, 838 + low, { size: 32, font: 'sans', weight: 700, sp: 8, align: 'center', color: P.cream, a: s2(second * 1.5) });
  }
  if (source > 0) small(c, 'THE COMPANY’S OWN COMPARISON', 1500, 868, { size: 26, align: 'center', a: s2(source) });
}
function span(c, piers) {
  const step = (RX - LX) / 19;
  const ground0 = (x) => { const u = (x - LX) / (RX - LX); return 420 + 330 * Math.sin(Math.PI * clamp(u)) ** 0.62; };
  for (let i = 1; i <= 18; i++) {
    const up = clamp((piers - i + 1) / 2.4);
    if (up <= 0) break;
    const x = LX + i * step;
    const foot = ground0(x) + 24;
    const top = mix(foot, DECK + 26, q4(up));
    form(c, [[x - 8, top], [x + 8, top], [x + 12, foot], [x - 12, foot]], P.g3, fade(x + 14, 0, x - 4, 0, '#fff0b4', 0.85), fade(0, foot, 0, foot - 150, '#6a3a30', 0.7));
  }
  const done = clamp((piers - 0.8) / 19.6);
  if (done <= 0.02) return;
  const end = mix(LX - 30, RX + 30, done);
  const count = Math.floor((end - LX) / step);
  for (let i = 0; i <= Math.min(18, count); i++) { // arches between the piers
    const [a, b] = [LX + i * step, Math.min(end, LX + (i + 1) * step)];
    if (b - a < 6) continue;
    form(c, (q) => { q.moveTo(a, DECK + 10); q.lineTo(b, DECK + 10); q.lineTo(b, DECK + 46); q.quadraticCurveTo((a + b) / 2, DECK + 6, a, DECK + 46); q.closePath(); }, P.g3, fade(0, DECK + 46, 0, DECK, '#8a4e24', 0.6));
  }
  const deck = box(LX - 30, DECK - 6, end - LX + 30, 22);
  body(c, deck, P.g2, fade(0, DECK - 10, 0, DECK + 8, '#fff6d0', 0.9));
  halo(c, end, DECK, 90, P.g0, 0.7 * (1 - s2(lin(0.92, 1, done))), { grain: 0.2 });
}
function waggon(c, t, share) {
  const at = clamp(share) * (ROAD.length - 2);
  const i = Math.floor(at);
  const [x, y] = [0, 1].map((k) => mix(ROAD[i][k], ROAD[i + 1][k], at - i));
  scaled(c, x, y - 12, 1, (q) => {
    form(q, (p) => p.ellipse(0, 14, 48, 8, 0, 0, 7), 'rgba(3,12,28,.6)');
    const cover = [[-34, -8], [-36, -40], [-18, -56], [16, -56], [32, -40], [30, -8]];
    body(q, smooth(cover), '#efe0ba', fade(-40, 0, 10, -30, '#7f86a8', 0.7), rim(smooth(cover), '#fffaf0', 4, 0.7));
    form(q, box(-38, -10, 74, 12), '#6a4030');
    for (const wx of [-24, 22]) { form(q, circlePts(wx, 5, 13, 24), '#3a2440'); form(q, circlePts(wx, 5, 8.5, 20), '#a8845c'); q.strokeStyle = '#3a2440'; q.lineWidth = 2.6; for (let k = 0; k < 3; k++) { const a = share * 90 + k * 1.047; q.beginPath(); q.moveTo(wx - 9 * Math.cos(a), 5 - 9 * Math.sin(a)); q.lineTo(wx + 9 * Math.cos(a), 5 + 9 * Math.sin(a)); q.stroke(); } }
  }, 0.03 * Math.sin(t * 7));
  halo(c, x, y - 30, 110, '#ffe0a0', 0.5, { grain: 0.3 });
}
/** The blank page on the left summit */
function sheetOnRock(c, a) {
  faded(c, a, (q) => {
    halo(q, 250, 250, 260, '#d8f0e0', 0.5);
    const page = [[150, 104], [336, 126], [322, 388], [136, 366]];
    form(q, page.map(([x, y]) => [x + 14, y + 14]), 'rgba(3,12,28,.45)');
    body(q, page, '#f1e8d0', fade(340, 80, 210, 240, '#ffffff', 0.9), fade(120, 350, 230, 230, '#a9b4c0', 0.6), rim(page, '#ffffff', 5, 0.8));
  });
}

// ── the tablet with its name ──
export const TAB = [960, 500, 372];
/** It lies close to the lens, leaning and cut off by the page: the point `from` of its drawing is at (x, y) */
const LIES = { from: [960, 475], x: 1300, y: 440, s: 1.68, rot: -0.15 };
export const tabletPoint = ([px, py]) => {
  const [dx, dy] = [(px - LIES.from[0]) * LIES.s, (py - LIES.from[1]) * LIES.s];
  return [LIES.x + dx * Math.cos(LIES.rot) - dy * Math.sin(LIES.rot), LIES.y + dx * Math.sin(LIES.rot) + dy * Math.cos(LIES.rot)];
};
/** turn 0..1 = the molecule turns and is the tablet · name 0..1 = the letters are pressed into its rim */
export function namedTablet(c, t, { turn, name }) {
  ground(c, 'tablet room', (x, y) => 0.08 + 0.62 * near(x, y, 960, 470, 700, 0.8, 1.5), [[0, '#040d20'], [0.35, '#0b2c48'], [0.7, '#22687c'], [1, '#a9dcc8']]);
  c.drawImage(art('c tablet table', W + 240, 460, (q) => form(q, (p) => p.ellipse(1080, 420, 1300, 380, 0, 0, 7), '#08233c', fade(1080, 40, 1080, 300, '#5fa8a8', 0.75))), -120, 640, W + 240, 460);
  scaled(c, LIES.x, LIES.y, LIES.s, (q) => { q.translate(-LIES.from[0], -LIES.from[1]); bigTablet(q, { turn, name }); }, LIES.rot);
  you(c, 330, 968, 300, { t, age: 60, yaw: 1.25, stoop: 0.22, nod: 0.7, l: 0.3, r: 1, top: 0.9 }); // so one sees how large the thing is for you
}
function bigTablet(c, { turn, name }) {
  const [x, y, r] = TAB;
  c.drawImage(art('c tablet shadow', 1300, 360, (q) => { for (let i = 0; i < 5; i++) form(q, (p) => p.ellipse(650, 180, 500 - i * 24, 120 - i * 10, 0, 0, 7), 'rgba(2,10,24,.2)'); }), x - 560, y + 150, 1300, 360);
  const shown = s2(turn);
  const tilt = mix(0.34, 0.74, shown);
  if (shown > 0) {
    halo(c, x, y, 760, P.g0, 0.35 * shown, { grain: 0.35 });
    faded(c, s2(turn * 3), (q) => tablet(q, x, y + 60, r, { tilt, notch: 1, turn: 0, lit: 1, light: [-0.6, -0.8], shade: '#7d86a0' }));
  }
  if (name > 0) {
    const wall = r * 0.34 * Math.sqrt(1 - tilt * tilt);
    const text = 'rentosertib';
    const size = 122;
    const rr = r * 0.62;
    const wide = [...text].map((letter) => widthOf(c, letter, { size }) + 7);
    const whole = wide.reduce((sum, one) => sum + one, 0);
    [...text].forEach((letter, i) => {
      const along = wide.slice(0, i).reduce((sum, one) => sum + one, 0) + wide[i] / 2 - whole / 2;
      const a = Math.PI / 2 - along / (rr * 0.94);
      const at = s2(clamp(name * 2.2 - i * 0.11));
      if (at <= 0) return;
      const [lx, ly] = [x + Math.cos(a) * rr, y + 60 - wall + Math.sin(a) * rr * tilt];
      c.save();
      c.translate(lx, ly);
      c.rotate(Math.atan2(-Math.cos(a) * tilt, Math.sin(a)));
      c.scale(1, 0.92);
      type(c, letter, 1.5, 4, { size, align: 'center', color: '#fffdf2', a: at });
      type(c, letter, 0, 0, { size, align: 'center', color: '#4a4a78', a: at });
      c.restore();
    });
  }
}
/** The two halves of the tablet's face, above and below its groove, 160 points each */
export const halves = () => {
  const [x, y, r] = TAB;
  const wall = r * 0.34 * Math.sqrt(1 - 0.74 ** 2);
  return [-1, 1].map((side) => Array.from({ length: 160 }, (_, i) => { const a = (i / 160) * 2 * Math.PI; const up = Math.sin(a) * side > 0 ? Math.sin(a) : side * 0.03; return tabletPoint([x + Math.cos(a) * r, y + 60 - wall + up * r * 0.74]); }));
};
