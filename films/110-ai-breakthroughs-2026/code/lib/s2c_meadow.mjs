// A.02: the meadow in front of the house. The golden balloon stands on its rope and wants to go up, FOR EVERYBODY. You hold it with both hands.
// They come from the house, one after the other, Kyra already sits in the basket. The last one walks with a stick, and only when she is in may it pull.
import {
  art, blob, circlePts, form, H, halo, lin, limb, mix, mixHex, osc, personS, plate, prng, q4, rgba, s2, sh, soft, STRIDE, W,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { B, balloon, crew, tether } from './balloon.mjs';
import { crowd, WHO } from './look.mjs';
import { houseAlone } from './s2c_garden.mjs';
import { arm, blade, box, dusk, graded, sheet, way } from './s2c_parts.mjs';

const HORIZON = 716;
/** The balloon: middle of the underside of the basket, px per metre */
const AT = { x: 700, y: 742, k: 55 };
const tug = (t) => 13 * Math.sin(t * 1.25) + 7 * Math.sin(t * 2.3 + 1);

const sky = () => art('2c meadow sky', W + 80, HORIZON + 60, (c) => c.drawImage(plate(W + 80, HORIZON + 60, (x, y) => 0.12 + 0.62 * (y / HORIZON) ** 1.5 + 0.5 * Math.exp(-((Math.hypot(x - 800, (y - 330) * 1.05) / 520) ** 2)), [[0, '#5d6fae'], [0.35, '#a596bd'], [0.65, '#f0b48c'], [1, '#ffe7ad']], { grain: 0.22, seed: 802 }), 0, 0));
/** The house with the hundred windows, far away now, and hills round it */
const far = () => art('2c meadow far', W + 80, 420, (c) => { // 0 = 300 px above the horizon
  c.translate(40, 300);
  form(c, (q) => blob(q, [[-40, -60, 1], [240, -110], [620, -50], [1100, -96], [1560, -40], [1960, -90, 1], [1960, 60, 1], [-40, 60, 1]]), '#b98f8f', sh(800, -120, 760, 20, '#ffd9a0', 0.75));
  form(c, box(1230, -168, 520, 176), '#8a86a8', sh(1200, -170, 1420, -60, '#ffd6a0', 0.75), sh(1780, 20, 1560, -80, '#5b5f8c', 0.6));
  form(c, box(1222, -178, 536, 14), '#ffdca0');
  for (let row = 0; row < 5; row++) for (let i = 0; i < 17; i++) form(c, box(1244 + i * 29.6, -154 + row * 31, 15, 18), (i * 5 + row * 3) % 7 ? '#4a5078' : '#ffe2a2');
  form(c, (q) => blob(q, [[-40, -10, 1], [300, -34], [760, -8], [1260, -26], [1960, -6, 1], [1960, 60, 1], [-40, 60, 1]]), '#7f8c5c', sh(760, -40, 760, 30, '#ffe39a', 0.7));
  for (const [x, r] of [[60, 34], [118, 46], [1120, 30], [1176, 40], [1810, 44], [1880, 32]]) form(c, circlePts(x, -30 - r * 0.6, r, 24), '#5f7452', sh(x < 700 ? x + r : x - r, -80, x, -20, '#ffdf98', 0.8));
});
const meadow = () => art('2c meadow ground', W + 80, H - HORIZON + 60, (c) => {
  c.drawImage(plate(W + 80, H - HORIZON + 60, (x, y) => 0.95 - 0.8 * (y / 420) ** 0.8 - 0.25 * Math.abs(x - 800) / 1200, [[0, '#263a34'], [0.4, '#56703f'], [0.75, '#b1a853'], [1, '#f6d67a']], { grain: 0.35, seed: 803 }), 0, 0);
  const random = prng(804);
  for (let i = 0; i < 380; i++) {
    const v = random() ** 1.6;
    const [x, y] = [random() * (W + 80), 16 + v * 380];
    blade(c, x, y, 7 + 46 * v, 16 * (random() - 0.5) * (0.4 + v), 1 + 2.4 * v, mixHex('#3d5638', '#e8cf74', random() * (1 - 0.6 * v)));
  }
});
const near = () => soft('2c meadow near', W + 200, 420, (c) => {
  const random = prng(805);
  for (let i = 0; i < 70; i++) blade(c, random() * (W + 200), 420, 120 + 230 * random() ** 1.7, 130 * (random() - 0.5), 8 + 7 * random(), i % 2 ? '#15231f' : '#22342a');
  for (const [x, y] of [[300, 150], [980, 210], [1240, 130]]) form(c, circlePts(x, y, 20, 16), '#a5793a', sh(x, y - 26, x, y + 10, '#ffe39a', 0.8));
}, 5);

/** They come over the meadow to the ladder: when each arrives there, how fast, who. The last one is the slowest, and nobody stands before her any more when she gets there */
const FOLK = Array.from({ length: 10 }, (_, i) => ({ who: crowd(i * 3 + 1), at: 0.5 + 0.44 * i, speed: 1.15 + 0.14 * ((i * 5) % 4), lane: 0.35 * (((i * 7) % 5) - 2), tall: 1.62 + 0.05 * ((i * 3) % 5) }));
const LADDER = [AT.x + B.ladder * AT.k, 822]; // foot of the ladder on the screen
const UP = 0.95; // seconds on the ladder, times speed
const DOOR = [1500, HORIZON + 4]; // where they come out of the house
/** A place on the way from the ladder (u 0) to the house (u 1), and how large people are there */
const pathAt = (u, lane) => {
  const v = u ** 0.62;
  const [x, y] = [mix(LADDER[0] - 36, DOOR[0], v ** 1.5) - 420 * Math.sin(Math.PI * v) * 0.72, mix(LADDER[1] + 6, DOOR[1], v ** 0.8)];
  const k = (y - HORIZON) / 1.35;
  return [x + lane * k * 1.4, y + lane * k * 0.35, Math.max(9, k * mix(1, 1.1, u))];
};
/** behind = those who are already over the rim of the basket: they are painted before it */
function walkers(ctx, t, s, behind) {
  const start = s.a - 0.6;
  const last = s.w('everybody') - 1.15; // then she is at the ladder, and on the word she is in
  const all = FOLK.map((one, i) => ({ ...one, left: (start + 0.8 + one.at - t) * one.speed, i }));
  all.push({ who: WHO.withStick, left: (last - t) * (t < last ? 0.62 : 0.8), tall: 1.62, lane: 0.1, i: 20, stick: true });
  all.sort((a, b) => b.left - a.left);
  for (const { who, left, tall, lane, i, stick } of all) {
    if (left <= -UP) continue; // up and in the basket
    const u = lin(0, stick ? 4.6 : 9, left);
    const climbing = lin(0, -UP, left);
    if (u >= 1 || (climbing > 0.72) !== behind) continue;
    const beside = lane * lin(0, 0.12, u);
    const [x, y, k] = pathAt(Math.min(1, u), beside);
    const h = tall * mix(k, AT.k, climbing);
    const walked = left * 1.5;
    const flip = climbing > 0 || pathAt(Math.min(1, u + 0.02), beside)[0] < x; // on the ladder everybody looks at the basket
    const shade = [x - (AT.x - x) * 0.34, y];
    form(ctx, [[x - 0.13 * h, y], [x + 0.13 * h, y], [shade[0] + 0.24 * h, y + 0.34 * h], [shade[0] - 0.1 * h, y + 0.34 * h]], rgba('#22321f', 0.42 * (1 - climbing)));
    ctx.save();
    const cane = stick ? (c) => {
      const swing = climbing > 0 ? 0 : Math.sin((walked / (STRIDE * tall)) * Math.PI);
      const [px, py] = [96 + 26 * swing, -430 - 200 * lin(0, 0.15, climbing)]; // on the ladder it hangs over her arm
      form(c, limb([[px, py], [px + 14 + 24 * swing, py + 210], [px + 20 + 46 * swing, py + 422]], [9, 8, 7]), '#6b3f2c');
      if (climbing === 0) arm(c, who.look, [-10, -762], [px, py], { bend: 1, rim: 1, lit: 0.8, shade: 0.7 });
    } : null;
    const over = s2(lin(0.62, 1, climbing)); // over the rim and down behind it
    const top = AT.y - 26 - 0.5 * tug(t);
    const place = [mix(x, LADDER[0] - 8, lin(0, 0.15, climbing)) + 46 * over, mix(y, top - 0.62 * AT.k, lin(0, 0.7, climbing)) + 0.62 * AT.k * over];
    personS(ctx, place[0], place[1], h, { ...who, t: t + i, ph: climbing > 0 ? climbing * 2.4 : -walked / (STRIDE * tall), amp: climbing > 0 ? 0.6 : u > 0.002 ? 1 : 0, flip: !flip, arms: climbing > 0 ? 'pull' : stick ? 'none' : 'down', l: 1, r: 0.3, shade: 0.6, nod: 0.2 });
    if (cane) {
      ctx.translate(place[0], place[1]);
      ctx.scale((flip ? 1 : -1) * (h / 1000), h / 1000);
      cane(ctx);
    }
    ctx.restore();
  }
}

/** Your two hands on the rope and your shoulder, close to us: you lean back against the pull */
function holder(ctx, t, grip, pull) {
  const look = WHO.you.look;
  const [x, y, h] = [1470, 1330, 1080];
  const back = 0.15 + 0.05 * pull; // the whole body leans into it
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(back);
  ctx.translate(-x, -y);
  personS(ctx, x, y, h, { ...WHO.you, t, flip: true, arms: 'none', lean: 0.5 + 0.1 * pull, nod: 0.62, l: 1, r: 0.1, shade: 0.75, ph: 0.12, amp: 0.55 });
  ctx.restore();
  const k = h / 1000;
  const [ox, oy] = [36 * k, -748 * k];
  const [sx, sy] = [x + ox * Math.cos(back) - oy * Math.sin(back), y + ox * Math.sin(back) + oy * Math.cos(back)];
  const [a, b] = grip;
  const elbowOf = (from, to) => [mix(from[0], to[0], 0.36), Math.max(from[1], to[1]) + 66];
  const sleeve = (from, to, wide, dark) => {
    const elbow = elbowOf(from, to);
    form(ctx, limb([from, elbow, to], [wide, wide * 0.94, wide * 0.66]), dark ? look.coat[2] : look.coat[0], sh(to[0], elbow[1] + 80, mix(from[0], to[0], 0.4), elbow[1] - 40, look.coat[2], 0.75), sh(to[0], Math.min(from[1], to[1]) - 60, mix(from[0], to[0], 0.4), elbow[1] - 10, look.coat[1], dark ? 0.35 : 0.8));
  };
  const grab = { look, t, pose: POSE.fist, l: 1, r: 0.1, top: 0.5, shade: 0.75, sleeve: 30, roll: -68 };
  const far = [sx - 40, sy + 16];
  sleeve(far, [a[0] + 104, a[1] + 34], 50, true);
  hand(ctx, a[0], a[1] + 6, 236, { ...grab, side: 'right', yaw: 24, elbow: elbowOf(far, a) });
  sleeve([sx + 6, sy + 14], [b[0] + 112, b[1] + 38], 58, false);
  hand(ctx, b[0], b[1] + 6, 252, { ...grab, side: 'left', yaw: 188, elbow: elbowOf([sx, sy], b) });
}

/** We step back slowly, so that the whole balloon comes into the picture. How much larger everything still is */
const backAt = (t, s) => 1.22 - 0.22 * lin(s.a - 0.6, s.b + 0.1, t);
/** From the middle of the row on we go to the ladder, 0..1: there one after the other climbs in, and the last one comes with her stick. When everybody is in and the balloon pulls, we begin to go back again */
const closeTo = (t, s) => s2(lin(s.a + 1.3, s.w('everybody') - 0.7, t)) * (1 - s2(lin(s.w('everybody') + 0.2, s.b + 0.3, t)));
const CLOSE = [1.52, 560, 742]; // how much larger everything is there, and the point that stays where it is
const HOUR = { x: 1180, y: 380, r: 1250, near: '#ece0d2', far: '#5e4678' };
/**
 * away = [x, y of the foot, px per metre, share 0..1 of the way there]: the balloon is on its way into the phone (A.02 → A.03)
 * steps = { back, front, old }: we are still walking backwards (A.01 → A.02). back, front = [zoom, x, y it goes round] of the land and of what stands close to us, old() = paints the house as we leave it, over the land
 */
export const meadowOf = graded(forEverybody, { ...HOUR, unless: (t, s, away, steps) => steps });
function forEverybody(ctx, t, s, away = null, steps = null) {
  const drift = lin(s.a - 0.6, s.b + 0.4, t);
  const lift = tug(t);
  const last = s.w('everybody') + 0.05;
  const strain = q4(lin(last - 0.1, last + 0.7, t));
  const round = (z, x, y) => { ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y); };
  const share = away ? away[3] : 0;
  const close = closeTo(t, s) * (1 - share); // on the way into the phone we are far away again
  const goClose = (much = 1) => round(CLOSE[0] ** (close * much), CLOSE[1], CLOSE[2]);
  ctx.save();
  if (steps) round(...steps.back);
  goClose();
  round(backAt(t, s), 960, HORIZON);
  ctx.drawImage(sky(), -40 - 8 * drift, -10);
  const k = share ? Math.exp(mix(Math.log(AT.k), Math.log(away[2]), share)) : AT.k;
  const x = mix(AT.x, away ? away[0] : AT.x, share);
  const base = mix(AT.y - 26 - 0.5 * lift - 22 * strain, away ? away[1] : 0, share);
  const sway = 0.016 * Math.sin(t * 0.9) - 0.012;
  halo(ctx, x, base - 7.6 * k, 900, '#fff0b4', 0.85);
  ctx.drawImage(far(), -40, HORIZON - 300);
  ctx.drawImage(meadow(), -40, HORIZON - 4);
  ctx.restore();
  steps?.old();
  ctx.save();
  if (steps) round(...steps.front);
  ctx.save();
  goClose();
  round(backAt(t, s), 960, HORIZON);
  // the long shadow of basket and balloon falls towards us
  form(ctx, (q) => q.ellipse(x, 868, 420, 90, 0, 0, 7), null, (c) => halo(c, x, 868, 330, '#1c2c22', 0.85, { op: 'source-over', flat: 0.2 }));
  const seats = [[1.5, WHO.kyra], [-1.55, crowd(4)], [-0.9, crowd(1)], [0.86, crowd(7)], [0.2, crowd(10)], [-0.3, crowd(13)], [1.2, crowd(16)], [-1.25, crowd(19)]];
  const over = FOLK.map((one) => s.a + 0.2 + one.at + UP / one.speed).sort((a, b) => a - b); // when each of them is over the rim. A little later somebody stands up behind it
  const inside = seats.map(([px, who], i) => [px, who, i ? s2(lin(0, 0.4, t - over[Math.ceil(i / 0.7) - 1])) : 1]).filter(([, , up]) => up > 0);
  walkers(ctx, t, s, true);
  balloon(ctx, x, base, k, {
    t, sway, l: 0.35, r: 0.9, sun: '#fff4c4', flame: 0.35 + 0.2 * Math.sin(t * 3.1) ** 2 + 0.4 * strain, glow: 0.42, ladder: 3,
    people: (c) => crew(c, t, inside.map(([px, who, up], i) => [px, who, { tall: mix(0.95, i ? 1.7 : 1.62, up), turn: i ? -0.4 + 0.2 * (i % 4) : 0.6 }]), { l: 0.6, r: 0.8 }),
  });
  walkers(ctx, t, s, false);
  const grip = [[1262 - 5 * strain + lift * 0.4, 812 - lift * 0.5 - 8 * strain], [1412 - 3 * strain + lift * 0.3, 858 - lift * 0.35 - 5 * strain]];
  tether(ctx, x, base, k, grip[0], { t, sway, sag: 10 * (1 - strain), width: 0.13 });
  // from hand to hand and down past you into the grass
  form(ctx, limb([grip[0], [mix(grip[0][0], grip[1][0], 0.5), mix(grip[0][1], grip[1][1], 0.5)], grip[1]], [4, 4, 4]), '#c79c5c', sh(grip[0][0], grip[0][1] - 10, grip[0][0] + 10, grip[0][1] + 14, '#fff0b8', 0.7));
  form(ctx, limb([grip[1], [1500, 930], [1490, 1130]], [4, 5, 5]), '#a87b45');
  holder(ctx, t, grip, strain * 1.4 + 0.2 * Math.sin(t * 1.25));
  ctx.restore();
  goClose(1.5); // it is nearer to us, so it goes by faster
  ctx.drawImage(near(), -100 - 26 * drift + 3 * osc(t, 1), 760, W + 200, 420);
  ctx.restore();
}

/** The same meadow for A.03, when we look at something close to us: out of focus, without anybody. u 0..1 = how far the picture has drifted */
export function meadowBehind(ctx, u) {
  ctx.drawImage(sky(), -40 - 14 * u, -10);
  ctx.drawImage(soft('2c meadow soft', W + 80, 800, (c) => {
    c.drawImage(far(), 0, 0);
    c.drawImage(meadow(), 0, 296);
  }, 14, 2), -40 - 26 * u, HORIZON - 300, W + 80, 800);
}
/** The house with the hundred windows fills the picture in A.01 and stands small behind the meadow in A.02: left edge, upper edge and width of the whole old picture in the new one */
const [HOUSE_X, HOUSE_Y, HOUSE_W] = [1289, 431, 640];
/** A.01 → A.02: we go on walking backwards. The house stays where it is and becomes small, the meadow opens round it, and past us come the balloon, the rope and you */
export const farFromTheHouse = way(0.55, 1.2, (ctx, u, { before, t, s, next }) => {
  const e = q4(u);
  const full = W / HOUSE_W;
  const zoom = full ** (1 - e);
  const [x, y] = [HOUSE_X * (full / (full - 1)), HOUSE_Y * (full / (full - 1))]; // the point round which the one becomes the other
  const oldSky = 1 - s2(lin(0.02, 0.2, u)); // the old sky is gone before the left end of the house comes into the picture: from then on there is one sky only
  const old = oldSky > 0 ? sheet(0, before) : null;
  const house = houseAlone(t, s);
  const cut = sheet(3, (c) => {
    c.drawImage(house, 0, 0);
    c.globalCompositeOperation = 'destination-out';
    const fade = (gradient, deep, full, ...area) => {
      gradient.addColorStop(0, 'rgba(0,0,0,0)');
      gradient.addColorStop(full, `rgba(0,0,0,${deep})`);
      c.fillStyle = gradient;
      c.fillRect(...area);
    };
    const path = mix(1040, 880, lin(0.3, 0.75, e)); // the path goes over into the meadow
    fade(c.createLinearGradient(0, path, 0, H), lin(0.02, 0.3, e), 1, 0, path, W, H - path);
    fade(c.createRadialGradient(0, H, 190, 0, H, 0), lin(0.14, 0.26, u), 0.6, 0, H - 190, 190, 190); // garden wall and path end softly in the grass, only the house has a corner
  });
  meadowOf(ctx, t, next, null, {
    back: [zoom, x, y], front: [16 ** (1 - e), 960, 540],
    old: () => {
      const k = zoom / full;
      ctx.save();
      const place = [x + (HOUSE_X - x) * zoom, y + (HOUSE_Y - y) * zoom, W * k, H * k];
      ctx.save();
      ctx.globalAlpha *= oldSky;
      if (old) ctx.drawImage(old, ...place);
      ctx.restore();
      ctx.globalAlpha *= 1 - s2(lin(0.86, 0.995, e));
      ctx.drawImage(cut, ...place);
      ctx.restore();
    },
  });
  dusk(ctx, { ...HOUR, near: mixHex('#ffffff', HOUR.near, e), far: mixHex('#ffffff', HOUR.far, e) });
});
