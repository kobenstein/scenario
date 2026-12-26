// 3.04 · The frosted block of the wall tips over and is a valley in winter. The next ring stands in it, a power plant without smoke, and half of its river of gold already belongs to somebody.
import {
  art, at, blob, c3i, c3o, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, scaled, sh, trace, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { furnace, shafts } from './s3_ring.mjs';
import { clipped, sign, type } from './s3_teile.mjs';
import { bridge, C, coldSide, dust, FUR, furCoat, furHood, furTrim, GAP_AT, gapLayers, hotSide, LAYER, LOOKS, R, spill, tufted, WALK, walker, wallPlan } from './s3_wall.mjs';
import { snow } from './winter.mjs';
import { firTree } from './trees.mjs';

/** The snow of the valley ends in the same curve as the frosted block, which lies on its side now */
const BOWL = { x: 960, r: R(LAYER.magnet), low: 600 };
const edge = (x) => BOWL.low - BOWL.r + Math.sqrt(BOWL.r ** 2 - (x - BOWL.x) ** 2);
/** The ring of the power plant between the hills: { x, y, r }, px */
export const PLANT = { x: 960, y: 348, r: 236 };
const HER = { x: 960, y: 992, h: 262 };

/** When what happens in 3.04 */
export function valleyPlan(s) {
  const lands = s.a + 0.36;
  return {
    lands, // the block hits the ground
    hills: lands + 0.02, ring: lands + 0.12, star: lands + 0.42, board: lands + 0.2,
    smoke: s.w('without') - 0.1, river: s.w('power plant') - 0.15, google: s.w('Google') - 0.05, half: s.w('half') - 0.08,
  };
}

const sky = () => memo('valley sky', () => plate(W + 200, 820, (x, y) => {
  const glow = Math.exp(-((Math.hypot(x - 100 - 960, (y - 100 - 520) * 1.5) / 760) ** 1.5));
  return 0.06 + 0.5 * (y / 820) ** 1.7 + 0.42 * glow;
}, [[0, '#060a2c'], [0.25, '#111a5c'], [0.5, '#2e3a96'], [0.75, '#6a62ba'], [1, '#d99fae']], { grain: 0.3, seed: 361 }));
const stars = () => art('valley stars', W + 200, 620, (c) => {
  const random = prng(362);
  for (let i = 0; i < 260; i++) {
    c.fillStyle = rgba(random() < 0.25 ? P.g1 : '#e6ecff', 0.25 + 0.7 * random());
    c.beginPath();
    c.arc(random() * (W + 200), random() ** 1.2 * 600, 0.8 + 2.2 * random() ** 4, 0, 7);
    c.fill();
  }
});

/** Two rows of far hills, with the light of the plant on the slopes that look at it */
const farHills = (near) => art(`valley hills ${near}`, W + 200, 520, (c) => {
  const points = near
    ? [[0, 250], [170, 170], [360, 232], [560, 300], [760, 340], [960, 400], [1160, 400], [1380, 336], [1580, 262], [1770, 178], [1960, 240], [2120, 200]]
    : [[0, 150], [150, 96], [330, 156], [520, 88], [700, 170], [880, 214], [1060, 236], [1250, 206], [1430, 118], [1620, 184], [1800, 92], [1980, 160], [2120, 120]];
  form(c, (q) => {
    blob(q, points, { close: false });
    q.lineTo(W + 200, 520);
    q.lineTo(0, 520);
    q.closePath();
  }, near ? '#4a5cc0' : '#3d459e', (q) => q.drawImage(memo(`valley hill light ${near}`, () => plate(W + 200, 520, (x, y) => {
    const away = Math.hypot(x - 1060, (y - 420) * 1.5);
    return (near ? 0.98 : 0.8) * Math.exp(-((away / (near ? 520 : 600)) ** 1.6)) + 0.12;
  }, near ? [[0, '#3c4db0'], [0.25, '#6a6fd0'], [0.5, '#a88fcf'], [0.75, '#f0b9a0'], [1, '#ffe2a8']] : [[0, '#30378c'], [0.3, '#5551ae'], [0.6, '#8d74bf'], [1, '#e2a7a8']], { grain: 0.34, seed: near ? 367 : 368 })), 0, 0));
}, 1);

/** The ground: snow, gold where the plant shines on it */
const ground = () => art('valley ground', W + 200, H + 100, (c) => {
  c.translate(100, 0);
  const shape = (q) => {
    for (let x = -100; x <= W + 100; x += 20) q[x === -100 ? 'moveTo' : 'lineTo'](x, edge(x));
    q.lineTo(W + 100, H + 100);
    q.lineTo(-100, H + 100);
    q.closePath();
  };
  form(c, shape, null, (q) => q.drawImage(memo('valley ground plate', () => plate(W + 200, H + 100, (x, y) => {
    const away = Math.hypot(x - 100 - 960, (y - 610) * 1.55);
    return 0.16 + 0.84 * Math.exp(-((away / 470) ** 1.15)) + 0.09 * Math.sin(x / 210 + y / 74) * lin(300, 760, away);
  }, [[0, '#101a58'], [0.2, '#2a44a8'], [0.42, '#5f7fdc'], [0.62, '#b7b6e6'], [0.8, '#ffe0a6'], [1, '#fff6da']], { grain: 0.32, seed: 364 })), -100, 0),
  sh(0, H + 60, 0, 830, '#0c1450', 0.75));
  // soft drifts
  const drift = (points, colour, ...steps) => form(c, (q) => blob(q, points), colour, ...steps);
  drift([[-100, 700, 1], [160, 690], [420, 760], [560, 880], [420, 900], [120, 850], [-100, 880, 1]], rgba('#8ba4ee', 0.2), sh(60, 940, 160, 740, '#1c2f8c', 0.85));
  drift([[2020, 720, 1], [1760, 700], [1520, 770], [1390, 890], [1540, 910], [1800, 860], [2020, 900, 1]], rgba('#8ba4ee', 0.2), sh(1860, 950, 1760, 750, '#1c2f8c', 0.85));
  // the edge of the slope catches the light
  form(c, (q) => {
    for (let x = -100; x <= W + 100; x += 20) q[x === -100 ? 'moveTo' : 'lineTo'](x, edge(x) - 1);
    for (let x = W + 100; x >= -100; x -= 20) q.lineTo(x, edge(x) + 9);
    q.closePath();
  }, '#f4f8ff', sh(-60, 0, 700, 0, '#7e97ea', 0.9), sh(W + 60, 0, 1220, 0, '#7e97ea', 0.9));
}, 1);

/** Firs on both slopes. Their shadows run away from the light */
const FIRS = [[92, 214, 3], [196, 168, 5], [262, 236, 1], [352, 150, 6], [418, 118, 2], [30, 262, 4], [1886, 250, 2]];
const forest = () => art('valley forest', W + 200, 760, (c) => {
  c.translate(100, 40);
  for (const [x, high] of FIRS) {
    const y = edge(x) + 16;
    const side = Math.sign(x - 960);
    form(c, [[x - 13, y - 3], [x + 13, y - 3], [x + side * high * 1.5 + 4, y + 46], [x + side * high * 1.5, y + 50]], null, sh(x, 0, x + side * high * 1.45, 0, '#131f66', 0.85));
  }
  for (const [x, high, seed] of FIRS) {
    const y = edge(x) + 18;
    c.save();
    if (x < 960) { // the lit side of a painted tree is its left one
      c.translate(2 * x, 0);
      c.scale(-1, 1);
    }
    firTree(c, x, y, high, { seed, tone: '#18246a', lit: '#f3c68f', snowy: 0.9 });
    c.restore();
  }
}, 1);

// ── the river of gold ──
/** Middle line and half width of the right arm; the left one is its mirror image, so both are exactly the same */
const ARM = [[-6, 676, 36], [70, 728, 46], [205, 772, 58], [372, 806, 72], [530, 868, 90], [690, 956, 114], [890, 1056, 138], [1130, 1150, 160]];
const alongArm = (u) => {
  const place = Math.max(0, Math.min(ARM.length - 1.001, u * (ARM.length - 1)));
  const i = Math.floor(place);
  const four = [Math.max(0, i - 1), i, i + 1, Math.min(ARM.length - 1, i + 2)].map((k) => ARM[k]);
  const v = place - i;
  return [0, 1, 2].map((axis) => {
    const [a, b, c, d] = four.map((p) => p[axis]);
    return 0.5 * (2 * b + (c - a) * v + (2 * a - 5 * b + 4 * c - d) * v ** 2 + (3 * b - a - 3 * c + d) * v ** 3);
  });
};
/** A point of an arm: u along it, lane −1 … 1 across it */
const inArm = (side, u, lane) => {
  const [x, y, half] = alongArm(u);
  const [nx, ny] = alongArm(u + 0.012);
  const [bx, by] = alongArm(u - 0.012);
  const long = Math.hypot(nx - bx, ny - by) || 1;
  return [960 + side * (x - ((ny - by) / long) * lane * half), y + ((nx - bx) / long) * lane * half, half];
};
/** Its banks are not straight, but both arms bend in the same way */
const bank = (u, edgeOf) => 1 + 0.07 * Math.sin(u * 19 + edgeOf * 1.3) + 0.05 * Math.sin(u * 37 + edgeOf * 2.1);
const armOutline = (side, more = 0) => {
  const steps = 56;
  const line = (lane) => Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const half = alongArm(u)[2];
    return inArm(side, u, lane * (bank(u, lane) + more / half)).slice(0, 2);
  });
  return [...line(1), ...line(-1).reverse()];
};
const FALL = { top: 474, foot: 606 };
const trunk = (more = 0) => [[892 - more, 590 - more], [1028 + more, 590 - more], [1050 + more, 622], [1038 + more, 668], [1052 + more, 716], [1016, 752 + more], [960, 738 + more], [904, 752 + more], [868 - more, 716], [882 - more, 668], [870 - more, 622]];
/** flow 0..1 = how far it has come, taken 0..1 = extra light on the arm that is sold already */
function river(ctx, t, flow, taken) {
  if (flow <= 0) return;
  const poured = lin(0, 0.14, flow);
  const front = mix(604, H + 190, lin(0.12, 1, flow));
  const parts = (more) => (c) => {
    blob(c, trunk(more));
    for (const side of [-1, 1]) {
      const points = armOutline(side, more);
      trace(c, side < 0 ? points : points.toReversed());
    }
  };
  if (flow > 0.12) clipped(ctx, (c) => {
    c.moveTo(-200, 500);
    c.lineTo(W + 200, 500);
    for (let x = W + 200; x >= -200; x -= 40) c.lineTo(x, front - 26 * Math.cos((x - 960) / 160) + 9 * Math.sin(x / 47));
    c.closePath();
  }, (c) => {
    for (const [x, y, r] of [[960, 700, 380], [560, 860, 420], [1360, 860, 420]]) halo(c, x, y, r, P.g2, 0.6, { flat: 0.5, grain: 0.3 }); // the snow at both banks shines
    form(c, parts(9), '#fff4d2', sh(0, 1080, 0, 660, '#b98a9a', 0.9));
    form(c, parts(0), '#eda634', sh(0, 1100, 0, 780, '#c9762f', 0.75), orb(960, 640, 330, P.g0, 1, 0.9));
    if (taken > 0) form(c, armOutline(1), rgba('#ffdf7e', 0.75 * taken), sh(1100, 740, 1560, 1000, '#fff6cf', 0.75 * taken));
    // long threads of light run down in it
    for (const side of [-1, 1]) {
      clipped(c, armOutline(side), (q) => {
        // slim, all of them: what is wide swims in the stream like a lemon
        [[-0.42, 10, '#ffcd55'], [0.4, 12, '#ffcd55'], [-0.8, 6, '#fff6cf'], [-0.2, 5, '#fffbe6'], [0.14, 4, '#b96c28'], [0.62, 5, '#fff6cf'], [-0.6, 3, '#b96c28']].forEach(([lane, wide, colour], i) => {
          const phase = t * 6.5 - i * 1.9;
          for (let n = Math.floor((23 / 15 - phase) / (2 * Math.PI)) - 1; ; n++) { // one thread for every swell of the stream: thin at both ends, thicker the nearer it comes
            const [from, to] = [-0.47, 3.61].map((angle) => (angle + 2 * Math.PI * n + phase) / 23);
            if (from > 1.01) break;
            const [first, last] = [Math.max(from, 1 / 15), Math.min(to, 1.02)];
            if (last - first < 0.004) continue;
            const points = [];
            const radii = [];
            for (let k = 0; k <= 12; k++) {
              const u = mix(first, last, k / 12);
              const [px, py, half] = inArm(side, u, lane + 0.06 * Math.sin(u * 15 - t * 2.6 + i * 2.2));
              points.push([px, py]);
              radii.push(Math.max(0.4, (wide * half) / 150 * Math.sqrt(Math.max(0, (Math.sin(u * 23 - phase) + 0.45) / 1.45))));
            }
            form(q, limb(points, radii, 30), rgba(colour, 0.85));
          }
        });
      });
    }
  });
  // out of the opening of the ring it pours down
  const low = mix(FALL.top, FALL.foot + 12, poured ** 1.6);
  const fall = [[902, FALL.top + 2, 1], [930, FALL.top - 8], [990, FALL.top - 8], [1018, FALL.top + 2, 1], [1026, mix(FALL.top, low, 0.5)], [1036, low, 1], [884, low, 1], [894, mix(FALL.top, low, 0.5)]];
  halo(ctx, 960, mix(FALL.top, low, 0.6), 170, P.g1, 0.7 * smooth(0, 0.8, poured), { grain: 0.2 });
  form(ctx, (c) => blob(c, fall), '#ffcf5c', sh(880, 0, 922, 0, '#d98a2e', 0.9), sh(1040, 0, 998, 0, '#d98a2e', 0.9), (c) => {
    for (let i = 0; i < 15; i++) {
      const x = 890 + i * 10;
      const run = ((t * 2.1 + i * 0.37) % 1) * 190;
      c.strokeStyle = rgba(i % 4 === 1 ? '#c9762f' : '#fffbe6', 0.8);
      c.lineWidth = 3.4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(mix(960, x, 0.86), FALL.top - 60 + run);
      c.lineTo(x, FALL.top - 6 + run);
      c.stroke();
    }
  });
  const foam = 0.7 * smooth(0.12, 0.26, flow);
  if (foam > 0) for (let i = 0; i < 5; i++) halo(ctx, 960 + (i - 2) * 34, FALL.foot - 2 - 8 * Math.sin(t * 5 + i * 2), 46 + 8 * Math.sin(t * 7 + i), '#fffbe6', foam, { grain: 0.4 });
  if (flow > 0.12 && flow < 1) for (const side of [-1, 1]) { // the light at its head
    const u = lin(690, 1150, front);
    const [x, y, half] = inArm(side, u, 0);
    halo(ctx, u > 0 ? x : 960, u > 0 ? y : front, 2.2 * half, P.g0, 0.8 * smooth(0.12, 0.22, flow) * (1 - smooth(0.86, 1, flow)), { flat: 0.6 });
  }
}

/** NO SMOKE: letters as high as houses, one after the other they stand up on the right slope */
function noSmoke(ctx, t, start, lit) {
  const style = { size: 106, font: 'sans', weight: 800 };
  const text = 'NO SMOKE';
  let x = 1204;
  [...text].forEach((letter, i) => {
    if (letter === ' ') {
      x += 34;
      return;
    }
    const wide = widthOf(ctx, letter, style) + 6;
    const middle = x + wide / 2;
    x += wide;
    const u = xo(lin(start + 0.055 * i, start + 0.055 * i + 0.5, t));
    if (u <= 0) return;
    const y = edge(middle) + 14;
    const slope = -Math.asin((middle - BOWL.x) / BOWL.r);
    ctx.save(); // its shadow lies on the snow
    ctx.translate(middle, y);
    ctx.rotate(slope);
    ctx.globalAlpha *= 0.6 * lit * u;
    ctx.transform(1, 0, -1.3, -0.34, 0, 0);
    type(ctx, letter, 0, 0, { ...style, align: 'center', color: '#16226e' });
    ctx.restore();
    clipped(ctx, (c) => { // it comes up out of the snow
      for (let px = 1100; px <= W + 100; px += 20) c[px === 1100 ? 'moveTo' : 'lineTo'](px, edge(px) + 15);
      c.lineTo(W + 100, -100);
      c.lineTo(1100, -100);
      c.closePath();
    }, () => scaled(ctx, middle, y + (1 - u) * 110, 1, (c) => {
      for (let k = 14; k > 0; k -= 2) type(c, letter, k, -k * 0.35, { ...style, align: 'center', color: k > 12 ? '#2b2a78' : '#6a4f7c' });
      type(c, letter, 0, 0, { ...style, align: 'center', color: '#cdd4ff' });
      type(c, letter, 0, 0, { ...style, align: 'center', color: '#fff3cd', a: lit });
    }, slope));
  });
}

/** Masts carry the wires away over the hills, seen from the front, `high` px */
function mast(c, x, foot, high) {
  const at1 = (px, py) => [x + px * high, foot - py * high];
  const pole = (a, b, thick, tone = '#1b2570') => form(c, [[a[0] - thick, a[1]], [a[0] + thick, a[1]], [b[0] + thick * 0.7, b[1]], [b[0] - thick * 0.7, b[1]]], tone, sh(Math.max(a[0], b[0]) + thick + 1, 0, Math.min(a[0], b[0]) - thick, 0, '#ffd693', 0.9));
  const thick = high * 0.011;
  pole(at1(-0.12, 0), at1(-0.025, 0.62), thick);
  pole(at1(0.12, 0), at1(0.025, 0.62), thick);
  pole(at1(0, 0.6), at1(0, 1), thick);
  c.save();
  c.strokeStyle = '#1b2570';
  c.lineWidth = thick * 1.1;
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const [low, up] = [i * 0.15, (i + 1) * 0.15];
    const wide = (h) => mix(0.12, 0.025, h / 0.62);
    c.moveTo(...at1(-wide(low), low));
    c.lineTo(...at1(wide(up), up));
    c.moveTo(...at1(wide(low), low));
    c.lineTo(...at1(-wide(up), up));
  }
  c.stroke();
  c.restore();
  for (const [up, wide] of [[0.68, 0.2], [0.84, 0.15]]) form(c, [at1(-wide, up), at1(0, up + 0.05), at1(wide, up), at1(wide, up - 0.014), at1(-wide, up - 0.014)], '#1b2570', sh(x + wide * high, 0, x - wide * high, 0, '#ffd693', 0.8));
  return [[-0.2, 0.68], [0.2, 0.68], [-0.15, 0.84], [0.15, 0.84]].map(([px, py]) => at1(px, py - 0.03));
}
/** The wires from the plant to the left, gold as soon as there is power in them */
function wires(ctx, t, lit, sink) {
  const near = mast(ctx, 604, edge(604) + 10 + sink, 250);
  const far = mast(ctx, 236, edge(236) + 10 + sink, 372);
  const line = ([ax, ay], [bx, by], sag) => {
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag, bx, by);
  };
  const all = () => {
    ctx.beginPath();
    near.forEach((from, i) => {
      line([PLANT.x - PLANT.r * (i < 2 ? 0.86 : 0.62), PLANT.y + sink + PLANT.r * (i < 2 ? -0.52 : -0.8)], from, 44);
      line(from, far[i], 66);
      line(far[i], [-120, far[i][1] - 60], 60);
    });
    ctx.stroke();
  };
  ctx.save();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#1b2570';
  all();
  if (lit > 0) {
    ctx.strokeStyle = rgba(P.g2, 0.9 * lit);
    ctx.lineWidth = 2;
    all();
    ctx.setLineDash([26, 210]);
    ctx.lineDashOffset = -t * 620;
    ctx.strokeStyle = rgba('#fffbe0', lit);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    all();
  }
  ctx.restore();
}

/** She stands on the snow, in fur, with her back to us */
function furBehind(c, { shiver = 0 } = {}) {
  const x = shiver;
  const { base, dark, trim, trimDark } = FUR;
  const warm = '#ffcf87';
  for (const side of [-1, 1]) {
    form(c, (q) => q.ellipse(side * 172 + x, -470, 33, 42, side * -0.1, 0, 7), '#3d5fc0', sh(side * 172 + 30, -430, side * 172 - 10, -480, '#14205c', 0.9));
    form(c, (q) => blob(q, tufted([[side * 60 + x, -800], [side * 150 + x, -742], [side * 200 + x, -600], [side * 206 + x, -500], [side * 140 + x, -492], [side * 96 + x, -640]].slice()[side > 0 ? 'slice' : 'reverse'](), 8, 41 + side)), base, sh(side * 110, -560, side * 190, -580, dark, 0.7), sh(side * 226, -600, side * 160, -600, warm, 0.95));
    form(c, (q) => blob(q, tufted([[side * 138 + x, -528], [side * 212 + x, -528], [side * 214 + x, -486], [side * 136 + x, -486]].slice()[side > 0 ? 'slice' : 'reverse'](), 7, 47)), trim, sh(side * 130, -500, side * 180, -510, trimDark, 0.8));
  }
  form(c, (q) => blob(q, tufted([[-122 + x, -800], [122 + x, -800], [158 + x, -620], [168 + x, -420], [178 + x, -240], [-178 + x, -240], [-168 + x, -420], [-158 + x, -620]], 9, 43)), base, sh(0, -200, 0, -560, dark, 0.9), orb(0, -470, 190, dark, 0.8), sh(-200, -500, -120, -500, warm, 1), sh(200, -500, 120, -500, warm, 1));
  const random = prng(44);
  for (let i = 0; i < 64; i++) {
    const [px, py] = [mix(-150, 150, random()) + x, mix(-770, -270, random())];
    form(c, [[px - 3, py], [px + 4, py], [px, py + 24]], rgba(Math.abs(px) > 104 ? '#ffd79a' : dark, 0.5));
  }
  form(c, (q) => blob(q, tufted([[-184 + x, -274], [184 + x, -274], [188 + x, -212], [-188 + x, -212]], 9, 45)), trim, sh(0, -200, 0, -262, trimDark, 0.95), sh(-206, -240, -130, -240, '#ffffff', 0.9), sh(206, -240, 130, -240, '#ffffff', 0.9));
  // the hood
  form(c, (q) => blob(q, tufted([[-88 + x, -792], [-118 + x, -884], [-104 + x, -976], [-46 + x, -1040], [46 + x, -1040], [104 + x, -976], [118 + x, -884], [88 + x, -792]], 9, 46)), base, sh(0, -780, 0, -930, dark, 0.8), orb(0, -880, 110, dark, 0.6), sh(-136, -930, -70, -920, warm, 1), sh(136, -930, 70, -920, warm, 1));
}
/** Her, wherever she stands: turned 0 = she still looks at us … 1 = at the plant */
function her(ctx, t, x, y, h, turned, lit) {
  if (lit > 0) { // her shadow comes towards us
    ctx.save();
    ctx.globalAlpha *= 0.8 * lit;
    form(ctx, [[x - 0.12 * h, y - 4], [x + 0.12 * h, y - 4], [x + 0.36 * h, y + 0.66 * h], [x - 0.36 * h, y + 0.66 * h]], null, sh(0, y, 0, y + 0.64 * h, '#0f1a5e', 0.95));
    ctx.restore();
  }
  const narrow = 1 - 0.34 * Math.sin(Math.PI * turned); // while she turns
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(narrow, 1);
    const shiver = 2 * Math.sin(t * 41);
    if (turned < 0.5) {
      furHood(c, { shiver });
      personF(c, 0, 0, 1000, { t, look: LOOKS[2], arms: 'none', l: 0.8, r: 0.6, hair: 'short', turn: 0.3 });
      furCoat(c, { shiver, blow: 1 - lin(0, 0.4, turned) });
      furTrim(c, { shiver });
    } else {
      personF(c, 0, 0, 1000, { t, back: 1, look: LOOKS[2], arms: 'none', l: 0.8, r: 0.8, hair: 'short' });
      furBehind(c, { shiver });
    }
  });
}

const board = (ctx, t, start, text, x, y, wide, size) => {
  const u = t < start ? 0 : 1 - Math.exp(-7 * (t - start)) * Math.cos(9 * (t - start));
  if (u <= 0.001) return;
  const high = 1.66 * size;
  clipped(ctx, (c) => c.rect(x - wide, y - 3 * high, 2 * wide, 3.5 * high + 96), (c) => {
    sign(c, x, y + (1 - u) * (high + 110), wide, high, { from: x > 960 ? -1 : 1, legs: 84, write: (q) => type(q, text, 0, 0.33 * size, { size, align: 'center', color: '#241a55' }) });
  });
  form(ctx, (c) => blob(c, [[x - 0.45 * wide, y + high / 2 + 92, 1], [x - 0.3 * wide, y + high / 2 + 74], [x, y + high / 2 + 80], [x + 0.32 * wide, y + high / 2 + 72], [x + 0.45 * wide, y + high / 2 + 94, 1]]), '#7e96e6', sh(0, y + high / 2 + 96, 0, y + high / 2 + 72, '#4a63c4', 0.8));
};

const underTheEdge = (more = 0) => (c) => {
  for (let x = -100; x <= W + 100; x += 20) c[x === -100 ? 'moveTo' : 'lineTo'](x, edge(x) + more);
  c.lineTo(W + 100, H + 200);
  c.lineTo(-100, H + 200);
  c.closePath();
};

/**
 * 3.04. While the block with the frost still falls, block(ctx) draws it instead of the snow. snowy 0..1 = how much snow already lies on it
 * only: 'sky' | 'land' = draws one of the two alone · shown 0..1 = how much of the sky · sink = px, so far the land has sunk
 */
export function valley(ctx, t, s, { block = null, snowy = 1, woman = true, only = null, sink = 0, shown = 1 } = {}) {
  const plan = valleyPlan(s);
  if (only !== 'land' && shown > 0) {
    ctx.save();
    ctx.globalAlpha *= shown;
    ctx.drawImage(sky(), -100, -100);
    ctx.drawImage(stars(), -100, -60);
    ctx.restore();
  }
  if (only === 'sky') return;
  ctx.save();
  ctx.translate(0, sink);
  const lit = at(t, plan.star, 0.5, s2) * (1 - lin(200, 860, sink)); // when the scenery has sunk, its light is out
  const flame = lit * (1 + 0.03 * Math.sin(t * 11) + 0.02 * Math.sin(t * 17));
  const up = (start, far) => far * (1 - xo(lin(start, start + 0.7, t)));
  if (t > plan.hills) {
    ctx.drawImage(farHills(false), -100, 230 + up(plan.hills, 330));
    ctx.drawImage(farHills(true), -100, 236 + up(plan.hills + 0.06, 330));
  }
  // the plant
  const y = PLANT.y + up(plan.ring, 560);
  if (t > plan.ring) {
    wires(ctx, t, lit, up(plan.ring, 560));
    if (lit > 0) {
      halo(ctx, PLANT.x, y, 900, P.g3, 0.75 * flame, { grain: 0.2 });
      halo(ctx, PLANT.x, y, 470, P.g1, 0.55 * flame, { grain: 0.2 });
      shafts(ctx, PLANT.x, y, PLANT.r, { lit: () => lit, strength: 0.55, reach: 3000 });
    }
    form(ctx, (c) => c.arc(PLANT.x, y, 0.62 * PLANT.r, 0, 7), lit < 0.5 ? mixHex('#0b1146', '#c7743a', Math.round(lit * 16) / 8) : mixHex('#c7743a', '#f9c95a', Math.round(lit * 16) / 8 - 1), orb(PLANT.x, y, 0.66 * PLANT.r, '#fff6cf', lit, 0.8));
    furnace(ctx, PLANT.x, y, PLANT.r, { lit: () => lit, inner: lit, moon: 0.75, still: t > plan.ring + 0.75 ? 'in the valley' : null });
    halo(ctx, PLANT.x, y, 0.8 * PLANT.r, P.g0, 0.75 * flame, { grain: 0.15 });
  }
  block?.(ctx);
  if (snowy > 0) {
    ctx.save();
    ctx.globalAlpha *= snowy;
    ctx.drawImage(ground(), -100, 0);
    ctx.restore();
  }
  if (t > plan.hills) {
    clipped(ctx, (c) => {
      for (let x = -100; x <= W + 100; x += 20) c[x === -100 ? 'moveTo' : 'lineTo'](x, edge(x) + 64);
      c.lineTo(W + 100, -100);
      c.lineTo(-100, -100);
      c.closePath();
    }, (c) => c.drawImage(forest(), -100, -40 + up(plan.hills + 0.05, 300)));
  }
  noSmoke(ctx, t, plan.smoke, lit);
  const taken = at(t, plan.half, 0.4, s2) * (0.85 + 0.15 * Math.sin(t * 5));
  river(ctx, t, lin(plan.river, plan.river + 1.9, t) ** 1.25, taken);
  const half = at(t, plan.half, 0.5, c3o);
  if (half > 0) scaled(ctx, 1262, 832, 1, (c) => {
    c.transform(1, 0, -0.2, 0.96, 0, 0);
    type(c, 'HALF', 0, 0, { size: 134 * mix(0.85, 1, half), align: 'center', color: '#54203f', a: half, sp: 3 });
  }, 0.2);
  board(ctx, t, plan.board, 'IF IT WORKS', 304, 652, 436, 82);
  board(ctx, t, plan.google, 'GOOGLE', 1650, 652, 372, 92);
  if (woman) her(ctx, t, HER.x, HER.y, HER.h, 1, lit);
  ctx.restore();
  snow(ctx, t, { amount: 0.6 * (1 - lin(0, 500, sink)), wind: 26, seed: 7, count: 90 });
}

// ── 3.03 → 3.04 · the block with the frost tips over ──
/** Round this point it tips: afterwards its curve is the bottom of the valley */
const PIVOT = (() => {
  const [toX, toY] = [BOWL.x, BOWL.low - BOWL.r];
  const [cx, cy] = C;
  const sum = toX + cy; // px + py
  const difference = toY - cx; // py − px
  return [(sum - difference) / 2, (sum + difference) / 2];
})();
/** This share of its way the block still sinks in after it has hit the snow */
const SINKS = 0.1;
/** The frosted block of the wall tips over by 90 degrees, and its curve is the bottom of the valley. She stays standing */
export const wallTipsOver = {
  k: 'fn', lead: 0.12, dur: 1.5,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = { ...s, id: '3.04', a: s.b, w: (phrase, nth = 0) => s.T.G(phrase, nth, s.b - 0.2) };
    const plan = valleyPlan(next);
    const old = wallPlan(s);
    const start = s.b - 0.12;
    const fall = lin(start, plan.lands, t);
    const since = t - plan.lands;
    const angle = (Math.PI / 2) * (since > 0 ? 1 - SINKS * Math.exp(-since / 0.042) : (1 - SINKS) * fall ** 2.3); // it hits the snow and presses it down
    const settled = s2(lin(plan.lands + 0.1, plan.lands + 0.75, t)); // the steel is covered by snow
    const block = (c) => {
      c.translate(...PIVOT);
      c.rotate(angle);
      c.translate(-PIVOT[0], -PIVOT[1]);
      coldSide(c, t, old, 1 - lin(0.35, 0.8, fall));
    };
    valley(ctx, t, next, {
      woman: false, snowy: settled,
      block: settled < 1 && since > 0 ? (c) => { // what stood in front of the magnet goes first
        c.save();
        c.globalAlpha *= 1 - settled;
        block(c);
        c.restore();
        clipped(c, underTheEdge(-2), block);
      } : null,
    });
    if (since < 0.3) {
      const gone = 2500 * c3i(lin(start, plan.lands + 0.119, t));
      // the gap between the two sides is the sky already
      ctx.save();
      ctx.globalAlpha *= 1 - lin(0, 0.3, fall);
      ctx.drawImage(gapLayers(), GAP_AT - gone, -50);
      ctx.restore();
      if (gone < 1100) {
        ctx.save();
        ctx.translate(-gone, 0);
        hotSide(ctx, t, s, old);
        ctx.restore();
      }
      if (since <= 0) {
        ctx.save();
        block(ctx);
        ctx.restore();
      }
      if (gone < 1100) spill(ctx, t, 1 - lin(0, 0.6, fall));
      if (gone < 2000) ctx.drawImage(bridge(), -50 - gone, WALK.y - 130);
    }
    // she stays where she is, only the camera goes back
    const back = smooth(plan.lands - 0.1, start + 1.46, t);
    const turned = s2(lin(plan.lands + 0.12, plan.lands + 0.5, t));
    const lit = at(t, plan.star, 0.5, s2);
    if (back <= 0 && fall < 0.5) walker(ctx, t, old, { shadow: 1 - lin(0, 0.3, fall) });
    else her(ctx, t, mix(WALK.to, HER.x, back), mix(WALK.y, HER.y, back) - 9 * Math.max(0, Math.sin(Math.PI * lin(0, 0.24, since))), Math.exp(mix(Math.log(WALK.h), Math.log(HER.h), back)), turned, lit * back);
    // the snow flies up where it lands
    if (since > 0 && since < 1.02) {
      const random = prng(381);
      const w = lin(0, 1.02, since);
      for (let i = 0; i < 60; i++) {
        const x = mix(-60, W + 60, random());
        const high = mix(40, 210, random()) * Math.sin(Math.PI * w ** 0.6);
        halo(ctx, x + mix(-60, 60, random()) * w, edge(x) - high * mix(0.2, 1, random()), mix(20, 78, random()) * (0.5 + w), '#e6f2ff', 0.62 * Math.min(1, 14 * w) * (1 - w) ** 1.5, { grain: 0.7 });
      }
    }
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.2, 0.95, since);
    dust(ctx, t);
    ctx.restore();
    return undefined;
  },
};
