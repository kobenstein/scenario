// Part 1a, 1.01 to 1.34: Turing is the person inside. What a robot at your door really brings along.
import { at, bk, c3i, c3o, clamp, form, glide, H, halo, kf, lin, mix, mixHex, morph, osc, P, personF, personT, q4, ring, s2, scaled, sh, spring, type, W, xo } from '../../../../bausatz/index.mjs';
import { barsOnScreen, brochureAt, brochureCover, CHEST, heat, heatPicture, fromTheBowl, heatScale, humanInside, laterVisit, nameTag, NEAR, nearScrub, onPage, onTheTiles, reader, rect, REST, rolling, scaleParts, theShow } from '../lib/s1a_parts.mjs';
import { ARM } from '../lib/robot.mjs';
import { brush } from '../lib/things.mjs';
import { WHO } from '../lib/look.mjs';

/** When a word is said, the first time from the start of a row on. The same whoever asks, so two shots can paint one picture. */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

// ── 1.01 to 1.03: the thumbnail ──
function inside(ctx, t, s) {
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
    const grow = q4(lin(0, 0.92, u));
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
  const on = t < home ? 0.12 : t < home + 0.08 ? 0.8 : t < home + 0.14 ? 0.3 : 1;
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
    [0, 2, 1].forEach((i) => {
      const line = u < 0.48 ? morph(from[i], full[i], open) : morph(full[i], to[i], close);
      const end = [heat(0.33), heat(0.6), heat(0.86)][i];
      form(ctx, line, mixHex(['#2450b8', '#7a5cc8', '#f2a63a'][i], end, Math.round(close * 16) / 16), sh(0, line[0][1], 0, mix(line[0][1], line[3][1], 0.7), '#ffffff', 0.3 * (1 - close)));
    });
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
function later(ctx, t, s) {
  const [visit, slow, e] = [said(s, '1.07', 'later visit'), said(s, '1.08', 'slow'), s.r('1.09')];
  const over = kf(t, [[s.a, [640, -604]], [slow - 0.3, [410, -604], lin01], [slow + 0.7, [190, -604], s2], [e, [40, -604], lin01], [e + 1, [-40, -604], lin01]]);
  laterVisit(ctx, t, {
    cam: { x: mix(-14, 26, lin(s.a, e, t)), y: mix(6, 0, lin(s.a, e, t)), z: mix(1.03, 1.07, s2(lin(slow - 0.5, e + 0.5, t))) },
    clean: 0.05 + 0.3 * lin(s.a, e + 0.4, t) + 0.006 * Math.sin((t - s.a) * 9.4), spot: over, rub: t - s.a, letters: lin(visit - 0.05, visit + 0.95, t),
  });
}
const lin01 = (x) => x;

/** Where the brush is on the bowl while he scrubs, m = seconds of it, force 0..1 */
const scrubbed = (m, force) => [NEAR.tip[0] + 16 * force * Math.sin(m * 21), NEAR.tip[1] + 62 * force * Math.sin(m * 15)];
function near(ctx, t, s) {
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
    const way = kf(t, [[falls, still_, lin01], [gone + 0.35, [end[0] + 60, end[1] - 70]], [pokes - 0.1, [neck[0] - 130, neck[1] - 170]], [pokes + 0.1, [neck[0] - 86, neck[1] + 6], xo], [back - 0.06, [neck[0] - 74, neck[1] - 120], s2], [on, neck, c3i]]);
    tip = t < gone ? still_ : way;
    angle = kf(t, [[gone, NEAR.angle], [pokes - 0.1, NEAR.angle - 1.2], [on - 0.04, REST_ANGLE, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.14, on + 0.85, t));
    const shake = ring(t - on, 5, 7);
    tip = [mix(NEAR.floor[0], NEAR.tip[0] + 90, up), mix(NEAR.floor[1], NEAR.tip[1] - 40, up) + 8 * shake];
    angle = mix(REST_ANGLE, NEAR.angle, up);
    loose = 1 + 0.6 * ring(t - on, 3.2, 4);
  }
  const reach = 1 - s2(lin(takes - 0.35, takes + 0.02, t));
  nearScrub(ctx, t, {
    tip: t < starts - 0.1 && t < falls ? [mix(wait[0], tip[0], s2(lin(takes + 0.1, starts, t))), mix(wait[1], tip[1], s2(lin(takes + 0.1, starts, t)))] : tip,
    angle, off, loose, head, heap: s2(lin(starts, falls, t)) * 0.95, open: reach, strokes: [lin(clack - 0.02, clack + 0.26, t)],
    cam: { x: mix(-20, 14, lin(s.a, s.b, t)), y: 5 * ring(t - clack, 7, 12) + 40 * s2(lin(falls, pokes, t)), z: mix(1.1, 1.06, s2(lin(starts, falls, t))) + 0.05 * s2(lin(falls + 0.1, pokes, t)) },
  });
}

function bowl(ctx, t, s) {
  const [scrubs, falls, gone, again] = [said(s, '1.11', 'scrubs'), said(s, '1.11', 'falls'), said(s, '1.11', 'off'), said(s, '1.11', 'again')];
  const [pokes, back, on] = [said(s, '1.12', 'pokes'), said(s, '1.12', 'back'), said(s, '1.12', 'on')];
  const [SIZE, ANGLE] = [520, 2.28];
  const m = t - scrubs;
  const force = work(t, scrubs - 0.35, falls + 0.18);
  const at_ = [640 + 170 * force * Math.sin(m * 11), 770 + 60 * force * Math.cos(m * 11)];
  const lie = [770, 838];
  const lying = { x: lie[0], y: lie[1], size: SIZE * 1.16, angle: 1.15, tilt: 34 };
  let head = null;
  const drop = t - falls;
  if (drop > 0 && t < on) {
    const f = clamp(drop / (gone + 0.02 - falls));
    const back_ = xo(lin(gone + 0.02, gone + 0.55, t));
    const big = Math.exp(mix(0, Math.log(5.4), f * f)); // right onto the lens
    head = f < 1 ? { x: mix(at_[0], 900, f), y: mix(at_[1], 560, f), size: SIZE * big, angle: ANGLE - 2.6 * f, tilt: mix(20, 84, f), front: true }
      : { x: mix(900, lying.x, back_), y: mix(560, lying.y, back_) - 60 * Math.sin(Math.PI * back_), size: SIZE * mix(5.4, 1.16, back_), angle: mix(ANGLE - 2.6, lying.angle, back_), tilt: mix(84, lying.tilt, back_), front: true };
  }
  const [dx, dy] = [Math.cos(lying.angle), Math.sin(lying.angle)];
  const neck = [lie[0] - 0.22 * SIZE * dx, lie[1] - 0.22 * SIZE * dy];
  const end = [at_[0] - 0.2 * SIZE * Math.cos(ANGLE), at_[1] - 0.2 * SIZE * Math.sin(ANGLE)];
  let [tip, angle, loose] = [at_, ANGLE, 0.5];
  const off = drop > 0 && t < on;
  if (off) {
    tip = kf(t, [[falls, end, lin01], [gone + 0.3, [end[0] + 40, end[1] - 60]], [pokes - 0.25, [neck[0] - 110 * dx, neck[1] - 170 * dy], s2], [back + 0.02, [neck[0] - 90 * dx, neck[1] - 120 * dy], s2], [on, neck, c3i]]);
    angle = kf(t, [[gone, ANGLE], [pokes, 1.7, s2], [on - 0.05, lying.angle, s2]]);
  } else if (t >= on) {
    const up = q4(lin(on + 0.12, on + 0.8, t));
    tip = [mix(lie[0], 690, up), mix(lie[1], 700, up) + 8 * ring(t - on, 5, 7)];
    angle = mix(lying.angle, 1.9, up);
    loose = 1 + 0.6 * ring(t - on, 3.2, 4);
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
  if (t > pokes - 0.5 && t < on) poke = { size, elbow, off: true, angle: kf(t, [[pokes - 0.5, REST - 0.5], [on - 0.05, REST, s2]]), tip: kf(t, [[pokes - 0.5, [neck[0] - 760, neck[1] - 420]], [pokes + 0.02, [neck[0] - 60, neck[1] - 70], xo], [back - 0.08, [neck[0] - 120 * ax, neck[1] - 120 * ay], s2], [on, neck, c3i]]) };
  if (t >= on) {
    const up = q4(lin(on + 0.1, on + 1.0, t));
    poke = { size, elbow, off: false, loose: 1 + 0.6 * ring(t - on, 3.2, 4), angle: mix(REST, 0.1, up), tip: [mix(lie.x, 1400, up), mix(lie.y, 430, up) + 8 * ring(t - on, 5, 7)] };
  }
  onTheTiles(ctx, t, {
    roll: t < falls + 0.1 ? null : t < on ? roll : null, wob: 0.05 * ring(t - time - 0.1, 2.2, 3), him, poke, strokes: [1, 1, lin(time - 0.1, time + 0.18, t)],
    cam: { x: mix(-10, 16, lin(s.a, s.b, t)), y: 0, z: mix(1.035, 1.06, s2(lin(s.a, s.b, t))) },
  });
}

export default (T) => [
  { id: '1.01', screen: [750, 522, 420], draw: inside, out: brochureOpens },
  { id: '1.04', draw: show, out: barsToScale },
  { id: '1.06', draw: warm },
  { id: '1.07', draw: later },
  { id: '1.09', draw: near },
  { id: '1.11', draw: bowl },
  { id: '1.13', draw: tilesAndHead },
];
