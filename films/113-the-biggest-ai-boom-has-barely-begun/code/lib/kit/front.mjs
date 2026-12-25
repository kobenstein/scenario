// lib/kit/front.mjs · personF(ctx, x, y, h, options): a person from the front (walks towards us, stands, sits) or from behind. (x, y) = the floor between the feet, h = body height.
//   t             breath and small sways · ph, amp: the walk, 1 ph = two steps, amp 0 stands … 1 walks · sit 0 … 1 · lean: units to the side · wind: the coat flares · short 0 … 1: a jacket
//   arms          'down' · 'pocket' · 'reach' the right arm up (raise 0 … 1) · 'up' both arms (raise 0 hanging … 1 over the head, or [left, right] on the screen) · 'none' the scene draws them
//                 'carry' in front of the body (hold 0 hanging … 1 up, wide = width of the thing): the scene draws what he carries
//   turn, nod     the head, −1 … 1 · back 1: from behind, with away .66 … 1 = how far the head has turned from us · hood 0 | 1
//   l, r          light on his left and right edge on the screen, 0 … 1 · shade: how dark his front is
import { clamp, mix } from '../../engine.mjs';
import { CUT, LOOK, hand, head, mirrored, neck, onlyKnown, painter, pick, seams, toeCap } from './figure.mjs';
import { orb, orbIn, scaled, sh } from './grain.mjs';
import { limb } from './shape.mjs';
import { s2 } from './time.mjs';

export function personF(ctx, x, y, h, options = {}) {
  const { t = 0, ph = 0, amp = 0, sit = 0, arms = 'down', raise = .6, hold = 1, wide = 262, turn = 0, nod = 0, back = 0, away = 1, hood = 0, look = LOOK.coat, hair = 'short', l = 1, r = 1, shade = .55, lean = 0, wind = 0, short = look.short ?? 0, ...rest } = options;
  onlyKnown('personF', rest);
  scaled(ctx, x, y, h / 1000, (c) => {
    const step = 2 * Math.PI * ph, sway = amp * Math.sin(step), aside = lean - 11 * sway, roll = .012 * sway, rise = amp * (7 - 15 * Math.abs(Math.sin(step))) + 214 * sit - 1.8 * Math.sin(1.9 * t);
    const [cloth, lit, dark] = look.coat, sleeve = look.arms || look.coat, { part, round, light, edge, edges } = painter(c, look, l, r), seated = (standing, sitting) => mix(standing, sitting, sit);

    // legs: s = −1 the left one on the screen, 1 the right one. The foot that is behind comes first
    const leg = (s) => {
      const swing = step + (s > 0 ? Math.PI : 0), ahead = amp * Math.cos(swing) * (back ? -1 : 1), lift = amp * Math.max(0, -Math.sin(swing));
      const fx = s * (seated(45, 74) + 5 * lift) + .2 * aside, fy = 28 * ahead - 62 * lift + 40 * sit, [trousers, trousersLit, trousersDark] = look.legs;
      const hip = [s * seated(46, 60) + .8 * aside, seated(-470, -300) + rise * (1 - sit)], knee = [s * (seated(49, 84) + 9 * lift), seated(-262, -226) + 10 * ahead - 48 * lift];
      part(limb([hip, knee, [fx, fy - 40]], [58, seated(45, 50), 31]), trousers, ...edges(trousersLit, .7, 48, 26, 0, 0, fx), sh(0, seated(-330, -120), 0, seated(-170, -40), trousersDark, .9));
      round(toeCap(fx, fy, 1 + .1 * ahead + .08 * sit), look.shoe, ...edges(lit, .55, 36, 18, 0, 0, fx));
    };
    const behind = (Math.cos(step) > 0) === !back ? 1 : -1; leg(behind); leg(-behind);
    c.save(); c.translate(aside, rise); c.rotate(roll);

    // the coat. Its two corners swing after the walk and flare in the wind; seated it spreads over the thighs
    const late = 13 * amp * Math.sin(step - .7), hl = late - 46 * wind + 2.5 * Math.sin(1.3 * t), hr = late - 20 * wind + 2.5 * Math.sin(1.3 * t + 1), wave = 8 * amp * Math.cos(2 * step - .6);
    const hem = mix(seated(-292, -452), -446, short), half = mix(seated(172, 196), 116, short), hipX = mix(seated(140, 152), 114, short), hipY = mix(seated(-420, -510), -520, short);
    const flank = (s, d) => [[44 * s, -842], [108 * s, -806], [124 * s, -716], [118 * s, 20 * sit - 572], [hipX * s + .4 * d, hipY], [half * s + d, hem + wave * s, 1], [90 * s + d, hem + 14 + 20 * sit + .4 * wave * s]];
    if (hood < 1 && !back) round(CUT.neckline, dark, ...edges(lit, .9, 96, 50, -840, -820));
    round([...flank(-1, hl), [.5 * hl, hem + 6 - 16 * sit], ...flank(1, hr).reverse()], cloth, orb(0, -560, 330, dark, shade), sh(0, hem + 20, 0, hem - 190, dark, .75 * shade),
      sh(hl - half - 4, -560, .5 * hl - half + 62, -560, lit, l), sh(half + hr + 4, -560, half + .5 * hr - 62, -560, lit, r));
    if (sit > 0 && !look.flat) for (const s of [-1, 1]) part((p) => p.ellipse(86 * s, -446, 66 * sit, 46 * sit, .12 * s, 0, 7), cloth, sh(0, -394, 0, -452, dark, shade), sh(0, -496, 0, -462, lit, .75), orbIn(86 * s, -446, 70, dark, .5));      // the knees under the cloth, thighs foreshortened
    if (!look.flat) seams(c, look, { hem, sit, back, short, drift: hl });
    look.over?.(c, back ? 'B' : 'F', { l, r, hem, sit, flat: look.flat, hl, hr });

    const top = () => {
      neck(part, look, [-21, 21, -30, 30]);
      if (!look.flat && hood < 1 && !back) round([[-34, -846, 1], [0, -800], [34, -846, 1], [22, -836], [0, -822], [-22, -836]], look.legs[0]);      // the shirt
      c.save(); c.translate(6 * turn, 3 * amp * Math.sin(2 * step - .5) - 922); c.rotate(.012 * Math.sin(.8 * t) - 1.4 * roll); head(c, look, hair, turn, nod, { l, r, hood, back: back ? away : 0 }); c.restore();
      if (hood >= 1) return;
      if (back) round(CUT.hoodBack, cloth, sh(0, -676, 0, -800, dark, .8), ...edges(lit, 1, 94, 50));
      else for (const s of [-1, 1]) round(mirrored(CUT.lapel, s), cloth, sh(0, -760, 0, -850, dark, .6), edge(s, lit, 1, 92, 50, -810, -806));
    };

    const arm = (s, elbow, wrist, cuff) => part(limb([[98 * s, -768], elbow, wrist], [47, 45, cuff]), sleeve[0], sh(40 * s, -640, 160 * s, -640, sleeve[2], .9 * shade), edge(s, sleeve[1], 1, 206, 140, elbow[1], elbow[1] + 10));
    const hang = (s) => { const swing = 15 * sway * s; arm(s, [138 * s, -606], [134 * s, swing - 466], 31); hand(c, look, 134 * s, swing - 440, Math.PI / 2, s); };
    const lifted = (s, q) => {      // two angles, 0 hangs and π points straight up; the forearm runs ahead of the upper arm
      const upper = mix(.24, 2.62, q), lower = mix(-.03, 3.24, q) + .25 * Math.sin(Math.PI * q), along = ([ax, ay], angle, long) => [ax + s * long * Math.sin(angle), ay + long * Math.cos(angle)];
      const root = [98 * s, -768], elbow = along(root, upper, 167), wrist = along(elbow, lower, 140), out = Math.atan2(wrist[1] - root[1], wrist[0] - root[0]) - s * Math.PI / 2;
      const across = (from, to, ...ink) => { const [a, b] = [from, to].map((d) => [(root[0] + wrist[0]) / 2 + d * Math.cos(out), (root[1] + wrist[1]) / 2 + d * Math.sin(out)]); return sh(...a, ...b, ...ink); }, free = s2(3 * q);
      part(limb([root, elbow, wrist], [47, 45, 30]), sleeve[0], across(-62, 10, sleeve[2], 1.1 * shade), across(58, -4, sleeve[1], light(s) * free), edge(s, sleeve[1], 1 - free, 206, 140, elbow[1], elbow[1] + 10));
      hand(c, look, ...along(wrist, lower, 26), Math.atan2(Math.cos(lower), s * Math.sin(lower)), s);
    };
    const poses = {
      none: top,
      down() { hang(-1); hang(1); top(); },
      pocket() { for (const s of [-1, 1]) arm(s, [158 * s, -606], [108 * s, -478], 36); top(); },
      reach() { const elbow = [mix(170, 158, raise), mix(-640, -900, raise)], wrist = [mix(210, 176, raise), mix(-560, -1060, raise)]; hang(-1); top(); arm(1, elbow, wrist, 28); hand(c, look, wrist[0] + 2, wrist[1] - 26, -Math.PI / 2, 1); },
      up() { top(); for (const s of [-1, 1]) { const q = clamp(Array.isArray(raise) ? raise[s < 0 ? 0 : 1] : raise); if (q > 0) lifted(s, q); else hang(s); } },
      carry() {
        const jolt = -9 * amp * Math.abs(Math.sin(step - .35)), held = (hanging, holding) => mix(hanging, holding, hold), hands = () => { for (const s of [-1, 1]) hand(c, look, s * held(134, wide / 2 - 18), held(-440, jolt - 534), s * held(Math.PI / 2, -.35), s); };
        if (back) hands(); top();
        for (const s of [-1, 1]) arm(s, [s * held(138, wide / 2 + 30), held(-606, .4 * jolt - 622)], [s * held(134, wide / 2 - 6), held(-466, jolt - 546)], held(31, 33));
        if (!back) hands();
      },
    };
    pick('personF', poses, arms)(); c.restore();
  });
}
