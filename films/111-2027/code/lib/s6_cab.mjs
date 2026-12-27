// S.07 to S.09 · Up in the tower at dawn, you next to Kyle, nine lights in front of you. You lean to the microphone, and what you say stands in the sky: CLEARED TO LAND.
// Then down through the glass to one single desk on the dark field, in the evening it all began. She writes an email, its letters become landing lights, and KJ's small plane comes down between them.
import { circlePts, form, glide, halo, H, limb, lin, mix, orb, P, personF, prng, rgba, s2, scaled, sh, W, xo } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye, place } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { plane } from './plane.mjs';
import { GOLD, runway } from './runway.mjs';
import { fullArm } from './s3_teile.mjs';
import { landingLights } from './s4_queue.mjs';
import { flyingType, glance, inSteps, underneath } from './s6_teile.mjs';

export function cabPlan(s) {
  const cleared = s.w('cleared');
  return {
    start: s.r('S.07'), tower: s.w('tower'), kyle: s.w('kyle'), row8: s.r('S.08'), cleared, line: s.w('your line'), row9: s.r('S.09'), landed: s.w('landed'), person: s.w('one person'),
    sat: s.w('sat down'), evening: s.w('one evening'), wrote: s.w('wrote'), email: s.w('an email'), end: s.r('S.10'),
  };
}

// ── the camera: from the tower down to the desk, always towards it ──
const FAR = 300;
const NEAR = 5.8;
const HORIZON = 556;
function flight(t, p, tilt = 0) {
  const down = smooth(p.row9 - 0.5, p.person + 0.12, t);
  const far = Math.exp(mix(Math.log(FAR), Math.log(NEAR), down));
  const share = (far - NEAR) / (FAR - NEAR);
  const calm = glide(t, [[p.person - 0.3, 0], [p.end + 1, 1]]);
  const see = eye({ at: [mix(0.6, 6, share) + 0.16 * calm, mix(2.35, 50, share) - 0.12 * calm, -far + 0.5 * calm], f: 1350, cx: W / 2, cy: mix(HORIZON, 392, down) + tilt, near: 0.3 });
  return { see, down, night: s2(lin(0.12, 0.62, down)) };
}

// ── the land ──
/** The sky over a horizon at the height `horizon`, night 0 = dawn … 1 = night. Everything in it hangs on the horizon, so a camera can tilt */
export function sky(c, horizon, night) {
  c.fillStyle = inSteps('#34419c', '#0b1040', night);
  c.fillRect(-60, -60, W + 120, H + 120);
  if (horizon < -40) return;
  form(c, (q) => q.rect(-60, -60, W + 120, horizon + 60), inSteps('#4a4fb0', '#0d1348', night), sh(0, horizon - 620, 0, horizon - 120, inSteps('#2f3c96', '#090d38', night), 0.8), sh(0, horizon + 4, 0, horizon - 430, inSteps('#e8906e', '#2f2c86', night), 0.95), sh(0, horizon + 4, 0, horizon - 170, inSteps('#ffd391', '#7c4a92', night), 0.85));
  if (night > 0.2) {
    const random = prng(19);
    for (let i = 0; i < 150; i++) {
      const [x, y, r, a] = [W * random(), horizon - 110 - 900 * random(), 1 + 1.8 * random(), 0.35 + 0.5 * random()];
      if (y > -4) form(c, circlePts(x, y, r, 8), rgba('#e4e4ff', a * lin(0.2, 0.9, night)));
    }
  }
  const sun = 1 - lin(0, 0.7, night);
  if (sun <= 0) return;
  halo(c, 960, horizon, 760, '#ffb866', 0.7 * sun, { flat: 0.62 });
  form(c, (q) => { q.arc(960, horizon + 26 + 60 * (1 - sun), 92, Math.PI, 0); q.closePath(); }, '#fff0c2', orb(960, horizon, 92, '#fffbe6', 1));
  // long thin clouds, lit from below
  for (const [x, y, w] of [[300, 372, 330], [1540, 318, 380], [1190, 436, 210], [640, 456, 190], [80, 262, 260]]) form(c, limb([[x - w, y + 6], [x - 0.3 * w, y - 5], [x + 0.4 * w, y + 3], [x + w, y - 4]], [1, 9, 10, 1], 40), rgba('#ffd9a8', 0.5 * sun), sh(0, y - 14, 0, y + 3, '#8f7cc8', 0.7));
}
/** Hills and ground under that sky. see.horizon = its height in the picture */
export function land(c, see, night) {
  const horizon = see.horizon;
  const tone = (day, dark) => inSteps(day, dark, night);
  // hills at the edge
  const range = (seed, up, colour) => {
    const random = prng(seed);
    const points = Array.from({ length: 15 }, (_, i) => [-80 + 150 * i, horizon - up * (0.35 + 0.65 * random()), 0]);
    form(c, (q) => { q.moveTo(-90, horizon + 12); points.forEach(([x, y], i) => (i ? q.quadraticCurveTo(points[i - 1][0] + 75, points[i - 1][1], x, y) : q.lineTo(x, y))); q.lineTo(W + 180, horizon + 12); q.closePath(); }, colour);
  };
  range(4, 46, tone('#a06a8c', '#141650'));
  range(9, 24, tone('#6f4f8e', '#10123f'));
  form(c, (q) => q.rect(-60, horizon, W + 120, H), tone('#4b3f86', '#0f1040'), sh(0, horizon, 0, horizon + 130, tone('#e79a78', '#2a2566'), 0.75), sh(0, H + 60, 0, horizon + 120, tone('#231a5a', '#080a2c'), 0.9));
  if (night >= 1) return;
  c.save();
  c.globalAlpha *= 1 - night;
  const quad = (x0, x1, z0, z1) => [see([x0, 0, z0]), see([x1, 0, z0]), see([x1 + 40, 0, z1]), see([x0 + 40, 0, z1])];
  const random = prng(27);
  for (let row = 0; row < 7; row++) for (let i = -7; i < 8; i++) { // fields
    const [z0, z1] = [40 * 1.62 ** row, 40 * 1.62 ** (row + 1)];
    const wide = 90 * 1.4 ** row;
    const [tint, shift] = [Math.floor(random() * 4), random()];
    if (i === 0 || (row < 5 && Math.abs(i + 0.5) < 1.2)) continue;
    const corners = quad((i + 0.1 * shift) * wide, (i + 0.94) * wide, z0, z1 * 0.985);
    if (corners.some((point) => point[3] < 1) || corners[2][0] < -100 || corners[0][0] > W + 100) continue;
    form(c, corners, ['#5a4a98', '#6d5596', '#3f4a90', '#85608f'][tint], sh(0, corners[2][1], 0, corners[0][1], '#c98a86', 0.45));
  }
  // the town, still asleep: a few lights
  for (let i = 0; i < 60; i++) { const [x, z] = [mix(-900, -250, random()), mix(700, 1700, random())]; const [sx, sy] = see([x, 0, z]); form(c, circlePts(sx, sy, 1.2 + 1.4 * random(), 8), i % 5 ? '#ffe0a4' : '#bff0ff'); }
  c.restore();
}
/** Nine lights: they wait in a long bend, and when they are cleared, the first ones start to sink */
const BEND = [[806, 356], [884, 338], [966, 338], [1046, 352], [1116, 380], [1152, 416], [1138, 452], [1086, 484], [1018, 512]];
function nine(c, t, p, a) {
  if (a <= 0) return;
  const goes = 0.55 * Math.max(0, t - p.line) ** 1.4;
  BEND.forEach((_, i) => {
    const u = Math.min(8.6, i + goes);
    const n = Math.min(7, Math.floor(u));
    const [x, y] = [mix(BEND[n][0], BEND[n + 1][0], u - n), mix(BEND[n][1], BEND[n + 1][1], u - n) + 2.4 * Math.sin(1.1 * t + 1.3 * i)];
    const r = mix(7.4, 3.6, u / 8);
    halo(c, x, y, 8.5 * r, '#ffdc92', 0.85 * a, { grain: 0.25 });
    form(c, [[x - 2.7 * r, y - 0.2 * r, 1], [x, y - 0.75 * r], [x + 2.7 * r, y - 0.2 * r, 1], [x, y + 0.5 * r]], rgba('#3a2f86', 0.9 * a));
    form(c, circlePts(x, y, r, 18), rgba('#fffbe6', a));
  });
}

// ── the cab ──
/** One layer of the cab, `deep` metres in front of us, when we have gone `way` metres forward. Gone when we have passed it. over = the height in the picture that stays where it is */
function layer(c, deep, way, over, draw) {
  const left = deep - way;
  if (left < 0.12) return;
  scaled(c, 960, over, deep / left, (q) => { q.translate(-960, -over); draw(q); });
}
const DARK = { wall: '#1d1140', lit: '#e89a62', deep: '#0f0a2c' };
const STRUT = { top: [226, 40], bottom: [150, 830], wide: [34, 46] }; // the left one of the two great struts
const PANES = 3.7; // so many metres in front of us is the glass, when we stand where we stop
const STEP = 1.3; // so many metres behind that place we come in
/** How far we have come forward inside the cab, in metres: from the stairs to a place right behind the two, then hardly at all */
const stepIn = (t, p) => -STEP * (1 - glide(t, [[p.start - 0.62, 0], [p.kyle + 0.1, 1]])) + 0.16 * glide(t, [[p.start - 0.6, 0], [p.row9, 1]]);
/** Where the left strut stands on the screen at time t, for the way in */
export function strutNow(t, s) {
  const k = PANES / (PANES - stepIn(t, cabPlan(s)));
  const at = ([x, y]) => [960 + (x - 960) * k, 600 + (y - 600) * k];
  return { top: at(STRUT.top), bottom: at(STRUT.bottom), wide: STRUT.wide.map((px) => px * k) };
}
function glass(c) {
  // the two great struts, behind them on both sides one more, the frame, the blinds
  for (const side of [-1, 1]) {
    const X = (x) => (side < 0 ? x : W - x);
    const { top, bottom, wide } = STRUT;
    const strut = (dx, dy) => form(c, [[X(top[0] - wide[0] + dx), top[1]], [X(top[0] + dx), top[1]], [X(bottom[0] + dy), bottom[1]], [X(bottom[0] - wide[1] + dy), bottom[1]]].map(([x, y]) => [x, y, 1]), DARK.wall, sh(X(196 + dx), 0, X(168 + dx), 0, DARK.lit, 0.75));
    const blind = (from, to) => {
      form(c, [[X(from), 40], [X(to), 40], [X(to - 8), 140 + 20 * side], [X(from), 150 + 20 * side]], '#2b1a55', sh(0, 176, 0, 110, '#a86a74', 0.6));
      for (let i = 0; i < 4; i++) form(c, (q) => q.rect(Math.min(X(from), X(to - 2)), 60 + 24 * i, to - from - 2, 3), rgba(DARK.deep, 0.6));
    };
    strut(0, 0);
    strut(-500, -590);
    form(c, [[X(-900), 34, 1], [X(top[0]), 44, 1], [X(top[0]), 66, 1], [X(-900), 74, 1]], DARK.wall);
    blind(-250, 196);
    blind(-900, -306);
  }
  form(c, (q) => { q.moveTo(-900, -900); q.lineTo(W + 900, -900); q.lineTo(W + 900, 44); q.quadraticCurveTo(960, 86, -900, 44); q.closePath(); }, DARK.deep, sh(0, 82, 0, 44, '#9a5a5e', 0.7));
  // a breath of light on the panes
  for (const [a, b] of [[330, 420], [452, 478]]) form(c, [[a + 300, 40], [b + 300, 40], [b, 830], [a, 830]], rgba('#fff0d8', 0.07));
}
function radar(c, x, y, w, h, t, seed) {
  form(c, (q) => q.roundRect(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 12), DARK.deep, sh(x < 960 ? x + w / 2 + 14 : x - w / 2 - 14, 0, x < 960 ? x + w / 2 - 6 : x - w / 2 + 6, 0, DARK.lit, 0.6));
  form(c, (q) => q.rect(x - 16, y + h / 2 + 10, 32, 40), DARK.deep);
  form(c, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, 6), '#0b2350', orb(x, y, 0.7 * w, '#145a86', 0.8), (q) => {
    for (const r of [0.16, 0.3, 0.44]) { q.save(); q.strokeStyle = rgba(P.c2, 0.5); q.lineWidth = 2; q.beginPath(); q.arc(x, y, r * w, 0, 7); q.stroke(); q.restore(); }
    const turn = 1.1 * t + seed;
    form(q, [[x, y], [x + w * Math.cos(turn), y + w * Math.sin(turn)], [x + w * Math.cos(turn - 0.5), y + w * Math.sin(turn - 0.5)]], null, sh(x + 0.5 * w * Math.cos(turn), y + 0.5 * w * Math.sin(turn), x + 0.5 * w * Math.cos(turn - 0.5), y + 0.5 * w * Math.sin(turn - 0.5), P.c2, 0.55, 1.4));
    for (let i = 0; i < 9; i++) form(q, circlePts(x + (0.06 + 0.044 * i) * w * Math.cos(i * 0.62 + seed), y + (0.06 + 0.034 * i) * w * Math.sin(i * 0.62 + seed), 4, 12), P.g1);
  });
  halo(c, x, y, 0.95 * w, P.c2, 0.35);
}
function console2(c, t, p, on) {
  radar(c, 306, 716, 268, 172, t, 0.4);
  radar(c, 1630, 722, 250, 160, t, 2.6);
  form(c, (q) => { q.moveTo(-700, 838); q.quadraticCurveTo(960, 800, W + 700, 838); q.lineTo(W + 700, 2400); q.lineTo(-700, 2400); q.closePath(); }, '#2a1850', sh(0, 806, 0, 868, '#d98a64', 0.8), sh(0, 1100, 0, 860, DARK.deep, 0.9));
  // strips with the names of flights, a cup, buttons
  for (let i = 0; i < 4; i++) form(c, [[1092 + 34 * i, 846], [1118 + 34 * i, 846], [1128 + 36 * i, 902], [1098 + 36 * i, 902]], i % 2 ? '#e9dcc4' : '#f6ecd6', sh(0, 906, 0, 850, '#7a5a86', 0.7));
  form(c, circlePts(TALK[0], TALK[1], 31, 40), DARK.deep);
  form(c, (q) => q.ellipse(TALK[0], TALK[1] - 5 + 5 * on, 24, 17, 0, 0, 7), inSteps('#8f6126', '#ffd76a', on), sh(TALK[0], TALK[1] + 14, TALK[0], TALK[1] - 12, '#5a3a1c', 0.6 * (1 - on)));
  if (on > 0) halo(c, TALK[0], TALK[1] - 6, 110, '#ffc452', 0.9 * on);
}
const TALK = [1034, 872];
/** The microphone on its bent neck. to 0..1 = it has been drawn over to you */
function microphone(c, to, on) {
  const head = [mix(944, 884, to), mix(560, 574, to)];
  form(c, limb([[956, 838], [980, 742], [972, 640], head], [9, 8, 7.5, 7], 60), '#150c34', sh(990, 0, 966, 0, DARK.lit, 0.85), sh(938, 0, 952, 0, DARK.lit, 0.5));
  scaled(c, head[0], head[1], 1, (q) => {
    form(q, (b) => b.roundRect(-26, -78, 52, 96, 26), '#1a1040', sh(34, 0, 8, 0, '#ffc98a', 0.85), sh(-34, 0, -12, 0, '#ffc98a', 0.55));
    for (let i = 0; i < 4; i++) form(q, (b) => b.rect(-26, -62 + 15 * i, 52, 4), rgba('#0a0624', 0.8));
    form(q, (b) => b.rect(-26, -4, 52, 9), inSteps('#6b431b', '#ffd76a', on));
  }, -0.32 - 0.12 * to);
  if (on > 0) halo(c, head[0], head[1], 130, '#ffce70', 0.55 * on);
}
function pair(c, t, p) {
  const leans = s2(lin(p.cleared - 0.75, p.cleared - 0.18, t)) * (1 - 0.35 * s2(lin(p.line - 0.1, p.line + 0.5, t)));
  const looks = s2(lin(p.kyle - 0.42, p.kyle - 0.02, t)) * (1 - s2(lin(p.cleared - 0.5, p.cleared - 0.05, t)));
  const nods = s2(lin(p.line - 0.05, p.line + 0.2, t)) * (1 - s2(lin(p.line + 0.4, p.line + 0.75, t)));
  const press = s2(lin(p.cleared - 0.24, p.cleared - 0.14, t));
  // Kyle on the right, his hands in the pockets of his short jacket
  const kyle = { x: 1362, h: 1300 };
  const his = 442 + 0.922 * kyle.h;
  const lays = s2(lin(p.line - 0.3, p.line + 0.12, t)); // his hand on your shoulder
  const bends = -46 * lays;
  personF(c, kyle.x, his, kyle.h, { t: t + 1.3, back: 1, short: 1, look: CAST.kyle, hair: 'short', arms: 'none', lean: bends, ...glance(-0.9 * looks - 0.6 * lays), nod: -0.5 * nods, l: 1, r: 0.75, shade: 0.95 });
  // you on the left
  const you = { x: 566, h: 1260 };
  const unit = you.h / 1000;
  const feet = 466 + 0.922 * you.h;
  const lean = 104 * leans;
  personF(c, you.x, feet, you.h, { t, back: 1, look: CAST.you, hair: 'short', arms: 'none', lean, ...glance(0.8 * looks * (1 - leans) + 0.66 * leans), nod: -0.35 * leans, l: 0.75, r: 1, shade: 0.92 });
  scaled(c, you.x, feet, unit, (q) => {
    const light = { shine: 0.9, rim: 0.5, shade: 0.8 };
    fullArm(q, CAST.you, [-98 + lean, -756], [-150 + 0.6 * lean, -470], { pose: POSE.relaxed, side: 'left', yaw: 160, pitch: 0.6, roll: 184 }, { bend: 1, elbow: [-170 + 0.8 * lean, -610], size: 116, sun: [-0.8, -0.3], ...light });
    // it goes to the talk button. She who speaks presses, then the words come
    const palm = [mix(150, (TALK[0] - you.x) / unit - 26, leans), mix(-470, (TALK[1] - feet) / unit - 40 + 6 * press, leans)];
    fullArm(q, CAST.you, [98 + lean, -756], palm, { pose: mixPose(POSE.relaxed, POSE.press, leans), side: 'right', yaw: 168, pitch: 0.6, roll: mix(176, 146, leans) }, { bend: -1, elbow: [mix(170, 262, leans), mix(-610, -626, leans)], size: 116, sun: [0.8, -0.5], ...light });
  });
  scaled(c, kyle.x, his, kyle.h / 1000, (q) => {
    const light = { shine: 0.9, rim: 0.5, shade: 0.8, size: 122 };
    fullArm(q, CAST.kyle, [98 + bends, -756], [152 + 0.5 * bends, -468], { pose: POSE.relaxed, side: 'right', yaw: 168, pitch: 0.6, roll: 176 }, { bend: -1, elbow: [170 + 0.7 * bends, -610], sun: [0.8, -0.3], ...light });
    const shoulder = [(you.x + (84 + lean) * unit - kyle.x) / (kyle.h / 1000), (feet - 786 * unit - his) / (kyle.h / 1000)];
    const lift = Math.sin(Math.PI * lays); // the hand comes from the side and from above
    const palm = [mix(-152, shoulder[0], lays) - 40 * lift, mix(-468, shoulder[1], lays) - 70 * lift * lays];
    fullArm(q, CAST.kyle, [-98 + bends, -756], palm, { pose: mixPose(POSE.relaxed, POSE.flat, lays), side: 'left', yaw: mix(192, 176, lays), pitch: 0.6, roll: mix(184, 282, lays) }, { bend: 1, elbow: [mix(-170, -232, lays), mix(-610, -640, lays)], sun: [-0.8, -0.3], ...light });
  });
}
function words(c, t, p, a) {
  if (a <= 0) return;
  const from = [890, 520];
  const starts = [p.cleared, p.cleared + 0.24, p.cleared + 0.36];
  const text = 'CLEARED TO LAND';
  const turnOf = (i) => (i < 7 ? starts[0] + 0.022 * i : i < 10 ? starts[1] + 0.022 * (i - 8) : starts[2] + 0.022 * (i - 11)) - 0.16;
  halo(c, 960, 190, 700, '#ffe2b0', 0.3 * a * s2(lin(p.cleared, p.cleared + 0.6, t)), { flat: 0.3 });
  flyingType(c, text, { x: 960, y: 254, size: 182, color: '#fff8e6' }, (i, [x, y]) => {
    const u = lin(turnOf(i), turnOf(i) + 0.42, t);
    if (u <= 0) return null;
    const e = xo(u);
    return { x: mix(from[0], x, e), y: mix(from[1], y, e) - 60 * Math.sin(Math.PI * e), size: mix(0.12, 1, e), turn: 0.4 * (1 - e) * (x < from[0] ? -1 : 1), a: a * Math.min(1, 5 * u) };
  });
}

// ── the evening on the field ──
/** Two rows of lamps, from her desk away to the right and back into the dark. turn = how far it points away from our line of sight */
const LANE = { from: [2.45, 4.7], turn: 0.5, step: 4.5, half: 2.9 };
const onLane = (along, side = 0) => [LANE.from[0] + along * Math.sin(LANE.turn) + side * Math.cos(LANE.turn), 0, LANE.from[1] + along * Math.cos(LANE.turn) - side * Math.sin(LANE.turn)];
const HER = { x: -1.62, h: 1.7 };
const SCREEN = [HER.x + 0.63, 1.02, 0.34];
/** What she writes: it stands in the sky, then each of its twenty signs (the comma too) falls down and is a lamp. The far lamps first, the ones next to her at the end */
const LINES = [{ text: 'ONE PERSON,', y: 178 }, { text: 'ONE EVENING', y: 318 }];
const SIZE = 148;
const SIGNS = 10; // in each line
const lampOf = (i) => onLane(LANE.step * (SIGNS - 1 - Math.floor(i / 2)), (i % 2 ? 1 : -1) * LANE.half);
/** Which lamp the sign n of a line becomes, so that none has to pass another. Upper line: the last sign goes first, they all have the same way to the far end. Lower line: its left half is the left row, its right half the right one, and in each half the last one goes first */
const lampOfSign = (n, row) => (row ? SIGNS + 2 * (4 - (n % 5)) + (n < 5 ? 0 : 1) : SIGNS - 1 - n);
const comes = (row, p) => (row ? p.evening - 0.04 : p.person);
const falls = (i, p) => (i < SIGNS ? p.sat + 0.36 + 0.05 * i : p.wrote + 0.12 + 0.03 * (i - SIGNS)); // the lower line stands whole for 0.8 s before its first letter falls
const FALL = 0.52;
/** The dark meadow has been mown: long strips run to the place where his plane comes down. So the ground has a depth, long before the lamps are there */
function mown(c, see, night) {
  const on = s2(lin(0.3, 0.8, night));
  if (on <= 0) return;
  const WIDE = 3.1;
  const tone = c.createLinearGradient(0, see.horizon, 0, see.horizon + 420);
  for (const [stop, colour, a] of [[0.02, '#33318a', 0], [0.17, '#33318a', 0.5], [1, '#20226a', 0.55]]) tone.addColorStop(stop, rgba(colour, a * on)); // far away they are finer than a pixel
  form(c, (q) => {
    for (let i = -44; i < 44; i++) {
      const sides = [2 * i * WIDE, (2 * i + 1) * WIDE];
      const first = sides.map((side) => (see.at[2] + 0.9 - LANE.from[1] + side * Math.sin(LANE.turn)) / Math.cos(LANE.turn)); // right before the lens
      const corners = [onLane(first[0], sides[0]), onLane(900, sides[0]), onLane(900, sides[1]), onLane(first[1], sides[1])].map((point) => see(point));
      corners.forEach(([x, y], n) => (n ? q.lineTo(x, y) : q.moveTo(x, y)));
      q.closePath();
    }
  }, tone, sh(0, see.horizon - 200, 0, see.horizon + 420, '#3c3a96', 0.3 * on));
}
function field(c, see, t, p, night) {
  if (night <= 0.3) return;
  const [x, y, k] = see([HER.x + 0.7, 0, 0.1]);
  const on = s2(lin(0.3, 0.8, night));
  halo(c, x, y, 5.2 * k, '#e8954a', 0.8 * on, { flat: 0.24, grain: 0.7 });
  const random = prng(33);
  if (k > 60) for (let i = 0; i < 260; i++) { // the grass in the light of the lamp
    const [gx, gz, high, bend] = [mix(-4.5, 5.5, random()), mix(-2.4, 6, random() ** 0.8), 0.06 + 0.1 * random(), 0.05 * (random() - 0.5)];
    const [a, b] = [see([gx, 0, gz]), see([gx + bend + 0.012 * Math.sin(1.4 * t + gx), high, gz])];
    if (a[3] < 1.2) continue;
    const near = Math.exp(-0.26 * ((gx - HER.x - 0.8) ** 2 + (gz - 0.2) ** 2));
    form(c, [[a[0] - 0.007 * a[2], a[1], 1], [b[0], b[1], 1], [a[0] + 0.007 * a[2], a[1], 1]], inSteps('#1d1d62', '#e9a452', near, 8));
  }
}
/** One lamp in the grass, k = px per metre. ground 0..1 = its light on the grass, cold 0..1 = it turns cyan: both for the way out */
export function grassLamp(c, x, y, k, lit, ground = 1, cold = 0) {
  if (lit <= 0) return;
  if (ground > 0) halo(c, x, y, 1.9 * k, '#ff9a3c', 0.6 * lit * ground, { flat: 0.24, grain: 0.6 });
  halo(c, x, y - 0.12 * k, 0.72 * k + 9, inSteps('#ffa94e', '#37bde0', cold), 0.8 * lit, { grain: 0.35 });
  form(c, circlePts(x, y - 0.12 * k, Math.max(2.8, 0.085 * k) * lit, 20), inSteps('#fff0bc', '#ecfcff', cold));
}
/** All twenty lamps as [x, y, px per metre, light], for the way out. tilt = so many px the camera has looked up */
export function fieldLamps(t, s, tilt = 0) {
  const p = cabPlan(s);
  const { see } = flight(t, p, tilt);
  return Array.from({ length: 2 * SIGNS }, (_, i) => { const [x, y, k] = see(lampOf(i)); return [x, y, k, s2(lin(falls(i, p) + FALL - 0.1, falls(i, p) + FALL + 0.08, t))]; });
}
export const fieldHorizon = (t, s) => { const { see } = flight(t, cabPlan(s)); return see([0, see.at[1], 5000])[1]; };
/** Her letters: up from the screen into the sky, and from there down to the ground */
function letters(c, see, t, p) {
  const from = see(SCREEN);
  LINES.forEach(({ text, y: line }, row) => {
    let n = -1;
    flyingType(c, text, { x: 960, y: line, size: SIZE, color: '#fff3d4' }, (index, [x, y]) => {
      n++;
      const later = (row ? 0.018 : 0.026) * index;
      const up = lin(comes(row, p) - 0.3 + later, comes(row, p) + 0.1 + later, t);
      if (up <= 0) return null;
      const i = lampOfSign(n, row);
      const down = lin(falls(i, p), falls(i, p) + FALL, t);
      if (down >= 1) return null;
      if (down <= 0) {
        const e = xo(up);
        return { x: mix(from[0], x, e), y: mix(from[1], y, e) - 50 * Math.sin(Math.PI * e), size: mix(0.12, 1, e), turn: 0.35 * (1 - e), a: Math.min(1, 5 * up) };
      }
      const [gx, gy, k] = see(lampOf(i));
      const share = row // the upper line flies away over the lower one and falls late, the lower one falls first and then goes aside, under the signs that still stand
        ? { x: s2(lin(0.3, 1, down)), y: s2(lin(0, 0.9, down)), size: s2(lin(0, 0.7, down)) }
        : { x: s2(down) * 0.6 + 0.4 * down, y: down ** 3.2, size: s2(down) };
      const at = { x: mix(x, gx, share.x), y: mix(y, gy - 0.12 * k, share.y) - (row ? 0 : 26 * Math.sin(Math.PI * down)), size: mix(1, (0.3 * k) / SIZE, share.size) };
      halo(c, at.x, at.y - 40 * at.size, (110 + 60 * down) * at.size + 10, '#ffb64e', 0.75 * s2(lin(0, 0.5, down)) * (1 - s2(lin(0.82, 1, down))), { grain: 0.2 }); // the lamp it becomes takes its light over
      return { ...at, turn: 0.5 * down * (n % 2 ? 1 : -1), a: Math.min(1, 6 * (1 - down)) };
    });
  });
}
function desk(c, see, t, p) {
  const [x, y, k] = see([HER.x, 0, 0]);
  const edges = (points) => points.map(([px, py]) => [px, py, 1]);
  underneath(c, x + 0.3 * k, y + 0.02 * k, 1.5 * k, '#1a0f3a', 0.85, 0.13);
  scaled(c, x, y, k / 1000, (q) => { // in millimetres, y down
    for (const lx of [-420, 1300]) form(q, edges([[lx, -720], [lx + 58, -720], [lx + 58, 0], [lx, 0]]), '#2c1a4c', sh(lx < 0 ? lx + 90 : lx - 30, 0, lx + 28, 0, '#c97f4c', 0.7));
    form(q, edges([[-540, -768], [1490, -768], [1440, -700], [-490, -700]]), '#7a4860', sh(1050, 0, -300, 0, '#ffcb82', 0.85), sh(0, -692, 0, -736, '#2c1a4c', 0.7));
    // the lamp: foot, two arms, shade
    form(q, (b) => b.ellipse(1262, -764, 86, 15, 0, 0, 7), '#1b1140', sh(1160, 0, 1280, 0, '#ffcf8a', 0.6));
    form(q, limb([[1262, -770], [1330, -1120], [1100, -1372]], [13, 11, 11], 3), '#241648', sh(1180, 0, 1330, 0, '#ffcf8a', 0.55));
    form(q, edges([[470, -774], [960, -1262], [1086, -1232], [1340, -774]]), null, sh(1010, -1250, 960, -640, '#ffdc98', 0.6, 1.2));
    form(q, edges([[1106, -1420], [1150, -1372], [1112, -1212], [926, -1262]]), '#2f9a94', sh(900, 0, 1050, 0, '#c8fff0', 0.6), sh(1160, 0, 1060, 0, '#143a5a', 0.75));
    form(q, limb([[930, -1258], [1108, -1212]], [9, 9], 4), '#fff3c8');
    halo(q, 1010, -1220, 620, '#ffd48a', 0.95);
    // the open laptop
    form(q, (b) => b.roundRect(392, -1142, 500, 350, 22), '#241746', sh(910, 0, 860, 0, '#ffcf8a', 0.7));
    form(q, (b) => b.roundRect(412, -1122, 460, 304, 8), '#fff4d6', sh(0, -800, 0, -1080, '#ffd489', 0.85));
    for (let i = 0; i < 5; i++) {
      const done = s2(lin(p.person + 0.5 + 0.34 * i, p.person + 0.86 + 0.34 * i, t));
      if (done > 0) form(q, (b) => b.rect(446, -1086 + 50 * i, (i === 4 ? 150 : [372, 330, 384, 300][i]) * done, 17), '#6a4a78');
    }
    form(q, edges([[372, -796], [924, -796], [896, -766], [392, -766]]), '#8f7cb8', sh(0, -760, 0, -790, '#3a2560', 0.7));
    form(q, (b) => b.roundRect(-330, -862, 96, 98, 12), '#e9dcd0', sh(-226, 0, -300, 0, '#ffd9a4', 0.7), sh(-340, 0, -290, 0, '#5a4488', 0.8)); // her cup
  });
  halo(c, x + 0.63 * k, y - 0.96 * k, 0.66 * k, '#ffe0a0', 0.55);
  // she herself, from behind, on a chair
  const h = HER.h * k;
  const types = s2(lin(p.person - 0.5, p.person - 0.25, t)) * (1 - s2(lin(p.wrote - 0.1, p.wrote + 0.15, t)));
  const look = CAST.rebecca;
  scaled(c, x, y, k / 1000, (q) => { // her feet under the desk, the legs of the chair
    for (const lx of [-92, 86]) form(q, (b) => b.ellipse(lx, -26, 46, 30, 0, 0, 7), '#0c0a2a', sh(lx + 60, 0, lx + 10, 0, '#c97f4c', 0.6));
    for (const lx of [-226, 214]) form(q, limb([[lx * 0.94, -440], [lx * 1.06, 6]], [17, 13], 6), '#1b1140', sh(lx + 40, 0, lx, 0, '#c97f4c', 0.8));
  });
  c.save();
  c.beginPath();
  c.rect(x - k, y - 3 * k, 2 * k, 2.56 * k);
  c.clip();
  const up = s2(lin(touchdown(p) - 0.5, touchdown(p) - 0.05, t)); // it is there: she looks up
  personF(c, x, y, h, { t, back: 1, sit: 1, look, hair: 'bob', arms: 'none', ...glance(mix(0.5, 0.95, up)), nod: mix(-0.25, 0.1, up) + 0.04 * Math.sin(6 * t) * types, l: 0.1, r: 1, shade: 0.8 });
  c.restore();
  scaled(c, x, y, h / 1000, (q) => {
    const tap = (phase) => 7 * types * Math.max(0, Math.sin(17 * t + phase));
    const light = { shine: 1, shade: 0.75, size: 104 };
    fullArm(q, look, [-94, -556], [120, -494 - tap(0)], { pose: POSE.flat, side: 'left', yaw: 150, pitch: 0.6, roll: 70 }, { elbow: [-150, -424], sun: [0.9, -0.4], ...light, part: 'upper' });
    fullArm(q, look, [94, -556], [232, -486 - tap(2)], { pose: POSE.relaxed, side: 'right', yaw: 160, pitch: 0.6, roll: 52 }, { elbow: [196, -408], sun: [0.9, -0.4], ...light });
  });
  scaled(c, x, y, k / 1000, (q) => { // the chair in front of her back
    for (const lx of [-234, 212]) form(q, (b) => b.roundRect(lx, -1000, 30, 560, 12), '#24153f', sh(lx + 40, 0, lx + 6, 0, '#d98a54', 0.75));
    for (const [top, high] of [[-986, 92], [-836, 60]]) form(q, (b) => b.roundRect(-226, top, 460, high, 20), '#2f1c4e', sh(260, 0, 40, 0, '#d98a54', 0.8), sh(0, top - 6, 0, top + 24, '#e8a86c', 0.4));
    form(q, (b) => b.roundRect(-262, -474, 526, 62, 22), '#3a2358', sh(290, 0, 60, 0, '#e09a5e', 0.8), sh(0, -404, 0, -450, '#150c30', 0.7));
  });
}
/** Grass right before the lens, dark. It comes up from below while we come down */
function blades(c, tilt, t, night) {
  const sunk = 350 * (1 - s2(lin(0.62, 1, night)));
  if (sunk > 345 || tilt > 330) return;
  c.save();
  c.translate(0, 1.2 * tilt + sunk);
  const random = prng(71);
  for (let i = 0; i < 64; i++) {
    const along = (i % 32) / 31;
    const inner = mix(-50, 470, along) + 26 * (random() - 0.5);
    const x = i < 32 ? inner : W - inner * 0.86;
    const [high, bend, wide] = [70 + (90 + 170 * random()) * (1 - along) ** 0.8, (i < 32 ? 1 : -1) * (12 + 70 * random()), 5 + 7 * random()];
    form(c, limb([[x, H + 30], [x + bend * 0.3, H - high * 0.5], [x + bend + 5 * Math.sin(1.2 * t + i), H - high]], [wide, wide * 0.7, 0.8], 14), '#0d0b30', sh(x + (x < 960 ? 14 : -14), 0, x, 0, '#7a4a5c', 0.5));
  }
  c.restore();
}
/** KJ's plane: small, with a green fin. It goes round in the dark until there are lamps, then it comes down to them */
function hisPlane(c, see, t, p, night) {
  const there = s2(lin(0.45, 0.85, night));
  if (there <= 0) return;
  const u = t - touchdown(p);
  const along = u < 0 ? 25 - 13.4 * u : 25 - 13.4 * u + 3.35 * u * u; // it brakes on the ground and stands two seconds later
  const high = 0.74 + (u < 0 ? 1.9 * (Math.sqrt(0.09 + u * u) - 0.3) : 0.05 * Math.exp(-5 * u) * Math.abs(Math.sin(9 * u)));
  const side = u < 0 ? 2.6 * (1 - Math.cos(0.6 * u)) : 0;
  const [px, , pz] = onLane(along, side);
  const turns = 0.34 * s2(lin(0.1, 1.9, u)); // rolling out, it turns its nose towards her
  const where = place({ at: [px, high, pz], heading: -Math.PI / 2 - LANE.turn - turns - 0.12 * lin(0, -2.4, u), climb: u < 0 ? 0.07 : 0.07 * (1 - s2(lin(0, 0.5, u))), bank: 0.02 + 0.1 * lin(-0.2, -1.8, u), size: 0.165 });
  const [x, y, k] = see([px, 0, pz]);
  if (high < 5) underneath(c, x, y, 3.6 * k, '#05061f', 0.75 * lin(5, 0.8, high), 0.12);
  c.save();
  c.globalAlpha *= there;
  plane(c, see, where, { t, lit: 0, bright: 0.25, fin: '#3fa876', finLight: '#c4f5d8' });
  landingLights(c, see, where, mix(0.7, 0.3, s2(lin(-0.7, 0.4, u))) * there);
  c.restore();
}
/** When its wheels touch the ground */
export const touchdown = (p) => p.email + 0.06;

/** S.07 to S.09. tilt = so many px the camera looks up, lifted = the lamps have left the ground, both for the way out */
export function cab(ctx, t, s, { tilt = 0, lifted = false } = {}) {
  const p = cabPlan(s);
  const { see, down, night } = flight(t, p, tilt);
  see.horizon = see([0, see.at[1], 5000])[1];
  sky(ctx, see.horizon, night);
  land(ctx, see, night);
  mown(ctx, see, night);
  const paved = 1 - s2(lin(0.05, 0.42, night));
  if (paved > 0) {
    ctx.save();
    ctx.globalAlpha *= paved;
    const out = (i) => 1 - s2(lin(0.004 * i, 0.004 * i + 0.1, night)); // it goes back in time: they go out, one after the other
    runway(ctx, see, t, { at: [0, -190], left: out, right: out, tones: [GOLD, GOLD], number: null });
    ctx.restore();
  }
  nine(ctx, t, p, 1 - s2(lin(0.05, 0.3, night)));
  hisPlane(ctx, see, t, p, night);
  if (night > 0.3 && !lifted) for (const [x, y, k, lit] of fieldLamps(t, s, tilt)) grassLamp(ctx, x, y, k, lit);
  field(ctx, see, t, p, night);
  if (night > 0.15) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.15, 0.5, night));
    desk(ctx, see, t, p);
    ctx.restore();
    letters(ctx, see, t, p);
    blades(ctx, tilt, t, down);
  }
  // inside
  const goes = PANES * lin(p.row9 - 0.56, p.row9 + 0.32, t) ** 1.7; // out through the glass
  const way = goes + stepIn(t, p);
  words(ctx, t, p, 1 - s2(lin(p.row9 - 0.42, p.row9 - 0.1, t)));
  if (down >= 1) return;
  const talks = s2(lin(p.cleared - 0.22, p.cleared - 0.1, t)) * (1 - 0.5 * s2(lin(p.line + 0.6, p.line + 0.9, t)));
  const over = mix(560, 300, lin(0, 1.2, goes)); // we rise a little, over the microphone
  layer(ctx, PANES, way, 600, glass);
  layer(ctx, 3.1, way, over, (c) => { console2(c, t, p, talks); microphone(c, s2(lin(p.cleared - 0.7, p.cleared - 0.25, t)), talks); });
  layer(ctx, 2.3, way, 560, (c) => pair(c, t, p));
}
