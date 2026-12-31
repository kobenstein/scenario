// The first try on paper: you write the amount into the bill (1.01 to 1.03), what it is for (1.04), and the three with their bills that do not add up (1.05 to 1.07).
import { art, bk, clamp, form, H, halo, lin, mix, orb, osc, P, plate, q4, rgba, ring, s2, sh, type, W, widthOf, xo, spring } from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { aiFigure, ballpoint, booth, car, chances, CLIP, clipboard, clipPoint, dusk, figureOf, MACHINES, placed, stamp, TONE, WHO, writingHand } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const INK = '#2a2146';

// ── 1.01 to 1.03 · you write ──
const LEANED = 0.82; // the size of the desk after you have leaned back
const PAD = { x: 975, y: 822, w: 1560, rot: -0.045 };
const LAMP = { x: 214, y: 78, rx: 236, ry: 74 };
export const DESK_LAMP = { x: LAMP.x * 1.02 - 960 * 0.02, y: LAMP.y * 1.02 - 420 * 0.02 }; // on the screen, while 1.01 begins
/** A bell lamp with its light, seen from below. The one of the studio (H.27) goes along to the desk (1.01). */
export const workLamp = (ctx, x, y, t) => placed(ctx, x, y, 1, 0, (c) => {
  const { rx, ry } = LAMP;
  halo(c, 0, 0, 560, P.g1, 0.6 + osc(t, 0.03));
  form(c, (q) => { q.moveTo(-rx - 12, 0); q.lineTo(-90, -408); q.lineTo(90, -408); q.lineTo(rx + 12, 0); q.closePath(); }, TONE.brass[2], sh(300, 0, 60, 0, TONE.brass[0], 0.9));
  form(c, (q) => q.ellipse(0, 0, rx + 14, ry + 10, 0, 0, 7), TONE.brass[0], sh(-200, 0, 0, 0, TONE.brass[1], 0.9));
  form(c, (q) => q.ellipse(0, 0, rx, ry, 0, 0, 7), '#ffe6a4', orb(0, 0, 210, '#fffdf0', 1));
});
/** What the ways into 1.01 and 1.04 carry themselves */
export const alongWith = { lamp: false, line: false };
/** H.27 → 1.01: the camera goes down from the studio to your desk, and the lamp comes along */
export const lampAlong = (from) => (ctx, u, before, after, t) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const share = q4(u);
  alongWith.lamp = true;
  for (const [draw, x] of [[before, -Math.round(W * share)], [after, W - Math.round(W * share)]]) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.max(0, x), 0, W - Math.abs(x), H);
    ctx.clip();
    ctx.translate(x, 0);
    draw(ctx);
    ctx.restore();
  }
  // the dark between the two rooms
  const seam = W * (1 - share);
  const deep = lin(0, 0.25, u) * (1 - lin(0.75, 1, u));
  const dark = ctx.createLinearGradient(seam - 420, 0, seam + 420, 0);
  for (const [at, a] of [[0, 0], [0.25, 0.55], [0.5, 1], [0.75, 0.55], [1, 0]]) dark.addColorStop(at, rgba('#11123f', a * deep));
  ctx.fillStyle = dark;
  ctx.fillRect(seam - 420, 0, 840, H);
  alongWith.lamp = false;
  placed(ctx, mix(from.x, DESK_LAMP.x, share), mix(from.y, DESK_LAMP.y, share), 1 + Math.round(20 * share) / 1000, 0, (c) => workLamp(c, 0, 0, t));
  return undefined;
};
const deskArt = () => art('129 desk by night', 2400, 1350, (c) => {
  c.drawImage(plate(2400, 1350, (x, y) => 0.1 + 0.72 * Math.exp(-((Math.hypot(x - 760, (y - 420) * 1.2) / 900) ** 1.6)), [[0, '#0b0f38'], [0.35, '#1c246c'], [0.7, '#5a3f7c'], [1, '#c08a62']], { grain: 0.28, seed: 141 }), 0, 0);
  c.strokeStyle = rgba('#0b0f38', 0.45);
  c.lineWidth = 6;
  for (const y of [200, 560, 920, 1240]) { c.beginPath(); c.moveTo(0, y); c.lineTo(2400, y - 14); c.stroke(); }
}, 1);
/** What you write, line by line: [text, size, first word, last word] */
const TERMS = [['$2,500 A MONTH', 76, 'Twenty-five', 'month', 0], ['EVERY ADULT', 62, 'every', 'adult', 1.12], ['STARTING 2030', 62, 'starting', 'thirty', 2.14], ['+ KIDS', 62, 'something', 'kids', 3.16]];
export function writeShot(ctx, t, s) {
  const back = s2(lin(s.w("That didn't") - 0.1, s.b - 0.5, t));
  const nearer = 0.075 * lin(s.a + 0.85, s.w("That didn't"), t);
  const zoom = mix(1.02 + nearer, LEANED, back); // while you write we come closer
  ctx.save();
  ctx.translate(960, 420 - 470 * nearer * (1 - back)); // the line you write stays clear of the subtitles
  ctx.scale(zoom, zoom);
  ctx.translate(-960, -420 + 70 * back);
  ctx.drawImage(deskArt(), -240, -170);
  halo(ctx, 620, 330, 1100, P.amber, 0.22, { flat: 0.8 });
  const wide = 816;
  const lines = TERMS.map(([text, size, from, to, at], i) => {
    const after = TERMS[i + 1] ? s.w(TERMS[i + 1][2]) - 0.46 : Infinity; // time to move the hand to the next line
    const [a, b] = [s.w(from) - 0.08, Math.min(after, s.we(to) + 0.06)];
    const width = widthOf(ctx, text, { size, font: 'italic', weight: 600 });
    const share = lin(a, b, t);
    return { row: { col: 'all', at, text, size, hand: true, a: (share * (width + 16)) / (wide + 24) }, a, b, at, width, share };
  });
  clipboard(ctx, PAD.x, PAD.y, PAD.w, { rot: PAD.rot, rows: lines.map(({ row }) => row).slice(alongWith.line ? 1 : 0), pen: false, t, den: 1.5 });
  dusk(ctx, 520, 300, 1600, 0.94);
  // where the pen is right now
  const point = ({ at, width }, share) => clipPoint(PAD, CLIP.cols[0] - 8 + share * (width + 10), CLIP.first + at * CLIP.step - 14);
  const current = lines.findLastIndex(({ a }) => t >= a);
  let [x, y] = point(lines[Math.max(0, current)], current < 0 ? 0 : lines[current].share);
  let lift = current < 0 ? 0.9 + 0.25 * Math.sin(t * 2.2) : 0;
  const next = lines[current + 1];
  if (current >= 0 && next && t > lines[current].b) {
    const hop = q4(lin(Math.max(lines[current].b, next.a - 0.5), next.a, t));
    const [nx, ny] = point(next, 0);
    [x, y] = [mix(x, nx, hop), mix(y, ny, hop)];
    lift = Math.sin(Math.PI * hop) + 0.12;
  }
  // it comes in, and at the end it lays the pen down
  const enter = q4(lin(s.a + 0.05, s.a + 0.95, t));
  const done = lines[3].b;
  const lay = s2(lin(done + 0.05, done + 0.55, t));
  const leave = q4(lin(done + 0.55, done + 1.35, t));
  const [px, py] = clipPoint(PAD, 560, CLIP.first + 3.5 * CLIP.step);
  [x, y] = [mix(x, px, lay), mix(y, py, lay)];
  lift = Math.max(lift, Math.sin(Math.PI * lay));
  if (leave > 0) ballpoint(ctx, x, y, 0.98 * 620, -0.62);
  writingHand(ctx, mix(2400, x, enter) + 1300 * leave, mix(1500, y, enter) + 900 * leave, 620, { t, lift: lift * 0.6, moving: current >= 0 && lines[current].share < 1 ? 1 : 0, pen: leave <= 0 });
  if (!alongWith.lamp) workLamp(ctx, LAMP.x, LAMP.y, t); // hangs into the picture
  ctx.restore();
}

// ── 1.04 · three drawers ──
const PANEL = [300, 84, 1320, 206];
const PANEL_TEXT = 170;
/** The line with the amount on a strip of paper, x, y = its middle. a = how much of the paper shows, the writing is always there */
const amountStrip = (ctx, x, y, size, rot, a = 1) => placed(ctx, x, y, size, rot, (c) => {
  const [, , w, h] = PANEL;
  if (a > 0) {
    c.save();
    c.globalAlpha *= a;
    form(c, rect(8 - w / 2, 12 - h / 2, w, h), rgba('#0b0f38', 0.5));
    stamp(c, 'amount strip', w, h, (q) => form(q, rect(0, 0, w, h), TONE.paper[0], sh(-60, 0, 520, 140, TONE.paper[1], 0.95), sh(w + 60, h, 860, 80, TONE.paper[2], 0.7)), -w / 2, -h / 2, 1, 1);
    c.restore();
  }
  type(c, TERMS[0][0], 0, STRIP_BASE, { size: PANEL_TEXT, font: 'italic', align: 'center', color: TONE.pen });
});
const STRIP_BASE = 52;
/** 1.03 → 1.04: the camera goes down over the edge of the desk to its drawers, and the line you wrote comes along on its strip of paper */
export function lineGoesDown(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const share = q4(u);
  alongWith.line = true;
  for (const [draw, y] of [[before, -H * share], [after, H * (1 - share)]]) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, Math.max(0, y), W, H - Math.abs(y));
    ctx.clip();
    ctx.translate(0, y);
    draw(ctx);
    ctx.restore();
  }
  alongWith.line = false;
  // where the line stands on the bill once the camera has leaned back
  const small = (TERMS[0][1] * PAD.w * LEANED) / CLIP.w / PANEL_TEXT;
  const [lx, ly] = clipPoint(PAD, CLIP.cols[0], CLIP.first + 4).map((v, axis) => [960, 420][axis] + (v - 960 * (1 - axis) - 350 * axis) * LEANED);
  const [mx, my] = [(widthOf(ctx, TERMS[0][0], { size: PANEL_TEXT, font: 'italic', weight: 600 }) / 2) * small, -STRIP_BASE * small];
  const [cos, sin] = [Math.cos(PAD.rot), Math.sin(PAD.rot)];
  const from = [lx + mx * cos - my * sin, ly + mx * sin + my * cos];
  const way = q4(lin(0.08, 1, u));
  amountStrip(ctx, mix(from[0], 960, way), mix(from[1], PANEL[1] + PANEL[3] / 2, way), mix(small, 1, way), PAD.rot * (1 - way), s2(lin(0, 0.22, u)));
  return undefined;
}
const DRAWER = { w: 500, h: 300, y: 372, xs: [390, 960, 1530] };
const kitchenArt = () => art('129 kitchen front', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.16 + 0.62 * Math.exp(-((Math.hypot((x - 900) * 0.7, y - 250) / 520) ** 1.6)), [[0, '#0b0f38'], [0.4, '#2a2a78'], [0.75, '#6a4a80'], [1, '#b98062']], { grain: 0.26, seed: 151 }), 0, 0);
  form(c, rect(0, 0, W, 44), '#a4705e', sh(0, 50, 0, 10, '#4a3568', 0.8), sh(960, -10, 960, 30, '#ffd9a0', 0.6));
  for (const x of DRAWER.xs) { // the black openings
    form(c, rect(x - DRAWER.w / 2 - 9, DRAWER.y - 9, DRAWER.w + 18, DRAWER.h + 18), '#141546');
    form(c, rect(x - DRAWER.w / 2 - 9, 742, DRAWER.w + 18, 420), '#3a3280', sh(x - 240, 740, x - 60, 860, '#8a5f80', 0.6), sh(0, H + 40, 0, 860, '#0b0f38', 0.8));
  }
}, 1);
const frontArt = (label) => (c) => {
  form(c, (q) => q.roundRect(0, 0, DRAWER.w, DRAWER.h, 14), '#7a5488', sh(-20, -20, 200, 170, '#ffc98a', 0.75), sh(DRAWER.w + 30, DRAWER.h + 30, 260, 150, '#2a2468', 0.85));
  c.strokeStyle = rgba('#2a2468', 0.7);
  c.lineWidth = 5;
  c.strokeRect(24, 24, DRAWER.w - 48, DRAWER.h - 48);
  form(c, (q) => q.roundRect(46, 128, DRAWER.w - 92, 118, 10), TONE.paper[0], sh(60, 120, 260, 220, TONE.paper[1], 0.9), sh(440, 260, 330, 190, TONE.paper[2], 0.6));
  type(c, label, DRAWER.w / 2, 219, { size: 90, align: 'center', color: INK });
  form(c, (q) => q.roundRect(DRAWER.w / 2 - 130, 62, 260, 26, 13), TONE.brass[0], sh(0, 56, 0, 78, TONE.brass[1], 0.95), sh(0, 94, 0, 74, TONE.brass[2], 0.9));
};
const THINGS = {
  rent: (c) => { // your building, and its key
    form(c, [[-150, 0], [-150, -190], [-64, -262], [22, -190], [22, 0]], '#6a5ab0', sh(-170, -120, -30, -80, '#ffd9a0', 0.8), sh(40, 0, -30, -40, '#2a2468', 0.7));
    form(c, [[-172, -178], [-64, -276], [44, -178], [34, -166], [-64, -250], [-162, -166]], '#b06a5c', sh(-170, -200, -40, -190, '#ffd9a0', 0.7));
    for (const [x, y] of [[-122, -160], [-44, -160], [-122, -92]]) form(c, rect(x, y, 40, 48), '#ffd27a', orb(x + 20, y + 24, 30, '#fff3c8', 0.9));
    form(c, rect(-44, -88, 44, 88), '#2a2468');
    c.save();
    c.translate(112, -64);
    c.rotate(0.35);
    c.strokeStyle = TONE.brass[0];
    c.lineWidth = 17;
    c.beginPath();
    c.arc(0, -70, 32, 0, 7);
    c.stroke();
    form(c, rect(-9, -40, 18, 124), TONE.brass[0], sh(-12, 0, 4, 0, TONE.brass[1], 0.95));
    form(c, rect(6, 50, 32, 13), TONE.brass[0]);
    form(c, rect(6, 72, 24, 13), TONE.brass[0]);
    c.restore();
  },
  groceries: (c) => {
    form(c, [[-88, -250], [-34, -276], [-20, -120], [-78, -110]], '#e2b27c', sh(-100, -240, -40, -190, '#ffe3b0', 0.9), sh(-20, -120, -60, -160, '#8a5a3c', 0.7)); // bread
    for (const y of [-240, -210]) form(c, [[-78, y], [-36, y - 14], [-34, y - 6], [-76, y + 8]], rgba('#8a5a3c', 0.6));
    form(c, [[34, -236], [96, -236], [96, -110], [34, -110]], '#e6ecff', sh(20, -200, 70, -190, '#ffffff', 0.9), sh(110, 0, 74, 0, '#7f88b8', 0.7)); // milk
    form(c, [[34, -236], [50, -268], [80, -268], [96, -236]], '#8fa6e2');
    for (const [x, y, r] of [[2, -188, 40], [120, -160, 34]]) form(c, (q) => q.arc(x, y, r, 0, 7), '#7f9a4c', orb(x - 10, y - 12, r, '#e2e08a', 0.9));
    form(c, [[-120, -160], [150, -160], [136, 0], [-106, 0]], '#c08a5c', sh(-130, -80, 10, -60, '#ffd9a0', 0.85), sh(160, 0, 70, -40, '#5a3a4c', 0.75));
    form(c, [[-120, -160], [-96, -176], [-70, -160], [-42, -178], [-10, -160], [22, -176], [52, -160], [84, -178], [112, -160], [134, -172], [150, -160], [148, -146], [-118, -146]], '#d9a878');
  },
};
const LABELS = ['RENT', 'GROCERIES', 'A CAR'];
export function drawersShot(ctx, t, s) {
  const visit = s2(lin(s.w('a car') + 0.1, s.w('starts') - 0.1, t)) * (1 - s2(lin(s.b - 0.95, s.b - 0.3, t))); // we lean towards the car, will it?
  ctx.save();
  ctx.translate(1500, 330);
  ctx.scale(1 + 0.1 * visit, 1 + 0.1 * visit);
  ctx.translate(-1500, -330);
  ctx.drawImage(kitchenArt(), 0, 0);
  if (!alongWith.line) amountStrip(ctx, 960, PANEL[1] + PANEL[3] / 2, 1, 0);
  const opens = [s.w('rent'), s.w('groceries'), s.w('a car')];
  const starts = s.w('starts');
  const shut = s.b - 0.62;
  opens.forEach((when, i) => {
    const x = DRAWER.xs[i];
    const open = Math.min(bk(lin(when - 0.24, when + 0.26, t), 1.2), 1 - q4(lin(shut, shut + 0.42, t)));
    const slide = 250 * open;
    const size = 1 + 0.09 * open;
    if (open > 0.01) {
      // the box of the drawer from above, warm light in it
      const [top, bottom] = [DRAWER.y + 6, DRAWER.y + slide + 30];
      form(ctx, [[x - DRAWER.w / 2 + 4, top], [x + DRAWER.w / 2 - 4, top], [x + (DRAWER.w / 2) * size - 8, bottom], [x - (DRAWER.w / 2) * size + 8, bottom]], '#5a3a5c', sh(0, top - 10, 0, bottom, '#1a1850', 0.7), orb(x, bottom, 260, '#e2a263', 0.8));
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - 290, DRAWER.y - 90, i === 2 ? 900 : 580, slide + (i === 2 ? 420 : 128)); // the light of the car falls on the wall beside it
      ctx.clip();
      const y = DRAWER.y + slide + 66 + 260 * (1 - open);
      halo(ctx, x, y - 130, 300, P.amber, 0.4 * open);
      if (i < 2) {
        const hop = ring(t - when - 0.24, 2.6, 4.2); // it is thrown forward with the drawer and rocks
        placed(ctx, x, y - 12 * Math.abs(hop), 1, 0.05 * hop, (c) => stamp(c, `drawer ${i}`, 480, 360, (q) => { q.translate(240, 330); THINGS[i ? 'groceries' : 'rent'](q); }, -240, -330, 1, 1.5));
        if (i === 0) [[-102, -136], [-24, -136], [-102, -68]].forEach(([dx, dy], n) => halo(ctx, x + dx, y + dy, 70, P.g1, 0.75 * lin(0, 0.12, t - when - 0.4 - 0.16 * n))); // one light after the other goes on at home
      }
      else {
        const cough = t < starts ? 5 * Math.max(0, Math.sin((t - when) * 9)) * Math.sin(t * 60) : 1.6 * Math.sin(t * 46);
        const runs = s2(lin(starts - 0.05, starts + 0.12, t));
        for (let n = 0; n < 4; n++) { // the smoke of a bad start
          const age = (t - when - 0.12 - n * 0.23) / 0.8;
          if (age > 0 && age < 1) form(ctx, (q) => q.arc(x - 178 - 56 * age, y - 58 - 70 * age, 14 + 30 * age, 0, 7), rgba('#c9c3e2', 0.55 * (1 - age)));
        }
        if (runs > 0) halo(ctx, x + 205, y - 62, 230 * runs * open, P.g0, 0.9);
        const eager = 34 * q4(lin(starts, starts + 0.5, t)); // it runs, and wants to be off
        placed(ctx, x - 22 + eager, y - 16 + cough, 1, -0.045 * Math.sin(Math.PI * lin(starts - 0.02, starts + 0.4, t)), (c) => car(c, 0, 0, 1.62, { lights: runs > 0.4 }));
      }
      ctx.restore();
    }
    placed(ctx, x, DRAWER.y + slide, size, 0, (c) => {
      if (open > 0.01) form(c, rect(-DRAWER.w / 2 + 14, 20, DRAWER.w, DRAWER.h), rgba('#0b0f38', 0.5));
      stamp(c, `drawer front ${i}`, DRAWER.w, DRAWER.h, frontArt(LABELS[i]), -DRAWER.w / 2, 0, 1, 1.5);
    });
  });
  ctx.restore();
}
/** 1.04 → 1.05: the fronts of the three drawers drop like shutters, in each opening sits one of the three, and the openings grow together to one room. */
export function frontsToBooths(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const grow = q4(lin(0.18, 1, u));
  const drops = [0, 1, 2].map((i) => q4(lin(0.02 + 0.05 * i, 0.36 + 0.05 * i, u))); // share of the opening that is free
  const lower = 235 * (1 - grow) ** 1.3;
  const outer = [[-10, 690], [690, 1290], [1290, W + 10]];
  const holes = DRAWER.xs.map((x, i) => {
    const [x0, x1] = [mix(x - DRAWER.w / 2, outer[i][0], grow), mix(x + DRAWER.w / 2, outer[i][1], grow)];
    const [y0, y1] = [Math.max(lower - 1, mix(DRAWER.y, -10, grow)), mix(DRAWER.y + DRAWER.h, H + 10, grow)];
    return [x0 - grow, y0, x1 - x0 + 2 * grow, y1 - y0];
  });
  ctx.save();
  ctx.beginPath();
  holes.forEach(([x, y, w, h], i) => ctx.rect(x, y, w, h * drops[i]));
  ctx.clip();
  ctx.translate(0, lower);
  after(ctx);
  ctx.restore();
  holes.forEach(([x, y, w, h], i) => {
    if (drops[i] <= 0 || drops[i] >= 1) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    stamp(ctx, `drawer front ${i}`, DRAWER.w, DRAWER.h, frontArt(LABELS[i]), x, y + h * drops[i], 1, 1.5);
    form(ctx, rect(x, y, w, h * drops[i]), null, sh(0, y + h * drops[i] + 4, 0, y + h * drops[i] - 70, '#050822', 0.6));
    ctx.restore();
  });
  return undefined;
}

// ── 1.05 to 1.07 · the three hold out their bills, and they do not add up ──
// The table runs away from us to the right. Everything is measured as if it stood straight in front of us, then every place takes its own size.
const EDGE = 596; // the front edge of the table, BACK = the one on their side
const BACK = 476;
const LEVEL = 250; // the height of our eyes: all lines of the room run together there
const SEATS = [372, 1010, 1538]; // where the three sit on the screen
const near = (x) => 1.1 - 0.000257 * (x - SEATS[0]); // the size at this place of the picture
const SLOPE = -0.000257 * (EDGE - LEVEL); // of the edge of the table
const down = (x, y) => LEVEL + (y - LEVEL) * near(x);
/** Draws a thing at place x of the table, in the measures above. along: true = it lies on the edge and follows its slope */
const at = (ctx, x, along, draw) => {
  const k = near(x);
  ctx.save();
  ctx.transform(k, along ? k * SLOPE : 0, 0, k, x, down(x, EDGE));
  ctx.translate(0, -EDGE);
  draw(ctx);
  ctx.restore();
};
const ROOM = { booth: 676, high: 640, feet: 702, h: 590 }; // the booths in the gym, and who stands in front of them
const STRIP = { w: 206, gap: 12 };
const FULL = [196, 226, 262]; // how far GOES OUT hangs over the edge
const SHORT = [76, 80, 98];
const roomArt = () => art('129 bill room', W, H, (c) => {
  const wall = (x) => down(x, 640);
  c.drawImage(plate(W, H, (x, y) => (y < wall(x) ? 0.12 + 0.24 * Math.exp(-((Math.hypot((x - 960) * 0.45, y - 420) / 330) ** 2)) : 0.14 + 0.56 * Math.exp(-((Math.hypot((x - 860) * 0.45, (y - 860) * 1.4) / 330) ** 2))), [[0, '#070a28'], [0.25, '#111a58'], [0.6, '#1f4c86'], [1, '#3a9ab8']], { grain: 0.28, seed: 161 }), 0, 0);
  const band = (y, thick, colour) => form(c, [[-10, down(-10, y)], [W + 10, down(W + 10, y)], [W + 10, down(W + 10, y + thick)], [-10, down(-10, y + thick)]], colour);
  band(632, 8, '#0b1140');
  // the lines of the court, and the shadow of the table on them
  c.save();
  c.globalAlpha *= 0.5;
  band(722, 7, '#8fb6dc');
  c.strokeStyle = '#8fb6dc';
  c.lineWidth = 9;
  c.beginPath();
  c.ellipse(860, 1210, 860, 280, -0.07, 3.3, 6.13);
  c.stroke();
  c.restore();
  form(c, [[-20, down(-20, 756)], [1760, down(1760, 756)], [1900, down(1900, 880)], [-20, down(-20, 880)]], null, sh(0, 720, 0, 860, '#050822', 0.7), sh(0, 1000, 0, 880, '#050822', 0.45));
}, 1);
const END = 1786; // the far end of the table
/** The long table with its trestles, open underneath: there we see their legs and the floor of the gym */
const tableArt = () => art('129 bill table', W, H, (c) => {
  const [wood, lit, dark] = ['#7a4a34', '#e2a263', '#331d2d'];
  for (const x of [60, 691, 1290, 1716]) at(c, x, false, (q) => {
    form(q, rect(-13, EDGE + 40, 26, 30), dark);
    for (const side of [-1, 1]) form(q, [[side * 6, EDGE + 40], [side * 34, EDGE + 40], [side * 104, 1006], [side * 72, 1006]], '#5a3536', sh(side * 20 - 40, 700, side * 60, 720, '#b97a52', 0.75), sh(0, 1040, 0, 780, '#1b1440', 0.8));
    form(q, rect(-62, 838, 124, 20), '#5a3536', sh(0, 832, 0, 850, '#b97a52', 0.7));
  });
  const line = (x, y) => [x, down(x, y)];
  form(c, [line(-60, BACK), line(END - 70, BACK), line(END, EDGE), line(-60, EDGE)], wood, sh(960, down(960, BACK) - 10, 960, down(960, BACK) + 60, '#2c6b8c', 0.7), sh(500, down(500, EDGE) + 30, 480, down(500, BACK) + 60, lit, 0.85));
  c.strokeStyle = rgba(dark, 0.4);
  c.lineWidth = 3;
  for (const y of [510, 552]) { c.beginPath(); c.moveTo(...line(-10, y)); c.lineTo(...line(END - 70 + ((y - BACK) / (EDGE - BACK)) * 70, y)); c.stroke(); }
  form(c, [line(-60, EDGE), line(END, EDGE), line(END, EDGE + 42), line(-60, EDGE + 42)], '#a86a42', sh(700, down(700, EDGE) - 6, 702, down(700, EDGE) + 20, '#ffd9a0', 0.9), sh(700, down(700, EDGE) + 50, 698, down(700, EDGE) + 24, dark, 0.8), sh(END + 60, 0, 1200, 0, dark, 0.5));
}, 1);
const stripArt = (seed) => (c) => {
  form(c, rect(0, 0, STRIP.w, 700), TONE.paper[0], sh(-14, 0, 80, 0, TONE.paper[1], 0.9), sh(STRIP.w + 14, 0, STRIP.w - 60, 0, TONE.paper[2], 0.65));
  const random = chances(seed, 24);
  c.fillStyle = rgba(INK, 0.5);
  for (let i = 0; i < 24; i++) {
    c.fillRect(20, 20 + i * 29, 34 + 58 * random[i], 9);
    c.fillRect(STRIP.w - 66 + 20 * random[23 - i], 20 + i * 29, 46 - 20 * random[23 - i], 9);
  }
};
const chip = (c) => {
  form(c, (q) => q.arc(8, 10, 92, 0, 7), rgba('#050822', 0.5));
  form(c, (q) => q.arc(0, 0, 92, 0, 7), '#2f5a4c', sh(-90, -90, 20, 20, '#9ad0a8', 0.7), sh(96, 100, 20, 20, '#10282c', 0.85));
  for (let i = 0; i < 8; i++) form(c, (q) => { const a = i * 0.785; q.arc(0, 0, 92, a - 0.16, a + 0.16); q.arc(0, 0, 70, a + 0.16, a - 0.16, true); q.closePath(); }, '#f3e6c6');
  form(c, (q) => q.arc(0, 0, 64, 0, 7), '#f3e6c6', sh(-60, -60, 20, 20, '#ffffff', 0.7), sh(70, 70, 10, 10, '#c2a684', 0.7));
  type(c, 'BOOM', 0, 17, { size: 52, align: 'center', color: '#1d3a34' });
};
/** One strip: from their hands over the table and over its edge. hang = px below the edge */
function strip(ctx, i, side, x, hang, head, a) {
  if (hang <= -150) return;
  const over = Math.max(0, hang);
  const onTable = Math.min(1, (hang + 170) / 170);
  const [y0, y1] = [BACK + 10, mix(BACK + 10, EDGE, onTable)];
  const left = x - STRIP.w / 2;
  const picture = art(`129 bill strip ${i} ${side} 1.5`, STRIP.w, 700, stripArt(i * 2 + side + 1), 1.5);
  const k = picture.width / STRIP.w;
  // flat on the table it is foreshortened, over the edge it hangs straight
  const low = 640;
  const cut = low - over;
  ctx.drawImage(picture, 0, (cut - 300 * onTable) * k, picture.width, 300 * onTable * k, left, y0, STRIP.w, y1 - y0);
  form(ctx, rect(left, y0, STRIP.w, y1 - y0), null, sh(0, y0 - 6, 0, y0 + 60, '#3a6a8c', 0.5));
  if (over > 0) {
    form(ctx, rect(left + 14, EDGE + 42, STRIP.w, Math.max(0, over - 30)), rgba('#050822', 0.5));
    ctx.drawImage(picture, 0, cut * k, picture.width, over * k, left, EDGE, STRIP.w, over);
    form(ctx, rect(left, EDGE, STRIP.w, Math.min(40, over)), null, sh(0, EDGE - 4, 0, EDGE + 26, '#fffaf0', 0.8));
    const y = EDGE + over;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, EDGE, STRIP.w, over); // the head of the column comes over the edge with its paper
    ctx.clip();
    form(ctx, rect(left, y - 66, STRIP.w, 66), side ? '#d9a93e' : '#8f86c4', sh(left - 10, 0, left + 110, 0, side ? P.g0 : '#d9d3f4', 0.7));
    type(ctx, head, x, y - 21, { size: 33, font: 'sans', weight: 700, sp: 1.5, align: 'center', color: INK, a });
    ctx.restore();
  }
}
/** How the three behave: they slap their bills down, then each blames the other two, one of them bets on a boom, and it does not help. Options of aiFigure */
function quarrel(i, t, s, boom) {
  const [answer, couldnt, sums, not, bet] = [s.w('had') + 0.17 * i, s.w("couldn't"), s.w('add up'), s.w('Not without'), s.w('betting')];
  const span = (from, to, soft = 0.16) => s2(lin(from - soft, from, t)) * (1 - s2(lin(to, to + soft, t)));
  const slaps = 1 - s2(lin(answer - 0.12, answer + 0.1, t)); // the roll of paper is up in the hand, then it comes down
  const listens = s2(lin(not - 0.15, not + 0.2, t));
  const gone = s2(lin(boom + 0.1, boom + 0.5, t));
  const bounce = 0.5 + 0.5 * Math.sin(t * 13 + i);
  // [points up, turned to the right side of the picture, shakes the head, talks]
  const acts = [
    [span(couldnt - 0.1, sums - 0.1) * (0.5 + 0.12 * bounce), 0.75, span(sums, not) * 0.8, span(couldnt - 0.1, sums - 0.1)],
    [Math.max(span(sums - 0.12, not - 0.1) * (0.42 + 0.14 * bounce), 0.95 * span(bet - 0.42, bet - 0.14, 0.2)), mix(-0.75, 0.75, s2(lin(sums - 0.36, sums - 0.06, t))), span(couldnt, sums - 0.2), span(sums - 0.12, not)],
    [span(couldnt + 0.35, not - 0.05) * (0.62 + 0.3 * bounce), -0.75, span(couldnt + 0.35, not) * 0.6, span(couldnt + 0.35, sums + 0.3)],
  ][i];
  const [points, towards, no, talk] = acts;
  const row = s2(lin(couldnt - 0.35, couldnt, t)) * (1 - listens);
  const watches = [0.8, 0, -0.8][i] * listens * (1 - 0.6 * gone);
  const turn = clamp(towards * row + watches + 0.5 * no * Math.sin(t * 15), -0.9, 0.9);
  const flip = i === 2;
  return {
    arms: 'hold', flip, raise: Math.max(0.6 * slaps, points), turn: flip ? -turn : turn, talk: 0.9 * talk, glow: 0.5, l: 0.7, r: 0.7,
    nod: 0.3 * slaps - 0.55 * listens - 0.3 * gone + 0.35 * talk, tilt: 0.09 * towards * row + (i - 1) * 0.12 * gone, lean: (flip ? -1 : 1) * (34 * towards * row * (0.6 + 0.4 * talk) + 12 * Math.sin(t * 7 + 2 * i) * row),
    thing: slaps > 0.02 ? (c) => { c.scale(1, slaps); form(c, (q) => q.roundRect(-34, -170, 68, 230, 30), TONE.paper[0], sh(-40, 0, 6, 0, TONE.paper[1], 0.95), sh(44, 0, 4, 0, TONE.paper[2], 0.8)); } : null,
  };
}
export function billsShot(ctx, t, s) {
  const answer = s.w('had');
  const bet = s.w('betting');
  const closer = s2(lin(s.w('Not without') - 0.2, bet + 0.1, t));
  const zoom = 1 + 0.035 * closer; // just so much that the names above and the ends of the bills stay in the picture
  ctx.save();
  ctx.translate(960, 60);
  ctx.scale(zoom, zoom);
  ctx.translate(-960, -60);
  ctx.drawImage(roomArt(), 0, 0);
  const boom = s.we('boom') + 0.12;
  for (const i of [2, 1, 0]) at(ctx, SEATS[i], false, (c) => { // from the far end to us
    halo(c, 0, ROOM.booth + 10, 360, P.c2, 0.45 + osc(t, 0.04, i), { flat: 0.2 });
    booth(c, 0, ROOM.booth, ROOM.high, { who: MACHINES[i], open: 1, gate: 1, seep: 0, name: 1, empty: true, t: t + i, den: 1.5 });
  });
  for (const i of [2, 1, 0]) at(ctx, SEATS[i], false, (c) => {
    form(c, (q) => q.ellipse(0, ROOM.feet - 2, 92, 13, 0, 0, 7), rgba('#050822', 0.6));
    aiFigure(c, 0, ROOM.feet, ROOM.h * (i === 2 ? 0.95 : 1), { who: figureOf(MACHINES[i]), t: t + 2 * i, ...quarrel(i, t, s, boom) });
  });
  ctx.drawImage(tableArt(), 0, 0);
  const sums = s.w('add up');
  for (const i of [2, 1, 0]) at(ctx, SEATS[i], true, (c) => billsOf(c, i));
  ctx.restore();
  function billsOf(ctx, i) {
    const x = 0;
    const come = xo(lin(answer - 0.1 + i * 0.17, answer + 1.15 + i * 0.17, t));
    const pull = i === 1 ? spring(t - bet, 1.5, 4.5) * (t < boom ? 1 : 1 - spring(t - boom - 0.12, 2.1, 5)) : 0;
    const long = mix(-160, FULL[i], come) + 5 * ring(t - sums, 2, 3);
    const short = mix(-160, SHORT[i], come) + (FULL[1] - SHORT[1]) * pull;
    strip(ctx, i, 0, x - STRIP.w / 2 - STRIP.gap / 2, long, 'GOES OUT', lin(0.55, 0.8, come));
    strip(ctx, i, 1, x + STRIP.w / 2 + STRIP.gap / 2, short, 'COMES IN', lin(0.55, 0.8, come));
    // what is missing: the outline of the paper that is not there
    const missing = s2(lin(sums - 0.1 + i * 0.1, sums + 0.3 + i * 0.1, t));
    if (missing > 0 && long - short > 24) {
      ctx.save();
      ctx.globalAlpha *= missing;
      ctx.strokeStyle = P.g1;
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 12]);
      const left = x + STRIP.gap / 2 + 3;
      ctx.beginPath();
      ctx.moveTo(left, EDGE + short + 10);
      ctx.lineTo(left, EDGE + mix(short, long, missing));
      ctx.lineTo(left + STRIP.w - 6, EDGE + mix(short, long, missing));
      ctx.lineTo(left + STRIP.w - 6, EDGE + short + 10);
      ctx.stroke();
      ctx.restore();
    }
    if (i !== 1) return;
    // the chip that has to pull it level, and your hand that takes it away
    const drop = lin(bet - 0.3, bet, t) ** 2;
    if (drop <= 0) return;
    const taken = q4(lin(boom, boom + 0.75, t));
    const [cx, cy] = [x + STRIP.w / 2 + 6 + 560 * taken, mix(330, EDGE + (t < boom ? short : FULL[1]) - 8, drop) + 640 * taken];
    const size = 0.98;
    const reach = q4(lin(boom - 0.62, boom - 0.02, t));
    const how = { look: WHO.you.look, pose: mixPose(POSE.reach, POSE.mug, reach), yaw: 40, pitch: 10, roll: -62, l: 0.7, r: 0.2, top: 0.9, shade: 0.8 };
    const own = handAt(0, 0, 430, how);
    const grip = [(own.thumb[0] + own.middle[0]) / 2, (own.thumb[1] + own.middle[1]) / 2];
    const [hx, hy] = [cx - grip[0] + 700 * (1 - reach), cy - grip[1] + 420 * (1 - reach)];
    const arm = { ...how, elbow: [hx + 1100, hy + 700] };
    if (reach > 0) hand(ctx, hx, hy, 430, { ...arm, only: 'behind' });
    placed(ctx, cx, cy, size, 0.1 * ring(t - bet, 1.4, 3), chip);
    if (reach > 0) hand(ctx, hx, hy, 430, { ...arm, only: 'before' });
  }
}
