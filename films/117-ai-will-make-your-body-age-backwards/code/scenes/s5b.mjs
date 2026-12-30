// Station E, first part, 9:58 to 11:48, rows 5.24 to 5.50: muscle, a body that answers, when it could happen, and one winter of a future.
import { bigCloud, manAtWindow, MARK, MOON, moonNight, oneYear, roundPane } from '../lib/e_moon.mjs';
import { answerHill, BODYAT, drawingOn, GLASS, hillLines, NOTES, noteWall } from '../lib/e_mirror.mjs';
import { openBlanket, PILLOW, stoveRoom, WIDE } from '../lib/e_room.mjs';
import { chandelierPlaces, organ, ORGANS } from '../lib/chandelier.mjs';
import { CASE, caseWithTreatment, drawerPicture, MOLECULE } from '../lib/e_drawer.mjs';
import { CLOSEUP, columnAt, heightOf, HOOPAT, report, SHEET, sixMonths } from '../lib/e_report.mjs';
import { GLASSAT, LITTLEWINDOW, winterRoom, worldOnCandle } from '../lib/e_winter.mjs';
import { brassRing } from '../lib/hook_parts.mjs';
import { AGES, LEFTSIDE, practice, SUNUP, THROUGH } from '../lib/e_practice.mjs';
import { FAR, fogPath, PATH } from '../lib/e_path.mjs';
import { townMap, routeAt } from '../lib/e_map.mjs';
import { filmed } from '../lib/e_camera.mjs';
import { glassBefore, grassBefore } from '../lib/e_lens.mjs';
import { clipWords } from '../lib/b_kit.mjs';
import { between, blanket, boxPts, carry, change, faded, HOME, inAndOut, lamplight, on, shot, shrink, swept, through, way } from '../lib/e_kit.mjs';
import { GIANT, longWait, ropeGiant, valley, WAIT, waitSigns } from '../lib/e_valley.mjs';
import { plateOf, roadOutline, stopDrawing, STOPS } from '../lib/road.mjs';
import { bodyLines, rope } from '../lib/rope.mjs';
import { ageAt, body, candle, fade, hoop } from '../lib/signs.mjs';
import { bk, c3i, circlePts, clamp, halo, kf, lin, mix, mixHex, morph, P, q4, resample, s2, type, words, xo, zoomTo } from '../../../../bausatz/index.mjs';

// ── 5.24, 5.25 · the last sign, the rope across the valley, the suitcase that won't go up ──
const PAN = 1120;
const valleyState = (t, s) => {
  const [end, muscle, quiet, nobody, case_, wont, up] = [s.a, s.w('muscle'), s.w('quiet'), s.w('nobody'), s.w('suitcase'), s.w("won't"), s.w('up')];
  const pan = PAN * q4(lin(nobody - 0.1, case_ + 0.15, t));
  return {
    pan, near01: xo(lin(end - 0.5, muscle - 0.35, t)), lit: s2(lin(muscle - 0.3, muscle + 0.15, t)), name: s2(lin(muscle - 0.08, muscle + 0.12, t)), shine: t > muscle && t < muscle + 1.7 ? lin(muscle, muscle + 1.6, t) * 1.2 - 0.1 : null,
    broken: (i) => s2(lin(0, 0.3, t - (quiet - 0.12 + 2.7 * (((i * 7) % 22) / 22) ** 0.8))) * (i % 9 === 4 ? 0 : 1),
    lift: kf(t, [[case_ + 0.1, 0], [wont, 74, xo], [up - 0.1, 86], [up + 0.18, 64, s2], [up + 0.75, 0, s2]]), strain: s2(lin(case_ + 0.1, case_ + 0.4, t)) * (1 - s2(lin(up, up + 0.3, t))),
  };
};
const valleyShot = (ctx, t, s) => { const z = 1 + 0.035 * lin(s.a + 0.3, s.a + 3.4, t); shot(ctx, on(960, 560, z, 960, 560), (c) => valley(c, t, valleyState(t, s))); };

// ── 5.26 · hundreds of ropes ──
const UPPERARM = [GIANT.x + 136 * GIANT.h / 1000, GIANT.y - 669 * GIANT.h / 1000];
const CLOSE = 4.2;
const slowOn = (t, s) => 1 + 0.05 * lin(s.w('hundreds'), s.b + 0.6, t);
const giantShot = (ctx, t, s) => {
  const [every, hundreds, reach, all] = [s.w('everywhere'), s.w('hundreds'), s.w('reach'), s.w('them all')];
  const wave = lin(every - 0.35, hundreds + 0.75, t) * 1.35 - 0.2;
  const later = lin(reach, all + 0.4, t);
  const tight = (down, i, side) => { const first = s2(lin(0, 0.16, wave - down - 0.03 * Math.sin(i * 3 + side))); return clamp(0.12 + 0.88 * first - 0.0 * later + 0.05 * first * Math.sin(t * 3 + i)); };
  const cam = zoomTo(on(...UPPERARM, CLOSE, 960, 500), HOME, q4(lin(s.a + 0.42, hundreds - 0.05, t)));
  const slow = slowOn(t, s);
  shot(ctx, { s: cam.s * slow, x: cam.x * slow - 700 * (slow - 1), y: cam.y * slow - 900 * (slow - 1) }, (c) => ropeGiant(c, t, { tight, go: 300 * xo(lin(hundreds + 0.4, reach + 0.1, t)), lamp: s2(lin(hundreds + 0.3, hundreds + 0.9, t)) * (0.85 + 0.15 * Math.sin(t * 9)), drift: lin(s.a, s.b, t) }));
  const near = xo(lin(hundreds - 0.55, hundreds + 0.7, t));
  grassBefore(ctx, t, s, -260 - 90 * lin(hundreds, s.b, t), { up: near, seed: 5 });
  grassBefore(ctx, t, s, 1420 - 90 * lin(hundreds, s.b, t), { up: 0.72 * near, seed: 6 });
};
/** The rope that held the suitcase is the biceps of the body */
const ropeToArm = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [2322 - PAN, 256, 140], to: [960, 500, 0.135 * GIANT.h * CLOSE], fade: [0.28, 0.64], keep: 0.4,
  draw: (c, x, y, size, share) => faded(c, inAndOut(share, 0.12, 0.66), (q) => rope(q, [[x - size * 0.09 * share, y - size / 2], [x + size * 0.02, y], [x + size * 0.1 * share, y + size / 2]], mix(46, 165, s2(share)), { strands: 11, turns: mix(4, 0.6, share), gold: mix(0.2, 0.75, share), count: 60 })),
});

// ── 5.27 · the map without stairs ──
const mapShot = (ctx, t, s) => {
  const [stop, stairs] = [s.w('stop'), s.w('stairs')];
  const z = 1.0 + 0.05 * lin(s.a + 0.6, s.b + 0.5, t);
  shot(ctx, on(900, 560, z, 900, 560), (c) => townMap(c, t, { drawn: s2(lin(s.a + 0.25, stop - 0.05, t)), signs: lin(s.a + 0.3, stop, t), tight: lin(stop + 0.12, stairs + 0.05, t) }));
};
/** The ropes lie down as the streets of a town */
const ropesToStreets = between((ctx, u, before, after, t, s) => {
  if (u < 0.5) before(ctx);
  const z = slowOn(t, s);
  const lines = bodyLines(GIANT.x * z - 700 * (z - 1), GIANT.y * z - 900 * (z - 1), GIANT.h * z);
  faded(ctx, s2(lin(0.05, 0.3, u)), (c) => townMap(c, t, { from: lines, spread: lin(0.12, 0.9, u), paperIn: s2(lin(0.18, 0.5, u)), signs: 0, route: 0 }));
  faded(ctx, s2(lin(0.86, 1, u)), after);
});

// ── 5.28 · the longest wait ──
const waitCam = (t, s) => on(1100, 640, 1 + 0.045 * lin(s.a + 0.5, s.b + 0.6, t), 1100, 640);
const waitShot = (ctx, t, s) => {
  const [expect, longest, wait] = [s.w('expect'), s.w('longest'), s.w('wait')];
  // one sun goes down, the next comes up and goes down
  const arc = kf(t, [[s.a - 0.6, 0.62], [expect + 0.1, -0.15, s2], [expect + 0.45, -0.22], [longest + 0.55, 0.85, s2], [wait + 0.95, 0.12, s2], [wait + 1.6, 0.02]]);
  const second = t > expect + 0.35;
  shot(ctx, waitCam(t, s), (c) => longWait(c, t, {
    day: s2(lin(-0.12, 0.3, arc)), arc, sunX: second ? mix(520, 1300, s2(lin(expect + 0.35, wait + 1.2, t))) : mix(1420, 1560, lin(s.a - 0.6, expect + 0.35, t)), go: lin(s.a, s.b + 0.8, t), grown: s2(lin(s.a + 0.5, wait + 0.9, t)), signs: 1 - s2(lin(s.b - 0.4, s.b - 0.15, t)),
  }));
};
/** The straight route on the map is the road */
const routeToRoad = between((ctx, u, before, after) => {
  change(ctx, u, before, after, 0.3, 0.58);
  const line = Array.from({ length: 61 }, (_, i) => routeAt(1)[i * 2]); // from your door to the sea
  const thin = [...line.toReversed().map(([x, y]) => [x - 4, y - 9]), ...line.map(([x, y]) => [x + 4, y + 9])];
  const shape = morph(thin, roadOutline(WAIT.spine), q4(lin(0.02, 0.72, u)));
  const cool = Math.round(s2(lin(0.35, 0.85, u)) * 12) / 12;
  faded(ctx, inAndOut(u, 0.08, 0.68), (c) => body(c, shape, mixHex('#f2b341', '#84649c', cool), fade(1300, 560, 300, 1130, mixHex('#fff1b8', '#ffd39c', cool), 0.6)));
});

// ── 5.29, 5.30 · four notes, and a mirror that turns away ──
const notesShot = (ctx, t, s) => {
  const [list, about, looking] = [s.w('that list'), s.w('about looking'), s.w('looking')];
  const z = 1 + 0.04 * lin(s.a + 0.7, s.b + 0.6, t);
  shot(ctx, on(700, 480, z, 700, 480), (c) => noteWall(c, t, { sheets: s2(lin(s.a + 0.62, s.a + 0.76, t)), turn: s2(lin(about - 0.3, looking + 0.9, t)), lift: (i) => Math.sin(Math.PI * lin(list - 0.1 + i * 0.22, list + 0.5 + i * 0.22, t)) }));
  glassBefore(ctx, t, s);
};
/** The four stop signs along the road become the four notes on the wall */
const signsToNotes = between((ctx, u, before, after, t, s) => {
  change(ctx, u, before, after, 0.22, 0.68);
  const cam = waitCam(t, s);
  const e = q4(lin(0, 0.9, u));
  faded(ctx, inAndOut(u, 0.3, 0.88), (c) => STOPS.forEach(({ kind }, i) => {
    const [px, py, pr] = plateOf(...waitSigns[i]);
    const [nx, ny] = drawingOn(i);
    const w = NOTES[i][2];
    const [x, y] = [mix(cam.s * px + cam.x, nx, e), mix(cam.s * py + cam.y, ny, e) - 70 * Math.sin(Math.PI * e)];
    const half = Math.exp(mix(Math.log(pr), Math.log(w / 2), e));
    const round = mix(half, 12, e);
    body(c, (q) => q.roundRect(x - half, y - half * 1.04, half * 2, half * 2.08, round), '#f1e3c4', fade(x - half, y + half, x + half * 0.3, y - half * 0.4, '#c09a86', 0.6));
    stopDrawing(c, x, y, half * 1.7, kind, { t });
  }));
});

// ── 5.31 · your body answers ──
const answerShot = (ctx, t, s) => {
  const [body_, answers, ask] = [s.w('body'), s.w('answers'), s.w('ask')];
  const up = s2(lin(body_ + 0.1, answers + 0.25, t)) + 0.05 * Math.sin((t - answers) * 4) * s2(lin(answers, ask, t));
  const z = 1 + 0.07 * lin(s.a + 0.6, s.b + 0.6, t);
  shot(ctx, on(900, 700, z, 900, 700), (c) => answerHill(c, t, { up: clamp(up), answer: clamp(up), sweep: lin(answers - 0.05, ask + 0.7, t), pulse: t * 0.9, veins: 0.45 + 0.55 * s2(lin(body_, answers + 0.3, t)) }));
};
/** The grain of the wooden back becomes the lines of the hills */
const grainToHills = between((ctx, u, before, after) => {
  const z = 1 + 2.6 * q4(lin(0, 0.62, u));
  const [x, y] = [mix(GLASS.x, 1000, q4(lin(0, 0.62, u))), mix(GLASS.y, 620, q4(lin(0, 0.62, u)))];
  if (u < 0.62) shot(ctx, on(GLASS.x, GLASS.y, z, x, y), before);
  faded(ctx, s2(lin(0.34, 0.62, u)), after);
  hillLines(ctx, q4(lin(0.2, 0.86, u)), inAndOut(u, 0.16, 0.8), [x, y, z]);
});

// ── 5.32 · the same blanket twice ──
const roomShot = (ctx, t, s) => {
  const [looked, still, looking, someone] = [s.w('being looked'), s.w('still'), s.w('looking after'), s.w('someone')];
  stoveRoom(ctx, t, { pan: WIDE * q4(lin(still - 0.45, looking + 0.35, t)) + 24 * lin(s.a + 0.4, still, t), drape: s2(lin(looked - 0.55, looked + 0.4, t)), tuck: s2(lin(looking + 0.2, someone + 0.45, t)), cloth: s2(lin(s.a + 0.62, s.a + 0.74, t)) });
};
/** The arm of the giant comes down and is the blanket */
const armToBlanket = between((ctx, u, before, after, t) => {
  change(ctx, u, before, after, 0.24, 0.74);
  const z = 1.07;
  const [hx, hy] = [900 + (BODYAT.x + 345 - 900) * z, 700 + (BODYAT.y - 780 - 700) * z];
  const arm = [0, 1, 2, 3].map((row) => [0, 1, 2, 3].map((k) => [hx - 40 + k * 32 + 14 * row * (1 - k / 3), hy - 150 + row * 170]));
  const e = q4(lin(0.02, 0.92, u));
  const cloth = arm.map((row, i) => morph(row, openBlanket()[i], e).map(([x, y], k) => [x + 60 * Math.sin(Math.PI * e) * (k / 3), y - 120 * Math.sin(Math.PI * e) * (1 - i / 5)]));
  const warm = Math.round(s2(lin(0.12, 0.6, u)) * 12) / 12;
  faded(ctx, inAndOut(u, 0.16, 0.86), (c) => blanket(c, cloth, { tones: [mixHex('#141a52', '#c9772f', warm), mixHex('#f2b341', '#ffd48c', warm), mixHex('#0a0d30', '#5a2a3c', warm), mixHex('#1c2464', '#f3dfb8', warm)], light: [1, -0.1], fringe: warm }));
});

// ── 5.33 to 5.35 · half a moon ──
const moonShot = (ctx, t, s) => {
  const [which, when, not] = [s.w('Which part'), s.w('when'), s.w('Not today')];
  const z = 1 + 0.09 * lin(s.a + 0.7, not, t);
  shot(ctx, on(1236, 500, z, 1236, 500), (c) => moonNight(c, t, { which: s2(lin(which + 0.45, which + 0.95, t)), when: s2(lin(when - 0.05, when + 0.5, t)), cloudAt: mix(2720, MOON[0], s2(lin(not - 1, not + 0.5, t))) - 46 * lin(not + 0.3, not + 1.6, t), note: s2(lin(not - 0.15, not + 0.25, t)) }));
};
/** The cushion behind the head of the child rises as the moon */
const pillowToMoon = (ctx, u, before, after) => carry(ctx, u, before, after, {
  from: [PILLOW[0] - WIDE - 24, PILLOW[1], PILLOW[2]], to: MOON, fade: [0.22, 0.72], keep: 0.75, bow: 60,
  draw: (c, x, y, r, share) => { const disc = morph(resample([[x, y - r * 0.8], [x + r * 0.9, y - r * 0.7], [x + r * 0.88, y + r * 0.72], [x, y + r * 0.9], [x - r * 0.9, y + r * 0.8], [x - r, y - r * 0.66], [x, y - r * 0.8]], 120), circlePts(x, y, r, 120), s2(share)); faded(c, Math.sin(Math.PI * share) ** 0.4, (q) => { body(q, disc, '#f3dcb4', fade(x - r, y - r, x + r * 0.3, y + r * 0.4, '#fffbea', 0.9)); }); },
});

// ── 5.36 · the man who says so ──
const manShot = (ctx, t, s) => {
  const [even, man, says, so] = [s.w('Even'), s.w('the man'), s.w('says'), s.w('says so')];
  const z = 1 + 0.045 * lin(even + 0.6, s.b + 0.5, t);
  shot(ctx, on(1000, 520, z, 1000, 520), (c) => manAtWindow(c, t, { round: s2(lin(man + 0.5, says - 0.75, t)), hand: s2(lin(says - 0.7, so + 0.1, t)), name: s2(lin(man + 0.55, man + 1.1, t)) }));
};
/** The cloud moves on, and at the place of the moon there is a round window */
const cloudToWindow = between((ctx, u, before, after, t) => {
  change(ctx, u, before, after, 0.12, 0.46);
  if (u < 0.6) faded(ctx, s2(lin(0, 0.12, u)) * (1 - s2(lin(0.4, 0.6, u))), (c) => roundPane(c, MOON, t));
  const go = lin(0, 1, u) ** 1.8;
  faded(ctx, s2(lin(0, 0.06, u)), (c) => bigCloud(c, mix(MOON[0] - 30, -1600, go), MOON[1] - 9 + 6 * Math.sin(t), 1.264 + 0.4 * go, 1 - s2(lin(0.1, 0.4, u))));
});

// ── 5.37 · clip C6, one year of life ──
const yearShot = (ctx, t, s) => {
  const said = clipWords(s.T, 'C6');
  const [there, no, year, healthy] = [said[0].t, said[3].t, said[14].t, said[21].t];
  const z = 1 + 0.05 * lin(s.a + 1, s.b, t);
  shot(ctx, on(1410, 400, z, 1410, 400), (c) => oneYear(c, t, { hits: [no + 0.5, no + 1.7, no + 2.9, no + 4.0, year + 1.5, year + 3.0].map((at) => at), mark: s2(lin(year - 0.3, year + 0.4, t)), runner: s2(lin(healthy - 0.5, healthy + 0.1, t)), plate: s2(lin(there - 0.3, there + 0.2, t)) }));
  LINES.forEach(([from, to, y, size, color]) => words(ctx, t, said.slice(from, to).map((word, k) => ({ ...word, w: `${from + k === 0 ? '“' : ''}${word.w}${from + k === said.length - 1 ? '”' : ''}` })), 84, y, { size, color }));
};
const LINES = [[0, 5, 138, 76, '#fbeed6'], [5, 10, 226, 76, '#fbeed6'], [10, 13, 314, 76, '#fbeed6'], [13, 17, 446, 150, '#ffce6a'], [17, 24, 542, 76, '#fbeed6']];
/** The round window shrinks into the flame of the candle */
const windowToFlame = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [...through(on(1000, 520, 1.045, 1000, 520), MOON), MOON[2] * 1.045], to: [1410, 330, 60], fade: [0.26, 0.72], keep: 0.86,
  draw: (c, x, y, r, share) => { const a = Math.sin(Math.PI * share) ** 0.5; halo(c, x, y, r * 2.4, '#ffe3a0', 0.8 * a); faded(c, a, (q) => body(q, circlePts(x, y, r, 90), '#ffdf9a', fade(x, y + r, x, y - r, '#fffbe6', 0.9))); },
});

// ── 5.38 to 5.41 · the path into the fog ──
const pathShot = (ctx, t, s) => {
  const [range, fifty, eye, lung, trials, take, further, older] = [s.w('range'), s.w("you're fifty"), s.w('an eye'), s.w('a lung'), s.w('if the trials'), s.w('you take'), s.w('further out'), s.w('late sixties')];
  const close = q4(lin(take - 0.4, further + 1.1, t)); // the slow way on, past the fires and into the fog
  const cam = zoomTo(on(1000, 640, 1 + 0.05 * lin(s.a + 0.8, take, t), 1000, 640), on(FAR[0], FAR[1], 3.3 + 0.4 * lin(older, older + 3, t), 1210, 490), close);
  shot(ctx, cam, (c) => fogPath(c, t, {
    bright: [mix(0.36, 0.16, s2(lin(range - 0.2, range + 0.7, t))), mix(0.44, 0.74, s2(lin(range - 0.2, range + 0.7, t))), s2(lin(range - 0.3, range + 0.3, t)) * mix(1, 0.55, close)],
    you50: s2(lin(fifty - 0.7, fifty + 0.7, t)), fires: [s2(lin(eye - 0.05, eye + 0.4, t)), s2(lin(lung - 0.05, lung + 0.4, t))], chalk: lin(trials - 0.35, trials + 0.95, t),
    third: s2(lin(further - 0.4, further + 0.7, t)), older: t > take ? mix(0.34, 0.2, lin(further - 0.6, older + 3.4, t)) : null, olderSeen: s2(lin(take, take + 0.6, t)), passed: s2(lin(0.45, 0.95, close)),
  }));
  if (close < 1) grassBefore(ctx, t, s, 1400 + 900 * close, { up: 0.8 * (1 - close), seed: 7 });
  if (close > 0) lamplight(ctx, 'far light', 1140, 500, 680, { flat: 0.85, power: 1.5, floor: 0.04, amount: close, dark: '#38296c', half: '#bb869c' });
};
/** The golden mark lies down and is the path */
const markToPath = between((ctx, u, before, after, t, s) => {
  change(ctx, u, before, after, 0.24, 0.72);
  const cam = on(1410, 400, 1.05, 1410, 400);
  const [mx, my, mw] = MARK;
  const [a, b] = [through(cam, [mx, my]), through(cam, [mx + mw, my])];
  const bar = [...Array.from({ length: 61 }, (_, i) => [mix(b[0], a[0], i / 60), mix(b[1], a[1], i / 60) - 9]), ...Array.from({ length: 61 }, (_, i) => [mix(a[0], b[0], i / 60), mix(a[1], b[1], i / 60) + 9])];
  const cool = Math.round(s2(lin(0.45, 0.85, u)) * 12) / 12;
  faded(ctx, inAndOut(u, 0.06, 0.74), (c) => body(c, morph(bar, roadOutline(PATH), q4(lin(0.02, 0.8, u))), mixHex('#f2b341', '#a583b4', cool), fade(1372, 380, 700, 1000, mixHex('#fff6d0', '#ffe6bc', cool), 0.7)));
});

// ── 5.42, 5.43 · late 2030s, a routine checkup ──
const CITYVIEW = on(1040 + 730 / 2, 130 + 560 / 2, THROUGH);
const practiceShot = (ctx, t, s) => {
  const [late, routine, checkup] = [s.w('late'), s.w('routine'), s.w('checkup')];
  const e = q4(lin(routine - 0.55, checkup + 0.15, t));
  const cam = zoomTo(on(1405, 410, THROUGH * (1 + 0.03 * lin(s.a + 0.8, routine, t))), on(900, 540, 1 + 0.03 * lin(checkup, checkup + 2, t), 900, 540), e);
  shot(ctx, cam, (c) => practice(c, t, { label: s2(lin(late, late + 0.45, t)), burn: (i) => s2(lin(0, 0.3, t - (routine - 0.1 + i * 0.075))) }));
};
/** The third light in the fog rises as the morning sun over the city */
const lightToSun = (ctx, u, before, after, t, s) => {
  const [sx, sy] = through(CITYVIEW, [1040 + SUNUP[0] / THROUGH, 130 + SUNUP[1] / THROUGH]);
  return carry(ctx, u, before, after, {
    from: [1210, 490 - 46 * 3.7, 135], to: [sx, sy, 72], fade: [0.24, 0.74], keep: 1,
    draw: (c, x, y, r, share) => { const a = Math.sin(Math.PI * share) ** 0.6; halo(c, x, y, r * 3, '#ffd98a', 0.7 * a); faded(c, a, (q) => body(q, circlePts(x, y, r, 80), '#ffe9a8', fade(x, y + r, x, y - r, '#fffdf0', 0.9))); },
  });
};

// ── 5.44, 5.45 · the printout ──
const reportCam = (t, s) => {
  const immune = s.w('Your immune');
  return zoomTo(on(960, 500, 1 + 0.03 * lin(s.a + 0.8, immune, t), 960, 500), on(CLOSEUP.x, CLOSEUP.y, CLOSEUP.s * (1 + 0.04 * lin(immune + 1, s.b + 0.6, t)), 1090, 520), q4(lin(immune - 0.35, immune + 0.85, t)));
};
const reportShot = (ctx, t, s) => {
  const [chol, ages, line, flagged, nine, rest] = [s.w('cholesterol'), s.w('eleven'), s.w('one line'), s.w('flagged'), s.w('nine years'), s.w('the rest')];
  const cam = reportCam(t, s);
  shot(ctx, cam, (c) => report(c, t, { chol: s2(lin(chol + 0.45, chol + 1.1, t)), head: s2(lin(ages - 0.2, ages + 0.5, t)), lined: s2(lin(line - 0.5, line + 0.35, t)), flagged: bk(lin(flagged - 0.15, flagged + 0.3, t)), nine: lin(nine - 0.1, nine + 0.8, t) }));
  // the words beside the flagged candle, large and unscaled
  const [x, y] = through(cam, [columnAt(10) + 66, heightOf(SHEET.rest)]);
  const said = s2(lin(nine + 0.1, nine + 0.6, t));
  if (said > 0) { type(ctx, 'nine years', x, y + 112 + 16 * (1 - said), { size: 136, color: '#64194a', a: said }); type(ctx, 'older', x, y + 236 + 16 * (1 - said), { size: 136, color: '#64194a', a: said }); }
  const under = s2(lin(rest - 0.1, rest + 0.35, t));
  if (under > 0) type(ctx, 'THE REST OF YOU', x, y - 26, { size: 40, font: 'sans', weight: 700, sp: 5, color: '#4a2580', a: under });
};
/** The eleven arms of the chandelier fold down and stand side by side on the paper */
const armsToColumns = between((ctx, u, before, after, t, s) => {
  if (u < 0.55) before(ctx);
  const cam = on(900, 540, 1.03, 900, 540);
  faded(ctx, s2(lin(0.12, 0.5, u)), (c) => report(c, t, { chol: 0, head: 0, there: () => 0, lined: 0, flagged: 0 }));
  const order = Array.from({ length: 11 }, (_, i) => i).toSorted((a, b) => Number(places(a, t).front) - Number(places(b, t).front));
  faded(ctx, s2(lin(0.02, 0.14, u)), (c) => order.forEach((i) => {
    const { seat, wick, organ: own, size } = places(i, t);
    const e = q4(lin(0.1 + i * 0.012, 0.8 + i * 0.018, u));
    const [ax, ay] = through(cam, seat);
    const high = ((seat[1] - wick[1]) * cam.s) / ageAt(AGES(i));
    const h = mix(high, SHEET.h, e);
    const turn = Math.sin(Math.PI * e);
    const [x, y] = [mix(ax, columnAt(i), e), mix(ay, SHEET.foot, e) + 60 * turn];
    const [ox, oy] = through(cam, own);
    organ(c, ORGANS[i].id, mix(ox, columnAt(i), e), mix(oy, 366, e) - 80 * turn, mix(size * 0.27, 104, e), { warm: 1, own: 0.15 });
    candle(c, x, y, h, { t: t + i * 1.7, age: AGES(i), wide: mix(0.16, SHEET.wide, e), run: 0.35, puddle: 0.35 * e, flameSize: 0.17, glow: 1.5 });
  }));
  faded(ctx, s2(lin(0.88, 1, u)), after);
});
const places = (i, t) => chandelierPlaces(LEFTSIDE.x, LEFTSIDE.y, LEFTSIDE.r, i, { ages: AGES, hang: 0.1, sway: 0.025 * Math.sin(t * 1.3) });

// ── 5.46, 5.47 · it does not just sit in your file ──
const drawerShot = (ctx, t, s) => {
  const [number, doesnt, sit, file] = [s.w('number'), s.w("doesn't"), s.w('sit'), s.w('file')];
  const open = kf(t, [[number + 0.45, 1], [doesnt + 0.12, 0.42, c3i], [doesnt + 0.3, 0.52, xo], [sit, 0.4, c3i], [sit + 0.18, 0.5, xo], [file + 0.35, 1, bk]]);
  const hit = Math.exp(-Math.max(0, t - doesnt - 0.12) * 7) * (t > doesnt + 0.12 ? 1 : 0) + Math.exp(-Math.max(0, t - sit) * 7) * (t > sit ? 1 : 0);
  shot(ctx, on(960, 560, 1 + 0.03 * lin(s.a + 0.7, s.b + 0.6, t), 960 + 5 * hit * Math.sin(t * 60), 560), (c) => drawerPicture(c, t, { open, slid: s2(lin(number - 0.15, number + 0.5, t)), jolt: 26 * hit + 40 * s2(lin(file, file + 0.4, t)) }));
};
/** The printout goes into the folder in the drawer */
const sheetToFolder = (ctx, u, before, after) => shrink(ctx, u, before, after, { shape: boxPts(537, 191, 845, 235), a: [960, 428, 845], show: [0.05, 0.3], open: [0.35, 0.9] });
const caseShot = (ctx, t, s) => {
  const [comes, one, helped, design] = [s.w('It comes'), s.w('one a machine'), s.w('helped'), s.w('design')];
  const z = 1 + 0.045 * lin(s.a + 0.8, s.b + 0.5, t);
  shot(ctx, on(930, 420, z, 930, 420), (c) => caseWithTreatment(c, t, { open: q4(lin(comes + 0.55, one - 0.05, t)), drawn: s2(lin(one - 0.2, helped + 0.1, t)), gold: s2(lin(design - 0.15, design + 0.4, t)) }));
};
/** Your folder rises out of the drawer and lies down in front of us */
const folderToCase = between((ctx, u, before, after) => {
  change(ctx, u, before, after, 0.5, 0.74); // the new picture only comes when the folder already covers its own place in it
  const { x, y, w, h } = CASE;
  const standing = [[492, 610], [492, 376], [1427, 376], [1427, 610]];
  const lying = [[x - w * 0.56, y + h], [x - w / 2, y], [x + w / 2, y], [x + w * 0.56, y + h]];
  const e = q4(lin(0.02, 0.86, u));
  const now = morph(standing, lying, e).map(([px, py]) => [px, py - 170 * Math.sin(Math.PI * e)]);
  faded(ctx, inAndOut(u, 0.08, 0.86), (c) => body(c, now, '#e2a63f', fade(now[2][0], now[2][1], now[0][0] + 200, now[0][1], '#fff0b8', 0.8)));
});

// ── 5.48 · six months later ──
const monthsShot = (ctx, t, s) => {
  const [six, sample, same, flagged, moved] = [s.w('Six months'), s.w('a fresh'), s.w('same machine'), s.w('the flagged'), s.w('moved')];
  const through_ = same;
  shot(ctx, on(1000, 540, 1 + 0.035 * lin(s.a + 0.8, s.b + 0.5, t), 1000, 540), (c) => sixMonths(c, t, {
    label: s2(lin(six + 0.25, six + 0.7, t)), fall: lin(sample + 0.05, sample + 2.05, t), full: s2(lin(sample + 1.98, sample + 2.35, t)), flash: s2(lin(through_ - 0.25, through_ + 0.05, t)) * (1 - s2(lin(flagged, flagged + 0.6, t))),
    moved: q4(lin(flagged + 0.1, moved + 0.35, t)), off: lin(moved - 0.1, moved + 0.75, t),
    ring: s2(lin(s.a + 0.7, s.a + 0.84, t)) * (1 - s2(lin(s.b - 0.33, s.b - 0.23, t))), // while the hoop is on its way it is drawn by the way
  }));
};
/** A ring of the molecule opens into the hoop */
const ringToHoop = between((ctx, u, before, after, t) => {
  change(ctx, u, before, after, 0.22, 0.68);
  const e = q4(lin(0, 0.92, u));
  const from = through(on(930, 420, 1.04, 930, 420), [MOLECULE[0] - 40 * MOLECULE[2], MOLECULE[1]]);
  faded(ctx, inAndOut(u, 0.12, 0.88), (c) => hoop(c, mix(from[0], HOOPAT.x, e), mix(from[1], HOOPAT.y, e), Math.exp(mix(Math.log(92), Math.log(HOOPAT.r), e)), { tilt: mix(1, 0.27, s2(lin(0.1, 0.9, u))), t, thick: mix(0.09, 0.03, e), rot: 0.5 * Math.sin(Math.PI * e), colour: mixHex(P.g2, P.c1, Math.round(e * 10) / 10) }));
});

// ── 5.49, 5.50 · winter, and what everything rests on ──
const winterShot = (ctx, t, s) => {
  const [cold, stay] = [s.w('the cold'), s.w('stay')];
  shot(ctx, on(GLASSAT[0], 640, 1 + 0.07 * lin(s.a + 0.7, s.b + 0.4, t), GLASSAT[0], 640), (c) => winterRoom(c, t, { frost: 1 - s2(lin(cold - 0.1, stay + 0.3, t)), warm: mix(0.35, 1, s2(lin(cold, stay + 0.2, t))) }));
};
/** The hoop turns to us and is the round glass in your chest */
const hoopToGlass = (ctx, u, before, after, t) => carry(ctx, u, before, after, {
  from: [HOOPAT.x, HOOPAT.y, HOOPAT.r], to: GLASSAT, fade: [0.22, 0.7], keep: 0.9,
  draw: (c, x, y, r, share) => {
    faded(c, 1 - s2(lin(0.45, 0.8, share)), (q) => hoop(q, x, y, r, { tilt: mix(0.27, 1, s2(lin(0, 0.6, share))), t, thick: 0.03 + 0.12 * share }));
    faded(c, s2(lin(0.35, 0.7, share)), (q) => brassRing(q, x, y, r, { frost: 1 }));
  },
});
const worldCam = (t, s) => {
  const thing = s.w('one thing');
  return zoomTo(on(LITTLEWINDOW[0], LITTLEWINDOW[1], 9, 960, 520), on(960, 520, 1 + 0.05 * lin(thing - 0.4, thing + 2.4, t), 960, 520), q4(lin(s.a - 0.1, thing - 0.05, t)));
};
const worldShot = (ctx, t, s) => {
  const [rests, thing] = [s.w('rests'), s.w('one thing')];
  shot(ctx, worldCam(t, s), (c) => worldOnCandle(c, t, { turn: 0.98 * (1 - s2(lin(s.a + 0.35, rests + 0.3, t))), sway: s2(lin(rests, rests + 0.5, t)), pulse: s2(lin(thing - 0.1, thing + 0.4, t)) * (0.75 + 0.25 * Math.sin(t * 3)) }));
};
/** The camera flies backwards out of the window of the little house */
const outOfHouse = (ctx, u, before, after, t, s) => {
  const next = { ...s, a: s.r('5.50') };
  const cam = worldCam(t, next);
  const [x, y] = through(cam, LITTLEWINDOW);
  const w = LITTLEWINDOW[2] * cam.s;
  return shrink(ctx, u, before, after, { shape: boxPts(x - w / 2, y - w * 0.28, w, w * 0.5625), a: [x, y, w], show: [0.02, 0.3], open: [0.3, 0.85] });
};

export default () => filmed([
  { id: '5.24', draw: valleyShot, out: way(swept(ropeToArm, 0.28, 0.64), 0.45, 1.2) },
  { id: '5.26', draw: giantShot, out: way(ropesToStreets, 0.5, 1.3) },
  { id: '5.27', draw: mapShot, out: way(routeToRoad, 0.4, 1.2) },
  { id: '5.28', draw: waitShot, out: way(swept(signsToNotes, 0.22, 0.68), 0.4, 1.2) },
  { id: '5.29', draw: notesShot, out: way(grainToHills, 0.45, 1.2) },
  { id: '5.31', draw: answerShot, out: way(swept(armToBlanket, 0.24, 0.74), 0.35, 1.2) },
  { id: '5.32', draw: roomShot, out: way(swept(pillowToMoon, 0.22, 0.72, { angle: Math.PI / 2 }), 0.35, 1.2) },
  { id: '5.33', draw: moonShot, out: way(cloudToWindow, 0.1, 1.2) },
  { id: '5.36', draw: manShot, out: way(swept(windowToFlame, 0.26, 0.72), 0.4, 1.2) },
  { id: '5.37', draw: yearShot, out: way(swept(markToPath, 0.24, 0.72), 0.4, 1.2) },
  { id: '5.38', draw: pathShot, out: way(swept(lightToSun, 0.24, 0.74, { angle: -Math.PI / 2 }), 0.45, 1.2) },
  { id: '5.42', draw: practiceShot, out: way(armsToColumns, 0.4, 1.3) },
  { id: '5.44', pre: -0.5, draw: reportShot, out: way(sheetToFolder, 0.35, 1.2) },
  { id: '5.46', draw: drawerShot, out: way(folderToCase, 0.35, 1.1) },
  { id: '5.47', draw: caseShot, out: way(swept(ringToHoop, 0.22, 0.68), 0.35, 1.2) },
  { id: '5.48', draw: monthsShot, out: way(swept(hoopToGlass, 0.22, 0.7, { angle: 0 }), 0.35, 1.1) },
  { id: '5.49', pre: -0.2, draw: winterShot, out: way(outOfHouse, 0.35, 1.2) },
  { id: '5.50', draw: worldShot },
]);
