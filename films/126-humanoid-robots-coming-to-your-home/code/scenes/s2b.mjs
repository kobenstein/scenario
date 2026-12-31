// Part 2b, 2.29 to 2.69: a butler in parts, two suitcases at your door, and what everybody wants to see: your home.
import { bk, clamp, form, glide, halo, kf, lin, morph, osc, mix, mixHex, P, ring, s2, sh, spring, xo, H, W } from '../../../../bausatz/index.mjs';
import { brush, brushHead } from '../lib/things.mjs';
import {
  atYourTub, BAR_AT, CAT_SEAT, EMPTY_RAIL, faceQuad, FACE, lastYear, legsAlone, marquee, overTheCarpet, POSTER, ROLLED, showStage, crateScene, CROWBAR, crowbar, curtain, faded, KIT, placed, pointBetween, TAKEN, veil, within,
} from '../lib/s2b_parts.mjs';
import { CELL, FOUR, part, sprueAt } from '../lib/sprue.mjs';

/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
const rise = (t, start, dur) => s2(lin(start, start + dur, t));
/** One pull on something heavy: fast on, slowly off */
const heaves = (t, starts) => Math.max(...starts.map((start) => (t < start ? 0 : s2(lin(start, start + 0.16, t)) * (1 - s2(lin(start + 0.3, start + 0.62, t))))));

/** 2.29, 2.30: you scrub, hold the brush back over your shoulder, and he takes it */
function tub(ctx, t, s, more = {}) {
  const long = said(s, '2.30', 'long');
  const give = rise(t, long - 0.12, 0.5);
  atYourTub(ctx, t, { work: 1 - give, give, reach: lin(long + 0.18, long + 0.95, t), ...more });
}

/** 2.31 to 2.34: the crate opens, a butler, in parts, a kit. gone = parts that have left the frame */
function crate(ctx, t, s, more = {}) {
  const start = s.r('2.31');
  const [falls, parts, some] = [said(s, '2.32', 'butler') - 0.62, said(s, '2.33', 'parts') + 0.02, s.r('2.34') - 0.12];
  const down = lin(falls, falls + 0.62, t);
  const landing = { legs: some + 0.85, arm: some + 1.02, cleaning: some + 1.19, hand: some + 1.36 };
  crateScene(ctx, t, {
    light: 0.55 + 0.45 * lin(start, falls, t), heave: heaves(t, [start + 0.5, start + 1.2, start + 1.95, falls - 0.18]), down, dusty: down < 1 ? -1 : t - falls - 0.62,
    broken: t < parts ? -1 : t - parts, grown: lin(some, some + 0.75, t), ups: Object.fromEntries(FOUR.map((name) => [name, lin(landing[name] - 0.52, landing[name], t)])),
    clicked: Object.fromEntries(FOUR.map((name) => [name, t - landing[name]])), ...more,
  });
}

/** 2.35: they stand, turn, strut to the side, and turn to you on "off". leave 0..1 = on their way to the poster */
function legsNow(t, s) {
  const [picked, off] = [said(s, '2.35', 'picked'), said(s, '2.35', 'off')];
  const go = s2(lin(picked - 0.1, off - 0.35, t));
  const x = mix(760, 1230, go);
  const walks = rise(t, picked - 0.15, 0.3) * (1 - rise(t, off - 0.5, 0.3));
  const bounce = 1 - Math.exp(-6 * Math.max(0, t - off)) * Math.cos(16 * Math.max(0, t - off));
  return { x: x + 0, yaw: 74 * walks, ph: (x - 760) / (0.32 * 1330), amp: walks, kick: t > off - 0.1 ? 0.8 * (1 - bounce) * lin(off - 0.1, off + 0.02, t) : 0 };
}
function vegas(ctx, t, s, more = {}) {
  const [las, start] = [said(s, '2.35', 'Las'), s.r('2.35')];
  const legs = legsNow(t, s);
  showStage(ctx, t, { legs, lights: 0.25 + 0.75 * lin(start + 0.3, las - 0.2, t), sign: lin(las - 0.12, las + 0.85, t), cam: [0.1 * (960 - legs.x), 0, 1.02 + 0.03 * lin(start, s.r('2.36'), t)], ...more });
}

/** 2.36, 2.37: last year's poster, then the base rolls out of it and you try to knock it over */
function poster(ctx, t, s, more = {}) {
  const [harder, over, lg] = [s.r('2.37'), said(s, '2.37', 'over'), said(s, '2.37', 'LG')];
  const out = lin(harder - 0.75, harder + 0.35, t);
  const near = 1 - s2(lin(harder - 0.95, harder + 0.1, t));
  lastYear(ctx, t, { out, push: t - over + 0.02, stand: s2(lin(over + 0.1, over + 0.6, t)), words: lin(lg - 0.1, lg + 0.6, t), curl: 0.8, cam: [near * 420, near * 60, 1 + 0.32 * near + 0.02 * Math.sin(t * 0.7)], ...more });
}

/** 2.38: letter by letter, and one rail stays empty */
function noDate(ctx, t, s, more = {}) {
  const [it, announced, your] = [s.r('2.38'), said(s, '2.38', 'announced'), said(s, '2.38', 'for')];
  marquee(ctx, t, { rows: [1, xo(lin(announced - 0.35, announced + 0.65, t)), xo(lin(your - 0.1, your + 0.6, t))], cam: [osc(t, 6, 1), 0, mix(1, 1.05, s2(lin(it, s.r('2.39'), t)))], ...more });
}

/** 2.39, 2.40: the arm is for sale, and it comes with a vacuum */
function arm(ctx, t, s, more = {}) {
  const [start, attached, vacuum, picks, socks] = [s.r('2.39'), s.r('2.40'), said(s, '2.40', 'vacuum'), said(s, '2.40', 'picks'), said(s, '2.40', 'socks')];
  const cut = attached - 0.22;
  overTheCarpet(ctx, t, {
    cut: t - cut, drop: lin(cut + 0.06, cut + 0.5, t), ride: t < cut + 0.5 ? 0 : 0.02 + 0.98 * lin(cut + 0.5, vacuum + 0.75, t),
    dive: lin(picks - 0.35, picks + 0.1, t), up: t < socks - 0.32 ? 0 : bk(lin(socks - 0.32, socks + 0.12, t), 0.9), ...more,
  });
}

/** The strip of light he stands on, as it was at the end of 2.37 */
const STAND = [[ROLLED.x - 330, ROLLED.y - 22], [ROLLED.x + 330, ROLLED.y - 22], [ROLLED.x + 40, ROLLED.y + 56], [ROLLED.x + 38, ROLLED.y + 55]];
const quadBetween = (a, b, u) => a.map((point, i) => pointBetween(point, b[i], u));

export default (T) => [
  { // 2.29, 2.30: fair enough
    id: '2.29', draw: tub,
    out: { // he lifts the brush out of the room, the camera goes up with it, and one floor higher it is the crowbar in your hand
      k: 'fn', lead: 0.42, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0.06, 0.8, u));
        ctx.save();
        ctx.translate(0, H * go);
        tub(ctx, t, s, { brushOn: false, lift: 0.0001 });
        ctx.restore();
        if (go > 0) {
          ctx.save();
          ctx.translate(0, H * (go - 1));
          crate(ctx, t, s, { bar: false });
          ctx.restore();
        }
        if (go > 0 && go < 1) { // the floor between the two storeys
          const y = H * go;
          form(ctx, (c) => c.rect(-20, y - 70, W + 40, 110), '#141b5c', sh(0, y - 70, 0, y - 20, '#4a4a9e', 0.9), sh(0, y + 40, 0, y - 20, '#070a22', 0.9));
        }
        const turn = (CROWBAR.roll + 180) * Math.PI / 180;
        const middle = [CROWBAR.x - 0.5 * CROWBAR.long * Math.cos(turn), CROWBAR.y - 0.5 * CROWBAR.long * Math.sin(turn)];
        const [x, y] = [mix(TAKEN.x, middle[0], go) - 90 * Math.sin(Math.PI * go), mix(TAKEN.y, middle[1], go)];
        const [roll, long] = [mix(TAKEN.roll, CROWBAR.roll + 180, go), mix(TAKEN.size * 0.86, CROWBAR.long, go)];
        const angle = roll * Math.PI / 180;
        if (u < 0.42) brush(ctx, x, y, TAKEN.size, { roll, l: 1, r: 0.3, shade: 0.5 });
        else {
          const loose = lin(0.42, 0.8, u); // the head never holds: it drops off, and the handle is a crowbar
          if (loose < 1) brushHead(ctx, x + 175 * Math.cos(angle) - 120 * loose, y + 175 * Math.sin(angle) + 1500 * loose * loose, 74, { roll: roll - 260 * loose, l: 1, r: 0.35, shade: 0.6 });
          crowbar(ctx, x + 0.5 * long * Math.cos(angle), y + 0.5 * long * Math.sin(angle), long, roll + 180, lin(0.46, 0.78, u));
        }
      },
    },
  },
  { // 2.31 to 2.34: the crate, the butler, the parts, the kit
    id: '2.31', draw: crate,
    out: { // part 1 is snipped off. The camera goes into its field, and the field is a stage
      k: 'fn', lead: 0.12, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const at = sprueAt(KIT.x, KIT.y, KIT.w);
        const [x, y] = at.cells.legs;
        const [w, h] = [CELL.w * at.k, CELL.h * at.k];
        const go = s2(lin(0.16, 0.94, u));
        const zoom = Math.exp(mix(0, Math.log(5.7), go));
        const centre = pointBetween([x, y], [960, 540], s2(lin(0, 0.62, go)));
        placed(ctx, centre, zoom, [x, y], (c) => crate(c, t, s, { gone: ['legs'] }));
        // the stage lies behind the field from the first moment on, its light goes up
        const field = [[centre[0] - w * zoom / 2, centre[1] - h * zoom / 2], [centre[0] + w * zoom / 2, centre[1] - h * zoom / 2], [centre[0] + w * zoom / 2, centre[1] + h * zoom / 2], [centre[0] - w * zoom / 2, centre[1] + h * zoom / 2]];
        const inner = mix(0.42, 1, go);
        within(ctx, field, (c) => faded(c, lin(0.04, 0.24, u), (q) => placed(q, pointBetween(centre, [960, 540], go), inner, [mix(760, 960, go), mix(560, 540, go)], (z) => vegas(z, t, s, { legs: null, spot: 760 }))));
        // the legs themselves: from the frame onto the stage
        const legs = legsNow(t, s);
        const size = mix(1015 * at.k, 1330 * 1.02, go);
        const hop = -70 * Math.sin(Math.PI * lin(0.2, 0.7, u));
        const goal = [960 + (legs.x - 960) * 1.02 + 0.1 * (960 - legs.x), 540 + (842 - 540) * 1.02];
        legsAlone(ctx, t, { ...legs, x: mix(x, goal[0], go), y: mix(y + 262 * at.k, goal[1], go) + hop, h: size, l: mix(1, 0.9, go), r: mix(0.35, 0.6, go), shade: 0.5 });
      },
    },
  },
  { // 2.35: only the legs
    id: '2.35', draw: vegas,
    out: { // they walk off and take the curtain with them. Behind it hangs last year's poster
      k: 'fn', lead: 0.5, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0.05, 0.92, u));
        const edge = mix(1230, 2420, go);
        const legs = { ...legsNow(t, s) };
        after(ctx);
        within(ctx, (c) => c.rect(edge - 60, -10, 2400, H + 20), (c) => vegas(c, t, s, { legs: null }));
        curtain(ctx, t, edge - 40);
        const turn = rise(u, 0, 0.16);
        legsAlone(ctx, t, { ...legs, x: 960 + (mix(1230, 2560, go) - 960) * 1.05 - 27, y: 842 + 14, h: 1330 * 1.05, yaw: mix(legs.yaw, 78, turn), ph: legs.ph + (edge - 1230) / (0.32 * 1330), amp: turn });
      },
    },
  },
  { // 2.36, 2.37: a year ago
    id: '2.36', draw: poster,
    out: { // the triangle he stands on folds up and is a marquee
      k: 'fn', lead: 0.3, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const [up, down] = [s2(lin(0, 0.5, u)), s2(lin(0.42, 1, u))];
        const big = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]];
        const cyan = '#2f9fc4';
        if (u < 0.5) {
          poster(ctx, t, s);
          const shape = quadBetween(STAND, big, up);
          form(ctx, shape, cyan, sh(0, shape[2][1], 0, shape[0][1], '#8fe6ff', 0.5));
          return;
        }
        const zoom = Math.exp(mix(Math.log(5.2), 0, down));
        const from = pointBetween([1240, 330], [960, 540], down);
        placed(ctx, [960, 540], zoom, from, (c) => noDate(c, t, s, { tint: [cyan, 1 - s2(lin(0.5, 0.86, u))] }));
      },
    },
  },
  { // 2.38: announced
    id: '2.38', draw: noDate,
    out: { // the empty rail comes nearer until it is the bar that part 2 hangs on
      k: 'fn', lead: 0.45, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 0.62, u));
        const zoom = Math.exp(mix(0, Math.log(9), go));
        const goal = [960, BAR_AT.y];
        const open = s2(lin(0.5, 0.92, u));
        if (u < 0.92) placed(ctx, pointBetween(EMPTY_RAIL, goal, go), zoom, EMPTY_RAIL, (c) => noDate(c, t, s));
        if (open > 0) { // from the bar the room rolls down
          const edge = BAR_AT.y + (H + 60) * open;
          within(ctx, (c) => c.rect(-20, -20, W + 40, edge + 20), (c) => arm(c, t, s, { drop: 0 }));
          if (open < 1) form(ctx, (c) => c.rect(-20, edge - 16, W + 40, 26), '#ffe9bd', sh(0, edge + 10, 0, edge - 12, '#a9713f', 0.8));
        }
      },
    },
  },
  { id: '2.39', draw: arm },
];
