// H.01 to H.03 in one take through your kitchen: he stands at your stove, his hand comes down beside your cup, the drawer that always sticks, the pan on the flame.
import { at, bk, c3o, even, form, glide, halo, kf, lin, clamp, mix, orb, orbIn, osc, P, personS, ring, s2, scaled, sh, spring, stage, W, xo } from '../../../../bausatz/index.mjs';
import { arm, bone, capsule, CAST, giant, GOLD, handT, matter, oval, part, SHELL, shellBetween, skillet } from './signs.mjs';
import { dust, drawerBar, giantShadow, HOME, homeFloor, homeWall, moonPatch, onTheWorktop, worktop } from './hook-home.mjs';
import { crown, curl, dinner, flame, hob, panTop, sizzle, stoveBlock } from './hook-stove.mjs';

const GIANT = { X: 2.8, tall: 7.12 };
const YOU = { X: 0.95, tall: 1.66 };
/** The giant before the flame is on: a dark body with a thin edge of moonlight */
const NIGHT = { shell: matter('#1f2862', '#6f87dc', '#0d133f', '#cfdcff'), joint: matter('#0a0e30', '#2d3d8a', '#050820', '#5f78cc') };

const GO = [4.95, 6.8]; // from the giant to your worktop
const SINK = [7.62, 8.3]; // under its edge to the drawer
function homeCamera(t) {
  const far = (1 - lin(0, 3, t)) ** 2; // the film begins in motion: we are already coming nearer in the very first frame
  const K = Math.exp(glide(t, [[0, Math.log(88)], [GO[0], Math.log(94)], [GO[1], Math.log(640)], [SINK[0], Math.log(690)], [SINK[1], Math.log(1660)], [10.6, Math.log(1740)]]) - 0.1 * far);
  const go = s2(lin(...GO, t));
  const sink = s2(lin(...SINK, t));
  const x = mix(mix(-0.25 * far, -0.16, go) + 0.09 * s2(lin(GO[1] - 0.4, SINK[0] + 0.2, t)), HOME.sticky, sink);
  const h = mix(mix(1.35, 1.5, go), 1.02, sink);
  const jolt = 9 * ring(t - 6.93, 7, 8);
  return stage({ x, h, d: 1700 / K - HOME.front, yh: mix(mix(711, 312, go), -20, sink) + jolt, f: 1700 });
}

/** H.01: he stands at your stove, the flame shapes him, his eye opens */
function atTheStove(ctx, S, t, s) {
  const [spark, just, moment] = [s.w('robots'), s.w('just'), s.w('moment')];
  const fire = at(t, spark - 0.05, 0.42, c3o);
  const burst = 1 + 0.9 * Math.exp(-5 * Math.max(0, t - spark)) * lin(spark - 0.05, spark + 0.08, t);
  const burn = fire * (1 + 0.04 * Math.sin(t * 6.3) + 0.03 * Math.sin(t * 9.7));
  const [gx, gy] = S.pt(GIANT.X, 0, 0);
  const gh = GIANT.tall * S.k(0);
  const size = gh / 840;
  // he shakes the pan once, slowly: a heavy push and the way back
  const push = kf(t, [[just - 0.25, 0], [just + 0.25, -16, s2], [just + 0.62, 30, s2], [just + 1.25, 0, s2]]);
  // in the first second he lowers the pan over the burner
  const rise = 62 * (1 - lin(-0.5, 1.2, t) ** 2) + 3 * ring(t - 1.2, 6, 8);
  const [hx, hy] = [292 + push, -474 - 0.5 * Math.max(0, push) - rise];
  const [px, py] = [gx + (429 + 0.84 * push) * size, gy - (348 + 0.42 * Math.max(0, push) + 0.84 * rise) * size];
  const hop = lin(just + 0.45, just + 1.15, t);
  const flameAt = [px, py + 60 * size];

  moonPatch(ctx, S, { strength: 1 - 0.62 * fire });
  halo(ctx, px, py, 0.62 * gh, P.amber, 0.85 * burn, { grain: 0.5 });
  halo(ctx, px, py + 20, 0.3 * gh, P.g2, 0.6 * burn, { grain: 0.3 });
  giantShadow(ctx, gx - (690 + 12 * Math.sin(t * 2.1)) * size, gy + 60 * size, 1.03 * gh, 0.66 * clamp(burn) * lin(0.6, 1.3, 94 / S.k(HOME.front) + 0.4));
  return {
    front() {
      stoveBlock(ctx, gx + 150 * size, gy - 277 * size, gy, W + 60, { size, fire, lamp: flameAt, burner: gx + 429 * size, sway: osc(t, 1, 2) });
      const click = [1.55, 1.74].reduce((sum, start) => sum + lin(start, start + 0.05, t) * (1 - lin(start + 0.05, start + 0.16, t)), 0); // the lighter clicks twice before it burns
      halo(ctx, gx + 429 * size, gy - 304 * size, 34 * size, P.g1, click, { grain: 0.2 });
      flame(ctx, gx + 429 * size, gy - 310 * size, 150 * size, 80 * size * burst, t, { on: burn });
      skillet(ctx, px, py, 196 * size, {
        lamp: [px, py + 80], hot: 0.9 * burn, angle: -0.0035 * Math.max(0, push),
        over: hop > 0 && hop < 1 ? (c) => [[-24, 34, 5.6], [-9, 52, 7], [6, 44, 6], [19, 58, 6.6], [30, 30, 5]].forEach(([x, high, r], i) => {
          const u = clamp(hop * 1.25 - 0.05 * i);
          if (u < 1) part(c, oval([x + 6 * u, -16 - 4 * high * u * (1 - u)], r, r * 0.66, u * 7 + i), GOLD, [0, 40]);
        }) : null,
      });
      // your long shadow, away from the flame
      const [yx, yy] = S.pt(YOU.X - 0.06 * at(t, spark, 0.5), 0, -0.2);
      form(ctx, even([[yx + 14 * size, yy + 3, 1], [yx - 14 * size, yy - 5, 1], [yx - 200 * size, yy + 14 * size], [yx - 520 * size, yy + 40 * size, 1], [yx - 540 * size, yy + 78 * size], [yx - 200 * size, yy + 34 * size]], 60), null, sh(yx, yy, yx - 560 * size, yy + 50 * size, '#050820', 0.85 * fire));
      const opened = lin(moment, moment + 0.34, t);
      const turn = s2(lin(moment + 0.42, moment + 1.5, t));
      const spots = giant(ctx, gx, gy, gh, {
        who: shellBetween(NIGHT, SHELL.flame, fire), lamp: fire > 0.02 ? [px, py + 90 * size] : [gx - 700, gy - 900], t, eye: opened >= 1 ? 1 : 0, look: 1 - 0.62 * turn, nod: -0.1 * turn, near: { to: [hx, hy] },
        apron: '#1c1f52', light: fire > 0.02 ? { wrap: 0.56, edge: 0.07, dark: 0.5 } : { wrap: 0.22, edge: 0.05, dark: 0.6 },
      });
      if (opened > 0 && opened < 1) opening(ctx, spots.eye, gh / 1000, opened);
      halo(ctx, ...spots.eye, 190 * size * at(t, moment, 0.7), P.g2, 0.9 * at(t, moment, 0.3) * (1 - 0.6 * lin(moment + 0.5, moment + 1.2, t)), { grain: 0.35 });
      curl(ctx, px + 6 * size, py - 46 * size, 430 * size, t, { strength: at(t, spark + 0.25, 0.9, s2) });
      personS(ctx, yx, yy, YOU.tall * S.k(-0.2), { ...CAST.you, t, nod: 1, lean: 0.5 * at(t, spark, 0.35) - 0.3 * lin(spark + 0.5, spark + 1.4, t), l: 1 - fire, r: 0.3 + 0.7 * fire, front: fire });
    },
  };
}
/** H.02: his hand, as large as a car beside your cup, comes down on the edge */
function hisHand(ctx, S, t, s, hit) {
  const unit = (S.k(HOME.front) * GIANT.tall) / 1000; // px per unit of his body
  const down = lin(-0.95, 0, hit);
  const off = lin(SINK[0] + 0.05, SINK[1], t) ** 1.6; // it lifts off to the right when the look goes down
  const [x, y] = S.pt(mix(1.75, 1.0, s2(down)) + 0.5 * off, HOME.top + 0.135 + 0.85 * (1 - down ** 2.2) + 0.75 * off, HOME.front);
  const settle = 0.012 * S.k(HOME.front) * ring(hit, 3, 6);
  const from = [x + 260 * unit, y - 330 * unit];
  arm(ctx, from, [x, y + settle], { bend: -1, pose: 'rest', angle: Math.PI + 0.1 * (1 - down) }, { who: SHELL.flame, lamp: [2300, 260], upper: 212 * unit, fore: 244 * unit, thick: 1.34 * unit, palm: 0.8 * unit, mirror: true, light: { wrap: 0.5, edge: 0.05 } });
}
/** His eye opens like a lid: a golden slit that grows round. u 0..1 */
function opening(ctx, [x, y], size, u) {
  const open = xo(u);
  scaled(ctx, x, y, size, (c) => form(c, oval([0, 0], 13, Math.max(0.6, 18 * open), 0.4), P.g1, orb(0, 0, 17, P.g0, open, 1.4)));
}


// ── H.03: the drawer ──
/** How the drawer stands: out, skew. It gives a little, sticks, bangs open, hangs askew until he taps it level */
function sticking(t, s) {
  const [yanks, open, always, sticks] = [s.w('yanks'), s.w('open'), s.w('always'), s.w('sticks')];
  const caught = kf(t, [[yanks - 0.06, 0], [yanks + 0.05, 0.1, xo], [yanks + 0.2, 0.07, s2], [open - 0.04, 0.09]]);
  const bang = 1.22 * spring(t - open + 0.03, 2.6, 6);
  const out = t < open - 0.03 ? caught : 0.09 + bang - 0.12 * at(t, always, 0.12) + 0.05 * ring(t - always, 9, 6);
  const skew = 0.05 * at(t, yanks, 0.08) * (1 - at(t, open, 0.12)) - 0.042 * bk(lin(open + 0.08, open + 0.4, t), 2.2) + 0.012 * ring(t - always, 8, 5) + 0.042 * at(t, sticks + 0.02, 0.1) - 0.008 * ring(t - sticks - 0.05, 9, 7);
  return { out, skew, shake: 7 * (ring(t - yanks, 11, 9) + 1.4 * ring(t - open, 8, 7) + 0.6 * ring(t - sticks - 0.03, 9, 9)) };
}
/** One finger of the giant from above: joints in px, r = half its width */
function finger(ctx, joints, r, lamp) {
  joints.slice(0, -1).forEach((from, i) => part(ctx, capsule(from, joints[i + 1], r * 0.78), SHELL.flame.joint, lamp, { edge: 0.2 }));
  joints.slice(1).forEach((to, i) => part(ctx, bone(joints[i], to, r * (1 - 0.04 * i), r * (0.96 - 0.04 * i), i === joints.length - 2), SHELL.flame.shell, lamp, { edge: 0.06, wrap: 0.5 }));
}
/** The drawer close by, the finger that opens it, what lies in it */
function theDrawer(ctx, S, t, s) {
  const [yanks, open, sticks, finds] = [s.w('yanks'), s.w('open'), s.w('sticks'), s.w('finds')];
  const { out, skew } = sticking(t, s);
  const w = 0.69 * S.k(HOME.front - 0.02);
  const [dx, dy] = S.pt(HOME.sticky, 0.745, HOME.front - 0.02);
  const px = w / 100;
  const lamp = [2300, 100];
  dust(ctx, dx, dy + 120, w * 0.6, t - open, lamp);
  // two fingers come over the edge, hook the bar, pull, let go; at “sticks” one taps the hanging corner
  const bar = [dx, dy + (26 * out - 1.6 * (1 + 0.32 * out)) * px];
  const grown = 1 + 0.2 * out;
  const inReach = s2(lin(SINK[0] + 0.1, yanks - 0.08, t)) - s2(lin(open + 0.3, open + 0.85, t));
  if (inReach > 0) {
    const away = 1 - inReach;
    for (const [side, low, thick] of [[104, 27, 76], [-74, 36, 82]]) { // the farther one first, a little shorter
      const tip = [bar[0] + side * grown + 380 * away, bar[1] + low - 1500 * away]; // all the way out of the picture
      finger(ctx, [[tip[0] + 250, tip[1] - 900], [tip[0] + 74 + 40 * away, tip[1] - 330 * grown], [tip[0], tip[1] - 36]], thick * grown, lamp);
    }
    drawerBar(ctx, dx, dy, w, { out, skew, lamp });
  }
  const tap = s2(lin(sticks - 0.42, sticks + 0.02, t)) - s2(lin(sticks + 0.14, sticks + 0.62, t));
  if (tap > 0) {
    const tip = [dx + 470 + 200 * (1 - tap), dy + 26 * out * px - 200 - 1300 * (1 - tap)];
    finger(ctx, [[tip[0] + 330, tip[1] - 800], [tip[0] + 90, tip[1] - 300], [tip[0], tip[1] - 34]], 98, lamp);
  }
  return finds;
}

/** What lies in it, in units of the drawer: nested pans, a pot lid, and all of it slides when the drawer does */
function inTheDrawer(c, t, s, h) {
  const slip = 5 * ring(t - s.w('open'), 5, 5) - 3 * at(t, s.w('always'), 0.14) + 1.5 * ring(t - s.w('sticks'), 7, 7);
  const lamp = [150, -60];
  const sweep = lin(s.w('finds') - 0.1, s.w('pans') + 0.15, t);
  panTop(c, -34 + slip, 0, 15, { tilt: 0.34, turn: 2.7, handle: 0.9, lamp, sweep: clamp(sweep * 1.4 - 0.4) || -1 });
  panTop(c, 36 + slip * 0.6, -2, 13, { tilt: 0.34, handle: 0, lamp, sweep: sweep * 1.4 });
  if (t < s.w('pans') + 0.02) panTop(c, ...PAN.at, PAN.r, { tilt: PAN.tilt, turn: PAN.turn, handle: 0.95, lamp, sweep: lin(s.w('finds') - 0.1, s.w('pans') + 0.35, t) || -1 });
}
/** Where the big pan lies in the drawer, in units of the drawer */
const PAN = { at: [3, -6.4], r: 25.5, tilt: 0.3, turn: 0.05 };
/** H.03, what he finds and cooks: the pan leaves the drawer and lands on the flame, and we look straight down on it */
function thePan(ctx, S, t, s) {
  const [finds, pans, cooks, meal] = [s.w('finds'), s.w('pans'), s.w('cooks'), s.w('dinner')];
  const lift = s2(lin(pans + 0.02, cooks - 0.02, t));
  const { out } = sticking(t, s);
  const px = (0.69 * S.k(HOME.front - 0.02)) / 100;
  const [dx, dy] = S.pt(HOME.sticky, 0.745, HOME.front - 0.02);
  const inner = mix(-15, 26 * out - 17 * (1 + 0.32 * out) + 1, 0.55); // the middle of the tray, as in drawer()
  const landed = t - cooks;
  const dip = 0.03 * ring(landed, 4, 7);
  const arc = Math.sin(Math.PI * lift);
  const x = mix(dx + PAN.at[0] * px, 1130, lift) + 70 * arc;
  const y = mix(dy + (inner + PAN.at[1]) * px, 520, lift) - 120 * arc;
  const r = mix(PAN.r * px, 318, lift) * (1 + 0.2 * arc - dip);
  const tilt = mix(PAN.tilt, 1, s2(lin(0.1, 0.9, lift)));
  const turn = mix(PAN.turn, 0.52, lift);
  const hop = lin(meal - 0.12, meal + 0.62, t);
  const lamp = [mix(2300, x - 500, lin(0.3, 0.8, lift)), mix(100, y - 900, lift)];
  const hot = at(t, cooks, 0.3);
  if (t >= pans + 0.02) {
    if (arc > 0.01) form(ctx, oval([x - 40 * lift, y + mix(60, 46, lift) + 110 * arc], r * 1.25, r * 1.25 * tilt), null, orbIn(x - 40 * lift, y + 110 * arc + 50, r * 1.25, '#050820', 0.9 * arc));
    if (landed > -0.1) crown(ctx, x, y, r * 0.98, 74 * (1 + 0.7 * Math.exp(-5 * Math.max(0, landed))), t, { on: at(t, cooks - 0.04, 0.2) });
    panTop(ctx, x, y, r, { tilt, turn, handle: 0.95, lamp, hot, sweep: lin(finds - 0.1, pans + 0.35, t), food: (c) => {
      dinner(c, t, { hop, fall: lin(cooks - 0.3, cooks + 0.2, t) });
      sizzle(c, t, { strength: hot });
    } });
  }
  // his hand has the handle: from the right edge, then from the lower right
  const grip = s2(lin(finds + 0.02, pans, t));
  if (grip > 0) {
    const size = mix(3.3, 2.75, lift);
    const [hx, hy] = [Math.cos(turn), Math.sin(turn) * tilt];
    const reach = r * 1.6 + 112 * size + 700 * (1 - grip);
    handT(ctx, x + hx * reach + 10 * hy * size, y + hy * reach - 30 * (1 - lift), size, { who: SHELL.flame, pose: 'grab', angle: Math.PI + Math.atan2(hy, hx), lamp, arm: 420, armR: [33, 62], mirror: true, light: { edge: 0.05, wrap: 0.45 } });
  }
  return lift;
}

const homeTake = {
  id: 'H.01',
  draw(ctx, t, s) {
    const S = homeCamera(t);
    const [pans, cooks] = [s.w('pans'), s.w('cooks')];
    const over = s2(lin(pans + 0.06, cooks - 0.1, t)); // the look goes up over the edge until the stove lies straight below
    ctx.save();
    ctx.translate(0, 1100 * over + (t > SINK[1] ? sticking(t, s).shake : 0));
    if (over < 1) {
      const fire = at(t, s.w('robots') - 0.05, 0.42, c3o);
      homeWall(ctx, S);
      const near = S.d > 0.6 ? atTheStove(ctx, S, t, s) : null;
      const hit = t - s.w('counter') - 0.02;
      const { out, skew } = sticking(t, s);
      worktop(ctx, S, { t, fire, light: near ? null : [2300, 260], sticky: { out, skew, inside: (c) => inTheDrawer(c, t, s) }, on: (c, lamp) => onTheWorktop(c, S, { t, lamp, hit, fire }) });
      if (t > GO[0] + 0.9 && t < SINK[1]) hisHand(ctx, S, t, s, hit);
      if (t > SINK[0]) theDrawer(ctx, S, t, s);
      if (near) {
        const [gx, gy] = S.pt(GIANT.X, 0, 0);
        homeFloor(ctx, S, { fire, pool: [gx - 50, gy + 10], size: S.k(0) / 118 });
        near.front();
      }
    }
    ctx.restore();
    if (over > 0) {
      ctx.save();
      ctx.translate(0, 1100 * (over - 1));
      ctx.beginPath();
      ctx.rect(-80, -80, W + 160, 1100 + 80 + mix(0, 200, over));
      ctx.clip();
      hob(ctx, { fire: at(t, cooks - 0.04, 0.3) });
      ctx.restore();
    }
    if (t > s.w('finds') - 0.4) thePan(ctx, S, t, s);
  },
};

export default homeTake;
