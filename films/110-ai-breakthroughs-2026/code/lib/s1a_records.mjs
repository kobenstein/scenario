// Rows 1.02 and 1.03: five old earthquakes as black records on dark wood. Their grooves are the measuring curves: long quiet, then one great jolt. In three of them the quiet part turns golden and begins to ripple.
import {
  art, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, osc, plate, prng, q4, rgba, s2, sh, soft, trace, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { lit, line } from './line.mjs';
import { GOLD } from './look.mjs';
import { box, onFloor, placed, still } from './s1a_parts.mjs';
import { eye } from './s2a_parts.mjs';

const R = 2.55; // radius of a record, units of the table
const TILT = 46;
const FLAT = Math.sin((TILT * Math.PI) / 180);
/** name, year, place on the table, had it signs before, how it lies turned */
const RECORDS = [
  { name: 'L’AQUILA', year: '2009', at: [-4.6, 1.7], signs: true, turn: 0.5, seed: 3 },
  { name: 'IQUIQUE', year: '2014', at: [0.75, 2.75], signs: true, turn: -0.3, seed: 8 },
  { name: 'AMATRICE', year: '2016', at: [-1.55, -3.15], signs: false, turn: 0.2, seed: 14 },
  { name: 'KAHRAMANMARAŞ', year: '2023', at: [6.1, 1.35], signs: true, turn: 0.35, seed: 21 },
  { name: 'NOTO', year: '2024', at: [3.95, -4.1], signs: false, turn: -0.2, seed: 30 },
];
const LOCAL = 500; // the drawing of a record has this radius
const PER = LOCAL / R;

/** Where the camera is: k = px per unit, what it looks at */
const cam = (t, when) => {
  const [k, x, z] = glide(t, [
    [when.start - 0.6, [212, -4.6, 1.7]], [when.start + 0.9, [204, -4.5, 1.65]], [when.five, [103, 0.55, -0.35]], [when.weeks + 0.4, [100, 0.6, -0.3]], [when.strange, [119, 0.75, 0.35]], [when.end, [123, 0.75, 0.45]],
  ]);
  return eye({ at: [x, 0, z], px: [mix(560, 960, lin(212, 103, k)), 560], k, up: TILT, far: 26 });
};
/** How far the records have turned: they start with the word "weeks", slow, and never stop. Added up, so nothing jumps */
const spun = (t, when) => {
  const v = Math.max(0, t - when.weeks + 0.2);
  return 0.03 * (t - when.start) + 0.34 * (v - 0.7 * (1 - Math.exp(-v / 0.7)));
};

// ── the record ──
const vinyl = () => art('1a vinyl', 1040, 1040, (c) => {
  c.translate(520, 520);
  form(c, circlePts(0, 0, LOCAL, 180), '#15101d');
  const random = prng(90);
  for (let r = 196; r < 488; r += 3.1) {
    c.strokeStyle = random() < 0.12 ? 'rgba(6,4,12,0.9)' : `rgba(128,104,136,${0.1 + 0.3 * random()})`;
    c.lineWidth = random() < 0.12 ? 3 : 1;
    c.beginPath();
    c.arc(0, 0, r, 0, 6.2832);
    c.stroke();
  }
  c.lineWidth = 5;
  c.strokeStyle = 'rgba(214,170,140,0.55)';
  c.beginPath();
  c.arc(0, 0, LOCAL - 3, 2.6, 4.9);
  c.stroke();
}, 1.2);
/** The light of the window on the grooves: two wedges that stand still while the record turns */
const sheen = () => memo('1a sheen', () => plate(1040, 1040, (x, y) => {
  const [dx, dy] = [x - 520, y - 520];
  const r = Math.hypot(dx, dy);
  if (r > LOCAL || r < 190) return 0;
  const a = Math.atan2(dy, dx) - 0.72;
  const wedge = Math.abs(Math.cos(a)) ** 15 * (Math.cos(a) < 0 ? 1 : 0.6) + 0.3 * Math.abs(Math.cos(a + 0.5)) ** 40;
  return wedge * (0.78 + 0.22 * Math.sin(r * 0.24) * Math.sin(r * 0.071));
}, [[0, '#ffcf9c', 0], [0.5, '#f2b487', 0.3], [1, '#ffe9c9', 0.74]], { grain: 0.4, step: 2, seed: 12 }));

/** Radius of the measuring curve at angle a, −π … π, the quake at 0. ripple 0..1 = how strong the fine unrest before it is */
const curve = (a, seed, ripple) => {
  const jolt = Math.exp(-((a / 0.05) ** 2)) * Math.sin(a * 95 + seed) * 86 + Math.exp(-(((a - 0.13) / 0.12) ** 2)) * Math.sin(a * 130) * 40;
  const calm = 2.4 * Math.sin(a * 31 + seed) + 1.4 * Math.sin(a * 77);
  const before = a < -0.1 && a > -1.55 ? Math.sin((Math.PI * (a + 1.55)) / 1.45) ** 0.7 * (13 * Math.sin(a * 63 + seed) + 6 * Math.sin(a * 117)) * lin(-1.55, -0.2, a) : 0;
  return 348 + calm + jolt + before * ripple;
};
const arc = (from, to, seed, ripple, count) => Array.from({ length: count + 1 }, (_, i) => { const a = mix(from, to, i / count); const r = curve(a, seed, ripple); return [r * Math.cos(a), r * Math.sin(a)]; });
const label = (i) => art(`1a label ${i}`, 400, 400, (c) => {
  const { name, year } = RECORDS[i];
  c.translate(200, 200);
  const colour = ['#c9a25e', '#7e9c94', '#b98a76', '#8f86b8', '#a9a07c'][i];
  form(c, circlePts(0, 0, 178, 100), colour, sh(170, 170, -30, -30, '#3b2434', 0.75), sh(-170, -150, -40, -30, '#fff0cf', 0.6));
  c.strokeStyle = 'rgba(36,20,34,0.55)';
  c.lineWidth = 3;
  for (const r of [166, 62]) { c.beginPath(); c.arc(0, 0, r, 0, 6.2832); c.stroke(); }
  const size = Math.min(66, 520 / name.length);
  const foot = -70 + size * 0.2;
  type(c, name.replace('Ş', 'S'), 0, foot, { size, align: 'center', color: '#1d1020' });
  if (name.endsWith('Ş')) { // our fonts do not have this letter: the hook below the S is drawn
    const x = (widthOf(c, name.replace('Ş', 'S'), { size }) - widthOf(c, 'S', { size })) / 2;
    form(c, limb([[x, foot], [x + 0.02 * size, foot + 0.07 * size], [x + 0.09 * size, foot + 0.13 * size], [x + 0.02 * size, foot + 0.2 * size], [x - 0.08 * size, foot + 0.18 * size]], [0.018 * size, 0.026 * size, 0.034 * size, 0.026 * size, 0.012 * size], 24), '#1d1020');
  }
  type(c, year, 0, 126, { size: 74, align: 'center', color: '#1d1020' });
  form(c, circlePts(3, 4, 17, 30), '#2a1520');
  form(c, circlePts(0, 0, 14, 30), '#e8c9a0');
}, 1.4);

/** One of the records seen straight on, its middle at 0, 0, 1000 units wide, for the keepsake */
export function recordFace(c, i = 0) {
  c.drawImage(vinyl(), -520, -520, 1040, 1040);
  c.drawImage(sheen(), -520, -520);
  c.lineWidth = 7;
  c.strokeStyle = 'rgba(236,205,184,0.75)';
  c.beginPath();
  trace(c, arc(-Math.PI, Math.PI, RECORDS[i].seed, 0, 900), false);
  c.stroke();
  c.lineWidth = 12;
  c.strokeStyle = GOLD.base;
  c.beginPath();
  trace(c, arc(-1.6, -0.09, RECORDS[i].seed, 1, 260), false);
  c.stroke();
  c.drawImage(label(i), -200, -200, 400, 400);
}

function record(ctx, see, i, t, when, { ring = 0, ripple = 0, only = false } = {}) {
  const { at, turn, seed } = RECORDS[i];
  onFloor(ctx, see, at, PER, (c) => {
    if (!only) {
      c.drawImage(vinyl(), -520, -520, 1040, 1040);
      c.drawImage(sheen(), -520, -520);
    }
    c.save();
    c.rotate(turn - 0.62 + spun(t, when) * mix(0.8, 1.1, i / 4));
    const stroke = (points, width, colour) => {
      c.lineWidth = width;
      c.strokeStyle = colour;
      c.lineJoin = 'round';
      c.beginPath();
      trace(c, points, false);
      c.stroke();
    };
    stroke(arc(-Math.PI, Math.PI, seed, ripple, 900), 5, 'rgba(236,205,184,0.72)');
    if (ring > 0.01) {
      const start = mix(-0.2, -1.6, ring);
      const gold = arc(start, -0.09, seed, ripple, 260);
      c.save();
      c.globalAlpha *= clamp(ring * 2);
      c.globalCompositeOperation = 'screen';
      for (const [w, a] of [[130, 0.09], [92, 0.13], [60, 0.18], [36, 0.24]]) stroke(gold, w, rgba(GOLD.base, a));
      c.restore();
      stroke(gold, 17 * clamp(ring * 3), GOLD.base);
      stroke(gold, 8 * clamp(ring * 3), GOLD.core);
    }
    c.restore();
    if (!only) {
      c.save();
      c.rotate(turn - 0.35 + 0.42 * spun(t, when) * (i % 2 ? 0.7 : 1));
      c.drawImage(label(i), -200, -200, 400, 400);
      c.restore();
    }
  });
}

// ── the table ──
const WOOD = { w: 2600, h: 2000, k: 110 }; // px of the picture per unit
const table = () => art('1a table', WOOD.w, WOOD.h, (c) => {
  const random = prng(202);
  form(c, box(0, 0, WOOD.w, WOOD.h), '#4a2422');
  for (let i = 0; i < 9; i++) {
    const [y, tone] = [i * 224, random()];
    form(c, box(0, y, WOOD.w, 220), tone > 0.5 ? '#542a26' : '#43201f', sh(0, y + 230, 0, y + 130, '#260f16', 0.7), sh(0, y - 4, 0, y + 26, '#8c5140', 0.55));
    for (let k = 0; k < 15; k++) {
      const [py, wave, from, long, high] = [y + 10 + random() * 200, random() * 7, random() * WOOD.w, mix(300, 1500, random()), mix(1, 4, random())];
      const points = Array.from({ length: 25 }, (_, m) => { const x = from + (m / 24) * long; return [x, py + 7 * Math.sin(x * 0.004 + wave), high * Math.sin((m / 24) * Math.PI)]; });
      form(c, [...points.map(([x, q, r]) => [x, q - r]), ...points.toReversed().map(([x, q]) => [x, q])], k % 3 ? 'rgba(30,10,18,0.5)' : 'rgba(178,108,78,0.4)');
    }
  }
  // the panes of a window, thrown over the table from the upper left
  c.save();
  c.globalCompositeOperation = 'screen';
  for (const [x, y] of [[120, 60], [760, 60], [260, 700], [900, 700]]) form(c, [[x, y], [x + 560, y], [x + 690, y + 560], [x + 130, y + 560]], '#6b3a24', sh(x - 60, y - 60, x + 600, y + 560, '#c27c4c', 0.62, 1.2));
  c.restore();
  sh(WOOD.w, WOOD.h, WOOD.w * 0.48, WOOD.h * 0.5, '#12060f', 0.86, 1.1)(c);
}, 1);
const corner = () => soft('1a sleeve', 760, 520, (c) => {
  form(c, [[60, 330], [760, 40], [760, 520], [130, 520]], '#241019', sh(60, 300, 420, 460, '#8a5644', 0.55));
  form(c, [[60, 330], [760, 40], [760, 70], [70, 358]], '#a06a50');
}, 12);

/** when = { start, computer, records, five, weeks, three, quiet, strange, end } in seconds */
export function fiveRecords(ctx, t, when, { bare = -1 } = {}) {
  const { see, k } = cam(t, when);
  onFloor(ctx, see, [-0.2, -0.4], WOOD.k, (c) => c.drawImage(table(), -WOOD.w / 2, -WOOD.h / 2));
  const far = see([0, 0, -9.5])[1];
  if (far > -40) form(ctx, box(-60, -60, W + 120, far + 60), '#170a14');
  const reads = lin(when.records - 0.1, when.three - 0.15, t); // the line passes over all five
  const shadow = (at) => onFloor(ctx, see, [at[0] + 0.3, at[1] + 0.26], PER, (c) => {
    form(c, circlePts(0, 0, LOCAL * 1.05, 120), 'rgba(16,4,14,0.36)');
    form(c, circlePts(-8, -8, LOCAL * 1.0, 120), 'rgba(16,4,14,0.62)');
  });
  const order = [4, 2, 3, 0, 1];
  for (const i of order) shadow(RECORDS[i].at);
  let golden = 0;
  for (const i of order) {
    if (i === bare) continue;
    const late = [0, 0.16, 0, 0.32, 0][i];
    const on = RECORDS[i].signs ? s2(lin(when.three - 0.05 + late, when.three + 0.6 + late, t)) : 0;
    const ripple = RECORDS[i].signs ? s2(lin(when.quiet + late, when.strange + late, t)) : 0;
    record(ctx, see, i, t, when, { ring: on * mix(0.55, 1, ripple), ripple: mix(0.12, 1, ripple) * on });
    if (on > 0) {
      const [x, y] = see([RECORDS[i].at[0], 0, RECORDS[i].at[1]]);
      halo(ctx, x, y, R * k * 1.7, GOLD.base, 0.17 * on * (1 + 0.12 * Math.sin(t * 2.2 + i)), { flat: FLAT });
      golden += on;
    }
    if (RECORDS[i].signs === false && t > when.three) onFloor(ctx, see, RECORDS[i].at, PER, (c) => form(c, circlePts(0, 0, LOCAL + 4, 120), rgba('#0c0410', 0.34 * s2(lin(when.three, when.three + 0.8, t)))));
  }

  // the line: a tone arm that comes down on the first record, reads, and swings over the others
  const down = xo(lin(when.computer, when.computer + 0.85, t));
  const gone = s2(lin(when.three - 0.35, when.three + 0.35, t));
  if (down > 0 && gone < 1) {
    const tip = [mix(-3.1, 9.5, s2(reads)), mix(2.4, 0.4, reads) - 1.6 * Math.sin(Math.PI * reads)];
    const [tx, ty] = see([tip[0], 0.02, tip[1]]);
    const hinge = [2050 + 400 * gone, -260 - 300 * gone];
    const end = [tx + 900 * gone, ty - 200 * (1 - down) - 500 * gone];
    ctx.save();
    ctx.globalAlpha *= clamp(down * 2);
    lit(ctx, end, hinge, { reach: 190, strength: 0.5 * down });
    halo(ctx, tx, ty, 130, '#5ad6f4', 0.7 * down * (1 - gone), { flat: FLAT });
    line(ctx, [end, hinge], { t, w: 6 });
    ctx.restore();
  }

  // what it found, inlaid in the free corner of the table
  if (golden > 0) {
    const words = s2(lin(when.three + 0.1, when.three + 0.5, t));
    const [x, y] = [74, 236];
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 90, 460, 156);
    ctx.clip();
    type(ctx, '3 OF 5', x + 2, y + 5 + 150 * (1 - words), { size: 150, color: '#1b0912', a: 0.8 });
    type(ctx, '3 OF 5', x, y + 150 * (1 - words), { size: 150, color: GOLD.light });
    ctx.restore();
    ['WEEKS BEFORE', 'THE QUAKE'].forEach((text, i) => {
      const weeks = xo(lin(when.quiet + 0.1 + 0.14 * i, when.quiet + 0.6 + 0.14 * i, t));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 256 + 40 * i, 460, 42);
      ctx.clip();
      type(ctx, text, x + 4, 290 + 40 * i + 44 * (1 - weeks), { size: 29, font: 'sans', weight: 600, sp: 3.2, color: '#f3dfc4', a: clamp(weeks * 2) });
      ctx.restore();
    });
  }
  ctx.drawImage(corner(), 1370 + osc(t, 10, 2), 800 + 60 * (1 - lin(212, 103, k)), 760, 520);
}

/** Middle and half axes of record i on the screen */
export function outlineOf(t, when, i) {
  const { see } = cam(t, when);
  const [x, y, k] = see([RECORDS[i].at[0], 0, RECORDS[i].at[1]]);
  return { x, y, r: R * k, flat: FLAT };
}

/** 1.01 ⇒ 1.02: the picture itself rolls up. The beds of rock bend, close into a ring and are the grooves of the first record. seam = height of the joint in the old picture, turf = where its meadow ends */
export function rollsUp(ctx, u, { before, after, t }, when, { seam, turf }) {
  after(ctx);
  if (u >= 1) return;
  const { x, y, r, flat } = outlineOf(t, when, 0);
  const picture = still(0, before);
  const bend = q4(lin(0, 0.74, u)) * 0.72 + s2(lin(0, 0.74, u)) * 0.28;
  const s = mix(1, r / (W / (2 * Math.PI) + seam - turf), bend); // at the end the picture runs once round the record, the meadow at its rim
  const radius = (W * s) / (2 * Math.PI) / Math.max(1e-4, bend); // of the joint
  const crop = mix(-40, turf - 6, s2(lin(0.04, 0.5, u)));
  const middle = [mix(960, x, s2(lin(0.1, 0.85, u))), 0];
  const top = mix(seam + radius, y, bend ** 3);
  const squash = mix(1, flat, s2(lin(0.3, 0.8, u)));
  const melt = 1 - s2(lin(0.66, 1, u));
  if (u <= 0.0001) { ctx.drawImage(picture, 0, 0); return; }
  const disc = still(1, (c) => {
    const STEP = 12;
    c.translate(middle[0], bend < 0.9 ? mix(seam + radius, y, bend ** 3) : top);
    c.scale(1, squash);
    for (let px = 0; px < W; px += STEP) {
      const angle = ((px + STEP / 2 - 960) * s) / radius;
      if (Math.abs(angle) > 1.6 && radius > 4000) continue;
      c.save();
      c.rotate(angle);
      c.translate(0, -radius);
      const outer = 1 + ((seam - crop) * s) / radius;
      const low = Math.min(H + 40, seam + (radius / s) * 0.995);
      const sy = Math.max(0, crop);
      const wide = (STEP * s + 1.4) * outer;
      c.drawImage(picture, px, sy, STEP, Math.min(H, low) - sy, -wide / 2, (sy - seam) * s, wide, (Math.min(H, low) - sy) * s);
      c.restore();
    }
    // the colours sink into the black of the record
    if (u > 0.4) {
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = rgba('#15101d', 0.8 * s2(lin(0.4, 0.8, u)));
      c.fillRect(-4000, -4000, 8000, 8000);
    }
  });
  ctx.save();
  ctx.globalAlpha *= melt;
  if (u > 0.5) {
    ctx.beginPath();
    ctx.ellipse(middle[0], top, r * mix(1.6, 1, s2(lin(0.5, 0.74, u))), r * squash * mix(1.6, 1, s2(lin(0.5, 0.74, u))), 0, 0, 6.2832);
    ctx.clip();
  }
  placed(ctx, disc, 1, [0, 0], [0, 0]);
  ctx.restore();
}

/** Point of the golden groove of the first record that lies lowest on the screen */
export const goldenFoot = (t, when) => {
  const { x, y, r, flat } = outlineOf(t, when, 0);
  return [x, y + (r * flat * 348) / LOCAL];
};
