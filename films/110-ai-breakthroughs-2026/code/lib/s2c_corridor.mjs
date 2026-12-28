// 2.64: from above, two wet tracks on a dark floor stand side by side like an 11. The camera sinks, and at their end Kyra rolls away from us, upright, through a lane of white coats.
// One after the other the doctors lift their shoulders. The only light is the window at the end of the corridor, everything throws its shadow towards us.
import { art, at, flatLook, form, glide, H, halo, lin, mix, mixHex, osc, q4, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { kyraF, pace, TRACK } from './kyra.mjs';
import { crowd, WHO } from './look.mjs';
import { eyeOf, LABEL, RULED } from './s2c_jars.mjs';
import { camera, gloom, graded, inside, laid, sheet, shadowOn, shrug, way } from './s2c_parts.mjs';

const TALL = 1.7;
const [HALF, HIGH, END] = [2.25, 3.4, -17.5];
const TRACKS = (TRACK * TALL) / 2; // metres from the middle
const [TOP, FOOT] = [-1.35, 1.9]; // where the numeral 11 begins and ends on the floor

const eyeAt = (t, s) => {
  const down = s.w('eleven');
  const [ex, ey, ez, ax, ay, az] = glide(t, [
    [down - 0.85, [0, 1.7, 0.85, 0, 0, 0.8]],
    [down + 0.05, [0, 6.1, 2.7, 0, 0, 0.12]],
    [s.w('Kyra') + 0.35, [0.05, 4.5, 2.5, 0, 0.1, -2.3]],
    [s.w('wheelchair') + 0.2, [0.3, 2.1, 0.9, -0.05, 0.75, -6.4]],
    [s.b, [0.46, 1.42, -2.0, -0.1, 0.98, -9.4]],
  ]);
  return camera({ eye: [ex, ey, ez], at: [ax, ay, az] });
};
/** How far away she is, metres */
const hers = (t, s) => mix(-4.7, -9.6, pace(lin(s.a, s.b + 1, t), 5));

const DOCTORS = [WHO.colleague, WHO.colleagueB, WHO.doctor, WHO.colleagueC, crowd(3), WHO.colleagueB, WHO.colleague, WHO.doctor, crowd(8), WHO.colleagueC, WHO.colleague, WHO.colleagueB].map((who, i) => ({
  who: i === 4 || i === 8 ? { ...who, look: { ...who.look, coat: WHO.colleague.look.coat } } : who,
  side: i % 2 ? 1 : -1, z: -4.0 - 1.6 * Math.floor(i / 2) - (i % 2) * 0.7, tall: 1.7 + 0.05 * ((i * 5) % 4),
}));

const COLD = { floor: '#16303b', wall: '#3b5a64', lit: '#cfe6e4', deep: '#0a1a24', win: '#eef7ee' };
function corridor(ctx, cam, t) {
  const far = END + 0.01;
  cam.face(ctx, [[-HALF, 0, 9], [HALF, 0, 9], [HALF, 0, far], [-HALF, 0, far]], COLD.floor, cam.sh([0, 0, END], [0, 0, 1.5], '#a9d2d6', 0.85));
  // the window lies on the wet floor as a long bright strip
  cam.face(ctx, [[-0.95, 0, -4.5], [0.95, 0, -4.5], [1.0, 0, far], [-1.0, 0, far]], null, cam.sh([0, 0, END + 2], [0, 0, -5.5], '#f4fbf0', 0.8));
  for (let z = 8; z > END; z -= 1.12) { // joints between the tiles
    const near = Math.max(0, 1 - Math.abs(z - cam.eye[2]) / 13);
    ctx.save();
    ctx.globalAlpha *= 0.55 * near;
    cam.face(ctx, [[-HALF, 0, z], [HALF, 0, z], [HALF, 0, z - 0.02], [-HALF, 0, z - 0.02]], '#0c222c');
    ctx.restore();
  }
  for (const x of [-1.12, 0, 1.12]) cam.face(ctx, [[x - 0.01, 0, 8], [x + 0.01, 0, 8], [x + 0.01, 0, END], [x - 0.01, 0, END]], '#10272f');
  for (const side of [-1, 1]) {
    const x = side * HALF;
    const wall = (y0, y1, z0, z1, colour, ...steps) => cam.face(ctx, [[x, y1, z0], [x, y1, z1], [x, y0, z1], [x, y0, z0]], colour, ...steps);
    wall(0, HIGH, 9, END, COLD.wall, cam.sh([x, 1.5, END + 1], [x, 1.2, -4], '#e2f0ea', 0.85), cam.sh([x, 1.5, 3], [x, 1.5, -6], COLD.deep, 0.75));
    wall(0, 1.02, 9, END, '#24434e', cam.sh([x, 0.5, END + 1], [x, 0.5, -6], '#a9cfd0', 0.8), cam.sh([x, 0.5, 3], [x, 0.5, -5], COLD.deep, 0.8));
    wall(0.98, 1.06, 9, END, '#7fa0a6', cam.sh([x, 1, END], [x, 1, -4], '#ffffff', 0.8));
    for (let z = 3.6; z > END + 2; z -= 3.4) {
      wall(0, 2.3, z, z - 1.25, '#1d3944', cam.sh([x, 1, z - 1.25], [x, 1, z + 0.2], '#86adb2', 0.7));
      wall(0, 2.3, z - 1.25, z - 1.33, '#cfe3e0');
      wall(2.3, 2.38, z, z - 1.33, '#8fb0b4');
    }
  }
  if (cam.eye[1] < HIGH) {
    cam.face(ctx, [[-HALF, HIGH, 9], [HALF, HIGH, 9], [HALF, HIGH, far], [-HALF, HIGH, far]], '#27424d', cam.sh([0, HIGH, END], [0, HIGH, -5], '#c9dfdd', 0.75), cam.sh([0, HIGH, 1], [0, HIGH, -6], COLD.deep, 0.8));
    for (let z = -2; z > END; z -= 3.1) cam.face(ctx, [[-0.5, HIGH - 0.01, z], [0.5, HIGH - 0.01, z], [0.5, HIGH - 0.01, z - 1.1], [-0.5, HIGH - 0.01, z - 1.1]], '#4b6a74', cam.sh([0, HIGH, z - 1.1], [0, HIGH, z], '#cfe3e0', 0.6));
  }
  cam.face(ctx, [[-HALF, HIGH, END], [HALF, HIGH, END], [HALF, 0, END], [-HALF, 0, END]], '#6f9298', cam.sh([0, 1.6, END], [HALF, 0, END], '#e6f2ec', 0.8));
  cam.face(ctx, WINDOW, COLD.win, cam.sh([0, 2.9, END], [0, 0.6, END], '#ffffff', 0.9));
  for (const [x0, x1, y0, y1] of [[-0.05, 0.05, 0.4, 2.9], [-1.25, 1.25, 1.86, 1.95]]) cam.face(ctx, [[x0, y1, END], [x1, y1, END], [x1, y0, END], [x0, y0, END]], '#7d9ea2');
  const [x, y, k] = cam.put([0, 1.65, END]);
  halo(ctx, x, y, 3.4 * k * (1 + 0.02 * osc(t, 1)), '#f3fbf0', 0.75);
}
const WINDOW = [[-1.25, 2.9, END], [1.25, 2.9, END], [1.25, 0.4, END], [-1.25, 0.4, END]];

/** The two tracks. Close to us they are the numeral, from its top on they run to her wheels */
function tracks(ctx, cam, t, s, z) {
  const on = lin(s.w('Kyra') - 0.7, s.w('Kyra') + 0.1, t);
  for (const side of [-1, 1]) {
    const x = side * TRACKS;
    const strip = (half, z0, z1, colour, ...steps) => cam.face(ctx, [[x - half, 0, z0], [x + half, 0, z0], [x + half, 0, z1], [x - half, 0, z1]], colour, ...steps);
    if (on > 0) {
      ctx.save();
      ctx.globalAlpha *= on;
      strip(0.032, TOP + 0.05, z, '#b6dcdf', cam.sh([x, 0, z], [x, 0, TOP], '#ffffff', 0.9));
      ctx.restore();
    }
    cam.face(ctx, [[x - 0.062, 0, FOOT], [x - 0.062, 0, TOP + 0.3], [x - 0.2, 0, TOP + 0.42], [x - 0.225, 0, TOP + 0.27], [x - 0.02, 0, TOP], [x + 0.062, 0, TOP], [x + 0.062, 0, FOOT]], '#a9d6dc', cam.sh([x - 0.1, 0, TOP], [x + 0.05, 0, FOOT], '#fbfffa', 1));
    cam.face(ctx, [[x + 0.03, 0, FOOT], [x + 0.03, 0, TOP + 0.02], [x + 0.055, 0, TOP + 0.02], [x + 0.055, 0, FOOT]], '#6fa3ad');
  }
}
/** Her name on the floor like the writing on a road: one word on each side of the tracks */
const roadWord = (text) => art(`2c floor ${text}`, 900, 360, (c) => {
  c.save();
  c.scale(1, 1.75);
  type(c, text, 450, 188, { size: text.length > 4 ? 244 : 262, align: 'center', color: '#f1f7ee' });
  c.restore();
});
function name(ctx, cam, t, s) {
  for (const [text, x, when] of [['KYRA', -2.14, s.w('Kyra')], ['BENTON', 0.6, s.w('Benton')]]) {
    const u = q4(lin(when - 0.2, when + 0.25, t));
    if (u <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= u;
    laid(ctx, cam, roadWord(text), [x, 0.001, -2.75 + 0.35 * (1 - u)], [1.5, 0, 0], [0, 0, 1.3], { nu: 6, nv: 6 });
    ctx.restore();
  }
}
/** Her back while she pushes: both hands go forwards over the rims and come back */
const pushing = (roll) => {
  const swing = Math.sin((roll / 430) * 2 * Math.PI);
  return [-1, 1].map((side) => [side * (214 + 6 * swing), -372 + 34 * swing]);
};

/** alone = only she, for the way into the field */
export const corridorOf = graded(withHer, { x: 960, y: 420, r: 1150, near: '#eeeae6', far: '#6a7290', unless: (t, s, { alone = false } = {}) => alone });
function withHer(ctx, t, s, { alone = false } = {}) {
  const cam = eyeAt(t, s);
  const z = hers(t, s);
  const roll = ((-z * 1000) / TALL) % 100000;
  if (!alone) {
    corridor(ctx, cam, t);
    tracks(ctx, cam, t, s, z);
    name(ctx, cam, t, s);
  }
  const things = DOCTORS.map((one, i) => ({ z: one.z, draw: () => {
    const asked = s.w('no doctor') - 0.05 + 0.2 * i;
    const u = at(t, asked, 0.42, s2);
    const x = one.side * 1.52;
    // they read in her file. When she comes by, each looks up and after her, and when they are asked they look at us
    const past = s2(lin(1.5, 0.1, z - one.z));
    const passing = past * (1 - 0.55 * u);
    const pose = { hair: one.who.hair, u, t: 1.7 * i, nod: mix(-0.85, -0.12, passing) };
    const [, , , depth] = cam.put([x, 1, one.z]);
    if (depth < 0.5) return;
    const still = (u === 0 || u === 1) && (past === 0 || past === 1); // while they only stand there, a still picture is enough
    const place = (c, name, figure) => {
      if (still) c.drawImage(art(`2c doctor ${i} ${name} ${u} ${past}`, 920, 1160, (p) => { p.translate(460, 1100); figure(p); }, 0.9), -460, -1100, 920, 1160);
      else figure(c);
    };
    shadowOn(ctx, cam, [x, 0, one.z], one.tall, [x * 0.1, 0.62], (c) => place(c, 'shade', (q) => shrug(q, 0, 0, 1000, { ...pose, look: flatLook('#0a1c26'), file: '#0a1c26' })), 0.72);
    cam.on(ctx, [x, 0, one.z], (c) => scaled(c, 0, 0, one.tall / 1000, (q) => place(q, 'body', (p) => shrug(p, 0, 0, 1000, {
      ...pose, look: one.who.look, turn: -one.side * mix(0.3, 0.95, passing), l: one.side > 0 ? 1 : 0.35, r: one.side > 0 ? 0.35 : 1, shade: 0.85,
    }))));
  } }));
  const kyra = { z, draw: () => {
    shadowOn(ctx, cam, [0, 0, z], TALL, [0, 1.15], (c) => kyraF(c, 0, 0, 1000, { back: 1, flat: '#0a1c26', drive: 1, hands: pushing(roll) }), 0.8);
    const [x, y, k, depth] = cam.put([0, 0, z]);
    if (depth > 0.5) kyraF(ctx, x, y, TALL * k, { t, back: 1, drive: 1, hands: pushing(roll), nod: 0.12, l: 0.9, r: 0.9, shade: 0.75, rim: '#eefaf0' });
  } };
  for (const thing of alone ? [kyra] : [...things, kyra].sort((a, b) => a.z - b.z)) thing.draw();
  if (!alone) gloom(ctx, ...cam.put([0, 1.2, END]).slice(0, 2), { near: 420, far: 1500, a: 0.55, tone: '#23454f' });
}
/** The window at the end of the corridor on the screen, for the way into the field */
export const windowAt = (t, s) => { const cam = eyeAt(t, s); return WINDOW.map((point) => cam.put(point).slice(0, 2)); };

/** 2.63 → 2.64: we fall into the empty label. It turns, its two ruled lines become the tracks, and dark floor spreads from them over the paper */
export const labelToFloor = way(0.62, 1.12, (ctx, u, { before, after, t, s, next }) => {
  const [lx, ly] = eyeOf(t, s)([LABEL[0] + LABEL[2] / 2, LABEL[1] + (LABEL[3] * (RULED[0] + RULED[1])) / 2 + 24]);
  const dive = q4(lin(0, 0.66, u));
  const cam = eyeAt(t, next);
  const gap = cam.put([TRACKS, 0, 0.8])[0] - cam.put([-TRACKS, 0, 0.8])[0];
  const k = Math.exp(mix(0, Math.log(6.4), dive));
  const turn = (Math.PI / 2) * dive;
  ctx.save();
  ctx.translate(mix(lx, 960, dive), mix(ly, 540, dive));
  ctx.rotate(turn);
  ctx.scale(k, k);
  ctx.translate(-lx, -ly);
  before(ctx);
  ctx.restore();
  const flood = s2(lin(0.5, 0.96, u));
  const between = LABEL[3] * (RULED[1] - RULED[0]);
  const apart = mix(between * k, gap, s2(lin(0.3, 0.54, u))) / 2;
  if (flood > 0) {
    const reach = mix(10, 1000, flood ** 1.6);
    const floor = sheet(0, after);
    inside(ctx, (q) => { for (const side of [-1, 1]) q.rect(960 + side * apart - reach, -20, 2 * reach, H + 40); }, (c) => c.drawImage(floor, 0, 0));
  }
  const glow = s2(lin(0.26, 0.46, u)) * (1 - s2(lin(0.6, 0.82, u)));
  if (glow > 0) {
    const half = mix(40, 12, s2(lin(0.4, 0.75, u)));
    ctx.save();
    ctx.globalAlpha *= glow;
    for (const side of [-1, 1]) {
      const x = 960 + side * apart;
      form(ctx, [[x - half, -20], [x + half, -20], [x + half, H + 20], [x - half, H + 20]], mixHex('#fff6d8', '#e8fbf6', u));
      halo(ctx, x, 540, 330, '#fff3c8', 0.4, { flat: 2.4 });
    }
    ctx.restore();
  }
});
