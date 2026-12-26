// Waiting: somebody sits, the elbow on the knee, the chin on the hand, and looks up. One posture for all ages (4.14 to 4.16) and for the doctor who waits for your call (S.05).
//
//   waiting(ctx, 700, 900, 780, { look: CAST.kaia, hair: 'bob', t, seat: (c) => chairFrom(c) });
//
// (x, y) = the ground right below the seat, h = how tall this person is when standing. From the soles to the top of the head he then takes up about 0.73 h, his feet stand 0.2 h further ahead.
// look, hair = who it is, as in personS (dress(…), CAST …). He looks to the right, flip: true to the left. l, r = light from behind him and from ahead, shade = depth of the shadow.
// seat(c) = what he sits on, drawn behind him in his own units (1000 = h, origin at (x, y), y up is negative): its upper side has to lie at SEAT_AT.
// skirt = [colour, lit, dark] = a long skirt over the legs, knee = true: it ends below the knee. bare = true: the near arm is bare from the shoulder.
// chest(c), head(c) = what he wears: chest in the units of the upright person (shoulders at −768, hip at −474), head with the origin in the middle of the head, forehead to the right. Both turn with him.
// over(c) = things right in front of him, in his units.
// awake = { up: 0..1, hands: [x, y], nod, bow } = the waiting is over: at up 1 he sits upright and both hands are at that place, in his units (up is negative). In between everything goes over softly.
// dangle 0..1 = the seat is too high for him: his feet do not reach the ground and swing.
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { blob, clamp, form, LOOK, mix, mixHex, personS, scaled, sh } from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { onBody, worn } from './s1_teile.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';

/** The upper side of the seat, in the units of the person */
export const SEAT_AT = -238;
/** The posture itself: how far he leans over, how far he looks up, where the hand holds the chin (from the middle of the head), where the elbow rests on the thigh */
const POSTURE = { bow: 0.46, nod: 3.3, chin: [27, 98], elbow: [160, -370] };
const LONG = [[-128, SEAT_AT + 4, 1], [-130, -322], [-88, -386], [10, -396], [104, -354], [204, -318], [262, -258], [270, -150], [288, -30], [270, -14], [196, -24], [120, -12], [104, -36], [98, -150], [84, SEAT_AT + 4, 1]];
const SHORT = [[-128, SEAT_AT + 4, 1], [-130, -322], [-88, -386], [10, -396], [104, -354], [204, -318], [256, -262], [262, -196], [246, -150], [180, -158], [112, -150], [98, -190], [84, SEAT_AT + 4, 1]];
const between = ([ax, ay], [bx, by], share) => [mix(ax, bx, share), mix(ay, by, share)];

export function waiting(ctx, x, y, h, {
  look = LOOK.yellow, hair = 'short', t = 0, flip = false, l = 0.3, r = 1, shade = 0.6, seat = null, skirt = null, knee = false, bare = false, chest = null, head = null, over = null, awake = null, dangle = 0,
} = {}) {
  const { chin } = POSTURE;
  const up = awake ? clamp(awake.up) : 0;
  const [bow, nod] = [mix(POSTURE.bow, awake?.bow ?? 0.05, up), mix(POSTURE.nod, awake?.nod ?? 0.4, up)];
  const body = { t, sit: 1, bow, nod, look, hair, l, r, shade, amp: 0.16 * dangle, ph: 0.7 * t };
  const back = -0.2 * nod + 0.012 * Math.sin(t * 0.8) - 0.35 * bow; // the head turned back
  const held = onBody([12 + chin[0] * Math.cos(back) - chin[1] * Math.sin(back), -922 + chin[0] * Math.sin(back) + chin[1] * Math.cos(back)], body);
  const [farHand, palm] = awake ? [between([214, -336], [awake.hands[0] + 24, awake.hands[1] - 10], up), between(held, awake.hands, up)] : [[214, -336], held];
  const shoulder = onBody([-10, -756], body);
  const elbow = awake ? between(POSTURE.elbow, lowElbow(shoulder, palm), up) : POSTURE.elbow;
  const grasp = up > 0 ? { pose: mixPose(POSE.fist, POSE.flat, up), side: 1, yaw: mix(118, 172, up), pitch: 0, roll: mix(-6, 78, up) } : { pose: POSE.fist, side: 1, yaw: 118, pitch: 0, roll: -6 };
  const sun = [r >= l ? 0.8 : -0.8, -0.6];
  scaled(ctx, x, y, h / 1000, (c) => {
    seat?.(c);
    const [coat, lit, dark] = look.coat;
    const [skin, skinLit, skinDark] = look.skin;
    const lights = (...steps) => (look.flat ? [] : steps);
    const far = look.flat ? look : { ...look, coat: bare ? [mixHex(skin, skinDark, 0.7), skin, skinDark] : [mixHex(coat, dark, 0.75), mixHex(lit, dark, 0.6), dark], skin: [mixHex(skin, skinDark, 0.55), skin, skinDark] };
    const farShoulder = onBody([20, -752], body);
    fullArm(c, far, farShoulder, farHand, { pose: POSE.rest, side: -1, yaw: -106, pitch: 0, roll: 104 }, { bend: -1, elbow: up > 0 ? between(joint(farShoulder, [214, -336], 164, 186, -1), lowElbow(farShoulder, farHand), up) : null, size: 112, sun, shine: 0.4 });
    c.save();
    c.beginPath(); // the coat of the kit hangs below the seat when somebody leans over
    c.moveTo(-900, -1500);
    for (const [px, py] of [[900, -1500], [900, 200], [102, 200], [102, SEAT_AT], [-900, SEAT_AT]]) c.lineTo(px, py);
    c.clip();
    personS(c, 0, 0, 1000, { ...body, arms: 'none' });
    c.restore();
    if (skirt) form(c, (q) => blob(q, knee ? SHORT : LONG), skirt[0], ...lights(sh(60, 0, 200, -120, skirt[2], 0.7), sh(0, SEAT_AT + 20, 0, -340, skirt[2], 0.5), sh(300, -160, 204, -170, skirt[1], 0.85 * r), sh(120, -400, 110, -330, skirt[1], 0.5)));
    else form(c, (q) => blob(q, [[-126, SEAT_AT, 1], [-128, -322], [-86, -384], [10, -394], [100, -352], [176, -316], [200, -280], [188, SEAT_AT, 1]]), coat, ...lights(sh(0, SEAT_AT + 10, 0, -345, dark, shade), sh(214, -330, 96, -330, lit, 0.85 * r), sh(-140, -330, -70, -330, lit, 0.8 * l)));
    if (chest || head) worn(c, body, { chest, head: head && ((q) => { q.save(); q.rotate(-0.2 * nod); head(q); q.restore(); }) });
    over?.(c);
    const sleeve = bare && !look.flat ? { ...look, coat: [skin, skinLit, skinDark] } : look;
    fullArm(c, sleeve, shoulder, palm, grasp, { elbow, size: 116, wide: bare ? [38, 33, 22] : [47, 43, 30], sun, shade });
  }, 0, flip);
}
