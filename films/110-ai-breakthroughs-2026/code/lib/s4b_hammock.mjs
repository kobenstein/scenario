// Row 4.36: the word NORMAL hangs between two trees as a hammock. One of the four lies in it with a baby on his belly. Leaves fall, snow, green again. In the second summer he still lies there, and the child can walk and gives him a push.
import {
  art, blob, circlePts, dress, form, H, halo, lin, limb, memo, mix, mixHex, personS, plate, prng, rgba, ring, s2, scaled, sh, spline, STRIDE, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { FOUR } from './look.mjs';
import { arm, blade, calm, gloom, sheet, through, way } from './s4b_parts.mjs';
import { LAST_MOON } from './s4b_four.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.36') - 0.05);
  return { a: s.r('4.36'), two: w('two whole'), summers: w('summers'), believing: w('believing'), word: w('the word'), normal: w('normal'), e: s.r('4.37') };
};
/** The seasons as one number: 0 summer, 1 autumn, 2 winter, 3 summer again */
const seasonAt = (t, m) => s2(lin(m.two + 0.35, m.summers + 0.12, t)) + s2(lin(m.summers + 0.42, m.believing - 0.02, t)) + s2(lin(m.believing + 0.26, m.word + 0.1, t));

// ── the meadow, once for every season. The sun stands where the last moon was, up on the right, so all shadows fall to the left ──
const SUN = [LAST_MOON[0], LAST_MOON[1]];
const LEFT = { x: 210, y: 372 }; // where the cords are tied
const RIGHT = { x: 1618, y: 352 };
const TONES = [
  { sky: ['#17414f', '#4f9a8b', '#f4eeaa'], hills: ['#2a6558', '#b9d882'], land: ['#123a35', '#2f7046', '#b4cf6c'], leaf: ['#0d3431', '#1a553f', '#347d47', '#cbe384'], bark: ['#1f1d27', '#d6b476'] },
  { sky: ['#4b2b49', '#b96f57', '#ffdc96'], hills: ['#684544', '#e6b068'], land: ['#3b2435', '#7c4e35', '#dda152'], leaf: ['#451d2c', '#7a352b', '#b06030', '#ffca70'], bark: ['#231923', '#e3a466'] },
  { sky: ['#2c3f66', '#7f9bc1', '#ebf0f6'], hills: ['#4c6188', '#cddbec'], land: ['#3f5277', '#879dbf', '#edf3fa'], leaf: null, bark: ['#1d2339', '#c8d7eb'] },
];
const CLUMPS = memo('4b hammock clumps', () => {
  const random = prng(3601);
  const list = [];
  for (const [cx, cy, wide, high, n] of [[90, 40, 520, 260, 34], [1760, 60, 420, 330, 36], [820, -60, 700, 120, 20]]) {
    for (let i = 0; i < n; i++) {
      const [a, r] = [random() * 2 * Math.PI, Math.sqrt(random())];
      list.push({ x: cx + Math.cos(a) * r * wide, y: cy + Math.sin(a) * r * high, r: mix(56, 118, random()), tone: random(), turn: random() * 7 });
    }
  }
  return list.filter(({ x, y, r }) => Math.hypot(x - SUN[0], y - SUN[1]) > r + 46).sort((a, b) => a.tone - b.tone); // a gap in the leaves for the sun
});
/** A bunch of leaves: a dark round body, and pointed leaves that stick out of it. Those towards the sun catch its light */
function clump(c, { x, y, r, tone, turn }, leaf) {
  const base = leaf[Math.floor(tone * 2.99)];
  form(c, (q) => q.ellipse(x, y, r, r * 0.84, 0, 0, 7), base, sh(x + (SUN[0] - x > 0 ? r : -r), y + r * 0.5, x, y - r * 0.2, leaf[3], 0.3 * tone));
  const [sx, sy] = [SUN[0] - x, SUN[1] - y];
  const far = Math.hypot(sx, sy) || 1;
  for (let i = 0; i < 26; i++) {
    const a = turn + i * 2.399;
    const out = r * (0.35 + 0.72 * Math.sqrt((i + 0.5) / 26));
    const [px, py] = [x + Math.cos(a) * out, y + Math.sin(a) * out * 0.86];
    const long = r * (0.3 + 0.1 * Math.sin(i * 1.7));
    const lit = (Math.cos(a) * sx + Math.sin(a) * sy) / far;
    form(c, (q) => blob(q, leafPts(px, py, long, a + 0.5 * Math.sin(i * 2.3))), lit > 0.25 ? mixHex(base, leaf[3], 0.2 + 0.45 * lit * tone) : mixHex(base, leaf[0], 0.35), lit > 0.1 && sh(px + (sx / far) * long, py + (sy / far) * long, px, py, leaf[3], 0.6 * lit));
  }
}
const place = (season) => art(`4b hammock season ${season}`, W + 160, H + 160, (c) => {
  const { sky, hills, land, leaf, bark } = TONES[season];
  c.translate(80, 80);
  c.drawImage(plate(W + 160, H + 160, (x, y) => 0.05 + 0.9 * Math.exp(-((Math.hypot(x - 80 - SUN[0], (y - 80 - SUN[1]) * 1.2) / 720) ** 2)) + 0.16 * (y / H), [[0, sky[0]], [0.5, sky[1]], [1, sky[2]]], { grain: 0.24, seed: 361 + season }), -80, -80);
  form(c, (q) => { q.moveTo(-80, 720); q.quadraticCurveTo(420, 520, 960, 640); q.quadraticCurveTo(1500, 740, W + 80, 560); q.lineTo(W + 80, 1000); q.lineTo(-80, 1000); q.closePath(); }, hills[0], sh(1700, 520, 1000, 820, hills[1], 0.75));
  form(c, (q) => { q.moveTo(-80, 800); q.quadraticCurveTo(700, 690, W + 80, 830); q.lineTo(W + 80, H + 80); q.lineTo(-80, H + 80); q.closePath(); }, land[1], sh(1500, 740, 700, 1010, land[2], 0.85), sh(-80, H, 600, 800, land[0], 0.8));
  // what the trees and the hammock keep from the sun
  form(c, (q) => { q.moveTo(1590, 905); q.lineTo(1690, 905); q.lineTo(1180, H + 80); q.lineTo(960, H + 80); q.closePath(); }, null, sh(1640, 890, 1100, H + 60, land[0], 0.7));
  form(c, (q) => q.ellipse(760, 962, 520, 46, 0.02, 0, 7), rgba(land[0], 0.62), sh(1290, 940, 900, 980, land[1], 0.5));
  // the slim tree on the right, then the huge one in front on the left
  const trunk = (points, x0, x1) => form(c, points, bark[0], sh(x1, 500, x0, 520, bark[1], 0.85));
  const BRANCHES = [[[1660, 330], [1500, 120], [1330, 40], [1150, 20]], [[130, 350], [360, 130], [600, 60], [880, 34]]];
  form(c, limb(BRANCHES[0], [30, 22, 14, 5]), bark[0], sh(1500, 200, 1420, 20, bark[1], 0.4));
  trunk([[1610, -80], [1700, -80], [1690, 500], [1712, 905], [1580, 905], [1612, 480]], 1610, 1706);
  form(c, limb(BRANCHES[1], [44, 32, 20, 6]), bark[0], sh(520, 240, 420, 60, bark[1], 0.4));
  trunk([[-80, -80], [196, -80], [206, 420], [226, 820], [300, H + 80], [-80, H + 80]], -10, 214);
  for (let i = 0; i < 9; i++) form(c, limb([[30 + i * 17, -40 + i * 90], [44 + i * 15, 60 + i * 96], [34 + i * 19, 190 + i * 96]], [2, 5, 2], 10), rgba('#17131f', 0.4));
  if (leaf) for (const one of CLUMPS) clump(c, one, leaf);
  else { // twigs with snow on them
    const random = prng(3602);
    for (const [b, branch] of BRANCHES.entries()) {
      const bough = spline(branch, 40);
      const outwards = b ? 1 : -1;
      form(c, limb(bough.slice(8).map(([x, y], i) => [x, y - mix(24, 5, i / 32)]), [4, 9, 8, 6, 2], 40), '#ffffff');
      for (let i = 0; i < 13; i++) { // each grows out of the bough, one upwards, one downwards, and forks once
        const [x, y] = bough[9 + Math.round(i * 2.4)];
        const [long, up] = [mix(90, 210, random()), i % 2 ? 1 : -1];
        const tip = [x + outwards * long, y + up * long * mix(0.25, 0.75, random())];
        const knee = [mix(x, tip[0], 0.5), mix(y, tip[1], 0.35)];
        const fork = [knee[0] + outwards * long * 0.45, knee[1] - up * long * 0.2];
        for (const [way1, thick] of [[[[x, y], knee, tip], [8, 5, 2]], [[knee, [mix(knee[0], fork[0], 0.5), mix(knee[1], fork[1], 0.4)], fork], [4, 3, 1.5]]]) {
          form(c, limb(way1, thick, 12), bark[0]);
          form(c, limb(way1.map(([px, py], n) => [px, py - thick[n]]), thick.map((r) => r * 0.55), 12), '#ffffff');
        }
      }
    }
  }
}, 1);

// ── the hammock ──
const SAG = 268;
/** Point of cord k = 0 … 4 at u = 0 … 1 from tree to tree. swing = how far the push carries it */
export function cord(k, u, swing = 0) {
  const spread = Math.min(1, Math.sin(Math.PI * u) * 1.65) ** 0.8;
  const low = 4 * u * (1 - u);
  return [mix(LEFT.x, RIGHT.x, u) + swing * 46 * low, mix(LEFT.y, RIGHT.y, u) + SAG * low ** 0.9 + (k - 2) * 54 * spread - Math.abs(swing) * 14 * low];
}
const cordPts = (k, swing) => Array.from({ length: 49 }, (_, i) => cord(k, i / 48, swing));
const NAME = 'NORMAL';
const SIZE = 330;
const LAID = memo('4b hammock letters', () => ({ list: null }));
function letters(ctx, swing, snow) {
  LAID.list ??= (() => { const wide = [...NAME].map((char) => widthOf(ctx, char, { size: SIZE })); const all = wide.reduce((a, b) => a + b, 0); let x = 0; return wide.map((w) => { const u = mix(0.165, 0.835, (x + w / 2) / all); x += w; return { u, w }; }); })();
  for (const [i, { u, w }] of LAID.list.entries()) {
    const [x, y] = cord(2, u, swing);
    const [[ax, ay], [bx, by]] = [cord(2, u - 0.05, swing), cord(2, u + 0.05, swing)];
    const tall = (cord(4, u, swing)[1] - cord(0, u, swing)[1]) / (SIZE * 0.7);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(by - ay, bx - ax));
    ctx.scale(0.99, tall);
    type(ctx, NAME[i], -w / 2 + 6, SIZE * 0.35 + 8, { size: SIZE, color: '#6d5a70' });
    type(ctx, NAME[i], -w / 2, SIZE * 0.35, { size: SIZE, color: '#fdf3e2' });
    ctx.restore();
  }
  if (snow > 0) form(ctx, limb(Array.from({ length: 21 }, (_, i) => { const [x, y] = cord(0, mix(0.12, 0.88, i / 20), swing); return [x, y - 5]; }), [4, 13, 9, 15, 4].map((w) => w * snow), 60), '#ffffff', sh(700, 560, 740, 700, '#aebfdd', 0.6));
}
function cords(ctx, swing, which) {
  ctx.save();
  ctx.lineCap = 'round';
  for (const k of which) {
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#7c6352';
    ctx.beginPath();
    trace(ctx, cordPts(k, swing), false);
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#ffe9c4';
    ctx.stroke();
  }
  ctx.restore();
}

/** The cloth the word is printed on. Its far edge stands up behind him, its near edge covers his back: he lies in it and not on it */
const [CLOTH_FROM, CLOTH_TO] = [0.1, 0.9];
const along = (k, swing, bulge = 0) => Array.from({ length: 41 }, (_, i) => { const v = i / 40; const [x, y] = cord(k, mix(CLOTH_FROM, CLOTH_TO, v), swing); return [x, y - bulge * Math.sin(Math.PI * v) ** 0.7]; });
function cloth(ctx, swing, front) {
  const upper = along(0, swing, front ? -6 : 62);
  const lower = along(4, swing, front ? -14 : 0);
  const shape = [...upper, ...lower.toReversed()];
  if (!front) return form(ctx, shape, '#2f2140', sh(1500, 420, 760, 700, '#a56c78', 0.7));
  form(ctx, shape, '#54406c', sh(1520, 420, 900, 720, '#c98f8a', 0.62), sh(240, 900, 760, 660, '#271b3a', 0.75));
  form(ctx, limb(upper, upper.map(() => 5), 60), '#8a6a86', sh(1500, 400, 700, 600, '#ffe0b4', 0.8)); // the hem
  for (const u of [CLOTH_FROM, CLOTH_TO]) { // the wooden bars that keep it open
    const [a, b] = [cord(-0.35, u, swing), cord(4.35, u, swing)];
    form(ctx, limb([a, b], [9, 9], 8), '#6d4a3c', sh(a[0] + 14, a[1], a[0] - 8, a[1] + 10, '#ffd9a0', 0.8));
  }
  return null;
}

// ── who lies in it ──
const LILAC = ['#9668bf', '#f3e0ff', '#573784'];
const CHILD = { look: { ...dress(LILAC,'brown', { hair: '#1a1218', jaw: 0.86 }), legs: ['#5f8fb0', '#e3f3ff', '#34587c'] }, hair: 'curl' };
/** The baby sleeps on his chest, on its belly, the cheek towards us: small, in a romper with bare feet and a knitted hat. Its middle at 0, its head towards his chin (−y), its back away from him (+x) */
function baby(c, t) {
  const up = 3 * Math.sin(t * 2.2);
  const [skin, lit, dark] = CHILD.look.skin;
  form(c, limb([[8, 66], [26, 104], [2, 122]], [19, 16, 10], 12), LILAC[0], sh(60, 90, 0, 100, LILAC[1], 0.6)); // a leg, drawn up like a frog's
  form(c, (q) => q.ellipse(-6, 126, 15, 9, 0.5, 0, 7), skin);
  form(c, (q) => blob(q, [[-16, -52], [22 + up, -50], [52 + up, -8], [50 + up, 48], [24, 88], [-14, 84]]), LILAC[0], sh(84, -10, 6, 20, LILAC[1], 0.75), sh(-30, 60, 14, 20, LILAC[2], 0.7));
  form(c, limb([[14, -34], [2, -66], [-22, -74]], [15, 13, 9], 12), LILAC[0], sh(40, -50, -4, -50, LILAC[1], 0.6));
  form(c, circlePts(-26, -76, 9, 14), skin);
  form(c, (q) => q.ellipse(20, -98, 40, 37, 0, 0, 7), skin, sh(70, -110, 6, -90, lit, 0.6), sh(-20, -70, 14, -90, dark, 0.5));
  form(c, (q) => blob(q, [[-20, -114, 1], [2, -100], [34, -96], [61, -84, 1], [66, -112], [44, -142], [6, -146]]), '#efe6d2', sh(86, -130, 10, -110, '#ffffff', 0.7), sh(-20, -130, 10, -120, '#9a86a0', 0.6)); // the hat
  form(c, limb([[-20, -114], [20, -98], [62, -84]], [7, 7, 7], 16), '#d8c8b4');
  form(c, circlePts(52, -152, 14, 16), '#efe6d2', sh(76, -160, 44, -146, '#ffffff', 0.8));
}
function sleeper(ctx, t, swing, withBaby) {
  const [x, y] = cord(0, 0.755, swing);
  const [ax, ay] = cord(0, 0.3, swing);
  const look = calm(FOUR[1].look);
  ctx.save();
  ctx.translate(x, y + 84); // deep in the cloth: only what is above its hem shows
  ctx.rotate(-Math.PI / 2 + Math.atan2(ay - y, ax - x) - Math.PI); // on his back, his head to the left
  scaled(ctx, 0, 0, 0.72, (c) => {
    personS(c, 0, 0, 1000, { ...FOUR[1], t, arms: 'none', bow: 0.42, nod: 0.3, turn: 0.9, l: 0.1, r: 1, sit: 0.3, shade: 0.8 });
    const slid = 1 - withBaby; // it slides over his legs into the cloth
    if (slid < 1) scaled(c, 246 - 330 * slid ** 1.6, -574 + 330 * slid, 1.06, (q) => { q.rotate(0.44 + 0.5 * slid); baby(q, t); });
    arm(c, look, [128, -736], [mix(214, 296, withBaby), mix(-470, -520, withBaby)], { bend: 1, rim: 1, turn: mix(1.4, 0.7, withBaby) }); // his hand lies on its back
  });
  ctx.restore();
}

// ── what falls ──
const FALLING = memo('4b hammock falling', () => { const random = prng(3603); return Array.from({ length: 70 }, () => ({ x: random() * W, p: random(), v: mix(0.34, 0.6, random()), r: random() * 7, size: mix(0.6, 1.25, random()), tone: random() })); });
/** front = those that fall between him and us. They fall far from his face, all others behind him */
function falling(ctx, t, season, front) {
  const autumn = Math.max(0, 1 - Math.abs(season - 1) * 1.15);
  const winter = Math.max(0, 1 - Math.abs(season - 2) * 1.15);
  for (const [i, { x, p, v, r, size, tone }] of FALLING.entries()) {
    if (front !== x > 1180) continue;
    const u = (p + t * v) % 1;
    const [px, py] = [x + 60 * Math.sin(u * 7 + r) - 90 * u, mix(-60, H + 60, u)];
    if (i < 44 && autumn > 0) {
      ctx.save();
      ctx.globalAlpha *= autumn;
      scaled(ctx, px, py, 24 * size, (q) => { q.rotate(r + u * 9); form(q, (o) => blob(o, [[-1, 0, 1], [0, -0.6 * Math.abs(Math.cos(u * 14 + r)) - 0.08], [1, 0, 1], [0, 0.6 * Math.abs(Math.cos(u * 14 + r)) + 0.08]]), TONES[1].leaf[1 + Math.floor(tone * 2.99)]); });
      ctx.restore();
    }
    if (winter > 0) form(ctx, circlePts(px, py, 8 * size, 12), rgba('#ffffff', 0.92 * winter));
  }
}
const GRASS = memo('4b hammock grass', () => { const random = prng(3604); return Array.from({ length: 120 }, (_, i) => ({ x: mix(-40, W + 40, random()), long: mix(80, 235, random() ** 1.8), lean: mix(-50, 40, random()), wide: mix(5, 10, random()), p: random() * 7, tone: i % 2 })); });
const GREEN = [['#0c2f2c', '#164738'], ['#341d27', '#553528'], ['#52678b', '#879dc0']];

export function hammockScene(ctx, t, s, { bare = 0 } = {}) {
  const m = when(s);
  const season = seasonAt(t, m);
  const [from, share] = [Math.min(2, Math.floor(season)), season - Math.min(2, Math.floor(season))];
  const push = lin(m.a - 0.8, m.e + 0.6, t);
  const swing = 0.16 * Math.sin(t * 1.5) + 1.25 * ring(t - m.normal - 0.12, 0.62, 0.55);
  ctx.save();
  ctx.translate(W / 2, H * 0.62);
  ctx.scale(1 + 0.11 * push, 1 + 0.11 * push);
  ctx.translate(-W / 2, -H * 0.62);
  ctx.drawImage(place(from % 3), -80, -80, W + 160, H + 160);
  if (share > 0) {
    ctx.save();
    ctx.globalAlpha *= share;
    ctx.drawImage(place((from + 1) % 3), -80, -80, W + 160, H + 160);
    ctx.restore();
  }
  const snow = Math.max(0, 1 - Math.abs(season - 2) * 1.6);
  halo(ctx, ...SUN, 430, '#fff0b0', mix(0.55, 0.3, snow), { grain: 0.18 });
  form(ctx, circlePts(...SUN, 52, 40), '#fffdf0', sh(SUN[0] - 60, SUN[1] + 60, SUN[0], SUN[1], '#ffe27a', 0.8 * (1 - snow)));
  falling(ctx, t, season, false);
  if (!bare) cords(ctx, swing, [0, 1, 2, 3, 4]);
  cloth(ctx, swing, false);
  sleeper(ctx, t, swing, 1 - lin(2.05, 2.8, season));
  cloth(ctx, swing, true);
  letters(ctx, swing, snow);
  // the second summer: the child comes on its own feet and leans into the word
  const come = lin(m.believing + 0.45, m.normal - 0.02, t);
  if (come > 0) {
    const walked = mix(2.1, 0, 1 - (1 - come) ** 1.5);
    const x = 1432 + walked * 230 + 30 * swing * (t > m.normal ? 0.5 : 0);
    const shove = s2(lin(m.normal - 0.25, m.normal + 0.1, t)) * (1 - 0.5 * s2(lin(m.normal + 0.5, m.normal + 0.9, t)));
    const h = 268;
    form(ctx, (c) => c.ellipse(x - 70, 934, 100, 15, 0, 0, 7), rgba(TONES[0].land[0], 0.6));
    scaled(ctx, x, 930, h / 1000, (c) => {
      arm(c, CHILD.look, [14, -764], [mix(90, 292, shove), mix(-520, -742, shove)], { far: true, rim: -1 });
      personS(c, 0, 0, 1000, { ...CHILD, t, ph: walked / (STRIDE * 0.75), amp: 1 - s2(lin(0.8, 1, come)), bow: 0.05 + 0.2 * shove, arms: 'none', nod: 0.35, l: 1, r: 0.2 });
      scaled(c, 40, -900, 1.22, (q) => { q.translate(-40, 900); q.beginPath(); q.rect(-400, -1200, 800, 382); q.clip(); personS(q, 0, 0, 1000, { ...CHILD, t, arms: 'none', bow: 0.05 + 0.2 * shove, nod: 0.35, l: 1, r: 0.2 }); }); // a child's head is large
      arm(c, CHILD.look, [-10, -762], [mix(80, 278, shove), mix(-480, -676, shove)], { rim: -1 });
    }, 0, true);
  }
  falling(ctx, t, season, true);
  ctx.restore();
  const tone = [0, 1].map((k) => mixHex(GREEN[from % 3][k], GREEN[(from + 1) % 3][k], Math.round(share * 10) / 10));
  for (const { x, long, lean, wide, p, tone: k } of GRASS) blade(ctx, x, H + 24, long, lean + 12 * Math.sin(t * 1.7 + p), wide, tone[k]);
  gloom(ctx, 1000, 430, { a: 0.85, near: 330, far: 1250, tone: '#2a4a5c' });
}

// ── 4.35 ⇒ 4.36: the last moon gets warm and is the sun, and out of its light the leaves grow over the whole picture ──
const FRONT = memo('4b leaf front', () => {
  const random = prng(3605);
  return Array.from({ length: 20 * 12 }, (_, i) => ({ x: ((i % 20) + 0.5 + 0.5 * (random() - 0.5)) * (W / 19) - 40, y: (Math.floor(i / 20) + 0.5 + 0.5 * (random() - 0.5)) * (H / 11) - 40, turn: random() * 7, late: random() * 0.12, tone: i % 3 }));
});
const leafPts = (x, y, r, turn) => [[-1, 0], [-0.45, -0.5], [0.2, -0.56], [1, 0], [0.2, 0.56], [-0.45, 0.5]].map(([a, b]) => [x + r * (a * Math.cos(turn) - b * Math.sin(turn)), y + r * (a * Math.sin(turn) + b * Math.cos(turn))]);
export const moonToSun = way(0.3, 1.3, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const far = Math.hypot(W, H);
  const grown = FRONT.map((one) => ({ ...one, g: s2(lin(0, 0.34, u * 1.02 - 0.06 - one.late - 0.52 * (Math.hypot(one.x - SUN[0], one.y - SUN[1]) / far))) })).filter(({ g }) => g > 0.01);
  for (const { x, y, turn, tone, g } of grown) if (g < 0.98) form(ctx, (c) => blob(c, leafPts(x, y, 250 * g + 16, turn)), TONES[0].leaf[tone], sh(x + 160, y - 120, x - 60, y + 60, TONES[0].leaf[3], 0.6));
  through(ctx, (c) => { for (const { x, y, turn, g } of grown) { const r = 340 * s2(lin(0.34, 1, g)) - 6; if (r > 0) blob(c, leafPts(x, y, r, turn)); } }, sheet(3, after));
  const warm = s2(lin(0, 0.3, u));
  halo(ctx, ...SUN, 380 * warm + 40, '#fff0b0', 0.8 * warm, { grain: 0.15 });
  form(ctx, circlePts(...SUN, mix(LAST_MOON[2], 52, warm), 40), mixHex('#f3f0ff', '#fffbe6', warm));
  return null;
});
export const whenHammock = when;
