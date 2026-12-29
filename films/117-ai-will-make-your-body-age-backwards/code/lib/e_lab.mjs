// 6.04 to 6.06: the endless wall of laboratory books, and a stall that sells something before it works.
import { art, clamp, form, halo, H, limb, mix, personS, plate, prng, scaled, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { dog, MATT } from './e_dog.mjs';
import { blendOf, faded, lamplight, near, plaque } from './e_kit.mjs';
import { body, fade, rim } from './signs.mjs';

const TILE = 1440; // the wall repeats after this many px
const SHELF = 232;
const SHELVES = [-16, 216, 448, 680, 912]; // lower edges of the rows
const SPINES = ['#6d5a9c', '#8f6fa6', '#4f5a94', '#c79a9a', '#e3c3a4', '#5a4684', '#a9a6c4'];
/** One stretch of the wall with its books */
const shelfTile = () => art('e lab shelves', TILE, 1160, (c) => {
  c.translate(0, 120);
  c.drawImage(plate(TILE, 1160, (x, y) => 0.4 + 0.12 * Math.sin((x / TILE) * 2 * Math.PI), [[0, '#2f2a62'], [1, '#5a4a8c']], { grain: 0.3, seed: 141 }), 0, -120);
  const random = prng(17);
  for (const low of SHELVES) {
    let x = 0;
    while (x < TILE - 8) {
      const w = Math.min(26 + random() * 34, TILE - x);
      const h = 150 + random() * 52;
      const tone = SPINES[Math.floor(random() * SPINES.length)];
      const book = [[x + 1, low], [x + 1, low - h], [x + w - 1, low - h], [x + w - 1, low]];
      body(c, book, tone, fade(x + w, low - h, x, low - h * 0.4, '#ffe6cc', 0.55), fade(x, 0, x + w * 0.5, 0, '#2a2258', 0.45));
      if (w > 34) { form(c, [[x + 7, low - h * 0.8], [x + w - 7, low - h * 0.8], [x + w - 7, low - h * 0.6], [x + 7, low - h * 0.6]], '#fbead0'); form(c, [[x + 1, low - 26], [x + w - 1, low - 26], [x + w - 1, low - 20], [x + 1, low - 20]], '#f0c27a'); }
      x += w;
    }
    form(c, [[0, low], [TILE, low], [TILE, low + 24], [0, low + 24]], '#a07898', fade(0, low, 0, low + 26, '#ffe0c4', 0.75));
  }
}, 1);
/** Where the tilted book stands on the wall: place along it, lower edge of its row */
export const TILTED = { x: 2150, low: 680 };
/**
 * The wall. go = px the camera has gone · walk = px he has gone, on the wall · amp 0..1 of his walk · strip = page x of the streak of light, or null · name 0..1 · right 0..1 = the tilted book is straight again · reach 0..1 = his hand is at it
 */
export function labWall(ctx, t, { go, walk, amp, strip = null, name = 0, right = 0, reach = 0 }) {
  const shift = ((go % TILE) + TILE) % TILE;
  for (let x = -shift - TILE; x < W + 140; x += TILE) if (x > -TILE - 140) ctx.drawImage(shelfTile(), x, -120);
  // light of the lamps above, it moves with us, and the streak that came in through the door
  form(ctx, [[-120, -120], [W + 120, -120], [W + 120, 1200], [-120, 1200]], null, fade(960, -120, 960, 760, '#ffdcb8', 0.42), fade(960, 1200, 960, 820, '#1f1a4c', 0.5));
  if (strip !== null) { form(ctx, [[strip - 210, -120], [strip + 170, -120], [strip + 60, 1200], [strip - 320, 1200]], null, (c) => { c.globalCompositeOperation = 'screen'; c.globalAlpha *= 0.55; fade(strip - 260, 0, strip - 20, 0, '#fff0d0', 0.9)(c); }); halo(ctx, strip - 60, 420, 560, '#ffe6bc', 0.6, { flat: 1.4, grain: 0.3 }); }
  lamplight(ctx, 'lab', 1180, 470, 980, { flat: 0.75, power: 1.5, floor: 0.08 });
  // the tilted book
  const bx = TILTED.x - go;
  if (bx > -200 && bx < W + 200) {
    form(ctx, [[bx - 40, TILTED.low], [bx - 40, TILTED.low - 208], [bx + 74, TILTED.low - 208], [bx + 74, TILTED.low]], '#211c4e');
    ctx.save();
    ctx.translate(bx + 52 - 40 * right, TILTED.low);
    ctx.rotate(-0.3 * (1 - right));
    const book = [[-32, 0], [-32, -192], [32, -192], [32, 0]];
    body(ctx, book, '#e2a63f', fade(34, -192, -30, -60, '#fff3c4', 0.8), rim(book, '#8a5418', 6, 0.6, { fall: 1 }));
    form(ctx, [[-20, -156], [20, -156], [20, -112], [-20, -112]], '#fff3dc');
    ctx.restore();
  }
  form(ctx, [[-120, 958], [W + 120, 958], [W + 120, 1200], [-120, 1200]], '#5a4684', fade(1200, 958, 800, 1140, '#e3b4a8', 0.7));
  const x = walk - go;
  const tall = 800;
  dog(ctx, x - 340, 1016, 330, { t, ph: (walk / (STRIDE * tall)) * 1.9, amp, nod: 0.05 - 0.2 * reach, wag: 0.4 + 0.5 * reach, side: 1 });
  const pose = { t, look: MATT, hair: 'short', ph: walk / (STRIDE * tall), amp, nod: 0.1 * reach, l: 0.2, r: 1, shade: 0.6 };
  blendOf(ctx, clamp(reach * 4), (c) => personS(c, x, 1010, tall, { ...pose, arms: 'down' }), (c) => {
    personS(c, x, 1010, tall, { ...pose, arms: 'none' }); // his arm goes up to the book
    const [sx, sy] = [x + 6, 1010 - tall * 0.755];
    const goal = [bx + 34 - 40 * right - 40 * (1 - right), TILTED.low - 150];
    const [hx, hy] = [mix(sx + 50, goal[0], reach), mix(1010 - tall * 0.42, goal[1], reach)];
    const arm = limb([[sx, sy], [mix(sx, hx, 0.5) + 6, mix(sy, hy, 0.5) + 58], [hx - 20, hy + 6]], [50, 42, 30], 26);
    body(c, arm, '#6d3a78', fade(hx + 30, sy, sx - 40, sy + 160, '#ffc9a0', 0.6), rim(arm, '#341a4c', 10, 0.6));
    form(c, (q) => q.ellipse(hx + 6, hy, 30, 24, -0.3, 0, 7), '#d49a7c', fade(hx + 34, hy - 20, hx - 10, hy + 10, '#ffe0c0', 0.8));
  });
  if (name > 0) plaque(ctx, 1408, 332, 'MATT KAEBERLEIN', null, { size: 54, come: name });
}

// ── 6.06 ──
export const STALL = { x: 960, y: 250, w: 1400, low: 800 };
export const LEFTBOX = [1500, 936, 250]; // the box that stays outside: middle of its foot, width
/** One of the boxes, all alike: (x, y) = middle of its lower edge, w = px, open 0..1 = its lid falls back, it is empty */
export function promiseBox(c, x, y, w, { open = 0 } = {}) {
  scaled(c, x, y, w / 100, (q) => {
    const face = [[-50, -72], [50, -72], [50, 0], [-50, 0]];
    const side = [[50, -72], [66, -84], [66, -12], [50, 0]];
    const top = [[-50, -72], [-34, -84], [66, -84], [50, -72]];
    if (open > 0) form(q, top, '#241a4c', fade(0, -84, 0, -72, '#5a3f7c', 0.7));
    body(q, face, '#e9a83c', fade(50, -72, -40, -10, '#fff0b4', 0.75), rim(face, '#8a5418', 4, 0.5, { fall: 1 }));
    form(q, side, '#a8641e', fade(66, -84, 50, -10, '#ffd27a', 0.5));
    form(q, [[-50, -72], [mix(-34, -46, open), mix(-84, -128, open)], [mix(66, 54, open), mix(-84, -128, open)], [50, -72]], '#ffdf8a', fade(50, -90, -40, -72, '#e09a34', 0.4));
    form(q, (p) => p.arc(-22, -36, 17, 0, 7), '#fff6dc');
    for (const [px, s] of [[-29, 1], [-17, 1]]) form(q, [[px - 5 * s, -36], [px + 6, -44], [px + 6, -28]], '#c97a1c'); // the rewind sign
    for (const [ly, lw] of [[-50, 38], [-38, 30], [-26, 34]]) form(q, [[4, ly], [4 + lw, ly], [4 + lw, ly + 5], [4, ly + 5]], '#8a4a1c');
  });
}
const market = () => art('e market', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.15 + 0.85 * near(x - 120, y - 120, 1500, 260, 1250, 0.8, 1.1), [[0, '#25205c'], [0.35, '#54418a'], [0.7, '#a86a88'], [1, '#f2b084']], { grain: 0.3, seed: 145 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, 900], [W + 120, 900], [W + 120, 1200], [-120, 1200]], '#3a2d6c', fade(1500, 900, 1000, 1140, '#d98f84', 0.75));
}, 1);
const SIGNTEXT = 'REVERSE YOUR AGE';
/** down 0..1 = the shutter · open 0..1 = the box outside falls open · pull = he pulls at the shutter · walkIn = px he still has to go */
export function stall(ctx, t, { down, open, boxes = 1 }) {
  ctx.drawImage(market(), -120, -120);
  const { x, y, w, low } = STALL;
  const [left, right] = [x - w / 2, x + w / 2];
  form(ctx, [[left, y], [right, y], [right, low], [left, low]], '#33285e', fade(x, y, x, low, '#7a5a8c', 0.5));
  if (down < 1) for (let row = 0; row < 3; row++) {
    const shelf = y + 180 + row * 184;
    form(ctx, [[left, shelf], [right, shelf], [right, shelf + 14], [left, shelf + 14]], '#b08a9c', fade(x, shelf, x, shelf + 14, '#ffe0c4', 0.7));
    for (let i = 0; i < 7; i++) faded(ctx, boxes, (c) => promiseBox(c, left + 110 + i * 195, shelf, 150));
  }
  const edge = mix(y, low, down); // the shutter comes down slat by slat
  if (down > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, y, w, edge - y);
    ctx.clip();
    for (let i = 0; i < 16; i++) { const sy = edge - (i + 1) * 40; form(ctx, [[left, sy], [right, sy], [right, sy + 40], [left, sy + 40]], '#8a86b4', fade(0, sy, 0, sy + 24, '#e6dfe6', 0.75), fade(0, sy + 40, 0, sy + 30, '#4a4a7c', 0.8)); }
    ctx.restore();
    form(ctx, [[left, edge - 16], [right, edge - 16], [right, edge + 8], [left, edge + 8]], '#5a5688', fade(0, edge - 16, 0, edge + 8, '#c9c4d8', 0.6));
  }
  for (const px of [left - 30, right]) body(ctx, [[px, y - 30], [px + 30, y - 30], [px + 30, 912], [px, 912]], '#7a5a8c', fade(px + 30, 0, px, 0, '#ffd9b4', 0.7));
  body(ctx, [[left - 60, low], [right + 60, low], [right + 60, low + 42], [left - 60, low + 42]], '#a87a8c', fade(x, low, x, low + 42, '#ffe0c4', 0.85));
  form(ctx, [[left - 30, low + 42], [right + 30, low + 42], [right + 30, 912], [left - 30, 912]], '#5a4684', fade(right, low, x, 912, '#c78f9c', 0.5));
  // awning and the sign
  for (let i = 0; i < 14; i++) { const [a, b] = [left - 70 + (i * (w + 140)) / 14, left - 70 + ((i + 1) * (w + 140)) / 14]; form(ctx, (c) => { c.moveTo(a, y - 20); c.lineTo(b, y - 20); c.lineTo(b, y + 34); c.quadraticCurveTo((a + b) / 2, y + 74, a, y + 34); c.closePath(); }, i % 2 ? '#6d3a78' : '#f3dcc4', fade((a + b) / 2, y - 20, (a + b) / 2, y + 60, i % 2 ? '#a86a9c' : '#c99aa8', 0.5)); }
  const sign = (c) => c.roundRect(x - 560, 58, 1120, 150, 16);
  form(ctx, (c) => c.roundRect(x - 552, 72, 1120, 150, 16), 'rgba(40,20,70,.35)');
  body(ctx, sign, '#6d3a78', fade(x + 500, 58, x - 200, 200, '#c97a94', 0.6), rim(sign, '#f7d29a', 8, 0.9, { fall: 1 }));
  type(ctx, SIGNTEXT, x, 160, { size: 78, font: 'sans', weight: 800, sp: 10, align: 'center', color: '#fff3d8' });
  // he stands at the side and pulls the shutter down, the dog waits
  const [bx, by] = [430, 1010];
  const grip = [bx + 176, clamp(edge - 4, y + 40, low)];
  personS(ctx, bx, by, 800, { t, look: MATT, hair: 'short', arms: 'none', bow: 0.05 + 0.24 * down, nod: 0.3 - 0.5 * down, l: 0.2, r: 1, shade: 0.6 });
  const lean = (0.05 + 0.24 * down) * 300;
  const [sx, sy] = [bx + lean, by - 800 * 0.755 + 40 * down];
  const arm = limb([[sx, sy], [mix(sx, grip[0], 0.55) + 14, mix(sy, grip[1], 0.5) + 30], [grip[0] - 10, grip[1] + 8]], [50, 40, 28], 26);
  body(ctx, arm, '#6d3a78', fade(grip[0] + 20, sy - 60, sx - 30, sy + 120, '#ffc9a0', 0.6), rim(arm, '#341a4c', 10, 0.6));
  form(ctx, (c) => c.ellipse(grip[0], grip[1], 28, 24, 0, 0, 7), '#d49a7c', fade(grip[0] + 24, grip[1] - 20, grip[0] - 10, grip[1] + 8, '#ffe0c0', 0.8));
  dog(ctx, 130, 1016, 310, { t, sit: 1, nod: 0.2, wag: 0.5, side: 1 });
  form(ctx, (c) => c.ellipse(LEFTBOX[0] + 20, LEFTBOX[1] + 4, 180, 18, 0, 0, 7), 'rgba(40,20,70,.4)');
  promiseBox(ctx, ...LEFTBOX, { open });
}
