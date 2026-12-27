// S.26 to S.31 · The weekend in Jack Clark's attic. A bundle of blankets with a tuft of hair, and beside it a big man on a tiny stool at a toy kitchen, his knees almost at his ears.
// Everything happens in the set of s6_playroom.mjs. The camera pans to him, comes closer for the tea and the popsicles, goes back when the machine stops outside the round window, and comes very close for one drop.
import { blob, clamp, dress, form, glide, halo, limb, lin, mix, orb, P, rgba, s2, scaled, sh, spline, withUnit } from '../../../../bausatz/index.mjs';
import { handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth } from './passage.mjs';
import { yearLine } from './ring.mjs';
import { CLARK } from './s1_teile.mjs';
import { fullArm } from './s3_teile.mjs';
import {
  bareStick, blankets, DEEP, FLOOR, glassOfSticks, ICE, KITCHEN, LANTERN, lens, LONG, popsicle, pot, POT, rabbit, room, smallTable, steam, toyKitchen,
} from './s6_playroom.mjs';
import { between, evenGrain, layDown, page, typeOn, underneath, wayOf } from './s6_teile.mjs';

const TRIP = 0.72; // the small hand: one way out to the popsicles and back under the blankets
const OUT = 0.34; // of that, the way out

export function weekendPlan(s) {
  const [pops, coming] = [s.w('popsicles'), s.w('coming')];
  return {
    house: s.r('S.25'), in: s.r('S.26'), name: s.w('Jack Clark'), kid: s.w('kid at home'), fever: s.w('fever'),
    spent: s.r('S.27'), weekend: s.w('weekend at a toy'), toy: s.w('toy kitchen'), tea: s.w('tea parties'), pops, coming,
    machine: s.r('S.30'), six: s.w('six years into'), one: s.w('weekend', 1), inside: s.r('S.31'), minute: s.w('minute shorter'), shorter: s.w('shorter'), end: s.r('S.32'),
    first: pops + 0.34, // when it takes the first popsicle
  };
}

// ── the camera ──
const zoomed = ({ x, y, zoom }) => [zoom, 0, 0, zoom, 960 - zoom * x, 540 - zoom * y];
const looking = ([zoom, , , , e, f]) => ({ x: (960 - e) / zoom, y: (540 - f) / zoom, zoom });
/** One zoom from one view to another, the point `on` of the set travels on a straight line */
const viewBetween = (from, to, share, on) => (share <= 0 ? from : share >= 1 ? to : looking(between(zoomed(from), zoomed(to), share, on)));
const VIEWS = { // u 0..1 = how far the camera has drifted from one moment of the plan to the other
  bundle: { during: ['in', 'spent'], at: (u) => ({ x: 690 + 24 * u, y: 540, zoom: 1.1 + 0.04 * u }) },
  him: { during: ['spent', 'tea'], at: (u) => ({ x: 1668 + 20 * u, y: 520, zoom: 0.88 + 0.03 * u }) },
  tea: { during: ['tea', 'machine'], at: (u) => ({ x: 1590 + 10 * u, y: 424 + 6 * u, zoom: 1.54 + 0.07 * u }) }, // when he sits upright for the tea his head is still whole in the picture
  machine: { during: ['machine', 'inside'], at: (u) => ({ x: 1600, y: 72, zoom: 0.62 + 0.012 * u }) },
  drop: { during: ['inside', 'end'], at: (u) => ({ x: 1650, y: 514, zoom: 3.2 + 0.3 * u }) },
};
/** What the camera sees at time t, inside the house. still = without the slow drift */
export function weekendView(t, p, still = false) {
  const seen = (name) => { const { during: [from, until], at } = VIEWS[name]; return at(still ? 0.5 : lin(p[from], p[until], t)); };
  const to = (name, share, from, on) => viewBetween(from, seen(name), share, on);
  let view = seen('bundle');
  view = to('him', smooth(p.spent - 0.36, p.spent + 0.96, t), view, [1650, 540]);
  view = to('tea', smooth(p.tea - 1.0, p.tea + 0.12, t), view, [1750, 400]);
  view = to('machine', smooth(p.machine - 0.5, p.machine + 0.6, t), view, [1600, 300]);
  view = to('drop', smooth(p.inside + 0.06, p.inside + 1.16, t), view, [1650, 480]);
  return follow(t, p, view);
}

// ── the man ──
const HIM = { x: 2262, k: 1.4 };
/** From px of the set to units of his body (1000 = his height, feet at 0) */
const body = ([x, y]) => [(x - HIM.x) / HIM.k, (y - FLOOR) / HIM.k];
const HOME = { ...CLARK, legs: ['#39488f', '#ffc090', '#161b4c'] };
const BY_LANTERN = { ...HOME, coat: [HOME.coat[0], '#ffcf94', HOME.coat[2]] }; // for his head: the light on his hair is warm
const HIP = [0, -134];
const TEACUP = { ...POSE.fine, middle: [0, 46, 60, 30], ring: [-6, 30, 50, 26], little: [-20, -20, 0, 0] }; // with the little finger stretched out
const about = ([x, y], angle, [px, py] = HIP) => [px + (x - px) * Math.cos(angle) - (y - py) * Math.sin(angle), py + (x - px) * Math.sin(angle) + (y - py) * Math.cos(angle)];

/** A foot in a striped sock, at the ankle [x, y] */
function sock(c, [x, y], dark) {
  const [wool, lit, shadow, stripe] = dark ? ['#8f7f9c', '#e8c0a0', '#3a2a58', '#6a4a72'] : ['#e9dcc8', '#fffaf0', '#7a5f8a', '#c8748a'];
  const outline = [[x + 30, y - 40, 1], [x + 34, y + 8], [x + 36, y + 40], [x + 20, y + 52, 1], [x - 116, y + 52, 1], [x - 142, y + 42], [x - 132, y + 18], [x - 78, y + 2], [x - 36, y - 14], [x - 32, y - 40, 1]];
  form(c, (q) => blob(q, outline), wool, sh(x - 150, y + 10, x - 20, y + 20, lit, 0.9), sh(x + 40, 0, x - 20, 0, shadow, 0.8), sh(0, y + 60, 0, y + 24, shadow, 0.6),
    (q) => { q.fillStyle = rgba(stripe, 0.9); for (const [dx, wide] of [[-122, 20], [-86, 12]]) q.fillRect(x + dx, y - 20, wide, 90); q.fillRect(x - 60, y - 34, 120, 10); q.fillRect(x - 60, y - 16, 120, 8); });
}
function leg(c, knee, ankle, dark) {
  const [base, lit, shadow] = HOME.legs;
  const r = dark ? [62, 47, 31] : [68, 51, 34];
  const long = Math.hypot(knee[0] - HIP[0], knee[1] - HIP[1]);
  const [nx, ny] = [(knee[1] - HIP[1]) / long, -(knee[0] - HIP[0]) / long]; // from the thigh up and to the left, where the light comes from
  const [mx, my] = [mix(HIP[0], knee[0], 0.55), mix(HIP[1], knee[1], 0.55)];
  form(c, limb([HIP, knee, ankle], r), dark ? '#27316f' : base,
    sh(knee[0] - r[1] - 8, 0, knee[0] + 0.7 * r[1], 0, lit, dark ? 0.55 : 0.85), sh(mx + 1.15 * r[0] * nx, my + 1.15 * r[0] * ny, mx + 0.2 * r[0] * nx, my + 0.2 * r[0] * ny, lit, dark ? 0.3 : 0.5),
    sh(mx - 1.1 * r[0] * nx, my - 1.1 * r[0] * ny, mx + 0.35 * r[0] * nx, my + 0.35 * r[0] * ny, shadow, 0.9), sh(knee[0] + 1.6 * r[1], 0, knee[0] + 0.1 * r[1], 0, shadow, 0.5));
  form(c, limb([[ankle[0] - r[2] - 3, ankle[1] - 22], [ankle[0] + r[2] + 3, ankle[1] - 16]], [9, 9], 8), dark ? '#1d2560' : '#2c3880', sh(ankle[0] - r[2] - 8, 0, ankle[0], 0, lit, 0.6)); // the hem
}
/** His jumper: a big round back, the collar, ribs at the hem */
const BACK = [[56, -92, 1], [104, -150], [118, -238], [92, -326], [30, -396], [-40, -430], [-92, -436], [-142, -414], [-170, -360], [-160, -286], [-132, -216], [-108, -150], [-96, -92, 1]];
function jumper(c) {
  const [base, lit, dark] = HOME.coat;
  form(c, (q) => blob(q, BACK), base, sh(-190, -330, -40, -290, lit, 0.72), sh(140, -260, -10, -290, dark, 0.95), sh(0, -80, 0, -210, dark, 0.7), sh(-60, -450, -20, -340, lit, 0.35));
  // its stitches run over the back
  for (const shift of [0, 34, 68, 102, 136]) form(c, limb([[-66 + shift * 0.62, -418 + 0.34 * shift], [-40 + shift, -300 + 0.1 * shift], [-60 + 1.06 * shift, -120]], [1.2, 2.6, 1.4]), rgba(dark, 0.5));
}
/** The lower end of the jumper goes round his hip, the thigh comes out from under it */
function hem(c) {
  const [base, lit, dark] = HOME.coat;
  form(c, (q) => blob(q, [[34, -84, 1], [76, -88], [106, -150], [119, -238], [70, -282], [-4, -276], [-52, -250, 1], [-26, -206], [4, -150]]), base, sh(-60, -290, 30, -210, lit, 0.3), sh(140, -230, 10, -230, dark, 0.95), sh(0, -76, 0, -200, dark, 0.7));
  for (const shift of [0, 34, 68]) form(c, limb([[30 + shift, -262], [40 + shift * 0.9, -180], [38 + 0.66 * shift, -100]], [1, 2.4, 1.4]), rgba(dark, 0.5));
  const band = [[-52, -250], [-22, -206], [10, -148], [34, -88]];
  form(c, limb(band, [13, 14, 14, 13]), '#0f5057', sh(-64, -262, 24, -170, lit, 0.5), sh(60, -80, 10, -150, dark, 0.8));
  for (let i = 0; i < 13; i++) { const u = i / 12; const [x, y] = [mix(-50, 33, u), mix(-246, -92, u) + 6 * Math.sin(Math.PI * u)]; form(c, limb([[x - 11, y + 6], [x + 11, y - 6]], [1.3, 1.3], 6), rgba(dark, 0.6)); }
}
function head(c, { x = -172, y = -494, tip = -0.3, nod = 0 }, t) {
  const [base, lit, dark] = HOME.coat;
  form(c, limb([[-86, -400], [-126, -430], [x + 26, y + 58]], [46, 34, 31]), HOME.skin[0], sh(-190, -420, -110, -440, HOME.skin[1], 0.8), sh(-70, -430, -120, -440, HOME.skin[2], 0.8));
  form(c, limb([[-52, -430], [-96, -436], [-146, -412]], [23, 27, 21]), base, sh(-176, -400, -96, -430, lit, 0.8), sh(-30, -430, -96, -440, dark, 0.8)); // the rolled collar
  c.save();
  c.translate(x, y + 1.5 * Math.sin(1.3 * t));
  c.rotate(tip);
  headF(c, BY_LANTERN, 'short', -1, nod, { l: 1, r: 0.1 });
  c.restore();
}
/** The stool: made for somebody of four years */
function stool(c) {
  const [wood, lit, dark] = ['#c8748a', '#ffd9c0', '#5a2a52'];
  for (const [from, to] of [[-58, -84], [62, 88], [4, 2]]) form(c, limb([[from, -76], [to, -2]], [11, 9], 10), wood, sh(to - 14, 0, to + 8, 0, lit, 0.7), sh(0, -90, 0, -40, dark, 0.8));
  form(c, (q) => q.roundRect(-98, -98, 196, 26, 13), wood, sh(-104, 0, -10, 0, lit, 0.85), sh(110, 0, 0, 0, dark, 0.8));
}
/** The cup of the tea party, as small as a thimble. Origin where the handle is held */
function teacup(c, t) {
  form(c, limb([[0, -8], [10, -2], [6, 12], [-6, 14]], [3, 3.4, 3.2, 3], 24), '#e8d8ea', sh(-8, 0, 12, 0, '#8f6f9a', 0.6));
  form(c, (q) => blob(q, [[-46, -20, 1], [-43, 4], [-32, 19], [-14, 19], [-4, 4], [0, -20, 1]], { k: 0.4 }), '#fbf3ea', sh(-50, 0, -14, 0, '#ffffff', 0.9), sh(4, 10, -20, 0, '#a884ac', 0.75));
  form(c, (q) => { for (const [x, y] of [[-36, -6], [-23, 3], [-11, -7]]) { q.moveTo(x + 3.4, y); q.arc(x, y, 3.4, 0, 7); } }, '#d4738a');
  form(c, (q) => q.ellipse(-23, -20, 23, 4.6, 0, 0, 7), '#b9683a', sh(-46, 0, -20, 0, '#ffe2a8', 0.8));
  steam(c, -24, -26, t, 0.62, 0.9);
}

/** The last popsicle: where his fist holds it, and how far it leans. It stands in front of the lantern */
export const HELD = { fist: [1712, 652], turn: -0.31 };
/** Where the drop hangs on it, in px of the set: the lowest corner of the ice */
const CORNER = about([HELD.fist[0] - LONG.half + 7, HELD.fist[1] - LONG.stick + 3], HELD.turn, HELD.fist);

/** Where both his hands are, in px of the set, and what they hold */
function hands(t, p) {
  const stir = [Math.cos(5.2 * t), Math.sin(5.2 * t)];
  const leaves = p.tea + 0.02; // he lets go of the spoon and takes the popsicles out of the box beside him
  const offer = [POT.x - 54, 630];
  const near = glide(t, [[leaves, [POT.x + 16, 624]], [leaves + 0.5, [POT.x + 96, 1096]], [p.pops - 0.4, [POT.x + 100, 1100]], [p.pops + 0.2, offer], [p.machine - 0.36, offer], [p.machine + 0.56, HELD.fist]]); // below the edge of the picture they come into his fist
  const busy = 1 - s2(lin(leaves - 0.25, leaves, t));
  const cup = glide(t, [[p.toy - 0.2, [1836, 470]], [p.tea - 0.34, [1842, 456]], [p.tea + 0.12, [1808, 336]], [p.pops - 0.34, [1810, 340]], [p.pops + 0.12, [1890, 556]], [p.pops + 0.62, [2030, 690]]]);
  return {
    near: [near[0] + 9 * busy * stir[0], near[1] + 3 * busy * stir[1]],
    offer,
    holds: t < leaves + 0.5 ? 'spoon' : 'popsicles',
    spoon: s2(lin(leaves, leaves + 0.12, t)), // 1 = it leans in the pot
    lift: s2(lin(p.pops - 0.36, p.pops + 0.2, t)),
    alone: glide(t, [[p.machine - 0.36, 0], [p.machine + 0.56, 1]]), // the last popsicle comes up before the lantern
    cup,
    raised: s2(lin(p.tea - 0.34, p.tea + 0.12, t)),
    lean: glide(t, [[p.pops - 0.2, 0], [p.pops + 0.3, -0.13]]),
  };
}

// ── the popsicles and the small hand that takes them ──
const TONES = ['rose', 'lime', 'violet', 'orange'];
const FIRST = -1.02; // the angle of the one that is offered, 0 = upright
const STEP = 0.5;
const TAKES = 0.02; // so long after the small hand has arrived the popsicle goes from one hand to the other
/** Which popsicles are still in his fist: [tone, angle] */
function fan(t, p, alone) {
  const run = t - p.first;
  const gone = [0, 1, 2].reduce((sum, i) => sum + s2(lin(0.08, 0.42, run - i * TRIP)), 0);
  return TONES.map((tone, i) => ({ tone, angle: mix(FIRST + STEP * (i - gone), HELD.turn, i === 3 ? alone : 0), there: i > 2 || run - i * TRIP < TAKES })).filter(({ there }) => there);
}
const PYJAMA = dress(['#8a80d6', '#fff0dc', '#40357f'], ['#c98f69', '#ffd9ae', '#6a4650']);
const LETS_GO = -0.11; // when the hand is over the glass it drops the stick of the last one
const GRIP = 108; // so far above the lower end of the stick it takes hold, just below the ice
/** Its way: up from behind the arm of the sofa and over the glass to the popsicle that is offered. share 0..1 */
const smallWay = ([fx, fy]) => wayOf(spline([[1372, 752], [1376, 600], [1384, 470], [1440, 448], [1512, 500], [fx + GRIP * Math.sin(FIRST), fy - GRIP * Math.cos(FIRST)]], 60));
const shareOut = (since) => (since < 0 ? s2(lin(-OUT, 0, since)) : 1 - s2(lin(0.04, TRIP - OUT, since)));
/** The small arm: where its hand is, how far it is shut, what it holds (stick = the number the stick will have in the glass). null = nothing to see of it */
function smallArm(t, p, offer) {
  const run = t - p.first;
  const count = Math.floor((run + OUT) / TRIP);
  if (run < -OUT || count > 2) return null;
  const since = run - count * TRIP; // −.34 it leaves … 0 it has arrived … .38 it is back under the blankets, with the popsicle
  const share = shareOut(since);
  const way = smallWay(offer);
  const shut = Math.max(s2(lin(-0.05, TAKES, since)), count > 0 ? 1 - s2(lin(LETS_GO - 0.02, LETS_GO + 0.04, since)) : 0);
  return { palm: way(way.long * share), share, shut, holds: since >= TAKES ? TONES[count] : null, stick: count > 0 && since <= LETS_GO ? count + 3 : null };
}
const STICK = [4, 40, -0.5]; // how the stick lies in the small hand
/** The sticks that fall into the glass: number i of the glass, there were four of them already */
function falling(i, t, p, offer) {
  if (i < 4) return null;
  const since = t - p.first - (i - 3) * TRIP;
  const way = smallWay(offer);
  const [x, y] = way(way.long * shareOut(LETS_GO));
  return { share: lin(LETS_GO, LETS_GO + 0.24, since), from: [x + STICK[0], y + STICK[1], STICK[2]] };
}
/** The small arm with what it holds, on a page of its own: it comes out from behind the blankets and the arm of the sofa, but then it is before the glass and the toy kitchen */
function reachingOut(ctx, t, { palm, share, shut, holds, stick }) {
  const lean = mix(-0.3, 0.16, smooth(0, 0.4, share)) + (FIRST - 0.16) * smooth(0.5, 1, share); // in the end exactly as he holds it
  const elbow = glide(share, [[0, [1334, 860]], [0.5, [1350, 592]], [0.7, [1372, 556]], [1, [1438, 594]]]);
  const roll = glide(share, [[0, 10], [0.5, 15], [0.7, 44], [1, 78]]);
  layDown(ctx, page(ctx, 'the small arm', (c) => {
    c.imageSmoothingQuality = 'medium';
    if (holds) scaled(c, palm[0] - GRIP * Math.sin(lean), palm[1] + GRIP * Math.cos(lean), 1, (q) => popsicle(q, holds, { glow: 0.85 }), lean);
    if (stick) scaled(c, palm[0] + STICK[0], palm[1] + STICK[1], 1, (q) => bareStick(q, stick), STICK[2]);
    // the light comes from high above: the arm never points at it, so its lit side never changes over
    fullArm(c, PYJAMA, [1316, 700], palm, { pose: mixPose(POSE.open, POSE.grip, shut), side: 'right', yaw: 168, pitch: 6, roll }, { elbow, size: 82, wide: [36, 33, 25], sun: [0.17, -0.98], shine: 0.95, shade: 0.7 });
    c.globalCompositeOperation = 'destination-out';
    blankets(c, t);
  }));
}

/** The man in units of his body, behind the toy kitchen and what stands on it */
function man(c, t, p, now) {
  const breath = Math.sin(1.3 * t);
  const turned = (point) => about(point, now.lean + 0.006 * breath);
  const [nearShoulder, farShoulder] = [turned([-80, -380]), turned([-118, -388])];
  const light = { sun: [-0.9, 0.15], shine: 0.95, shade: 0.9 };
  leg(c, [-262, -338], [-262, -54], true);
  sock(c, [-262, -54], true);
  stool(c);
  { // the far arm with the cup. After the tea it rests behind his knees, one still sees a little of its sleeve
    const cup = body(now.cup);
    const how = { pose: TEACUP, side: 'right', yaw: 120, pitch: 0.6, roll: mix(-78, -62, now.raised) };
    const tips = handAt(...cup, 118, how);
    scaled(c, mix(tips.thumb[0], tips.index[0], 0.5) - 1, mix(tips.thumb[1], tips.index[1], 0.5) + 3, 0.6, (q) => teacup(q, t), -0.05);
    fullArm(c, HOME, farShoulder, cup, how, { bend: 1, size: 118, wide: [50, 45, 31], ...light });
  }
  const bent = (draw) => {
    c.save();
    c.translate(...HIP);
    c.rotate(now.lean + 0.006 * breath);
    c.translate(-HIP[0], -HIP[1]);
    draw();
    c.restore();
  };
  const nods = [0, 1, 2].reduce((sum, i) => sum + smooth(-0.1, 0.12, t - p.first - i * TRIP) * (1 - smooth(0.16, 0.5, t - p.first - i * TRIP)), 0); // he nods whenever one is taken
  bent(() => {
    jumper(c);
    head(c, { tip: glide(t, [[p.tea - 0.3, -0.34], [p.tea + 0.2, -0.08], [p.pops - 0.1, -0.08], [p.pops + 0.4, -0.18]]) - 0.07 * nods, nod: 0 }, t);
  });
  leg(c, [-204, -352], [-178, -54], false);
  sock(c, [-178, -54], false);
  bent(() => hem(c));
  return { nearShoulder, light };
}
/** His near arm: it goes in front of the toy kitchen and closes round what it holds */
function nearArm(c, now, { nearShoulder, light }) {
  const how = { pose: POSE.grip, side: 'left', yaw: 180, pitch: 8, roll: mix(-78, -92, now.lift) };
  fullArm(c, HOME, nearShoulder, body(now.near), how, { bend: 1, size: 122, wide: [58, 50, 34], ...light, rim: 0.12 });
}
/** The wooden spoon from its bowl at `low` to its end at `high` */
function spoon(c, low, high, a = 1) {
  c.save();
  c.globalAlpha *= a;
  form(c, limb([low, high], [6, 5], 10), '#c98a4e', sh(low[0] - 8, 0, low[0] + 6, 0, '#ffe9b8', 0.8));
  c.restore();
}

// ── the machine outside the round window ──
/** It comes from above and stops: a turbine as large as the window. Then six of its years race into it, one after the other. [x, y, r] = the window on the screen */
function machineOutside(ctx, t, p, [x, y, r]) {
  const come = glide(t, [[p.machine - 0.42, 0], [p.machine + 0.34, 1]]);
  if (come <= 0) return;
  const cy = y - 2.1 * r * (1 - come) + 0.012 * r * Math.sin(1.7 * t) * come;
  const size = 0.8 * r;
  const since = (i) => lin(0, 0.5, t - (p.one - 0.5 - 0.26 * (5 - i))); // the sixth is in it when the word comes
  const landed = [0, 1, 2, 3, 4, 5].reduce((sum, i) => sum + smooth(0.8, 1, since(i)) * (1 - 0.6 * smooth(0, 0.4, t - p.one + 0.26 * (5 - i))), 0);
  halo(ctx, x, cy, 1.5 * r, P.c2, 0.7, { grain: 0.4 });
  turbine(ctx, x, cy, size, { turn: spin(t, p.machine - 1, 7, 1.4) + 3 * smooth(p.machine + 0.4, p.end, t), blur: 0.5, lit: 1, glow: 0.7 });
  for (let i = 0; i < 6; i++) {
    const u = since(i);
    if (u <= 0 || u >= 1) continue;
    ctx.save();
    ctx.translate(x, cy);
    withUnit(1, () => yearLine(ctx, mix(1.06 * r, 0.2 * size, u ** 1.5), mix(0.052, 0.03, u) * r, 0, { alpha: clamp(7 * (1 - u)), fresh: 1 }));
    ctx.restore();
  }
  halo(ctx, x, cy, 0.72 * r, P.c0, 0.5 * clamp(landed), { grain: 0.2 });
}

// ── type on the wall ──
/** Letters painted on the wall, in px of the set. They are there from their word on */
function onTheWall(ctx, t, cam, p) {
  const place = (x, y) => (s, v) => cam.on(DEEP.wall, [x + s, y - v]).slice(0, 2);
  const STAYS = p.end + 60; // a line without an end stays longer than the picture
  const line = (text, x, y, from, style, step = 0.035, until = STAYS) => {
    if (t < from - 0.08 || t > until + 0.7) return;
    const comes = (i) => s2(lin(from - 0.08 + step * i, from + 0.18 + step * i, t));
    const goes = (i) => s2(lin(until + 0.02 * i, until + 0.2 + 0.02 * i, t));
    typeOn(ctx, place(x, y), text, { color: '#f8f0dc', rise: 0.26, ...style, there: (i) => comes(i) * (1 - goes(i)) });
  };
  // his name goes letter by letter when the camera leaves for the toy kitchen, before the edge of the picture cuts it
  line('JACK CLARK', -812, 10, p.name, { size: 306, align: 'left' }, 0.028, p.spent - 0.42);
  line('DECEMBER 2026', -800, 172, p.name + 0.34, { size: 92, font: 'sans', weight: 600, sp: 0.13, align: 'left', color: '#f2cf9c' }, 0.02, p.spent - 0.36);
  if (t > p.machine) {
    const [left, right] = [-90, 3290];
    const leaves = p.inside + 0.16; // both go when the camera leaves for the popsicle. Otherwise a slice of them would come back into the corner when it falls after the drop
    const rise = t > leaves ? 0 : 0.26; // they come from below, but they go where they stand: the number must not sink into its word
    line('6', left, -170, p.six, { size: 860, color: P.c0, rise }, 0, leaves);
    line('YEARS', left, 70, p.six + 0.2, { size: 216, color: P.c0, sp: 0.03, rise }, 0.035, leaves);
    line('1', right, -170, p.one, { size: 860, color: '#ffe9b4', rise }, 0, leaves);
    line('WEEKEND', right, 70, p.one + 0.04, { size: 216, color: '#ffe9b4', sp: 0.03, rise }, 0.018, leaves); // so it stands whole for 0.8 s before the camera leaves
  }
}

// ── the drop ──
/** It gathers at the lowest corner of the ice for more than a second, then it lets go. In px of the set, y grows downwards. fallen = px it has fallen, [cx, cy] = its middle, r = its radius */
function dropAt(t, p) {
  const go = p.shorter + 0.04;
  const grown = glide(t, [[p.inside + 0.5, 0], [go - 0.12, 0.86], [go, 1]]);
  const run = Math.max(0, t - go);
  const fallen = 800 * run * run;
  const r = 13.5 * grown ** 0.7;
  const long = mix(1.05, 1.75, smooth(0.55, 1, grown)) * mix(1, 0.8, smooth(0.02, 0.3, run)); // it gets longer before it lets go, then round again
  return { y: CORNER[1], grown, run, fallen, r, long, cx: CORNER[0] + 0.4 * r, cy: CORNER[1] - 2 + fallen + (long - 0.45) * r };
}
/** The camera falls after the drop and draws back while it does so */
function follow(t, p, view) {
  const { run, fallen } = dropAt(t, p);
  if (run <= 0) return view;
  return { x: view.x, y: view.y + fallen * smooth(0.02, 0.56, run), zoom: Math.exp(mix(Math.log(view.zoom), Math.log(1.15), smooth(0.03, 0.82, run))) };
}
/** The drop on the screen, for the way into the next picture: it falls on outside the house */
export function dropOnScreen(t, p) {
  const { cx, cy, r } = dropAt(t, p);
  const [x, y, k] = lens(weekendView(t, p)).on(DEEP.sofa, [cx, cy]);
  return { x, y, r: r * k };
}
/** Where the front edge of the attic floor is on the screen at time t, and how many px a px of the set has there. at(x) = where x of the set lies on it */
export function edgeOfFloor(t, p) {
  const cam = lens(weekendView(t, p));
  const front = -1.15; // metres, just before the rug
  if (cam.away + front < 0.12) return { y: 1e5, k: 1, at: () => 0 }; // the camera is still further inside
  const [, y, k] = cam.on(front, [0, FLOOR]);
  return { y, k, at: (x) => cam.on(front, [x, FLOOR])[0] };
}
function drop(c, t, p) {
  const { y, grown, run, fallen, r, long, cx, cy } = dropAt(t, p);
  if (grown <= 0) return;
  const [base, lit, dark] = ICE.orange;
  const neck = fallen > 0 ? 0 : 1;
  const top = fallen > 0 ? cy - (long + 0.5 * smooth(0.02, 0.2, run)) * r * 1.18 : y - 9;
  halo(c, cx, cy, 5.5 * r, '#ffb14e', 0.55 * grown, { grain: 0.2 });
  form(c, (q) => {
    const w = neck ? mix(0.8, 0.34, smooth(0.6, 1, grown)) * r : 0;
    q.moveTo(cx - w, top);
    q.bezierCurveTo(cx - w, mix(top, cy, 0.5), cx - r, cy - 0.7 * r, cx - r, cy + 0.02 * r);
    q.arc(cx, cy, r, Math.PI, 0, true);
    q.bezierCurveTo(cx + r, cy - 0.7 * r, cx + w, mix(top, cy, 0.5), cx + w, top);
    q.closePath();
  }, base, sh(cx + r, cy + 0.8 * r, cx - 0.3 * r, cy - 0.2 * r, dark, 0.7), orb(cx - 0.25 * r, cy + 0.1 * r, 1.1 * r, lit, 0.95));
  form(c, (q) => q.ellipse(cx - 0.42 * r, cy - 0.28 * r, 0.16 * r, 0.3 * r, 0.5, 0, 7), rgba('#ffffff', 0.9));
}

/** "a little over a week before": the snow outside the window flies back up into the sky, then it falls again */
function snowOutside(t, p) {
  const clock = (when) => when - 14 * smooth(p.in + 0.3, p.name - 0.2, when);
  return { clock: clock(t), tempo: (clock(t + 0.01) - clock(t - 0.01)) / 0.02 };
}

/** The room with everybody in it, seen by `cam`. While the camera only drifts the grain keeps its scale */
export function weekend(ctx, t, s, cam) {
  const p = weekendPlan(s);
  evenGrain(weekendView(t, p, true).zoom, weekendView(t, p).zoom, () => attic(ctx, t, p, cam));
}
function attic(ctx, t, p, cam) {
  const now = hands(t, p);
  const on = (deep, draw) => { const m = cam.layer(deep); ctx.save(); ctx.transform(...m); withUnit(m[0], () => draw(ctx)); ctx.restore(); };
  const small = t > p.pops ? smallArm(t, p, now.offer) : null;
  const cyan = glide(t, [[p.machine - 0.3, 0], [p.machine + 0.5, 1]]);
  // the rabbit goes under the blankets as well: a small hand comes out behind it and pulls it in
  const pulled = s2(lin(p.kid + 0.42, p.kid + 0.95, t));
  const reach = s2(lin(p.kid - 0.05, p.kid + 0.36, t));
  room(ctx, t, cam, {
    snow: snowOutside(t, p), more: (c, window) => machineOutside(c, t, p, window), cyan, up: 10 * reach * (1 - pulled),
    onWall: (c) => onTheWall(c, t, cam, p),
    behind: (c) => withUnit(cam.layer(0)[0], () => {
      if (pulled >= 1) return;
      const [x, y] = [mix(1010, 1052, pulled), 476 + 150 * pulled ** 1.3];
      rabbit(c, x, y, 0.74, { ear: 0.7 * lin(0.05, 0.4, pulled), turn: 0.34 * pulled });
      if (reach <= 0) return;
      const palm = [mix(1096, 1052, reach) + (x - 1010), mix(560, 432, reach) + (y - 476)];
      fullArm(c, PYJAMA, [1150, 600], palm, { pose: mixPose(POSE.reach, POSE.grip, smooth(0.7, 1, reach)), side: 'left', yaw: 180, pitch: 6, roll: -58 }, { elbow: [1142, 520], size: 78, wide: [34, 32, 24], sun: [0.9, -0.2], shine: 0.9, shade: 0.7 });
    }),
  });
  on(DEEP.sofa, (c) => {
    underneath(c, 2130, FLOOR + 6, 460, '#150a30', 0.62, 0.12);
    underneath(c, KITCHEN.x + 165, FLOOR + 2, 240, '#150a30', 0.6, 0.1);
    toyKitchen(c, t, 1 - 0.75 * smooth(p.inside + 0.1, p.inside + 1.0, t));
    glassOfSticks(c, 6, (i) => falling(i, t, p, now.offer));
    pot(c, t);
    let hold;
    scaled(c, HIM.x, FLOOR, HIM.k, (q) => { hold = man(q, t, p, now); });
    const inPot = [POT.x + 12, POT.y - 40];
    if (now.spoon > 0) spoon(c, inPot, [inPot[0] + 30, inPot[1] - 92], now.spoon);
    if (cyan > 0) halo(c, LANTERN.x, LANTERN.y - 700, 1500, P.c2, 0.16 * cyan, { grain: 0.4 });
    // what his near hand holds, then the small hand that takes one of them, last his own arm
    const [nx, ny] = now.near;
    if (now.holds === 'spoon' && now.spoon < 1) spoon(c, [POT.x + 8 + 0.6 * (nx - POT.x - 16), POT.y - 34], [nx + 8.4, ny - 64.4], 1 - now.spoon);
    if (now.holds === 'popsicles') for (const { tone, angle } of fan(t, p, now.alone).toReversed()) scaled(c, nx, ny, 1, (q) => popsicle(q, tone, { glow: 0.85, melt: tone === 'orange' ? now.alone : 0 }), angle);
    if (small) reachingOut(c, t, small);
    scaled(c, HIM.x, FLOOR, HIM.k, (q) => nearArm(q, now, hold));
    drop(c, t, p);
  });
  // the small table is before the head of the sofa. As soon as the camera is with him it is out of the picture, and it stays away: from the machine on only a slice of its glass would stand at the edge
  if (t < p.spent + 1) on(DEEP.table, (c) => smallTable(c, t, glide(t, [[p.name, 0.16], [p.fever, 0.24], [p.fever + 0.55, 0.78], [p.spent, 0.8]])));
}
