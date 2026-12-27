// The prize: a china piggy bank as big as a calf, and the pigeon that sits down on it (4.10, 4.11, 4.18 to 4.20).
//   pig(ctx, cam.put spot …) is drawn with cam.on: origin between its feet, one unit = one metre, 1.5 m high, its snout to the right
//   pigeon(ctx, t, { fly, turn, sit })   origin at its feet, one unit = one metre
import { art, blob, circlePts, clamp, form, limb, mix, mixHex, orb, rgba, scaled, sh, spline, trace, type } from '../../../../bausatz/index.mjs';

const CHINA = {
  noon: { base: '#e3a9a4', lit: '#fff1e2', dark: '#7a4a78', foot: '#c98a92', ink: '#27306f', side: 1 },
  morning: { base: '#d09a9c', lit: '#ffe3bd', dark: '#553a74', foot: '#a97084', ink: '#241f5c', side: -1 },
  against: { base: '#4a3a6c', lit: '#cfe6f6', dark: '#1a1840', foot: '#322a58', ink: '#ffeccb', side: 0 },
  dusk: { base: '#a05a7c', lit: '#ffb27e', dark: '#381a52', foot: '#74406a', ink: '#ffe1bd', side: -1 },
};
export const PIG = { high: 1.5, back: 1.42, slot: [-0.1, 1.44] };
const BODY = [[-0.98, 0.86], [-0.86, 1.2], [-0.5, 1.4], [-0.05, 1.45], [0.4, 1.38], [0.72, 1.2], [0.86, 0.9], [0.78, 0.6], [0.45, 0.4], [-0.1, 0.34], [-0.62, 0.42], [-0.9, 0.62]];
const HEAD = [[0.5, 1.2], [0.66, 1.42], [0.9, 1.46], [1.1, 1.34], [1.22, 1.14], [1.34, 1.08], [1.4, 0.96], [1.38, 0.82], [1.28, 0.74], [1.1, 0.7], [0.84, 0.66], [0.6, 0.8]];
const up = (points) => points.map(([x, y]) => [x * 100, -y * 100]);
const picture = (mood) => art(`4a pig ${mood}`, 1120, 720, (c) => { // 4 px per centimetre
  const { base, lit, dark, foot, ink, side } = CHINA[mood];
  c.scale(4, 4);
  c.translate(126, 168);
  const against = side === 0;
  const light = (x0, x1, y0, y1, a = 0.9) => (side >= 0 && !against ? sh(x1, y0, mix(x1, x0, 0.62), mix(y0, y1, 0.7), lit, a) : sh(x0, y0, mix(x0, x1, 0.62), mix(y0, y1, 0.7), lit, a));
  const rimlight = (points) => (against ? [(q) => { q.strokeStyle = lit; q.lineWidth = 3.4; q.beginPath(); trace(q, points); q.stroke(); }] : []);
  const leg = (x, far) => {
    const shape = [[x - 13, -48], [x + 14, -48], [x + 12, -4], [x + 9, 0], [x - 10, 0], [x - 12, -4]];
    form(c, shape, far ? mixHex(foot, dark, 0.7) : foot, sh(x, -50, x, -24, dark, 0.8), far || against ? null : light(x - 13, x + 13, -20, -10, 0.7));
    form(c, [[x - 12, -9], [x + 11, -9], [x + 9, 0], [x - 10, 0]], mixHex(dark, foot, 0.25));
  };
  leg(-40, true);
  leg(46, true);
  c.strokeStyle = mixHex(base, dark, 0.35); // the tail
  c.lineWidth = 5;
  c.lineCap = 'round';
  c.beginPath();
  trace(c, spline([[-92, -92], [-103, -92], [-110, -100], [-105, -108], [-98, -102], [-104, -93], [-115, -95], [-120, -106]], 50), false);
  c.stroke();
  const body = spline([...up(BODY), up(BODY)[0]], 90);
  form(c, body, base, light(-96, 96, -150, -30, 0.95), sh(0, -28, 0, -96, dark, 0.9), orb(side >= 0 ? 26 : -46, -128, 46, lit, against ? 0.2 : 0.8), ...rimlight(body));
  leg(-62, false);
  leg(28, false);
  const ear = (x, y, turn, far) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    form(c, (q) => blob(q, [[-11, 4], [-9, -20], [6, -34, 1], [16, -12], [12, 6]]), far ? mixHex(base, dark, 0.55) : mixHex(base, dark, 0.12), sh(14, -20, -6, 0, lit, far || against ? 0.25 : 0.7), sh(0, 8, 0, -8, dark, 0.7));
    c.restore();
  };
  ear(92, -140, 0.35, true);
  const head = spline([...up(HEAD), up(HEAD)[0]], 90);
  form(c, head, base, light(50, 140, -150, -60, 0.95), sh(40, -90, 84, -96, dark, 0.45), sh(90, -62, 96, -92, dark, 0.8), ...rimlight(head));
  form(c, (q) => q.ellipse(136, -92, 8, 14, 0.06, 0, 7), mixHex(base, dark, 0.3), light(128, 144, -106, -80, 0.6)); // the snout
  for (const y of [-97, -87]) form(c, (q) => q.ellipse(138, y, 2.4, 3.4, 0, 0, 7), dark);
  ear(78, -138, -0.15, false);
  c.strokeStyle = dark; // an eye that is shut: it sleeps on its money
  c.lineWidth = 2.6;
  c.beginPath();
  c.arc(110, -112, 7, 0.35, 2.7);
  c.stroke();
  form(c, [[-28, -145.5], [6, -146], [6, -142], [-28, -141.5]], '#140f2c'); // the slot
  type(c, '$1,000,000', -12, -74, { size: 36, align: 'center', color: ink });
});
/** mood: which light falls on it. Draw it with cam.on */
export function pig(c, { mood = 'noon', flip = false } = {}) {
  c.save();
  if (flip) c.scale(-1, 1);
  c.drawImage(picture(mood), -1.26, -1.68, 2.8, 1.8);
  c.restore();
}
/** The same with the price the right way round, for a pig that looks to the left */
export const pigOutline = () => [...spline([...up(BODY), up(BODY)[0]], 40), ...spline([...up(HEAD), up(HEAD)[0]], 40)];
/** Its shadow, for shadowOn(): 1000 units = its height */
export const pigShade = (colour) => (c) => {
  c.save();
  c.scale(1000 / 150, 1000 / 150);
  for (const points of [spline([...up(BODY), up(BODY)[0]], 40), spline([...up(HEAD), up(HEAD)[0]], 40), [[-75, -50], [-49, -50], [-52, 0], [-72, 0]], [[15, -50], [58, -50], [55, 0], [18, 0]]]) form(c, points, colour);
  c.restore();
};

/** fly 0 = it sits … 1 = wings out · beat = radians of the wing beat · turn −1 … 1 = which way it looks, through 0 it faces us · sit 0..1 = it has made itself comfortable */
export function pigeon(ctx, t, { fly = 0, beat = 0, turn = 1, sit = 0, size = 1 } = {}) {
  const [grey, lit, dark] = ['#7f8bb0', '#eef4ff', '#39406e'];
  const wide = mix(0.42, 1, Math.abs(turn));
  scaled(ctx, 0, 0, 0.01 * size, (c) => {
    c.scale(turn < 0 ? -1 : 1, 1);
    const drop = 5 * sit;
    if (sit < 0.9 && fly < 0.6) for (const x of [-3, 3]) form(c, [[x - 0.8, -8 + drop], [x + 0.8, -8 + drop], [x + 1.2, 0], [x + 3.6, 0.6], [x - 1.2, 0.6]], '#c9727e');
    c.translate(0, drop);
    const wing = (side, tone) => {
      const a = Math.sin(beat);
      form(c, (q) => blob(q, [[-7 * wide, -22], [4 * wide, -24], [-2 + side * 9 * wide, -30 - 24 * a * fly - 8 * fly], [-10 + side * 26 * wide, -34 - 44 * a * fly], [-18 + side * 14 * wide, -24 - 20 * a * fly]]), tone, sh(6, -50, -12, -20, lit, 0.7));
    };
    if (fly > 0.05) wing(-1, mixHex(grey, dark, 0.4));
    form(c, [[-14 * wide, -20], [-38 * wide, -12], [-37 * wide, -7], [-10 * wide, -9]], dark, sh(-20, -22, -24, -8, grey, 0.6)); // tail
    const body = [[-20, -16], [-10, -26], [4, -30], [15, -25], [18, -16], [10, -7], [-6, -5], [-18, -10]].map(([x, y]) => [x * wide * (1 + 0.1 * sit), y]);
    form(c, (q) => blob(q, body), grey, sh(18 * wide, -34, -4, -12, lit, 0.85), sh(0, -2, 0, -16, dark, 0.8));
    if (fly > 0.05) wing(1, grey);
    else form(c, (q) => blob(q, [[-24 * wide, -13], [-8 * wide, -23], [7 * wide, -20], [6 * wide, -12], [-8 * wide, -9]]), mixHex(grey, dark, 0.25), sh(0, -26, -4, -12, lit, 0.45));
    const [hx, hy] = [15 * turn * Math.sign(turn || 1), -38 + 1.5 * Math.sin(t * 5) * (1 - sit)];
    form(c, limb([[9 * wide, -22], [13 * wide, -31], [hx, hy]], [9, 6.6, 6.4], 14), mixHex(grey, '#3f8f8a', 0.45), sh(24, -40, 6, -28, lit, 0.7));
    form(c, circlePts(hx, hy, 6.8, 20), grey, sh(hx + 7, hy - 4, hx - 5, hy + 3, lit, 0.75));
    form(c, [[hx + 5.4 * wide, hy - 2], [hx + 14 * wide, hy + 1.4], [hx + 5.4 * wide, hy + 3.4]], '#e0c9a4');
    form(c, circlePts(hx + 2.6 * wide, hy - 1.2, 1.4, 10), '#1a1638');
  });
}
export const tintOf = (a) => rgba('#141034', clamp(a));
