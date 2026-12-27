// H.27 to H.30: the chatbots got their mind, now it is his turn. One plate under one light, and a long empty table into the dark.
import { art, circlePts, clamp, even, form, H, lin, mix, mixHex, morph, orb, orbitStage, personS, plate, ring, rgba, s2, sh, type, W, xo } from '../../../../bausatz/index.mjs';
import { joins } from './joins.mjs';
import { strange } from './hook-mind.mjs';
import { settled, sleeve, through } from './hook-parts.mjs';
import { cardAt, CAST, CHINA, cloth, head, lunchbox, matter, mindDisc, oval, part, place, plank, PITCH, SHELL, tableOn, YOURS } from './signs.mjs';

// ── H.27: the bubble ──
const RING = [1190, 412];
const SMALL = 150; // radius of the ring in the bubble
const HEAD = { size: 5.6, x: RING[0] - 20 * 5.6, y: RING[1] + 2 * 5.6 }; // his ear disc lies where the ring is
const night = () => art('bubble night', W + 300, H + 300, (c) => {
  c.drawImage(plate(W + 300, H + 300, (x, y) => clamp(0.9 - Math.hypot((x - 150 - 1100) / 1350, (y - 150 - 430) / 860)), [[0, '#04071f'], [0.45, '#0a1040'], [1, '#1c2a78']], { grain: 0.24 }), 0, 0);
});
const NIGHT = matter('#2b3890', '#8fb6ff', '#0f1650', '#dff6ff');
const BUBBLE = even([[330, 170], [560, 104], [960, 92], [1370, 108], [1566, 190], [1600, 420], [1560, 640], [1380, 724], [960, 742], [640, 738], [520, 770], [392, 884, 1], [404, 716], [296, 610], [264, 400]], 200);
const lamps = (t, s) => { const mind = s.r('H.27') + 1.04; return s2(lin(mind - 0.02, mind + 0.4, t)); };
function bubble(c, t, s, { words = 1 } = {}) {
  const from = s.r('H.27');
  const on = lamps(t, s);
  form(c, BUBBLE.map(([x, y]) => [x + 40, y + 52]), rgba('#03051a', 0.6));
  part(c, BUBBLE, NIGHT, RING, { edge: 0.012, wrap: 0.3, s: 0.35 + 0.65 * on, dark: 0.5 }, on > 0 && orb(...RING, 620, '#4fb9dc', 0.42 * on, 1.1));
  type(c, 'CHATBOTS', 376, 392, { size: 142, color: '#fff0d2', a: lin(from + 0.05, from + 0.3, t) * words });
  type(c, '2022', 376, 606, { size: 232, color: '#fff0d2', a: lin(from + 1.3, from + 1.55, t) * words });
}
/** Three dots like somebody who is typing. They run together and are the ring */
function thinking(c, t, s, r = SMALL) {
  const mind = s.r('H.27') + 1.04;
  const close = s2(lin(mind - 0.42, mind, t));
  if (close < 1) for (let i = 0; i < 3; i++) {
    const hop = Math.max(0, Math.sin(t * 7.5 - i * 0.9)) * (1 - close);
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3 + 3 * close;
    const [x, y] = [mix(RING[0] + (i - 1) * 104, RING[0] + r * 0.8 * Math.cos(a), close), mix(RING[1] - 34 * hop, RING[1] + r * 0.8 * Math.sin(a), close)];
    part(c, oval([x, y], 34), matter('#8f9ce6', '#eaf6ff', '#3a4596', '#ffffff'), [900, 100], { edge: 0.1 });
  }
  const born = s2(lin(mind - 0.12, mind + 0.16, t));
  if (born > 0) mindDisc(c, ...RING, r * (0.72 + 0.28 * born + 0.08 * ring(t - mind - 0.1, 3, 6)), { on: lamps(t, s), who: SHELL.moon, lamp: [700, 0] });
}
const view27 = (t, s) => ({ x: 960, y: 540, s: 1 + 0.012 * Math.max(0, t - s.r('H.27') - 0.7) });
const chatbots = {
  id: 'H.27',
  draw(ctx, t, s) {
    ctx.drawImage(night(), -150, -150);
    through(ctx, view27(t, s), (c) => { bubble(c, t, s); thinking(c, t, s); });
  },
};
/** H.26 to H.27: everything is dark. Where the light went out in his hand, the bubble opens */
strange.out = { k: 'fn', lead: 0.28, dur: 1, fn(ctx, u, before, after, t, s) {
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.6, u));
  ctx.drawImage(night(), -150, -150);
  ctx.restore();
  const go = s2(lin(0.1, 1, u));
  if (go < 0.02) return;
  ctx.translate(1010 * (1 - go), 480 * (1 - go));
  ctx.scale(go, go);
  through(ctx, view27(t, s), (c) => { bubble(c, t, s); thinking(c, t, s); });
} };

// ── H.28: his turn ──
const EYE = [HEAD.x - 66 * HEAD.size, HEAD.y + 22 * HEAD.size];
const YOU = [214, 872, 168]; // where you stand, how tall
const beamTo = [[YOU[0] - 150, YOU[1] + 6], [YOU[0] + 190, YOU[1] + 14]];
const innerBeam = (c, a) => form(c, [[EYE[0] - 18, EYE[1] + 26], [EYE[0] + 6, EYE[1] + 50], [YOU[0] + 96, YOU[1] + 10], [YOU[0] - 70, YOU[1] + 8]], null, sh(EYE[0], EYE[1], YOU[0], YOU[1] + 60, '#fff0c0', 0.5 * a, 0.9));
const beam = (c, a) => {
  if (a <= 0) return;
  form(c, [[EYE[0] - 34, EYE[1] + 14], [EYE[0] + 20, EYE[1] + 66], beamTo[1], beamTo[0]], null, sh(EYE[0], EYE[1], YOU[0], YOU[1] + 120, '#ffd98a', 0.78 * a, 0.9));
  innerBeam(c, a);
};
/** All of H.28 but his head: ground, you, the beam */
function below(c, t, s, a = 1) {
  const from = s.r('H.28');
  const look = s2(lin(from + 0.35, from + 0.95, t));
  const [x, y, h] = YOU;
  form(c, plank(-200, y - 34, 2400, 500), rgba('#080d38', a), sh(900, y - 40, 200, y + 200, '#131c5e', 0.8 * a));
  form(c, oval([x + 20, y + 10], 300, 34), null, orb(x + 20, y + 10, 300, '#ffc777', 0.85 * look * a, 1));
  form(c, [[x - 12, y + 2], [x + 16, y + 2], [x - 130, y + 46], [x - 190, y + 40]], rgba('#050822', 0.8 * look * a));
  c.save();
  c.globalAlpha *= a;
  personS(c, x - 24 * s2(lin(from + 0.5, from + 0.9, t)), y, h, { ...CAST.you, t, nod: mix(0.1, 0.95, look), lean: -0.5 * look, arms: 'down', l: 0.1, r: 0.3 + 0.7 * look });
  c.restore();
}
const giantHead = (c, t, s, a = 1) => {
  const from = s.r('H.28');
  const open = lin(from + 0.25, from + 0.55, t) * (1 - 0.86 * Math.sin(Math.PI * lin(from + 1.72, from + 1.86, t))); // he blinks once
  c.save();
  c.globalAlpha *= a;
  part(c, even([[HEAD.x - 120, HEAD.y + 420, 1], [HEAD.x + 250, HEAD.y + 330, 1], [HEAD.x + 300, 1300, 1], [HEAD.x - 60, 1300, 1]], 60), SHELL.moon.joint, [300, 200], { edge: 0.04 });
  for (const dy of [520, 590, 660]) form(c, plank(HEAD.x - 110, HEAD.y + dy, 400, 10), rgba('#5a72c8', 0.4));
  head(c, HEAD.x, HEAD.y, HEAD.size, { turn: -1, who: SHELL.moon, lamp: [160, -260], eye: open, mind: 1, detail: 1 });
  c.restore();
};
const view28 = (t, s) => ({ x: 960, y: 540, s: 1 + 0.014 * Math.max(0, t - s.r('H.28') - 1) });
const theirs = {
  id: 'H.28',
  draw(ctx, t, s, { look = true } = {}) {
    const from = s.r('H.28');
    ctx.drawImage(night(), -150, -150);
    through(ctx, view28(t, s), (c) => {
      below(c, t, s);
      giantHead(c, t, s);
      if (look) beam(c, xo(lin(from + 0.4, from + 0.85, t)));
      type(c, 'NOW', 92, 300, { size: 268, color: '#fff0d2', a: lin(s.w('getting') - 0.05, s.w('getting') + 0.25, t) });
    });
  },
};
/** H.27 to H.28: the ring does not move. The bubble round it gets a face */
chatbots.out = (next) => ({ k: 'fn', lead: 0.3, dur: 1.25, fn(ctx, u, before, after, t, s) {
  ctx.drawImage(night(), -150, -150);
  const go = s2(lin(0, 0.62, u));
  const grown = s2(lin(0.5, 0.78, u));
  const start = view27(t, s).s;
  through(ctx, { x: 960, y: 540, s: mix(start, view28(t, next.s).s, u) }, (c) => {
    below(c, t, next.s, s2(lin(0.3, 0.8, u)));
    // roughly the outline of his head, turned to the left
    const face = even([[8, -108], [48, -94], [80, -58], [90, 0], [62, 44], [36, 78], [-2, 104], [-36, 108], [-68, 80], [-86, 40], [-92, -4], [-80, -52], [-44, -94]].map(([x, y]) => [HEAD.x + x * HEAD.size, HEAD.y + y * HEAD.size]), 200);
    const left = 1 - lin(0.78, 0.9, u); // the bubble goes only when his head is there
    if (go < 0.02) bubble(c, t, s);
    else if (left > 0) {
      c.save();
      c.globalAlpha *= left;
      part(c, morph(BUBBLE, face, go), { ...NIGHT, ground: '#3a4aa0' }, [mix(RING[0], 160, go), mix(RING[1], -260, go)], { edge: 0.012, wrap: 0.34, dark: 0.5 }, orb(...RING, 620, '#4fb9dc', 0.42 * (1 - go), 1.1));
      type(c, 'CHATBOTS', 376 - 120 * go, 392, { size: 142, color: '#fff0d2', a: 1 - lin(0, 0.3, u) });
      type(c, '2022', 376 - 120 * go, 606, { size: 232, color: '#fff0d2', a: 1 - lin(0, 0.3, u) });
      c.restore();
    }
    if (grown > 0) giantHead(c, t, next.s, grown);
    if (left > 0) {
      c.save();
      c.globalAlpha *= left;
      mindDisc(c, ...RING, mix(SMALL, 40 * HEAD.size, s2(lin(0.05, 0.7, u))), { on: 1, who: SHELL.moon, lamp: [700, 0] });
      c.restore();
    }
    beam(c, xo(lin(next.s.a + 0.4, next.s.a + 0.85, t)));
    type(c, 'NOW', 92, 300, { size: 268, color: '#fff0d2', a: lin(next.s.w('getting') - 0.05, next.s.w('getting') + 0.25, t) });
  });
} });

// ── H.29 and H.30: the table ──
const PLATE_U = 0.66;
const JOB_U = 5.9; // where you stand
const LONG = 11;
const DIM = matter('#262c74', '#6f7ad0', '#0c1140', '#a9b8f0');
const dark = () => art('table dark', W + 200, H + 200, (c) => { c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.75 - Math.hypot((x - 1060) / 1500, (y - 420) / 800)), [[0, '#04061c'], [0.5, '#0a0f3a'], [1, '#18206a']], { grain: 0.22 }), 0, 0); });
/** The looks at the table: at its set place, along it, at you, and straight down on the plate */
const LOOKS = {
  plate: { at: [PLATE_U, -0.1], px: [860, 640], k: 1010, tilt: 0.42, rot: -0.5 },
  job: { at: [JOB_U, 0], px: [1080, 800], k: 560, tilt: 0.24, rot: 0 },
  above: { at: [PLATE_U, -0.08], px: [960, 470], k: 1111, tilt: 1, rot: 0 },
};
const blendLook = (a, b, u) => ({ at: [mix(a.at[0], b.at[0], u), mix(a.at[1], b.at[1], u)], px: [mix(a.px[0], b.px[0], u), mix(a.px[1], b.px[1], u)], k: Math.exp(mix(Math.log(a.k), Math.log(b.k), u)), tilt: mix(a.tilt, b.tilt, b.tilt === 1 ? s2(lin(0.3, 1, u)) : u), rot: mix(a.rot, b.rot, u) });
/** light 0..1 = the lamp over the set place, marks 0..1 = the lines of the measure on the cloth, person 0..1 = you are there */
function longTable(c, t, look, { light = 1, marks = 0, you = null, cone = 1 } = {}) {
  c.drawImage(dark(), -100, -100);
  const S = orbitStage(look);
  const T = tableOn(S, { at: [0, 0], length: LONG, height: 0, lamp: [PLATE_U, 1.6, 0.1] });
  you?.(c, T, 'behind');
  cloth(c, T, { light: DIM, hem: 0.4, sway: t, legs: null });
  // the lamp lights a round piece of the cloth
  const pool = (r, colour, strong) => {
    c.save();
    c.beginPath();
    const at = [T.spot(T.from, -0.48), T.spot(T.to, -0.48), T.spot(T.to, 0.48), T.spot(T.from, 0.48)];
    at.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.clip();
    const [x, y] = T.spot(PLATE_U, -0.04);
    const [wide] = [r * T.k(PLATE_U)];
    const flat = clamp(look.tilt * 1.25, 0.1, 1);
    c.translate(x, y);
    c.scale(1, flat);
    form(c, oval([0, 0], wide), null, orb(0, 0, wide, colour, strong * light, 0.8));
    c.restore();
  };
  if (light > 0 && T.seen(PLATE_U, 900)) { pool(1.15, '#a4637a', 0.9); pool(0.78, '#ffce8a', 0.95); }
  if (marks > 0) for (let i = 0; i <= LONG * 8 / PITCH; i++) {
    const u = (i * PITCH) / 8;
    if (!T.seen(u, 40)) continue;
    const long = i % 8 === 0 ? 0.2 : i % 4 === 0 ? 0.12 : 0.07;
    const w = i % 8 === 0 ? 0.007 : 0.004;
    form(c, [T.spot(u - w, -0.47), T.spot(u + w, -0.47), T.spot(u + w, -0.47 + long), T.spot(u - w, -0.47 + long)], rgba('#ffcf7a', 0.85 * marks * clamp((u - PLATE_U - 0.3) * 2)));
  }
  if (T.seen(PLATE_U, 500)) place(c, T, PLATE_U, { light: 'dusk' });
  if (cone > 0 && T.seen(PLATE_U, 900)) {
    const [x, y] = T.spot(PLATE_U, -0.04);
    const wide = 0.74 * T.k(PLATE_U);
    form(c, [[x + 40, -140], [x + 110, -140], [x + wide, y], [x - wide, y]], null, sh(x, -100, x, y + 120, '#ffe0a0', 0.62 * cone * light, 1));
  }
  you?.(c, T, 'front');
  return T;
}
const question = (c, T, a = 1, up = 0) => a > 0 && cardAt(c, T, PLATE_U + 0.49, -0.22, { size: 0.37, text: '? MIN', a, up });
const look29 = (t, s) => {
  const go = lin(s.a, s.b, t);
  return { ...LOOKS.plate, k: LOOKS.plate.k * (1 + 0.04 * go), rot: LOOKS.plate.rot + 0.03 * go };
};
const number = {
  id: 'H.29',
  draw(ctx, t, s) {
    const T = longTable(ctx, t, look29(t, s));
    question(ctx, T);
  },
};
/** H.28 to H.29: his look is the light over the one place */
theirs.out = (next) => settled({ k: 'fn', lead: 0.35, dur: 1.3, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  // the head goes up out of the picture, the beam stays and becomes the cone of the lamp
  const far = H + 260;
  ctx.save();
  ctx.translate(0, -far * go);
  theirs.draw(ctx, t, s, { look: false });
  ctx.restore();
  ctx.save();
  ctx.translate(0, far * (1 - go));
  ctx.beginPath();
  ctx.rect(-90, 0, 2100, 1300);
  ctx.clip();
  question(ctx, longTable(ctx, t, look29(t, next.s), { cone: 0, light: s2(lin(0.35, 0.9, u)) }), lin(0.5, 0.54, u), 0.4 * (1 - s2(lin(0.55, 0.95, u))));
  ctx.restore();
  form(ctx, plank(-90, far * (1 - go) - 262, 2100, 264), '#04061c', sh(0, far * (1 - go) - 200, 0, far * (1 - go) - 264, '#0a0f3a', 0.8));
  const S = orbitStage(look29(t, next.s));
  const T = tableOn(S, { at: [0, 0], length: LONG, height: 0 });
  const [x, y0] = T.spot(PLATE_U, -0.04);
  const y = y0 + far * (1 - go);
  const wide = 0.74 * T.k(PLATE_U);
  const zoom = view28(t, s).s;
  const placed = ([px, py]) => [W / 2 + (px - W / 2) * zoom, H / 2 + (py - H / 2) * zoom];
  const from = [[EYE[0] - 34, EYE[1] + 14], [EYE[0] + 20, EYE[1] + 66]].map(placed).map(([px, py]) => [px, py - far * go]);
  const gone = (placed(EYE)[1] + 140) / far; // share at which the eye has left the picture: until then the light comes out of it
  const lamp = s2(lin(gone, 1, go));
  const top = [[x + 40, -140], [x + 110, -140]].map(([px, py], i) => [mix(from[i][0], px, lamp), Math.max(from[i][1], py)]);
  const foot = [[x + wide, y], [x - wide, y]].map(([px, py], i) => { const [bx, by] = placed(beamTo[1 - i]); return [mix(bx, px, go), mix(by, py, go)]; });
  form(ctx, [...top, ...foot], null, sh(top[0][0], top[0][1], mix(YOU[0], x, go), mix(YOU[1] + 120, y + 120, go), mixHex('#ffd98a', '#ffe0a0', go), mix(0.78, 0.62, go), mix(0.9, 1, go)));
  if (u < 0.3) through(ctx, view28(t, s), (c) => innerBeam(c, 1 - lin(0, 0.3, u)));
} });

// ── H.30: your own job ──
const measured = {
  id: 'H.30',
  draw(ctx, t, s) {
    const [one, measure, your, against] = [s.w('one'), s.w('measure'), s.w('your'), s.w('against')];
    const ride = s2(lin(s.a - 0.1, one + 0.75, t));
    const back = s2(lin(against + 0.42, s.e('H.30') - 0.42, t));
    let look = blendLook({ ...LOOKS.plate, k: LOOKS.plate.k * 1.04, rot: LOOKS.plate.rot + 0.03 }, LOOKS.job, ride);
    if (t > measure) look = { ...look, k: look.k * (1 + 0.012 * (t - measure)) };
    if (back > 0) look = blendLook(look, LOOKS.above, back);
    const down = s2(lin(your - 0.5, your + 0.06, t));
    const you = back > 0.7 ? null : (c, T, layer) => {
      const [x, y] = T.spot(JOB_U + 0.32, 0.62, -0.76);
      const k = T.k(JOB_U, 0.62);
      const h = 1.7 * k;
      const [bx, by] = T.spot(JOB_U, -0.02);
      const step = 1 - s2(lin(one, your - 0.3, t));
      const px = x + 0.5 * k * step;
      if (layer === 'behind') { personS(c, px, y, h, { ...CAST.you, t, flip: true, arms: 'none', nod: -0.35 * down, bow: 0.12 * down, ph: step * 0.9, amp: Math.sin(Math.PI * clamp(step)) * 0.8, l: 0.1, r: 1 }); return; }
      const w = 0.34 * k;
      const land = 5 * ring(t - your - 0.06, 4, 9);
      const [cx, cy] = [mix(px - 0.34 * k, bx, down), by - 0.24 * k * (1 - down) + land];
      form(c, oval([cx, by + 4], w * 0.6, w * 0.1), rgba('#050822', 0.6 * down));
      lunchbox(c, cx, cy, w, { lamp: [cx - 700, cy - 500], shadow: 0 });
      sleeve(c, [px - 0.02 * k, y - 0.79 * h], [cx + 0.03 * k, cy - w * 1.02], { who: YOURS, wide: [0.066 * k, 0.04 * k], long: [0.32 * k, 0.29 * k], size: 0.0009 * k, bend: -1, pose: 'closed', flip: true, lamp: [cx - 700, cy - 500] });
    };
    const T = longTable(ctx, t, look, { marks: s2(lin(s.a + 0.3, one, t)) * (1 - lin(0.5, 0.9, back)), you, light: 1 - 0.75 * lin(0.6, 1, back), cone: 1 - lin(0, 0.3, back) });
    question(ctx, T, 1 - lin(0.2, 0.7, ride));
    // on the measure: how far is your job from the first plate
    const a = lin(your, your + 0.25, t) * (1 - lin(0, 0.25, back));
    if (a > 0) {
      const [mx, my] = T.spot(JOB_U, -0.47);
      form(ctx, [[mx, my - 8], [mx - 22, my + 34], [mx + 22, my + 34]], rgba('#ffcf7a', a));
      type(ctx, 'YOUR JOB', 120, 330, { size: 196, color: '#fff0d2', a });
    }
    // at the end only the edge of the one plate shines in the dark
    const last = lin(s.e('H.30') - 0.62, s.e('H.30') - 0.12, t);
    if (last > 0) {
      form(ctx, plank(-90, -90, 2100, 1260), rgba('#04061c', 0.93 * s2(last)));
      const r = 150;
      const edge = [...circlePts(960, 470, r, 90), [960, 470 - r], [960, 470 - r * 0.8], ...circlePts(960, 470, r * 0.8, 90).reverse()];
      ctx.save();
      ctx.globalAlpha *= lin(0.1, 0.6, last);
      part(ctx, edge, CHINA, [700, 100], { edge: 0.05, wrap: 0.3 });
      ctx.restore();
    }
  },
  out: joins['H.30'],
};

export default [chatbots, theirs, number, measured];
