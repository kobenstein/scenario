// The machines of the film: the giant, the person who steers him, the thread between the two, the thin pole on wheels. Everything a scene needs comes from here.
//
//   import { ARM, giant, giantAt, GIANT_STRIDE, mixPose, POSE, thread } from '../lib/robot.mjs';
//
//   const him = { yaw: -20, eyes: 1, l: 1, r: 0.9, shade: 1, t, ...mixPose(POSE.stand, POSE.brush, bk(u)), chest: { seam: 1, light: 0.8 } };
//   castShadow(ctx, S, X, Z, { h: 780, light, fig: (q) => giant(q, 0, 0, 1000, { ...him, mode: 'flat' }) });   // kit
//   S.on(ctx, X, Z, (c) => giant(c, 0, 0, 780, him));                    // (x, y) = the floor where he stands, h = his height standing
//   const { hands, chest } = giantAt(x, y, 780, him);                    // the same arguments → where his hands, his feet, his chest door are
//   thread(ctx, [chest.x, chest.y], [1700, 300], { t, sway: 8, pulse });
//
// How tall: he is a good three times as tall as you. You 250 → he 780, the pole 210. In his chest door a pilot of 0.09 * his height stands upright.
// He is heavy and careful. Before every move he draws back a little (share a little below 0), he sets down softly, he gives way (bk, spring of the kit).
// His visor: eyes = a person is inside, think = software thinks, both 0 = dark. Amber is always a person, cyan always software.
// He walks: ph = distance / (GIANT_STRIDE * h), amp = s2(…) at the start and at the end, then no foot slides. In profile yaw 90.
// Close up he is drawn from the same bones with more in it (knit, seams): giant() with a large h and only: ['legs'], a low eye and a small far make his socks huge.
// Very near: giantBelow() from the floor, giantHead() with something mirrored in the glass, giantBack() with the type plate, chestDoor() alone.
export { giant, giantAt } from './robot_giant.mjs';
export { GIANT_STRIDE } from './robot_rig.mjs';
export { ARM, mixPose, POSE, wipe } from './robot_poses.mjs';
export { chestDoor, DOOR_RATIO } from './robot_door.mjs';
export { giantBack, giantBelow, giantHead, LAST_SCREW } from './robot_views.mjs';
export { pilot, pilotAt, PILOT, PILOT_STRIDE, RUNG } from './robot_pilot.mjs';
export { thread, threadAt } from './robot_thread.mjs';
export { pole, poleAt } from './robot_pole.mjs';
