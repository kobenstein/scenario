// 4.30 to 4.32 · The golden link that fell out of the chain spins, gets round and lands as a table, seen from exactly above. Twenty bosses roll in, twenty pairs of cuffs lie on the wood, and between them stands the question. Eight arms shoot up. Then the question changes, everybody looks at everybody, hands slide off the table, and at last a single arm goes up.
// The table and the people: s4_boardroom.mjs. Everything in px on the screen.
import { clamp, form, glide, H, lin, memo, mix, mixHex, P, plate, prng, rgba, s2, sh, spring, trace, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { angleOf, AWAY, boss, headOf, layCarpet, MIDDLE, pool, raisedArm, raisedShadow, RING, SEATS, sunStripes, tableShadow, tableTop, thingOf } from './s4_boardroom.mjs';
import { chainPicture, chainPlan, goldAt } from './s4_chain.mjs';
import { wayAt } from './s4_crossing.mjs';
import { goldLink, hang } from './s4_links.mjs';
import { snapshot } from './s4_tiles.mjs';

export function roundPlan(s) {
  const start = s.r('4.30');
  const said = (word) => ({ w: word, t: 0 });
  const line = (...list) => list.map(([w, t]) => ({ ...said(w), t }));
  return {
    start, come: start - 0.06, guest: s.w('companies who') - 0.24,
    question: [
      line(['MACHINES', s.w('machines to decide')], ['DECIDE,', s.w('decide without')]),
      line(['NO', s.w('without a human')], ['HUMAN', s.w('human yes')], ['YES,', s.w('yes in a')]),
      line(['IN', s.w('in a few')], ['A', s.w('in a few') + 0.09], ['FEW', s.w('few years')], ['YEARS?', s.w('few years') + 0.3]),
    ],
    eight: s.r('4.31'), hands: s.w('hands go') - 0.04, up: s.w('up', 0),
    ask: s.r('4.32'), all: [line(['ALL', s.w('all the safeguards')], ['SAFEGUARDS', s.w('safeguards ready')]), line(['READY?', s.w('ready and you')])],
    ready: s.w('ready and you'), get: s.w('get one'), one: s.w('get one') + 0.16, out: s.r('4.33'),
  };
}

// ── who does what ──
/** The eight, in the order in which they raise their arm */
const EIGHT = [6, 13, 2, 17, 8, 4, 12, 15];
const ONE = 0;
/** From seat 0 round both ways: seat 10 comes last */
const nth = (i) => Math.min(i, SEATS - i);
const PERSONAL = (() => { const random = prng(4320); return Array.from({ length: SEATS }, () => ({ phase: 7 * random(), late: random(), glance: random() < 0.5 ? -1 : 1, slow: 0.7 + 0.6 * random() })); })();
/** How far the arm of seat i is up */
export function raisedAt(t, p, i) {
  const k = EIGHT.indexOf(i);
  if (i === ONE) return t < p.get - 0.1 ? 0 : spring(t - p.get + 0.1, 2.1, 9.5);
  if (k < 0) return 0;
  const goes = p.hands + 0.082 * k;
  const falls = p.ask + 0.06 + 0.035 * ((k * 3) % 8);
  return (t < goes ? 0 : spring(t - goes, 2.3, 10)) * (1 - s2(lin(falls, falls + 0.42, t)));
}
/** How far the arms of seat i are drawn back from the table: at the second question one after the other takes his hands off */
const drawnBack = (t, p, i) => (i === ONE ? 0 : s2(lin(0, 0.5, t - p.ready - 0.3 - 0.62 * PERSONAL[i].late)));
/** Before the question comes, a machine glides once round on the carpet inside the ring, comes out from under the table and goes under it again. Where its middle is, in px */
const GUEST = { r: 54, long: 1.66, from: 0.66 * Math.PI, way: 1.72 * Math.PI };
function guestAt(t, p) {
  const u = lin(p.guest, p.guest + GUEST.long, t);
  const angle = GUEST.from + GUEST.way * mix(u, s2(u), 0.6);
  const far = 412 - 182 * s2(lin(0, 0.2, u)) * (1 - s2(lin(0.8, 1, u)));
  return [MIDDLE[0] + far * Math.cos(angle), MIDDLE[1] + far * Math.sin(angle)];
}
function guest(ctx, t, p) {
  if (t < p.guest || t > p.guest + GUEST.long) return;
  const [x, y] = guestAt(t, p);
  ctx.save();
  ctx.beginPath();
  ctx.arc(...MIDDLE, RING.in + 12, 0, 7);
  ctx.clip();
  form(ctx, (c) => c.ellipse(x + 15 * AWAY[0], y + 15 * AWAY[1], GUEST.r, GUEST.r, 0, 0, 7), rgba('#0a0828', 0.6));
  turbine(ctx, x, y, GUEST.r, { turn: 9 * t, blur: 0.3, lit: 1, glow: 0.9 });
  ctx.restore();
}
/** How far seat i has to turn his head to look at the guest, in radians. Everybody is a little late in his own way */
function lookAtGuest(t, p, i) {
  const [qx, qy] = guestAt(t - 0.05 - 0.09 * PERSONAL[i].late, p);
  const [hx, hy] = [Math.cos(angleOf(i)), Math.sin(angleOf(i))];
  const [dx, dy] = [qx - MIDDLE[0] - 600 * hx, qy - MIDDLE[1] - 600 * hy];
  return clamp(Math.atan2(hy * dx - hx * dy, -hx * dx - hy * dy), -0.95, 0.95);
}
/** Where he looks: at his neighbours, at the guest, at the arms that are up, and at last at the one */
function lookAtOthers(t, p, i) {
  const { phase, late, glance, slow } = PERSONAL[i];
  const follows = s2(lin(p.guest + 0.02 + 0.16 * late, p.guest + 0.32 + 0.16 * late, t)) * (1 - s2(lin(p.guest + GUEST.long - 0.1 + 0.2 * late, p.guest + GUEST.long + 0.3 + 0.2 * late, t)));
  if (follows > 0) return mix(0.1 * Math.sin(0.9 * slow * t + phase), lookAtGuest(t, p, i), follows);
  const idle = 0.1 * Math.sin(0.9 * slow * t + phase);
  const wonders = (i % 2 ? 1 : -1) * glide(t, [[p.guest + 2.1 + 0.4 * late, 0], [p.guest + 2.45 + 0.4 * late, 0.62], [p.guest + 3 + 0.5 * late, 0.55], [p.guest + 3.5 + 0.5 * late, 0]]); // what does the neighbour think of it?
  const eight = 0.42 * glance * s2(lin(p.hands + 0.15 + 0.3 * late, p.hands + 0.5 + 0.3 * late, t)) * (1 - s2(lin(p.ask - 0.1, p.ask + 0.35, t)));
  const start = p.all[0][1].t + 0.35 + 0.45 * late;
  const asks = glide(t, [[start, 0], [start + 0.34, 0.62 * glance], [start + 0.62, 0.62 * glance], [start + 1.05, -0.6 * glance], [start + 1.4, -0.6 * glance], [start + 1.75, 0]]);
  const to = i === ONE ? 0 : (i < 10 ? 1 : -1) * mix(0.75, 0.15, nth(i) / 10); // the way to seat 0
  const seen = s2(lin(p.one + 0.02 + 0.03 * nth(i), p.one + 0.4 + 0.03 * nth(i), t));
  return mix(idle + wonders + eight + (i === ONE ? 0.3 : 1) * asks, to, seen);
}

/** px that seat i is still away from the table */
const outAt = (t, p, i) => { const own = lin(0, 0.72, t - p.come - 0.085 * nth(i) - 0.02 * (i > 10)); return 560 * (1 - xo(own)) - 5 * Math.sin(Math.PI * clamp((own - 0.55) / 0.45)); };
const seated = (t, p) => Array.from({ length: SEATS }, (_, i) => i).filter((i) => outAt(t, p, i) < 555);
const armsUp = (t, p) => seated(t, p).map((i) => ({ i, q: raisedAt(t, p, i) })).filter(({ q }) => q > 0.004);
/** Cups, papers, telephones, and over them the long shadows of the arms that are up */
export function onTheTable(ctx, t, p) {
  for (const i of seated(t, p)) thingOf(ctx, i, outAt(t, p, i));
  const arms = armsUp(t, p);
  if (!arms.length) return;
  const SMALLER = 0.8; // so the page also holds what a turned camera sees beyond the edge of the picture
  const shade = snapshot('shadows on the round table', (c) => through(c, { near: SMALLER }, () => { for (const { i, q } of arms) raisedShadow(c, i, q); }));
  through(ctx, { near: 1 / SMALLER }, () => {
    ctx.globalAlpha *= 0.55;
    ctx.drawImage(shade, 0, 0, W, H);
  });
}
/** Everybody round the table. one = false: the single arm at the end is drawn by somebody else */
export function bosses(ctx, t, p, { one = true } = {}) {
  const seats = seated(t, p);
  const arms = armsUp(t, p);
  // what everybody does all the time: he breathes, sways a little, and every fifth drums with his fingers
  const alive = (i) => { const { phase } = PERSONAL[i]; return { out: outAt(t, p, i) + 2.2 * Math.sin(1.1 * t + phase), turn: 0.025 * Math.sin(0.7 * t + phase), beat: i % 5 === 1 ? Math.max(0, Math.sin(19 * t + phase)) * s2(lin(0.1, 0.3, Math.sin(0.9 * t + phase))) : 0 }; };
  const doing = (i) => ({ ...alive(i), back: drawnBack(t, p, i), look: lookAtOthers(t, p, i), nod: 0.5 * Math.sin(0.8 * t + 2 * PERSONAL[i].phase) });
  for (const i of seats) boss(ctx, i, { ...doing(i), without: arms.some((arm) => arm.i === i) ? -1 : 0 });
  for (const { i, q } of arms) {
    if (i === ONE && !one) continue;
    const goes = i === ONE ? p.get - 0.1 : p.hands + 0.082 * EIGHT.indexOf(i);
    const still = Math.abs(q - 1) < 0.004 && t > goes + 0.5;
    raisedArm(ctx, i, q, { ...alive(i), still, sway: 2.5 * Math.sin(1.7 * t + i) * s2(lin(goes + 0.4, goes + 1, t)) });
    // an arm on the table begins under his head, an arm that is up passes in front of it
    const under = 1 - s2(lin(0.06, 0.5, q));
    if (under > 0) {
      ctx.save();
      ctx.globalAlpha *= under;
      headOf(ctx, i, doing(i));
      ctx.restore();
    }
  }
}

// ── the words on the floor inside the ring ──
const CREAM = '#fff3d6';
/** Words that leave: they sink back into the carpet */
function leaving(ctx, t, from, draw) {
  const gone = s2(lin(from, from + 0.3, t));
  if (gone >= 1) return;
  ctx.save();
  ctx.globalAlpha *= 1 - gone;
  ctx.translate(MIDDLE[0], MIDDLE[1]);
  ctx.scale(1 - 0.07 * gone, 1 - 0.07 * gone);
  ctx.translate(-MIDDLE[0], -MIDDLE[1]);
  draw(ctx);
  ctx.restore();
}
function count(ctx, t, said, text, aside = 0) {
  const own = t - said;
  if (own <= 0) return;
  const size = 0.72 + 0.28 * spring(own, 2.4, 9);
  ctx.save();
  ctx.globalAlpha *= clamp(own / 0.14);
  ctx.translate(MIDDLE[0] + aside, MIDDLE[1]);
  ctx.scale(size, size);
  type(ctx, text, 0, 52, { size: 156, align: 'center', color: P.g1 });
  ctx.restore();
}
function writing(ctx, t, p) {
  if (t < p.eight + 0.35) leaving(ctx, t, p.eight - 0.02, (c) => p.question.forEach((line, n) => words(c, t, line, MIDDLE[0], MIDDLE[1] - 74 + 100 * n, { size: 78, align: 'center', color: CREAM })));
  if (t > p.eight && t < p.ask + 0.5) leaving(ctx, t, p.ask + 0.08, (c) => count(c, t, p.up - 0.16, '8 OF 20'));
  if (t > p.ask && t < p.one + 0.2) leaving(ctx, t, p.get - 0.2, (c) => p.all.forEach((line, n) => words(c, t, line, MIDDLE[0], MIDDLE[1] - 16 + 100 * n, { size: 86, align: 'center', color: CREAM })));
  count(ctx, t, p.one - 0.02, '1 OF 20', 62);
}

/** The whole picture from above. turn = how far the camera has turned, the words stay level all the same · one: as in bosses() */
export function roundPicture(ctx, t, p, { turn = 0, one = true } = {}) {
  layCarpet(ctx);
  pool(ctx, 0.75 + 0.25 * Math.sin(0.5 * t));
  guest(ctx, t, p);
  tableShadow(ctx);
  layTable(ctx);
  onTheTable(ctx, t, p);
  through(ctx, { turn: -turn }, () => writing(ctx, t, p));
  bosses(ctx, t, p, { one });
  sunStripes(ctx, t);
}
const TOP = 2 * RING.out + 20;
const layTable = (ctx) => ctx.drawImage(tableTop(), MIDDLE[0] - TOP / 2, MIDDLE[1] - TOP / 2, TOP, TOP);
/** Two slow movements of the camera: down to the table while they come, and a breath up when the arms come towards us */
export const nearness = (t, p) => glide(t, [[p.start + 0.12, 1], [p.question[0][0].t - 0.2, 1.035], [p.eight - 0.1, 1.05], [p.up + 0.1, 1.005], [p.all[1][0].t, 1.03], [p.one, 1.045], [p.out + 0.6, 1.02]]);
/** And the swing of the fallen link goes on in it: the whole room turns, slower and slower, and stands still when the one arm is up. In radians, never more than the carpet reaches */
const turning = (t, p) => glide(t, [[p.start - 0.9, -0.6], [p.start + 1.4, -0.455], [p.hands, -0.155], [p.one + 0.35, 0]]);
/** What draw() paints, through a camera that is so near and has turned so far round the middle of the table */
function through(ctx, { near = 1, turn = 0 }, draw) {
  ctx.save();
  ctx.translate(...MIDDLE);
  ctx.rotate(turn);
  ctx.scale(near, near);
  ctx.translate(-MIDDLE[0], -MIDDLE[1]);
  draw();
  ctx.restore();
}
export function roundTable(ctx, t, s) {
  const p = roundPlan(s);
  const turn = turning(t, p);
  through(ctx, { near: nearness(t, p), turn }, () => roundPicture(ctx, t, p, { turn }));
}

// ── the link becomes the table ──
/** At this share of the way we see the link exactly from its edge, and the table is then so small */
const [TURNS, SMALL] = [0.42, 0.5];
/** The tones of a golden bar from its shaded edge to its light, and the grain that lies on it */
const GOLD = [[0, P.g4], [0.3, '#b27a2e'], [0.55, P.g3], [0.8, P.g2], [1, P.g1]];
const goldTone = (share) => { const n = GOLD.findIndex(([at]) => at >= share); const [[a, from], [b, to]] = [GOLD[Math.max(0, n - 1)], GOLD[n]]; return mixHex(from, to, b > a ? (share - a) / (b - a) : 0); };
const grain = () => memo('grain on the golden ring', () => plate(1100, 1100, () => 0.5, [[0, '#2e1c10'], [1, '#fffbe2']], { grain: 1, step: 2, seed: 431 }));
/** A bent golden bar round an ellipse: rx, ry = its middle line, b = half its thickness, all in px */
function goldenHoop(ctx, x, y, rx, ry, b, turn) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const path = (grow) => Array.from({ length: 96 }, (_, n) => {
    const a = (n / 96) * 2 * Math.PI;
    const [ex, ey] = [rx * Math.cos(a), ry * Math.sin(a)];
    const [nx, ny] = [ry * Math.cos(a), rx * Math.sin(a)];
    const long = Math.hypot(nx, ny) || 1;
    const [px, py] = [ex + (grow * nx) / long, ey + (grow * ny) / long];
    return [x + px * cos - py * sin, y + px * sin + py * cos];
  });
  const shape = (c) => { trace(c, path(b)); if (ry > 1.05 * b) trace(c, path(-b).reverse()); };
  const middle = path(0);
  form(ctx, shape, P.g4, (c) => {
    c.lineJoin = 'round';
    for (let n = 0; n < 14; n++) { // from the broad dark line to the narrow bright one, each a little nearer to the light
      const share = n / 13;
      c.strokeStyle = goldTone(share);
      c.lineWidth = b * mix(1.96, 0.3, share);
      c.beginPath();
      trace(c, middle.map(([px, py]) => [px - 0.5 * share * b * AWAY[0], py - 0.5 * share * b * AWAY[1]]));
      c.stroke();
    }
    c.globalAlpha *= 0.5;
    c.globalCompositeOperation = 'overlay';
    c.drawImage(grain(), x - 550, y - 550);
  }, sh(x + rx + 2 * b, y + rx + 2 * b, x, y, '#5a3420', 0.7), sh(x - rx - 2 * b, y - rx - 2 * b, x - 0.2 * rx, y - 0.2 * rx, P.g0, 0.35));
}
/** The camera looks down after the falling link: the sky slides up and away, the dark ground runs on as the floor of the room. The link spins on its edge, and when we see its other side it is a round table */
export const linkIsTable = {
  k: 'fn', lead: 0.88, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u >= 1) return after(ctx);
    const old = chainPlan(s);
    const p = roundPlan(timesOf(s, '4.30', '4.33'));
    const start = p.start - 0.88;
    const down = 1080 * smooth(0, 0.74, u);
    const flat = smooth(TURNS, 0.94, u);
    // where the link is on the screen, and how it goes on from there
    const middle = [glide(u, [[0, 0], [0.5, 1]]), glide(u, [[0, 0], [0.62, 1]])];
    const spin = 5.4 * u ** 1.25;
    const link = goldAt(start, old);
    const fallen = 620 * u * (1 - smooth(0.05, 0.5, u)); // its own way down goes on for a moment
    // the sky slides away on a page of its own, below it the floor of the room begins, and there is no edge between them
    let see = null;
    const seam = Math.round(1080 - down);
    const strong = s2(lin(0, 0.2, u));
    const page = snapshot('the chain slides away', (c) => {
      chainPicture(c, t, old, { gold: (q, camera) => { see = camera; } }); // the falling link lies over both, it comes further down
      form(c, (q) => q.rect(-20, 620, W + 40, 460), null, sh(0, 1082, 0, 640, '#17144f', strong, 1.6));
    });
    const [near, turn] = [nearness(t, p), turning(t, p)];
    ctx.save();
    ctx.translate(0, seam);
    through(ctx, { near, turn }, () => layCarpet(ctx));
    ctx.restore();
    if (seam > 0) ctx.drawImage(page, 0, seam - 1080, W, H);
    form(ctx, (c) => c.rect(-20, seam, W + 40, 340), null, sh(0, seam - 2, 0, seam + 320, '#17144f', strong * (1 - smooth(0.5, 0.96, u)), 1.6));
    through(ctx, { near, turn }, () => pool(ctx, (0.75 + 0.25 * Math.sin(0.5 * t)) * smooth(0.6, 1, u)));
    const at = (metres) => { const [x, z] = wayAt(link.m - metres * Math.cos(link.tilt)); return see([x, link.high + metres * Math.sin(link.tilt), z]); };
    const [[x0, y0, k], [x1, y1], [x2, y2]] = [at(0), at(-12), at(12)];
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const tilt = angle + spin;
    const [x, y] = [mix(x0, MIDDLE[0], middle[0]), mix(y0, MIDDLE[1], middle[1]) + fallen];
    if (u < TURNS) {
      const size = mix(1, (RING.out * SMALL) / (33 * k), s2(u / TURNS));
      const edge = Math.cos((Math.PI / 2) * smooth(0, TURNS, u)); // it turns until we see only its edge
      const bare = s2(lin(0.17, 0.27, u)); // seen from its edge it is a bar with a real thickness, and the sign in it is gone
      ctx.save();
      ctx.globalAlpha *= bare;
      if (bare > 0) goldenHoop(ctx, x, y, 28.5 * k * size, 11.5 * k * size * edge, 4.5 * k * size, tilt);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= 1 - s2(lin(0.24, 0.36, u));
      const [cos, sin, ca, sa] = [Math.cos(spin), Math.sin(spin), Math.cos(angle), Math.sin(angle)];
      if (u < 0.36) hang(ctx, see, goldLink(true), link, wayAt, ([px, py]) => {
        const [along, up] = [(px - x0) * ca + (py - y0) * sa, (-(px - x0) * sa + (py - y0) * ca) * edge];
        const [ax, ay] = [along * ca - up * sa, along * sa + up * ca];
        return [x + size * (ax * cos - ay * sin), y + size * (ax * sin + ay * cos)];
      });
      ctx.restore();
    }
    if (u >= TURNS) {
      const open = Math.sin((Math.PI / 2) * smooth(TURNS - 0.02, 0.93, u));
      const now = mix(SMALL, 1, smooth(TURNS - 0.1, 0.98, u)) * near;
      const lifted = (58 + 420 * (1 - flat)) * near;
      const away = Math.atan2(AWAY[1], AWAY[0]) + turn; // the way of its shadow
      ctx.save(); // the shadow comes to meet it
      ctx.globalAlpha *= 0.62 * smooth(TURNS, 0.9, u);
      ctx.translate(x + lifted * Math.hypot(...AWAY) * Math.cos(away), y + lifted * Math.hypot(...AWAY) * Math.sin(away));
      ctx.rotate(tilt);
      ctx.scale(now, now * open);
      form(ctx, (c) => { c.arc(0, 0, RING.out - 4, 0, 2 * Math.PI); c.moveTo(RING.in + 4, 0); c.arc(0, 0, RING.in + 4, 0, -2 * Math.PI, true); }, '#0a0828');
      ctx.restore();
      const wood = smooth(0.72, 0.98, u); // the gold runs off the wood, only the edges stay golden
      if (wood > 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(tilt);
        ctx.scale(now, now * open);
        ctx.rotate(turn - tilt);
        ctx.drawImage(tableTop(), -TOP / 2, -TOP / 2, TOP, TOP);
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha *= 1 - wood;
      goldenHoop(ctx, x, y, ((RING.out + RING.in) / 2) * now, ((RING.out + RING.in) / 2) * now * open, ((RING.out - RING.in) / 2) * now, tilt);
      ctx.restore();
    }
    through(ctx, { near, turn }, () => {
      onTheTable(ctx, t, p);
      bosses(ctx, t, p);
      sunStripes(ctx, t, smooth(0.6, 1, u));
    });
  },
};
