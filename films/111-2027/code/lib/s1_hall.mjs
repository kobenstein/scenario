// 1.35 and 1.36 · A lecture hall in Oxford from the very back: rows of heads in the dark, the beam of a projector, Jack Clark tiny at his desk, and his sentence on the wall, word by word as he says it.
// Then we fly over the heads into the wall until one word is left.
import {
  art, blob, clamp, form, H, halo, limb, lin, memo, mix, P, personF, plate, prng, rgba, s2, scaled, sh, soft, type, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { smooth, through, zoomBetween } from './passage.mjs';
import { APRIL, passingEye, windowSeen } from './s1_april.mjs';
import { clarksGarden, gardenPlan } from './s1_garden.mjs';
import { looseWord, room, rowEye, rowPlan } from './s1_row.mjs';
import { CLARK } from './s1_teile.mjs';
import { onSheet } from './sheet.mjs';

const TURN = 2 * Math.PI;
/**
 * His words with their beginnings, in seconds after the start of the clip. Heard in his own recording by speech recognition on this computer (two models, they agree within 0.05 s), so this is his real rhythm.
 * One list is one line on the wall.
 */
const SPOKEN = [
  [['“I', 0.4], ['think', 0.5], ['in', 0.68], ['April', 0.96], ['2027,', 1.38]],
  [['it’s', 2.31], ['plausible', 2.49], ['that', 2.9], ['a', 3.15], ['team', 3.28]],
  [['of', 3.5], ['humans', 3.69], ['and', 4.03], ['an', 4.25], ['AI', 4.36], ['system', 4.59]],
  [['will', 4.95], ['make', 5.12], ['a', 5.27], ['discovery', 5.41], ['that', 6.2], ['will', 6.43]],
  [['subsequently', 6.55]],
  [['get', 7.0], ['a', 7.29], ['Nobel', 7.43], ['Prize.”', 7.67]],
];
const LONG = 8.04; // his last word ends here
export const WORD = 'subsequently';

export const hallPlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  const clip = s.T.clip('C1');
  return { from: s.r('1.35'), clip: clip.start, said: clip.start + LONG, there: s.r('1.36'), small: w('small', 0, '1.36'), word: w('word', 0, '1.36'), sub: w('subsequently', 0, '1.36'), subEnd: s.T.GE('subsequently', 0, s.r('1.36') - 0.1), next: s.r('1.37') };
};

// ── the camera: it stands at the back of the hall and looks at the wall 27 m in front of it. Every layer has its depth in metres and is drawn once, as we see it from there ──
const F = 1500;
const WALL = 27;
/** dz = metres we have gone forward, ax and ay = metres to the right and up */
function layer(ctx, z, { dz = 0, ax = 0, ay = 0 }, draw) {
  const left = z - dz;
  if (left < 0.7) return;
  const size = z / left;
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(size, size);
  ctx.translate(-W / 2 - (ax * F) / z, -H / 2 + (ay * F) / z);
  withUnit(size, () => draw(ctx, size));
  ctx.restore();
}
const LINES = { x: 456, y: 226, size: 100, step: 101 };
/** Where the word stands on the wall, as we see it from the back */
const wordSpot = (ctx) => { const wide = widthOf(ctx, WORD, { size: LINES.size }); return { x: LINES.x + wide / 2, y: LINES.y + 4 * LINES.step - 0.24 * LINES.size, wide }; };

export function hallCamera(ctx, t, p) {
  const go = smooth(p.there - 0.05, p.sub - 0.02, t);
  const spot = wordSpot(ctx);
  const slow = 1.5 * lin(p.from, p.there, t);
  return { dz: mix(slow, 15.2, go), ax: mix(0.25 - 0.5 * lin(p.from, p.there, t), ((spot.x - W / 2) * WALL) / F, go), ay: mix(0, (-(spot.y - H / 2) * WALL) / F, go) };
}

// ── the wall ──
const OVER = 720; // px of the wall above the picture. We see them through the window of the plane
const back = () => art('front wall of the hall', W + 500, H + 130 + OVER, (c) => {
  c.translate(250, OVER);
  c.drawImage(memo('wall of the hall', () => plate(W + 500, H + 130 + OVER, (x, y) => clamp(1 - Math.hypot((x - 1210) / 1300, (y - 430 - OVER) / 760)), [[0, '#0b0930'], [0.35, '#1b1450'], [0.7, '#34267a'], [1, '#4a3693']], { grain: 0.26, seed: 135 })), -250, -OVER);
  const rib = (points, r, colour, ...steps) => form(c, limb(points, points.map(() => r), 80), colour, ...steps);
  // the side walls run towards us, with tall windows
  for (const side of [-1, 1]) {
    const X = (dx) => W / 2 + side * dx;
    form(c, [[X(700), -OVER], [X(1260), -OVER], [X(1260), 1300], [X(716), 846], [X(716), -140]], '#150f45', sh(X(1300), 0, X(760), 0, '#090726', 0.9), sh(X(700), 0, X(820), 0, '#5a3f98', 0.5));
    for (const [near, far, top, foot] of [[752, 800, 210, 700], [838, 916, 130, 800], [972, 1110, 0, 960]]) {
      const middle = (near + far) / 2;
      form(c, (q) => { q.moveTo(X(near), foot * 0.94); q.lineTo(X(near), top + 70); q.quadraticCurveTo(X(near + 0.1 * (far - near)), top + 10, X(middle + 2), top - 26); q.quadraticCurveTo(X(far - 0.06 * (far - near)), top - 20, X(far), top + 40); q.lineTo(X(far), foot); q.closePath(); }, '#24337f', sh(0, foot, 0, top + 80, '#141a55', 0.9), sh(X(near - 10), 0, X(far), 0, '#6c86d8', 0.45));
      rib([[X(middle), top - 20], [X(middle), foot * 0.97]], 2.4, '#150f45');
      for (const share of [0.3, 0.55, 0.8]) rib([[X(near), mix(top + 40, foot * 0.94, share)], [X(far), mix(top + 20, foot, share)]], 1.8, '#150f45');
    }
  }
  // the arch round the field of light
  form(c, (q) => {
    q.rect(244, -OVER, 1432, 850 + OVER);
    q.moveTo(1592, 850); q.lineTo(1592, 330); q.quadraticCurveTo(1570, 40, 960, -96); q.quadraticCurveTo(350, 40, 328, 330); q.lineTo(328, 850); q.closePath();
  }, '#1c1552', sh(0, 900, 0, 300, '#0f0b38', 0.8), sh(960, 0, 960, 330, '#4b3690', 0.35));
  for (const [grow, thick, tone] of [[0, 6, '#6e55b4'], [22, 3, '#4b3a90'], [40, 5, '#37297a']]) rib([[1592 + grow, 850], [1592 + grow, 330], [1500 + grow, 160 - grow], [1290, 26 - grow], [960, -98 - grow], [630, 26 - grow], [420 - grow, 160 - grow], [328 - grow, 330], [328 - grow, 850]], thick, tone);
  // the panelling below it and the stage
  form(c, (q) => q.rect(230, 762, 1460, 100), '#241a5c', sh(0, 870, 0, 770, '#100b3a', 0.9));
  for (let x = 250; x < 1690; x += 58) form(c, (q) => q.rect(x, 776, 42, 66), '#2d2169', sh(x + 46, 0, x + 6, 0, '#160f45', 0.8), sh(x - 4, 770, x + 10, 784, '#6a52ac', 0.6));
  form(c, (q) => q.rect(230, 756, 1460, 8), '#6e55b4', sh(230, 0, 800, 0, '#3b2c80', 0.8));
}, 1.3);
/** The light of the projector on the wall. It is laid on with `screen`: black changes nothing */
const field = () => memo('light on the wall', () => plate(1400, 760, (x, y) => {
  const edge = Math.min(x / 120, (1400 - x) / 120, y / 90, (760 - y) / 110);
  return s2(clamp(edge)) * (0.7 + 0.3 * clamp(1 - Math.hypot((x - 560) / 900, (y - 330) / 520)));
}, [[0, '#000000'], [0.3, '#1c1238'], [0.7, '#4c3570'], [1, '#694b84']], { grain: 0.5, step: 2, seed: 351 }));

/** His sentence. dim 0 … 1 = every word but the one goes dark. The one word is left to `loose` once it moves on its own */
function sentence(ctx, t, p, dim, loose) {
  const style = { size: LINES.size };
  SPOKEN.forEach((line, row) => {
    let x = LINES.x - widthOf(ctx, '“', style) * (row === 0 ? 1 : 0);
    const y = LINES.y + row * LINES.step;
    for (const [text, at] of line) {
      const u = lin(p.clip + at - 0.1, p.clip + at + 0.16, t);
      const one = text === WORD;
      if (u > 0 && !(one && loose)) {
        const fresh = 1 - s2(lin(0.1, 0.9, t - p.clip - at));
        if (fresh > 0 && dim <= 0) halo(ctx, x + widthOf(ctx, text, style) / 2, y - 30, 0.5 * widthOf(ctx, text, style) + 90, '#ffd9a0', 0.42 * fresh * s2(u), { flat: 0.6, grain: 0.4 });
        const shine = one ? 1 : 1 - dim;
        type(ctx, text, x, y + 10 * (1 - xo(u)), { ...style, color: fresh > 0.4 ? '#ffffff' : '#fff1d2', a: s2(u) * shine });
      }
      x += widthOf(ctx, text, style) + 0.24 * LINES.size;
    }
  });
}
/** Whose voice this is, with a small picture of the sound */
function source(ctx, t, p, a) {
  if (a <= 0) return;
  const [x, y] = [334, 806];
  ctx.save();
  ctx.globalAlpha *= a;
  const speaks = lin(p.clip + 0.35, p.clip + 0.5, t) * (1 - lin(p.said - 0.05, p.said + 0.15, t));
  for (let i = 0; i < 6; i++) {
    const high = 5 + speaks * 17 * (0.35 + 0.65 * Math.abs(Math.sin(t * (7 + 1.7 * i) + i * 1.4)));
    form(ctx, (c) => c.roundRect(x + i * 9, y - 10 - high, 5, 2 * high, 2.5), P.c1);
  }
  type(ctx, 'ORIGINAL AUDIO', x + 68, y, { size: 28, font: 'sans', weight: 800, sp: 3.4, color: P.c0 });
  type(ctx, 'JACK CLARK, CO-FOUNDER, ANTHROPIC', x + 68 + widthOf(ctx, 'ORIGINAL AUDIO', { size: 28, font: 'sans', weight: 800, sp: 3.4 }) + 26, y, { size: 28, font: 'sans', weight: 600, sp: 2, color: '#fff1d2' });
  ctx.restore();
}

// ── he at his desk, 24 m away ──
function speaker(ctx, t, p) {
  const [x, y, h] = [1500, 846, 150];
  halo(ctx, x + 6, y - 82, 120, '#ffb45e', 0.75, { grain: 0.4 });
  const talk = lin(p.clip, p.clip + 0.4, t) * (1 - lin(p.said, p.said + 0.5, t));
  const beat = Math.max(0, Math.sin(2.1 * t) * Math.sin(3.7 * t + 1));
  personF(ctx, x, y, h, { t, look: CLARK, arms: 'reach', raise: 0.12 + 0.4 * talk * beat, turn: 0.35 * Math.sin(0.9 * t), nod: 0.12 * talk * Math.sin(5 * t), l: 1, r: 0.5, lean: 5 * Math.sin(1.3 * t) });
  scaled(ctx, x, y, h / 1000, (c) => { // cap and scarf
    const sway = 5 * Math.sin(1.3 * t);
    form(c, (q) => blob(q, [[-66 + sway, -900], [-62 + sway, -960], [-34 + sway, -1002], [sway, -1012], [34 + sway, -1002], [62 + sway, -960], [66 + sway, -900], [sway, -912]]), '#1b2560', sh(-80, 0, -10, 0, '#8fb8ff', 0.8));
    form(c, (q) => q.roundRect(-94 + sway, -838, 188, 70, 34), '#c9d4f6', sh(100, 0, 0, 0, '#6c78b8', 0.8));
  });
  // the desk with its lamp
  form(ctx, [[x - 58, y - 78], [x + 52, y - 78], [x + 44, y + 8], [x - 50, y + 8]], '#5a3a5e', sh(0, y + 10, 0, y - 60, '#1c1246', 0.9), sh(x - 70, 0, x - 20, 0, '#ffb45e', 0.5));
  form(ctx, (c) => c.rect(x - 64, y - 84, 122, 8), '#a56a5c', sh(x + 70, 0, x, 0, '#4a2a52', 0.8));
  form(ctx, limb([[x - 46, y - 84], [x - 50, y - 112], [x - 34, y - 122]], [1.8, 1.6, 1.4]), '#d9a06a');
  form(ctx, (c) => c.ellipse(x - 30, y - 121, 11, 5, 0.3, 0, TURN), '#fff0c4');
}

// ── the listeners ──
const HAIR = ['short', 'bob', 'curl', 'bun', 'short', 'bob'];
const DARK = { coat: ['#1d1753', '#9d86ea', '#0f0b36'], skin: ['#4a3270', '#f3c9b4', '#241a4c'], legs: ['#0f0b36', '#1d1753', '#0f0b36'], shoe: '#0f0b36', hair: '#150f42', jaw: 1 };
/** Somebody from behind, from the shoulders up, 1 m of the world = 240 px, the top of the head at y = 40 */
const listener = (kind) => art(`listener ${kind}`, 260, 260, (c) => {
  personF(c, 130, 40 + 415, 415, { back: 1, look: { ...DARK, hair: ['#150f42', '#1c1450', '#120d3a'][kind % 3] }, hair: HAIR[kind % 6], turn: [0.1, -0.35, 0.3, -0.1, 0.45, -0.5][kind % 6], away: 0.9, arms: 'down', l: 0.85, r: 0.85, shade: 0.8 });
}, 2);
// each row sits on a circle round the stage: radius in metres, how high their heads are above the stage, seats
const ROWS = [
  { round: 5.6, high: 1.35, seats: 13 }, { round: 7.4, high: 1.55, seats: 17 }, { round: 9.3, high: 1.8, seats: 19 }, { round: 11.3, high: 2.1, seats: 21 }, { round: 13.4, high: 2.45, seats: 21 }, { round: 15.6, high: 2.85, seats: 19 }, { round: 17.9, high: 3.3, seats: 15 },
];
const EYES = 5.4; // m above the stage
const STAGE = 25;
const rowPicture = (n) => art(`row of listeners ${n}`, W + 900, 620, (c) => {
  const { round, high, seats } = ROWS[n];
  const random = prng(1350 + n);
  const at = (angle, up) => { const [x, z] = [round * Math.sin(angle), STAGE - round * Math.cos(angle)]; return [450 + W / 2 + (x * F) / z, 540 + ((EYES - up) * F) / z - 560, F / z]; };
  const wide = Math.min(1.35, (seats * 0.33) / round);
  const people = Array.from({ length: seats }, (_, i) => ({ angle: mix(-wide, wide, (i + 0.5) / seats) + 0.02 * (random() - 0.5), kind: Math.floor(random() * 6), up: high + 0.09 * (random() - 0.5), gone: random() < 0.07 }));
  // those at the ends of the row sit farther away, so they are drawn first
  for (const { angle, kind, up, gone } of people.sort((one, other) => Math.abs(other.angle) - Math.abs(one.angle))) {
    if (gone) continue;
    const [x, y, k] = at(angle, up);
    c.drawImage(listener(kind), x - 0.54 * k, y - 0.17 * k, 1.083 * k, 1.083 * k);
  }
  // the bench they lean on
  const line = Array.from({ length: 41 }, (_, i) => at(mix(-wide - 0.06, wide + 0.06, i / 40), high - 0.52));
  form(c, [...line.map(([x, y]) => [x, y]), ...line.toReversed().map(([x, , k]) => [x, Math.max(700, 200 + k)])], '#120d3d', sh(0, line[20][1] + 40, 0, line[20][1], '#2a1f66', 0.9));
  form(c, limb(line.map(([x, y]) => [x, y]), line.map(([, , k]) => 0.02 * k), 80), '#5b479f', sh(line[0][0], 0, 1100, 0, '#2a1f66', 0.7));
}, 1);
const nearest = () => art('heads right in front of us', W + 700, 520, (c) => {
  const people = [[210, 3, 300], [640, 1, 325], [1130, 0, 340], [1990, 4, 330], [2380, 2, 310]];
  for (const [x, kind, size] of people) {
    const tall = size * 2.6;
    personF(c, x, 60 + (340 - size) + tall, tall, { back: 1, look: { ...DARK, coat: ['#120d3d', '#7b66cf', '#0a0729'], hair: '#0d0930' }, hair: HAIR[kind], turn: [0.2, -0.3, 0.35, 0.1, -0.4][kind], away: 0.95, arms: 'down', l: 0.6, r: 0.6, shade: 0.9 });
  }
}, 1);

/** The beam: a soft tunnel of light from the lens over the heads to the wall, with dust in it */
const LENS = { x: 262, y: 900, z: 10.4 };
const beamLight = () => soft('beam of the projector', W, H, (c) => {
  const random = prng(31);
  const rays = 34;
  for (let i = 0; i < rays; i++) {
    const u = (i + 0.5) / rays;
    const strength = (0.3 + 0.7 * random()) * Math.sin(Math.PI * u) ** 0.5;
    const glow = c.createRadialGradient(LENS.x, LENS.y, 6, LENS.x, LENS.y, 1150);
    for (const [at, alpha] of [[0, 0.95], [0.12, 0.62], [0.35, 0.3], [0.65, 0.13], [1, 0]]) glow.addColorStop(at, `rgba(255,208,155,${alpha * strength})`);
    c.fillStyle = glow;
    const end = (v) => [mix(380, 1600, v), mix(60, 760, v ** 1.3)];
    const [one, two] = [end(u - 0.62 / rays), end(u + 0.62 / rays)];
    c.beginPath();
    c.moveTo(LENS.x, LENS.y - 5);
    c.lineTo(...one);
    c.lineTo(...two);
    c.lineTo(LENS.x, LENS.y + 5);
    c.closePath();
    c.fill();
  }
}, 12, 3);
function beam(ctx, t, camera, a) {
  if (a <= 0 || LENS.z - camera.dz < 1.4) return;
  const at = (x, y, z) => { const left = z - camera.dz; const size = z / Math.max(0.7, left); return [W / 2 + (x - W / 2 - (camera.ax * F) / z) * size, H / 2 + (y - H / 2 + (camera.ay * F) / z) * size]; };
  const lens = [LENS.x, LENS.y, LENS.z];
  const near = lin(1.4, 5, LENS.z - camera.dz);
  layer(ctx, 15, camera, (c) => {
    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= a * near * (0.94 + 0.06 * Math.sin(7 * t) * Math.sin(3.1 * t));
    c.drawImage(beamLight(), 0, 0, W, H);
    c.restore();
  });
  const random = prng(135);
  for (let i = 0; i < 70; i++) { // dust
    const [along, u, v, phase, size] = [0.06 + 0.7 * random(), random(), random(), random() * TURN, 0.7 + 1.5 * random()];
    const x = mix(lens[0], mix(360, 1560, u), along) + 14 * Math.sin(0.5 * t + phase);
    const y = mix(lens[1], mix(160, 720, v), along) + 10 * Math.sin(0.37 * t + 2 * phase);
    const [px, py] = at(x, y, mix(lens[2], WALL, along));
    ctx.fillStyle = rgba('#ffe9c4', Math.round((0.16 + 0.3 * Math.max(0, Math.sin(0.9 * t + phase))) * (1 - 0.7 * along) * a * near * 24) / 24);
    ctx.beginPath();
    ctx.arc(px, py, size, 0, TURN);
    ctx.fill();
  }
  // the projector on its stand
  layer(ctx, lens[2], camera, (c) => {
    halo(c, lens[0] + 16, lens[1], 150, '#ffd9a0', 0.8 * a, { grain: 0.3 });
    form(c, limb([[lens[0] - 12, lens[1] + 20], [lens[0] - 14, 1200]], [5, 6]), '#0d0930');
    form(c, (q) => q.roundRect(lens[0] - 62, lens[1] - 25, 84, 48, 8), '#140e42', sh(lens[0] + 40, 0, lens[0] - 10, 0, '#ffcf96', 0.75), sh(0, lens[1] - 34, 0, lens[1] - 12, '#7b66cf', 0.6));
    for (const dx of [-46, -8]) form(c, (q) => q.arc(lens[0] + dx, lens[1] - 44, 21, 0, TURN), '#140e42', sh(lens[0] + dx + 26, lens[1] - 60, lens[0] + dx, lens[1] - 44, '#7b66cf', 0.7));
    form(c, (q) => q.ellipse(lens[0] + 24, lens[1], 6, 14, 0, 0, TURN), '#fff6dc');
  });
}

/** 1.36: the light of the projector narrows to the one word and widens again while the word is pulled apart. The projector is behind our left shoulder now. In px of the wall, before the word is drawn on it */
function spotlight(c, t, p, camera, a) {
  if (a <= 0) return;
  const scale = WALL / (WALL - camera.dz);
  const { x, y, wide } = wordSpot(c);
  const pulled = xo(lin(p.sub + 0.05, p.subEnd + 0.1, t));
  const half = mix(0.56 * wide, 800 / scale, pulled) + 40;
  const high = mix(96, 74, pulled);
  const flicker = 0.95 + 0.05 * Math.sin(7 * t) * Math.sin(3.1 * t);
  halo(c, x, y, 2.0 * half, '#5b3fa8', 0.8 * a, { flat: 0.62, grain: 0.5 });
  halo(c, x, y, 1.3 * half, '#a8707f', 0.38 * a * flicker, { flat: (2.3 * high) / (1.3 * half), grain: 0.5, op: 'screen' });
  const lens = [x - 1500 / scale, y + 1080 / scale];
  const rays = 13;
  c.save();
  c.globalCompositeOperation = 'screen';
  for (let i = 0; i < rays; i++) {
    const strength = (0.45 + 0.55 * Math.abs(Math.sin(i * 2.7 + 1))) * Math.sin((Math.PI * (i + 0.5)) / rays) ** 0.6 * flicker;
    const end = (u) => [x + mix(-half, half, u), y + mix(0.6, -0.6, u) * high]; // the light falls across the word from the lower left to the upper right
    const [one, two] = [end((i - 0.25) / rays), end((i + 1.25) / rays)];
    const glow = c.createLinearGradient(lens[0], lens[1], x, y);
    for (const [at, alpha] of [[0, 0.3], [0.45, 0.2], [0.8, 0.09], [1, 0.02]]) glow.addColorStop(at, `rgba(255,190,140,${(alpha * strength * a).toFixed(4)})`);
    c.fillStyle = glow;
    c.beginPath();
    c.moveTo(lens[0] - 30, lens[1]);
    c.lineTo(...one);
    c.lineTo(...two);
    c.lineTo(lens[0] + 60, lens[1] + 20);
    c.closePath();
    c.fill();
  }
  c.restore();
  const random = prng(136);
  for (let i = 0; i < 60; i++) { // dust in it
    const [along, u, phase, size, depth] = [0.25 + 0.72 * random(), random(), random() * TURN, 0.5 + 0.9 * random(), random()];
    const [ex, ey] = [x + mix(-half, half, u), y + mix(0.6, -0.6, u) * high];
    const [px, py] = [mix(lens[0], ex, along) + 12 * Math.sin(0.55 * t + phase) + 9 * depth * (t - p.word), mix(lens[1], ey, along) + 9 * Math.sin(0.4 * t + 2 * phase) - 5 * (t - p.word)];
    c.fillStyle = rgba('#ffe3bc', Math.round((0.2 + 0.45 * Math.max(0, Math.sin(1.1 * t + phase))) * (1.1 - 0.6 * along) * a * 24) / 24);
    c.beginPath();
    c.arc(px, py, size, 0, TURN);
    c.fill();
  }
}

/** 1.35 and 1.36. lamp 0 … 1 = the projector · loose = the word is drawn by somebody else */
export function hall(ctx, t, p, { lamp = 1, loose = false, camera = hallCamera(ctx, t, p) } = {}) {
  const dim = smooth(p.small - 0.12, p.word + 0.45, t);
  ctx.fillStyle = '#0b0930';
  ctx.fillRect(-300, -OVER, W + 600, H + 2 * OVER);
  layer(ctx, WALL, camera, (c) => {
    c.save();
    c.globalAlpha *= 1 - 0.9 * dim;
    c.drawImage(back(), -250, -OVER, W + 500, H + 130 + OVER);
    c.restore();
    c.save();
    c.globalAlpha *= lamp * (1 - 0.9 * dim) * (0.72 + 0.28 * lin(p.clip, p.said, t));
    c.globalCompositeOperation = 'screen';
    c.drawImage(field(), 260, 60);
    c.restore();
    spotlight(c, t, p, camera, lamp * dim * (1 - s2(lin(p.subEnd - 0.1, p.subEnd + 0.2, t)))); // it goes out when the letters turn into the depth
    sentence(c, t, p, dim, loose);
    source(c, t, p, s2(lin(p.from + 0.05, p.from + 0.45, t)) * (1 - s2(lin(p.there - 0.1, p.there + 0.35, t))));
  });
  layer(ctx, STAGE, camera, (c) => speaker(c, t, p));
  ROWS.forEach(({ round }, n) => {
    const z = STAGE - round;
    layer(ctx, z, camera, (c, size) => { if (size < 5) c.drawImage(rowPicture(n), -450, 560 + 1.6 * Math.sin(0.7 * t + n), W + 900, 620); });
    if (n === 4) beam(ctx, t, camera, lamp * (1 - dim));
  });
  layer(ctx, 3.6, camera, (c) => c.drawImage(nearest(), -350 + 3 * Math.sin(0.5 * t), 838 + 2.4 * Math.sin(0.8 * t), W + 700, 520));
}
/** 1.35 to 1.37 */
export function lectureHall(ctx, t, s) {
  const p = hallPlan(s);
  const row = rowPlan(s);
  const camera = hallCamera(ctx, t, p);
  const loose = t >= p.sub;
  const rise = smooth(row.subEnd - 0.12, row.found + 0.3, t);
  if (rise < 1) hall(ctx, t, p, { camera, loose });
  let see = rowEye(0, { y: 2.6 });
  if (rise > 0) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.3, rise));
    if (rise < 0.3) onSheet(ctx, 'the room comes up', (c) => { see = room(c, t, row, { rise }); });
    else see = room(ctx, t, row, { rise });
    ctx.restore();
  }
  if (loose) {
    const spot = wordSpot(ctx);
    const scale = WALL / (WALL - camera.dz);
    looseWord(ctx, t, row, see, { size: LINES.size * scale, x: W / 2, y: H / 2 + (LINES.y + 4 * LINES.step - spot.y) * scale });
  }
}

/** 1.34 → 1.35: we fly through the April window of the plane, and behind its glass is the lecture hall */
const FULL = 2400; // the radius of the window on the screen when the hall behind it fills the picture
const even = (u) => { const ramp = 0.2; const top = 1 / (1 - ramp); return u < ramp ? (top * u * u) / (2 * ramp) : u > 1 - ramp ? 1 - (top * (1 - u) ** 2) / (2 * ramp) : top * (u - ramp / 2); }; // speeds up, stays even, slows down
export const intoTheHall = {
  k: 'fn', lead: 0.42, dur: 1.12,
  fn: (ctx, u, before, after, t, s) => {
    const p = gardenPlan(s);
    const [x, y, r] = windowSeen(passingEye(t, p), APRIL);
    const share = even(u);
    const now = zoomBetween({ x, y, r }, { x: W / 2, y: H / 2, r: FULL }, share);
    const deep = Math.exp(mix(Math.log(r / 330), 0, Math.min(1, 1.1 * share))); // the hall lies far behind the glass, so it grows more slowly than the window
    if (now.r > FULL * 0.985) return after(ctx);
    const glass = (c, pane) => {
      c.save();
      c.beginPath();
      pane.path.forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px, py));
      c.closePath();
      c.clip();
      c.globalAlpha *= s2(lin(0, 0.26, u));
      scaled(c, pane.x, pane.y, (deep * pane.r) / now.r, (q) => { q.translate(-W / 2, -H / 2 + 60 * (1 - share)); after(q); });
      c.restore();
      // the frame closes tightly round the glass, or the light behind it shows as a hairline
      c.save();
      c.globalAlpha *= s2(lin(0, 0.26, u));
      c.beginPath();
      pane.path.forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px, py));
      c.closePath();
      [c.strokeStyle, c.lineWidth, c.lineJoin] = ['#22287a', (5 * pane.r) / now.r, 'round'];
      c.stroke();
      c.restore();
    };
    through(ctx, { x, y, r }, now, (c) => clarksGarden(c, t, s, { glass, glow: 1 - s2(lin(0.02, 0.45, u)), passed: s2(lin(0.45, 0.85, u)) }));
  },
};
