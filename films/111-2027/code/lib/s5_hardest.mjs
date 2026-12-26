// 5.16 · The hardest yes. The airfield at night once more: the switch of the FDA with its lit YES gets small and stays behind, the camera flies past it towards one warm window far out in the dark.
// It is the cabin of the tower, with the milk glass and the shadows of 4.51.
import { clamp, form, glide, halo, lin, limb, mix, orb, personS, q4, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { flatLook } from '../../../../bausatz/person-parts.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { decadePlan, theSwitch } from './s5_decade.mjs';
import { egg, eggsPlan, eggsWorld, FAR_EGG } from './s5_eggs.mjs';
import { field, lampRows, streak } from './s5_night.mjs';
import { ringGlow } from './s5_teile.mjs';
import { CAB, tower } from './tower.mjs';

/** Where the tower stands: far out beside the runway */
const TOWER = [62, 560];
const GLASS = CAB - 0.6; // the height of the middle of its glass
const PANE = { low: [44, 20.2], high: [55.4, 25.4] }; // the glass of lib/tower.mjs: height and radius
const FAR = 580; // metres from where we wait up in the air to the tower

export function hardestPlan(s) {
  const a = s.r('5.16');
  const w = (phrase) => s.T.G(phrase, 0, a - 0.1);
  return { a, start: a - 0.5, hardest: w('hardest'), yes: w('yes'), story: w('story'), wasnt: w("wasn't"), fda: w('FDA'), end: s.r('5.17') };
}
/** The straight way through the air: metres to the tower. It shrinks evenly for the eye */
const farAt = (t, p) => Math.exp(glide(t, [[p.yes + 0.35, Math.log(FAR)], [p.wasnt, Math.log(FAR - 14)], [p.fda, Math.log(486)], [p.fda + 0.5, Math.log(250)], [p.end - 0.45, Math.log(96)], [p.end + 0.1, Math.log(52)], [p.end + 0.6, Math.log(40)]]));
export function hardestEye(t, p) {
  // first close beside the switch, then up into the air, then towards the window
  const up = q4(lin(p.start + 0.15, p.yes + 0.35, t));
  const go = smooth(p.wasnt, p.end - 0.2, t);
  const far = farAt(t, p);
  const [tx, tz] = TOWER;
  const beside = [-4.6, 1.5, -7.6];
  const above = [-10.5, 7.6, -23.5];
  const [dx, dz] = [above[0] - tx, above[2] - tz];
  const all = Math.hypot(dx, dz);
  const flown = [tx + (dx / all) * far, mix(GLASS - 2.4, above[1], clamp((far - 60) / (FAR - 60)) ** 0.8), tz + (dz / all) * far];
  const at = beside.map((value, i) => mix(value, flown[i], up));
  // the window begins where the egg was, on the left, and comes to the middle
  return eye({ at, yaw: Math.atan2(tx - at[0], tz - at[2]), pitch: 0, f: 1500, cx: mix(mix(400, 640, up), W / 2, go), cy: mix(mix(745, 520, up), 560, go), roll: 0.02 * Math.sin(Math.PI * up) });
}

/** The milk glass of the tower in its warm light, and on it the shadows of two people with a crib between them */
function milkGlass(ctx, see, t) {
  const [x, z] = TOWER;
  const [ex, , ez] = see.at;
  const towards = Math.atan2(ez - z, ex - x);
  const half = Math.acos(clamp(PANE.high[1] / Math.hypot(ex - x, ez - z))) * 0.985;
  const on = (turn, share) => { const r = mix(PANE.low[1], PANE.high[1], share); return see([x + r * Math.cos(towards + turn), mix(PANE.low[0], PANE.high[0], share), z + r * Math.sin(towards + turn)]); };
  const edge = (share, from, to) => Array.from({ length: 33 }, (_, i) => on(mix(from, to, i / 32), share));
  const [cx, cy, k] = on(0, 0.46);
  const wide = Math.abs(on(half, 0.5)[0] - cx);
  form(ctx, [...edge(0.985, -half, half), ...edge(0.02, half, -half)], '#8a5796',
    orb(cx, cy, Math.min(900, 1.05 * wide), '#f0a67e', 1), orb(cx, cy, Math.min(700, 0.72 * wide), '#ffe0ab', 1), orb(cx, cy + 0.6 * k, Math.min(420, 0.4 * wide), '#fffbe8', 0.95),
    sh(cx, on(0, 1)[1], cx, on(0, 0.6)[1], '#a9609a', 0.6),
    k > 4 && ((c) => {
      const [, floor] = on(0, 0.03);
      const soft = flatLook('#4a2a72');
      c.save();
      c.globalAlpha *= smooth(4, 10, k);
      personS(c, cx - 5.6 * k, floor, 10.2 * k, { t, look: soft, lean: 0.3, nod: -0.5, arms: 'desk' });
      personS(c, cx + 5.4 * k, floor, 9.4 * k, { t, look: soft, hair: 'bun', flip: true, lean: 0.25, nod: -0.5, arms: 'desk' });
      form(c, (q) => { const rim = floor - 5 * k; q.rect(cx - 2.7 * k, rim, 5.4 * k, 1.9 * k); q.rect(cx - 2.3 * k, rim, 0.22 * k, 5 * k); q.rect(cx + 2.1 * k, rim, 0.22 * k, 5 * k); q.moveTo(cx + 2 * k, rim); q.arc(cx + 1.3 * k, rim, 0.62 * k, 0, Math.PI, true); }, '#4a2a72');
      c.restore();
    }));
  if (k > 2.4) for (let i = -4; i <= 4; i++) { // the bars between the panes
    const [low, high] = [on((i / 4.6) * half, 0), on((i / 4.6) * half, 1)];
    form(ctx, limb([low.slice(0, 2), high.slice(0, 2)], [0.13 * k, 0.17 * k], 4), rgba('#5a45a8', 0.85));
  }
  halo(ctx, cx, cy, Math.max(60, 1.25 * wide), '#ffb26a', 0.42 * mix(1, 0.4, smooth(300, 900, wide)), { flat: 0.55, grain: 0.3 });
  return [cx, cy, wide];
}

/** The night with the switch, the lamps and the tower. Returns where its glass is on the screen, and half its width */
export function hardestWorld(ctx, t, s) {
  const p = hardestPlan(s);
  const see = hardestEye(t, p);
  let glass = null;
  field(ctx, see, t, { warm: 0.3 });
  const [x, z] = TOWER;
  const far = (c) => {
    streak(c, see, [x, 9, z], 5, '#ffb45e', 0.5 * smooth(60, 200, Math.hypot(see.at[0] - x, see.at[2] - z)), { long: 4 });
    tower(c, see, t, { at: TOWER, people: 0, lit: 1, light: ['#e79a86', -1] });
    glass = milkGlass(c, see, t);
  };
  lampRows(ctx, see, { cyan: () => 1, gold: () => 1, paint: 1, among: [[z, far], [0, (c) => theSwitch(c, see, t, decadePlan(s), { months: 0 })]] });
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
    const share = s2(clamp((u - 0.08) / 0.62));
    const [x, y] = [mix(one.x, wx, share), mix(one.y, wy, share)];
    eggsWorld(ctx, t, s, { bare: true });
    const open = clamp((u - 0.1) / 0.9);
    const radius = 2100 * open ** 1.9;
    if (radius > 1) {
      lightOver(ctx, 'the far window', (c) => hardestWorld(c, t, own), ringOfLight(x, y, 0, radius, 50 + 0.4 * radius));
      ringGlow(ctx, x, y, radius, 70 + 0.3 * radius, '#ffcf87', 0.5 * Math.sin(Math.PI * open));
    }
    const left = 1 - smooth(0.6, 0.86, u);
    if (left > 0) {
      ctx.save();
      ctx.globalAlpha *= left;
      egg(ctx, x, y, Math.exp(mix(Math.log(one.size), Math.log(38 * wk), share)), { glow: 0.5, window: share });
      ctx.restore();
    }
    return undefined;
  },
};
