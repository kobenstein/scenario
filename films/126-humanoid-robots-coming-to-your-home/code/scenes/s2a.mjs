// Part 2a, 2.01 to 2.28: the teachers. A show flat in India, mangoes in Chennai, and a pat on a towel that nobody programmed.
import { art, bk, clamp, form, glide, H, halo, lin, mix, mixHex, openInto, plate, rgba, s2, sh, spring, trace, W } from '../../../../bausatz/index.mjs';
import { flat, flower, paperer, roll } from '../lib/flat.mjs';
import { changeHand, mixPose, POSE, wave } from '../lib/hands.mjs';
import { FOLD } from '../lib/hands_fold.mjs';
import { page } from '../lib/home_stage.mjs';
import { joins } from '../lib/joins.mjs';
import { WHO } from '../lib/look.mjs';
import {
  afterglow, AT_CLICK, BATH_FIELD, bathTowel, lightHands, lightUnderSkin, besideTheWindow, BLOOM, ceilingFan, CHALK_FIELD, DIAL, drawingTable, duskOutside, emptyHand, eveningGlass, facade, glowDot, hand, hatOnYou, hourOfMango, HOUSE, houseWall, HUB, knobAt, LAST_WINDOW, leaflet, mangoBoard, matchHouse, mirroredGiant, nearFlame, NIGHT_LIGHT, ROW_LIGHT,
  BOARD, ON_FUR, ONE_SLICE, onGlass, ownHands, paperHat, papers, paperWall, patAndDial, pulledTowel, REC, ringSpot, sharpEyes, slice, steady, STICKS, striker, strokingHand, TABLE_TOWEL, TERRY, TESTED, testNote, throughFan, tipSmoke, towardsHisHand, towelClass, twoRows, warmRings, watchedBy, watching, wristLights, YOURS,
} from '../lib/s2a_parts.mjs';

/** Where the way from one picture into the next begins and ends */
const MANGO_AT = BOARD.mango;
const HAT_LANDS = 0.7; // seconds after the start of 2.13
const KNOB = 82 * 0.78 * DIAL.zoom; // radius
const PALM_STRIP = [[800, 580], [1118, 487], [1128, 561], [826, 653]];
const ROUGH_SIDE = [[820, 640], [1290, 636], [1264, 796], [782, 820]];
const STRIKES = 0.74; // seconds after "numb" until the first match is struck
const STRIKE_FROM = { x: STICKS[0] - 118, y: 382, roll: -34 }; // the hand of a row before it strikes
const FAN_PACE = 0.62 / ((2 * Math.PI) / 3); // 2.04: seconds the ceiling fan needs for one radian
const FAN = { first: 0.1, every: FAN_PACE * Math.PI }; // seconds until its first blade is over her, and from blade to blade. It has two: so the number and she are free from "ninety" on for more than half a second
/** The direction of its first blade. start = when 2.04 starts */
const fanTurn = (t, start) => (t - start - FAN.first) / FAN_PACE + AT_CLICK;

/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
/** How many slices are off: four cuts, slow enough to see the knife work */
const sliced = (t, s) => clamp((t - s.r('2.07') - 0.35) / 1.15, 0, 4.99);

/** 2.05: how high they all hold their towels, 0..1. First a little, and all the way on "robots" */
const lifted = (t, s) => { const [start, robots] = [s.r('2.05'), said(s, '2.05', 'robots')]; return 0.42 * s2(lin(start - 0.2, start + 0.7, t)) + 0.58 * s2(lin(robots - 0.35, robots + 0.25, t)); };
/** 2.06: what happens at the wall with the papers, the options of paperWall(). One paper after the other lights up, the heads follow, then a finger strokes over the big flower */
function onTheWall(t, s) {
  const [end, learn, home, looks] = [s.r('2.07'), said(s, '2.06', 'learn'), said(s, '2.06', 'home'), said(s, '2.06', 'looks')];
  const gaze = (i) => Math.round(mix(mix(-14, 0, s2(lin(learn + 0.1, learn + 0.7, t - 0.08 * i))), 14, s2(lin(home, home + 0.6, t - 0.08 * i))));
  return {
    lit: [1, s2(lin(learn - 0.1, learn + 0.4, t)), s2(lin(home - 0.1, home + 0.4, t))].map((on) => mix(0.25, 1, on)),
    turned: [0, 1, 2, 3].map(gaze), stroke: mix(-1, 0, lin(home + 0.1, looks + 0.05, t)) + lin(looks + 0.1, end + 0.2, t), bloom: t < end - 0.34 ? 1 : 0,
  };
}

/**
 * 2.13 and 2.14 in one breath: she folds, and pats it twice while you hear "hands". Her hands become his while they rest in the air, he opens the towel again and folds it the same way.
 * Returns the options of besideTheWindow(). At the end of its pats the hand is where it was before them, so the time of the gesture may go back from there.
 */
function folding(t, s) {
  const start = said(s, '2.13', 'hands') + 0.12 - FOLD.touch[0];
  const change = start + FOLD.done - 0.3;
  const open = change + 0.2;
  const taken = open + 0.28; // the hand dips and has the cloth: from here the time of the gesture runs back
  const again = taken + 1.36;
  const [from, to] = [3.75, 2.6]; // two moments with the hand at the same height, the towel pressed and not yet pressed
  const pressed = t < open ? Math.min(FOLD.done, t - start) : mix(FOLD.done, from, s2(lin(open, taken, t)));
  const sec = t < taken ? pressed : t < again ? mix(to, 0.25, s2(lin(taken + 0.12, again, t))) : Math.min(FOLD.over, 0.25 + (t - again) * 1.12);
  return { sec, pressed: t < taken + 0.16 ? pressed : null, relax: lin(taken, taken + 0.16, t), robot: lin(change, change + 0.9, t), later: lin(change, change + 1.1, t) };
}

/** 2.15 and 2.16: he pats it on "a little pat", and once more when nobody programmed it */
const patTime = (t, s) => {
  const [first, second] = [said(s, '2.15', 'pat') - 0.32, said(s, '2.16', 'pat') - 0.24];
  return t < second - 0.6 ? t - first : t - second;
};

/** 2.15 and 2.16: how far the camera has gone from the towel to the dial on his wrist, 0..1. It sets out before the border between the two, so both ask here */
const toDial = (t, s) => s2(lin(s.r('2.16') - 0.3, s.r('2.16') + 0.6, t));

/** 2.17: which window of the wall we stand in front of, as for houseWall(). We set out while the dial is still turning into the first of them, so both ask here */
function alongTheWall(t, s) {
  const [start, folds, like, end] = [s.r('2.17'), said(s, '2.17', 'folds'), said(s, '2.17', 'like'), s.r('2.18')];
  return glide(t, [[start + 0.62, 0], [folds + 0.12, 0.95], [like - 0.25, 1.95], [like + 0.35, 2.48], [end + 0.5, 2.5]]);
}

/** 2.18: the camera walks up to the window all the time, also while the wall turns and while he steps out. 0..1 */
const walk = (t, s) => lin(s.r('2.18') - 0.4, s.r('2.19') + 0.8, t);

/** 2.19 to 2.21 in one breath: he cuts like her, the knife slips on "if it works", he grabs after the mango and has nothing */
function falling(ctx, t, s) {
  const [own, works, watching, may, enough] = [said(s, '2.19', 'own'), said(s, '2.20', 'works'), s.r('2.21'), said(s, '2.21', 'may'), said(s, '2.21', 'enough')];
  const slip = works - 0.06;
  const grab = may - 0.12;
  ownHands(ctx, t, {
    work: Math.max(0, t - s.r('2.19') - 0.2), slide: lin(own - 0.55, own + 0.15, t), slip: t < slip ? null : t - slip,
    pan: 1920 * s2(lin(slip + 0.35, watching + 0.35, t)), grab: t < grab ? null : t - grab,
  });
  if (t > watching - 0.46) emptyHand(ctx, t, { reach: lin(watching - 0.46, grab, t), close: lin(grab - 0.1, grab + 0.12, t), turn: lin(may + 0.2, enough + 0.2, t) });
}

/** 2.25: seconds since the first fingertip went out */
const sinceOut = (t, s) => t - said(s, '2.25', 'touch') - 0.36;
/** 2.24 and 2.25: the eyes are fine, but on "touch" the fingertips go out */
function goneOut(ctx, t, s) {
  const start = s.r('2.25');
  sharpEyes(ctx, t, { rise: lin(start - 0.25, start + 0.45, t), hand5: lin(start - 0.2, start + 0.42, t), out: sinceOut(t, s) });
}
const LAG = 0.42; // 2.27: seconds until his hand does what yours has done
/** 2.27: the light in the moving hand, for each place on it. A wave runs from the fingertips down twice while it waves, once when the finger goes up, once when it opens */
function shaking(t, s) {
  const start = s.r('2.27');
  const moved = [start, start + 0.62, said(s, '2.27', 'does') + 0.07, s.r('2.28') - 0.17];
  return (x, y) => {
    const late = 0.0005 * y + 0.0002 * x;
    return { lit: 1, wave: Math.max(...moved.map((moment) => 0.8 * afterglow(t - moment - late))) };
  };
}
/** 2.27: the hand waves on "can copy", and on "does" one finger goes up and stays up. It opens again when it leaves for the cat */
function lastMove(s, at) {
  const [does, end] = [said(s, '2.27', 'does'), s.r('2.28')];
  const wag = wave(at - s.r('2.27') + 0.05, { from: 0, to: 1, speed: 1.6, wide: 17 });
  const point = s2(lin(does - 0.08, does + 0.2, at)) * (1 - s2(lin(end - 0.2, end + 0.04, at)));
  return { pose: mixPose(wag.pose, POSE.point, point), roll: wag.roll * (1 - point) };
}
/** 2.26 and 2.27: a feather strokes over both hands, then yours waves and points, and his copies it a moment later. yours: false leaves your hand out, his 0..1 = his is there */
function ringing(ctx, t, s, yours = true, his = 1) {
  const [packed, thousands, no, comes] = [said(s, '2.26', 'packed'), said(s, '2.26', 'thousands'), said(s, '2.26', 'no'), said(s, '2.26', 'comes')];
  const moves = (at) => lastMove(s, at);
  const start = s.r('2.27');
  lightHands(ctx, t, {
    strokes: [t - packed - 0.1, t - comes + 0.1], his: his * lin(no - 0.35, no + 0.45, t), say: lin(thousands, thousands + 0.6, t) * (1 - lin(no - 0.5, no - 0.15, t)),
    yours, poses: [moves(t), moves(t - LAG)], shaken: t < start ? null : shaking(t, s),
  });
}

// ── the ways from one picture to the next ──
/** Draws a picture so that its point `from` lies at `at`, zoom times as big */
const placed = (ctx, at, zoom, from, draw) => {
  ctx.save();
  ctx.translate(...at);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  draw(ctx);
  ctx.restore();
};
/** Draws only inside an outline */
const within = (ctx, outline, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof outline === 'function') outline(ctx);
  else trace(ctx, outline);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
const faded = (ctx, alpha, draw) => {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  draw(ctx);
  ctx.restore();
};
const veil = (ctx, colour, alpha) => { if (alpha > 0) { ctx.fillStyle = rgba(colour, alpha); ctx.fillRect(0, 0, W, H); } };
/** A picture comes up like the sun: from one bright point outwards, with a soft and grainy rim. share 0..1 */
const sunUp = (ctx, share, [x, y], draw) => {
  if (share <= 0) return;
  if (share >= 1) { draw(ctx); return; }
  const r = 1900 * share;
  const [mask, m] = page('s2a sun mask');
  m.drawImage(art('s2a sun', 1200, 1200, (c) => c.drawImage(plate(1200, 1200, (px, py) => Math.hypot(px - 600, py - 600) / 600, [[0, '#ffffff', 1], [0.68, '#ffffff', 1], [1, '#ffffff', 0]], { grain: 0.07, seed: 29 }), 0, 0)), x - r, y - r, 2 * r, 2 * r);
  const [sheet, c] = page('s2a sun up');
  draw(c);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(mask, 0, 0, W, H, 0, 0, W, H);
  ctx.drawImage(sheet, 0, 0, W, H, 0, 0, W, H);
};
const pointBetween = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
const quadBetween = (a, b, u) => a.map((point, i) => pointBetween(point, b[i], u));

/** 2.02: every new paper comes with its roll from right to left. [paper, seconds after the start of the row] */
const PAPER_ROLLS = [['stripes', 0.62], ['flowers', 1.56]];
const ROLLING = 0.96;
const rollAt = (u) => mix(W + 340, -340, s2(u) * 0.75 + u * 0.25);
function papered(ctx, t, s) {
  const start = s.r('2.02');
  const crew = (c, S) => paperer(c, S, t);
  let paper = 'dots';
  let coming = null;
  for (const [next, at] of PAPER_ROLLS) {
    const u = (t - start - at) / ROLLING;
    if (u >= 1) paper = next;
    else if (u > 0) coming = [next, rollAt(u)];
  }
  flat(ctx, t, { paper, on: crew });
  if (!coming) return;
  within(ctx, (c) => c.rect(coming[1], -20, W + 400, H + 40), (c) => flat(c, t, { paper: coming[0], on: crew }));
  roll(ctx, coming[1], { paper: coming[0] });
}

export default (T) => [
  // ── 2.01 · a finished flat where nobody lives ──
  {
    id: '2.01',
    draw(ctx, t, s) {
      flat(ctx, t, { tilt: 1 - s2(lin(s.a + 0.15, s.a + 1.75, t)), drift: 0.05 * (t - s.a), lizard: s2(lin(s.w('nobody') - 0.3, s.b + 0.2, t)) });
    },
    out: { // the first strip rolls over the room
      k: 'fn', lead: 0.52, dur: 1.02,
      fn(ctx, u, before, after) {
        const x = rollAt(u);
        before(ctx);
        within(ctx, (c) => c.rect(x, -20, W + 400, H + 40), after);
        roll(ctx, x, { paper: 'dots' });
      },
    },
  },
  // ── 2.02 · somebody changes the wallpaper, again and again ──
  {
    id: '2.02',
    draw(ctx, t, s) {
      papered(ctx, t, s);
    },
    out: { // the strip comes loose at the top, folds over, and its end is the towel on her table
      k: 'fn', lead: 0.5, dur: 1.1,
      fn(ctx, u, before, after, t) {
        const down = glide(u, [[0, 0], [0.2, 0.11], [0.45, 0.44], [0.66, 0.82], [0.84, 1]]); // it comes down on a cushion of air
        const edge = mix(-190, TABLE_TOWEL[1][1], down);
        if (u < 0.84) drawingTable(ctx, t, { bare: true, raised: 1 }); // there is only one towel: until it lies there, her table is empty and her hands wait
        else after(ctx);
        const wall = mix(edge, H + 60, s2(lin(0.5, 0.84, u))); // the rest of the strip slides down behind the table
        if (wall < H) within(ctx, (c) => c.rect(-10, wall, W + 20, H + 300), before);
        const long = mix(90, TABLE_TOWEL[0][1] - TABLE_TOWEL[1][1], s2(clamp(u * 1.4))) + 90 * Math.sin(Math.PI * clamp(u / 0.84));
        const side = s2(lin(0.4, 0.84, u));
        const flap = [[mix(-60, TABLE_TOWEL[0][0], side), edge + long], [mix(-20, TABLE_TOWEL[1][0], side), edge], [mix(W + 20, TABLE_TOWEL[2][0], side), edge], [mix(W + 60, TABLE_TOWEL[3][0], side), edge + long]];
        const cloth = (c) => { // the closer it comes to the table, the more it is lit like the towel that will lie there
          const [[x0, y1], , , [x1]] = flap;
          const lies = lin(0.45, 1, side);
          form(c, flap.map(([x, y]) => [x + 14, y + 46 * (1 - down) + 13]), rgba('#3a2050', mix(0.45, 0.7, side)));
          form(c, flap, TERRY[0], sh(0, edge, 0, edge + long, TERRY[1], 0.7 * (1 - lies)), sh(0, edge + 60 * (1 - side) + 4, 0, edge - 4, TERRY[2], 0.7 * (1 - side)),
            sh(x0 - 0.1 * (x1 - x0), edge, mix(x0, x1, 0.62), mix(edge, y1, 0.4), TERRY[1], 0.85 * lies), sh(x1 + 0.12 * (x1 - x0), y1, mix(x0, x1, 0.55), mix(edge, y1, 0.45), TERRY[2], 0.5 * lies));
        };
        if (u < 0.84) cloth(ctx);
        else { // it lies, and then her hands come down on it
          const [sheet, c] = page('s2a landed towel');
          cloth(c);
          faded(ctx, 1 - lin(0.84, 1, u), (q) => q.drawImage(sheet, 0, 0, W, H, 0, 0, W, H));
        }
      },
    },
  },
  // ── 2.03 · she folds a towel, and then she folds it again ──
  {
    id: '2.03',
    draw(ctx, t, s) {
      const [folds, again] = [s.w('folds'), s.w('folds', 1)];
      const over = t < again - 0.5 ? lin(folds - 0.1, folds + 0.75, t) : t < again + 0.4 ? 1 - lin(again - 0.42, again + 0.02, t) : lin(again + 0.42, s.b + 0.1, t);
      const shake = t - again + 0.1;
      drawingTable(ctx, t, { raised: 1 - s2(lin(s.a + 0.54, s.a + 0.82, t)), drawn: lin(s.w('engineering') - 0.04, s.w('degree') + 0.5, t), over, wave: shake > 0 ? 0.13 * Math.exp(-5 * shake) * Math.sin(9 * shake) : 0 });
    },
    out: { // the first blade of the ceiling fan sweeps close past us, behind it we are under the ceiling
      k: 'fn', lead: 0.55, dur: 1,
      fn(ctx, u, before, after, t, s) {
        const turn = fanTurn(t, s.b);
        const round = (to) => [HUB, ...Array.from({ length: 9 }, (_, i) => mix(turn - 2.6, to, i / 8)).map((angle) => [HUB[0] + 3400 * Math.cos(angle), HUB[1] + 3400 * Math.sin(angle)])];
        const close = s2(lin(0, 0.8, u));
        placed(ctx, [960, 700], 1 + 0.22 * close, [960, 700], before);
        placed(ctx, [960, 540], mix(1.3, 1, s2(lin(0.15, 1, u))), [960, 540], (c) => {
          within(c, round(turn), after);
          within(c, round(turn + 0.6), (q) => ceilingFan(q, turn)); // without the blade before this one, or it would stand in the picture all at once
        });
      },
    },
  },
  // ── 2.04 · ninety times a day, seen through the ceiling fan ──
  {
    id: '2.04',
    draw(ctx, t, s) {
      throughFan(ctx, t, { clicks: [0, 1, 2].map((i) => s.a + FAN.first + FAN.every * i), turn: fanTurn(t, s.a), pace: FAN_PACE, say: 1 });
    },
    fast: (s) => [[s.a, s.b]], // the blades sweep through all of it, as blurred as the first one
    out: { // it gets dark, only the light of the recording stays. It becomes many, and each one lights up the pupil on whose wrist it lands
      k: 'fn', lead: 0.36, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const up = 0.42 * s2(lin(s.b - 0.2, s.b + 0.7, t));
        const machine = s2(lin(0.35, 0.8, u));
        const lamps = wristLights(up).map(([x, y, r], i) => {
          const go = s2(lin(0.14 + 0.012 * (i % 9), 0.72 + 0.012 * (i % 9), u));
          return { i, go, x: mix(REC[0], x, go), y: mix(REC[1], y, go) - 130 * Math.sin(Math.PI * go), r: mix(24, r, go) };
        });
        if (u < 0.4) before(ctx);
        if (u < 0.82) { // the lights in the hall only shine once ours have landed there
          const [hall, c] = page('s2a hall');
          towelClass(c, t, { up, rows: 0, lights: 0 });
          faded(ctx, s2(lin(0.26, 0.4, u)), (q) => q.drawImage(hall, 0, 0, W, H, 0, 0, W, H));
        } else after(ctx);
        const [dusk, c] = page('s2a dusk');
        c.fillStyle = rgba('#120d3a', 0.9 * s2(lin(0, 0.28, u)) * (1 - s2(lin(0.5, 0.95, u))));
        c.fillRect(0, 0, W, H);
        c.globalCompositeOperation = 'destination-out'; // in absolute coordinates: after a translate the library wipes only a quarter
        const pool = art('s2a pool of light', 512, 512, (q) => halo(q, 256, 256, 256, '#ffffff', 1, { grain: 0.5, op: 'source-over' }));
        for (const { x, y, go } of lamps) {
          const r = mix(90, 560, go);
          c.globalAlpha = lin(0.04, 0.4, go);
          c.drawImage(pool, x - r, y - r, 2 * r, 2 * r);
        }
        ctx.drawImage(dusk, 0, 0, W, H, 0, 0, W, H);
        for (const { i, go, x, y, r } of lamps) if (go > 0.05 || i === 0) glowDot(ctx, x, y, r, machine, (i ? s2(lin(0.05, 0.6, go)) : lin(0, 0.25, u)) * (1 - lin(0.8, 1, u)) + 0.001);
      },
    },
  },
  // ── 2.05 · she is a teacher, and her students are robots ──
  {
    id: '2.05',
    draw(ctx, t, s) {
      const students = s.w('students');
      towelClass(ctx, t, { up: lifted(t, s), rows: lin(students - 0.3, students + 0.55, t) });
    },
    out: { // the pair in the middle pulls its towel wide apart, it is the wall. The arms in front go down, and up come the heads
      k: 'fn', lead: 0.2, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const at = s2(u);
        const share = s2(lin(0, 0.88, u));
        const up = lifted(t, s);
        const closer = (draw) => placed(ctx, [mix(980, 960, at), mix(900, 760, at)], 1 + 0.7 * at, [980, 900], draw);
        if (share < 0.94) closer((c) => towelClass(c, t, { up, part: 'behind' }));
        const soon = (end) => 1 - (1 - lin(0, end, share)) ** 2; // the print on it is always a little ahead of its edges
        pulledTowel(ctx, t, { share, up, plain: 1 - s2(lin(0.14, 0.58, u)), inside: (c) => placed(c, [960, mix(905, 540, soon(0.88))], mix(0.26, 1, soon(0.7)), [960, 540], (q) => papers(q, t, onTheWall(t, s))) });
        const sink = s2(lin(0, 0.6, u));
        if (sink < 1) closer((c) => towelClass(c, t, { up, part: 'front', sink }));
        watching(ctx, t, { ...onTheWall(t, s), heads: s2(lin(0.46, 0.98, u)) });
      },
    },
  },
  // ── 2.06 · a new wallpaper, so they learn that not every home looks the same ──
  {
    id: '2.06',
    draw(ctx, t, s) {
      paperWall(ctx, t, onTheWall(t, s));
    },
    out: { // the big flower comes off the wall, the fruit grows out of its middle
      k: 'fn', lead: 0.52, dur: 1.2,
      fn(ctx, u, before, after, t) {
        const go = s2(lin(0, 0.52, u));
        const at = pointBetween([BLOOM.x, BLOOM.y], MANGO_AT, go);
        before(ctx);
        veil(ctx, '#1a1040', 0.86 * s2(lin(0.02, 0.5, u)));
        const size = BLOOM.r * (1 + 0.55 * Math.sin(Math.PI * clamp(u / 0.8)));
        faded(ctx, lin(0, 0.14, u), (c) => flower(c, ...at, size, 0.5 + 1.35 * go));
        const grown = lin(0.4, 1, u);
        if (grown <= 0) return;
        const r = 40 + 1500 * grown ** 2.2;
        within(ctx, (c) => c.ellipse(...at, r * 1.25, r, 0, 0, 7), (c) => placed(c, at, 1, MANGO_AT, after));
      },
    },
  },
  // ── 2.07 · Chennai: her hands, a mango, and somebody who watches ──
  {
    id: '2.07',
    draw(ctx, t, s) {
      const [learn, by] = [s.w('robot'), s.w('watching')];
      const small = s2(lin(learn - 0.35, learn + 0.55, t)) * (1 - s2(lin(by + 0.3, s.b - 0.04, t)));
      watchedBy(ctx, t, small, (c) => mangoBoard(c, t, { cuts: sliced(t, s) }));
    },
  },
  // ── 2.08 · why would anybody do that? ──
  {
    id: '2.08',
    draw(ctx, t, s) {
      mangoBoard(ctx, t, { cuts: 4.99, ask: s2(lin(s.a - 0.1, s.a + 0.75, t)) });
    },
    out: { // the light on the one slice opens, it is the first minute of the hour
      k: 'fn', lead: 0.45, dur: 1.15,
      fn(ctx, u, before, after) {
        const go = s2(lin(0.08, 0.86, u));
        const [tx, ty, turn] = ringSpot(0);
        const [x, y] = [mix(ONE_SLICE.x, tx, go), mix(ONE_SLICE.y, ty, go) - 60 * Math.sin(Math.PI * go)];
        const r = 100 + 1570 * s2(lin(0.05, 0.95, u)) ** 1.5;
        before(ctx);
        halo(ctx, x, y, r * 1.35, '#ffd77a', 0.9 * (1 - u) * lin(0, 0.15, u), { grain: 0.3 });
        faded(ctx, s2(lin(0, 0.3, u)), (c) => within(c, (q) => q.arc(x, y, r, 0, 7), (q) => {
          after(q);
          halo(q, x, y, 1.3 * r, '#ffd77a', 0.95 * (1 - lin(0.1, 0.8, u)), { grain: 0.25 });
        }));
        faded(ctx, lin(0, 0.2, u) * (1 - lin(0.9, 1, u)), (c) => slice(c, x, y, mix(ONE_SLICE.size, 0.54, go), mix(ONE_SLICE.turn, turn, go)));
      },
    },
  },
  // ── 2.09 · an hour of mangoes, and what it pays ──
  {
    id: '2.09',
    draw(ctx, t, s) {
      const [two, hour, one, done, math] = [s.w('two'), s.w('hour'), s.w('one'), s.w('done'), s.w('math')];
      hourOfMango(ctx, t, {
        laid: 60 * lin(s.a - 0.1, s.a + 1.7, t), first: t > s.a + 0.57, pay: lin(two - 0.15, two + 0.75, t), hour: lin(hour - 0.35, hour + 0.1, t),
        wipe: s2(lin(one - 0.35, done - 0.3, t)), come: s2(lin(done - 0.5, done - 0.26, t)), written: lin(done - 0.28, math + 0.34, t), leave: s2(lin(math + 0.36, math + 0.7, t)),
        rubbed: lin(s.b - 0.47, s.b - 0.37, t), // it makes room for the clip that opens on its place
      });
    },
    out: openInto(CHALK_FIELD),
  },
  // ── 2.11 · a bath towel folds, and with every fold it gets younger ──
  {
    id: '2.11',
    pre: 0.68, // the clip's last word ends a second before this row, and its source cuts away right after
    screen: BATH_FIELD,
    draw(ctx, t, s) {
      const [strange, remember, fold, towel] = [s.w('strange'), s.w('remember'), s.w('fold'), s.w('towel')];
      const pop = spring(t - towel + 0.12, 1.7, 5.5);
      bathTowel(ctx, t, { over: lin(strange + 0.35, strange + 1.35, t), up: lin(remember + 0.05, remember + 1.0, t), near: s2(lin(remember - 0.3, fold, t)), flat: s2(lin(towel - 0.5, towel - 0.12, t)), hood: t > towel - 0.12 ? Math.max(0.01, pop) : 0 });
      const [gave, manual] = [said(s, '2.12', 'gave'), said(s, '2.12', 'manual')];
      leaflet(ctx, t, { out: lin(s.r('2.12') - 0.42, gave - 0.2, t), open: s2(lin(gave - 0.32, gave + 0.08, t)), reach: lin(manual - 0.1, manual + 0.06, t), hat: lin(manual + 0.06, manual + 0.48, t), there: t < s.b - 0.4 });
    },
    out: { // the paper hat slides past us, huge, and lands on your head. Behind it the window gets bright
      k: 'fn', lead: 0.55, dur: HAT_LANDS + 0.55,
      fn(ctx, u, before, after, t) {
        const to = hatOnYou(t);
        const light = s2(lin(0.2, 0.62, u)); // the sun comes up behind the hat, and the night on the floor gives way to it
        if (light < 1) placed(ctx, [960, 540], 1 + 0.12 * light, [960, 540], before);
        sunUp(ctx, light, [1000, 300], after);
        halo(ctx, 1000, 300, 500 + 1300 * light, '#ffd98a', 0.62 * Math.sin(Math.PI * light), { grain: 0.3 });
        const big = Math.sin(Math.PI * lin(0.12, 1, u)) ** 1.3;
        const go = s2(lin(0.12, 1, u));
        faded(ctx, lin(0, 0.11, u), (c) => paperHat(c, mix(960, to.x, go) + 330 * big, mix(620, to.y, go) + 560 * big, mix(620, to.w, go) + 1500 * big, { tilt: go * (0.03 * Math.sin(0.9 * t) - 0.05) - 0.3 * big, l: 1, r: 0.25 }));
      },
    },
  },
  // ── 2.13, 2.14 · the same window, the same gesture, other hands ──
  {
    id: '2.13',
    draw(ctx, t, s) {
      besideTheWindow(ctx, t, { ...folding(t, s), hat: t > s.a + HAT_LANDS });
    },
    out: { // in the same movement up close to the hand, and it stays one and the same hand
      k: 'fn', lead: 0.7, dur: 1.5,
      fn(ctx, u, before, after, t, s) {
        if (u < 1) towardsHisHand(ctx, t, s2(lin(0, 0.9, u)), folding(t, s).sec, patTime(t, s));
        faded(ctx, lin(0.91, 1, u), after);
      },
    },
  },
  // ── 2.15 · a little pat ──
  {
    id: '2.15',
    draw(ctx, t, s) {
      patAndDial(ctx, t, patTime(t, s), { look: toDial(t, s), step: 2 });
    },
  },
  // ── 2.16 · nobody programmed that ──
  {
    id: '2.16',
    draw(ctx, t, s) {
      const off = s.w('programmed') + 0.38;
      patAndDial(ctx, t, patTime(t, s), { look: toDial(t, s), step: 2 + bk(lin(off, off + 0.22, t), 2.4), words: 1 - s2(lin(s.b - 0.08, s.b + 0.24, t)) });
    },
    out: { // the round knob is the round window. First the words go off the dial, then the wall falls over it like dusk, and only then the light goes on next door: never two pictures at once
      k: 'fn', lead: 0.22, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0, 0.66, u));
        const knob = knobAt(patTime(t, s));
        const way = alongTheWall(t, s) * HOUSE.step;
        const window = [960 - way, HOUSE.y];
        const r = mix(KNOB, HOUSE.r + 34, go);
        const at = pointBetween(knob, window, go);
        placed(ctx, at, r / KNOB, knob, before);
        faded(ctx, s2(lin(0.42, 0.72, u)), (c) => c.drawImage(facade(), -100 - 0.4 * way, 0));
        faded(ctx, s2(lin(0.7, 0.96, u)), after);
        if (u < 0.98) faded(ctx, s2(lin(0.06, 0.36, u)), (c) => within(c, (q) => q.arc(...at, r, 0, 7), (q) => placed(q, at, r / (HOUSE.r + 34), window, after)));
      },
    },
  },
  // ── 2.17 · somewhere in the world ──
  {
    id: '2.17',
    draw(ctx, t, s) {
      const [folds, like] = [s.w('folds'), s.w('like')];
      houseWall(ctx, t, alongTheWall(t, s), [t - s.a - 0.25, t - folds + 0.2, t - like + 0.28, t - like - 0.22]);
    },
    out: { // the last window turns round with its wall, now we look out of it
      k: 'fn', lead: 0.5, dur: 1.15,
      fn(ctx, u, before, after) {
        const go = s2(u);
        const x = mix(LAST_WINDOW.x, 1361, go);
        const wide = Math.max(0.012, Math.abs(Math.cos(Math.PI * go)));
        const front = go < 0.5;
        ctx.drawImage(duskOutside(), mix(-50, -190, go), -120, W + 240, H + 240); // behind the wall it is evening over the roofs
        halo(ctx, x, 480, 900, '#ffcf8a', 0.4, { grain: 0.3 });
        ctx.save();
        ctx.translate(x, 0);
        ctx.scale(wide, 1);
        ctx.translate(front ? -LAST_WINDOW.x : -1361, 0);
        (front ? before : after)(ctx);
        ctx.restore();
        veil(ctx, '#1d1650', 0.16 * (1 - wide));
        if (wide < 0.8) form(ctx, (c) => c.rect(x - 26 * (1 - wide), -10, 52 * (1 - wide), H + 20), '#8a6aa8', sh(x + 26, 0, x - 20, 0, '#ffd9a0', 0.7)); // how thick the wall is
      },
    },
  },
  // ── 2.18 · one day, a robot of her own ──
  {
    id: '2.18',
    draw(ctx, t, s) {
      eveningGlass(ctx, t, { come: lin(s.w('get') - 0.3, s.w('herself') + 0.35, t), near: walk(t, s) });
    },
    out: { // the reflection steps out of the glass and grows, it takes over her work
      k: 'fn', lead: 0.55, dur: 1.35,
      fn(ctx, u, before, after, t, s) {
        const near = walk(t, s);
        const [[visorX, visorY, size], [x0, y0], [x1, y1]] = [onGlass(1536, 320 + 5 * Math.sin(0.9 * t), near), onGlass(1010, 108, near), onGlass(1712, 846, near)];
        const go = s2(lin(0.12, 0.66, u)); // first he gets clear, then he comes
        const k = mix(size, 2.6, go ** 1.3) * 6 ** (lin(0.42, 1, u) ** 1.7);
        const [x, y] = [mix(visorX, 960, go), mix(visorY, 440, go)]; // the middle of his visor
        const lift = lin(0, 0.16, u);
        placed(ctx, [960, 540], 1 + 0.1 * go, [960, 540], lift < 1 ? before : (c) => eveningGlass(c, t, { himself: false, near }));
        veil(ctx, '#20164e', 0.75 * go);
        const out = s2(lin(0.1, 0.36, u)); // the glass no longer holds him
        faded(ctx, lift, (d) => within(d, (c) => c.rect(mix(x0, -10, out), mix(y0, -10, out), mix(x1 - x0, W + 20, out), mix(y1 - y0, H + 20, out)), (c) => c.drawImage(mirroredGiant(), x - 406 * k, y - 170 * k, 900 * k, 1100 * k)));
        const seen = s2(lin(0.36, 0.62, u));
        faded(ctx, seen, (c) => within(c, (q) => q.roundRect(x - 88 * k, y - 71 * k, 176 * k, 142 * k, 58 * k * (1 - lin(0.75, 0.95, u))), (q) => placed(q, [x, y], clamp(0.15 * k, 0.3, 1), [960, 440], after)));
      },
    },
  },
  // ── 2.19, 2.20 · she could be watching her own hands, if it works ──
  {
    id: '2.19',
    draw(ctx, t, s) {
      falling(ctx, t, s);
    },
  },
  // ── 2.21 · watching may not be enough ──
  {
    id: '2.21',
    draw(ctx, t, s) {
      falling(ctx, t, s);
    },
    out: { // the strip of light gets rough: it is the side of the matchbox
      k: 'fn', lead: 0.56, dur: 1.1,
      fn(ctx, u, before, after) {
        const go = s2(lin(0.08, 0.7, u));
        before(ctx);
        veil(ctx, '#11154a', s2(lin(0, 0.32, u)));
        faded(ctx, s2(lin(0.28, 0.66, u)), after);
        const quad = quadBetween(PALM_STRIP, ROUGH_SIDE, go);
        const step = Math.round(go * 16) / 16;
        faded(ctx, lin(0, 0.12, u) * (1 - lin(0.84, 1, u)), (c) => {
          halo(c, ...pointBetween(quad[0], quad[2], 0.5), 420, '#ffcf52', 0.5 * (1 - go), { grain: 0.2 });
          form(c, quad, mixHex('#ffcf52', '#4a2a34', step), sh(quad[0][0], 0, quad[1][0], 0, mixHex('#fff3b0', '#a8705c', step), 0.7));
        });
      },
    },
  },
  // ── 2.22 · something as small as a match ──
  {
    id: '2.22',
    draw(ctx, t, s) {
      const [something, small, lighting, match] = [s.w('something'), s.w('small'), s.w('lighting'), s.w('match')];
      matchHouse(ctx, t, { here: lin(s.a - 0.45, something - 0.02, t), open: 0.62 * s2(lin(something, small + 0.05, t)), hold: lin(small + 0.15, lighting + 0.05, t), up: lin(lighting + 0.1, match + 0.25, t) });
    },
    out: { // the night opens in the middle: above, the hand goes to its first match, and on "numb" the other one comes up from below
      k: 'fn', lead: 0.5, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0.06, 0.94, u));
        const open = 545 * s2(lin(0.1, 0.72, u));
        const rows = (c) => twoRows(c, t, { since: -1, hands: false, note: lin(s.b, s.b + 0.4, t) });
        matchHouse(ctx, t, { open: 0.62, here: 0 });
        within(ctx, (c) => c.rect(0, 540 - open, W, open), rows);
        const [x, y] = pointBetween([1217, 225.4 + 4 * Math.sin(1.7 * t)], [STRIKE_FROM.x, STRIKE_FROM.y], go);
        striker(ctx, t, x, y, { roll: mix(-22, STRIKE_FROM.roll, go), size: mix(560, 330, go), elbow: pointBetween([2650, -420], [STRIKE_FROM.x + 990, STRIKE_FROM.y + 577.5], s2(lin(0, 0.7, u))), big: mix(2.3, 2.55, go), light: Object.fromEntries(Object.keys(ROW_LIGHT).map((side) => [side, mix(NIGHT_LIGHT[side], ROW_LIGHT[side], go)])) });
        within(ctx, (c) => c.rect(0, 540 - Math.min(5, open), W, open + Math.min(5, open)), (c) => { // the lower row lies over the sleeve of the upper hand
          rows(c);
          const numb = lin(said(s, '2.23', 'numb'), said(s, '2.23', 'fingertips'), t);
          const come = 1 - s2(lin(0.3, 0.92, u));
          striker(c, t, STRIKE_FROM.x + 380 * come, 540 + 356 + 5 * numb * Math.sin(23 * t) + 620 * come, { roll: STRIKE_FROM.roll, numb });
        });
      },
    },
  },
  // ── 2.23 · numb fingertips take four times as long ──
  {
    id: '2.23',
    draw(ctx, t, s) {
      const [numb, tips, four, long] = [s.w('numb'), s.w('fingertips'), s.w('four'), s.w('long')];
      twoRows(ctx, t, { since: t - numb - STRIKES, lit: t < long ? null : t - long, numb: lin(numb, tips, t), times: lin(four - 0.1, four + 0.4, t), note: lin(s.a, s.a + 0.4, t) });
      testNote(ctx, lin(four + 0.1, four + 0.5, t));
    },
    out: { // the two flames move into two glasses
      k: 'fn', lead: 0.62, dur: 1.1,
      fn(ctx, u, before, after, t) {
        const go = s2(lin(0.06, 0.72, u));
        before(ctx);
        veil(ctx, '#0c0f38', s2(lin(0, 0.4, u)));
        if (u >= 0.96) { after(ctx); return; }
        const seen = s2(lin(0.4, 0.84, u));
        if (seen > 0) { // on a page, or the joints of the hand shimmer through
          const [glasses, c] = page('s2a glasses');
          sharpEyes(c, t, { flames: false }); // its flames are these two
          faded(ctx, seen, (q) => q.drawImage(glasses, 0, 0, W, H, 0, 0, W, H));
        }
        [[STICKS[0], 222, 88], [STICKS[0] - 74, 706, 88]].forEach(([x, y, h], i) => faded(ctx, lin(0, 0.12, u), (c) => nearFlame(c, mix(x, 840 + (i ? 1 : -1) * 346, go), mix(y, 557, go) - 60 * Math.sin(Math.PI * go) * (i ? 0.6 : 1), mix(h, 198, go) * mix(0.8, 1, lin(0, 0.2, u)), { t: t + mix(i ? 0 : x, 0.02 * i, s2(lin(0.1, 0.8, u))), glow: lin(0, 0.3, u) * (1 - s2(lin(0.6, 0.94, u))) })));
      },
    },
  },
  // ── 2.24, 2.25 · the eyes are fine, the touch is gone ──
  {
    id: '2.24',
    draw(ctx, t, s) {
      goneOut(ctx, t, s);
    },
  },
  {
    id: '2.25',
    draw(ctx, t, s) {
      goneOut(ctx, t, s);
    },
    out: { // the smoke clears. It is your hand, warm and smooth
      k: 'fn', lead: 0.5, dur: 1.3,
      fn(ctx, u, before, after, t, s) {
        const go = s2(lin(0.12, 0.8, u));
        const light = s2(lin(0.18, 0.62, u));
        if (go <= 0) before(ctx);
        else if (light < 1) sharpEyes(ctx, t, { rise: 1, up: 760 * go, dark: 1 });
        faded(ctx, light, (c) => ringing(c, t, s, false));
        const [x, y, size] = [mix(1250, YOURS.x, go), mix(800 + 4 * Math.sin(1.3 * t), YOURS.y + 5 * Math.sin(1.2 * t), go), mix(520, YOURS.size, go)];
        const bones = { side: 'right', pose: POSE.open, yaw: mix(8, YOURS.yaw, go), roll: mix(8, YOURS.roll, go), elbow: [mix(1420, 330, go), 1900] };
        if (go > 0) faded(ctx, 1 - lin(0.2, 0.5, u), (c) => tipSmoke(c, x, y, size, bones, sinceOut(t, s)));
        if (go > 0) changeHand(ctx, x, y, size, s2(lin(0.12, 0.76, u)), {
          from: { look: TESTED }, to: { look: WHO.you.look }, edge: null, ...steady(bones),
          l: mix(0.7, 0.05, go), r: mix(0.15, 1, go), top: mix(0.3, 0.45, go), shade: mix(0.85, 0.9, go),
        });
        const thick = Math.sin(Math.PI * u) ** 1.5;
        for (let i = 0; i < 5; i++) halo(ctx, x + 190 * Math.sin(2.4 * i + 1.3 * t), y - 0.55 * size + 90 * Math.cos(1.9 * i) - 240 * u, 280 + 40 * i, '#b9b6e4', 0.4 * thick, { grain: 0.35 });
        faded(ctx, lin(0.8, 0.96, u), after);
      },
    },
  },
  // ── 2.26, 2.27 · your hand is full of light, his has five points ──
  {
    id: '2.26',
    draw(ctx, t, s) {
      ringing(ctx, t, s);
    },
  },
  {
    id: '2.27',
    draw(ctx, t, s) {
      ringing(ctx, t, s);
    },
    out: { // his hand leaves, yours opens again and sinks onto fur
      k: 'fn', lead: 0.2, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const go = s2(u);
        ringing(ctx, t, s, false, 1 - lin(0.06, 0.36, u));
        warmRings(ctx, t, { purr: t - s.b - 0.76, near: 0, lies: false, room: s2(lin(0.18, 0.62, u)), rise: 760 * (1 - s2(lin(0.08, 0.8, u))) });
        const { pose, roll } = lastMove(s, t);
        const on = strokingHand(Math.sin((2 * Math.PI * t) / 0.86));
        const [ex, ey] = [mix(330, ON_FUR.elbow[0], go) - 700 * Math.sin(Math.PI * go), mix(1900, ON_FUR.elbow[1], go)];
        const at = [mix(YOURS.x, ON_FUR.x, go), mix(YOURS.y + 5 * Math.sin(1.2 * t), ON_FUR.y - 3 * Math.sin((2 * Math.PI * t) / 0.86), go) - 60 * Math.sin(Math.PI * go), mix(YOURS.size, ON_FUR.size, go)];
        const options = {
          look: on.look, side: 'right', pose: mixPose(pose, on.pose, s2(lin(0, 0.7, go))), yaw: mix(YOURS.yaw, on.yaw, go), roll: mix(YOURS.roll + roll, on.roll, go), pitch: mix(0, on.pitch, go), elbow: [ex, ey],
          l: mix(0.05, on.l, go), r: mix(1, on.r, go), top: mix(0.45, on.top, go), shade: mix(0.9, on.shade, go),
        };
        hand(ctx, ...at, options);
        faded(ctx, 1 - lin(0.12, 0.5, u), (c) => lightUnderSkin(c, ...at, options, t, shaking(t, s)));
      },
    },
  },
  // ── 2.28 · what your hand feels, no camera can film ──
  {
    id: '2.28',
    draw(ctx, t, s) {
      warmRings(ctx, t, { purr: t - s.a - 0.76, near: lin(s.w('no') - 0.55, s.w('camera') + 0.1, t) });
    },
    out: joins['2.28'],
  },
];
