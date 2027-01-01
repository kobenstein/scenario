// 4.82 → 5.03: the purple cloth of the clip comes over us, and behind it she has her arms round Henry. Everything about the two of them is in cm of his bed, as in henry.mjs: origin = the floor under its foot end, y down.
import { blob, form, H, halo, lin, limb, mix, mixHex, orb, rgba, scaled, sh, spline, W } from '../../../../bausatz/index.mjs';
import { page } from './home_stage.mjs';
import { HENRY } from './henry.mjs';
import { CLOAK, SATCHEL } from './s4b_parts.mjs';
import { within } from './s2b_parts.mjs';
import { WHO } from './look.mjs';

const LAMPLIGHT = '#ffc26a';
const MOONLIGHT = '#aebcff';
const SKIN = ['#cf9470', '#ffd9a8', '#8a5346'];
const HERS = WHO.granddaughter.look;
const turned = ([x, y], [u, v], a) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
/** Painted on a page of its own and laid down in one stroke: only so a figure of many layers can go over into another one */
function asOnePiece(ctx, alpha, draw) {
  const [sheet, c] = page('s5a hug', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  draw(c);
  ctx.save(); ctx.resetTransform(); ctx.globalAlpha *= alpha; ctx.drawImage(sheet, 0, 0); ctx.restore();
}
/** A soft line, thick in the middle */
const line = (c, points, width, colour) => form(c, limb(points, [0.25 * width, width, 0.25 * width], 18), colour);

// ═════════════════════════ Henry, close ═════════════════════════
/** Where his head rests while she holds him, and where henry.mjs has it */
const HIS_HEAD = { held: [200.6, -151.4, -0.38], own: [202, -152, -0.24] };
/** His eye behind a lens: shut 0..1, the lid comes down and lies as a soft arc */
function hisEye(c, x, y, wide, shut) {
  if (shut < 0.98) form(c, (q) => q.ellipse(x, y + 0.5 * shut, 0.95 * wide, Math.max(0.12, 1.25 * (1 - shut)), 0, 0, 7), '#2a1830');
  const lid = mix(-1.35, 0.75, shut);
  c.strokeStyle = rgba('#5a3038', 0.95);
  c.lineWidth = mix(0.42, 0.62, shut);
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 2.1 * wide, y + mix(-0.5, 0.1, shut));
  c.quadraticCurveTo(x, y + 2 * lid - mix(-0.5, 0.1, shut), x + 2.1 * wide, y + mix(-0.4, 0, shut));
  c.stroke();
}
/** His head, looking to the left and down at her. Origin = its middle. shut 0..1 = his eyes, smile 0..1 */
function hisHead(c, { shut, smile }) {
  const [skin, lit, dark] = SKIN;
  // the skull with the jaw, the nose stands a little out of it
  form(c, (q) => blob(q, [[-12.6, -6.4], [-9.6, -13], [-2, -16.4], [7, -15], [13, -8], [13.4, 2], [9.6, 9.6], [4, 13.4], [-3, 15.2], [-8.6, 13.8], [-11.6, 9.6], [-12.4, 4.6], [-13, -0.6]]), skin,
    sh(-17, 12, -5, 2, '#f2b98c', 0.55), sh(18, 8, 2, 0, lit, 0.8), sh(1, 19, -2, 8, dark, 0.7), sh(-4, -19, -2, -8, dark, 0.35));
  form(c, (q) => blob(q, [[-11, -3.2], [-13.2, -0.4], [-15.5, 3.2], [-14.6, 5.2], [-11.4, 5.4], [-9.6, 3.6]]), skin, sh(-17, 1, -11.4, 2.4, '#ffdcb0', 0.8), sh(-12, 7.4, -12.4, 3.8, dark, 0.8));
  form(c, (q) => q.ellipse(-5.6, 6.2 - 0.5 * smile, 4, 2.9, -0.1, 0, 7), null, orb(-5.6, 6 - 0.5 * smile, 4.4, '#e58c6c', 0.5 + 0.3 * smile)); // his cheek, it rises when he smiles
  // mouth: almost nothing, and then a smile
  c.strokeStyle = '#7c3f40';
  c.lineWidth = 0.62;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-11.6, 9.5 - 0.5 * smile);
  c.quadraticCurveTo(-8.8, 9.7 + 1.7 * smile, -5, 9.5 - 1.5 * smile);
  c.stroke();
  if (smile > 0) line(c, [[-4.1, 6.6], [-3.3, 8.2 - smile], [-3.9, 10 - 0.4 * smile]], 0.34, rgba('#8a4a42', 0.75 * smile));
  // forehead and the corner of his eye, years of looking
  for (const [y, x0, x1] of [[-10.4, -8.6, 0.4], [-8.5, -9.4, -1.2]]) line(c, [[x0, y + 0.5], [(x0 + x1) / 2, y - 0.25], [x1, y + 0.2]], 0.24, rgba('#8a5346', 0.6));
  for (const dy of [-0.5, 0.9]) line(c, [[-0.5, -1.4 + dy], [0.8, -1.5 + 1.5 * dy], [1.9, -1.6 + 2.2 * dy]], 0.24, rgba('#8a5346', 0.35 + 0.4 * smile));
  hisEye(c, -11.4, -1.5, 0.62, shut);
  hisEye(c, -5.2, -1.3, 1, shut);
  for (const [x0, x1, y] of [[-13, -9.8, -6], [-7.8, -2.4, -6.3]]) form(c, limb([[x0, y + 0.7 - 0.2 * smile], [(x0 + x1) / 2, y - 0.5 - 0.5 * smile], [x1, y + 0.6]], [0.5, 0.85, 0.4], 12), '#8d86a0', sh(x1 + 1, y - 2, x0, y + 1, '#e6dccc', 0.5));
  // ear and hair
  form(c, (q) => blob(q, [[3.2, -3.4], [6.4, -4.2], [8, -1.2], [7, 3], [4.6, 5.2], [3.2, 2.4]]), skin, sh(10, -1, 5, 0, lit, 0.9), sh(2, 3, 5, 1, dark, 0.5));
  line(c, [[6.6, -2.4], [5, -2.2], [5.2, 1.4]], 0.5, rgba(dark, 0.7));
  const [hair, hairLit, hairDark] = ['#8a839c', '#f3e6d2', '#575070'];
  form(c, (q) => blob(q, [[-9.6, -12.4], [-7.2, -17], [0, -20], [8.6, -18.4], [15.4, -10.6], [16.4, 0], [13.4, 8.4], [8.4, 11.4], [7.8, 6], [9.2, 1], [8, -3.6], [4.6, -5.2], [2.6, -2.4], [1.4, 2.4], [0.4, -3.4], [0.6, -8.4], [-2.8, -11.4]]), hair,
    sh(21, 0, 6, -4, hairLit, 0.95), sh(-8, -24, 0, -12, MOONLIGHT, 0.65), sh(0, 4, 3, -8, hairDark, 0.65));
  for (const strand of [[[-7.4, -14.6], [-1, -16.8], [5.6, -15]], [[-4.4, -12.6], [2.6, -14.2], [9, -10.4]], [[1.8, -9.4], [6.6, -10.2], [11.4, -4.4]], [[9.6, -4], [12, 0.6], [11, 6.6]]]) line(c, strand, 0.42, rgba(hairDark, 0.45));
  // his glasses
  const rim = (x, rx, ry) => { c.beginPath(); c.ellipse(x, -1.5, rx, ry, 0, 0, 7); c.stroke(); };
  for (const [x, rx] of [[-5.4, 4.3], [-12.4, 2.5]]) form(c, (q) => q.ellipse(x, -1.5, rx, 4.5, 0, 0, 7), rgba('#fff2d8', 0.1), sh(x + rx, -7, x - 0.2 * rx, -1, '#fff6e0', 0.3));
  c.strokeStyle = '#2c1a3e';
  c.lineWidth = 0.95;
  rim(-5.4, 4.3, 4.5);
  rim(-12.4, 2.5, 4.4);
  c.beginPath();
  c.moveTo(-9.7, -2.5); c.quadraticCurveTo(-9.9, -3.4, -10.1, -2.5);
  c.moveTo(-1.1, -2.2); c.lineTo(5, -2.4);
  c.stroke();
}
/** His neck, his pyjamas with collar and piping */
function hisBody(c, breath) {
  form(c, limb([[185, -126 - breath], [196, -141]], [8.6, 7.4], 12), SKIN[0], sh(176, -126, 190, -136, SKIN[2], 0.85), sh(207, -130, 196, -136, SKIN[1], 0.6));
  const [coat, coatLit, coatDark] = ['#5b6fa4', '#cdd8f2', '#28325e'];
  form(c, (q) => blob(q, [[136, -84], [146, -109 - breath], [164, -126 - breath], [180, -136.5 - breath], [189, -134 - breath], [203, -131 - breath], [207, -112], [188, -97], [168, -78], [150, -72]]), coat,
    sh(216, -120, 184, -106, mixHex(coatLit, LAMPLIGHT, 0.5), 0.9), sh(150, -140, 166, -112, MOONLIGHT, 0.5), sh(140, -78, 166, -104, coatDark, 0.75));
  for (const fold of [[[196, -124], [186, -112], [172, -102]], [[188, -128], [178, -116], [160, -106]], [[201, -116], [190, -103], [178, -92]]]) line(c, fold, 1.1, rgba(coatDark, 0.4));
  // collar with its white piping
  const collar = [[178.6, -135.4 - breath], [184, -128.6 - breath], [193, -126.4 - breath], [203.6, -133 - breath], [202, -127 - breath], [193.6, -119.6 - breath], [181, -122.4 - breath], [174.4, -131.6 - breath]];
  form(c, (q) => blob(q, collar), coat, sh(210, -130, 186, -124, mixHex(coatLit, LAMPLIGHT, 0.5), 0.95), sh(176, -118, 184, -127, coatDark, 0.6));
  line(c, [[174.8, -131 - breath], [181.4, -122 - breath], [193.6, -119.2 - breath], [202.4, -127 - breath]], 0.55, '#f2ecdf');
}
const hisSleeve = (c, breath) => {
  const [coat, coatLit, coatDark] = ['#5b6fa4', '#cdd8f2', '#28325e'];
  form(c, limb([[178, -116 - breath], [157, -99.5 - breath], [134, -101 - breath]], [8.6, 7.6, 5.4], 30), coat, sh(184, -130, 152, -104, mixHex(coatLit, LAMPLIGHT, 0.4), 0.7), sh(140, -116, 142, -102, MOONLIGHT, 0.5), sh(150, -90, 154, -100, coatDark, 0.75));
  line(c, [[136.6, -106.2 - breath], [135.4, -101 - breath], [136.2, -96 - breath]], 0.55, '#f2ecdf');
  // his hand lies there, it cannot answer
  const hand = [[134.4, -104.6 - breath], [129.6, -105.6 - breath], [124, -104 - breath], [121.4, -101.4 - breath], [122.4, -97.6 - breath], [128, -96.4 - breath], [134.4, -97.2 - breath]];
  for (const [y, far, r] of [[-102.6, 116.4, 1.5], [-100.6, 114.2, 1.55], [-98.6, 115.6, 1.45]]) form(c, limb([[125, y - breath], [mix(125, far, 0.55), y - 0.5 - breath], [far, y + 1.7 - breath]], [1.9, r, 0.85 * r], 14), SKIN[0], sh(0, y - 3.4 - breath, 0, y - breath, SKIN[1], 0.6), sh(0, y + 3.4 - breath, 0, y + 0.4 - breath, SKIN[2], 0.8));
  form(c, (q) => blob(q, hand), SKIN[0], sh(132, -110, 127, -101, SKIN[1], 0.8), sh(130, -93, 129, -99.5, SKIN[2], 0.7));
  form(c, limb([[131, -104.8 - breath], [126, -106 - breath], [121.6, -104.2 - breath]], [1.9, 1.6, 1.3], 14), SKIN[0], sh(126, -109.6, 126, -105, SKIN[1], 0.8), sh(122, -101.6, 124, -104.4, SKIN[2], 0.6));
};
/** His parts for henryRoom({ himself }). near 0..1 = how close we are: from far away he is the figure of henry.mjs again. held 0..1 = he bends his head to her */
export function himselfClose(t, { near, held, shut, smile, nod = 0 }) {
  if (near <= 0) return null;
  const breath = 0.7 * Math.sin(1.4 * t);
  const over = (draw) => (c, own) => {
    if (near < 1) own();
    asOnePiece(c, near, draw);
  };
  const [x, y, a] = HIS_HEAD.own.map((v, i) => mix(v - (i === 2 ? 0.16 * nod : 0), HIS_HEAD.held[i], held));
  return {
    body: over((c) => {
      form(c, (q) => q.ellipse(213, -146, 17, 21, -0.5, 0, 7), null, orb(209, -145, 21, '#4a4f92', 0.5)); // his head lies in the pillow
      for (const [fold, width, a] of [[[[222, -158], [226, -150], [233, -147]], 0.9, 0.5], [[[217, -130], [224, -133], [234, -131]], 1.1, 0.5], [[[209, -121], [216, -121.6], [223, -119.4]], 0.8, 0.4], [[[226, -108], [214, -99], [199, -93]], 1.2, 0.45], [[[229, -94], [218, -86], [204, -81]], 1, 0.35]]) line(c, fold, width, rgba('#8f8fc4', a));
      hisBody(c, breath);
      c.save(); c.translate(x, y - 0.4 * breath); c.rotate(a); hisHead(c, { shut, smile }); c.restore();
    }),
    arm: over((c) => hisSleeve(c, breath)),
  };
}

// ═════════════════════════ she ═════════════════════════
const HAIR = ['#b58748', '#ffe2a0', '#6e4626'];
/** Her head, seen from the front and bent to his shoulder. Origin = its middle, shut 0..1 = her eyes, smile 0..1, gaze = cm her face looks to the right */
function herHead(c, { shut, smile, gaze = 2.6, t = 0 }) {
  const R = 13.3;
  const at = (points) => points.map(([x, y, hard]) => [x, y, hard]);
  const [hair, hairLit, hairDark] = HAIR;
  form(c, (q) => blob(q, at([[0, -R - 1], [9.6, -11.6], [14.4, -4], [15, 5], [13.4, 10.6], [6, 12.4], [-7, 12.8], [-13.8, 11], [-15.2, 5], [-14.4, -4], [-9.6, -11.6]])), hair, sh(20, 2, 8, 0, hairLit, 0.8), sh(-20, -10, -6, -2, MOONLIGHT, 0.55), sh(-4, 18, -4, 6, hairDark, 0.8));
  form(c, (q) => blob(q, [[gaze - 9.4, -4], [gaze - 8.8, 3.4], [gaze - 5.6, 9.4], [gaze, 12], [gaze + 5.6, 9.4], [gaze + 9, 3], [gaze + 9.2, -4], [gaze + 5, -10], [gaze - 5, -10]]), HERS.skin[0],
    sh(gaze + 14, 8, gaze + 1, 2, mixHex(HERS.skin[1], LAMPLIGHT, 0.25), 0.9), sh(gaze - 13, -2, gaze - 5, 0, HERS.skin[2], 0.5), sh(gaze, -13, gaze, -3.4, HERS.skin[2], 0.55));
  for (const s of [-1, 1]) form(c, (q) => q.ellipse(gaze + 5.3 * s, 4.6 - 0.5 * smile, 2.9, 2.2, 0, 0, 7), null, orb(gaze + 5.3 * s, 4.6 - 0.5 * smile, 3.1, '#f08a78', 0.75));
  c.strokeStyle = '#5a3040';
  c.lineCap = 'round';
  for (const s of [-1, 1]) { // her eyes, shut they are two soft arcs with their lashes
    const x = gaze + 4.5 * s;
    if (shut < 0.98) form(c, (q) => q.ellipse(x, 1, 1.05, Math.max(0.1, 1.5 * (1 - shut)), 0, 0, 7), '#3a2038');
    if (shut > 0.3) { c.lineWidth = 0.62 * lin(0.3, 0.8, shut); c.beginPath(); c.moveTo(x - 2.1, 0.8); c.quadraticCurveTo(x, 3.4, x + 2.1, 0.8); c.stroke(); }
  }
  form(c, (q) => q.ellipse(gaze + 0.5, 3.8, 1.05, 0.8, 0, 0, 7), mixHex(HERS.skin[0], HERS.skin[2], 0.45), sh(gaze + 2, 2, gaze, 4, HERS.skin[1], 0.8));
  c.lineWidth = 0.6;
  c.strokeStyle = '#a0494e';
  c.beginPath();
  c.moveTo(gaze - 2.3, 7 - 0.3 * smile);
  c.quadraticCurveTo(gaze + 0.2, 7.2 + 2.3 * smile, gaze + 2.8, 6.8 - 0.4 * smile);
  c.stroke();
  const wave = 0.25 * Math.sin(1.3 * t);
  form(c, (q) => blob(q, [[-12.2, 1], [-11.8, -7], [-6, -13.2], [2.4, -14.2], [9.6, -11], [13.6, -4], [13.4, 3], [11.4, 0.6], [10.4, -3.8], [6.4, -3.6 + wave], [3.6, -5], [-0.8, -3.2 + wave], [-4, -4.6], [-7.4, -2.4 + wave]]), hair, sh(18, -6, 4, -6, hairLit, 0.85), sh(-16, -16, -4, -8, MOONLIGHT, 0.6), sh(0, 0, 1, -8, hairDark, 0.5)); // her fringe
  for (const strand of [[[-8.6, -3.4], [-5.4, -9], [0, -12]], [[-1, -4.2], [0.6, -9], [3.4, -12]], [[7, -4.4], [7, -8.6], [5.6, -11.6]], [[-12.4, 3], [-13, 7], [-11.4, 10.6]], [[12.6, 4], [13.2, 7.4], [11.6, 10]]]) line(c, strand, 0.42, rgba(hairDark, 0.5));
}
/** Where her head, her neck and her hand are: hold 0..1 from reaching out to holding him, off 0..1 = she has let go and sits up again */
function herPose(t, { hold, off }) {
  const breath = 0.35 * Math.sin(1.7 * t);
  const share = hold * (1 - off);
  const head = [mix(162, 176.4, share), mix(-131, -133.6, share) - breath, mix(0.06, 0.52, share)];
  const neck = turned(head, [-4.5, 12.5], 0.6 * head[2]);
  const shoulder = [neck[0] - 1.5, neck[1] + 6.6];
  const hand = [mix(mix(177, 203.5, hold), 179, off), mix(mix(-103, -126.6, hold) - 1.5 * Math.sin(Math.PI * hold) * (1 - off), -93, off)];
  return { head, neck, shoulder, hand };
}
const herCoat = [mixHex(HERS.coat[0], '#7f6ac0', 0.2), '#ffe2c0', '#4f3c8c'];
/** The cloth on her shoulders, tied in front. blown 0..1 = it still flies from the swing */
export const cloakShape = ({ neck: [x, y] }, t, blown) => {
  const w = (late) => (0.5 + 5 * blown) * Math.sin((1.6 + 7 * blown) * t + late);
  return [[x + 5.5, y - 1.5], [x + 1, y + 4], [x - 2, y + 13], [x - 5, y + 27 - 6 * blown], [x - 10 - 4 * blown, y + 41 - 12 * blown + w(0)], [x - 21 - 8 * blown, y + 45 - 16 * blown + w(0.8)], [x - 34 - 12 * blown, y + 42 - 20 * blown + w(1.7)], [x - 36 - 16 * blown, y + 36 - 22 * blown + w(2.1)], [x - 27 - 9 * blown, y + 21 - 11 * blown + w(2.6)], [x - 17 - 2 * blown, y + 7 - 3 * blown], [x - 8, y - 2]];
};
function herCloak(c, pose, t, blown) {
  const shape = cloakShape(pose, t, blown);
  const [x, y] = pose.neck;
  const [base, lit, dark] = CLOAK;
  form(c, (q) => blob(q, shape), base, sh(x - 40, y - 8, x - 16, y + 18, mixHex(lit, MOONLIGHT, 0.4), 0.85), sh(x + 8, y + 30, x - 12, y + 24, mixHex(lit, LAMPLIGHT, 0.35), 0.5), sh(x - 10, y + 52, x - 14, y + 28, dark, 0.8));
  for (const [a, b] of [[1, 9], [2, 8], [4, 7]]) {
    const low = [mix(shape[a + 2][0], shape[b - 1][0], 0.5), mix(shape[a + 2][1], shape[b - 1][1], 0.5)];
    line(c, [[x - 1, y + 2], [mix(x, low[0], 0.5) - 1.5, mix(y, low[1], 0.5) - 1], low], 1.5, rgba(dark, 0.55));
  }
}
/** Her small satchel on her back: it is time to go */
function herSatchel(c, { neck: [x, y] }) {
  const [base, lit, dark] = SATCHEL;
  scaled(c, x - 15.5, y + 15, 1, (q) => {
    form(q, (e) => blob(e, [[-6, -11.4], [2, -12.6], [8, -9.8], [9.6, 0], [8.4, 9.6], [2, 12], [-6.4, 11.4], [-10, 7.4], [-10.4, -4]]), base, sh(-15, -8, -3, -2, mixHex(lit, MOONLIGHT, 0.5), 0.9), sh(14, 4, 4, 1, mixHex(lit, LAMPLIGHT, 0.5), 0.6), sh(0, 17, -1, 3, dark, 0.8));
    form(q, (e) => blob(e, [[-9.4, 2.4], [-2, 1], [5.8, 2.6], [6.6, 7.4], [4.6, 10.6], [-5.4, 10.4], [-9, 7.4]]), mixHex(base, lit, 0.18), sh(-14, 2, -3, 5, lit, 0.7), sh(0, 15, -1, 6, dark, 0.6));
    line(q, [[-10, -2.6], [-1, -4.4], [8.8, -2.6]], 0.9, rgba(dark, 0.75));
    form(q, (e) => e.roundRect(-3.2, -5.4, 3.6, 4.4, 1), '#f2dfb4', sh(-5, -6, -1, -3, '#ffffff', 0.7), sh(0, 0, -1, -3, '#b98a6a', 0.7));
    q.strokeStyle = dark; q.lineWidth = 1.1; q.beginPath(); q.arc(-1, -12.6, 3, Math.PI, 2 * Math.PI); q.stroke();
  }, 0.47);
}
/** She kneels on the edge of his bed with her arms round him. down, aside = cm she has already slid off the bed */
export function sheHolds(c, t, { hold, off = 0, shut, smile, blown = 0, down = 0, aside = 0 }) {
  c.save();
  c.translate(-aside, down);
  const pose = herPose(t, { hold, off });
  const { head, neck: [nx, ny], shoulder, hand } = pose;
  const [coat, lit, dark] = herCoat;
  // what she throws on his blanket, away from the lamp
  form(c, (q) => q.ellipse(138, -77, 30, 6, -0.04, 0, 7), null, orb(138, -77, 30, '#0d1238', 0.75));
  // shins and shoes
  form(c, limb([[160, -82], [146, -79], [131, -79.5]], [5.6, 4.6, 3.6], 20), '#ece3ee', sh(150, -92, 144, -80, '#fff3da', 0.7), sh(140, -72, 142, -80, '#8f83bc', 0.85));
  form(c, (q) => blob(q, [[134, -84.6], [126, -84.8], [120.6, -81], [121, -76], [127, -74.6], [134, -75.4]]), '#4a3a86', sh(122, -90, 127, -80, '#a58ad6', 0.8), sh(127, -70, 127, -79, '#2a1f5c', 0.8));
  // her dress
  const dress = [[nx + 5, ny + 1], [nx + 10.5, ny + 12], [Math.max(nx + 8, 172), -104], [173, -90], [171, -78], [160, -74.4], [147, -75], [136.6, -79], [138, -90], [nx - 20, ny + 26], [nx - 12.5, ny + 10], [nx - 5, ny + 1]];
  form(c, (q) => blob(q, dress), coat, sh(184, -96, 164, -98, mixHex(lit, LAMPLIGHT, 0.4), 0.8), sh(128, -100, 148, -96, MOONLIGHT, 0.55), sh(156, -68, 154, -90, dark, 0.85), sh(nx + 4, ny - 4, nx, ny + 10, dark, 0.6));
  for (const fold of [[[160, -106], [162, -92], [160, -77]], [[150, -104], [149, -92], [145, -78]], [[166, -104], [169, -92], [168, -80]]]) line(c, fold, 1.2, rgba(dark, 0.45));
  herCloak(c, pose, t, blown);
  herSatchel(c, pose);
  // the strap and the knot of the cloth
  form(c, limb([[nx - 8, ny + 4], [nx - 1, ny + 6], [nx - 2, ny + 17], [nx - 9, ny + 27]], [1.5, 1.7, 1.5, 1.3], 24), SATCHEL[0], sh(nx - 10, ny, nx - 2, ny + 10, SATCHEL[1], 0.8), sh(nx, ny + 30, nx - 3, ny + 16, SATCHEL[2], 0.7));
  // head
  c.save(); c.translate(head[0], head[1]); c.rotate(head[2]); herHead(c, { shut, smile, t }); c.restore();
  form(c, (q) => blob(q, [[nx - 8, ny - 2.6], [nx - 1, ny - 1], [nx + 6, ny - 1.6], [nx + 8, ny + 2], [nx + 1, ny + 5], [nx - 7, ny + 3.6], [nx - 11, ny + 0.6]]), CLOAK[0], sh(nx + 12, ny, nx + 1, ny + 1, mixHex(CLOAK[1], LAMPLIGHT, 0.3), 0.85), sh(nx - 12, ny - 6, nx - 4, ny + 1, MOONLIGHT, 0.5), sh(nx, ny + 9, nx - 1, ny + 2, CLOAK[2], 0.7));
  // her arm round his neck, and the small hand on his shoulder
  const span = Math.hypot(hand[0] - shoulder[0], hand[1] - shoulder[1]);
  const slack = Math.sqrt(Math.max(4, 17.5 ** 2 - (Math.min(span, 34.8) / 2) ** 2));
  const elbow = [(shoulder[0] + hand[0]) / 2 + 0.25 * slack, (shoulder[1] + hand[1]) / 2 + 0.95 * slack];
  const way = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const wrist = turned(hand, [-4.6, 0], way);
  const arm = [shoulder, elbow, wrist];
  within(c, (q) => { q.rect(150, -140, 64, 62); }, (q) => form(q, limb(arm.map(([x, y]) => [x - 1.2, y + 2.6]), [5.2, 5, 4], 30), rgba('#1a1c50', 0.35))); // it lies on him, so it throws a small shadow
  const small = [HERS.skin[0], HERS.skin[1], HERS.skin[2]];
  const finger = (from, to, r) => form(c, limb([turned(hand, from, way), turned(hand, to, way)], [r, 0.86 * r], 8), small[0], sh(hand[0] + 8, hand[1] - 6, hand[0], hand[1], small[1], 0.9), sh(hand[0] - 2, hand[1] + 7, hand[0], hand[1] + 1, small[2], 0.5));
  form(c, (q) => { const pts = [[-5, -2.9], [0, -3.5], [3, -2.8], [3.4, 2.6], [0, 3.4], [-5, 2.9]].map((p) => turned(hand, p, way)); blob(q, pts); }, small[0], sh(hand[0] + 8, hand[1] - 6, hand[0] - 2, hand[1], small[1], 0.9), sh(hand[0] - 4, hand[1] + 7, hand[0] - 1, hand[1] + 1, small[2], 0.6));
  [[-2.5, 6], [-0.9, 7.3], [0.8, 7.2], [2.3, 6]].forEach(([v, far]) => finger([2, v], [far, v * 1.15 + 0.5], 1.05));
  finger([-1, -2.6], [2.6, -5], 1.1);
  form(c, limb(arm, [5.6, 5.3, 3.9], 36), coat, sh(shoulder[0] + 40, shoulder[1] + 2, elbow[0] - 4, elbow[1] - 2, mixHex(lit, LAMPLIGHT, 0.45), 0.85), sh(shoulder[0] - 8, shoulder[1] - 8, shoulder[0] + 4, shoulder[1] + 2, MOONLIGHT, 0.5), sh(elbow[0], elbow[1] + 9, elbow[0] - 1, elbow[1] - 1, dark, 0.8));
  for (const u of [-1.6, 1.4]) line(c, [turned(elbow, [-4, u - 1], way - 0.3), turned(elbow, [0, u], way - 0.2), turned(elbow, [4.4, u + 0.6], way)], 0.6, rgba(dark, 0.5));
  line(c, [turned(wrist, [0.4, -3.6], way), turned(wrist, [1.1, 0], way), turned(wrist, [0.4, 3.6], way)], 0.8, '#efe6f6');
  c.restore();
}

// ═════════════════════════ the night round them ═════════════════════════
/** So far to the left of our look and above it stands the moon: it lies at no distance, so it stays there wherever the camera goes */
const MOON = { across: -0.338, up: 0.585, r: 0.039 };
/** The moon behind the panes of his window */
export function moonOutside(ctx, S) {
  const [x, y, r] = [W / 2 + MOON.across * S.f, S.yh - MOON.up * S.f, MOON.r * S.f];
  if (y < -5 * r) return;
  const { x: [x0, x1], y: [low, top] } = HENRY.window;
  for (const i of [0, 1, 2]) for (const [from, to] of [[low, 3.35], [3.41, top]]) {
    const [a, b] = [S.pt(mix(x0, x1, i / 3) + (i && 0.03), to, HENRY.back), S.pt(mix(x0, x1, (i + 1) / 3) - (i < 2 && 0.03), from, HENRY.back)];
    within(ctx, [a, [b[0], a[1]], b, [a[0], b[1]]], (c) => {
      halo(c, x, y, 7 * r, '#cfd8ff', 0.5, { grain: 0.5 });
      form(c, (q) => q.arc(x, y, r, 0, 7), '#fff1cc', sh(x - 1.2 * r, y - r, x + 0.2 * r, y, '#fffdf2', 0.9), sh(x + 1.3 * r, y + r, x + 0.1 * r, y + 0.1 * r, '#e9c998', 0.7));
      for (const [u, v, size] of [[0.28, -0.3, 0.2], [-0.34, 0.26, 0.26], [0.36, 0.38, 0.13]]) form(c, (q) => q.arc(x + u * r, y + v * r, size * r, 0, 7), rgba('#e2bf94', 0.55));
    });
  }
}
/** Only the lamp is awake, share 0..1. First, before the bed: the room behind them sinks into deep blue, only round the lamp { x, y, w, h } it stays. Then, over everything: its light on the two of them, head = where his is */
function glowOver(ctx, mode, alpha, [x, y, r], stops) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = mode;
  ctx.globalAlpha *= alpha;
  const g = ctx.createRadialGradient(x, y, 0.05 * r, x, y, r);
  for (const [u, colour] of stops) g.addColorStop(u, colour);
  ctx.fillStyle = g;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}
export const roomSinks = (ctx, { lamp }, share) => glowOver(ctx, 'multiply', share, [lamp.x + lamp.w / 2, lamp.y, 1500], [[0, '#ffe9c8'], [0.22, '#c0a6c4'], [0.5, '#7078c0'], [1, '#5660b4']]);
export function lampOnThem(ctx, { lamp, head }, share) {
  const [x, y] = [mix(head.x, lamp.x + lamp.w / 2, 0.2), head.y + 0.09 * H];
  glowOver(ctx, 'multiply', share, [x, y, 1400], [[0, '#ffffff'], [0.4, '#fff4e6'], [0.68, '#b6a6d8'], [1, '#6a66b4']]);
  glowOver(ctx, 'soft-light', 0.6 * share, [x, y, 640], [[0, '#ffbe68'], [0.55, 'rgba(255,176,96,0.5)'], [1, 'rgba(255,160,90,0)']]);
  halo(ctx, lamp.x + lamp.w / 2, lamp.y + 0.6 * lamp.h, 2.6 * lamp.w, LAMPLIGHT, 0.42 * share, { grain: 0.45 });
}

// ═════════════════════════ the cloth of the clip ═════════════════════════
/**
 * The way of the cloth, px of the picture. Each stop: [share of the way, upper edge, middle, lower edge], three points each from left to right.
 * It begins inside the cloth that the girl swings in the clip (second 874.95), covers everything, and sinks away past us to the lower left, where the girl wears it round her shoulders
 */
const CLOTH_WAY = [
  [0, [[440, 190], [446, 186], [452, 190]], [[396, 430], [402, 430], [408, 430]], [[496, 700], [504, 706], [512, 710]]],
  [0.14, [[330, 20], [560, -20], [760, 20]], [[250, 440], [520, 430], [800, 410]], [[380, 960], [640, 1010], [900, 960]]],
  [0.35, [[-420, -520], [860, -640], [2300, -520]], [[-700, 480], [900, 520], [2640, 500]], [[-500, 1620], [960, 1760], [2460, 1620]]],
  [0.46, [[-420, -420], [780, -560], [2260, -700]], [[-760, 560], [700, 620], [2460, 480]], [[-560, 1740], [860, 1860], [2300, 1700]]],
  [0.66, [[-60, 60], [520, 150], [1060, 20]], [[-420, 640], [420, 700], [1180, 620]], [[-520, 1280], [340, 1420], [1120, 1260]]],
  [0.84, [[-620, 560], [-180, 600], [330, 760]], [[-760, 900], [-240, 960], [380, 1040]], [[-820, 1380], [-260, 1500], [300, 1380]]],
  [1, [[-1100, 1060], [-620, 1110], [-120, 1180]], [[-1160, 1260], [-660, 1330], [-120, 1370]], [[-1180, 1660], [-680, 1720], [-160, 1660]]],
];
const FOLDS = [[0.03, 0.1, 0.9], [0.14, 0.07, 0.6], [0.23, 0.12, 1], [0.37, 0.06, 0.55], [0.45, 0.13, 0.95], [0.6, 0.08, 0.7], [0.69, 0.12, 1], [0.84, 0.07, 0.6], [0.92, 0.07, 0.8]];
/** The cloth flies over us. u 0..1, on top of whatever is there */
export function clothFlies(ctx, u, t) {
  if (u <= 0 || u >= 1) return;
  const i = Math.max(0, CLOTH_WAY.findLastIndex(([from]) => u >= from));
  const near = [i - 1, i, i + 1, i + 2].map((n) => CLOTH_WAY[Math.min(CLOTH_WAY.length - 1, Math.max(0, n))]);
  const go = lin(near[1][0], near[2][0], u);
  const edge = (row) => [0, 1, 2].map((n) => [0, 1].map((axis) => { // a curve through the stops, so that it never halts
    const [a, b, c, d] = near.map((stop) => [stop[0], stop[row][n][axis]]);
    const slope = (p, q) => (q[0] > p[0] ? (q[1] - p[1]) / (q[0] - p[0]) : 0);
    const [ma, mb, span] = [(slope(a, b) + slope(b, c)) / 2, (slope(b, c) + slope(c, d)) / 2, c[0] - b[0]];
    const [p2, p3] = [go * go, go ** 3];
    return (2 * p3 - 3 * p2 + 1) * b[1] + (p3 - 2 * p2 + go) * span * ma + (3 * p2 - 2 * p3) * c[1] + (p3 - p2) * span * mb;
  }));
  const rows = [1, 2, 3].map((row) => spline(edge(row), 24));
  const size = Math.hypot(rows[1][24][0] - rows[1][0][0], rows[1][24][1] - rows[1][0][1]);
  const at = (a, b) => { // a 0..1 across the folds, b 0..1 along them
    const n = Math.min(23, Math.floor(a * 24));
    const [top, mid, low] = rows.map((line) => [0, 1].map((axis) => mix(line[n][axis], line[n + 1][axis], a * 24 - n)));
    const [p, q, r] = [(1 - b) * (1 - 2 * b), 4 * b * (1 - b), b * (2 * b - 1)];
    const wave = 0.024 * size * Math.sin(5.2 * b - 11 * t + 7 * a) * (0.3 + b) + 0.012 * size * Math.sin(9 * b - 7 * t + 15 * a);
    return [p * top[0] + q * mid[0] + r * low[0] + wave, p * top[1] + q * mid[1] + r * low[1] + 0.02 * size * Math.sin(9.4 * a + 6 * t) * (b - 0.1)];
  };
  const steps = Array.from({ length: 15 }, (_, n) => n / 14);
  const outline = [...steps.map((a) => at(a, 0)), ...steps.map((b) => at(1, b)), ...steps.toReversed().map((a) => at(a, 1)), ...steps.toReversed().map((b) => at(0, b))];
  const ours = lin(0, 0.16, u); // it comes out of the clip with the colour it has there
  const [base, lit, dark] = [mixHex('#5a1a5e', CLOAK[0], ours), ...CLOAK.slice(1)];
  const strip = (from, to) => [...steps.map((b) => at(from + 0.02 * Math.sin(4 * b + 9 * from), b)), ...steps.toReversed().map((b) => at(to + 0.02 * Math.sin(4 * b + 9 * to), b))];
  form(ctx, outline, base, (c) => {
    for (const [a, wide, deep] of FOLDS) { // each fold: a lit side, a crest, a dark side
      const [left, crest, right] = [at(a, 0.5), at(a + 0.45 * wide, 0.5), at(a + wide, 0.5)];
      form(c, strip(a, a + 0.47 * wide), null, sh(...crest, ...left, lit, 0.62 * deep * ours, 1.6));
      form(c, strip(a + 0.45 * wide, a + wide), null, sh(...crest, ...right, dark, 0.85 * deep * ours, 1.6));
    }
  }, sh(...at(0.5, 1.15), ...at(0.5, 0.5), dark, 0.5));
}
