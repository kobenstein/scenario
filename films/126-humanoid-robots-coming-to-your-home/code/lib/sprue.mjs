// The model kit: a butler in parts on a sprue, the frame that toy parts hang in until they are snipped off. Comes in 2.34, 2.39, 2.52 and with a fifth part in 5.36.
import { art, blob, clamp, even, form, halo, mix, P, prng, scaled, sh, spring, type, withUnit } from '../../../../bausatz/index.mjs';
import { giant } from './robot.mjs';
import { hand, POSE } from './hands.mjs';

/** The parts in the order of the box. `answer` is the fifth one, for 5.36: an empty name tag */
export const PART = {
  legs: { n: 1, word: 'LEGS' },
  arm: { n: 2, word: 'ARM' },
  cleaning: { n: 3, word: 'CLEANING' },
  hand: { n: 4, word: 'HAND' },
  answer: { n: 5, word: 'ANSWER' },
};
export const FOUR = ['legs', 'arm', 'cleaning', 'hand'];
export const FIVE = [...FOUR, 'answer'];

/** One field of the frame, in its own units. A part is drawn with its origin in the middle of its field */
export const CELL = { w: 400, h: 560 };
const BAR = 28; // thickness of a rod
const [HEAD, FOOT] = [104, 88]; // height of the plates with the raised letters
const PLASTIC = { base: '#5a78e8', lit: '#cfdcff', dark: '#26389c', deep: '#1a2673' };

// ── the sponge: California ──
const COAST = [[-124.2, 42, 1], [-120, 42, 1], [-120, 39, 1], [-114.6, 35], [-114.15, 34.3], [-114.5, 33.4], [-114.72, 32.72, 1], [-117.12, 32.53, 1], [-117.35, 33.15], [-118, 33.65], [-118.45, 33.78], [-118.6, 34.04], [-119.2, 34.15], [-119.6, 34.42], [-120.5, 34.45, 1], [-120.65, 34.95], [-121.3, 35.65], [-121.92, 36.35], [-121.82, 36.8], [-122.1, 36.98], [-122.5, 37.5], [-122.55, 37.85], [-123, 38.05], [-123.4, 38.6], [-123.8, 39.3], [-123.85, 39.95], [-124.38, 40.42], [-124.1, 41]]
  .map(([lon, lat, corner]) => [(lon + 119.3) * 0.8 * 105.3, (37.27 - lat) * 105.3, corner]);
/** How narrow it gets at a height when a hand presses it together in the middle. squeeze 0..1 */
const waist = (squeeze, y) => 1 - 0.34 * squeeze * Math.exp(-(((y - 40) / 260) ** 2));
/** The outline of the sponge, 1000 high, origin in its middle. squeeze 0..1 presses it together in the middle */
export const coast = (squeeze = 0) => COAST.map(([x, y, corner]) => [x * waist(squeeze, y), y * (1 + 0.05 * squeeze), corner]);
/** What makes it a sponge from the sink and not a piece of cheese: hundreds of small uneven holes, none of them big or round, and the green scouring side behind */
const FOAM = { base: '#f8d765', lit: '#fff8d2', dark: '#d3a03f', hole: '#dcae47', deep: '#a9752c', side: '#dcb650', sideDark: '#866433', pad: '#2f9a78', padLit: '#a8efc9', padDark: '#0f4a49' };
const holes = (() => {
  const random = prng(21);
  const inside = ([x, y]) => COAST.reduce((hit, [ax, ay], i) => { const [bx, by] = COAST[(i + 1) % COAST.length]; return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !hit : hit; }, false);
  const list = [];
  for (const [count, least, most] of [[34, 8.5, 13], [170, 4.6, 8], [430, 2, 4.2]]) {
    for (let i = 0, found = 0; i < 9000 && found < count; i++) {
      const [x, y, r] = [mix(-410, 430, random()), mix(-490, 490, random()), mix(least, most, random())];
      if (!inside([x, y]) || list.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + r + 2.4)) continue;
      list.push({ x, y, r, thin: mix(0.5, 0.95, random()), turn: Math.PI * random() });
      found++;
    }
  }
  return list;
})();
const hair = (() => { const random = prng(33); return even([...COAST, COAST[0]].map(([x, y]) => [x, y]), 1300).map(([x, y]) => [x + 64 * (random() - 0.5), y + 64 * (random() - 0.5), 6.3 * random(), 5 + 8 * random(), random()]); })();
const SPONGE_PAGE = 1240;
/** The sponge as a picture. thick = how far the scouring side stands out behind, wet 0..1, fine = for a sponge as high as the picture: its thick edge without steps */
const sponge = (thick, wet, fine = false) => art(`s2b sponge ${thick.join()} ${wet}${fine ? ' fine' : ''}`, SPONGE_PAGE, SPONGE_PAGE, (c) => {
  const between = (from, to) => (fine ? Array.from({ length: 21 }, (_, i) => from + ((to - from) * i) / 20) : Array.from({ length: 5 }, (_, i) => from + ((to - from) * i) / 4));
  c.translate(SPONGE_PAGE / 2, SPONGE_PAGE / 2);
  const copies = (...shares) => (q) => { for (const share of shares) blob(q, COAST.map(([px, py, corner]) => [px + thick[0] * share, py + thick[1] * share, corner]), { k: 0.4 }); };
  const strokes = (q, which, colour, width) => {
    q.beginPath();
    for (const [x, y, turn, long, luck] of hair) if (which(luck)) { q.moveTo(x + thick[0] * 0.86, y + thick[1] * 0.86); q.lineTo(x + thick[0] * 0.86 + long * Math.cos(turn), y + thick[1] * 0.86 + long * Math.sin(turn)); }
    q.strokeStyle = colour; q.lineWidth = width; q.lineCap = 'round'; q.stroke();
  };
  form(c, copies(...between(1, 0.6)), FOAM.pad, sh(620, 260, 60, 0, FOAM.padDark, 0.9), sh(-640, -200, -150, 0, FOAM.padLit, 0.55), (q) => { strokes(q, (luck) => luck < 0.55, FOAM.padDark, 2.4); strokes(q, (luck) => luck >= 0.7, FOAM.padLit, 1.9); });
  form(c, copies(...between(0.52, 0.12)), FOAM.side, sh(640, 420, 40, 40, FOAM.sideDark, 0.85), (q) => {
    form(q, (z) => { for (const [x, y, turn, long, luck] of hair) if (luck < 0.24) { z.moveTo(x, y); z.ellipse(x + thick[0] * 0.34, y + thick[1] * 0.34, 1.4 + 0.3 * long, 1.2 + 0.16 * long, turn, 0, 7); } }, FOAM.sideDark);
  });
  form(c, copies(0), FOAM.base, sh(640, 560, -40, 0, FOAM.dark, 0.8), sh(-620, -560, -60, 40, FOAM.lit, 0.95), (q) => {
    const all = (grow, dx, dy) => (z) => { for (const { x, y, r, thin, turn } of holes) { const at = [x + dx * r, y + dy * r]; const long = r * grow; z.moveTo(at[0] + long * Math.cos(turn), at[1] + long * Math.sin(turn)); z.ellipse(at[0], at[1], long, long * thin, turn, 0, 2 * Math.PI); } };
    form(q, all(1.06, 0.2, 0.22), FOAM.lit); // the lower right rim of every hole catches the light
    form(q, all(1, 0, 0), FOAM.hole, sh(640, 560, 0, 0, FOAM.deep, 0.8));
    form(q, all(0.68, -0.14, -0.16), FOAM.deep, sh(-620, -560, 0, 0, FOAM.dark, 0.7));
    if (wet > 0) for (const [px, py, r, k] of [[-300, -330, 90, 1], [-240, -150, 60, 0.7], [-110, 100, 70, 0.8], [60, 260, 66, 0.8]]) halo(q, px, py, r * 1.6, '#fffdf0', 0.5 * wet * k, { op: 'source-over', rot: 0.8, flat: 0.45 });
  });
}, 1);
/** A sponge in the shape of California, h = its height, light from the left. squeeze 0..1 · wet 0..1 = glossier · thick = how far the green side stands out behind, in units of 1000 · fine: true = its edge without steps, for a very big one */
export function coastSponge(ctx, x, y, h, { squeeze = 0, wet = 0, thick = [46, 34], rot = 0, flat = null, fine = false } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flat) {
      const outline = coast(squeeze);
      for (const [dx, dy] of [thick, [0, 0]]) form(c, (q) => blob(q, outline.map(([px, py, corner]) => [px + dx, py + dy, corner]), { k: 0.4 }), flat);
      return;
    }
    const page = sponge(thick, Math.round(wet * 8) / 8, fine);
    const half = SPONGE_PAGE / 2;
    if (!squeeze) { c.drawImage(page, -half, -half, SPONGE_PAGE, SPONGE_PAGE); return; }
    const row = 2.5; // pressed together row by row
    for (let y0 = -540; y0 < 560; y0 += row) {
      const wide = half * waist(squeeze, y0 + row / 2);
      c.drawImage(page, 0, y0 + half, SPONGE_PAGE, row + 1, -wide, y0 * (1 + 0.05 * squeeze), 2 * wide, (row + 1) * (1 + 0.05 * squeeze));
    }
  }, rot);
}

// ── the parts, each drawn round the middle of its field ──
const LIT = { l: 1, r: 0.35, shade: 0.55 };
const DRAW = {
  legs: (c, light) => giant(c, 0, 262, 1015, { only: ['legs'], ground: 0, wide: 0.12, ...light }),
  arm: (c, light) => {
    form(c, (q) => blob(q, [[-66, -236], [0, -276], [66, -236], [84, -120], [58, -10], [0, 14], [-58, -10], [-84, -120]]), '#9a9ed4', sh(90, 0, -30, 0, '#4b4f98', 0.9), sh(-90, -200, -10, -120, '#e4e6fb', 0.95));
    form(c, (q) => q.arc(0, 18, 47, 0, 7), '#20285f', sh(-50, 0, 10, 0, '#4b58a8', 0.8));
    hand(c, 0, 168, 172, { kind: 'robot', side: 'right', pose: POSE.rest, yaw: 160, roll: 180, elbow: [0, 40], ...light });
  },
  cleaning: (c) => coastSponge(c, -12, -6, 424, { thick: [72, 48] }),
  hand: (c, light) => hand(c, 0, 4, 268, { kind: 'soft', side: 'right', pose: POSE.rest, yaw: 0, roll: 0, elbow: [0, 262], ...light, shade: 0.7 }),
  answer: (c) => scaled(c, 0, 0, 1, (q) => { // a name tag nobody has filled in
    form(q, (z) => z.roundRect(-150, -96, 300, 192, 22), P.g2, sh(150, 96, -60, -40, P.g3, 0.9), sh(-150, -96, 0, 0, P.g0, 0.9));
    form(q, (z) => z.roundRect(-132, -28, 264, 106, 8), P.cream, sh(132, 78, -40, -20, '#c9c2dd', 0.8));
    type(q, 'MY NAME IS', 0, -52, { size: 27, font: 'sans', weight: 800, sp: 2, color: '#3a2412', align: 'center' });
  }),
};
/** A part as a picture. density = how finely it is painted: 1 for a part about as high as its field, more if it comes nearer */
const picture = (name, density) => art(`s2b part ${name} ${density}`, CELL.w * 1.2, CELL.h * 1.2, (c) => withUnit(density, () => { c.translate(CELL.w * 0.6, CELL.h * 0.6); DRAW[name](c, LIT); }), density);
/** One part, free in the picture: (x, y) = the middle of its field, k = pixels per unit of the frame, rot in radians. tint 0..1 covers it with a colour, for a silhouette against the light */
export function part(ctx, name, x, y, k, rot = 0, { density = k > 1.2 ? 2 : 1, dark = 0, colour = '#070b2a' } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(k, k);
  if (dark < 1) ctx.drawImage(picture(name, density), -CELL.w * 0.6, -CELL.h * 0.6, CELL.w * 1.2, CELL.h * 1.2);
  if (dark > 0) {
    ctx.globalAlpha *= dark;
    ctx.drawImage(shape(name, colour), -CELL.w * 0.6, -CELL.h * 0.6, CELL.w * 1.2, CELL.h * 1.2);
  }
  ctx.restore();
}
const shape = (name, colour) => art(`s2b shape ${name} ${colour}`, CELL.w * 1.2, CELL.h * 1.2, (c) => {
  c.drawImage(picture(name, 1), 0, 0, CELL.w * 1.2, CELL.h * 1.2);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = colour;
  c.fillRect(0, 0, 9999, 9999);
});

// ── the frame ──
/** Where the little rods hold a part: [x, y] on the part, side of the field they come from */
const GATES = {
  legs: [[-80, -170, 'top'], [80, -170, 'top'], [-110, 40, 'left'], [110, 40, 'right']],
  arm: [[0, -262, 'top'], [-76, -120, 'left'], [76, -120, 'right'], [-24, 130, 'left']],
  cleaning: [[-140, -190, 'top'], [-120, -120, 'left'], [90, 70, 'right'], [120, 180, 'foot']],
  hand: [[0, 240, 'foot'], [-50, -40, 'left'], [60, -40, 'right'], [4, -168, 'top']],
  answer: [[-100, -92, 'top'], [100, -92, 'top'], [0, 92, 'foot'], [-146, 0, 'left'], [146, 0, 'right']],
};
/** Places in the frame. (x, y) = its middle, w = its width. Returns { k, w, h, cells: { legs: [x, y], … } }: k = pixels per unit, x, y = the middle of each field */
export function sprueAt(x, y, w, parts = FOUR) {
  const wide = parts.length * (CELL.w + BAR) + BAR;
  const high = HEAD + CELL.h + FOOT;
  const k = w / wide;
  const cells = Object.fromEntries(parts.map((name, i) => [name, [x + k * (-wide / 2 + BAR + CELL.w / 2 + i * (CELL.w + BAR)), y + k * (-high / 2 + HEAD + CELL.h / 2)]]));
  return { k, w, h: k * high, wide, high, cells };
}
export const rod = (c, x0, y0, x1, y1, thick = BAR, grown = 1) => { // a round rod, light from the upper left
  if (grown <= 0) return;
  const [ex, ey] = [mix(x0, x1, grown), mix(y0, y1, grown)];
  const lying = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  const h = thick / 2;
  const box = (q) => q.roundRect(Math.min(x0, ex) - h, Math.min(y0, ey) - h, Math.abs(ex - x0) + thick, Math.abs(ey - y0) + thick, h);
  form(c, box, PLASTIC.base, ...(lying ? [sh(0, y0 + h, 0, y0 - 0.15 * h, PLASTIC.dark, 1, 1.4), sh(0, y0 - h, 0, y0 - 0.1 * h, PLASTIC.lit, 1, 1.4)] : [sh(x0 + h, 0, x0 - 0.15 * h, 0, PLASTIC.dark, 1, 1.4), sh(x0 - h, 0, x0 - 0.1 * h, 0, PLASTIC.lit, 1, 1.4)]));
};
/** Raised letters: a lit edge above, a dark one below */
export const raised = (c, text, x, y, size, { colour = '#dbe4ff', align = 'center', sp = 3, a = 1 } = {}) => {
  const style = { size, font: 'sans', weight: 800, sp, align, a };
  type(c, text, x + size * 0.05, y + size * 0.07, { ...style, color: PLASTIC.deep });
  type(c, text, x - size * 0.025, y - size * 0.035, { ...style, color: '#ffffff' });
  type(c, text, x, y, { ...style, color: colour });
};
function frame(c, parts, { grown, gone, title, snip = 1 }) {
  const { wide, high } = sprueAt(0, 0, 1, parts);
  const [x0, x1, y0, y1] = [-wide / 2 + BAR / 2, wide / 2 - BAR / 2, -high / 2 + HEAD - BAR / 2, high / 2 - FOOT + BAR / 2];
  const middle = (y0 + y1) / 2;
  const g = (from, to) => clamp((grown - from) / (to - from));
  parts.forEach((name, i) => { // the little rods, and what is left of them when the part is off
    const cx = x0 + BAR / 2 + CELL.w / 2 + i * (CELL.w + BAR);
    for (const [px, py, side] of GATES[name]) {
      const from = { top: [cx + px, y0], foot: [cx + px, y1], left: [cx - CELL.w / 2, middle + py], right: [cx + CELL.w / 2, middle + py] }[side];
      rod(c, ...from, cx + px, middle + py, 17, g(0.62, 0.95) * (gone.includes(name) ? 1 - 0.66 * snip : 1));
    }
  });
  parts.slice(1).forEach((_, i) => rod(c, x0 + (i + 1) * (CELL.w + BAR), y0, x0 + (i + 1) * (CELL.w + BAR), y1, BAR, g(0.3 + 0.06 * i, 0.6 + 0.06 * i)));
  rod(c, x0, y1, x0, y0, BAR, g(0.2, 0.5));
  rod(c, x1, y1, x1, y0, BAR, g(0.3, 0.6));
  if (grown <= 0) return;
  const plate = (y, h, share) => share > 0 && form(c, (q) => q.roundRect(-wide / 2, y, wide * share, h, 20), PLASTIC.base, sh(0, y + h, 0, y + h * 0.45, PLASTIC.dark, 0.9, 1.6), sh(0, y, 0, y + h * 0.3, PLASTIC.lit, 0.95, 1.6), sh(-wide / 2, 0, -wide / 2 + 260, 0, PLASTIC.lit, 0.35));
  plate(high / 2 - FOOT, FOOT, g(0, 0.4));
  plate(-high / 2, HEAD, g(0.45, 0.85));
  if (grown >= 0.4) parts.forEach((name, i) => raised(c, `${PART[name].n}  ${PART[name].word}`, x0 + BAR / 2 + CELL.w / 2 + i * (CELL.w + BAR), high / 2 - 26, 50, { a: g(0.4, 0.7) }));
  if (title && grown >= 0.8) raised(c, title, 0, -high / 2 + 73, 60, { sp: 9, a: g(0.8, 1) });
}
/**
 * The kit. (x, y) = its middle, w = its width, light from the upper left.
 * parts = FOUR or FIVE · title = what is raised on the upper rim · gone = parts that are off, the ends of the rods stay (snip 0..1 = the rods let go of them) · out = parts whose rods still stand but that you draw yourself with part()
 * grown 0..1 = the plastic runs into the frame · in: { legs: seconds since it clicked in, … } makes a part swing on its rods · shadow = [dx, dy, colour, alpha] on a wall close behind, null = none · density = how finely it is painted
 */
export function sprue(ctx, x, y, w, { parts = FOUR, title = 'SOME ASSEMBLY REQUIRED', gone = [], out = [], grown = 1, snip = 1, clicked = {}, shadow = [26, 34, '#070b2a', 0.5], density = 1 } = {}) {
  const at = sprueAt(x, y, w, parts);
  const { wide, high, k } = at;
  const still = grown >= 1 && (snip >= 1 || !gone.length);
  const shown = parts.filter((name) => !gone.includes(name) && !out.includes(name));
  const paint = (c) => { c.translate(wide / 2 + 20, high / 2 + 20); frame(c, parts, { grown, gone, title }); };
  const whole = still && art(`s2b sprue ${parts.length} ${title} ${gone.join()} ${density}`, wide + 40, high + 40, (c) => withUnit(density, () => paint(c)), density);
  const place = [x - (wide / 2 + 20) * k, y - (high / 2 + 20) * k, (wide + 40) * k, (high + 40) * k];
  if (shadow && shadow[3] > 0) {
    ctx.save();
    ctx.globalAlpha *= shadow[3] * clamp(grown * 3 - 2);
    ctx.translate(shadow[0], shadow[1]);
    if (still) ctx.drawImage(art(`s2b sprue shade ${parts.length} ${gone.join()} ${shown.join()} ${shadow[2]}`, wide + 40, high + 40, (c) => {
      c.drawImage(whole, 0, 0, wide + 40, high + 40);
      for (const name of shown) part(c, name, wide / 2 + 20 + (at.cells[name][0] - x) / k, high / 2 + 20 + (at.cells[name][1] - y) / k, 1);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = shadow[2];
      c.fillRect(0, 0, 9999, 9999);
    }, 0.5), ...place);
    ctx.restore();
  }
  if (still) ctx.drawImage(whole, ...place);
  else scaled(ctx, x, y, k, (c) => { frame(c, parts, { grown, gone, title, snip }); });
  for (const name of shown) {
    const since = clicked[name] ?? 9;
    part(ctx, name, ...at.cells[name], k, 0.05 * (1 - spring(since, 3.2, 5)), { density });
  }
  return at;
}
