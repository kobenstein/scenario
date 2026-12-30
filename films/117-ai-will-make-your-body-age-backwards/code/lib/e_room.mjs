// 5.32: one room, two pages wide, a stove in its middle. On its left somebody lays a blanket on your shoulders, on its right you lay it over a sleeping child.
import { art, circlePts, dress, form, halo, H, limb, memo, mix, mixHex, P, personS, plate, scaled, W } from '../../../../bausatz/index.mjs';
import { blanket, clothBetween, faded, lineOf, near, smooth } from './e_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';

export const WIDE = 1620; // how far the camera goes to the right
const STOVE = [1790, 884];
const FLOOR = 872;
const HELPER = dress('indigo', 'brown', { hair: '#171233' });
const CHILD = dress(['#2f6f8f', '#bfe4dc', '#143a5c'], 'light', { hair: '#7a4a30', jaw: 1.05 });

const wall = () => memo('e room wall', () => plate(W + WIDE + 240, 1010, (x, y) => 0.06 + 0.94 * near(x - 120, y - 120, STOVE[0], 610, 1250, 0.7, 1.05), [[0, '#3a2154'], [0.25, '#7a3f5e'], [0.5, '#c9734e'], [0.78, '#f2ab62'], [1, '#ffdf9c']], { grain: 0.34, seed: 31 }));
const floor = () => memo('e room floor', () => plate(W + WIDE + 240, 340, (x, y) => (0.12 + 0.88 * near(x - 120, y, STOVE[0], 40, 1050, 0.5, 1)) * (y % 58 < 3 ? 0.6 : 1), [[0, '#241645'], [0.35, '#6b3450'], [0.7, '#c97746'], [1, '#ffd286']], { grain: 0.36, seed: 32 }));
/** Everything that stands still: panelling, pictures, window, rug */
const furnish = () => art('e room things', W + WIDE + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.drawImage(wall(), -120, -120);
  c.drawImage(floor(), -120, FLOOR);
  const right = W + WIDE + 120;
  form(c, [[-120, 640], [right, 640], [right, 656], [-120, 656]], '#6a3450', fade(STOVE[0], 0, 400, 0, '#ffd08a', 0.8), fade(STOVE[0], 0, 3100, 0, '#ffd08a', 0.8));
  for (let x = -60; x < right; x += 150) form(c, [[x, 656], [x + 5, 656], [x + 5, FLOOR], [x, FLOOR]], '#5a2c50');
  form(c, [[-120, FLOOR - 22], [right, FLOOR - 22], [right, FLOOR], [-120, FLOOR]], '#4a2550', fade(STOVE[0], 0, 700, 0, '#f0a860', 0.8), fade(STOVE[0], 0, 2900, 0, '#f0a860', 0.8));
  // the window on the left with the evening outside, pictures on the right
  const pane = (q) => q.roundRect(1010, 150, 330, 400, 14);
  body(c, (q) => q.roundRect(986, 126, 378, 448, 20), '#5a2c4c', rim((q) => q.roundRect(986, 126, 378, 448, 20), '#ffc27a', 12, 0.8, { fall: 1 }));
  body(c, pane, '#4a4a98', fade(1100, 550, 1100, 200, '#c98aa8', 0.8));
  form(c, circlePts(1250, 260, 26, 40), '#fff0c8');
  lineOf(c, [[1175, 150], [1175, 550]], [[12, '#5a2c4c']]);
  lineOf(c, [[1010, 350], [1340, 350]], [[12, '#5a2c4c']]);
  for (const [x, y, w, h, i] of [[2210, 190, 190, 240, 0], [2440, 130, 260, 190, 1], [2450, 360, 170, 170, 2], [230, 170, 220, 280, 3], [3260, 180, 210, 270, 4]]) {
    form(c, [[x + 8, y + 12], [x + w + 8, y + 12], [x + w + 8, y + h + 12], [x + 8, y + h + 12]], 'rgba(40,14,50,.35)');
    body(c, (q) => q.rect(x, y, w, h), '#8a4a3c', rim((q) => q.rect(x, y, w, h), '#ffcf8a', 10, 0.8, { fall: 1 }));
    body(c, (q) => q.rect(x + 16, y + 16, w - 32, h - 32), ['#e8b98a', '#6a5aa0', '#c97a5c', '#4d3f86', '#d99a6c'][i], fade(x, y + h, x + w, y, '#ffe2ae', 0.7));
    form(c, smooth([[x + 16, y + h - 16, 1], [x + 16, y + h * 0.66], [x + w * 0.42, y + h * 0.5], [x + w - 16, y + h * 0.72], [x + w - 16, y + h - 16, 1]]), ['#7a4a80', '#3a2f6e', '#5a2f5c', '#8a5a90', '#6a4080'][i]);
  }
  form(c, (q) => q.ellipse(STOVE[0], 1000, 1180, 96, 0, 0, 7), '#8f4058', fade(STOVE[0], 900, STOVE[0], 1080, '#ffb868', 0.7));
  form(c, (q) => q.ellipse(STOVE[0], 1000, 1090, 78, 0, 0, 7), null, (q) => { q.strokeStyle = '#ffd9a0'; q.lineWidth = 7; q.globalAlpha *= 0.7; q.stroke(); });
}, 1);
/** The stove: tall, tiled, with a round-topped glass door and the fire behind it */
function stove(c, t) {
  const [x, y] = STOVE;
  const trunk = (q) => q.roundRect(x - 190, y - 560, 380, 540, 26);
  form(c, [[x - 52, -140], [x + 52, -140], [x + 52, y - 540], [x - 52, y - 540]], '#4a2850', fade(x + 60, 0, x - 20, 0, '#ffb468', 0.6));
  form(c, (q) => q.roundRect(x - 214, y - 590, 428, 52, 14), '#7a3c52', fade(x, y - 540, x, y - 592, '#ffc27a', 0.8));
  body(c, trunk, '#8a4658', fade(x, y - 260, x - 220, y - 520, '#e08a5a', 0.7), fade(x, y - 40, x, y - 160, '#3a1a48', 0.6), rim(trunk, '#ffcf8a', 9, 0.6, { fall: 1 }));
  for (const px of [-150, -100, -50, 0, 50, 100, 150]) if (px !== 0) form(c, [[x + px - 2, y - 536], [x + px + 2, y - 536], [x + px + 2, y - 430], [x + px - 2, y - 430]], '#5a2a4c');
  form(c, (q) => q.roundRect(x - 214, y - 36, 428, 40, 10), '#4a2550', fade(x, y - 40, x, y, '#e8985a', 0.8));
  const door = (q) => { q.moveTo(x - 128, y - 80); q.lineTo(x - 128, y - 290); q.arc(x, y - 290, 128, Math.PI, 0); q.lineTo(x + 128, y - 80); q.closePath(); };
  body(c, door, '#ff9a3c', fade(x, y - 80, x, y - 330, '#fff3c0', 0.95), fade(x, y - 420, x, y - 300, '#a8443c', 0.7));
  c.save();
  c.beginPath();
  door(c);
  c.clip();
  for (let i = 0; i < 6; i++) {
    const [fx, tall] = [x - 100 + i * 40, 120 + 46 * Math.sin(t * (3.1 + i * 0.4) + i * 2) + (i % 2) * 44];
    form(c, smooth([[fx - 40, y - 70, 1], [fx - 30, y - 70 - tall * 0.5], [fx + 8 * Math.sin(t * 5 + i), y - 70 - tall, 1], [fx + 32, y - 70 - tall * 0.45], [fx + 42, y - 70, 1]]), i % 2 ? '#ffd76a' : '#ffb03c', fade(fx, y - 70, fx, y - 70 - tall, '#fffbe0', 0.8));
  }
  for (const lx of [-70, 30]) form(c, (q) => q.roundRect(x + lx - 60, y - 112, 150, 34, 17), '#5a2430', fade(0, y - 116, 0, y - 90, '#ffc060', 0.9));
  c.restore();
  body(c, door, null, rim(door, '#4a2040', 13, 0.95, { fall: 1 }));
  form(c, (q) => q.roundRect(x - 150, y - 220, 26, 62, 8), P.g3, fade(x - 126, 0, x - 148, 0, P.g0, 0.8));
}
/** An armchair from the side, facing right, (x, y) = the ground under its seat, 1000 units = p px = the height of a person who sits in it. part 'back' lies behind the sitter, 'front' before them */
export function armchair(ctx, x, y, p, part, { flip = false, tone = '#6a4a96', lit = '#ffbf74' } = {}) {
  scaled(ctx, x, y, p / 1000, (c) => {
    if (part === 'back') {
      for (const px of [-190, 120]) form(c, [[px - 18, -60], [px + 18, -60], [px + 10, 0], [px - 10, 0]], '#3a1c40');
      body(c, smooth([[-250, -40, 1], [-290, -420], [-330, -760], [-250, -840], [-140, -800], [-120, -560], [-60, -260], [150, -240, 1], [150, -40, 1]]), tone, fade(-60, -500, -330, -500, lit, 0.55), fade(-330, 0, -120, -300, '#2c1650', 0.7));
      body(c, (q) => q.roundRect(-120, -290, 290, 90, 40), mixHex(tone, '#ffffff', 0.12), fade(170, -290, 0, -200, lit, 0.85));
    } else {
      const side = smooth([[-240, -40, 1], [-240, -270], [-190, -336], [40, -346], [130, -340], [166, -300], [148, -250], [140, -40, 1]]);
      body(c, side, tone, fade(180, -340, -90, -160, lit, 0.8), fade(-240, 0, 60, -220, '#2c1650', 0.75), rim(side, lit, 12, 0.6, { fall: 1 }));
      body(c, circlePts(112, -290, 44, 40), mixHex(tone, '#ffffff', 0.1), fade(160, -330, 90, -270, '#ffe0a0', 0.85), rim(circlePts(112, -290, 44, 40), '#3a1c50', 9, 0.7, { fall: 1 }));
    }
  }, 0, flip);
}
// ── the blanket, in units of the seated person (1000 = their height), forward = +x ──
const OPEN = [[[-440, -770], [-320, -800], [-180, -776], [-60, -640]], [[-450, -640], [-310, -668], [-150, -640], [-6, -560]], [[-440, -490], [-290, -520], [-120, -500], [40, -470]], [[-410, -350], [-260, -384], [-80, -370], [84, -370]]]; // held open behind the shoulders, the face stays free
const WORN = [[[-150, -650], [-60, -668], [36, -640], [70, -596]], [[-186, -520], [-60, -540], [70, -520], [130, -470]], [[-180, -380], [-40, -400], [120, -390], [230, -350]], [[-150, -256], [20, -286], [180, -290], [330, -250]]];
const HELD = [[[-230, -690], [-70, -750], [90, -770], [250, -750]], [[-220, -550], [-60, -590], [100, -600], [270, -590]], [[-200, -420], [-50, -440], [110, -450], [280, -450]], [[-160, -290], [-30, -310], [120, -320], [280, -320]]];
const OVERCHILD = [[[-150, -500], [-70, -540], [10, -545], [70, -505]], [[-190, -430], [-60, -460], [60, -450], [150, -390]], [[-200, -340], [-50, -370], [100, -365], [230, -290]], [[-190, -230], [-20, -270], [150, -270], [290, -120]]];
const placed = (rows, x, y, p, flip) => { const out = rows.map((row) => row.map(([a, b]) => [x + (flip ? -1 : 1) * a * (p / 1000), y + b * (p / 1000)])); return flip ? out.map((row) => row.toReversed()) : out; };
const CHAIR1 = { x: 720, y: 950, p: 790 };
const CHAIR2 = { x: 2930, y: 950, p: 790 };
export const PILLOW = [CHAIR2.x + 92, 512, 104]; // middle and half width of the cushion behind the head of the child
export const openBlanket = () => placed(OPEN, CHAIR1.x, CHAIR1.y, CHAIR1.p);

/** pan = px the camera has gone · drape 0..1 = the blanket comes down on your shoulders · tuck 0..1 = you lay it over the child · cloth 0..1 = the first blanket is there */
export function stoveRoom(ctx, t, { pan, drape, tuck, cloth = 1, nod = 0 }) {
  ctx.save();
  ctx.translate(-pan, 0);
  ctx.drawImage(furnish(), -120, -120);
  const flicker = 0.92 + 0.05 * Math.sin(t * 7.1) + 0.03 * Math.sin(t * 13.7);
  halo(ctx, STOVE[0], 640, 1000, '#ffb45c', 0.5 * flicker, { grain: 0.4 });
  stove(ctx, t);
  if (pan < 1300) {
    const { x, y, p } = CHAIR1;
    const lean = 0.12 + 0.12 * Math.sin(Math.PI * drape);
    personS(ctx, x - 372, y - 10, 830, { t, look: HELPER, hair: 'bun', arms: 'open', act: mix(0.95, 0.42, drape), bow: lean, nod: -0.25, l: 0.05, r: 0.9, shade: 0.75, front: 0.5 });
    armchair(ctx, x, y, p, 'back');
    you(ctx, x - 30, y, p, { t, age: 70, yaw: 1, sit: 1, nod: -0.05 + 0.2 * nod, look: -0.2 * nod, arms: 'knee', l: 0.1, r: 1, top: 0.6, shade: 0.6 });
    faded(ctx, cloth, (c) => blanket(c, clothBetween(placed(OPEN, x, y, p), placed(WORN, x - 30, y, p), drape), { light: [1, -0.1] }));
    const [cx, cy] = [mix(x - 250, x - 170, drape), mix(y - 640, y - 500, drape)]; // the hand at the corner of the blanket
    const sleeve = limb([[x - 372, y - 590], [mix(x - 330, x - 300, drape), y - 520], [cx, cy]], [40, 32, 22], 24);
    body(ctx, sleeve, '#2a2f7c', fade(cx, cy - 60, x - 380, cy + 40, '#e8a070', 0.6), rim(sleeve, '#141340', 9, 0.6));
    form(ctx, circlePts(cx + 10, cy + 2, 21, 24), '#8a5238', fade(cx + 34, cy - 20, cx, cy + 10, '#ffc080', 0.8));
    armchair(ctx, x, y, p, 'front');
  }
  if (pan > 200) {
    const { x, y, p } = CHAIR2;
    armchair(ctx, x, y, p, 'back', { flip: true, tone: '#3f6a8f' });
    const [px, py, pw] = PILLOW;
    const cushion = smooth([[px - pw, py - 70], [px - 30, py - 84], [px + pw * 0.8, py - 76], [px + pw * 0.9, py + 70], [px, py + 92], [px - pw * 0.9, py + 84]]);
    body(ctx, cushion, '#e8c9a4', fade(px - pw, py - 60, px + 40, py + 40, '#fff6dc', 0.9), rim(cushion, '#a8687a', 14, 0.5));
    const breath = 3 * Math.sin(t * 1.5);
    personS(ctx, x + 26, y - 92, 520, { t, look: CHILD, hair: 'short', sit: 1, flip: true, lean: 0.55, nod: -0.55, turn: 0.8, arms: 'down', l: 0.05, r: 0.95, shade: 0.6 });
    const sheet = clothBetween(placed(HELD, x, y, p, true), placed(OVERCHILD, x, y + breath * 0.4, p, true), tuck);
    blanket(ctx, sheet, { light: [-1, -0.1] });
    armchair(ctx, x, y, p, 'front', { flip: true, tone: '#3f6a8f' });
    const hand = (side) => { const [hx, hy] = [sheet[0][0][0] + 30, sheet[0][0][1]]; return [(hx - (x - 470)) / 0.74, side * 60, (y - hy) / 0.74]; };
    you(ctx, x - 470, y + 6, 740, { t, age: 70, yaw: 1, stoop: 0.3 + 0.24 * tuck, nod: -0.3, lean: 40 * tuck, arms: { l: hand(1), r: hand(-1) }, l: 1, r: 0.15, top: 0.5, shade: 0.6 });
  }
  // something dark close to the lens: a table with a pot of tea
  const lens = -0.35 * pan;
  form(ctx, (c) => c.ellipse(1500 + lens, 1110, 330, 92, 0, 0, 7), '#4a2348', fade(1700 + lens, 1010, 1400 + lens, 1130, '#f0a45c', 0.7));
  body(ctx, smooth([[1420 + lens, 1020], [1392 + lens, 940], [1430 + lens, 890], [1500 + lens, 878], [1570 + lens, 890], [1604 + lens, 944], [1574 + lens, 1022]]), '#5a4a94', fade(1620 + lens, 880, 1470 + lens, 1000, '#ffc47c', 0.8));
  lineOf(ctx, [[1600 + lens, 960], [1650 + lens, 930], [1672 + lens, 890]], [[22, '#5a4a94'], [8, '#ffc47c', 0.6]], { curved: true });
  lineOf(ctx, [[1420 + lens, 906], [1346 + lens, 896], [1330 + lens, 960], [1412 + lens, 990]], [[20, '#4a3a80'], [6, '#c98a8c', 0.7]], { curved: true }); // handle, lid and knob, so that it is a teapot
  body(ctx, (c) => { c.moveTo(1430 + lens, 888); c.quadraticCurveTo(1500 + lens, 838, 1572 + lens, 888); c.quadraticCurveTo(1500 + lens, 904, 1430 + lens, 888); c.closePath(); }, '#6a58a8', fade(1590 + lens, 850, 1470 + lens, 890, '#ffd08c', 0.85));
  form(ctx, (c) => c.arc(1500 + lens, 850, 15, 0, 7), '#d99a4a', fade(1512 + lens, 840, 1494 + lens, 858, '#ffe6b0', 0.8));
  faded(ctx, 0.4, (c) => lineOf(c, Array.from({ length: 9 }, (_, i) => [1676 + lens + 12 * Math.sin(i * 0.9 - t * 2) * (i / 8), 876 - i * 26]), [[9, '#ffe6c0', 0.5]], { curved: true }));
  ctx.restore();
}
