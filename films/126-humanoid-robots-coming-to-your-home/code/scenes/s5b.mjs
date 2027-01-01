// Part 5b, 5.30 to 5.61 and the end picture: nobody at the controls, somebody in there, your door, and who you open it for.
import { bk, lin, mix, s2, type } from '../../../../bausatz/index.mjs';
import { placed, veil } from '../lib/s2b_parts.mjs';
import {
  atHisSock, bellCam, besideYou, bothPress, crossing, doorIsHome, doorIsYours, doorOverThere, everybodysDoor, fifthPart, forFree, GLASS_FIELD, glassCloses, heAlone, sheAlone, homeAtLast, howItIsMade, itsMe, leftOutside, mountains, nobodyNow, nobodyThere, oneOfManyDoors, onThePhone, outOfTheDome, outwards, screenIsWindow, signAt, strangersRing, TAG_FIELD, throughField, toTheBell, underTheSign, wallFrom, wearsIt, whoForDoor, whoIsInHim, windowsAreBells, yourBirthday, yourFatherIsIn,
} from '../lib/s5b_parts.mjs';

const way = (lead, dur, fn) => ({ k: 'fn', lead, dur, fn });
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
/** Soft from 0 to 1 between two seconds of the film */
const run = (t, from, to) => s2(lin(from, to, t));

/** 5.30 to 5.33, one camera: the thread without anybody, he fills up and grows, we fall to his sock, you knock, and up to his shin */
function whoRunsIt(ctx, t, s) {
  const [ask, taught, owns] = [s.r('5.31'), s.r('5.32'), s.r('5.33')];
  const dive = run(t, ask - 0.95, ask + 0.12);
  if (dive < 1) { // while nothing happens, we come a little nearer
    const closer = 1 + 0.05 * run(t, s.a + 1.2, ask - 0.4) * (1 - dive);
    placed(ctx, [960, 600], closer, [960, 600], (c) => nobodyThere(c, t, { ...nobodyNow(t, s), dive }));
    return;
  }
  const knocks = [-0.02, 0.24, 0.5].map((late) => said(s, '5.31', 'anyway') + late);
  atHisSock(ctx, t, {
    knocks, rise: run(t, taught - 0.1, taught + 0.5), down: run(t, owns - 0.3, owns + 0.3), lit: lin(taught - 0.1, taught + 0.75, t), sec: Math.max(0, t - taught), laid: lin(owns - 0.55, owns + 0.02, t), sewn: lin(owns, owns + 0.54, t), stuck: run(t, owns + 0.5, owns + 0.72), line: run(t, owns + 0.34, owns + 0.64),
    ask: (c) => ["WHO’S", 'IN THERE?'].forEach((line, i) => {
      const from = knocks[0] - 0.1 + 0.03 * i; // all of it is there with the first knock and stands for 0.8 s, and it is gone before the camera takes it to the edge
      type(c, line, 1418, 250 + 112 * i + 14 * (1 - run(t, from, from + 0.25)), { size: 104, color: '#fff3da', a: run(t, from, from + 0.1) * (1 - run(t, taught - 0.03, taught + 0.13)) });
    }),
  });
}

/** 5.34, 5.35: a stranger's finger decides about your home; then he becomes clear, and there is always somebody in there */
function decided(ctx, t, s) {
  const [decides, every, sees, home] = ['decides', 'everything', 'sees', 'home'].map((word) => said(s, '5.34', word));
  const stops = [[s.a + 0.05, 250, -240], [decides - 0.1, -96, -512], [decides + 0.45, -90, -512], [every - 0.35, 0, -508], [every - 0.05, 8, -508], [sees - 0.35, 96, -512], [sees - 0.1, 92, -512], [home - 0.3, 6, -508], [home - 0.02, 0, -538], [home + 0.14, 0, -533], [home + 0.5, 30, -480], [home + 1.1, 210, -260]];
  const i = Math.min(stops.length - 2, Math.max(0, stops.findIndex(([at]) => at > t) - 1));
  const [a, b] = t >= stops.at(-1)[0] ? [stops.at(-1), stops.at(-1)] : [stops[i], stops[i + 1]];
  const u = a === b ? 1 : run(t, a[0], b[0]);
  const press = lin(home - 0.06, home + 0.04, t) * (1 - run(t, home + 0.35, home + 0.6));
  const always = said(s, '5.35', 'always');
  const near = 1 - run(t, s.r('5.35') - 0.4, always + 0.2);
  whoIsInHim(ctx, t, {
    near, clear: run(t, always - 0.3, always + 0.25), pane: 1 - run(t, always - 0.45, always - 0.05),
    people: (n, x, y) => { const from = always - 0.1 + 0.42 * Math.hypot(x, y + 560) / 620; return lin(from, from + 0.28, t); }, // all of them are there when he says "somebody"
    finger: t < home + 1.1 ? [mix(a[1], b[1], u), mix(a[2], b[2], u) + 2 * Math.sin(5 * t)] : null, pressed: [0, press, 0], scan: lin(every, home - 0.2, t), sold: t - home - 0.04,
  });
}

/** The kit slides in */
const kitIn = (t, s) => run(t, s.r('5.36') + 0.29, s.r('5.36') + 0.84);
/** 5.36, 5.37: the fifth part is an answer, it clicks onto his little door; and one in Tokyo did it with eyes */
function answerIn(ctx, t, s) {
  const [build, answer, inn] = [said(s, '5.36', 'build'), said(s, '5.36', 'answer'), said(s, '5.36', 'in')];
  const [tokyo, did, eyes] = ['Tokyo', 'did', 'eyes'].map((word) => said(s, '5.37', word));
  const click = inn + 0.12;
  const blink = 1 - 0.9 * Math.max(0, 1 - Math.abs(t - eyes - 0.12) / 0.09); // both of them at once
  fifthPart(ctx, t, {
    frame: kitIn(t, s), snip: lin(build + 0.1, answer - 0.05, t), fly: run(t, answer - 0.05, click), since: t - click, away: lin(click + 0.35, click + 1.05, t), guest: lin(tokyo - 0.02, tokyo + 0.56, t), awake: blink,
    eyes: [did - 0.06, did + 0.12].map((at) => t - at), glow: run(t, did + 0.36, did + 0.6) * blink, near: run(t, click + 0.6, eyes + 0.8),
  });
}

/** He walks among the cars until you say so: [x, z] */
const himAt = (t, s) => [-2.3, 3.5 + 0.8 * Math.max(0, said(s, '5.39', 'you') - 0.1 - t)];
/** His legs there: he stops with the cars */
const hisWalk = (t, s) => { const still = said(s, '5.39', 'you') + 0.1; return { ph: 2.6 * Math.min(t, still), amp: 0.35 * (1 - run(t, still - 0.3, still + 0.1)) }; };
/** 5.38, 5.39: he walks among the cars, and you stop them all */
function atNoon(ctx, t, s, more = {}) {
  const [out, step, you] = [s.r('5.39'), said(s, '5.39', 'do'), said(s, '5.39', 'you')];
  const still = you + 0.1; // now everything stands
  const goes = (from, speed) => (at) => from + speed * (at < still - 0.7 ? at - still : -0.7 + (0.7 * (1 - (1 - Math.min(1, (at - still + 0.7) / 0.7)) ** 2)) / 2); // it brakes over 0.7 s
  const nod = Math.max(0, Math.sin(Math.PI * lin(still - 0.55, still + 0.12, t))) + 0.4 * Math.sin(Math.PI * 2 * lin(still + 0.1, still + 0.5, t)) * (1 - lin(still + 0.1, still + 0.5, t));
  const lanes = [
    ['x', -1.2, 1, -3.9, 'teal'], ['x', -1.2, 1, -12.5, 'coral'], ['x', -1.2, 1, -19.8, 'blue'], ['x', 1.5, -1, 5, 'cream'], ['x', 1.5, -1, 12.4, 'slate'], ['x', 1.5, -1, 20.5, 'plum'], ['x', 1.5, -1, -9.5, 'coral'], ['x', -1.2, 1, 8.6, 'plum'],
    ['z', 2.1, 0, 15, 'blue'], ['z', 2.1, 0, 27, 'cream'],
  ];
  const walk = goes(0, 1)(t);
  crossing(ctx, t, {
    lane: lanes.map(([along, across, face, rest, colour]) => (along === 'x' ? { x: goes(rest, 4.6 * face)(t), z: across, along, face, colour, nod } : { x: across, z: rest + 0.9 * walk, along, face: 1, colour, nod: 0 })),
    him: { x: himAt(t, s)[0], z: himAt(t, s)[1], ...hisWalk(t, s) },
    you: t > step - 0.75 ? { x: mix(9.6, 1.5, run(t, step - 0.75, you - 0.3)), z: -2.5, ph: 9 * t, amp: 1 - run(t, you - 0.6, you - 0.3), up: run(t, you - 0.38, you - 0.02) } : null, // the hand is up when he says "you"
    lamp: 1 - run(t, out - 0.3, out + 0.05), sway: 0.02 * Math.sin(1.7 * t), sign: run(t, s.a + 0.16, s.a + 0.5), ...more,
  });
}

/** 5.40: on the kerb. He looks over to the house on "home", on "nothing" the wind takes his note */
const kerbAt = (t, s) => {
  const [nobody, home, nothing] = ['nobody', 'home', 'nothing'].map((word) => said(s, '5.40', word));
  return { look: run(t, nobody - 0.2, nobody + 0.7) * (1 - run(t, nothing - 0.35, nothing + 0.25)), flap: run(t, home + 0.2, nothing) * (1 - 0.8 * run(t, nothing + 0.3, nothing + 0.8)), near: run(t, s.r('5.40'), nothing + 0.6), dog: lin(s.r('5.40') + 0.5, nothing - 0.1, t) };
};
const onTheKerb = (ctx, t, s, more = {}) => forFree(ctx, t, { ...kerbAt(t, s), ...more });

/** 5.41 to 5.43, one camera: your door from inside, the peephole, and through it. Who passes out there walks on, and is a mountain */
function openForWhom(ctx, t, s) {
  const [door, who, mother] = [said(s, '5.41', 'door'), said(s, '5.42', 'who'), said(s, '5.43', 'mother')];
  const out = { walk: t - s.r('5.41'), lie: lin(mother - 0.2, mother + 1.0, t), home: run(t, said(s, '5.43', 'lives') - 0.1, said(s, '5.43', 'lives') + 0.5) };
  whoForDoor(ctx, t, { near: run(t, s.r('5.42') - 0.25, who + 0.35), through: run(t, mother - 0.35, mother + 0.55), hand: run(t, s.r('5.41') - 0.1, door + 0.05), rim: 1, out });
}

/** 5.44: the mountains are on your phone, and out of the lit window there comes your mother. She asks, lays her hand on the glass, and your thumb goes to it */
function phoneCall(ctx, t, s, more = {}) {
  const [how, are, leaves] = [said(s, '5.44', 'ask'), said(s, '5.44', 'are'), s.r('5.45') - 0.4];
  const touch = how + 0.34;
  onThePhone(ctx, t, {
    back: run(t, s.a - 0.35, s.a + 0.65), call: run(t, s.a + 0.2, s.a + 0.78), talk: run(t, how, how + 0.1) * (1 - run(t, are + 0.15, are + 0.3)) * (0.5 + 0.5 * Math.sin(17 * (t - how))),
    hers: run(t, how - 0.42, how + 0.06), yours: run(t, touch - 0.36, touch) * (1 - run(t, leaves, leaves + 0.3)), met: t - touch,
    ask: [how - 0.14, how - 0.1].map((from) => run(t, from, from + 0.14) * (1 - run(t, leaves - 0.06, leaves + 0.14))), // all of it stands for 0.8 s
    picture: (c) => mountains(c, t, 9), kitchen: (c, only) => secondPair(c, t, s, { only }), ...more,
  });
}

/** 5.45, 5.46: she folds with you, she is first, and the two pats are those of 2.15 */
const patTime = (t, s) => t - (said(s, '5.46', 'pat') - 0.46); // the hand comes down on “little” and on “pat”
function secondPair(ctx, t, s, more = {}) {
  const [stand, done] = [said(s, '5.45', 'could'), said(s, '5.46', 'done')];
  besideYou(ctx, t, { hers: Math.min(2.5, 0.75 * Math.max(0, t - stand + 0.1)), yours: Math.min(1.12, 0.36 * Math.max(0, t - stand - 0.1)), near: run(t, done - 0.25, done + 1.0), close: patTime(t, s), inside: run(t, stand - 0.3, stand + 0.4), ...more });
}

/** 5.47: your father comes up in him, and has plenty to say about the shelf */
const aboutTheShelf = (t, s) => {
  const shelf = said(s, '5.47', 'shelf');
  return { falls: run(t, shelf - 0.9, shelf + 1.2), slide: run(t, shelf - 0.45, shelf + 0.15), no: run(t, shelf - 0.1, shelf + 0.1) * Math.sin(5.4 * (t - shelf + 0.1)) * (1 - run(t, shelf + 1.2, shelf + 1.6)) };
};
function yourFather(ctx, t, s) {
  const plenty = said(s, '5.47', 'plenty');
  yourFatherIsIn(ctx, t, { climbed: lin(s.r('5.47') + 0.1, plenty, t), there: lin(plenty - 0.05, plenty + 1.05, t), ...aboutTheShelf(t, s) });
}
/** 5.48 */
function party(ctx, t, s, more = {}) {
  const [love, birthday] = [said(s, '5.48', 'love'), said(s, '5.48', 'birthday')];
  const blow = (at) => run(t, at, at + 0.16) * (1 - run(t, at + 0.75, at + 1.0));
  const beat = (t - love - 0.1) / (birthday - love - 0.2); // each time you blow he sways away from you
  yourBirthday(ctx, t, { beat, blow: Math.max(0.9 * blow(love + 0.15), blow(birthday - 0.05)), hat: Math.sin(12 * (t - birthday)) * Math.exp(-3 * Math.max(0, t - birthday)) * (t > birthday ? 1 : 0), ...more });
}
/** 5.49: one stranger after another */
function whoRings(ctx, t, s) {
  const [first, mostly, strangers, ring] = [said(s, '5.49', 'first'), said(s, '5.49', 'mostly'), said(s, '5.49', 'strangers'), said(s, '5.49', 'ring')];
  const at = [mostly + 0.06, strangers - 0.03, strangers + 0.34, ring - 0.05]; // the first one waits until we have arrived
  strangersRing(ctx, t, { press: (i) => lin(at[i] - (i ? 0.5 : 0.36), at[i], t) * (1 - run(t, at[i] + 0.3, at[i] + 0.8)), since: (i) => t - at[i] });
}
/** Your hand comes to the corner of the sign */
const takesHold = (t, s) => run(t, s.r('5.50') + 0.22, s.r('5.50') + 0.76);
/** 5.50, 5.51: the sign comes off, and there it was all the time */
function whatItLetsIn(ctx, t, s) {
  const [can, who, inn] = [said(s, '5.50', 'what'), said(s, '5.51', 'who'), said(s, '5.51', 'in')];
  const ajar = run(t, who - 0.05, inn) * (1 - run(t, s.r('5.52') - 0.22, s.r('5.52') + 0.06)); // and it shuts again, or nobody could ring
  underTheSign(ctx, t, { grip: takesHold(t, s), peel: run(t, s.a + 0.78, can + 0.5), off: lin(can + 0.45, s.r('5.51') + 0.22, t), open: 0.34 * ajar, light: 0.12 + 0.88 * lin(0.1, 0.75, ajar) });
}
const PATS = 0.28; // seconds after "me" at which her hand begins to fall: the first pat is 0.22 later, the second 0.80
/** 5.52, 5.53: the bell, your question, and the voice */
function voiceAtTheDoor(t, s) {
  const [bell, ring, ask, your] = ['bell', 'ring', 'ask', 'your'].map((word) => said(s, '5.52', word));
  const [voice, will, its, me] = ['voice', 'will', "It's", 'me'].map((word) => said(s, '5.53', word));
  const [channel, question] = [s.r('5.54'), said(s, '5.54', 'question')];
  const off = s.r('5.53') - 0.3;
  return {
    early: 0.8 * run(t, bell, your + 0.35), rings: [t - bell, t - ring], comes: 1 - (1 - lin(s.r('5.52') + 0.3, s.r('5.52') + 1.6, t)) ** 1.5, touch: run(t, s.r('5.52') + 1.45, s.r('5.52') + 1.95), words: [run(t, ask - 0.12, ask + 0.14), run(t, your - 0.1, your + 0.18)].map((a) => a * (1 - run(t, off + 0.28, off + 0.52))),
    chain: mix(1, 0.35, run(t, off - 0.15, off + 0.15)) * (1 - run(t, off + 0.15, off + 0.4)), swing: Math.exp(-2 * Math.max(0, t - off - 0.4)) * Math.sin(8 * (t - off - 0.4)) * lin(off + 0.4, off + 0.5, t), handle: run(t, off + 0.2, off + 0.4) * (1 - run(t, off + 0.6, off + 0.8)),
    lock: [run(t, off - 0.72, off - 0.2) * (1 - run(t, off + 0.56, off + 1.02)), run(t, off + 0.11, off + 0.27), run(t, off + 0.2, off + 0.4)],
    open: run(t, off + 0.42, voice + 0.95) ** 1.3, step: run(t, off + 0.3, voice + 0.9), him: run(t, voice + 0.55, will + 0.1), eyes: run(t, voice + 0.55, voice + 0.85),
    near: run(t, voice + 0.2, will + 0.95) + 0.025 * lin(will + 0.8, channel + 1, t) + 0.2 * run(t, me + 1.1, channel + 1.3), ajar: bk(run(t, will - 0.2, will + 0.6), 0.5), coat: run(t, will, will + 0.7), voice: [run(t, its - 0.08, its + 0.12), run(t, me - 0.06, me + 0.16)].map((a) => a * (1 - run(t, channel + 0.1, channel + 0.42))), pats: t - me - PATS,
    gives: run(t, me + 1.36, me + 2.0), takes: run(t, channel + 0.12, question - 0.02), tug: bk(run(t, question + 0.02, question + 0.5), 0.5), // one end of the towel is for you
  };
}
const atYourDoor = (ctx, t, s) => itsMe(ctx, t, voiceAtTheDoor(t, s));

/** 5.55: how far the camera has gone back from your door, 0..1 */
const goesBack = (t, s) => run(t, s.r('5.55') - 0.35, said(s, '5.55', 'who') + 1.55);
/** 5.55, 5.56, one camera: your door is one of many, bell after bell, and then door after door */
function forEverybody(ctx, t, s, more = {}) {
  const [who, answer, everybody] = [said(s, '5.55', 'who'), said(s, '5.56', 'answer'), said(s, '5.56', 'everybody')];
  const rang = (i, j) => who + 0.3 + 1.4 * outwards(i, j) ** 0.8;
  const letIn = (i, j) => answer + 0.2 + 0.95 * outwards(i, j);
  everybodysDoor(ctx, t, {
    far: goesBack(t, s), gold: run(t, answer, everybody + 0.6),
    bell: (i, j) => (i || j ? lin(rang(i, j) - 0.04, rang(i, j) + 0.12, t) : 0), rung: (i, j) => ((i || j) && t > rang(i, j) && t - rang(i, j) < 1.5 ? t - rang(i, j) : -1),
    you: run(t, who + 0.35, who + 0.95), // you come out as she goes in, and your hand goes up
    open: (i, j) => (i || j ? run(t, letIn(i, j), letIn(i, j) + 0.7) : 0.875), went: (i, j) => lin(letIn(i, j) + 0.3, letIn(i, j) + 1.05, t), ...more,
  });
}
/** 5.57, 5.58: they wait for each other, then both press */
const theyCome = (t, s) => [run(t, s.r('5.57') + 0.4, s.r('5.57') + 1.05), run(t, s.r('5.57') + 0.55, s.r('5.57') + 1.2)];
/** To your bell, all the way with the camera */
function closeToBell(ctx, u, before, after, t, s) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const near = s2(u);
  forEverybody(ctx, t, s, { cam: bellCam(near), open: (i, j) => (i || j ? 1 : near > 0.3 ? 0.874 : 0.875) });
  toTheBell(ctx, t, near, theyCome(t, s));
}
function together(ctx, t, s, more = {}) {
  const press = said(s, '5.58', 'subscribe') + 0.06;
  bothPress(ctx, t, { come: theyCome(t, s), push: lin(press - 0.1, press, t) * (1 - 0.8 * run(t, press + 0.3, press + 0.55)), since: t - press, ...more });
}
/** 5.59 to 5.61 and the end: you draw in his chest, turn the sheet, pin the note; and the little door is yours */
const HOME_FROM = 1.7; // seconds after the start of 5.61 at which the little door starts to grow: when the voice ends, you are home
const LAST_PAT = 15; // seconds after the start of 5.61 at which the first of the two last pats touches the towel
const atDesk = (t, s) => 0.8 + 0.36 * lin(s.r('5.59') + 0.4, s.r('5.61') + HOME_FROM + 1.2, t); // the camera never quite stops
function theEnd(ctx, t, s) {
  const [share, wait] = [said(s, '5.60', 'share'), said(s, '5.61', 'waitlist')];
  const near = atDesk(t, s);
  doorIsHome(ctx, lin(s.r('5.61') + HOME_FROM, s.r('5.61') + HOME_FROM + 1.2, t), (c) => howItIsMade(c, t, {
    near, turned: lin(share - 0.55, share + 0.2, t) * (1 - lin(wait - 0.6, wait - 0.06, t)), pinned: lin(wait - 0.12, wait + 0.68, t), // first the sheet is down, then the note falls
  }), (c) => homeAtLast(c, t, t - s.r('5.61') - LAST_PAT), near);
}

export default () => [
  { id: '5.30', draw: whoRunsIt, out: way(0.3, 1.15, (ctx, u, before, after) => { // through his skin, and out of the glass in his chest
    throughField(ctx, u, before, after, { from: [420, 470, 460], to: GLASS_FIELD, turn: 0.42 });
    veil(ctx, '#1f86c2', 0.4 * lin(0.26, 0.42, u) * s2(lin(0.8, 0.42, u)));
  }) },
  { id: '5.34', draw: decided, out: way(0.25, 0.95, (ctx, u, before, after, t, s) => glassCloses(ctx, u, before, after, t, kitIn(t, s))) },
  { id: '5.36', draw: answerIn, out: way(0.45, 1.5, (ctx, u, before, after, t, s) => throughField(ctx, u, before, after, { from: TAG_FIELD, to: signAt(...himAt(t, s)), turn: 0.42 })) },
  { id: '5.38', draw: atNoon, out: way(0.36, 1.25, (ctx, u, before, after, t, s) => leftOutside(ctx, u, before, after, t, { noon: (c) => atNoon(c, t, s, { without: true }), kerb: (c, only) => onTheKerb(c, t, s, { only }), him: himAt(t, s), walks: hisWalk(t, s), ...kerbAt(t, s) })) },
  { id: '5.40', draw: onTheKerb, out: way(0.35, 1.0, doorOverThere) },
  { id: '5.41', draw: openForWhom, out: way(0.35, 0.4, (ctx, u, before, after) => (u > 0 ? after : before)(ctx)) },
  { id: '5.44', draw: phoneCall, out: way(0.4, 1.1, (ctx, u, before, after, t, s) => screenIsWindow(ctx, u, before, after, { call: (more) => phoneCall(ctx, t, s, more), kitchen: (c, only) => secondPair(c, t, s, { only }) })) },
  { id: '5.45', draw: secondPair, out: way(0, 1.3, (ctx, u, before, after) => throughField(ctx, lin(0.24, 1, u), before, after, { from: [760, 918, 620], to: [960, 930, 620] })) },
  { id: '5.47', draw: yourFather, out: way(0.35, 1.15, (ctx, u, before, after, t, s) => (u > 0 && u < 1 ? party(ctx, t, s, { come: u, was: aboutTheShelf(t, s) }) : (u > 0 ? after : before)(ctx))) },
  { id: '5.48', draw: party, out: way(0.55, 1.35, (ctx, u, before, after, t, s) => windowsAreBells(ctx, u, before, after, (near, up) => party(ctx, t, s, { near, up }))) },
  { id: '5.49', draw: whoRings, out: way(0.35, 1.0, (ctx, u, before, after, t, s) => wearsIt(ctx, u, before, after, t, takesHold(t, s))) },
  { id: '5.50', draw: whatItLetsIn, out: way(0.22, 0.95, doorIsYours) },
  { id: '5.52', draw: atYourDoor, out: way(0.6, 1.4, (ctx, u, before, after, t, s) => oneOfManyDoors(ctx, u, before, after, { wall: (c, cam) => forEverybody(c, t, s, { cam }), cam: wallFrom(goesBack(t, s)), he: (c) => heAlone(c, t, voiceAtTheDoor(t, s)), she: (c) => sheAlone(c, t, voiceAtTheDoor(t, s)), near: voiceAtTheDoor(t, s).near })) },
  { id: '5.55', draw: forEverybody, out: way(0.1, 0.95, closeToBell) },
  { id: '5.57', draw: together, out: way(0.12, 1.45, (ctx, u, before, after, t, s) => outOfTheDome(ctx, u, (c, over) => together(c, t, s, { over, come: [0, 1].map((n) => 1 - s2(lin(0.02 + 0.05 * n, 0.45 + 0.05 * n, u))) }), before, after)) },
  { id: '5.59', draw: theEnd },
];
