// 6.01 to 6.04: the soufflé that rises and falls like the hype, a toaster as large as a house, one perfect slice in front of a mountain of burnt ones, and the kitchen floor with children and pets underfoot.
import { art, at, bk, clamp, even, form, halo, kf, lin, mix, mixHex, orb, osc, P, personS, prng, q4, rgba, ring, rrPts, s2, scaled, sh, soft, spline, W } from '../../../../bausatz/index.mjs';
import { capsule, CAST, CHINA, cup, IRON, matter, oval, part, plank, put, robotF, robotT, SHELL, steam } from './signs.mjs';
import { armTo, around, becoming, embossed, ENAMEL, inBetween, INKED, leverAt, puffs, shade, SKY, sliceAt, STEEL, toast, toaster, TOASTER, toastPicture, wall, WOODS } from './s6.mjs';
import { flight, passing } from './s6-fly.mjs';

// ── the soufflé ──
const CAKE = [matter('#dd9a45', '#ffe5a6', '#84453f', '#fff6d0'), matter('#a9643c', '#f0b468', '#562c42', '#ffe0a0')];
const DARKER = matter('#6d3b3c', '#c07f48', '#3a1d3a', '#f0b878');
/** The front of a robot head in dough, 100 units = the dish, y up from its rim */
const HEAD = even([[-44, 0, 1], [-52, 30], [-58, 62], [-50, 96], [-26, 117], [0, 122], [26, 117], [50, 96], [58, 62], [52, 30], [44, 0, 1]], 130, 0.5);
const VISOR = even([[-44, 74], [-26, 86], [0, 88], [26, 86], [44, 74], [44, 48], [32, 26], [0, 18], [-32, 26], [-44, 48]], 80, 0.5);
/** What rising and falling does to a spot of the dough: flat, then up, then a slumped heap that leans over the rim */
const dough = (rise, fall) => ([x, up]) => {
  const high = mix(0.07, 1, rise);
  const wide = mix(0.86, 1, rise);
  const hollow = 1 - 0.42 * Math.exp(-(((x + 8) / 24) ** 2));
  const [fx, fy] = [x * (1.04 + 0.0016 * up) + up * 0.1, up * 0.36 * hollow + (up > 8 ? 2.4 * Math.sin(x * 0.11 + 1) : 0)];
  return [mix(x * wide, fx, fall), -mix(up * high, fy, fall)];
};
/** A soufflé in the shape of a robot head. x, y = under its dish, w = width of the dish in px */
function souffle(ctx, x, y, w, { rise = 1, fall = 0, lamp, sag = 0 } = {}) {
  const size = w / 100;
  const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
  scaled(ctx, x, y, size, (c) => {
    const bend = dough(rise, clamp(fall + 0.1 * sag));
    const place = (points) => points.map(bend).map(([px, py]) => [px, py - 38]);
    const light = CAKE[0];
    for (const side of [-1, 1]) part(c, place(oval([side * 55, 60], 11, 20, 0, 30)), DARKER, near, { edge: 0.1 });
    part(c, place(HEAD), light, near, { edge: 0.05, wrap: 0.42 });
    form(c, place(HEAD), null, (q) => {
      for (const [px, py, r] of [[-30, 104, 13], [18, 110, 16], [42, 92, 9], [-8, 100, 8]]) form(q, place(oval([px, py], r, r * 0.6, 0, 20)), rgba('#84453f', 0.45));
    });
    part(c, place(VISOR), DARKER, near, { edge: 0.05 });
    const lens = place(oval([0, 54], 15, 17, 0, 40));
    part(c, lens, matter('#f6cf62', '#fffbe2', '#c98a3a', '#ffffff'), near);
    if (fall > 0.3) { // the crust has cracked
      c.save();
      c.globalAlpha *= lin(0.3, 0.8, fall);
      c.strokeStyle = '#6d3b3c';
      c.lineWidth = 1.8;
      c.lineCap = 'round';
      for (const line of [[[-40, 60], [-22, 100], [-26, 118]], [[30, 70], [36, 104], [20, 116]], [[4, 92], [10, 112]]]) {
        c.beginPath();
        place(line).forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
        c.stroke();
      }
      c.restore();
    }
    // the dish: ribbed china
    const dish = [[-49, -40], [49, -40], [45, 0], [-45, 0]];
    part(c, dish, CHINA, near, { edge: 0.03 });
    form(c, dish, null, (q) => { for (let i = -8; i < 9; i++) form(q, [[i * 5.8 - 0.8, -33], [i * 5.8 + 0.8, -33], [i * 5.3 + 0.8, -3], [i * 5.3 - 0.8, -3]], rgba('#8f7fb4', 0.5)); });
    part(c, plank(-51, -43, 102, 8, 3), CHINA, near, { edge: 0.1 });
    form(c, place(HEAD).filter(([, py]) => py > -46), null); // nothing hangs under the rim
  });
}

// ── 6.01: it rises, it falls ──
const OVEN = { x: 1050, y: 76, w: 520, h: 1004 };
const PANE = { x: 1098, y: 366, w: 424, h: 410 };
const SHELF = PANE.y + 356;
const HEAT = [1310, 590];
const COUNTER = 760;
const kitchenWall = around(1330, 560, 620, 0.9, 1.5);
function oven(ctx, t, { hot = 1 } = {}) {
  const body = matter('#6b6bb4', '#ffd9a4', '#34357c', '#fff0d0');
  part(ctx, plank(OVEN.x, OVEN.y, OVEN.w, OVEN.h, 14), body, [500, -200], { edge: 0.02, wrap: 0.3, dark: 0.4 });
  form(ctx, plank(OVEN.x + 24, OVEN.y + 26, OVEN.w - 48, 148, 10), '#4a4b98', sh(0, OVEN.y + 180, 0, OVEN.y + 60, '#7f7fc6', 0.6));
  for (let i = 0; i < 4; i++) {
    const [x, y] = [OVEN.x + 100 + i * 107, OVEN.y + 100];
    part(ctx, oval([x, y], 32), STEEL, [500, -200], { edge: 0.1 });
    const turn = [-0.9, 0.7, 0, -0.3][i];
    form(ctx, put(plank(-4, -28, 8, 26, 3), [x, y], turn), '#34357c');
  }
  part(ctx, plank(PANE.x - 30, PANE.y - 30, PANE.w + 60, PANE.h + 70, 18), { ...body, ground: '#4a4b98' }, HEAT, { edge: 0.03, wrap: 0.2 });
  part(ctx, capsule([PANE.x + 6, PANE.y - 66], [PANE.x + PANE.w - 6, PANE.y - 66], 12), STEEL, [600, -300], { edge: 0.2 });
  const flicker = 1 + 0.03 * Math.sin(t * 7) + 0.02 * Math.sin(t * 11.3);
  form(ctx, plank(PANE.x, PANE.y, PANE.w, PANE.h, 10), '#c8682e', sh(0, PANE.y + PANE.h, 0, PANE.y + 40, '#ffb84e', hot * 0.95), orb(HEAT[0], PANE.y + PANE.h - 20, 330 * flicker, '#ffe9a0', 0.95 * hot), sh(PANE.x, 0, PANE.x + 60, 0, '#7a3a34', 0.7), sh(PANE.x + PANE.w, 0, PANE.x + PANE.w - 60, 0, '#7a3a34', 0.7));
}
/** What the way into the next picture needs: the block of the oven as an outline */
const OVEN_BLOCK = [OVEN.x + OVEN.w / 2, OVEN.y + OVEN.h / 2, OVEN.h / 2];
function hype(ctx, t, s) {
  const [up, down, again] = [s.w('rise'), s.w('crash'), s.w('more')];
  const rise = kf(t, [[s.a, 0], [s.r('6.01') + 0.2, 0.12, s2], [up - 0.2, 0.5, s2], [up + 0.42, 1.06, s2], [down, 1.02, s2]]);
  const fall = bk(lin(down + 0.02, down + 0.34, t), 1.1);
  const share = lin(s.a, s.b, t);
  const zoom = mix(1.06, 1, s2(share));
  scaled(ctx, 1310 * (1 - zoom), 700 * (1 - zoom), zoom, (c) => {
    wall(c, 'kitchen of the oven', (x, y) => 0.2 + 0.62 * around(120, 160, 820, 0.8)(x, y) + 0.5 * kitchenWall(x, y));
    // morning comes in on the left
    part(c, plank(96, 96, 300, 390, 8), WOODS.white, [600, -200], { edge: 0.04 });
    form(c, plank(120, 120, 252, 342), '#a9c0f4', sh(0, 470, 0, 180, '#fff0d6', 0.95));
    form(c, spline([[110, 470], [200, 408], [300, 432], [390, 380]], 20).concat([[390, 470], [110, 470]]), '#9d93cf');
    form(c, plank(241, 120, 10, 342), '#d8cfe8');
    form(c, plank(120, 286, 252, 10), '#d8cfe8');
    form(c, [[404, 120], [404, 460], [1030, 752], [860, 752]], null, sh(404, 300, 980, 700, '#fff6e2', 0.42));
    halo(c, HEAT[0], HEAT[1], 780, P.amber, 0.5, { grain: 0.4 });
    oven(c, t);
    c.save();
    c.beginPath();
    c.rect(PANE.x, PANE.y, PANE.w, PANE.h);
    c.clip();
    for (let i = 0; i < 9; i++) form(c, plank(PANE.x + 14 + i * 48, SHELF + 2, 8, 30), '#7a3a34');
    form(c, plank(PANE.x, SHELF, PANE.w, 9), '#5c2b34');
    souffle(c, HEAT[0], SHELF, 206, { rise, fall, lamp: [HEAT[0] - 120, PANE.y + 780] });
    puffs(c, HEAT[0], SHELF - 80, 120, t - down - 0.12, { colour: '#fff0c8', a: 0.75, wide: 1.5, long: 1.1 });
    form(c, [[PANE.x + 260, PANE.y], [PANE.x + 340, PANE.y], [PANE.x + 120, PANE.y + PANE.h], [PANE.x + 40, PANE.y + PANE.h]], 'rgba(255,250,226,.14)');
    c.restore();
    // the counter with the two that came before it
    part(c, plank(-140, COUNTER - 26, 1190, 36, 4), WOODS.pale, [300, -300], { edge: 0.06, deep: 200 });
    part(c, plank(-140, COUNTER + 10, 1190, 400), matter('#8d86c6', '#d9cfee', '#5a5296', '#ffffff'), [200, 200], { edge: 0, wrap: 0.5, shade: 0.8 });
    for (const x of [140, 560, 980]) form(c, plank(x - 3, COUNTER + 10, 6, 400), '#5a5296');
    for (const x of [350, 770]) part(c, capsule([x - 46, COUNTER + 74], [x + 46, COUNTER + 74], 8), STEEL, [300, 0], { edge: 0.2 });
    [620, 960].forEach((x, i) => {
      const knock = Math.max(0, 1 - Math.abs(t - again - 0.1 - i * 0.3) / 0.32);
      shade(c, oval([x - 60 - i * 46, COUNTER - 8], 148, 13), 0.4);
      souffle(c, x, COUNTER, 210, { fall: 1, sag: s2(lin(again + i * 0.3 - 0.1, again + i * 0.3 + 0.25, t)) + 0.4 * knock, lamp: [HEAT[0] - 40, 420] });
      puffs(c, x, COUNTER - 116, 74, t - again - i * 0.3, { colour: '#ffffff', a: 0.6, seed: 4 + i });
    });
    // Brooks has seen this before: he drinks his coffee
    form(c, plank(1560, 1010, 500, 200), '#7d74b8', sh(1560, 1010, 1900, 1100, '#c9a0a8', 0.6));
    const sip = s2(lin(again - 0.1, again + 0.5, t)) - s2(lin(again + 1.0, again + 1.6, t));
    part(c, capsule([1716, 1050], [1716, 850], 14), INKED, HEAT);
    part(c, plank(1620, 806, 190, 32, 14), WOODS.oak, HEAT, { edge: 0.08 });
    personS(c, 1688, 1062, 860, {
      ...CAST.brooks, t, flip: true, sit: 1, arms: 'carry', load: (q, lx, ly) => cup(q, lx - 4, ly + 150, 112, { lamp: [900, -300], flip: true, coffee: 0.8 }), low: 0.62 - 0.5 * sip, nod: 0.1 * sip, bow: 0.03, l: 0.15, r: 1, front: 0.75,
    });
  });
  // a whisk hangs right in front of the lens
  ctx.drawImage(soft('whisk before the lens', 460, 760, (c) => {
    form(c, capsule([230, -20], [230, 330], 24, 18), '#2f2a66', sh(260, 0, 200, 0, '#8f86c4', 0.7));
    c.strokeStyle = '#3b3676';
    c.lineWidth = 15;
    for (const wide of [30, 90, 150]) {
      c.beginPath();
      c.moveTo(222, 320);
      c.bezierCurveTo(230 - wide * 1.3, 500, 230 - wide, 700, 230, 700);
      c.bezierCurveTo(230 + wide, 700, 230 + wide * 1.3, 500, 238, 320);
      c.stroke();
    }
  }, 14), 330 + 26 * (1 - share) + 6 * osc(t, 1, 2), -210, 460, 760);
}

// ── 6.02: a toaster as large as a house ──
const GROUND = 902;
const GIANT = { x: 850, w: 1080 };
const SUN = [1790, 330];
const meadow = around(1790, 520, 1250, 0.62, 1.5);
const POP = 0.62; // seconds before the end of the shot in which the slice jumps
/** Where the slice is after it has jumped, seconds since then: up out of the slot, turning, and slower at the top */
const jumped = (since) => [GIANT.x - 0.2 * GIANT.w + 330 * since, GROUND - 0.445 * GIANT.w - 1700 * since + 1250 * since ** 2, 0.42 * Math.sin(since * 2.4)];
const inSlot = (y) => y + 176 > GROUND - 0.52 * GIANT.w; // so low its foot is still behind the front of the toaster
function house(ctx, x, y, w, i) {
  const wallOf = matter(['#cfc3e2', '#e2cfd8', '#bfc4ea'][i % 3], '#fff6e6', '#9086c0', '#ffffff');
  part(ctx, plank(x - w / 2, y - w * 0.62, w, w * 0.62), wallOf, SUN, { edge: 0.03 });
  part(ctx, [[x - w * 0.58, y - w * 0.6], [x, y - w * 1.06], [x + w * 0.58, y - w * 0.6]], matter('#8d7fc4', '#f0cfc0', '#5a4f98', '#fff2dc'), SUN, { edge: 0.04 });
  for (const wx of [-0.27, 0.12]) form(ctx, plank(x + wx * w, y - w * 0.46, w * 0.15, w * 0.17), '#7c86c8', sh(x + w, y - w, x - w, y, '#dfe6ff', 0.5));
}
const skyOver = (ctx) => wall(ctx, 'sky over the toaster', (x, y) => 0.12 + 0.5 * clamp(y / 900) + 0.62 * meadow(x, y), SKY);
function lever(ctx, t, s, { slice = true, higher = false } = {}) {
  const [bend, clunk] = [s.w('starts') - 0.2, s.w('reliability')];
  const pressed = 0.08 + 0.1 * ring(t - s.a, 1.1, 1.2) + 0.28 * s2(lin(bend, clunk - 0.06, t)) + 0.6 * bk(lin(clunk - 0.06, clunk + 0.12, t), 0.8);
  const pop = s.b - POP;
  const up = bk(lin(pop - 0.03, pop + 0.1, t), 1.8);
  const press = clamp(pressed) * (1 - up);
  const hot = lin(clunk + 0.05, clunk + 0.4, t) * (1 - lin(pop, pop + 0.25, t));
  const thud = ring(t - clunk - 0.1, 7, 8) * 7;
  const share = lin(s.a, s.b, t);
  const zoom = mix(1.0, 1.045, s2(share));
  scaled(ctx, 1100 * (1 - zoom), 900 * (1 - zoom), zoom, (c) => {
    if (higher) { // the sky goes on above the picture, mirrored at its own edge
      c.save();
      c.translate(0, -197);
      c.scale(1, -1);
      skyOver(c);
      c.restore();
    }
    skyOver(c);
    halo(c, ...SUN, 620, '#fff2d0', 0.75);
    form(c, oval(SUN, 86, undefined, 0, 60), '#fffbea');
    // far away the street where people live
    form(c, spline([[-140, 816], [260, 770], [700, 806], [1200, 770], [1700, 806], [2080, 772]], 60).concat([[2080, 1300], [-140, 1300]]), '#aebbe8', sh(1900, 760, 700, 860, '#fff0d8', 0.8));
    [[96, 866, 170, 0], [276, 868, 128, 1], [1600, 868, 150, 2], [1762, 866, 118, 0], [1880, 868, 142, 1]].forEach((one) => house(c, ...one));
    for (const [x, r] of [[196, 34], [1510, 30], [1690, 26]]) {
      form(c, plank(x - 4, 850 - r, 8, r + 20), '#5a4f98');
      part(c, oval([x, 838 - r], r, r * 1.2), matter('#7f9fd0', '#f4f0d8', '#5361a6', '#ffffff'), SUN, { edge: 0.06 });
    }
    form(c, plank(-140, 864, W + 280, 400), '#a99fd4', sh(1700, 864, 500, 1000, '#ffe9cf', 0.85), sh(0, 1180, 0, 930, '#7d74b8', 0.7));
    // its long shadow falls towards us and to the left
    form(c, [[GIANT.x + 500, GROUND - 6], [GIANT.x - 520, GROUND - 6], [-360, 1130], [980, 1130]], null, sh(GIANT.x, GROUND, 260, 1180, '#6257a6', 0.72));
    c.save();
    c.translate(0, thud);
    toaster(c, GIANT.x, GROUND, GIANT.w, {
      lever: press, hot, lamp: SUN, light: ENAMEL.cream,
      bread: (q) => {
        for (const [x, i] of [[-20, 0], [19, 1]]) {
          const out = i === 0 && slice === false ? null : mix(-57, -44, i ? press : clamp(pressed)) - 2 * up * (i ? 1 : 0);
          if (out !== null && !(i === 0 && t > pop)) toast(q, x, out, 34, { burnt: 0.02, lamp: [80, -90], thick: 4 });
        }
        const [x, y, turn] = jumped(Math.max(0, t - pop));
        if (slice && t > pop && inSlot(y)) toast(q, (100 * (x - GIANT.x)) / GIANT.w, (100 * (y - GROUND)) / GIANT.w, 34, { burnt: 0.02, angle: turn, lamp: [80, -90], thick: 4 });
      },
      face: (q) => embossed(q, '1 · RELIABILITY', 0, -20.5, 13.4),
    });
    c.restore();
    if (hot > 0) steam(c, GIANT.x, GROUND - 560, 190, t, { strength: 0.5 * hot, colour: '#ffffff', strands: 3 });
    // you hang on its lever with everything you have
    const [hx, hy] = leverAt(GIANT.x, GROUND, GIANT.w, press);
    const tall = 268;
    const kick = Math.sin(t * 9.4) * lin(clunk + 0.1, clunk - 0.4, t);
    const feet = Math.min(GROUND + 14, hy + thud + tall * 0.985 + 4 * kick);
    const person = [hx + 34, feet, tall];
    shade(c, oval([hx - 26, GROUND + 18], 70, 8), 0.45);
    const grips = [[hx + 26, hy + thud - 10], [hx + 6, hy + thud - 10]];
    const arm = { lamp: SUN, flipped: true, bend: 1, pose: 'closed', turn: 0.3, flip: true, thick: 0.92 };
    armTo(c, person, CAST.you, grips[0], { ...arm, dim: 0.5 });
    personS(c, ...person, { ...CAST.you, t, flip: true, arms: 'none', ph: 0.12 + 0.07 * kick, amp: 0.34 * lin(clunk + 0.1, clunk - 0.2, t), nod: 0.5, l: 1, r: 0.25, lean: -0.5 * lin(clunk + 0.2, clunk - 0.2, t) });
    armTo(c, person, CAST.you, grips[1], arm);
    if (slice && t > pop) {
      const [x, y, turn] = jumped(t - pop);
      if (!inSlot(y)) toast(c, x, y, 366, { angle: turn, lamp: SUN, thick: 5 });
    }
  });
}
/** The slice in the air as [x, y, r] at time t */
const airborne = (t, s) => {
  const [x, y] = jumped(Math.max(0, t - s.b + POP));
  return [x, y, 183];
};
const ovenToToaster = {
  k: 'fn', lead: 0.55, dur: 1.15,
  fn(ctx, u, before, after) {
    const square = (r) => rrPts(-r * 0.62, -r, r * 1.24, r * 2, r * 0.03, 90);
    const from = even([[-0.518, 1, 1], [-0.518, -1, 1], [0.518, -1, 1], [0.518, 1, 1]], 120, 0.5);
    const middle = [GIANT.x, GROUND - 27 * GIANT.w / 100, 24 * GIANT.w / 100];
    const to = TOASTER.map(([x, y]) => [x / 24, (y + 27) / 24]);
    flight(ctx, u, before, after, {
      a: OVEN_BLOCK, b: middle, m: [960, 560, 430], edge: square,
      carrier(c, [x, y, r], v) {
        const there = inBetween(v, 0.16);
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const share = s2(lin(0.08, 0.5, v));
        scaled(c, x, y, r, (q) => {
          becoming(q, from, to, share, [matter('#6b6bb4', '#ffd9a4', '#34357c', '#fff0d0'), ENAMEL.cream], [3, -4], { edge: 0.03 });
          const glow = 1 - s2(lin(0.12, 0.42, v));
          if (glow > 0) form(q, rrPts(-0.43 - 0.5 * share, mix(-0.36, -0.8, share), 0.86 + share, mix(0.69, 0.08, share), 0.02), rgba('#ffb84e', glow), orb(0, 0.2, 0.6, '#ffe9a0', glow));
        });
        c.restore();
      },
    });
  },
};

// ── 6.03: once is enough for a video ──
const PHONE = { x: 566, y: 500, w: 372, h: 700, tilt: -0.05 };
const ON_SCREEN = [PHONE.x + 4, PHONE.y - 6, 124];
const PEAK = [1330, 268];
/** The outline of the mountain: how high it is at x */
const slope = (x) => {
  const side = Math.abs(x - PEAK[0]);
  return PEAK[1] + 60 * (side / 160) ** 0.8 + 0.5 * Math.max(0, side - 130) + 26 * Math.sin(x * 0.021) + 14 * Math.sin(x * 0.05);
};
const mountain = () => art('mountain of toast', W + 240, 1240, (c) => {
  const random = prng(603);
  const pieces = Array.from({ length: 760 }, () => {
    const x = -80 + random() * (W + 160);
    const top = slope(x);
    const y = top + 26 + (1120 - top) * random() ** 0.9;
    return { x, y, tone: random() < 0.035 ? 2 : 1, turn: random() * 6.3, flat: 0.45 + 0.5 * random(), big: random() };
  }).sort((a, b) => a.y - b.y);
  for (const { x, y, tone, turn, flat, big } of pieces) {
    const w = mix(74, 210, clamp((y - 240) / 860)) * (0.85 + 0.3 * big);
    c.save();
    c.translate(x + 120, y + 60);
    c.rotate(turn);
    c.scale(1, flat);
    const picture = toastPicture(tone);
    form(c, put(sliceAt(0, 0, w), [w * 0.04, w * 0.08]), rgba('#0b0a20', 0.5));
    c.drawImage(picture, -w * 0.58, -w * 0.62, w * 1.2, w * 1.24);
    c.restore();
  }
  // morning light lies on its left side, further down it is dark
  c.globalCompositeOperation = 'source-atop';
  form(c, plank(0, 0, W + 240, 1240), null, sh(260, 380, 1240, 900, '#e0c0d8', 0.34), sh(1900, 1250, 1300, 560, '#120f30', 0.6));
});
/** A slice that he throws away. It starts at the peak and tumbles down to one side */
function thrown(ctx, t, start, way) {
  const since = t - start;
  if (since <= 0 || since > 1.5) return;
  const [x, y] = [PEAK[0] + 10 + way * 330 * since, PEAK[1] - 150 - 330 * since + 680 * since ** 2];
  if (y > slope(x) + 60) return;
  toast(ctx, x, y, 78, { burnt: 1, angle: since * 7 * way, lamp: [200, -200], thick: 5 });
}
function onceInVideo(ctx, t, s) {
  const back = q4(lin(s.w('video') - 0.32, s.w('right') + 0.05, t));
  const zoom = Math.exp(mix(Math.log(3.15), 0, back)) * (1 + 0.012 * lin(s.a, s.b, t));
  const focus = [mix(ON_SCREEN[0], 960, 0), ON_SCREEN[1] + 20];
  const rest = [mix(960, focus[0], back), mix(520, focus[1], back)];
  scaled(ctx, rest[0] - focus[0] * zoom, rest[1] - focus[1] * zoom, zoom, (c) => {
    wall(c, 'morning behind the mountain', (x, y) => 0.24 + 0.72 * around(240, 200, 1150, 0.8)(x, y));
    form(c, [[-100, -100], [560, -100], [1700, 1180], [500, 1180]], null, sh(200, 100, 1100, 900, '#fffaf0', 0.35));
    c.drawImage(mountain(), -120, -60);
    const work = (t * 0.9) % 1;
    toaster(c, PEAK[0] + 118, PEAK[1] + 78, 128, { lever: s2(lin(0.1, 0.4, work)) * (1 - lin(0.86, 0.92, work)), hot: lin(0.2, 0.5, work) * (1 - lin(0.8, 0.9, work)), lamp: [200, -200], light: ENAMEL.cream, lean: 0.06 });
    [0, 1, 2, 3].forEach((i) => thrown(c, t, s.w('video') + 0.35 + i * 0.62, i % 2 ? 1 : -1));
    const toss = Math.max(0, Math.sin((t - s.w('video') - 0.35) * 2 * Math.PI / 0.62));
    robotF(c, PEAK[0] - 30, PEAK[1] + 74, 292, { who: SHELL.day, lamp: [200, -200], turn: -0.5, lean: 0.03 * osc(t, 1, 1), right: { to: [270, -690 - 170 * toss], pose: 'reach' }, left: { to: [-250, -560 + 40 * osc(t, 0.8, 2)], pose: 'cup' }, eye: 1, mind: 0.7 });
    // the phone in front of it films one slice
    const { x, y, w, h, tilt } = PHONE;
    shade(c, oval([x - 40, 1046], 250, 24), 0.5, '#0b0a20');
    for (const leg of [[-150, 1060], [6, 1086], [160, 1050]]) part(c, capsule([x, y + h / 2 - 20], [x + leg[0], leg[1]], 11, 7), INKED, [200, -200], { edge: 0.12 });
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    part(c, rrPts(-w / 2 + 10, -h / 2 + 6, w, h, 46), { ...IRON, ground: '#141a4c' }, [-500, -700], { edge: 0.03 });
    part(c, rrPts(-w / 2, -h / 2, w, h, 46), IRON, [-500, -700], { edge: 0.025, wrap: 0.16 });
    const pane = rrPts(-w / 2 + 17, -h / 2 + 17, w - 34, h - 34, 32);
    form(c, pane, '#a9c2f4', sh(0, h / 2, 0, -h * 0.25, '#fff0d6', 0.95), orb(0, 0, 330, '#fffaf0', 0.6));
    form(c, capsule([-34, -h / 2 + 40], [34, -h / 2 + 40], 11), '#141a4c');
    c.restore();
    const shine = ring(t - s.w('once') + 0.05, 1.3, 2.2);
    toast(c, ON_SCREEN[0], ON_SCREEN[1], 2 * ON_SCREEN[2] * (1 + 0.05 * shine), { lamp: [200, -200], angle: 0.05 + 0.02 * osc(t, 1, 3) + 0.05 * shine, butter: at(t, s.w('once') - 0.12, 0.35), thick: 5 });
    form(c, put([[60, -330], [128, -330], [-40, 330], [-108, 330]], [x, y], tilt), 'rgba(255,255,255,.09)');
  });
}
const toastToScreen = (next) => ({
  k: 'fn', lead: 0.42, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    const zoom = 3.15 * (1 + 0.012 * lin(next.a, next.b, t));
    // with more sky above the picture, or the slice would have to stay at its upper edge
    flight(ctx, u, u < 0.001 ? before : (c) => lever(c, t, s, { higher: true, slice: passing(u) < 0.05 }), after, {
      a: airborne(t, s), b: [960, 520 - 20 * zoom, ON_SCREEN[2] * zoom], m: [960, 480, 330], edge: (r) => sliceAt(0, 0, 2 * r), beyond: true,
      carrier(c, [cx, cy, r], v) {
        const there = inBetween(v, 0.05);
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        toast(c, cx, cy, 2 * r, { angle: mix(jumped(t - s.b + POP)[2], 0.05 + 0.02 * osc(t, 1, 3), s2(lin(0, 0.52, v))), lamp: [mix(1900, 200, v), -200], thick: 5 });
        c.restore();
      },
    });
  },
});

// ── 6.04: every day, with children and pets underfoot ──
const TILE = 196;
const ORIGIN = [-50, -34]; // upper left corner of the grid
const cell = (column, row) => [ORIGIN[0] + (column + 0.5) * TILE, ORIGIN[1] + (row + 0.5) * TILE];
const FLOOR_LAMP = [2300, -900];
const floor = () => art('kitchen floor from above', W + 240, 1320, (c) => {
  c.translate(120, 120);
  const [pale, dark] = [matter('#eadfe4', '#fff8ec', '#c3b6de', '#ffffff'), matter('#8a86c8', '#c3bdea', '#5f5aa4', '#dcd8f6')];
  form(c, plank(-120, -120, W + 240, 1320), '#6f68b0');
  for (let row = -1; row < 7; row++) for (let column = -1; column < 11; column++) {
    const [x, y] = cell(column, row);
    part(c, plank(x - TILE / 2 + 3, y - TILE / 2 + 3, TILE - 6, TILE - 6, 5), (row + column) % 2 ? dark : pale, [x + 300, y - 300], { edge: 0.015, wrap: 0.6, dark: 0.4, shade: 0.5, s: 0.7 });
  }
  // the light of a large window
  for (const [x, wide] of [[1010, 300], [1400, 300]]) form(c, [[x + 520, -120], [x + 520 + wide, -120], [x + wide - 560, 1200], [x - 560, 1200]], null, sh(x + 640, -120, x - 260, 1100, '#fffbe8', 0.5));
  // toys that nobody has put away
  for (const [x, y, size, turn, colour] of [[250, 420, 44, 0.3, '#3a9aa8'], [318, 392, 44, 0.9, '#8a6fd0'], [1260, 880, 44, 0.5, '#8fa86a'], [690, 960, 44, 1.2, '#c98a54'], [1330, 830, 40, 0.1, '#5f69ae']]) {
    shade(c, put(plank(-size / 2, -size / 2, size, size, 4), [x - 14, y + 18], turn), 0.4, '#2a2358');
    part(c, put(plank(-size / 2, -size / 2, size, size, 4), [x, y], turn), matter(colour, mixHex(colour, '#ffffff', 0.7), mixHex(colour, '#2a2358', 0.6), '#ffffff'), FLOOR_LAMP, { edge: 0.05 });
    part(c, put(oval([0, 0], size * 0.26), [x, y], turn), matter(mixHex(colour, '#ffffff', 0.2), '#ffffff', mixHex(colour, '#2a2358', 0.6), '#ffffff'), FLOOR_LAMP, { edge: 0.1 });
  }
}, 1.45);
/** The breakfast table from above, cut off by the lower right corner */
const BREAKFAST = [1530, 1090];
const breakfast = () => art('breakfast table from above', 760, 760, (c) => {
  c.translate(380, 380);
  shade(c, oval([-46, 50], 310, undefined, 0, 90), 0.4, '#2a2358');
  part(c, oval([0, 0], 310, undefined, 0, 120), WOODS.oak, [900, -1100], { edge: 0.02, wrap: 0.4 });
  part(c, oval([0, 0], 292, undefined, 0, 120), WOODS.pale, [900, -1100], { edge: 0.01, wrap: 0.5 });
  for (const [x, y, r] of [[-120, -150, 78], [120, -190, 70]]) {
    shade(c, oval([x - 12, y + 14], r), 0.35);
    part(c, oval([x, y], r), CHINA, [900, -1100], { edge: 0.04 });
    part(c, oval([x, y], r * 0.66), { ...CHINA, ground: '#dcd2ea' }, [-900, 1100], { edge: 0.02 });
  }
}, 1.45);
/** The camera straight above: it creeps closer to the spot where he gets stuck */
const above604 = (share) => {
  const zoom = mix(1.38, 1.5, s2(share));
  const middle = [mix(765, 800, share), 632];
  return { zoom, x: 960 - middle[0] * zoom, y: 540 - middle[1] * zoom };
};
/** Where he wants to go, tile by tile */
const ROUTE = [[2, 4], [3, 4], [4, 4], [4, 3], [5, 3]];
/** A child on a tricycle from above, looking to the right at angle 0. size = px for 100 units */
function tricycle(ctx, x, y, size, angle, t) {
  const at0 = (points, more = 0) => put(points, [0, 0], more);
  const lamp = put([[FLOOR_LAMP[0] - x, FLOOR_LAMP[1] - y]], [0, 0], -angle, 100 / size)[0];
  scaled(ctx, x, y, size / 100, (c) => {
    const [blue, coat, hair] = [matter('#3a9aa8', '#c8f4ea', '#1c4a78', '#ffffff'), matter('#5f7f5c', '#e0f0b8', '#2f4a5c', '#fffbe0'), matter('#5a3428', '#c98f5c', '#2a1a2c', '#f0c890')];
    const drop = (points) => shade(c, points.map(([px, py]) => [px - 0.10 * lamp[0] / 40 - 8, py + 14]), 0.35, '#2a2358');
    drop(oval([0, 0], 78, 52));
    const steer = 0.16 * Math.sin(t * 5);
    for (const side of [-1, 1]) part(c, plank(-72, side * 40 - 8, 46, 16, 7), INKED, lamp, { edge: 0.12 });
    part(c, plank(-54, -34, 10, 68, 4), STEEL, lamp);
    part(c, capsule([-50, 0], [54, 0], 7), blue, lamp);
    part(c, put(plank(38, -9, 52, 18, 8), [0, 0], steer * 0.6), INKED, lamp, { edge: 0.12 });
    part(c, put(capsule([44, -40], [44, 40], 5), [0, 0], steer), STEEL, lamp);
    for (const side of [-1, 1]) {
      const knee = 12 * side * Math.sin(t * 8);
      part(c, capsule([-20, side * 18], [26 + knee, side * 26], 12, 10), INKED, lamp);
      part(c, capsule([-16, side * 28], [40, side * 36], 11, 9), coat, lamp, { edge: 0.1 });
      part(c, oval([44, side * 37], 8), matter('#c98f69', '#ffd3a2', '#74483a'), lamp);
    }
    part(c, at0(oval([-18, 0], 30, 38)), coat, lamp, { edge: 0.06 });
    part(c, oval([-10, 0], 25, 24), hair, lamp, { edge: 0.06 });
    form(c, oval([-16, 4], 4), '#c98f5c');
  }, angle);
}
/** A dog from above, looking to the right at angle 0. It gallops */
function dog(ctx, x, y, size, angle, t) {
  const lamp = put([[FLOOR_LAMP[0] - x, FLOOR_LAMP[1] - y]], [0, 0], -angle, 100 / size)[0];
  const coat = matter('#c98a54', '#ffe0ac', '#6f4358', '#fff6dc');
  const pace = Math.sin(t * 14);
  scaled(ctx, x, y, size / 100, (c) => {
    shade(c, oval([-10, 20], 92, 30), 0.35, '#2a2358');
    for (const [px, side, way] of [[44, -1, 1], [44, 1, -1], [-48, -1, -1], [-48, 1, 1]]) part(c, capsule([px, side * 16], [px + 20 * pace * way, side * 25], 8, 7), coat, lamp);
    part(c, spline([[-66, 0], [-88, 12 * Math.sin(t * 17)], [-108, 26 * Math.sin(t * 17 - 0.6)]], 8).flatMap((point, i, all) => (i ? capsule(all[i - 1], point, 6 - i * 0.4) : [])), coat, lamp);
    part(c, even([[-72, 0], [-52, -24], [0, -20], [44, -25], [66, 0], [44, 25], [0, 20], [-52, 24]], 70), coat, lamp, { edge: 0.06 });
    form(c, oval([-18, -4], 26, 13, 0.3), rgba('#fff0d8', 0.85));
    for (const side of [-1, 1]) part(c, put(oval([0, 0], 16, 8), [70 - 3 * pace, side * 22], side * 0.9), { ...coat, ground: coat.dark }, lamp);
    part(c, even([[52, -16], [80, -18], [104, -8], [110, 0], [104, 8], [80, 18], [52, 16]], 50), coat, lamp, { edge: 0.08 });
    form(c, oval([108, 0], 4.5), '#1c1836');
  }, angle);
}
const TRAY = matter('#7f77c0', '#e6ddfa', '#443e8c', '#ffffff');
function underfoot(ctx, t, s) {
  const steps = [s.w('right') - 0.3, s.w('every') + 0.02, s.w('day') - 0.02, s.w('children') + 0.72];
  const legs = steps.map((start) => q4(lin(start, start + 0.44, t)));
  const [column, row] = legs.reduce(([a, b], share, i) => [a + (ROUTE[i + 1][0] - ROUTE[i][0]) * share, b + (ROUTE[i + 1][1] - ROUTE[i][1]) * share], ROUTE[0]);
  const [x, y] = cell(column, row);
  const heading = -Math.PI / 2 * s2(lin(steps[2] - 0.3, steps[2] + 0.02, t)) + Math.PI / 2 * s2(lin(steps[3] - 0.32, steps[3], t));
  const nervous = lin(s.w('pets') - 0.1, s.w('underfoot'), t);
  const facing = heading + 0.03 * osc(t, 1, 2) + 0.12 * nervous * Math.sin(t * 6);
  const share = lin(s.a, s.b, t);
  const kid = lin(s.w('children') - 0.75, s.w('children') + 1.05, t);
  const kidPath = (u) => [mix(1620, -60, u), 330 - 60 * Math.sin(u * 7)];
  const kidAt = kidPath(kid);
  const kidWay = Math.atan2(kidPath(kid + 0.01)[1] - kidAt[1], kidPath(kid + 0.01)[0] - kidAt[0]);
  const run = lin(s.w('pets') - 0.4, s.w('underfoot') + 0.9, t);
  const pathOf = (u) => [mix(-60, 1680, u), 826 + 74 * Math.cos(u * 6.2) - 230 * lin(0.62, 1, u) ** 2];
  const ballAt = pathOf(run + 0.12);
  const dogAt = pathOf(run - 0.02);
  const ahead = pathOf(run + 0.02);
  const camera = above604(share);
  scaled(ctx, camera.x, camera.y, camera.zoom, (c) => {
    c.drawImage(floor(), -120, -120, W + 240, 1320);
    // the tiles he could step on next: they light up, and somebody rolls over them
    const next = legs.filter((leg) => leg >= 1).length;
    const from = ROUTE[Math.min(next, ROUTE.length - 1)];
    for (const [dx, dy] of [[1, 0], [0, -1], [0, 1], [-1, 0]]) {
      const [tx, ty] = cell(from[0] + dx, from[1] + dy);
      const danger = Math.min(kid > 0 && kid < 1 ? Math.hypot(tx - kidAt[0], ty - kidAt[1]) : 999, run > 0 && run < 1 ? Math.min(Math.hypot(tx - dogAt[0], ty - dogAt[1]), Math.hypot(tx - ballAt[0], ty - ballAt[1])) : 999);
      const born = next === 0 ? s.a + 0.5 : steps[next - 1] + 0.44;
      const free = lin(150, 270, danger) * lin(born, born + 0.16, t) * (1 - lin((steps[next] ?? 1e9) + 0.1, (steps[next] ?? 1e9) + 0.3, t));
      if (free <= 0) continue;
      form(c, plank(tx - TILE / 2 + 3, ty - TILE / 2 + 3, TILE - 6, TILE - 6, 5), rgba('#8fe6ff', 0.4 * free), sh(tx + 90, ty - 90, tx - 60, ty + 60, P.c0, 0.7 * free));
      const line = rrPts(tx - TILE / 2 + 12, ty - TILE / 2 + 12, TILE - 24, TILE - 24, 4, 60);
      c.save();
      c.strokeStyle = rgba('#0f7f9f', free);
      c.lineWidth = 7;
      c.beginPath();
      line.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
      c.closePath();
      c.stroke();
      c.restore();
    }
    const walking = Math.max(...steps.map((start) => Math.sin(Math.PI * lin(start, start + 0.44, t))));
    const phase = legs.reduce((sum, leg) => sum + leg * 0.62, 0);
    const front = (forward, side) => put([[forward, side]], [x, y], facing)[0];
    if (kid > 0 && kid < 1) tricycle(c, ...kidAt, 186, kidWay, t);
    shade(c, put(even([[-60, -110], [60, -110], [300, -120], [300, 120], [60, 110], [-60, 110]], 60), [x - 74, y + 84], facing), 0.4, '#2a2358');
    robotT(c, x, y, 660, { lamp: FLOOR_LAMP, angle: facing, ph: phase, amp: 0.9 * walking, mind: 0.8, turn: 0.42 * Math.sin(t * 3.1) + 0.3 * nervous * Math.sin(t * 9), left: { to: [196, -108], pose: 'grab', angle: 0.3 }, right: { to: [196, 108], pose: 'grab', angle: -0.3 } });
    // the tray is full, and everything on it slides a little
    const slide = 9 * Math.sin(t * 5.2) * (0.3 + walking + nervous);
    const near = put([[FLOOR_LAMP[0] - x, FLOOR_LAMP[1] - y]], [0, 0], -facing)[0];
    c.save();
    c.translate(...front(186, 0));
    c.rotate(facing + 0.02 * slide * 0.4);
    part(c, plank(-62, -118, 134, 236, 16), TRAY, near, { edge: 0.05 });
    part(c, plank(-52, -108, 114, 216, 10), { ...TRAY, ground: '#a29ad8' }, [-near[0], -near[1]], { edge: 0.02 });
    for (const [px, py, r, what] of [[-14, -62, 40, 'plate'], [26, 26, 30, 'cup'], [-26, 60, 25, 'glass'], [34, 82, 21, 'glass'], [30, -8, 14, 'egg'], [-32, 8, 22, 'cup']]) {
      const [cx, cy] = [px + slide * 0.3, py + slide * (0.6 + r * 0.012)];
      shade(c, oval([cx - 5, cy + 7], r), 0.35, '#2a2358');
      part(c, oval([cx, cy], r), what === 'glass' ? matter('#b8cdf0', '#ffffff', '#7f93cc', '#ffffff') : CHINA, near, { edge: 0.08 });
      if (what === 'plate') toast(c, cx, cy, 40, { lamp: near, thick: 2 });
      if (what === 'cup') form(c, oval([cx, cy], r * 0.72), '#6b3f3a', sh(cx + r, cy - r, cx - r, cy + r, '#b5723a', 0.7));
      if (what === 'glass') form(c, oval([cx, cy], r * 0.76), '#f0b24a', sh(cx + r, cy - r, cx - r, cy + r, '#ffe9a0', 0.8));
      if (what === 'egg') part(c, oval([cx, cy], r * 0.8, r), CHINA, near);
    }
    c.restore();
    c.drawImage(breakfast(), BREAKFAST[0] - 380, BREAKFAST[1] - 380, 760, 760);
    if (run > 0 && run < 1) {
      dog(c, ...dogAt, 176, Math.atan2(ahead[1] - dogAt[1], ahead[0] - dogAt[0]), t);
      shade(c, oval([ballAt[0] - 16, ballAt[1] + 22], 34), 0.4, '#2a2358');
      part(c, oval(ballAt, 36), matter('#8a6fd0', '#f0e6ff', '#43358c', '#ffffff'), FLOOR_LAMP, { edge: 0.06 });
      form(c, oval(ballAt, 36), null, (q) => { for (const k of [-1, 0, 1]) form(q, put(plank(-50, -4 + 24 * k, 100, 8), ballAt, run * 40), '#f3efe2'); });
    }
  });
}
/** One burnt slice in front becomes one dark tile of the floor */
const LAST_SLICE = [1180, 850, 84];
const sliceToTile = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, after, t) {
    const camera = above604(lin(next.a, next.b, t));
    const goal = cell(5, 2);
    const [from, to] = [even(sliceAt(0, 0, 2), 90), even(plank(-1, -1, 2, 2, 0.05), 90)];
    flight(ctx, u, before, after, {
      a: LAST_SLICE, b: [camera.x + goal[0] * camera.zoom, camera.y + goal[1] * camera.zoom, (TILE / 2 - 3) * camera.zoom], m: [960, 540, 400], edge: (r) => plank(-r, -r, 2 * r, 2 * r, r * 0.05),
      carrier(c, [x, y, r], v) {
        const there = inBetween(v, 0.12);
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        scaled(c, x, y, r, (q) => {
          const share = s2(lin(0.2, 0.72, v));
          becoming(q, from, to, share, [matter('#1c1836', '#6f639e', '#0b0a20', '#b9a9e0'), matter('#8a86c8', '#c3bdea', '#5f5aa4', '#dcd8f6')], [3, -4], { edge: 0.02 });
          if (share < 1) becoming(q, put(from, [0, 0], 0, 0.88), put(to, [0, 0], 0, 0.95), share, [matter('#2f2748', '#6b5a86', '#14102c', '#9a86b4'), matter('#8a86c8', '#c3bdea', '#5f5aa4', '#dcd8f6')], [3, -4], { edge: 0.02 });
        });
        c.restore();
      },
    });
  },
});

export { above604, cell, TILE };
export default (T, tilesToPlates) => [
  { id: '6.01', pre: T.G('brooks', 0, 569) - T.MR(3), draw: hype, out: ovenToToaster },
  { id: '6.02', draw: lever, out: toastToScreen, fast: (s) => [[s.b - POP, s.b]] },
  { id: '6.03', draw: onceInVideo, out: sliceToTile },
  { id: '6.04', draw: underfoot, out: tilesToPlates },
];
