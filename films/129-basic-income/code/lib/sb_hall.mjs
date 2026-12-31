// S.42: a company full of those two: the drop is the glass dome of a hall in which pairs bend over whatever drives them nuts. S.43: the woman at the next desk has a find for you.
import { art, form, halo, limb, orb, P, personS, rgba, sh, xo } from '../../../../bausatz/index.mjs';
import { bubblePath } from './sa_parts.mjs';
import { folk } from './s6_parts.mjs';
import { held } from './s7_parts.mjs';
import { crowd, showerDoor, waterDrop, WHO } from './signs.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { DAWN, filmed, ground, inside, lin, mix, motes, placed, PRINT, rect, seal, settle, showArm, stroke, track, WARM_STOPS } from './sb_parts.mjs';
import { beam, painted } from './sa_parts.mjs';

// ── S.42 · the hall under the dome ──
const [WIDE, HIGH] = [2700, 1500];
const DOME = { x: 1350, y: 640, r: 980, h: 600, sink: 90 };
/** A point of the dome: a = −1..1 from left to right along its back, up 0..1 from the ring to the crown */
const onDome = (a, up) => { const [turn, high] = [(a * Math.PI) / 2, (up * Math.PI) / 2]; return [DOME.x + DOME.r * Math.cos(high) * Math.sin(turn), DOME.y - DOME.h * Math.sin(high) - DOME.sink * Math.cos(high) * Math.cos(turn)]; };
const arc = (up, from = -1, to = 1) => Array.from({ length: 41 }, (_, i) => onDome(mix(from, to, i / 40), up));
const hallArt = () => art('129k hall', WIDE, HIGH, (c) => {
  c.drawImage(ground('k hall wall', WIDE, HIGH, [[1650, 520, 700, 1.6, 0.6], [700, 1000, 500, 2, 0.16]], { stops: WARM_STOPS, low: 0.12, seed: 1101 }), 0, 0);
  // the sky in the glass
  inside(c, [...arc(0), ...Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * Math.PI; return [DOME.x + DOME.r * Math.cos(a), DOME.y - (DOME.h + 6) * Math.sin(a)]; })], (q) => {
    q.drawImage(ground('k dome sky', 2100, 760, [[1420, 640, 420, 1.7, 0.86], [700, 700, 420, 2, 0.3]], { stops: [[0, '#1c4a6a'], [0.35, '#3f7f96'], [0.62, '#a8b8b0'], [0.84, '#f2cf9a'], [1, '#fff4d4']], low: 0.16, seed: 1102 }), DOME.x - 1050, DOME.y - 690);
  });
  for (let i = -8; i <= 8; i++) { const rib = Array.from({ length: 22 }, (_, k) => onDome(i / 8, k / 21)); stroke(c, rib, '#3a2a40', 13); stroke(c, rib.map(([x, y]) => [x + 4, y - 2]), rgba('#ffd9a0', 0.55), 4); }
  for (const up of [0.2, 0.42, 0.64, 0.84]) { stroke(c, arc(up), '#3a2a40', 9); stroke(c, arc(up).map(([x, y]) => [x, y - 3]), rgba('#ffd9a0', 0.5), 3); }
  // the ring that carries it, and the wall under it
  const ring = arc(0);
  form(c, [...ring, ...ring.toReversed().map(([x, y]) => [x, y + 54])], '#5a3a44', sh(1800, 520, 1500, 680, '#ffd096', 0.8), sh(300, 700, 900, 640, DAWN.ink, 0.6));
  for (let i = 0; i < 9; i++) { // arched windows between pillars
    const x = 390 + i * 216;
    const y = 700 - 62 * Math.sin(((i + 0.5) / 9) * Math.PI);
    form(c, (q) => { q.moveTo(x, y + 210); q.lineTo(x, y + 70); q.quadraticCurveTo(x + 66, y - 20, x + 132, y + 70); q.lineTo(x + 132, y + 210); q.closePath(); }, '#8c5a54', orb(x + 90, y + 90, 170, '#ffdca4', 0.35 + 0.05 * i));
    form(c, rect(x + 62, y + 30, 7, 180), '#3a2a40');
  }
  form(c, rect(0, 912, WIDE, HIGH - 912), '#4a3040', sh(1700, 880, 1700, 1300, '#d99a62', 0.6), sh(0, HIGH, 0, 1200, DAWN.ink, 0.8));
  for (let i = -16; i <= 16; i++) form(c, [[1350 + i * 90, 912], [1353 + i * 90, 912], [1362 + i * 330, HIGH], [1350 + i * 330, HIGH]], rgba(DAWN.ink, 0.35));
}, 1);

/** What they bend over. Units: it stands on the bench at y 0, 200 wide */
const FINDS = {
  door: (c, t) => { showerDoor(c, 0, -150, 160, { den: 1, tint: 'night', glow: 0.35 }); const u = (t * 1.1) % 1; waterDrop(c, 12, 2 + 60 * lin(0.5, 1, u) ** 2, 9 * Math.min(1, u * 3) * (1 - lin(0.92, 1, u))); },
  kite: (c, t) => placed(c, 0, -120, 1, 0.12 * Math.sin(t * 1.6), (q) => { form(q, [[0, -110], [74, -10], [0, 120], [-74, -10]], '#e2d6b8', sh(80, -90, -20, 40, '#fffaf0', 0.9), sh(-80, 80, 0, 0, '#a08a9a', 0.6)); stroke(q, [[0, -110], [0, 120]], '#8a5a3c', 5); stroke(q, [[-74, -10], [74, -10]], '#8a5a3c', 5); }),
  chair: (c, t) => placed(c, 44, 0, 1, 0.05 * Math.max(0, Math.sin(t * 5)), (q) => { for (const [x, y] of [[-88, 0], [0, 0], [-76, -14], [-10, -14]]) form(q, limb([[x, y - 4], [x * 0.9 - 4, -92]], [7, 7]), '#8a5a3c', sh(x + 14, 0, x - 8, 0, '#ffd096', 0.8)); form(q, rect(-96, -104, 104, 18), '#b07848', sh(0, -108, 0, -88, '#ffe0ae', 0.9)); for (const x of [-92, -8]) form(q, limb([[x, -96], [x - 8, -210]], [7, 7]), '#8a5a3c', sh(x + 14, 0, x - 8, 0, '#ffd096', 0.8)); form(q, rect(-104, -212, 100, 34), '#b07848', sh(0, -216, 0, -180, '#ffe0ae', 0.9)); }),
  guitar: (c, t) => placed(c, 0, -14, 1, 0.22 + 0.03 * Math.sin(t * 3), (q) => { form(q, rect(-9, -290, 18, 170), '#4a2a2c'); form(q, (g) => { g.ellipse(0, -44, 62, 50, 0, 0, 7); g.moveTo(46, -112); g.ellipse(0, -112, 46, 42, 0, 0, 7); }, '#c47c3e', sh(70, -150, -30, -40, '#ffe0a0', 0.85), sh(-80, 0, 0, -60, '#5a2c26', 0.7)); form(q, (g) => g.arc(0, -92, 17, 0, 7), '#2a1622'); for (const x of [-4, 0, 4]) form(q, rect(x - 0.8, -284, 1.6, 240), '#fff0cc'); }),
  scope: (c, t) => { for (const x of [-46, 0, 46]) stroke(c, [[0, -96], [x, 0]], '#6b4a3c', 9); placed(c, 0, -112, 1, -0.5 + 0.05 * Math.sin(t * 1.3), (q) => { form(q, rect(-92, -20, 150, 40), '#33508a', sh(0, -26, 0, 14, '#cfe0ff', 0.9)); form(q, rect(56, -28, 40, 56), '#c4892f', sh(0, -32, 0, 20, '#ffe39a', 0.95)); }); },
};
/** What people do at a bench: bend over the thing, explain it with both hands, stand back and look at it, hold a sheet beside it */
const MOODS = {
  bends: (wave) => ({ arms: 'desk', bow: 0.34 + 0.07 * wave, nod: -0.25 }),
  talks: (wave) => ({ arms: 'open', act: 0.62 + 0.3 * wave, bow: 0.06, nod: 0.05 }),
  looks: (wave) => ({ arms: 'down', bow: 0.03, lean: 0.3, nod: -0.5 + 0.2 * wave }),
  reads: (wave) => ({ arms: 'carry', load: sheetOf, loadH: 150, bow: 0.05, nod: -0.55 + 0.15 * wave }),
};
const sheetOf = (c, x, y, w, h) => { form(c, rect(x - 62, y - 40, 128, 170), '#d9c8a4', sh(x + 90, y - 40, x - 20, y + 90, '#fff4d8', 0.8)); stroke(c, [[x - 36, y + 60], [x - 8, y + 6], [x + 14, y + 70], [x + 40, y + 20]], '#2b7c84', 8, { smooth: 20 }); };
/** Two at one bench: x, y = floor in the middle of it, h = body height, who = two numbers of the crowd, mood = what each of them does */
function pair(ctx, t, { x, y, h, who: [a, b], find, live, wide = 0.62, tall = [1, 1], kneel = null, mood = ['bends', 'bends'] }) {
  const k = h / 700;
  const beat = (n) => Math.sin(t * (2.1 + 0.3 * n) + n * 2 + x * 0.01);
  form(ctx, (c) => c.ellipse(x - 60 * k, y + 8 * k, 420 * k, 34 * k, 0, 0, 7), rgba('#17102c', 0.45));
  const one = (n, side) => {
    const [who, high, down] = [n > 23 ? folk(n) : crowd(n), tall[side < 0 ? 0 : 1], kneel === side];
    const poseAt = (wave) => (down ? { arms: 'desk', bow: 0.12 + 0.05 * wave, nod: -0.25 + 0.1 * wave } : MOODS[mood[side < 0 ? 0 : 1]](wave));
    const options = { ...who, sit: down ? 0.7 : 0, l: side < 0 ? 0.2 : 0.4, r: 1, front: side < 0 ? 0.8 : 0.1, shade: 0.6, flip: side > 0 };
    if (live) { ctx.save(); ctx.translate(x + side * wide * h * 0.72, y); held(ctx, `129k pair ${n} ${side}`, t, h, (c, now) => personS(c, 0, 0, h * high, { t: now + n, ...options, ...poseAt(Math.sin(now * (2.1 + 0.3 * n) + n * 2 + x * 0.01)) }), 15, [-0.55 * h, -1.2 * h, 1.1 * h, 1.28 * h]); ctx.restore(); return; }
    const picture = art(`129k pair ${n} ${side}`, 1100, 1120, (c) => { c.translate(550, 1080); personS(c, 0, 0, 1000, { t: n, ...options, ...poseAt(0) }); }, 0.45);
    placed(ctx, x + side * wide * h * 0.72, y, (h * high) / 1000, 0.025 * beat(n), (c) => c.drawImage(picture, -550, -1080, 1100, 1120));
  };
  one(a, -1); one(b, 1);
  const top = y - 0.44 * h;
  form(ctx, rect(x - 210 * k, top, 420 * k, 24 * k), '#8a5a3c', sh(0, top - 6, 0, top + 16 * k, '#ffd9a0', 0.95));
  form(ctx, rect(x - 190 * k, top + 24 * k, 380 * k, 40 * k), '#5a3634', sh(x + 220 * k, 0, x - 60 * k, 0, '#b07848', 0.6));
  for (const side of [-1, 1]) form(ctx, rect(x + side * 176 * k - 13 * k, top + 60 * k, 26 * k, y - top - 60 * k), '#4a2a30', sh(x + side * 176 * k + 16 * k, 0, x + side * 176 * k - 6 * k, 0, '#c98a5c', 0.8));
  placed(ctx, x, top, k, 0, (c) => FINDS[find](c, t + x));
  // they argue in zigzags, first the one, then the other
  const turn = (t * 0.9 + x * 0.0023) % 2;
  const says = Math.sin(Math.PI * (turn % 1)) ** 0.5;
  const dir = turn < 1 ? -1 : 1;
  placed(ctx, x + dir * 150 * k, y - 1.13 * h, k * 0.72 * says, 0, (c) => {
    form(c, bubblePath(0, 0, 210, 108, dir < 0 ? -1 : 1), dir < 0 ? '#5fb0a4' : '#c9745a', sh(120, -80, -30, 40, '#fff0cc', 0.75));
    stroke(c, Array.from({ length: 8 }, (_, i) => [-70 + i * 20, (i % 2 ? -20 : 20)]), PRINT, 9);
  });
}
const PAIRS = [
  { x: 610, y: 990, h: 250, who: [2, 27], find: 'chair', tall: [1, 0.9], mood: ['talks', 'bends'] }, { x: 1120, y: 958, h: 210, who: [31, 6], find: 'scope', tall: [0.92, 1.04], mood: ['bends', 'reads'] }, { x: 1500, y: 964, h: 222, who: [21, 25], find: 'door', kneel: 1, mood: ['looks', 'bends'] }, { x: 2050, y: 984, h: 246, who: [30, 19], find: 'kite', tall: [1.05, 0.93], mood: ['bends', 'talks'] },
  { x: 330, y: 1160, h: 400, who: [28, 16], find: 'guitar', tall: [0.94, 1], mood: ['looks', 'bends'] }, { x: 980, y: 1210, h: 456, who: [10, 26], find: 'door', tall: [1.04, 0.92], mood: ['bends', 'talks'] }, { x: 1690, y: 1150, h: 396, who: [29, 14], find: 'chair', kneel: -1, tall: [1, 1.05], mood: ['bends', 'reads'] }, { x: 2360, y: 1200, h: 440, who: [20, 24], find: 'scope', tall: [0.95, 1.03], mood: ['bends', 'talks'] },
];
const hallCam = track((s) => [[s.a - 0.9, 1350, 470, 1.12], [s.a + 0.75, 1350, 660, 0.86], [s.w('those two') + 0.2, 1430, 800, 0.95, (u) => u], [s.b + 0.9, 1600, 880, 1.1, (u) => u]]);
export const hallShot = filmed(hallCam, (ctx, t, s) => {
  ctx.drawImage(hallArt(), 0, 0, WIDE, HIGH);
  for (let i = 0; i < 4; i++) beam(ctx, [onDome(0.05 + i * 0.17, 0.55), onDome(0.17 + i * 0.17, 0.55)], [[250 + i * 420 + 30 * Math.sin(t * 0.5), 1500], [620 + i * 420 + 30 * Math.sin(t * 0.5), 1500]], { colour: '#ffdca0', a: 0.2 });
  PAIRS.forEach((item, i) => pair(ctx, t, { ...item, live: i > 3 }));
  motes(ctx, t, { x: 500, y: 300, w: 1700, h: 900, count: 34, seed: 21, a: 0.55, r: 4 });
}, (t, s) => [1010, 470, 1450, 0.56, '#150f2c']);

// ── S.43 · the next desk ──
const deskArt = () => art('129k desk', 2800, 1400, (c) => {
  c.drawImage(ground('k desk wall', 2800, 1400, [[2000, 560, 620, 1.7, 0.62], [700, 640, 420, 1.8, 0.16]], { stops: WARM_STOPS, low: 0.1, seed: 1111 }), 0, 0);
  // one long window, the sun has only just come over the roofs
  inside(c, rect(980, 150, 1560, 610), (q) => {
    q.drawImage(ground('k desk sky', 1560, 610, [[1010, 520, 330, 1.9, 0.85]], { stops: [[0, '#4a5c98'], [0.4, '#9a86a8'], [0.7, '#eeb084'], [1, '#fff0c4']], low: 0.2, seed: 1112 }), 980, 150);
    form(q, (g) => g.arc(1990, 640, 74, 0, 7), '#fff6dc');
    for (let i = 0; i < 15; i++) { const h = 60 + 70 * ((i * 0.618) % 1); form(q, rect(970 + i * 108, 762 - h, 104, h), '#6a5478', sh(1990, 0, 1990 + (i * 108 < 1000 ? -600 : 600), 0, '#d98f74', 0.6)); if (i % 3 === 0) form(q, rect(1000 + i * 108, 740 - h, 18, 30), '#6a5478'); }
  });
  for (const x of [980, 1366, 1754, 2142, 2528]) form(c, rect(x - 9, 140, 18, 630), '#4a2f3c', sh(x + 12, 0, x - 8, 0, '#ffd096', 0.7));
  for (const y of [138, 352, 760]) form(c, rect(966, y, 1588, y > 700 ? 28 : 14), '#4a2f3c', sh(0, y - 4, 0, y + 14, '#ffd096', 0.8));
  // the wall on the left: a board with sketches of seals
  form(c, rect(210, 210, 600, 430), '#5a3a3c', sh(820, 200, 400, 420, '#c98a5c', 0.6));
  for (const [x, y, w, h, a] of [[250, 250, 190, 150, -0.03], [470, 240, 150, 190, 0.04], [650, 260, 130, 120, -0.05], [270, 430, 220, 170, 0.03], [530, 460, 240, 150, -0.02]]) placed(c, x + w / 2, y + h / 2, 1, a, (q) => {
    form(q, rect(-w / 2, -h / 2, w, h), '#d9c8a4', sh(w / 2 + 20, -h / 2, -w * 0.2, h / 2, '#fff4d8', 0.8));
    stroke(q, [[-w * 0.36, h * 0.1], [-w * 0.1, -h * 0.26], [w * 0.12, h * 0.22], [w * 0.36, -h * 0.1]], '#2b7c84', 7, { smooth: 24 });
    form(q, (g) => g.arc(0, -h / 2 + 12, 7, 0, 7), P.g3);
  });
  form(c, rect(0, 1130, 2800, 270), '#3a2638', sh(2000, 1100, 2000, 1300, '#c98a5c', 0.55));
}, 1);
/** Where her two hands are: they come forward on „show you“ */
const SHE = { x: 1870, y: 1290, h: 960 };
const YOU = { x: 1040, y: 1330, h: 1010 };
/** Her hands: folded while she waits, then they catch what falls out of her idea, and on „show you“ they hold it out. The strip hangs between them */
const handsAt = (t, s) => {
  const has = settle(s.w('last night') + 0.05, s.w('since seven') - 0.25, t);
  const give = settle(s.w('to show you') - 0.25, s.w('to show you') + 0.35, t);
  const breath = 4 * Math.sin(t * 1.7);
  return { has, give, near: [mix(mix(1716, 1640, has), 1568, give), mix(mix(912, 880, has), 838, give) + breath], far: [mix(mix(1690, 1500, has), 1418, give), mix(mix(890, 690, has), 590, give) + breath] };
};
export const deskShot = filmed(track((s) => [
  [s.a - 0.7, 1420, 700, 0.9], [s.w('an idea') - 0.1, 1560, 590, 1.02, (u) => u], [s.w('last night') + 0.3, 1600, 570, 1.08, (u) => u], [s.w('since seven') + 0.2, 1560, 600, 1.12], [s.w('to show you') + 0.35, 1460, 610, 1.27], [s.b + 0.8, 1460, 590, 1.33, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), 0, 0, 2800, 1400);
  const [idea, night, seven, show] = [s.w('had an idea') - 0.1, s.w('last night'), s.w('since seven'), s.w('to show you')];
  beam(ctx, [[1700, 160], [2300, 160]], [[500, 1400], [1500, 1400]], { colour: '#ffdca0', a: 0.24 });
  // it stands in the pane where the night was
  painted(ctx, 'SINCE 7:00', 1560, 318, settle(seven - 0.2, seven + 0.25, t), { size: 86, align: 'center', color: '#ffe6b4' });
  const { has, give, near, far } = handsAt(t, s);
  const look = WHO.neighbour.look;
  // she has been standing there for a while, from one foot to the other
  const rock = 0.012 * Math.sin(t * 2.2) * (1 - give);
  form(ctx, (c) => c.ellipse(SHE.x - 120, SHE.y - 4, 420, 34, 0, 0, 7), rgba('#17102c', 0.5));
  const bow = 0.05 + 0.1 * give;
  const turned = rock - bow;
  const shoulder = [SHE.x - 20 + 0.27 * SHE.h * Math.sin(turned), SHE.y - 0.5 * SHE.h - 0.255 * SHE.h * Math.cos(turned)];
  const farArm = { up: [-1, mix(0.1, -0.35, has), -0.1], faces: [0.05, -0.6, 0.8], pose: POSE.pinch3, side: 'right', bend: 1, t, lit: 0.3 };
  const nearArm = { up: [-1, 0.05, 0.1], faces: [0, -0.9, 0.35], pose: mixPose(POSE.relaxed, POSE.flat, has), side: 'left', bend: 1, t, lit: 0.55 };
  const { index, thumb } = showArm(ctx, [shoulder[0] - 24, shoulder[1]], far, SHE.h, look, { ...farArm, only: 'behind' });
  placed(ctx, SHE.x, SHE.y, 1, rock, (c) => personS(c, 0, 0, SHE.h, { t, ...WHO.neighbour, flip: true, arms: 'none', bow, nod: 0.08 + 0.16 * Math.max(0, Math.sin(t * 3)) * (1 - give) - 0.1 * has * (1 - give), l: 1, r: 0.35, shade: 0.55 }));
  showArm(ctx, shoulder, near, SHE.h, look, { ...nearArm, only: 'behind' });
  // the find: the strip of rubber from her idea. She holds it up by one end, the other hand is spread behind it as behind something precious
  const find = () => {
    const top = [(index[0] + thumb[0]) / 2, (index[1] + thumb[1]) / 2];
    const swing = 0.05 * Math.sin(t * 2.3) + 0.22 * Math.exp(-3 * Math.max(0, t - show)) * Math.sin(7 * Math.max(0, t - show));
    const strip = Array.from({ length: 5 }, (_, i) => { const u = i / 4; const a = swing * (0.4 + u); const lies = [1330 + i * 75, 334 + 200 * settle(0, 0.5, has)]; return [mix(lies[0], top[0] + 390 * u * Math.sin(a) + 26 * Math.sin(u * 3.6), settle(0.1, 1, has)), mix(lies[1], top[1] - 34 + 390 * u, settle(0.1, 1, has))]; });
    halo(ctx, strip[2][0], strip[2][1], 260, '#9fe8d0', 0.5 * has);
    seal(ctx, strip, 19);
  };
  if (has >= 0.4) find();
  showArm(ctx, [shoulder[0] - 24, shoulder[1]], far, SHE.h, look, { ...farArm, only: 'before' });
  showArm(ctx, shoulder, near, SHE.h, look, { ...nearArm, only: 'before' });
  // last night: the idea over her head, dark blue with a moon. A shower door drips, a strip of rubber slides under it, and it stops
  const open = xo(lin(idea, idea + 0.5, t)) * (1 - settle(night + 0.35, seven - 0.15, t));
  if (open > 0) placed(ctx, 1640, 490, open, 0.02 * Math.sin(t * 1.4), (c) => {
    c.translate(-1610, -500);
    const outline = bubblePath(1470, 300, 640, 330, 1);
    const fits = settle(s.w('the seal') - 0.35, s.w('the seal') + 0.12, t);
    form(c, outline, '#141c4a', orb(1650, 220, 300, '#4a5cae', 0.7));
    inside(c, outline, (q) => {
      for (let i = 0; i < 16; i++) form(q, (g) => g.arc(1170 + ((i * 97) % 600), 160 + ((i * 53) % 230), 2.4 + (i % 3), 0, 7), rgba('#fff4d8', 0.5 + 0.4 * Math.sin(t * 3 + i)));
      form(q, (g) => { g.arc(1715, 222, 38, 0, 7); }, '#fff0c4', orb(1700, 210, 40, '#ffffff', 0.8));
      form(q, (g) => g.arc(1698, 212, 32, 0, 7), '#24306e');
      halo(q, 1450, 320, 260, '#8fe8d0', 0.35 + 0.35 * fits);
      showerDoor(q, 1450, 60, 300, { den: 1, tint: 'night', glow: 0.6 });
      const u = ((t - idea) * 1.5) % 1;
      if (fits < 1) waterDrop(q, 1450, 352 + 110 * lin(0.45, 1, u) ** 2, 23 * Math.min(1, u * 3) * (1 - lin(0.88, 1, u)) * (1 - fits));
      if (has <= 0) seal(q, Array.from({ length: 5 }, (_, i) => [1300 + i * 75 - 560 * (1 - fits), 344]), 19);
    });
    stroke(c, [...outline, outline[0]], '#ffe6b4', 7);
  });
  if (has > 0 && has < 0.4) find(); // it falls out of the bubble
  // you come in and stop: she does not let you take your jacket off first
  const come = 1 - xo(lin(show - 0.75, show + 0.25, t));
  if (come < 1) personS(ctx, YOU.x - 900 * come, YOU.y, YOU.h, { t, ...WHO.you, ph: (900 * come) / (0.6 * YOU.h), amp: Math.min(1, come * 6), arms: 'down', nod: -0.12 * (1 - come), l: 0.15, r: 1, front: 1, shade: 0.6 });
  // her desk in front of it all
  form(ctx, rect(1300, 1012, 900, 40), '#8a5a3c', sh(0, 1004, 0, 1040, '#ffd9a0', 0.9));
  form(ctx, rect(1330, 1052, 840, 320), '#4a2c34', sh(2100, 1040, 1700, 1200, '#a86a4c', 0.6));
  placed(ctx, 2090, 1012, 0.62, 0, (c) => showerDoor(c, 0, -190, 200, { den: 1, tint: 'day' }));
  motes(ctx, t, { x: 900, y: 200, w: 1500, h: 900, count: 24, seed: 44, a: 0.6, r: 4 });
}, () => [1010, 520, 1420, 0.5, '#150f2c']);
/** The low sun in her window */
export const sunBox = deskShot.on(rect(1763, 366, 370, 385));
