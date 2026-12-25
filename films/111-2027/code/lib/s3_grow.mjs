// 3.42 to 3.44 · You lean on the cover and laugh. Then ten years fall on the smallest store, one after the other, and it goes through the glass.
import {
  art, bk, clamp, form, halo, limb, lin, mix, mixHex, P, personF, plate, prng, rgba, s2, scaled, sh, withUnit,
} from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { yearColour } from './ring.mjs';
import { calls, KNOCK, ringSize, callsPlan } from './s3_calls.mjs';
import { beam, COVER, cover, lab, PANES, ROW, SMALLEST, storeHigh, storeX, tableTop, tinyStore, winter } from './s3_lab.mjs';
import { clipped, type } from './s3_teile.mjs';
import { giftTag, snow, wreath } from './winter.mjs';

const YEARS = 10;
const FLOOR = 29; // height of one floor, in px of the lab when the store still has its first size
const GROWS = 3.7; // so many times as big it is in the end
const STORE = { x: storeX(SMALLEST), y: ROW.y, h: storeHigh(SMALLEST) };
/** Where the camera is: the point (x, y) of the lab lies at (sx, sy) of the screen, z = size */
const FIRST = { x: 1000, y: 497, sx: 960, sy: 540, z: 1.22 };
const FINAL = { x: STORE.x, y: -762, sx: 700, sy: 214, z: 0.485 };

/** When what happens in 3.42 to 3.44 */
export function growPlan(s) {
  const a = s.r('3.42');
  const b = s.r('3.43');
  const c = s.r('3.44');
  return { a, laugh: s.T.G('laugh', 0, a), b, ten: s.T.G('ten', 0, b), c, next: s.T.G('next', 0, c), end: s.r('3.45') };
}
/** Year i lands on the roof */
const lands = (i, plan) => plan.ten - 0.18 + i * 0.112;
/** How many floors it has, 0 … 10 */
export function floors(t, plan) {
  let sum = 0;
  for (let i = 0; i < YEARS; i++) sum += clamp(bk(lin(lands(i, plan), lands(i, plan) + 0.16, t), 1.3), 0, 1.2);
  return sum;
}
/** How big it is compared to its first size */
const sizeAt = (g) => mix(1, GROWS, clamp(g / YEARS) ** 1.25);
/** Height of its roof in px of the lab */
export const roofAt = (g) => (STORE.h + FLOOR * g) * sizeAt(g);
/** The camera of 3.42 to 3.44 */
function camera(t, plan) {
  const u = smooth(plan.ten - 0.12, plan.c + 0.42, t);
  const z = Math.exp(mix(Math.log(FIRST.z), Math.log(FINAL.z), u)) * (1 + 0.03 * lin(plan.c + 0.3, plan.end, t));
  return { x: mix(FIRST.x, FINAL.x, u), y: mix(FIRST.y, FINAL.y, u), sx: mix(FIRST.sx, FINAL.sx, u), sy: mix(FIRST.sy, FINAL.sy, u), z, u };
}

// ── the lab becomes a hall: its windows go up and up ──
const HALL = { x: -900, y: -1250, w: 4300, h: 2500, k: 0.6 };
/** All windows of the hall: the three we know, one to the left, two to the right */
const HIGH = [[-516, 392], ...PANES, [2078, 392], [2490, 392]];
const ARCH = -700; // where their round tops begin
const archOf = (c, x, wide) => { // clockwise from the lower left corner
  c.moveTo(x, 430);
  c.lineTo(x, ARCH);
  c.arc(x + wide / 2, ARCH, wide / 2, Math.PI, 2 * Math.PI);
  c.lineTo(x + wide, 430);
  c.closePath();
};
const hall = () => art('grow hall', HALL.w * HALL.k, HALL.h * HALL.k, (c) => {
  c.scale(HALL.k, HALL.k);
  c.translate(-HALL.x, -HALL.y);
  withUnit(HALL.k, () => {
    // winter behind the glass: the piece from the lab, and the sky that goes on above it
    c.save();
    c.beginPath();
    for (const [x, wide] of HIGH) archOf(c, x, wide);
    c.clip();
    for (const x of [-560, 314, 2040]) c.drawImage(winter(), x, -92);
    for (const [x, wide] of [[-560, 520], [314, 1300], [2040, 900]]) c.drawImage(plate(300, 200, (px, py) => clamp(1 - py / 200), [[0, '#101a58'], [0.3, '#131f66'], [0.7, '#0d1450'], [1, '#0a1040']], { grain: 0.12, step: 5, seed: 343 }), x, -1000, wide, 910);
    for (const [x, wide] of [[-560, 520], [314, 1300], [2040, 900]]) form(c, (q) => q.rect(x, -130, wide, 220), null, sh(0, -92, 0, 60, '#101a58', 1));
    halo(c, 1214, 58, 420, '#9fc4ff', 0.34, { grain: 0.5 });
    c.restore();
    // the wall with the windows cut out
    c.save();
    c.beginPath();
    c.rect(HALL.x, HALL.y, HALL.w, HALL.h);
    for (const [x, wide] of HIGH) archOf(c, x, wide);
    c.clip('evenodd');
    c.drawImage(plate(860, 500, (x, y) => clamp(0.16 + 0.95 * Math.abs(x - 392) / 520 + 0.34 * clamp((y - 320) / 200) + 0.3 * clamp((150 - y) / 200)), [[0, '#3a4db0'], [0.36, '#2a3790'], [0.7, '#1b2468'], [1, '#121845']], { grain: 0.15, step: 5, seed: 344 }), HALL.x, HALL.y, HALL.w, HALL.h);
    c.restore();
    for (const [x, wide] of HIGH) {
      const m = x + wide / 2;
      const arch = (r) => Array.from({ length: 31 }, (_, i) => [m + r * Math.cos(Math.PI * (1 + i / 30)), ARCH + r * Math.sin(Math.PI * (1 + i / 30))]);
      form(c, limb([[x - 11, 440], ...arch(wide / 2 + 11), [x + wide + 11, 440]], [12, 12, 12]), '#4c62c4', sh(x + 60, 0, x - 40, 0, '#a9c8ff', 0.6), sh(0, 460, 0, -200, '#1b2468', 0.4));
      for (const y of [-300, ARCH]) form(c, (q) => q.rect(x, y, wide, 14), '#4c62c4', sh(0, y + 16, 0, y, '#1b2468', 0.7));
      form(c, (q) => q.rect(x - 34, 430, wide + 68, 30), '#6f8be0', sh(0, 462, 0, 434, '#232f82', 0.85));
    }
    // the table goes on to both sides
    form(c, (q) => q.rect(HALL.x, 776, HALL.w, 480), '#2a2f78', sh(0, 1100, 0, 900, '#141a4e', 0.8), sh(1000, 0, HALL.x, 0, '#1b2160', 0.5), sh(1100, 0, 3200, 0, '#1b2160', 0.5));
    form(c, (q) => q.rect(HALL.x, 876, HALL.w, 16), '#8fa4ee', sh(500, 0, -200, 0, '#2a3283', 0.8), sh(1620, 0, 2620, 0, '#2a3283', 0.8));
  });
}, 1);
/** Only the table of the hall, for you, who stand behind it */
const hallTable = (ctx) => clipped(ctx, (c) => c.rect(HALL.x, 776, HALL.w, 480), (c) => c.drawImage(hall(), HALL.x, HALL.y, HALL.w, HALL.h));

// ── the tower ──
/** One floor of it, 98 × 29 px of the lab, painted finely. kind 0..2 */
const floorPicture = (kind) => art(`grow floor ${kind}`, 106, 31, (c) => {
  c.translate(53, 30);
  form(c, (q) => q.rect(-49, -30, 98, 30.5), '#a49ce0', sh(56, 0, -12, 0, '#4d44a4', 0.8), sh(-53, 0, -22, 0, '#f2ecff', 0.9), sh(0, 4, 0, -14, '#6a5fc0', 0.5));
  for (let i = 0; i < 4; i++) {
    const lit = (i * 2 + kind) % 3;
    form(c, (q) => q.rect(-41 + i * 22, -23, 15, 16), lit === 0 ? '#ffd98a' : lit === 1 ? P.c1 : '#8fd4f4', sh(-41 + i * 22, -4, -41 + i * 22, -22, lit === 0 ? '#f0a05a' : '#2f8fc0', 0.7));
    form(c, (q) => { q.rect(-41 + i * 22 + 7, -23, 1, 16); }, rgba('#2a2468', 0.6));
  }
}, 7);
/** A year that lies flat: middle, half width, colour, how much it shines. part 'back' | 'front' | 'all' */
function flatYear(c, x, y, rx, colour, shine, part = 'all') {
  const ry = rx * 0.2;
  const [from, to] = part === 'back' ? [Math.PI, 2 * Math.PI] : part === 'front' ? [0, Math.PI] : [0, 2 * Math.PI];
  const line = (r) => { c.beginPath(); c.ellipse(x, y, r, ry * (r / rx), 0, from, to); };
  if (shine > 0) {
    c.save();
    c.globalAlpha *= 0.4 * shine;
    c.strokeStyle = colour;
    c.lineWidth = rx * 0.26;
    line(rx);
    c.stroke();
    c.restore();
  }
  c.strokeStyle = mixHex(colour, '#0f6f94', part === 'back' ? 0.6 : 0.1);
  c.lineWidth = rx * 0.1;
  line(rx);
  c.stroke();
  c.strokeStyle = rgba('#ffffff', part === 'back' ? 0.25 : 0.85);
  c.lineWidth = rx * 0.028;
  c.save();
  c.translate(0, -rx * 0.03);
  line(rx);
  c.stroke();
  c.restore();
}
/** The store with g floors on it, feet at (0, 0), in px of the lab times its size */
function grown(ctx, t, plan, g) {
  const k = sizeAt(g);
  ctx.save();
  ctx.scale(k, k);
  withUnit(k, () => {
    const base = STORE.h;
    for (let i = 0; i < YEARS; i++) if (t > lands(i, plan)) flatYear(ctx, 0, -base - FLOOR * Math.min(i, g), 60, yearColour(9 - i), 0.5 + Math.exp(-(t - lands(i, plan)) * 5), 'back');
    tinyStore(ctx, SMALLEST, t, { open: 1, light: 1, day: 0.6, density: 5 });
    const whole = Math.floor(g + 1e-6);
    for (let i = 0; i < Math.min(YEARS, Math.ceil(g)); i++) {
      const high = i < whole ? 1 : g - whole;
      ctx.drawImage(floorPicture(i % 3), -53, -base - FLOOR * (i + high) - 1, 106, 31 * high + 0.6);
    }
    const top = -base - FLOOR * g;
    if (g > 0.02) form(ctx, (c) => c.rect(-53, top - 6, 106, 8), '#ece4ff', sh(56, 0, -20, 0, '#6a5fc0', 0.7));
    for (let i = 0; i < YEARS; i++) if (t > lands(i, plan)) flatYear(ctx, 0, -base - FLOOR * Math.min(i, g), 60, yearColour(9 - i), 0.5 + Math.exp(-(t - lands(i, plan)) * 5), 'front');
  });
  ctx.restore();
}
/** The years still on their way: they come from far above */
function falling(ctx, t, plan, g) {
  const k = sizeAt(g);
  for (let i = 0; i < YEARS; i++) {
    const u = lin(lands(i, plan) - 0.5, lands(i, plan), t);
    if (u <= 0 || u >= 1) continue;
    const goal = -roofAt(g);
    flatYear(ctx, 0, goal - 1700 * (1 - u ** 1.5), 60 * k, yearColour(9 - i), 1);
  }
}

// ── you ──
/** 3.42: you lean on the cover from behind and laugh. From the first year on you step back and look up */
function you(ctx, t, plan) {
  const back = smooth(plan.ten + 0.1, plan.c + 0.1, t);
  const laugh = (1 - smooth(plan.ten - 0.1, plan.ten + 0.16, t)) * smooth(plan.a - 0.4, plan.laugh, t);
  const beat = Math.sin((t - plan.laugh) * 2 * Math.PI * 4.3);
  const h = 1000;
  const [x, y] = [mix(1330, 1820, back), mix(1150, 1190, back) + 9 * beat * laugh];
  const step = back > 0 && back < 1 ? 14 * Math.abs(Math.sin(back * 9)) : 0; // two steps backwards
  const look = CAST.you;
  const nod = mix(0.62 + 0.3 * Math.sin((t - plan.laugh) * 5.2) * laugh, 1, smooth(plan.ten - 0.1, plan.ten + 0.2, t));
  const light = { l: 1, r: 0.35 };
  if (back >= 1) return personF(ctx, x, y - step, h, { t, look, nod: 1, turn: -0.62, arms: 'down', ...light });
  personF(ctx, x, y - step, h, { t, look, nod, turn: mix(-0.25, -0.62, back), lean: -26 * (1 - back), arms: 'none', ...light });
  // forearms on the glass, the left hand pats it and stays well below the chin (the chin in the hand means waiting in this film)
  const pat = laugh * Math.max(0, Math.sin((t - plan.laugh) * 2 * Math.PI * 2.15)) ** 1.5;
  const [coat, lit, dark] = look.coat;
  scaled(ctx, x, y - step, h / 1000, (c) => {
    c.translate(-26 * (1 - back), 0);
    const top = COVER.top - y; // the glass
    for (const side of [1, -1]) {
      const rest = side > 0 ? { elbow: [214, top - 26], wrist: [18, top - 34], palm: [-8, top - 32] } : { elbow: [-222, top - 26], wrist: [-60 - 12 * pat, top - 58 - 42 * pat], palm: [-34 - 14 * pat, top - 52 - 62 * pat] };
      const down = { elbow: [side * 138, -606], wrist: [side * 134, -466], palm: [side * 134, -440] };
      const at = (part) => [mix(rest[part][0], down[part][0], back), mix(rest[part][1], down[part][1], back)];
      const [elbow, wrist, palm] = ['elbow', 'wrist', 'palm'].map(at);
      const outline = limb([[side * 98, -768], elbow, wrist], [47, 46, 33]);
      const low = Math.max(...outline.map(([, py]) => py));
      form(c, outline, coat, sh(0, low + 24, 0, low - 66, dark, 0.7), sh(Math.min(...outline.map(([px]) => px)) - 10, 0, Math.min(...outline.map(([px]) => px)) + 44, 0, lit, 0.9), sh(0, elbow[1] - 70, 0, elbow[1] - 34, lit, 0.4 * (1 - back)));
      const way = Math.atan2(palm[1] - wrist[1], palm[0] - wrist[0]);
      handShape(c, look, ...palm, way, -1, 1.05, side);
    }
  });
  return undefined;
}

/** Pieces of glass that fly when it goes through the cover */
function shards(ctx, t, since) {
  if (since <= 0 || since > 1.1) return;
  const random = prng(343);
  for (let i = 0; i < 22; i++) {
    const [vx, vy, turn, size] = [(random() - 0.5) * 1500, -500 - 900 * random(), (random() - 0.5) * 16, 16 + 34 * random()];
    const [x, y] = [STORE.x + (random() - 0.5) * 120 + vx * since, COVER.top + vy * since + 1500 * since * since];
    if (y > 790) continue;
    scaled(ctx, x, y, size / 20, (c) => form(c, [[-14, 10], [2, -18], [16, 8]], rgba('#e9f6ff', 0.75), sh(16, 10, -4, -4, '#7fa4e2', 0.6)), turn * since);
  }
}
/** 3.42 to 3.44. For the passages: show.you false = without you, show.tag false = without the tag, show.falls 0..1 = how far the tag has fallen */
export function growing(ctx, t, s, show = {}) {
  const plan = growPlan(s);
  const g = floors(t, plan);
  const cam = camera(t, plan);
  const through2 = lands(2, plan) + 0.1; // now it reaches the glass
  const laugh = smooth(plan.a, plan.laugh, t) * (1 - smooth(plan.ten - 0.1, plan.ten + 0.1, t));
  ctx.save();
  ctx.translate(cam.sx, cam.sy);
  ctx.scale(cam.z, cam.z);
  ctx.translate(-cam.x, -cam.y);
  withUnit(cam.z, () => {
    const near = 1 - smooth(0.12, 0.5, cam.u); // the lab as we know it, then the high hall
    ctx.drawImage(hall(), HALL.x, HALL.y, HALL.w, HALL.h);
    clipped(ctx, (c) => { for (const [x, wide] of HIGH) archOf(c, x, wide); }, (c) => { // one sky full of snow, twice as big, over all windows
      c.translate(-600, -960);
      c.scale(1.7, 1.7);
      snow(c, t * 0.7, { count: 210, near: true, wind: -24, seed: 44, bottom: 840 });
      c.translate(2060, 0);
      snow(c, t * 0.7, { count: 70, near: true, wind: -24, seed: 45, bottom: 840 });
    });
    if (near > 0) {
      ctx.save();
      ctx.globalAlpha *= near;
      lab(ctx, t);
      ctx.restore();
    }
    if (show.you !== false) you(ctx, t, plan);
    if (near >= 1) tableTop(ctx);
    else hallTable(ctx);
    halo(ctx, 960, 800, 900, '#ffd08a', 0.4, { flat: 0.2, grain: 0.5 });
    // the row. The big one pushes its neighbours aside
    form(ctx, (c) => c.rect(COVER.x, ROW.y - 6, COVER.right - COVER.x, 12), '#7f5f9a');
    const wide = (ROW.wide / 2) * sizeAt(g);
    const jump = laugh * Math.abs(Math.sin((t - plan.laugh) * 2 * Math.PI * 2.15));
    for (const i of [0, 1, 2, 3, 4, 5, 14, 13, 12, 11, 10, 9, 8, 7]) {
      const side = i < SMALLEST ? -1 : 1;
      const order = Math.abs(i - SMALLEST);
      const free = STORE.x + side * (wide + (order - 0.5) * ROW.wide * 0.92 + 6);
      const x = side < 0 ? Math.min(storeX(i), free) : Math.max(storeX(i), free);
      const pushed = clamp(Math.abs(x - storeX(i)) / 120);
      if (x < COVER.x + 40 || x > COVER.right - 40) continue;
      ctx.save();
      ctx.translate(x, ROW.y - 16 * jump * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.9))));
      ctx.rotate(side * 0.1 * pushed * (order < 3 ? 1 : 0.4) + 0.05 * jump * (i % 2 ? 1 : -1));
      tinyStore(ctx, i, t, { open: 0, light: 0, day: 0.4 + 0.2 * clamp(g / 5) });
      ctx.restore();
    }
    ctx.save();
    ctx.translate(STORE.x, STORE.y);
    halo(ctx, 0, -roofAt(g) * 0.55, Math.max(200, roofAt(g) * 0.62), P.c1, 0.34 * clamp(g / 3), { flat: 1.5, grain: 0.5 });
    grown(ctx, t, plan, g);
    ctx.restore();
    // the cover, and what has gone through it
    const broken = t > through2;
    ctx.save();
    ctx.translate(0, -5 * jump);
    if (broken) { // open where the tower stands
      ctx.beginPath();
      ctx.rect(-700, -1300, 700 + STORE.x - wide * 0.9, 2700);
      ctx.rect(STORE.x + wide * 0.9, -1300, 2600, 2700);
      ctx.clip();
    }
    cover(ctx, 0, { shine: 0.8 });
    if (broken) {
      ctx.strokeStyle = rgba('#eaf6ff', 0.7);
      ctx.lineWidth = 3;
      const random = prng(17);
      for (let i = 0; i < 16; i++) {
        const side = i % 2 ? 1 : -1;
        let [px, py] = [STORE.x + side * wide * 0.9, COVER.top + 4 + 180 * random()];
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let j = 0; j < 3; j++) ctx.lineTo(px += side * (30 + 60 * random()), py += (random() - 0.35) * 60);
        ctx.stroke();
      }
    }
    ctx.restore();
    if (g > 2) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(STORE.x - 900, -1400, 1800, 1400 + COVER.top + 1);
      ctx.clip();
      ctx.translate(STORE.x, STORE.y);
      grown(ctx, t, plan, g);
      ctx.restore();
    }
    shards(ctx, t, t - through2);
    beam(ctx, [null, null], 0);
    ctx.save();
    ctx.translate(STORE.x, STORE.y);
    falling(ctx, t, plan, g);
    ctx.restore();
    // the wreath at the very top, with its tag
    const hangs = bk(lin(plan.c + 0.1, plan.c + 0.46, t), 1.3);
    if (hangs > 0) {
      const [x, y, r] = [STORE.x, STORE.y - roofAt(g) + 40, 330];
      halo(ctx, x, y, 520, '#ffd98a', 0.5 * clamp(hangs), { grain: 0.4 });
      wreath(ctx, x, y - 500 * (1 - clamp(hangs)), r * Math.max(0.01, hangs), { sway: 0.4 * Math.sin(t * 1.6) });
      const tag = show.tag === false ? 0 : bk(lin(plan.next - 0.3, plan.next + 0.06, t), 1.4);
      if (tag > 0) {
        const swing = 0.05 * Math.sin(t * 2.1) + 0.5 * Math.exp(-(t - plan.next + 0.1) * 4) * Math.sin((t - plan.next) * 11);
        const [tx, ty] = [x + r * 1.0 + 330, y + r * 0.62];
        const falls = show.falls ?? 0; // on the way out its cord tears
        const gone = (late) => { const f = Math.max(0, falls - late); return [160 * f, 3400 * f * f]; }; // the ribbon slips out of the bow and trails behind the tag
        const [end, middle, start] = [gone(0), gone(0.05), gone(0.1)];
        if (falls < 1) form(ctx, limb([[x + r * 0.72 + start[0], y + r * 0.36 + start[1]], [x + r * 1.2 + middle[0], y + r * 0.72 + middle[1]], [tx + end[0], ty + 8 + end[1]]], [6, 5, 6]), P.g2);
        if (falls < 1) giftTag(ctx, tx + 160 * falls, ty + 3400 * falls * falls, 860 * Math.max(0.01, tag), swing - 0.05 + 0.9 * falls, (c) => {
          type(c, 'NEXT', 0, 104, { size: 56, align: 'center', color: '#1f2a68' });
          type(c, 'CHRISTMAS?', 0, 157, { size: 50, align: 'center', color: '#1f2a68' });
        });
      }
    }
  });
  ctx.restore();
}

// ── 3.41 → 3.42 ──
/** One of the two golden rings opens, and through it we see you outside, laughing. */
export const ringOpens = {
  k: 'fn', lead: 0.24, dur: 0.84,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.42', '3.43');
    const from = { x: KNOCK.x, y: KNOCK.y, r: ringSize(15, t, callsPlan(s)) };
    const share = s2(u);
    const now = { x: mix(from.x, 960, share), y: mix(from.y, 540, share), r: from.r * Math.exp(Math.log(3.9) * share) };
    through(ctx, from, now, () => calls(ctx, t, s));
    // inside the ring she makes room for the other picture: a second circle grows out of her
    const open = smooth(0.06, 0.52, u);
    const r = mix(0, now.r, open);
    if (r <= 1) return;
    const k = mix(0.5, 1, share);
    clipped(ctx, (c) => c.arc(now.x, now.y, r, 0, 7), (c) => {
      c.translate(now.x, now.y);
      c.scale(k, k);
      c.translate(-960, -540);
      withUnit(k, () => growing(c, t, next));
    });
    if (r < 1300) {
      ctx.lineWidth = 11 * (now.r / from.r);
      ctx.strokeStyle = P.g1;
      ctx.beginPath();
      ctx.arc(now.x, now.y, r, 0, 7);
      ctx.stroke();
    }
  },
};
