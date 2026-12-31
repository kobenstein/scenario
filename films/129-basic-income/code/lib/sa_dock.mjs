// S.34, S.35: the loading dock of before. You did not show up, the telephone on the wall yelled at you. Now it hangs still. S.36: a last line for the clipboard.
import { art, form, halo, kf, lin, mix, orb, rgba, scrawl, sh, type, xo } from '../../../../bausatz/index.mjs';
import { glow, ground } from './s7_parts.mjs';
import { beam, crate, motes, placed, rect, settle } from './sa_parts.mjs';
import { ballpoint, beadChain, clipboard, WHO, writingHand } from './signs.mjs';
import { becomes, cord, receiver, smallPrint } from './s5b_parts.mjs';
import { dashed } from './s5c_parts.mjs';
import { filmed, track } from './s4_parts.mjs';

const WIDE = 2500;
const HIGH = 1320;
const DOCK = [[0, '#141128'], [0.32, '#2c2244'], [0.58, '#5c3f56'], [0.8, '#b0704c'], [1, '#f4c88a']];
const dockArt = () => art('129j dock', WIDE, HIGH, (c) => {
  c.drawImage(ground('j dock wall', WIDE, 1000, [[1620, 560, 520, 1.5, 0.7], [560, 380, 380, 1.2, 0.3]], { stops: DOCK, low: 0.14, seed: 1011 }), 0, 0);
  for (let y = 40; y < 980; y += 70) for (let x = -40; x < 1120; x += 150) form(c, rect(x + ((y / 70) % 2) * 75, y, 144, 64), null, sh(x + 160, y, x, y + 70, '#e0a878', 0.09));
  form(c, rect(1180, 190, 900, 800), '#241a36', sh(2100, 0, 2020, 0, '#e0a878', 0.5)); // the dock gate, wide open to a truck that waits
  form(c, rect(1220, 230, 820, 760), '#e8b070', orb(1640, 560, 520, '#fff0cc', 0.95));
  form(c, rect(1300, 330, 660, 660), '#6a5a78', sh(1980, 320, 1500, 900, '#d9b0a0', 0.5)); form(c, rect(1326, 356, 608, 634), '#2c2244', sh(1630, 1000, 1630, 480, '#8a5a5c', 0.5));
  for (let i = 0; i < 5; i++) form(c, rect(1220, 230 + i * 17, 820, 13), '#7a6a84', sh(0, 228 + i * 17, 0, 242 + i * 17, '#ffe0b4', 0.7));
  form(c, rect(0, 985, WIDE, 340), '#4a3450', sh(1640, 960, 1640, 1240, '#e0a060', 0.6), sh(300, 1340, 500, 1080, '#141128', 0.7));
  for (let i = 0; i < 12; i++) form(c, [[1180 + i * 78, 990], [1218 + i * 78, 990], [1196 + i * 78, 1018], [1158 + i * 78, 1018]], i % 2 ? '#e6d5ac' : '#241a36');
  crate(c, 1010, 1010, 230, { tone: 'far' }); crate(c, 1010, 836, 210, { tone: 'far' }); crate(c, 780, 1016, 240, { tone: 'far' });
}, 1);
const PHONE = { x: 470, y: 330 };
const boxArt = () => art('129j wall phone', 340, 430, (c) => {
  form(c, (q) => q.roundRect(24, 34, 300, 380, 34), rgba('#0c0a1c', 0.45));
  form(c, (q) => q.roundRect(10, 14, 300, 380, 34), '#1d5a62', sh(340, 0, 60, 260, '#b9f2e0', 0.8), sh(-10, 420, 120, 240, '#071a2c', 0.8));
  form(c, (q) => q.arc(186, 236, 92, 0, 7), '#e6d5ac', sh(280, 140, 120, 300, '#fff6dc', 0.8));
  for (let i = 0; i < 10; i++) { const a = -0.4 + i * 0.56; form(c, (q) => q.arc(186 + 64 * Math.cos(a), 236 + 64 * Math.sin(a), 15, 0, 7), '#0f3444'); }
  form(c, (q) => q.arc(186, 236, 30, 0, 7), '#1d5a62', orb(192, 228, 30, '#b9f2e0', 0.6));
  for (const x of [60, 250]) form(c, (q) => q.roundRect(x, 70, 30, 56, 8), '#0f3444', sh(x + 34, 0, x + 6, 0, '#8fd6c2', 0.7));
}, 1);
/** What comes out of the receiver: jagged waves of sound that run over the dock, wider and thinner the further they get. x, y = the earpiece, power 0..1 */
const WAVES = 6;
function yell(ctx, x, y, power, t) {
  if (power <= 0.03) return;
  ctx.save();
  ctx.globalAlpha *= lin(0.03, 0.4, power);
  glow(ctx, x + 60, y - 20, 520 * power, '#e08a3c', 0.6);
  for (let n = WAVES - 1; n >= 0; n--) {
    const run = Math.floor(t * 2.6 + n / WAVES);
    const u = (t * 2.6 + n / WAVES) % 1;
    const reach = 70 + 1010 * u ** 0.85 * (0.6 + 0.4 * power);
    const thick = mix(46, 15, u) * power;
    const teeth = 19;
    const edge = (r) => Array.from({ length: teeth }, (_, i) => { const a = -0.95 + (1.45 * i) / (teeth - 1); const jag = (i % 2 ? 1 : -1) * mix(16, 44, u) * (0.75 + 0.35 * Math.sin(i * 2.3 + run * 1.7 + n)); return [x + (r + jag) * Math.cos(a), y + (r + jag) * Math.sin(a) * 0.86]; });
    ctx.save();
    ctx.globalAlpha *= Math.min(1, u * 9) * (1 - lin(0.55, 1, u)) ** 0.8;
    form(ctx, [...edge(reach), ...edge(Math.max(6, reach - thick)).reverse()], u < 0.45 ? '#e8a04c' : '#b8683c', orb(x, y, reach * 1.02, u < 0.45 ? '#fff0c4' : '#f0b060', 0.85));
    ctx.restore();
  }
  ctx.restore();
}
/** The dashed outline of somebody who is not there: x, y = between the feet, h = height */
function missing(ctx, x, y, h, a, t) {
  if (a <= 0) return;
  const at = (px, py) => [x + px * h, y + py * h];
  const style = { a, t, width: 7, dash: [22, 18] };
  dashed(ctx, (c) => { c.ellipse(...at(0, -0.9), 0.06 * h, 0.075 * h, 0, 0, 7); }, style);
  dashed(ctx, (c) => { c.moveTo(...at(-0.05, -0.81)); for (const list of [[-0.13, -0.8, -0.16, -0.68, -0.17, -0.48], [-0.17, -0.36, -0.14, -0.26, -0.13, -0.24], [-0.1, -0.23, -0.09, -0.2, -0.09, -0.12], [-0.09, -0.06, -0.1, 0, -0.09, 0], [-0.05, 0.01, -0.02, 0.01, -0.015, -0.02], [-0.01, -0.1, 0.01, -0.1, 0.015, -0.02], [0.02, 0.01, 0.05, 0.01, 0.09, 0], [0.1, 0, 0.09, -0.06, 0.09, -0.12], [0.09, -0.2, 0.1, -0.23, 0.13, -0.24], [0.14, -0.26, 0.17, -0.36, 0.17, -0.48], [0.16, -0.68, 0.13, -0.8, 0.05, -0.81]]) c.bezierCurveTo(...at(list[0], list[1]), ...at(list[2], list[3]), ...at(list[4], list[5])); }, style);
}
/** The receiver: on its hook until it is picked up by nobody, then it swings on its cord */
const hangs = (t, s) => {
  const start = s.w('called') + 0.12;
  const falls = lin(start, start + 0.42, t) ** 2;
  const since = Math.max(0, t - start - 0.42);
  const swing = 0.5 * Math.exp(-0.42 * since) * Math.sin(since * 3.1 + 0.5) * (falls >= 1 ? 1 : 0);
  const [hx, hy] = [PHONE.x + 176, PHONE.y + 48];
  const long = 470;
  return { falls, swing, x: mix(hx, hx + Math.sin(swing) * long, falls), y: mix(hy, hy + 60 + Math.cos(swing) * long, falls), rot: mix(0, -Math.PI / 2 - swing * 1.2, falls), from: [PHONE.x + 60, PHONE.y + 388] };
};
export const dockShot = filmed(track((s) => [
  [s.a - 0.6, 1330, 650, 0.9], [s.w('show up') + 0.2, 1300, 660, 0.92, (u) => u], [s.w('called') + 0.1, 1010, 650, 1.02], [s.w('yelled') + 0.4, 1060, 680, 1.08], [s.r('S.35') + 0.1, 960, 730, 1.16], [s.b + 0.6, 690, 830, 1.6],
]), (ctx, t, s) => {
  ctx.drawImage(dockArt(), 0, 0, WIDE, HIGH);
  beam(ctx, [[1220, 300], [2040, 300]], [[500, 1320], [2000, 1320]], { a: 0.22, colour: '#ffd08c' });
  const loud = kf(t, [[s.w('yelled') - 0.12, 0], [s.w('yelled') + 0.12, 1, xo], [s.w('yelled') + 0.3, 0.72], [s.w('you', 1) - 0.05, 0.72], [s.w('you', 1) + 0.15, 1.12, xo], [s.w('nobody') - 0.1, 0.9], [s.w('nobody') + 0.25, 0]]);
  missing(ctx, 1590 + loud * (34 + 7 * Math.sin(t * 38)), 1112 + 4 * loud * Math.sin(t * 47), 760 - 26 * loud, settle(s.w('show up') - 0.35, s.w('show up') + 0.1, t) * (1 - 0.75 * settle(s.w('nobody'), s.w('nobody') + 0.4, t)), t);
  const ring = lin(s.w('somebody') - 0.25, s.w('somebody') - 0.15, t) * (1 - lin(s.w('called') + 0.1, s.w('called') + 0.14, t));
  const shake = ring * Math.sin(t * 60) * 7 * (Math.sin(t * 9) > -0.2 ? 1 : 0.2);
  const at = hangs(t, s);
  ctx.drawImage(boxArt(), PHONE.x + shake, PHONE.y);
  halo(ctx, PHONE.x + 170, PHONE.y + 200, 420, '#ffd08c', 0.5 * ring);
  cord(ctx, at.from, [at.x - 10 * Math.cos(at.rot), at.y + mix(30, -150, at.falls)], mix(90, 60, at.falls), { turns: 24, size: 10, wide: 6 });
  yell(ctx, at.x + 46 * Math.cos(at.swing) + 110 * Math.sin(at.swing), at.y + 113 * Math.cos(at.swing), loud, t);
  if (!dockShot.gone) receiver(ctx, at.x + shake + 5 * loud * Math.sin(t * 52), at.y, 300, at.rot);
  motes(ctx, t, { x: 700, y: 200, w: 1400, h: 800, count: 22, seed: 71, a: 0.45 });
}, (t, s) => [980, 540, 1420, 0.52, '#0f0c20']);
/** The receiver as it hangs there */
export const hangingReceiver = (t, s) => { const { x, y } = hangs(t, s); return dockShot.on(rect(x - 5, y - 150, 10, 300))(t, s); };

// ── S.36: the last line ──
const PLAN = { x: 1000, y: 330, w: 1560 }; // the clipboard, larger than the picture
const K = PLAN.w / 1000;
const onPlan = (ux, uy) => [PLAN.x + (ux - 500) * K, PLAN.y + (uy - 650) * K];
const LINE = { x: 130, y: 1206, xh: 45 };
const planArt = () => art('129j last line', 1060, 1360, (c) => {
  c.translate(30, 30);
  clipboard(c, 500, 650, 1000, { bars: [0.5, 0.5], pen: false, shadow: 0, den: 1.5 });
  smallPrint(c, 690, 420, 200, 9, { step: 46, thick: 9, color: '#2b46a8', a: 0.75, seed: 12 });
  form(c, rect(92, 872, 816, 5), '#2a2146');
  const label = (text, x, y, size, color, align) => type(c, text, x, y, { size, font: 'sans', weight: 700, sp: size * 0.18, color, align });
  for (const [y, text] of [[900, 'AMOUNT'], [1010, 'MATH']]) { form(c, rect(92, y, 300, 86), '#fffaea', sh(80, y - 10, 260, y + 90, '#e8d4a4', 0.4)); label(text, 112, y + 56, 34, '#2a2146', 'left'); }
  for (const [x, y, rot, text] of [[662, 944, -0.05, 'THE DAY THE JOBS GO'], [670, 1052, 0.04, 'THE GRANDPARENTS']]) placed(c, x, y, 1, rot, (q) => { form(q, [[-246, -46], [246, -50], [252, -20], [244, 10], [250, 44], [-250, 48], [-244, 16], [-252, -16]], '#dcc48c', sh(0, -60, 0, 0, '#fff2c8', 0.8), sh(0, 64, 0, 4, '#9a7850', 0.6)); q.save(); q.translate(0, 14); type(q, text, 0, 0, { size: 36, font: 'sans', weight: 700, sp: 6.5, color: '#3a2a52', align: 'center' }); q.restore(); });
}, 1.5);
const deskArt = () => art('129j plan desk', 3000, 1640, (c) => c.drawImage(ground('j plan desk', 3000, 1640, [[1150, 800, 760, 1.4, 0.62]], { stops: DOCK, low: 0.12, seed: 1012 }), 0, 0), 1);
const [penX, penY] = onPlan(1010, 760); // here the ballpoint hangs on its chain
export const lineShot = filmed(track((s) => [[s.a - 0.6, 1850, 584, 1.5], [s.r('S.36') + 0.3, 1780, 610, 1.42], [s.w('Flint') + 0.1, 1120, 900, 1.12], [s.w('plan') + 0.3, 1010, 1020, 1.24, (u) => u], [s.b + 0.6, 1000, 1080, 1.36, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), -150, -80, 3000, 1640);
  form(ctx, rect(onPlan(0, 0)[0] + 26, onPlan(0, 0)[1] + 40, 1000 * K, 1310 * K), rgba('#0c0a1c', 0.5));
  ctx.drawImage(planArt(), ...onPlan(-30, -30), 1060 * K, 1360 * K);
  const takes = settle(s.w('Bergmann') - 0.15, s.w('Bergmann') + 0.35, t); // your hand comes for the pen
  const goes = settle(s.w('Bergmann') + 0.4, s.w('Flint') + 0.2, t); // and takes it to the line
  const written = lin(s.w('Flint') + 0.25, s.w('plan') + 0.05, t);
  const tip = scrawl(ctx, 'someone who asks', ...onPlan(LINE.x, LINE.y), LINE.xh * K, { u: written, color: '#2b46a8', lw: 0.17 });
  const start = written > 0 ? tip : onPlan(LINE.x, LINE.y);
  const swing = 0.26 * Math.exp(-1.2 * Math.max(0, t - s.a)) * Math.sin(Math.max(0, t - s.a - 0.62) * 5);
  const hanging = [penX + 10 + Math.sin(swing) * 330, penY + 330];
  const clip = onPlan(985, 470);
  const away = settle(s.w('plan') + 0.2, s.w('plan') + 0.75, t);
  const at = [mix(hanging[0], start[0], goes) + 260 * away, mix(hanging[1], start[1], goes) + 90 * away];
  const grip = settle(0.65, 1, takes); // the pen tips over into the hand, the chain stays on its end
  const [penLong, penRot] = [mix(340, 430, grip), mix(-Math.PI / 2 - swing, -0.62, grip)];
  const penTop = [at[0] + 0.98 * penLong * Math.cos(penRot), at[1] + 0.98 * penLong * Math.sin(penRot)];
  beadChain(ctx, clip, penTop, 70, 9);
  if (takes < 1) placed(ctx, hanging[0], hanging[1], 1, 0, (c) => ballpoint(c, 0, 0, penLong, penRot));
  if (takes > 0) { ctx.save(); ctx.translate(620 * (1 - takes), 420 * (1 - takes)); writingHand(ctx, ...at, 430, { t, look: WHO.you.look, moving: written > 0 && written < 1 ? 1 : 0, lift: Math.max(1 - lin(0.9, 1, goes), away), pen: takes >= 1, l: 0.7, r: 0.5 }); ctx.restore(); }
}, () => [980, 560, 1400, 0.46, '#0f0c20']);
/** The pen on its chain, still at rest */
export const hangingPen = lineShot.on(rect(penX + 5, penY - 10, 10, 340));
/** The written line */
export const writtenLine = lineShot.on([onPlan(LINE.x - 10, LINE.y - 76), onPlan(890, LINE.y - 76), onPlan(890, LINE.y + 34), onPlan(LINE.x - 10, LINE.y + 34)]);
/** The receiver turns on its cord until only its edge is left, and comes round as the pen on its chain. The one that turns is the only one */
export const receiverToPen = (next, s) => {
  let tilt = -Math.PI / 2;
  const way = becomes({ from: hangingReceiver, to: hangingPen, fade: [0.48, 0.97], lead: 0.4, dur: 1.0, paint(ctx, { x, y, h }, share) {
    const turn = Math.cos(Math.PI * share);
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.05, Math.abs(turn)), 1);
    if (turn > 0) receiver(ctx, 0, 0, h, mix(tilt, -Math.PI / 2, share)); else ballpoint(ctx, 0, h / 2, h, -Math.PI / 2);
    ctx.restore();
  } })(next, s);
  return { ...way, fn(ctx, u, before, after, t, ...rest) {
    tilt = hangs(t, s).rot;
    dockShot.gone = u > 0.14;
    way.fn(ctx, u, before, after, t, ...rest);
    dockShot.gone = false;
  } };
};
