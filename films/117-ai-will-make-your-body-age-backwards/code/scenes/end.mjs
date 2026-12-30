// Station G, 15:27 to the end, rows S.39 to S.73 and the end picture: start with one visit, the suitcase, Simon, the notes on the mirror, the lost page, and up the stairs.
import { checkup, curtainRoom, FOLDER, puller, TABLE } from '../lib/g_home.mjs';
import { bigCase, canAt as canPlace, chairRoom, hallway, NIGHTCASE, SEAT, wateringCan } from '../lib/g_lift.mjs';
import { bag, FIST, fistShot, handOf, stall, street, YOURBAG } from '../lib/g_out.mjs';
import { ENDSAT, LINE, notebook } from '../lib/g_note.mjs';
import { DESK, PLANK, sorting } from '../lib/g_simon.mjs';
import { atMirror, bathroom, GLASS, mirrorRim, PINNED, sailing, SHEET } from '../lib/g_bath.mjs';
import { BIG, pages, PAIR } from '../lib/g_book.mjs';
import { button, everyone, FIRSTKEY, friends, oldGiant, PAIRED, pairedAt } from '../lib/g_giant.mjs';
import { behindStairs, caseAt, CASEDOWN, GRIP, gripShot, stairsIn, station, stepDown, stepsAt, yourCase } from '../lib/g_station.mjs';
import { bk, c3i, halo, kf, lin, mix, morph, q4, resample, s2, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { between, blendOf, boxPts, carry, change, dive, faded, HOME, inAndOut, lineOf, on, said, shot, softly, step, through, tone, way } from '../lib/g_kit.mjs';
import { body, fade, note, rewindKey, rim } from '../lib/signs.mjs';

/** While a picture stands, the camera goes on closing in a little, about the point (x, y) of the page */
const closing = (cam, seconds, [x, y], rate = 0.005) => { const k = 1 + rate * Math.max(0, seconds); return { s: cam.s * k, x: x + k * (cam.x - x), y: y + k * (cam.y - y) }; };

// ── S.39 · the first morning ──
const curtainCam = (t, s) => on(700, 600, 1 + 0.03 * lin(s.r('S.39'), s.r('S.40') + 0.8, t), 700, 600);
const curtainShot = (ctx, t, s) => {
  const open = q4(lin(s.w('start') - 0.25, s.w('week') + 0.25, t));
  const grip = 3.4 * lin(s.a - 0.1, s.w('week') + 0.35, t);
  shot(ctx, curtainCam(t, s), (c) => {
    curtainRoom(c, t, { open, pull: grip * 220, reach: 16 * Math.sin(grip * 3) });
    puller(c, t, { grip, open });
  });
};

// ── S.40 to S.42 · the check-up ──
const checkState = (t, s) => {
  const w = said(s, 'S.40');
  const [a, taken, high, treat, memory, ask, train, any] = [s.r('S.40'), w('taken'), w('high'), w('get it'), w('memory'), w('ask'), w('train'), s.r('S.42')];
  return {
    needle: kf(t, [[a, 0.04], [a + 0.5, 0.2], [taken, 0.62], [high + 0.15, 0.84], [any, 0.8]]), high: softly(high - 0.1, high + 0.35, t), squeeze: 0.5 + 0.5 * Math.sin(t * 5) * (1 - softly(high - 0.4, high + 0.2, t)),
    treat: xo(lin(treat - 0.15, treat + 0.6, t)), family: softly(memory - 0.35, memory + 0.5, t), write: softly(ask, ask + 0.3, t) * (1 - softly(train + 0.2, train + 0.5, t)), noddle: softly(train - 0.2, train + 0.05, t) * (1 - softly(train + 0.2, train + 0.5, t)),
    folders: [0, 1, 2].map((k) => xo(lin(any - 0.15 + k * 0.2, any + 0.45 + k * 0.2, t))), palm: softly(any + 0.7, any + 1.1, t),
  };
};
const CLOSE = on(620, 640, 1.85);
const checkCam = (t, s) => closing(zoomTo(CLOSE, HOME, q4(lin(said(s, 'S.40')('high') + 0.1, said(s, 'S.40')('get it') + 0.75, t))), t - s.r('S.40'), [1130, 560]);
const checkShot = (ctx, t, s) => {
  shot(ctx, checkCam(t, s), (c) => checkup(c, t, checkState(t, s)));
};

// ── S.43 · the suitcase reminds you ──
const hallCam = (t, s) => on(960, 700, 1 + 0.035 * lin(s.r('S.43') + 0.6, s.r('S.44') + 0.6, t), 960, 700);
const hallPicture = (bare = false) => (ctx, t, s) => {
  const taps = [s.w('suitcase'), s.w('reminds')];
  const tip = taps.reduce((sum, at, i) => sum + kf(t, [[at - 0.34, 0], [at, 0.25, c3i], [at + 0.12, 0.17], [at + 0.5, i ? 0.03 : 0, s2]]), 0);
  const nudge = Math.max(...taps.map((at) => lin(at - 0.07, at + 0.03, t) * (1 - lin(at + 0.05, at + 0.5, t))));
  // on "lift" you pull at it, it comes up a hand's breadth and sinks back
  const lift = s.w('lift');
  const pull = { reach: softly(lift - 0.35, lift, t) * (1 - softly(lift + 0.62, lift + 0.95, t)), up: kf(t, [[lift + 0.1, 0], [lift + 0.35, 1, s2], [lift + 0.45, 1], [lift + 0.62, 0, c3i]]) };
  shot(ctx, hallCam(t, s), (c) => hallway(c, t, { tip, nudge, pull, look: softly(taps[0], taps[0] + 0.85, t), bare }));
};
const hallShot = hallPicture();

// ── S.44, S.45 · up from the chair without hands, then with something heavy ──
const chairCam = (t, s) => { const [once, hold] = [said(s, 'S.45')('once'), said(s, 'S.45')('hold')]; const u = softly(once - 0.2, hold, t); return closing(on(820, 620, 1.02 + 0.04 * u, 820 + 60 * u, 620), t - s.r('S.44'), [820, 620]); };
const chairState = (t, s) => {
  const [first, second] = [said(s, 'S.44'), said(s, 'S.45')];
  const [up, again, more, without, hold] = [first('stand up'), first('again'), first('again', 1), first('without'), second('hold')];
  const sit = kf(t, [[up - 0.25, 1], [up + 0.45, 0, s2], [again - 0.2, 0], [again + 0.2, 1, s2], [again + 0.28, 1], [more + 0.18, 0, s2], [more + 0.3, 0], [without + 0.3, 1, s2], [without + 0.5, 1], [first('hands') + 0.15, 0, s2], [first('hands') + 0.45, 0], [s.r('S.45') + 0.2, 1, s2], [second('something'), 1], [second('heavy') + 0.4, 0, s2]]);
  const a = s.r('S.44');
  return { sit, bend: 4 * sit * (1 - sit), marks: lin(a + 0.1, a + 0.35, t) + lin(a + 0.4, a + 0.65, t), can: softly(hold - 0.35, hold + 0.35, t) };
};
const chairPicture = (bare = false) => (ctx, t, s) => shot(ctx, chairCam(t, s), (c) => chairRoom(c, t, { ...chairState(t, s), bare }));
const chairShot = chairPicture();
const canAt = (t, s) => canPlace(chairState(t, s));

// ── S.46, S.47 · the full bags and the fist ──
const streetState = (t, s) => { const u = lin(s.r('S.46') - 0.6, s.r('S.47') + 0.8, t); return { ph: 0.1 + 2.1 * u, h: mix(880, 1260, u), y: mix(1030, 1290, u) }; };
const streetShot = (ctx, t, s) => street(ctx, t, streetState(t, s));
const fistState = (t, s) => ({ shake: 3.4 * softly(s.w('hard') - 0.3, s.w('hard') + 0.2, t) * (1 - 0.75 * softly(s.w('under'), s.w('control'), t)), weight: softly(s.w('hard') - 0.3, s.w('hard') + 0.1, t) });
const fist = (ctx, t, s) => fistShot(ctx, t, fistState(t, s));

// ── S.48 · the money of the capsules buys food, the prescribed pills stay ──
const stallCam = (t, s) => zoomTo(on(880, 560, 1.03, 900, 560), on(1210, 590, 1.14, 980, 590), q4(lin(said(s, 'S.48')('real') + 0.6, said(s, 'S.48')('never') + 0.5, t)));
const stallShot = (ctx, t, s) => {
  const [money, food, never, doctor, pre] = [s.w('money'), s.w('real'), s.w('never'), s.w('doctor'), s.w('prescribed')];
  shot(ctx, stallCam(t, s), (c) => stall(c, t, {
    tip: c3i(lin(money - 0.4, money + 0.05, t)), pour: lin(money - 0.05, food + 1.25, t), near: xo(lin(never - 0.15, never + 0.6, t)), square: softly(doctor - 0.1, pre + 0.25, t), glow: softly(never, pre + 0.3, t),
  }));
};

// ── S.49, S.50 · two lines in a notebook ──
const noteCam = (t, s) => {
  const [first, second] = [said(s, 'S.49'), said(s, 'S.50')];
  const [and, far, full, crude] = [first('and'), first('how far'), first('suitcase'), second('crude')];
  return zoomTo(zoomTo(on(900, 470, 1.12, 960, 500), on(700, 650, 1.2, 760, 640), q4(lin(and - 0.2, far + 0.5, t))), on(1290, 640, 1.18, 1156, 640), q4(lin(full - 0.3, crude + 0.4, t)));
};
const noteShot = (ctx, t, s) => {
  const [first, second] = [said(s, 'S.49'), said(s, 'S.50')];
  const [write, blood, and, far, crude, honest] = [first('write'), first('blood'), first('and'), first('how far'), second('crude'), second('honest')];
  shot(ctx, noteCam(t, s), (c) => notebook(c, t, {
    title: lin(write - 0.35, blood + 0.35, t), value: lin(blood + 0.42, blood + 0.72, t), hop1: softly(blood + 0.72, and - 0.02, t), second: lin(and - 0.02, far + 0.32, t), go: lin(far + 0.3, crude + 0.02, t), stand: softly(crude - 0.15, crude + 0.2, t), stroke: lin(crude + 0.1, crude + 0.55, t), hop: softly(crude + 0.55, crude + 0.75, t), number: lin(crude + 0.75, honest + 0.35, t),
  }));
};

// ── S.51, S.52 · Simon sorts ──
const simonCam = (t, s) => closing(HOME, t - s.r('S.51'), [330, 200], 0.004);
const simonShot = (ctx, t, s) => {
  const [first, second] = [said(s, 'S.51'), said(s, 'S.52')];
  const [simon, life, works, sounds, begin] = [first('simon'), first('life'), first('already'), first('only sounds'), second('begin there')];
  const goes = (at) => lin(at, at + 0.75, t);
  const out = lin(begin - 0.65, begin + 0.1, t);
  shot(ctx, simonCam(t, s), (c) => sorting(c, t, {
    go: [goes(works - 0.55), goes(works - 0.1), goes(works + 0.35), goes(sounds - 0.35), goes(sounds - 0.05), goes(sounds + 0.25), goes(sounds + 0.55)],
    dark: softly(sounds - 0.9, sounds + 0.2, t), on: softly(simon - 0.9, simon - 0.4, t), ticks: 5 * lin(life - 0.2, works + 0.4, t), sign: bk(lin(simon - 0.35, simon + 0.25, t)), glow: softly(begin - 0.2, begin + 0.5, t), out,
    look: kf(t, [[works - 0.7, 0], [works - 0.4, -0.6, s2], [sounds - 0.7, -0.6], [sounds - 0.4, 0.6, s2], [begin - 0.9, 0.5], [begin - 0.5, 0, s2]]),
  }));
};

// ── S.53 to S.59 · the mirror again, and the note that leaves it ──
const bathCam = (t, s) => {
  const [list, cut, cold, case_, only] = ['S.54', 'S.55', 'S.56', 'S.57', 'S.58'].map((id) => s.r(id));
  const to = (i, z, dx = 0) => on(PINNED[i][1] + dx, PINNED[i][2] + SHEET * 0.52, z);
  const stops = [[on(960, 540, 1.02), s.r('S.53') + 0.3], [on(1240, 420, 1.5), said(s, 'S.53')('mirror') + 0.5], [on(1476, 430, 1.72), list + 1.2], [to(0, 2.9), cut + 0.22], [to(1, 2.9), cold + 0.24], [to(2, 2.9), case_ + 0.26], [on(1270, 430, 1.42), only + 0.75], [on(1300, 430, 1.45), s.r('S.59') + 0.1], [on(GLASS.x, GLASS.y + 6, 1.66, 1010, 540), said(s, 'S.59')('list') + 0.35]];
  const starts = [0, said(s, 'S.53')('mirror') - 0.9, list - 0.1, cut - 0.42, cold - 0.36, case_ - 0.36, only - 0.15, only + 0.75, s.r('S.59') + 0.12];
  let cam = stops[0][0];
  for (let i = 1; i < stops.length; i++) if (t > starts[i]) cam = zoomTo(cam, stops[i][0], q4(lin(starts[i], stops[i][1], t)));
  return closing(cam, t - s.r('S.53'), [1000, 520], 0.006);
};
const bathPicture = (bare = false) => (ctx, t, s) => {
  const [lifting, leave] = [said(s, 'S.58')('lifting'), s.r('S.59')];
  const peak = (id, dur) => softly(s.r(id) - 0.2, s.r(id) + 0.15, t) * (1 - softly(s.r(id) + dur, s.r(id) + dur + 0.3, t));
  const gone = lin(leave + 0.02, leave + 1.35, t);
  const state = { sun: softly(s.r('S.53') - 0.4, s.r('S.54'), t) * 0.55 + 0.45 * softly(leave + 0.3, leave + 1.4, t), strong: [peak('S.55', 0.7), peak('S.56', 0.7), peak('S.57', 0.9)], climb: softly(lifting - 0.1, lifting + 0.55, t), gone, tall: softly(leave + 0.1, leave + 1.3, t), sleeve: lin(lifting - 0.6, lifting + 0.75, t), flood: softly(leave + 0.45, said(s, 'S.59')('anymore'), t) };
  shot(ctx, bathCam(t, s), (c) => {
    bathroom(c, t, { ...state, bare });
    if (gone > 0 && gone < 1) sailing(c, t, gone);
    atMirror(c, t, state);
  });
};

const bathShot = bathPicture();

// ── S.60, S.61 · the page your cells can't find ──
/** How many leaves have turned: fast while nobody finds the page, slower and slower while the machine learns, and then none */
const leavesAt = (t, from, slow, stop) => { const fast = 1.3; const u = lin(slow, stop, t); return fast * (Math.min(t, slow) - from) + fast * (stop - slow) * (u - u * u / 2); };
const pageCam = (t, s) => on(960, 640, 1 + 0.07 * lin(said(s, 'S.60')("can't"), said(s, 'S.61')('is', 1) + 0.85, t));
/** How solid the paper of the two notes still is, in steps */
const paperAt = (t, s) => step(1 - softly(said(s, 'S.60')('page') - 0.75, said(s, 'S.60')('page') + 0.1, t), 24);
const pagePicture = (bare = false) => (ctx, t, s) => {
  const [first, second] = [said(s, 'S.60'), said(s, 'S.61')];
  const [a, cant, machine, learning, where] = [s.r('S.60'), first("can't"), second('machine'), second('learning'), second('where')];
  const stop = second('is', 1) + 0.05;
  shot(ctx, pageCam(t, s), (c) => pages(c, t, {
    run: leavesAt(t, a - 1.44, learning, stop), last: leavesAt(stop, a - 1.44, learning, stop), solid: paperAt(t, s), away: bare ? 1 : lin(cant + 0.35, machine - 0.2, t),
    ring: lin(machine - 0.75, machine + 0.35, t), search: softly(machine + 0.1, machine + 0.6, t) * (1 - 0.6 * softly(stop, stop + 0.6, t)), found: softly(where + 0.1, stop + 0.4, t),
  }));
};

const pageShot = pagePicture();

// ── S.62, S.63 · it only lost its place ──
const placeCam = (t, s) => zoomTo(on(980, 620, 1.12, 960, 560), HOME, q4(lin(said(s, 'S.63')('lost') - 0.3, said(s, 'S.63')('place') + 1.1, t)));
const placeShot = (ctx, t, s) => {
  const [lost, place, never, young] = [said(s, 'S.63')('lost'), said(s, 'S.63')('place'), said(s, 'S.62')('forgot'), said(s, 'S.62')('young')];
  shot(ctx, placeCam(t, s), (c) => oldGiant(c, t, {
    ring: lin(s.r('S.63') - 0.75, lost + 0.05, t) * (1 - 0.35 * s2(lin(place + 0.02, place + 0.6, t))), gone: step(softly(place + 0.06, place + 0.42, t), 16), laid: lin(lost + 0.05, place + 0.1, t), flare: softly(place + 0.02, place + 0.32, t), up: s2(lin(place + 0.1, place + 1.05, t)), dawn: softly(place + 0.12, place + 1.3, t), nod: softly(never, young, t) * 0.5 + 0.5 * softly(place, place + 0.6, t),
  }));
};

// ── S.64 to S.66 · a future in which it reaches everyone ──
const crowdCam = (t, s) => closing(zoomTo(on(1130, 700, 1.22, 1010, 600), on(960, 560, 1.01), q4(lin(said(s, 'S.64')('everyone') - 0.7, said(s, 'S.64')('first') + 0.2, t))), t - s.r('S.64'), [1040, 520]);
const crowdShot = (ctx, t, s) => {
  const w = said(s, 'S.64');
  const [first, bring, channel] = [w('first'), w('should'), w('channel')];
  const [ask, sub] = [s.r('S.65'), s.r('S.66')];
  const wave = kf(t, [[bring - 0.5, -0.02], [channel + 0.2, 1.16]]);
  shot(ctx, crowdCam(t, s), (c) => everyone(c, t, { wave, first: softly(first - 0.1, first + 0.45, t), turn: lin(ask - 0.05, ask + 0.75, t) }));
  const back = lin(sub + 0.95, sub + 1.4, t);
  button(ctx, t, { out: lin(sub - 0.42, sub + 0.02, t) * (1 - s2(back)), fold: lin(sub - 0.12, sub + 0.2, t) * (1 - lin(0, 0.6, back)), press: Math.sin(Math.PI * lin(sub + 0.42, sub + 0.72, t)), from: [FIRSTKEY[0], FIRSTKEY[1], FIRSTKEY[2]] });
};

// ── S.67 to S.69 · the two of you ──
const friendsCam = (t, s) => closing(zoomTo(on(1240, 620, 1.1, 1090, 620), on(960, 540, 1.01), q4(lin(s.r('S.68') - 0.5, said(s, 'S.69')('waitlist') - 0.3, t))), t - s.r('S.67'), [1000, 460], 0.007);
const friendsState = (t, s) => {
  const [share, wait] = [s.r('S.68'), said(s, 'S.69')('waitlist')];
  return { stars: lin(share - 0.25, share + 1.5, t), look: softly(share - 0.2, share + 0.5, t) * (1 - 0.5 * softly(wait, wait + 0.6, t)), paper: t - wait + 0.35 };
};
const friendsPicture = (bare = false) => (ctx, t, s) => shot(ctx, friendsCam(t, s), (c) => friends(c, t, { ...friendsState(t, s), bare }));
const friendsShot = friendsPicture();

// ── S.70 to the end · up the stairs ──
const goAt = (s) => said(s, 'S.73')('goes') - 0.24;
// S.73 begins close to the suitcase and rises with it, then one quiet move back: both free fields of the end picture are empty when it begins
const stairCam = (t, s) => {
  const go = goAt(s);
  if (t < s.r('S.72') + 0.6) return closing(on(760, 660, 1.14, 860, 640), t - s.r('S.70'), [860, 660], 0.009);
  const [x, y] = caseAt(t, go);
  return zoomTo(on(x - 20, mix(CASEDOWN, y, 0.5) - 110, 2.15, 1010, 590), HOME, q4(lin(go + 0.65, go + 2.1, t)));
};
const stairState = (t, s) => {
  const [here, behind, hold, go] = [s.r('S.70'), said(s, 'S.71')('waiting'), s.r('S.72'), goAt(s)];
  // the giant gets up step by step, with you: a little on each of the first seven
  const q = stepsAt(t, go);
  const rise = Array.from({ length: 6 }, (_, i) => s2(lin(i + 0.75, i + 1.7, q))).reduce((sum, value, i) => sum + value * [0.2, 0.2, 0.18, 0.16, 0.14, 0.12][i], 0);
  return { go, bend: softly(hold - 0.5, hold + 0.1, t), waiter: lin(behind - 0.95, behind + 0.55, t), follow: lin(go + 0.1, go + 1.5, t), warm: softly(go, go + 3.5, t), far: t < here + 5 ? lin(here - 1, here + 4.5, t) : 0, rise, burn: softly(2.3, 4.7, q) };
};
const stairShot = (ctx, t, s) => shot(ctx, stairCam(t, s), (c) => station(c, t, { ...stairState(t, s), dust: 1 / Math.max(1, stairCam(t, s).s) }));
const gripPicture = (ctx, t, s) => gripShot(ctx, t, { come: lin(s.r('S.72') - 0.2, s.r('S.72') + 0.45, t), close: lin(s.r('S.72') + 0.4, said(s, 'S.72')('handle') + 0.15, t), lift: 26 * softly(said(s, 'S.72')('handle') + 0.3, s.r('S.73') + 0.3, t) });

// ── the ways from picture to picture ──
const inPicture = (cam, points) => points.map((point) => through(cam, point));
/** A flat thing changes its shape from one picture to the next: outlines in px of the page, tones = [colour, light] each */
const turnInto = (from, to, [tone1, tone2], { fades = [0.34, 0.6], seen = [0.1, 0.84], grow = [0.04, 0.86] } = {}) => between((ctx, u, before, after, t, s) => {
  change(ctx, u, before, after, ...fades);
  const shape = morph(from(t, s), to(t, s), q4(lin(...grow, u)));
  const [xs, ys] = [0, 1].map((k) => shape.map((point) => point[k]));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  faded(ctx, inAndOut(u, ...seen), (c) => body(c, shape, tone(tone1[0], tone2[0], u), fade(mix(x0, x1, 0.8), y0, mix(x0, x1, 0.3), y1, tone(tone1[1], tone2[1], u), 0.7)));
});
/** The same thing lies in both pictures, small in one and large in the other: from, to = [x, y, size] as fn(t, s), the camera goes from the one to the other */
const closer = (from, to, fades = [0.36, 0.64]) => (ctx, u, before, after, t, s) => carry(ctx, u, before, after, { from: from(t, s), to: to(t, s), draw: () => {}, fade: fades, keep: 0 });
const seen = (cam, [x, y, size]) => [...through(cam, [x, y]), size * cam.s];

/** S.39 → S.40: the bright strip on the floor becomes the table */
const lightToTable = turnInto((t, s) => resample(inPicture(curtainCam(t, s), [[1060, 882], [1500, 882], [1040, 1200], [20, 1200], [770, 882], [1060, 882]]), 160), (t, s) => resample(inPicture(checkCam(t, s), [[620, TABLE.back], [2060, TABLE.back], [2060, TABLE.front], [-140, TABLE.front], [-140, TABLE.back], [620, TABLE.back]]), 160), [['#ffd796', '#fff6d6'], ['#e0a08c', '#fff0cc']], { fades: [0.28, 0.5], seen: [0.1, 0.52], grow: [0.02, 0.5] });
/** S.42 → S.43: the blue folder on top stands up and is the suitcase, which lies flat at first */
const folderToCase = between((ctx, u, before, after, t, s) => carry(ctx, u, before, (c) => hallPicture(true)(c, t, s), {
  from: seen(checkCam(t, s), [FOLDER[0] + 6, FOLDER[1] - 36, 312]), to: seen(hallCam(t, s), [NIGHTCASE[0], NIGHTCASE[1] - NIGHTCASE[2] * 0.5, NIGHTCASE[2]]), fade: [0.24, 0.52], bow: 70, keep: 0.6, land: [0.14, 0.999],
  draw: (c, x, y, size, share) => {
    const up = s2(lin(0.2, 0.86, share));
    c.save();
    c.translate(x, y);
    c.scale(1, mix(0.2, 1, s2(lin(0.08, 0.5, share))));
    c.rotate(mix(-Math.PI / 2, 0, up));
    bigCase(c, 0, size * 0.5, size, { lit: 0.8, side: 1, handle: 0.55 * s2(lin(0.6, 0.95, share)) });
    c.restore();
  },
}));
/** S.43 → S.44: the suitcase lies down, flat, as the seat of the chair */
const caseToSeat = between((ctx, u, before, after, t, s) => {
  const [cx, cy, h] = NIGHTCASE;
  carry(ctx, u, (c) => hallPicture(true)(c, t, s), after, {
    from: seen(hallCam(t, s), [cx - 8, cy - h * 0.5 - 4, h]), to: seen(chairCam(t, s), [SEAT.x + SEAT.w / 2 - 6, SEAT.y + 7, 292]), fade: [0.28, 0.58], keep: 0.8, land: [0, 0.8],
    draw: (c, x, y, size, share) => {
      const down = s2(lin(0.04, 0.6, share));
      c.save();
      c.translate(x, y);
      c.scale(1, mix(1, 0.17, s2(lin(0.45, 0.8, share))));
      c.rotate(mix(-0.03, -Math.PI / 2, down));
      bigCase(c, 0, size * 0.5, size, { lit: 0.8, side: 1, handle: 0.55 * (1 - down) });
      c.restore();
    },
  });
});
/** S.45 → S.46: the can becomes the bag */
const canToBag = between((ctx, u, before, after, t, s) => {
  const walk = streetState(t, s);
  const [bx, by] = handOf(0, walk.y, walk.h);
  carry(ctx, u, (c) => chairPicture(true)(c, t, s), (c) => street(c, t, { ...walk, bare: true }), {
    from: seen(chairCam(t, s), [...canAt(t, s), 150]), to: [bx - 14, by, 0.225 * walk.h], fade: [0.3, 0.58], keep: 0.5, land: [0, 0.999],
    draw: (c, x, y, size, share) => blendOf(c, s2(lin(0.36, 0.6, share)), (q) => wateringCan(q, x, y, size), (q) => bag(q, x, y, size * mix(0.8, 1, share), 0, { swing: 0.05 * Math.sin(2 * Math.PI * walk.ph), side: 1, strap: 0.46 })),
  });
});
/** S.46 → S.47: down to the fist around the handles of the left bag */
const toFist = closer((t, s) => { const { h, y } = streetState(t, s); const [x, top] = handOf(0, y, h); return [x - 14, top, 0.225 * h]; }, () => [FIST.x, FIST.y, 760]);
/** S.47 → S.48: away from the fist, the bag stands on the counter of the stall */
const bagToStall = between((ctx, u, before, after, t, s) => {
  const [bx, by, wide] = seen(stallCam(t, s), YOURBAG);
  const e = q4(lin(0.08, 1, u));
  const [x, y] = [mix(FIST.x, bx, e), mix(640, by, e)];
  shot(ctx, on(bx, by, Math.max(Math.exp(mix(Math.log(760 / wide), 0, e)), x / (bx + 110), 1), x, y), after); // the picture never ends inside the page
  faded(ctx, 1 - s2(lin(0.14, 0.44, u)), before);
});
/** S.48 → S.49: the white front of the box opens as the page of the notebook */
const boxToPage = (ctx, u, before, after, t, s) => {
  const cam = stallCam(t, s);
  dive(ctx, u, before, after, { shape: inPicture(cam, boxPts(1258, 641, 402, 282)), a: seen(cam, [1459, 782, 402]), b: [960, 540, 1920], show: [0.12, 0.5], open: [0.3, 0.9] });
};
/** S.50 → S.51: the pencil line straightens as the edge of the table */
const lineToEdge = between((ctx, u, before, after, t, s) => {
  change(ctx, u, before, after, 0.36, 0.62);
  const [one, two] = [noteCam(t, s), simonCam(t, s)];
  const e = q4(lin(0.02, 0.8, u));
  const line = Array.from({ length: 61 }, (_, i) => { const [ax, ay] = through(one, [mix(440, ENDSAT + 80, i / 60), LINE + 2.4 * Math.sin(i * 0.6)]); const [bx, by] = through(two, [mix(-140, 2060, i / 60), DESK.front + 4]); return [mix(ax, bx, e), mix(ay, by, e)]; });
  faded(ctx, inAndOut(u, 0.06, 0.86), (c) => lineOf(c, line, [[mix(15, 21, e), tone('#2a2468', '#8a4a5c', e)], [6, '#fff0c4', e]]));
});
/** S.52 → S.53: the glowing sign rounds itself into the mirror */
const signToMirror = between((ctx, u, before, after, t, s) => {
  change(ctx, u, before, after, 0.2, 0.5);
  const [one, two] = [simonCam(t, s), bathCam(t, s)];
  const e = q4(lin(0.02, 0.64, u));
  const shape = morph(inPicture(one, boxPts(PLANK.x, PLANK.y, PLANK.w, PLANK.h)), inPicture(two, mirrorRim()), e);
  const [x, y] = [mix(through(one, [PLANK.x + PLANK.w / 2, 0])[0], through(two, [GLASS.x, 0])[0], e), mix(through(one, [0, PLANK.y + PLANK.h / 2])[1], through(two, [0, GLASS.y])[1], e)];
  faded(ctx, inAndOut(u, 0.1, 0.84), (c) => {
    halo(c, x, y, 560, '#ffd890', 0.8, { grain: 0.35 });
    body(c, shape, tone('#a8623c', '#c98a34', e), fade(x + 260, y - 300, x - 120, y + 160, '#ffe6a8', 0.85), rim(shape, '#fff0c0', 14, 0.9));
    faded(c, s2(lin(0.3, 0.7, u)), (q) => body(q, shape.map(([px, py]) => [mix(x, px, 0.8), mix(y, py, 0.84)]), '#f2b49c', fade(x + 160, y - 200, x - 160, y + 200, '#fff3c8', 0.9)));
  });
});
/** S.59 → S.60: the two notes that are left come right up to us, behind them the book opens */
const notesUp = between((ctx, u, before, after, t, s) => {
  const [one, two] = [bathCam(t, s), pageCam(t, s)];
  bathPicture(true)(ctx, t, s);
  faded(ctx, s2(lin(0.3, 0.66, u)), (c) => pagePicture(true)(c, t, s));
  PAIR.forEach(([kind, x, y, rot], i) => {
    const e = q4(lin(0.02 + 0.05 * i, 0.9 + 0.05 * i, u));
    const [from, to] = [seen(one, [PINNED[i][1], PINNED[i][2], SHEET]), seen(two, [x + (i ? 10 : -10) * Math.sin(t * 0.8 + i), y + 8 * Math.sin(t * 1.1 + i * 2), BIG])];
    note(ctx, mix(from[0], to[0], e), mix(from[1], to[1], e) + 40 * Math.sin(Math.PI * e), Math.exp(mix(Math.log(from[2]), Math.log(to[2]), e)), kind, { t: t + i, rot: mix(PINNED[i][3], rot, e), flutter: 0.35, curl: 0.3, paper: mix(0.16, 1, paperAt(t, s)), glow: 1 - paperAt(t, s), tape: e < 0.12, lit: mix(1, 0.95, e) });
  });
  if (u > 0.9) faded(ctx, s2(lin(0.9, 1, u)), after);
  if (u < 0.08) faded(ctx, 1 - s2(lin(0, 0.08, u)), before);
});
/** S.61 → S.62: the page that was found opens, and in it sits the giant */
const pageToGiant = (ctx, u, before, after, t, s) => {
  const cam = pageCam(t, s);
  dive(ctx, u, before, after, { shape: resample(inPicture(cam, [[1330, 262], [1600, 300], [1745, 910], [1000, 960], [985, 300], [1100, 262], [1330, 262]]), 160), a: seen(cam, [1370, 610, 800]), b: [960, 540, 1920], show: [0.05, 0.42], open: [0.3, 0.9] });
};
/** S.63 → S.64: up to the shoulder of the giant */
const overShoulder = closer((t, s) => seen(placeCam(t, s), [700, 330, 176]), (t, s) => seen(crowdCam(t, s), [384, 667, 420]), [0.4, 0.6]);
/** S.66 → S.67: the key of the first giant leads down to yours */
const keyToKey = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: seen(crowdCam(t, s), FIRSTKEY), to: seen(friendsCam(t, s), [PAIRED.x - 0.15 * PAIRED.h, PAIRED.y - 0.556 * PAIRED.h, 0.39 * PAIRED.h]), fade: [0.36, 0.64], keep: 0.35, land: [0.12, 0.76],
  draw: (c, x, y, size, share) => { c.save(); c.translate(x, y); c.scale(mix(1, 0.5, share), 1); rewindKey(c, 0, 0, size, { t }); c.restore(); }, // as narrow as it sits in the chest seen from the side
});
/** S.69 → S.70: your giant sits down again behind the stairs of the station, and you step from its hand onto the platform */
const downToStation = between((ctx, u, before, after, t, s) => {
  const [one, two, state] = [friendsCam(t, s), stairCam(t, s), stairState(t, s)];
  const there = s2(lin(0.16, 0.5, u));
  if (there < 1) friendsPicture(true)(ctx, t, s);
  faded(ctx, there, (c) => shot(c, two, (q) => behindStairs(q, t, state)));
  const [x, y] = through(one, [PAIRED.x, PAIRED.y]);
  stepDown(ctx, t, u, { cam: two, from: { x, y, h: PAIRED.h * one.s, tall: PAIRED.tall * one.s, ...pairedAt(t, friendsState(t, s).look) }, front: (c) => faded(c, there, (q) => shot(q, two, (p) => stairsIn(p, t, state))), last: (c) => faded(c, there, (q) => shot(q, two, yourCase)) });
  if (u < 0.06) faded(ctx, 1 - s2(lin(0, 0.06, u)), before);
  if (u > 0.92) faded(ctx, s2(lin(0.92, 1, u)), after);
});
/** S.71 → S.72: down to the handle */
const handleAt = (t, s) => seen(stairCam(t, s), [756, 750, 34]);
const toHandle = closer(handleAt, () => [GRIP.x, GRIP.y, 600], [0.42, 0.66]);
/** S.72 → S.73: and away from it again, the close picture never gets smaller than the page */
const fromHandle = between((ctx, u, before, after, t, s) => {
  const go = goAt(s);
  const [cx, cy] = caseAt(t, go);
  const lifted = s2(lin(go - 0.55, go, t)); // from where it stands to where it hangs in your hand
  const [x, y, wide] = seen(stairCam(t, s), [mix(761, cx, lifted), mix(CASEDOWN, cy, lifted) - 75, 98]); // the upper edge of the suitcase and its width
  const e = q4(u);
  const near = Math.exp(mix(Math.log(1000 / wide), 0, e));
  shot(ctx, on(x, y, near, mix(GRIP.x, x, e), mix(GRIP.y + 100, y, e)), after);
  faded(ctx, 1 - s2(lin(0.08, 0.36, u)), before);
});

export default () => [
  { id: 'S.39', draw: curtainShot, out: way(lightToTable, 0.25, 1.0) },
  { id: 'S.40', draw: checkShot },
  { id: 'S.41', draw: checkShot },
  { id: 'S.42', draw: checkShot, out: way(folderToCase, 0.6, 0.95) },
  { id: 'S.43', draw: hallShot, out: way(caseToSeat, 0.4, 1.0) },
  { id: 'S.44', draw: chairShot },
  { id: 'S.45', draw: chairShot, out: way(canToBag, 0.35, 0.95) },
  { id: 'S.46', draw: streetShot, out: way(toFist, 0.15, 1.0) },
  { id: 'S.47', draw: fist, out: way(bagToStall, 0.45, 1.05) },
  { id: 'S.48', draw: stallShot, out: way(boxToPage, 0.35, 1.1) },
  { id: 'S.49', draw: noteShot },
  { id: 'S.50', draw: noteShot, out: way(lineToEdge, 0.25, 1.1) },
  { id: 'S.51', draw: simonShot },
  { id: 'S.52', draw: simonShot, out: way(signToMirror, 0.35, 1.15) },
  ...['S.53', 'S.54', 'S.55', 'S.56', 'S.57', 'S.58'].map((id) => ({ id, draw: bathShot })),
  { id: 'S.59', draw: bathShot, out: way(notesUp, 0.3, 1.2) },
  { id: 'S.60', draw: pageShot },
  { id: 'S.61', draw: pageShot, out: way(pageToGiant, 0.35, 1.1) },
  { id: 'S.62', draw: placeShot },
  { id: 'S.63', draw: placeShot, out: way(overShoulder, 0.1, 1.2) },
  { id: 'S.64', pre: -0.55, draw: crowdShot },
  { id: 'S.65', draw: crowdShot },
  { id: 'S.66', draw: crowdShot, out: way(keyToKey, 0.05, 1.1) },
  { id: 'S.67', draw: friendsShot },
  { id: 'S.68', draw: friendsShot },
  { id: 'S.69', draw: friendsShot, out: way(downToStation, 0.35, 1.45) },
  { id: 'S.70', draw: stairShot },
  { id: 'S.71', draw: stairShot, out: way(toHandle, 0.4, 0.9) },
  { id: 'S.72', draw: gripPicture, out: way(fromHandle, 0.15, 0.8) },
  { id: 'S.73', draw: stairShot },
];
