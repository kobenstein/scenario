// Part 1a, 1.01 to 1.34: Turing is the person inside. What a robot at your door really brings along.
import { at, bk, c3i, c3o, clamp, closeInto, form, glide, H, halo, kf, lin, mix, mixHex, morph, P, q4, ring, s2, scaled, sh, spring, type, W, xo } from '../../../../bausatz/index.mjs';
import {
  barsOnScreen, bathhouse, betweenThem, brochureAt, brochureCover, CHEST, CLOSE, coneOfLight, footprints, fortyHatches, fromTheBowl, frontTwo, headPast, headRadius, heap, heat, heatPicture, heatScale, HOLE, hugAndHill, humanInside, inside, laterVisit, laundress, laundromat, lightSweep, looseHead, nameTag, NEAR, nearScrub, onPage, onScreen, onThePath, onTheTiles, overTheRim, PORT, reader, rect, REST, rolling, scaleParts, splitAt, sweepAt, theShow, theVan, through, thrownSock, tilesTurn, tipOver, twoAndTwo, washOver, wetSlab, YOU,
} from '../lib/s1a_parts.mjs';
import { ARM } from '../lib/robot.mjs';
import { brush } from '../lib/things.mjs';


/** When a word is said, the first time from the start of a row on. The same whoever asks, so two shots can paint one picture. */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

// ── 1.01 to 1.03: the thumbnail ──
function person(ctx, t, s) {
  const [isnt, person, steering, think] = [said(s, '1.01', "isn't"), said(s, '1.02', 'person'), said(s, '1.02', 'steering'), said(s, '1.03', 'think')];
  const read = s.r('1.03');
  const v = t - isnt;
  const off = v - 0.42; // from here on the tag falls
  const back = s2(lin(isnt + 0.36, person - 0.02, t)); // the way back, until the picture of the thumbnail stands
  const hand = s2(lin(steering, steering + 0.32, t));
  const his = s2(lin(steering + 4 / 30, steering + 4 / 30 + 0.62, t));
  const swing = (late) => Math.sin((t - read - late) * 7) * s2(lin(read + late, read + late + 0.4, t));
  const fall = Math.max(0, off);
  // he looks after the tag, then down to you, and when the man waves at you he glances at his own hand
  const eyes = glide(t, [[isnt - 0.1, [0, 0]], [isnt + 0.3, [0, 5]], [isnt + 1.15, [3, 12]], [person - 0.2, [0, 10]], [person + 0.35, [0, 0]], [steering + 0.1, [0, 0]], [steering + 0.5, [9, 6]], [read, [2, 3]], [read + 0.5, [0, 7]]]);
  const blink = Math.max(...[s.a + 0.55, person - 0.42, read + 0.95].map((at_) => Math.max(0, 1 - Math.abs(t - at_) / 0.1)));
  humanInside(ctx, t, {
    cam: { x: 0, y: mix(CLOSE.y, 0, back), z: Math.exp(mix(Math.log(CLOSE.z), 0, back)) },
    seam: s2(lin(isnt + 0.35, person - 0.15, t)), open: spring(t - person + 0.05, 1.5, 5.5), light: s2(lin(person, person + 0.4, t)), down: s2(lin(person + 0.12, person + 0.85, t)),
    hand, his, wave: swing(0), sway: swing(4 / 30), eyes, blink, text: [xo(lin(person - 0.05, person + 0.6, t)), xo(lin(steering - 0.05, steering + 0.6, t))],
    tag: off > 1.42 ? null : (c) => nameTag(c, CHEST.x + (150 * Math.sin(fall * 4.4) * lin(0, 0.3, fall) + 60 * fall) / CLOSE.z, CHEST.y + (30 * fall + 336 * fall ** 1.95) / CLOSE.z, CHEST.w, { // by then it lies behind the edge
      curl: s2(lin(0, 0.5, v)), tilt: 0.42 * Math.sin(fall * 4.4), flat: 1 - 0.55 * Math.sin(fall * 5.2) ** 2, lift: (14 * s2(lin(0.1, 0.42, v)) + 60 * fall) / CLOSE.z,
    }),
    you: (c) => reader(c, ...YOU, t, { turned: s2(lin(read + 0.02, think + 0.05, t)), l: 0.8, r: 0.8, shade: 0.35 }),
  });
}

/** The brochure comes towards us, its cover flips to the left, and what is printed over both pages is the next picture */
const brochureOpens = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after) {
    const [bx, by, bw, bh] = brochureAt(...YOU);
    const grow = s2(lin(0, 0.96, u));
    const k = Math.exp(mix(Math.log(bh), Math.log(H), grow)); // height of the brochure now
    const flip = s2(lin(0.3, 0.95, u)) * Math.PI;
    const [w, x0] = [k * (W / 2 / H), mix(bx + bw / 2 - bh * (W / 4 / H), W / 2, grow)];
    const y0 = mix(by, 0, grow);
    const z = Math.min(9, k / bh);
    scaled(ctx, x0, y0, z, (c) => { c.translate(-(bx + bw / 2 - bh * (W / 4 / H)), -by); before(c); });
    if (u <= 0.04) return;
    const sheet = onPage('brochure', after);
    const half = W / 2;
    if (flip > 0.02) ctx.drawImage(sheet, half, 0, half, H, x0, y0, w, k);
    const lean = Math.cos(flip);
    const skew = 0.1 * Math.sin(flip) * k; // the edge that comes towards us is taller
    const page = (picture, sx, side) => { // the flap in strips, taller towards its free edge
      const n = 24;
      for (let i = 0; i < n; i++) {
        const [a, b] = [i / n, (i + 1) / n];
        const [xa, xb] = [x0 + w * lean * a, x0 + w * lean * b];
        const [srcA, srcW] = [side > 0 ? sx + (a * picture.width) / side : half * (1 - b), side > 0 ? picture.width / n : half / n];
        const tall = k + 2 * skew * b;
        ctx.drawImage(picture, srcA, 0, srcW, H, Math.min(xa, xb) - 0.5, y0 - (tall - k) / 2, Math.abs(xb - xa) + 1, tall);
      }
      if (Math.sin(flip) > 0.02) { ctx.save(); ctx.fillStyle = `rgba(8,14,60,${0.45 * Math.sin(flip)})`; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w * lean, y0 - skew); ctx.lineTo(x0 + w * lean, y0 + k + skew); ctx.lineTo(x0, y0 + k); ctx.fill(); ctx.restore(); }
    };
    if (lean > 0.01) page(brochureCover(), 0, 1); else if (lean < -0.01) page(sheet, 0, -1);
  },
};

// ── 1.04, 1.05: a better dishwasher ──
const turntable = (t, s) => glide(t, [[s.r('1.04') - 0.5, 1.35], [said(s, '1.04', 'dishwasher') + 0.05, 0.36], [s.r('1.06') + 1, 0.2]]);
function show(ctx, t, s) {
  const [hear, home, picture, know] = [said(s, '1.04', 'hear'), said(s, '1.04', 'home robot'), said(s, '1.04', 'picture'), said(s, '1.05', 'know')];
  const on = 0.12 + 0.88 * s2(lin(home - 0.06, home + 0.24, t));
  const near = q4(lin(s.r('1.05') - 0.25, know + 0.65, t));
  const up = s.r('1.05') - 0.61; // the letters have been read, up they go: the camera would cut them off at the left edge
  theShow(ctx, t, {
    lampOn: s2(lin(hear - 0.3, hear + 0.2, t)), letters: on, price: [0, 1, 2, 3].map((i) => s2(lin(0, 0.12, t - picture + 0.1 - 0.13 * i))),
    yaw: turntable(t, s),
    polish: 0.75 * (t - s.a), near,
    lifted: c3i(lin(up, up + 0.8, t)) - 0.02 * Math.sin(Math.PI * lin(up - 0.3, up + 0.12, t)),
    stick: xo(lin(know - 0.12, know + 0.3, t)), sign: ['what', 'can', 'do'].map((word) => s2(lin(said(s, '1.05', word) - 0.03, said(s, '1.05', word) + 0.3, t))),
  });
}

/** The three bars grow until they are the whole picture, then they draw together into the scale of the heat camera. One after the other, so nothing stands still in between */
const barsToScale = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const from = barsOnScreen(1, turntable(t, s), t);
    const full = [0, 1, 2].map((i) => rect(-40, (i * H) / 3, W + 40, ((i + 1) * H) / 3 + 1));
    const to = scaleParts();
    const [open, close] = [(i) => s2(lin(0.04 * i, 0.41 + 0.04 * i, u)), (i) => s2(lin(0.5 + 0.035 * i, 0.86 + 0.035 * i, u))]; // all three lie over the whole picture at .5, there it changes behind them
    if (u < 0.5) before(ctx); else after(ctx);
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, u); // they lie on the printed ones
    [0, 2, 1].forEach((i) => {
      const line = u < 0.5 ? morph(from[i], full[i], open(i)) : morph(full[i], to[i], close(i));
      const end = [heat(0.33), heat(0.6), heat(0.86)][i];
      form(ctx, line, mixHex(['#2450b8', '#7a5cc8', '#f2a63a'][i], end, Math.round(close(i) * 16) / 16), sh(0, line[0][1], 0, mix(line[0][1], line[3][1], 0.7), '#ffffff', 0.3 * (1 - close(i))));
    });
    ctx.restore();
    if (u > 0.86) { ctx.save(); ctx.globalAlpha *= lin(0.86, 1, u); heatScale(ctx); ctx.restore(); }
  },
};

// ── 1.06: what no machine does ──
function warm(ctx, t, s) {
  const [dish, anyone, feel, robot, felt] = ['dishwasher', 'anyone', 'feel', 'customer', 'felt'].map((word) => said(s, '1.06', word));
  heatPicture(ctx, t, {
    machine: s2(lin(dish - 0.1, dish + 0.9, t)), place: lin(robot - 0.5, robot + 0.4, t), felt: s2(lin(feel, felt - 0.08, t)), // from her chest outwards, on "felt" she is warm all over and stays so for a second
    ...((p) => ({ pan: p[0], zoom: p[1] }))(glide(t, [[s.a - 0.5, [-515, 1.3]], [anyone, [-490, 1.32]], [robot + 0.15, [350, 1.03]], [felt, [350, 1.05]], [s.b + 0.5, [330, 1.09]]])), // the second pair only comes into the picture with the pan
  });
}

// ── 1.07 to 1.14: it scrubs, and three times the head falls off ──
const work = (t, from, to) => s2(lin(from, from + 0.25, t)) * (1 - s2(lin(to - 0.12, to, t)));
const laterCam = (t, s) => { const [slow, e] = [said(s, '1.08', 'slow'), s.r('1.09')]; return { x: mix(-14, 26, lin(s.r('1.07'), e, t)), y: mix(6, 0, lin(s.r('1.07'), e, t)), z: mix(1.03, 1.07, s2(lin(slow - 0.5, e + 0.5, t))) }; };
/** "It's slow work": he scrubs on and on in the same beat, and meanwhile the sun wanders through the whole bath */
function later(ctx, t, s) {
  const [visit, slow, e] = [said(s, '1.07', 'later visit'), said(s, '1.08', 'slow'), s.r('1.09')];
  const sun = kf(t, [[s.a - 0.5, 0], [s.r('1.08') - 0.1, 0.13, lin01], [e + 0.35, 0.94, s2]]);
  laterVisit(ctx, t, { cam: laterCam(t, s), suds: lin(s.a + 0.2, e + 0.3, t) ** 0.8, sun, late: s2(lin(slow - 0.1, e + 0.3, t)), rub: t - s.a, letters: lin(visit - 0.05, visit + 0.95, t) });
}
const lin01 = (x) => x;
const pushes = (x) => x ** 1.5;
/** How crooked the head sits, v = seconds since it was put on again */
const settles = (v) => s2(lin(0, 0.2, v)) * (1 + 0.6 * ring(v, 3.2, 4));

/** Where the brush is on the bowl while he scrubs, m = seconds of it, force 0..1 */
const scrubbed = (m, force) => [NEAR.tip[0] + 16 * force * Math.sin(m * 21), NEAR.tip[1] + 62 * force * Math.sin(m * 15)];
const near = (ctx, t, s) => nearScrub(ctx, t, scrubbing(t, s));
/** Everything of 1.09 and 1.10 at the second t, for nearScrub() */
function scrubbing(t, s) {
  const [takes, starts, scrub, falls, gone] = [said(s, '1.09', 'toilet brush'), said(s, '1.09', 'starts'), said(s, '1.09', 'scrub'), said(s, '1.09', 'falls'), said(s, '1.09', 'off')];
  const [pokes, back, on] = [said(s, '1.10', 'pokes'), said(s, '1.10', 'back'), said(s, '1.10', 'on')];
  const m = t - starts;
  const force = 0.8 * work(t, starts - 0.1, falls + 0.22) * (1 + 0.35 * lin(scrub, falls, t));
  const drop = t - falls;
  const clack = gone + 0.06;
  let head = null;
  if (drop > 0 && t < on - 0.02) { // it flies, hits the tiles, hops once and lies
    const T1 = clack - falls;
    const [x1, y1] = NEAR.floor;
    const f = clamp(drop / T1);
    const hop = t - clack;
    const [x0, y0] = NEAR.tip;
    head = { x: mix(x0, x1 - 70, f) + 70 * c3o(lin(0, 0.5, hop)), y: hop < 0 ? y0 - 130 * f + (y1 - y0 + 130) * f * f : y1 - 58 * Math.max(0, Math.sin(Math.PI * lin(0, 0.24, hop))) - 14 * Math.max(0, Math.sin(Math.PI * lin(0.24, 0.38, hop))), angle: NEAR.angle - 7.1 * f - 0.72 * c3o(lin(0, 0.5, hop)), near: hop < 0 ? f ** 2 : 1 };
  }
  // the bare handle: it stops, comes down, misses, comes again and hits
  const REST_ANGLE = NEAR.angle - 7.82 + 2 * Math.PI; // where the top of the lying head points
  const neck = [NEAR.floor[0] - 0.235 * NEAR.size * Math.cos(REST_ANGLE), NEAR.floor[1] - 0.235 * NEAR.size * Math.sin(REST_ANGLE)];
  const end = [NEAR.tip[0] - 0.235 * NEAR.size * Math.cos(NEAR.angle), NEAR.tip[1] - 0.235 * NEAR.size * Math.sin(NEAR.angle)];
  const off = drop > 0 && t < on;
  let [tip, angle, loose] = [scrubbed(Math.max(0, m), force), NEAR.angle, 0];
  if (off) {
    const still_ = [end[0] + 62 * force * Math.sin(m * 15) * 0.2, end[1] + 62 * force * Math.sin(m * 15)];
    const way = kf(t, [[gone, still_, lin01], [gone + 0.35, [end[0] + 60, end[1] - 70], s2], [pokes - 0.14, [neck[0] - 130, neck[1] - 170]], [pokes + 0.13, [neck[0] - 86, neck[1] + 6], s2], [back - 0.04, [neck[0] - 74, neck[1] - 120], s2], [on, neck, pushes]]);
    tip = t < gone ? still_ : way;
    angle = kf(t, [[gone, NEAR.angle], [pokes - 0.1, NEAR.angle - 1.2], [on - 0.04, REST_ANGLE, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.14, on + 0.85, t));
    const shake = ring(t - on, 5, 7);
    tip = [mix(NEAR.floor[0], NEAR.tip[0] + 90, up), mix(NEAR.floor[1], NEAR.tip[1] - 40, up) + 8 * shake];
    angle = mix(REST_ANGLE, NEAR.angle, up);
    loose = settles(t - on);
  }
  // it stands in its holder next to the toilet, the hand closes round it and lifts it out
  const reach = 1 - s2(lin(takes - 0.36, takes + 0.02, t));
  const lifting = t < starts - 0.08 && t < falls;
  if (lifting) {
    tip = kf(t, [[takes + 0.06, NEAR.cup], [takes + 0.18, [NEAR.cup[0], NEAR.cup[1] + 9], s2], [takes + 0.62, [NEAR.cup[0] + 8, 552], s2], [starts - 0.08, scrubbed(Math.max(0, m), force), s2]]);
    angle = kf(t, [[takes + 0.5, Math.PI / 2], [starts - 0.08, NEAR.angle, s2]]);
  }
  const upright = lifting ? 1 - (angle - Math.PI / 2) / (NEAR.angle - Math.PI / 2) : 0;
  return {
    tip, elbow: [900, mix(-470, -210, upright)],
    angle, off, loose, head, heap: s2(lin(starts, falls, t)) * 0.95, open: reach, strokes: [lin(clack - 0.02, clack + 0.26, t)],
    cam: { x: mix(-20, 14, lin(s.r('1.09'), s.r('1.11'), t)), y: 5 * ring(t - clack, 7, 12) + 40 * s2(lin(falls, pokes, t)) - 130 * s2(lin(takes + 0.1, takes + 0.6, t)) * (1 - s2(lin(takes + 0.75, starts + 0.15, t))), z: mix(1.1, 1.06, s2(lin(starts, falls, t))) + 0.05 * s2(lin(falls + 0.1, pokes, t)) },
  };
}

function bowl(ctx, t, s) {
  const [scrubs, falls, gone, again] = [said(s, '1.11', 'scrubs'), said(s, '1.11', 'falls'), said(s, '1.11', 'off'), said(s, '1.11', 'again')];
  const [pokes, back, on] = [said(s, '1.12', 'pokes'), said(s, '1.12', 'back'), said(s, '1.12', 'on')];
  const [SIZE, ANGLE] = [520, 1.0]; // the hand comes from the upper left, so his face stays free
  const m = t - scrubs;
  const force = work(t, scrubs - 0.35, falls + 0.18);
  const at_ = [990 + 128 * force * Math.sin(m * 11), 792 + 55 * force * Math.cos(m * 11)];
  const lie = [770, 838];
  const pressed = s2(lin(back, on, t)); // under the push it turns the way the hand holds it
  const lying = { x: lie[0], y: lie[1], size: SIZE * mix(1.16, 1, pressed), angle: 1.15, tilt: mix(34, 58.76, pressed) };
  let head = null;
  const drop = t - falls;
  if (drop > 0 && t < on) {
    const f = clamp(drop / (gone + 0.02 - falls));
    const back_ = xo(lin(gone + 0.02, gone + 0.55, t));
    const big = Math.exp(mix(0, Math.log(5.4), f * f)); // right onto the lens
    head = f < 1 ? { x: mix(at_[0], 900, f), y: mix(at_[1], 560, f), size: SIZE * big, angle: ANGLE + 2.6 * f, tilt: mix(58.76, 84, f), front: true }
      : { x: mix(900, lying.x, back_), y: mix(560, lying.y, back_) - 60 * Math.sin(Math.PI * back_), size: mix(SIZE * 5.4, lying.size, back_), angle: mix(ANGLE + 2.6, lying.angle, back_), tilt: mix(84, lying.tilt, back_), front: true };
  }
  const [dx, dy] = [Math.cos(lying.angle), Math.sin(lying.angle)];
  const neck = [lie[0] - 0.22 * SIZE * dx, lie[1] - 0.22 * SIZE * dy];
  const SHORT = 0.122 * SIZE; // the handle points at us: so far from the middle of the head it ends in the picture
  const plug = [lie[0] - SHORT * dx, lie[1] - SHORT * dy];
  const end = [at_[0] - SHORT * Math.cos(ANGLE), at_[1] - SHORT * Math.sin(ANGLE)];
  let [tip, angle, loose] = [at_, ANGLE, 0.5];
  const off = drop > 0 && t < on;
  if (off) {
    tip = kf(t, [[falls, end, lin01], [gone + 0.3, [end[0] - 40, end[1] - 70]], [pokes - 0.25, [neck[0] - 110 * dx, neck[1] - 170 * dy], s2], [back + 0.02, [neck[0] - 90 * dx, neck[1] - 120 * dy], s2], [on, plug, pushes]]);
    angle = kf(t, [[gone, ANGLE], [pokes, 1.42, s2], [on - 0.05, lying.angle, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.12, on + 0.8, t));
    tip = [mix(lie[0], 960, up), mix(lie[1], 742, up) + 8 * ring(t - on, 5, 7)];
    angle = mix(lying.angle, 0.98, up);
    loose = settles(t - on);
  }
  fromTheBowl(ctx, t, { tip, angle, yaw: 126, size: SIZE, off, loose, head, strokes: [1, lin(again - 0.05, again + 0.22, t)], cam: { x: mix(-12, 12, lin(s.a, s.b, t)), y: 5 * ring(t - gone, 7, 9), z: mix(1.08, 1.03, s2(lin(s.a, falls, t))) } });
}

const tilesCam = (s, t) => ({ x: mix(-10, 16, lin(s.a, s.b, t)), y: 0, z: mix(1.035, 1.06, s2(lin(s.a, s.b, t))) });
const elbow = [-560, 330];
/** From the word "on" on the brush is whole again and he holds it up */
const whole = (t, s) => {
  const on = said(s, '1.14', 'on');
  const [lie, up] = [rolling(1), q4(lin(on + 0.1, on + 1.0, t))];
  return { size: lie.size, elbow, off: false, loose: settles(t - on), angle: mix(REST, 0.1, up), tip: [mix(lie.x, 1400, up), mix(lie.y, 430, up) + 8 * ring(t - on, 5, 7)] };
};
function tilesAndHead(ctx, t, s) {
  const [falls, gone, time] = [said(s, '1.13', 'falls'), said(s, '1.13', 'off'), said(s, '1.13', 'time')];
  const [pokes, back, on] = [said(s, '1.14', 'pokes'), said(s, '1.14', 'back'), said(s, '1.14', 'on')];
  const roll = 1 - (1 - lin(gone - 0.05, time + 0.3, t)) ** 1.9; // it comes off on "falls", hits the floor on "off" and rolls to us
  const hop = t < gone + 0.2 ? 0.26 * Math.sin(Math.PI * lin(gone, gone + 0.2, t)) : 0.08 * Math.sin(Math.PI * lin(gone + 0.2, gone + 0.33, t));
  const lie = rolling(1);
  const crawl = s2(lin(gone + 0.35, pokes - 0.02, t));
  const pace = Math.sin((t - gone) * 13) * Math.sin(Math.PI * crawl);
  const [x0, y0, h0] = [560, 742, 560];
  const him = {
    x: mix(x0, -306, crawl), y: mix(y0, 838, crawl) - 14 * Math.abs(pace), h: mix(h0, 1050, crawl), near: crawl, yaw: mix(38, 26, crawl), far: mix(3400, 1500, crawl), eye: mix(430, 260, crawl),
    fours: s2(lin(0, 0.42, crawl)), bow: 0.5 * (1 - s2(lin(0, 0.3, crawl))) * s2(lin(falls - 0.4, falls, t)) + 0.35 * (1 - crawl) * (1 - s2(lin(falls - 0.03, falls + 0.27, t))), nod: mix(-0.3, 1.2, crawl), turn: mix(0.25, -0.3, crawl), tilt: 0.3 * crawl, lean: 0.05 * pace, // on all fours he looks up at the brush head, both eyes in the visor
    // the bare handle goes down to the floor with his hand, then the other hand, which is out of the picture by now, pulls it away to poke with it
    right: ((holds) => ({ mix: [{ ...ARM.show, holds }, { floor: [172, 34], fingers: [-0.15, 0, 1], palm: [0, 1, 0], elbow: [0.6, -0.2, -1], hand: 'fist', holds }, s2(lin(0.03, 0.4, crawl))] }))((c) => { const pulled = lin(pokes - 0.72, pokes - 0.48, t) ** 2; if (pulled < 1) brush(c, 0, -92 - 1100 * pulled, 318, { roll: -90, off: t >= falls, loose: 1 }); }),
  };
  const size = lie.size;
  const [ax, ay] = [Math.cos(REST), Math.sin(REST)];
  const neck = [lie.x - 0.235 * size * ax, lie.y - 0.235 * size * ay];
  let poke = null;
  if (t > pokes - 0.66 && t < on) poke = { size, elbow, off: true, angle: kf(t, [[pokes - 0.66, REST - 0.72], [on - 0.05, REST, s2]]), tip: kf(t, [[pokes - 0.66, [neck[0] - 1960, neck[1] - 560]], [pokes + 0.04, [neck[0] - 60, neck[1] - 70], s2], [back - 0.08, [neck[0] - 120 * ax, neck[1] - 120 * ay], s2], [on, neck, pushes]]) };
  if (t >= on) poke = whole(t, s);
  onTheTiles(ctx, t, {
    roll: t < falls ? null : t < on ? roll : null, drop: t < gone ? { from: [865, 351, 83, 11.97], u: lin(falls, gone, t) } : null, hop, wob: 0.05 * ring(t - time - 0.24, 2.2, 3), him, poke, strokes: [1, 1, lin(time - 0.1, time + 0.18, t)],
    cam: tilesCam(s, t),
  });
}

// ── 1.15, 1.16: annoyance, and the hand that wipes ──
const line = (x) => x;
const fistCam = (s, t) => { const but = said(s, '1.16', 'But') - 0.1; const u = s2(lin(but, but + 0.75, t)); return { x: mix(mix(-40, -24, lin(s.a, but, t)), 0, u), y: 0, z: mix(mix(1.2, 1.29, lin(s.a - 0.4, but, t)), 1.03, u) }; };
function slab(ctx, t, s) {
  const [some, rage, but, wipe, felt, fond, thanks] = [said(s, '1.15', 'some'), said(s, '1.15', 'annoyance'), said(s, '1.16', 'But'), said(s, '1.16', 'wipe'), said(s, '1.16', 'felt'), said(s, '1.16', 'fond'), said(s, '1.16', 'gratitude')];
  const far = [wipe + 0.08, wipe + 1.3]; // the far stroke
  const near = [fond - 0.72, thanks + 0.5]; // the near one, it leaves the quote behind it
  const u = s2(lin(...far, t)) + s2(lin(far[1] - 0.02, far[1] + 0.42, t)) + s2(lin(...near, t));
  const lies = s2(lin(but - 0.02, but + 0.34, t));
  const shiver = 5 * s2(lin(some, rage, t)) * (1 - lin(but - 0.1, but + 0.1, t));
  const over = s2(lin(but + 0.18, far[0], t)); // it lifts the cloth over to the right
  const start = sweepAt(0);
  const rub = s2(lin(far[1] + 0.45, far[1] + 0.6, t)) * (1 - s2(lin(near[0] - 0.12, near[0], t))); // one place he rubs twice
  const wiping = sweepAt(u);
  const place = u > 0 ? [wiping.x + 20 * rub * Math.sin((t - far[1]) * 11), wiping.y + 13 * rub * Math.cos((t - far[1]) * 11)]
    : [mix(mix(880, 900, lies), start.x, over) + shiver * Math.sin(t * 61), mix(mix(410, 640, lies), start.y, over) + shiver * Math.sin(t * 47)];
  const speed = (sweepAt(u).x - sweepAt(Math.max(0, u - 0.02)).x) / 40;
  wetSlab(ctx, t, {
    clench: mix(0.62 + 0.38 * bk(lin(rage - 0.16, rage + 0.2, t), 1.8) + 0.04 * Math.sin((t - rage) * 9) * lin(rage + 0.2, rage + 0.4, t), 0, lies), lies, gush: t - rage, u, place,
    drag: clamp(speed, -1, 1), lift: Math.sin(Math.PI * over) * (u > 0 ? 0 : 1), heart: s2(lin(felt - 0.2, felt + 0.4, t)), stir: 1 - xo(lin(wipe + 0.2, wipe + 1.9, t)),
    quote: (c) => {
      type(c, '“fond', 250, 792, { size: 196, italic: true, color: '#fff6df' });
      type(c, 'gratitude”', 660, 792, { size: 196, italic: true, color: '#fff6df' });
      type(c, 'A CUSTOMER · MIT TECHNOLOGY REVIEW, 2026', 280, 870, { size: 27, font: 'sans', weight: 700, sp: 2.2, color: '#dfe7ff' });
    },
    cam: fistCam(s, t),
  });
}

// ── 1.17 to 1.19: nobody feels a dishwasher trying ──
function tries(ctx, t, s) {
  const [dish, feel, someone, trying, sombody, was] = [said(s, '1.17', 'dishwasher'), said(s, '1.18', 'feel'), said(s, '1.18', 'someone'), said(s, '1.18', 'trying'), said(s, '1.19', 'somebody'), said(s, '1.19', 'was')];
  const slip = 0.05 * Math.sin(Math.PI * lin(sombody - 0.1, sombody + 0.35, t));
  hugAndHill(ctx, t, {
    beep: t < dish ? 0 : 0.5 + 0.5 * Math.cos((t - dish) * 7), ooze: lin(dish + 0.1, was, t), let: s2(lin(feel - 0.35, feel + 0.35, t)),
    strokes: [feel, feel + 0.25, someone].map((at_) => lin(at_ - 0.04, at_ + 0.2, t)), slopes: s2(lin(someone, trying + 0.1, t)), rise: s2(lin(trying - 0.12, trying + 0.35, t)),
    way: 0.02 + 0.98 * s2(lin(trying + 0.2, s.b + 0.6, t)) - slip, warm: s2(lin(was - 0.05, was + 0.75, t)),
    cam: ((u) => ({ x: mix(mix(-300, -262, lin(s.a, feel, t)), 40, u), y: mix(70, 0, u), z: mix(1.5, 1.07, u) }))(s2(lin(feel - 0.5, trying + 0.1, t))),
  });
}

// ── 1.20: nobody set foot in the home ──
function noFeet(ctx, t, s) {
  const [scrubs, without, foot] = [said(s, '1.20', 'scrubbed'), said(s, '1.20', 'without'), said(s, '1.20', 'foot')];
  footprints(ctx, t, {
    steps: 24 * lin(s.a - 0.35, without + 0.1, t), string: 1,
    line: (c) => {
      const a = lin(scrubs, scrubs + 0.6, t);
      if (a > 0) inside(c, rect(540, 730, W, 900), (q) => type(q, 'HUMAN FOOTPRINTS:', 570, 850 + 130 * (1 - xo(a)), { size: 116, color: P.cream }));
      const b = bk(lin(foot - 0.06, foot + 0.24, t), 1.8);
      if (b > 0) scaled(c, 1600, 812, b, (q) => type(q, '0', 0, 60, { size: 196, align: 'center', color: P.g1 }));
    },
    cam: { x: mix(-14, 20, lin(s.a, s.b, t)), y: 0, z: mix(1.03, 1.06, lin(s.a, s.b, t)) },
  });
}

// ── 1.21: the sentence that made no sense ──
function longAgo(ctx, t, s) {
  const [ago, sentence, sense] = [said(s, '1.21', 'long ago'), said(s, '1.21', 'sentence'), said(s, '1.21', 'made no sense')];
  const reading = kf(t, [[ago - 0.2, [1160, 668]], [sentence + 0.45, [1345, 660], s2], [sentence + 0.75, [1168, 672], s2], [sense + 0.3, [1300, 662], s2], [s.b + 0.6, [1330, 664], line]]);
  bathhouse(ctx, t, { reading, shrug: s2(lin(sense, sense + 0.35, t)) * (1 - 0.75 * s2(lin(sense + 0.95, sense + 1.4, t))), cam: { x: mix(-12, 2, lin(s.a, s.b, t)), y: 0, z: mix(1.025, 1.05, lin(s.a, s.b, t)) } });
}

// ── 1.22, 1.23: they are more than one ──
/** The cone opens from "doesn't" on, at "work" all five are in it */
const opening = (s) => [said(s, '1.22', "doesn't") - 0.35, said(s, '1.22', 'work') + 0.15];
const crewCam = (s, t) => { const open = s2(lin(...opening(s), t)); return { x: 0, y: mix(10, 0, open), z: mix(1.14, 1.03, open) }; };
const houseCam = (s, t) => ({ x: 0, y: 0, z: mix(1.03, 1.075, s2(lin(s.r('1.23'), s.r('1.24') + 0.4, t))) });
const bothCams = (s, t) => [crewCam(s, t), houseCam(s, t)];
function cone(ctx, t, s) {
  const opens = opening(s);
  const wide = s2(lin(...opens, t));
  coneOfLight(ctx, t, { wide, opens, cam: crewCam(s, t) });
  frontTwo(ctx, t, { near: 0, cams: bothCams(s, t), opens, wide });
}
function hill(ctx, t, s) {
  const [robots, people] = [said(s, '1.23', 'robots'), said(s, '1.23', 'two people')];
  twoAndTwo(ctx, t, { letters: [lin(robots - 0.1, robots + 0.5, t), lin(people - 0.12, people + 0.5, t)], cam: houseCam(s, t) });
}
function twoTwo(ctx, t, s) {
  hill(ctx, t, s);
  frontTwo(ctx, t, { cams: bothCams(s, t), opens: opening(s) });
}

// ── 1.24 to 1.27: the van ──
/** In the end the drum in the wheel stands exactly where the big glass of the laundromat will be */
const vanCam = (s, t) => { const down = s2(lin(s.r('1.27') - 0.45, said(s, '1.27', 'washes') + 0.1, t)); return { x: mix(mix(-24, 16, lin(s.a, s.r('1.27'), t)), -613.9, down), y: mix(0, 291.7, down), z: mix(1.035, 3.54, down) }; };
/** How far the van still has to roll */
const rolls = (s, t) => 1950 * (1 - lin(s.r('1.24') - 0.5, said(s, '1.24', 'driver') + 0.1, t)) ** 2.1;
/** 1.27: when the hand comes, throws the last sock in and shuts the glass door, in seconds of the film. The sounds lie on `shuts` and `starts` */
const laundryAt = (s) => {
  const [somebody, washes, socks_] = [said(s, '1.27', 'somebody'), said(s, '1.27', 'washes'), said(s, '1.27', 'socks')];
  return { opens: somebody + 0.17, comes: somebody + 0.37, throws: washes, lands: washes + 0.27, takes: washes + 0.17, shuts: washes + 0.4, starts: socks_, leaves: socks_ + 0.32, gone: socks_ + 0.8, angle: 112 };
};
function van(ctx, t, s) {
  const [driver, helper, door, answers, texts, washes] = [said(s, '1.24', 'driver'), said(s, '1.25', 'helper'), said(s, '1.25', 'door'), said(s, '1.26', 'answers'), said(s, '1.26', 'texts'), said(s, '1.27', 'washes')];
  const stop = driver + 0.1;
  const wash = laundryAt(s);
  const runs_ = t - wash.starts;
  const clock = runs_ > 0 ? t - 0.35 * Math.exp(-runs_ / 0.35) : wash.starts - 0.35; // it starts slowly, soon it runs as fast as ever
  const glass = (time) => wash.angle * bk(lin(wash.opens, wash.opens + 0.34, time), 1.1) * (1 - lin(wash.takes, wash.shuts, time) ** 1.7);
  const flies = lin(wash.throws, wash.lands, t);
  theVan(ctx, t, {
    gone: rolls(s, t), dip: ring(t - stop, 1.6, 4) + 0.7 * lin(stop - 0.5, stop, t) * (t < stop ? 1 : 0),
    driver: s2(lin(driver - 0.12, driver + 0.3, t)), door: xo(lin(helper - 0.3, helper + 0.35, t)), ramp: lin(helper - 0.1, helper + 0.18, t) ** 2 * (1 - 0.05 * Math.abs(ring(t - helper - 0.18, 4, 9))), helper: lin(helper + 0.2, door + 0.72, t), texts: s2(lin(answers - 0.25, answers + 0.35, t)), bubbles: t - texts + 0.08,
    drum: s2(lin(washes - 0.55, washes - 0.05, t)), suds: runs_, clock,
    laundry: { topFirst: true, still: 1 - s2(lin(wash.starts + 0.02, wash.starts + 0.5, t)), water: s2(lin(wash.starts, wash.starts + 0.6, t)), door: glass(t), without: flies < 1 ? 0 : -1, big: mix(1.5, 1, s2(lin(wash.starts, wash.starts + 0.5, t))) },
    over: (c) => { thrownSock(c, flies, { from: [235, 350], cam: vanCam(s, t) }); laundress(c, t, { ...wash, door: glass, cam: vanCam(s, t) }); }, names: [lin(driver - 0.05, driver + 0.4, t), 1, lin(answers - 0.05, answers + 0.4, t) + lin(s.r('1.27') - 0.5, s.r('1.27') - 0.12, t), lin(washes - 0.1, washes + 0.35, t)], // TEXTS is gone before the camera cuts it
    cam: vanCam(s, t),
  });
}

// ── 1.28 to 1.31: socks ──
const washCam = (s, t) => ({ x: mix(-10, 26, lin(s.a, s.b, t)), y: 0, z: mix(1.03, 1.07, s2(lin(s.a, s.b, t))) });
/** How many pairs of the 25 sit round the glass. Below 0 the first ones are on their way */
const pairsBy = (s, t) => { const [a, b] = [s.r('1.29') + 0.4, said(s, '1.29', 'twenty-five') + 0.35]; return t < a ? (25 * (t - a)) / (b - a) : 25 * lin(a, b, t) ** 0.9; };
/** "25 VISITS A WEEK" on the machine to the left, out 0..1 = it goes down again behind its own lines */
function visitsAWeek(c, t, s, out = 0) {
  const [visits, week] = [said(s, '1.29', 'visits'), said(s, '1.29', 'week')];
  const down = (late) => c3i(lin(late, late + 0.6, out));
  const first = s.r('1.29') + 0.42;
  const n = lin(first, first + 0.4, t); // it counts with the pairs that sit down, and on its word it is full
  if (n > 0) inside(c, rect(0, 180, 800, 610), (q) => type(q, String(Math.max(1, Math.min(25, Math.floor(pairsBy(s, t) + 0.4)))), 176, 590 + 440 * (1 - xo(n) + down(0.15)), { size: 440, color: P.g1 }));
  const v = lin(visits - 0.05, week + 0.2, t);
  if (v > 0) inside(c, rect(0, 620, 800, 750), (q) => type(q, 'VISITS A WEEK', 186, 722 + 120 * (1 - xo(v) + down(0)), { size: 92, color: P.cream }));
  const w = lin(first + 0.2, first + 0.6, t) * (1 - lin(0, 0.3, out)); // whose figure it is stands above it for as long as the figure does
  if (w > 0) { c.save(); c.globalAlpha *= w; type(c, 'COMPANY FIGURE', 190, 236, { size: 32, font: 'sans', weight: 700, sp: 3, color: '#dbe5ff' }); c.restore(); }
}
function laundryNight(ctx, t, s) {
  const [wear, socks] = [said(s, '1.28', 'wear'), said(s, '1.28', 'socks')];
  const step_ = (when) => 1 - (1 - lin(when - 0.55, when, t)) ** 2.6; // the feet slow down before they touch the tiles
  const tap = Math.sin(Math.PI * lin(socks + 0.5, socks + 0.82, t)) ** 2;
  const go = s.r('1.29') - 0.05;
  laundromat(ctx, t, {
    feet: [step_(wear + 0.02) - 0.045 * tap, step_(socks + 0.02)], leave: lin(go, go + 0.85, t), pairs: pairsBy(s, t),
    letters: (c) => visitsAWeek(c, t, s),
    cam: washCam(s, t),
  });
}
const wallCam = (s, t) => { const lot = said(s, '1.31', 'lot'); return { x: 0, y: 8 * ring(t - lot, 5, 6), z: mix(1.02, 1.045, s2(lin(s.r('1.30'), s.r('1.32'), t))) }; };
/** more = away, from, one: on the way back to the wall */
function goal(ctx, t, s, more = {}) {
  const [aim, thousand, lot] = [said(s, '1.30', 'aiming'), said(s, '1.30', 'thousand'), said(s, '1.31', 'lot')];
  const burst = t - lot + 0.1;
  fortyHatches(ctx, t, {
    lamp: (far) => s2(lin(0, 0.24, t - aim + 0.1 - 0.62 * far)), burst: burst > 0 ? burst : -1, // from hers on they start to run, the last ones on "thousand"
    letters: (c) => { const [a, b] = [lin(aim - 0.05, aim + 0.4, t), lin(thousand - 0.08, thousand + 0.45, t)]; inside(c, rect(74, 48, W - 74, 164), (q) => { if (a > 0) type(q, 'GOAL:', 592, 143 + 130 * (1 - xo(a)), { size: 100, color: P.cream }); if (b > 0) type(q, '1,000 A WEEK', 837, 143 + 130 * (1 - xo(b)), { size: 100, color: P.g1 }); }); },
    cam: wallCam(s, t), ...more,
  });
}

// ── 1.32 to 1.34: letting one in ──
const foldsOut = (t, s) => { const crew = said(s, '1.33', 'crew'); return (k) => s2(lin([crew - 0.3, crew - 0.08, s.r('1.34') - 0.15][k], [crew + 0.3, crew + 0.5, s.r('1.34') + 0.75][k], t)); };
function atTheDoor(ctx, t, s, out = 0) {
  const machine = said(s, '1.32', 'letting');
  onThePath(ctx, t, { out, gust: gustOf(t, s), rest: Math.max(0, t - s.r('1.32') - 0.35), step: s2(lin(machine - 0.1, machine + 0.9, t)), greets: greeting(t, s), open: foldsOut(t, s), wind: 0.35 + 0.65 * out, cam: doorCam(s, t) });
}
const greeting = (t, s) => { const [a, b] = [said(s, '1.32', 'machine') - 0.35, said(s, '1.33', 'crew') - 0.4]; return s2(lin(a, a + 0.5, t)) * (1 - s2(lin(b, b + 0.4, t))); };
const doorCam = (s, t) => ({ x: 0, y: 0, z: mix(1.03, 1.055, lin(s.a, s.r('1.34') + 3.2, t)) });

const DRUM = [1257, 449];
/** The middle of the head in nearScrub(). Put on crooked it lies 17 px further along the handle and 51 px beside it */
const middleOf = ({ tip: [x, y], angle, loose }) => { const [along, beside] = [17 * loose, 51 * loose]; return [x + along * Math.cos(angle) - beside * Math.sin(angle), y + along * Math.sin(angle) + beside * Math.cos(angle)]; };
const GOES = {
  // 1.07: from her warm chest on the fields turn over and are tiles
  tiles: { k: 'fn', lead: 0.45, dur: 1.05, fn: (ctx, u, before, after) => tilesTurn(ctx, u, before, after, { from: [920, 480], size: 120, wave: 0.24 }) },
  // 1.09: the light runs over the whole picture, behind it we are very near
  sunSweep: { k: 'fn', lead: 0.45, dur: 1.0, fn: (ctx, u, before, after) => lightSweep(ctx, u, before, after) },
  // 1.11: the head of the brush becomes the rim of the bowl. It sits crooked, so its middle is not on the axis of the handle
  brushToRim: { k: 'fn', lead: 0.42, dur: 1.05, fn: (ctx, u, before, after, t, s) => through(ctx, u, before, after, { from: ((n) => onScreen([...middleOf(n), 125], n.cam))(scrubbing(t, s)), to: [HOLE.x, HOLE.y, HOLE.r], edge: '#eef7f6' }) },
  // 1.13: the lens climbs over the rim of the bowl, down to the tiles
  rimToTiles: { k: 'fn', lead: 0.4, dur: 1.05, fn: (ctx, u, before, after) => overTheRim(ctx, u, before, after) },
  // 1.15: he holds up the brush that is whole again, its head comes right up to the lens and passes it
  brushPast: { k: 'fn', lead: 0.45, dur: 1.05, fn: (ctx, u, before, after, t, s) => {
    const { tip, size, angle, loose } = whole(t, s);
    headPast(ctx, u, before, after, { from: onScreen([...tip, headRadius(size)], tilesCam(s, t)), head: (c, x, y, r) => looseHead(c, x, y, size * (r / headRadius(size)), angle + 0.471 * loose, { light: '#fff3cf', l: 1, r: 0.3 }) });
  } },
  // 1.17: the wet runs on
  wash: { k: 'fn', lead: 0.42, dur: 1.0, fn: (ctx, u, before, after) => washOver(ctx, u, before, after) },
  // 1.20: we tip from the slope to the floor
  tip: { k: 'fn', lead: 0.4, dur: 1.05, fn: (ctx, u, before, after) => tipOver(ctx, u, before, after) },
  // 1.21: the tiles of the floor turn over and are letters
  letters: { k: 'fn', lead: 0.4, dur: 1.1, fn: (ctx, u, before, after) => tilesTurn(ctx, u, before, after, { from: [1600, 812], size: 60, wave: 0.2 }) },
  // 1.22: a joint glows and the wall opens along it
  joint: { k: 'fn', lead: 0.42, dur: 0.95, fn: (ctx, u, before, after) => splitAt(ctx, u, before, after, 960) },
  // 1.23: the lens goes forward between the two in front, the last light of the cone is the door of the house
  forward: { k: 'fn', lead: 0.45, dur: 1.15, fn: (ctx, u, before, after, t, s) => betweenThem(ctx, u, before, after, {
    crew: (c, wide, near) => { const cam = crewCam(s, t); coneOfLight(c, t, { wide, opens: opening(s), cam: { ...cam, z: cam.z * mix(1, 1.9, near) }, night: s2(lin(0.25, 0.6, u)), threads: 1 - s2(lin(0.1, 0.5, u)) }); },
    night: (c) => hill(c, t, s),
    two: (c, near) => frontTwo(c, t, { near, cams: bothCams(s, t), opens: opening(s) }),
  }) },
  // 1.24: headlights sweep over the hill, behind them the van pulls the street along
  van: { k: 'fn', lead: 0.48, dur: 1.0, fn: (ctx, u, before, after, t, s) => {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const nose = 1870 - rolls(s, t) + 900 * c3i(lin(0.55, 1, u)) - 260 * (1 - lin(0, 0.15, u));
    const edge = [[nose - 150, -20], [nose - 60, 300], [nose + 30, 632], [nose - 40, 830], [nose - 130, H + 20]];
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.15, u);
    form(ctx, [[nose, 600], [nose, 660], [nose + 1300, H + 60], [nose + 1300, 220]], null, sh(nose, 0, nose + 1100, 0, '#ffe9b0', 0.7, 1.5));
    ctx.restore();
    inside(ctx, (q) => { q.moveTo(-60, -20); q.lineTo(...edge[0]); for (let i = 1; i < edge.length; i++) q.quadraticCurveTo(edge[i - 1][0] + (i === 2 ? 60 : 20), (edge[i - 1][1] + edge[i][1]) / 2, ...edge[i]); q.lineTo(-60, H + 20); q.closePath(); }, after);
    halo(ctx, nose - 40, 632, 420, '#ffe9b0', 0.75 * lin(0, 0.15, u) * (1 - lin(0.55, 0.95, u)), { grain: 0.3 });
  } },
  // 1.28: drum to drum
  drum: { k: 'fn', lead: 0.42, dur: 1.0, fn: (ctx, u, before, after, t, s) => through(ctx, u, before, after, { from: [...DRUM, 259], to: [...DRUM, 260], edge: null, fill: 0.4 }) },
  // 1.30: the lens goes back and back, until her machine is one of forty
  back: { k: 'fn', lead: 0.45, dur: 1.25, fn: (ctx, u, before, after, t, s) => {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    goal(ctx, t, s, { away: s2(u), from: onScreen([PORT.x, PORT.y, PORT.r], washCam(s, t), 0.9), one: { letters: (c) => visitsAWeek(c, t, s, lin(0, 0.36, u)), eye: bk(lin(0.33, 0.56, u), 1.4), tuck: s2(lin(0.1, 1, u)) } });
  } },
  // 1.32: the wave of socks breaks at your door and runs off
  wave: { k: 'fn', lead: 0.5, dur: 1.15, fn: (ctx, u, before, after, t) => {
    if (u >= 1) return after(ctx);
    if (u < 0.5) before(ctx); else after(ctx);
    if (u > 0) heap(ctx, t, u < 0.5 ? mix(0, 2.0, s2(lin(0, 0.46, u))) : mix(2.0, -0.35, c3i(lin(0.54, 1, u))), 9);
  } },
  // 1.34: the wall goes, the row stands there
  wall: { k: 'fn', lead: 0.45, dur: 1.4, fn: (ctx, u, before, after, t, s) => { if (u >= 1) after(ctx); else if (u <= 0) before(ctx); else atTheDoor(ctx, t, s, u); } },
};
/** One gust of wind goes through the row, from the left to the right, and is over before the picture ends */
const gustOf = (t, s) => { const know = said(s, '1.34', 'know'); return (i) => { const v = (t - know - 0.2 - 0.13 * i) / 0.34; return -0.085 * Math.exp(-v * v) + 0.035 * Math.exp(-((v - 1.7) ** 2)); }; };
const row = (ctx, t, s) => onThePath(ctx, t, { gust: gustOf(t, s), out: 1, step: 1, open: foldsOut(t, s), wind: 1, cam: { x: 0, y: 0, z: mix(1.03, 1.055, lin(s.r('1.32'), s.a + 3.2, t)) } });

export default (T) => [
  { id: '1.01', fromClip: { ...closeInto({ screen: [750, 522, 420] }), lead: 0.98, dur: 1.2 }, draw: person, out: brochureOpens },
  { id: '1.04', draw: show, out: barsToScale },
  { id: '1.06', draw: warm, out: GOES.tiles },
  { id: '1.07', draw: later, out: GOES.sunSweep },
  { id: '1.09', draw: near, out: GOES.brushToRim },
  { id: '1.11', draw: bowl, out: GOES.rimToTiles },
  { id: '1.13', draw: tilesAndHead, out: GOES.brushPast },
  { id: '1.15', draw: slab, out: GOES.wash },
  { id: '1.17', draw: tries, out: GOES.tip },
  { id: '1.20', draw: noFeet, out: GOES.letters },
  { id: '1.21', draw: longAgo, out: GOES.joint },
  { id: '1.22', draw: cone, out: GOES.forward },
  { id: '1.23', draw: twoTwo, out: GOES.van },
  { id: '1.24', draw: van, out: GOES.drum },
  { id: '1.28', draw: laundryNight, out: GOES.back },
  { id: '1.30', draw: goal, out: GOES.wave },
  { id: '1.32', draw: atTheDoor, out: GOES.wall },
  { id: '1.34', draw: row },
];
