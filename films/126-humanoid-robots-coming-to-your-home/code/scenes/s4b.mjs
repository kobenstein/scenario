// Part 4b, 4.48 to 4.82: Aya in Tokyo, the eyes that light up, the one who said hello, and Henry with the little girl in his family.
import { bk, clamp, form, lin, mix, q4, rgba, s2, sh, spoken, stage, W, H } from '../../../../bausatz/index.mjs';
import { ayaAtWindow, BALL_R, behindTheBall, besideTheLight, blindGoesUp, cardToWindow, clipInField, clipToAttic, coneOfEyes, eyeAt, EYES_CLOSE, fallingLetter, fighterHand, HENRY_VIEWS, HUB_AT, henryDay, hisLight, inRoom, LET_GO, letterBoard, lightToPool, nameOnTheMast, onCounter, onItsPage, onOneShoulder, onTheBall, outOfHisChest, overTheRoofs, ownDoor, pastThePost, playedBack, rideAt, RIGHT_EYES, RING, saltToSign, saltWord, screenField, SCREWED, screwToWheel, SHELF, shelfZoom, sideBySide, SUN_FALL, someoneYouKnow, STAYS, sumoHall, threadToHisBack, throughTheGap, throughThePane, ticketAndCard, toyShelf, underLantern, underTheHem, underTheTowel, upTheMast, visitorAt } from '../lib/s4b_parts.mjs';
import { betweenViews } from '../lib/henry.mjs';
import { stillThere } from '../lib/hook_parts.mjs';
import { box, faded, within } from '../lib/s4a_parts.mjs';

/** 0 → 1 for a camera that starts softly and then comes nearer evenly */
const creeps = (from, to, t) => { const u = lin(from, to, t); return (u < 0.2 ? 2.5 * u * u : u - 0.1) / 0.9; };
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

/** The visitor's steps, from the lantern into the yard of the temple */
const walkAt = (t, s) => 0.85 * (t - said(s, '4.51', 'strangers') + 0.4);
const shoulderAt = (t, s) => {
  const [start, her, shoulder, robot, parrot, shows, home] = [s.r('4.52'), ...['her', 'shoulder', 'robot', 'parrot', 'shows', 'from home'].map((word) => said(s, '4.52', word))];
  const tip = s2(lin(parrot - 0.25, parrot + 0.05, t)) * (1 - s2(lin(parrot + 0.35, parrot + 0.7, t)));
  const show = s2(lin(shows - 0.35, shows + 0.15, t));
  return {
    face: mix(62, 118, s2(lin(shoulder - 0.1, shoulder + 0.5, t))) + 8 * Math.sin(1.3 * Math.max(0, t - start)) - 84 * show, turn: 0.35 * Math.sin(2.1 * (t - shoulder)) * (1 - show) - 0.95 * show,
    tilt: 0.9 * tip - 0.12 * show, nod: -0.25 * show, point: show, home: lin(her - 0.05, her + 0.45, t), line: lin(her + 0.3, shoulder + 0.35, t), flare: s2(lin(home - 0.2, home + 0.15, t)) * (1 - s2(lin(home + 0.3, home + 0.9, t))), amp: 1 - s2(lin(robot - 0.4, robot + 0.3, t)), ph: walkAt(t, s), push: lin(start, s.r('4.53'), t),
  };
};

const lanternAt = (t, s) => {
  const [walks, old] = ['walks', 'old'].map((word) => said(s, '4.51', word));
  return { title: lin(walks - 0.12, old + 0.1, t), ph: walkAt(t, s), push: lin(s.r('4.51'), s.r('4.52'), t) };
};

const gapAt = (t, s) => 330 * (1 - lin(said(s, '4.53', 'sumo') - 0.5, said(s, '4.53', 'sumo') + 0.05, t) ** 2.4);
const sumoSalt = (ctx, t, s, rest = {}) => {
  const [word, says] = [s.r('4.54'), said(s, '4.54', 'says')];
  const [hx, hy] = fighterHand(0, 1);
  saltWord(ctx, t, { u: lin(word - 0.2, says + 0.1, t), done: lin(word + 0.45, says + 0.2, t), from: [RING.right + RING.aside - (hx * RING.h) / 1000, RING.y + (hy * RING.h) / 1000], ...rest });
};
function sumo(ctx, t, s, salt = t > s.r('4.54') - 0.2 ? (c) => sumoSalt(c, t, s) : null) {
  const [hit, word] = [said(s, '4.53', 'sumo') + 0.05, s.r('4.54')];
  sumoHall(ctx, t, { gap: gapAt(t, s), hit: t - hit, apart: lin(word - 0.55, word + 0.35, t), thrown: lin(word - 0.5, word + 0.02, t), salt });
}

const doorAt = (t, s) => {
  const [says, own] = [said(s, '4.55', 'says'), said(s, '4.55', 'own')];
  const screwed = lin(says - 0.2, own - 0.15, t);
  return { screwed, hum: Math.min(1, 8 * screwed) * Math.min(1, 10 * (1 - screwed)), away: lin(own + 0.05, own + 0.75, t) };
};
const shelfPush = (t, s) => creeps(s.r('4.56') - 0.6, s.r('4.57'), t); // up to the cut, the shelf never quite stands still
const shelfAt = (t, s) => ({ sweep: lin(s.w('clever') - 0.75, s.we('toy') + 0.75, t), push: shelfPush(t, s) });

/** The moth: it lands on the one with the dark eyes, which does not care, goes over to the light, flies once round through its beam before the words are there, and leaves when it turns to us */
function mothAt(t, { dark, thing, bright, someone, tell, last }) {
  if (t < dark + 0.1 || t > last + 1.05) return null;
  const [there, here, crown] = [[486, 212], [1366, 210], [1354, 238]];
  const ways = [[dark + 0.1, thing + 0.15, [-120, 560], [120, 60], [420, 40], there], [bright + 0.22, someone + 0.3, there, [760, -80], [1000, 520], here], [tell + 0.02, tell + 2.45, here, [1240, 60], [930, 190], [850, 330], [780, 460], [1110, 540], crown], [last + 0.12, last + 1.05, crown, [1450, 120], [1580, 470], [1920, 330]]];
  const [start, end, ...points] = ways.filter(([from]) => t >= from).at(-1);
  const u = s2(lin(start, end, t));
  const place = (way) => { // along one curve, or two that go over into each other
    const curves = (points.length - 1) / 3;
    const n = Math.min(curves - 1, Math.floor(way * curves));
    const [v, [a, b, c, d]] = [way * curves - n, points.slice(3 * n, 3 * n + 4)];
    return [0, 1].map((k) => (1 - v) ** 3 * a[k] + 3 * (1 - v) ** 2 * v * b[k] + 3 * (1 - v) * v * v * c[k] + v ** 3 * d[k]);
  };
  const [x, y] = place(u);
  const air = Math.min(1, 6 * u, 6 * (1 - u));
  const [ahead] = place(Math.min(1, u + 0.05));
  return { x: x + 9 * air * Math.sin(11 * t), y: y + 16 * air * Math.sin(8.3 * t), open: mix(0.62 + 0.3 * Math.sin(2.4 * t), 0.5 + 0.5 * Math.sin(17 * t), air), turn: air * clamp((ahead - x) / 60, -1, 1) * 0.7 };
}
/** All that happens on the counter: the eyes close, the two of them, the words in its light, the eyes again */
const counterAt = (t, s) => {
  const [answer, wordless, eyes, light, when, somebody, inside, dark, thing] = [said(s, '4.57', 'answer'), said(s, '4.57', 'without'), said(s, '4.58', 'eyes'), said(s, '4.58', 'light'), said(s, '4.58', 'when'), said(s, '4.58', 'somebody'), said(s, '4.58', 'inside'), s.r('4.59'), said(s, '4.59', 'thing')];
  const [bright, someone, tell, company, last, speaks] = [s.r('4.60'), said(s, '4.60', 'someone'), s.r('4.61'), said(s, '4.61', 'company'), s.r('4.62'), said(s, '4.62', 'speaks')];
  const back = q4(lin(dark - 0.35, dark + 0.85, t));
  const aside = q4(lin(tell + 0.1, tell + 1.5, t));
  const into = lin(speaks - 0.1, s.b + 0.42, t) ** 1.8; // the flight into its eye goes on while the clip already runs in there
  const home = s2(lin(last, speaks + 0.35, t));
  const [close, near, eye] = [EYES_CLOSE * (0.93 + 0.17 * creeps(s.a, dark - 0.35, t)), 2, 32];
  const zoom = (1 + 0.09 * creeps(dark, last, t)) * (back < 1 ? close ** (1 - back) : aside < 1 ? near ** aside : near * (eye / near) ** into);
  const at = back < 1 ? [mix(960, RIGHT_EYES[0], back), mix(460, RIGHT_EYES[1], back)] : aside < 1 ? [mix(RIGHT_EYES[0], 1460, aside), mix(RIGHT_EYES[1], 470, aside)] : [mix(mix(1460, 960, home), 960 + 76 * zoom, s2(into)), mix(470, 530, s2(into))];
  const on = back < 0.02 ? lin(inside - 0.12, inside + 0.36, t) : t < bright ? 1 - lin(dark + 0.35, dark + 0.75, t) : lin(bright + 0.02, bright + 0.4, t);
  return {
    at, zoom, from: RIGHT_EYES, eyes: on, dim: 1 - on, bright: s2(lin(bright + 0.15, bright + 0.95, t)),
    behind: t < dark - 0.35 ? { // first the lane is in its eyes and somebody looks in, then it gets dark in there, a door opens, and somebody comes home
      since: t - s.a, street: 1 - s2(lin(eyes - 0.4, eyes, t)),
      visitor: { come: lin(s.a - 0.9, answer - 0.15, t) ** 0.8, bend: s2(lin(wordless + 0.1, wordless + 0.9, t)), wave: s2(lin(answer - 0.35, answer + 0.05, t)) * (1 - s2(lin(wordless + 0.15, wordless + 0.6, t))), glance: Math.sin(2.6 * (t - wordless - 0.4)) * s2(lin(wordless + 0.3, wordless + 0.8, t)) },
      door: s2(lin(light - 0.28, light + 0.2, t)), there: lin(light - 0.05, when + 0.1, t), sit: lin(when, somebody + 0.18, t), lap: lin(somebody + 0.1, somebody + 0.42, t), run: lin(somebody + 0.28, inside + 0.05, t), shape: 1 - s2(lin(inside + 0.25, dark - 0.4, t)),
    } : null,
    thing: lin(thing - 0.25, thing + 0.15, t), someone: lin(someone - 0.25, someone + 0.15, t),
    guest: mothAt(t, { dark, thing, bright, someone, tell, last }),
    yaw: -34 * s2(lin(tell + 0.2, tell + 1.2, t)) * (1 - s2(lin(last + 0.1, last + 0.8, t))) - 24 * s2(lin(bright + 0.3, bright + 0.65, t)) * (1 - s2(lin(someone - 0.1, someone + 0.4, t))), nod: 0.1 * Math.sin(1.2 * t) * back - 0.3 * s2(lin(someone - 0.2, someone + 0.3, t)) * (1 - s2(lin(tell, tell + 0.4, t))), sway: 0.25 * Math.sin(0.9 * t) * aside * (1 - s2(into)),
    away: aside, cone: s2(lin(tell + 0.15, tell + 1.45, t)), light: 1 - s2(lin(last - 0.05, last + 0.6, t)), credit: s2(lin(company - 0.1, company + 0.4, t)), flood: 0.34 * s2(lin(0.2, 0.8, into)),
  };
};

/** The camera goes to the left, into the house next door: the edge of its wall passes by */
function besideOnTheLeft(ctx, u, before, after) {
  const x = W * s2(u);
  ctx.save(); ctx.translate(x, 0); within(ctx, box(0, 0, W, H), before); ctx.restore();
  ctx.save(); ctx.translate(x - W, 0); within(ctx, box(0, 0, W, H), after); ctx.restore();
  const half = 34 * s2(lin(0, 0.14, u)) * (1 - s2(lin(0.86, 1, u))); // it comes round the edge of the picture
  if (half > 0) form(ctx, box(x - half, -20, 2 * half, H + 40), '#5a3a82', sh(x + 50, 0, x - 10, 0, '#ffc08a', 0.8), sh(x - 60, 0, x - 10, 0, '#2a1c58', 0.8));
}

// ── on the carpet: who sits where, and the way of the ball. She has her back to him ──
const SHE = [-0.45, -0.32];
const TOYS_AT = { bear: [-1.52, -1.25], dino: [0.06, -1.3], elephant: [-1.72, -0.2] };
const BALL_AT = { her: [-0.92, -0.28], bear: [-1.36, -0.99], elephant: [-1.42, -0.22], bed: [0.36, 0.96] };
/** The ball on its way: legs = [[from, to, start, end, ease, hop], …] → where it is, how high it hops (m), and how far it has turned */
function ballOnWay(t, legs) {
  let [turn, roll, up] = [0, 0, 0];
  let [X, Z] = legs[0][0];
  for (const [from, to, start, end, ease = s2, hop = 0] of legs) {
    const u = ease(lin(start, end, t));
    if (t >= start) { [X, Z] = [mix(from[0], to[0], u), mix(from[1], to[1], u)]; up = hop * Math.sin(Math.PI * u); }
    turn += ((to[0] - from[0]) * u) / BALL_R;
    roll -= ((to[1] - from[1]) * u) / BALL_R;
  }
  return { X, Z, turn, roll, up };
}
const slows = (u) => 1 - (1 - u) ** 2.2;
const pushed = (u) => u * (1.25 - 0.25 * u);
/** 4.73 to 4.75: to the elephant and back, to the bear and back, and the third time it comes back past her and rolls on to his bed. There it stays */
function playAt(t, s) {
  const [start, speak, children, play, back, couldnt] = [s.r('4.73'), said(s, '4.74', 'speak'), said(s, '4.74', 'children'), said(s, '4.74', 'play'), said(s, '4.74', 'plays back'), s.r('4.75')];
  const { her, bear, elephant, bed } = BALL_AT;
  const pushes = [start + 0.9, start + 2.05, play - 0.12]; // when she gives it a push
  const hits = [pushes[0] + 0.36, pushes[1] + 0.42, play + 0.26]; // when it arrives there
  const caught = [start + 0.68, hits[0] + 0.5, hits[1] + 0.55]; // when it is with her (again)
  const there = couldnt - 0.06;
  const way = ballOnWay(t, [[her, elephant, pushes[0], hits[0], pushed], [elephant, her, hits[0], caught[1], slows, 0.05], [her, bear, pushes[1], hits[1], pushed], [bear, her, hits[1], caught[2], slows, 0.05], [her, elephant, pushes[2], hits[2], pushed], [elephant, bed, hits[2], there, slows, 0.07]]);
  const bump = t - (there - 0.04);
  const thrust = Math.max(...pushes.map((at) => s2(lin(at - 0.08, at + 0.16, t)) * (1 - s2(lin(at + 0.28, at + 0.7, t)))));
  const windUp = Math.max(...pushes.map((at) => s2(lin(at - 0.42, at - 0.18, t)) * (1 - s2(lin(at - 0.12, at, t)))));
  const holds = Math.max(...pushes.map((at, i) => s2(lin(caught[i] - 0.26, caught[i] + 0.02, t)) * (1 - s2(lin(at + 0.16, at + 0.5, t)))));
  const pats = [speak + 0.46, speak + 0.86, speak + 1.26]; // while it lies with her she lets it hop: he can't speak, and she does not look round
  const hop = pats.reduce((sum, at) => sum + Math.sin(Math.PI * lin(at, at + 0.34, t)), 0);
  const own = { ...way, up: way.up + 0.07 * hop, X: way.X - (bump > 0 ? 0.03 * Math.exp(-5 * bump) * Math.sin(12 * bump) : 0) };
  const round = s2(lin(back + 0.08, back + 0.58, t)) * (1 - s2(lin(couldnt + 0.55, couldnt + 1.05, t))); // she looks round after it, and turns back to her toys
  const rocks = (at) => (t > at ? Math.exp(-4.2 * (t - at)) * Math.sin(12 * (t - at)) : 0);
  const plays = { t, pose: 'push', reach: onTheBall(way, holds, -0.09 * hop), lean: 74 * thrust - 34 * windUp, nod: 0.15 + 0.5 * thrust - 0.25 * windUp - 0.2 * hop };
  const yaw = mix(-80, 80, round);
  const she = inRoom.girl(...SHE, { ...(yaw < -45 ? plays : { t, pose: 'sit', nod: mix(0.1, 0.35, s2(lin(45, 80, yaw))) }), yaw, turning: true });
  return {
    own,
    nod: 0.3 + 0.1 * Math.sin(0.9 * t) + 0.12 * rocks(hits[0]) - 0.75 * s2(lin(speak - 0.35, speak + 0.2, t)) * (1 - s2(lin(children - 0.2, children + 0.4, t))) + 1.6 * s2(lin(back + 0.35, there, t)), // his look follows the ball
    sun: { X: bed[0] - 0.05, Z: bed[1] - 0.12, a: 0.8 * s2(lin(couldnt - 0.1, couldnt + 0.45, t)) }, // the sun has come as far as the ball
    things: [
      she,
      inRoom.toy('bear', ...TOYS_AT.bear, { back: true, t, nod: 0.3 * rocks(hits[1]), fall: 0.1 * rocks(hits[1]) }),
      inRoom.toy('dino', ...TOYS_AT.dino, { back: true, t }),
      inRoom.toy('elephant', ...TOYS_AT.elephant, { t, nod: 0.35 * (rocks(hits[0]) + rocks(hits[2])), fall: -0.12 * (rocks(hits[0]) + rocks(hits[2])) }),
    ],
  };
}

/** 4.72: she comes round the corner behind the door and runs up to us, the ball always before her. round 0..1 = she turns from the side towards us */
function doorway(t, s) {
  const [start, end] = [said(s, '4.72', 'little girl') - 0.9, s.r('4.73') - 0.3];
  const wayAt = (come) => [mix(-1.45, -2.66, s2(lin(0, 0.4, come))) + 0.62 * s2(lin(0.36, 1, come)), mix(4.2, 1.3, s2(lin(0.14, 1, come)))];
  const come = lin(start, end, t);
  const [X, Z] = wayAt(come);
  const ahead = s2(lin(0.16, 0.46, come)); // first it rolls to the left, then towards us
  let long = 0; // metres she has run, for her steps
  for (let i = 1; i <= 40; i++) { const [a, b] = [wayAt(((i - 1) / 40) * come), wayAt((i / 40) * come)]; long += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  const own = { X: X + mix(-0.42, 0.2, ahead), Z: Z + mix(-0.02, -0.34, ahead) };
  return { come, X, Z, long, own: { ...own, turn: (own.X + 1.87) / BALL_R, roll: (4.18 - own.Z) / BALL_R }, round: lin(0.28, 0.42, come) };
}
/** 4.71 and 4.72, one camera: beside him while we look in through the little door, then back until the whole room is there, then towards her */
const henryCam = (t, s) => {
  const [henry, aside] = [said(s, '4.72', 'Henry'), said(s, '4.72', 'aside')];
  const nearer = s2(lin(aside - 0.4, s.r('4.73') + 0.3, t));
  return nearer > 0 ? betweenViews(HENRY_VIEWS.whole, HENRY_VIEWS.nearer, nearer) : betweenViews(HENRY_VIEWS.beside, HENRY_VIEWS.whole, s2(lin(henry - 0.25, henry + 1.2, t)));
};
/** His room as it is in 4.71 behind the little door and in 4.72 all around us */
function hisRoom(ctx, t, s) {
  const [isnt, henry, evans, aside] = [said(s, '4.71', 'isn'), said(s, '4.72', 'Henry'), said(s, '4.72', 'Evans'), said(s, '4.72', 'aside')];
  const { come, X, Z, long, own, round } = doorway(t, s);
  const walk = { t, pose: 'hold', ph: 1.15 * long, amp: Math.min(1, 8 * (1 - come)) };
  const she = inRoom.girl(X, Z, { ...walk, yaw: -80 * (1 - s2(round)), turning: true });
  const cam = henryCam(t, s);
  const awake = s2(lin(isnt - 0.1, isnt + 0.6, t));
  henryDay(ctx, t, {
    cam, day: s2(lin(isnt - 0.2, isnt + 0.75, t)), door: 0.96, nod: mix(1, 0.12 * Math.sin(0.9 * t) - 0.5 * (1 - s2(lin(henry, aside, t))), awake), title: lin(henry + 0.1, evans + 0.6, t) * (1 - s2(lin(aside + 0.2, aside + 0.8, t))),
    things: come > 0 ? [she, inRoom.ball(own.X, own.Z, own)].map((thing) => inRoom.comingIn(thing, cam)) : [],
  });
}
const ballInPicture = (cam, { X, Z, roll, turn }) => { const S = stage(cam); const [x, y] = S.pt(X, 0, Z); return { at: [x, y - BALL_R * S.k(Z), BALL_R * S.k(Z)], tip: S.fl(X + 2 * BALL_R * SUN_FALL[0], Z + 2 * BALL_R * SUN_FALL[1]), roll, turn }; };
const carpetCam = (t, s) => betweenViews(HENRY_VIEWS.carpet, HENRY_VIEWS.bedside, creeps(s.r('4.73') + 0.6, s.r('4.76'), t));
/** rolling(ctx) = draws the ball instead of the one that lies there */
function carpet(ctx, t, s, { withBall = true, rolling = null } = {}) {
  const { own, things, ...rest } = playAt(t, s);
  henryDay(ctx, t, { cam: carpetCam(t, s), door: 0.96, ...rest, things: [...things, inRoom.ball(own.X, own.Z, { ...own, there: withBall }), ...(rolling ? [{ X: own.X, Z: own.Z - 0.001, draw: rolling }] : [])] });
}
/** 4.65: H.09 with the thread on his back. pane(ctx) = something on the window behind both */
function bathroom(ctx, t, s, pane = null) {
  const [start, end] = [s.r('4.65'), s.r('4.66')];
  stillThere(ctx, t, { near: lin(start, end, t), behind(c) { pane?.(c); threadToHisBack(c, t, s2(lin(start - 0.1, start + 0.9, t)), said(s, '4.65', 'stood')); } });
}
/** 4.66 to 4.68: the giant and the small one, side by side */
const twoAt = (t, s) => {
  const [one, different, hello, name] = [['4.66', 'one'], ['4.66', 'different'], ['4.67', 'hello'], ['4.68', 'Chifuyu']].map(([row, word]) => said(s, row, word));
  return {
    same: q4(lin(one - 0.1, different + 0.45, t)), greet: s2(lin(hello - 0.75, hello - 0.15, t)), eyes: lin(hello - 0.5, hello - 0.1, t), word: lin(hello - 0.12, hello + 0.55, t),
    tags: lin(name - 0.2, name + 0.2, t), dusk: s2(lin(name - 0.1, name + 0.7, t)), near: creeps(s.r('4.66') + 0.3, name, t),
  };
};
/** 4.69 and 4.70: out of the dark into the light under the lamp */
const guestLook = (t, s) => {
  const [stranger, named, guest] = [s.r('4.70'), said(s, '4.70', 'name'), said(s, '4.70', 'guest')];
  return { step: lin(stranger + 0.05, named + 0.35, t), warm: s2(lin(named, guest, t)), near: creeps(stranger - 1.6, s.b, t), breath: Math.sin(2.6 * t) };
};
/** 4.71: the little door opens once more, and it is somebody you know */
const insideAt = (t, s) => {
  const [one, inside] = ['one', 'inside'].map((word) => said(s, '4.71', word));
  return { handle: s2(lin(one - 0.22, one - 0.04, t)) * (1 - s2(lin(inside + 0.1, inside + 0.4, t))), open: (0.92 + 0.02 * Math.sin(1.7 * t)) * (1 - (1 - lin(one - 0.02, inside + 0.65, t)) ** 3), near: lin(s.r('4.71'), s.r('4.72'), t) };
};
/** 4.77: up along the mast to the screen, and who is on it */
const mastLook = (t, s) => {
  const [plain, tablet, face, knew] = [s.w('plain'), s.w('tablet'), s.w('face'), s.w('knew')];
  return {
    up: s2(lin(plain + 0.1, tablet + 0.1, t)), bend: bk(lin(tablet - 0.05, tablet + 0.75, t), 1.1), face: s2(lin(face - 0.45, face - 0.05, t)), near: 0.24 * s2(lin(tablet - 0.2, face - 0.4, t)) + 0.76 * s2(lin(face - 0.7, knew + 0.2, t)), call: s2(lin(tablet - 0.1, tablet + 0.2, t)),
    tilt: Math.sin(1.5 * (t - face)), hem: 150 * (1 - s2(lin(tablet - 0.3, tablet + 0.4, t))),
  };
};
/** 4.78 and 4.79: the ball comes back, and who was in there */
const pushedBack = (t, s) => {
  const [start, end, play, was, him] = [s.r('4.78'), s.r('4.80'), said(s, '4.78', 'play'), s.r('4.79'), said(s, '4.79', 'him')];
  return {
    way: ballOnWay(t, [[[-1.28, -0.02], [STAYS.X, STAYS.Z], play + 0.2, play + 0.95, slows]]),
    reach: s2(lin(start - 0.1, play + 0.1, t)) * (1 - 0.6 * s2(lin(play + 0.5, play + 1.2, t))), nudge: s2(lin(play + 0.07, play + 0.25, t)) * (1 - s2(lin(play + 0.35, play + 0.75, t))),
    joy: s2(lin(play + 0.65, play + 1.1, t)), glow: lin(was - 0.15, him + 0.12, t), him: s2(lin(him - 0.05, him + 0.25, t)), near: lin(start, end, t),
  };
};
const boardStep = (t, s) => { const [start, end] = [s.r('4.80') + 0.2, s.r('4.81') - 0.45]; return (7 * Math.max(0, t - start)) / (end - start); }; // goes on, so its tail comes to rest as well
const boardAt = (t, s, away = 1) => {
  const [voice, computer] = [said(s, '4.80', 'voice'), said(s, '4.80', 'computer')];
  return { step: boardStep(t, s), from: hisLight(1, away), voice: t > voice - 0.2 ? t - voice + 0.2 : null, warm: s2(lin(voice - 0.1, computer + 0.8, t)) };
};
const nameAt = (t, s) => {
  const [robot, called, name] = ['robot', 'called', 'Stretch'].map((word) => said(s, '4.81', word));
  return { letters: 6 * lin(robot + 0.1, name + 0.25, t), bow: s2(lin(called - 0.25, name + 0.35, t)), hands: s2(lin(s.r('4.81') + 0.05, robot + 0.4, t)) * (1 - s2(lin(name + 0.4, name + 1, t))), swing: Math.sin(2.6 * t) * Math.exp(-0.6 * Math.max(0, t - name)), near: lin(s.r('4.81'), s.r('4.82'), t) };
};

/** Out of a clip: the camera goes back from the field [x, y, width] in which it was playing, and in the end the field is empty */
const backFrom = (field) => ({ k: 'fn', lead: 0.12, dur: 0.95, fn: (ctx, u, clip, after) => clipInField(ctx, field, q4(u), 1 - lin(0.72, 1, u), after, clip) });

export default (T) => [
  // ── 4.48 and 4.49 · a day out, and a job ──
  {
    id: '4.48',
    pre: 0.98, // the clip is over a second before this row
    fromClip: backFrom([560, 250, 800]),
    draw(ctx, t, s) {
      const [out, job, name, tokyo] = [said(s, '4.48', 'out'), s.r('4.49'), said(s, '4.49', 'Aya'), said(s, '4.49', 'Tokyo')];
      ticketAndCard(ctx, t, {
        list: spoken(T, 'a day out', undefined, s.r('4.48')).map((word, i) => ({ ...word, w: ['ONE', 'DAY', 'OUT'][i] })),
        sun: lin(s.a + 0.85, s.a + 2.2, t), tear: lin(out - 0.32, out + 0.62, t), turn: s2(lin(job - 0.12, job + 0.62, t)), hands: lin(job + 0.2, name + 0.62, t),
        name: lin(name - 0.05, name + 0.3, t), job: lin(tokyo - 0.2, tokyo + 0.15, t), near: creeps(s.a + 0.83, s.b, t),
      });
    },
    out: {
      k: 'fn', lead: 0.6, dur: 1.4, fn: cardToWindow,
    },
  },
  // ── 4.50 · the lane below her window ──
  {
    id: '4.50',
    draw(ctx, t, s) {
      ayaAtWindow(ctx, t, t - s.a, { look: 0.3 * Math.sin(0.9 * (t - s.a)) });
    },
    out: {
      k: 'fn', lead: 0.6, dur: 1.4,
      fn(ctx, u, before, after, t, s) { // down into the amber hood of the rickshaw, and its hoops are the ribs of the lantern
        const dive = lin(0, 0.54, u) ** 1.5;
        const { x, y, turn } = rideAt(0, t - s.a);
        if (u < 0.56) {
          const at = [mix(x, 960, s2(dive)), mix(y, 540, s2(dive))];
          ctx.save();
          ctx.translate(...at);
          ctx.rotate(-turn * s2(dive));
          ctx.scale(17 ** dive, 17 ** dive);
          ctx.translate(-x + 38 * Math.sin(turn) * dive, -y - 38 * Math.cos(turn) * dive);
          before(ctx);
          ctx.restore();
        }
        if (u > 0.42) onItsPage(ctx, s2(lin(0.42, 0.54, u)), (c) => underLantern(c, t, { ...lanternAt(t, s), down: s2(lin(0.46, 1, u)) }));
      },
    },
  },
  // ── 4.51 · a lantern as large as a house ──
  {
    id: '4.51',
    draw(ctx, t, s) {
      underLantern(ctx, t, lanternAt(t, s));
    },
    out: {
      k: 'fn', lead: 0.55, dur: 1.4,
      fn(ctx, u, before, after, t, s) {
        const [{ ph, push }, there] = [lanternAt(t, s), shoulderAt(t, s)];
        const z = 1 + 0.05 * push;
        const start = [960 + (1236 - 960) * z, 620 + (958 - 12 * ph - 620) * z, (316 - 7 * ph) * z];
        pastThePost(ctx, u, before, (c, drift) => onOneShoulder(c, t, { ...there, part: 'ground', drift }), (c) => onOneShoulder(c, t, { ...there, part: 'people' }), start, visitorAt(there.push), z);
      },
    },
  },
  // ── 4.52 · as large as a parrot ──
  {
    id: '4.52',
    draw(ctx, t, s) {
      onOneShoulder(ctx, t, shoulderAt(t, s));
    },
    out: {
      k: 'fn', lead: 0.55, dur: 1.4,
      fn(ctx, u, before, after, t, s) {
        const look = shoulderAt(t, s);
        blindGoesUp(ctx, u, (c, gone) => onOneShoulder(c, t, { ...look, gone }), after);
      },
    },
  },
  // ── 4.53 and 4.54 · two mountains, a handful of salt ──
  {
    id: '4.53',
    draw(ctx, t, s) {
      sumo(ctx, t, s);
    },
    out: {
      k: 'fn', lead: 0.5, dur: 1.15,
      fn(ctx, u, before, after, t, s) { // the door comes in from the right, and the salt lies down on its sign
        const x = (W + 95) * (1 - s2(lin(0.02, 0.8, u))); // with its shadow outside at first
        sumo(ctx, t, s, (c) => sumoSalt(c, t, s, { a: 1 - s2(lin(0.04, 0.32, u)), light: 1 - s2(lin(0, 0.55, u)) }));
        ctx.save();
        ctx.translate(x, 0);
        form(ctx, box(-70, 0, 70, H), rgba('#2a1244', 0.4), sh(-90, 0, -10, 0, '#2a1244', 0.5));
        ownDoor(ctx, t, { ...doorAt(t, s), letters: s2(lin(0.86, 1, u)) });
        ctx.restore();
        faded(ctx, s2(lin(0, 0.06, u)) * (1 - s2(lin(0.9, 1, u))), (c) => saltToSign(c, u));
      },
    },
  },
  // ── 4.55 · a home of her own ──
  {
    id: '4.55',
    draw(ctx, t, s) {
      ownDoor(ctx, t, doorAt(t, s));
    },
    out: {
      k: 'fn', lead: 0.95, dur: 2.6,
      fn(ctx, u, before, after, t, s) { // the cross of the screw stands as it stood, then the wheel rolls back
        const push = shelfPush(t, s);
        const [x, y, r] = SHELF.wheel;
        const z = shelfZoom(push);
        screwToWheel(ctx, u, before, (c) => toyShelf(c, { push, wheel: SCREWED * (1 - s2(lin(HUB_AT, 1, u))) }), [960 + (x - 960) * z, 460 + (y - 460) * z, 0.62 * r * z]);
      },
    },
  },
  // ── 4.56 · a clever toy? ──
  {
    id: '4.56',
    draw(ctx, t, s) {
      toyShelf(ctx, shelfAt(t, s));
    },
  },
  // ── 4.57 to 4.62 · dark eyes, bright eyes ── one place, the camera goes back and comes near again
  {
    id: '4.57',
    draw(ctx, t, s) {
      const look = counterAt(t, s);
      const list = spoken(T, 'when there', 'in there', s.r('4.61'), { 0: '“when', 1: 'there’s', 2: 'a', 3: 'soul', 4: 'in', 5: 'there”' });
      onCounter(ctx, t, { ...look, beam: (c) => coneOfEyes(c, t, { list, eye: [look.at[0] - 55 * look.zoom, look.at[1] + 3 * look.zoom], reach: look.cone, a: look.light, credit: look.credit }) });
      if (look.flood > 0) { ctx.fillStyle = rgba('#ffe6a8', look.flood); ctx.fillRect(0, 0, W, H); }
    },
    out: { // we fly on into its left eye, and in the light in there the clip already runs
      k: 'fn', lead: 0.15, dur: 0.6,
      fn(ctx, u, before, clip, t, s) {
        before(ctx);
        const { at, zoom } = counterAt(t, s);
        const [x, y, rx, ry] = eyeAt(at, zoom);
        within(ctx, (q) => q.ellipse(x, y, rx, ry, 0, 0, 7), (q) => faded(q, s2(lin(0, 0.42, u)), clip));
      },
    },
  },
  // ── 4.64 · a stranger, somewhere else ──
  {
    id: '4.64',
    pre: 0.98,
    fromClip: { k: 'fn', lead: 0.12, dur: 0.95, fn: (ctx, u, clip, after) => clipToAttic(ctx, [560, 250, 800], u, after, clip) },
    draw(ctx, t, s) {
      const [stranger, somewhere, looking, robot] = [s.w('stranger'), s.w('somewhere'), s.w('looking'), s.w('robot')];
      overTheRoofs(ctx, t, {
        lamp: s2(lin(s.a + 0.2, s.a + 0.66, t)), glare: 1 - s2(lin(s.a + 0.6, s.a + 1.1, t)), out: q4(lin(stranger + 0.02, looking + 0.1, t)), line: lin(somewhere + 0.3, looking + 0.35, t), eyes: 0.35 + 0.65 * s2(lin(looking + 0.2, looking + 0.55, t)),
        turn: -0.35 * (1 - s2(lin(looking - 0.2, looking + 0.4, t))), nod: 0.06 * Math.sin(1.4 * t), second: s2(lin(robot + 0.15, s.b + 0.1, t)),
      });
    },
    out: { k: 'fn', lead: 0.5, dur: 1, fn: besideOnTheLeft },
  },
  // ── 4.65 · what stood in your bathroom ── picture for picture H.09, only the thread is new
  {
    id: '4.65',
    draw(ctx, t, s) {
      bathroom(ctx, t, s);
    },
    out: { k: 'fn', lead: 0.5, dur: 1.22, fn: (ctx, u, before, after, t, s) => throughThePane(ctx, u, (c, pane) => bathroom(c, t, s, pane), (c, below) => sideBySide(c, t, { ...twoAt(t, s), below })) },
  },
  // ── 4.66 to 4.68 · no difference to be seen, until one says hello ──
  {
    id: '4.66',
    draw(ctx, t, s) {
      sideBySide(ctx, t, twoAt(t, s));
    },
    out: { k: 'fn', lead: 0.45, dur: 1.15, fn: (ctx, u, before, after, t) => lightToPool(ctx, u, before, after, (c, on) => besideTheLight(c, t, { on, breath: Math.sin(2.6 * t) })) },
  },
  // ── 4.69 and 4.70 · in hiding, and with a name ──
  {
    id: '4.69',
    draw(ctx, t, s) {
      besideTheLight(ctx, t, guestLook(t, s));
    },
    out: { k: 'fn', lead: 0.33, dur: 1.38, fn: (ctx, u, before, after, t, s) => outOfHisChest(ctx, t, u, before, insideAt(t, s), guestLook(t, s).near) },
  },
  // ── 4.71 · the one inside ──
  {
    id: '4.71',
    draw(ctx, t, s) {
      someoneYouKnow(ctx, t, { ...insideAt(t, s), standing: (c) => hisRoom(c, t, s) });
    },
    out: { k: 'fn', lead: 0.7, dur: 1.15, fn: (ctx, u, before, after, t, s) => throughTheGap(ctx, t, u, insideAt(t, s), (c) => hisRoom(c, t, s)) },
  },
  // ── 4.72 · Henry, and the little girl ──
  {
    id: '4.72',
    draw(ctx, t, s) {
      hisRoom(ctx, t, s);
    },
    out: {
      k: 'fn', lead: 0.6, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        behindTheBall(ctx, u, before, (c, rolling) => carpet(c, t, s, { withBall: false, rolling }), ballInPicture(henryCam(t, s), doorway(t, s).own), ballInPicture(carpetCam(t, s), playAt(t, s).own));
      },
    },
  },
  // ── 4.73 to 4.75 · three toys, one ball, and the one she never rolls it to ──
  {
    id: '4.73',
    draw(ctx, t, s) {
      carpet(ctx, t, s);
    },
    out: { // the towel falls over us, the sun is still on it
      k: 'fn', lead: 0.45, dur: 1.6,
      fn(ctx, u, before, after, t) {
        before(ctx);
        underTheTowel(ctx, t, { x: 3400, up: (H + 60) * (1 - s2(lin(0, 0.58, u))) + 40 * Math.sin(Math.PI * lin(0.5, 0.75, u)), pan: 900 * (1 - s2(lin(0.24, 1, u))) });
      },
    },
  },
  // ── 4.76 · under the towel, and what comes rolling up ──
  {
    id: '4.76',
    draw(ctx, t, s) {
      const [robot, rolling, her] = [s.w('robot'), s.w('rolling'), said(s, '4.76', 'to her')];
      const come = lin(robot - 0.35, her, t);
      const x = mix(2160, 1330, 1 - (1 - come) ** 2);
      const stop = t - her;
      underTheHem(ctx, s2(lin(s.a + 0.7, s.b - 0.4, t)), (c) => carpet(c, s.a + 0.7, s), (c) => upTheMast(c, s.b - 0.4));
      underTheTowel(ctx, t, { x, lean: -0.012 * Math.sin(Math.PI * come) + (stop > 0 ? 0.03 * Math.exp(-3.4 * stop) * Math.sin(9 * stop) : 0), look: 0.5 * s2(lin(rolling, her, t)) });
    },
    out: { // she lifts the hem
      k: 'fn', lead: 0.4, dur: 1.05,
      fn(ctx, u, before, after, t) {
        after(ctx);
        underTheTowel(ctx, t, { x: 1330, look: 0.5, up: (H + 60 - 150) * s2(lin(0.04, 1, u)), past: lin(0, 0.85, u) ** 1.7 });
      },
    },
  },
  // ── 4.77 · a plain thing on wheels ──
  {
    id: '4.77',
    draw(ctx, t, s) {
      upTheMast(ctx, t, mastLook(t, s));
    },
    out: { k: 'fn', lead: 0.5, dur: 1.2, fn: (ctx, u, before, after, t, s) => playedBack(ctx, t, { ...pushedBack(t, s), back: s2(u), mast: mastLook(t, s) }) },
  },
  // ── 4.78 and 4.79 · it wanted to play, it was him ──
  {
    id: '4.78',
    draw(ctx, t, s) {
      playedBack(ctx, t, pushedBack(t, s));
    },
    out: {
      k: 'fn', lead: 0.45, dur: 1.15,
      fn(ctx, u, before, after, t, s) { // we go over to him, the room goes out of focus, the board comes down in front of it
        const focus = s2(lin(0.4, 0.8, u));
        const away = s2(lin(0, 0.66, u));
        if (focus < 1) playedBack(ctx, t, { ...pushedBack(t, s), away });
        letterBoard(ctx, t, { ...boardAt(t, s, away), room: focus, up: 1000 * (1 - s2(lin(0.22, 1, u))) });
      },
    },
  },
  // ── 4.80 · in the voice his computer gives him ──
  {
    id: '4.80',
    draw(ctx, t, s) {
      letterBoard(ctx, t, boardAt(t, s));
    },
    out: {
      k: 'fn', lead: 0.4, dur: 0.95,
      fn(ctx, u, before, after, t, s) { // the board goes up, the mast comes, and the last letter falls onto the note
        const go = s2(lin(0, 0.85, u));
        const [name, board] = [nameAt(t, s), boardAt(t, s)];
        letterBoard(ctx, t, { ...board, lost: s2(lin(LET_GO, 0.3, u)), up: 1000 * go });
        nameOnTheMast(ctx, t, { ...name, fallen: 0, room: s2(lin(0.5, 1, u)), rise: 1100 * (1 - s2(lin(0.12, 0.95, u))) });
        fallingLetter(ctx, u, name);
      },
    },
  },
  // ── 4.81 · the robot is called Stretch ──
  {
    id: '4.81',
    draw(ctx, t, s) {
      nameOnTheMast(ctx, t, nameAt(t, s));
    },
    out: { k: 'fn', lead: 0.5, dur: 0.91, fn: (ctx, u, before, clip, t, s) => clipInField(ctx, screenField(nameAt(t, s).near), 1 - q4(u), lin(0, 0.05, u), before, clip) }, // into the screen, the clip is on it already
  },
];
