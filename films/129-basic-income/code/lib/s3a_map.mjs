// The three machines you leave alone, and the country where people really were sent money (3.12 to 3.15).
import { art, blob, form, halo, lin, mix, orb, P, personF, personS, personT, plate, rgba, sh, words, xi } from '../../../../bausatz/index.mjs';
import { booth, chances, crowd, envelope, WHO } from './signs.mjs';
import { inside, masked, rect, settle, sleeveArm } from './s4_parts.mjs';
import { above, flatOn, lettered } from './s2_parts.mjs';
import { bulb, extra } from './s3b_parts.mjs';
import { shade } from './s3a_parts.mjs';

// ── the floor: x, y in metres, one metre is about 200 km ──
const COAST = [[-124.7, 48.4], [-123, 48.3], [-122.7, 49], [-116, 49], [-110, 49], [-104, 49], [-97.2, 49], [-95.1, 49.3], [-92.5, 48.4], [-89.6, 48], [-88.3, 47.4], [-85, 46.7], [-83.6, 45.8], [-83.4, 44.2], [-82.5, 43], [-83.2, 41.9], [-81.5, 41.6], [-79, 42.7], [-79, 43.3], [-76.4, 43.6], [-75.2, 44.9], [-71.5, 45], [-70.3, 46.2], [-69.2, 47.4], [-67.8, 47], [-67, 44.8], [-69.8, 43.8], [-70.7, 42.6], [-70, 41.8], [-73.8, 40.7], [-74.1, 39.6], [-75.4, 38.4], [-76, 36.8], [-75.6, 35.3], [-77.9, 33.9], [-79.6, 32.8], [-81.3, 31.2], [-81, 29.2], [-80.1, 26.8], [-80.6, 25.2], [-81.8, 26.2], [-82.7, 28], [-83.8, 29.9], [-85.6, 29.9], [-88, 30.3], [-89.4, 29.2], [-91.3, 29.4], [-94, 29.6], [-96.6, 28.3], [-97.4, 25.9], [-99.2, 26.6], [-101.4, 29.8], [-103.2, 29], [-104.6, 29.8], [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-123.7, 38.9], [-124.4, 40.4], [-124.1, 43.5], [-123.9, 46.2]];
const RAD = Math.PI / 180;
const toFloor = ([lon, lat]) => { const rho = 1.28 - (lat - 38.5) * RAD; const a = 0.616 * (lon + 96) * RAD; return [rho * Math.sin(a) * 33, (rho * Math.cos(a) - 1.28) * 33 + 0.2]; };
/** Cities where people were given money every month: the pilots of the last years. Stockton comes first */
const CITIES = [[-121.3, 38], [-118.2, 34], [-122.6, 45.5], [-105, 39.7], [-106, 35.7], [-112, 33.4], [-97.7, 30.3], [-90.1, 30], [-90.2, 32.5], [-93.8, 32.6], [-87.7, 41.8], [-93.1, 45], [-84.4, 33.7], [-81, 34], [-77.4, 37.5], [-78.9, 35.9], [-71.1, 42.4], [-74.2, 40.7], [-82.3, 29.6]].map(toFloor);
export const STOCKTON = CITIES[0];
const landArt = () => art('129c country', 4600, 3400, (c) => { // 100 px = 1 m, origin −23 / −15
  c.drawImage(plate(4600, 3400, (x, y) => 0.1 + 0.42 * Math.exp(-((Math.hypot((x - 2300) / 1.5, y - 1700) / 1050) ** 2)), [[0, '#10154a'], [0.5, '#2a3586'], [1, '#6a78c4']], { grain: 0.3, seed: 321 }), 0, 0);
  c.translate(2300, 1500);
  const land = COAST.map(toFloor).map(([x, y]) => [x * 100, y * 100]);
  form(c, land.map(([x, y]) => [x + 16, y + 26]), rgba('#080b30', 0.6));
  form(c, land, '#454a9c', sh(-1300, -900, 300, 300, '#8d8fd2', 0.9), sh(1300, 1100, 200, 100, '#262a70', 0.75));
  inside(c, land, (q) => {
    const v = chances(322, 300);
    for (let i = 0; i < 46; i++) { // the mountains in the west
      const [x, y] = [-880 + 620 * v[i] - 60 * v[i + 50], -560 + 1000 * v[i + 100]];
      const r = 44 + 50 * v[i + 150];
      form(q, [[x - r, y + r * 0.5], [x - r * 0.1, y - r * 0.6], [x + r, y + r * 0.5]], '#3d418f', sh(x - r, y - r, x + r * 0.2, y + r * 0.2, '#a6a4dc', 0.65), sh(x + r, y + r, x, y, '#20245f', 0.8));
    }
    q.strokeStyle = rgba('#8fa4ee', 0.5); q.lineWidth = 9; q.lineCap = 'round';
    for (const river of [[[-93, 47], [-91, 43.5], [-91.2, 41], [-89.5, 37], [-91, 33], [-90, 29.4]], [[-110, 47.5], [-101, 47], [-97, 43], [-95, 39.5], [-90.4, 38.7]]]) { q.beginPath(); blob(q, river.map(toFloor).map(([x, y]) => [x * 100, y * 100]), { close: false }); q.stroke(); }
  });
  c.strokeStyle = rgba('#cdd2ff', 0.55); c.lineWidth = 5; c.beginPath(); land.forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.stroke();
}, 1);
const lamp = () => art('129c warm place', 500, 500, (c) => { halo(c, 250, 250, 245, P.amber, 1); halo(c, 250, 250, 130, P.g0, 1); }, 0.7);
const letter = () => art('129c small letter', 160, 120, (c) => envelope(c, 80, 60, 130, { open: 0, glow: 0 }), 2);

// ── the camera ──
const KEYS = (s) => [ // time, tilt, k, at x, at y, y on the screen
  [s.a - 0.9, 0.13, 380, -0.1, -9.6, 880], [s.w('machines') + 0.35, 0.16, 288, 0.1, -9.6, 850],
  [s.w('sent') + 0.25, 0.86, 59, 0.6, 2.2, 476], [s.w('conditions') + 0.5, 0.96, 62, 0.2, 2.7, 474],
  [s.w('less') + 0.35, 0.5, 104, -15.6, 0.5, 600], [s.w('while') + 0.1, 0.46, 112, -15.1, 0.4, 610],
  [s.w('them') + 0.1, 0.42, 190, STOCKTON[0] + 0.35, STOCKTON[1] - 0.2, 700], [s.b + 0.8, 0.4, 225, STOCKTON[0] + 0.2, STOCKTON[1] - 0.2, 735],
];
const mapCam = (t, s) => {
  const keys = KEYS(s);
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [a, b] = [keys[i], keys[i + 1]];
  const straight = i % 2 === 0;
  const u = straight ? lin(a[0], b[0], t) : settle(a[0], b[0], t);
  return above({ tilt: mix(a[1], b[1], u), k: Math.exp(mix(Math.log(a[2]), Math.log(b[2]), u)), at: [mix(a[3], b[3], u), mix(a[4], b[4], u)], px: [960, mix(a[5], b[5], u)] });
};
const BOOTHS = [['claude', -2.3], ['astra', 0], ['gemini', 2.3]];
const ROW = -10;
/** The closed curtain in the middle: the bathroom curtain shrinks into it */
export const curtainOutline = (t, s) => { const S = mapCam(t, s); const [x, y] = S.p(0, ROW); const h = 2.55 * S.k * S.up; const w = h * 0.525; return rect(x - w * 0.42, y - h * 0.87, w * 0.84, h * 0.69); };
/** The street lamp behind Tomas: foot on the floor and height */
const POST = { at: [STOCKTON[0] - 0.62, STOCKTON[1] - 0.25], high: 2.35 };
/** Its light, the camera flies into it and comes out under the lamp of his street */
export const stocktonGlow = (t, s) => { const S = mapCam(t, s); const [[x, y], r] = [S.p(...POST.at, POST.high), 0.13 * S.k]; return Array.from({ length: 24 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 12), y + 0.06 * S.k + r * Math.sin((i * Math.PI) / 12)]); };
/** While the camera flies into the lamp its light fills the opening, then it clears */
export const lampLight = (ctx, open, share) => { const a = lin(0, 0.12, share) * (1 - settle(0.42, 0.8, share)); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; form(ctx, open, '#ffe9b4'); ctx.restore(); } };
/** Where you walk: from the booths down to Stockton */
const WAY = [[0.95, -9.3], [0.6, -8.6], [-4, -6.6], [-8.6, -3.6], [STOCKTON[0] + 1.25, STOCKTON[1] + 0.12]];
const youAt = (t, s) => {
  const times = [s.w('people') - 0.1, s.w('people') + 0.5, s.w('every'), s.w('less'), s.w('them') + 0.25];
  if (t <= times[0]) return { at: WAY[0], go: 0, side: 0 };
  for (let i = 0; i < 4; i++) if (t < times[i + 1]) { const u = lin(times[i], times[i + 1], t); return { at: [mix(WAY[i][0], WAY[i + 1][0], u), mix(WAY[i][1], WAY[i + 1][1], u)], go: Math.min(1, (times[4] - t) / 0.25), side: i > 0 }; }
  return { at: WAY[4], go: 0, side: 1 };
};
const YEAR = 13;
const post = (i) => -20.6 + i * 0.78;
export function mapShot(ctx, t, s) {
  const S = mapCam(t, s);
  ctx.fillStyle = '#10154a';
  ctx.fillRect(0, 0, 1920, 1080);
  S.floor(ctx, 0, (c) => c.drawImage(landArt(), -23, -15, 46, 34));
  const [line, stop] = [ROW - 1.4, s.w('stopped')];
  const over = settle(stop, stop + 0.7, t);
  // behind the booths a dark hall wall, only seen at the beginning
  const wallEnd = S.p(0, line)[1];
  if (wallEnd > 0) form(ctx, rect(-10, -10, 1940, wallEnd + 10), '#171c5a', orb(960, wallEnd, 900, '#3b46a0', 0.8));
  // the words on the floor
  const paint = (gone, list, x, y, size, color) => S.floor(ctx, 0, (c) => lettered(c, x, y, (q) => { q.globalAlpha *= gone; words(q, t, list, 0, 0, { size: size * 100, align: 'center', color, sp: 6 }); }));
  const leave = 1 - settle(s.r('3.15') - 0.3, s.r('3.15') + 0.05, t); // lettering is gone before the camera cuts it
  if (S.k < 180) {
    paint(1 - settle(s.w('less') - 0.45, s.w('less') + 0.1, t), [{ w: 'EVERY', t: s.w('every') }, { w: 'MONTH,', t: s.w('month') }, { w: 'NO', t: s.w('no conditions') }, { w: 'CONDITIONS', t: s.w('conditions') }], 0.2, 10.15, 2.1, P.g1);
    paint(leave, [{ w: 'AND', t: s.w('and it') }, { w: 'IT', t: s.w('it stopped') }, { w: 'ENDED', t: stop }], -14.6, 4.3, 1.02, P.cream);
  }
  // people in the cities, a letter every month
  const order = CITIES.map((at, i) => ({ at, i })).sort((a, b) => a.at[1] - b.at[1]);
  const first = s.w('people') + 0.25;
  const beat = 0.56;
  for (const { at, i } of order) {
    const on = settle(first + 0.055 * i, first + 0.055 * i + 0.4, t) ;
    if (on <= 0) continue;
    const [x, y] = S.p(...at);
    if (x < -260 || x > 2180) continue;
    const size = S.k / 62;
    ctx.save();
    ctx.globalAlpha *= on * (i ? 1 - 0.75 * over : 1) * (0.86 + 0.14 * Math.sin(t * 2 + i));
    ctx.globalCompositeOperation = 'screen';
    ctx.drawImage(lamp(), x - 150 * size, y - 150 * size * Math.sin(S.tilt), 300 * size, 300 * size * Math.sin(S.tilt));
    ctx.restore();
    const h = on * 1.42 * S.k * mix(0.8, 1, S.up);
    if (i === 0 && S.k > 90) personF(ctx, x, y, h * 1.12, { t, ...WHO.tomas, l: 0.6, r: 1, shade: 0.5 });
    else extra(ctx, `city ${i}`, x, y, h, 0.02 * Math.sin(t * 1.4 + i), (c) => personF(c, 0, 0, 1000, { ...(i ? crowd(i * 3 + 1) : WHO.tomas), l: 0.7, r: 1, shade: 0.5 }));
    const months = Math.min(Math.floor((Math.min(t, stop) - s.w('sent') + 0.1 - 0.02 * i) / beat) + 1, YEAR);
    const newest = t - (s.w('sent') - 0.1 + 0.02 * i + (months - 1) * beat);
    for (let m = Math.max(0, months - 8); m < months; m++) {
      const age = t - (s.w('sent') - 0.1 + 0.02 * i + m * beat);
      const fall = lin(0, 0.34, age);
      const seen = lin(0, 0.16, age) * (m === months - 8 ? 1 - lin(0, 0.3, newest) : 1); // the oldest one goes when the pile is high enough
      if (seen <= 0) continue;
      const low = Math.min(m, 6 + m - Math.max(0, months - 7)) * 0.06;
      const [ex, ey] = S.p(at[0] + 0.62, at[1] + 0.25, low * 0.8 + 3.2 * (1 - xi(fall)));
      const w = 0.72 * S.k;
      ctx.save(); ctx.globalAlpha *= seen; ctx.drawImage(letter(), ex - w / 2, ey - w * 0.55, w, w * 0.75); ctx.restore();
    }
  }
  // the months as posts in the sea, shorter than the dashed line of this plan
  if (S.k > 63 && t > s.w('less') - 0.8) {
    const grow = (i) => settle(s.w('less') - 0.35 + 0.1 * i, s.w('less') + 0.05 + 0.1 * i, t);
    const last = 7;
    for (let i = 0; i < 11; i++) {
      const x = post(i);
      if (i <= last) {
        const up = grow(i) * (0.99 + 0.01 * Math.sin(t * 2 + i));
        if (up <= 0) continue;
        form(ctx, flatOn(S, [[x, 1.9], [x + 0.52, 1.9], [x + 1.7, 2.75], [x + 1.18, 2.75]]), rgba('#080b30', 0.45));
        S.box(ctx, [x, 1.4, 0], [0.52, 0.5, 1.35 * up], [P.g0, P.g2, '#8a5020']);
        const [px, py] = S.p(x, 1.9, 1.35 * up);
        form(ctx, rect(px, py, 0.52 * S.k, S.p(x, 1.9)[1] - py), P.g2, sh(px + 0.6 * S.k, py - 20, px + 0.1 * S.k, py + 60, P.g0, 0.9), sh(px, py + 1.5 * S.k, px + 0.2 * S.k, py + 0.5 * S.k, '#8a5020', 0.8));
      } else {
        const a = settle(stop - 0.1 + 0.12 * (i - last), stop + 0.3 + 0.12 * (i - last), t);
        if (a <= 0) continue;
        ctx.save(); ctx.strokeStyle = rgba('#cdd2ff', 0.8 * a); ctx.lineWidth = 4; ctx.setLineDash([13, 11]);
        const [px, py] = S.p(x, 1.9, 1.35);
        ctx.strokeRect(px, py, 0.52 * S.k, S.p(x, 1.9)[1] - py);
        ctx.restore();
      }
    }
    const [from, to] = [S.p(post(0) - 0.5, 1.65, 2.55), S.p(post(10) + 1.0, 1.65, 2.55)];
    const share = settle(s.w('less') + 0.15, s.w('plan') + 0.1, t);
    if (share > 0) {
      ctx.save(); ctx.strokeStyle = P.g0; ctx.lineWidth = 6; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 14;
      ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(mix(from[0], to[0], share), from[1]); ctx.stroke(); ctx.restore();
      ctx.save();
      ctx.globalAlpha *= leave;
      words(ctx, t, [{ w: 'LESS', t: s.w('less') }, { w: 'THAN', t: s.w('than') }, { w: 'THIS', t: s.w('this plan') }, { w: 'PLAN', t: s.w('plan') }], (from[0] + to[0]) / 2, from[1] - 0.24 * S.k, { size: 0.8 * S.k, align: 'center', color: P.g0 });
      ctx.restore();
    }
  }
  // the booths stay closed
  const [, by] = S.p(0, ROW);
  if (by > -40) for (const [who, x] of BOOTHS) {
    const [px, py] = S.p(x, ROW);
    form(ctx, flatOn(S, [[x - 0.62, ROW + 0.05], [x + 0.62, ROW + 0.05], [x + 0.95, ROW + 2.2], [x - 0.95, ROW + 2.2]]), rgba(P.c1, 0.22));
    booth(ctx, px, py, 2.55 * S.k * S.up, { who, open: 0, on: 1, seep: 1, name: 1, shadow: 0.85, t });
  }
  // you: the hand leaves the curtain, you turn round and walk
  const you = youAt(t, s);
  const [px, py] = S.p(...you.at);
  const h = 1.8 * S.k * mix(0.8, 1, S.up);
  const turn = settle(s.w('machines') + 0.25, s.w('people') + 0.15, t);
  form(ctx, flatOn(S, [[you.at[0] - 0.15, you.at[1]], [you.at[0] + 0.2, you.at[1]], [you.at[0] + 1.3, you.at[1] + 1.5], [you.at[0] + 0.8, you.at[1] + 1.6]]), rgba('#080b30', 0.4));
  const facing = (c) => {
    personF(c, px, py, h, { t, ...WHO.you, back: 1, arms: 'none', l: 1, r: 0.3, shade: 0.7 });
    const reach = 1 - settle(s.w('machines') - 0.15, s.w('machines') + 0.22, t);
    const to = [px - mix(0.118, 0.42, reach) * h, py - mix(0.46, 0.7, reach) * h];
    sleeveArm(c, [[px + 0.103 * h, py - 0.745 * h], [px + 0.128 * h, py - 0.6 * h], [px + 0.118 * h, py - 0.46 * h]], h, WHO.you.look, { lit: 0.65 });
    sleeveArm(c, [[px - mix(0.103, 0.118, reach) * h, py - 0.745 * h], [px - mix(0.128, 0.27, reach) * h, py - mix(0.6, 0.62, reach) * h], to], h, WHO.you.look);
  };
  if (turn <= 0) facing(ctx);
  else if (turn < 0.5) {
    personT(ctx, px, py, h, { t, ...WHO.you, back: 1, side: -1, u: 1 - 2 * turn, l: 1, r: 0.4 });
    const still = 1 - lin(s.w('machines') + 0.25, s.w('machines') + 0.47, t); // the light on the arms changes softly, not in one frame
    if (still > 0) { ctx.save(); ctx.globalAlpha *= still; masked(ctx, rect(px - h, py - 1.2 * h, 2 * h, 1.4 * h), facing); ctx.restore(); }
  }
  else if (turn < 1) personT(ctx, px, py, h, { t, ...WHO.you, side: -1, u: 2 * turn - 1, l: 1, r: 0.4 });
  else if (you.side) personS(ctx, px, py, h, { t, ...WHO.you, flip: true, ph: t * 1.25, amp: 0.95 * you.go, l: 0.4, r: 1 });
  else personF(ctx, px, py, h, { t, ...WHO.you, ph: t * 1.25, amp: you.go * 0.9, l: 0.8, r: 0.6 });
  const near = settle(s.w('rather') - 0.1, s.w('go by') + 0.3, t);
  if (near > 0) { // the lamp in his street goes on
    const [[fx, fy], [lx, ly]] = [S.p(...POST.at), S.p(...POST.at, POST.high * near)];
    form(ctx, rect(fx - 0.035 * S.k, ly, 0.07 * S.k, fy - ly), '#2a2560', sh(fx + 0.05 * S.k, 0, fx - 0.03 * S.k, 0, '#ffcf90', 0.8));
    form(ctx, [[-0.26, 0.03], [-0.1, -0.15], [0.1, -0.15], [0.26, 0.03]].map(([a, b]) => [lx + a * S.k * near, ly + b * S.k * near]), '#2a2560');
    const on = settle(s.w('go by') - 0.1, s.w('go by') + 0.25, t);
    halo(ctx, lx, ly, 1.7 * S.k * near, P.amber, 0.85 * on);
    bulb(ctx, lx, ly + 0.06 * S.k, 0.13 * S.k * near * Math.max(0.3, on));
  }
  const [gx, gy] = near > 0 ? S.p(...STOCKTON, 1) : [960, 560];
  shade(ctx, mix(960, gx, near), mix(560, gy, near), 1500, 0.5, '#0b0f3a');
}
