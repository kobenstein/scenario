// Part 2b, 2.29 to 2.69: a butler in parts, two suitcases at your door, and what everybody wants to see: your home.
import { bk, clamp, rgba, even, form, scaled, halo, lin, osc, mix, mixHex, ring, s2, sh, xo, H, W } from '../../../../bausatz/index.mjs';
import { brush, brushHead } from '../lib/things.mjs';
import {
  atYourTub, BAR_AT, EMPTY_RAIL, lastYear, legsAlone, marquee, byInvitation, californiaSponge, foamWave, paintDoor, roommate, doorQuad, SPONGE,
  twoBaths, dashedGuest, HAND_BAR, lastBow, likeAJewel, lookingUp, OUTLINE, ROOMMATE, SITTING, SOFT_AT, softHandScene, STACK_TRAY, tray, WAITING,
  winterStreet, overTheCarpet, ROLLED, showStage, crateScene, CROWBAR, crowbar, curtain, faded, KIT, placed, pointBetween, TAKEN, veil, framed, cornered,
  BACK_OF, bothWays, coin, coinSlot, DOOR_CIRCLE, doorbell, EYEPIECE, flatStrip, FRESH, GREETER, inHisVisor, LAST_DOOR, LOOK_IN, newWallpaper,
  foldingSign, onItsPage, outWithHim, paperRoll, peeking, telescopes, throughYourHouse, rolledTray, TRAY_STOP, trayNow, YOUR_BED, YOUR_WINDOW,
} from '../lib/s2b_parts.mjs';
import { through, tipOver } from '../lib/s1a_parts.mjs';
import { LYING } from '../lib/hands_together.mjs';
import { hand, mixPose, POSE } from '../lib/hands.mjs';
import { CELL, coastSponge, FOUR, part, sprueAt } from '../lib/sprue.mjs';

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
const stageZoom = (t, s) => 1.02 + 0.03 * lin(s.r('2.35'), s.r('2.36'), t);
/** Where legs at x on the stage are on the screen, for legsAlone() */
const onScreen = (x, camera, zoom) => ({ x: 960 + (x - 960) * zoom + 0.1 * (960 - camera), y: 540 + (842 - 540) * zoom, h: 1330 * zoom });
function vegas(ctx, t, s, more = {}) {
  const [las, start] = [said(s, '2.35', 'Las'), s.r('2.35')];
  const legs = legsNow(t, s);
  showStage(ctx, t, { legs, lights: 0.25 + 0.75 * lin(start + 0.3, las - 0.2, t), sign: lin(las - 0.12, las + 0.85, t), cam: [0.1 * (960 - legs.x), 0, stageZoom(t, s)], ...more });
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

/** 2.41, 2.42: the sponge comes from California, and out of its foam comes the crew you have met */
function sponge(ctx, t, s, more = {}) {
  const [cal, cleaning, met] = [s.r('2.41'), said(s, '2.41', 'cleaning'), s.r('2.42')];
  const press = Math.max(...[cleaning - 0.75, cleaning + 0.35, met + 1.0].map((at) => (t < at ? 0 : s2(lin(at, at + 0.35, t)) * (1 - 0.8 * s2(lin(at + 0.5, at + 0.95, t))))));
  californiaSponge(ctx, t, { squeeze: press, grown: lin(cleaning - 0.6, cleaning + 0.5, t), pile: lin(cleaning + 0.1, met + 0.4, t), crew: lin(met - 0.1, met + 0.75, t), arrives: lin(Math.max(cal + 0.1, s.r('2.41') + 0.9), Math.max(cal + 0.1, s.r('2.41') + 0.9) + 0.55, t), cam: [-22 * lin(cal, met + 1.2, t), 0, 1 + 0.03 * s2(lin(cal, met + 1.2, t))], ...more });
}

const signSwing = (t, s) => { const since = t - s.r('2.44') - 0.45; return 0.12 * Math.exp(-3 * Math.max(0, since)) * Math.sin(12 * since) * lin(-0.05, 0.05, since); };
/** 2.43, 2.44: by invitation only. Two of them, fifty dollars an hour, and the people inside */
function invited(ctx, t, s, more = {}) {
  const [two, will, fifty, people] = [said(s, '2.43', 'two'), said(s, '2.43', 'will'), said(s, '2.43', 'fifty'), s.r('2.44')];
  const sprung = (at) => (t < at ? 0 : 1 - Math.exp(-7 * (t - at)) * Math.cos(15 * (t - at)));
  byInvitation(ctx, t, {
    near: 1 - s2(lin(will - 0.2, will + 1.15, t)), steps: [lin(two - 0.5, two + 0.45, t), lin(two - 0.3, two + 0.65, t)], meters: [sprung(fifty - 0.12), sprung(fifty + 0.1)],
    dollars: 50 * xo(lin(fifty, fifty + 0.55, t)), lean: lin(people - 0.35, people + 0.35, t), sign: lin(people + 0.12, people + 0.5, t), swing: signSwing(t, s), ...more,
  });
}

const shutting = (t, s) => lin(s.r('2.46') - 0.32, s.r('2.46') + 0.06, t); // the door falls shut behind them
/** 2.45: two people without robots. They are done, he is still looking */
function sameBath(ctx, t, s, more = {}) {
  const [same, faster] = [said(s, '2.45', 'same'), said(s, '2.45', 'faster')];
  twoBaths(ctx, t, { gone: lin(faster - 0.45, faster + 0.35, t), shut: shutting(t, s), same: lin(same - 0.65, same - 0.1, t), ...more });
}

/** 2.46 to 2.49: one thing happens on every sentence */
function twoSuitcases(ctx, t, s, more = {}) {
  const [dollars, one, met, turing, nobody, is] = [said(s, '2.46', 'dollars'), said(s, '2.46', 'one'), s.r('2.47'), s.r('2.48'), said(s, '2.49', 'nobody'), said(s, '2.49', 'is')];
  const out = lin(is - 0.25, is, t);
  roommate(ctx, t, {
    tag: s2(lin(dollars - 0.1, dollars + 0.5, t)), sweep: lin(one - 0.2, one + 1.1, t) * 1.4 - 0.2, turn: mix(-0.4, -1.15, s2(lin(met - 0.05, met + 0.6, t))) + 0.35 * s2(lin(turing, turing + 0.6, t)), wave: s2(lin(met + 0.55, met + 0.95, t)) * (1 - s2(lin(turing + 0.5, turing + 0.9, t))),
    name: lin(turing - 0.1, turing + 0.3, t), line: t < turing + 0.2 ? null : { grown: s2(lin(turing + 0.2, turing + 0.95, t)), fallen: lin(nobody, nobody + 0.55, t) }, eyes: 1 - out, cyan: lin(is + 0.15, is + 0.5, t), words: lin(is + 0.1, is + 0.45, t),
    cam: [0, 0, 1 + 0.025 * s2(lin(s.r('2.46') + 0.5, s.r('2.50'), t))], ...more,
  });
}

/** 2.50, 2.51: the street from above. The first ones, and everyone else */
function street(ctx, t, s, more = {}) {
  const [first, out, every] = [said(s, '2.50', 'first'), said(s, '2.50', 'out'), s.r('2.51')];
  const go = s2(lin(every - 0.2, every + 1.2, t));
  const zoom = Math.exp(mix(Math.log(mix(0.93, 0.98, lin(first, every, t))), Math.log(0.72), go)) * mix(1, 1.05, s2(lin(every + 1.2, every + 2.3, t)));
  winterStreet(ctx, t, { cam: [mix(0, WAITING.x - 10, go), mix(0, WAITING.y + 70, go), zoom], words: lin(first - 0.1, first + 0.4, t), hugs: t - out, ...more });
}

/** 2.52: the hand */
const jewel = (ctx, t, s, more = {}) => likeAJewel(ctx, t, { turned: s2(lin(s.r('2.52') + 0.1, s.r('2.53') + 0.1, t)), cam: [0, 0, 1 + 0.03 * lin(s.r('2.52'), s.r('2.53'), t)], ...more });

/** 2.53, 2.54: both look up at you, one of them wags */
function company(ctx, t, s, more = {}) {
  const [people, included, you] = [s.r('2.54'), said(s, '2.54', 'included'), said(s, '2.53', 'you')];
  const near = s2(lin(you, included + 0.3, t));
  const after = Math.max(0, t - included - 0.3);
  lookingUp(ctx, t, { door: lin(people - 0.25, people + 0.3, t), sign: lin(included - 0.15, included + 0.25, t), swing: 0.1 * Math.exp(-3 * after) * Math.sin(12 * after), cam: [60 * near, 6 * near, 1 + 0.06 * near], ...more });
}

/** 2.55 to 2.57: thirteen thousand orders, not one chore. You press, nothing presses back */
function softHand(ctx, t, s, more = {}) {
  const [at, counted, thirteen, orders, hold] = [s.r('2.55'), said(s, '2.55', 'counted'), said(s, '2.55', 'thirteen'), said(s, '2.55', 'orders'), s.r('2.56')];
  const slides = { brush: 444.95 - 441.41, sponge: 445.62 - 441.41, sock: 446.3 - 441.41 };
  const closed = hold + 1.62;
  softHandScene(ctx, t, {
    queue: lin(at - 0.4, orders, t) ** 0.8, cyan: 1 - s2(lin(at + 0.3, thirteen + 0.2, t)), count: 13000 * s2(lin(thirteen - 0.5, orders - 0.1, t)), words: lin(counted, counted + 0.4, t) * (1 - s2(lin(hold - 0.25, hold + 0.2, t))),
    things: Object.fromEntries(Object.entries(slides).map(([name, start]) => [name, lin(at + start, at + start + 1.15, t)])),
    out: lin(hold - 0.25, hold + 0.4, t), lamp: s2(lin(hold - 0.15, hold + 0.55, t)), yours: lin(hold - 0.15, closed, t), squeeze: t > closed ? 0.6 * Math.sin((t - closed) * 3.4) : 0,
    cam: [0, -10 * s2(lin(at, hold, t)), 1 + 0.03 * s2(lin(at + 0.5, hold, t))], ...more,
  });
}

/** 2.58: he bows, and that was that */
function butler(ctx, t, s, more = {}) {
  const [twenty, not] = [said(s, '2.58', 'twenty'), said(s, '2.58', "isn't")];
  lastBow(ctx, t, { bow: lin(Math.max(twenty + 0.62, s.r('2.58') + 1.1), not - 0.02, t), apart: t - not - 0.05, ...more });
}

/** 2.59, 2.60: the tray hits the frame of your door, the bell rings, and you answer it */
const rolling = (t, s) => { const hit = said(s, '2.59', 'doorbell') + 0.02; return TRAY_STOP + 900 * Math.max(0, hit - t); };
function bell(ctx, t, s, more = {}) {
  const [hit, answer] = [said(s, '2.59', 'doorbell') + 0.02, s.r('2.60')];
  doorbell(ctx, t, {
    rollX: rolling(t, s), hit: t - hit, year: lin(said(s, '2.59', 'year') - 0.05, said(s, '2.59', 'year') + 0.4, t), pull: rise(t, answer - 0.28, 0.22), open: lin(answer - 0.12, answer + 0.72, t),
    stepUp: rise(t, answer + 0.1, 0.6), greet: rise(t, answer + 0.35, 0.55), rim: 1 - lin(answer - 0.55, answer - 0.14, t), cam: [0, 0, 1 + 0.02 * lin(hit, s.r('2.61'), t)], ...more,
  });
}

/** 2.61, 2.62: they lean, each in his own way, to look past you into your home */
function robots(ctx, t, s, more = {}) {
  peeking(ctx, t, { peek: lin(said(s, '2.61', 'missing') - 0.1, said(s, '2.61', 'missing') + 0.9, t), near: s2(lin(s.r('2.62') - 0.35, s.r('2.63') + 0.25, t)), ...more });
}

/** 2.63: a fresh strip is brushed on, and the next one already comes down */
function wallpaper(ctx, t, s, more = {}) {
  const every = said(s, '2.63', 'every');
  newWallpaper(ctx, t, { u: lin(s.r('2.63') + 0.1, every - 0.1, t), next: lin(every - 0.1, s.r('2.64') - 0.25, t), ...more });
}

/** 2.64: the dog has your sock, and the camera runs after him. into 0..1 = the camera sinks into the blanket */
const RIDE = [[0, [470, -330, 1.5, -0.12]], [0.2, [1010, -680, 1.45, -0.12]], [0.42, [1960, -1190, 1.24, -0.07]], [0.7, [2620, -1390, 1.07, -0.01]], [1, [3230, -1430, 1, 0]]];
function ride(ctx, t, s, { into = 0, ...more } = {}) {
  const [start, bed] = [s.r('2.64') - 0.25, said(s, '2.64', 'unmade') + 0.1];
  const u = lin(start, bed, t);
  const at = RIDE[0][1].map((_, i) => glideOver(RIDE.map(([when, value]) => [when, value[i]]), u));
  const close = [YOUR_BED.x - 60, YOUR_BED.y - 40, 7, 0];
  const cam = into > 0 ? [mix(at[0], close[0], s2(into * 1.4 > 1 ? 1 : into * 1.4)), mix(at[1], close[1], s2(into * 1.4 > 1 ? 1 : into * 1.4)), Math.exp(mix(Math.log(at[2]), Math.log(close[2]), into)), mix(at[3], 0, into)] : at;
  throughYourHouse(ctx, t, { way: u < 0.42 ? 0.1 + 0.32 * (u / 0.42) : 0.42 + 0.58 * ((u - 0.42) / 0.58), since: t < bed ? -1 : t - bed, cam, ...more });
}
/** Smooth through all the points [when, value]: no stop at any of them */
function glideOver(points, u) {
  const i = Math.max(0, Math.min(points.length - 2, points.findIndex(([when], k) => k > 0 && u <= when) - 1));
  const slope = (k) => (k <= 0 || k >= points.length - 1 ? 0 : (points[k + 1][1] - points[k - 1][1]) / (points[k + 1][0] - points[k - 1][0]));
  const [[a, from], [b, to]] = [points[i], points[i + 1]];
  const [w, v] = [b - a, clamp((u - a) / (b - a))];
  return (2 * v ** 3 - 3 * v * v + 1) * from + (v ** 3 - 2 * v * v + v) * w * slope(i) + (3 * v * v - 2 * v ** 3) * to + (v ** 3 - v * v) * w * slope(i + 1);
}

/** 2.65: with every bath his brush holds longer, in the last one it sits tight */
function baths(ctx, t, s, more = {}) {
  const [every, robot, could, better] = [s.r('2.65'), said(s, '2.65', 'robot'), said(s, '2.65', 'could'), said(s, '2.65', 'better')];
  const at = [[every + 0.5, 1], [robot + 0.02, 2], [could + 0.3, 3]].reduce((sum, [when]) => sum + s2(lin(when, when + 0.55, t)), 0);
  const lost = [every + 0.42, robot + 0.02]; // the head flies in the first bath and once more in the second, then it holds
  const off = lost.map((when) => t - when).filter((d) => d >= 0 && d < 0.42)[0] ?? -1;
  inHisVisor(ctx, t, { baths: at, scrub: (t - every) * 1.5, off, tight: lin(could, better, t), zoom: 1, ...more });
}

/** 2.66: one telescope after another turns round to your window */
function scopes(ctx, t, s, more = {}) {
  telescopes(ctx, t, { turned: lin(said(s, '2.66', 'people') + 0.1, said(s, '2.66', 'yours') + 0.15, t), drift: lin(s.r('2.66'), s.r('2.67'), t), ...more });
}

/** 2.67: the coin goes in, clack */
function slot(ctx, t, s, more = {}) {
  const clack = said(s, '2.67', 'money') + 0.12;
  coinSlot(ctx, t, { coin: lin(s.r('2.67') + 0.1, clack, t), clack: t - clack, cam: [0, 0, 1 + 0.02 * lin(s.r('2.67'), s.r('2.68'), t)], ...more });
}

/** 2.68: into your hall, out into the open, and back once more */
function swing(ctx, t, s, more = {}) {
  const [opens, both] = [said(s, '2.68', 'open'), said(s, '2.68', 'both')];
  const into = rise(t, opens - 0.05, 0.6);
  const out = rise(t, both + 0.02, 0.75);
  const back = rise(t, s.r('2.69') - 0.42, 0.8);
  bothWays(ctx, t, { open: into * 0.97 - out * 1.9 + back * 1.9, inward: into, outward: lin(0.45, 1, out), ...more });
}

/** 2.69: he goes, and the colours of your rooms go with him */
function leaves(ctx, t, s, more = {}) {
  const start = s.r('2.69');
  outWithHim(ctx, t, { gone: 0.9 * lin(start - 0.7, start + 3.4, t), spill: rise(t, said(s, '2.69', 'leaves'), 0.7), cam: [0, 0, 1], ...more });
}

/** Zooming out of a spot, from `most` times to 1: the middle of the camera */
const outOf = (spot, zoom, most) => spot.map((v, i) => v + (([960, 540][i] - v) / zoom) * ((most - zoom) / (most - 1)));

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
        const turn = (CROWBAR.roll + 180) * Math.PI / 180;
        const goal = [CROWBAR.x - 0.5 * CROWBAR.long * Math.cos(turn), CROWBAR.y - 0.5 * CROWBAR.long * Math.sin(turn)];
        const carried = () => [mix(TAKEN.x, goal[0], go) - 90 * Math.sin(Math.PI * go), mix(TAKEN.y, goal[1], go)];
        const turned = () => mix(TAKEN.roll, CROWBAR.roll + 180, go);
        const loose = lin(0.42, 0.8, u); // the head never holds: it drops off, and the handle is a crowbar
        const inYourHand = (c) => {
          const [[x, y], roll, long] = [carried(), turned(), mix(TAKEN.size * 0.86, CROWBAR.long, go)];
          const angle = roll * Math.PI / 180;
          if (loose < 1) brushHead(c, x + 175 * Math.cos(angle) - 120 * loose, y + 175 * Math.sin(angle) + 1500 * loose * loose, 74, { roll: roll - 260 * loose, l: 1, r: 0.35, shade: 0.6 });
          crowbar(c, x + 0.5 * long * Math.cos(angle), y + 0.5 * long * Math.sin(angle), long, roll + 180, lin(0.46, 0.78, u));
        };
        ctx.save();
        ctx.translate(0, H * go);
        tub(ctx, t, s, { brushOn: false, lift: 0.0001, held: (c) => { c.save(); c.translate(0, -H * go); brush(c, ...carried(), TAKEN.size, { roll: turned(), l: 1, r: 0.3, shade: 0.5 }); c.restore(); } });
        ctx.restore();
        if (go > 0) {
          ctx.save();
          ctx.translate(0, H * (go - 1));
          crate(ctx, t, s, { bar: u >= 0.8 ? true : u < 0.68 ? false : (c) => { c.save(); c.translate(0, H * (1 - go)); inYourHand(c); c.restore(); } });
          ctx.restore();
        }
        if (go > 0 && go < 1) { // the floor between the two storeys
          const y = H * go;
          form(ctx, (c) => c.rect(-20, y - 70, W + 40, 110), '#141b5c', sh(0, y - 70, 0, y - 20, '#4a4a9e', 0.9), sh(0, y + 40, 0, y - 20, '#070a22', 0.9));
        }
        // under his fingers first, then free in the air, then under yours
        if (u >= 0.1 && u < 0.42) brush(ctx, ...carried(), TAKEN.size, { roll: turned(), l: 1, r: 0.3, shade: 0.5 });
        else if (u >= 0.42 && u < 0.68) inYourHand(ctx);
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
        placed(ctx, centre, zoom, [x, y], (c) => crate(c, t, s, { gone: ['legs'], snip: lin(0, 0.12, u) }));
        // the stage lies behind the field from the first moment on, its light goes up
        const field = [[centre[0] - w * zoom / 2, centre[1] - h * zoom / 2], [centre[0] + w * zoom / 2, centre[1] - h * zoom / 2], [centre[0] + w * zoom / 2, centre[1] + h * zoom / 2], [centre[0] - w * zoom / 2, centre[1] + h * zoom / 2]];
        const inner = mix(0.42, 1, go);
        framed(ctx, field, (c) => faded(c, lin(0.04, 0.24, u), (q) => placed(q, pointBetween(centre, [960, 540], go), inner, [mix(760, 960, go), mix(560, 540, go)], (z) => vegas(z, t, s, { legs: null, spot: 760, shadow: { x: 760, a: s2(lin(0.6, 1, u)) } }))));
        // the legs themselves: from the frame onto the stage
        const legs = legsNow(t, s);
        const goal = onScreen(legs.x, legs.x, stageZoom(t, s));
        const size = mix(1015 * at.k, goal.h, go);
        const hop = -70 * Math.sin(Math.PI * lin(0.2, 0.7, u));
        cornered(ctx, (c) => legsAlone(c, t, { ...legs, x: mix(x, goal.x, go), y: mix(y + 262 * at.k, goal.y, go) + hop, h: size, l: mix(1, 0.9, go), r: mix(0.35, 0.6, go), shade: mix(0.55, 0.5, go), crouch: 0.03 * go }));
      },
    },
  },
  { // 2.35: only the legs
    id: '2.35', draw: vegas,
    out: { // they walk off and take the curtain with them. Behind it hangs last year's poster
      k: 'fn', lead: 0.5, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0.05, 0.92, u));
        const edge = mix(-420, 2900, go); // the curtain catches up with them and takes them along
        const x = Math.max(1230, edge + 90);
        const legs = { ...legsNow(t, s) };
        after(ctx);
        framed(ctx, (c) => c.rect(edge - 60, -10, 2400, H + 20), (c) => vegas(c, t, s, { legs: null, spot: legs.x, shadow: { x: 1230, a: 1 - s2(lin(0.3, 0.45, u)) } }));
        curtain(ctx, t, edge - 40);
        const turn = rise(u, 0.24, 0.24);
        cornered(ctx, (c) => legsAlone(c, t, { ...legs, ...onScreen(x, legs.x, stageZoom(t, s)), yaw: mix(legs.yaw, 78, turn), ph: legs.ph + (x - 1230) / (0.32 * 1330), amp: turn }));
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
          faded(ctx, lin(0, 0.16, u), (c) => form(c, shape, cyan, sh(0, shape[2][1], 0, shape[0][1], '#8fe6ff', 0.5)));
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
          framed(ctx, (c) => c.rect(-20, -20, W + 40, edge + 20), (c) => arm(c, t, s, { drop: 0 }));
          if (open < 1) form(ctx, (c) => c.rect(-20, edge - 16, W + 40, 26), '#ffe9bd', sh(0, edge + 10, 0, edge - 12, '#a9713f', 0.8));
        }
      },
    },
  },
  { // 2.39, 2.40: the arm
    id: '2.39', draw: arm,
    out: { // the sock crumples, swells until it is everywhere, and what is left is a sponge
      k: 'fn', lead: 0.3, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const [swell, back] = [s2(lin(0.12, 0.5, u)), s2(lin(0.5, 1, u))];
        const start = [765, 640];
        if (u < 0.5) arm(ctx, t, s, { sockOn: u < 0.16, crush: s2(lin(0, 0.16, u)), freed: lin(0, 0.2, u) });
        if (u >= 0.12) {
          const h = u < 0.5 ? Math.exp(mix(Math.log(150), Math.log(8200), swell)) : Math.exp(mix(Math.log(8200), Math.log(SPONGE.h), back));
          const [x, y] = u < 0.5 ? [mix(start[0], 1500, swell), mix(start[1], 440, swell)] : [mix(1500, SPONGE.x, back), mix(440, SPONGE.y, back)];
          const itself = (c, pressed = 0) => coastSponge(c, x, y, h, { squeeze: pressed + 0.5 * Math.sin(Math.PI * lin(0.86, 1, u)), wet: u < 0.5 ? 0.3 : 1, thick: [66, 40], rot: 0.5 * (1 - swell) });
          if (u < 0.5) cornered(ctx, (c) => itself(c), 0.25); else sponge(ctx, t, s, { bare: itself });
        }
      },
    },
  },
  { // 2.41, 2.42: the sponge
    id: '2.41', draw: sponge,
    out: { // the foam swallows everything and runs off again. Under it lies the card on your mat
      k: 'fn', lead: 0.35, dur: 1.15,
      fn(ctx, u, before, after, t) {
        if (u < 0.46) before(ctx); else after(ctx);
        foamWave(ctx, t, u < 0.46 ? s2(lin(0, 0.44, u)) : 1 - s2(lin(0.48, 1, u)));
      },
    },
  },
  { // 2.43, 2.44: the invitation
    id: '2.43', draw: invited,
    out: { // the sign folds up and is the wall between two baths, which push the porch aside
      k: 'fn', lead: 0.3, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const [turn, open] = [s2(lin(0, 0.45, u)), s2(lin(0.36, 1, u))];
        for (const side of [-1, 1]) framed(ctx, (c) => c.rect(side < 0 ? -10 : 960 + open * 980, -10, side < 0 ? 970 - open * 980 : 980, H + 20), (c) => { c.translate(side * open * 980, 0); invited(c, t, s, u > 0 ? { sign: 0 } : {}); });
        if (open > 0) framed(ctx, (c) => c.rect(960 - 980 * open, -10, 1960 * open, H + 20), (c) => after(c));
        if (u > 0 && u < 1) cornered(ctx, (page) => faded(page, 1 - lin(0.88, 1, u), (wall) => scaled(wall, 960, mix(635, 621, turn), 1, (c) => {
          const [w, h] = [mix(900, 830, turn), mix(150, 60, turn)];
          form(c, (q) => q.roundRect(-w / 2, -h / 2, w, h, 22 * (1 - turn)), mixHex('#fff3d2', '#6f7fd8', turn), sh(0, h / 2, 0, h / 2 - 26, mixHex('#d1a9bc', '#c9d4ff', turn), 0.8), sh(-w / 2, 0, -w / 2 + 40, 0, mixHex('#d1a9bc', '#26348c', turn), 0.7));
          faded(c, 1 - lin(0.02, 0.6, turn), (q) => foldingSign(q, 0, -75, 900, 'PEOPLE INCLUDED', { size: 78, chains: 0, swing: signSwing(t, s) })); // the sign itself, until it is a wall
        }, -Math.PI / 2 * turn)), 0.24);
      },
    },
  },
  { // 2.45: two people, no robots
    id: '2.45', draw: sameBath,
    out: { // into the door that has just shut. It opens again, and it is your front door
      k: 'fn', lead: 0.3, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const [go, back] = [s2(lin(0.12, 0.46, u)), s2(lin(0.42, 1, u))];
        const all = [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]];
        if (u < 0.44) {
          sameBath(ctx, t, s);
          if (u > 0) faded(ctx, lin(0, 0.05, u), (page) => cornered(page, (c) => paintDoor(c, quadBetween(doorQuad(shutting(t, s)), all, go)), 0.24));
          return;
        }
        const zoom = Math.exp(mix(Math.log(17), 0, back));
        const from = [1310, 634];
        const at = pointBetween([960, 540], from, back);
        placed(ctx, at, zoom, from, (c) => {
          twoSuitcases(c, t, s);
          const wide = 1 - s2(lin(0.5, 0.94, u));
          if (wide > 0.01) paintDoor(c, [[1253, 518], [1253 + 114 * wide, 518 + 5 * Math.sin(Math.PI * wide)], [1253 + 114 * wide, 750 + 16 * Math.sin(Math.PI * wide)], [1253, 750]]);
        });
      },
    },
  },
  { // 2.46 to 2.49: thumbnail C
    id: '2.46', draw: twoSuitcases,
    out: { // he is only an outline. The camera rises over your roof until the street lies below
      k: 'fn', lead: 0.45, dur: 1.3,
      fn(ctx, u, before, after, t, s) {
        const line = mix(H + 20, ROOMMATE.y - ROOMMATE.h - 60, s2(lin(0, 0.3, u)));
        const old = (c) => {
          if (u <= 0) return before(c);
          framed(c, [[-20, -20], [W + 20, -20], [W + 20, line], [-20, line]], (q) => twoSuitcases(q, t, s));
          framed(c, [[-20, line], [W + 20, line], [W + 20, H + 20], [-20, H + 20]], (q) => { twoSuitcases(q, t, s, { him: false }); dashedGuest(q, ROOMMATE.x, ROOMMATE.y, ROOMMATE.h, { colour: '#fff3d0', wide: 9, march: t }); });
        };
        tipOver(ctx, lin(0.24, 1, u), old, after);
      },
    },
  },
  { // 2.50, 2.51: the street
    id: '2.50', draw: street,
    out: { // his outline beside you opens, and its dashed line pulls straight: the bar part 4 hangs on
      k: 'fn', lead: 0.6, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const cam = { zoom: 0.72 * 1.05, x: WAITING.x - 10, y: WAITING.y + 70 };
        const onScreen = ([px, py]) => [960 + (WAITING.x + 96 + px * 0.27 - cam.x) * cam.zoom, 540 + (WAITING.y + 26 - py * 0.27 - cam.y) * cam.zoom];
        const opens = s2(lin(0, 0.52, u)) ** 1.4;
        const ring = even([...OUTLINE, OUTLINE[0]], 120).map(onScreen);
        const middle = onScreen([0, -500]);
        const big = ring.map(([x, y]) => { const k = Math.exp(3.1 * opens); return [mix(middle[0], 960, opens) + (x - middle[0]) * k, mix(middle[1], 540, opens) + (y - middle[1]) * k]; });
        before(ctx);
        if (u <= 0) return;
        const pulls = s2(lin(0.42, 0.78, u));
        const inside = (c) => jewel(c, t, s, { grown: lin(0.62, 1, u), letters: lin(0.86, 1, u), bar: u >= 0.84 });
        const comes = (c) => faded(c, lin(0, 0.16, u), inside);
        if (opens < 1) framed(ctx, big, comes); else inside(ctx);
        const [[x0, y], [x1]] = HAND_BAR;
        const bar = big.map((_, i) => { const v = i / 120; const w = v < 0.25 ? 0.5 + 2 * v : v < 0.75 ? 1 - 2 * (v - 0.25) : 2 * (v - 0.75); return [mix(x0, x1, w), y]; });
        if (u < 0.84) { // the line itself
          ctx.save();
          ctx.globalAlpha *= lin(0, 0.08, u);
          ctx.beginPath();
          big.map((point, i) => pointBetween(point, bar[i], pulls)).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.lineWidth = mix(3.4, 12, opens) + 100 * s2(lin(0.66, 0.84, u));
          ctx.strokeStyle = mixHex('#fff3d0', '#5a78e8', lin(0.6, 0.76, u));
          const full = lin(0.6, 0.78, u);
          if (full < 1) ctx.setLineDash([mix(9, 60, opens), mix(6, 42, opens) * (1 - full)]);
          ctx.stroke();
          ctx.restore();
        }
      },
    },
  },
  { // 2.52: the hand from China
    id: '2.52', draw: jewel,
    out: { // the frame folds away, the hand sinks to the floor of your hall, and there she sits
      k: 'fn', lead: 0.1, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const dark = s2(lin(0.2, 0.46, u));
        const sinks = s2(lin(0.24, 0.8, u));
        if (u < 0.52) jewel(ctx, t, s, { fold: lin(0, 0.4, u), handToo: u < 0.24, slip: lin(0, 0.24, u), cast: 1 - lin(0, 0.22, u), letters: 1 });
        if (u > 0.34) faded(ctx, s2(lin(0.34, 0.52, u)), (c) => onItsPage(c, (q) => company(q, t, s, { lit: mix(0.28, 1, s2(lin(0.5, 1, u))) })));
        veil(ctx, '#0a1244', 0.5 * dark * (1 - s2(lin(0.46, 0.78, u))));
        if (u >= 0.24 && u < 0.86) {
          const { her } = SITTING;
          const k = (1.03 - 1) * lin(s.r('2.52'), s.r('2.53'), t) + 1;
          const goal = [her.x + 0.12 * her.h, her.y - 0.012 * her.h, 0.12 * her.h];
          const [x, y, size] = [mix(960 + 30 * k, goal[0], sinks), mix(540 + 40 * k, goal[1], sinks), Math.exp(mix(Math.log(720 * k), Math.log(goal[2]), sinks))];
          hand(ctx, x, y, size, { ...LYING, elbow: [x - 1.15 * size, mix(y - 24, y - 1.2 * size, sinks)], l: mix(0.95, 0.4, sinks), r: mix(0.12, 1, sinks), top: 0.6, shade: 0.85 });
        }
      },
    },
  },
  { // 2.53, 2.54: company
    id: '2.53', draw: company,
    out: { // into the little door: what burns in there breaks into points of light, and they stand in line
      k: 'fn', lead: 0.3, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 0.62, u));
        const { her } = SITTING;
        const spot = [960 + 60 + (her.x - 0.078 * her.h - 960) * 1.06, 540 + 6 + (her.y - 0.392 * her.h - 540) * 1.06];
        const zoom = Math.exp(go * Math.log(32));
        if (u < 0.62) placed(ctx, pointBetween(spot, [960, 540], go), zoom, spot, (c) => company(c, t, s));
        const [w, h] = [124, 186].map((v) => v * 0.56 * 1.06 * zoom);
        const mid = pointBetween(spot, [960, 540], go);
        const a = 0.34;
        const corner = (dx, dy) => [mid[0] + dx * Math.cos(a) - dy * Math.sin(a), mid[1] + dx * Math.sin(a) + dy * Math.cos(a)];
        const hole = [corner(-w / 2, -h / 2), corner(w / 2, -h / 2), corner(w / 2, h / 2), corner(-w / 2, h / 2)];
        const night = (c) => { softHand(c, t, s, { burst: lin(0.22, 1, u), queue: Math.max(0.16, lin(s.r('2.55') - 0.4, said(s, '2.55', 'orders'), t) ** 0.8) }); veil(c, '#0f7f9f', 0.75 * (1 - s2(lin(0.25, 0.9, u)))); };
        const shown = lin(0.06, 0.2, u);
        if (shown > 0) { if (u < 0.62) framed(ctx, hole, (c) => faded(c, shown, night)); else night(ctx); }
      },
    },
  },
  { // 2.55 to 2.57: the softest picture
    id: '2.55', draw: softHand,
    out: { // your hand goes. On the open one lies the tray, and the camera sees who is meant to carry it
      k: 'fn', lead: 0.12, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const [leaves, back] = [s2(lin(0, 0.4, u)), s2(lin(0.3, 0.9, u))];
        const { x, y, size } = SOFT_AT;
        const cam = (px, py) => [960 + (px - 960) * 1.03, 530 + (py - 540) * 1.03];
        const dark = Math.sin(Math.PI * clamp(lin(0.2, 0.72, u)));
        const lies = lin(0.05, 0.3, u);
        if (u < 0.52) softHand(ctx, t, s, { yours: Math.max(0.001, 1 - leaves * 1.05), her: u < 0.3, lamp: 1 - s2(lin(0.15, 0.44, u)), extra: u < 0.3 ? (c) => { if (lies > 0) tray(c, x + 0.2 * size, y - 0.16 * size, 560 * bk(lies, 0.6), { open: 0.13, tip: 0.02 }); } : null });
        if (u > 0.36) faded(ctx, lin(0.36, 0.52, u), (c) => onItsPage(c, (q) => butler(q, t, s, { cone: s2(lin(0.5, 0.9, u)), withHand: false, withTray: false })));
        if (u >= 0.3) {
          const [[hx, hy], [px, py]] = [cam(x, y), cam(x + 0.2 * size, y - 0.16 * size)];
          const small = 268 * 0.5;
          const [cx, cy, k] = [mix(hx, 1356, back), mix(hy, 472, back), Math.exp(mix(Math.log(size * 1.03), Math.log(small), back))];
          const lying = { ...LYING, l: mix(0.25, 1, back), r: mix(0.6, 0.35, back), top: mix(0.75, 0, back), shade: 0.8 };
          cornered(ctx, (c) => {
            if (u < 0.92) hand(c, cx, cy, k, { ...lying, pose: mixPose(LYING.pose, POSE.rest, back), yaw: mix(38, 0, back), roll: mix(90, 0, back), elbow: [mix(-900, 1356, back ** 0.5), mix(hy - 60, 602, back)] });
            else part(c, 'hand', 1356, 470, 0.5, 0);
            tray(c, mix(px, STACK_TRAY.x, back), mix(py, STACK_TRAY.y, back), mix(560 * 1.03, STACK_TRAY.w, back), { open: mix(0.13, 0.1, back), tip: mix(0.02, 0.02 * Math.sin(t * 3), back) });
          }, 0.33);
        }
        veil(ctx, '#0a1244', 0.62 * dark);
      },
    },
  },
  { // 2.58: not the year of the butler
    id: '2.58', draw: butler,
    out: { // the camera pans with the tray: it rolls on, out of the show and along the wall of your hall
      k: 'fn', lead: 0.55, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const pan = s2(lin(0, 0.86, u));
        const old = trayNow(t - said(s, '2.58', "isn't") - 0.05);
        const x = rolling(t, s);
        const v = s2(lin(0, 0.7, u));
        const turn = mix(Math.cos(old.turn), 1, s2(lin(0, 0.35, u)));
        const [px, py, w] = [mix(old.x, x, v), mix(old.y, 810, v), mix(STACK_TRAY.w, 152, v)];
        const inHall = px - W * (1 - pan) > w; // from here on it rolls behind you
        const itself = (z) => {
          form(z, (c) => c.ellipse(px, mix(956, 938, v), mix(40 + 110 * Math.abs(Math.cos(old.turn)), 74, v), mix(16, 13, v), 0, 0, 7), rgba(mixHex('#4a2c48', '#060a2c', v), mix(0.6, 0.75, v)));
          if (v < 1) coin(z, px, py, w, mix(0.08, x / 76 - 6 * Math.PI, v), turn); else rolledTray(z, px, py, w, x / 76);
        };
        placed(ctx, [960 - W * pan, 540], 1, [960, 540], (c) => butler(c, t, s, { withTray: false }));
        placed(ctx, [960 + W * (1 - pan), 540], 1, [960, 540], (c) => framed(c, [[0, 0], [W, 0], [W, H], [0, H]], (q) => bell(q, t, s, { rollX: null, rolls: inHall ? (z) => { z.save(); z.translate(-W * (1 - pan), 0); itself(z); z.restore(); } : null })));
        if (!inHall) itself(ctx);
      },
    },
  },
  { // 2.59, 2.60: the year of the doorbell
    id: '2.59', draw: bell,
    out: { // through him: into his dark chest, and out of the back of another one, who stands outside your door
      k: 'fn', lead: 0.2, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const chest = [GREETER.x, 470];
        if (u < 0.5) {
          const v = lin(0, 0.5, u) ** 2;
          placed(ctx, pointBetween(chest, [960, 540], s2(v)), Math.exp(v * Math.log(13)), chest, (c) => bell(c, t, s));
          veil(ctx, '#1a2766', 0.7 * s2(lin(0.36, 0.5, u)));
        } else {
          const v = 1 - (1 - lin(0.5, 1, u)) ** 2.4;
          const zoom = Math.exp((1 - v) * Math.log(9));
          robots(ctx, t, s, { cam: [...outOf([BACK_OF.x, BACK_OF.y], zoom, 9), zoom] });
          veil(ctx, '#1a2766', 0.7 * (1 - s2(lin(0.5, 0.66, u))));
        }
      },
    },
  },
  { // 2.61, 2.62: all of them are missing one thing
    id: '2.61', draw: robots,
    out: { // the bright gap in your door is the strip that goes up on the wall in India
      k: 'fn', lead: 0.12, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const [v, wide] = [s2(lin(0, 0.52, u)), s2(lin(0.5, 1, u))];
        if (u < 0.99) placed(ctx, [960, 540], 1 + 0.5 * v, [960, 540], (c) => robots(c, t, s));
        const door = [709, 1211].map((x) => 960 + (x - 960) * (1 + 0.5 * v));
        const [x0, x1] = [mix(mix(door[0], FRESH.x0, v), -30, wide), mix(mix(door[1], FRESH.x1, v), W + 30, wide)];
        const top = mix(-40, -60, v);
        framed(ctx, [[x0, top], [x1, top], [x1, H + 20], [x0, H + 20]], (c) => {
          if (u < 0.2) veil(c, '#ffdf98', s2(lin(0, 0.18, u)));
          else { wallpaper(c, t, s); veil(c, '#ffdf98', 1 - s2(lin(0.2, 0.62, u))); }
        });
        if (wide > 0 && wide < 1) for (const [x, side] of [[x0, -1], [x1, 1]]) form(ctx, (c) => c.rect(x - 6, -20, 12, H + 40), rgba('#fff3d6', 0.9 * (1 - wide)), sh(x + 6 * side, 0, x, 0, '#c9a06a', 0.8));
      },
    },
  },
  { // 2.63: new wallpaper every day
    id: '2.63', draw: wallpaper,
    out: { // the next roll gets as wide as the picture, and what it unrolls is your house
      k: 'fn', lead: 0.25, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const wide = s2(lin(0, 0.4, u));
        const from = mix(-150, 330, s2(lin(said(s, '2.63', 'every') - 0.1, s.r('2.64') - 0.25, t)));
        const y = mix(from, H + 150, lin(0.05, 0.95, u) ** 1.5);
        const [x0, x1, r] = [mix(FRESH.x0 - 24, -120, wide), mix(FRESH.x1 + 46, W + 120, wide), mix(64, 96, wide)];
        wallpaper(ctx, t, s, { next: 0 });
        const own = s2(lin(0.02, 0.42, u)) * (y + 40) - 40; // so far down the paper already shows your house
        if (own < y - 4) cornered(ctx, (c) => flatStrip(c, x0 + 30, x1 - 28, y, 'stripes'), 0.28);
        if (own > 0) framed(ctx, [[x0 + 30, -20], [x1 - 28, -20], [x1 - 28, own], [x0 + 30, own]], (c) => ride(c, t, s));
        cornered(ctx, (c) => paperRoll(c, x0, x1, y, r, 'stripes'), 0.28);
      },
    },
  },
  { // 2.64: one ride up through your house
    id: '2.64', draw: ride,
    fast: (s) => [[s.r('2.64') + 0.1, s.r('2.65') - 0.3]],
    out: { // into the checks of your blanket, and out of it come the tiles of a foreign bath, in his visor
      k: 'fn', lead: 0.3, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 0.62, u));
        if (u < 0.56) ride(ctx, t, s, { into: go });
        const shown = s2(lin(0.34, 0.54, u));
        if (shown > 0) faded(ctx, shown, (c) => baths(c, t, s, { near: Math.exp((1 - s2(lin(0.34, 1, u))) * Math.log(3.4)), arm: u > 0.62 }));
      },
    },
  },
  { // 2.65: every real home makes it a little better
    id: '2.65', draw: baths,
    out: { // the last bath gets small and is the lit window in the valley
      k: 'fn', lead: 0.2, dur: 1.25,
      fn(ctx, u, before, after, t, s) {
        const v = s2(lin(0.1, 0.86, u));
        const [wx, wy] = YOUR_WINDOW;
        const zoom = Math.exp((1 - s2(lin(0.1, 1, u))) * Math.log(5));
        const eye = outOf(YOUR_WINDOW, zoom, 5);
        scopes(ctx, t, s, { cam: [...eye, zoom] });
        const [sx, sy] = [960 + (wx - eye[0]) * zoom, 540 + (wy - eye[1]) * zoom];
        const k = Math.exp(mix(0, Math.log(0.012), v));
        const [cx, cy] = [mix(960, sx, s2(lin(0, 0.6, u))), mix(512, sy, s2(lin(0, 0.6, u)))];
        const grown = 1 + 1.6 * (1 - s2(lin(0, 0.34, u)));
        if (u < 0.86) {
          const alpha = 1 - lin(0.76, 0.86, u);
          faded(ctx, alpha, (c) => framed(c, (q) => q.roundRect(cx - 715 * k * grown, cy - 385 * k * grown, 1430 * k * grown, 770 * k * grown, 330 * k * grown), (q) => { placed(q, [cx, cy], k, [960, 512], (z) => baths(z, t, s, { arm: u < 0.36 })); veil(q, '#ffdc90', 0.92 * s2(lin(0.2, 0.52, u))); }));
          if (u > 0.3) halo(ctx, cx, cy, 200 + 900 * k, '#ffd27a', 0.5 * lin(0.3, 0.5, u) * alpha, { grain: 0.4 });
        }
      },
    },
  },
  { // 2.66: they all would love to see yours
    id: '2.66', draw: scopes,
    out: { // up to the nearest one and into its eyepiece
      k: 'fn', lead: 0.5, dur: 1.15,
      fn(ctx, u, before, after, t, s) { through(ctx, u, (c) => onItsPage(c, (q) => scopes(q, t, s)), (c) => onItsPage(c, (q) => slot(q, t, s)), { from: EYEPIECE, to: LOOK_IN, edge: '#141f68', fill: 0.3 }); },
    },
  },
  { // 2.67: a look inside is worth money
    id: '2.67', draw: slot,
    out: { // the round rim lies down and is the circle that your door draws on the floor
      k: 'fn', lead: 0.2, dur: 1.1,
      fn(ctx, u, before, after, t, s) { through(ctx, u, (c) => onItsPage(c, (q) => slot(q, t, s)), (c) => onItsPage(c, (q) => swing(q, t, s)), { from: LOOK_IN, to: DOOR_CIRCLE, flat: 0.4, edge: '#ffe3a0' }); },
    },
  },
  { // 2.68: the door swings both ways
    id: '2.68', draw: swing,
    out: { // the camera sinks to the floor of your hall: what lay flat stands up
      k: 'fn', lead: 0.25, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const v = s2(lin(0, 0.92, u));
        const line = mix(549, LAST_DOOR[3] + 2, v);
        const top = line * (1 - v);
        const page = (c, y0, y1, a, b, draw) => { if (b - a < 1) return; framed(c, [[0, a], [W, a], [W, b], [0, b]], (q) => { q.translate(0, a); q.scale(1, (b - a) / (y1 - y0)); q.translate(0, -y0); draw(q); }); };
        page(ctx, 0, 549, 0, line, (c) => swing(c, t, s));
        page(ctx, 549, H, line, H, (c) => { swing(c, t, s); });
        if (v > 0.5) faded(ctx, lin(0.5, 0.85, v), (c) => page(c, LAST_DOOR[3] + 2, H, line, H, (q) => leaves(q, t, s)));
        page(ctx, 0, LAST_DOOR[3] + 2, top, line, (c) => leaves(c, t, s));
        if (v < 1) form(ctx, (c) => c.rect(0, top - 5, W, 8), rgba('#8da0f2', 0.8 * (1 - v) * lin(0, 0.12, v)));
      },
    },
  },
  { id: '2.69', draw: leaves }, // hard cut into the break: the bright field of the door, he in it
];
