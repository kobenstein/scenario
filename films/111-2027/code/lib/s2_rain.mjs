// 2.25 to 2.28 · Grey rain on stone, seen from straight above: two groups of the same size under lavender umbrellas. One umbrella after another closes, and a dry place stays until the rain has that too.
// Somebody in a white coat has walked up between the groups and crouches at the last empty place. The open hand stays empty. The recipe drifts by, wet, every letter sharp, and then the other hand opens: the first ampoule, up into the light.
// Everything lies on one plane and is measured in centimetres. At the beginning a centimetre is one px, close up it is seven.
import { art, blob, canvas, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, morph, prng, resample, rgba, s2, scaled, sh, soft, trace, type, W, withUnit, words } from '../../../../bausatz/index.mjs';
import { handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { smooth, timesOf } from './passage.mjs';
import { sistersPicture, sistersShadows } from './s2_shadows.mjs';
import { along, flowing, tape } from './s2_tape.mjs';
import { fullArm } from './s3_teile.mjs';
import { WATCHER } from './two_rings.mjs';

const TURN = 2 * Math.PI;
const R = 52; // radius of an umbrella
const LIGHT = -2.2; // where the sky is brightest, as a direction in the picture
const CLOSE = 7; // how near we come

// ── who stands where ──
/** The two groups, mirrored in the aisle between them: group 0 = left, 1 = right, out = columns away from the aisle, row from the top */
const STANDS = memo('everybody under an umbrella', () => {
  const random = prng(225);
  const jitter = Array.from({ length: 30 }, () => [6 * (random() - 0.5), 6 * (random() - 0.5), random(), random()]);
  return [-1, 1].flatMap((side, group) => jitter.map(([dx, dy, spin, tone], i) => {
    const [out, row] = [i % 6, Math.floor(i / 6)];
    return { group, out, row, x: 960 + side * (156 + 118 * out + (row % 2 ? 26 : 0) + dx), y: 560 + 106 * (row - 2) + dy, spin: Math.floor(3 * spin), tone: Math.floor(4 * tone), phase: 7 * (tone + group * 0.31), from: Math.hypot(out - 2.5, row - 2) };
  }));
});
/** The places that become empty, in this order: [group, out, row]. Five on the left, three on the right. The picture is a scheme, not a count */
const EMPTY = [[0, 4, 1], [1, 2, 1], [0, 2, 3], [0, 5, 3], [1, 4, 3], [0, 1, 1], [1, 1, 4], [0, 0, 0]];
const standOf = ([group, out, row]) => STANDS.find((one) => one.group === group && one.out === out && one.row === row);
const LAST = standOf(EMPTY.at(-1));
const SHUTS = 1.3; // seconds an umbrella takes to close

/** When what happens from 2.25 to 2.28 */
function rainPlan(s) {
  const [groups, nobody, recipe, good] = [timesOf(s, '2.25', '2.26'), timesOf(s, '2.26', '2.27'), timesOf(s, '2.27', '2.28'), timesOf(s, '2.28', '2.29')];
  const first = groups.w('more') - 0.42;
  return {
    a: groups.a, got: groups.w('got'), other: groups.w('group', 1), first, step: (groups.b - 0.66 - first) / (EMPTY.length - 1),
    near: nobody.a - 0.2, there: nobody.a + 1.25, nobody: nobody.w('nobody'), knows: nobody.w('can'), yet: nobody.w('yet'),
    recipe: recipe.a - 0.3, read: recipe.w('read'), good: good.a - 0.36, end: good.b,
  };
}
/** How far an umbrella has closed: 0 = open, 1 = gone */
function shutAt(stand, t, q) {
  const n = EMPTY.findIndex(([group, out, row]) => group === stand.group && out === stand.out && row === stand.row);
  return n < 0 ? 0 : s2(lin(q.first + n * q.step, q.first + n * q.step + SHUTS, t));
}

/** Where the camera hangs: x, y = the place in the middle of the picture, k = px per centimetre */
function hanging(t, q) {
  const k = Math.exp(glide(t, [[q.a - 0.8, 0], [q.near, 0.034], [q.there, Math.log(CLOSE)], [q.end + 1.2, Math.log(CLOSE * 1.05)]]));
  const along = (1 - 1 / k) / (1 - 1 / CLOSE); // so that the place we go to moves on a straight line
  return { k, x: mix(960, LAST.x + 200 / CLOSE, along) + 0.8 * Math.sin(0.5 * t), y: mix(540, LAST.y - 60 / CLOSE, along) + 0.6 * Math.sin(0.63 * t + 1) };
}
/** Draws in centimetres of the ground */
function onGround(ctx, see, draw) {
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(see.k, see.k);
  ctx.translate(-see.x, -see.y);
  withUnit(see.k, () => draw(ctx));
  ctx.restore();
}
/** How far away from a place on the ground the picture ends, in centimetres */
const outside = (see, x, y, reach) => Math.abs(x - see.x) > 990 / see.k + reach || Math.abs(y - see.y) > 570 / see.k + reach;

// ── the stone ──
/** One seed out of two counting numbers: neighbours must not look alike */
const seedOf = (a, b) => (Math.imul(a + 37, 1597334677) ^ Math.imul(b + 101, 1103515245)) >>> 1;
/** Soft dark shape on the ground: the same outline many times, each a little smaller. draw(c, more) fills it `more` cm wider */
function softly(c, draw, a, wide = 9, layers = 9) {
  for (let i = 0; i < layers; i++) {
    c.fillStyle = rgba('#0c1035', (1 - (1 - a) ** (1 / layers)) * 1);
    c.beginPath();
    draw(c, wide * (1 - (i + 0.5) / layers));
    c.fill();
  }
}
const SLAB = [124, 86];
const slabs = () => memo('wet slabs', () => {
  const random = prng(2250);
  const list = [];
  for (let row = -5; row < 20; row++) for (let column = -5; column < 24; column++) list.push({ x: column * SLAB[0] + (row % 2 ? 52 : 0) - 40, y: row * SLAB[1] - 30, tone: random() });
  return list;
});
/** The wet stone under a grey sky: base tone, slabs, the light of the sky on the water */
function stone(ctx, see) {
  const [sx, sy] = [960 + (700 - see.x) * see.k * 0.12, 420 + (560 - see.y) * see.k * 0.12];
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#282d5a', (c) => halo(c, sx, sy, 1350, '#616a9f', 0.82, { flat: 0.8, grain: 0.2, op: 'source-over' }), (c) => halo(c, sx - 120, sy - 160, 700, '#929ac6', 0.44, { flat: 0.7, grain: 0.2, op: 'source-over' }));
  onGround(ctx, see, (c) => {
    for (const [test, colour] of [[(tone) => tone < 0.24, rgba('#141842', 0.2)], [(tone) => tone > 0.24 && tone < 0.42, rgba('#141842', 0.1)], [(tone) => tone > 0.78, rgba('#b6bce6', 0.09)]]) {
      c.fillStyle = colour;
      c.beginPath();
      for (const { x, y, tone } of slabs()) if (test(tone) && !outside(see, x + 62, y + 43, 80)) c.rect(x, y, ...SLAB);
      c.fill();
    }
  });
}
/** The gaps between the slabs, with a line of light on one edge */
function gaps(ctx, see, a = 1) {
  onGround(ctx, see, (c) => {
    for (const [shift, thick, colour] of [[0, 1.5, rgba('#12153f', 0.62)], [1.15, 0.6, rgba('#a9b2ea', 0.26)]]) {
      c.strokeStyle = colour;
      c.lineWidth = thick;
      c.save();
      c.globalAlpha *= a;
      c.beginPath();
      for (const { x, y } of slabs()) {
        if (outside(see, x + 62, y + 43, 80)) continue;
        c.moveTo(x + shift, y + SLAB[1]);
        c.lineTo(x + shift, y + shift);
        c.lineTo(x + SLAB[0], y + shift);
      }
      c.stroke();
      c.restore();
    }
  });
}
/** Where an umbrella was, the stone is still dry and pale. Drop after drop makes it dark again. since = seconds since the umbrella began to close */
function dryPlace(ctx, see, { x, y, phase }, since) {
  if (since <= 0 || since > 5.2 || outside(see, x, y, R)) return;
  const k = see.k;
  const half = Math.min(410, Math.ceil(R * k + 4));
  const [picture, c] = memo('one dry place', () => canvas(820, 820));
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, 2 * half, 2 * half);
  c.translate(half, half);
  const rim = Array.from({ length: 40 }, (_, i) => { const angle = (i / 40) * TURN; const r = k * R * (0.9 + 0.02 * Math.sin(5 * angle + phase) + 0.012 * Math.sin(11 * angle + 2 * phase)); return [r * Math.cos(angle), r * Math.sin(angle)]; });
  withUnit(1, () => form(c, (d) => blob(d, rim, { close: true, k: 0.5 }), '#a8abd6', sh(k * R * 0.7, k * R * 0.8, -k * 14, -k * 18, '#7a7fb4', 0.8), sh(-k * R * 0.8, -k * R * 0.8, 0, 0, '#c9cbec', 0.6)));
  c.setTransform(1, 0, 0, 1, 0, 0); // what is cut out has to be measured from the corner of the canvas
  c.globalCompositeOperation = 'destination-out';
  c.fillStyle = '#000000';
  const random = prng(seedOf(Math.round(1000 * phase), 25));
  c.beginPath();
  for (let i = 0; i < 620; i++) {
    const [angle, far, when, size] = [TURN * random(), Math.sqrt(random()), random(), random()];
    const land = 0.45 + 4.3 * when ** 0.75;
    if (since < land) continue;
    const r = (0.7 + 2.3 * size ** 3) * k * mix(0.35, 1, clamp((since - land) / 0.14));
    const [px, py] = [half + far * R * 0.93 * k * Math.cos(angle), half + far * R * 0.93 * k * Math.sin(angle)];
    c.moveTo(px + r, py);
    c.arc(px, py, r, 0, TURN);
  }
  c.fill();
  c.restore();
  ctx.save();
  ctx.globalAlpha *= 0.85 * (1 - smooth(3.4, 5.2, since));
  ctx.drawImage(picture, 0, 0, 2 * half, 2 * half, 960 + (x - see.x) * k - half, 540 + (y - see.y) * k - half, 2 * half, 2 * half);
  ctx.restore();
}

// ── the umbrellas ──
const TONES = [['#9a93d6', '#e2defc', '#4b4791'], ['#877fc8', '#d2ccf6', '#403c85'], ['#aaa5df', '#ece9ff', '#5a559f'], ['#7b78c2', '#c9c6f2', '#3a397f']];
/** An umbrella from straight above. shut 0 = open … 1 = folded to a thin star. turn = radians */
function cloth(c, tone, turn, shut) {
  const [base, lit, dark] = TONES[tone];
  const out = R * mix(1, 0.13, shut);
  const inner = out * mix(0.885, 0.3, s2(clamp(1.8 * shut)));
  const place = (angle, r) => [r * Math.cos(angle), r * Math.sin(angle)];
  const tips = Array.from({ length: 8 }, (_, i) => turn + (i / 8) * TURN);
  const bow = 2 * inner - 0.924 * out;
  const outline = (d) => { d.moveTo(...place(tips[0], out)); for (const angle of tips) d.quadraticCurveTo(...place(angle + TURN / 16, bow), ...place(angle + TURN / 8, out)); d.closePath(); };
  form(c, outline, base);
  for (const angle of tips) {
    const mid = angle + TURN / 16;
    const facing = 0.5 + 0.5 * Math.cos(mid - LIGHT);
    const [ex, ey] = place(mid, inner);
    form(c, (d) => { d.moveTo(0, 0); d.lineTo(...place(angle, out)); d.quadraticCurveTo(...place(mid, bow), ...place(angle + TURN / 8, out)); d.closePath(); }, mixHex(mixHex(base, dark, 0.5), mixHex(base, lit, 0.45), Math.round(16 * facing) / 16),
      sh(ex, ey, 0.25 * ex, 0.25 * ey, facing > 0.5 ? lit : dark, 0.2 + 1.3 * Math.abs(facing - 0.5)),
      shut > 0 && sh(...place(angle + TURN / 8, out), ...place(mid, 0.2 * out), dark, 0.8 * shut));
  }
  for (const angle of tips) form(c, limb([[0, 0], place(angle, 0.6 * out), place(angle, out)], [0.75, 0.6, 0.45], 12), rgba(Math.cos(angle - LIGHT) > 0 ? '#ffffff' : dark, 0.55));
  c.save();
  c.strokeStyle = rgba(lit, 0.75);
  c.lineWidth = 0.9;
  c.beginPath();
  outline(c);
  c.stroke();
  c.restore();
  if (shut < 0.2) halo(c, ...place(LIGHT, 0.46 * out), 21, '#ffffff', 0.4 * (1 - 5 * shut), { grain: 0.2, op: 'source-over' }); // the sky on the wet cloth
  form(c, (d) => d.arc(0, 0, mix(4.6, 2.6, shut), 0, TURN), mixHex(base, dark, 0.45), sh(3.5, 4, -1, -1.5, dark, 0.8));
  form(c, (d) => d.arc(-0.5, -0.7, 1.7, 0, TURN), '#f4f1ff', sh(1.4, 1.6, -0.4, -0.6, '#8f8ac8', 0.9));
}
/** Drops that stand on the cloth */
function beads(c, tone, seed) {
  const random = prng(40 + seed);
  for (let i = 0; i < 26; i++) {
    const [angle, far, r] = [TURN * random(), R * mix(0.2, 0.86, Math.sqrt(random())), 0.45 + 0.75 * random() ** 2];
    const [x, y] = [far * Math.cos(angle), far * Math.sin(angle)];
    form(c, (d) => d.arc(x + 0.35 * r, y + 0.45 * r, r, 0, TURN), rgba(TONES[tone][2], 0.55));
    form(c, (d) => d.arc(x, y, r, 0, TURN), rgba('#f2f0ff', 0.6));
  }
}
const openOne = (tone, spin, near) => art(`umbrella ${tone} ${spin} ${near}`, 112, 112, (c) => {
  c.translate(56, 56);
  withUnit(near ? 6.8 : 2.2, () => { cloth(c, tone, (spin * TURN) / 24, 0); if (near) beads(c, tone, 3 * tone + spin); });
}, near ? 6.8 : 2.2);
const shadowOfOne = () => soft('shadow of an umbrella', 160, 160, (c) => { c.fillStyle = '#10143c'; c.beginPath(); c.arc(80, 80, 50, 0, TURN); c.fill(); }, 13, 1);

/** Everybody who still stands there. opened(stand) 0..1 = how far an umbrella is there at all, while the picture begins */
function umbrellas(ctx, see, t, q, opened) {
  const list = STANDS.map((stand) => ({ ...stand, shut: Math.max(shutAt(stand, t, q), 1 - opened(stand)) })).filter((one) => one.shut < 1 && !outside(see, one.x, one.y, R + 20));
  onGround(ctx, see, (c) => {
    for (const { x, y, shut } of list) {
      const r = 80 * mix(1, 0.25, shut);
      c.save();
      c.globalAlpha *= 0.62 * (1 - shut);
      c.drawImage(shadowOfOne(), x - r + 6, y - r + 11, 2 * r, 2 * r);
      c.restore();
    }
  });
  return () => onGround(ctx, see, (c) => {
    for (const { x, y, spin, tone, phase, shut } of list) {
      const sway = 0.035 * Math.sin(0.9 * t + phase);
      c.save();
      c.translate(x + 0.9 * Math.sin(0.7 * t + phase), y + 0.8 * Math.sin(0.8 * t + 2 * phase));
      c.rotate(sway + 0.5 * shut);
      if (shut <= 0) c.drawImage(openOne(tone, spin, see.k > 2), -56, -56, 112, 112);
      else {
        c.globalAlpha *= 1 - smooth(0.93, 1, shut);
        cloth(c, tone, (spin * TURN) / 24, shut);
      }
      c.restore();
    }
  });
}

// ── somebody in a white coat, from straight above ──
const [COAT, LIT, SHADED] = WATCHER.coat;
const between = (one, two, u) => one.map((point, i) => point.map((value, n) => mix(value, two[i][n], u)));
const HEM = [
  [[-14, -11], [-7, -21], [6, -22], [15, -13], [18, 0], [15, 13], [6, 22], [-7, 21], [-14, 11], [-17, 0]],
  [[-12, -21], [6, -31], [32, -37], [56, -30], [66, -4], [60, 24], [35, 37], [7, 32], [-12, 22], [-8, 0]],
];
const BACK = [
  [[-9, -16], [0, -24], [8, -20], [11, -9], [11, 9], [8, 20], [0, 24], [-9, 16], [-12, 8], [-12, -8]],
  [[-14, -15], [-7, -25], [8, -27], [25, -19], [32, 0], [25, 19], [8, 27], [-7, 25], [-14, 15], [-18, 0]],
];
/** Where she is, how she stands: x, y, facing = radians (0 = she looks to the left, a quarter = up), crouch 0..1, way = centimetres she has walked, look = where her head turns */
function herAt(t, q) {
  const steps = [[q.a + 0.1, [963, 1190, TURN / 4]], [q.near - 0.95, [962, 470, TURN / 4]], [q.near - 0.1, [944, 366, TURN * 0.11]], [q.near + 0.62, [LAST.x + 93, LAST.y - 4, 0]]];
  const [x, y, facing] = glide(t, steps);
  return { x, y, facing, crouch: s2(lin(q.near + 0.45, q.near + 1.25, t)), way: 1190 - y + Math.abs(963 - x), walk: smooth(q.a, q.a + 0.3, t) * (1 - smooth(q.near + 0.3, q.near + 0.62, t)), look: 0.55 * Math.sin(1.9 * (t - q.a)) * (1 - smooth(q.near - 0.6, q.near + 0.2, t)) };
}
/** Draws her in centimetres around the place between her shoulders. arms = what lies under coat and head, held = what lies above the coat */
function fromAbove(c, { crouch, way, walk, look }, t, arms) {
  const middle = mix(0, 26, crouch);
  softly(c, (d, more) => blob(d, between(HEM[0], HEM[1], crouch).map(([x, y]) => { const far = Math.hypot(x - middle, y) || 1; return [x + (more * (x - middle)) / far + 3, y + (more * y) / far + 5]; }), { close: true, k: 0.5 }), 0.6, 11);
  const stride = Math.sin((way / 74) * Math.PI) * walk;
  for (const side of [-1, 1]) form(c, (d) => d.ellipse(mix(-7 - 13 * side * stride, -17, crouch), side * mix(8.5, 14, crouch), 10, 4.6, 0, 0, TURN), '#251c52', sh(0, side * 8.5 + 5, 0, side * 8.5 - 2, '#120d33', 0.7));
  form(c, (d) => blob(d, between(HEM[0], HEM[1], crouch), { close: true, k: 0.5 }), COAT, sh(mix(16, 62, crouch), mix(20, 34, crouch), mix(-2, 14, crouch), mix(-4, -6, crouch), SHADED, 0.95), sh(-8, mix(-24, -40, crouch), 4, 2, LIT, 0.9),
    ...(crouch > 0.05 ? [[-26, 0.4], [-13, 0.75], [15, 0.8], [27, 0.45]].flatMap(([y, deep]) => [ // the cloth lies on the ground in a few soft folds
      (d) => form(d, limb([[30, 0.62 * y], [46, 0.95 * y], [66, 1.2 * y]], [0.2, 1.5, 0.5], 20), rgba(SHADED, deep * crouch)),
      (d) => form(d, limb([[32, 0.62 * y - 1.4], [47, 0.95 * y - 2], [66, 1.2 * y - 1.4]], [0.2, 0.8, 0.3], 20), rgba(LIT, 0.8 * crouch))]) : []),
    crouch > 0.05 && ((d) => form(d, limb([[34, 0.5], [50, 0.2], [68, -0.6]], [0.3, 0.9, 1.6], 18), rgba(SHADED, crouch)))); // the slit at the back
  if (crouch > 0.02) for (const side of [-1, 1]) form(c, limb([[14, side * 12], [-10, side * 17], [mix(-8, -31, crouch), side * 15]], [9, 10.5, 8.6], 30), '#3f3a82', sh(0, side * 15 + 12, 0, side * 15 - 5, '#1f1c54', 0.9), sh(0, side * 15 - 11, 0, side * 15 - 2, '#7f7cc8', 0.7)); // knees
  if (crouch < 1) for (const side of [-1, 1]) { // arms that swing while she walks
    const swing = -11 * side * stride;
    const out = mix(1, 0.35, s2(clamp(1.6 * crouch)));
    form(c, limb([[0, side * 19 * out], [mix(-2, swing, 0.4), side * 25.5 * out], [swing - 5, side * 25 * out]], [6.6, 5.8, 4.4], 20), COAT, sh(8, side * 25 + 7, -4, side * 25 - 3, SHADED, 0.8), sh(-6, side * 25 - 8, 0, side * 25, LIT, 0.8));
    form(c, (d) => d.ellipse(swing - 10, side * 24.5 * out, 4.2, 2.9, 0, 0, TURN), WATCHER.skin[0], sh(swing - 7, side * 24.5 + 3, swing - 11, side * 24.5 - 1, WATCHER.skin[2], 0.8));
  }
  arms?.(c);
  const back = between(BACK[0], BACK[1], crouch);
  if (crouch > 0.05) form(c, (d) => blob(d, back.map(([x, y]) => [x + 2.2, y * 0.97 + 1.6]), { close: true, k: 0.5 }), rgba(SHADED, 0.55 * crouch)); // the back stands higher than the skirt of the coat
  form(c, (d) => blob(d, back, { close: true, k: 0.5 }), mixHex(COAT, LIT, 0.35), sh(26, 26, 2, -2, SHADED, 0.95), sh(-10, -27, 4, 0, LIT, 0.95),
    (d) => form(d, limb([[mix(2, 0, crouch), 0], [mix(8, 12, crouch), 0], [mix(12, 24, crouch), 0]], [0.15, 0.4, 0.15], 16), rgba(SHADED, 0.75)),
    (d) => { for (const side of [-1, 1]) form(d, limb([[-6, side * 13], [3, side * 16.5], [mix(8, 14, crouch), side * 15]], [0.15, 0.75, 0.15], 16), rgba(SHADED, 0.45)); },
    crouch > 0.3 && ((d) => { // the half belt with its two buttons
      form(d, limb([[25, -11], [26.6, 0], [25, 11]], [1.9, 1.9, 1.9], 20), mixHex(COAT, LIT, 0.2), sh(29, 0, 25.5, 0, SHADED, 0.9));
      for (const side of [-1, 1]) form(d, (e) => e.arc(25.3, side * 9, 0.95, 0, TURN), '#8f9ad2', sh(26.2, side * 9 + 1, 25, side * 9 - 0.4, '#4a5594', 0.9));
    }));
  // the collar and the head: hair with a parting and a bun, nothing of her face
  const hx = mix(-3, -20, crouch);
  form(c, (d) => blob(d, [[hx + 3, -9], [hx + 13, -9], [hx + 17, 0], [hx + 13, 9], [hx + 3, 9], [hx + 7, 0]], { close: true, k: 0.5 }), LIT, sh(hx + 14, 12, hx + 6, -4, SHADED, 0.9));
  c.save();
  c.translate(hx, 0);
  c.rotate(look);
  for (const side of [-1, 1]) form(c, (d) => d.ellipse(-0.5, side * 9.1, 2.2, 1.5, 0, 0, TURN), WATCHER.skin[0], sh(1, side * 9 + 2, -1, side * 9 - 1, WATCHER.skin[2], 0.7));
  form(c, (d) => d.ellipse(-11.6, 0, 1.8, 1.5, 0, 0, TURN), WATCHER.skin[1]);
  form(c, (d) => blob(d, [[-11.4, -3], [-8, -7.6], [0, -9.4], [8, -7.4], [11, 0], [8, 7.4], [0, 9.4], [-8, 7.6], [-11.4, 3], [-11.8, 0]], { close: true, k: 0.5 }), '#33254a', sh(8, 11, -2, -2, '#150e2e', 0.95), sh(-7, -11, 1, -1, '#8d79b6', 0.75),
    (d) => { for (const y of [-7, -4.8, -2.6, 2.6, 4.8, 7]) form(d, limb([[-11.5, 0.22 * y], [-3, y], [9.5, 0.5 * y]], [0.12, 0.34, 0.12], 18), rgba(y < 0 ? '#b3a3d4' : '#1a1236', 0.55)); },
    (d) => form(d, limb([[-12, 0], [0, 0.4], [8, 0]], [0.25, 0.4, 0.15], 14), rgba('#c79c86', 0.75)));
  form(c, (d) => d.ellipse(10.2, 0, 5.4, 5.9, 0, 0, TURN), '#33254a', sh(14, 6, 9, -2, '#150e2e', 0.95), sh(6.5, -6, 10, 0, '#8d79b6', 0.75),
    (d) => { for (const u of [-0.5, 0.1, 0.7]) form(d, limb([[6, 5 * u - 2.4], [10, 5 * u], [14.5, 5 * u - 1.4]], [0.1, 0.32, 0.1], 12), rgba('#b3a3d4', 0.45)); });
  c.restore();
}

// ── her two hands ──
const RAINY = { t: null, lines: 0.6, l: 0.55, r: 0.05, top: 0.7, shade: 0.8 };
/** One arm of hers in centimetres: shoulder, elbow and palm, size = the length of the hand, from the wrist to the tip of the middle finger, sun = where the light on it comes from */
function herArm(c, shoulder, elbow, palm, size, how, { wide = [40, 36, 27], part = 'all', look = WATCHER, sun = [-0.5, -0.86] } = {}) {
  const unit = size / 118;
  const into = ([x, y]) => [x / unit, y / unit];
  scaled(c, 0, 0, unit, (d) => fullArm(d, look, into(shoulder), into(palm), { ...RAINY, ...how }, { elbow: into(elbow), wide, sun, shine: 0.95, shade: 0.7, part }));
}
/** The folds of the forearm's sleeve where the elbow bends: three wedges that begin wide in the bend and run out along the outside. half = half the sleeve there in centimetres, colour = its shadow, a 0..1 = how deep they are */
function bendFolds(c, shoulder, elbow, wrist, half, colour, a) {
  if (a <= 0) return;
  const to = (point) => Math.atan2(point[1] - elbow[1], point[0] - elbow[0]);
  const [one, two] = [to(shoulder), to(wrist)];
  const inside = Math.sin(one - two) < 0 ? -1 : 1; // on which side of the forearm the bend lies
  const [along, across] = [[Math.cos(two), Math.sin(two)], [-Math.sin(two) * inside, Math.cos(two) * inside]];
  const at = (u, v) => [elbow[0] + half * (u * along[0] + v * across[0]), elbow[1] + half * (u * along[1] + v * across[1])];
  for (const [from, bow, end, deep, thick] of [[0.55, 0.05, -0.34, -0.55, 0.075], [0.86, 0.62, 0.5, -0.3, 0.1], [1.2, 1.18, 1.32, 0.12, 0.07]]) {
    form(c, limb([at(from, 1.02), at(bow, 0.35 + 0.4 * deep), at(end, deep)], [half * thick, 0.8 * half * thick, 0.05], 22), rgba(colour, 0.6 * a));
  }
}
const HAND = 31; // her open hand
/** Where her open hand is. out 0..1 = how far she holds it out */
const openPalm = (t, out) => [mix(-30, -76, out), mix(-10, -18, out) + 0.5 * Math.sin(1.1 * t)];
/** While she crouches her arms come forward from under her onto her knees: 0 = still hidden under her back … 1 = they lie there */
const laidDown = (crouch) => smooth(0.36, 1, crouch);
const fromUnder = (hidden, there, laid) => there.map((value, n) => mix(hidden[n], value, laid));
/** The right hand: it lies on her knee, then it is open in the rain */
function openHand(c, t, out, laid) {
  if (laid <= 0) return;
  const palm = fromUnder([4, -9], openPalm(t, out), laid);
  const how = { side: 'right', pose: mixPose(POSE.relaxed, POSE.bowl, 0.55), yaw: mix(70, 6, s2(clamp(1.3 * out - 0.2))), pitch: 4, roll: -90 + 3 * Math.sin(0.8 * t), t };
  softly(c, (d, more) => trace(d, limb([[mix(-20, -34, out), -20], [palm[0] + 12, palm[1] + 14], [palm[0] - 9, palm[1] + 15]], [6 + 0.7 * more, 6 + 0.7 * more, 6 + 0.7 * more], 24)), 0.5 * out, 8); // its shadow on the stone
  herArm(c, [-3, -20], fromUnder([8, -17], [mix(-14, -39, out), mix(-27, -34, out)], laid), palm, HAND, how, { wide: [36, 33, 25] });
}
/** The left hand: first a fist on her knee, then it turns, opens and comes up to us. Returns the middle of the ampoule in centimetres, its size and how far it has come */
function goodHand(t, q) {
  const [turn, open, up] = [s2(lin(q.good, q.good + 0.6, t)), s2(lin(q.good + 0.22, q.good + 0.74, t)), s2(lin(q.good, q.good + 1.15, t))];
  const size = mix(23, 47, up ** 1.2);
  const laid = laidDown(herAt(t, q).crouch);
  const palm = fromUnder([4, 8], [mix(-33, -60, up), mix(19, 7, up) + 0.6 * Math.sin(1.3 * t) * up], laid);
  const how = { side: 'left', pose: mixPose(mixPose(POSE.fist, POSE.bottle, 0.35), mixPose(POSE.bowl, POSE.open, 0.2), open), yaw: mix(196, 2, turn), pitch: mix(0, 6, turn), roll: mix(-78, -96, turn), t, shade: mix(0.8, 0.35, open), l: mix(0.55, 1, open), r: mix(0.05, 0.9, open), top: 1 };
  const { grip } = handAt(...palm, size, { ...how, pose: POSE.bottle });
  const middle = [mix(grip.x, palm[0] - 0.1 * size, open), mix(grip.y, palm[1] - 0.03 * size, open)];
  return { turn, open, up, size, laid, palm, how, middle, elbow: fromUnder([10, 17], [mix(-13, -15, up), mix(38, 49, up)], laid), tall: mix(0.36, 0.92, open) * size };
}
/** The arm that comes up to us: the nearer to the hand, the nearer to us and the wider is the sleeve. The medicine shines on it. part: 'upper' = from the shoulder to the elbow, it lies under her back · 'behind' = forearm, hand and the fingers behind the medicine · 'front' = the fingers before it */
function drawGood(c, t, g, part) {
  const shoulder = [4, 15];
  const near = Math.round(12 * g.open) / 12;
  const look = { ...WATCHER, coat: [mixHex(COAT, '#c08c92', near), mixHex(LIT, '#ffe4b2', near), mixHex(SHADED, '#6a3f78', near)], skin: WATCHER.skin.map((tone, i) => mixHex(tone, ['#dd7f35', '#ffc777', '#7c3526'][i], 0.72 * near)) };
  const how = { wide: [mix(36, 24, g.up), mix(34, 24, g.up), mix(25, 25, g.up)], sun: [-0.4, -0.92] }; // the light stays on the same side of the sleeve, else it would jump over in the middle of the move
  if (part === 'upper') return herArm(c, shoulder, g.elbow, g.palm, g.size, g.how, { ...how, part });
  if (part === 'behind') return herArm(c, shoulder, g.elbow, g.palm, g.size, { ...g.how, only: 'behind' }, { ...how, look, part: 'below' });
  herArm(c, shoulder, g.elbow, g.palm, g.size, g.how, { ...how, look, part: 'front' });
  return bendFolds(c, shoulder, g.elbow, g.palm, (how.wide[1] * g.size) / 118, look.coat[2], smooth(0.35, 0.8, g.up));
}

// ── the recipe ──
/** The wet tape comes down between the slabs with the water, in picture px of the close view. come 0..1 = how far its beginning has got */
function wetTape(ctx, see, t, q) {
  if (t < q.recipe) return;
  const line = flowing([[-150, 560], [110, 655], [400, 742], [700, 756], [980, 742], [1230, 800], [1500, 900]], 90);
  const at = ([x, y]) => [see.x + (x - 960) / CLOSE + (LAST.x + 200 / CLOSE - see.x), see.y + (y - 540) / CLOSE + (LAST.y - 60 / CLOSE - see.y)];
  const since = t - q.recipe;
  const run = 255 * (1 - Math.exp(-since / 0.62)) + 9 * since; // centimetres the paper has come
  const points = line.map(at).map(([x, y], i) => [x + 0.5 * Math.sin(0.09 * i * 7 + 1.7 * t), y + 0.7 * Math.sin(0.06 * i * 7 - 2.1 * t)]);
  const rows = along(points, 17, { light: (u) => 0.32 * Math.sin(17 * u + 1.2 * t), start: 0 });
  const there = rows.filter((row) => row.s <= run);
  if (there.length < 3) return;
  const middle = there.map((row) => [(row.a[0] + row.b[0]) / 2, (row.a[1] + row.b[1]) / 2]);
  onGround(ctx, see, (c) => {
    softly(c, (d, more) => trace(d, limb(middle.map(([x, y]) => [x + 0.8, y + 1.6]), [8.3 + more, 8.3 + more], there.length)), 0.55, 4);
    tape(c, there.map((row) => ({ ...row, s: row.s - run })), { pitch: 10.6, shift: -2622 * 10.6, size: 0.7, wet: 0.7, ink: '#141a5c', shade: '#6f6cae' }); // from letter 2594 on they are well mixed
    for (const edge of ['a', 'b']) form(c, limb(there.map((row) => row[edge]), [0.32, 0.32], there.length), rgba(edge === 'a' ? '#ffffff' : '#c8c8f0', edge === 'a' ? 0.75 : 0.3)); // water along its edges
    const random = prng(seedOf(227, 4));
    for (let i = 0; i < 34; i++) { // drops that stand on the paper
      const [place, across, r] = [random(), 0.8 * (random() - 0.5), 0.5 + 0.9 * random() ** 2];
      const row = rows[Math.floor(place * (rows.length - 1))];
      if (row.s > run - 2) continue;
      const [x, y] = [mix(row.a[0], row.b[0], 0.5 + across), mix(row.a[1], row.b[1], 0.5 + across)];
      form(c, (d) => d.arc(x + 0.3 * r, y + 0.4 * r, r, 0, TURN), rgba('#5c5a98', 0.4));
      form(c, (d) => d.arc(x, y, r, 0, TURN), rgba('#e9e9ff', 0.75));
      form(c, (d) => d.arc(x - 0.3 * r, y - 0.3 * r, 0.3 * r, 0, TURN), '#ffffff');
    }
  });
}

// ── the rain ──
/** Rain from straight above: the drops fall away from us, so they run towards the middle of the picture and end as small rings. gold = { x, y, r, a }: a light on the screen that they pass */
function rain(ctx, t, q, { a = 1, gold = null } = {}) {
  if (a <= 0) return;
  const near = smooth(1.2, 6, hanging(t, q).k);
  const count = 480;
  const amount = mix(1, 0.42, near); // close up there are fewer, but larger ones
  const FALL = 0.34;
  const paths = [[], []];
  const rings = [];
  for (let i = 0; i < count; i++) {
    const own = prng(seedOf(i, 9100));
    const [period, start, last] = [0.74 + 0.4 * own(), 3 * own(), own()];
    if (last > amount) continue;
    const n = Math.floor((t + start) / period);
    const age = t + start - n * period;
    const random = prng(seedOf(i, n));
    const [gx, gy, heavy] = [(random() - 0.5) * 2040, (random() - 0.5) * 1200, random()];
    if (age < FALL) {
      const high = (sec) => 1 / (1 - Math.min(0.72, mix(0.8, 1.9, near) * sec)); // how much nearer to us, so how much further from the middle
      const [one, two] = [high(FALL - age), high(FALL - age + mix(0.045, 0.034, near))];
      const lit = gold ? clamp(1.25 - Math.hypot(960 + gx * one - gold.x, 540 + gy * one - gold.y) / gold.r) * gold.a : 0;
      paths[lit > 0.3 ? 1 : 0].push([960 + gx * one, 540 + gy * one, 960 + gx * two, 540 + gy * two, (0.55 + 0.6 * heavy) * mix(1.9, 2.8, near)]);
    } else if (age < FALL + 0.42) {
      const born = hanging(t - (age - FALL), q);
      const now = hanging(t, q);
      const world = [born.x + gx / born.k, born.y + gy / born.k];
      rings.push([960 + (world[0] - now.x) * now.k, 540 + (world[1] - now.y) * now.k, (age - FALL) / 0.42, (0.7 + 0.6 * heavy) * mix(6, 25, near)]);
    }
  }
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  for (const [x, y, u, r] of rings) {
    const size = r * (1 - (1 - u) ** 2);
    ctx.strokeStyle = rgba('#dfe4ff', 0.4 * (1 - u));
    ctx.lineWidth = mix(1.2, 2.2, near) * (1 - 0.5 * u);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TURN);
    ctx.stroke();
  }
  for (const [list, colour] of [[paths[0], rgba('#e6ebff', 0.42)], [paths[1], rgba('#ffdf9c', 0.75)]]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (const [x0, y0, x1, y1, wide] of list) { // thin at the lower end, wider where it is nearer to us
      const long = Math.hypot(x1 - x0, y1 - y0) || 1;
      const [ox, oy] = [(-(y1 - y0) / long) * wide * 0.5, ((x1 - x0) / long) * wide * 0.5];
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 + ox, y1 + oy);
      ctx.lineTo(x1 - ox, y1 - oy);
      ctx.closePath();
    }
    ctx.fill();
  }
  ctx.restore();
}
/** The drops that fall into the open hand: small rings on the skin and a little water that stays */
function waterInHand(c, t, out, since) {
  const full = smooth(0, 1.4, since);
  if (full <= 0) return;
  const [mx, my] = openPalm(t, out);
  const pool = [[-6.2, -1.2], [-2.4, -3.4], [2.6, -2.8], [4.4, 0.2], [1.6, 2.6], [-4, 2]].map(([x, y]) => [mx + 1 + x * full, my + 0.6 + y * full]);
  form(c, (d) => blob(d, pool, { close: true, k: 0.5 }), rgba('#cfd9ff', 0.26 * full), sh(mx + 6, my + 4, mx, my, '#e9efff', 0.55 * full));
  form(c, limb(pool.slice(3), [0.1, 0.42, 0.1], 14), rgba('#ffffff', 0.85 * full));
  form(c, limb([[mx - 3.4 * full, my - 0.6], [mx - 1.4 * full, my - 1.5]], [0.34, 0.34], 6), rgba('#ffffff', 0.8 * full));
  for (let i = 0; i < 3; i++) {
    const n = Math.floor((t + 0.31 * i) / 0.93);
    const u = ((t + 0.31 * i) / 0.93 - n) / 0.45;
    const random = prng(seedOf(n, i));
    const [x, y] = [mx + 8 * (random() - 0.5), my + 5 * (random() - 0.5)];
    if (u >= 1) continue;
    c.save();
    c.strokeStyle = rgba('#ffffff', 0.7 * (1 - u));
    c.lineWidth = 0.35;
    c.beginPath();
    c.ellipse(x, y, 0.4 + 3.2 * u, 0.4 + 2.7 * u, 0, 0, TURN);
    c.stroke();
    c.restore();
  }
}

// ── what is written ──
function saying(ctx, t, q, see) {
  const gone = 1 - smooth(1.04, 1.42, see.k); // before the edge of the picture cuts them
  if (gone > 0) {
    onGround(ctx, see, (c) => { // it lies on the stone and goes with it when we come nearer
      c.globalAlpha *= gone;
      words(c, t, [{ w: 'GOT', t: q.got }, { w: 'IT', t: q.got + 0.2 }], 960 - 156 - 295, 224, { size: 84, lead: 0, align: 'center' });
      words(c, t, [{ w: 'DIDN’T', t: q.other - 0.05 }, { w: 'GET', t: q.other + 0.22 }, { w: 'IT', t: q.other + 0.42 }], 960 + 156 + 295, 224, { size: 84, lead: 0, align: 'center' });
    });
    type(ctx, 'SCHEMATIC', 104, 98, { size: 27, font: 'sans', weight: 600, sp: 2.4, color: '#c3c2ec', a: gone * smooth(q.got - 0.1, q.got + 0.25, t) });
  }
  const over = 1 - smooth(q.good - 0.75, q.good - 0.3, t);
  if (over <= 0 || t < q.nobody - 0.2) return;
  ctx.save();
  ctx.globalAlpha *= over;
  words(ctx, t, [{ w: 'NOBODY', t: q.nobody }, { w: 'KNOWS', t: q.knows }, { w: 'YET', t: q.yet }], 104, 206, { size: 138, lead: 0.05 });
  ctx.restore();
}

/** Where the lifted ampoule is on the screen, and how high: for the light that leaves the picture with it */
export function ampouleOnTheScreen(t, s) {
  const q = rainPlan(s);
  const [see, her, g] = [hanging(t, q), herAt(t, q), goodHand(t, q)];
  return { x: 960 + (her.x + g.middle[0] - see.x) * see.k, y: 540 + (her.y + g.middle[1] - see.y) * see.k, h: g.tall * see.k };
}

/** 2.25 to 2.28 in one piece. opened(stand) 0..1 = the umbrellas while the picture begins, ground, word, wet 0..1 = what is already there, held = false: the ampoule has left the hand */
export function rainPicture(ctx, t, s, { opened = () => 1, ground = 1, word = 1, wet = 1, under = null, held = true } = {}) {
  const q = rainPlan(s);
  const see = hanging(t, q);
  ctx.save();
  ctx.globalAlpha *= ground;
  stone(ctx, see);
  EMPTY.forEach((place, n) => dryPlace(ctx, see, standOf(place), t - (q.first + n * q.step) - 0.12));
  gaps(ctx, see);
  ctx.restore();
  under?.(ctx);
  wetTape(ctx, see, t, q);
  const cover = umbrellas(ctx, see, t, q, opened);
  const her = herAt(t, q);
  const out = s2(lin(q.nobody - 0.62, q.nobody + 0.02, t));
  const g = goodHand(t, q);
  const light = smooth(q.good + 0.26, q.good + 0.95, t);
  const onHer = (draw) => onGround(ctx, see, (c) => { c.translate(her.x, her.y); c.rotate(her.facing); draw(c); });
  const goodThing = (c) => {
    if (g.laid <= 0) return;
    drawGood(c, t, g, 'behind');
    if (held) withUnit(1 / see.k, () => { // the ampoule keeps its own grain
      c.save();
      c.scale(1 / see.k, 1 / see.k);
      ampoule(c, g.middle[0] * see.k, g.middle[1] * see.k, g.tall * see.k, t, { turn: mix(0.32, 0, g.turn), glow: mix(0.7, 1, light), shine: mix(0.12, 1, light) });
      c.restore();
    });
    drawGood(c, t, g, 'front');
  };
  if (ground > 0.5) {
    onHer((c) => {
      fromAbove(c, her, t, (d) => {
        openHand(d, t, out, g.laid);
        if (g.laid > 0) drawGood(d, t, g, 'upper');
        if (g.up <= 0) goodThing(d);
      });
      waterInHand(c, t, out, t - q.nobody);
    });
  }
  cover();
  let gold = null;
  if (g.up > 0) {
    const [ax, ay] = [960 + (her.x + g.middle[0] - see.x) * see.k, 540 + (her.y + g.middle[1] - see.y) * see.k];
    ctx.save(); // the grey day steps back, but keeps its shadows: it is multiplied, not covered
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = rgba('#4c4690', 0.82 * light);
    ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.restore();
    halo(ctx, ax, ay, 1250, '#ff9a4a', 0.95 * light, { grain: 0.25, op: 'overlay' }); // the light falls on stone, paper and coat
    halo(ctx, ax, ay, 820, '#ffb35c', 0.8 * light, { grain: 0.2, op: 'overlay' });
    halo(ctx, ax, ay, 560, '#ff9a3e', 0.42 * light, { grain: 0.12 }); // and a little hangs in the wet air
    onHer(goodThing);
    halo(ctx, ax, ay, 330, '#ffb350', 0.26 * light, { grain: 0 });
    gold = { x: ax, y: ay, r: 620, a: light };
  }
  rain(ctx, t, q, { a: wet, gold });
  if (word > 0) saying(ctx, t, q, see);
}

// ── from the wall to the stone ──
/** A group as one dark shape: a rounded field, as points from the middle of its upper edge clockwise. more = wider on every side */
function field(group, more = 0) {
  const [x, y, w, h, r] = [960 + (group ? 1 : -1) * 467, 560, 370 + more, 282 + more, 60 + more];
  const corner = (cx, cy, from) => Array.from({ length: 9 }, (_, i) => { const angle = from + (i / 8) * (TURN / 4); return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]; });
  return resample([[x, y - h], ...corner(x + w - r, y - h + r, -TURN / 4), ...corner(x + w - r, y + h - r, 0), ...corner(x - w + r, y + h - r, TURN / 4), ...corner(x - w + r, y - h + r, TURN / 2)], 180);
}
/** 2.24 → 2.25: the two shadows part again, one goes to the left and one to the right. The wall grows grey and is wet stone, and in both shadows the umbrellas open */
export const shadowsAreGroups = {
  k: 'fn',
  lead: 0.5,
  dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const part = s2(clamp((u - 0.04) / 0.62));
    const { outlines, cast } = sistersShadows(t, s);
    const shapes = (more) => outlines(more).map((points, i) => morph(points, field(i ? 0 : 1, more), part));
    if (u < 0.62) sistersPicture(ctx, t, s, { down: 600 * smooth(0, 0.36, u), word: 1 - smooth(0, 0.16, u), raise: 900 * smooth(0, 0.46, u) ** 1.3, shapes, gold: 1 - smooth(0, 0.14, u) });
    const grey = smooth(0.16, 0.6, u);
    const full = (stand) => s2(clamp((u - 0.44 - 0.06 * stand.from) / 0.3));
    rainPicture(ctx, t, s, { opened: full, ground: grey, wet: smooth(0.5, 0.95, u), under: (c) => cast(c, shapes, grey * (1 - smooth(0.62, 0.96, u))) });
    return undefined;
  },
};
