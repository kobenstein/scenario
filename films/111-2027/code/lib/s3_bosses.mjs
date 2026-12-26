// 3.32 to 3.34 · A wall full of bosses, and none of them has a face to spare. The last one has none at all. The stripes of its tie run out as two bars: what came in, and what it cost.
import { art, blob, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, P, plate, rgba, s2, scaled, sh, spline, W, widthOf } from '../../../../bausatz/index.mjs';
import { aim, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { bust } from './people.mjs';
import { bossTheBoss, hoopPlan, NOTE_COUNT, noteAt, paperNote, SAID, said, saidAt, saidShadow, trackAt } from './s3_hoop.mjs';
import { storeRoom } from './s3_store.mjs';
import { clipped, fullArm, gripAround, type } from './s3_teile.mjs';

/** When what happens in 3.32 to 3.34 */
export function bossesPlan(s) {
  const a = s.r('3.32');
  const ours = s.r('3.33');
  const bars = s.r('3.34');
  const w = (word, from, nth = 0) => s.T.G(word, nth, from - 0.05);
  return { a, ours, face: w('face', ours), bars, store: w('store', bars), taken: w('taken', bars), barely: w('barely', bars), cost: w('cost', bars), run: w('run', bars), end: s.r('3.35') };
}

// ── the frames ──
const SUITS = [['#3a4a94', '#a9bdf6', '#151d52'], ['#6a4a8c', '#e0b0dc', '#2c1a50'], ['#4b5b7a', '#b6d3ea', '#1b2748'], ['#4f6a62', '#c4e6c4', '#1c3240'], ['#5a4460', '#e6bcc4', '#24183c']];
const TIES = [['#e9b6c8', '#7a4a8c'], ['#8fd0e6', '#2a4a8c'], ['#f0c98a', '#8a5a7a'], ['#c3b2f0', '#4a3a9c'], ['#bfe0c8', '#3a6a72']];
const GROUNDS = ['#4f66bc', '#c0788a', '#7a5cba', '#4f8c9e', '#c08f5e', '#8d5088'];
/** x, y, w, h of every picture on the wall, and what the boss holds before the face. The last one is ours. */
export const FRAMES = [
  { x: 56, y: 72, w: 296, h: 368, kind: 'paper' }, { x: 56, y: 512, w: 296, h: 368, kind: 'mug' }, { x: 420, y: 150, w: 372, h: 470, kind: 'phone' }, { x: 420, y: 694, w: 372, h: 300, kind: 'laptop' },
  { x: 860, y: 60, w: 312, h: 396, kind: 'mug' }, { x: 860, y: 528, w: 312, h: 396, kind: 'paper' }, { x: 1240, y: 128, w: 380, h: 480, kind: 'paper' }, { x: 1240, y: 682, w: 380, h: 300, kind: 'phone' },
  { x: 1688, y: 76, w: 300, h: 384, kind: 'phone' }, { x: 1688, y: 532, w: 300, h: 384, kind: 'mug' }, { x: 2068, y: 118, w: 570, h: 750, kind: 'luna' },
];
const OURS = FRAMES.at(-1);
const PAN = 850; // how far the camera goes to it
const TIE = [[-13, 104], [13, 104], [27, 268], [0, 306], [-27, 268]]; // its outline below the knot
/** Shirt, tie and lapels on a bust, in the units of the body with the middle of the head at 0 */
function suit(c, [coat, lit, dark], [light, deep], stripes = 1) {
  form(c, (q) => blob(q, [[-46, 60, 1], [0, 84], [46, 60, 1], [40, 160], [0, 300, 1], [-40, 160]], { k: 0.2 }), '#f7ecf0', sh(60, 0, 4, 0, '#a08ac8', 0.7));
  form(c, (q) => blob(q, [...TIE.slice(0, 2).map((p) => [...p, 1]), TIE[2], [...TIE[3], 1], TIE[4]], { k: 0.15 }), light, (q) => {
    for (let i = 0; i < 9 * stripes; i++) {
      const y = 78 + i * 36;
      form(q, [[-40, y + 24], [40, y - 24], [40, y - 6], [-40, y + 42]], deep);
    }
  }, sh(34, 0, 4, 0, deep, 0.35));
  form(c, (q) => blob(q, [[-20, 80, 1], [0, 86], [20, 80, 1], [13, 109, 1], [0, 113], [-13, 109, 1]], { k: 0.2 }), deep, (q) => form(q, [[-30, 108], [30, 72], [30, 86], [-30, 122]], light), sh(26, 112, -2, 92, '#1c1248', 0.45)); // the knot
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 42, 56, 1], [side * 86, 104], [side * 74, 150, 1], [side * 92, 168, 1], [side * 10, 330, 1], [side * 28, 190]], { k: 0.12 }), coat, sh(side * 6, 0, side * 60, 0, dark, 0.7), sh(side * 100, 100, side * 50, 150, lit, side < 0 ? 0.7 : 0.2));
}
/** What a boss holds before the face, (0, 0) = middle of the face */
const HELD = {
  paper: (c) => {
    for (const side of [-1, 1]) {
      form(c, [[0, -96], [side * 142, -112], [side * 146, 96], [0, 118]], '#f4e9e4', sh(side * 10, 0, side * 74, 0, '#a792c6', side > 0 ? 0.8 : 0.5));
      form(c, (q) => q.rect(side > 0 ? 18 : -128, -84, 110, 15), '#5a4a8c');
      for (let i = 0; i < 6; i++) form(c, (q) => q.rect(side > 0 ? 18 : -128, -56 + i * 24, i > 2 && side < 0 ? 46 : 110, 7), rgba('#5a4a8c', 0.5));
      if (side < 0) form(c, (q) => q.rect(-74, 14, 56, 66), '#9f8fd0', sh(-10, 90, -60, 20, '#5a4a8c', 0.7));
    }
  },
  mug: (c, [handle, base, dark] = ['#5a7fd6', '#7fa2ea', '#2a3f9c']) => {
    form(c, limb(spline([[56, -34], [104, -30], [104, 34], [54, 42]], 24), Array(5).fill(12)), handle, sh(130, 0, 80, 0, dark, 0.7));
    form(c, (q) => blob(q, [[-66, -70, 1], [66, -70, 1], [58, 68], [40, 80], [-40, 80], [-58, 68]], { k: 0.2 }), base, sh(80, 0, -4, 0, dark, 0.8), sh(-74, 0, -40, 0, '#ffffff', 0.7));
    form(c, (q) => q.ellipse(0, -70, 66, 15, 0, 0, 7), '#f3ecf4', sh(70, 0, -20, 0, handle, 0.7));
    form(c, (q) => q.ellipse(0, -68, 54, 10, 0, 0, 7), '#4a2f3c');
  },
  phone: (c) => {
    form(c, (q) => q.roundRect(-52, -104, 108, 206, 20), '#120d3a');
    form(c, (q) => q.roundRect(-58, -104, 108, 206, 20), '#2b2268', sh(70, 0, -10, 0, '#100b38', 0.8), sh(-64, 0, -36, 0, '#c9b8ff', 0.8));
    form(c, (q) => q.roundRect(-46, -92, 44, 60, 14), '#17113f');
    for (const y of [-76, -48]) form(c, circlePts(-24, y, 10, 20), '#6a7ae0');
  },
  laptop: (c) => {
    form(c, (q) => q.roundRect(-150, -78, 300, 196, 14), '#c4b4e2', sh(170, 0, 0, 0, '#5a4a9c', 0.8), sh(-160, 0, -90, 0, '#ffffff', 0.7));
    form(c, circlePts(0, 16, 20, 30), '#8f7cc8');
    form(c, (q) => q.rect(-168, 112, 336, 14), '#8f7cc8', sh(180, 0, 0, 0, '#3f2f7c', 0.8));
  },
};
/** The boss i without the thing in the hand, painted once */
const portrait = (i) => {
  const { w, h, kind } = FRAMES[i];
  return art(`boss ${i}`, w, h, (c) => {
    const ground = GROUNDS[(i * 5 + 1) % GROUNDS.length];
    form(c, (q) => q.rect(0, 0, w, h), ground, sh(w + 40, h, w * 0.25, h * 0.2, '#271a5e', 0.85), sh(-30, -30, w * 0.4, h * 0.3, '#ffdcb8', 0.4));
    const tone = SUITS[(i * 2 + 1) % SUITS.length];
    const k = (w / 300) * 0.94;
    const y = h * (kind === 'laptop' || h < 320 ? 0.4 : 0.38);
    const look = dress(tone, ['light', 'tan', 'brown', 'deep'][(i * 3) % 4], { hair: ['#241a3c', '#5a3a44', '#33264c', '#1a1234', '#7a4f4a'][(i * 3) % 5] });
    const person = { hair: ['short', 'bun', 'short', 'bob', 'short'][(i * 2) % 5], turn: 0, nod: 0, l: 0.9, r: 0.3 };
    bust(c, w / 2, y, 1000 * k, look, person);
    scaled(c, w / 2, y, k, (q) => suit(q, tone, TIES[i % TIES.length]));
  }, 1.3);
};
/** A golden frame round x, y, w, h */
function gold(c, x, y, w, h, wide = 24) {
  form(c, [[x - wide + 16, y - wide + 22], [x + w + wide + 16, y - wide + 22], [x + w + wide + 26, y + h + wide + 34], [x - wide + 26, y + h + wide + 34]], rgba('#33205c', 0.42));
  const outer = [x - wide, y - wide, x + w + wide, y + h + wide];
  const sides = [
    [[outer[0], outer[1]], [outer[2], outer[1]], [x + w, y], [x, y], '#f0c463', '#fff3c8'], [[outer[2], outer[1]], [outer[2], outer[3]], [x + w, y + h], [x + w, y], '#b9793a', '#e6a94e'],
    [[outer[2], outer[3]], [outer[0], outer[3]], [x, y + h], [x + w, y + h], '#9a5f3c', '#d79f38'], [[outer[0], outer[3]], [outer[0], outer[1]], [x, y], [x, y + h], '#e0ab48', '#fff0bc'],
  ];
  for (const [a, b, q, d, base, lit] of sides) form(c, [a, b, q, d], base, sh((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (q[0] + d[0]) / 2, (q[1] + d[1]) / 2, lit, 0.55));
  form(c, [[x - 5, y - 5], [x + w + 5, y - 5], [x + w, y], [x, y], [x, y + h], [x - 5, y + h + 5]], '#7a4a3c');
}
/** The wall before anything hangs on it, plum-coloured, with two shafts of evening light. It is drawn 30 px higher than it is painted */
const bareWall = () => art('boss bare wall', 2900, H + 60, (c) => {
  c.drawImage(plate(2900, H + 60, (x, y) => clamp(0.1 + 0.62 * (x / 2900) + 0.32 * clamp((y - 500) / 640) + 0.12 * clamp((200 - y) / 260)),
    [[0, '#b9698c'], [0.3, '#874a88'], [0.62, '#523580'], [1, '#22165a']], { grain: 0.15, step: 5, seed: 91 }), 0, 0);
  for (let x = 20; x < 2900; x += 104) form(c, (q) => q.rect(x, 0, 40, H + 60), rgba('#ffd9d0', 0.06)); // wallpaper
  for (const dx of [0, 300]) form(c, [[180 + dx, 0], [430 + dx, 0], [40 + dx, H + 60], [-210 + dx, H + 60]], rgba('#ffbf94', 0.24));
  form(c, (q) => q.rect(0, 1040, 2900, 110), '#22165a', sh(0, 1030, 0, 1070, '#8a5a98', 0.7));
}, 1);
const wallAndFrames = () => art('boss wall', 2900, H + 60, (c) => {
  c.drawImage(bareWall(), 0, 0, 2900, H + 60);
  for (const { x, y, w, h } of FRAMES) gold(c, x, y + 30, w, h, w > 500 ? 34 : 24);
}, 1);
/** One picture in its frame. moves = false: the thing stands still */
function picture(ctx, t, i) {
  const { x, y, w, h, kind } = FRAMES[i];
  if (kind === 'luna') {
    clipped(ctx, (c) => c.rect(x, y, w, h), (c) => {
      c.drawImage(ourGround(), x, y, w, h);
      const [cx, cy, k] = [x + w / 2, y + 268, 1.86];
      scaled(c, cx, cy, k, (q) => {
        const tone = SUITS[0];
        form(q, (p) => blob(p, [[-34, 62], [34, 62], [92, 106], [118, 200], [124, 420, 1], [-124, 420, 1], [-118, 200], [-92, 106]], { k: 0.2 }), tone[0], sh(-130, 300, -20, 200, tone[2], 0.75), sh(0, 40, 0, 130, '#8fe6ff', 0.7), sh(140, 0, 86, 0, tone[1], 0.4));
        suit(q, tone, ['#fbeedd', '#6a55b8']);
      });
      halo(c, cx, cy - 26, 330, P.c1, 0.55);
      turbine(c, cx, cy - 26, 148, { turn: spin(t, -20, 1.5), blur: 0.35, lit: 0.95, glow: 0.7 });
    });
    return;
  }
  ctx.drawImage(portrait(i), x, y, w, h);
  const k = (w / 300) * 0.94;
  const low = h < 320;
  const cy = y + h * (low ? 0.4 : 0.38);
  const wave = Math.sin(t * 1.7 + i * 1.9);
  clipped(ctx, (c) => c.rect(x, y, w, h), (c) => scaled(c, x + w / 2 + wave * 2, cy + 6 + wave * 3, k, (q) => {
    if (kind === 'mug') q.rotate(-0.1 + 0.07 * wave);
    q.drawImage(holding(i), -320, -200, 640, 640);
  }, 0.02 * wave));
}
const MUGS = [undefined, ['#d98a86', '#efb0a0', '#7a3a68'], ['#5fa8a4', '#8fcfc4', '#24566c']];
/** What boss i holds before the face, together with the arms that hold it, painted once. (320, 200) = middle of the face */
const holding = (i) => art(`boss ${i} holds`, 640, 640, (c) => {
  c.translate(320, 200);
  const { kind } = FRAMES[i];
  const look = dress(SUITS[(i * 2 + 1) % SUITS.length], ['light', 'tan', 'brown', 'deep'][(i * 3) % 4]);
  const cloth = { sun: [-0.75, -0.55], shine: 0.7, rim: 0.25, shade: 0.75, wide: [48, 42, 31], part: 'below' };
  if (kind === 'paper') { // four fingers of each hand lie on our side of it, the thumbs are behind
    scaled(c, 0, 0, 0.84, HELD.paper);
    for (const side of [-1, 1]) {
      const name = side < 0 ? 'right' : 'left';
      fullArm(c, look, [side * 98, 154], [side * 128, 40], { pose: POSE.clasp, side: name, ...turnTo([-side * 0.62, -0.78, 0.1], [0, 0, -1], name) }, { ...cloth, size: 124, elbow: [side * 158, 300] });
    }
  } else if (kind === 'phone') { // the back of the hand lies on the back of the phone
    HELD.phone(c);
    fullArm(c, look, [98, 154], [18, 84], { pose: POSE.phone, side: 'left', ...turnTo([-0.2, -1, 0], [0.12, 0, -1], 'left') }, { ...cloth, size: 134, elbow: [72, 330] });
  } else if (kind === 'mug') { // a fist round the handle
    const elbow = [176, 260];
    const how = gripAround('left', Math.atan2(4 - elbow[1], 98 - elbow[0]), Math.PI / 2, { pitch: -20 });
    const palm = aim([98, 4], 'grip', 116, how);
    fullArm(c, look, [98, 154], palm, { ...how, only: 'behind' }, { ...cloth, size: 116, elbow });
    HELD.mug(c, MUGS[i % 3]);
    fullArm(c, look, [98, 154], palm, how, { ...cloth, size: 116, elbow, part: 'front' });
  } else HELD.laptop(c);
}, 1.3);
const ourGround = () => art('boss ours', OURS.w, OURS.h, (c) => {
  form(c, (q) => q.rect(0, 0, OURS.w, OURS.h), '#24308c', sh(OURS.w, OURS.h, 100, 100, '#0f1450', 0.8));
  halo(c, OURS.w / 2, 240, 420, P.c2, 0.6);
}, 1.2);

const bossCamera = (t, plan) => ({ x: PAN * smooth(plan.ours - 0.42, plan.ours + 0.62, t) + 14 * lin(plan.a, plan.ours, t) + 16 * lin(plan.ours + 0.5, plan.bars, t) });
/** 3.32 and 3.33 */
export function bosses(ctx, t, s) {
  const plan = bossesPlan(s);
  const cam = bossCamera(t, plan);
  ctx.save();
  ctx.translate(-cam.x, 0);
  ctx.drawImage(wallAndFrames(), 0, -30);
  for (let i = 0; i < FRAMES.length; i++) {
    const { x, w } = FRAMES[i];
    if (x + w + 40 < cam.x || x - 40 > cam.x + W) continue;
    picture(ctx, t, i);
  }
  // her light falls out of the frame on the wall
  const near = smooth(plan.ours - 0.2, plan.ours + 0.7, t);
  halo(ctx, OURS.x + OURS.w / 2, OURS.y + 250, 720, P.c2, 0.34 * near, { flat: 0.9 });
  ctx.restore();
}
/** Where the tie of ours is on the screen, for the passage into the bars */
const tiePlace = (t, plan) => ({ x: OURS.x + OURS.w / 2 - bossCamera(t, plan).x, y: OURS.y + 268 + 200 * 1.86, r: 30 });

// ── 3.31 → 3.32 ──
/** When each strip of wallpaper starts, as a share of the passage: from both sides towards the two of them, who stay to be seen longest */
const STRIPS = [0, 0.07, 0.13, 0.2, 0.17, 0.1, 0.03];
const STRIP_TAKES = 0.4;
/** The wallpaper comes down over the street, strip by strip, each from its roll. x = how far the camera has gone along the wall */
function papering(ctx, u, x) {
  const wide = W / STRIPS.length;
  STRIPS.map((start, i) => ({ i, go: smooth(start, start + STRIP_TAKES, u) })).sort((a, b) => a.go - b.go).forEach(({ i, go }) => {
    if (go <= 0) return;
    const [left, thick] = [i * wide, mix(74, 34, go)];
    const y = mix(-thick - 90, H + 2 * thick, go); // its shadow, too, waits above the picture
    if (go < 1) for (const [reach, dark] of [[150, 0.12], [96, 0.16], [52, 0.2]]) form(ctx, (q) => q.roundRect(left - 6, y - 60, wide + 12 + 0.34 * reach, 60 + thick + 0.5 * reach, 24), rgba('#1c1046', dark)); // its shadow on the street
    clipped(ctx, (q) => q.rect(left - 0.5, -10, wide + 1, y + 10), (q) => q.drawImage(bareWall(), -x, -30));
    if (go < 1) form(ctx, (q) => q.roundRect(left - 7, y - thick, wide + 14, 2 * thick, 9), '#cf94a6', sh(0, y + 1.2 * thick, 0, y - 0.2 * thick, '#3c2368', 0.95), sh(0, y - 1.1 * thick, 0, y - 0.25 * thick, '#ffe2cc', 0.95));
  });
}
/** All the notes turn over in the air. On their back is a picture, and every one finds its nail. */
export const notesAreFrames = {
  k: 'fn', lead: 0.16, dur: 0.94,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.32', '3.35');
    const plan = hoopPlan(s);
    const camX = bossCamera(t, bossesPlan(next)).x;
    const track = trackAt(t, plan);
    if (u < Math.max(...STRIPS) + STRIP_TAKES) bossTheBoss(ctx, t, s, { notes: false });
    // note number n becomes picture i
    const flips = FRAMES.map((frame, i) => {
      const n = [3, 9, 'big', 12, 5, 1, 7, 13, 10, 0, 11][i];
      const start = n === 'big' ? 0.42 : 0.02 + 0.03 * ((i * 4) % 9); // the small ones are in the air before the paper reaches the ground
      return { frame, i, n, go: smooth(start, start + 0.52, u) };
    }).filter(({ frame }) => frame !== OURS); // the last one hangs outside the picture. Nobody may see before 3.33 who is in it
    flips.sort((a, b) => Number(a.n === 'big' && a.go < 0.5) - Number(b.n === 'big' && b.go < 0.5)); // the big note is on top until it turns over
    for (let n = 0; n < NOTE_COUNT; n++) { // what still lies on the street lies as before. Those that never lift off are papered over with it
      const at = !flips.some((f) => f.n === n && f.go > 0) && noteAt(n, t, plan);
      if (at) paperNote(ctx, { ...at, x: at.x + track, y: at.y + 0.25 * track }, n);
    }
    papering(ctx, u, camX);
    for (const { frame, i, n, go } of flips) {
      const big = n === 'big';
      if (go <= 0 && !big) continue; // it still lies there
      const at = big ? saidAt(t, plan) : noteAt(n, t, plan);
      if (!at) continue;
      const goal = { x: frame.x + frame.w / 2 - camX, y: frame.y + frame.h / 2 };
      const from = big ? { x: at.x, y: at.y, w: SAID.wide, turn: at.turn } : { x: at.x, y: at.y, w: 150 * at.size, turn: at.turn };
      const [x, y] = [mix(from.x + track, goal.x, go), mix(from.y + 0.25 * track, goal.y, go) - 150 * Math.sin(Math.PI * go) * (big ? 0.3 : 1)];
      const flip = Math.cos(Math.PI * go); // 1 = the note, −1 = the picture on its back
      const wide = mix(from.w, frame.w, go);
      if (big && go < 0.4) saidShadow(ctx, x, y, wide / SAID.wide, from.turn * (1 - go), 1 - smooth(0, 0.4, go));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(from.turn * (1 - go));
      ctx.scale(Math.max(0.03, Math.abs(flip)), 1);
      if (flip > 0) {
        const k = wide / (big ? SAID.wide : 150);
        ctx.scale(k, k);
        if (big) said(ctx, 1, 1);
        else paperNote(ctx, { x: 0, y: 0, turn: 0, size: 1, flat: mix(at.flat, 1, smooth(0, 0.3, go)) }, n); // it lay flat on the street
      } else {
        const k = wide / frame.w;
        ctx.scale(k, k);
        ctx.translate(-(frame.x + frame.w / 2), -(frame.y + frame.h / 2));
        gold(ctx, frame.x, frame.y, frame.w, frame.h, frame.w > 500 ? 34 : 24);
        picture(ctx, t, i);
      }
      ctx.restore();
    }
  },
};

// ── 3.34 ──
/** What the store took in and what Luna cost, both from the same line on. 36,300 to 32,922 dollars, from the text of the film's fact sheet. They hang close under each other above the counter like two awnings, so one sees how little is left, and the store below them stays free */
export const BARS = { x: 150, taken: 1560, cost: 1560 * (32922 / 36300), high: 150, y: [24, 192] };
/** So many px lower than usual she hangs in 3.34, to be seen under them */
export const SINK = 62;
const STRIPE = [['#fbeedd', '#fffaf0', '#b79cc4'], ['#6a55b8', '#c9a4d8', '#33246e']];
const GOLD_BAR = ['#d79f38', '#ffe9a4', '#9a5f3c'];
const EMBER = ['#c77648', '#ffca98', '#7a3b42']; // the way from violet to gold goes through this, not through grey
const CYAN_BAR = ['#37bde0', '#c4f4ff', '#1a6f9c'];
/** One strip of cloth that is pulled out of the roller: from x = BARS.x to the right, y = its upper edge. tones = [base, light, shadow] */
export function cloth(c, y, long, high, [base, lit, dark], { t = 0, rod = true } = {}) {
  if (long < 3) return;
  const x = BARS.x;
  form(c, [[x, y + 26], [x + long + 16, y + 26], [x + long + 16, y + high + 30], [x, y + high + 30]], rgba('#160e40', 0.4));
  form(c, (q) => q.rect(x, y, long, high), base, sh(0, y + high + 60, 0, y + high * 0.35, dark, 0.6), sh(0, y - 20, 0, y + high * 0.3, lit, 0.7), sh(x - 20, 0, x + 130, 0, dark, 0.65));
  for (let i = 0; i < 4; i++) form(c, (q) => q.rect(x, y + high * (0.24 + 0.2 * i) + 2 * Math.sin(t + i), long, 2), rgba(dark, 0.22));
  if (rod) form(c, (q) => q.roundRect(x + long - 13, y - 9, 13, high + 18, 5), '#f7e6d8', sh(x + long + 4, 0, x + long - 9, 0, '#7a5a8c', 0.8));
}
/** The roller all strips come from, a post at the left edge of the picture */
export function roller(c) {
  form(c, (q) => q.rect(-40, -40, BARS.x + 40, H + 80), '#c98f4a', sh(BARS.x + 10, 0, 84, 0, '#6a3f5c', 0.85), sh(-20, 0, 60, 0, '#ffe7b0', 0.85));
  for (const y of [60, 500, 940]) form(c, (q) => q.rect(-40, y, BARS.x + 50, 24), '#8a5a4c', sh(BARS.x + 20, 0, 90, 0, '#3f2450', 0.8), sh(-20, 0, 50, 0, '#ffe7b0', 0.6));
}
/** How far the two cloths are out, in px, and how golden the first one is. back = [gold, cyan] 0..1 = how far each is rolled up again */
function clothsAt(t, plan, back = [0, 0]) {
  const full = W - BARS.x + 60;
  const gone = (i) => 1 - smooth(plan.bars + 0.74 + i * 0.05, plan.bars + 1.22 + i * 0.05, t);
  const striped = t < plan.cost - 0.3; // her cost: first back into the roller with the others, then out again as far as it goes
  const taken = mix(full, BARS.taken, smooth(plan.bars + 0.74, plan.taken + 0.1, t));
  const cost = striped ? full * gone(1.5) : BARS.cost * smooth(plan.cost - 0.22, plan.run + 0.32, t);
  return { full, gone, striped, taken: taken * (1 - back[0]), cost: cost * (1 - back[1]), out: cost, turnGold: s2(lin(plan.bars + 0.74, plan.bars + 1.2, t)) };
}
const SLANT = 0.09; // the light falls a little to the right
/** Light to be laid over a picture: black = none. It is strongest close to the cloth */
const lightOf = (colour, high, low) => memo(`boss light ${colour} ${high} ${low}`, () => plate(W, H, (x, y) => mix(high, low, clamp((y - 260) / 780) ** 0.8), [[0, '#000000'], [1, colour]], { grain: 0.09, step: 5, seed: 97 }));
/**
 * The light that comes into the store through the cloths: golden through what was taken in, and where her cost hangs below it only her own cold light is left.
 * What stays golden is as narrow as what stays of the money. a = how strong it is: on the wall 1, on what stands before it less
 */
export function clothLight(ctx, t, s, a, back = [0, 0]) {
  const { taken, cost, striped, turnGold } = clothsAt(t, bossesPlan(s), back);
  const [under, top, below] = [BARS.y[0] + BARS.high, BARS.y[1], BARS.y[1] + BARS.high];
  const hers = striped ? 0 : cost;
  const [right, end] = [BARS.x + taken, BARS.x + hers];
  const lay = (points, light, share) => {
    if (share <= 0) return;
    clipped(ctx, points, (c) => {
      c.globalAlpha *= share;
      c.globalCompositeOperation = 'screen';
      c.drawImage(light, 0, 0, W, H);
    });
  };
  const slim = clamp((hers / BARS.cost - 0.5) / 0.5) ** 2; // the closer her cost comes to what was taken in, the brighter what is left
  const edge = right + SLANT * (top - under); // of the golden light, where her cloth hangs
  const passes = Math.max(0, edge - end); // so much of it goes past her cloth
  lay([[BARS.x, under - 20], [right, under - 20], [edge + SLANT * (H - top), H], [edge - passes + SLANT * (H - top), H], [edge - passes, top], [BARS.x, top]], lightOf('#ff7a2a', 0.5, 0.06), a * turnGold);
  lay([[BARS.x, below - 20], [end, below - 20], [end + SLANT * (H - top), H], [BARS.x, H]], lightOf('#1187d8', 0.44, 0.06), a * Math.min(1, hers / 300));
  const rest = a * slim * turnGold * clamp(passes / 110);
  if (rest <= 0) return;
  const [floor, falls] = [910, (y) => SLANT * (y - top)];
  form(ctx, [[end, top], [edge, top], [edge + falls(floor), floor], [end + falls(floor), floor]], rgba('#f0a850', 0.5 * rest), sh(0, floor + 60, 0, top + 20, '#ffd48a', 0.75 * rest));
  form(ctx, [[end + falls(floor), floor], [edge + falls(floor), floor], [edge + 137, H], [end + 118, H]], rgba('#ffcf80', 0.72 * rest), sh(0, floor - 60, 0, H, '#fff0c4', 0.7 * rest));
}
/** The two bars, their words and the post they come from. back = [gold, cyan] 0..1 = how far each is rolled up again */
export function barsAndPost(ctx, t, s, back = [0, 0]) {
  const plan = bossesPlan(s);
  const { full, gone, striped, taken, cost, out, turnGold } = clothsAt(t, plan, back);
  // the stripes of the tie roll back, one after the other
  for (const [i, row] of [[0, 1], [2, 3], [4, 5], [1, 4], [3, -1], [5, 6], [3.5, 7]]) cloth(ctx, BARS.y[0] + BARS.high * row, full * gone(i), BARS.high + 1, STRIPE[(row + 1) % 2 === 0 ? 0 : 1], { t });
  const first = turnGold <= 0 ? STRIPE[1] : [0, 1, 2].map((k) => (turnGold < 0.5 ? between(STRIPE[1][k], EMBER[k], 2 * turnGold) : between(EMBER[k], GOLD_BAR[k], 2 * turnGold - 1)));
  cloth(ctx, BARS.y[0], taken, BARS.high, first, { t });
  const label = (text, y, time, colour, long, rolled, out = long) => { // the words go into the roller with their cloth. out = so far the cloth is out by now
    const come = lin(time - 0.12, time + 0.36, t);
    const style = { size: 86, font: 'sans', weight: 800, sp: 1.5, color: colour };
    if (come > 0 && rolled < 1) clipped(ctx, (c) => c.rect(BARS.x, y, Math.max(0, Math.min((90 + widthOf(ctx, text, style)) * s2(come), out * (1 - rolled) - 14)), BARS.high), (c) => type(c, text, BARS.x + 52 - long * rolled, y + 105, style));
  };
  label('TAKEN IN', BARS.y[0], plan.taken, '#33205c', BARS.taken, back[0]);
  cloth(ctx, striped ? BARS.y[0] + 2 * BARS.high : BARS.y[1], cost, BARS.high, striped ? STRIPE[1] : CYAN_BAR, { t }); // first it is the third stripe, then it comes out again close under the golden one
  label('COST OF RUNNING LUNA', BARS.y[1], plan.cost + 0.04, '#0b2350', BARS.cost, back[1], out);
  roller(ctx);
}
/** The store behind the bars: it steps back into the shade */
export const SHADE = { colour: '#1c1248', a: 0.3 };
/** 3.34 */
export function takenIn(ctx, t, s) {
  storeRoom(ctx, t, { wide: true, wake: 0.35, boss: 0.6, hung: false, sink: SINK, light: (c) => clothLight(c, t, s, 1) });
  ctx.save();
  ctx.globalAlpha *= SHADE.a;
  ctx.fillStyle = SHADE.colour;
  ctx.fillRect(-10, -10, W + 20, H + 20);
  ctx.restore();
  clothLight(ctx, t, s, 0.25);
  barsAndPost(ctx, t, s);
}
const between = (a, b, share) => {
  const step = Math.round(share * 16) / 16;
  const [x, y] = [a, b].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  return `#${x.map((v, i) => Math.round(mix(v, y[i], step)).toString(16).padStart(2, '0')).join('')}`;
};

// ── 3.33 → 3.34 ──
/** The tie comes closer until there is nothing but its stripes. They lie down and run on to the right: the cloth of an awning. */
export const tieIsTheAwning = {
  k: 'fn', lead: 0.3, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const plan = bossesPlan(s);
    const go = u < 0.16 ? (u * u) / 0.32 : u - 0.08;
    const k = Math.exp(Math.log(5.4) * clamp(go / 0.84));
    const from = tiePlace(t, plan);
    const way = s2(clamp((k - 1) / 4.4));
    const now = { x: mix(from.x, 230, way), y: mix(from.y, 560, way), r: from.r * k };
    through(ctx, from, now, () => bosses(ctx, t, s));
    // the stripes leave the tie: its outline opens until it is the whole picture
    const out = smooth(0.3, 0.86, u);
    if (out <= 0) return;
    const unit = 1.86 * k;
    const angle = mix(-0.54, 0, smooth(0.34, 0.88, u));
    const tie = TIE.map(([px, py]) => [now.x + px * unit, now.y + (py - 200) * unit]);
    const all = [[-30, -40], [W + 40, -40], [W + 40, H + 40], [W / 2, H + 40], [-30, H + 40]];
    const left = mix(now.x - 26 * unit, 0, out);
    const middle = mix(now.y, BARS.y[0] + BARS.high * 2.5, smooth(0.34, 0.95, u));
    const grow = mix(15.45 * unit, BARS.high, smooth(0.34, 0.95, u));
    const phase = 8.95 * unit * (1 - smooth(0.34, 0.95, u));
    const rest = smooth(0.62, 0.95, u); // what makes them the cloth of the next picture: the shade at the roller, folds, shadows
    clipped(ctx, tie.map(([px, py], i) => [mix(px, all[i][0], out), mix(py, all[i][1], out)]), (c) => {
      c.translate(left, middle);
      c.rotate(angle);
      c.translate(0, phase);
      const stripe = (i) => {
        const [base, lit, dark] = STRIPE[(((i + 1) % 2) + 2) % 2];
        const y = (i - 0.5) * grow;
        if (i % 2 === 0 && rest > 0) form(c, (q) => q.rect(-1400, y + 26, W + 3000, grow + 4), rgba('#160e40', 0.4 * rest));
        form(c, (q) => q.rect(-1400, y, W + 3000, grow + 1), base, sh(0, y + grow + 60, 0, y + grow * 0.35, dark, 0.6 * out), sh(0, y - 20, 0, y + grow * 0.3, lit, 0.7 * out), rest > 0 && sh(BARS.x - 20 - left, 0, BARS.x + 130 - left, 0, dark, 0.65 * rest));
        if (rest > 0) for (let j = 0; j < 4; j++) form(c, (q) => q.rect(-1400, y + grow * (0.24 + 0.2 * j) + 2 * Math.sin(t + j), W + 3000, 2), rgba(dark, 0.22 * rest));
      };
      for (let i = -9; i <= 9; i += 2) stripe(i);
      for (let i = -10; i <= 10; i += 2) stripe(i);
    });
    if (u > 0.6) {
      ctx.save();
      ctx.translate(-200 * (1 - smooth(0.6, 0.98, u)), 0);
      roller(ctx);
      ctx.restore();
    }
  },
};
