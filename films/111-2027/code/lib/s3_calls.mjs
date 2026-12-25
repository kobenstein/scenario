// 3.40 and 3.41 · She knocks on the glass, twenty-one times. Outside somebody stirs his coffee, with his back to her. Two of her calls get a yes.
import {
  art, clamp, dress, form, H, halo, limb, lin, mix, mixHex, P, personF, plate, rgba, s2, scaled, sh, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { mug } from './people.mjs';
import { ROW, tinyAwning, tinyStore } from './s3_lab.mjs';
import { lying, nothing } from './s3_nothing.mjs';
import { clipped, type } from './s3_teile.mjs';
import { firTree } from './trees.mjs';
import { snow } from './winter.mjs';

/** How big the row of stores is here, where the last one stands, and where she knocks */
const NEAR = { k: 3.2, x: 640, y: 926 };
/** Where she knocks at the glass and how big she is there, px of the screen. The twenty-one rings start here */
export const KNOCK = { x: 640, y: 626, r: 118 };
const CALLS = 21;
const YES = [5, 15]; // which of them get an answer
const HIM = { x: 1552, y: 1850, h: 1700 };

/** When what happens in 3.40 and 3.41 */
export function callsPlan(s) {
  const a = s.r('3.40');
  const b = s.r('3.41');
  return { a, help: s.T.G('help', 0, a), first: a + 0.78, b, yes: s.T.G('yes', 0, b), end: s.r('3.42') };
}
/** When she knocks for the i-th time: three times seven */
const knockAt = (i, plan) => plan.first + i * 0.076 + Math.floor(i / 7) * 0.11;
/** How big ring i is. They run on until the last knock, then they stand still, all of them the same way apart */
export function ringSize(i, t, plan) {
  const last = knockAt(CALLS - 1, plan);
  const goal = 158 + (CALLS - 1 - i) * 37;
  const start = knockAt(i, plan);
  if (t < start) return 0;
  return mix(KNOCK.r * 0.7, goal, 1 - (1 - clamp((t - start) / (last + 0.5 - start))) ** 1.7);
}

// ── behind the glass ──
const back = () => art('calls back', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  c.drawImage(plate(W + 120, H + 120, (x, y) => clamp(0.2 + 0.5 * clamp((x - 700) / 1200) + 0.4 * clamp((y - 300) / 800)), [[0, '#33479f'], [0.4, '#263282'], [0.75, '#1a2260'], [1, '#121845']], { grain: 0.16, step: 5, seed: 340 }), -60, -60);
  halo(c, 1560, 300, 640, '#7f9cf0', 0.62, { op: 'source-atop', grain: 0.5 }); // a lamp behind him
  // a piece of the window, big and soft
  clipped(c, (q) => q.rect(-60, -60, 1010, 520), (q) => {
    q.drawImage(plate(1010, 520, (x, y) => clamp(y / 500), [[0, '#1c327f'], [0.55, '#4a78cc'], [1, '#a9cdf2']], { grain: 0.16, step: 5, seed: 341 }), -60, -60);
    for (const [x, y, h] of [[300, 470, 380], [560, 480, 300], [842, 474, 420]]) firTree(q, x, y, h, { seed: x, tone: '#2b4c93', lit: '#dceaff', snowy: 1 });
  });
  form(c, (q) => { q.rect(-60, 456, 1050, 44); q.rect(946, -60, 40, 520); q.rect(436, -60, 30, 520); }, '#5670d0', sh(0, 506, 0, 456, '#1f2a78', 0.8), sh(990, 0, 940, 0, '#1f2a78', 0.6));
}, 1);
/** What one sees of the room in the store: painted once, the machine is not in it */
const inside = (s) => art('calls room', 334, 262, (c) => {
  c.translate(167, 131);
  c.scale(0.243, 0.243);
  c.translate(-960, -600);
  const next = timesOf(s, '3.39', '3.40');
  withUnit(0.243, () => nothing(c, next.b - 0.02, next, { disc: false }));
}, 2);
/** The end of the row of stores, big */
function stores(ctx, t, s, wobble = 0) {
  const { k, x, y } = NEAR;
  form(ctx, (c) => c.rect(-60, y - 14, W + 120, 240), '#5a3f82', sh(0, y - 20, 0, y + 60, '#8f6fb8', 0.8), sh(W, 0, 900, 0, '#241a55', 0.7), sh(0, 1090, 0, 940, '#241a55', 0.8));
  halo(ctx, x, y + 20, 520, '#ffcf8a', 0.7, { flat: 0.26, grain: 0.5 });
  for (const i of [12, 13, 14]) {
    ctx.save();
    ctx.translate(x + (i - 14) * ROW.pitch * k, y);
    ctx.scale(k, k);
    ctx.rotate(wobble * (i % 2 ? 1 : -1));
    withUnit(k, () => {
      tinyStore(ctx, i, t, { open: 0, light: 0, day: 0.32, density: 5, awning: i !== 14 });
      if (i === 14) {
        ctx.drawImage(inside(s), -49, -80, 98, 77);
        tinyAwning(ctx, i, 1.12);
      }
    });
    ctx.restore();
  }
}
/** The glass in front of it: light lies on it. x = where it begins, from the right */
function pane(ctx, x) {
  clipped(ctx, (c) => c.rect(x, -20, W + 40, H + 40), (c) => {
    form(c, (q) => q.rect(x, -20, W + 40, H + 40), rgba('#cfe6ff', 0.06));
    for (const [px, w, a] of [[120, 210, 0.09], [370, 40, 0.1], [1000, 300, 0.07], [1350, 60, 0.09]]) form(c, [[x + px + 460, -20], [x + px + 460 + w, -20], [x + px + w - 60, H + 20], [x + px - 60, H + 20]], rgba('#f2faff', a));
  });
  if (x > -20) form(ctx, (c) => c.rect(x - 7, -20, 14, H + 40), rgba('#eaf6ff', 0.85), sh(x + 9, 0, x - 6, 0, '#8fb4ea', 0.6));
}

// ── outside: somebody who has time ──
const COAT = dress(['#2e3a7c', '#9fb6f4', '#121848'], 'tan', { hair: '#1c1428' });
/** An arm that comes towards us: shoulder, elbow at the side, wrist before the body. lit = light on its left edge */
function sleeve(c, [shoulder, elbow, wrist], lit) {
  const [coat, light, dark] = COAT.coat;
  const outline = limb([shoulder, elbow, wrist], [47, 45, 34]);
  const left = Math.min(...outline.map(([px]) => px));
  form(c, outline, coat, sh(0, elbow[1] + 70, 0, elbow[1] - 60, dark, 0.75), sh(left - 12, 0, left + 40, 0, light, lit));
}
/** The man with the coffee, from the front. nod 0..1 = he nods, x = how far he still has to come in from the right */
function him(ctx, t, { nod = 0, x = 0, look = 0 } = {}) {
  scaled(ctx, HIM.x + x, HIM.y, HIM.h / 1000, (c) => {
    const round = t * 7.2; // he stirs
    const cup = [-18, -596];
    const spoon = [cup[0] + 46 + 9 * Math.cos(round), cup[1] - 92 + 5 * Math.sin(round)];
    personF(c, 0, 0, 1000, { t, look: COAT, hair: 'short', arms: 'none', nod: -0.72 - 0.35 * nod, turn: -0.12 - 0.4 * look, l: 0.9, r: 0.25 });
    sleeve(c, [[-98, -768], [-152, -606], [cup[0] - 62, cup[1] - 8]], 0.9);
    sleeve(c, [[98, -768], [150, -610], [spoon[0] + 40, spoon[1] + 24]], 0.15);
    form(c, limb([[spoon[0] + 6, spoon[1] - 26], [cup[0] + 8 + 11 * Math.cos(round), cup[1] - 34]], [3.4, 3.4]), '#dfe8ff', sh(0, spoon[1] - 40, 0, spoon[1] + 40, '#7f8fd0', 0.7));
    mug(c, cup[0], cup[1], 74, { steam: 0, t });
    const [skin, lit, dark] = COAT.skin;
    for (let i = 0; i < 4; i++) form(c, limb([[cup[0] - 62, cup[1] - 36 + i * 17], [cup[0] - 22, cup[1] - 38 + i * 17]], [9.5, 8]), skin, sh(0, cup[1] - 20 + i * 17, 0, cup[1] - 44 + i * 17, dark, 0.7), sh(cup[0] - 78, 0, cup[0] - 50, 0, lit, 0.8)); // his fingers round the mug
    form(c, limb([[spoon[0] + 34, spoon[1] + 16], [spoon[0] + 16, spoon[1] - 4], [spoon[0] + 3, spoon[1] - 14]], [15, 12, 7]), skin, sh(0, spoon[1] + 34, 0, spoon[1] - 8, dark, 0.7), sh(spoon[0] - 12, 0, spoon[0] + 12, 0, lit, 0.7));
    form(c, limb([[spoon[0] + 36, spoon[1] + 24], [spoon[0] + 18, spoon[1] + 14], [spoon[0] + 6, spoon[1] - 2]], [13, 10, 7]), skin, sh(0, spoon[1] + 34, 0, spoon[1] + 6, dark, 0.7));
    for (let i = 0; i < 4; i++) { // steam: every puff rises, grows and is gone before it starts again
      const up = (t / 2.4 + i / 4) % 1;
      halo(c, cup[0] + 14 * Math.sin(t * 1.1 + i * 2 + 3 * up), cup[1] - 66 - 118 * up, 26 + 30 * up, '#dfe9ff', 0.3 * Math.sin(Math.PI * up), { flat: 1.4 });
    }
  });
}

/** Everything from the glass to us: what is written on it, her rings, and the man with the coffee. glass = x of its left edge, x = how far he still has to come */
function front(ctx, t, plan, { glass = -60, x = 0 } = {}) {
  pane(ctx, glass);
  // the rings on the glass, twenty-one of them
  for (let i = 0; i < CALLS; i++) {
    const r = ringSize(i, t, plan);
    if (r <= 0) continue;
    const answer = YES.indexOf(i);
    const gold = answer < 0 ? 0 : smooth(plan.b - 0.04 + answer * 0.34, plan.b + 0.2 + answer * 0.34, t);
    const fresh = Math.exp(-(t - knockAt(i, plan)) * 3);
    if (gold > 0) {
      ctx.save();
      ctx.globalAlpha *= 0.5 * gold;
      ctx.strokeStyle = '#ffcf6a';
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.arc(KNOCK.x, KNOCK.y, r, 0, 7);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = gold > 0 ? rgba(mixHex('#dff4ff', P.g1, Math.round(gold * 16) / 16), 1) : rgba('#cfeeff', (0.46 + 0.5 * fresh) * (1 - 0.45 * smooth(plan.b - 0.1, plan.b + 0.4, t)));
    ctx.lineWidth = mix(4 + 5 * fresh, 11, gold);
    ctx.beginPath();
    ctx.arc(KNOCK.x, KNOCK.y, r, 0, 7);
    ctx.stroke();
  }
  // what stands on the glass
  type(ctx, '21 CALLS', 470 + glass + 60, 152, { size: 146, color: '#fff6e4' }); // it comes with the glass
  const share = lin(plan.help - 0.26, plan.help + 0.12, t);
  if (share > 0) clipped(ctx, (c) => c.rect(450, 140, 900 * s2(share), 204), (c) => type(c, 'FOR HELP', 470, 286, { size: 146, color: '#fff6e4' }));
  const nods = [0, 1].map((i) => plan.b + 0.02 + i * 0.34);
  const nod = nods.reduce((sum, time) => sum + Math.sin(Math.PI * clamp((t - time) / 0.3)), 0);
  him(ctx, t, { nod, x, look: smooth(plan.b - 0.2, plan.b + 0.1, t) * (1 - smooth(plan.b + 0.7, plan.b + 1, t)) });
  const yes = lin(plan.yes - 0.1, plan.yes + 0.2, t);
  if (yes > 0) {
    halo(ctx, 1094, 700, 300, '#ffcf6a', 0.55 * yes, { flat: 0.8 });
    clipped(ctx, (c) => c.rect(980, 540, 320 * s2(yes), 330), (c) => {
      type(c, '2 ×', 1094, 676, { size: 142, align: 'center', color: P.g1 });
      type(c, 'YES', 1094, 810, { size: 142, align: 'center', color: P.g1 });
    });
  }
}
/** How close we are: it all grows round (960, 540) */
const pushAt = (t, plan) => 1 + 0.03 * lin(plan.a, plan.end, t);
/** 3.40 and 3.41. show = { disc: false } without her, { front: false } without everything from the glass on, for the passages */
export function calls(ctx, t, s, show = {}) {
  const plan = callsPlan(s);
  const push = pushAt(t, plan);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(push, push);
  ctx.translate(-960, -540);
  withUnit(push, () => {
    ctx.drawImage(back(), -60, -60);
    clipped(ctx, (c) => { c.rect(-60, -60, 496, 516); c.rect(466, -60, 480, 516); }, (c) => snow(c, t * 0.8, { count: 90, near: true, wind: -22, seed: 31, bottom: 470 }));
    stores(ctx, t, s);
    // she knocks: with every knock the whole disc comes a little closer
    let hit = 0;
    for (let i = 0; i < CALLS; i++) {
      const since = t - knockAt(i, plan);
      if (since > -0.03 && since < 0.2) hit = Math.max(hit, since < 0 ? 1 + since / 0.03 : Math.exp(-since * 34));
    }
    if (show.disc !== false) {
      halo(ctx, KNOCK.x, KNOCK.y, 420, P.c1, 0.5 + 0.3 * hit, { grain: 0.4 });
      turbine(ctx, KNOCK.x, KNOCK.y + 5 * Math.sin(t * 2), KNOCK.r * (1 + 0.07 * hit), { turn: spin(t, plan.a - 3, 7, 1), blur: 0.5, lit: 1, glow: 0.6 });
    }
    if (show.front !== false) front(ctx, t, plan);
  });
  ctx.restore();
}

// ── 3.39 → 3.40 ──
/** We go backwards out of the store, she comes along. The glass slides before us, and in front of it somebody stands with a coffee. */
export const glassBeforeUs = {
  k: 'fn', lead: 0.3, dur: 1.04,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.40', '3.41');
    const share = s2(u);
    const { k, x, y } = NEAR;
    const goal = { x, y: y - 41.5 * k, r: 49 * k };
    const r = Math.exp(mix(Math.log(960 * 1.0), Math.log(goal.r), share));
    const along = (960 - r) / (960 - goal.r);
    const now = { x: mix(960, goal.x, along), y: mix(540, goal.y, along), r };
    through(ctx, goal, now, () => calls(ctx, t, next, { disc: false, front: false }));
    // the room itself, sharp, in the opening of the store
    const z = mix(1, 0.243 * (now.r / goal.r), smooth(0, 0.5, u));
    const [top, low] = [now.y - 41 * (now.r / 49), now.y + 41 * (now.r / 49)];
    if (u < 0.9) {
      ctx.save();
      ctx.globalAlpha *= 1 - smooth(0.74, 0.9, u);
      clipped(ctx, (c) => c.rect(now.x - now.r, top, 2 * now.r, low - top), (c) => {
        c.translate(now.x, now.y);
        c.scale(z, z);
        c.translate(-960, -mix(540, 600, smooth(0, 0.5, u)));
        withUnit(z, () => nothing(c, t, s, { disc: false }));
      });
      ctx.restore();
      ctx.save();
      ctx.translate(now.x, now.y + 41.5 * (now.r / 49) - 330 * (1 - smooth(0, 0.34, u))); // at first it is still above the picture
      ctx.scale(now.r / 49, now.r / 49);
      withUnit(now.r / 49, () => tinyAwning(ctx, 14, 1.12));
      ctx.restore();
    }
    // she
    const from = lying(t, s);
    const go = smooth(0.05, 0.9, u);
    const plan = callsPlan(next);
    const push = pushAt(t, plan);
    const to = { x: 960 + (KNOCK.x - 960) * push, y: 540 + (KNOCK.y + 5 * Math.sin(t * 2) - 540) * push, r: KNOCK.r * push };
    const place = [mix(from.x, to.x, go), mix(from.y, to.y, go) - 60 * Math.sin(Math.PI * go)];
    halo(ctx, ...place, 420, P.c1, 0.5 * go, { grain: 0.4 });
    scaled(ctx, ...place, 1, (c) => turbine(c, 0, 0, mix(from.r, to.r, go), { turn: mix(from.turn, spin(t, plan.a - 3, 7, 1), go), blur: 0.5, lit: mix(0.95, 1, go), glow: mix(from.glow, 0.6, go) }), from.lean * (1 - go));
    // glass and man come from the right
    const come = smooth(0.36, 1, u);
    ctx.save();
    ctx.translate(960, 540);
    ctx.scale(push, push);
    ctx.translate(-960, -540);
    withUnit(push, () => front(ctx, t, plan, { glass: mix(W + 60, -60, come), x: 900 * (1 - come) }));
    ctx.restore();
  },
};
