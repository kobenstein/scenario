// The machine of this film: a cyan turbine. As high as a house, as small as a plate on a desk, or as the engine of a plane.
import { art, form, halo, mix, orb, orbIn, P, prng, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { hoop } from './ring.mjs';

const TURN = 2 * Math.PI;
const SIZE = 1040;
const MID = SIZE / 2;
const BLADES = 18;
const ROOT = 112; // where a blade leaves the hub
const TIP = 438;

/** One blade as an outline, first its leading edge from the hub to the tip, then the other one back */
function blade(start) {
  const steps = 12;
  const edge = (offset) => Array.from({ length: steps + 1 }, (_, i) => {
    const share = i / steps;
    const radius = mix(ROOT, TIP, share);
    const angle = start - 0.62 * share ** 1.25 + offset * (1 - 0.18 * share);
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
  const lead = edge(0);
  const trail = edge((TURN / BLADES) * 0.94);
  return { outline: [...lead, ...trail.reverse()], lead, middle: lead[7] };
}

const blades = () => art('turbine blades', SIZE, SIZE, (c) => {
  c.translate(MID, MID);
  form(c, hoop(0, 0, TIP + 6, 40), P.c5, orb(0, 0, 400, P.c4, 0.9));
  for (let i = 0; i < BLADES; i++) {
    const start = (i / BLADES) * TURN;
    const { outline, lead } = blade(start);
    const [from, to] = [lead[8], outline[outline.length - 9]];
    const beyond = (share) => [mix(from[0], to[0], share), mix(from[1], to[1], share)];
    form(c, outline, P.c3,
      sh(...beyond(1.02), ...beyond(0.3), P.c5, 0.95),
      sh(...beyond(-0.03), ...beyond(0.46), P.c1, 0.95),
      orb(0, 0, 300, P.c1, 0.5));
  }
}, 2);

/** The same blades while they fly round: a soft disc with the grain running in circles */
const spinning = () => art('turbine blur', SIZE, SIZE, (c) => {
  c.translate(MID, MID);
  form(c, hoop(0, 0, TIP + 6, 40), P.c3, orbIn(0, 0, TIP + 8, P.c5, 0.8), orb(0, 0, 390, P.c2, 0.75), orb(0, 0, 250, P.c1, 0.7));
  const random = prng(33);
  c.lineCap = 'round';
  for (let i = 0; i < 210; i++) {
    const radius = mix(ROOT, TIP, random());
    const start = random() * TURN;
    c.lineWidth = 1.5 + 4 * random();
    c.strokeStyle = rgba(random() < 0.55 ? P.c1 : P.c5, 0.1 + 0.16 * random());
    c.beginPath();
    c.arc(0, 0, radius, start, start + 0.35 + 1.1 * random());
    c.stroke();
  }
}, 2);

const hub = () => art('turbine hub', 280, 280, (c) => {
  c.translate(140, 140);
  form(c, hoop(0, 0, 124, 0.1), P.c4, orbIn(0, 0, 126, P.c5, 0.9), orb(-22, -30, 120, P.c2, 0.95), orb(-34, -46, 62, P.c0, 0.9));
}, 2);
/** The white spiral that every engine has on its hub: it shows how fast it turns */
const spiral = () => art('turbine spiral', 280, 280, (c) => {
  c.translate(140, 140);
  const steps = 60;
  const line = Array.from({ length: steps + 1 }, (_, i) => {
    const share = i / steps;
    return { angle: share * 1.42 * TURN, radius: 12 + 88 * share, half: 1.6 + 6.5 * Math.sin(Math.PI * Math.min(1, share * 1.12)) };
  });
  const at = ({ angle, radius }, more) => [(radius + more) * Math.cos(angle), (radius + more) * Math.sin(angle)];
  form(c, [...line.map((point) => at(point, point.half)), ...line.toReversed().map((point) => at(point, -point.half))], P.c0);
}, 2);
/** The hub stands still in the light, only its spiral turns */
function drawHub(c, turn) {
  c.drawImage(hub(), -140, -140, 280, 280);
  c.save();
  c.rotate(turn);
  c.drawImage(spiral(), -140, -140, 280, 280);
  c.restore();
}

const cowling = () => art('turbine cowling', SIZE, SIZE, (c) => {
  form(c, hoop(MID, MID, 500, TIP), '#0d4a66', sh(MID + 370, MID + 380, MID - 20, MID - 40, P.c5, 0.95), sh(MID - 360, MID - 400, MID + 110, MID + 120, P.c2, 0.85));
  form(c, hoop(MID, MID, 500, 484), P.c3, sh(MID + 330, MID + 340, MID - 80, MID - 80, P.c5, 0.9), sh(MID - 330, MID - 400, MID + 220, MID + 220, P.c0, 0.95));
  form(c, hoop(MID, MID, TIP + 12, TIP), P.c1, sh(MID, MID - 450, MID, MID + 160, P.c4, 0.8), sh(MID, MID + 450, MID, MID + 40, P.c0, 0.85));
}, 2);

/** Rotation of a turbine that starts at `start` and needs `ramp` seconds to reach `speed` (radians per second) */
export function spin(t, start = -1e3, speed = 5, ramp = 1.2) {
  if (start < -999) return t * speed;
  const run = t - start;
  if (run <= 0) return 0;
  return run < ramp ? (speed * run * run) / (2 * ramp) : speed * (run - ramp / 2);
}

/**
 * The turbine from the front, (x, y) = its middle, r = its outer radius in px.
 * turn = rotation in radians (see spin), blur 0..1 = 0 single blades … 1 a flying disc, lit 0..1 = how much light comes out of it
 * squash = 1 from the front … 0 from the side, lean = rotation of that ellipse, deep = px, how thick its housing is when we see it from the side
 */
export function turbine(ctx, x, y, r, { turn = 0, blur = 0.35, lit = 1, squash = 1, lean = 0, deep = 0, glow = 0.6 } = {}) {
  if (glow > 0 && lit > 0) halo(ctx, x, y, r * 1.75, P.c2, 0.55 * glow * lit);
  scaled(ctx, x, y, r / 500, (c) => {
    if (deep) { // the housing goes back from us
      const back = (deep * 500) / r;
      form(c, (q) => {
        q.ellipse(back, 0, 500 * squash, 500, 0, -Math.PI / 2, Math.PI / 2);
        q.lineTo(0, 500);
        q.ellipse(0, 0, 500 * squash, 500, 0, Math.PI / 2, -Math.PI / 2, true);
        q.closePath();
      }, '#0b3a55', sh(0, 470, 0, -120, P.c5, 0.95), sh(0, -505, 0, -300, P.c2, 0.7));
    }
    c.scale(squash, 1);
    c.save();
    c.rotate(turn);
    c.drawImage(blades(), -MID, -MID, SIZE, SIZE);
    if (blur > 0) {
      c.globalAlpha *= blur;
      c.drawImage(spinning(), -MID, -MID, SIZE, SIZE);
    }
    c.restore();
    if (lit < 1) form(c, hoop(0, 0, TIP + 4, 0.1), rgba('#041526', 0.78 * (1 - lit)));
    c.drawImage(cowling(), -MID, -MID, SIZE, SIZE);
    drawHub(c, turn);
    if (lit < 1) form(c, hoop(0, 0, 500, 0.1), rgba('#041526', 0.35 * (1 - lit)));
    if (lit > 0) halo(c, 0, 0, 430, P.c1, 0.42 * lit, { grain: 0.5 });
  }, lean);
}

/**
 * The turbine laid into any tilted circle: middle and the two half axes on the screen, [x, y] each. For engines and for turbines that stand at an angle.
 */
export function turbineInto(ctx, [x, y], [ax, ay], [bx, by], { turn = 0, blur = 0.6, lit = 1 } = {}) {
  const r = Math.max(Math.hypot(ax, ay), Math.hypot(bx, by));
  if (r < 1) return;
  if (r < 9) { // far away it is only a cyan point
    form(ctx, (c) => c.ellipse(x, y, Math.hypot(ax, ay), Math.hypot(bx, by), Math.atan2(ay, ax), 0, 7), P.c2);
    return;
  }
  ctx.save();
  ctx.transform(ax / 500, ay / 500, bx / 500, by / 500, x, y);
  ctx.save();
  ctx.rotate(turn);
  ctx.drawImage(blades(), -MID, -MID, SIZE, SIZE);
  ctx.globalAlpha *= blur;
  ctx.drawImage(spinning(), -MID, -MID, SIZE, SIZE);
  ctx.restore();
  ctx.drawImage(cowling(), -MID, -MID, SIZE, SIZE);
  drawHub(ctx, turn);
  ctx.restore();
  if (lit > 0) halo(ctx, x, y, r * 1.5, P.c2, 0.5 * lit);
}
