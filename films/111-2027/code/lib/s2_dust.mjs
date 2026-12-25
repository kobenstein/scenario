// 2.05 and 2.06 · We turn round to the machine. It has stood here for a long time: your yellow sleeve wipes the dust off its rim, and under the dust an engraving comes to light. VERSION 1 · TEN YEARS AGO
import {
  art, circlePts, clamp, form, H, halo, limb, lin, LOOK, mix, mixHex, orb, P, prng, rgba, s2, scaled, sh, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { hoop } from './ring.mjs';
import { onCircle } from './s1_teile.mjs';
import { cabinetPicture, mirroredAt } from './s2_cabinet.mjs';
import { clipped, fullArm } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
const INNER = 0.876; // the rim reaches from here to 1, shares of the radius
const LINE = 0.913; // the letters stand on this circle
/** The rim close up: middle and radius of the machine on the screen */
export const RIM = { x: 884, y: 2140, r: 1780 };
const TEXT = { size: 136, sp: 3 };

/** When what happens in 2.05 and 2.06 */
export function dustPlan(s) {
  const row = timesOf(s, '2.05', '2.07');
  return { a: row.a, near: row.a + 0.55, close: row.a + 1.25, touch: row.w('isn’t') || row.a + 0.9, first: row.w('first'), done: row.w('was', 0) + 0.02, ten: row.w('ten') - 0.1, ago: row.w('ago') + 0.16, off: row.w('ago') + 0.34, end: row.b };
}

/** The machine on the screen: whole at first, then we go to the upper edge of its rim */
export function machineAt(t, s) {
  const p = dustPlan(s);
  const u = smooth(p.near - 0.35, p.close, t);
  const r = Math.exp(mix(Math.log(486), Math.log(RIM.r), u)) * (1 + 0.02 * lin(p.close, p.end, t));
  const along = (r - 486) / (RIM.r - 486);
  return { x: mix(960, RIM.x, along) + 5 * Math.sin(0.7 * t), y: mix(548, RIM.y, along) + 4 * Math.sin(0.9 * t), r, close: u };
}

// ── the two inscriptions, as distances along the rim from its highest point, px at RIM.r ──
const measure = (ctx) => {
  const wide = (text) => [...text].reduce((sum, letter) => sum + (letter === ' ' ? TEXT.size * 0.24 : widthOf(ctx, letter, { size: TEXT.size, font: 'serif', weight: 600 })) + TEXT.sp, 0);
  const [one, two, gap] = [wide('VERSION 1'), wide('TEN YEARS AGO'), 132];
  const from = -(one + gap + two) / 2 + 26;
  return { one: from + one / 2, dot: from + one + gap / 2, two: from + one + gap + two / 2, start: from, middle: from + one + gap / 2, end: from + one + gap + two };
};

/** How far the sleeve has wiped, px along the rim. It rubs, but the clean piece only grows */
function wiped(t, p, places) {
  const keys = [[p.touch, -1130], [p.touch + 0.75, places.start - 70], [p.first + 0.05, places.start - 40], [p.done, places.middle - 10], [p.ten, places.middle + 14], [p.ago, places.end + 46], [p.off + 0.5, places.end + 460]];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return mix(keys[i - 1][1], keys[i][1], smooth(keys[i - 1][0], keys[i][0], t));
  return keys.at(-1)[1];
}

/** The dark store where the machine stands: a beam of light from the upper right in which dust floats */
function store(ctx, t, m) {
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#2c2468', sh(-60, H + 60, 900, 260, '#0d0b33', 0.95), sh(W + 60, -60, 1000, 500, '#8a76b8', 0.75));
  if (m.close < 0.96) form(ctx, (c) => c.ellipse(m.x, m.y + 1.02 * m.r, 1.3 * m.r, 0.09 * m.r, 0, 0, 7), rgba('#0a0828', 0.85)); // it stands on the floor
  form(ctx, [[W + 60, -200], [W + 60, 330], [-60, 1130], [-60, 620], [1180, -60]], null, sh(W + 60, -60, 160, 960, '#ffe6c8', 0.42));
}

/** Dust that floats in the light, and what the sleeve sets free */
function floating(ctx, t, p, places, m) {
  const random = prng(205);
  for (let i = 0; i < 70; i++) {
    const [x0, y0, size, speed, phase] = [random(), random(), random(), random(), random()];
    const x = ((x0 * 2200 + t * (8 + 14 * speed)) % 2200) - 140;
    const y = 60 + 900 * y0 + 26 * Math.sin(t * (0.3 + 0.4 * speed) + 7 * phase);
    const inBeam = clamp(1.2 - Math.abs(y - (1010 - 0.42 * x)) / 420);
    if (inBeam <= 0) continue;
    form(ctx, circlePts(x, y, 1.6 + 3.2 * size * size, 10), rgba('#fff0dc', (0.25 + 0.6 * size) * inBeam * (0.6 + 0.4 * Math.sin(t * 1.3 + 9 * phase))));
  }
  if (m.close < 0.6 || t < p.touch) return;
  const puff = art('puff of dust', 240, 240, (c) => {
    form(c, circlePts(120, 120, 116, 40), null, orb(120, 120, 114, '#cbbfdb', 0.9, 1.1), orb(100, 92, 70, '#fff0de', 0.6, 1.2));
  });
  const spots = prng(77);
  for (let i = 0; i < 110; i++) { // small clouds, each is born where the sleeve is
    const [side, drift, size, up] = [spots(), spots(), spots(), spots()];
    const born = p.touch + i * 0.034;
    const age = t - born;
    if (age <= 0 || age > 1.5 || born > p.off) continue;
    const at = wiped(born, p, places) / RIM.r - Math.PI / 2;
    const far = m.r * mix(INNER, 1.02, side);
    const [x, y] = [m.x + far * Math.cos(at) + (60 + 170 * drift) * age, m.y + far * Math.sin(at) - (150 * up * age - 95 * age * age)];
    const r = 34 + 78 * size + 95 * age;
    ctx.save();
    ctx.globalAlpha *= 0.5 * Math.min(1, age * 9) * (1 - age / 1.5) ** 1.3;
    ctx.drawImage(puff, x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  const crumbs = prng(78);
  for (let i = 0; i < 90; i++) { // and crumbs that fall
    const [side, push, size] = [crumbs(), crumbs(), crumbs()];
    const born = p.touch + i * 0.04;
    const age = t - born;
    if (age <= 0 || age > 0.9 || born > p.off) continue;
    const at = wiped(born, p, places) / RIM.r - Math.PI / 2;
    const [x, y] = [m.x + m.r * INNER * Math.cos(at) + (40 - 140 * push) * age, m.y + m.r * mix(INNER, 0.99, side) * Math.sin(at) + 60 * age + 760 * age * age];
    form(ctx, circlePts(x, y, 2 + 5 * size, 7), rgba('#b3a6cc', 0.9 * (1 - age / 0.9)));
  }
}

/** The rim: bright metal, on it the engraving, over it the dust that has not been wiped away yet. clean = px along the rim up to which it is clean */
function rim(ctx, t, p, m, places, clean) {
  const { x, y, r } = m;
  const k = r / RIM.r;
  const front = -Math.PI / 2 + clean / RIM.r;
  form(ctx, hoop(x, y, r, INNER * r), '#1c86a6', sh(x + 0.62 * r, y - 0.2 * r, x + 0.06 * r, y - 0.98 * r, P.c5, 0.9), sh(x - 0.66 * r, y - 0.55 * r, x - 0.06 * r, y - 0.98 * r, P.c4, 0.8), orb(x - 0.02 * r, y - 0.95 * r, 0.34 * r, P.c1, 0.75));
  form(ctx, hoop(x, y, r, 0.988 * r), P.c1, sh(x + 0.7 * r, y, x, y - r, P.c3, 0.8));
  form(ctx, hoop(x, y, (INNER + 0.012) * r, INNER * r), P.c4, sh(x - 0.3 * r, y - 0.9 * r, x + 0.4 * r, y - 0.7 * r, P.c0, 0.7));
  if (m.close > 0.4 && clean > places.start - 60) {
    for (const [text, at] of [['VERSION 1', places.one], ['·', places.dot], ['TEN YEARS AGO', places.two]]) {
      const angle = -Math.PI / 2 + at / RIM.r;
      const style = { size: TEXT.size * k, font: 'serif', weight: 600, sp: TEXT.sp * k };
      onCircle(ctx, text, x + 2.2 * k, y + 3.4 * k, LINE * r, angle, { ...style, color: P.c0 }); // the lower edge of the cut catches the light
      onCircle(ctx, text, x, y, LINE * r, angle, { ...style, color: '#06223a' });
    }
  }
  // the dust: thick on the upper edge, with a ragged end where the sleeve has been
  const random = prng(2050);
  const bumps = Array.from({ length: 64 }, () => random());
  const all = clean < -1100;
  const [from, to] = all ? [-Math.PI, Math.PI] : [front, front + 1.9];
  const steps = all ? 260 : 170;
  const thick = (angle) => { const i = ((angle * 26) % 64 + 64) % 64; const j = Math.floor(i); return mix(bumps[j], bumps[(j + 1) % 64], i - j); };
  const at = (angle, share) => [x + r * share * Math.cos(angle), y + r * share * Math.sin(angle)];
  const outer = Array.from({ length: steps + 1 }, (_, i) => { const a = mix(from, to, i / steps); return at(a, 1.002 + 0.0125 * thick(a) * clamp(-Math.sin(a) * 2 + 0.4)); });
  const inner = Array.from({ length: steps + 1 }, (_, i) => { const a = mix(to, from, i / steps); return at(a, INNER - 0.004 - 0.012 * thick(a * 1.7 + 3)); });
  const ragged = all ? [] : Array.from({ length: 15 }, (_, i) => { const share = mix(INNER, 1, (i + 0.5) / 15); return at(front + (22 * Math.sin(i * 2.4) + 34 * bumps[i] - 20) / RIM.r, share); });
  form(ctx, [...outer, ...inner, ...ragged], '#8a80b4', sh(x, y - 1.02 * r, x, y - 0.9 * r, '#efe4e6', 0.85), sh(x + 0.75 * r, y - 0.1 * r, x + 0.1 * r, y - 0.95 * r, '#4b4288', 0.85));
  if (all) return;
  for (let i = 0; i < 9; i++) { // thin streaks that the sleeve has left behind
    const share = mix(INNER + 0.012, 0.985, bumps[i + 20]);
    const [long, back] = [(80 + 210 * bumps[i + 30]) / RIM.r, (30 + 260 * bumps[i + 40]) / RIM.r];
    if (front - back - long < -Math.PI / 2 - 1130 / RIM.r) continue;
    const line = Array.from({ length: 12 }, (_, j) => at(front - back - long * (j / 11), share + 0.0012 * Math.sin(j)));
    form(ctx, limb(line, line.map((_, j) => k * 3.2 * Math.sin((Math.PI * (j + 0.4)) / 12)), 12), rgba('#b9aed2', 0.5));
  }
}

/** A cobweb from the rim to the corner of the room: nobody has been here for years */
function cobweb(ctx, m, t) {
  const a = 1 - smooth(0.5, 1, m.close);
  if (a <= 0) return;
  const spot = (angle) => [m.x + 1.004 * m.r * Math.cos(angle), m.y + 1.004 * m.r * Math.sin(angle)];
  const [one, two] = [spot(-2.75), spot(-2.2)];
  const corner = [-20, 26 + 4 * Math.sin(t)];
  const threads = [0, 0.25, 0.5, 0.75, 1].map((u) => [mix(one[0], two[0], u), mix(one[1], two[1], u)]);
  for (const end of threads) form(ctx, limb([corner, end], [1.1, 1.1], 6), rgba('#d9cff0', 0.5 * a));
  for (let ring = 1; ring < 6; ring++) {
    const u = 0.2 + 0.14 * ring;
    const line = threads.map((end) => [mix(corner[0], end[0], u), mix(corner[1], end[1], u)]);
    const sag = line.flatMap((point, i) => (i ? [[mix(line[i - 1][0], point[0], 0.5) - 6, mix(line[i - 1][1], point[1], 0.5) - 9], point] : [point]));
    form(ctx, limb(sag, sag.map(() => 0.9), 24), rgba('#d9cff0', 0.42 * a));
  }
}

const RUB = 2.7; // strokes per second
/** Your right arm: the sleeve is pulled over the heel of the hand and rubs along the rim */
function yourArm(ctx, t, p, m, clean) {
  const coming = 1 - s2(lin(p.touch - 0.5, p.touch, t));
  const leaving = s2(lin(p.off, p.off + 0.55, t));
  if (coming >= 1 || leaving >= 1) return;
  const busy = clamp((t - p.touch) * 4) * (1 - leaving) * (0.45 + 0.55 * clamp(Math.abs(wipedSpeed(t, p)) / 500));
  const rub = 30 * busy * Math.sin(TURN * RUB * t);
  const angle = -Math.PI / 2 + (clean + 62 + rub) / RIM.r;
  const share = 0.94 + 0.012 * busy * Math.cos(TURN * RUB * t);
  const palm = [m.x + share * m.r * Math.cos(angle) + 900 * coming + 260 * leaving, m.y + share * m.r * Math.sin(angle) + 620 * coming + 700 * leaving];
  const size = 300;
  const unit = size / 118;
  const at = palm.map((value) => value / unit);
  const fore = -2.28 + 0.12 * Math.sin(angle * 4) + 0.03 * Math.sin(TURN * RUB * t); // from the elbow up to the hand
  const elbow = [at[0] - 330 * Math.cos(fore), at[1] - 330 * Math.sin(fore)];
  const shoulder = [elbow[0] - 180 * Math.cos(fore + 0.3), elbow[1] - 180 * Math.sin(fore + 0.3)];
  const look = LOOK.yellow;
  const hand = { pose: mixPose(POSE.pat, POSE.relaxed, 0.25), side: 'right', yaw: 184, pitch: -8, roll: (fore * 180) / Math.PI + 90 - 14, t };
  scaled(ctx, 0, 0, unit, (c) => {
    // its shadow on the rim
    c.save();
    c.translate(-9, 13);
    form(c, limb([[at[0] + 10 * Math.cos(fore), at[1] + 10 * Math.sin(fore)], elbow, shoulder], [46, 66, 84]), rgba('#071a33', 0.5 * (1 - coming)));
    c.restore();
    fullArm(c, look, shoulder, at, hand, { elbow, wide: [88, 74, 40], sun: [0.55, -0.85], shine: 0.95, rim: 0.3, shade: 0.75 });
    // the cuff, pulled over the heel of the hand
    const [coat, lit, dark] = look.coat;
    const put = (out, aside) => [at[0] + out * Math.cos(fore) - aside * Math.sin(fore), at[1] + out * Math.sin(fore) + aside * Math.cos(fore)];
    const edge = [put(-62, -45), put(-30, -47), put(8, -43), put(17, -20), put(12, 4), put(19, 26), put(6, 43), put(-30, 46), put(-62, 45)];
    form(c, limb([put(-58, 0), put(-6, 0)], [44, 41]), coat);
    form(c, edge, coat, sh(...put(-20, -54), ...put(-20, 6), dark, 0.7), sh(...put(-20, 52), ...put(-20, 10), lit, 0.95), sh(...put(24, 0), ...put(6, 0), lit, 0.5));
    for (const [from, wide] of [[-44, 34], [-26, 40], [-10, 30]]) form(c, limb([put(from, -wide), put(from + 7, 0), put(from + 2, wide)], [0.8, 2.6, 0.8]), rgba(dark, 0.55));
  });
}
const wipedSpeed = (t, p) => {
  const plain = { start: -760, middle: -60, end: 790 };
  return (wiped(t + 0.05, p, plain) - wiped(t - 0.05, p, plain)) / 0.1;
};

/** 2.05 and 2.06. room 0..1 = how much of the store around the machine can be seen, arm = false leaves your arm away */
export function dust(ctx, t, s, { arm = true } = {}) {
  const p = dustPlan(s);
  const m = machineAt(t, s);
  const places = measure(ctx);
  const clean = t < p.touch ? -1130 : wiped(t, p, places);
  store(ctx, t, m);
  cobweb(ctx, m, t);
  turbine(ctx, m.x, m.y, m.r, { turn: 0.5 * t, blur: 0.72, lit: 0.55, glow: 0.35 });
  if (m.close > 0) clipped(ctx, circlePts(m.x, m.y, INNER * m.r, 90), (c) => form(c, (q) => q.rect(-60, -60, W + 120, H + 120), null, sh(0, H + 60, 0, m.y - INNER * m.r - 40, '#06122c', 0.85 * m.close)));
  rim(ctx, t, p, m, places, clean);
  halo(ctx, m.x + 0.2 * m.r, m.y - 0.97 * m.r, 0.5 * m.r, '#ffdcb0', 0.3 * m.close, { grain: 0.4 });
  if (arm) yourArm(ctx, t, p, m, clean);
  floating(ctx, t, p, places, m);
}

/** 2.04 → 2.05: into the mirror image of the machine, until it is the machine itself */
export const mirrorIsTheMachine = {
  k: 'fn',
  lead: 0.42,
  dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const from = mirroredAt(t, s);
    const to = machineAt(t, s);
    const share = smooth(0, 1, u);
    const r = Math.exp(mix(Math.log(from.r), Math.log(to.r), share));
    const along = (r - from.r) / (to.r - from.r);
    const now = { x: mix(from.x, to.x, along), y: mix(from.y, to.y, along), r };
    through(ctx, from, now, (c) => cabinetPicture(c, t, s));
    const night = smooth(0.1, 0.62, u);
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0d0b33', night));
    const real = smooth(0.12, 0.6, u); // the mirror image becomes solid
    if (real > 0) {
      ctx.save();
      ctx.globalAlpha *= real;
      clipped(ctx, circlePts(now.x, now.y, r * mix(1.004, 2.6, smooth(0.5, 0.96, u)), 90), (c) => through(c, to, now, after));
      ctx.restore();
    }
    return undefined;
  },
};
export const tools = { mixHex };
