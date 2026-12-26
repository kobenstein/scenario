// 5.16 · The hardest yes. The airfield at night once more: the camera stands beside the switch of the FDA with its lit YES, then flies past it towards one warm window far out in the dark.
// It is the cabin of the tower, with the milk glass and the shadows of 4.51.
import { clamp, flatLook, form, glide, halo, limb, mix, orb, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { decadePlan, theSwitch } from './s5_decade.mjs';
import { egg, eggsPlan, FAR_EGG } from './s5_eggs.mjs';
import { crib, father, mother } from './s5_family.mjs';
import { farWood, field, lampRows, RUNWAY, streak } from './s5_night.mjs';
import { ringGlow } from './s5_teile.mjs';
import { CAB, tower } from './tower.mjs';

/** Where the tower stands: far out beside the runway */
const TOWER = [40, 330];
const GLASS = CAB - 0.6; // the height of the middle of its glass
const PANE = { low: [44, 20.2], high: [55.4, 25.4] }; // the glass of lib/tower.mjs: height and radius
const BESIDE = [-4.6, 1.5, -7.6]; // here the camera waits beside the switch
const ALL = Math.hypot(TOWER[0] - BESIDE[0], TOWER[1] - BESIDE[2]);
/** The shadows on the milk glass are so much larger than the people who throw them */
const THROWN = 5.2;
const SHADOW = '#4a2a72';

export function hardestPlan(s) {
  const a = s.r('5.16');
  const w = (phrase) => s.T.G(phrase, 0, a - 0.1);
  return { a, start: a - 0.5, hardest: w('hardest'), yes: w('yes'), story: w('story'), wasnt: w("wasn't"), fda: w('FDA'), end: s.r('5.17') };
}
/** The straight way through the air: metres to the tower. First we hardly creep, then it grows evenly for the eye */
const farAt = (t, p) => Math.exp(glide(t, [
  [p.start, Math.log(ALL + 1.4)], [p.wasnt - 0.1, Math.log(ALL - 1)], [p.wasnt + 0.5, Math.log(ALL - 9)], [p.fda, Math.log(262)], [p.fda + 0.42, Math.log(160)],
  [p.end - 0.5, Math.log(92)], [p.end, Math.log(46)], [p.end + 0.3, Math.log(33)], [p.end + 0.6, Math.log(27)],
]));
export function hardestEye(t, p) {
  const go = smooth(p.wasnt, p.end - 0.2, t);
  const flown = ALL - farAt(t, p);
  const [tx, tz] = TOWER;
  const [dx, dz] = [(tx - BESIDE[0]) / ALL, (tz - BESIDE[2]) / ALL];
  const at = [BESIDE[0] + dx * flown, mix(BESIDE[1], GLASS - 1.6, clamp(flown / (ALL - 50))), BESIDE[2] + dz * flown];
  // the window begins where the egg was, on the left, and comes to the middle
  return eye({ at, yaw: Math.atan2(dx, dz), pitch: 0, f: 1500, cx: mix(400, W / 2, go), cy: mix(640, 560, go) });
}

/** The milk glass of the tower in its warm light, and on it the shadows of two people with a crib between them */
function milkGlass(ctx, see, t) {
  const [x, z] = TOWER;
  const [ex, , ez] = see.at;
  const towards = Math.atan2(ez - z, ex - x);
  const half = Math.acos(clamp(PANE.high[1] / Math.hypot(ex - x, ez - z))) * 0.985;
  const on = (turn, share) => { const r = mix(PANE.low[1], PANE.high[1], share); return see([x + r * Math.cos(towards + turn), mix(PANE.low[0], PANE.high[0], share), z + r * Math.sin(towards + turn)]); };
  const edge = (share, from, to) => Array.from({ length: 33 }, (_, i) => on(mix(from, to, i / 32), share));
  const outline = [...edge(0.985, -half, half), ...edge(0.02, half, -half)].map((point) => point.slice(0, 2));
  const [cx, cy, k] = on(0, 0.46);
  const floor = on(0, 0.03)[1];
  const wide = Math.abs(on(half, 0.5)[0] - cx);
  const cloudy = (r, limit, colour, a) => { // milk in the light of a lamp behind it
    const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    for (const [at, share] of [[0, 1], [0.35, 0.72], [0.7, 0.24], [1, 0]]) light.addColorStop(at, rgba(colour, a * share));
    return r < limit ? orb(cx, cy, r, colour, a) : (c) => { c.fillStyle = light; c.fillRect(-60, -60, W + 120, 1200); };
  };
  form(ctx, outline, '#8a5796',
    cloudy(1.05 * wide, 700, '#f0a67e', 1), cloudy(0.72 * wide, 600, '#ffe0ab', 1), cloudy(0.4 * wide, 420, '#fffbe8', 0.95),
    sh(cx, on(0, 1)[1], cx, on(0, 0.6)[1], '#a9609a', 0.6),
    k > 3 && ((c) => {
      const look = flatLook(SHADOW);
      const see2 = ([px, py]) => [cx + px * THROWN * k, floor - py * THROWN * k, THROWN * k]; // the room, as large as its shadow
      c.save();
      c.globalAlpha *= smooth(3, 8, k) * (1 - smooth(46, 76, k)); // when we are close, the people themselves stand there
      father(c, see2, t, { look });
      mother(c, see2, t, { look });
      crib(c, see2, t, { flat: SHADOW });
      c.restore();
    }));
  if (k > 2.4) for (let i = -4; i <= 4; i++) { // the bars between the panes
    const [low, high] = [on((i / 4.6) * half, 0), on((i / 4.6) * half, 1)];
    form(ctx, limb([low.slice(0, 2), high.slice(0, 2)], [0.13 * k, 0.17 * k], 4), rgba('#5a45a8', 0.85));
  }
  halo(ctx, cx, cy, Math.max(60, Math.min(900, 1.25 * wide)), '#ffb26a', 0.42 * mix(1, 0, smooth(260, 900, wide)), { flat: 0.55, grain: 0.3 });
  return { x: cx, y: cy, wide, outline, floor, k: THROWN * k };
}

/** The night with the switch, the lamps and the tower. Returns the glass of the tower: { x, y, wide = half its width, outline, floor = the height of its floor on the screen, k = px per metre of the room in its shadows } */
export function hardestWorld(ctx, t, s) {
  const p = hardestPlan(s);
  const see = hardestEye(t, p);
  let glass = null;
  field(ctx, see, t, { warm: 0.3 });
  farWood(ctx, see, [[860, 9, 9], [700, 5, 8]]);
  const [x, z] = TOWER;
  const far = (c) => {
    streak(c, see, [x, 9, z], 4, '#ffb45e', 0.55 * smooth(60, 200, Math.hypot(see.at[0] - x, see.at[2] - z)), { long: 4 });
    tower(c, see, t, { at: TOWER, people: 0, lit: 1, light: ['#e79a86', -1] });
    glass = milkGlass(c, see, t);
  };
  // it was not up to the FDA: the golden row, which its YES had lit, goes out again, from here to the far end
  const waits = (at) => 1 - s2(clamp((t - p.wasnt - 0.12 - (at - RUNWAY.from) / 760) / 0.22));
  lampRows(ctx, see, { cyan: () => 1, gold: waits, paint: 1, among: [[z, far], [0, (c) => theSwitch(c, see, t, decadePlan(s), { months: 0 })]] });
  return glass;
}
export const hardest = (ctx, t, s) => { hardestWorld(ctx, t, s); };

// ── 5.15 → 5.16: an egg is a far bright window ──
export const eggIsAWindow = {
  k: 'fn', lead: 0.5, dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const own = timesOf(s, '5.16', '5.17');
    const one = FAR_EGG(eggsPlan(s), t);
    const see = hardestEye(t, hardestPlan(own));
    const [wx, wy, wk] = see([TOWER[0], GLASS, TOWER[1]]);
    const share = s2(clamp((u - 0.3) / 0.46)); // it flies off when the night has reached all of it, so the spoon stays behind with the runner
    const [x, y] = [mix(one.x, wx, share), mix(one.y, wy, share)];
    before(ctx);
    const open = clamp((u - 0.06) / 0.94);
    const radius = 2100 * open ** 1.8;
    if (radius > 1) {
      const left = 1 - smooth(0.62, 0.8, u); // it is as small as the glass of the tower before it lies on it
      lightOver(ctx, 'the far window', (c) => {
        hardestWorld(c, t, own);
        if (left <= 0) return;
        c.save();
        c.globalAlpha *= left;
        egg(c, x, y, Math.exp(mix(Math.log(one.size), Math.log(17 * wk), share)), { glow: 0.5, window: share });
        c.restore();
      }, ringOfLight(x, y, 0, radius, 40 + 0.4 * radius));
      ringGlow(ctx, x, y, radius, 70 + 0.3 * radius, '#ffcf87', 0.5 * Math.sin(Math.PI * open));
    }
    return undefined;
  },
};
