// 7.08 and 7.09: the customer who changes their mind mid-order, and the wall that is not where the plan says.
import { clamp, even, form, H, kf, limb, lin, mix, mixHex, osc, personS, q4, resample, rgba, ring, s2, scaled, sh, spline, stage, STRIDE, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { capsule, CAST, CHINA, cup, matter, other, oval, part, plank, put, steam } from './signs.mjs';
import { armTo, INKED, ledge, puffs, shade, STEEL, WOODS } from './s6.mjs';
import { flight } from './s6-fly.mjs';
import { dyed, INK7, paper, sheet } from './s7.mjs';

const LAMP = [420, -420];

// ── 7.08: the order that rewrites itself ──
const COUNTER = 830;
const ORDER = ['LATTE', 'OAT', 'ICED', 'NO', 'TEA'];
const said = (s) => [s.w('coffee') - 0.05, s.w('surprise') - 0.05, s.w('customer') + 0.05, s.w('changes') + 0.02, s.w('mid-order') - 0.05];
const LINE8 = 132;
const TICKET = { x: 128, y: 96, w: 440 };
/** The paper that hangs out of the printer: [x, y, w, h]. It gets longer with every change */
export function ticketAt(t, s) {
  const lines = said(s).reduce((sum, start) => sum + q4(lin(start - 0.1, start + 0.16, t)), 0);
  return [TICKET.x, TICKET.y, TICKET.w, 96 + LINE8 * Math.max(0.3, lines)];
}
function ticket(ctx, t, s) {
  const [x, y, w, h] = ticketAt(t, s);
  const starts = said(s);
  const sway = 0.006 * osc(t, 0.5, 0) + starts.reduce((sum, start) => sum + 0.012 * ring(t - start, 2.6, 5), 0);
  if (t < s.b - 0.2) scaled(ctx, x + w / 2, y, 1, (c) => { // after that it is torn off and falls into the next picture
    sheet(c, -w / 2, 0, w, h, [100, -500], 3);
    const teeth = Array.from({ length: 23 }, (_, i) => [-w / 2 + (w * i) / 22, h + (i % 2 ? 13 : 0)]);
    form(c, [[-w / 2, h - 3], ...teeth, [w / 2, h - 3]], '#efe5ee');
    ORDER.forEach((word, i) => {
      const on = lin(starts[i] - 0.02, starts[i] + 0.2, t);
      if (on <= 0) return;
      const base = h - 96 - LINE8 * (ticketLines(t, starts) - 1 - i) + 34;
      const gone = i < 4 ? s2(lin(starts[i + 1] - 0.14, starts[i + 1] + 0.06, t)) : 0;
      const size = 128;
      c.save();
      c.beginPath();
      c.rect(-w / 2, base - size, w * on, size * 1.4);
      c.clip();
      type(c, word, -w / 2 + 44, base, { size, color: mixHex(INK7, '#b3a9d2', gone) });
      c.restore();
      if (gone > 0) {
        const long = widthOf(c, word, { size }) + 32;
        form(c, limb(spline([[-w / 2 + 28, base - 40], [-w / 2 + 28 + long * 0.5 * gone, base - 52], [-w / 2 + 28 + long * gone, base - 44]], 14), [5, 7, 4]), '#5a5296');
      }
    });
  }, sway);
  // the printer on the wall
  part(ctx, plank(x - 30, 22, w + 60, 88, 14), INKED, LAMP, { edge: 0.05 });
  form(ctx, plank(x - 10, 96, w + 20, 10, 4), '#14164a');
  form(ctx, oval([x + w - 10, 58], 8), '#8fe0c0');
}
const ticketLines = (t, starts) => Math.max(1, starts.reduce((sum, start) => sum + q4(lin(start - 0.1, start + 0.16, t)), 0));
const SPOT8 = 1010;
const STEP8 = 176;
const CUP8 = 134;
const GLASS = matter('#d3e3f4', '#ffffff', '#93a8d8', '#ffffff');
/** What is made of the order: one after the other */
const DRINKS = [
  (c, t) => { cup(c, 0, 0, CUP8, { lamp: [-500, -900], inside: (q) => foam(q) }); steam(c, 0, -120, 120, t, { colour: '#8f84c4', strength: 0.7 }); },
  (c) => {
    cup(c, 0, 0, CUP8, { lamp: [-500, -900], coffee: 0, inside: (q) => foam(q, '#f3e2bd') });
    const stem = spline([[6, -112], [22, -176], [58, -222]], 16);
    form(c, limb(stem, [4, 3, 2]), '#a8823e');
    for (let i = 0; i < 7; i++) { const p = stem[Math.round(5 + i * 1.5)] ?? stem.at(-1); for (const side of [-1, 1]) part(c, put(oval([0, 0], 13, 5.6), [p[0] + side * 9, p[1] - 6], -1 + side * 0.55), dyed('#d2a850'), [-300, -500], { edge: 0.1 }); }
  },
  (c) => {
    const glass = [[-50, -168, 1], [50, -168, 1], [38, 0, 1], [-38, 0, 1]];
    form(c, [[-46, -140], [46, -140], [37, -4], [-37, -4]], '#a8704e', sh(-40, 0, 40, -150, '#f0d3a6', 0.8));
    for (const [x, y, a] of [[-18, -126, 0.3], [17, -112, -0.4], [-8, -86, 0.9]]) part(c, put(plank(-15, -15, 30, 30, 5), [x, y], a), GLASS, [-300, -500], { edge: 0.1 });
    part(c, capsule([10, -20], [40, -222], 5), dyed('#5aa9c4'), [-300, -500]);
    form(c, glass, 'rgba(214,230,250,.35)', sh(-50, 0, -14, 0, '#ffffff', 0.7));
  },
  (c) => cup(c, 0, 0, CUP8, { angle: Math.PI, lamp: [-500, -900], eye: 0.26 }),
  (c, t) => {
    cup(c, 0, 0, CUP8, { lamp: [-500, -900], coffee: 0, inside: (q) => form(q, oval([0, -85], 42, 8, 0, 50), '#c98a3c', sh(30, -88, -20, -84, '#ffdf9c', 0.8)) });
    form(c, limb(spline([[-18, -114], [-40, -112], [-46, -84], [-44, -58]], 14), [2.2, 2.2]), '#7d74b8');
    part(c, put(plank(-16, -2, 32, 38, 3), [-44, -60], 0.05 * osc(t, 1.4, 0)), dyed('#6aa88a'), [-300, -500], { edge: 0.06 });
    steam(c, 0, -120, 130, t, { colour: '#8f84c4', strength: 0.8 });
  },
];
function foam(c, colour = '#fff3dc') {
  form(c, oval([0, -87], 43, 9.4, 0, 50), colour, sh(40, -90, -20, -84, '#ffffff', 0.7));
  form(c, spline([[-12, -88], [0, -84], [12, -88], [0, -91]], 12, true), '#c98a54');
}
function coffee(ctx, t, s) {
  paper(ctx, { key: 'behind the coffee counter', light: (x, y) => 1.02 - 0.36 * Math.hypot((x - 900) / 1300, (y - 260) / 900) ** 1.4 });
  const starts = said(s);
  // the customer
  const change = starts.filter((start) => t > start - 0.12).length - 1;
  const mood = (i) => [[-300, -560, 'point', 0.1], [-250, -700, 'reach', 0.2], [-330, -640, 'point', 0], [-310, -720, 'flat', 0.9], [-290, -770, 'point', 0.4]][clamp(i, 0, 4)];
  const [from, to] = [mood(change - 1), mood(change)];
  const share = change < 0 ? 1 : s2(lin(starts[change] - 0.12, starts[change] + 0.14, t));
  const who = other(2);
  const guest = [1690, 1390, 1130];
  const bounce = starts.reduce((sum, start) => sum + ring(t - start + 0.05, 2.4, 6), 0);
  const body = { ...who, t, flip: true, arms: 'none', nod: 0.12 + 0.12 * bounce, bow: 0.05 + 0.04 * bounce, l: 1, r: 0.2 };
  const hand = [mix(from[0], to[0], share), mix(from[1], to[1], share) + 16 * Math.sin(t * 11)];
  const at = [guest[0] + hand[0] * 1.13 * 1.05, guest[1] + hand[1] * 1.13];
  armTo(ctx, guest, who, [at[0] + 96, at[1] + 130], { flipped: true, flip: true, bend: -1, lamp: LAMP, pose: 'cup', dim: 0.4 });
  personS(ctx, ...guest, body);
  // the machine
  machine(ctx, t, s);
  // the counter, and on it everything that was wrong
  ledge(ctx, -140, COUNTER, W + 280, 46);
  form(ctx, plank(-140, COUNTER + 46, W + 280, 300), '#8f86c4', sh(300, 900, 1500, 1100, '#efdbe2', 0.7), sh(0, COUNTER + 46, 0, COUNTER + 86, '#5a5296', 0.4));
  const moved = starts.reduce((sum, start, i) => sum + (i ? q4(lin(start - 0.12, start + 0.16, t)) : 0), 0);
  ORDER.forEach((_, i) => {
    const slot = moved - i;
    if (slot <= -0.98) return;
    const x = SPOT8 + slot * STEP8;
    const y = COUNTER + 2 - (slot < 0 ? 0 : 5 * Math.abs(Math.sin(Math.PI * (slot % 1))));
    if (slot < 0) { ctx.save(); ctx.beginPath(); ctx.rect(SPOT8 - 118, 0, 400, H); ctx.clip(); }
    shade(ctx, oval([x + 16, COUNTER + 4], 74, 8), 0.4);
    scaled(ctx, x, y, 1, (c) => DRINKS[i](c, t), 0.03 * Math.sin(Math.PI * clamp(slot % 1)));
    if (slot < 0) ctx.restore();
  });
  // the near arm in front of it all
  armTo(ctx, guest, who, at, { flipped: true, flip: true, bend: -1, lamp: LAMP, pose: to[2], turn: to[3] });
  ticket(ctx, t, s);
}
const ENAMEL8 = matter('#5fa9bb', '#d8f4f0', '#2b5a92', '#ffffff');
function machine(ctx, t, s) {
  const [l, r] = [720, 1330];
  shade(ctx, oval([(l + r) / 2 + 60, COUNTER], 380, 16), 0.35);
  part(ctx, plank(l + 40, 330, r - l - 80, COUNTER - 330, 10), { ...ENAMEL8, ground: '#3f7fa4' }, LAMP, { edge: 0.02 });
  form(ctx, plank(SPOT8 - 118, 520, 236, 280, 10), '#2c4f86', sh(SPOT8, 810, SPOT8, 560, '#5fa9bb', 0.6));
  part(ctx, plank(l + 14, 790, r - l - 28, 42, 6), STEEL, LAMP, { edge: 0.08 });
  part(ctx, even([[l, 470, 1], [l, 250], [l + 50, 196], [r - 50, 196], [r, 250], [r, 470, 1]], 90, 0.5), ENAMEL8, LAMP, { edge: 0.03 });
  part(ctx, plank(l - 12, 452, r - l + 24, 34, 8), STEEL, LAMP, { edge: 0.1 });
  for (let i = 0; i < 4; i++) cup(ctx, l + 120 + i * 122, 198, 84, { lamp: LAMP, angle: i % 2 ? Math.PI : 0, coffee: 0 });
  // gauge: it jumps with every change
  const jolt = said(s).reduce((sum, start) => sum + ring(t - start, 3, 4), 0);
  part(ctx, oval([l + 120, 330], 62), STEEL, LAMP, { edge: 0.08 });
  form(ctx, oval([l + 120, 330], 49), '#fffaf0');
  for (let i = 0; i < 9; i++) form(ctx, put(plank(34, -2, 10, 4), [l + 120, 330], -3.6 + i * 0.5), INK7);
  form(ctx, put([[-10, -4], [40, 0], [-10, 4]], [l + 120, 330], -1.4 + 0.9 * jolt + 0.05 * osc(t, 3, 0)), '#c26a34');
  for (const [i, x] of [r - 210, r - 100].entries()) {
    part(ctx, oval([x, 330], 40), INKED, LAMP, { edge: 0.08 });
    form(ctx, put(plank(-4, -36, 8, 30, 3), [x, 330], (i ? -0.8 : 0.6) + 0.7 * jolt), '#dfe6ff');
  }
  // the spout with its handle
  part(ctx, plank(SPOT8 - 74, 486, 148, 40, 8), STEEL, LAMP, { edge: 0.08 });
  part(ctx, capsule([SPOT8 + 60, 540], [SPOT8 + 214, 566], 15, 19), INKED, LAMP, { edge: 0.08 });
  part(ctx, plank(SPOT8 - 60, 524, 120, 34, 6), STEEL, LAMP, { edge: 0.08 });
  for (const dx of [-22, 22]) part(ctx, plank(SPOT8 + dx - 8, 556, 16, 32, 5), STEEL, LAMP);
  const starts = said(s);
  const fresh = Math.max(...[0, 1, 2, 4].map((i) => (t > starts[i] + 0.05 ? lin(starts[i] + 0.05, starts[i] + 0.15, t) * (1 - lin(starts[i] + 0.45, starts[i] + 0.6, t)) : 0)));
  if (fresh > 0) for (const dx of [-22, 22]) form(ctx, plank(SPOT8 + dx - 3.4, 586, 6.8, 150 * fresh, 3), t > starts[4] ? '#c98a3c' : '#6b3f2c');
}

// ── 7.09: the plan in chalk and the wall in brick ──
const VIEW = stage({ x: -0.72, h: 2.25, d: 7.4, yh: 270, f: 2060 });
const REAL = 0.78; // the wall stands this far beside its line
const FAR = 7;
const BRICKS = ['#c98a78', '#b97a86', '#d39a80', '#a97290'];
const chalkOn = (ctx, points, wide = 0.05, a = 1) => {
  for (let i = 1; i < points.length; i++) {
    const [[x0, z0], [x1, z1]] = [points[i - 1], points[i]];
    const long = Math.hypot(x1 - x0, z1 - z0) || 1;
    const [nx, nz] = [(-(z1 - z0) / long) * wide * 0.5, ((x1 - x0) / long) * wide * 0.5];
    form(ctx, [[x0 + nx, z0 + nz], [x1 + nx, z1 + nz], [x1 - nx, z1 - nz], [x0 - nx, z0 - nz]].map(([x, z]) => VIEW.pt(x, 0, z)), rgba('#ffffff', a));
  }
};
const DOOR = [-0.62, 0.62];
const walk9 = (t, s) => kf(t, [[s.a - 0.6, -3.5], [s.w('wall') - 0.02, REAL - 0.2, (u) => u * (1.25 - 0.25 * u)], [s.w('isn\'t') - 0.1, REAL - 0.34, s2], [s.w('isn\'t') + 0.55, -0.06, s2]]);
/** From the bump on the look comes slowly nearer, round the chalk line that will be the road: so it stays where the way into 7.10 needs it */
function site(ctx, t, s) {
  const [x, y] = chalkSpot();
  const zoom = mix(1, 1.07, s2(lin(s.w('wall'), s.b + 0.4, t)));
  scaled(ctx, x * (1 - zoom), y * (1 - zoom), zoom, (c) => onSite(c, t, s));
}
const FRAME9 = '#c3b6de';
/** A house that is still being built: posts and floors, and its cranes. y = the ground */
function shell9(ctx, x, y, w, floors, posts) {
  const high = 62;
  form(ctx, plank(x, y - floors * high, w, floors * high + 20), '#e6def0', sh(x + w, 0, x, 0, '#fffaf0', 0.7));
  for (let i = 0; i <= floors; i++) form(ctx, plank(x - 8, y - i * high - 5, w + 16, 10), FRAME9);
  for (let i = 0; i <= posts; i++) form(ctx, plank(x + (i * (w - 9)) / posts, y - floors * high - (i % 2 ? 26 : 0), 9, floors * high + 40), FRAME9);
}
function crane9(ctx, x, y, w, t) {
  form(ctx, plank(x, y, 12, 330), '#b9abd8');
  form(ctx, [[x - w * 0.24, y + 6], [x + w * 0.76, y - 4], [x + w * 0.76, y + 8], [x - w * 0.24, y + 20]], '#b9abd8');
  form(ctx, plank(x - w * 0.22, y + 12, w * 0.1, 30), '#a99bce');
  // a slab hangs on its hook, is let down and swings
  const hook = x + w * (0.5 + 0.12 * osc(t, 0.16, x));
  const long = 86 + 34 * osc(t, 0.12, x + 1);
  scaled(ctx, hook, y + 4, 1, (c) => {
    form(c, plank(-1.5, 0, 3, long), '#b9abd8');
    form(c, [[0, long - 26], [44, long], [-44, long]], rgba('#b9abd8', 0.55));
    form(c, plank(-52, long, 104, 16, 2), '#a99bce');
  }, 0.09 * osc(t, 0.42, x));
}
function onSite(ctx, t, s) {
  paper(ctx, { key: 'sky over the site', light: (x, y) => 1.05 - 0.3 * Math.hypot((x - 560) / 1300, (y - 180) / 900) ** 1.4 });
  // cranes and houses in the making, far away
  const ground = VIEW.Y(0, 40);
  shell9(ctx, -70, ground, 300, 3, 4);
  shell9(ctx, 420, ground, 330, 2, 5);
  shell9(ctx, 900, ground, 300, 3, 4);
  crane9(ctx, 262, 60, 520, t);
  crane9(ctx, 1010, 40, 330, t);
  const floor = VIEW.Y(0, 24);
  form(ctx, plank(-140, floor, W + 280, H), '#a89fd2', sh(300, 1080, 900, floor, '#f0e2ea', 0.85), sh(1700, 1100, 900, 700, '#7d74b8', 0.6));
  for (let i = 0; i < 26; i++) form(ctx, oval([(i * 397) % 1900, floor + 40 + ((i * 211) % 640)], 5 + (i % 4) * 2, 2 + (i % 3)), rgba('#8f84c0', 0.5));
  // the plan
  const glow = lin(s.w('plans') - 0.15, s.w('plans') + 0.15, t);
  const wide = 0.055 + 0.03 * glow;
  for (const dx of [0, 0.16]) for (const [from, to] of [[-2.6, DOOR[0]], [DOOR[1], FAR]]) chalkOn(ctx, [[dx, from], [dx, to]], wide);
  for (const z of DOOR) chalkOn(ctx, [[0, z], [0.16, z]], 0.05);
  chalkOn(ctx, Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI / 2; return [-1.24 * Math.sin(a), DOOR[0] + 1.24 * Math.cos(a)]; }), 0.035, 0.85);
  chalkOn(ctx, [[0, DOOR[0]], [-1.24, DOOR[0]]], 0.045);
  chalkOn(ctx, [[-7, 4.4], [0, 4.4]], 0.05);
  chalkOn(ctx, [[-7, 4.56], [0, 4.56]], 0.05);
  chalkOn(ctx, [[-3.6, 4.4], [-3.6, 1.9]], 0.05);
  chalkOn(ctx, [[-3.6, 0.4], [-3.6, -2.6]], 0.05);
  // the wall, for real
  const quad = (z0, z1, y0, y1) => [VIEW.pt(REAL, y0, z0), VIEW.pt(REAL, y0, z1), VIEW.pt(REAL, y1, z1), VIEW.pt(REAL, y1, z0)];
  shade(ctx, [VIEW.pt(REAL, 0, -2.4), VIEW.pt(REAL, 0, FAR), VIEW.pt(REAL - 0.5, 0, FAR), VIEW.pt(REAL - 0.62, 0, -2.4)], 0.4);
  const top = 2.62;
  const near = -1.75;
  form(ctx, [VIEW.pt(REAL, 0, near), VIEW.pt(REAL + 6, 0, near), VIEW.pt(REAL + 6, top, near), VIEW.pt(REAL, top, near)], '#8a6796', sh(VIEW.X(REAL, near), 0, W, 0, '#5a4a86', 0.8));
  form(ctx, quad(near, FAR, 0, top), '#e3c9c9');
  const hit = t - s.w('wall');
  const rows = 13;
  for (let row = 0; row < rows; row++) {
    const [y0, y1] = [(row * top) / rows + 0.012, ((row + 1) * top) / rows - 0.012];
    for (let i = 0; i < 18; i++) {
      const z0 = near + 0.012 + (i - (row % 2) / 2) * 0.5;
      const z1 = Math.min(FAR, z0 + 0.476);
      if (z1 < near + 0.03) continue;
      form(ctx, quad(Math.max(near, z0), z1, y0, y1), BRICKS[(row * 5 + i * 3) % 4]);
    }
  }
  form(ctx, quad(near, FAR, 0, top), null, sh(...VIEW.pt(REAL, 2.4, 5), ...VIEW.pt(REAL, 0.2, near), '#fff0d8', 0.55), sh(...VIEW.pt(REAL, 0, near), ...VIEW.pt(REAL, 1.2, near), '#5a4a86', 0.5));
  for (let i = 0; i < 9; i++) { // the front end shows how the bricks are laid
    for (let row = 0; row < rows; row++) {
      const x0 = REAL + 0.012 + (i - (row % 2) / 2) * 0.5;
      if (x0 + 0.47 < REAL) continue;
      form(ctx, [VIEW.pt(Math.max(REAL, x0), (row * top) / rows + 0.012, near), VIEW.pt(x0 + 0.476, (row * top) / rows + 0.012, near), VIEW.pt(x0 + 0.476, ((row + 1) * top) / rows - 0.012, near), VIEW.pt(Math.max(REAL, x0), ((row + 1) * top) / rows - 0.012, near)], ['#9a6f8e', '#8a6690', '#a67a8e'][(row + i) % 3]);
    }
  }
  form(ctx, [VIEW.pt(REAL, 0, near), VIEW.pt(REAL + 6, 0, near), VIEW.pt(REAL + 6, top, near), VIEW.pt(REAL, top, near)], null, sh(VIEW.X(REAL, near), 900, W, 200, '#3d3576', 0.55));
  // you
  const x = walk9(t, s);
  const [px, py] = VIEW.pt(x, 0, 0);
  const tall = 1.72 * VIEW.k(0);
  const moving = clamp(Math.abs(walk9(t + 0.04, s) - walk9(t - 0.04, s)) / 0.06);
  const touch = s2(lin(s.w('isn\'t') + 0.1, s.w('isn\'t') + 0.55, t));
  const bump = Math.max(0, ring(hit, 2.2, 4));
  const look = s2(lin(s.w('plans') - 0.25, s.w('plans') + 0.15, t));
  shade(ctx, oval([px + 40, py + 4], 120, 14), 0.45);
  const you = [px, py, tall];
  // the coat is one piece at bow 0 and two pieces otherwise, so she leans back once, in the bump, and not with every small swing after it
  const bow = hit > 0 && hit < 0.5 / 2.2 ? -0.14 * bump : 0;
  personS(ctx, ...you, { ...CAST.you, t, ph: (x * VIEW.k(0)) / (STRIDE * tall), amp: moving, arms: hit > -0.35 ? 'none' : 'down', bow, nod: hit > 0 ? 0.35 * bump - 0.42 * look : 0, l: 1, r: 0.2, wind: 0.3 * moving });
  helmet9(ctx, you, t, s, bump, look);
  if (hit > -0.35) {
    const palm = VIEW.pt(REAL, 0, 0)[0];
    const flat = [mix(palm - 26, palm - 44, touch), py - (0.7 + 0.05 * touch) * tall + 34 * (1 - touch)];
    const swing = s2(lin(-0.35, -0.05, hit));
    armTo(ctx, you, CAST.you, [mix(px + 40, flat[0], swing), mix(py - 0.45 * tall, flat[1], swing)], { lamp: LAMP, bend: 1, pose: 'flat', turn: -1.15 * swing, thick: 0.95 });
  }
  const [bx, by] = [VIEW.X(REAL, 0) - 12, py - 0.66 * tall];
  puffs(ctx, bx, by, 90, hit, { colour: '#fff3e2', a: 0.9, up: 0.9, wide: 1, seed: 3 });
}
function helmet9(ctx, [x, y, h], t, s, bump) {
  const since = t - s.w('wall');
  const up = since > 0 ? 130 * Math.max(0, Math.sin(Math.PI * clamp(since / 0.5))) : 0;
  const top = [x + 0.012 * h - 14 * bump, y - 0.955 * h - up];
  const shape = put(even([[-54, 8, 1], [-50, -20], [-30, -44], [0, -52], [30, -44], [48, -20], [52, 2], [78, 8, 1], [76, 14, 1], [-54, 14, 1]], 60, 0.5), top, 0.5 * Math.sin(Math.PI * clamp(since / 0.5)), h / 760);
  part(ctx, shape, CHINA, LAMP, { edge: 0.06 });
}
const stripToChalk = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const [x, y, w, h] = ticketAt(t, s);
    const line = [[0, 1.6], [0, 4.2]].map(([px, pz]) => VIEW.pt(px, 0, pz));
    const goal = [mix(line[0][0], line[1][0], 0.5), mix(line[0][1], line[1][1], 0.5), 60];
    flight(ctx, u, before, after, {
      a: [x + w / 2, y + h / 2, 240], b: goal, m: [820, 540, 300],
      carrier(c, [px, py, r], v) {
        const there = clamp((v - 0.05) / 0.1) * (1 - lin(0.72, 0.9, v));
        if (there <= 0) return;
        const share = s2(lin(0.1, 0.62, v));
        const size = r / 240;
        const slip = resample(plank((-w / 2) * size, (-h / 2) * size, w * size, h * size, 2), 90);
        const way = Math.atan2(line[1][1] - line[0][1], line[1][0] - line[0][0]);
        const chalk = resample(put(plank(-r * 1.6, -r * 0.09, r * 3.2, r * 0.18, 2), [0, 0], way + Math.PI), 90);
        const shape = slip.map(([ax, ay], i) => [px + mix(ax, chalk[i][0], share), py + mix(ay, chalk[i][1], share)]);
        c.save();
        c.globalAlpha *= there;
        shade(c, put(shape, [16, 24]), 0.25);
        part(c, shape, matter('#f6eee8', '#ffffff', '#c9bbdf', '#ffffff'), [px - 400, py - 700], { edge: 0.015 });
        c.restore();
      },
    });
  },
};
/** Where a chalk line lies that begins to run: [x, y, r] in the picture of 7.09 */
export const chalkSpot = () => { const [x, y] = VIEW.pt(-1.4, 0, 4.48); return [x, y, 70]; };

export default (T, out) => [
  { id: '7.08', draw: coffee, out: stripToChalk },
  { id: '7.09', draw: site, out },
];
