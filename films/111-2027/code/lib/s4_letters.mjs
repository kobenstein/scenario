// 4.45 to 4.47 · The roof of the carousel becomes a reading lamp. In its light stands a row of letters as high as a wall, on every one a NO. Before one of them goes out, somebody bends down to it, and his profile falls onto the paper as a shadow. Then a letter comes and nobody bends down: LOOKED AT BY, and an empty line. You take it with you.
// Drawn in px of the letter: [0, 0] is the upper left corner of the one in front, x to the right, y down. The camera says where that corner lies on the screen and how large it is.
import {
  art, clamp, form, glide, H, halo, limb, lin, mix, plate, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { smooth, timesOf } from './passage.mjs';
import { canopy, carouselCamera, carouselPlan } from './s4_carousel.mjs';
import { glasses, profile } from './s4_profiles.mjs';
import { snapshot } from './s4_tiles.mjs';

const { PI } = Math;

export function lettersPlan(s) {
  const p = { start: s.r('4.45'), no: s.w('no goes'), goes: s.w('goes out'), somebody: s.w('somebody who'), face: s.w('face has'), look: s.w('look at it'), promise: s.w('promise'), laugh: s.w('laugh but'), hold: s.w('hold them'), them: s.w('them to it'), end: s.r('4.48') };
  p.taken = s.r('4.47') + 0.3; // from now on the front letter is in your hand
  // when a letter drops into the slot, and who looks at it before: [who, comes, is there, goes, is gone, comes even nearer]
  p.drops = [p.goes + 0.06, p.look - 0.49, p.look + 1.19];
  p.readers = [
    ['woman', p.start + 0.41, p.no - 0.1, p.drops[0] - 0.17, p.drops[0] + 0.2, 0],
    ['man', p.somebody - 0.1, p.somebody + 0.46, p.drops[1] - 0.14, p.drops[1] + 0.24, 0],
    ['round', p.look - 0.1, p.look + 0.4, p.drops[2] - 0.16, p.drops[2] + 0.2, 1],
  ];
  return p;
}
/** Where the upper left corner of the front letter lies on the screen, and its scale. First we see its upper part, then all of it down to the empty line */
export function lettersCamera(t, p) {
  const back = s2(lin(p.drops[2] + 0.08, p.promise + 0.06, t));
  const creeps = lin(p.start, p.drops[2], t);
  const nearer = 0.022 * lin(p.promise - 0.1, p.end, t);
  return { x: mix(505, 400, back) - 10 * creeps * (1 - back) - 800 * nearer, y: mix(66, -36, back) - 6 * creeps * (1 - back) - 823 * nearer, z: mix(1, 0.7, back) + 0.02 * creeps * (1 - back) + nearer };
}

// ── the letter ──
export const LETTER = { w: 980, h: 1386, line: [90, 890, 1196] };
const INK = '#1d1650';
export const letterPicture = () => art('letter with a NO', LETTER.w, LETTER.h, (c) => {
  const { w, h } = LETTER;
  c.drawImage(plate(w, h, (x, y) => 0.35 + 0.3 * (y / h) + 0.12 * Math.sin(x / 300 + y / 500), [[0, '#fdf3da'], [0.5, '#f6e9cc'], [1, '#ecd9b6']], { grain: 0.4, seed: 445 }), 0, 0, w, h);
  // the sign of the insurance: an umbrella
  c.save();
  c.translate(132, 132);
  form(c, (q) => { q.moveTo(-60, 4); q.quadraticCurveTo(-54, -58, 0, -60); q.quadraticCurveTo(54, -58, 60, 4); q.quadraticCurveTo(45, -12, 30, 4); q.quadraticCurveTo(15, -12, 0, 4); q.quadraticCurveTo(-15, -12, -30, 4); q.quadraticCurveTo(-45, -12, -60, 4); q.closePath(); }, '#2c6f6d', sh(60, 0, -10, 0, '#123f45', 0.8));
  form(c, (q) => q.rect(-3, -4, 6, 52), '#123f45');
  form(c, limb([[0, 46], [-4, 60], [-18, 60], [-20, 50]], [3, 3, 3], 16), '#123f45');
  c.restore();
  for (const [x, y, long] of [[222, 102, 260], [222, 132, 180], [700, 102, 190], [760, 132, 130]]) form(c, (q) => q.roundRect(x, y, long, 13, 6), rgba('#8d7a86', 0.55));
  type(c, 'NO', 694, 600, { size: 500, align: 'center', color: INK });
  for (const [i, long] of [800, 742, 786, 690, 400].entries()) form(c, (q) => q.roundRect(90, 716 + 50 * i, long, 15, 7), rgba('#8d7a86', 0.5));
  type(c, 'LOOKED AT BY:', 88, 1092, { size: 100, color: INK });
  form(c, (q) => q.rect(LETTER.line[0], LETTER.line[2], LETTER.line[1] - LETTER.line[0], 8), INK);
}, 1);

// ── the room ──
const ROOM = { x: -1500, y: -420, w: 4600, h: 2300 };
const roomPicture = () => art('room with the letters', ROOM.w, ROOM.h, (c) => {
  const { w, h } = ROOM;
  const at = (x, y) => [x - ROOM.x, y - ROOM.y];
  const [lx, ly] = at(-120, 330);
  c.save();
  c.scale(2, 2);
  c.drawImage(plate(w / 2, h / 2, (x, y) => Math.hypot((2 * x - lx) / 1500, (2 * y - ly) / 1150), [[0, '#d98a50'], [0.24, '#b0603f'], [0.5, '#6d3350'], [0.78, '#33194f'], [1, '#1a0e38']], { grain: 0.3, seed: 446 }), 0, 0);
  c.restore();
  // high panels of wood
  for (let x = -1420; x < 3100; x += 470) {
    const [px, py] = at(x, -420);
    form(c, (q) => q.rect(px, py, 9, 1500), rgba('#1a0e38', 0.5));
    form(c, (q) => q.rect(px + 9, py, 5, 1500), rgba('#ffc98a', 0.16));
  }
  // the top of the long desk, all letters stand on it one behind the other
  const [, far] = at(0, 996);
  const [, front] = at(0, DESK);
  form(c, (q) => q.rect(0, far, w, front - far + 20), '#4a2348', sh(lx - 700, front, lx + 2100, far + 60, '#c5774a', 0.85), sh(0, far - 40, 0, front - 40, '#1d0f3a', 0.75), sh(w, 0, w - 1700, 0, '#170c33', 0.85));
  form(c, (q) => q.rect(0, far - 7, w, 9), rgba('#170c33', 0.8));
}, 0.6);
const DESK = 1366; // so high lies the upper edge of the desk in front of the letters
function desk(c) {
  form(c, (q) => q.rect(ROOM.x, DESK, ROOM.w, 900), '#5a2c3e', sh(-120, DESK - 40, 1900, DESK + 300, '#d98a50', 0.75), sh(0, DESK + 480, 0, DESK + 90, '#170c33', 0.95));
  form(c, (q) => q.rect(ROOM.x, DESK + 96, ROOM.w, 6), rgba('#170c33', 0.7));
  form(c, (q) => q.rect(-46, DESK, LETTER.w + 92, 22), '#c98f3c', sh(0, DESK - 2, 0, DESK + 18, '#ffe9ae', 0.9), sh(LETTER.w + 200, 0, 300, 0, '#6b3f1c', 0.8)); // the brass rim of the slot
}
/** Letter number q in the row, 0 = the one in front: where it stands, how large and how dark it is */
const inRow = (q) => ({ x: 172 * q - 5 * q * q, y: -15 * q, s: 1 - 0.022 * q, dark: clamp(0.1 + 0.115 * q, 0, 0.82) * Math.min(1, q) });
const ROW = 9;
/** The light of the lamp on a letter, on its px between y0 and y1 */
export function letterLight(q, dark = 0, y0 = 0, y1 = LETTER.h) {
  if (dark > 0) form(q, (r) => r.rect(0, y0, LETTER.w, y1 - y0), rgba('#241048', dark));
  form(q, (r) => r.rect(0, y0, LETTER.w, y1 - y0), null, sh(LETTER.w + 60, LETTER.h, 420, 520, '#b06f5c', 0.5 * (1 - dark)), sh(-10, -10, 330, 420, '#fffdf0', 0.6 * (1 - dark)));
  form(q, (r) => r.rect(0, y0, 5, y1 - y0), rgba('#fffdf0', 0.8 * (1 - dark)));
}
function letter(c, { x, y, s, dark }, down = 0) {
  scaled(c, x, y + down, s, (q) => {
    q.drawImage(letterPicture(), 0, 0);
    letterLight(q, dark);
  });
}
/** How many letters are already gone, and how far the row has moved up */
const goneAt = (t, p) => p.drops.filter((drop) => t > drop + 0.5).length + (t > p.taken ? 1 : 0);
const movedUp = (t, p) => p.drops.reduce((sum, drop) => sum + s2(lin(drop + 0.1, drop + 0.62, t)), s2(lin(p.taken + 0.3, p.taken + 1, t)));

// ── who looks at them ──
const SHADOW = '#7a659f';
/** The shadow of a reader on whatever is there: ear at (x, y), tilt in radians, 0.8 px per unit */
function reader(c, [name, comes, there, goes, gone, nearer], t) {
  if (t <= comes || t >= gone) return;
  const u = s2(lin(comes, there, t)) * (1 - s2(lin(goes, gone, t)));
  const closer = nearer * s2(lin(there + 0.1, there + 0.42, t)) * (1 - s2(lin(goes, gone, t)));
  const reads = lin(there - 0.1, there + 0.2, t) * (1 - lin(goes - 0.15, goes, t));
  const nods = 0.05 * Math.sin(PI * lin(goes - 0.3, goes + 0.05, t)); // yes, a no
  c.save();
  c.globalCompositeOperation = 'multiply';
  c.translate(mix(-900, -6, u) + 84 * closer, mix(330, 474, u) + 8 * reads * Math.sin(6.2 * (t - there)) + 16 * closer);
  c.rotate(mix(-0.3, 0.03, u) + 0.05 * closer + nods);
  c.scale(0.8, 0.8);
  c.fillStyle = SHADOW;
  c.strokeStyle = SHADOW;
  c.beginPath();
  profile(c, name);
  c.fill();
  if (name === 'round') glasses(c);
  c.restore();
}

/** Everything in px of the letter. onFront(c, place) draws on the letter in front, what you hold in your hand throws its shadow there */
export function lettersPicture(ctx, t, p, { x, y, z } = lettersCamera(t, p), { onFront = null } = {}) {
  scaled(ctx, x, y, z, (c) => {
    c.drawImage(roomPicture(), ROOM.x, ROOM.y, ROOM.w, ROOM.h);
    const gone = goneAt(t, p);
    const up = movedUp(t, p);
    const reads = () => { for (const one of p.readers) reader(c, one, t); };
    reads(); // on the wall
    const drop = p.drops[gone];
    const falls = drop && t > drop ? t - drop : 0;
    const down = 7600 * falls * falls;
    const placeOf = (i) => inRow(Math.max(0, i - up));
    const front = inRow(falls ? 0 : Math.max(0, gone - up));
    for (let i = gone + ROW; i > gone; i--) {
      const place = placeOf(i);
      if (x + z * place.x > W + 40) continue;
      letter(c, place);
      if (i - 1 === gone) shadowOfNext(c, { ...front, y: front.y + down }, place, falls ? 1 : clamp(1 - gone + up));
      else shadowOfNext(c, placeOf(i - 1), place, clamp(2 - i + up));
    }
    if (down < LETTER.h + 60) {
      letter(c, front, down);
      c.save();
      c.beginPath();
      c.rect(front.x, front.y + down, LETTER.w * front.s, LETTER.h * front.s);
      c.clip();
      reads(); // and on the paper
      onFront?.(c, front);
      c.restore();
    }
    desk(c);
  });
}
/** The dark that a letter throws on the one behind it: the lamp is on the left. a 0..1 = how strongly the lamp shines on it, only the front one stands in its light · high = height of the letter in front */
export function shadowOfNext(c, front, behind, a = 1, high = LETTER.h) {
  if (a <= 0) return;
  const edge = front.x + LETTER.w * front.s;
  c.save();
  c.beginPath();
  c.rect(behind.x, behind.y, LETTER.w * behind.s, LETTER.h * behind.s);
  c.clip();
  form(c, (q) => q.rect(edge - 4, front.y + 12, 200, high), null, sh(edge - 6, 0, edge + 110, 0, '#1d0c3c', 0.85 * a));
  c.restore();
}

// ── the roof of the carousel becomes the lamp ──
/** A reading lamp, its opening looks down. In units of half its width: (0, 0) = the middle of its lower rim. on 0..1 = its light */
function lampShade(c, on = 1) {
  form(c, (q) => q.ellipse(0, 0.02, 0.985, 0.115, 0, 0, 7), '#ffe9b0', sh(0, 0.14, 0, -0.02, '#fffbe6', 0.9 * on));
  form(c, (q) => q.ellipse(0, 0.05, 0.3, 0.1, 0, 0, 7), '#fffef4');
  form(c, (q) => {
    q.moveTo(-1, 0.02);
    q.lineTo(-1, -0.27);
    q.bezierCurveTo(-0.8, -0.44, -0.36, -0.42, -0.2, -0.62);
    q.lineTo(0.2, -0.62);
    q.bezierCurveTo(0.36, -0.42, 0.8, -0.44, 1, -0.27);
    q.lineTo(1, 0.02);
    q.quadraticCurveTo(0, -0.13, -1, 0.02);
    q.closePath();
  }, '#5b3a86', sh(-1.1, -0.2, -0.2, -0.2, '#c99ae0', 0.7), sh(1.1, 0, 0.1, -0.2, '#1c1040', 0.85));
  form(c, (q) => { q.moveTo(-1, -0.29); q.quadraticCurveTo(0, -0.43, 1, -0.29); q.lineTo(1, -0.255); q.quadraticCurveTo(0, -0.395, -1, -0.255); q.closePath(); }, '#f0c057', sh(1, 0, 0, 0, '#8f5a26', 0.7));
  form(c, (q) => { q.moveTo(-1, 0.02); q.quadraticCurveTo(0, -0.13, 1, 0.02); q.lineTo(1, -0.025); q.quadraticCurveTo(0, -0.175, -1, -0.025); q.closePath(); }, '#f0c057', sh(1, 0, 0, 0, '#8f5a26', 0.7));
  form(c, (q) => q.roundRect(-0.2, -0.76, 0.4, 0.15, 0.05), '#c98f3c', sh(-0.22, 0, 0, 0, '#ffe9ae', 0.9), sh(0.22, 0, 0.02, 0, '#6b3f1c', 0.9));
  form(c, limb([[0, -0.72], [0.03, -1.4], [0, -4]], [0.035, 0.035, 0.035], 20), '#2a1a50');
}
/** The hall goes dark round the roof. The roof turns into a lamp, it swings to the upper left, and its cone of light uncovers the letters */
export const roofIsLamp = {
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = carouselPlan(s);
    const see = carouselCamera(t, old);
    const night = smooth(0, 0.34, u);
    if (night < 1) before(ctx);
    form(ctx, (c) => c.rect(-20, -20, W + 40, H + 40), rgba('#150b33', night));
    // the lamp: first it lies exactly where the roof is
    const rim = [-1, 1].map((side) => see([side * 3.62, 3.72, 0]));
    const from = { x: (rim[0][0] + rim[1][0]) / 2, y: see([0, 3.72, -3.62])[1] + 12, r: (rim[1][0] - rim[0][0]) / 2 };
    const swings = smooth(0.2, 0.98, u);
    const [x, y] = [glide(swings, [[0, from.x], [0.45, 470], [1, -560]]), glide(swings, [[0, from.y], [0.45, 330], [1, -330]])];
    const r = mix(from.r, 430, smooth(0.1, 0.6, u));
    const tilt = -0.95 * smooth(0.16, 0.74, u);
    // its light: a cone that opens until it covers the whole picture
    const shines = smooth(0.2, 0.5, u);
    if (shines > 0) {
      const [cos, sin] = [Math.cos(tilt), Math.sin(tilt)];
      const at = (a, b) => [x + r * (a * cos - b * sin), y + r * (a * sin + b * cos)];
      const wide = mix(0.12, 1.25, smooth(0.3, 0.96, u)); // radians to each side
      const far = 9;
      const edge = (side) => at(side * (0.97 + far * Math.tan(Math.min(1.35, wide))), far);
      const cone = [at(-0.97, 0.03), at(0.97, 0.03), edge(1), edge(-1)];
      ctx.save();
      ctx.beginPath();
      for (const [px, py] of cone) ctx.lineTo(px, py);
      ctx.closePath();
      ctx.clip();
      ctx.globalAlpha *= shines;
      after(ctx);
      ctx.restore();
      form(ctx, cone, null, sh(x, y, ...at(0, 4.2), '#ffcf86', 0.5 * shines * (1 - smooth(0.6, 0.98, u))));
    }
    const lamp = smooth(0.24, 0.46, u); // so far the roof has become the lamp
    const put = (draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(r / from.r, r / from.r); draw(ctx); ctx.restore(); };
    if (lamp < 1) {
      const picture = snapshot('roof of the carousel', (c) => canopy(c, t, old, see));
      ctx.save();
      ctx.globalAlpha *= Math.min(1, 4 * night) * (1 - lamp);
      put((c) => c.drawImage(picture, -from.x, -from.y));
      ctx.restore();
    }
    if (lamp > 0) {
      ctx.save();
      ctx.globalAlpha *= lamp;
      halo(ctx, x, y, 1.7 * r, '#ffb45c', 0.55 * (1 - smooth(0.7, 1, u)), { grain: 0.3 });
      put((c) => scaled(c, 0, 0, from.r, (q) => lampShade(q, shines)));
      ctx.restore();
    }
  },
};
