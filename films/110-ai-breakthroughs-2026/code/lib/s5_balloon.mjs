// E.01 to E.03: the meadow before sunrise. The balloon still hangs on its rope, the last one climbs in, and you pull the handle.
import {
  art, bk, form, H, halo, limb, lin, mix, mixHex, osc, personS, personT, prng, rgba, rrPts, s2, scaled, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { B, balloon, crew, onRung } from './balloon.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { arm, blade, contact, gloom, heaps, heard, inside, still, way } from './s5_parts.mjs';
import { earlyScene, PAGE, WORD_SCALE, wordInGold } from './s5_dawn.mjs';
import { star } from './star.mjs';

export const HORIZON = 742;
const SUN = '#ffe3a0';

const times = (s) => {
  const w = heard(s);
  return {
    a: s.r('E.01'), early: w('early', 'E.01'), fly: w('too', 'E.01') + 0.3, b: s.r('E.02'), right: w('right', 'E.02'), all: w('everybody', 'E.02'),
    c: s.r('E.03'), pull: w('subscribe', 'E.03') + 0.3, stay: w('stay', 'E.03'), until: w('until', 'E.03'), e: s.r('E.04'),
  };
};

// ── the morning sky ──
const WISPS = [[300, 420, 330, 13], [1500, 330, 420, 15], [860, 560, 520, 11], [1700, 610, 380, 9], [120, 640, 300, 8], [1130, 180, 260, 10]];
/** The blue in which the sky ends at the top */
export const DEEP = '#1a2b66';
/** The sky over the horizon at y = HORIZON + 100 of this picture. It begins 100 px above and left of the screen */
export const dawnSky = () => art('5 dawn sky', W + 200, HORIZON + 100, (c) => {
  const low = HORIZON + 100;
  form(c, [[0, 0], [W + 200, 0], [W + 200, low], [0, low]], '#725490', sh(0, 90, 0, 660, DEEP, 1), sh(0, low - 60, 0, 420, '#d58590', 1), sh(0, low - 8, 0, low - 200, '#f9bf7c', 1));
  halo(c, 900, low, 820, '#ffe0a0', 0.7, { flat: 0.42, grain: 0.3 });
  for (const [x, y, wide, thick] of WISPS) {
    const line = Array.from({ length: 12 }, (_, i) => [x + 100 + (i / 11 - 0.5) * 2 * wide, y + 100 + 9 * Math.sin(i * 0.9 + x)]);
    form(c, limb(line, line.map((_, i) => 0.6 + thick * Math.sin((Math.PI * i) / 11) ** 1.4)), mixHex('#8d83bb', '#f7b795', lin(150, 600, y)), sh(0, y + 100 + thick, 0, y + 100 - thick, '#7d68a4', 0.5), sh(0, y + 92, 0, y + 104 + thick, '#ffe2b0', 0.6));
  }
}, 1);

const DARK = '#1d3350';
const far = (x) => HORIZON - 16 - 22 * Math.exp(-(((x - 380) / 300) ** 2)) - 14 * Math.exp(-(((x - 1650) / 260) ** 2)) + 3 * Math.sin(x * 0.02);
const near = (x) => HORIZON + 40 + 14 * Math.sin(x * 0.0031 + 0.6) - 0.012 * x;
/** The meadow, dark, only its edges catch the light */
const meadow = () => art('5 dawn meadow', W + 200, 460, (c) => {
  c.translate(100, 80 - HORIZON);
  const edge = (f) => [...Array.from({ length: 80 }, (_, i) => [i * 28 - 110, f(i * 28 - 110)]), [W + 120, H + 60], [-120, H + 60]];
  form(c, edge(far), '#8a6a94', sh(0, HORIZON - 40, 0, HORIZON + 24, '#f0b090', 0.7));
  const random = prng(61);
  heaps(c, Array.from({ length: 74 }, () => { const x = random() * 2120 - 100; return { x, y: far(x) + 9, r: mix(7, 20, random()) }; }), '#74598c', (q, { x, y, r }) => { q.moveTo(x + r, y); q.ellipse(x, y, r, r * 1.05, 0, 0, 7); });
  form(c, edge((x) => HORIZON + 6 + 5 * Math.sin(x * 0.006)), '#5d6a7c', sh(0, HORIZON, 0, HORIZON + 56, '#f2bd8e', 0.8));
  form(c, edge(near), '#35566a', sh(0, HORIZON + 30, 0, HORIZON + 170, '#c9a283', 0.72), sh(0, H, 0, HORIZON + 90, DARK, 0.95));
  const tufts = Array.from({ length: 700 }, () => { const v = random() ** 0.7; const x = random() * 2120 - 100; return { x, y: mix(HORIZON + 56, H + 20, v), size: mix(0.3, 2, v), bend: random() - 0.4, tone: random() }; }).filter(({ x, y }) => y > near(x) + 10).sort((a, b) => a.y - b.y);
  for (let k = 0; k < 3; k++) heaps(c, tufts.filter(({ tone }) => Math.floor(tone * 3) === k), rgba(['#d8b391', '#2a4c5e', '#5f7f7a'][k], [0.5, 0.8, 0.6][k]), (q, { x, y, size, bend }) => { for (const d of [-1, 0, 1]) blade(q, x + 7 * d * size, y, (22 + 9 * (1 - Math.abs(d))) * size, (9 * d + 16 * bend) * size, 2.4 * size); });
}, 1);

// ── the lens: from the grass up to the basket ──
const [K0, K1] = [50, 280];
const FAR_AT = [1250, 758];
const NEAR_AT = [1190, 926];
const FIX = [0, 1].map((i) => (FAR_AT[i] * K1 - NEAR_AT[i] * K0) / (K1 - K0));
function lens(t, m) {
  const fly = s2(lin(m.fly, m.fly + 1.15, t));
  const push = mix(0.12, 0.05, fly) * s2(lin(m.a - 0.4, m.fly + 0.4, t)) + 0.04 * s2(lin(m.b + 0.4, m.c + 0.6, t));
  const k = Math.exp(mix(Math.log(K0), Math.log(K1), fly)) * (1 + push);
  const share = (k - K0) / (K1 - K0);
  return { k, z: k / K0, on: ([x, y]) => [FIX[0] + (x - FIX[0]) * (k / K0), FIX[1] + (y - FIX[1]) * (k / K0)], at: [mix(FAR_AT[0], NEAR_AT[0], share), mix(FAR_AT[1], NEAR_AT[1], share)], fly, back: 1 + 0.42 * fly + 0.3 * push };
}

// ── the peg right in front of the lens ──
const PEG = [330, 826];
const peg = () => art('5 dawn peg', 420, 420, (c) => {
  form(c, [[132, 56], [262, 34], [286, 420], [122, 420]], '#5b4152', sh(300, 0, 150, 0, '#ffd59a', 0.75), sh(100, 0, 190, 0, '#231a38', 0.8), sh(0, 420, 0, 200, '#1c2440', 0.8));
  form(c, (q) => q.ellipse(197, 46, 66, 19, -0.17, 0, 7), '#c79a7c', sh(270, 30, 150, 60, '#ffe6b8', 0.8));
  for (const r of [44, 28, 13]) { c.beginPath(); c.ellipse(197, 46, r, r * 0.29, -0.17, 0, 7); c.lineWidth = 2.5; c.strokeStyle = rgba('#7a4f4e', 0.7); c.stroke(); }
  for (let i = 0; i < 4; i++) { // the rope is wound round it
    const y = 128 + i * 31;
    form(c, limb([[118, y - 8], [196, y + 13], [292, y - 12]], [16, 17, 16]), '#b08a5c', sh(0, y + 20, 0, y - 8, '#4a3244', 0.8), sh(296, y, 210, y, '#ffe2a2', 0.8));
    for (let n = 0; n < 9; n++) { const x = 132 + n * 19; const dip = 13 * (1 - ((x - 200) / 90) ** 2); form(c, limb([[x - 6, y + dip - 17], [x + 7, y + dip + 11]], [1.8, 1.8]), rgba('#5a3d3c', 0.6)); }
  }
}, 1.6);

/** The rope from the basket to the peg, thicker and thicker towards us. tight 0..1 */
function rope(ctx, cam, t, tight) {
  const end = cam.on([PEG[0] + 74, PEG[1] - 62]);
  const from = [cam.at[0] + 0.62 * cam.k, cam.at[1] - 0.03 * cam.k];
  const sag = mix(96, 14, tight) * cam.z + 4 * osc(t, 2.6, 1) * cam.z;
  const count = 60;
  const line = Array.from({ length: count + 1 }, (_, i) => { const u = i / count; const v = u ** 1.7; return [mix(from[0], end[0], v), mix(from[1], end[1], v) + 4 * v * (1 - v) * sag]; });
  const wide = line.map((_, i) => mix(1.5, 15, (i / count) ** 3.2) * cam.z);
  form(ctx, limb(line, wide), '#a98660', sh(0, end[1] + 40, 0, end[1] - 60, '#6a4a54', 0.5));
  const strands = [];
  for (let i = 34; i < count; i += 0.5) { const [a, b] = [Math.floor(i), Math.min(count, Math.floor(i) + 1)]; const f = i - a; strands.push({ x: mix(line[a][0], line[b][0], f), y: mix(line[a][1], line[b][1], f), r: wide[a] }); }
  heaps(ctx, strands, rgba('#f7d79a', 0.6), (q, { x, y, r }) => { q.moveTo(x - 0.7 * r, y - 0.75 * r); q.lineTo(x - 0.3 * r, y - 0.85 * r); q.lineTo(x + 0.6 * r, y + 0.5 * r); q.lineTo(x + 0.2 * r, y + 0.55 * r); });
}

// ── who is in, who comes ──
const inBasket = (t, warm) => [
  [0.05, { ...WHO.doctor, turn: 0.2 }], [1.72, { ...WHO.lang, turn: -0.5 }], [0.62, { ...WHO.samuel, turn: -0.6 }, { tall: 1.8 }], [1.2, { ...WHO.chemist, turn: -0.4 }, { tall: 1.62 }],
].map(([x, who, more]) => [x, { ...who, nod: 0.05 * osc(t, 2.4, x * 3), shade: mix(0.85, 0.55, warm) }, more]);
/** In a figure's own measure (1000 = its height) at x, y metres, bent forwards by `bow` radians. flip = it looks to the left. to() turns a place in metres into that measure */
const figure = (c, x, y, tall, flip, bow, draw) => scaled(c, x, y, tall / 1000, (q) => {
  if (flip) q.scale(-1, 1);
  q.rotate(bow);
  const [cos, sin] = [Math.cos(bow), Math.sin(bow)];
  draw(q, ([mx, my]) => {
    const [px, py] = [((flip ? -1 : 1) * (mx - x) * 1000) / tall, ((my - y) * 1000) / tall];
    return [px * cos + py * sin, py * cos - px * sin];
  });
});

const SHE = { tall: 1.6, look: WHO.withStick.look, hair: WHO.withStick.hair };
const YOU = { x: [-1.08, -0.72], tall: 1.74 }; // at the edge, and one step back when she needs the room
/** Where she is: x, y of her feet in metres, over = she is past the rim, turned = towards us, held = your hands hold each other */
function climb(t, m) {
  const up = s2(lin(m.b - 0.1, m.b + 0.6, t));
  const lift = s2(lin(m.right - 0.25, m.right + 0.28, t));
  const down = s2(lin(m.right + 0.2, m.right + 0.72, t));
  const [low, high] = [onRung(2), onRung(1)];
  const x = mix(mix(low[0], high[0], up), -1.58, s2(lin(m.right - 0.15, m.right + 0.5, t)));
  const y = mix(mix(mix(low[1], high[1], up), -1.32, lift), -0.12, down);
  return { x: x - 0.06 * (1 - lift), y, over: t > m.right + 0.24, turned: s2(lin(m.right + 0.62, m.right + 1.0, t)), held: s2(lin(m.b + 0.15, m.b + 0.62, t)) * (1 - s2(lin(m.right + 0.55, m.right + 0.95, t))), step: up * 0.5 + 0.3 * lift, bow: 0.05 + 0.2 * up * (1 - down) };
}
const yourPlace = (t, m) => mix(...YOU.x, s2(lin(m.right + 0.25, m.right + 0.75, t)));
const yourBow = (t, m) => 0.2 * s2(lin(m.fly + 0.35, m.b + 0.35, t)) * (1 - s2(lin(m.right + 0.5, m.right + 1.0, t)));
/** Both shoulders in metres, a bent back carries them forwards, and the place halfway between them where the hands meet */
function meeting(t, m) {
  const she = climb(t, m);
  const hers = [she.x + 0.764 * SHE.tall * Math.sin(she.bow), she.y - 0.764 * SHE.tall * Math.cos(she.bow)];
  const bow = yourBow(t, m);
  const yours = [yourPlace(t, m) - 0.764 * YOU.tall * Math.sin(bow), -0.12 - 0.764 * YOU.tall * Math.cos(bow)];
  return { hers, yours, at: [mix(hers[0], yours[0], 0.48), mix(hers[1], yours[1], 0.48)] };
}
function woman(c, t, m, light) {
  const she = climb(t, m);
  const { look, hair } = SHE;
  if (she.turned > 0) {
    personT(c, she.x, she.y, SHE.tall, { look, hair, t, u: she.turned, side: 1, ...light });
    return;
  }
  figure(c, she.x, she.y, SHE.tall, false, she.bow, (q, to) => {
    const meet = to(meeting(t, m).at);
    const free = [150, -690 + 30 * she.held];
    arm(q, look, [14, -764], [mix(free[0], meet[0], she.held), mix(free[1], meet[1], she.held)], { far: true, bend: 1, rim: -1, lit: 0.5 });
    personS(q, 0, 0, 1000, { look, hair, t, arms: 'none', ph: 0.1 + she.step, amp: 0.55 * (1 - s2(lin(m.right + 0.3, m.right + 0.6, t))), nod: -0.12, ...light });
    // the stick hangs on her arm, the hand holds the ladder and then the rim
    const grip = she.over ? [120, -520] : [mix(120, 170, she.step), mix(-560, -600, she.step)];
    const swing = 0.12 * osc(t, 1.1, 2) + 0.1;
    q.save();
    q.translate(grip[0] - 74, grip[1] + 26);
    q.rotate(swing);
    form(q, limb([[34, 10], [30, -26], [0, -38], [-24, -14], [-22, 60], [-14, 470]], [11, 11, 11, 11, 11, 9]), '#6a3f2c', sh(-40, 0, 0, 0, '#ffd9a0', 0.8));
    q.restore();
    arm(q, look, [-10, -762], grip, { bend: 1, rim: -1, lit: 0.8 });
  });
}
/** You at the edge of the basket, bent over the rim, your hand out for her */
function helper(c, t, m, light) {
  const she = climb(t, m);
  const { look, hair } = WHO.you;
  const stretch = s2(lin(m.fly + 0.35, m.b + 0.35, t));
  const back = s2(lin(m.right + 0.6, m.right + 1.1, t));
  figure(c, yourPlace(t, m), -0.12, YOU.tall, true, yourBow(t, m), (q, to) => {
    const meet = to(meeting(t, m).at);
    const wait = [mix(150, 330, stretch), mix(-560, -760, stretch)];
    const target = [mix(wait[0], meet[0], she.held), mix(wait[1], meet[1], she.held)];
    const hands = [mix(target[0], 150, back), mix(target[1], -640, back)];
    arm(q, look, [14, -764], [mix(180, 205, stretch), -668], { far: true, bend: 1, rim: 1, lit: 0.4 });
    personS(q, 0, 0, 1000, { look, hair, t, arms: 'none', nod: -0.1 * stretch, l: light.r, r: light.l, shade: light.shade });
    arm(q, look, [-10, -762], hands, { bend: 1, rim: 1, lit: 0.95 });
  });
}

// ── E.01 and E.02 ──
export function balloonScene(ctx, t, s) {
  const m = times(s);
  const cam = lens(t, m);
  const { k, at, fly } = cam;
  const dawn = s2(lin(m.a - 0.2, m.all + 0.5, t));
  const drop = 236 * fly;
  const layer = (depth, draw) => { // what lies far away grows less
    const zoom = 1 + (cam.back - 1) * depth;
    ctx.save();
    ctx.translate(FIX[0], HORIZON + drop);
    ctx.scale(zoom, zoom);
    ctx.translate(-FIX[0], -HORIZON);
    draw();
    ctx.restore();
  };
  layer(0.8, () => {
    ctx.fillStyle = DEEP;
    ctx.fillRect(-400, -500, W + 800, 402);
    ctx.drawImage(dawnSky(), -100, -100);
    const on = (i) => 1 - s2(lin(m.a + 0.35 + 0.085 * ((i * 11) % 29), m.a + 1.15 + 0.085 * ((i * 11) % 29), t)); // one after the other goes out in the light
    const left = 1 - s2(lin(m.early, m.fly + 0.6, t));
    if (left > 0) { ctx.save(); ctx.globalAlpha *= mix(0.25, 1, left); star(ctx, 520, 300, 224, { t, on, middle: left, lines: 0.55 * left, power: 0.9 }); ctx.restore(); }
    halo(ctx, 700, HORIZON + 6, 760, SUN, 0.5 + 0.5 * dawn, { flat: 0.3, grain: 0.3 });
    halo(ctx, 700, HORIZON + 14, 250 + 90 * dawn, '#fff3cc', 0.9 * dawn, { grain: 0.15 });
  });
  layer(1.6, () => {
    ctx.drawImage(meadow(), -100, HORIZON - 80);
    for (const [x, y, r, a] of [[300, 790, 520, 0.36], [1150, 800, 620, 0.3], [1700, 772, 460, 0.34]]) halo(ctx, x + 14 * osc(t, 7, x), y, r, '#f6c3a6', a, { flat: 0.1, grain: 0.3 });
  });

  const light = { l: mix(0.45, 1, dawn), r: 0.12, shade: mix(0.95, 0.7, dawn) };
  // the ground right under it: its shadow, and two who wave
  const ground = 0.62; // metres below the basket
  if (fly < 0.9) {
    ctx.save();
    ctx.translate(...at);
    ctx.scale(k / 1000, k / 1000);
    halo(ctx, 900, ground * 1000 + 60, 3600, '#15233f', 0.75, { flat: 0.07, op: 'source-over', grain: 0.2 });
    ctx.restore();
  }
  const flame = 0.22 + 0.06 * osc(t, 0.7);
  balloon(ctx, ...at, k, {
    t, sway: 0.012 * osc(t, 3.8), l: light.l, r: 0.08, sun: SUN, deep: '#84455a', flame, glow: 0.12, full: 0.86, ladder: 1.75,
    people: (c) => {
      crew(c, t, inBasket(t, dawn), light);
      helper(c, t, m, light);
      if (climb(t, m).over) woman(c, t, m, light);
    },
    inFront: (c) => {
      if (!climb(t, m).over) woman(c, t, m, light);
    },
  });
  if (fly > 0.3) halo(ctx, 760, 860, 760, SUN, 0.42 * s2(lin(m.all - 0.4, m.all + 0.1, t)), { grain: 0.3 }); // the first sun falls on the words
  rope(ctx, cam, t, 0.12);
  if (cam.z < 3.4) {
    const [px, py] = cam.on(PEG);
    contact(ctx, px + 4, py + 190 * cam.z, 210 * cam.z, '#0e1a34', 0.8);
    ctx.drawImage(peg(), px - 197 * cam.z, py - 90 * cam.z, 420 * cam.z, 420 * cam.z);
  }
  gloom(ctx, 1080, 520, { a: 0.62, near: 420, far: 1350, tone: '#363a7c' }); // it is still early
  // grass right in front of the lens, with dew on it
  const gone = 700 * s2(lin(0, 0.6, fly));
  if (gone >= 690) return;
  const random = prng(37);
  ctx.save();
  ctx.translate(0, gone);
  for (let row = 0; row < 3; row++) {
    const list = Array.from({ length: 64 }, () => { const x = random() * (W + 200) - 100; return { x, long: mix(60, 250, random() ** 1.8) * mix(0.42, 1, s2(lin(260, 520, Math.abs(x - 400)))), p: random() * 6 }; });
    const bend = (p) => 24 * osc(t, 2.9, p) + 22;
    heaps(ctx, list, ['#12243f', '#1b3850', '#2d5563'][row], (q, { x, long, p }) => blade(q, x, H + 30, long + 30, bend(p), 9));
    heaps(ctx, list.filter((_, i) => i % 5 === 0), '#ffe9bc', (q, { x, long, p }) => { q.moveTo(x + bend(p) + 4, H - long); q.arc(x + bend(p), H - long, 4, 0, 7); });
  }
  ctx.restore();
}

// ── S.15 ⇒ E.01: EARLY is drawn out until it is the streak of gold on the horizon, and there the night opens ──
export const wordToHorizon = way(0.2, 1.2, (ctx, u, { after, t, s }) => {
  const thin = s2(lin(0, 0.56, u));
  const open = s2(lin(0.46, 1, u));
  const old = still(0, (c) => earlyScene(c, t, s, { word: 0 }));
  const [x, y] = [mix(PAGE.x, 960, thin), mix(PAGE.y, HORIZON, thin)];
  if (open <= 0) ctx.drawImage(old, 0, 0);
  else {
    ctx.drawImage(still(1, after), 0, 0);
    const [up, down] = [open * (HORIZON + 40), open * (H - HORIZON + 40)];
    ctx.drawImage(old, 0, 0, W, HORIZON, 0, -up, W, HORIZON);
    ctx.drawImage(old, 0, HORIZON, W, H - HORIZON, 0, HORIZON + down, W, H - HORIZON);
    const edge = s2(lin(0.46, 0.6, u)) * (1 - s2(lin(0.7, 1, u)));
    for (const [at, side] of [[HORIZON - up, -1], [HORIZON + down, 1]]) form(ctx, [[-80, at], [W + 80, at], [W + 80, at + side * 90], [-80, at + side * 90]], null, sh(0, at, 0, at + side * 90, '#ffd98a', 0.9 * edge));
  }
  halo(ctx, x, y, mix(420, 1300, thin), GOLD.light, 0.75 * Math.sin(Math.PI * lin(0, 0.95, u)), { flat: mix(0.6, 0.12, thin), grain: 0.25 });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.62, 0.9, u));
  ctx.translate(x, y);
  const k = WORD_SCALE;
  ctx.scale(k * mix(1, 7.5, thin ** 1.6), k * mix(1, 0.05, thin));
  wordInGold(ctx, s);
  ctx.restore();
}, [true, true]);

// ── E.03: straight up into the balloon ──
const EYE = { x: 960, y: 322, r: 640, flat: 0.93 }; // the ring of the mouth
const BAR = { y: 668, long: 1560, high: 122 };
const CLOTH = ['#f0b338', '#dc9627'];
const COATS = ['#2f6fb4', '#6a3a78', '#1f6a5a', '#35457f', '#8a4a5c', '#4b7fae', '#5f6d36', '#54418a'];
const PIECES = 20;

function gold(ctx, t, tight, power) {
  const { x, y, r, flat } = EYE;
  const on = (share, dist, i) => { // a seam from the crown down to the mouth. Limp cloth hangs in waves
    const angle = share * 2 * Math.PI - Math.PI / 2 + (1 - tight) * 0.075 * Math.sin(dist * 7 + i * 2.1 + t * 1.6) * Math.sin(Math.PI * dist);
    return [x + r * dist * Math.cos(angle), y + r * flat * dist * Math.sin(angle)];
  };
  const steps = 14;
  const seam = (i) => Array.from({ length: steps + 1 }, (_, k) => on(i / PIECES, k / steps, i % PIECES));
  const seams = Array.from({ length: PIECES + 1 }, (_, i) => seam(i));
  inside(ctx, (q) => q.ellipse(x, y, r, r * flat, 0, 0, 7), (c) => {
    c.fillStyle = CLOTH[0];
    c.fillRect(0, -400, W, 1500);
    for (let i = 0; i < PIECES; i++) {
      const [a, b] = [seams[i], seams[i + 1]];
      if (i % 2) form(c, [...a, ...b.toReversed()], CLOTH[1]);
      form(c, [...a.slice(6, 8), ...b.slice(6, 8).toReversed()], COATS[i % COATS.length]); // the ring of patches, one for each coat
      // every piece of cloth is a pillow: dark in the seam, less when it is full
      const mid = on((i + 0.62) / PIECES, 1, i);
      form(c, [...a, mid, on((i + 0.3) / PIECES, 0.5, i)], rgba('#7a3f1c', mix(0.4, 0.17, tight)));
    }
    form(c, (q) => q.ellipse(x, y, r, r * flat, 0, 0, 7), null, (q) => { // deep at the mouth, bright at the crown
      const g = q.createRadialGradient(x, y, r * 0.2, x, y, r);
      g.addColorStop(0, rgba('#8a3c24', 0)); g.addColorStop(0.62, rgba('#8a3c24', mix(0.32, 0.1, power))); g.addColorStop(1, rgba('#4a1d2a', 0.78));
      q.fillStyle = g; q.fillRect(x - r, y - r, 2 * r, 2 * r);
    });
    halo(c, x, y - 20, mix(430, 700, power), AMBER.light, mix(0.42, 0.85, power), { grain: 0.3 });
    halo(c, x, y - 20, mix(170, 330, power), '#fff6d2', mix(0.5, 1, power), { grain: 0.2 });
  });
  // the ring that holds the cloth open
  ctx.beginPath();
  ctx.ellipse(x, y, r + 8, (r + 8) * flat, 0, 0, 7);
  ctx.lineWidth = 30; ctx.strokeStyle = '#54293a'; ctx.stroke();
  ctx.lineWidth = 8; ctx.strokeStyle = mixHex('#c98a4a', '#ffe2a0', power); ctx.stroke();
}
function burner(ctx, t, power) {
  const { x } = EYE;
  const y = EYE.y - 20;
  for (const [ax, ay] of [[-1, 0.42], [1, 0.42], [-1, -0.5], [1, -0.5]]) form(ctx, limb([[x + ax * 590, y + ay * 560], [x + ax * 66, y + ay * 50]], [15, 9]), '#3a2f58', sh(x, y, x + ax * 420, y + ay * 400, '#ffc06a', mix(0.4, 0.95, power)));
  // the flame, seen from below: tongues of fire that shoot away from us, longer and longer
  const flicker = 1 + 0.07 * Math.sin(t * 31) + 0.05 * Math.sin(t * 47);
  for (const [size, colour, turn, thin] of [[300, rgba('#ff9438', 0.7), 0, 0.17], [226, '#ffbd52', 0.31, 0.2], [148, '#fff0b8', 0.12, 0.26]]) {
    heaps(ctx, Array.from({ length: 11 }, (_, i) => ({ a: (i / 11) * 2 * Math.PI + turn + 0.05 * Math.sin(t * 9 + i * 2), d: size * mix(0.34, 1, power) * flicker * (0.82 + 0.2 * Math.sin(t * 19 + i * 2.7)) })), colour, (q, { a, d }) => {
      const [cx, sy] = [Math.cos(a), Math.sin(a)];
      const at = (far2, side) => [x + d * (far2 * cx - side * sy), y + 0.95 * d * (far2 * sy + side * cx)];
      q.moveTo(x, y);
      q.bezierCurveTo(...at(0.25, -thin * 1.7), ...at(0.66, -thin * 1.1), ...at(1, 0.06));
      q.bezierCurveTo(...at(0.62, thin * 1.2), ...at(0.25, thin * 1.7), x, y);
    });
  }
  halo(ctx, x, y, 130 + 90 * power, '#fffbe6', 0.5 + 0.5 * power, { grain: 0.1 });
  // the burner itself: two pipes in a cross, on every end a nozzle that glows
  const ends = [[-74, -30], [74, -30], [-74, 34], [74, 34]];
  for (const [i, j] of [[0, 3], [1, 2]]) form(ctx, limb([[x + ends[i][0], y + ends[i][1]], [x + ends[j][0], y + ends[j][1]]], [13, 13]), '#33284e', sh(x, y - 50, x, y + 6, '#ffb768', 0.6));
  for (const [dx, dy] of ends) {
    form(ctx, (q) => q.ellipse(x + dx, y + dy, 27, 24, 0, 0, 7), '#33284e', sh(x + dx, y + dy - 28, x + dx, y + dy - 4, '#ffb768', 0.6));
    form(ctx, (q) => q.ellipse(x + dx, y + dy, 15, 13, 0, 0, 7), mixHex('#a8562c', '#fff0c0', power));
  }
  form(ctx, rrPts(x - 24, y - 19, 48, 42, 10), '#4a3b68', sh(x, y - 24, x, y + 8, '#ffcf8c', 0.6));
}
/** The beam that you pull, with its word, hung on two chains */
function handle(ctx, y, power) {
  const { long, high } = BAR;
  for (const side of [-1, 1]) {
    const [from, to] = [[EYE.x + side * 58, EYE.y + 34], [EYE.x + side * 372, y - high / 2 + 6]];
    const links = 13;
    for (let i = 0; i < links; i++) {
      const u = (i + 0.5) / links;
      const size = mix(10, 23, u);
      ctx.save();
      ctx.translate(mix(from[0], to[0], u), mix(from[1], to[1], u));
      ctx.rotate(Math.atan2(to[1] - from[1], to[0] - from[0]));
      ctx.lineWidth = size * 0.42;
      for (const [colour, off] of [['#3a2440', 0], [mixHex('#b9835a', '#ffe0a0', power), -size * 0.12]]) {
        ctx.strokeStyle = colour;
        ctx.beginPath();
        ctx.ellipse(0, off, size, i % 2 ? size * 0.2 : size * 0.62, 0, 0, 7);
        ctx.stroke();
        ctx.lineWidth = size * 0.2;
      }
      ctx.restore();
    }
  }
  const [x0, x1, top, low] = [EYE.x - long / 2, EYE.x + long / 2, y - high / 2, y + high / 2];
  form(ctx, rrPts(x0, top, long, high, high / 2), '#5a2f33', sh(0, top - 6, 0, top + 52, mixHex('#d08a4c', '#ffd68a', power), 0.95), sh(0, low + 8, 0, low - 60, '#241430', 0.85),
    (q) => { for (let i = 0; i < 7; i++) form(q, limb([[x0, top + 16 + i * 15], [EYE.x, top + 12 + i * 16 + 7 * Math.sin(i * 2)], [x1, top + 18 + i * 15]], [1.4, 2.6, 1.4]), rgba('#2a1628', 0.35)); });
  for (const side of [-1, 1]) form(ctx, rrPts(EYE.x + side * 372 - 24, top - 8, 48, high + 16, 14), '#6d5a86', sh(0, top - 10, 0, top + 50, '#ffe0a8', 0.9), sh(0, low + 10, 0, low - 50, '#221a40', 0.8));
  const fit = 100;
  const wide = widthOf(ctx, 'SUBSCRIBE', { size: fit, sp: 9 });
  for (const [dy, colour] of [[4, '#2a1226'], [0, mixHex('#ffd98c', '#fff3c4', power)]]) type(ctx, 'SUBSCRIBE', EYE.x - wide / 2 + 4, y + 35 + dy, { size: fit, sp: 9, color: colour });
}

const GRIPS = [
  { who: WHO.withStick, x: -688, side: 'left', from: [40, 1500], when: 0.1, size: 268, turn: -8 },
  { who: WHO.doctor, x: 688, side: 'right', from: [1880, 1500], when: 0.3, size: 268, turn: 8 },
  { who: WHO.you, x: -486, side: 'left', from: [250, 1560], size: 318, turn: -4 },
  { who: WHO.you, x: 486, side: 'right', from: [1670, 1560], size: 318, turn: 4 },
];
/** The sky round the ring. tug 0..1 = how far the balloon pulls away */
function morning(ctx, tug) {
  ctx.fillStyle = DEEP;
  ctx.fillRect(-100, -900, W + 200, 1192); // it goes on above the picture, for the way out
  ctx.drawImage(dawnSky(), -100, 290 - 40 * tug);
  form(ctx, [[-90, -900], [W + 90, -900], [W + 90, H + 90], [-90, H + 90]], null, sh(960, -100, 960, 420, '#223074', 0.6));
}
/** lines 0..1 = how far its own sky and lines are there: below 1 the sky is painted by the way into it. grip 0..1 = how far your hands have come to the handle */
export function pullScene(ctx, t, s, { lines = 1, grip = 1 } = {}) {
  const m = times(s);
  const power = s2(lin(m.pull, m.pull + 0.4, t)) * (0.86 + 0.14 * s2(lin(m.until - 0.1, m.until + 0.5, t)));
  const tight = s2(lin(m.pull + 0.1, m.pull + 1.5, t));
  const pull = 92 * bk(lin(m.pull - 0.05, m.pull + 0.45, t), 1.1) + osc(t, 9, 0, 5) * tight;
  const tug = s2(lin(m.until, m.until + 0.7, t)); // it wants to go
  ctx.save();
  ctx.translate(960, 420);
  ctx.scale(1 + 0.05 * tug, 1 + 0.05 * tug);
  ctx.translate(-960 + osc(t, 3, 0, 30) * tug, -420 + 12 * tug + osc(t, 3, 1, 36) * tug);
  if (lines >= 1) morning(ctx, tug);
  ctx.save();
  ctx.globalAlpha *= lines;
  for (const side of [-1, 1]) for (const [a, x, y] of [[0.36, 1120, 1240], [-0.3, 1120, -260]]) { // the lines run from the ring down to us
    const from = [EYE.x + side * EYE.r * Math.cos(a), EYE.y + EYE.r * EYE.flat * Math.sin(a)];
    form(ctx, limb([from, [EYE.x + side * x, y]], [7, 21]), '#7a4a34', sh(EYE.x + side * 1120, y, ...from, '#2a1a3c', 0.75), sh(...from, EYE.x + side * 1000, from[1], '#ffcf8a', 0.6));
  }
  ctx.restore();
  gold(ctx, t, tight, power);
  burner(ctx, t, power);
  const y = BAR.y + pull;
  halo(ctx, 960, y + 60, 900, '#1f1230', 0.45, { flat: 0.22, op: 'source-over', grain: 0.2 });
  handle(ctx, y, power);
  GRIPS.forEach(({ who, x, side, from, when, size, turn }, i) => {
    const come = when === undefined ? grip : xo(lin(m.stay + when - 0.15, m.stay + when + 0.45, t));
    if (come <= 0) return;
    const hold = s2(lin(0.55, 1, come));
    const at = [EYE.x + x + (1 - come) * (from[0] - EYE.x - x) * 0.4, y + 34 + (1 - come) * 560];
    hand(ctx, ...at, size, { look: who.look, side, pose: mixPose(POSE.reach, POSE.fist, hold), yaw: 180, pitch: 12, roll: turn, elbow: [from[0], from[1] + pull * 0.5], t: t + i, l: side === 'left' ? 0.2 : 0.7, r: side === 'left' ? 0.7 : 0.2, top: mix(0.55, 1, power), shade: 0.85 });
  });
  halo(ctx, 960, 300, 1200, AMBER.light, 0.16 * power, { grain: 0.4 });
  gloom(ctx, 960, 400, { a: 0.85 * s2(lin(0.6, 1, lines)), near: 330, far: 1150, tone: '#4a2f62' }); // the fire is the lamp in here
  ctx.restore();
}

// ── E.02 ⇒ E.03: up through the mouth of the balloon ──
export const upIntoIt = way(0.6, 1.05, (ctx, u, { before, t, s, next }) => {
  const cam = lens(t, times(s));
  const go = s2(u);
  const mouth = [cam.at[0], cam.at[1] + B.mouth * cam.k];
  const rx = Math.exp(mix(Math.log(0.82 * cam.k), Math.log(EYE.r), go));
  const zoom = rx / (0.82 * cam.k);
  const ry = rx * mix(0.24, EYE.flat, s2(lin(0, 0.85, u)));
  const [x, y] = [mix(mouth[0], EYE.x, go), mix(mouth[1], EYE.y, go)];
  ctx.fillStyle = '#7c4a3a';
  ctx.fillRect(0, 0, W, H);
  ctx.save(); // drawn, not a page: above its upper edge there is more of the balloon
  ctx.translate(x, y);
  ctx.scale(zoom, zoom);
  ctx.translate(-mouth[0], -mouth[1]);
  before(ctx);
  ctx.restore();
  const lines = 0.999 * s2(lin(0.56, 0.84, u));
  if (lines > 0) {
    ctx.save();
    ctx.globalAlpha *= lines;
    morning(ctx, 0);
    ctx.restore();
  }
  ctx.save(); // the ring with the handle, and round it the sky we already had
  ctx.translate(x, y);
  ctx.scale(rx / EYE.r, ry / (EYE.r * EYE.flat));
  ctx.translate(-EYE.x, -EYE.y);
  pullScene(ctx, t, next, { lines, grip: xo(lin(0.62, 0.98, u)) });
  ctx.restore();
});
