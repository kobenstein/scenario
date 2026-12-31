// Part 1a, 1.01 to 1.34: Turing is the person inside. What a robot at your door really brings along.
import { at, bk, c3i, c3o, clamp, form, glide, H, halo, kf, lin, mix, mixHex, morph, P, q4, ring, s2, scaled, sh, spring, type, W, xo } from '../../../../bausatz/index.mjs';
import {
  barsOnScreen, bathhouse, brochureAt, brochureCover, CHEST, coneOfLight, footprints, fortyHatches, fromTheBowl, heap, heat, heatPicture, heatScale, HOLE, hugAndHill, humanInside, inside, laterVisit, laundromat, LOO, nameTag, NEAR, nearScrub, onPage, onScreen, onThePath, onTheTiles, PORT, reader, rect, REST, rolling, scaleParts, splitAt, sweepAt, theShow, theVan, through, tilesTurn, tipOver, twoAndTwo, washOver, wetSlab,
} from '../lib/s1a_parts.mjs';
import { ARM } from '../lib/robot.mjs';
import { brush } from '../lib/things.mjs';


/** When a word is said, the first time from the start of a row on. The same whoever asks, so two shots can paint one picture. */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

// ── 1.01 to 1.03: the thumbnail ──
function person(ctx, t, s) {
  const [isnt, person, steering, think] = [said(s, '1.01', "isn't"), said(s, '1.02', 'person'), said(s, '1.02', 'steering'), said(s, '1.03', 'think')];
  const open = spring(t - person + 0.05, 1.5, 5.5);
  const light = s2(lin(person, person + 0.5, t));
  const hand = s2(lin(steering, steering + 0.32, t));
  const his = s2(lin(steering + 4 / 30, steering + 4 / 30 + 0.62, t));
  const wave = t > s.r('1.03') ? Math.sin((t - s.r('1.03')) * 7) * s2(lin(s.r('1.03'), s.r('1.03') + 0.4, t)) : 0;
  const push = s2(lin(s.r('1.03') - 0.2, s.r('1.04') + 0.3, t));
  const turned = s2(lin(s.r('1.03') + 0.02, think + 0.05, t));
  const v = t - isnt;
  const off = v - 0.42;
  humanInside(ctx, t, {
    cam: { x: 0, y: 0, z: mix(1.03, 1, s2(lin(s.a, person, t))) },
    seam: s2(lin(isnt + 0.35, person - 0.15, t)), open, light, down: s2(lin(person + 0.12, person + 0.95, t)),
    hand: hand, his, wave, text: [xo(lin(person - 0.05, person + 0.75, t)), xo(lin(steering - 0.05, steering + 0.75, t))],
    tag: (c) => {
      if (off > 1.25) return;
      const fall = Math.max(0, off);
      c.save();
      c.beginPath();
      c.rect(0, 0, W, 905);
      c.clip();
      nameTag(c, CHEST.x + 150 * Math.sin(fall * 4.4) * lin(0, 0.3, fall) + 60 * fall, CHEST.y + 30 * fall + 250 * fall ** 1.7, 420, {
        curl: s2(lin(0, 0.5, v)), tilt: 0.42 * Math.sin(fall * 4.4), flat: 1 - 0.55 * Math.sin(fall * 5.2) ** 2, lift: 14 * s2(lin(0.1, 0.42, v)) + 90 * fall,
      });
      c.restore();
    },
    you: (c) => reader(c, 960, 1000, 170, t, { turned, l: 0.7 + 0.3 * light, r: 0.7 + 0.3 * light, shade: 0.35 }),
  });
}

/** The brochure comes towards us, its cover flips to the left, and what is printed over both pages is the next picture */
const brochureOpens = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after) {
    const [bx, by, bw, bh] = brochureAt(960, 1000, 170);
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
  const [hear, home, dish, know] = [said(s, '1.04', 'hear'), said(s, '1.04', 'home robot'), said(s, '1.04', 'dishwasher'), said(s, '1.05', 'know')];
  const on = 0.12 + 0.88 * s2(lin(home - 0.06, home + 0.24, t));
  const near = q4(lin(s.r('1.05') - 0.25, know + 0.65, t));
  theShow(ctx, t, {
    lampOn: s2(lin(hear - 0.3, hear + 0.2, t)), letters: on,
    yaw: turntable(t, s),
    polish: 0.75 * (t - s.a), near,
    stick: xo(lin(know - 0.12, know + 0.3, t)), sign: ['what', 'can', 'do'].map((word) => s2(lin(said(s, '1.05', word) - 0.03, said(s, '1.05', word) + 0.3, t))),
  });
}

/** The three bars grow until they are the whole picture, then they draw together into the scale of the heat camera */
const barsToScale = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const from = barsOnScreen(1, turntable(t, s), t);
    const full = [0, 1, 2].map((i) => rect(-40, (i * H) / 3, W + 40, ((i + 1) * H) / 3 + 1));
    const to = scaleParts();
    const [open, close] = [q4(lin(0, 0.5, u)), q4(lin(0.46, 1, u))];
    if (u < 0.5) before(ctx); else after(ctx);
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, u); // they lie on the printed ones
    [0, 2, 1].forEach((i) => {
      const line = u < 0.48 ? morph(from[i], full[i], open) : morph(full[i], to[i], close);
      const end = [heat(0.33), heat(0.6), heat(0.86)][i];
      form(ctx, line, mixHex(['#2450b8', '#7a5cc8', '#f2a63a'][i], end, Math.round(close * 16) / 16), sh(0, line[0][1], 0, mix(line[0][1], line[3][1], 0.7), '#ffffff', 0.3 * (1 - close)));
    });
    ctx.restore();
    if (close > 0.9) { ctx.save(); ctx.globalAlpha *= lin(0.9, 1, close); heatScale(ctx); ctx.restore(); }
  },
};

// ── 1.06: what no machine does ──
function warm(ctx, t, s) {
  const [dish, anyone, robot, felt] = [said(s, '1.06', 'dishwasher'), said(s, '1.06', 'anyone'), said(s, '1.06', 'customer'), said(s, '1.06', 'felt')];
  heatPicture(ctx, t, {
    machine: s2(lin(dish - 0.1, dish + 0.9, t)), place: lin(robot - 0.5, robot + 0.4, t), felt: s2(lin(felt - 0.25, felt + 1.15, t)),
    ...((p) => ({ pan: p[0], zoom: p[1] }))(glide(t, [[s.a - 0.5, [-390, 1.3]], [anyone, [-330, 1.32]], [robot + 0.15, [330, 1.08]], [felt, [330, 1.1]], [s.b + 0.5, [300, 1.15]]])),
  });
}

// ── 1.07 to 1.14: it scrubs, and three times the head falls off ──
const work = (t, from, to) => s2(lin(from, from + 0.25, t)) * (1 - s2(lin(to - 0.12, to, t)));
/** The patch of sun on the rim, in units of the toilet, and the camera */
const sunAt = (t, s) => { const [slow, e] = [said(s, '1.08', 'slow'), s.r('1.09')]; return kf(t, [[s.r('1.07'), [640, -604]], [slow - 0.3, [410, -604], lin01], [slow + 0.75, [190, -604], s2], [e + 1, [120, -604], lin01]]); };
const laterCam = (t, s) => { const [slow, e] = [said(s, '1.08', 'slow'), s.r('1.09')]; return { x: mix(-14, 26, lin(s.r('1.07'), e, t)), y: mix(6, 0, lin(s.r('1.07'), e, t)), z: mix(1.03, 1.07, s2(lin(slow - 0.5, e + 0.5, t))) }; };
function later(ctx, t, s) {
  const [visit, e] = [said(s, '1.07', 'later visit'), s.r('1.09')];
  laterVisit(ctx, t, {
    cam: laterCam(t, s),
    clean: 0.05 + 0.3 * lin(s.a, e + 0.4, t) + 0.006 * Math.sin((t - s.a) * 9.4), spot: sunAt(t, s), rub: t - s.a, letters: lin(visit - 0.05, visit + 0.95, t),
  });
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
  const wait = [NEAR.tip[0] + 40, NEAR.tip[1] - 6];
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
    const way = kf(t, [[falls, still_, lin01], [gone + 0.35, [end[0] + 60, end[1] - 70]], [pokes - 0.1, [neck[0] - 130, neck[1] - 170]], [pokes + 0.1, [neck[0] - 86, neck[1] + 6], xo], [back - 0.06, [neck[0] - 74, neck[1] - 120], s2], [on, neck, pushes]]);
    tip = t < gone ? still_ : way;
    angle = kf(t, [[gone, NEAR.angle], [pokes - 0.1, NEAR.angle - 1.2], [on - 0.04, REST_ANGLE, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.14, on + 0.85, t));
    const shake = ring(t - on, 5, 7);
    tip = [mix(NEAR.floor[0], NEAR.tip[0] + 90, up), mix(NEAR.floor[1], NEAR.tip[1] - 40, up) + 8 * shake];
    angle = mix(REST_ANGLE, NEAR.angle, up);
    loose = settles(t - on);
  }
  const reach = 1 - s2(lin(takes - 0.35, takes + 0.02, t));
  return {
    tip: t < starts - 0.1 && t < falls ? [mix(wait[0], tip[0], s2(lin(takes + 0.1, starts, t))), mix(wait[1], tip[1], s2(lin(takes + 0.1, starts, t)))] : tip,
    angle, off, loose, head, heap: s2(lin(starts, falls, t)) * 0.95, open: reach, strokes: [lin(clack - 0.02, clack + 0.26, t)],
    cam: { x: mix(-20, 14, lin(s.r('1.09'), s.r('1.11'), t)), y: 5 * ring(t - clack, 7, 12) + 40 * s2(lin(falls, pokes, t)), z: mix(1.1, 1.06, s2(lin(starts, falls, t))) + 0.05 * s2(lin(falls + 0.1, pokes, t)) },
  };
}

function bowl(ctx, t, s) {
  const [scrubs, falls, gone, again] = [said(s, '1.11', 'scrubs'), said(s, '1.11', 'falls'), said(s, '1.11', 'off'), said(s, '1.11', 'again')];
  const [pokes, back, on] = [said(s, '1.12', 'pokes'), said(s, '1.12', 'back'), said(s, '1.12', 'on')];
  const [SIZE, ANGLE] = [520, 2.28];
  const m = t - scrubs;
  const force = work(t, scrubs - 0.35, falls + 0.18);
  const at_ = [640 + 170 * force * Math.sin(m * 11), 770 + 60 * force * Math.cos(m * 11)];
  const lie = [770, 838];
  const pressed = s2(lin(back, on, t)); // under the push it turns the way the hand holds it
  const lying = { x: lie[0], y: lie[1], size: SIZE * mix(1.16, 1, pressed), angle: 1.15, tilt: mix(34, 58.76, pressed) };
  let head = null;
  const drop = t - falls;
  if (drop > 0 && t < on) {
    const f = clamp(drop / (gone + 0.02 - falls));
    const back_ = xo(lin(gone + 0.02, gone + 0.55, t));
    const big = Math.exp(mix(0, Math.log(5.4), f * f)); // right onto the lens
    head = f < 1 ? { x: mix(at_[0], 900, f), y: mix(at_[1], 560, f), size: SIZE * big, angle: ANGLE - 2.6 * f, tilt: mix(20, 84, f), front: true }
      : { x: mix(900, lying.x, back_), y: mix(560, lying.y, back_) - 60 * Math.sin(Math.PI * back_), size: mix(SIZE * 5.4, lying.size, back_), angle: mix(ANGLE - 2.6, lying.angle, back_), tilt: mix(84, lying.tilt, back_), front: true };
  }
  const [dx, dy] = [Math.cos(lying.angle), Math.sin(lying.angle)];
  const neck = [lie[0] - 0.22 * SIZE * dx, lie[1] - 0.22 * SIZE * dy];
  const end = [at_[0] - 0.2 * SIZE * Math.cos(ANGLE), at_[1] - 0.2 * SIZE * Math.sin(ANGLE)];
  let [tip, angle, loose] = [at_, ANGLE, 0.5];
  const off = drop > 0 && t < on;
  if (off) {
    tip = kf(t, [[falls, end, lin01], [gone + 0.3, [end[0] + 40, end[1] - 60]], [pokes - 0.25, [neck[0] - 110 * dx, neck[1] - 170 * dy], s2], [back + 0.02, [neck[0] - 90 * dx, neck[1] - 120 * dy], s2], [on, neck, pushes]]);
    angle = kf(t, [[gone, ANGLE], [pokes, 1.7, s2], [on - 0.05, lying.angle, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.12, on + 0.8, t));
    tip = [mix(lie[0], 690, up), mix(lie[1], 700, up) + 8 * ring(t - on, 5, 7)];
    angle = mix(lying.angle, 1.9, up);
    loose = settles(t - on);
  }
  fromTheBowl(ctx, t, { tip, angle, yaw: 126, size: SIZE, off, loose, head, strokes: [1, lin(again - 0.05, again + 0.22, t)], cam: { x: mix(-12, 12, lin(s.a, s.b, t)), y: 5 * ring(t - gone, 7, 9), z: mix(1.08, 1.03, s2(lin(s.a, falls, t))) } });
}

function tilesAndHead(ctx, t, s) {
  const [falls, gone, time] = [said(s, '1.13', 'falls'), said(s, '1.13', 'off'), said(s, '1.13', 'time')];
  const [pokes, back, on] = [said(s, '1.14', 'pokes'), said(s, '1.14', 'back'), said(s, '1.14', 'on')];
  const roll = 1 - (1 - lin(falls + 0.1, time + 0.16, t)) ** 1.9;
  const lie = rolling(1);
  const crawl = s2(lin(gone + 0.35, pokes - 0.02, t));
  const pace = Math.sin((t - gone) * 13) * Math.sin(Math.PI * crawl);
  const [x0, y0, h0] = [560, 742, 560];
  const him = {
    x: mix(x0, -330, crawl), y: mix(y0, 838, crawl) - 14 * Math.abs(pace), h: mix(h0, 1050, crawl), near: crawl, yaw: mix(38, 20, crawl), far: mix(3400, 1200, crawl), eye: mix(430, 260, crawl),
    fours: s2(lin(0, 0.42, crawl)), bow: 0.5 * (1 - s2(lin(0, 0.3, crawl))) * s2(lin(falls - 0.4, falls, t)) + 0.35 * (1 - crawl) * (t < falls ? 1 : 0), nod: mix(-0.3, 0.3, crawl), turn: 0.25, lean: 0.05 * pace,
    ...(crawl < 0.3 ? { right: { ...ARM.show, holds: (c) => brush(c, 0, -92, 318, { roll: -90, off: t > falls + 0.06, loose: 1 }) } } : {}),
  };
  const size = lie.size;
  const [ax, ay] = [Math.cos(REST), Math.sin(REST)];
  const neck = [lie.x - 0.235 * size * ax, lie.y - 0.235 * size * ay];
  let poke = null;
  const elbow = [-560, 330];
  if (t > pokes - 0.5 && t < on) poke = { size, elbow, off: true, angle: kf(t, [[pokes - 0.5, REST - 0.5], [on - 0.05, REST, s2]]), tip: kf(t, [[pokes - 0.5, [neck[0] - 760, neck[1] - 420]], [pokes + 0.02, [neck[0] - 60, neck[1] - 70], xo], [back - 0.08, [neck[0] - 120 * ax, neck[1] - 120 * ay], s2], [on, neck, pushes]]) };
  if (t >= on) {
    const up = q4(lin(on + 0.1, on + 1.0, t));
    poke = { size, elbow, off: false, loose: settles(t - on), angle: mix(REST, 0.1, up), tip: [mix(lie.x, 1400, up), mix(lie.y, 430, up) + 8 * ring(t - on, 5, 7)] };
  }
  onTheTiles(ctx, t, {
    roll: t < falls + 0.1 ? null : t < on ? roll : null, wob: 0.05 * ring(t - time - 0.1, 2.2, 3), him, poke, strokes: [1, 1, lin(time - 0.1, time + 0.18, t)],
    cam: { x: mix(-10, 16, lin(s.a, s.b, t)), y: 0, z: mix(1.035, 1.06, s2(lin(s.a, s.b, t))) },
  });
}

// ── 1.15, 1.16: annoyance, and the hand that wipes ──
const wrist = (at) => (at.a - Math.PI * 1.5) * 0.8;
const line = (x) => x;
const fistCam = (s, t) => { const but = s.r('1.16') - 0.05; const u = s2(lin(but, but + 0.5, t)); return { x: mix(mix(-60, -40, lin(s.a, but, t)), 0, u), y: mix(30, 0, u), z: mix(mix(1.42, 1.56, lin(s.a, but, t)), 1.03, u) }; };
function slab(ctx, t, s) {
  const [some, rage, but, wipe, fond, thanks] = [said(s, '1.15', 'some'), said(s, '1.15', 'annoyance'), said(s, '1.16', 'But'), said(s, '1.16', 'wipe'), said(s, '1.16', 'fond'), said(s, '1.16', 'gratitude')];
  const u = kf(t, [[wipe - 0.12, 0], [said(s, '1.16', 'surfaces') + 0.1, 1, s2], [said(s, '1.16', 'what') - 0.25, 1.06, line], [said(s, '1.16', 'felt') + 0.3, 2, s2]]);
  const first = sweepAt(0);
  const come = s2(lin(but, wipe - 0.1, t));
  const [last, away] = [sweepAt(2), c3i(lin(said(s, '1.16', 'felt') + 0.3, fond + 0.02, t))]; // the arm goes back the way it came
  const shiver = 5 * s2(lin(some, rage, t)) * (1 - come);
  const clench = 0.12 + 0.62 * s2(lin(some - 0.22, rage - 0.02, t)) + 0.3 * bk(lin(rage - 0.05, rage + 0.25, t), 1.8) + 0.05 * Math.sin((t - rage) * 9) * lin(rage + 0.2, rage + 0.4, t);
  wetSlab(ctx, t, {
    clench: mix(clench, 0, come), gush: t - rage, u, wet: Math.max(0, u - 0.06 * lin(0, 0.06, u % 1) * (1 - lin(0.9, 1, u % 1))), // it ends under the cloth
    place: away > 0 ? { x: last.x + 2100 * away, y: last.y - 1000 * away, turn: wrist(last) } : t < wipe - 0.1 ? { turn: come * wrist(first), x: mix(900 + shiver * Math.sin(t * 61), first.x, come), y: mix(560 + shiver * Math.sin(t * 47), first.y, come) } : null,
    cam: fistCam(s, t),
    quote: (c) => ['fond', 'gratitude'].forEach((word, i) => { const v = lin([fond, thanks][i] - 0.05, [fond, thanks][i] + 0.4, t); if (v > 0) { c.save(); c.globalAlpha *= lin(0, 0.5, v); type(c, i ? 'gratitude”' : '“fond', i ? 850 : 440, 790 + 26 * (1 - xo(v)), { size: 196, italic: true, color: '#fff6df' }); c.restore(); } }),
    small: (c) => { const v = lin(thanks + 0.15, thanks + 0.7, t); if (v > 0) { c.save(); c.globalAlpha *= v; type(c, 'A CUSTOMER · MIT TECHNOLOGY REVIEW, 2026', 470, 868, { size: 27, font: 'sans', weight: 700, sp: 2.2, color: '#dfe7ff' }); c.restore(); } },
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
    cam: ((u) => ({ x: mix(-222, 40, u), y: mix(112, 0, u), z: mix(1.34, 1.07, u) }))(s2(lin(feel - 0.5, trying + 0.1, t))),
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
function cone(ctx, t, s) {
  const [work, alone] = [said(s, '1.22', 'work'), said(s, '1.22', 'alone')];
  coneOfLight(ctx, t, { wide: s2(lin(work - 0.42, alone + 0.3, t)), grown: 1, cam: { x: 0, y: mix(10, 0, lin(s.a, s.b, t)), z: mix(1.14, 1.03, s2(lin(work - 0.5, alone + 0.4, t))) } });
}
const houseCam = (s, t) => ({ x: 0, y: 0, z: mix(1.03, 1.075, s2(lin(s.a, s.b + 0.4, t))) });
function twoTwo(ctx, t, s) {
  const [robots, people] = [said(s, '1.23', 'robots'), said(s, '1.23', 'two people')];
  twoAndTwo(ctx, t, { slide: xo(lin(s.a - 0.35, s.a + 0.75, t)), letters: [lin(robots - 0.1, robots + 0.5, t), lin(people - 0.05, people + 0.6, t)], cam: houseCam(s, t) });
}

// ── 1.24 to 1.27: the van ──
/** In the end the drum in the wheel stands exactly where the big glass of the laundromat will be */
const vanCam = (s, t) => { const down = s2(lin(s.r('1.27') - 0.45, said(s, '1.27', 'washes') + 0.1, t)); return { x: mix(mix(-24, 16, lin(s.a, s.r('1.27'), t)), -613.9, down), y: mix(0, 291.7, down), z: mix(1.035, 3.54, down) }; };
/** How far the van still has to roll */
const rolls = (s, t) => 1950 * (1 - lin(s.r('1.24') - 0.5, said(s, '1.24', 'driver') + 0.1, t)) ** 2.1;
function van(ctx, t, s) {
  const [driver, helper, door, answers, texts, washes] = [said(s, '1.24', 'driver'), said(s, '1.25', 'helper'), said(s, '1.25', 'door'), said(s, '1.26', 'answers'), said(s, '1.26', 'texts'), said(s, '1.27', 'washes')];
  const stop = driver + 0.1;
  theVan(ctx, t, {
    gone: rolls(s, t), dip: ring(t - stop, 1.6, 4) + 0.7 * lin(stop - 0.5, stop, t) * (t < stop ? 1 : 0),
    driver: s2(lin(driver - 0.12, driver + 0.3, t)), door: xo(lin(helper - 0.3, helper + 0.35, t)), helper: lin(helper + 0.05, door + 0.5, t), texts: s2(lin(answers - 0.25, answers + 0.35, t)), bubbles: t - texts + 0.08,
    drum: s2(lin(washes - 0.45, washes + 0.15, t)), names: [lin(driver - 0.05, driver + 0.4, t), 1, lin(answers - 0.05, answers + 0.4, t), lin(washes - 0.1, washes + 0.35, t)],
    cam: vanCam(s, t),
  });
}

// ── 1.28 to 1.31: socks ──
const washCam = (s, t) => ({ x: mix(-10, 26, lin(s.a, s.b, t)), y: 0, z: mix(1.03, 1.07, s2(lin(s.a, s.b, t))) });
function laundryNight(ctx, t, s) {
  const [wear, socks, many, visits, week] = [said(s, '1.28', 'wear'), said(s, '1.28', 'socks'), said(s, '1.29', 'twenty-five'), said(s, '1.29', 'visits'), said(s, '1.29', 'week')];
  const go = s.r('1.29') - 0.05;
  laundromat(ctx, t, {
    land: lin(s.a - 0.1, socks + 0.02, t), leave: lin(go, go + 0.85, t), pairs: 25 * lin(go + 0.45, many + 0.35, t) ** 0.9,
    letters: (c) => {
      const n = lin(many - 0.1, many + 0.45, t);
      if (n > 0) inside(c, rect(0, 180, 800, 610), (q) => type(q, '25', 176, 590 + 440 * (1 - xo(n)), { size: 440, color: P.g1 }));
      const v = lin(visits - 0.05, week + 0.2, t);
      if (v > 0) inside(c, rect(0, 620, 800, 750), (q) => type(q, 'VISITS A WEEK', 186, 722 + 120 * (1 - xo(v)), { size: 92, color: P.cream }));
      const w = lin(week, week + 0.5, t);
      if (w > 0) { c.save(); c.globalAlpha *= w; type(c, 'COMPANY FIGURE', 190, 780, { size: 28, font: 'sans', weight: 700, sp: 3, color: '#cfdcff' }); c.restore(); }
    },
    cam: washCam(s, t),
  });
}
const wallCam = (s, t) => { const lot = said(s, '1.31', 'lot'); return { x: 0, y: 8 * ring(t - lot, 5, 6), z: mix(1.02, 1.045, s2(lin(s.a, s.b, t))) }; };
function goal(ctx, t, s) {
  const [aim, thousand, lot] = [said(s, '1.30', 'aiming'), said(s, '1.30', 'thousand'), said(s, '1.31', 'lot')];
  const burst = t - lot + 0.1;
  fortyHatches(ctx, t, {
    rim: 1 - q4(lin(aim - 0.35, thousand - 0.1, t)), burst: burst > 0 ? burst : -1,
    letters: (c) => { const [a, b] = [lin(aim - 0.05, aim + 0.4, t), lin(thousand - 0.08, thousand + 0.45, t)]; inside(c, rect(60, 34, W - 60, 154), (q) => { if (a > 0) type(q, 'GOAL:', 592, 143 + 130 * (1 - xo(a)), { size: 100, color: P.cream }); if (b > 0) type(q, '1,000 A WEEK', 837, 143 + 130 * (1 - xo(b)), { size: 100, color: P.g1 }); }); },
    cam: wallCam(s, t),
  });
}

// ── 1.32 to 1.34: letting one in ──
const foldsOut = (t, s) => { const crew = said(s, '1.33', 'crew'); return (k) => s2(lin([crew - 0.3, crew - 0.08, s.r('1.34') - 0.15][k], [crew + 0.3, crew + 0.5, s.r('1.34') + 0.75][k], t)); };
function atTheDoor(ctx, t, s, out = 0) {
  const machine = said(s, '1.32', 'letting');
  onThePath(ctx, t, { out, step: s2(lin(machine - 0.1, machine + 0.9, t)), greets: greeting(t, s), open: foldsOut(t, s), wind: 0.35 + 0.65 * out, cam: doorCam(s, t) });
}
const greeting = (t, s) => { const [a, b] = [said(s, '1.32', 'machine') - 0.35, said(s, '1.33', 'crew') - 0.4]; return s2(lin(a, a + 0.5, t)) * (1 - s2(lin(b, b + 0.4, t))); };
const doorCam = (s, t) => ({ x: 0, y: 0, z: mix(1.03, 1.055, lin(s.a, s.r('1.34') + 3.2, t)) });

const DRUM = [1257, 449];
const GOES = {
  // 1.07: the warm fields turn over and are tiles
  tiles: { k: 'fn', lead: 0.45, dur: 1.05, fn: (ctx, u, before, after) => tilesTurn(ctx, u, before, after, { from: [1500, 620], size: 120, wave: 0.24 }) },
  // 1.09: the round patch of sun becomes the head of the brush
  sunToBrush: { k: 'fn', lead: 0.5, dur: 1.1, fn: (ctx, u, before, after, t, s) => through(ctx, u, before, after, { from: onScreen([LOO.x + sunAt(t, s)[0] * LOO.k, LOO.y - 604 * LOO.k, 94], laterCam(t, s)), to: [...NEAR.tip, 150], edge: '#ffe9b0' }) },
  // 1.11: the head of the brush becomes the rim of the bowl
  brushToRim: { k: 'fn', lead: 0.42, dur: 1.05, fn: (ctx, u, before, after, t, s) => through(ctx, u, before, after, { from: ((n) => onScreen([...n.tip, 125], n.cam))(scrubbing(t, s)), to: [HOLE.x, HOLE.y, HOLE.r], edge: '#eef7f6' }) },
  // 1.13: the rim lies down on the tiles as a round spot of light
  rimToTiles: { k: 'fn', lead: 0.42, dur: 1.05, fn: (ctx, u, before, after) => through(ctx, u, before, after, { from: [HOLE.x, HOLE.y, HOLE.r], to: [960, 700, 470], flat: 0.45, edge: '#eef7f6' }) },
  // 1.15: into the hand that put the head on, it closes
  toTheFist: { k: 'fn', lead: 0.4, dur: 0.95, fn: (ctx, u, before, after) => through(ctx, u, before, after, { from: [650, 222, 120], to: [900, 540, 330], edge: '#dfe7ff' }) },
  // 1.17: the wet runs on
  wash: { k: 'fn', lead: 0.42, dur: 1.0, fn: (ctx, u, before, after) => washOver(ctx, u, before, after) },
  // 1.20: we tip from the slope to the floor
  tip: { k: 'fn', lead: 0.4, dur: 1.05, fn: (ctx, u, before, after) => tipOver(ctx, u, before, after) },
  // 1.21: the tiles of the floor turn over and are letters
  letters: { k: 'fn', lead: 0.4, dur: 1.1, fn: (ctx, u, before, after) => tilesTurn(ctx, u, before, after, { from: [1600, 812], size: 60, wave: 0.2 }) },
  // 1.22: a joint glows and the wall opens along it
  joint: { k: 'fn', lead: 0.42, dur: 0.95, fn: (ctx, u, before, after) => splitAt(ctx, u, before, after, 960) },
  // 1.23: the cone of light opens until it is the whole picture
  cone: { k: 'fn', lead: 0.42, dur: 0.95, fn: (ctx, u, before, after) => { if (u >= 1) return after(ctx); before(ctx); if (u <= 0) return; const [w, top] = [1500 * s2(u), 1500 * c3i(u)]; const beam = [[960 - top, -20], [960 + top, -20], [960 + w, H + 20], [960 - w, H + 20]]; inside(ctx, beam, after); ctx.save(); ctx.strokeStyle = '#ffe6b0'; ctx.lineWidth = 7 * (1 - u) * lin(0, 0.1, u) + 0.01; ctx.beginPath(); ctx.moveTo(...beam[0]); ctx.lineTo(...beam[3]); ctx.moveTo(...beam[1]); ctx.lineTo(...beam[2]); ctx.stroke(); ctx.restore(); } },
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
  // 1.30: through the round glass, and round
  glass: { k: 'fn', lead: 0.45, dur: 1.05, fn: (ctx, u, before, after, t, s) => through(ctx, u, before, after, { from: onScreen([PORT.x, PORT.y, PORT.r], washCam(s, t), 0.9), to: [960, 540, 548], edge: null }) },
  // 1.32: the wave of socks breaks at your door and runs off
  wave: { k: 'fn', lead: 0.5, dur: 1.15, fn: (ctx, u, before, after, t) => {
    if (u >= 1) return after(ctx);
    if (u < 0.5) before(ctx); else after(ctx);
    if (u > 0) heap(ctx, t, u < 0.5 ? mix(0, 2.0, s2(lin(0, 0.46, u))) : mix(2.0, -0.35, c3i(lin(0.54, 1, u))), 9);
  } },
  // 1.34: the wall goes, the row stands there
  wall: { k: 'fn', lead: 0.45, dur: 1.4, fn: (ctx, u, before, after, t, s) => { if (u >= 1) after(ctx); else if (u <= 0) before(ctx); else atTheDoor(ctx, t, s, u); } },
};
const row = (ctx, t, s) => onThePath(ctx, t, { out: 1, step: 1, open: foldsOut(t, s), wind: 1, cam: { x: 0, y: 0, z: mix(1.03, 1.055, lin(s.r('1.32'), s.a + 3.2, t)) } });

export default (T) => [
  { id: '1.01', screen: [750, 522, 420], draw: person, out: brochureOpens },
  { id: '1.04', draw: show, out: barsToScale },
  { id: '1.06', draw: warm, out: GOES.tiles },
  { id: '1.07', draw: later, out: GOES.sunToBrush },
  { id: '1.09', draw: near, out: GOES.brushToRim },
  { id: '1.11', draw: bowl, out: GOES.rimToTiles },
  { id: '1.13', draw: tilesAndHead, out: GOES.toTheFist },
  { id: '1.15', draw: slab, out: GOES.wash },
  { id: '1.17', draw: tries, out: GOES.tip },
  { id: '1.20', draw: noFeet, out: GOES.letters },
  { id: '1.21', draw: longAgo, out: GOES.joint },
  { id: '1.22', draw: cone, out: GOES.cone },
  { id: '1.23', draw: twoTwo, out: GOES.van },
  { id: '1.24', draw: van, out: GOES.drum },
  { id: '1.28', draw: laundryNight, out: GOES.glass },
  { id: '1.30', draw: goal, out: GOES.wave },
  { id: '1.32', draw: atTheDoor, out: GOES.wall },
  { id: '1.34', draw: row },
];
