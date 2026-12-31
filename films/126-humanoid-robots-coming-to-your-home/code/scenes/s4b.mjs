// Part 4b, 4.48 to 4.82: Aya in Tokyo, the eyes that light up, the one who said hello, and Henry with the little girl in his family.
import { bk, clamp, form, lin, mix, openInto, q4, rgba, s2, sh, spoken, stage, W, H } from '../../../../bausatz/index.mjs';
import { ayaAtWindow, BALL_R, besideTheLight, coneOfEyes, EYES_CLOSE, fighterHand, HENRY_VIEWS, henryDay, inRoom, onCounter, onOneShoulder, overTheRoofs, ownDoor, RIGHT_EYES, RING, saltWord, sideBySide, someoneYouKnow, sumoHall, ticketAndCard, toyShelf, underLantern, underTheTowel, threadToHisBack } from '../lib/s4b_parts.mjs';
import { betweenViews } from '../lib/henry.mjs';
import { stillThere } from '../lib/hook_parts.mjs';
import { box, within } from '../lib/s4a_parts.mjs';

/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

const shoulderAt = (t, s) => {
  const [shoulder, robot, parrot, shows, home] = [s.w('shoulder'), s.w('robot'), s.w('parrot'), s.w('shows'), s.w('from home')];
  const tip = s2(lin(parrot - 0.25, parrot + 0.05, t)) * (1 - s2(lin(parrot + 0.35, parrot + 0.7, t)));
  const show = s2(lin(shows - 0.35, shows + 0.15, t));
  return {
    face: mix(62, 118, s2(lin(shoulder - 0.1, shoulder + 0.5, t))) + 8 * Math.sin(1.3 * t) - 84 * show, turn: 0.35 * Math.sin(2.1 * (t - shoulder)) * (1 - show) - 0.95 * show,
    tilt: 0.9 * tip - 0.12 * show, nod: -0.25 * show, point: show, home: lin(home - 0.35, home + 0.35, t), amp: 1 - s2(lin(robot - 0.4, robot + 0.3, t)), ph: 0.85 * (t - s.a), push: lin(s.a, s.b, t),
  };
};

function sumo(ctx, t, s, more = {}) {
  const [hit, word, says] = [said(s, '4.53', 'sumo') + 0.05, s.r('4.54'), said(s, '4.54', 'says')];
  const apart = lin(word - 0.55, word + 0.35, t);
  const thrown = lin(word - 0.5, word + 0.02, t);
  const [hx, hy] = fighterHand(0, 1);
  const from = [RING.right + RING.aside - (hx * RING.h) / 1000, RING.y + (hy * RING.h) / 1000];
  sumoHall(ctx, t, { gap: 330 * (1 - lin(hit - 0.55, hit, t) ** 2.4), hit: t - hit, apart, thrown, salt: t > word - 0.2 ? (c) => saltWord(c, t, { u: lin(word - 0.2, says + 0.1, t), done: lin(word + 0.45, says + 0.2, t), from }) : null, ...more });
}

const doorAt = (t, s) => {
  const [says, own] = [s.w('says'), s.w('own')];
  const screwed = lin(says - 0.2, own - 0.15, t);
  return { screwed, hum: Math.min(1, 8 * screwed) * Math.min(1, 10 * (1 - screwed)), away: lin(own + 0.05, own + 0.75, t) };
};
const shelfAt = (t, s) => ({ sweep: lin(s.w('clever') - 0.75, s.we('toy') + 0.75, t), push: s2(lin(s.a, s.b, t)) });

/** All that happens on the counter: the eyes close, the two of them, the words in its light, the eyes again */
const counterAt = (t, s) => {
  const [somebody, inside, dark, thing] = [said(s, '4.58', 'somebody'), said(s, '4.58', 'inside'), s.r('4.59'), said(s, '4.59', 'thing')];
  const [bright, someone, tell, company, last, speaks] = [s.r('4.60'), said(s, '4.60', 'someone'), s.r('4.61'), said(s, '4.61', 'company'), s.r('4.62'), said(s, '4.62', 'speaks')];
  const back = q4(lin(dark - 0.35, dark + 0.85, t));
  const aside = q4(lin(tell + 0.1, tell + 1.5, t));
  const into = lin(speaks - 0.1, s.b - 0.1, t) ** 1.8;
  const home = s2(lin(last, speaks + 0.35, t));
  const first = Math.max(0, 1 - (t - s.a) / 5);
  const [close, near, eye] = [EYES_CLOSE * (1 + 0.05 * (1 - first)), 2, 11];
  const zoom = back < 1 ? close ** (1 - back) : aside < 1 ? near ** aside : near * (eye / near) ** into;
  const at = back < 1 ? [mix(960, RIGHT_EYES[0], back), mix(460, RIGHT_EYES[1], back)] : aside < 1 ? [mix(RIGHT_EYES[0], 1460, aside), mix(RIGHT_EYES[1], 470, aside)] : [mix(mix(1460, 960, home), 960 + 76 * zoom, s2(into)), mix(470, 530, s2(into))];
  const on = back < 0.02 ? lin(inside - 0.08, inside + 0.3, t) : t < bright ? 1 - lin(dark + 0.35, dark + 0.75, t) : lin(bright + 0.02, bright + 0.4, t);
  return {
    at, zoom, from: RIGHT_EYES, eyes: on, dim: 1 - on, bright: s2(lin(bright + 0.15, bright + 0.95, t)),
    behind: t < dark - 0.35 ? { there: lin(somebody - 1.1, somebody - 0.3, t), sit: lin(somebody - 0.35, somebody + 0.1, t), lap: lin(somebody + 0.1, somebody + 0.4, t), run: lin(somebody + 0.3, inside + 0.02, t) } : null,
    thing: lin(thing - 0.25, thing + 0.15, t), someone: lin(someone - 0.25, someone + 0.15, t),
    yaw: -34 * s2(lin(tell + 0.2, tell + 1.2, t)) * (1 - s2(lin(last + 0.1, last + 0.8, t))), nod: 0.1 * Math.sin(1.2 * t) * back, sway: 0.25 * Math.sin(0.9 * t) * aside * (1 - s2(into)),
    away: aside, cone: s2(lin(tell + 0.15, tell + 1.35, t)) * (1 - s2(lin(last - 0.05, last + 0.55, t))), credit: s2(lin(company - 0.1, company + 0.4, t)) * (1 - s2(lin(last - 0.05, last + 0.55, t))), flood: 0.55 * s2(lin(0.55, 1, into)),
  };
};

/** The camera goes to the left, into the house next door: the edge of its wall passes by */
function besideOnTheLeft(ctx, u, before, after) {
  const x = W * s2(u);
  ctx.save(); ctx.translate(x, 0); within(ctx, box(0, 0, W, H), before); ctx.restore();
  ctx.save(); ctx.translate(x - W, 0); within(ctx, box(0, 0, W, H), after); ctx.restore();
  if (u > 0 && u < 1) form(ctx, box(x - 34, -20, 68, H + 40), '#5a3a82', sh(x + 50, 0, x - 10, 0, '#ffc08a', 0.8), sh(x - 60, 0, x - 10, 0, '#2a1c58', 0.8));
}

// ── on the carpet: who sits where, and the way of the ball ──
const SHE = [-1.0, -0.36];
const TOYS_AT = { bear: [-1.52, -1.25], dino: [0.06, -1.3], elephant: [-0.02, -0.1] };
const BALL_AT = { her: [-0.86, -0.7], bear: [-1.24, -0.92], dino: [-0.27, -1.0], elephant: [-0.26, -0.22], bed: [0.36, 0.96] };
/** The ball on its way: legs = [[from, to, start, end, ease], …] → where it is, and how far it has turned */
function ballOnWay(t, legs) {
  let [turn, roll] = [0, 0];
  let [X, Z] = legs[0][0];
  for (const [from, to, start, end, ease = s2] of legs) {
    const u = ease(lin(start, end, t));
    if (t >= start) [X, Z] = [mix(from[0], to[0], u), mix(from[1], to[1], u)];
    turn += ((to[0] - from[0]) * u) / BALL_R;
    roll -= ((to[1] - from[1]) * u) / BALL_R;
  }
  return { X, Z, turn, roll };
}
const slows = (u) => 1 - (1 - u) ** 2.2;
/** 4.73 to 4.75: to the bear, to the dinosaur, to the elephant that falls over, and on to the bed */
function playAt(t, s) {
  const [start, speak, back, couldnt] = [s.r('4.73'), said(s, '4.74', 'speak'), said(s, '4.74', 'plays back'), s.r('4.75')];
  const { her, bear, dino, elephant, bed } = BALL_AT;
  const [b, d, e] = [start + 0.15, start + 1.0, speak - 0.15];
  const way = ballOnWay(t, [[her, bear, b, b + 0.42], [bear, her, b + 0.42, b + 0.82], [her, dino, d, d + 0.45], [dino, her, d + 0.45, d + 0.9], [her, elephant, e, e + 0.5, (u) => u], [elephant, bed, e + 0.5, back + 0.1, slows]]);
  const [bump, tip] = [t - (back + 0.02), lin(e + 0.42, e + 0.95, t)];
  const push = (at) => s2(lin(at - 0.2, at + 0.08, t)) * (1 - s2(lin(at + 0.12, at + 0.5, t)));
  const [toBear, toDino, toElephant] = [push(b), push(d), push(e)];
  const away = s2(lin(back + 0.2, couldnt + 0.35, t)); // she turns back to her toys
  const looks = s2(lin(e + 0.4, e + 1.1, t)) * (1 - away);
  const leaps = (at) => (t > at ? 0.5 * Math.exp(-7 * (t - at)) * Math.sin(18 * (t - at)) : 0);
  const sun = lin(couldnt - 0.35, s.b + 0.2, t);
  return {
    nod: 0.12 * Math.sin(0.9 * t) - 0.35 * s2(lin(e + 1, back, t)),
    sun: { X: mix(-1.7, 2.2, sun), Z: 0.9, a: Math.min(1, 5 * sun) * Math.min(1, 6 * (1 - sun)) },
    things: [
      inRoom.girl(...SHE, { t, pose: 'push', reach: Math.max(toBear, toDino, toElephant), yaw: -34 * (toBear + 0.6 * away) + 36 * (toDino + 0.7 * toElephant), turn: -0.5 * toBear + 0.6 * toDino + 0.8 * looks - 0.5 * away, nod: -0.25 }),
      inRoom.toy('bear', ...TOYS_AT.bear, { back: true, t, nod: leaps(b + 0.4) }),
      inRoom.toy('dino', ...TOYS_AT.dino, { back: true, t, nod: leaps(d + 0.44) }),
      inRoom.toy('elephant', ...TOYS_AT.elephant, { t, fall: -(tip ** 2) }),
      inRoom.ball(way.X - (bump > 0 ? 0.03 * Math.exp(-5 * bump) * Math.sin(12 * bump) : 0), way.Z, { turn: way.turn, roll: way.roll }),
    ],
  };
}

export default (T) => [
  // ── 4.48 and 4.49 · a day out, and a job ──
  {
    id: '4.48',
    screen: [560, 250, 800],
    draw(ctx, t, s) {
      const [out, job, name, tokyo, work] = [said(s, '4.48', 'out'), s.r('4.49'), said(s, '4.49', 'Aya'), said(s, '4.49', 'Tokyo'), said(s, '4.49', 'job')];
      ticketAndCard(ctx, t, {
        list: spoken(T, 'a day out', undefined, s.r('4.48')).map((word, i) => ({ ...word, w: ['ONE', 'DAY', 'OUT'][i] })),
        tear: lin(out - 0.32, out + 0.62, t), turn: s2(lin(job - 0.12, job + 0.62, t)), hands: lin(job + 0.2, name + 0.62, t),
        name: lin(name - 0.05, name + 0.3, t), job: lin(tokyo - 0.2, tokyo + 0.15, t), near: s2(lin(work - 0.2, s.b, t)),
      });
    },
  },
  // ── 4.50 · the lane below her window ──
  {
    id: '4.50',
    draw(ctx, t, s) {
      ayaAtWindow(ctx, t, t - s.a, { look: 0.3 * Math.sin(0.9 * (t - s.a)) });
    },
  },
  // ── 4.51 · a lantern as large as a house ──
  {
    id: '4.51',
    draw(ctx, t, s) {
      const [strangers, old, town] = [s.w('strangers'), s.w('old'), s.w('town')];
      underLantern(ctx, t, { title: lin(old - 0.35, town, t), ph: 0.85 * (t - strangers + 0.4), push: lin(s.a, s.b, t) });
    },
  },
  // ── 4.52 · as large as a parrot ──
  {
    id: '4.52',
    draw(ctx, t, s) {
      onOneShoulder(ctx, t, shoulderAt(t, s));
    },
  },
  // ── 4.53 and 4.54 · two mountains, a handful of salt ──
  {
    id: '4.53',
    draw(ctx, t, s) {
      sumo(ctx, t, s);
    },
  },
  // ── 4.55 · a home of her own ──
  {
    id: '4.55',
    draw(ctx, t, s) {
      ownDoor(ctx, t, doorAt(t, s));
    },
  },
  // ── 4.56 · a clever toy? ──
  {
    id: '4.56',
    draw(ctx, t, s) {
      toyShelf(ctx, t, shelfAt(t, s));
    },
  },
  // ── 4.57 to 4.62 · dark eyes, bright eyes ── one place, the camera goes back and comes near again
  {
    id: '4.57',
    draw(ctx, t, s) {
      const look = counterAt(t, s);
      const list = spoken(T, 'when there', 'in there', s.r('4.61'), { 0: '“when', 1: 'there’s', 2: 'a', 3: 'soul', 4: 'in', 5: 'there”' });
      onCounter(ctx, t, { ...look, beam: (c) => coneOfEyes(c, t, { list, eye: [look.at[0] - 110, look.at[1] + 6], a: look.cone, credit: look.credit }) });
      if (look.flood > 0) { ctx.fillStyle = rgba('#ffe6a8', look.flood); ctx.fillRect(0, 0, W, H); }
    },
    out: openInto([560, 270, 800]),
  },
  // ── 4.64 · a stranger, somewhere else ──
  {
    id: '4.64',
    screen: [560, 250, 800],
    draw(ctx, t, s) {
      const [stranger, somewhere, looking, robot] = [s.w('stranger'), s.w('somewhere'), s.w('looking'), s.w('robot')];
      overTheRoofs(ctx, t, {
        out: q4(lin(stranger + 0.45, looking + 0.1, t)), line: lin(somewhere + 0.3, looking + 0.35, t), eyes: 0.35 + 0.65 * s2(lin(looking + 0.2, looking + 0.55, t)),
        turn: -0.35 * (1 - s2(lin(looking - 0.2, looking + 0.4, t))), nod: 0.06 * Math.sin(1.4 * t), second: s2(lin(robot + 0.15, s.b + 0.1, t)),
      });
    },
    out: { k: 'fn', lead: 0.45, dur: 1.05, fn: (ctx, u, before, after) => besideOnTheLeft(ctx, u, before, after) },
  },
  // ── 4.65 · what stood in your bathroom ── picture for picture H.09, only the thread is new
  {
    id: '4.65',
    draw(ctx, t, s) {
      stillThere(ctx, t, { near: lin(s.a, s.b, t), behind: (c) => threadToHisBack(c, t, s2(lin(s.a - 0.1, s.a + 0.9, t)), s.w('stood')) });
    },
  },
  // ── 4.66 to 4.68 · no difference to be seen, until one says hello ──
  {
    id: '4.66',
    draw(ctx, t, s) {
      const [one, different, hello, name] = [s.w('one'), said(s, '4.66', 'different'), said(s, '4.67', 'hello'), said(s, '4.68', 'Chifuyu')];
      sideBySide(ctx, t, {
        same: q4(lin(one - 0.1, different + 0.45, t)), greet: s2(lin(hello - 0.75, hello - 0.15, t)), eyes: lin(hello - 0.5, hello - 0.1, t), word: lin(hello - 0.12, hello + 0.55, t),
        tags: lin(name - 0.2, name + 0.2, t), dusk: s2(lin(name - 0.1, name + 0.7, t)), near: lin(s.a, s.b, t),
      });
    },
  },
  // ── 4.69 and 4.70 · in hiding, and with a name ──
  {
    id: '4.69',
    draw(ctx, t, s) {
      const [stranger, named, guest] = [s.r('4.70'), said(s, '4.70', 'name'), said(s, '4.70', 'guest')];
      besideTheLight(ctx, t, { step: lin(stranger + 0.05, named + 0.35, t), warm: s2(lin(named, guest, t)), near: lin(s.a, s.b, t), breath: Math.sin(2.6 * t) });
    },
  },
  // ── 4.71 · the one inside ──
  {
    id: '4.71',
    draw(ctx, t, s) {
      const [sometimes, inside, isnt, all] = [s.w('sometimes'), s.w('inside'), s.w('isn'), s.w('all')];
      someoneYouKnow(ctx, t, { open: 0.1 + 0.56 * s2(lin(sometimes, inside + 0.3, t)) + 0.02 * Math.sin(1.7 * t), tilt: bk(lin(isnt - 0.25, isnt + 0.45, t), 1.2) + 0.05 * Math.sin(1.9 * t), near: lin(s.a, s.b, t) });
    },
  },
  // ── 4.72 · Henry, and the little girl ──
  {
    id: '4.72',
    draw(ctx, t, s) {
      const [henry, evans, aside, little] = [s.w('Henry'), s.w('Evans'), s.w('aside'), s.w('little girl')];
      const come = lin(little - 0.25, s.b - 0.2, t);
      const [X, Z] = [mix(-2.78, -2.3, s2(come)), mix(4.3, 2.2, s2(come))];
      const she = inRoom.girl(X, Z, { pose: 'hold', ph: 2.6 * s2(come), amp: Math.sin(Math.PI * clamp(come)) ** 0.5, t });
      const big = inRoom.ball(X + 0.3, Z - 0.3, { roll: (2.1 / BALL_R) * s2(come) });
      const cam = betweenViews(HENRY_VIEWS.whole, HENRY_VIEWS.nearer, s2(lin(aside - 0.4, s.b + 0.3, t)));
      henryDay(ctx, t, {
        cam, door: 0.96, nod: 0.12 * Math.sin(0.9 * t), title: lin(henry - 0.05, evans + 0.45, t) * (1 - s2(lin(aside + 0.2, aside + 0.8, t))),
        things: come > 0 && Z <= 3.4 ? [she, big] : [],
        inDoor: come > 0 && Z > 3.4 ? (c) => [she, big].forEach((thing) => { const S = stage(cam); const [x, y] = S.pt(thing.X, 0, thing.Z); thing.draw(c, { x, y, k: S.k(thing.Z) }); }) : null,
      });
    },
  },
  // ── 4.73 to 4.75 · three toys, one ball, and the one she never rolls it to ──
  {
    id: '4.73',
    draw(ctx, t, s) {
      const game = playAt(t, s);
      henryDay(ctx, t, { cam: { ...HENRY_VIEWS.carpet, d: 2.6 - 0.1 * lin(s.a, s.b, t) }, door: 0.96, ...game });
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
      underTheTowel(ctx, t, { x, lean: -0.012 * Math.sin(Math.PI * come) + (stop > 0 ? 0.03 * Math.exp(-3.4 * stop) * Math.sin(9 * stop) : 0), look: 0.5 * s2(lin(rolling, her, t)) });
    },
  },
];
