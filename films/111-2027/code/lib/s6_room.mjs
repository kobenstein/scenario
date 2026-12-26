// Your bedroom from the ceiling, for a camera that rises: the picture of lib/bed.mjs ends at the edge of the frame, here the floor, the rug and the foot of the bed go on. (S.35 to S.38)
// All in px of that picture: the lamp stands at POOL, the head of the bed is at the top.
import { art, blob, canvas, form, H, limb, mixHex, orb, plate, prng, rgba, sh, W } from '../../../../bausatz/index.mjs';
import { darkLamp, POOL, roomAbove } from './bed.mjs';

/** What the larger sheet covers */
const WIDE = { x: -330, y: -300, w: 2560, h: 2060 };
/** Middle of the bed, and how long it is from the head to the foot */
export const BED = { x: 755, y: 696, long: 1200 };

const LOOKS = {
  night: {
    floor: ['#070b26', '#0a1236', '#101c50', '#1b2f74'], gap: '#050820', wood: ['#0f1842', '#3d55a6', '#080c28'], sheet: ['#3f54a4', '#9db4ee', '#1c2868'],
    blanket: ['#263580', '#6f8ad8', '#0f1748'], rug: ['#131c50', '#3a4c9a', '#0a0f30'], shadow: '#04071d', base: '#0a1134',
  },
  warm: {
    floor: ['#6d3a16', '#b8722f', '#e6a24d', '#f8d189'], gap: '#43210c', wood: ['#8f4a1e', '#efb163', '#4a240c'], sheet: ['#f1dcb4', '#fffaf0', '#b98247'],
    blanket: ['#eba324', '#ffeaa4', '#944f13'], rug: ['#8c5a8e', '#e2b0be', '#4c2b58'], shadow: '#4a230d', base: '#7a4119',
  },
};

/** The boards run on to all sides, in the same rows as in the picture of the bed */
function boards(c, k, warm) {
  const { x: x0, y: y0, w, h } = WIDE;
  const value = warm ? (x, y) => 0.44 - 0.26 * Math.min(1, Math.hypot(x - BED.x, y - BED.y) / 1100) : (x, y) => 0.42 - 0.3 * Math.min(1, Math.hypot(x - 300, y - 560) / 900);
  c.drawImage(plate(w, h, (x, y) => value(x + x0, y + y0), k.floor.map((hex, i) => [i / 3, hex]), { grain: 0.32, seed: warm ? 4 : 5 }), x0, y0);
  const random = prng(1207);
  for (let row = Math.floor((y0 + 20) / 92); -20 + 92 * row < y0 + h; row++) {
    const y = -20 + 92 * row;
    c.fillStyle = rgba(k.gap, warm ? 0.72 : 0.95);
    c.fillRect(x0, y, w, 5);
    c.fillStyle = rgba(k.floor[3], warm ? 0.3 : 0.1);
    c.fillRect(x0, y + 5, w, 3);
    for (let x = x0 - 300 * random(); x < x0 + w; x += 520 + 420 * random()) {
      c.fillStyle = rgba(k.gap, warm ? 0.62 : 0.9);
      c.fillRect(x, y, 5, 92);
    }
    for (let i = 0; i < 6; i++) {
      const [x, wide] = [x0 + random() * w, 160 + 300 * random()];
      form(c, limb([[x, y + 20 + 56 * random()], [x + wide / 2, y + 22 + 56 * random()], [x + wide, y + 20 + 56 * random()]], [0.5, 2.6, 0.5]), rgba(k.gap, warm ? 0.22 : 0.4));
    }
  }
  if (warm) return;
  c.save(); // the moon throws the window on the floor, it reaches beyond the frame
  c.transform(1, 0.13, -0.42, 1, 330, 210);
  for (const [col, row] of [[0, 0], [1, 0], [0, 1], [1, 1]]) form(c, (q) => q.rect(-190 + col * 178, row * 262, 164, 246), rgba('#5f86e6', 0.3), sh(-190 + col * 178, 520, -60 + col * 178, 0, '#8fb0ff', 0.24));
  c.restore();
}
/** The same light as on the bed: the lamp stood on the right, the moon comes from the left */
const from = (warm, right, left) => sh(...(warm ? right : left));
/** The lower half of the bed with the rug under it. rise = how far the breath lifts the blanket */
function foot(c, k, warm, rise) {
  const cast = (path, dx, dy, strength) => { c.save(); c.translate(dx, dy); form(c, path, rgba(k.shadow, strength)); c.restore(); };
  const rug = (q) => q.roundRect(364, 672, 1010, 520, 26);
  cast(rug, warm ? 8 : 12, 14, 0.45);
  form(c, rug, k.rug[0], from(warm, [1180, 640, 1240, 940, k.rug[1], 0.7], [364, 700, 560, 760, k.rug[1], 0.5]), sh(1390, 1010, 1180, 800, k.rug[2], 0.75));
  form(c, (q) => { q.rect(392, 702, 954, 8); q.rect(1338, 702, 8, 462); q.rect(392, 702, 8, 462); q.rect(392, 1156, 954, 8); }, rgba(k.rug[1], 0.75));
  const [left, right] = [470, 1040];
  const wood = (q) => q.roundRect(left - 14, 96, right - left + 28, 1206, 18);
  cast((q) => q.roundRect(left - 14, 86, right - left + 28, 1218, 22), warm ? -34 : 30, 20, 0.6);
  form(c, wood, k.wood[0], from(warm, [right + 14, 420, right - 60, 460, k.wood[1], 0.8], [left - 14, 500, left + 60, 500, k.wood[1], 0.6]));
  form(c, (q) => q.roundRect(left, 126, right - left, 1150, 30), k.sheet[0], from(warm, [right + 6, 420, left + 330, 480, k.sheet[1], 0.85], [left - 6, 500, left + 240, 420, k.sheet[1], 0.7]), from(warm, [left - 4, 640, left + 260, 520, k.sheet[2], 0.85], [right + 4, 700, right - 220, 560, k.sheet[2], 0.85]));
  const [base, light, dark] = k.blanket;
  const hill = (q) => blob(q, [[1046, 470, 1], [966, 422], [792, 382 - rise], [622, 440], [488, 470, 1], [452, 640], [470, 820], [450, 1000], [462, 1236, 1], [610, 1252], [760, 1242], [920, 1254], [1062, 1236, 1], [1068, 980], [1052, 810], [1064, 640]]);
  cast(hill, warm ? -26 : 24, 18, 0.5);
  form(c, hill, base, warm ? orb(POOL.x, POOL.y, 760, light, 0.9, 1) : sh(440, 560, 700, 660, light, 0.5), from(warm, [440, 720, 720, 640, dark, 0.85], [1080, 700, 880, 640, dark, 0.7]), sh(0, 1262, 0, 1110, dark, warm ? 0.55 : 0.7));
  const lift = ([x, y]) => [x, y - rise * 0.7];
  const body = [[892, 450], [800, 420], [708, 450], [664, 544], [642, 660], [662, 780], [702, 890], [714, 982], [768, 1034], [830, 1002], [886, 924], [966, 856], [1012, 782], [992, 720], [928, 676], [902, 590], [914, 512]].map(lift);
  c.save();
  c.translate(warm ? -34 : 28, 18);
  form(c, (q) => blob(q, body), rgba(dark, 0.66));
  c.restore();
  form(c, (q) => blob(q, body), mixHex(base, light, 0.14), ...(warm ? [sh(1010, 560, 800, 640, light, 1), sh(1050, 740, 900, 790, light, 0.9), sh(632, 700, 800, 660, dark, 0.92)] : [sh(626, 600, 830, 660, light, 0.95), sh(1020, 820, 850, 740, dark, 0.75)]), sh(790, 1070, 760, 900, dark, 0.65));
  for (const fold of [[[712, 966], [646, 992], [520, 978]], [[874, 952], [946, 980], [1050, 966]], [[690, 1066], [630, 1108], [492, 1096]], [[842, 1064], [930, 1102], [1052, 1086]], [[760, 1092], [768, 1160], [740, 1228]]]) {
    form(c, limb(fold, [1.5, 9, 2]), rgba(dark, 0.55));
    form(c, limb(fold.map(([x, y]) => [x + 2, y - 9]), [1, 6, 1.5]), rgba(light, 0.62));
  }
  form(c, (q) => q.roundRect(left - 28, 1262, right - left + 56, 46, 16), k.wood[0], sh(0, 1312, 0, 1276, k.wood[2], 0.7), from(warm, [right + 60, 0, right - 260, 0, k.wood[1], 0.95], [left - 30, 0, left + 180, 0, k.wood[1], 0.7])); // the board at its foot
}

/** The picture of lib/bed.mjs, breathed in or out, its edges run out softly. In golden light only the bed and what stands beside it are taken from it: there the floor was dark around the lamp */
function middle(warm, breath) {
  const [page, q] = canvas(W, H);
  roomAbove(q, breath < 0 ? -0.511 : 1.1425, warm); // the two moments in which it draws only the one sheet or only the other
  q.globalCompositeOperation = 'destination-in';
  const edges = warm ? [[424, 444, 1540, 1700], [56, 86, 960, 1078]] : [[0, 110, W - 110, W], [0, 110, H - 110, H]];
  edges.forEach(([gone, there, still, over], down) => {
    const long = down ? H : W;
    const mask = q.createLinearGradient(0, 0, down ? 0 : long, down ? long : 0);
    for (const [at, a] of [[gone, 0], [gone + 0.4 * (there - gone), 0.2], [there, 1], [still, 1], [over - 0.4 * (over - still), 0.2], [over, 0]]) mask.addColorStop(at / long, `rgba(0,0,0,${a})`);
    q.fillStyle = mask;
    q.fillRect(0, 0, W, H);
  });
  return page;
}
const wideRoom = (warm, breath) => art(`your room wider than the frame ${warm} ${breath}`, WIDE.w, WIDE.h, (c) => {
  const k = LOOKS[warm ? 'warm' : 'night'];
  c.translate(-WIDE.x, -WIDE.y);
  boards(c, k, warm);
  foot(c, k, warm, 5 * breath);
  c.drawImage(middle(warm, breath), 0, 0);
  darkLamp(c, POOL.x, POOL.y, 100);
  if (!warm) return;
  form(c, (q) => q.arc(POOL.x, POOL.y, 101, 0, 7), rgba('#c0602a', 0.42));
  const deep = c.createRadialGradient(BED.x, BED.y, 440, BED.x, BED.y, 780); // the light lies on the bed, close to your ring the floor is a deep brown
  for (const [at, a] of [[0, 0], [0.3, 0.1], [0.6, 0.36], [0.85, 0.66], [1, 0.8]]) deep.addColorStop(at, rgba('#4a1f12', a));
  c.fillStyle = deep;
  c.fillRect(WIDE.x, WIDE.y, WIDE.w, WIDE.h);
}, 1);

/** How far the breath is: 0 = out … 1 = in, the same as in lib/bed.mjs */
const breathing = (t) => 0.5 + 0.5 * Math.sin(t * 1.9 - 0.6);
/** The room with the lamp off, its point `pivot` lies at (x, y) on the screen, size = px on the screen per px of the room, turn in radians · warm: in golden light instead of moonlight */
export function roomFrom(ctx, t, { x, y, size = 1, turn = 0, pivot = [POOL.x, POOL.y], warm = false }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(size, size);
  ctx.translate(-pivot[0], -pivot[1]);
  ctx.fillStyle = LOOKS[warm ? 'warm' : 'night'].base;
  ctx.fillRect(-4000, -4000, 9000, 9000);
  ctx.drawImage(wideRoom(warm, -1), WIDE.x, WIDE.y, WIDE.w, WIDE.h);
  ctx.globalAlpha *= breathing(t);
  ctx.drawImage(wideRoom(warm, 1), WIDE.x, WIDE.y, WIDE.w, WIDE.h);
  ctx.restore();
}

// ── the round piece of it inside your ring, lying on the ground of a larger world ──
const DISC = 1660; // px of the room
const RIM = 750; // px, where your ring lies
/** cut: it ends sharply under your ring. Otherwise its edge runs out into the ground */
const disc = (warm, breath, cut = false) => art(`round piece of your room ${warm} ${breath} ${cut}`, DISC, DISC, (c) => {
  c.save();
  c.translate(DISC / 2 - BED.x, DISC / 2 - BED.y);
  c.drawImage(wideRoom(warm, breath), WIDE.x, WIDE.y, WIDE.w, WIDE.h);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  const mask = c.createRadialGradient(DISC / 2, DISC / 2, 0, DISC / 2, DISC / 2, DISC / 2);
  const rim = RIM / (DISC / 2);
  for (const [at, a] of cut ? [[0, 1], [rim - 0.004, 1], [rim + 0.008, 0], [1, 0]] : [[0, 1], [0.56, 1], [0.66, 0.92], [0.78, 0.5], [0.9, 0.1], [1, 0]]) mask.addColorStop(at, `rgba(0,0,0,${a})`);
  c.fillStyle = mask;
  c.fillRect(0, 0, DISC, DISC);
}, 0.6);
/** z of the ground that a camera of eye.mjs without roll sees in the row y of the screen. see.cy = its middle row */
export const groundIn = (see, y) => see.at[2] + see.at[1] / Math.tan(Math.atan((y - see.cy) / see.f) - see.pitch);
/**
 * Lays that piece on the ground of `see`, the bed across, its head on the left. metre = px of the room in one metre there.
 * cut 0..1 = how sharply it still ends at your ring. It is put down in strips of a few whole rows of the screen, so that no seam can be seen between them.
 */
export function roomLying(ctx, see, t, { metre, warm = 0, a = 1, cut = 0 }) {
  if (a <= 0) return;
  const half = DISC / 2;
  const [near, far] = [see([0, 0, -half / metre]), see([0, 0, half / metre])];
  if (near[3] < 2) return;
  const [top, low] = [Math.max(-8, Math.floor(far[1])), Math.min(H + 8, Math.ceil(near[1]))];
  const lay = (sheet, strength) => {
    if (strength <= 0) return;
    ctx.save();
    ctx.globalAlpha *= strength;
    const px = sheet.width / DISC;
    for (let y = top; y < low; y += 4) {
      const [z0, z1] = [groundIn(see, y + 4), groundIn(see, y)];
      const [u0, u1] = [z0, z1].map((z) => Math.max(0, Math.min(DISC, z * metre + half)));
      if (u1 - u0 < 0.5) continue;
      const [x, , k] = see([0, 0, (z0 + z1) / 2]);
      const wide = (DISC / metre) * k;
      ctx.save();
      ctx.transform(0, -4 / (u1 - u0), wide / DISC, 0, x - wide / 2, y + 4);
      ctx.drawImage(sheet, u0 * px, 0, (u1 - u0) * px, sheet.height, 0, 0, u1 - u0, DISC);
      ctx.restore();
    }
    ctx.restore();
  };
  if (warm < 1) {
    lay(disc(false, -1), a);
    lay(disc(false, 1), a * breathing(t));
    if (cut > 0) lay(disc(false, -1, true), a * cut);
  }
  if (warm <= 0) return;
  lay(disc(true, -1), a * warm);
  lay(disc(true, 1), a * warm * breathing(t));
  if (cut > 0) { lay(disc(true, -1, true), a * warm * cut); lay(disc(true, 1, true), a * warm * cut * breathing(t)); }
}
