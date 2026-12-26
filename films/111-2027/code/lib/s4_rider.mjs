// Somebody who rides on a horse of s4_horse.mjs and waits, a receiver at the ear (4.42 to 4.44). Seen from any side. And how he gets off.
// Places in the frame of the horse in metres: [forward, up, outward]. Places on the body in units of the kit (1000 = height): [forward, up, left], turned with him.
import { collar, coatBody, coatCut, HIP, hoodBehind, neckline } from '../../../../bausatz/coat.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { clamp, form, glide, limb, lin, mix, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { breath, handShape, headF, SHOE_SIDE } from '../../../../bausatz/person-parts.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { together } from './eye.mjs';
import { fullArm } from './s3_teile.mjs';
import { facesUs, POLE, SADDLE, tube } from './s4_horse.mjs';

const { PI } = Math;
const QUARTER = PI / 2;
const TALL = 1.72;
const SEAT = -0.12; // so far behind the middle of the horse
const STAND = 0.815; // height of his hips when he stands
/** Where the little telephone hangs on the pole */
export const BOX = [POLE, 2.02, 0];
export const CREAM = '#f3ead2';
const SHADE = '#8a6a86';

const wrap = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));
const blend = (from, to, share) => from.map((value, i) => mix(value, to[i], share));
/** The angle from which we see him: 0 = he looks at us, a quarter turn = to the right. twist = how far he turns towards the outside */
function seenAngle(see, at, twist) {
  const [here, ahead] = [at([SEAT, 1.5, 0]), at([SEAT + 0.1, 1.5, 0])];
  const heading = Math.atan2(ahead[0] - here[0], here[2] - ahead[2]);
  return wrap(heading + Math.atan2(here[0] - see.at[0], here[2] - see.at[2]) - twist);
}
/** His hips on the way from the saddle to the deck: a little up, then down in front of the horse. off 0..1 is time, squat 0..1 = how deep his knees give way */
const hipsAt = (off, squat, landing) => [mix(SEAT, landing, s2(lin(0.05, 0.9, off))), glide(off, [[0, SADDLE + 0.03], [0.3, SADDLE + 0.12], [1, STAND]]) - 0.15 * squat, 0.6 * s2(lin(0.05, 0.85, off))];

/** One leg. side 1 = the outward one, it lies on our side of the horse · standing 0..1 = from the stirrup to the deck */
function leg(ctx, see, at, side, look, light, hips, standing, squat) {
  const [base, lit, shadow] = look.legs;
  const rides = [[SEAT + 0.02, SADDLE + 0.02, side * 0.1, 0.1], [SEAT + 0.34, SADDLE - 0.16, side * 0.29, 0.078], [SEAT + 0.24, SADDLE - 0.42, side * 0.315, 0.058], [SEAT + 0.16, SADDLE - 0.62, side * 0.31, 0.046]];
  const f = hips[0] - 0.085 * side; // he has turned to the outside, so his right leg is behind now
  const stands = [[f, hips[1] - 0.02, hips[2], 0.1], [f - 0.05 * squat * side, 0.5 - 0.06 * squat, hips[2] + 0.02 + 0.16 * squat, 0.076], [f, 0.28, hips[2] + 0.04 * squat, 0.056], [f, 0.1, hips[2], 0.046]];
  const bones = rides.map((point, i) => blend(point, stands[i], standing));
  const outlines = tube(see, at, bones, 4);
  const xs = outlines.flat().map(([x]) => x);
  const [, y, k] = see(at(bones[1]));
  form(ctx, together(outlines), base, sh(Math.min(...xs) - 1, y, Math.min(...xs) + 0.07 * k, y, lit, 0.8 * light.l), sh(Math.max(...xs) + 1, y, Math.max(...xs) - 0.07 * k, y, lit, 0.8 * light.r), sh(0, y - 0.24 * k, 0, y + 0.02 * k, shadow, 0.9));
  const ankle = bones[3];
  const [heel, toe] = [see(at([ankle[0] - 0.03 * (1 - standing), ankle[1] - 0.08, ankle[2]])), see(at([ankle[0] + mix(0.19, -0.02 * side, standing), ankle[1] - 0.08, ankle[2] + mix(0.02, 0.22, standing)]))];
  const across = clamp((toe[0] - heel[0]) / (0.22 * k), -1, 1); // the shoe gets short when it points at us
  const size = (TALL * k) / 1000;
  form(ctx, SHOE_SIDE.map(([x, sy]) => [heel[0] + 0.045 * k * across + x * size * (Math.abs(across) < 0.5 ? 0.5 * Math.sign(across || 1) : across), heel[1] + (sy + 12) * size]), look.shoe);
}
/** A receiver: bar = [ear, middle, mouth], inside = on which side the head is */
export function receiver(c, bar, inside = 1, size = 1) {
  const cap = ([x, y], tilt) => form(c, (q) => q.ellipse(x + 9 * inside * size, y, 25 * size, 19 * size, tilt * inside, 0, 7), CREAM, sh(x + 28 * size, y, x - 6 * size, y, SHADE, 0.6));
  form(c, limb(bar, [16 * size, 11 * size, 16 * size], 24), CREAM, sh(bar[1][0] + 16 * size, 0, bar[1][0] - 8 * size, 0, SHADE, 0.6));
  cap(bar[0], 0.25);
  cap(bar[2], -0.25);
}
/** The curly cord between two points. hang = how deep it sags, thick = its line, all in the units of c */
export function cord(c, [ax, ay], [bx, by], hang, thick, coils = 15) {
  const count = coils * 8;
  const way = (u) => [mix(ax, bx, u), mix(ay, by, u) + hang * 4 * u * (1 - u)];
  c.save();
  c.beginPath();
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const [x, y] = way(u);
    const wide = 2.6 * thick * Math.min(1, 6 * u, 6 * (1 - u));
    c.lineTo(x + wide * Math.cos(2 * PI * coils * u), y + wide * Math.sin(2 * PI * coils * u));
  }
  c.strokeStyle = CREAM;
  c.lineWidth = thick;
  c.lineJoin = 'round';
  c.stroke();
  c.restore();
}
function plainArm(c, look, [ax, ay], [bx, by], [px, py], light, shade) {
  const [coat, coatLit, coatDark] = look.coat;
  const points = limb([[ax, ay], [bx, by], [px, py]], [47, 43, 29], 30);
  const xs = points.map(([x]) => x);
  form(c, points, coat, sh((ax + bx) / 2, Math.max(ay, by, py) + 40, (ax + bx) / 2, Math.min(ay, by, py), coatDark, shade), sh(Math.min(...xs) - 3, by, Math.min(...xs) + 34, by, coatLit, light.l), sh(Math.max(...xs) + 3, by, Math.max(...xs) - 34, by, coatLit, light.r));
}

/**
 * The rider. at = onRing(…) · twist = radians that he turns to the outside · nod −1 … 1, glance = his head on its own, in radians, sag 0..1 = he gets tired
 * off 0..1 = he gets down and stands on the deck in front of the horse, squat = his knees give way, landing = so far ahead of the middle of the horse · rich = real hands and a cord (for you), otherwise simple ones
 * light = { l, r, shade } · part: 'far' = the leg behind the horse, 'near' = everything else
 */
export function rider(ctx, see, at, t, { look, hair = 'short', twist = 0.8, nod = 0, glance = 0, sag = 0, off = 0, squat = 0, landing = SEAT, rich = false, light = {}, part = 'near' } = {}) {
  const lit = { l: light.l ?? 0.6, r: light.r ?? 0.6 };
  const { shade = 0.7 } = light;
  const side = facesUs(see, at) > 0 ? 1 : -1;
  const hips = hipsAt(off, squat, landing);
  const standing = s2(lin(0.1, 0.9, off));
  const farLight = { l: mix(0.2, 1, standing) * lit.l, r: mix(0.2, 1, standing) * lit.r };
  if (part === 'far') return off < 0.3 && leg(ctx, see, at, -side, look, farLight, hips, standing, squat);
  if (off >= 0.3) leg(ctx, see, at, -side, look, farLight, hips, standing, squat);
  leg(ctx, see, at, side, look, lit, hips, standing, squat);
  const free = s2(lin(0, 0.7, off)); // his hands let go
  const a = seenAngle(see, at, twist);
  const seen = seenFrom(a);
  const [sx, sy, k] = see(at(hips));
  const size = (TALL * k) / 1000;
  /** From [forward, up, left] on the body to the picture: x, y, nearness */
  const flat = ([f, u, left]) => [f * Math.sin(a) + left * Math.cos(a), -u, f * Math.cos(a) - left * Math.sin(a)];
  const place = (point) => flat(point).slice(0, 2);
  /** From a place in the frame of the horse to the units of the body */
  const inUnits = (point) => { const [x, y] = see(at(point)); return [(x - sx) / size, HIP + (y - sy) / size]; };
  const cloth = { size: 102, sun: [lit.l > lit.r ? -0.8 : 0.8, -0.6], shine: 0.8, shade };
  scaled(ctx, sx, sy - HIP * size, size, (c) => {
    c.translate(0, HIP);
    c.rotate(0.12 * sag * Math.sin(a));
    c.translate(0, -HIP - breath(t));
    // ── the arm with the receiver ──
    const [ear, chin] = [place([-14 + 10 * sag, 988 - 8 * sag, -76]), place([26 + 14 * sag, 816 - 14 * sag, -84])];
    const middle = [mix(ear[0], chin[0], 0.5) - 9 * Math.cos(a), mix(ear[1], chin[1], 0.5)];
    const phoneNear = Math.sin(a) > -0.05;
    const withReceiver = () => {
      const palm = blend([middle[0] - 8 * Math.cos(a), middle[1] + 6], place([18, 446, -134]), free);
      const [shoulder, elbow] = [place([0, 766, -96]), blend(place([86, 628, -178]), place([6, 606, -138]), free)];
      const phone = () => { if (free <= 0) receiver(c, [ear, middle, chin], Math.abs(Math.cos(a)) * (Math.cos(a) >= 0 ? 1 : -1)); };
      if (rich) {
        const how = { pose: mixPose(POSE.grip, POSE.relaxed, free), side: 'right', ...turnTo(flat(blend([0.1, 0.93, 0.3], [0.08, -1, 0.05], free)), flat(blend([0.25, 0, 0.95], [0.1, 0, 1], free)), 'right'), ...lit, top: 0.4 };
        fullArm(c, look, shoulder, palm, how, { ...cloth, elbow, part: 'upper' });
        phone();
        fullArm(c, look, shoulder, palm, how, { ...cloth, elbow, part: 'below' });
        return;
      }
      plainArm(c, look, shoulder, elbow, [palm[0], palm[1] + 22 * (1 - 2 * free)], lit, shade);
      phone();
      handShape(c, look, ...palm, mix(-QUARTER, QUARTER, free), 1, 1, 0);
    };
    // ── the arm that holds on to the pole ──
    const grip = inUnits([POLE, SADDLE + 0.4, 0]);
    const holderNear = 340 * Math.cos(a) - 190 * Math.sin(a) > 0;
    const withPole = () => {
      const [shoulder, elbow, palm] = [place([0, 766, 96]), blend(place([92, 610, 168]), place([6, 606, 138]), free), blend(grip, place([18, 446, 134]), free)];
      if (rich) {
        const reach = Math.sign(grip[0] - shoulder[0]) || 1;
        const how = { pose: mixPose(POSE.grip, POSE.relaxed, free), side: 'left', ...turnTo(blend([0.5 * reach, -0.62, 0.3], [0, 1, 0.1], free), blend([0.45 * reach, 0.1, -0.85], flat([0.1, 0, -1]), free), 'left'), ...lit, top: 0.4 };
        fullArm(c, look, shoulder, [palm[0] - 4 * reach * (1 - free), palm[1]], how, { ...cloth, elbow });
        return;
      }
      plainArm(c, look, shoulder, elbow, palm, lit, shade);
      handShape(c, look, ...palm, mix(-0.4, QUARTER, free), 1, 1, 0);
    };
    const wire = () => { if (rich && free <= 0) cord(c, chin, inUnits([BOX[0], BOX[1] - 0.09, BOX[2]]), 118, 5); };
    if (!phoneNear) { wire(); withReceiver(); }
    if (!holderNear) withPole();
    hoodBehind(c, look, seen, lit);
    coatBody(c, look, seen, coatCut(0.62 * (1 - standing)), { t, ...lit, shade }); // without sit, because his knees are not under the coat
    if (holderNear) withPole();
    neckline(c, look, seen);
    const turn = wrap(a + glance);
    const behind = Math.abs(turn) > QUARTER;
    c.save();
    c.translate((12 + 16 * sag) * Math.sin(a), -922 + 10 * sag);
    headF(c, look, hair, behind ? Math.sign(turn) : turn / QUARTER, nod - 0.9 * sag, { ...lit, back: behind ? Math.max(0.001, (Math.abs(turn) - QUARTER) / QUARTER) : 0 });
    c.restore();
    collar(c, look, seen, lit);
    if (phoneNear) { wire(); withReceiver(); }
  });
}
