// Station F, second part, 13:09 to 15:27, rows S.01 to S.38: the verdict, four studies, and what comes back first.
import { bk, circlePts, clamp, form, glide, kf, lin, mix, mixHex, morph, q4, resample, s2, type, W } from '../../../../bausatz/index.mjs';
import { between, big, boxPts, bring, clipTo, cord, dive, faded, lampLight, lineOf, on, opened, paged, pop, shot, shotOf, sunk, tag, through, way } from '../lib/f_kit.mjs';
import { BOWL, CANDLE, dishTable, gavelToStand, handCandle, sceptics, verdictTable, wideNight } from '../lib/f_verdict.mjs';
import { startOf, CHOSEN, isFast, weave } from '../lib/f_weave.mjs';
import { frameLine, goldFrame, threeProofs } from '../lib/f_three.mjs';
import { familyTable, HOME_WINDOW, LAMP, lampOver, sameEverywhere, twoSlopes, villages, YARD, yard } from '../lib/f_china.mjs';
import { barker, bird, capsule, capsuleWheel, COUNT, eveningSky, flock, flockPlace, KEEP, paperRoad, shielded, WHEEL } from '../lib/f_fair.mjs';
import { barAt, bigBlanket, LAID, DISCS, firstWindow, hall, iron, ironDisc, theLeg } from '../lib/f_hall.mjs';
import { flameX, SHEET, windowSill } from '../lib/f_sill.mjs';
import { answer, insideMuscle, lane, ROPEWIDE } from '../lib/f_muscle.mjs';
import { BAR, barY, GROUPS, gym, kneeOf } from '../lib/f_gym.mjs';
import { armRope, GLASSRIM, handleOf, KEPT, LAB, LANDED, mirrorWall, morningRoad, notesAtMirror, ringOf, ropesAt, strongArm, twoRopes } from '../lib/f_first.mjs';
import { joins } from '../lib/joins.mjs';
import { perspective, plateOf, roadOutline } from '../lib/road.mjs';
import { rope } from '../lib/rope.mjs';
import { banks, handsInLight, mirrorInHands, shadowAt } from '../lib/f_palms.mjs';
import { fade, flame, hoop } from '../lib/signs.mjs';

const ROAD = roadOutline(perspective({ x: 700, y: 1130, half: 560 }, { x: 1120, y: 470, half: 5 }, [[0.62, 250], [0.3, -520], [0.12, 420]], 60)); // the road of 5.03
const page = (ctx, a, draw) => faded(ctx, a, (c) => paged(c, draw)); // a whole picture with its own strength, in one stroke

// ── S.01 · the gavel, softly ──
const gavelAt = (t, s) => { const word = s.w('verdict'); return { down: 1 - (1 - s2(lin(s.a - 0.15, word + 0.25, t))) ** 1.6, lie: lin(word - 0.25, word + 0.55, t) }; };
const gavelCam = (t, s) => on(900, 760, 1.12 - 0.08 * s2(lin(s.a, s.b + 0.3, t)), 930, 740);
const gavelShot = (ctx, t, s) => shot(ctx, gavelCam(t, s), (c) => verdictTable(c, t, gavelAt(t, s)));
/** The table becomes a round floor, the head of the gavel stands up as the pedestal */
const tableToRound = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0.04, 0.92, u));
  const start = gavelCam(t, s);
  const cam = on(900, 760, mix(start.s, 1, e), mix(930, 900, e), mix(740, 760, e));
  shot(ctx, cam, (c) => verdictTable(c, t, { gavel: false }));
  page(ctx, s2(lin(0.3, 0.8, u)), (c) => sceptics(c, t, { stand: 0 }));
  shot(ctx, cam, (c) => gavelToStand(c, t, e));
  const [x, y, size] = candleAt(t, s);
  if (u > 0.55) faded(ctx, s2(lin(0.55, 0.95, u)), (c) => handCandle(c, t, x, y, size, { arrive: 0 }));
  if (u > 0.88) faded(ctx, s2(lin(0.88, 1, u)), after);
});

// ── the candle on its way through S.02, S.03 and S.04 ──
const take = (s) => s.T.G("can't", 0, s.r('S.02')); // the hand closes round it
const candleAt = (t, s) => {
  const [from, dark, dish] = [take(s), s.r('S.03'), s.r('S.04')];
  const keys = (list) => glide(t, [[from - 1, list[0]], [from + 0.1, list[0]], [from + 0.95, list[1]], [dark + 0.75, list[2]], [dish - 0.5, list[3]], [dish + 0.7, list[4]], [dish + 0.95, list[4]], [dish + 1.9, list[5]]]);
  return [keys([CANDLE[0], 930, 640, 700, 330, -560]), keys([CANDLE[1], 236, 470, 430, 330, 330]), keys([CANDLE[2], 300, 590, 610, 470, 470])];
};
const needleAt = (t, s) => { const w = s.T.G('compass', 0, s.r('S.03')); const k = Math.max(0, t - w + 0.12); return 1.12 * (1 - Math.exp(-2 * k) * Math.cos(5.6 * k)) * (1 - s2(lin(s.r('S.04') - 0.45, s.r('S.04') + 0.5, t))); };
const candleOn = (ctx, t, s) => { const [x, y, size] = candleAt(t, s); handCandle(ctx, t, x, y, size, { needle: needleAt(t, s), arrive: lin(take(s) - 0.65, take(s), t) }); };

// ── S.02 · the proof is missing ──
const nods = (t, s) => (i) => { const [right, yet] = [s.T.G('right', 0, s.r('S.02')), s.T.G('yet', 0, s.r('S.02'))]; const one = (w) => { const k = t - w - 0.05 * (i % 4); return k > 0 && k < 0.9 ? Math.sin((Math.PI * k) / 0.45) ** 2 * (k < 0.45 ? 1 : 0.6) : 0; }; return Math.max(0.7 * one(right - 0.1), one(yet - 0.28)); };
const ringShot = (ctx, t, s) => {
  shot(ctx, on(1010, 700, 1 + 0.05 * lin(s.a + 0.8, s.b + 0.5, t), 1010, 700), (c) => sceptics(c, t, { nod: nods(t, s) }));
  candleOn(ctx, t, s);
};
/** The hand carries it out of the ring, the ring stays behind and sinks */
const intoNight = between((ctx, u, before, after, t, s) => {
  const e = q4(u);
  shot(ctx, on(1010, 700, mix(1 + 0.05 * lin(s.a + 0.8, s.b + 0.5, t), 0.72, e), 1010 + 420 * e, 700 + 60 * e), (c) => sceptics(c, t, { nod: nods(t, s) }));
  page(ctx, s2(lin(0.12, 0.62, u)), (c) => wideNight(c, t, nightAt(t, shotOf(s, 'S.03', 'S.04'))));
  candleOn(ctx, t, s);
});

// ── S.03 · a compass ──
const nightAt = (t, s) => {
  const [machines, where] = [s.w('machines'), s.w('where')];
  const go = s2(lin(machines - 0.15, where + 0.55, t));
  return { pan: 560 * s2(lin(s.a, s.b + 0.4, t)), open: s2(lin(where - 0.35, where + 0.6, t)), ring: s2(lin(machines - 0.15, machines + 0.25, t)), at: [mix(-420, 1370, go), mix(760, 640, go) - 130 * Math.sin(Math.PI * go), mix(250, 420, go), mix(0.42, 0.24, go)] };
};
const nightShot = (ctx, t, s) => { wideNight(ctx, t, nightAt(t, s)); candleOn(ctx, t, s); };
/** The hoop lies down and is the rim of the dish */
const RIM = [BOWL.x, BOWL.y - 68, 0.486 * BOWL.w, BOWL.tilt];
const hoopToDish = between((ctx, u, before, after, t, s) => {
  const night = nightAt(t, s);
  wideNight(ctx, t, { ...night, ring: 0 });
  page(ctx, s2(lin(0.25, 0.7, u)), (c) => dishTable(c, t, dishAt(t, shotOf(s, 'S.04', 'S.05'))));
  const e = q4(lin(0, 0.72, u));
  const [x, y, r, tilt] = night.at.map((v, i) => mix(v, RIM[i], e));
  hoop(ctx, x, y, r, { tilt, t, lit: 1 - s2(lin(0.74, 1, u)), thick: 0.013 });
  candleOn(ctx, t, s);
});

// ── S.04 · the dish ──
const dishAt = (t, s) => ({ young: s2(lin(s.a + 0.2, s.a + 0.8, t)), slosh: 0.5 * Math.sin(5 * (t - s.a)) * Math.exp(-1.4 * Math.max(0, t - s.a + 0.3)) });
const dishShot = (ctx, t, s) => {
  const z = 1 + 0.16 * s2(lin(s.w("didn't"), s.b + 0.3, t));
  shot(ctx, on(BOWL.x, BOWL.y - 40, z, mix(BOWL.x, 1000, (z - 1) / 0.16), mix(BOWL.y - 40, 580, (z - 1) / 0.16)), (c) => dishTable(c, t, dishAt(t, s)));
  candleOn(ctx, t, s);
};
/** Down through the rim, among the cells */
const intoDish = (ctx, u, before, after) => dive(ctx, u, before, after, { shape: circlePts(0, 0, 1).map(([x, y]) => [1000 + x * 545, 560 + y * 228]), a: [1000, 560, 1110], b: [960, 540, W], show: [0.04, 0.42], open: [0.5, 1] });

// ── S.05 · weavers ──
const weaveAt = (t, s) => {
  const [collagen, some] = [s.w('collagen'), s.w('some of')];
  const calm = (t - s.a + 0.7) * 0.052;
  const quick = 0.5 * s2(lin(some - 0.1, some + 0.9, t)) * Math.max(0, t - some) * 0.36;
  return { go: (i) => startOf(i) + calm + (isFast(i) ? quick : 0), spun: 0.12 + 0.92 * lin(collagen - 0.2, some + 0.4, t), hurry: s2(lin(some, some + 0.5, t)) };
};
const weaveCam = (t, s) => on(960, 540, 1.1 - 0.1 * s2(lin(s.a, s.b, t)), 960, 540);
const weaveShot = (ctx, t, s) => {
  shot(ctx, weaveCam(t, s), (c) => weave(c, t, weaveAt(t, s)));
  tag(ctx, 'eLIFE · 2022', 74, 96, Math.min(pop(s.w('collagen') + 0.2, 0.4, t), 1 - pop(s.b - 0.95, 0.3, t)));
};
/** Three of the fibres straighten and bend into three frames */
const fibresToFrames = between((ctx, u, before, after, t, s) => {
  shot(ctx, weaveCam(t, s), (c) => weave(c, t, { ...weaveAt(t, s) }));
  const e = q4(lin(0.05, 0.9, u));
  const proofs = { ...proofsAt(t, shotOf(s, 'S.06', 'S.07')), framed: false };
  threeProofs(ctx, t, { ...proofs, wall: s2(lin(0.14, 0.5, u)), off: () => -2000 }); // the bare wall comes over the tissue …
  const loops = CHOSEN.map((line, i) => {
    const there = [...line.map((p) => through(weaveCam(t, s), p)), ...line.map((p) => through(weaveCam(t, s), p)).toReversed()]; // down and up again: a loop that opens into a frame
    const loop = Array.from({ length: 160 }, (_, k) => { const at = (((k + 0) / 160) * (there.length - 1)); const n = Math.floor(at); return there[n].map((v, axis) => mix(v, there[n + 1][axis], at - n)); });
    return morph(loop, frameLine(i), e);
  });
  loops.forEach((line, i) => { // … and every loop has its own picture inside, nowhere else
    const middle = (points) => points.reduce((sum, p) => sum + p[0], 0) / points.length;
    ctx.save();
    ctx.beginPath();
    line.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.clip();
    ctx.translate(middle(line) - middle(frameLine(i)), 0);
    threeProofs(ctx, t, { ...proofs, wall: 1, off: (k) => (k === i ? 0 : -2000) });
    ctx.restore();
  });
  for (const line of loops) goldFrame(ctx, line, s2(lin(0, 0.14, u)));
});

// ── S.06 · the proof that counts ──
const proofsAt = (t, s) => {
  const [road, winter, lift] = [s.w('road'), s.w('winter'), s.w('suitcase')];
  const words = [road, winter, lift];
  return { lit: (i) => s2(lin(words[i] - 0.25, words[i] + 0.25, t)), knock: Math.max(0, t - winter), up: lin(s.w('lift') - 0.75, s.w('lift') + 0.35, t) };
};
const proofsShot = (ctx, t, s) => { const z = 1 + 0.03 * lin(s.a + 0.5, s.b, t); shot(ctx, on(960, 500, z, 960, 500), (c) => threeProofs(c, t, proofsAt(t, s))); };
/** The three pictures go up one after the other, below them your hands come up */
const framesToHands = between((ctx, u, before, after, t, s) => {
  const next = shotOf(s, 'S.07', 'S.08');
  handsInLight(ctx, t, { near: nearAt(t, next), rise: 1 - q4(lin(0, 0.94, u)) });
  shot(ctx, on(960, 500, 1 + 0.03 * lin(s.a + 0.5, s.b, t), 960, 500), (c) => threeProofs(c, t, { ...proofsAt(t, s), off: (i) => -1060 * q4(lin(0.02 + 0.08 * i, 0.72 + 0.08 * i, u)), wall: 1 - s2(lin(0, 0.3, u)) }));
});

// ── S.07 · what is in your hands ──
const nearAt = (t, s) => 1 - s2(lin(s.w('bigger') - 0.75, s.w('bigger') + 1.15, t));
const handsShot = (ctx, t, s) => handsInLight(ctx, t, { near: nearAt(t, s) });

// ── S.08 · the same bowl, after the cut ──
const pulse = (t) => { const k = (t * 1.15) % 1; return k < 0.18 ? s2(k / 0.18) : (1 - s2((k - 0.18) / 0.6)) * (k < 0.78 ? 1 : 0); };
const mirrorAt = (t, s) => ({ fog: s2(lin(s.w('know'), s.w('mirror') + 0.4, t)), river: s2(lin(s.w('feel') - 0.5, s.w('your blood') + 0.35, t)), beat: pulse(t), shade: 0.55 + 0.45 * s2(lin(s.w('number'), s.w('your blood'), t)), away: s2(lin(s.w('number') - 0.2, s.w('feel') + 0.75, t)) });
const mirrorShot = (ctx, t, s) => { mirrorInHands(ctx, t, mirrorAt(t, s)); big(ctx, 'blood pressure', 96, 214, 128, pop(s.w('your blood') + 0.05, 0.35, t), { align: 'left', color: '#ffe3a8' }); };

/** The river rises over its banks: between them lies the land with its terraces */
const banksToTerraces = between((ctx, u, before, after, t, s) => {
  sunk(before, 0.45 * s2(lin(0.05, 0.45, u)), '#1c1748')(ctx);
  const e = q4(lin(0.04, 0.9, u));
  const [dx, dy] = shadowAt(1);
  const [left, right] = banks(34 * pulse(t)).map((bank) => bank.map(([x, y]) => [x + dx, y + dy]));
  const water = resample([...left, ...right.toReversed(), left[0]], 160);
  const land = resample(Array.from({ length: 81 }, (_, i) => { const a = (i / 80) * 2 * Math.PI; return [960 - 1500 * Math.sin(a), 560 - 900 * Math.cos(a)]; }), 160); // round, so that on the way it stays a flood and never a gable
  const shore = morph(water, land, e); // it bursts its banks, and what lies between them is the land
  page(ctx, s2(lin(0.02, 0.36, u)), (c) => { c.save(); clipTo(c, shore); after(c); c.restore(); });
  lineOf(ctx, [...shore, shore[0]], [[mix(24, 60, e), '#4a2450', 0.8 * s2(lin(0, 0.1, u))], [mix(9, 26, e), '#ffe0a0', s2(lin(0, 0.1, u))]]);
});

// ── S.09, S.10 · hundreds of villages, and one yard ──
const landState = (ctx, t, s) => {
  const half = s.r('S.10');
  shot(ctx, on(960, 560, 1.06 - 0.06 * lin(s.a, half, t), 960 + 26 - 52 * lin(s.a, half + 1.4, t), 560), (c) => villages(c, t, { chosen: lin(half - 0.05, half + 0.85, t) }));
};
const villageShot = (ctx, t, s) => {
  const [half, workers, treatment, supervised] = [s.r('S.10'), s.w('trained'), s.w('adjusted'), s.w('supervised')];
  const u = lin(workers - 0.45, workers + 0.75, t);
  const words = Math.min(pop(s.w('hundreds'), 0.45, t), 1 - pop(half - 0.1, 0.35, t));
  const outer = (c) => { landState(c, t, s); if (words > 0) { big(c, '326 villages', 96, 186, 138, words, { align: 'left', color: '#fff3d0' }); type(c, 'RURAL CHINA', 102, 238, { size: 30, font: 'sans', weight: 700, sp: 7, color: '#fff3d0', a: words }); } };
  const inner = (c) => shot(c, on(1100, 600, 1 + 0.07 * lin(workers + 0.6, s.b + 0.3, t), 1100, 600), (q) => yard(q, t, { wrap: s2(lin(workers + 0.6, treatment + 0.4, t)), pump: s2(lin(treatment + 0.4, supervised + 0.1, t)), read: lin(supervised - 0.35, supervised + 0.65, t) }));
  const [x, y, size] = YARD;
  dive(ctx, u, outer, inner, { shape: boxPts(x - size * 1.1, y - size * 1.0, size * 2.2, size * 1.24), a: [x, y - size * 0.38, size * 2.2], show: [0.02, 0.34], open: [0.5, 1] });
};
/** The villages part to the left and to the right and are two slopes */
const yardToSlopes = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0, 0.9, u));
  slopesShot(ctx, t, shotOf(s, 'S.11', 'S.12'));
  for (const side of [-1, 1]) { // the yard opens like two halves of a gate
    ctx.save();
    ctx.translate(side * 1010 * e, 0);
    ctx.beginPath();
    ctx.rect(side < 0 ? -10 : 960, -10, 970, 1100);
    ctx.clip();
    before(ctx);
    ctx.restore();
  }
});

// ── S.11 · seven years on ──
const slopesShot = (ctx, t, s) => {
  const [on1, patients, about, other] = [s.w('seven years'), s.w('patients'), s.w('about'), s.w('the other')];
  shot(ctx, on(960, 860, 1 + 0.035 * lin(s.a, s.b, t), 960, 860), (c) => twoSlopes(c, t, { come: lin(s.a - 0.3, s.a + 0.5, t), years: lin(on1 + 0.5, about + 1.5, t), names: pop(patients - 0.1, 0.4, t), seven: Math.min(pop(on1, 0.35, t), 1 - pop(about - 0.4, 0.3, t)), claim: pop(about - 0.02, 0.5, t) }));
  tag(ctx, 'ESC CONGRESS · 2026', 74, 96, pop(about + 0.6, 0.4, t));
};
/** One lantern comes close and hangs as the lamp over the table */
const lanternToLamp = (ctx, u, before, after) => bring(ctx, u, before, after, { from: [812, 640, 12], to: [LAMP[0], LAMP[1], 96], keep: 0.72, colour: '#0f1c40', draw: (c, x, y, size) => lampOver(c, x, y, size / 96, false) });

// ── S.12, S.13 · known faces, and the same table again ──
const tableShot = (ctx, t, s) => {
  const [knew, faces, any, copy] = [s.w('knew'), s.w('faces'), s.r('S.13'), s.w('copy')];
  const inner = (c) => shot(c, on(960, 540, 1 + 0.05 * lin(s.a + 0.6, any, t), 960, 540), (q) => familyTable(q, t, { give: lin(knew - 0.55, faces + 0.55, t), nod: Math.sin(Math.PI * lin(faces + 0.35, any + 0.1, t)) ** 2 }));
  const u = lin(any - 0.05, any + 1.15, t);
  if (u <= 0) return inner(ctx);
  const [x, y, w, h] = HOME_WINDOW;
  const outer = (c) => shot(c, on(960, 560, 1.1 - 0.1 * lin(any + 0.6, s.b + 0.5, t), 960, 560), (q) => sameEverywhere(q, t, { on: lin(any + 0.35, copy + 0.75, t) }));
  if (u >= 1) return outer(ctx);
  return dive(ctx, 1 - u, outer, inner, { shape: boxPts(x - w * 0.55, y - 5 - h * 0.55, w * 1.1, h * 1.1), a: [x, y - 5, w * 1.1], show: [0, 0.2], open: [0.55, 1] });
};

/** The lamp of the last window is the flame */
const lampToFlame = (ctx, u, before, after) => {
  const [x, y, w] = HOME_WINDOW;
  bring(ctx, u, before, after, { from: [x, y - 0.17 * w, 0.05 * w], to: [KEEP[0], KEEP[1] - 130, 130], keep: 0.45, land: [0.12, 0.7], colour: '#101a40', draw: (c, px, py, size, at1) => { lampLight(c, px, py, size * 4.4, 0.9); if (at1 < 0.5) lampOver(c, px, py, size / 96, false); else flame(c, px, py + size, size * 2.45, { t: 0, glow: 0 }); } });
};

// ── S.14 · what you have ──
const windShot = (ctx, t, s) => {
  const [but, protects] = [s.a, s.w('protects')];
  const gust = Math.sin(t * 3.1) * 0.6 + Math.sin(t * 7.3) * 0.4;
  shot(ctx, on(930, 480, 1.09 - 0.09 * s2(lin(but, s.b, t)), 930, 480), (c) => shielded(c, t, { gust: gust * (1 - 0.72 * s2(lin(protects - 0.1, protects + 0.4, t))), line: q4(lin(protects - 0.25, protects + 0.3, t)), close: s2(lin(but - 0.2, but + 0.7, t)) }));
};
/** The glow of the flame is the wheel */
const glowToWheel = between((ctx, u, before, after, t, s) => {
  const next = shotOf(s, 'S.15', 'S.16');
  const e = q4(lin(0, 0.94, u));
  const cam = barkerCam(t, next);
  const [x, y] = through(cam, WHEEL);
  sunk(before, 0.5 * s2(lin(0, 0.4, u)), '#1c1748')(ctx);
  opened(ctx, (c) => barkerScene(c, t, next, false), { x: mix(KEEP[0], x, e), y: 0, r: 2300 * lin(0.1, 0.84, u) ** 1.9, way: 'tall' }); // the fair opens to both sides of it like a curtain
  faded(ctx, s2(lin(0, 0.24, u)), (c) => capsuleWheel(c, t, mix(KEEP[0], x, e), mix(KEEP[1] - 130, y, e), Math.exp(mix(Math.log(130), Math.log(WHEEL[2] * cam.s), e)), turnAt(t, next) - 4 * (1 - e)));
  if (u > 0.86) faded(ctx, s2(lin(0.86, 1, u)), after);
});

// ── S.15 · the barker ──
const turnAt = (t, s) => 6 + 0.25 * (t - s.a) + 7 * (1 - Math.exp(-0.9 * Math.max(0, t - s.w('promise') + 0.1)));
const barkerCam = (t, s) => on(1100, 560, 1 + 0.05 * lin(s.a + 0.7, s.b + 0.4, t), 1100, 560);
const barkerScene = (ctx, t, s, wheel = true) => {
  const [promise, younger] = [s.w('promise'), s.w('younger')];
  const pull = s2(lin(promise - 0.35, promise + 0.05, t));
  shot(ctx, barkerCam(t, s), (c) => barker(c, t, { turn: turnAt(t, s), pull, banner: bk(lin(younger - 0.5, younger + 0.1, t)), wheel }));
};
const barkerShot = (ctx, t, s) => barkerScene(ctx, t, s);
/** The capsules roll out of the wheel onto the paper, each one becomes a line of a sheet */
const capsulesToPaper = between((ctx, u, before, after, t) => {
  before(ctx);
  const e = q4(lin(0.06, 0.8, u));
  const leaf = morph(circlePts(WHEEL[0], WHEEL[1], WHEEL[2]), boxPts(-140, -140, 2200, 1360), e);
  page(ctx, s2(lin(0, 0.16, u)), (q) => {
    q.save();
    clipTo(q, leaf);
    after(q);
    faded(q, 1 - s2(lin(0.3, 0.72, u)), (c) => { c.fillStyle = '#f3e4cc'; c.fillRect(-200, -200, 2400, 1500); });
    q.restore(); // the page is used again, its clip must not stay
  });
  for (let i = 0; i < 14; i++) { // they roll down over the sheet and out below
    const a = (i / 14) * 6.283 + 0.4;
    const go = lin(0.05 + 0.02 * i, 0.62 + 0.024 * i, u);
    const [x, y] = [WHEEL[0] + Math.cos(a) * 286 * (1 + 1.5 * e), WHEEL[1] + Math.sin(a) * 286 * (1 + 0.5 * e) + 1250 * go ** 2.2];
    if (y < 1200) { ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.14, u)); ctx.translate(x, y); ctx.rotate(a + 9 * go); ctx.drawImage(capsule(i), -64, -32, 128, 64); ctx.restore(); }
  }
});

// ── S.16 · dozens of studies ──
const paperShot = (ctx, t, s) => {
  const [dozens, clocks] = [s.w('dozens'), s.w('big aging')];
  shot(ctx, on(1000, 480, 1.0 + 0.09 * lin(s.a, s.b + 0.4, t), 1000, 480), (c) => paperRoad(c, t, { go: 2.7 * (t - s.a) }));
  const [one, two] = [pop(dozens, 0.45, t), pop(clocks, 0.45, t)];
  big(ctx, '51', 790, 222, 200, one, { color: '#fff3d0' });
  if (one > 0) type(ctx, 'STUDIES', 790, 278, { size: 38, font: 'sans', weight: 600, sp: 9, align: 'center', color: '#fff3d0', a: one });
  big(ctx, '16', 1222, 222, 200, two, { color: '#fff3d0' });
  if (two > 0) type(ctx, 'CLOCKS', 1222, 278, { size: 38, font: 'sans', weight: 600, sp: 9, align: 'center', color: '#fff3d0', a: two });
  tag(ctx, 'NATURE MEDICINE · 2026', 960, 868, pop(dozens + 0.5, 0.4, t), { align: 'center' });
};
/** The sheets rise from the road and are birds */
const sheetsToBirds = between((ctx, u, before, after, t, s) => {
  const next = shotOf(s, 'S.17', 'S.18');
  shot(ctx, on(1000, 480, 1.0 + 0.09 * lin(s.a, s.b + 0.4, t), 1000, 480), (c) => paperRoad(c, t, { go: 2.7 * (t - s.a), sheets: false }));
  if (u < 0.34) page(ctx, 1 - s2(lin(0.06, 0.34, u)), before);
  page(ctx, s2(lin(0.2, 0.62, u)), eveningSky);
  const n = 17;
  for (let i = 0; i < COUNT; i++) {
    const own = lin(0.02 + 0.3 * ((i * 0.618) % 1), 0.6 + 0.4 * ((i * 0.618) % 1), u);
    if (own <= 0) continue;
    const [bx, by, size, r] = flockPlace(i, t, next.a);
    const v = (i % n) / n;
    const start = [980 + (r - 0.5) * 900 * (0.25 + v), 560 + 420 * v ** 1.5];
    const e = s2(own);
    bird(ctx, mix(start[0], bx, e), mix(start[1], by, e) - 120 * Math.sin(Math.PI * e), mix(60 * (0.3 + v), size * 1.2, e), Math.sin(t * 9 + r * 20) * s2(clamp(own * 3)), { rot: -0.16 * e, plain: mixHex('#f0dcc4', r > 0.5 ? '#3a2c6c' : '#54397a', Math.round(s2(lin(0.35, 1, own)) * 12) / 12) });
  }
});

// ── S.17 · one bird, and the flock ──
const flockCam = (t, s) => { const back = s2(lin(s.w('whole') - 0.6, s.w('whole') + 0.5, t)); return on(1000, 420, 1 + 0.1 * back, 1000, 420 + 20 * back); };
const flockShot = (ctx, t, s) => {
  const [wrong, whole] = [s.w('wrong'), s.w('whole')];
  shot(ctx, flockCam(t, s), (c) => { eveningSky(c); flock(c, t, { single: lin(Math.max(wrong - 0.75, s.a + 0.8), whole + 0.6, t), whole: 1, from: s.a }); });
};

/** We go back into the room: the sky is what the window shows, and the flock comes down on the sill */
const flockToSill = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0, 0.8, u));
  const next = shotOf(s, 'S.18', 'S.21');
  const z = mix(1.9, 1, e);
  shot(ctx, on(960, 380, z, 960, 380), (c) => windowSill(c, t, { ...sillAt(t, next), come: () => 0, flames: 0 }));
  const start = flockCam(t, s);
  if (u < 0.3) page(ctx, 1 - s2(lin(0.08, 0.3, u)), (c) => shot(c, start, eveningSky));
  for (let i = 0; i < COUNT; i += 1) {
    const [px, py, size, r] = flockPlace(i, t, s.a);
    const [x, y] = through(start, [px, py]);
    const k = i % 25;
    const own = s2(lin(0.12 + 0.2 * r, 0.62 + 0.2 * r, u));
    const [tx, ty] = k < 9 ? [214 + k * 86, 716] : [flameX(k - 9), 470];
    if (own >= 1) continue;
    bird(ctx, mix(x, tx, own), mix(y, ty, own) - 60 * Math.sin(Math.PI * own), mix(size * 1.2 * start.s, 26, own), Math.sin(t * 9 + r * 20) * (1 - 0.6 * own), { rot: -0.16 * (1 - own), plain: r > 0.5 ? '#3a2c6c' : '#54397a' });
  }
  const there = s2(lin(0.62, 0.92, u));
  if (there > 0) faded(ctx, there, after);
});

// ── S.18, S.19, S.20 · bottles, a bowl and shoes, and what it is drawn on ──
const sillAt = (t, s) => {
  const g = (row, phrase) => s.T.G(phrase, 0, s.r(row) - 0.3);
  const [food, together, exercise, moving, younger, reading, end] = [g('S.19', 'healthy food'), g('S.19', 'together'), g('S.19', 'exercise'), g('S.19', 'kept'), g('S.19', 'younger'), g('S.20', 'reading'), s.r('S.21')];
  const over = lin(s.r('S.20') - 0.05, reading + 0.25, t);
  const hx = mix(-420, 2300, over ** 0.9);
  return { shake: 1 - 0.55 * s2(lin(food, food + 0.6, t)), food: lin(food - 0.3, food + 0.35, t), shoes: lin(exercise - 0.45, exercise + 0.2, t), rise: lin(moving - 0.2, younger + 0.1, t), word: pop(younger - 0.1, 0.4, t), paper: s2(lin(s.r('S.20') - 0.1, s.r('S.20') + 0.9, t)), wipe: over > 0 ? hx : -1e4, hold: over > 0 && over < 1 ? [hx, 470 + 50 * Math.sin(over * 5)] : null, end };
};
const sillCam = (t, s) => { const [f, y] = [s.r('S.19'), s.r('S.20')]; const right = s2(lin(f - 0.2, f + 0.8, t)) * (1 - s2(lin(y - 0.2, y + 0.7, t))); const left = 1 - s2(lin(f - 0.2, f + 0.8, t)); return on(960 - 330 * left + 330 * right, 470, 1 + 0.2 * (left + right) , 960 - 230 * left + 230 * right, 470); };
const sillShot = (ctx, t, s) => shot(ctx, sillCam(t, s), (c) => windowSill(c, t, sillAt(t, s)));
/** The sheet is one of the high windows of the hall */
const sheetToHall = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0.04, 0.88, u));
  if (u < 0.2) before(ctx);
  else shot(ctx, sillCam(t, s), (c) => windowSill(c, t, { ...sillAt(t, s), flames: 0, word: 0 })); // the sheet itself is on its way
  const cornered = (four) => four.flatMap(([ax, ay], i) => Array.from({ length: 40 }, (_, k) => [mix(ax, four[(i + 1) % 4][0], k / 40), mix(ay, four[(i + 1) % 4][1], k / 40)])); // corner goes to corner
  const to = cornered(firstWindow());
  const { x, y, w, h } = SHEET;
  const from = cornered([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  const pane = morph(from, to, e);
  const [px, py] = [mix(x + w / 2, (to[0][0] + to[80][0]) / 2, e), mix(y + h / 2, (to[0][1] + to[80][1]) / 2, e)];
  sunk(() => undefined, 0.5 * s2(lin(0, 0.4, u)), '#1c1748')(ctx); // the room lies in half light, and round the bright sheet the hall comes up
  opened(ctx, after, { x: px, y: py, r: 4200 * lin(0.12, 0.92, u) ** 2 });
  faded(ctx, s2(lin(0, 0.2, u)) * (1 - s2(lin(0.84, 1, u))), (c) => { c.fillStyle = '#ffeab4'; c.beginPath(); pane.forEach((p) => c.lineTo(...p)); c.fill(); });
});

// ── S.21, S.22, S.23 · the hall ──
const hallAt = (t, s) => { const people = s.r('S.22'); return { view: 'door', candles: s2(lin(people - 0.1, people + 0.6, t)) }; };
const hallShot = (ctx, t, s, bare = false) => {
  const [home, people, ninety, most, blanket] = [s.w('nursing'), s.r('S.22'), s.w('ninety'), s.r('S.23'), s.w('blanket')];
  const near = s2(lin(people - 0.5, people + 1.3, t));
  shot(ctx, on(mix(1230, 420, near), mix(430, 620, near), 1 + 0.04 * lin(s.a, people, t) + 0.42 * near, mix(1230, 760, near), mix(430, 590, near)), (c) => hall(c, t, hallAt(t, s)));
  tag(ctx, 'NURSING HOME · 1990', 1130, 868, Math.min(pop(home - 0.05, 0.4, t), 1 - pop(people - 0.2, 0.3, t)), { size: 40, align: 'center' });
  tag(ctx, 'AROUND 90', 1470, 868, Math.min(pop(ninety - 0.35, 0.4, t), 1 - pop(most + 0.35, 0.3, t)), { size: 54, align: 'center' });
  const fall = s2(lin(blanket - 0.85, blanket + 0.35, t));
  if (!bare) bigBlanket(ctx, t, { low: mix(-240, LAID, fall), dark: s2(lin(0.4, 1, fall)) });
};
/** The blanket is pulled away, its folds are the rims of iron discs */
const blanketAway = between((ctx, u, before, after, t, s) => {
  if (u < 0.24) hallShot(ctx, t, s, true); // first it sinks the last bit, then it is drawn away
  else after(ctx);
  bigBlanket(ctx, t, { low: mix(LAID, 1400, s2(lin(0, 0.24, u))), off: s2(lin(0.2, 1, u)) ** 1.15, dark: 1 - s2(lin(0.2, 0.7, u)) });
});

// ── S.24 · iron ──
const ironScene = (ctx, t, s, show = () => 1) => {
  const [weights, eight, weeks] = [s.w('weights'), s.w('eight'), s.w('weeks')];
  shot(ctx, on(900, 620, 1.1 - 0.1 * s2(lin(s.a, eight, t)), 900, 620), (c) => iron(c, t, { show, glint: lin(weights - 0.3, weights + 1.2, t), marks: 8 * lin(eight - 0.15, weeks + 0.2, t) }));
};
/** The big disc hangs on the pulley */
const discToPulley = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0.02, 0.92, u));
  const down = 1130 * q4(lin(0, 0.86, u)); // the disc is hauled up, one storey higher the leg is waiting
  ctx.save();
  ctx.translate(0, down);
  ironScene(ctx, t, s, (i) => (i ? 1 : 0));
  ctx.translate(0, -1130);
  ctx.beginPath();
  ctx.rect(-10, -140, 1940, 1220);
  ctx.clip();
  theLeg(ctx, t, { up: 0, second: 0, third: 0, first: 0 });
  ctx.restore();
  form(ctx, (c) => c.rect(-10, down - 52, 1940, 56), '#2a1c50', fade(700, down - 60, 700, down + 10, '#f0b088', 0.7)); // the ceiling between the two rooms
  const [x, y, r] = DISCS[0];
  ironDisc(ctx, mix(x, 1262, e), mix(y, barAt(0) + 118, e), Math.exp(mix(Math.log(r), Math.log(92), e)));
  if (u > 0.9) faded(ctx, s2(lin(0.9, 1, u)), after);
});

// ── S.25, S.26 · stronger, and how few they were ──
const legShot = (ctx, t, s) => {
  const [end, more, twice, strong, tiny, ten, none] = [s.a, s.w('more than'), s.w('twice'), s.w('strong'), s.r('S.26'), s.w('ten people'), s.w('no comparison')];
  const pushes = [[end + 0.75, 0.42], [more - 0.1, 0.78], [strong - 0.15, 1]]; // three times, every time further
  const up = pushes.reduce((sum, [from, far], i) => { const down = i < 2 ? s2(lin(from + 0.62, from + 1.0, t)) : 0; return Math.max(sum, far * s2(lin(from, from + 0.55, t)) * (1 - 0.72 * down)); }, 0);
  const inner = (c) => { shot(c, on(1000, 540, 1 + 0.035 * lin(s.a + 0.7, tiny, t), 1000, 540), (q) => theLeg(q, t, { up, second: lin(more + 0.1, twice + 0.2, t), third: lin(twice + 0.15, strong + 0.25, t) })); tag(c, 'JAMA · 1990', 74, 96, Math.min(pop(end + 0.7, 0.4, t), 1 - pop(tiny - 0.2, 0.3, t))); };
  const u = lin(tiny - 0.3, tiny + 0.85, t);
  if (u <= 0) return inner(ctx);
  const outer = (c) => { shot(c, on(960, 420, 1.13 - 0.13 * s2(lin(tiny, s.b, t)), 960, 420), (q) => hall(q, t, { view: 'far', empty: 1, candles: 0 })); };
  if (u >= 1) outer(ctx);
  else dive(ctx, 1 - u, outer, inner, { shape: boxPts(596, 520, 150, 84), a: [671, 562, 150], show: [0, 0.3], open: [0.5, 1] });
  big(ctx, '10', 960, 770, 190, pop(ten - 0.05, 0.4, t), { color: '#fff3d0' });
  big(ctx, '0', 1500, 770, 190, pop(none + 0.05, 0.4, t), { color: '#fff3d0' });
  for (const [text, x, a] of [['PEOPLE', 960, pop(ten - 0.05, 0.4, t)], ['TO COMPARE', 1500, pop(none + 0.05, 0.4, t)]]) if (a > 0) type(ctx, text, x, 828, { size: 34, font: 'sans', weight: 600, sp: 7, align: 'center', color: '#fbe6cc', a });
  return undefined;
};

/** The leg opens: we go in between its fibres */
const legToMuscle = (ctx, u, before, after) => dive(ctx, u, before, after, { shape: circlePts(0, 0, 1).map(([x, y]) => [708 + 30 * x, 573 + 11 * y]), a: [708, 573, 80], b: [960, 540, 2300], show: [0.05, 0.45], open: [0.5, 1] });

// ── S.27, S.28 · the muscle answers ──
const muscleAt = (t, s) => {
  const [ninety, still, last] = [s.w('ninety'), s.w('still'), s.r('S.28')];
  const call = lin(ninety + 0.05, still + 0.25, t); // the shake comes from the far end
  return { gold: answer(t, still - 0.35, last + 0.05), taut: s2(lin(still - 0.2, last - 0.1, t)), wave: call > 0 && call < 1 ? mix(2500, -500, call) : null, light: s2(lin(ninety - 0.25, still, t)), pan: 2060 * q4(lin(last - 0.35, s.b + 0.15, t)) };
};
const muscleCam = (t, s) => on(1100, 600, 1.1 - 0.1 * s2(lin(s.a, s.r('S.28') - 0.4, t)), 1100, 600);
const muscleShot = (ctx, t, s) => shot(ctx, muscleCam(t, s), (c) => insideMuscle(c, t, muscleAt(t, s)));
/** The rope becomes the bar in many hands */
const ropeToBar = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0.05, 0.92, u));
  const at = muscleAt(t, s);
  if (u < 0.12) before(ctx);
  else shot(ctx, muscleCam(t, s), (c) => insideMuscle(c, t, { ...at, bare: true }));
  const y = barY(0);
  sunk(() => undefined, 0.45 * s2(lin(0, 0.4, u)), '#4a2c66')(ctx);
  opened(ctx, (c) => gym(c, t, { ...gymAt(t, shotOf(s, 'S.29', 'S.32')), held: s2(lin(0.88, 1, u)) }), { x: 960, y: mix(500, y, e), r: 1500 * lin(0.08, 0.8, u) ** 1.7, way: 'flat' }); // the hall opens above and below the rope, nobody in it is ever half there
  const from = lane(t, { taut: at.taut }).map(([x, py]) => [x - at.pan, py]);
  const n = from.length - 1;
  const line = from.map(([x, py], i) => [mix(x, mix(BAR[0], BAR[1], i / n), e), mix(py, y, e)]);
  faded(ctx, s2(lin(0, 0.12, u)) * (1 - s2(lin(0.88, 1, u))), (c) => paged(c, (q) => rope(q, line, mix(ROPEWIDE, 22, e ** 0.7), { strands: 16, turns: 7.5, gold: 1, taut: at.taut, count: 210, t })));
});

// ── S.29, S.30, S.31 · one year, four years later ──
const gymAt = (t, s) => {
  const [lifted, heavy, single, four, strength, slipped] = [s.w('lifted'), s.w('heavy'), s.w('single'), s.r('S.30'), s.w('strength in'), s.w('slipped')];
  const bend = kf(t, [[lifted - 0.75, 0], [lifted - 0.1, 1, s2], [lifted + 0.1, 1], [heavy + 0.45, 0, s2], [single + 0.1, 0], [single + 0.65, 1, s2], [single + 1.4, 0, s2]]);
  return { bend, rest: lin(four - 0.25, four + 1.5, t), year: 0.98 * s2(lin(heavy, four - 0.1, t)) + 3.02 * lin(four - 0.05, four + 1.95, t), line: lin(strength - 0.5, strength + 0.5, t), slip: s2(lin(slipped - 0.35, slipped + 0.35, t)) };
};
/** Three views of one hall: all of them, then down to their knees where the line has stayed, then along it to the next group where it sinks */
const gymCam = (t, s) => {
  const [lifted, four, strength, others, slipped] = [s.w('lifted'), s.r('S.30'), s.w('strength in'), s.r('S.31'), s.w('slipped')];
  const near = s2(lin(lifted - 0.7, lifted + 0.5, t)) * (1 - s2(lin(four - 0.4, four + 0.5, t)));
  const legs = s2(lin(strength - 0.9, strength + 0.45, t));
  const side = s2(lin(others - 0.3, slipped - 0.05, t));
  const [x, y] = [mix(960, 1396, side), mix(mix(640, 800, legs), 712, side)];
  return on(x, y, 1 + 0.16 * near + 0.5 * legs, 960, mix(mix(640 + 20 * near, 590, legs), 560, side));
};
const gymShot = (ctx, t, s) => {
  const [around, lifted, four, started, others] = [s.w('retirement'), s.w('lifted'), s.r('S.30'), s.w('started'), s.r('S.31')];
  shot(ctx, gymCam(t, s), (c) => gym(c, t, gymAt(t, s)));
  tag(ctx, 'AROUND RETIREMENT AGE', 1866, 96, Math.min(pop(around - 0.1, 0.4, t), 1 - pop(lifted - 0.5, 0.3, t)), { size: 38, align: 'right' });
  const years = Math.min(pop(four - 0.05, 0.4, t), 1 - pop(s.w('strength in') - 0.75, 0.35, t)); // gone before the camera moves the people under it
  big(ctx, '4', 266, 270, 250, years, { color: '#fff3d0' });
  if (years > 0) type(ctx, 'YEARS LATER', 266, 330, { size: 34, font: 'sans', weight: 600, sp: 6, align: 'center', color: '#fff3d0', a: years });
  tag(ctx, 'LISA STUDY · BMJ OPEN SEM 2024', 1866, 96, Math.min(pop(started - 0.2, 0.4, t), 1 - pop(others - 0.25, 0.3, t)), { align: 'right' });
};
/** Before and after with one thing in the light between them: a flat shape that changes its outline while the picture round it goes under and the next one comes up */
const bridge = (ctx, u, before, after, { from, to, colour, at, keep = [0.86, 1] }) => {
  const e = q4(lin(0.04, 0.88, u));
  sunk(before, 0.5 * s2(lin(0, 0.4, u)), '#3a2468')(ctx);
  opened(ctx, after, { x: 960, y: mix(...at, e), r: 1500 * lin(0.1, 0.86, u) ** 1.7, way: 'flat' });
  const shape = morph(resample([...from, from[0]], 180), resample([...to, to[0]], 180), e);
  faded(ctx, s2(lin(0, 0.14, u)) * (1 - s2(lin(...keep, u))), (c) => { c.fillStyle = colour; c.beginPath(); shape.forEach((p) => c.lineTo(...p)); c.fill(); });
};
/** The golden line on the floor is the road */
const lineToRoad = between((ctx, u, before, after, t, s) => {
  const [[x0, y0], [x1]] = [-1, 1].map((side) => through(gymCam(t, s), [GROUPS[0].x + side * 0.94 * GROUPS[0].half, kneeOf(GROUPS[0])]));
  bridge(ctx, u, before, after, { from: [[x1, y0 - 6], [x0, y0 - 6], [x0, y0 + 6], [x1, y0 + 6]], to: ROAD, colour: '#ffcf7a', at: [y0, 700], keep: [0.5, 0.86] });
});

// ── S.32, S.33, S.34 · the road in the morning ──
const roadAt = (t, s) => { const [word, jumps, front] = [s.r('S.33'), s.w('jumps'), s.w('front')]; return { glow: s2(lin(word - 0.12, word + 0.3, t)), jump: lin(jumps - 0.2, front + 0.02, t), land: t - front - 0.02 }; };
const roadCam = (t, s) => on(1240, 470, 1 + 0.05 * s2(lin(s.a + 0.5, s.r('S.33'), t)) - 0.05 * s2(lin(s.w('jumps') - 0.2, s.w('front'), t)), 1240, 470);
const roadShot = (ctx, t, s) => {
  const [word, jumps] = [s.r('S.33'), s.w('jumps')];
  const at = roadAt(t, s);
  const bump = at.land > 0 ? 9 * Math.exp(-7 * at.land) * Math.sin(at.land * 40) : 0;
  ctx.save();
  ctx.translate(0, bump);
  shot(ctx, roadCam(t, s), (c) => morningRoad(c, t, at));
  ctx.restore();
  big(ctx, 'Muscle.', 800, 297, 314, Math.min(pop(word - 0.05, 0.3, t), 1 - pop(jumps - 0.35, 0.35, t)), { color: '#fff6d8' });
};
/** The arm on the sign is your arm */
const signToArm = (ctx, u, before, after) => { const [x, y, r] = plateOf(...LANDED); dive(ctx, u, before, after, { shape: circlePts(x, y, r * 0.84), a: [x, y, r * 1.9], b: [1000, 560, 2300], show: [0.05, 0.4], open: [0.5, 1] }); };

// ── S.35 · with no switch, no pill, no laboratory ──
const armShot = (ctx, t, s) => {
  const [part, back, on0, pill, lab] = [s.w('part of you'), s.w('come back'), s.w('no switch'), s.w('no pill'), s.w('no laboratory')];
  const up = s2(lin(part - 0.2, back - 0.1, t));
  const [tight, shown] = [s2(lin(back - 0.55, back + 0.25, t)) * (1 + 0.05 * Math.sin(t * 3)), s2(lin(back - 0.7, back - 0.2, t))];
  const inner = { up, wall: 1 - s2(lin(on0, on0 + 0.75, t)), pill: lin(pill - 0.05, pill + 1, t), lab: 1 - s2(lin(lab + 0.05, lab + 0.7, t)) };
  shot(ctx, on(1000, 560, 1 + 0.04 * lin(s.a, s.b, t), 1000, 560), (c) => { strongArm(c, t, { ...inner, glow: clamp(tight) * shown }); armRope(c, tight, shown, up); });
};
/** The dark window of the lab is the glass of the mirror */
const labToMirror = between((ctx, u, before, after) => {
  const k = 1.04;
  const [x0, y0, w0, h0] = [1000 + (LAB.x - 1000) * k, 560 + (LAB.y - 560) * k, LAB.w * k, LAB.h * k];
  const e = q4(lin(0, 0.86, u));
  const way = x0 + w0 / 2 - GLASSRIM.x; // so far the page moves on
  ctx.save();
  ctx.translate(-way * e, 0);
  before(ctx);
  ctx.translate(way, 0);
  ctx.globalAlpha *= s2(lin(0, 0.22, u));
  opened(ctx, mirrorWall, { x: 2600, y: 0, r: 2600 - GLASSRIM.x + 200, way: 'tall', soft: 0.12 }); // the tiles of the bathroom begin behind the frame
  ctx.restore();
  const FRAME = 152; // the frame of the mirror lies outside its glass
  const glass = ringOf().map(([x, y]) => { const [dx, dy] = [x - GLASSRIM.x, y - GLASSRIM.y]; const k = 1 + FRAME / 2 / Math.hypot(dx, dy); return [GLASSRIM.x + dx * k, GLASSRIM.y + dy * k]; });
  const shape = morph(boxPts(x0 - way * e, y0, w0, h0), resample([...glass, glass[0]], 160), e);
  faded(ctx, s2(lin(0, 0.12, u)), (c) => {
    c.beginPath();
    shape.forEach((p) => c.lineTo(...p));
    c.closePath();
    c.fillStyle = '#1f1a4c';
    c.fill();
    c.lineWidth = mix(24, FRAME, e);
    c.strokeStyle = mixHex('#4a3a78', '#b9803a', Math.round(12 * s2(e)) / 12);
    c.stroke();
    c.lineWidth = mix(5, 90, e);
    c.strokeStyle = mixHex('#c79a98', '#e6b45c', Math.round(12 * s2(e)) / 12);
    c.stroke();
  });
  faded(ctx, s2(lin(0.56, 0.88, u)), after); // the notes and you
});

// ── S.36, S.37 · the notes ──
const pinAt = (t, s) => { const [wait, suitcase, not] = [s.w('wait'), s.r('S.37'), s.w("doesn't")]; return { wait: s2(lin(wait - 0.5, wait + 0.3, t)), flap: 0.25 + 0.75 * s2(lin(suitcase - 0.2, suitcase + 0.4, t)), loose: s2(lin(not - 0.15, not + 0.35, t)) }; };
const pinCam = (t, s) => { const k = s2(lin(s.r('S.37') - 0.45, s.r('S.37') + 0.55, t)); return on(mix(1180, 1560, k), mix(420, 330, k), 1.02 + 0.03 * lin(s.a, s.r('S.37'), t) + 0.42 * k, mix(1180, 1180, k), mix(420, 420, k)); };
const pinShot = (ctx, t, s) => shot(ctx, pinCam(t, s), (c) => notesAtMirror(c, t, pinAt(t, s)));
/** The drawn handle of the suitcase stretches and is the rope */
const handleToRope = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0.06, 0.9, u));
  sunk(before, 0.5 * s2(lin(0, 0.4, u)), '#1c1748')(ctx);
  const next = shotOf(s, 'S.38', 'S.39');
  const goal = ropesCam(t, next);
  const [kx, ky] = through(goal, [KEPT[0], 540]);
  const cam = pinCam(t, s);
  const from = handleOf(t, pinAt(t, s)).map(([x, y]) => [cam.x + cam.s * x, cam.y + cam.s * y]);
  const n = 24;
  const [mx, my] = from.reduce(([a, b], [x, y]) => [a + x / from.length, b + y / from.length], [0, 0]);
  const bent = 1 - s2(lin(0.08, 0.4, u)); // first the handle stretches, then it grows
  opened(ctx, (c) => shot(c, goal, (q) => twoRopes(q, t, { ...ropesAt(t, next), left: 0 })), { x: mix(mx, kx, e), y: 0, r: 2300 * lin(0.12, 0.86, u) ** 1.7, way: 'tall' }); // the wall behind the rope opens to both sides of it
  const line = resample(from, n).map(([x, y], i) => { const v = i / (n - 1); const long = mix(150, 1320 * goal.s, e); return [mix(mix(mx, kx, e) + 10 * goal.s * (v - 0.5), x, bent), mix(mix(my, ky, e) + long * (v - 0.5), y, bent)]; });
  const k = s2(lin(0, 0.16, u)) * (1 - s2(lin(0.9, 1, u)));
  faded(ctx, k, (o) => paged(o, (c) => {
    const [wide, own] = [mix(16, KEPT[1] * goal.s, e ** 1.3), s2(lin(0.3, 0.42, e))];
    if (own < 1) cord(c, line, wide);
    if (own > 0) faded(c, own, (q) => rope(q, line, wide, { strands: 16, turns: 3.6, gold: 1, taut: 1, count: 130, t }));
  }));
  if (u > 0.86) faded(ctx, s2(lin(0.86, 0.98, u)), after);
});

// ── S.38 · two ropes ──
const ropesCam = (t, s) => { const [keep, no] = [s.w('keep'), s.w('no future')]; const near = 1 - s2(lin(keep + 0.1, no + 0.5, t)); return on(606, 540, 1 + 0.16 * near, 606 + 200 * near, 540); };
const ropesShot = (ctx, t, s) => shot(ctx, ropesCam(t, s), (c) => twoRopes(c, t, ropesAt(t, s)));

export default () => [
  { id: 'S.01', draw: gavelShot, out: way(tableToRound, 0.25, 1.15) },
  { id: 'S.02', draw: ringShot, out: way(intoNight, 0.45, 1.2) },
  { id: 'S.03', draw: nightShot, out: way(hoopToDish, 0.45, 1.15) },
  { id: 'S.04', draw: dishShot, out: way(intoDish, 0.5, 1.2) },
  { id: 'S.05', draw: weaveShot, out: way(fibresToFrames, 0.4, 1.3) },
  { id: 'S.06', draw: proofsShot, out: way(framesToHands, 0.45, 1.3) },
  { id: 'S.07', draw: handsShot }, // hard cut: break 5
  { id: 'S.08', draw: mirrorShot, out: way(banksToTerraces, 0.45, 1.3) },
  { id: 'S.09', draw: villageShot, out: way(yardToSlopes, 0.45, 1.1) },
  { id: 'S.11', draw: slopesShot, out: way(lanternToLamp, 0.5, 1.2) },
  { id: 'S.12', draw: tableShot, out: way(lampToFlame, 0.45, 1.15) },
  { id: 'S.14', draw: windShot, out: way(glowToWheel, 0.4, 1.05) },
  { id: 'S.15', draw: barkerShot, out: way(capsulesToPaper, 0.35, 1.1) },
  { id: 'S.16', draw: paperShot, out: way(sheetsToBirds, 0.5, 1.25) },
  { id: 'S.17', draw: flockShot, out: way(flockToSill, 0.4, 1.2) },
  { id: 'S.18', draw: sillShot, out: way(sheetToHall, 0.35, 1.15) },
  { id: 'S.21', draw: hallShot, out: way(blanketAway, 0.2, 1.35) },
  { id: 'S.24', draw: (ctx, t, s) => ironScene(ctx, t, s), out: way(discToPulley, 0.4, 1.1) },
  { id: 'S.25', draw: legShot, out: way(legToMuscle, 0.45, 1.15) },
  { id: 'S.27', draw: muscleShot, out: way(ropeToBar, 0.3, 1.2) },
  { id: 'S.29', draw: gymShot, out: way(lineToRoad, 0.4, 1.15) },
  { id: 'S.32', draw: roadShot, out: way(signToArm, 0.35, 1.1) },
  { id: 'S.35', draw: armShot, out: way(labToMirror, 0.35, 1.1) },
  { id: 'S.36', draw: pinShot, out: way(handleToRope, 0.3, 1.2) },
  { id: 'S.38', draw: ropesShot, out: joins['S.38'] },
];
