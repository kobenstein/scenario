// 3.39 · Inside one of the fifteen stores. The machine covers a whole wall with sums, all of them end below zero. The best one is = 0, and out of its equals sign unfolds a deck chair.
import {
  art, bk, circlePts, clamp, form, H, halo, limb, lin, mix, mixHex, P, plate, prng, rgba, s2, scaled, sh, spline, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { CLOTHS, fifteen, labPlan, ROW, storeX, tinyAwning, tinyStore, wideAt } from './s3_lab.mjs';
import { clipped, evenly, type } from './s3_teile.mjs';

const LAST = ROW.count - 1; // the store we go into
const FLOOR = 868;
/** Where the sum ends: the equals sign and the zero */
const SUM = { x: 640, y: 470, wide: 330, thick: 46, gap: 118, zero: { x: 1180, y: 470, r: 236 } };
/** Where the deck chair stands */
const CHAIR = { x: 640, y: FLOOR + 62 };

/** When what happens in 3.39 */
export function nothingPlan(s) {
  const a = s.r('3.39');
  const w = (word, nth = 0) => s.T.G(word, nth, a - 0.05);
  return { a, best: w('best'), machine: w('machine'), math: w('math'), decided: w('decided'), smartest: w('smartest'), do: w('nothing') - 0.24, nothing: w('nothing'), end: s.r('3.40') };
}

// ── the room ──
const room = () => art('nothing room', W + 160, H + 120, (c) => {
  c.translate(80, 60);
  c.drawImage(plate(W + 160, H + 120, (x, y) => clamp(0.08 + 0.72 * (Math.hypot((x - 1100) / 1250, (y - 480) / 900)) ** 1.3), [[0, '#3f63c4'], [0.3, '#2f48a4'], [0.62, '#232f80'], [1, '#161c58']], { grain: 0.16, step: 5, seed: 339 }), -80, -60);
  form(c, (q) => q.rect(-80, FLOOR - 30, W + 160, 30), '#3a4bb0', sh(0, FLOOR, 0, FLOOR - 28, '#1b2264', 0.7), sh(0, FLOOR - 34, 0, FLOOR - 22, '#9fb8ff', 0.6));
  form(c, (q) => q.rect(-80, FLOOR, W + 160, 300), '#4a3a86', sh(0, FLOOR - 10, 0, FLOOR + 90, '#1f1a58', 0.8), sh(-80, 0, 700, 0, '#1f1a58', 0.6));
  for (let i = -16; i < 22; i++) form(c, [[960 + i * 118, FLOOR], [960 + i * 118 + 4, FLOOR], [960 + i * 236 + 10, 1140], [960 + i * 236, 1140]], rgba('#1b1450', 0.5));
}, 1);
/** Sums, row over row, all of them right and all of them below zero. The corner for the words stays free */
const sums = () => art('nothing sums', W, 860, (c) => {
  const random = prng(39);
  for (let row = 0; row < 15; row++) {
    const y = 60 + row * 57;
    let x = -30 - 90 * random() + (row < 6 ? 1010 : 0);
    while (x < W) {
      const [a, b] = [3 + Math.floor(42 * random()), 2 + Math.floor(18 * random())];
      const c2 = a * b + 7 + Math.floor(380 * random());
      const text = `${a} × ${b} − ${c2} = −${c2 - a * b}`;
      const size = 40 + 9 * random();
      type(c, text, x, y + 5 * Math.sin(x * 0.01 + row), { size, font: 'italic', color: rgba('#f4f0e4', 0.72 + 0.28 * random()) });
      x += text.length * size * 0.44 + 46;
    }
  }
}, 1);

/** From a down round the lower side of a wheel and up to b (a right, b left of it), 42 points */
function beltRound(a, b, x, y, r) {
  const touch = ([px, py], side) => { // the angle where the straight part leaves the wheel
    const [dx, dy] = [px - x, py - y];
    return Math.atan2(dy, dx) + side * Math.acos(Math.min(1, r / Math.hypot(dx, dy)));
  };
  let [from, to] = [touch(a, 1), touch(b, -1)];
  while (to < from) to += 2 * Math.PI;
  const arc = Array.from({ length: 25 }, (_, i) => {
    const angle = mix(from, to, i / 24);
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  });
  return evenly([a, ...arc, b], 42);
}
/** The deck chair, (0, 0) = the ground in its middle. open 0 = its two beams lie one above the other as an equals sign (at SUM) … 1 = it stands · cloth 0..1 = how far it has rolled out, seat = { x, y, r, share } the wheel that lies in it, press = px it is pressed down */
function chair(c, open, cloth, press = 0, seat = null) {
  const beams = [
    { from: [[-SUM.wide / 2, -SUM.gap / 2], [SUM.wide / 2, -SUM.gap / 2]], to: [[-250, 0], [262, -356 + press * 0.3]] },
    { from: [[-SUM.wide / 2, SUM.gap / 2], [SUM.wide / 2, SUM.gap / 2]], to: [[206, 0], [-300, -214 + press * 0.3]] },
  ];
  const at = { x: SUM.x - CHAIR.x, y: SUM.y - CHAIR.y };
  const ends = beams.map(({ from, to }) => {
    const mids = [from, to].map(([p, q]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]);
    const long = [from, to].map(([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]));
    const angle = mix(0, Math.atan2(to[1][1] - to[0][1], to[1][0] - to[0][0]) + (to[1][0] < to[0][0] ? Math.PI * (to[1][1] < to[0][1] ? 1 : -1) : 0), open);
    const flip = to[1][0] < to[0][0] ? -1 : 1;
    const half = mix(long[0], long[1], open) / 2;
    const [mx, my] = [mix(mids[0][0] + at.x, mids[1][0], open), mix(mids[0][1] + at.y, mids[1][1], open) - 90 * Math.sin(Math.PI * clamp(open))];
    return { low: [mx - flip * half * Math.cos(angle), my - flip * half * Math.sin(angle)], high: [mx + flip * half * Math.cos(angle), my + flip * half * Math.sin(angle)] };
  });
  const [back, front] = ends;
  const wood = (from, to, tone) => {
    const thick = mix(SUM.thick, 26, clamp(open)) / 2;
    form(c, limb([from, to], [thick, thick]), mixHex('#fff6e4', tone, Math.round(clamp(open) * 16) / 16), open > 0.05 && sh(0, Math.max(from[1], to[1]) + 40, 0, Math.min(from[1], to[1]), '#8a4a4a', 0.55 * clamp(open)), open > 0.05 && sh(from[0], from[1] - 40, from[0] + 30, from[1] + 20, '#fff0c0', 0.4));
  };
  wood(front.low, front.high, '#c98a46');
  // the cloth: a roll at the back beam, it runs down and up to the front beam. Once she lies in it, it goes round her like a belt round a wheel
  const [light, dark] = CLOTHS[LAST % 5];
  const deep = 17;
  const [a, b] = [back.high, front.high];
  const low = [-44, mix(a[1], b[1], 0.6) + 190];
  let line = evenly(spline([a, [mix(a[0], low[0], 0.45), mix(a[1], low[1], 0.62)], low, [mix(low[0], b[0], 0.5), mix(low[1], b[1], 0.34)], b], 40), 42);
  if (seat && seat.share > 0) {
    const round = beltRound(a, b, seat.x, seat.y, seat.r + 17);
    line = line.map(([px, py], i) => [mix(px, round[i][0], seat.share), mix(py, round[i][1], seat.share)]);
  }
  const shade = sh(0, low[1] + 40, 0, low[1] - 160, '#a58ac6', 0.6);
  if (cloth > 0) {
    const out = limb(evenly(line, 42, cloth), Array(6).fill(deep));
    form(c, out, light, shade);
    clipped(c, out, (q) => { // its stripes run across
      const across = (i, way) => {
        const [p, n] = [line[Math.max(0, i - 1)], line[Math.min(41, i + 1)]];
        const long = Math.hypot(n[0] - p[0], n[1] - p[1]) / (way * 2 * deep) || 1;
        return [line[i][0] - (n[1] - p[1]) / long, line[i][1] + (n[0] - p[0]) / long];
      };
      for (let i = 0; i < line.length - 3; i += 6) form(q, [across(i, -1), across(i + 1, -1), across(i + 2, -1), across(i + 3, -1), across(i + 3, 1), across(i + 2, 1), across(i + 1, 1), across(i, 1)], dark, sh(0, low[1] + 40, 0, low[1] - 160, '#4a2a6c', 0.5));
    });
  }
  const roll = Math.min(1, 2.4 * open) * mix(40, deep, clamp(cloth) ** 1.6); // what is still rolled up
  if (roll > 1 && cloth < 1) {
    const [x, y] = evenly(line, 2, clamp(cloth))[1];
    form(c, circlePts(x, y, roll, 40), light, sh(x + 40, y + 40, x - 10, y - 14, '#a58ac6', 0.75));
    for (let i = 0; i < 3; i++) { // the edges of its layers
      const angle = 1.2 - 9 * cloth + i * 2.1;
      form(c, limb(Array.from({ length: 12 }, (_, k) => [x + roll * (0.34 + 0.2 * i) * Math.cos(angle + k * 0.36), y + roll * (0.34 + 0.2 * i) * Math.sin(angle + k * 0.36)]), [1.6, 2.6, 1.6]), dark);
    }
  }
  wood(back.low, back.high, '#e2a65a');
  return ends;
}
/** A long drink on the floor, with straw and a slice of lemon */
const drink = () => art('nothing drink', 130, 230, (c) => {
  c.translate(60, 220);
  form(c, limb([[8, -90], [34, -196]], [4, 4]), '#f6efe2');
  form(c, [[-34, -128], [34, -128], [26, 0], [-26, 0]], rgba('#bfeaff', 0.55), sh(-40, 0, -14, 0, '#ffffff', 0.9), sh(44, 0, 16, 0, '#4f7be0', 0.6));
  form(c, [[-32, -100], [32, -100], [25, -4], [-25, -4]], '#ffb95e', sh(0, 0, 0, -90, '#e0785a', 0.8), sh(-36, 0, -16, 0, '#fff0b8', 0.8));
  form(c, (q) => q.ellipse(-34, -128, 20, 20, 0, 0, 7), '#fbe28a', sh(-14, -110, -40, -140, '#e09a3c', 0.6));
  form(c, (q) => q.ellipse(-34, -128, 13, 13, 0, 0, 7), '#fff4c4');
}, 1);

/** Where she lies at the end of 3.39, on the screen, and which way she has turned by then */
export const lying = (t, s) => {
  const plan = nothingPlan(s);
  const push = 1 + 0.03 * lin(plan.a, plan.end, t);
  return { x: 960 + (CHAIR.x - 26 - 960) * push, y: 560 + (CHAIR.y - 262 + 26 - 560) * push, r: 142 * push, turn: turnAt(t, plan), lean: -0.5, glow: 0.3 };
};
const turnAt = (t, plan) => {
  const lies = plan.nothing - 0.16;
  return spin(t, plan.a - 3, 7, 1) - (t > lies ? 5.6 * (t - lies - (1 - Math.exp(-(t - lies) * 1.6)) / 1.6) : 0);
};
/** 3.39. show = { disc: false } leaves her out, for the passage */
export function nothing(ctx, t, s, show = {}) {
  const plan = nothingPlan(s);
  const push = 1 + 0.03 * lin(plan.a, plan.end, t);
  const sum = plan.decided - 0.16; // the result stands there
  const unfold = plan.smartest + 0.02;
  const lies = plan.nothing - 0.16;
  const warm = smooth(unfold + 0.2, lies + 0.2, t);
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(push, push);
  ctx.translate(-960, -560);
  withUnit(push, () => {
    ctx.drawImage(room(), -80, -60);
    // where she is: first in the middle of her sums, then the zero, then in the deck chair
    const toZero = smooth(sum - 0.62, sum - 0.06, t);
    const jump = lin(lies - 0.52, lies, t);
    const { zero } = SUM;
    const seat = [CHAIR.x - 26, CHAIR.y - 262];
    const press = t < lies ? 0 : 26 * (1 - Math.exp(-(t - lies) * 12) * Math.cos((t - lies) * 17));
    const x = jump > 0 ? mix(zero.x, seat[0], jump) : mix(880, zero.x, toZero);
    const y = jump > 0 ? mix(zero.y, seat[1] + press, jump) - 250 * 4 * jump * (1 - jump) * 0.6 : mix(500, zero.y, toZero);
    const r = mix(150, 142, toZero);
    // the sums spread from her over the whole wall
    const wave = 170 + 1500 * smooth(plan.a + 0.35, plan.math + 0.35, t);
    const calm = smooth(sum - 0.5, sum + 0.1, t);
    if (t > plan.a + 0.3 - 1) {
      const lay = (from, to, alpha) => {
        if (alpha <= 0.01 || to <= from) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(880, 500, to, 0, 7);
        if (from > 0) ctx.arc(880, 500, from, 0, 2 * Math.PI, true);
        ctx.clip();
        ctx.globalAlpha *= alpha;
        ctx.drawImage(sums(), 0, 0);
        ctx.restore();
      };
      lay(0, Math.max(0, wave - 260), mix(0.5, 0.15, calm));
      for (let i = 0; i < 4; i++) lay(Math.max(0, wave - 260 + i * 65), wave - 195 + i * 65, mix(0.6 + 0.13 * i, 0.15, calm));
    }
    // light: cyan from her, later the evening sun of the zero
    halo(ctx, x, y, 620, P.c1, 0.5 * (1 - 0.7 * warm), { grain: 0.45 });
    if (warm > 0) {
      halo(ctx, zero.x, zero.y, 900, '#ffb86a', 0.66 * warm, { grain: 0.5 });
      form(ctx, (c) => c.ellipse(zero.x, zero.y, 196, 214, 0, 0, 7), rgba('#ffd98a', warm), sh(0, zero.y + 230, 0, zero.y - 120, '#f08a5a', 0.85 * warm));
      halo(ctx, 900, 960, 900, '#ffb070', 0.5 * warm, { flat: 0.24, grain: 0.5 });
      ctx.save();
      ctx.globalAlpha *= 0.62 * warm;
      form(ctx, [[CHAIR.x - 320, CHAIR.y - 4], [CHAIR.x + 220, CHAIR.y - 4], [CHAIR.x - 160, CHAIR.y + 130], [CHAIR.x - 1000, CHAIR.y + 130]], '#1b1450'); // the shadow of the chair, away from the sun
      ctx.restore();
    }
    // the zero is drawn round her with chalk
    const round = smooth(sum - 0.2, sum + 0.16, t);
    if (round > 0) {
      const line = Array.from({ length: 61 }, (_, i) => {
        const angle = -1.9 - 2 * Math.PI * (i / 60) * round;
        return [zero.x + 212 * Math.cos(angle), zero.y + zero.r * Math.sin(angle)];
      });
      form(ctx, limb(line, Array(9).fill(23)), '#fff6e4', sh(zero.x + 260, zero.y + 260, zero.x + 60, zero.y, '#c9b8e4', 0.45 * (1 - warm)));
    }
    // words
    const write = (text, y0, time, size, colour) => {
      const share = lin(time - 0.06, time + 0.32, t);
      if (share > 0) clipped(ctx, (c) => c.rect(60, y0 - size, 1000 * s2(share), size * 1.4), (c) => type(c, text, 112, y0, { size, color: colour }));
    };
    write('BEST RESULT:', 188, Math.max(plan.best, plan.a + 0.52), 138, '#fff6e4');
    // the equals sign, then the chair
    const bars = xo(lin(sum - 0.12, sum + 0.14, t));
    const open = t < unfold ? 0 : bk(lin(unfold, unfold + 0.56, t), 1.1);
    const cloth = smooth(unfold + 0.36, unfold + 0.8, t);
    if (bars > 0) {
      ctx.save();
      ctx.translate(CHAIR.x, CHAIR.y);
      if (open <= 0) clipped(ctx, (c) => c.rect(SUM.x - CHAIR.x - SUM.wide, -900, SUM.wide / 2 + (SUM.wide + 60) * bars, 1000), (c) => chair(c, 0, 0));
      else chair(ctx, open, cloth, press, { x: x - CHAIR.x, y: y - CHAIR.y, r, share: t < lies ? 0 : Math.min(1, (t - lies) / 0.12) });
      ctx.restore();
    }
    // she
    const lean = jump > 0 ? -0.5 * jump : 0;
    if (show.disc !== false) scaled(ctx, x, y, 1, (c) => turbine(c, 0, 0, r, { turn: turnAt(t, plan), blur: 0.5, lit: 0.95, glow: 0.6 * (1 - 0.5 * warm) }), lean);
    const glass = bk(lin(lies + 0.06, lies + 0.34, t), 1.4);
    if (glass > 0) scaled(ctx, CHAIR.x + 344, CHAIR.y + 26, Math.max(0.01, glass), (c) => c.drawImage(drink(), -60, -220));
    write('DO NOTHING', 330, plan.do, 158, mixHex('#fff6e4', '#ffd27c', 0.6));
  });
  ctx.restore();
}

// ── 3.38 → 3.39 ──
/** Into the last store, under its awning. */
export const underTheAwning = {
  k: 'fn', lead: 0.56, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.39', '3.40');
    const wide = wideAt(t, labPlan(s));
    const from = { x: 960 + (storeX(LAST) - 960) * wide, y: 700 + (ROW.y - 50 - 700) * wide, r: (ROW.wide / 2) * wide };
    const now = zoomBetween(from, { x: 960, y: 540, r: 965 }, s2(u));
    const k = now.r / (ROW.wide / 2); // px for each px of the lab
    if (now.r < 940) through(ctx, from, now, () => fifteen(ctx, t, s, { store: u < 0.16 ? null : LAST }));
    const up = smooth(0.4, 0.82, u); // how far its awning has gone up
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.16, u); // it steps out from behind the glass
    ctx.translate(now.x, now.y + 50 * k);
    ctx.scale(k, k);
    withUnit(k, () => tinyStore(ctx, LAST, t, { open: 0, light: 0, day: 0.4, density: 9, awning: up <= 0 }));
    ctx.restore();
    // the awning goes up, behind it is the room
    if (up > 0) {
      const [top, low] = [now.y - 32 * k, now.y + 46 * k];
      clipped(ctx, (c) => c.rect(now.x - now.r, top, 2 * now.r, low - top), (c) => {
        c.save();
        // the room grows with its opening until it has its full size, then only the frame goes on past us
        const near = (1.42 * now.r) / 965;
        const size = near < 0.7 ? near : Math.min(1, near - (clamp(near, 0.7, 1.3) - 0.7) ** 2 / 1.2);
        c.translate(now.x, mix(now.y + 7 * k, 540, smooth(0.55, 0.95, now.r / 965)));
        c.scale(size, size);
        c.translate(-960, -540);
        withUnit(size, () => nothing(c, t, next));
        c.restore();
      });
    }
    if (up <= 0) return;
    ctx.save();
    ctx.translate(now.x, now.y + 50 * k);
    ctx.scale(k, k);
    withUnit(k, () => tinyAwning(ctx, LAST, 1.7 * up));
    ctx.restore();
  },
};
