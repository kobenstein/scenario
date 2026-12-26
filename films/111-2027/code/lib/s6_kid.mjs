// KJ on the day he walks into school: the same green jersey with the 1, the same tuft of hair that never lies down, and a book bag. Always from behind. The other pupils are built like him.
// Measures of his body: 1000 = his height, his feet at 0, y down. From behind his left hand is on the left of the screen.
import { blob, circlePts, clamp, dress, form, limb, mix, mixHex, P, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { fullArm } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
/** His jersey: [base, lit, dark, line] */
const GREEN = ['#1f9a68', '#a9f7d2', '#0b4a40', '#e9fff4'];
/** The figure 1 as a block letter: its middle at 0, 0, 100 units high */
const ONE = [[-10, -50], [11, -50], [11, 34], [24, 34], [24, 50], [-24, 50], [-24, 34], [-9, 34], [-9, -26], [-24, -18], [-24, -36]];
export const KJ = {
  ...dress(['#cfc0cc', '#fff3d6', '#75669c'], ['#dda27c', '#ffe3bd', '#94604f'], { hair: '#a87446' }), legs: ['#4b62bd', '#cfe0ff', '#262f78'], shoe: '#f4f0ff', jersey: GREEN, one: true,
  hairs: ['#a87446', '#ffe2a6', '#5a3450'], bag: ['#c9a58e', '#ffedc2', '#6b4766'], strap: ['#6a4058', '#ffcf94'],
};
const pupil = (shirt, legs, hairs, bag, skin = 'tan') => ({ ...dress(shirt, skin, { hair: hairs[0] }), legs, shoe: '#d8d0ee', jersey: null, hairs, bag, strap: [bag[2], bag[1]] });
/** Those who are ahead of him */
export const PUPILS = [
  pupil(['#6f63c4', '#ffd8a8', '#352c78'], ['#2a2f6c', '#e0a878', '#14174a'], ['#2c1c34', '#e59a6a', '#120c22'], ['#3f8f9c', '#e8f6d8', '#1b4a62']),
  pupil(['#b06a94', '#ffdcb0', '#5a3066'], ['#38406f', '#e0a878', '#1c2048'], ['#5c3830', '#ffc386', '#2c1a2e'], ['#54479e', '#ffd0a0', '#2a2260'], 'light'),
  pupil(['#4c7fb8', '#ffe2b6', '#27427c'], ['#2a2f6c', '#e0a878', '#14174a'], ['#1d1528', '#c98a68', '#0c0a1a'], ['#a1586c', '#ffd0a0', '#54284c'], 'brown'),
];

/** His head, its middle at the origin: a whirl at the crown, two tufts that never lie down */
function head(c, look, { l, r, top, t, up = 0 }) {
  const [hair, lit, dark] = look.hairs;
  const { skin } = look;
  for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 109, 22, 22, 31, s * 0.16, 0, TURN), skin[0], sh(s * 132, 16, s * 96, 24, skin[1], 0.95 * (s < 0 ? l : r)), sh(0, 58, 0, 16, skin[2], 0.7));
  const tuft = (x, y, way, long, wide) => {
    const tip = [x + 1.05 * long * way, y - 0.74 * long];
    form(c, limb([[x, y + 20], [x + 0.1 * long * way, y - 0.42 * long], [x + 0.46 * long * way, y - 0.8 * long], tip], [wide, 0.82 * wide, 0.5 * wide, 1.2], 24), hair, sh(tip[0], y - 1.1 * long, x, y - 0.1 * long, lit, 0.95 * Math.max(l, r, top)));
  };
  if (look.one) {
    const wind = 0.1 * Math.sin(2.3 * t) - 0.5 * up;
    tuft(-10, -122, -0.62 + wind, 46, 9);
    tuft(36, -118, 1 + wind, 38, 10);
    tuft(12, -126, 0.72 + wind, 56, 14);
  }
  const edge = [[-112, 18], [-108, -58], [-68, -118], [0, -134], [68, -118], [108, -58], [112, 18], [100, 72], [76, 104], [60, 92, 1], [44, 118], [26, 102, 1], [10, 124], [-8, 106, 1], [-26, 121], [-42, 98, 1], [-62, 110], [-78, 92], [-102, 70]];
  form(c, (q) => blob(q, edge), hair, sh(0, 140, 0, 30, dark, 0.95), sh(-126, -16, -62, 6, lit, l), sh(126, -16, 62, 6, lit, r), top > 0 && sh(0, -146, 0, -78, lit, 0.9 * top),
    (q) => {
      for (const [i, [x0, x1, y1, tone]] of [[-22, -76, 54, dark], [-8, -46, 84, lit], [2, -16, 94, dark], [12, 14, 100, lit], [22, 42, 90, dark], [32, 68, 66, lit], [38, 86, 30, dark], [-28, -88, 20, lit]].entries()) {
        form(q, limb([[x0, -56], [mix(x0, x1, 0.55) + 5 * (i % 2 ? 1 : -1), mix(-48, y1, 0.42)], [x1, y1]], [0.5, 3, 0.5], 16), rgba(tone, tone === dark ? 0.26 : 0.34));
      }
    });
}

/** A school shoe from behind, lift 0..1 = the heel is up and one sees the sole */
function shoe(c, look, x, y, s, lift, l, r) {
  scaled(c, x, y, 1, (q) => {
    const up = 24 * lift;
    form(q, (z) => blob(z, [[-25, -58], [25, -58], [35, -24], [35, 0], [-35, 0], [-35, -24]], { k: 0.32 }), look.shoe, sh(-40, -24, -14, -20, '#ffffff', 0.9 * l), sh(40, -24, 14, -20, '#fff3d0', r), sh(0, 8, 0, -34, '#7a6cae', 0.8));
    form(q, (z) => blob(z, [[-37, -11 - up * 0.3], [37, -11 - up * 0.3], [38, 5], [28, 11], [-28, 11], [-38, 5]], { k: 0.3 }), '#8f82c0', sh(40, 0, 16, 0, '#ffe0a8', 0.8 * r));
    if (lift > 0.05) form(q, (z) => z.ellipse(0, 10, 29, 21 * lift, 0, 0, TURN), '#5b4f98', sh(0, 28, 0, 0, '#3a3074', 0.8));
  }, 0.05 * s);
}

/** The book bag, the point where its strap lies on the shoulder at the origin. swing = radians, books look out of it */
function bookBag(c, look, swing, { l, r, stretch = 0 }) {
  const [base, lit, dark] = look.bag;
  const [strap, strapLit] = look.strap;
  c.save();
  c.rotate(swing);
  c.translate(0, 16 * stretch);
  // both ends of the strap
  form(c, limb([[-6, 0], [-52, 120], [-116, 238]], [10, 9, 9], 20), strap, sh(-130, 0, -60, 0, strapLit, 0.8 * l));
  form(c, limb([[6, -4], [22, 110], [40, 238]], [10, 9, 9], 20), strap, sh(50, 60, 10, 80, strapLit, 0.7 * r));
  // the books
  for (const [x, y, wide, tone, edge, lean] of [[-84, 214, 44, '#2f8fa6', '#c8f2ef', -0.05], [-36, 196, 40, '#a8506e', '#ffd3b0', 0.02], [8, 208, 34, '#d9cfe6', '#fff6de', 0.06]]) {
    scaled(c, x, y, 1, (q) => {
      form(q, (z) => z.roundRect(-wide / 2, 0, wide, 90, 5), tone, sh(-wide * 0.7, 0, 0, 0, edge, 0.75 * l), sh(wide * 0.7, 0, 0, 0, edge, 0.85 * r), sh(0, -8, 0, 22, edge, 0.7));
      form(q, (z) => z.rect(-wide / 2, 14, wide, 5), rgba(edge, 0.7));
    }, lean);
  }
  form(c, (q) => blob(q, [[-132, 240, 1], [74, 240, 1], [84, 330], [76, 424], [44, 440], [-102, 440], [-134, 424], [-142, 330]], { k: 0.3 }), base, sh(0, 452, 0, 330, dark, 0.85), sh(-156, 330, -84, 330, lit, 0.8 * l), sh(98, 320, 26, 330, lit, 0.95 * r));
  form(c, (q) => blob(q, [[-138, 232, 1], [80, 232, 1], [86, 300], [70, 344], [-30, 356], [-128, 344], [-144, 300]], { k: 0.3 }), mixHex(base, lit, 0.18), sh(0, 366, 0, 300, dark, 0.65), sh(-158, 280, -84, 280, lit, 0.8 * l), sh(100, 270, 26, 280, lit, 0.95 * r), sh(0, 222, 0, 252, lit, 0.7));
  for (const x of [-86, 28]) {
    form(c, (q) => q.roundRect(x - 11, 236, 22, 136, 6), strap, sh(x + 14, 0, x - 4, 0, strapLit, 0.7 * r));
    form(c, (q) => q.roundRect(x - 16, 334, 32, 26, 5), P.g2, sh(x + 18, 360, x - 8, 338, P.g4, 0.8));
  }
  c.restore();
}

/** The tube of a short sleeve along the upper arm */
function shortSleeve(c, [base, lit, dark, line], from, to, { l, r }) {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [dx, dy] = [(to[0] - from[0]) / long, (to[1] - from[1]) / long];
  const at = (along, aside) => [from[0] + along * dx - aside * dy, from[1] + along * dy + aside * dx];
  const outline = [...Array.from({ length: 9 }, (_, i) => { const a = Math.PI / 2 + (i / 8) * Math.PI; return at(47 * Math.cos(a), 47 * Math.sin(a)); }), at(60, -49), at(104, -52), at(104, 52), at(60, 49)];
  const [x0, x1] = [Math.min(...outline.map(([x]) => x)), Math.max(...outline.map(([x]) => x))];
  form(c, outline, base, sh(0, Math.max(...outline.map(([, y]) => y)), 0, Math.min(...outline.map(([, y]) => y)) + 20, dark, 0.7), sh(x0 - 14, 0, mix(x0, x1, 0.45), 0, lit, 0.9 * l), sh(x1 + 14, 0, mix(x1, x0, 0.45), 0, lit, 0.95 * r));
  for (const along of [70, 88]) form(c, limb([at(along, -50), at(along, 50)], [4.4, 4.4], 6), line);
}

/**
 * kid(ctx, x, y, h, options): (x, y) = between the feet on the ground, h = height in px.
 * ph, amp = steps (ph counts two of them) · air 0..1 = in the air with drawn up knees, high = how far above the ground (units) · bagUp −1 … 1 = the bag flies up or is pulled down
 * wave 0..1 = the right arm is up, waving = radians · l, r, top = light on the edges
 */
export function kid(ctx, x, y, h, { look = KJ, t = 0, ph = 0, amp = 0, air = 0, high = 0, bagUp = 0, wave = 0, waving = 0, l = 0.55, r = 1, top = 0.6, tilt = 0 } = {}) {
  const cycle = TURN * ph;
  const walks = amp * (1 - air);
  const swing = walks * Math.sin(cycle);
  const bob = -13 * walks * Math.abs(Math.cos(cycle)) + 2 * Math.sin(2.2 * t);
  const sway = -14 * swing;
  const [cloth, bright, deep] = look.legs;
  scaled(ctx, x, y - (high * h) / 1000, h / 1000, (c) => {
    // ── legs, the one further away first ──
    const legs = [-1, 1].map((s) => {
      const phase = s > 0 ? cycle + Math.PI : cycle;
      const [ahead, lift] = [walks * Math.cos(phase), Math.max(walks * Math.max(0, -Math.sin(phase)), air * (s > 0 ? 1 : 0.72))];
      return { s, ahead, lift, foot: [s * (52 + 16 * air) + 0.3 * sway + 5 * s * lift, -22 * ahead - 78 * lift] };
    }).toSorted((one, other) => other.ahead - one.ahead);
    for (const { s, lift, foot } of legs) {
      const hem = foot[1] - 52;
      form(c, (q) => q.ellipse(foot[0], hem, 34, 9, 0, 0, TURN), deep);
      shoe(c, look, foot[0], foot[1] - 11, s, lift, l, r);
      const knee = [s * (56 + 14 * air) + 0.6 * sway, -252 - 26 * lift];
      form(c, (q) => {
        q.moveTo(s * 50 + sway - 62, -480 + bob); q.lineTo(s * 50 + sway + 62, -480 + bob);
        q.quadraticCurveTo(knee[0] + 52, knee[1], foot[0] + 36, hem); q.quadraticCurveTo(foot[0], hem + 14, foot[0] - 36, hem); q.quadraticCurveTo(knee[0] - 52, knee[1], s * 50 + sway - 62, -480 + bob); q.closePath();
      }, cloth, sh(foot[0] - 58, -240, foot[0] - 22, -230, bright, 0.7 * l), sh(foot[0] + 58, -240, foot[0] + 20, -230, '#ffd9a0', 0.95 * r), sh(0, -470, 0, -300, deep, 0.85), sh(0, hem + 14, 0, hem - 30, deep, 0.5));
    }
    c.save();
    c.translate(sway, bob);
    c.translate(0, -440);
    c.rotate(-0.05 * swing);
    c.translate(0, 440);
    const [coat] = look.coat;
    const torso = look.jersey ?? [...look.coat, look.coat[1]];
    const [base, lit, dark, line] = torso;
    // his left hand holds the strap in front of him, so one only sees the elbow
    const left = [-104, -726];
    const elbow = [-200 + 6 * swing, -584 + 10 * swing - 14 * air];
    form(c, limb([left, elbow, [-96, -632]], [40, 38, 29], 60), coat, sh(-246, -600, -176, -592, look.coat[1], 0.95 * l), sh(0, -540, 0, -640, look.coat[2], 0.85));
    if (look.jersey) shortSleeve(c, torso, left, elbow, { l, r: 0 });
    // ── his back ──
    form(c, (q) => blob(q, [[-40, -774], [40, -774], [92, -760], [122, -718], [120, -640], [116, -560], [126, -440, 1], [60, -432], [-60, -432], [-126, -440, 1], [-116, -560], [-120, -640], [-122, -718], [-92, -760]], { k: 0.36 }), base,
      sh(0, -420, 0, -590, dark, 0.85), sh(-140, -600, -78, -596, lit, 0.85 * l), sh(140, -600, 74, -596, lit, r), sh(0, -790, 0, -742, lit, 0.55 * top),
      (q) => {
        for (const [a, b, d] of [[[-92, -486], [-44, -468], [20, -478]], [[104, -508], [62, -486], [10, -496]], [[-104, -628], [-80, -604], [-58, -600]]]) form(q, limb([a, b, d], [0.5, 3.4, 0.5], 16), rgba(dark, 0.55));
      });
    if (look.one) scaled(c, 4, -600, 1.36, (q) => {
      form(q, ONE.map(([px, py]) => [px + 3, py + 3]), rgba(dark, 0.55));
      form(q, ONE, P.cream, sh(30, 60, -8, -14, '#b9b0d8', 0.6), sh(32, -20, 4, -10, '#fff2c8', 0.8 * r));
    });
    // ── his right arm swings, or it is up and waves ──
    const right = [104, -726];
    const down = [176 + 4 * swing, -446 - 20 * swing - 30 * air];
    const angle = waving;
    const joint = [mix(188, 214, wave), mix(-592, -742, wave) - 18 * air * (1 - wave)];
    const up = [214 + 170 * Math.sin(angle + 0.1), -742 - 170 * Math.cos(angle + 0.1)];
    const middle = [312, -650]; // on its way the hand makes a bow to the outside
    const palm = [0, 1].map((i) => (1 - wave) ** 2 * down[i] + 2 * wave * (1 - wave) * middle[i] + wave ** 2 * up[i]);
    const light = { sun: [0.85, -0.4], shine: r, rim: 0.4 * l, shade: 0.75 };
    fullArm(c, look, right, palm, { pose: mixPose(POSE.relaxed, POSE.open, wave), side: 'right', yaw: mix(168, 6, wave), pitch: 0.6, roll: mix(176, (angle * 180) / Math.PI, wave) }, { elbow: joint, size: 96, wide: [40, 36, 27], ...light });
    if (look.jersey) shortSleeve(c, torso, right, joint, { l: 0, r });
    // ── neck and head ──
    form(c, [[-40, -806], [40, -806], [48, -756], [-48, -756]], look.skin[0], sh(0, -820, 0, -764, look.skin[2], 0.95), sh(52, -770, 16, -770, look.skin[1], 0.7 * r));
    form(c, limb([[-48, -770], [0, -752], [48, -770]], [8, 9, 8], 20), line, sh(0, -742, 0, -768, dark, 0.7));
    bagOn(c);
    c.save();
    c.translate(0, -786);
    c.rotate(tilt + 0.04 * swing);
    c.translate(0, -112);
    head(c, look, { l, r, top, t, up: clamp(bagUp) });
    c.restore();
    c.restore();
    function bagOn(q) {
      q.save();
      q.translate(-96, -766 - 46 * Math.max(0, bagUp));
      bookBag(q, look, 0.05 * swing + 0.16 * Math.max(0, bagUp) + 0.03 * Math.sin(1.7 * t), { l, r: 0.75 * r, stretch: Math.max(0, -bagUp) });
      q.restore();
    }
  });
}
/** Points of his outline as [aside, up] in shares of his height, for the shadow he throws on the ground */
export const KID_OUTLINE = [
  [[-0.095, 0], [-0.02, 0], [-0.01, 0.42], [-0.12, 0.42]], [[0.02, 0], [0.095, 0], [0.12, 0.42], [0.01, 0.42]],
  [[-0.13, 0.42], [0.13, 0.42], [0.12, 0.6], [0.13, 0.74], [0.05, 0.78], [-0.05, 0.78], [-0.13, 0.74], [-0.12, 0.6]],
  [[-0.24, 0.33], [-0.02, 0.33], [-0.02, 0.56], [-0.24, 0.56]], [[-0.1, 0.74], [-0.24, 0.6], [-0.2, 0.56], [-0.08, 0.66]], [[0.1, 0.74], [0.22, 0.6], [0.2, 0.44], [0.16, 0.44], [0.17, 0.58], [0.08, 0.68]],
  circlePts(0, 0.89, 0.108, 18),
];
