// KJ, one and a half years old, always from behind: a big head with fine hair, a round back, short legs, tiny shoes. He waddles from one foot to the other, and he has real little hands.
// His measures: 1000 = his height, his feet at 0, y down. From behind his left hand is on the left of the screen.
import { blob, clamp, dress, form, limb, mix, mixHex, orb, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { longArm } from './s5_arm.mjs';

const TURN = 2 * Math.PI;
/** Cream like the blanket he lay in as a baby */
export const KJ = { ...dress(['#eadcc6', '#fffaf0', '#8f7fae'], ['#dda27c', '#ffe3bd', '#94604f'], { hair: '#a87446' }), legs: ['#6f8fdc', '#dcebff', '#3a4a9c'], shoe: '#f4f0ff' };
const HAIR = [KJ.hair, '#ffe2a6', '#5a3450'];

/** One of his shoes from behind: a soft blue shoe with a white rubber sole. lift 0..1 = the heel is up, then one sees the sole */
function littleShoe(c, x, y, s, lift, l, r) {
  scaled(c, x, y, 1, (q) => {
    const up = 26 * lift;
    form(q, (z) => blob(z, [[-36, -74], [36, -74], [50, -30], [50, 0], [-50, 0], [-50, -30]], { k: 0.32 }), '#4a63c4', sh(-56, -30, -22, -26, '#cfe0ff', 0.9 * l), sh(56, -30, 24, -26, '#cfe0ff', 0.9 * r), sh(0, 8, 0, -40, '#232a78', 0.75));
    form(q, (z) => z.roundRect(-9, -78, 18, 44, 8), '#dfe8ff', sh(0, -30, 0, -60, '#8d9ce0', 0.7));
    form(q, (z) => blob(z, [[-52, -14 - up * 0.3], [52, -14 - up * 0.3], [54, 6], [40, 15], [-40, 15], [-54, 6]], { k: 0.3 }), KJ.shoe, sh(0, 20, 0, -8, '#8d83c0', 0.85), sh(-56, 0, -30, 0, '#ffffff', 0.8 * l), sh(56, 0, 30, 0, '#ffffff', 0.8 * r));
    if (lift > 0.05) form(q, (z) => z.ellipse(0, 14, 40, 25 * lift, 0, 0, TURN), '#b9b0de', sh(0, 34, 0, 0, '#6c63ac', 0.8), (z) => { for (const at of [-0.5, 0, 0.5]) form(z, limb([[-30, 14 + 22 * lift * at], [30, 14 + 22 * lift * at]], [2.4, 2.4], 6), '#7f76ba'); });
  }, 0.06 * s);
}
/** His head from behind, its middle at the origin. Fine hair, a whirl at the crown, two tufts that never lie down */
function littleHead(c, { l, r, top, t, ruffled = 0, ears = 1, dim = 0 }) {
  const [hair, lit, dark] = HAIR.map((tone) => mixHex(tone, '#3a2a68', dim));
  const skin = KJ.skin.map((tone) => mixHex(tone, '#3a2a68', dim));
  for (const s of [-1, 1]) if (ears) form(c, (q) => q.ellipse(s * 134, 26, 27, 38, s * 0.16, 0, TURN), skin[0], sh(s * 160, 20, s * 118, 28, skin[1], 0.95 * (s < 0 ? l : r)), sh(0, 70, 0, 20, skin[2], 0.7));
  /** A strand that stands up and bends over at its end */
  const tuft = (x, y, way, long, wide) => {
    const tip = [x + 1.05 * long * way, y - 0.74 * long];
    form(c, limb([[x, y + 20], [x + 0.1 * long * way, y - 0.42 * long], [x + 0.46 * long * way, y - 0.8 * long], tip], [wide, 0.82 * wide, 0.5 * wide, 1.5], 24), hair, sh(tip[0], y - 1.1 * long, x, y - 0.1 * long, lit, 0.95 * Math.max(l, r, top)));
  };
  const wind = 0.08 * Math.sin(2.1 * t);
  tuft(-10, -150, -0.62 + wind, 46 + 26 * ruffled, 10);
  tuft(46, -146, 1 + wind, 36 + 26 * ruffled, 12);
  tuft(16, -156, 0.72 + wind, 62 + 18 * ruffled, 17);
  const edge = [[-140, 20], [-134, -72], [-84, -146], [0, -166], [84, -146], [134, -72], [140, 20], [122, 92], [92, 132], [74, 118, 1], [56, 150], [34, 130, 1], [14, 158], [-8, 134, 1], [-32, 154], [-52, 126, 1], [-78, 140], [-96, 116], [-124, 88]];
  form(c, (q) => blob(q, edge), hair, sh(0, 176, 0, 40, dark, 0.95), sh(-156, -20, -76, 6, lit, l), sh(156, -20, 76, 6, lit, r), top > 0 && sh(0, -180, 0, -96, lit, 0.9 * top),
    (q) => { // the hair grows from the whirl at the crown and falls down to the neck
      for (const [i, [from, x0, x1, y1, tone]] of [[0.2, -26, -92, 70, dark], [0.5, -10, -58, 104, lit], [0.8, 2, -20, 118, dark], [1, 16, 16, 124, lit], [1.2, 28, 50, 112, dark], [1.5, 38, 82, 84, lit], [1.7, 46, 104, 40, dark], [-0.1, -34, -108, 26, lit]].entries()) {
        form(q, limb([[x0, -74 + 16 * from], [mix(x0, x1, 0.55) + 6 * (i % 2 ? 1 : -1), mix(-60, y1, 0.42)], [x1, y1]], [0.6, 3.6, 0.6], 16), rgba(tone, tone === dark ? 0.26 : 0.34));
      }
      form(q, limb([[-20, -66], [0, -92], [30, -90], [40, -66], [20, -52]], [0.6, 4, 4.4, 3, 0.6], 26), rgba(dark, 0.3));
    });
}

/**
 * kj(ctx, x, y, h, options): (x, y) = between his feet, h = his height in px.
 * ph, amp   his steps, a waddle: ph counts two steps, amp 0..1
 * left, right = where his hands are: { on, at: [x, y] = the middle of the palm in his units, elbow or bend, pose, turned: { yaw, pitch, roll }, holds }
 * worn(c)   draws a jersey on his back, over the upper arms and below his head
 * l, r, top light on his edges · shade how dark the side that looks to us is · dim 0..1 = as a whole nearer to the shadow · tilt = his head to the side (radians) · look 'all' | 'arms' | 'noarms'
 */
export function kj(ctx, x, y, h, { t = 0, ph = 0, amp = 0, left = null, right = null, worn = null, l = 1, r = 1, top = 0.4, shade = 0.6, dim = 0, tilt = 0, ruffled = 0, sun = [0.2, -0.95], part = 'all' } = {}) {
  const cycle = TURN * ph;
  const swing = amp * Math.sin(cycle);
  const [cream, lit, dark] = KJ.coat.map((tone) => mixHex(tone, '#3a2a68', dim));
  const look = { ...KJ, coat: [cream, lit, dark] };
  const bob = -14 * amp * Math.abs(Math.cos(cycle)) + 2.4 * Math.sin(2.2 * t);
  const sway = -24 * swing;
  const upper = (c, picture) => { c.save(); c.translate(sway, bob); c.translate(0, -300); c.rotate(-0.06 * swing); c.translate(0, 300); picture(); c.restore(); };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (part !== 'arms') {
      // ── legs, the one further away first ──
      const legs = [-1, 1].map((s) => {
        const phase = s > 0 ? cycle + Math.PI : cycle;
        const [ahead, lift] = [amp * Math.cos(phase), amp * Math.max(0, -Math.sin(phase))];
        return { s, ahead, lift, foot: [s * 78 + 0.3 * sway + 8 * s * lift, -24 * ahead - 66 * lift] };
      }).toSorted((one, other) => other.ahead - one.ahead);
      for (const { s, lift, foot } of legs) {
        const [cloth, bright, deep] = KJ.legs.map((tone) => mixHex(tone, '#2a2468', dim));
        const hem = foot[1] - 66;
        form(c, (q) => q.ellipse(foot[0], hem, 50, 13, 0, 0, TURN), deep); // the dark inside of the hem
        littleShoe(c, foot[0], foot[1] - 14, s, lift, l, r);
        const middle = [s * 76 + 0.6 * sway, -200 - 26 * lift];
        form(c, (q) => { // short wide trousers, their hem bends round the ankle
          q.moveTo(s * 60 + sway - 82, -340 + bob); q.lineTo(s * 60 + sway + 82, -340 + bob);
          q.quadraticCurveTo(middle[0] + 72, middle[1], foot[0] + 52, hem); q.quadraticCurveTo(foot[0], hem + 24, foot[0] - 52, hem); q.quadraticCurveTo(middle[0] - 72, middle[1], s * 60 + sway - 82, -340 + bob); q.closePath();
        }, cloth, sh(foot[0] - 78, -200, foot[0] - 34, -190, bright, 0.85 * l), sh(foot[0] + 78, -200, foot[0] + 34, -190, bright, 0.85 * r), sh(0, -330, 0, -170, deep, 0.85), sh(0, hem + 20, 0, hem - 26, deep, 0.5));
      }
    }
    // ── arms: they stand a little away from him, as small children walk ──
    const arm = (s) => {
      const own = (s < 0 ? left : right) ?? {};
      if (own.hidden) return;
      const name = s < 0 ? 'left' : 'right';
      const on = own.on ?? (own.at ? 1 : 0);
      const hang = [s * 216, -424 + 22 * swing * s];
      const at = own.at ?? hang;
      const palm = [mix(hang[0], at[0], on), mix(hang[1], at[1], on)];
      const turned = on > 0.5 && own.turned ? own.turned : turnTo([0.3 * s, 1, 0.12], [-s, 0.1, -0.5], name);
      const elbow = own.elbow ? [mix(s * 188, own.elbow[0], on), mix(-536, own.elbow[1], on)] : own.bend ? null : [s * 188, -536];
      longArm(c, look, [s * 108, -604], palm, { side: name, pose: mixPose(POSE.relaxed, own.pose ?? POSE.relaxed, on), ...turned, holds: own.holds ?? null, only: own.only ?? null, girth: 1.3, t }, { elbow, bend: own.bend ?? 1, upper: 122, fore: 108, size: 104, wide: [58, 53, 42], sun, shine: 0.9 * Math.max(l, r), rim: 0.5, shade, part: own.part ?? 'all' });
    };
    if (part === 'arms') { upper(c, () => { arm(-1); arm(1); }); return; }
    upper(c, () => {
      if (part !== 'noarms') { arm(-1); arm(1); }
      // ── back ──
      form(c, (q) => blob(q, [[-56, -668], [56, -668], [116, -640], [134, -560], [142, -450], [152, -368], [132, -292], [60, -262], [-60, -262], [-132, -292], [-152, -368], [-142, -450], [-134, -560], [-116, -640]]), cream,
        sh(0, -250, 0, -430, dark, 0.9 * shade), sh(-164, -440, -88, -430, lit, l), sh(164, -440, 88, -430, lit, r), orb(0, -520, 150, dark, 0.35 * shade),
        (q) => { // folds and the seam down his back
          for (const [a, b, d] of [[[-96, -352], [-40, -330], [34, -344]], [[112, -376], [60, -352], [6, -362]], [[-112, -474], [-76, -448], [-34, -452]]]) form(q, limb([a, b, d], [0.6, 4, 0.6], 16), rgba(dark, 0.55));
        });
      worn?.(c);
      // ── neck and head ──
      form(c, [[-54, -700], [54, -700], [62, -646], [-62, -646]], mixHex(KJ.skin[0], '#3a2a68', dim), sh(0, -716, 0, -650, KJ.skin[2], 0.95), sh(-66, -660, -24, -660, KJ.skin[1], 0.6 * l), sh(66, -660, 24, -660, KJ.skin[1], 0.6 * r));
      form(c, limb([[-66, -650], [0, -630], [66, -650]], [11, 13, 11], 20), worn ? mixHex('#e9fff4', dark, 0.25) : lit, sh(0, -616, 0, -650, dark, 0.8));
      c.save();
      c.translate(0, -676);
      c.rotate(tilt + 0.05 * swing);
      c.translate(0, -158);
      littleHead(c, { l, r, top, t, ruffled, dim: clamp(dim) });
      c.restore();
    });
  });
}
