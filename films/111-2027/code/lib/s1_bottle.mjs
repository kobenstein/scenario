// 1.11 to 1.13 · Your ship in the bottle, raised with a thread and a pair of tweezers. Then the machine puts bottle after bottle on the shelf behind your sofa, and the newest one pricks your finger.
import {
  art, at, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, orb, P, personF, plate, prng, rgba, ring, s2, scaled, sh, trace, type, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { CAST } from './people.mjs';
import { flight, HUB, kitePlan, lumber, tail } from './s1_kite.mjs';
import { bottle, cradle, FITS, shipOf } from './s1_ship.mjs';
import { island, reachS, step, turned } from './s1_teile.mjs';

export const bottlePlan = (s) => {
  const w = (phrase, nth = 0, from = '1.11') => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    from: s.r('1.11'), thing: w("thing you're"), proud: w('proudest of'), cost: w('cost you'), years: w('years', 0),
    now: s.r('1.12'), machine: w('machine does', 0, '1.12'), again: w('again', 0, '1.12'), better: w('better', 0, '1.12'), watching: w('watching football', 0, '1.12'), football: w('football', 0, '1.12'),
    that: s.r('1.13'), stings: w('stings', 0, '1.13'), over: s.r('1.14'),
  };
};

// ── 1.11 ──
const SHOP = { x: 806, y: 470, k: 0.985 }; // the bottle in the picture
const YOU = { x: 1762, y: 806, h: 470 }; // you stand on a bench of books, as high as the neck
const place = ([x, y]) => [SHOP.x + SHOP.k * x, SHOP.y + SHOP.k * y];
/** A point of the ship (kind 0) on the screen */
const onShip = ([x, y]) => place([-130 + FITS[0] * x, 176 + FITS[0] * y]);
const { masts: MASTS, h: HULL } = shipOf(0);
const topOf = (i, share = 1) => [MASTS[i][0], -0.9 * HULL - MASTS[i][1] * share];
/** The large sail in the middle: its yard and its size, in units of the ship */
const MAIN = (() => { const [x, high, rows, wide] = MASTS[1]; const share = high / (rows + 0.25); return { x: x + 2, y: -0.9 * HULL - 20 - share + 4, w: wide, h: share * 0.9 }; })();

const shop = () => memo('ship workshop', () => plate(W + 80, H + 80, (x, y) => 0.05 + 0.75 * Math.exp(-((Math.hypot((x - 760) / 900, (y - 500) / 520)) ** 2)), [[0, '#0c0a30'], [0.3, '#22154f'], [0.65, '#4a2860'], [1, '#8a4a5e']], { grain: 0.34, seed: 111 }));
/** Tools on the wall and on the table, hardly lit: here somebody has worked for years */
const tools = () => art('ship tools', W + 80, 420, (c) => {
  c.translate(40, 0);
  const ink = '#1d1346';
  const rim = (x0, y0, x1, y1) => sh(x0, y0, x1, y1, '#c98a78', 0.5);
  form(c, (q) => q.rect(-40, 66, W + 80, 15), ink, sh(0, 84, 0, 70, '#6a3f66', 0.5));
  [[70, 200, 9], [120, 236, 12], [172, 176, 8], [236, 260, 14], [300, 210, 10], [1520, 226, 12], [1580, 270, 9], [1640, 190, 13], [1700, 240, 9], [1766, 206, 12], [1830, 250, 10]].forEach(([x, long, r], i) => {
    form(c, limb([[x, 70], [x, 70 + long * 0.55], [x, 70 + long]], i % 3 === 0 ? [r * 0.5, r * 0.5, r * 1.5] : i % 3 === 1 ? [r, r, r * 0.35] : [r * 0.6, r * 1.3, r * 0.5]), ink, rim(x + (x < 900 ? 16 : -16), 0, x, 0));
  });
}, 1);

/** The thread, from the mast through the neck to the tweezers */
const threadTo = (ctx, a, b, wide = 2.4) => form(ctx, limb([a, [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5) + 5], b], [wide, wide * 0.8, wide], 20), '#fff0cf');

/** How far each of the two threads is drawn through the neck, and how far the hands go back with them, in px */
const pulls = (t, p) => [smooth(p.proud - 0.34, p.proud + 0.42, t), smooth(p.cost - 0.7, p.cost + 0.14, t)];
const strokesOf = (pull) => 34 * Math.sin(Math.PI * pull[0]) + 34 * Math.sin(Math.PI * pull[1]);

/** hold: { a, b, lay } = where the thread begins and ends on the screen while the kite is on its way, lay 0..1 = how much of it already runs through the neck · kite 0..1: 0 = the large sail is still a kite and drawn by somebody else · dx = the workshop is moved, youX = you too */
export function workshop(ctx, t, s, { dx = 0, hold = null, kite = 1, youIn = 0 } = {}) {
  const p = bottlePlan(s);
  const pull = pulls(t, p);
  const label = at(t, p.cost - 0.02, 0.35, s2);
  const push = 1 + 0.011 * (t - p.from);
  const about = [700, 520];
  ctx.save();
  ctx.translate(about[0] + dx, about[1]);
  ctx.scale(push, push);
  ctx.translate(-about[0], -about[1]);
  withUnit(push, () => {
    ctx.drawImage(shop(), -40, -40, W + 80, H + 80);
    ctx.drawImage(tools(), -40, -20, W + 80, 420);
    // the table: the light lies on it, and the bottle throws its shadow to the front
    form(ctx, (c) => c.rect(-400, 890, W + 900, 400), '#3c2058', sh(0, 1090, 0, 900, '#150c3a', 0.9), sh(0, 884, 0, 916, '#f0a872', 0.7));
    ctx.save();
    ctx.translate(760, 965);
    ctx.scale(1, 0.13);
    halo(ctx, 0, 0, 1050, P.amber, 0.75, { grain: 0.4 });
    ctx.restore();
    form(ctx, [[60, 894], [1160, 894], [1240, 1120], [-60, 1120]], rgba('#120a34', 0.5), sh(0, 1100, 0, 930, '#3c2058', 0.9));
    const unit = SHOP.k;
    const leaves = smooth(p.years - 0.02, p.now - 0.42, t); // the ship stands: you let go of the thread and leave
    const youX = leaves >= 1 ? 5000 : youIn + 330 * leaves;
    const lets = xo(lin(p.years - 0.12, p.years + 0.5, t));
    const strokes = strokesOf(pull);
    const lean = 0.35 + 0.9 * (Math.sin(Math.PI * pull[0]) + Math.sin(Math.PI * pull[1]));
    const hands = [YOU.x - 116 + 0.7 * strokes, YOU.y - 0.63 * YOU.h + 0.2 * strokes];
    const pinch = [hands[0] - 74, hands[1] - 34]; // the tip of the tweezers
    const local = ([x, y]) => [about[0] + (x - about[0] - dx) / push, about[1] + (y - about[1]) / push];
    const a = hold ? local(hold.a) : onShip([MAIN.x, MAIN.y + 6]);
    const lay = hold ? hold.lay ?? 0 : 1;
    const mouth = place([764, 60]);
    const hangs = [mouth[0] + 22 + 16 * Math.sin((t - p.years) * 5) * Math.exp(-Math.max(0, t - p.years) * 1.6), mouth[1] + 150];
    const b = hold ? local(hold.b) : [mix(pinch[0], hangs[0], lets), mix(pinch[1], hangs[1], lets ** 1.6)];
    const thread = (c, f = (q) => q) => (lets <= 0 ? threadTo(c, f(a), f(b)) : form(c, limb([a, [mix(mix(a[0], b[0], 0.6), mouth[0] - 40, lets), mix(mix(a[1], b[1], 0.6), mouth[1] - 26, lets)], [mix(mix(a[0], b[0], 0.9), mouth[0] + 8, lets), mix(mix(a[1], b[1], 0.9), mouth[1] - 16, lets)], b].map(f), [2.4, 2.2, 2.2, 1.8], 40), '#fff0cf'));
    scaled(ctx, SHOP.x, SHOP.y, unit, (c) => {
      cradle(c, { label: 0.25 + 0.75 * label, lit: 1, text: (q) => type(q, 'YOUR YEARS', -200, 401, { size: 74, font: 'serif', sp: 6, align: 'center', color: '#3a1840', a: label }) });
      bottle(c, 0, t, {
        light: 0.85 + 0.15 * label + 0.03 * Math.sin(t * 2.3), dusty: 1,
        up: (i) => (i === 1 ? 1 : i === 2 ? pull[0] : pull[1]),
        set: (i, r = 0) => (i === 1 ? (r === 0 ? 1 : smooth(p.proud - 0.1, p.proud + 0.6, t)) : i === 2 ? smooth(p.proud + 0.15, p.proud + 0.9, t) : smooth(p.cost - 0.2, p.cost + 0.5, t)),
        without: kite >= 1 ? null : [1, 0], ghost: kite,
        inside: (q) => { // the thread and the stays between the masts lie behind the front glass
          const back = ([x, y]) => [(x - SHOP.x) / unit, (y - SHOP.y) / unit];
          if (lay > 0) {
            q.save();
            q.globalAlpha *= lay;
            thread(q, back);
            q.restore();
          }
          for (const [from, to, u] of [[1, 2, pull[0]], [1, 0, pull[1]]]) if (u > 0.9) threadTo(q, back(onShip(topOf(from))), back(onShip(topOf(to))), 1.3 * lin(0.9, 1, u));
          motes(q, t);
        },
      });
    });
    if (lay > 0) { // outside the neck once more, in front of the lip
      ctx.save();
      ctx.globalAlpha *= lay;
      ctx.beginPath();
      ctx.rect(place([760, 0])[0], 0, 900, H);
      ctx.clip();
      thread(ctx);
      ctx.restore();
    }
    bench(ctx);
    if (youX < 900) {
      const x = YOU.x + youX;
      const gone = youX > 0 || leaves > 0;
      reachS(ctx, x, YOU.y, YOU.h, { t, flip: true, lean: -lean, look: CAST.you, nod: 0.15, l: 0.1, r: 1, shade: 0.75, front: 1, ph: -youX / (0.6 * YOU.h), amp: gone ? Math.min(1, youX / 60) : 0 }, {
        near: { to: [hands[0] + youX, hands[1]] }, far: { to: [hands[0] + youX - 10, hands[1] - 12] },
        held: (c) => tweezers(c, [pinch[0] + youX, pinch[1]], [hands[0] + youX + 44, hands[1] + 22]),
      });
    }
  });
  ctx.restore();
}
/** A plank on two piles of old books: from here one reaches the neck */
function bench(ctx) {
  const tones = ['#6a3a62', '#34407e', '#7a5048', '#2c5a78', '#5a3a7a'];
  const y = YOU.y;
  for (const [x, wide, seed] of [[1712, 150, 0], [1900, 170, 2]]) for (let i = 0; i < 3; i++) {
    const [w, off] = [wide - 14 * ((i + seed) % 3), 9 * Math.sin(3 * i + seed)];
    const top = 890 - 26 * (i + 1) + 4;
    form(ctx, (c) => c.roundRect(x - w / 2 + off, top, w, 25, 4), tones[(i + seed) % 5], sh(x - w / 2 - 6, 0, x - w / 2 + 40, 0, '#ffc08a', 0.8), sh(0, top + 30, 0, top + 4, '#150c3a', 0.7));
    form(ctx, (c) => c.rect(x - w / 2 + off + 8, top + 6, 5, 13), rgba('#ffe0b0', 0.7));
  }
  form(ctx, (c) => c.roundRect(1622, y - 2, 420, 18, 4), '#7a4a3e', sh(0, y + 22, 0, y, '#24123c', 0.8), sh(1616, 0, 1700, 0, '#ffd09a', 0.85), sh(0, y - 6, 0, y + 6, '#ffc48a', 0.7));
}
function tweezers(c, [x0, y0], [x1, y1]) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  const long = Math.hypot(x1 - x0, y1 - y0);
  c.save();
  c.translate(x0, y0);
  c.rotate(a);
  for (const side of [-1, 1]) form(c, limb([[0, 0], [long * 0.35, side * 7], [long * 0.7, side * 8], [long, 0]], [1.6, 3.6, 4.4, 5], 16), '#cbd3f2', sh(0, 12, 0, -6, '#5a5f9e', 0.7), sh(0, -14, 0, 2, '#fff4dc', 0.8));
  c.restore();
}
/** Dust that hangs in the light of the bottle */
function motes(c, t) {
  const random = prng(1111);
  for (let i = 0; i < 54; i++) {
    const [x, y, r, phase] = [-690 + 960 * random(), -250 + 400 * random(), 1 + 2.2 * random(), 7 * random()];
    c.fillStyle = rgba('#ffe9c0', (0.25 + 0.4 * random()) * (0.6 + 0.4 * Math.sin(t * 1.1 + phase)));
    c.beginPath();
    c.arc(x + 14 * Math.sin(t * 0.4 + phase), y + 10 * Math.cos(t * 0.33 + phase), r, 0, 7);
    c.fill();
  }
}

// ── the way in: we follow the kite, the lumber room slides out, and the kite is the large sail of your ship ──
export const kiteToSail = {
  k: 'fn', lead: 0.5, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0.001) { lumber(ctx, t, s); return; }
    const next = timesOf(s, '1.11', '1.14');
    const p = kitePlan(s);
    const f = flight(t, p);
    const k0 = 1 + 0.008 * (t - p.from);
    const goes = smooth(0, 0.9, u);
    const room = 2300 * goes; // so far the lumber room has gone to the right
    const push = 1 + 0.011 * (t - bottlePlan(next).from);
    const pushed = ([x, y]) => [700 + (x - 700) * push, 520 + (y - 520) * push];
    // the kite, seen by the camera of the old picture, and the sail in the new one
    const seen = ([x, y]) => [W / 2 + (x - W / 2) * k0, H / 2 + (y - H / 2) * k0];
    const turnBy = ([x, y]) => [f.x + x * Math.cos(f.turn) - y * Math.sin(f.turn), f.y + x * Math.sin(f.turn) + y * Math.cos(f.turn)];
    const old = [[0, -0.62], [0.62, 0], [0, 1.18], [-0.62, 0]].map(([x, y]) => seen(turnBy([x * f.long, y * f.long])));
    const { x, y, w, h } = MAIN;
    const sail = [[x - 0.46 * w, y], [x + 0.46 * w, y], [x + 0.54 * w, y + h], [x - 0.54 * w, y + h]].map(onShip).map(pushed);
    const becomes = smooth(0.06, 0.96, u);
    const now = old.map((point, i) => [mix(point[0], sail[i][0], becomes), mix(point[1], sail[i][1], becomes)]);
    const heart = [now.reduce((sum, q) => sum + q[0], 0) / 4, now.reduce((sum, q) => sum + q[1], 0) / 4];
    // the string leaves the picture with the machine, and comes back in your tweezers
    const leaves = seen([HUB.x, HUB.y]);
    const strokes = strokesOf(pulls(t, bottlePlan(next)));
    const hands = pushed([YOU.x - 190 + 0.7 * strokes, YOU.y - 0.63 * YOU.h - 34 + 0.2 * strokes]);
    const youX = 620 * (1 - smooth(0.55, 1, u));
    const comes = smooth(0.3, 0.8, u);
    const b = [mix(leaves[0] + room, hands[0] + youX * push, comes), mix(leaves[1], hands[1], comes)];
    const knot = pushed(onShip([x, y + 6]));
    const a = [mix(seen([f.x, f.y])[0], knot[0], becomes), mix(seen([f.x, f.y])[1], knot[1], becomes)];
    const [under, over] = [smooth(0.8, 0.9, u), 1 - smooth(0.87, 0.99, u)]; // the real sail and the real thread come in behind the kite, then the kite lets go
    const free = smooth(0, 0.3, u); // at first its light lies behind the dark things of the room
    if (goes < 1) lumber(ctx, t, s, { kiteToo: false, shift: room, shine: 1 - free });
    if (goes > 0) {
      ctx.save();
      if (goes < 1) { // the wall between the two rooms: its dark edge goes by
        const edge = room - 210;
        ctx.beginPath();
        ctx.rect(-50, -50, edge + 50, H + 100);
        ctx.clip();
      }
      workshop(ctx, t, next, { dx: -2090 * (1 - goes), hold: { a, b, lay: under }, kite: under, youIn: room < 2150 ? 5000 : youX });
      ctx.restore();
      if (goes < 1) form(ctx, (c) => c.rect(room - 216, -20, 230, H + 40), '#08082a', sh(room + 16, 0, room - 60, 0, '#2a78a8', 0.35), sh(room - 220, 0, room - 150, 0, '#c98a78', 0.4));
    }
    // its light and its tail stay behind
    const [cx, cy] = [mix(seen([f.x, f.y])[0], heart[0], becomes), mix(seen([f.x, f.y])[1], heart[1], becomes)];
    halo(ctx, cx, cy, f.long * 1.7 * k0, P.amber, 0.5 * f.alive * free * (1 - smooth(0.1, 0.8, becomes)), { grain: 0.4 });
    const trails = 1 - smooth(0.05, 0.75, becomes);
    if (trails > 0.02) {
      ctx.save();
      ctx.globalAlpha *= clamp(trails * 2.5);
      tail(ctx, t, ...now[2], f.long * k0 * trails, f.alive, f.blown, -1);
      ctx.restore();
    }
    if (over <= 0) return;
    ctx.save();
    ctx.globalAlpha *= over;
    clothOf(ctx, { f, k: k0, at: (point) => seen(turnBy(point)), sail, heart }, becomes);
    threadTo(ctx, a, b, 2.6);
    ctx.restore();
  },
};
/** The cloth between kite (u = 0) and sail (u = 1). at(point) = a point of the kite, origin in its cross, on the screen · sail = its four corners later: nose, right, tip, left */
function clothOf(ctx, { f, k, at, sail }, u) {
  const L = f.long;
  const [top, side, low, bow] = [0.62 * L, 0.62 * L, 1.18 * L, 0.05 * L * f.belly];
  const middle = [sail.reduce((sum, q) => sum + q[0], 0) / 4, sail.reduce((sum, q) => sum + q[1], 0) / 4];
  const between = (a, b, share = 0.5) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];
  const go = (point, later) => between(at(point), later, u);
  const NOSE = [0, -top], RIGHT = [side, 0], TIP = [0, low], LEFT = [-side, 0], CROSS = [0, 0];
  const quarters = [
    [NOSE, LEFT, 0, 3, '#ffc861', -1, 0, 0], [NOSE, RIGHT, 0, 1, '#f6a03a', 1, 0.3, 0], [LEFT, TIP, 3, 2, '#f08a3c', -1, 0, 1], [RIGHT, TIP, 1, 2, '#ffdf98', 1, 0.7, 0],
  ];
  const cross = go(CROSS, middle);
  quarters.forEach(([a, b, ia, ib, gold, out, lit, foot], i) => {
    const [from, to] = [go(a, sail[ia]), go(b, sail[ib])];
    const edge = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const later = between(middle, between(sail[ia], sail[ib]), foot ? 0.86 : 1);
    const swell = 1 + 0.05 * Math.sin(Math.PI * u);
    const curve = between(cross, go([edge[0] + out * bow, edge[1] + (i < 2 ? -bow : bow) * 0.6], later), swell);
    const inner = go([b[0] / 2, b[1] / 2 + bow], between(sail[ib], middle));
    const [s0, s1] = [go([edge[0] * 1.2, edge[1] * 1.2], later), cross];
    form(ctx, (c) => { c.moveTo(...from); c.quadraticCurveTo(...curve, ...to); c.quadraticCurveTo(...inner, ...cross); c.closePath(); }, step(gold, '#ffdf9f', u),
      sh(...s0, ...s1, step(i < 2 ? '#fff0c0' : '#c25a2a', '#fff6da', u), mix(0.55, lit ? 0.6 : 0.3, u)),
      u < 1 && sh(...at([side, -20]), ...at([-side * 0.2, 60]), '#fff6d8', (i % 2 ? 0.7 : 0.25) * (1 - u)),
      u > 0 && !lit && sh(...s0, ...s1, '#d98a4e', 0.4 * u));
  });
  // the wooden cross goes, the yard comes, an old patch comes off
  const wood = 1 - smooth(0.4, 0.85, u);
  if (wood > 0.05) {
    const [spineTop, spineLow] = [go([0, -top - 6], sail[0]), go([0, low + 6], sail[2])];
    form(ctx, limb([spineTop, spineLow], [4.5 * k * wood, 4.5 * k * wood]), '#7a4326');
    form(ctx, limb([go([-side - 6, 0], sail[3]), go([0, -0.05 * L - bow], middle), go([side + 6, 0], sail[1])], [4 * k * wood, 4.5 * k * wood, 4 * k * wood], 10), '#7a4326');
  }
  const patch = 1 - smooth(0.05, 0.45, u);
  if (patch > 0) {
    const shift = (point) => { const [x0, y0] = at(point); return [x0 + cross[0] - at(CROSS)[0], y0 + cross[1] - at(CROSS)[1]]; };
    ctx.save();
    ctx.globalAlpha *= patch;
    form(ctx, [[-0.36, 0.12], [-0.2, 0.1], [-0.17, 0.27], [-0.33, 0.3]].map(([x, y]) => shift([x * L, y * L])), '#ffd070', sh(...shift([-0.17 * L, 0.3 * L]), ...shift([-0.33 * L, 0.12 * L]), '#e07a34', 0.5));
    ctx.restore();
  }
  const yard = smooth(0.5, 0.95, u);
  if (yard > 0) form(ctx, limb([go(NOSE, sail[0]), go(RIGHT, sail[1])], [3.4 * yard, 3.4 * yard]), '#5a3228');
}

// ── 1.12 ──
const BOARD = 868; // the top of the sideboard, behind your back
/** [kind, middle, size]: yours, then the ones the machine makes */
const ROW = [[0, 142, 0.152], [1, 414, 0.182], [2, 742, 0.22], [3, 1140, 0.27], [4, 1612, 0.33]];
const seat = ([, x, k]) => ({ x, y: BOARD - 300 * k - 8, k });
export const MOUTH = (() => { const { x, y, k } = seat(ROW[4]); return { x: x + 760 * k, y, k }; })();
const RIM = 138; // radius of the machine on the sideboard

const den = () => memo('television room', () => plate(W + 700, H + 80, (x, y) => 0.06 + 0.72 * Math.exp(-((Math.hypot((x - 950) / 760, (y - 330) / 420)) ** 2)), [[0, '#0a0d34'], [0.3, '#12305e'], [0.65, '#1c5f6c'], [1, '#3f9a72']], { grain: 0.34, seed: 112 }));
const TV = { x: 440, y: 78, w: 1040, h: 560 };
/** The football field on the screen, seen from the stand: stripes of grass, white lines, two teams, the ball in the air */
const field = () => art('football field', TV.w, TV.h, (c) => {
  const { w, h } = TV;
  form(c, (q) => q.rect(0, 0, w, h), '#1f7a45', sh(0, 0, 0, h * 0.4, '#0f4a3a', 0.8), sh(0, h, 0, h * 0.4, '#4fbf62', 0.7));
  const far = (u) => [mix(-90, w + 90, u) * 1, h + 10];
  const near = (u) => [mix(210, w - 210, u), 128];
  for (let i = 0; i < 12; i += 2) form(c, [near(i / 12), near((i + 1) / 12), far((i + 1) / 12), far(i / 12)], rgba('#8fe07a', 0.16));
  for (let i = 0; i <= 12; i++) form(c, limb([near(i / 12), far(i / 12)], [1, 3.4]), rgba('#f2fff0', 0.85));
  for (let i = 0; i < 12; i++) for (const v of [0.34, 0.62]) { // hash marks
    const [a, b] = [near((i + 0.5) / 12), far((i + 0.5) / 12)];
    const [x, y] = [mix(a[0], b[0], v), mix(a[1], b[1], v)];
    form(c, limb([[x - 9, y], [x + 9, y]], [1.6, 1.6]), rgba('#f2fff0', 0.7));
  }
  form(c, (q) => q.rect(0, 0, w, 122), '#12325a', sh(0, 122, 0, 30, '#2a6a8a', 0.8)); // the stands
  const random = prng(82);
  for (let i = 0; i < 420; i++) {
    c.fillStyle = rgba(['#9ad8e0', '#f0e6c8', '#5a8fc0', '#e8c070'][i % 4], 0.3 + 0.4 * random());
    c.beginPath();
    c.arc(w * random(), 8 + 104 * random(), 1.6 + 1.6 * random(), 0, 7);
    c.fill();
  }
  form(c, (q) => q.rect(0, 116, w, 9), '#f2fff0', sh(0, 126, 0, 116, '#7fb89a', 0.6));
}, 1);
/** One player, 100 units high, feet at 0 */
function player(c, x, y, h, tone, helm, stride, lean) {
  scaled(c, x, y, h / 100, (q) => {
    form(q, limb([[0, -46], [12 * stride, -22], [16 * stride - 5, 0]], [7, 6, 4]), helm);
    form(q, limb([[0, -46], [-14 * stride, -24], [-22 * stride - 3, -2]], [7, 6, 4]), helm);
    form(q, limb([[0, -48], [lean * 0.5, -78]], [10, 15]), tone, sh(16, 0, -4, 0, '#0c2a3a', 0.4));
    form(q, limb([[lean * 0.4, -80], [lean + 14 * stride, -62], [lean + 24 * stride, -66]], [5, 5, 4]), tone);
    form(q, circlePts(lean * 0.8, -94, 10, 20), helm);
  });
}
function television(ctx, t, bright) {
  const { x, y, w, h } = TV;
  halo(ctx, x + w / 2, y + h / 2, 900, '#58c98a', 0.55 * bright, { grain: 0.4, flat: 0.7 });
  form(ctx, (c) => c.roundRect(x - 16, y - 16, w + 32, h + 34, 12), '#0a0d30', sh(0, y - 18, 0, y - 4, '#3f7f9a', 0.6));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const pan = 26 * Math.sin(t * 0.5);
  ctx.drawImage(field(), x + pan - 30, y - 10, w + 60, h + 32);
  const run = t * 26;
  const team = [[0.2, 0.42], [0.3, 0.6], [0.34, 0.36], [0.42, 0.72], [0.5, 0.5], [0.56, 0.32], [0.62, 0.66]];
  team.forEach(([u, v], i) => {
    const depth = 0.5 + 0.9 * v;
    const stride = Math.sin(t * 9 + i * 1.9);
    const px = x + ((u * w + run * depth * 0.8 + 60 * i) % (w + 120)) - 60;
    player(ctx, px + pan, y + 118 + v * 340, 74 * depth, '#f4f6ff', '#dfe6ff', stride, 10);
    player(ctx, px + 70 * depth + pan, y + 134 + v * 330, 74 * depth, '#22337e', '#e8b04a', -stride, 13);
  });
  const fly = ((t * 0.42) % 1);
  const [bx, by] = [x + mix(120, w - 160, fly), y + 210 - 150 * Math.sin(Math.PI * fly)];
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(0.5 + 1.1 * fly + 0.2 * Math.sin(t * 30));
  form(ctx, (c) => c.ellipse(0, 0, 15, 9, 0, 0, 7), '#8a4f2c', sh(0, -10, 0, 2, '#ffd9a0', 0.7));
  ctx.restore();
  form(ctx, [[x, y], [x + 300, y], [x + 40, y + h], [x, y + h]], rgba('#eafff0', 0.07));
  ctx.restore();
}

/** One bottle on the sideboard, at rest a finished picture */
const shelved = (kind) => art(`shelved ship ${kind}`, 1800, 760, (c) => { c.translate(820, 350); bottle(c, kind, 0, { cold: kind ? 1 : 0, light: 1, dusty: kind ? 0 : 1, inside: kind === 4 ? (q) => pole(q, 0) : null }); if (kind === 4) outside(c, () => pole(c)); }, 0.62);
function outside(c, draw) { // in front of the mouth
  c.save();
  c.beginPath();
  c.rect(758, -200, 400, 400);
  c.clip();
  draw();
  c.restore();
}
function stands(ctx, entry, t, { born = 1, clipTo = null, live = false, poleToo = true, poleTurn = 0, poleMove = [0, 0] } = {}) {
  const { x, y, k } = seat(entry);
  const [kind] = entry;
  const unit = k * CLOSE.k; // px per unit of the bottle when the camera is close
  ctx.save();
  if (clipTo !== null) {
    ctx.beginPath();
    ctx.rect(-100, 0, clipTo + 100, H);
    ctx.clip();
  }
  halo(ctx, x, BOARD + 6, 640 * k, kind ? P.c2 : P.amber, 0.6, { flat: 0.16, grain: 0.4 });
  for (const side of [-1, 1]) form(ctx, [[x + (side * 330 - 210) * k, BOARD + 2], [x + (side * 330 - 230) * k, BOARD - 74 * k], [x + (side * 330 + 90) * k, BOARD - 74 * k], [x + (side * 330 + 70) * k, BOARD + 2]], '#1a1040', sh(0, BOARD - 90 * k, 0, BOARD, kind ? '#4fb9d6' : '#e8a06a', 0.6));
  if (live || born < 1) scaled(ctx, x, y, k, (c) => {
    const turned = (q, tip) => { // on the way to the next picture the pole turns round its own tip, also the part of it that is still in the glass
      q.save();
      q.translate(POLE.to[0] + poleMove[0] / unit, POLE.to[1] + poleMove[1] / unit);
      q.rotate(poleTurn);
      q.translate(-POLE.to[0], -POLE.to[1]);
      pole(q, tip);
      q.restore();
    };
    bottle(c, kind, t, { cold: kind ? 1 : 0, light: 1, dusty: kind ? 0 : 1, up: (i) => smooth(0.12 * i, 0.4 + 0.12 * i, born), set: (i) => smooth(0.3 + 0.1 * i, 0.62 + 0.1 * i, born), inside: kind === 4 ? (q) => turned(q, 0) : null });
    if (kind === 4 && poleToo) outside(c, () => turned(c, 1));
  });
  else ctx.drawImage(shelved(kind), x - 820 * k, y - 350 * k, 1800 * k, 760 * k);
  ctx.restore();
}

/** Where the machine rolls: from bottle to bottle, each word lets go of one */
const rolls = (t, p) => {
  // after the last one it goes on until it stands beside the picture and only its light still falls in: behind your finger it has to be quiet
  const stops = [[p.now - 0.9, 2200], [p.now + 0.1, 318], [p.machine - 0.12, 330], [p.machine + 0.34, 612], [p.again - 0.1, 640], [p.again + 0.4, 980], [p.better - 0.1, 1010], [p.better + 0.44, 1420], [p.watching - 0.2, 1450], [p.watching + 0.4, 2120], [p.football + 0.75, 2336]];
  let x = stops[0][1];
  for (let i = 1; i < stops.length; i++) x += (stops[i][1] - stops[i - 1][1]) * smooth(stops[i - 1][0], stops[i][0], t);
  return x;
};
/** out: { x, y, r } a camera of its own on the way in · you: how far you have turned round */
export function couch(ctx, t, s, { view = null, yours = true, poleToo = true, poleTurn = 0, poleMove = [0, 0] } = {}) {
  const p = bottlePlan(s);
  const cam = view ?? couchCamera(t, p);
  const deep = 1 + 0.3 * (cam.k - 1); // the room behind lies further away and grows less
  const back = (draw) => {
    ctx.save();
    ctx.translate(cam.sx + (W / 2 - cam.sx) * 0, cam.sy);
    ctx.scale(deep, deep);
    ctx.translate(-cam.x, -cam.y);
    withUnit(deep, draw);
    ctx.restore();
  };
  const bright = 0.92 + 0.05 * Math.sin(t * 7.3) + 0.03 * Math.sin(t * 13.1);
  ctx.fillStyle = '#0a0d34';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  back(() => {
    ctx.drawImage(den(), -40, -40, W + 700, H + 80);
    form(ctx, (c) => { c.rect(-900, -900, W + 2400, 860); c.rect(-900, -900, 862, 3000); }, '#0a0d34');
    television(ctx, t, bright);
    // you on the sofa, from behind: the light of the game round your head
    const turns = smooth(p.football + 0.36, p.that, t);
    const head = { x: 960 + 40 * turns, y: 1364, h: 1130 };
    personF(ctx, head.x, head.y, head.h, { t, back: 1, look: CAST.you, hood: 0, turn: 0.16 * Math.sin(t * 0.7) + 0.9 * turns, away: 1 - 0.55 * turns, nod: 0.05 * Math.sin(t * 1.3), l: 0.75, r: 0.75, shade: 0.9, arms: 'down' });
    sofa(ctx);
  });
  ctx.save();
  ctx.translate(cam.sx, cam.sy);
  ctx.scale(cam.k, cam.k);
  ctx.translate(-cam.x, -cam.y);
  withUnit(cam.k, () => {
    // the sideboard
    form(ctx, (c) => c.rect(-900, BOARD, W + 1800, 900), '#1c1346', sh(0, BOARD + 260, 0, BOARD + 20, '#0b0a2c', 0.9), sh(0, BOARD - 5, 0, BOARD + 14, '#7fd6c8', 0.55));
    form(ctx, (c) => c.rect(-900, BOARD + 44, W + 1800, 9), '#0b0a2c');
    for (const x of [90, 730, 1370, 2010]) form(ctx, (c) => c.roundRect(x - 292, BOARD + 78, 584, 330, 8), '#211650', sh(x, BOARD + 330, x, BOARD + 80, '#0b0a2c', 0.8), sh(0, BOARD + 72, 0, BOARD + 92, '#5a4a9a', 0.6));
    const x = rolls(t, p);
    const births = [p.machine + 0.02, p.again + 0.06, p.better + 0.08, p.watching - 0.02];
    if (yours) stands(ctx, ROW[0], t);
    ROW.slice(1).forEach((entry, i) => {
      const born = lin(births[i], births[i] + 0.8, t);
      if (x > entry[1] - 760 * entry[2]) stands(ctx, entry, t, { born: Math.min(1, born), clipTo: x < entry[1] + 760 * entry[2] + 30 ? x : null, live: (cam.k > 1.02 || !poleToo || poleTurn !== 0) && i === 3, poleToo, poleTurn, poleMove });
    });
    if (x < W + 560) {
      halo(ctx, x, BOARD - RIM, 3.2 * RIM, P.c1, 0.62, { grain: 0.4 });
      form(ctx, (c) => c.ellipse(x, BOARD + 6, RIM * 0.8, 9, 0, 0, 7), rgba('#050520', 0.6));
      turbine(ctx, x, BOARD - RIM, RIM, { turn: x / RIM, blur: 0.25, lit: 1, glow: 1 });
    }
  });
  ctx.restore();
}
export const couchCamera = (t, p) => {
  const goes = smooth(p.football + 0.3, p.stings - 0.06, t);
  const k = Math.exp(mix(0, Math.log(CLOSE.k), goes)) * (1 + 0.01 * (t - p.now) * (1 - goes));
  const spot = zoomSpot(goes);
  return { k, ...spot };
};
/** Close to the neck of the newest bottle: its mouth goes to this place on the screen */
const CLOSE = { k: 4.6, sx: 700, sy: 610 };
const zoomSpot = (u) => ({ x: mix(W / 2, MOUTH.x, u), y: mix(H / 2, MOUTH.y, u), sx: mix(W / 2, CLOSE.sx, u), sy: mix(H / 2, CLOSE.sy, u) });

function sofa(ctx) {
  const tone = '#2c377c';
  ctx.save();
  ctx.translate(0, 62);
  form(ctx, (c) => blob(c, [[300, 1200, 1], [306, 700], [338, 640], [420, 616], [960, 604], [1500, 616], [1582, 640], [1614, 700], [1620, 1200, 1]]), tone, sh(960, 1000, 960, 640, '#0c0f38', 0.9), sh(0, 596, 0, 640, '#8ff0b8', 0.7));
  for (const x of [738, 1182]) form(ctx, limb([[x, 616], [x - 3, 720], [x, 900]], [3, 4, 4]), '#10133f');
  for (const side of [-1, 1]) form(ctx, (c) => blob(c, [[960 + side * 640, 1200, 1], [960 + side * 632, 742], [960 + side * 660, 690], [960 + side * 720, 684], [960 + side * 756, 730], [960 + side * 760, 1200, 1]]), tone, sh(960 + side * 700, 1000, 960 + side * 700, 700, '#0c0f38', 0.9), sh(0, 676, 0, 720, '#8ff0b8', 0.5));
  ctx.restore();
}

// ── 1.13 ──
/** The bowsprit of the newest ship: it is so long that it comes out of the neck. Units of the bottle */
const POLE = { from: [246, 88], to: [938, -34] };
function pole(c, tip = 1) {
  const [a, b] = [POLE.from, POLE.to];
  const at = (u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
  form(c, limb([a, at(0.55), at(0.93), b], [15, 13, 8, 0.8], 30), '#a86a3a', sh(560, 60, 556, 24, '#4a2338', 0.8), sh(560, -4, 566, 30, '#ffe3b0', 0.85));
  if (tip) form(c, limb([at(0.9), at(0.93), b], [8.8, 8.4, 0.8], 14), '#ffd070', sh(900, 6, 896, -26, '#9a5a2a', 0.8), sh(880, -46, 886, -22, '#fff6d8', 0.9));
  for (const u of [0.5, 0.56, 0.9]) form(c, limb([[at(u)[0] - 3, at(u)[1] - 13], [at(u)[0] + 3, at(u)[1] + 13]], [3.4, 3.4]), '#4a2338');
}
/** The tip of the mast on the screen, for a camera of couch() */
export const mastTip = (cam) => {
  const { x, y, k } = seat(ROW[4]);
  return [cam.sx + (x + POLE.to[0] * k - cam.x) * cam.k, cam.sy + (y + POLE.to[1] * k - cam.y) * cam.k];
};
/** Your finger comes and presses on the tip. It stings, and only two frames later the hand flies back and shakes the pain off */
export function finger(ctx, t, p, tip, { away = 0 } = {}) {
  const comes = smooth(p.that - 0.36, p.stings - 0.07, t);
  if (comes <= 0) return;
  const hurt = t - p.stings;
  const back = hurt - 0.05; // so long the finger still sits on the tip
  const presses = 13 * smooth(p.stings - 0.09, p.stings - 0.01, t) * (1 - s2(lin(0, 0.09, back))); // the soft fingertip gives way
  const jumps = s2(lin(0, 0.2, back)) * (1 - 0.32 * s2(lin(0.5, 1.6, back)));
  const wags = back > 0 ? s2(lin(0.05, 0.2, back)) * Math.exp(-1.7 * back) * Math.sin(2 * Math.PI * 2.7 * (back - 0.05)) : 0;
  const curl = s2(lin(0, 0.24, back)) * (1 - 0.35 * s2(lin(0.6, 1.5, back)));
  const pose = mixPose(POSE.point, POSE.relaxed, 0.36 * curl + 0.1 * wags);
  const turn = 14 * jumps + 13 * wags; // degrees round the wrist
  const options = { pose, look: CAST.you, side: 'right', yaw: 74, roll: -86 + turn, pitch: 6, l: 0.9, r: 0.35, top: 0.35, shade: 0.8, t, elbow: [2300, 1240] };
  const size = 760;
  const goal = [tip[0] + 900 * (1 - comes) ** 1.2 - presses + 250 * jumps + 1300 * away, tip[1] + 330 * (1 - comes) - 84 * jumps - 104 * wags];
  const [x, y] = aim(goal, 'index', size, options);
  hand(ctx, x, y, size, options);
  // a small bright drop comes out of the fingertip
  const drop = 10.5 * s2(lin(0.3, 0.95, back)) * (1 - away);
  if (drop > 0.4) form(ctx, (c) => c.ellipse(goal[0] + 5, goal[1] + 5, drop * 0.86, drop, 0, 0, 7), '#e0803a', sh(goal[0] + 14, goal[1] + 16, goal[0], goal[1] + 2, '#8a3f24', 0.8), sh(goal[0] - 8, goal[1] - 8, goal[0] + 3, goal[1] + 4, '#ffe2b0', 0.95));
  // the sting: light at the place where they touch, and short strokes that run out of it, as in a comic. It swells within five frames round the word, while the finger is still there
  const flares = hurt + 0.1;
  if (flares > 0 && flares < 1.05) {
    const spot = [tip[0] - 5, tip[1]];
    const swells = s2(lin(0, 0.17, flares));
    halo(ctx, ...spot, mix(150, 330, swells), P.g2, 0.95 * swells * (1 - s2(lin(0.2, 1.05, flares))), { grain: 0.3 });
    halo(ctx, ...spot, mix(40, 90, swells), '#fffbe6', swells * (1 - s2(lin(0.16, 0.5, flares))), { grain: 0.15 });
    for (let i = 0; i < 11; i++) {
      const a = -0.42 + (i / 11) * 2 * Math.PI;
      const far = i % 2 ? 1 : 0.72;
      const [r0, r1] = [18 + 140 * s2(lin(0.05, 0.42, flares)) * far, 24 + 198 * s2(lin(0.02, 0.27, flares)) * far];
      const wide = 9 * s2(lin(0.02, 0.14, flares)) * (1 - lin(0.24, 0.7, flares));
      if (wide > 0.2 && r1 - r0 > 2) form(ctx, limb([[spot[0] + r0 * Math.cos(a), spot[1] + r0 * Math.sin(a)], [spot[0] + r1 * Math.cos(a), spot[1] + r1 * Math.sin(a)]], [wide * 0.4, wide], 8), '#fff0c0');
    }
  }
}
/** The tip of the mast still trembles for a moment */
export const trembles = (t, p) => { const since = t - p.stings - 0.067; return since > 0 ? [0, 9 * Math.exp(-5.5 * since) * Math.sin(44 * since)] : [0, 0]; };
export function sting(ctx, t, s) {
  const p = bottlePlan(s);
  couch(ctx, t, s, { poleMove: trembles(t, p) });
  finger(ctx, t, p, mastTip(couchCamera(t, p)));
}

// ── the way in: we draw back from the bottle, and it stands on the sideboard behind your sofa ──
export const ontoTheShelf = {
  k: 'fn', lead: 0.45, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0.001) { workshop(ctx, t, s); return; }
    const p = bottlePlan(s);
    const { x, y, k } = seat(ROW[0]);
    const push = 1 + 0.011 * (t - p.from);
    const big = SHOP.k * push; // size of the bottle in the old picture
    const from = { x: 700 + (SHOP.x - 700) * push, y: 520 + (SHOP.y - 520) * push, r: 300 * big };
    const final = couchCamera(t, p);
    const to = { x: final.sx + (x - final.x) * final.k, y: final.sy + (y - final.y) * final.k, r: 300 * k * final.k };
    const now = zoomBetween(from, to, smooth(0, 1, u));
    const size = now.r / (300 * k); // the camera of the new picture
    const arrives = smooth(0, 1, u); // the anchor wanders from the bottle to the anchor of the next picture, so that front and back end exactly there
    const [ax, ay] = [mix(x, final.x, arrives), mix(y, final.y, arrives)];
    couch(ctx, t, s, { view: { k: size, x: ax, y: ay, sx: now.x + (ax - x) * size, sy: now.y + (ay - y) * size }, yours: true });
    // the workshop goes down with the bottle: an island of light that closes round it
    const stays = 1 - smooth(0.62, 0.86, u);
    if (stays > 0) {
      const little = now.r / (300 * big);
      const closes = smooth(0.04, 0.72, u);
      const reach = Math.exp(mix(Math.log(2600), Math.log(980), closes)) * little;
      ctx.save();
      ctx.globalAlpha *= stays;
      island(ctx, 'workshop', { x: now.x + 40 * little, y: now.y + 30 * little, rx: reach * 1.12, ry: reach * mix(1, 0.52, closes), soft: 0.46 }, (c) => {
        c.translate(now.x, now.y);
        c.scale(little, little);
        c.translate(-from.x, -from.y);
        withUnit(little, () => {
          c.fillStyle = '#0c0a30';
          c.fillRect(-2400, -2400, W + 4800, H + 4800);
          workshop(c, t, s);
        });
      });
      ctx.restore();
    }
  },
};
void art; void trace; void circlePts; void ring; void turned; void orb; void at;
