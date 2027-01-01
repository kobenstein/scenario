// Part 2b, 2.29 to 2.69: a butler in parts, two suitcases at your door, and what everybody wants to see: your home.
import { bk, clamp, rgba, even, form, scaled, halo, lin, osc, mix, mixHex, ring, s2, sh, xo, H, W } from '../../../../bausatz/index.mjs';
import { brush, brushHead } from '../lib/things.mjs';
import {
  atYourTub, BAR_AT, EMPTY_RAIL, lastYear, legsAlone, marquee, byInvitation, californiaSponge, foamWave, spongeInHand, WIPES, paintDoor, roommate, onTheRoad, roundHim, dashedHim, doorQuad, SPONGE,
  twoBaths, HAND_BAR, HER_DOOR, lastBow, coneDown, likeAJewel, lookingUp, OUTLINE, SITTING, SOFT_AT, softHandScene, STACK_TRAY, tray, WAITING,
  winterStreet, overTheCarpet, pillar, showStage, crateScene, CROWBAR, crowbar, curtain, faded, KIT, placed, pointBetween, TAKEN, veil, framed, cornered,
  BACK_OF, bothWays, coin, coinSlot, DOOR_CIRCLE, doorbell, EYEPIECE, flatStrip, FRESH, GREETER, inHisVisor, LAST_DOOR, LOOK_IN, newWallpaper,
  asPicture, foldingSign, INCLUDED, onItsPage, outWithHim, paperRoll, peeking, telescopes, throughYourHouse, rolledTray, TRAY_STOP, trayNow, YOUR_BED, YOUR_WINDOW, windowSeen,
} from '../lib/s2b_parts.mjs';
import { foam, through, tipOver } from '../lib/s1a_parts.mjs';
import { LYING } from '../lib/hands_together.mjs';
import { hand, mixPose, POSE } from '../lib/hands.mjs';
import { DOOR_RATIO } from '../lib/robot.mjs';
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
const stageZoom = (t, s) => 1.02 + 0.03 * lin(s.r('2.35'), s.r('2.36'), t);
/** Where legs at x on the stage are on the screen, for legsAlone() */
const onScreen = (x, camera, zoom) => ({ x: 960 + (x - 960) * zoom + 0.1 * (960 - camera), y: 540 + (842 - 540) * zoom, h: 1330 * zoom });
function vegas(ctx, t, s, more = {}) {
  const [las, city, start] = [said(s, '2.35', 'Las'), said(s, '2.35', 'Vegas'), s.r('2.35')];
  const legs = legsNow(t, s);
  showStage(ctx, t, { legs, lights: 0.25 + 0.75 * lin(start + 0.3, las - 0.2, t), sign: [lin(start + 0.95, start + 1.35, t), lin(las - 0.1, las + 0.24, t), lin(city - 0.05, city + 0.45, t)], cam: [0.1 * (960 - legs.x), 0, stageZoom(t, s)], ...more });
}

/** 2.36, 2.37: last year's poster, then the base rolls out of it and you try to knock it over */
function poster(ctx, t, s, more = {}) {
  const [harder, over] = [s.r('2.37'), said(s, '2.37', 'over')];
  const out = lin(harder - 0.75, harder + 0.35, t);
  const near = 1 - s2(lin(harder - 0.95, harder + 0.1, t));
  lastYear(ctx, t, { out, push: t - over + 0.02, stand: s2(lin(over + 0.1, over + 0.6, t)), words: lin(over, over + 0.7, t), curl: 0.8, cam: [near * 352, near * 16, 1 + 0.13 * near + 0.02 * Math.sin(t * 0.7)], ...more }); // the whole poster is in the picture, its line of type above the subtitles. The words on the wall come with the push, so that they stand for a second before we go on
}

/** 2.38: letter by letter, and one rail stays empty */
function noDate(ctx, t, s, more = {}) {
  const [it, announced, but] = [s.r('2.38'), said(s, '2.38', 'announced'), said(s, '2.38', 'but')]; // the last line hangs by the word "but", and then the rest of its rail is the brightest thing in the street
  marquee(ctx, t, { rows: [1, xo(lin(announced - 0.35, announced + 0.65, t)), xo(lin(but - 0.62, but + 0.02, t))], empty: s2(lin(but, but + 0.4, t)), cam: [osc(t, 6, 1), 0, mix(1, 1.05, s2(lin(it, s.r('2.39'), t)))], ...more });
}

/** 2.39, 2.40: the arm is for sale. A vacuum rolls under it, it is snipped off, turns over and clicks in, and now it picks up socks */
function arm(ctx, t, s, more = {}) {
  const [sale, attached, picks, socks] = [said(s, '2.39', 'sale'), said(s, '2.40', 'attached'), said(s, '2.40', 'picks'), said(s, '2.40', 'socks')];
  const cut = attached - 0.04;
  const click = cut + 0.42;
  overTheCarpet(ctx, t, {
    cut: t - cut, unsold: lin(cut - 0.2, cut + 0.1, t), comes: lin(sale + 0.06, cut - 0.02, t), falls: lin(cut + 0.03, click, t), click: t - click,
    goes: lin(click + 0.26, picks - 0.12, t), dive: lin(picks - 0.35, picks + 0.1, t), up: t < socks - 0.32 ? 0 : bk(lin(socks - 0.32, socks + 0.12, t), 0.9), ...more,
  });
}

/** 2.41, 2.42: the sponge comes from California. The hand that has wiped it in presses, and out of its foam comes the crew you have met */
function sponge(ctx, t, s, more = {}) {
  const [cal, cleaning, met] = [s.r('2.41'), said(s, '2.41', 'cleaning'), s.r('2.42')];
  const press = Math.max(...[cleaning - 0.08, cleaning + 0.8, met + 1.0].map((at) => (t < at ? 0 : s2(lin(at, at + 0.35, t)) * (1 - 0.8 * s2(lin(at + 0.5, at + 0.95, t))))));
  californiaSponge(ctx, t, { squeeze: press, drips: t - cleaning + 0.08, grown: lin(cleaning - 0.02, cleaning + 0.85, t), pile: lin(cleaning + 0.25, met + 0.45, t), crew: lin(met - 0.36, met + 0.44, t), cam: [-22 * lin(cal, met + 1.2, t), 0, 1 + 0.03 * s2(lin(cal, met + 1.2, t))], ...more });
}

const signSwing = (t, s) => { const since = t - s.r('2.44') - 0.17; return 0.12 * Math.exp(-3 * Math.max(0, since)) * Math.sin(12 * since) * lin(-0.05, 0.05, since); };
/** 2.43, 2.44: by invitation only. Two of them, fifty dollars an hour, and the people inside */
function invited(ctx, t, s, more = {}) {
  const [two, will, fifty, people] = [said(s, '2.43', 'two'), said(s, '2.43', 'will'), said(s, '2.43', 'fifty'), s.r('2.44')];
  const sprung = (at) => (t < at ? 0 : 1 - Math.exp(-7 * (t - at)) * Math.cos(15 * (t - at)));
  byInvitation(ctx, t, {
    near: 1 - s2(lin(will - 0.2, will + 1.15, t)), steps: [lin(two - 0.5, two + 0.45, t), lin(two - 0.3, two + 0.65, t)], meters: [sprung(fifty - 0.12), sprung(fifty + 0.1)],
    dollars: 50 * xo(lin(fifty, fifty + 0.55, t)), lean: lin(people - 0.35, people + 0.35, t), sign: lin(people - 0.12, people + 0.22, t), swing: signSwing(t, s), ...more, // it is open while "people" is said, so that one can read it before it turns into the wall
  });
}

const shutting = (t, s) => lin(s.r('2.46') - 0.32, s.r('2.46') + 0.06, t); // the door falls shut behind them
/** 2.45: two people without robots. They are done and walk out, the two others still have a brush in two pieces */
function sameBath(ctx, t, s, more = {}) {
  const [same, faster] = [said(s, '2.45', 'same'), said(s, '2.45', 'faster')];
  const falls = same - 0.5;
  const since = Math.max(0, t - falls - 0.3);
  twoBaths(ctx, t, { gone: lin(faster - 0.5, faster + 1.15, t), shut: shutting(t, s), same: lin(falls, falls + 0.42, t), swing: 0.13 * Math.exp(-2.1 * since) * Math.sin(7.5 * since), ...more });
}

/** 2.46: the thumbnail. On "is supposed" he is the kit that all the others were, and on "in one piece" he shuts, joint by joint */
function twoSuitcases(ctx, t, s, more = {}) {
  const [dollars, supposed, inn, one, piece] = ['dollars', 'supposed', 'in', 'one', 'piece'].map((word) => said(s, '2.46', word));
  const shuts = { legs: inn + 0.02, left: one + 0.02, right: one + 0.2, head: piece + 0.14 };
  const open = (i) => bk(lin(supposed - 0.5 + 0.05 * i, supposed - 0.02 + 0.05 * i, t), 1.2);
  const apart = Object.fromEntries(Object.entries(shuts).map(([name, at], i) => [name, t < at ? open(i) * (1 - lin(at - 0.13, at, t) ** 2) + 0.14 * Math.sin(Math.PI * lin(at - 0.26, at - 0.1, t)) : 0]));
  roommate(ctx, t, {
    tag: s2(lin(dollars - 0.1, dollars + 0.5, t)), sweep: lin(piece + 0.12, piece + 0.5, t) * 1.4 - 0.2, turn: -0.4, apart: Object.values(apart).some((value) => value > 0) ? apart : null,
    clicks: Object.fromEntries(Object.entries(shuts).map(([name, at]) => [name, lin(at, at + 0.38, t)])), ...more,
  });
}

/** 2.47 to 2.49: beside him on the road. His face, then along the thread to the name on it, then down in the snow: it lets go of him, and he takes one step alone */
function aloneOnTheRoad(ctx, t, s, more = {}) {
  const [turing, now, nobody, is] = [s.r('2.48'), s.r('2.49'), said(s, '2.49', 'nobody'), said(s, '2.49', 'is')];
  const at = is + 0.06; // the step: forward, too far forward, caught
  const go = s2(lin(at, at + 0.62, t));
  const stumble = Math.sin(Math.PI * lin(at + 0.3, at + 1.02, t));
  const arms = s2(lin(at + 0.16, at + 0.5, t)) * (1 - 0.72 * s2(lin(at + 0.7, at + 1.1, t)));
  const out = lin(nobody, nobody + 0.25, t);
  return onTheRoad(ctx, t, {
    pan: s2(lin(turing - 0.32, turing + 0.46, t)), down: s2(lin(now - 0.38, now + 0.5, t)), fallen: lin(nobody, nobody + 0.62, t), grown: s2(lin(s.r('2.47') + 0.45, s.r('2.47') + 1.0, t)), turn: t > now ? null : mix(-0.4, -1.5, headTurns(t, s)),
    eyes: 1 - out, cyan: lin(nobody + 0.4, nobody + 0.7, t), words: lin(nobody + 0.34, nobody + 0.66, t),
    step: { x: 132 * go, ph: 0.5 * go, amp: s2(lin(at - 0.02, at + 0.14, t)), tip: 0.19 * stumble - 0.05 * Math.sin(Math.PI * lin(at + 0.85, at + 1.15, t)), nod: -0.35 * stumble, arms, bags: 0.16 * Math.sin(9 * (t - at)) * arms }, ...more,
  });
}
const headTurns = (t, s) => s2(lin(s.r('2.47') + 0.14, s.r('2.47') + 0.66, t)); // his head comes round to us on the sound of it, 423.88

/** 2.50, 2.51: the street from above. The first ones, and everyone else */
function street(ctx, t, s, more = {}) {
  const [first, out, family, every] = [said(s, '2.50', 'first'), said(s, '2.50', 'out'), said(s, '2.50', 'family'), s.r('2.51')];
  const go = s2(lin(every - 0.2, every + 1.2, t));
  const zoom = Math.exp(mix(Math.log(mix(0.93, 0.98, lin(first, every, t))), Math.log(0.72), go)) * mix(1, 1.05, s2(lin(every + 1.2, every + 2.3, t)));
  winterStreet(ctx, t, { cam: [mix(0, WAITING.x - 10, go), mix(0, WAITING.y + 70, go), zoom], words: lin(first - 0.1, first + 0.4, t), hugs: t - out, kids: t - family + 0.08, ...more });
}

/** 2.52: the hand */
const jewel = (ctx, t, s, more = {}) => likeAJewel(ctx, t, { turned: s2(lin(s.r('2.52') + 0.1, s.r('2.53') + 0.1, t)), cam: [0, 0, 1 + 0.03 * lin(s.r('2.52'), s.r('2.53'), t)], ...more });

/** 2.53, 2.54: both look up at you, one of them wags */
function company(ctx, t, s, more = {}) {
  const [included, you] = [said(s, '2.54', 'included'), said(s, '2.53', 'you')];
  const near = s2(lin(you, included + 0.3, t));
  const after = Math.max(0, t - included - 0.16);
  lookingUp(ctx, t, { door: lin(included, included + 0.3, t), handle: s2(lin(included - 0.14, included - 0.02, t)) * (1 - s2(lin(included + 0.1, included + 0.3, t))), sign: lin(included - 0.28, included + 0.12, t), swing: 0.1 * Math.exp(-3 * after) * Math.sin(12 * after), cam: [60 * near, 6 * near, 1 + 0.06 * near], ...more });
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

/** 2.59, 2.60: the tray hits the frame of your door, the bell rings, and you answer it. By the word "answer" thumbnail B is complete, and it stands still until the end of the sentence */
const rolling = (t, s) => { const hit = said(s, '2.59', 'doorbell') + 0.02; return TRAY_STOP + 900 * Math.max(0, hit - t); };
function bell(ctx, t, s, more = {}) {
  const [hit, answer] = [said(s, '2.59', 'doorbell') + 0.02, s.r('2.60')];
  doorbell(ctx, t, {
    rollX: rolling(t, s), hit: t - hit, year: lin(said(s, '2.59', 'year') - 0.05, said(s, '2.59', 'year') + 0.4, t), pull: rise(t, answer - 0.44, 0.2), open: lin(answer - 0.28, answer + 0.46, t),
    stepUp: rise(t, answer - 0.1, 0.52), greet: rise(t, answer + 0.06, 0.5), rim: 1 - lin(answer - 0.7, answer - 0.3, t), cam: [0, 0, 1 + 0.02 * lin(hit, s.r('2.61'), t)], ...more,
  });
}

/** 2.61, 2.62: they lean, each in his own way, to look past you into your home */
const nearDoor = (t, s) => s2(lin(s.r('2.62') - 0.35, s.r('2.63') + 0.25, t));
function robots(ctx, t, s, more = {}) {
  peeking(ctx, t, { peek: lin(said(s, '2.61', 'missing') - 0.1, said(s, '2.61', 'missing') + 0.9, t), near: nearDoor(t, s), ...more });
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
  const zoom = Math.exp(mix(Math.log(at[2]), Math.log(8), into));
  const towards = (spot, i) => spot - ((spot - at[i]) * at[2] * (1 - into)) / zoom; // the spot glides to the middle of the picture while it grows
  const cam = into > 0 ? [towards(YOUR_BED.x + 180, 0), towards(YOUR_BED.y + 30, 1), zoom, mix(at[3], 0, into)] : at; // beside the dog there is nothing but checks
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
  const at = [[every + 0.68, 1], [robot + 0.2, 2], [could + 0.3, 3]].reduce((sum, [when]) => sum + s2(lin(when, when + 0.55, t)), 0);
  // the head hops off high in the first bath, a little in the third, then it holds. Up and down in the middle of a stroke: there are three a second
  const [, high = 0, off = -1] = [[every + 2 / 3, 260, 2 / 3], [every + 5 / 3, 90, 1 / 3]].map(([when, up, takes]) => [when, up, (t - when) / takes]).find(([, , u]) => u >= 0 && u < 1) ?? [];
  inHisVisor(ctx, t, { baths: at, scrub: (t - every) * 1.5, off, high, tight: lin(could, better, t), zoom: 1, ...more });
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

/** 2.69: he walks away from your door. At "with the robot" your home shows in his back, and you walk about in it. That is the last picture before the ad break */
function leaves(ctx, t, s, more = {}) {
  const [start, his] = [s.r('2.69'), said(s, '2.69', 'with')];
  outWithHim(ctx, t, { gone: lin(start - 0.7, start + 3.4, t), mine: lin(his - 0.1, his + 0.75, t), walk: Math.max(0, t - his), ...more });
}

/** Zooming out of a spot, from `most` times to 1: the middle of the camera */
const outOf = (spot, zoom, most) => spot.map((v, i) => v + (([960, 540][i] - v) / zoom) * ((most - zoom) / (most - 1)));

const quadBetween = (a, b, u) => a.map((point, i) => pointBetween(point, b[i], u));

export default (T) => [
  { // 2.29, 2.30: fair enough
    id: '2.29', draw: tub,
    out: { // he tosses the brush up, the camera goes up with it, and one floor higher it is the crowbar in your hand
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
        tub(ctx, t, s, { brushOn: false, lift: 0.0001, tossed: lin(0.02, 0.16, u), held: (c) => { c.save(); c.translate(0, -H * go); brush(c, ...carried(), TAKEN.size, { roll: turned(), l: 1, r: 0.3, shade: 0.5 }); c.restore(); } });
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
        if (u >= 0.14 && u < 0.42) brush(ctx, ...carried(), TAKEN.size, { roll: turned(), l: 1, r: 0.3, shade: 0.5 });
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
    out: { // he rolls on, the camera goes along. A pillar passes, and behind it he has legs and stands under the marquee
      k: 'fn', lead: 0.36, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 1, u));
        const [far, half] = [1000, 150];
        const x = mix(W + half + 12, -half - 24, go); // it stands nearer to us than the wall, so it passes faster
        if (x > -half) framed(ctx, [[-20, -20], [x, -20], [x, H + 20], [-20, H + 20]], (c) => poster(c, t, s, { drives: far * go, falls: s2(lin(0.05, 0.42, u)), cam: [-far * go, 0, 1 + 0.02 * Math.sin(t * 0.7)], ...(u > 0 ? { stand: 1 - lin(0, 0.24, u) } : {}) }));
        if (x < W + half) framed(ctx, [[x, -20], [W + 20, -20], [W + 20, H + 20], [x, H + 20]], (c) => { c.translate(far * (1 - go), 0); noDate(c, t, s, { walk: far * (1 - go), settled: s2(lin(0.72, 1, u)) }); });
        cornered(ctx, (c) => pillar(c, x, half));
      },
    },
  },
  { // 2.38: announced
    id: '2.38', draw: noDate,
    out: { // the empty rail comes nearer until it is the bar that part 2 hangs on
      k: 'fn', lead: 0.2, dur: 0.95,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 0.62, u));
        const zoom = Math.exp(mix(0, Math.log(9), go));
        const goal = [960, BAR_AT.y];
        const open = s2(lin(0.5, 0.92, u));
        if (u < 0.92) placed(ctx, pointBetween(EMPTY_RAIL, goal, go), zoom, EMPTY_RAIL, (c) => noDate(c, t, s));
        if (open > 0) { // from the bar the room rolls down
          const edge = BAR_AT.y + (H + 60) * open;
          framed(ctx, (c) => c.rect(-20, -20, W + 40, edge + 20), (c) => arm(c, t, s));
          if (open < 1) form(ctx, (c) => c.rect(-20, edge - 16, W + 40, 26), '#ffe9bd', sh(0, edge + 10, 0, edge - 12, '#a9713f', 0.8));
        }
      },
    },
  },
  { // 2.39, 2.40: the arm
    id: '2.39', draw: arm,
    out: { // once there and once back: a sponge wipes the living room away, behind it is the room it stays in
      k: 'fn', lead: 0.34, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const [there, back] = [s2(lin(0, 0.52, u)), s2(lin(0.5, 1, u))];
        const at = { x: mix(mix(2500, -70, there), SPONGE.x, back), y: mix(545, SPONGE.y, back), h: mix(1150, SPONGE.h, back), rot: 0.48 * (1 - back) - 0.16 * Math.sin(Math.PI * back), reach: 1 - back };
        const k = at.h / 1000;
        if (there < 1) before(ctx);
        const seam = WIPES.map(([x, y]) => [at.x + k * (x * Math.cos(at.rot) - y * Math.sin(at.rot)), at.y + k * (x * Math.sin(at.rot) + y * Math.cos(at.rot))]);
        const room = (c) => sponge(c, t, s, { held: false, shade: s2(lin(0.6, 1, back)) });
        if (there >= 1) room(ctx); else if (there > 0) framed(ctx, [...seam, [W + 40, H + 40], [W + 40, -40]], room);
        cornered(ctx, (c) => {
          const wiped = mix(2500, -70, there) + 380; // what it leaves behind on its way there: foam, and it bursts
          for (let i = 0; i < 17; i++) {
            const [px, py] = [1960 - i * 112 + 60 * Math.sin(i * 4.1), 540 + 470 * Math.sin(i * 2.4)];
            const life = (px - wiped) / 1500 + 1.3 * back;
            if (life > 0 && life < 1) foam(c, px, py + 60 * life, (64 + 46 * ((i * 5) % 4) / 3) * Math.sin(Math.PI * life ** 0.55), { n: 13, seed: 60 + i, t, flat: 0.8 });
          }
          placed(c, [960 - 22 * lin(s.r('2.41'), s.r('2.42') + 1.2, t), 540], 1 + 0.03 * s2(lin(s.r('2.41'), s.r('2.42') + 1.2, t)), [960, 540], (q) => spongeInHand(q, at));
        }, 0.26);
      },
    },
  },
  { // 2.41, 2.42: the sponge
    id: '2.41', draw: sponge,
    out: { // a belt of foam rises through the picture. Below it your mat is already clean, and a card lies on it
      k: 'fn', lead: 0.4, dur: 1.1,
      fn(ctx, u, before, after, t) {
        const y = mix(H + 400, -420, s2(lin(0, 1, u)));
        if (y > 0) before(ctx);
        if (y < H) { if (y > 0) framed(ctx, [[-20, y], [W + 20, y], [W + 20, H + 20], [-20, H + 20]], after); else after(ctx); }
        cornered(ctx, (c) => foamWave(c, t, y), 0.24);
      },
    },
  },
  { // 2.43, 2.44: the invitation
    id: '2.43', draw: invited,
    out: { // the sign folds up and is the wall between two baths, which push the porch aside
      k: 'fn', lead: 0.2, dur: 0.95,
      fn(ctx, u, before, after, t, s) {
        const [turn, open] = [s2(lin(0, 0.45, u)), s2(lin(0.36, 1, u))];
        for (const side of [-1, 1]) framed(ctx, (c) => c.rect(side < 0 ? -10 : 960 + open * 980, -10, side < 0 ? 970 - open * 980 : 980, H + 20), (c) => { c.translate(side * open * 980, 0); invited(c, t, s, u > 0 ? { sign: 0 } : {}); });
        if (open > 0) framed(ctx, (c) => c.rect(960 - 980 * open, -10, 1960 * open, H + 20), (c) => after(c));
        if (u > 0 && u < 1) cornered(ctx, (page) => faded(page, 1 - lin(0.88, 1, u), (wall) => scaled(wall, INCLUDED.x, mix(INCLUDED.y, 621, turn), 1, (c) => {
          const [w, h] = [mix(900, 830, turn), mix(150, 60, turn)];
          const sway = signSwing(t, s);
          c.transform(1, 0, sway * (1 - turn), 1, 75 * sway * (1 - turn), 0); // the wall swings with the sign that lies on it
          form(c, (q) => q.roundRect(-w / 2, -h / 2, w, h, 22 * (1 - turn)), mixHex('#fff3d2', '#6f7fd8', turn), sh(0, h / 2, 0, h / 2 - 26, mixHex('#d1a9bc', '#c9d4ff', turn), 0.8), sh(-w / 2, 0, -w / 2 + 40, 0, mixHex('#d1a9bc', '#26348c', turn), 0.7));
          faded(c, 1 - lin(0.02, 0.6, turn), (q) => foldingSign(q, 0, -75, 900, 'PEOPLE INCLUDED', { size: 78, chains: 0, swing: sway * turn })); // the sign itself, until it is a wall
        }, -Math.PI / 2 * turn)), 0.24);
      },
    },
  },
  { // 2.45: two people, no robots
    id: '2.45', draw: sameBath,
    out: { // into the door that has just shut. It opens again, and it is your front door
      k: 'fn', lead: 0.5, dur: 1.45,
      fn(ctx, u, before, after, t, s) {
        const [turns, from, corner] = [0.42, [1310, 634], [W, 470]]; // the door is all you see for two frames, and it is one door: the same four corners fly on
        const yours = (zoom, at, wide = 1) => [[1253, 518], [1253 + 114 * wide, 518 + 5 * Math.sin(Math.PI * wide)], [1253 + 114 * wide, 750 + 16 * Math.sin(Math.PI * wide)], [1253, 750]].map(([x, y]) => [at[0] + (x - from[0]) * zoom, at[1] + (y - from[1]) * zoom]);
        const DEEP = 17.4;
        if (u < turns) {
          const near = 1 + 1.1 * lin(0.04, turns, u) ** 2;
          if (u <= 0) return before(ctx);
          placed(ctx, corner, near, corner, (c) => sameBath(c, t, s));
          if (shutting(t, s) <= 0) return; // she is still in the doorway, in front of the open leaf
          const go = lin(0.125, turns, u) ** 1.8;
          cornered(ctx, (c) => paintDoor(c, quadBetween(doorQuad(shutting(t, s)).map(([x, y]) => [corner[0] + (x - corner[0]) * near, corner[1] + (y - corner[1]) * near]), yours(DEEP, [960, 540]), go)), 0.24);
          return;
        }
        const back = 1 - (1 - lin(turns, 1, u)) ** 2.6;
        const zoom = Math.exp(mix(Math.log(DEEP), 0, back));
        const at = pointBetween([960, 540], from, back);
        placed(ctx, at, zoom, from, (c) => twoSuitcases(c, t, s));
        const wide = 1 - s2(lin(turns + 0.06, 0.9, u));
        if (wide > 0.01) cornered(ctx, (c) => paintDoor(c, yours(zoom, at, wide)), 0.24 * wide);
      },
    },
  },
  { // 2.46: thumbnail C
    id: '2.46', draw: twoSuitcases,
    out: { // in to him and round him, until he looks at us
      k: 'fn', lead: 0.3, dur: 0.95,
      fn(ctx, u, before, after, t, s) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        roundHim(ctx, t, u, { turn: mix(-0.4, -1.5, headTurns(t, s)), grown: s2(lin(s.r('2.47') + 0.45, s.r('2.47') + 1.0, t)), street: (c) => twoSuitcases(c, t, s, { him: false, shadows: true, raw: true }) });
      },
    },
  },
  { // 2.47 to 2.49: on the road
    id: '2.47', draw: aloneOnTheRoad,
    out: { // he is only an outline. The camera rises over your roof until the street lies below
      k: 'fn', lead: 0.45, dur: 1.3,
      fn(ctx, u, before, after, t, s) {
        const line = mix(H + 20, 40, s2(lin(0, 0.3, u)));
        const old = (c) => {
          if (u <= 0) return before(c);
          framed(c, [[-20, -20], [W + 20, -20], [W + 20, line], [-20, line]], (q) => aloneOnTheRoad(q, t, s));
          framed(c, [[-20, line], [W + 20, line], [W + 20, H + 20], [-20, H + 20]], (q) => { dashedHim(q, aloneOnTheRoad(q, t, s, { him: false }), { march: t }); });
        };
        tipOver(ctx, lin(0.24, 1, u), old, after);
      },
    },
  },
  { // 2.50, 2.51: the street
    id: '2.50', draw: street,
    out: { // his outline beside you opens, the hand already lies in it, and its dashed line pulls straight: the bar part 4 hangs on
      k: 'fn', lead: 0.68, dur: 0.95,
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
        const inside = (c) => jewel(c, t, s, { grown: lin(0.46, 1, u), letters: lin(0.86, 1, u), bar: u >= 0.84 });
        const comes = (c) => faded(c, lin(0, 0.14, u), inside);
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
    out: { // the frame folds away, the light goes down on the velvet and up in your hall. The hand alone stays lit, it sinks to the floor, and there she sits
      k: 'fn', lead: 0, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const sinks = s2(lin(0.24, 0.8, u));
        if (u < 0.45) {
          jewel(ctx, t, s, { fold: lin(0, 0.4, u), handToo: u < 0.24, slip: lin(0, 0.24, u), cast: 1 - lin(0, 0.22, u), letters: 1 });
          veil(ctx, '#0a1244', 0.9 * s2(lin(0.2, 0.44, u)));
        } else company(ctx, t, s, { lit: s2(lin(0.45, 0.88, u)) });
        if (u >= 0.24 && u < 0.86) {
          const { her } = SITTING;
          const k = (1.03 - 1) * lin(s.r('2.52'), s.r('2.53'), t) + 1;
          const goal = [her.x + 0.12 * her.h, her.y - 0.012 * her.h, 0.12 * her.h];
          const [x, y, size] = [mix(960 + 30 * k, goal[0], sinks), mix(540 + 40 * k, goal[1], sinks), Math.exp(mix(Math.log(720 * k), Math.log(goal[2]), sinks))];
          hand(ctx, x, y, size, { ...LYING, elbow: [x - mix(1.15, 0.5, sinks) * size, y - mix(24, 0.42 * size, sinks)], l: mix(0.95, 0.4, sinks), r: mix(0.12, 1, sinks), top: 0.6, shade: 0.85 });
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
        const spot = [960 + 60 + (her.x + 0.001 * HER_DOOR.x * her.h - 960) * 1.06, 540 + 6 + (her.y + 0.001 * HER_DOOR.y * her.h - 540) * 1.06];
        const zoom = Math.exp(go * Math.log(32));
        if (u < 0.62) placed(ctx, pointBetween(spot, [960, 540], go), zoom, spot, (c) => company(c, t, s));
        const [w, h] = [1, DOOR_RATIO].map((v) => v * 0.001 * HER_DOOR.w * her.h * 1.06 * zoom);
        const mid = pointBetween(spot, [960, 540], go);
        const hole = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => [mid[0] + (dx * w) / 2, mid[1] + (dy * h) / 2]);
        const night = (c) => { softHand(c, t, s, { burst: lin(0.22, 1, u), queue: Math.max(0.16, lin(s.r('2.55') - 0.4, said(s, '2.55', 'orders'), t) ** 0.8) }); veil(c, '#0f7f9f', 0.75 * (1 - s2(lin(0.25, 0.9, u)))); };
        const shown = lin(0.06, 0.2, u);
        if (shown > 0) { if (u < 0.62) framed(ctx, hole, (c) => faded(c, shown, night)); else night(ctx); }
      },
    },
  },
  { // 2.55 to 2.57: the softest picture
    id: '2.55', draw: softHand,
    out: { // your hand goes. On the open one lies the tray, the lamp goes out behind it, and the cone goes on over the one who is meant to carry it
      k: 'fn', lead: 0.12, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const [leaves, back] = [s2(lin(0, 0.4, u)), s2(lin(0.3, 0.9, u))];
        const { x, y, size } = SOFT_AT;
        const cam = (px, py) => [960 + (px - 960) * 1.03, 530 + (py - 540) * 1.03];
        const lies = lin(0.05, 0.3, u);
        if (u < 0.45) softHand(ctx, t, s, { yours: Math.max(0.001, 1 - leaves * 1.05), her: u < 0.3, lamp: 1 - s2(lin(0.15, 0.44, u)), extra: u < 0.3 ? (c) => { if (lies > 0) tray(c, x + 0.2 * size, y - 0.16 * size, 560 * bk(lies, 0.6), { open: 0.13, tip: 0.02 }); } : null });
        else butler(ctx, t, s, { there: false });
        veil(ctx, '#0a1244', 0.9 * (u < 0.45 ? s2(lin(0.28, 0.44, u)) : 1 - s2(lin(0.45, 0.78, u))));
        if (u >= 0.45) framed(ctx, coneDown(lin(0.45, 0.72, u) ** 1.5), (c) => butler(c, t, s, { withHand: false, withTray: false })); // he stands in the dark until the light falls on him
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
          form(z, (c) => c.ellipse(px, mix(956, 884, v), mix(40 + 110 * Math.abs(Math.cos(old.turn)), 74, v), mix(16, 13, v), 0, 0, 7), rgba(mixHex('#4a2c48', '#060a2c', v), mix(0.6, 0.75, v)));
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
      k: 'fn', lead: 0, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const chest = [GREETER.x, 470];
        if (u < 0.5) {
          const v = lin(0, 0.5, u) ** 2;
          placed(ctx, pointBetween(chest, [960, 540], s2(v)), Math.exp(v * Math.log(8.6)), chest, (c) => bell(c, t, s));
          veil(ctx, '#1a2766', 0.4 * s2(lin(0.38, 0.5, u)));
        } else {
          const v = 1 - (1 - lin(0.5, 1, u)) ** 2.4;
          const zoom = Math.exp((1 - v) * Math.log(6.6));
          robots(ctx, t, s, { cam: [...outOf([BACK_OF.x, BACK_OF.y], zoom, 6.6), zoom] });
          veil(ctx, '#1a2766', 0.4 * (1 - s2(lin(0.5, 0.62, u))));
        }
      },
    },
  },
  { // 2.61, 2.62: all of them are missing one thing
    id: '2.61', draw: robots,
    out: { // a strip of wallpaper unrolls down in your open door, as wide as the door. It is the one that goes up on the wall in India
      k: 'fn', lead: 0.12, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        before(ctx);
        if (u <= 0) return;
        const [falls, v, wide] = [lin(0, 0.44, u) ** 1.5, s2(lin(0.3, 0.74, u)), s2(lin(0.44, 1, u))];
        const half = 205.7 * mix(1, 1.22, nearDoor(t, s)); // half the opening of your door on the screen
        const [x0, x1] = [mix(mix(960 - half, FRESH.x0, v), -44, wide), mix(mix(960 + half, FRESH.x1, v), W + 44, wide)];
        const y = mix(-80, H + 100, falls);
        const shift = (960 - (FRESH.x0 + FRESH.x1) / 2) * (1 - v);
        form(ctx, [[x0 - 34, -20], [x0, -20], [x0, y], [x0 - 50, y + 50]], null, sh(x0 + 8, 0, x0 - 46, 0, '#070b30', 0.75));
        form(ctx, [[x1 + 26, -20], [x1, -20], [x1, y], [x1 + 38, y + 50]], null, sh(x1 - 6, 0, x1 + 36, 0, '#070b30', 0.6));
        framed(ctx, [[x0, -20], [x1, -20], [x1, y], [x0, y]], (c) => { c.translate(shift, 0); wallpaper(c, t, s); });
        for (const [x, side] of [[x0, -1], [x1, 1]]) form(ctx, (c) => c.rect(x - 5, -20, 10, y + 20), '#fff3d6', sh(x + 6 * side, 0, x - side, 0, '#c9a06a', 0.8));
        if (falls < 1) cornered(ctx, (c) => paperRoll(c, x0 - 22, x1 + 22, y, 56, 'flowers'), 0.3);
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
      k: 'fn', lead: 0.42, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        if (u < 0.5) ride(ctx, t, s, { into: s2(lin(0, 0.52, u)) });
        const shown = lin(0.41, 0.5, u); // checks are tiles within three frames: both fill the picture and are of one size
        if (shown <= 0) return;
        const out = s2(lin(0.4, 1, u));
        const wall = [1000, 400]; // nothing but tiles round this spot of the visor
        const bath = (c) => placed(c, pointBetween([960, 540], wall, out), Math.exp((1 - out) * Math.log(4)), wall, (q) => baths(q, t, s));
        if (shown < 1) asPicture(ctx, [0, 0, W, H], shown, bath); else bath(ctx);
      },
    },
  },
  { // 2.65: every real home makes it a little better
    id: '2.65', draw: baths,
    out: { // the last bath gets small and is the lit window in the valley
      k: 'fn', lead: 0.2, dur: 1.25,
      fn(ctx, u, before, after, t, s) {
        const zoom = Math.exp((1 - s2(lin(0.1, 1, u))) * Math.log(5));
        const cam = [...outOf(YOUR_WINDOW, zoom, 5), zoom];
        scopes(ctx, t, s, { cam });
        if (u >= 0.76) return;
        const glass = windowSeen(lin(s.r('2.66'), s.r('2.67'), t), cam);
        const v = s2(lin(0.16, 0.62, u)); // the visor closes round its glass first, then it shrinks and ends exactly as the pane
        const go = s2(lin(0.1, 0.52, u));
        const [cx, cy] = [mix(960, glass.x, go), mix(512, glass.y, go)];
        const open = 1 + 0.8 * (1 - s2(lin(0, 0.24, u))); // from just outside the corners of the picture, so one sees the rim go
        const [hw, hh] = [[715, glass.w], [385, glass.h]].map(([from, to]) => Math.exp(mix(Math.log(from * open), Math.log(to), v)));
        const k = Math.max(hw / 715, hh / 385) / open;
        const alpha = 1 - lin(0.62, 0.76, u);
        if (u < 0.62) framed(ctx, (q) => q.roundRect(cx - hw, cy - hh, 2 * hw, 2 * hh, Math.min(hw, hh) * mix(0.857, 0.02, v)), (q) => { placed(q, [cx, cy], k, [960, 512], (z) => baths(z, t, s, { arm: u < 0.36 })); veil(q, '#ffeea8', s2(lin(0.18, 0.42, u))); });
        else form(ctx, (q) => q.rect(cx - hw, cy - hh, 2 * hw, 2 * hh), rgba('#ffeea8', alpha)); // by now it is nothing but light: it goes, and the panes are there
        if (u > 0.3) halo(ctx, cx, cy, 200 + 900 * k, '#ffd27a', 0.5 * lin(0.3, 0.5, u) * alpha, { grain: 0.4 });
      },
    },
  },
  { // 2.66: they all would love to see yours
    id: '2.66', draw: scopes,
    out: { // up to the nearest one and into its eyepiece
      k: 'fn', lead: 0.6, dur: 1.15,
      fn(ctx, u, before, after, t, s) { through(ctx, u, (c) => onItsPage(c, (q) => scopes(q, t, s)), (c) => onItsPage(c, (q) => slot(q, t, s)), { from: EYEPIECE, to: LOOK_IN, edge: '#141f68', fill: 0.3 }); },
    },
  },
  { // 2.67: a look inside is worth money
    id: '2.67', draw: slot,
    out: { // in the same glass your door is to be seen from above, and we go in through its rim
      k: 'fn', lead: 0.12, dur: 1.1,
      fn(ctx, u, before, after, t, s) { through(ctx, u, (c) => onItsPage(c, (q) => slot(q, t, s)), (c) => onItsPage(c, (q) => swing(q, t, s)), { from: LOOK_IN, to: DOOR_CIRCLE, edge: '#141f68', fill: 0.3 }); },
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
        const page = (c, y0, y1, a, b, draw, end = b) => { if (b - a < 1 || end - a < 1) return; framed(c, [[0, a], [W, a], [W, end], [0, end]], (q) => { q.translate(0, a); q.scale(1, (b - a) / (y1 - y0)); q.translate(0, -y0); draw(q); }); };
        const sill = LAST_DOOR[3] + 2;
        const lit = mix(line, H + 12, s2(lin(0.22, 0.9, v))); // the light of the open door runs over the floor towards us, and with it the old floor is gone
        page(ctx, 0, 549, 0, line, (c) => swing(c, t, s));
        page(ctx, 549, H, line, H, (c) => swing(c, t, s));
        page(ctx, sill, H, line, H, (c) => leaves(c, t, s), lit);
        if (lit > line + 2 && lit < H) form(ctx, (c) => c.rect(0, lit - 5, W, 10), rgba('#ffdf9a', 0.85 * lin(line, line + 60, lit)));
        page(ctx, 0, sill, top, line, (c) => leaves(c, t, s));
        if (v < 1) form(ctx, (c) => c.rect(0, top - 5, W, 8), rgba('#8da0f2', 0.8 * (1 - v) * lin(0, 0.12, v)));
      },
    },
  },
  { id: '2.69', draw: leaves }, // hard cut into the break: the bright field of the door, he in it
];
