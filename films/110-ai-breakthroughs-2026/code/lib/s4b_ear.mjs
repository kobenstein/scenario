// Rows 4.43 to 4.45. A dark room whose only lamp is a scan as high as the wall. Ajit Goenka does not look at it, he lays his ear against it, like against a wall behind which somebody speaks softly. He waves you over, and you listen too.
// Then the real interview hangs in the same room as a lit frame. After it the line lies on the wall, right where both ears were, and trembles.
import {
  art, flatLook, form, H, halo, lin, memo, mix, osc, personF, prng, q4, rgba, s2, scaled, sh, STRIDE, type, W, words,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { arm, camera, gloom, inside, onWallQuad, shadowOn, sheet, way } from './s4b_parts.mjs';
import { paperQuad } from './s4b_boxes.mjs';
import { RATIO, scan } from './scan.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.43'), name: s.r('4.43') + 0.12, role: w('radiologist', '4.43'), mayo: w('mayo', '4.43'), way: w('has a way', '4.43'), stays: w('stays with', '4.43'), clip: s.T.clip('C8').start,
    end: s.T.clip('C8').end, b: s.r('4.45'), whisper: w('whisper', '4.45'), e: s.r('4.46'),
  };
};

// ── the place, metres: the wall is x = 0, it runs from beside the lens into the depth. The room lies to the right of it ──
const WALL = { z0: 1.35, z1: -4.05, y0: -0.1, y1: 3.85 };
const VIEWS = {
  listen: { eye: [2.35, 1.5, 2.85], at: [0.75, 1.5, -1.4], f: 1240, cx: 960, cy: 520 },
  near: { eye: [1.1, 1.62, 1.15], at: [0.12, 1.55, -1.3], f: 1240, cx: 900, cy: 540 },
};
const PIC = [1700, Math.round((1700 * (WALL.y1 - WALL.y0)) / (WALL.z0 - WALL.z1))];
/** The wall as a flat picture: the scan fills it from edge to edge */
const wallPicture = () => art('4b wall scan', ...PIC, (c) => {
  form(c, [[0, 0], [PIC[0], 0], [PIC[0], PIC[1]], [0, PIC[1]]], '#1b2740', sh(0, 0, 900, 600, '#33476b', 0.6));
  scan(c, PIC[0] / 2, PIC[1] / 2, Math.min(PIC[0] * 0.97, (PIC[1] * 0.97) / RATIO), { lit: 1, glow: 0.1 });
}, 1);
const wallQuad = (cam) => [[0, WALL.y1, WALL.z0], [0, WALL.y1, WALL.z1], [0, WALL.y0, WALL.z1], [0, WALL.y0, WALL.z0]].map((p) => cam.put(p).slice(0, 2));
/** A point of the wall on the screen, z = how deep in the room, y = how high */
const onWall = (cam, z, y) => cam.put([0.01, y, z]);

function room(c, cam, t, { picture = 1 } = {}) {
  const { face, sh: light } = cam;
  form(c, [[-90, -90], [W + 90, -90], [W + 90, H + 90], [-90, H + 90]], '#0b1230');
  face(c, [[0, 4.4, -6.2], [7, 4.4, -6.2], [7, 0, -6.2], [0, 0, -6.2]], '#101a42', light([0, 1.6, -6.2], [4.4, 1.6, -6.2], '#5a74b4', 0.7));
  face(c, [[0, 0, -6.2], [7, 0, -6.2], [7, 0, 3], [0, 0, 3]], '#131e4a', light([0, 0, -1.4], [3.6, 0, -1.2], '#a9bfe8', 0.85));
  for (let i = 1; i < 9; i++) face(c, [[i * 0.6, 0.002, -6.2], [i * 0.6 + 0.014, 0.002, -6.2], [i * 0.6 + 0.014, 0.002, 3], [i * 0.6, 0.002, 3]], '#0c1436');
  face(c, [[0, 4.4, -6.2], [0, 4.4, 3], [0, 0, 3], [0, 0, -6.2]], '#0f1839');
  // a row of chairs at the back that nobody uses
  for (let i = 0; i < 3; i++) {
    const x = 3.1 + i * 0.75;
    face(c, [[x, 0.95, -5.6], [x + 0.5, 0.95, -5.6], [x + 0.5, 0.5, -5.6], [x, 0.5, -5.6]], '#0b1334', light([x - 0.1, 0.8, -5.6], [x + 0.25, 0.8, -5.6], '#8fa8da', 0.7));
    face(c, [[x, 0.48, -5.6], [x + 0.5, 0.48, -5.6], [x + 0.5, 0.48, -5.05], [x, 0.48, -5.05]], '#25346f', light([x, 0.48, -5.3], [x + 0.6, 0.48, -5.3], '#b9cdf2', 0.7));
    for (const [px, pz] of [[0.03, -5.08], [0.45, -5.08]]) face(c, [[x + px, 0.48, pz], [x + px + 0.035, 0.48, pz], [x + px + 0.035, 0, pz], [x + px, 0, pz]], '#0a1130');
  }
  if (!picture) return;
  onWallQuad(c, wallPicture(), wallQuad(cam));
  const [gx, gy, k] = onWall(cam, -1.4, 1.9);
  halo(c, gx, gy, k * 3.1, '#c6d6f4', 0.34 + 0.03 * osc(t, 1, 3), { grain: 0.2 });
}

// ── the two who listen. From behind: the head leans to the left, the ear lies on the wall ──
const HIM = { z: -1.45, h: 1.8 };
const YOU = { z: -0.35, h: 1.74 };
/** lean = 0 upright … 1 the ear is on the wall. wave = the other hand beckons */
function listener(ctx, cam, who, { x: X, z, h }, t, { lean = 1, wave = 0, walk = null }) {
  const [x, y, k] = cam.put([X, 0, z]);
  const size = k * h;
  shadowOn(ctx, cam, [X, 0.01, z], h, [1.75, -0.25], (c) => personF(c, 0, 0, 1000, { look: flatLook('#070d2a'), back: 1, ...walk }), 0.8);
  scaled(ctx, x, y, size / 1000, (c) => {
    c.rotate(-0.115 * lean);
    const still = 3 * Math.sin(t * 1.85);
    personF(c, 0, 0, 1000, { ...who, t, back: 1, away: 1, turn: -0.55 * lean, nod: 0.05, lean: -10 * lean, arms: 'none', l: 1, r: 0.12, shade: 0.9, ...walk });
    arm(c, who.look, [-98 - 10 * lean, -768], [mix(-120, -196, lean), mix(-440, -752, lean) + still], { bend: -1, rim: -1, turn: mix(1.5, -1.5, lean) }); // the flat hand beside the ear
    const beckon = [mix(116, 262, wave), mix(-440, -742, wave) + 34 * wave * Math.sin(t * 9)];
    arm(c, who.look, [98 - 10 * lean, -768], beckon, { bend: -1, rim: -1, lit: 0.35, turn: wave > 0.1 ? -1.1 + 0.55 * Math.sin(t * 9) : 1.5 });
  });
}
const FAR = 4.3; // outside of the picture on the right
const yourX = (t, m) => { const v = lin(m.way - 0.45, m.stays - 0.05, t); return mix(FAR, 0.36, 0.45 * v + 0.55 * (1 - (1 - v) ** 2)); }; // you come in walking and slow down at the wall
function people(ctx, cam, t, m) {
  const wave = s2(lin(m.way - 0.35, m.way, t)) * (1 - s2(lin(m.way + 0.95, m.way + 1.3, t)));
  const settle = s2(lin(m.a + 0.1, m.role - 0.1, t));
  listener(ctx, cam, WHO.goenka, { ...HIM, x: mix(0.52, 0.42, settle) }, t, { lean: 0.35 + 0.65 * settle - 0.2 * wave, wave });
  if (t > m.way - 0.45) {
    const x = yourX(t, m);
    const gone = FAR - x;
    const moving = 1 - s2(lin(m.stays - 0.35, m.stays, t));
    listener(ctx, cam, WHO.you, { ...YOU, x }, t, { lean: s2(lin(m.stays - 0.4, m.stays + 0.35, t)), walk: { ph: gone / (STRIDE * YOU.h), amp: 0.9 * moving } });
  }
}
const push = (t, m) => { const v = VIEWS.listen; const u = lin(m.a - 0.6, m.clip + 0.8, t); return camera({ ...v, eye: [v.eye[0] - 0.22 * u, v.eye[1], v.eye[2] - 0.46 * u] }); };
/** The scan is large here, so it says what it is */
const labelled = (ctx) => type(ctx, 'ILLUSTRATION', 1850, 866, { size: 27, font: 'sans', weight: 500, sp: 3, align: 'right', color: '#dfe7f8', a: 0.85 });
export function earScene(ctx, t, s) {
  const m = when(s);
  const cam = push(t, m);
  room(ctx, cam, t);
  people(ctx, cam, t, m);
  gloom(ctx, 620, 480, { a: 0.42, near: 560, far: 1500, tone: '#1c2a66' });
  labelled(ctx);
  words(ctx, t, [{ w: 'AJIT GOENKA', t: m.name, e: m.name + 0.7 }], 1118, 214, { size: 118, dur: 0.35 });
  words(ctx, t, [{ w: 'RADIOLOGIST,', t: m.role, e: m.role + 0.5 }, { w: 'MAYO CLINIC', t: m.mayo, e: m.mayo + 0.6 }], 1122, 286, { size: 42, font: 'sans', weight: 600, color: '#cbd9f4', dur: 0.3 });
}

// ── 4.44: the same room without anybody, and the frame of the interview is the lamp now ──
const CARD = { x: 1082, y: 92, w: 716, h: 856 };
const cardQuad = [[CARD.x, CARD.y], [CARD.x + CARD.w, CARD.y], [CARD.x + CARD.w, CARD.y + CARD.h], [CARD.x, CARD.y + CARD.h]];
const emptyRoom = () => art('4b clip room', W, H, (c) => {
  const cam = camera({ ...VIEWS.listen, eye: [2.19, 1.5, 2.55] });
  room(c, cam, 0);
  c.fillStyle = 'rgba(8,13,38,0.62)'; // the wall steps back, so that the words on it stay readable
  c.fillRect(0, 0, W, H);
}, 1);
function frame(ctx, quad, a) { // a thin rim of pale wood round the picture, with the light of the wall on it
  const mid = [0, 1].map((k) => quad.reduce((sum, p) => sum + p[k], 0) / 4);
  const outer = quad.map(([x, y]) => [x + Math.sign(x - mid[0]) * 16, y + Math.sign(y - mid[1]) * 16]);
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, outer.map(([x, y]) => [x + 30, y + 26]), 'rgba(4,7,24,0.55)');
  form(ctx, outer, '#d9e3f6', sh(outer[2][0], outer[2][1], outer[0][0], outer[0][1], '#6f83b8', 0.8));
  ctx.restore();
}
/** Row 4.44. tile = one picture of the interview, 800 × 956 */
export function stageC8(ctx, t, tile) {
  ctx.drawImage(emptyRoom(), 0, 0, W, H);
  halo(ctx, CARD.x + CARD.w / 2, CARD.y + CARD.h / 2, 900, '#c6d6f4', 0.3 + 0.03 * osc(t, 1, 2), { grain: 0.2 });
  halo(ctx, CARD.x + CARD.w / 2, H + 30, 620, '#dfe8fb', 0.3, { flat: 0.16, grain: 0.2 });
  dust(ctx, t);
  if (!tile) return; // the room alone, for the ways in and out
  frame(ctx, cardQuad, 1);
  const scale = Math.max(CARD.w / tile.width, CARD.h / tile.height);
  const [sw, shigh] = [CARD.w / scale, CARD.h / scale];
  ctx.drawImage(tile, (tile.width - sw) / 2, (tile.height - shigh) / 2, sw, shigh, CARD.x, CARD.y, CARD.w, CARD.h);
}
const DUST = memo('4b clip dust', () => { const random = prng(4440); return Array.from({ length: 34 }, () => ({ x: random() * 1060, y: random() * 1000, r: 1 + 2.4 * random(), p: random() * 7, v: mix(6, 18, random()) })); });
function dust(ctx, t) {
  for (const { x, y, r, p, v } of DUST) form(ctx, (c) => c.arc(x + 26 * Math.sin(t * 0.3 + p), (((y - v * (t - 1120)) % 1040) + 1040) % 1040, r, 0, 7), rgba('#cfdcf6', 0.2 + 0.16 * Math.sin(t * 0.9 + p)));
}

/** The lit wall between two places: the scan on it, or the picture of the interview */
const lerpQuad = (a, b, u) => a.map((p, i) => [mix(p[0], b[i][0], u), mix(p[1], b[i][1], u)]);
const cropOf = (clip) => [CARD.x, CARD.y, CARD.w, CARD.h].map((v) => (v * clip.width) / W);
/** The picture in the lit frame changes behind its own light: the first one goes into the light, the second comes out of it. Never both at once */
function lampChange(ctx, quad, u, first, second, up = [0.16, 0.44]) {
  const light = s2(lin(...up, u))* (1 - s2(lin(0.5, 0.8, u)));
  (u < 0.47 ? first : second)(ctx);
  if (light <= 0) return;
  inside(ctx, quad, (c) => {
    c.globalAlpha *= light;
    form(c, quad, '#dfe8fa', sh(quad[2][0], quad[2][1], quad[0][0], quad[0][1], '#aebfe6', 0.7));
  });
}
export const wallToCard = way(0.55, 0.95, (ctx, u, { before, after, t, s }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(s);
  const cam = push(t, m);
  const e = q4(lin(0.26, 0.94, u));
  const empty = s2(lin(0, 0.36, u));
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= empty;
  ctx.drawImage(sheet(2, (c) => stageC8(c, t, null)), 0, 0, W, H);
  ctx.restore();
  const quad = lerpQuad(wallQuad(cam), cardQuad, e);
  frame(ctx, quad, s2(lin(0.3, 0.9, u)));
  const clip = sheet(3, after);
  lampChange(ctx, quad, u, (c) => { // the wall gets so bright that the two in front of it are lost in the light
    onWallQuad(c, wallPicture(), quad);
    if (u >= 0.36) return;
    c.save();
    c.globalAlpha *= 1 - s2(lin(0.24, 0.36, u));
    people(c, cam, t, m);
    c.restore();
  }, (c) => onWallQuad(c, clip, quad, { crop: cropOf(clip) }), [0.02, 0.3]);
  if (u > 0.86) { ctx.save(); ctx.globalAlpha *= s2(lin(0.86, 1, u)); ctx.drawImage(clip, 0, 0); ctx.restore(); }
  return null;
});

// ── 4.45: very close along the wall. Nobody is there, only the line, where the two ears were ──
const EARS = [{ z: HIM.z + 0.05, y: 1.62 }, { z: YOU.z + 0.02, y: 1.55 }];
const nearCam = (t, m) => { const v = VIEWS.near; const u = lin(m.end - 0.4, m.e + 0.8, t); return camera({ ...v, eye: [v.eye[0] - 0.1 * u, v.eye[1], v.eye[2] - 0.22 * u] }); };
/** The line on the screen, from the deep end of the wall to past the lens */
export function stringAt(t, m, cam = nearCam(t, m)) {
  const pluck = 0.55 + 0.45 * Math.exp(-2.2 * Math.max(0, t - m.whisper)) + 0.5 * s2(lin(m.whisper - 0.1, m.whisper + 0.12, t)) * Math.exp(-1.6 * Math.max(0, t - m.whisper - 0.1));
  return Array.from({ length: 121 }, (_, i) => {
    const z = mix(WALL.z1 - 1.8, 0.62, (i / 120) ** 0.55);
    const near = EARS.reduce((sum, ear) => sum + Math.exp(-(((z - ear.z) / 0.42) ** 2)), 0);
    const y = 1.585 + 0.03 * Math.sin(z * 1.4) + 0.052 * pluck * near * Math.sin(z * 26 - t * 31) + 0.012 * near * Math.sin(z * 61 + t * 47);
    return cam.put([0.015, y, z]).slice(0, 2);
  });
}
export function stringScene(ctx, t, s, { bare = 0 } = {}) {
  const m = when(s);
  const cam = nearCam(t, m);
  room(ctx, cam, t);
  for (const { z, y } of EARS) { // it is still warm where they leaned
    const [x, sy, k] = onWall(cam, z, y);
    halo(ctx, x, sy, k * 0.34, LINE.base, 0.34 + 0.08 * Math.sin(t * 6 + z), { grain: 0.25 });
    halo(ctx, x, sy, k * 0.16, '#f4e2cf', 0.3, { grain: 0.2 });
  }
  if (!bare) {
    const grow = s2(lin(m.end + 0.75, m.b + 0.5, t));
    const points = stringAt(t, m, cam);
    line(ctx, points, { t, w: 8, a: s2(lin(m.end + 0.7, m.end + 0.85, t)), glow: 1, from: 0.42 * (1 - grow), to: 0.42 + 0.58 * grow, alive: 1 });
  }
  gloom(ctx, 760, 520, { a: 0.4, near: 520, far: 1450, tone: '#1c2a66' });
  labelled(ctx);
}
/** Out of the clip: the frame is the lit wall again, and we stand close to it. The kit takes `fromClip` as it is and does not call it with the next shot, so it is an object; every shot knows all rows, so the times of the clip's own shot will do */
export const cardToWall = { k: 'fn', lead: 0.05, dur: 0.95, fn: (ctx, u, before, after, t, s) => leaveCard({ s }).fn(ctx, u, before, after, t, s) };
const leaveCard = way(0.05, 0.95, (ctx, u, { before, after, t, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const e = q4(lin(0.02, 0.96, u));
  const clip = sheet(3, before);
  stageC8(ctx, t, null);
  if (u < 0.2) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0, 0.2, u)); ctx.drawImage(clip, 0, 0); ctx.restore(); } // the two labels leave first
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.1, 0.6, u));
  ctx.drawImage(sheet(2, (c) => room(c, nearCam(t, m), t, { picture: 0 })), 0, 0, W, H);
  ctx.restore();
  const quad = lerpQuad(cardQuad, wallQuad(nearCam(t, m)), e);
  frame(ctx, quad, 1 - s2(lin(0.3, 0.8, u)));
  lampChange(ctx, quad, u, (c) => onWallQuad(c, clip, quad, { crop: cropOf(clip) }), (c) => onWallQuad(c, wallPicture(), quad));
  if (u > 0.8) { ctx.save(); ctx.globalAlpha *= s2(lin(0.8, 1, u)); ctx.drawImage(sheet(2, after), 0, 0); ctx.restore(); }
  return null;
});

// ── 4.42 ⇒ 4.43: the sheet on your knee is smooth and bright, grows, and is the lit wall ──
export const paperToWall = way(0.35, 1.2, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const cam = push(t, m);
  // first it comes up to us until it is larger than the picture, then it turns away to the left and we stand in the room beside it
  const HALF = 0.46;
  const over = [[-260, -330], [W + 180, -250], [W + 180, H + 260], [-260, H + 330]];
  if (u < HALF) before(ctx);
  else room(ctx, cam, t, { picture: 0 });
  const quad = u < HALF ? lerpQuad(paperQuad(), over, s2(lin(0.02, HALF, u)) ** 1.4) : lerpQuad(over, wallQuad(cam), q4(lin(HALF, 0.92, u)));
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.12, u));
  form(ctx, quad, '#f6efe4', sh(...quad[2], ...quad[0], '#c9b9c6', 0.5));
  ctx.restore();
  const show = s2(lin(0.12, 0.42, u)); // the light behind it goes on, and what is printed on the film shows
  if (show > 0) {
    ctx.save();
    ctx.globalAlpha *= show;
    ctx.drawImage(sheet(1, (c) => onWallQuad(c, wallPicture(), quad)), 0, 0);
    ctx.restore();
  }
  if (u >= HALF) { // he already stands there and comes into the picture from the right while we turn
    ctx.save();
    ctx.translate(1300 * (1 - s2(lin(HALF, 0.82, u))), 0);
    people(ctx, cam, t, m);
    ctx.restore();
  }
  if (u > 0.82) { ctx.save(); ctx.globalAlpha *= s2(lin(0.82, 1, u)); ctx.drawImage(sheet(3, after), 0, 0); ctx.restore(); }
  return null;
});
export const whenEar = when;
