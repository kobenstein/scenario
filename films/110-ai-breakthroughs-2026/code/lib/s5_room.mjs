// S.11 and S.12: the room of the beginning, this time out of your own eyes. The doctor turns the screen towards you. On the page where her face would be NORMAL gathers, then its letters let go of each other and fall.
import {
  art, clamp, flatLook, form, H, halo, lin, mix, osc, rgba, s2, scaled, soft, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { doctor, FROM, fromCouch, onPage, page, PAGE_RATIO } from './clinic.mjs';
import { WHO } from './look.mjs';
import { scan } from './scan.mjs';
import { arm, gloom, heard, still, way } from './s5_parts.mjs';
import { MOUTH, yoursScene } from './s5_yours.mjs';

const HER = { x: 2.02, z: 2.34, tall: 1.68, wide: 0.225 };
const PRESS = [[-0.46, 0.27], [0.46, 0.27]]; // where your hands lie, metres
const SIZE = 262; // of the word on her page, in thousandths of its width
const LETTERS = [...'NORMAL'];

const times = (s) => {
  const w = heard(s);
  const normal = w('normal', 'S.12');
  return {
    a: s.r('S.11'), crinkle: w('crinkly', 'S.11'), turns: w('turns', 'S.11') - 0.08, you: w('toward you', 'S.11') + 0.3, close: s.r('S.12') - 0.35,
    write: s.r('S.12') + 0.1, settled: normal + 0.12, loose: normal + 0.5, e: s.r('S.13'),
  };
};
/** Feet, height and page of the doctor on the screen */
const herPlace = () => {
  const [x, y] = FROM.pt(HER.x, 0, HER.z);
  const h = HER.tall * FROM.k(HER.z);
  const w = h * HER.wide;
  return { x, y, h, w, page: [x + h * 0.004, y - h * 0.955 + (w * PAGE_RATIO) / 2] };
};
const picture = (q) => scan(q, 0, 0, 820, { yours: true, lit: 1.05 });

/** One of your hands on the paper, side −1 | 1. grip 0..1 = the fingers close on it a little */
const handOptions = (x, side, grip, light) => ({
  look: WHO.you.look, pose: mixPose(POSE.spread, POSE.hover, 0.25 + 0.5 * grip), side: side < 0 ? 'left' : 'right', yaw: 180, pitch: -34, roll: -side * 14, elbow: [x + side * 190, 1500],
  l: side < 0 ? 0.35 : mix(0.4, 1, light), r: side < 0 ? mix(0.4, 1, light) : 0.35, shade: mix(0.95, 0.6, light),
});
const handShadow = (side) => art(`5 room hand shadow ${side}`, 900, 760, (c) => hand(c, 450, 340, 372, { ...handOptions(450, side, 0.1, 0), elbow: [450 + side * 190, 930], look: flatLook('#7d7699') }));
function hands(ctx, t, grip, light) {
  for (const side of [-1, 1]) {
    const [x, y] = [960 + side * 392, 914 + 3 * osc(t, 3.3, side)];
    ctx.save();
    ctx.globalAlpha *= 0.75;
    ctx.drawImage(handShadow(side), x - 450 + side * mix(12, 44, light), y - 340 + 20); // the screen throws their shadow outwards
    ctx.restore();
    hand(ctx, x, y, 372, handOptions(x, side, grip, light));
  }
}

/** The letters of NORMAL after they have let go: each tips over and drops off the page */
function looseLetters(ctx, x, y, w, t, m) {
  onPage(ctx, x, y, w, t, (c) => {
    const wide = widthOf(c, 'NORMAL', { size: SIZE });
    let from = -wide / 2;
    LETTERS.forEach((letter, i) => {
      const own = widthOf(c, letter, { size: SIZE });
      const age = Math.max(0, t - m.loose - [0.1, 0.24, 0, 0.3, 0.17, 0.05][i]);
      c.save();
      c.translate(from + own / 2 + 60 * age * Math.sin(i * 2.2), -SIZE * 0.35 + 3600 * age * age + SIZE * 0.7 * 0.5);
      c.rotate([0.9, -1.3, 1.1, -0.8, 1.5, -1.2][i] * age * 2.2 + 0.05 * Math.sin(t * 30 + i) * lin(m.loose - 0.2, m.loose, t) * (age > 0 ? 0 : 1));
      type(c, letter, 0, SIZE * 0.35, { size: SIZE, align: 'center', color: '#26253a' });
      c.restore();
      from += own;
    });
  });
}

/** As long as the screen is turned away it is the only lamp in the room: it shines on her, on the wall and on the desk, and jumps a little with every slice she looks at. Coordinates of FROM */
function readingLight(c, t, m, off) {
  if (off <= 0) return;
  const [mx, my] = FROM.pt(1.5, 1.5, 2.5);
  const beat = Math.max(0, t - m.a) / 0.42;
  const level = (n) => 0.74 + 0.26 * Math.abs(Math.sin(n * 2.4 + 0.6));
  const slice = mix(level(Math.floor(beat)), level(Math.floor(beat) + 1), s2(lin(0.8, 1, beat % 1)));
  gloom(c, mx + 210, my + 60, { a: 0.85 * off, near: 170, far: 980, tone: '#152a44' });
  halo(c, mx + 330, my - 30, 600, '#bfe4ff', 0.95 * off * slice, { grain: 0.3 }); // on the wall behind her
  halo(c, mx + 60, my + 175, 330, '#bfe4ff', 0.8 * off * slice, { flat: 0.16, grain: 0.25 }); // on the desk
  const tip = (up) => FROM.pt(1.5 - 0.39 * Math.cos(2.62), 1.5 + up * 0.25, 2.5 - 0.39 * Math.sin(2.62));
  form(c, [tip(1), [tip(1)[0] + 7, tip(1)[1] - 2], [tip(-1)[0] + 7, tip(-1)[1] + 2], tip(-1)], rgba('#e4f5ff', off * lin(0.9, 1, off))); // the edge of the glass
}
export function roomScene(ctx, t, s) {
  const m = times(s);
  const turns = lin(m.turns, m.you, t); // fromCouch eases it
  const swing = s2(turns);
  const near = s2(lin(m.close, m.settled - 0.35, t)); // the camera goes up to her page
  const { x, y, h, w, page: at } = herPlace();
  const k = Math.exp(mix(Math.log(1.28), Math.log(5.6), near)) * (1 + 0.07 * lin(m.a - 0.5, m.close, t) ** 1.2);
  const to = [mix(1400, 960, near), mix(300, 452, near)];
  const off = (1 - s2(lin(0, 0.6, swing))) * (1 - near);
  const rustle = 0.45 * s2(lin(m.crinkle - 0.1, m.crinkle + 0.06, t)) * (1 - s2(lin(m.crinkle + 0.75, m.crinkle + 1.15, t)));
  const zoomed = (draw) => {
    ctx.save();
    ctx.translate(...to);
    ctx.scale(k, k);
    ctx.translate(-at[0], -at[1]);
    draw(ctx);
    ctx.restore();
  };
  const blurred = s2(lin(0.04, 0.5, near));
  zoomed((c) => {
    if (blurred < 1) fromCouch(c, t, { swing: turns, on: 1, picture, rustle, press: PRESS });
    readingLight(c, t, m, off);
    c.globalAlpha *= blurred;
    if (blurred > 0) c.drawImage(soft('5 room far', W, H, (q) => fromCouch(q, 0, { swing: 1, on: 1, picture, press: PRESS }), 5, 2), 0, 0, W, H);
  });

  // she stands beside the desk and pulls the screen round by its edge
  const [fx, fy, high, paper] = [to[0] + (x - at[0]) * k, to[1] + (y - at[1]) * k, h * k, w * k];
  const pulls = s2(lin(m.turns - 0.7, m.turns - 0.05, t)) * (1 - s2(lin(m.you - 0.05, m.you + 0.45, t)));
  const lines = lin(m.write, m.write + 0.35, t);
  const settle = lin(m.write + 0.25, m.settled, t);
  const written = t < m.loose - 0.2;
  halo(ctx, fx, fy - 0.02 * high, 0.34 * high, '#081a20', 0.7, { flat: 0.25, op: 'source-over', grain: 0.2 });
  const edge = FROM.pt(mix(1.86, 0.98, swing), mix(1.4, 1.44, swing), mix(2.62, 1.38, swing));
  const [ex, ey] = [((edge[0] - x) / h) * 1000, ((edge[1] - y) / h) * 1000];
  const reach = Math.min(1, 330 / Math.hypot(ex + 98, ey + 768));
  const goal = [-98 + (ex + 98) * reach, -768 + (ey + 768) * reach];
  doctor(ctx, fx, fy, high, { t, arms: 'none', sheet: null, l: mix(0.75, 1, swing), r: 0.15 });
  scaled(ctx, fx, fy, high / 1000, (c) => {
    arm(c, WHO.doctor.look, [-98, -768], [mix(-122, goal[0], pulls), mix(-440, goal[1], pulls)], { bend: 1, rim: -1, lit: 0.8, turn: mix(1.5, -1.2, pulls) });
    arm(c, WHO.doctor.look, [98, -768], [124, -440], { bend: -1, rim: 1, lit: 0.2, turn: 1.6 });
  });
  halo(ctx, to[0] + 0.1 * paper, to[1] + 0.12 * paper, 0.95 * paper, '#51536e', 0.5, { op: 'source-over', grain: 0.4 }); // the page throws its shadow on her coat
  page(ctx, ...to, paper, { t, settle, word: 'NORMAL', size: SIZE, lines: written ? lines : 0, twitch: 0.8, light: [-0.85, -0.4] });
  if (!written) looseLetters(ctx, ...to, paper, t, m);
  if (near < 0.7) {
    zoomed((c) => {
      hands(c, t, rustle, swing);
      halo(c, 960, 960, 900, '#d7ecff', 0.34 * swing, { flat: 0.45, grain: 0.3 }); // its light lies on you now
    });
  }
  if (near > 0) {
    halo(ctx, 40, 420, 1100, '#d7ecff', 0.32 * near, { grain: 0.35 }); // the screen shines on her from the left
    gloom(ctx, 900, 440, { a: 0.92 * near, near: 330, far: 1150, tone: '#2c3862' });
  }
}

// ── S.10 ⇒ S.11: your breath spreads and is the crumpled paper under your hands ──
/** The outline of the little cloud: [x, y, radius] of each puff */
const PUFFS = [[0, 0, 1], [-0.85, -0.3, 0.62], [0.8, 0.28, 0.6], [-0.42, 0.62, 0.6], [0.5, -0.62, 0.56], [-1.28, 0.2, 0.42], [1.3, -0.05, 0.38], [0.3, 0.8, 0.42], [-0.35, -0.8, 0.44]];
export const breathToPaper = way(0.45, 1.2, (ctx, u, { after, t, s }) => {
  const grow = s2(lin(0.06, 0.8, u));
  yoursScene(ctx, t, s, { breath: 1 - s2(lin(0.42, 0.7, u)) });
  if (u < 0.16) return;
  const zoom = mix(2.7, 1, s2(lin(0.3, 1, u)));
  const page = still(1, (c) => {
    c.save();
    c.translate(mix(MOUTH[0] - 210, 960, s2(lin(0.3, 1, u))), mix(300, 890, s2(lin(0.3, 1, u))));
    c.scale(zoom, zoom);
    c.translate(-960, -890);
    after(c);
    c.restore();
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(still(2, (q) => {
      const puff = q.createRadialGradient(0, 0, 0, 0, 0, 1);
      for (let i = 0; i <= 8; i++) puff.addColorStop(i / 8, `rgba(0,0,0,${(1 - s2(lin(0.72, 1, i / 8))).toFixed(3)})`);
      q.fillStyle = puff;
      q.translate(mix(MOUTH[0] - 210, 960, grow), mix(300, 560, grow));
      q.scale(mix(105, 1650, grow ** 1.3), mix(95, 1500, grow ** 1.3));
      for (const [x, y, r] of PUFFS) {
        q.save();
        q.translate(x, y);
        q.scale(r, r);
        q.fillRect(-1, -1, 2, 2);
        q.restore();
      }
    }), 0, 0);
  });
  ctx.save();
  ctx.globalAlpha *= clamp(s2(lin(0.16, 0.32, u)));
  ctx.drawImage(page, 0, 0);
  ctx.restore();
});
