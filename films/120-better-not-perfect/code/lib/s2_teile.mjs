// Station 2 of film #120: its own parts. What other stations may use as well:
//   loeffelMeer(ctx, t, { gold })        hundreds of thousands of raised spoons up to the horizon, gold 0..1 fills them from the horizon to us
//   zweiFinger(ctx, t, { … })            close-up of the post: child, book, pencil, two fingers between two marks
//   renner(ctx, x, y, h, { ph, who })    a child that runs away from us
//   kinderZumSonne(ctx, t)               the hill with all of them
//   frauS, frauF(ctx, x, y, h, { … })    the woman of 1926 in her dress, options like personS and personF
// and the ways between two pictures: werde, kante, hinein, hinaus
import { art, at, blob, canvas, circlePts, clamp, dress, even, flatLook, form, halo, handShape, H, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { breath, headF, joint } from '../../../../bausatz/person-parts.mjs';
import { board, hand, handAt, makeThing, mixPose, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { COAT, holz, kindF, loeffel, pfosten, SCHUH, strich, WHO } from './f120_teile.mjs';

export const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const VOLL = poly(-120, -120, W + 240, H + 240);
export const DU_KIND = { look: dress('yellow', 'tan'), hair: 'short' };
const stufe = (u) => Math.round(clamp(u) * 24) / 24;
export const farbe = (a, b, u) => mixHex(a, b, stufe(u));

/** A wall or sky lit from one place, 2120 × 1280, drawn at (−100, −100). floor: [y, stops] = another surface from y down */
export function grund(ctx, key, [lx, ly], reach, stops, { low = 0.08, high = 0.9, pow = 1.4, flat = 1, extra = null, grain = 0.28 } = {}) {
  ctx.drawImage(memo(`s2 ${key}`, () => plate(W + 200, H + 200, (x, y) => {
    const away = Math.hypot(x - 100 - lx, (y - 100 - ly) / flat) / reach;
    return low + high * Math.exp(-(away ** pow)) + (extra ? extra(x - 100, y - 100) : 0);
  }, stops, { grain, seed: key.length })), -100, -100);
}
/** The same for a part of the picture, x0, y0 = its place */
export function flaeche(ctx, key, [x0, y0, w, h], [lx, ly], reach, stops, { low = 0.08, high = 0.9, pow = 1.4, flat = 1, extra = null, grain = 0.28, step = 6 } = {}) {
  ctx.drawImage(memo(`s2f ${key}`, () => plate(w, h, (x, y) => {
    const away = Math.hypot(x + x0 - lx, (y + y0 - ly) / flat) / reach;
    return low + high * Math.exp(-(away ** pow)) + (extra ? extra(x + x0, y + y0) : 0);
  }, stops, { grain, seed: key.length + 3, step })), x0, y0);
}
/** Zoom of a whole picture around the point (x, y). s ≥ 1 */
export function nah(ctx, s, x, y, draw, dx = 0, dy = 0) {
  ctx.save();
  ctx.translate(x + dx, y + dy);
  ctx.scale(s, s);
  ctx.translate(-x, -y);
  draw(ctx);
  ctx.restore();
}
const clipTo = (ctx, pts, draw) => {
  ctx.save();
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
const box = (pts) => {
  const [xs, ys] = [0, 1].map((k) => pts.map((p) => p[k]));
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

/**
 * A thing from picture A travels and changes into a thing of picture B, and B opens from it.
 * from, to: outlines · colour [a, b] · open: 'hoch' (up and down first), 'breit' (to the sides first), 'form' (the outline itself grows) · push: how far A comes closer to the thing
 * skin(ctx, pts, u) paints the travelling thing, otherwise it is one colour with light · sinkt: instead of fading it goes down that many px and leaves the picture
 * fest: the thing is painted the same in B, so it never fades, it is simply B's own from then on · rim: colour of a thin line round the opening
 * mit: the camera follows the thing, so A grows with it and the thing never leaves its place in A · ease: how the thing gets going, a big zoom needs s2
 */
export const werde = ({ from, to, colour = ['#c98b4a', '#c98b4a'], light = '#ffe0a2', open = 'hoch', lead = 0.5, dur = 1.1, push = 1.12, back = 1.06, skin = null, turn = 0.56, sinkt = 0, fest = false, rim = null, mit = false, ease = q4 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const [A, B] = [from, to].map((way) => (typeof way === 'function' ? way(t, s) : way));
    const [a, b] = A.length === B.length ? [A, B] : [even(A.map(([x, y]) => [x, y, 1]), 120), even(B.map(([x, y]) => [x, y, 1]), 120)];
    const e = ease(lin(0, turn + 0.06, u));
    const now = morph(a, b, e);
    const [x0, y0, x1, y1] = box(now);
    const [ax, ay, bx, by] = box(A);
    if (mit) nah(ctx, Math.min((x1 - x0) / (bx - ax), (y1 - y0) / (by - ay)), (ax + bx) / 2, (ay + by) / 2, before, (x0 + x1 - ax - bx) / 2, (y0 + y1 - ay - by) / 2);
    else nah(ctx, mix(1, push, s2(u)), (ax + bx) / 2, (ay + by) / 2, before);
    const v = s2(lin(turn - 0.08, 1, u));
    if (v > 0) {
      const wide = open === 'breit' ? v ** 0.6 : v;
      const high = open === 'breit' ? v : v ** 0.75;
      const region = open === 'form'
        ? now.map(([x, y]) => { const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2]; const k = 1 + (3.4 * Math.max(W / (x1 - x0), H / (y1 - y0)) - 1) * v ** 1.7; return [cx + (x - cx) * k, cy + (y - cy) * k]; })
        : open === 'hebt' ? now.map(([x, y]) => [x, y < y1 - 30 ? y - (v ** 1.1) * (Math.max(...now.map((p) => (p[1] < y1 - 30 ? p[1] : 0))) + 60) : H + 200]) // its upper edge rises
        : poly(mix(x0, -80, wide ** 0.6), mix(y0, -80, high), mix(x1 - x0, W + 160, wide ** 0.6), mix(y1 - y0, H + 160, high));
      clipTo(ctx, region, (c) => nah(c, mix(back, 1, s2(lin(turn - 0.08, 1, u))), (x0 + x1) / 2, (y0 + y1) / 2, after));
      if (rim) { const dick = 6 * s2(lin(turn - 0.08, turn + 0.08, u)); if (dick > 0.05) band(ctx, region, -dick / 2, dick, rim); }
    }
    const shown = sinkt || fest ? lin(0, 0.1, u) * (u < (fest ? turn + 0.12 : 1) ? 1 : 0) : lin(0, 0.1, u) * (1 - s2(lin(turn + 0.02, 0.86, u)));
    if (shown > 0) {
      ctx.save();
      ctx.globalAlpha *= shown;
      if (sinkt) ctx.translate(0, sinkt * lin(turn - 0.02, 0.97, u) ** 1.7);
      if (skin) skin(ctx, now, e, t);
      else form(ctx, now, farbe(colour[0], colour[1], e), sh((x0 + x1) / 2, y0 - 4, (x0 + x1) / 2, mix(y0, y1, 0.6), light, 0.6), sh((x0 + x1) / 2, y1 + 4, (x0 + x1) / 2, mix(y0, y1, 0.5), '#1a1238', 0.4));
      ctx.restore();
    }
  },
});

/** A long edge runs through the picture and B lies behind it. line(u, t) → points from left to right, over: B is above the line (else below) · edge(ctx, pts, u, t) paints what runs there · cam(u) → [s, x, y] for A */
export const kante = ({ line, over = true, edge = null, lead = 0.5, dur = 1.1, slideA = [0, 0], slideB = [0, 0], ease = q4 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    const e = ease(u);
    const shift = (c, [dx, dy], k, draw) => { c.save(); c.translate(dx * k, dy * k); draw(c); c.restore(); };
    shift(ctx, slideA, e, before);
    if (u > 0) {
      const pts = line(e, t);
      const far = over ? -200 : H + 200;
      clipTo(ctx, [...pts, [pts.at(-1)[0], far], [pts[0][0], far]], (c) => shift(c, slideB, 1 - e, after));
      if (edge && u < 1) edge(ctx, pts, u, t);
    }
  },
});

/** Zoom into a 16:9 place [x, y, w] of A, where B already is. mask: outline of the thing on A whose shape the opening has at first */
const tauch = (ctx, u, [x, y, w], outer, inner, { mask = null, veil = null, ease = q4 } = {}) => {
  const e = ease(u);
  const h = (w * H) / W;
  const s = Math.exp(mix(0, Math.log(W / w), e));
  const [cx, cy] = [x + w / 2, y + h / 2];
  // the one point both framings share stays where it is
  const k = (s - 1) / (W / w - 1);
  const [tx, ty] = [mix(cx, W / 2, k), mix(cy, H / 2, k)];
  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(s, s);
  ctx.translate(-cx, -cy);
  outer(ctx);
  ctx.restore();
  const shown = s2(lin(0, 0.22, u));
  if (shown <= 0) return;
  const rect = poly(tx - (w * s) / 2 - 1, ty - (h * s) / 2 - 1, w * s + 2, h * s + 2);
  let edge = rect;
  if (mask) {
    const seen = mask.map(([px, py]) => [tx + (px - cx) * s, ty + (py - cy) * s]);
    const share = s2(lin(0.45, 0.95, u));
    edge = morph(even(seen.map(([a, b]) => [a, b, 1]), 160), even(rect.map(([a, b]) => [a, b, 1]), 160), share);
    if (u >= 1) edge = VOLL;
  }
  ctx.save();
  ctx.globalAlpha *= shown;
  clipTo(ctx, edge, (c) => {
    c.save();
    c.translate(tx - (w * s) / 2, ty - (h * s) / 2);
    c.scale((w * s) / W, (w * s) / W);
    inner(c);
    c.restore();
    if (veil) form(c, VOLL, rgba(veil, 0.8 * (1 - s2(lin(0.1, 0.6, u)))));
  });
  ctx.restore();
};
export const hinein = (rect, { lead = 0.6, dur = 1.1, ...more } = {}) => ({ k: 'fn', lead, dur, fn: (ctx, u, before, after) => tauch(ctx, u, rect, before, after, more) });
/** The other way round: A shrinks to a thing in B */
export const hinaus = (rect, { lead = 0.5, dur = 1.1, ...more } = {}) => ({ k: 'fn', lead, dur, fn: (ctx, u, before, after) => tauch(ctx, 1 - u, rect, after, before, more) });

/** A band that runs along a closed outline, from `von` to `bis` px outside of it (for outlines that turn to the right) */
export const band = (ctx, pts, von, bis, ...farbe2) => {
  const n = pts.length;
  const weit = (d) => pts.map(([px, py], i) => { const [a, b] = [pts[(i + n - 1) % n], pts[(i + 1) % n]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [px + ((b[1] - a[1]) / l) * d, py - ((b[0] - a[0]) / l) * d]; });
  form(ctx, (q) => { for (const ring2 of [weit(von), weit(bis).reverse()]) { ring2.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); } }, ...farbe2);
};

// ── what everybody says, and the pane of mother of pearl that means it ──
/** Somebody bends down to us, seen by a small child. b 0..1 = how far down, hand 0..1 = her arm swings up past the lens and the hand lies on our hair, press = how hard */
export function bueckt(ctx, t, b, { look, hair = 'bun' }, { hand: reicht = 0, press = 0 } = {}) {
  const [coat, lit, dark] = look.coat;
  const sy = mix(520, 404, b) + 3 * Math.sin(t * 1.9);
  const half = mix(330, 505, b);
  const x = 960 + 10 * Math.sin(t * 0.8);
  form(ctx, (q) => blob(q, [[x - half * 0.5, sy - 46], [x, sy - 92], [x + half * 0.5, sy - 46], [x + half * 0.98, sy + 74], [x + half * 1.06, sy + 420], [x + half * 1.24, 1290, 1], [x - half * 1.24, 1290, 1], [x - half * 1.06, sy + 420], [x - half * 0.98, sy + 74]]), coat,
    orb(x, sy + 420, 520, dark, 0.85), sh(x - half * 1.06, sy, x - half * 0.72, sy + 90, lit, 0.95), sh(x + half * 1.06, sy, x + half * 0.72, sy + 90, lit, 0.95), sh(x, sy - 110, x, sy + 10, lit, 0.5));
  form(ctx, limb([[x - half * 0.86, sy + 96], [x - half * 1.22, sy + 420], [x - half * 0.92, sy + 820]], [112, 98, 82]), coat, sh(x - half * 1.42, sy + 200, x - half * 1.08, sy + 240, lit, 0.9), sh(x - half * 0.7, sy + 420, x - half * 1.06, sy + 400, dark, 0.8)); // this hand is on her knee
  const elle = [x + half * mix(1.16, 1.36, reicht), sy + mix(560, 300, reicht)];
  form(ctx, limb([[x + half * 0.84, sy + 100], [mix(x + half * 1.08, elle[0], 0.45), mix(sy + 230, elle[1], 0.4) - 40 * reicht], elle], [112, 108, mix(92, 104, reicht)]), coat, sh(x + half * 1.5, sy + 60, x + half * 1.1, sy + 160, lit, 0.85), sh(x + half * 0.7, sy + 460, x + half * 1.0, sy + 330, dark, 0.8));
  form(ctx, limb([[x + 6, sy + 120], [x + 2, sy + 460], [x - 6, 1240]], [7, 7, 8]), dark);
  // the scarf hangs down to us
  const zipfel = 26 * Math.sin(t * 1.7) + 46 * b;
  for (const [dx, len, k] of [[74, 380, 0.7], [-62, 470, 1]]) form(ctx, limb([[x + dx * 0.6, sy + 20], [x + dx, sy + 40 + len * 0.5 * (1 + 0.3 * b)], [x + dx * 1.3 - zipfel * k * 0.5, sy + 40 + len * (1 + 0.35 * b)]], [58, 66, 62]), '#6fa08c', sh(x + dx - 80, 0, x + dx + 10, 0, '#dff0d0', 0.65), sh(x + dx + 80, 0, x + dx, 0, '#23504e', 0.7));
  form(ctx, (q) => blob(q, [[x - 212, sy - 26], [x - 120, sy - 96], [x, sy - 116], [x + 120, sy - 96], [x + 212, sy - 26], [x + 150, sy + 74], [x, sy + 108], [x - 150, sy + 74]]), '#6fa08c', sh(x, sy - 120, x, sy + 10, '#e6f6d8', 0.75), sh(x, sy + 112, x, sy + 20, '#23504e', 0.75));
  for (const dx of [-110, -40, 44, 116]) form(ctx, limb([[x + dx * 1.2, sy - 70], [x + dx, sy + 10], [x + dx * 0.7, sy + 86]], [2, 5, 2]), rgba('#23504e', 0.55));
  scaled(ctx, x + 8 * b, mix(330, 442, b), mix(2.0, 3.35, b), (c) => { c.rotate(0.07 * b + 0.012 * Math.sin(t * 1.1)); headF(c, look, hair, -0.12 * b + 0.05 * Math.sin(t * 0.9), 0.1, { l: 0.85, r: 0.85, hood: 0, back: 0 }); });
  // the forearm turns through the direction in which it points straight at us: first it hangs, then the hand is above our eyes
  const lang = mix(-0.86, 1, reicht);
  ctx.save();
  ctx.translate(...elle);
  ctx.rotate(mix(1.62, 0.905, reicht) - 0.012 * press);
  ctx.scale(lang, mix(0.78, 1, reicht));
  handBild(ctx, 'haar', -900, 0, 620, { pose: POSE.flat, yaw: 0, roll: -90, look, l: 0.4, r: 0.6, top: 0.9, arm: [900 / 620, 0] });
  form(ctx, limb([[0, 0], [-300, 4], [-560, 0]], [106, 97, 86], 44), coat, sh(-300, -112, -300, -26, lit, 0.95), sh(-300, 116, -300, 20, dark, 0.85), sh(90, 40, -60, 0, dark, 0.4));
  ctx.restore();
}
/** Our own fringe, right in front of the lens. druck 0..1 = a hand lies on it, seit = seconds since then */
export function pony(ctx, t, druck, seit) {
  const wackel = seit > 0 ? ring(seit, 2.4, 2.2) : 0;
  for (let k = 0; k < 3; k += 1) {
    ctx.save();
    ctx.translate(0, -120 + (26 + 10 * k) * druck);
    ctx.transform(1, 0, (0.02 + 0.012 * k) * Math.sin(t * (1.1 + 0.25 * k) + k * 2) + (k % 2 ? -0.2 : 0.16) * wackel, 1 + 0.1 * druck, 0, 0);
    ctx.drawImage(ponyWeich(k), -260, -40, W + 520, 900);
    ctx.restore();
  }
}
// broad locks out of focus, parted a little left of the middle, the door's light in their tips
const SCHEITEL = 830;
const ponyWeich = (k) => soft(`pony ${k}`, W + 520, 900, (c) => {
  const r = prng(83 + k * 7);
  const n = [13, 11, 8][k];
  for (let i = 0; i < n; i += 1) {
    const x = -160 + ((i + 0.5 + 0.5 * (r() - 0.5)) / n) * (W + 320);
    const seite2 = x < SCHEITEL ? -1 : 1;
    const weit = Math.abs(x - SCHEITEL) / 1000;
    const zu = seite2 * (90 + 190 * Math.min(1, weit) + 60 * r());
    const lang = 200 + [96, 62, 20][k] + 50 * r() + 330 * Math.min(1.1, weit) ** 2.4;
    const breit = [74, 62, 46][k] * (0.85 + 0.35 * r());
    const pfad = [[x - zu * 0.35, 0], [x, lang * 0.42], [x + zu * 0.55, lang * 0.8], [x + zu, lang]];
    form(c, limb(pfad.map(([px, py]) => [px + 260, py + 40]), [breit, breit * 0.98, breit * 0.62, 7], 40), ['#1d1024', '#2b1828', '#3b2130'][k],
      sh(x + zu + 260, lang + 60, x + zu * 0.3 + 260, lang * 0.45, ['#7a4a38', '#a3683f', '#d09450'][k], [0.6, 0.7, 0.75][k]));
    for (let j = 0; j < 3; j += 1) { const d = (j - 1) * breit * 0.5; form(c, limb(pfad.map(([px, py], m) => [px + 260 + d * (1 - m / 3.2), py + 40]), [2, 3.4, 2.6, 1], 30), rgba(j === 1 ? '#c48a54' : '#0f0818', 0.45)); }
  }
}, [16, 11, 7][k]);
const PERLGLANZ = [[0, '#8f97c4'], [0.3, '#bfc9e2'], [0.55, '#dfe3f0'], [0.75, '#f4dfe6'], [1, '#ffffff']];
/** A pane of mother of pearl in the window [x, y, w, h], with one round opening left: middle cx, cy, half its size a, b, ecke 2 = an ellipse … 9 = almost the window itself. blitz 0..1 = a gleam runs over it */
export function perlscheibe(ctx, [x, y, w, h], { cx, cy, a, b, ecke = 2.4, blitz = 0 }) {
  const bild = memo(`perlscheibe ${w}`, () => plate(w + 40, h + 40, (px, py) => 0.5 + 0.3 * Math.sin(px / 210 + py / 330) + 0.22 * Math.cos(py / 160 - px / 420), PERLGLANZ, { grain: 0.2 }));
  const rund = even(Array.from({ length: 160 }, (_, i) => { const v = (i / 160) * 2 * Math.PI; const [c, s] = [Math.cos(v), Math.sin(v)]; return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / ecke), cy + b * Math.sign(s) * Math.abs(s) ** (2 / ecke)]; }), 180);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  band(ctx, rund, -26, 4, rgba('#122238', 0.3)); // its shadow on the summer behind it
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 10, y - 10, w + 20, h + 20);
  rund.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.clip('evenodd');
  ctx.drawImage(bild, x - 20, y - 20);
  if (blitz > 0 && blitz < 1) { const gx = mix(x - 420, x + w + 240, blitz); for (const [dx, bw, k] of [[0, 120, 0.8], [170, 40, 0.55]]) form(ctx, [[gx + dx + 220, y], [gx + dx + 220 + bw, y], [gx + dx + bw, y + h], [gx + dx, y + h]], rgba('#ffffff', k)); }
  ctx.restore();
  band(ctx, rund, 0, 11, '#8f9bcf', sh(cx - a, cy - b, cx + a, cy + b, '#5f6aa8', 0.6));
  band(ctx, rund, 11, 18, '#ffffff');
  ctx.restore();
}

// ── the sea of spoons ──
const SPARK = '#ffe6ae';
/** People from behind, each with a raised spoon. ppm = px per metre, m = how many metres wide, drawn with the heads at 1.62 m and the top of the picture at 2.35 m */
const reihe = (kind, v, voll) => {
  const [ppm, metres] = { fern: [44, 44], mitte: [150, 14], nah: [420, 6.4] }[kind];
  return { ppm, metres, picture: art(`meer ${kind} ${v} ${voll}`, metres * ppm, 2 * ppm, (c) => {
    const random = prng(31 + v * 7);
    const people = Math.round(metres / 0.62);
    const step = metres / people;
    scaled(c, 0, 0, ppm / 100, () => { // from here one unit = one centimetre
    const y = (cm) => 235 - cm;
    const order = Array.from({ length: people }, (_, i) => i).sort((a, b) => ((a * 7) % 5) - ((b * 7) % 5));
    for (const i of order) {
      const x = (i + 0.5 + 0.22 * (random() - 0.5)) * step * 100;
      const tall = 150 + random() * 24;
      const small = random() < 0.16 ? 0.74 : 1;
      const head = tall * small;
      const coat = ['#1a2152', '#2c2259', '#20305f', '#342452', '#17284f'][Math.floor(random() * 5)];
      const rim = voll ? '#ffc466' : '#b98a5c';
      const side = random() < 0.5 ? -1 : 1;
      const up = head + 27 + random() * 20;
      const sx = x + side * 21;
      const w = 23 * (small < 1 ? 0.8 : 1);
      const hairs = ['#0e1030', '#241430', '#3a2230', '#4a3024'][Math.floor(random() * 4)];
      const skin = ['#c98f69', '#865843', '#694435', '#b67d57'][Math.floor(random() * 4)];
      for (const over of [-1, 0, 1]) { // whoever stands at an edge of the tile is drawn at the other edge as well
        if (over && (x + over * metres * 100 < -70 || x + over * metres * 100 > metres * 100 + 70)) continue;
        c.save();
        c.translate(over * metres * 100, 0);
        form(c, limb([[x + side * w * 0.8, y(head - 34)], [x + side * (w + 7), y(head - 12)], [sx, y(up - 20)]], [6.5, 5.5, 4]), coat, sh(sx - side * 8, y(up), x + side * w, y(head - 40), rim, voll ? 0.7 : 0.45));
        form(c, (q) => blob(q, [[x - w, y(head - 34)], [x, y(head - 25)], [x + w, y(head - 34)], [x + w * 1.15, y(head - 80)], [x + w * 1.2, y(-30), 1], [x - w * 1.2, y(-30), 1], [x - w * 1.15, y(head - 80)]]), coat,
          sh(x, y(head - 16), x, y(head - 62), rim, voll ? 0.62 : 0.3), sh(x, y(0), x, y(head - 70), '#080b28', 0.9));
        form(c, circlePts(x, y(head - 11), 10.5 * (small < 1 ? 0.95 : 1), 26), hairs, orb(sx, y(up), 34, rim, voll ? 0.8 : 0.5));
        loeffel(c, sx, y(up), 20, { gold: voll ? 1 : 0, funke: 1, long: 2.7 });
        form(c, circlePts(sx, y(up - 24), 4.2, 18), skin, sh(sx, y(up - 8), sx, y(up - 24), voll ? '#ffd9a0' : '#e0b48c', 0.6));
        if (!voll) halo(c, sx, y(up), 20, SPARK, 0.55, { grain: 0 });
        c.restore();
      }
    }
    });
  }) };
};
const MEER = Array.from({ length: 25 }, (_, i) => 2.55 * 1.165 ** (24 - i)); // distance of each row in metres, the farthest first
/**
 * The sea of raised spoons, full picture. gold 0..1 runs from the horizon to us and fills them. hor = height of the horizon, himmel [top, middle, low] = sky colours, vor: how many of the nearest rows are left out,
 * zug = metres the camera has moved forward, auge = metres the camera stands above the ground
 */
export function loeffelMeer(ctx, t, { gold = 0, hor = 318, vor = 0, zug = 0, himmel = null, auge = 3.05 } = {}) {
  const warm = stufe(gold);
  ctx.drawImage(memo('meer himmel', () => plate(W + 200, H + 200, (x, y) => 0.08 + 0.72 * Math.exp(-(((y - 100 - 318) / 210) ** 2)) * (0.72 + 0.28 * Math.cos((x - 1060) / 900)), [[0, '#05071d'], [0.35, '#0e1546'], [0.7, '#2c3a86'], [1, '#7a78b8']], { grain: 0.26 })), -100, -100 + hor - 318);
  if (himmel) form(ctx, VOLL, rgba(himmel, 0.4));
  halo(ctx, 960, hor + 10, 1300, P.amber, 0.25 + 0.6 * warm, { flat: 0.32 });
  const f = 1450;
  MEER.slice(0, MEER.length - vor).forEach((far, i) => {
    const z = Math.max(1.2, far - zug);
    const ppm = f / z;
    const kind = ppm < 60 ? 'fern' : ppm < 210 ? 'mitte' : 'nah';
    const share = clamp(gold * (MEER.length + 4) - i * 1.0, 0, 4) / 4;
    const [empty, full] = [reihe(kind, i % 3, false), share > 0 ? reihe(kind, i % 3, true) : null];
    const k = ppm / empty.ppm;
    const [w, h] = [empty.picture.width * k, empty.picture.height * k];
    const top = hor + (auge - 2.35) * ppm + 0.018 * ppm * Math.sin(t * 1.1 + i * 1.9);
    const start = -((i * 733.7) % w) - 40 + 0.02 * ppm * Math.sin(t * 0.7 + i * 2.3);
    for (let x = start; x < W + 60; x += w) {
      if (share < 1) ctx.drawImage(empty.picture, x, top, w, h);
      if (share <= 0) continue;
      ctx.save();
      if (share < 1) { ctx.beginPath(); ctx.rect(x, top + h * mix(0.46, 0, share), w, h); ctx.clip(); }
      ctx.drawImage(full.picture, x, top, w, h);
      ctx.restore();
    }
    if (i === 8 || i === 13) halo(ctx, 960, top + h * 0.2, 1500, i === 8 ? '#2c3a86' : '#1a2466', 0.32, { flat: 0.12, grain: 0 }); // haze between the rows
  });
}

// ── a child that runs away from us ──
const LAUF = [WHO.daughter, { look: dress(COAT.moos, 'deep'), hair: 'short' }, { look: dress('slate', 'light', { hair: '#7a4a2c' }), hair: 'bob' }, { look: dress('plum', 'brown', { hair: '#2a1622' }), hair: 'curl' },
  { look: dress(COAT.schlaf, 'tan', { hair: '#241430' }), hair: 'short' }, { look: dress(COAT.flasche, 'deep', { hair: '#14102c' }), hair: 'curl' }];
/** ph = strides, arms 0..1 = thrown up with joy, sock: the left foot has lost its shoe */
export function renner(ctx, x, y, h, { ph = 0, who = LAUF[0], joy = 0, sock = false, sun = 1, turn = 0, dim = 0, bib = who === WHO.girl } = {}) {
  const { hair } = who;
  const veil = (colours) => (dim > 0 ? colours.map((one) => (typeof one === 'string' ? mixHex(one, '#3a2048', dim) : one)) : colours); // close to the lens they stand against the light
  const look = dim > 0 ? { ...who.look, coat: veil(who.look.coat), skin: veil(who.look.skin), legs: veil(who.look.legs) } : who.look;
  const [hose, lit, hoseDark] = look.coat;
  const [coat, dark] = bib ? ['#efe3c8', '#a08a78'].map((one) => (dim > 0 ? mixHex(one, '#3a2048', dim) : one)) : [hose, hoseDark]; // under the dungarees a light shirt
  const [skin, skinLit, skinDark] = look.skin;
  const hell = mixHex(lit, '#fff0b8', 0.5);
  scaled(ctx, x, y, h / 1000, (c) => {
    const bob = 30 * Math.abs(Math.sin(2 * Math.PI * ph));
    c.rotate(0.03 * Math.sin(2 * Math.PI * ph));
    const legs = [-1, 1].map((side) => ({ side, up: Math.max(0, Math.sin(2 * Math.PI * (ph + (side > 0 ? 0.5 : 0)))) }));
    legs.sort((a, b) => a.up - b.up);
    for (const { side, up } of legs) {
      const hip = [side * 56, -430 - bob];
      const knee = [side * mix(60, 84, up), -236 - 20 * up - bob * 0.5];
      const foot = [side * mix(52, 78, up), -44 - 214 * up];
      const [leg, legLit, legDark] = bib ? look.coat : look.legs;
      form(c, limb([hip, knee, foot], [70, 54, 40]), leg, sh(0, -470, 0, -330, legDark, 0.7), sh(side * 130, -200, side * 60, -200, hell, 0.55 * sun), sh(-side * 10, 0, side * 30, 0, legLit, 0.25));
      const shoe = sock && side < 0 ? '#f4ead2' : bib ? SCHUH.girl[0] : ['#6a4a3a', '#3b2f6e', '#8a5a34'][parseInt(who.look.coat[0].slice(1), 16) % 3];
      if (up > 0.18) { // the sole looks at us
        const open = clamp((up - 0.18) / 0.4);
        const [sw, sl] = [44, mix(26, 84, open)];
        form(c, (q) => blob(q, [[foot[0] - sw * 0.8, foot[1] - sl], [foot[0] + sw * 0.8, foot[1] - sl], [foot[0] + sw, foot[1] - sl * 0.2], [foot[0] + sw * 0.72, foot[1] + sl * 0.9], [foot[0] - sw * 0.72, foot[1] + sl * 0.9], [foot[0] - sw, foot[1] - sl * 0.2]]), sock && side < 0 ? '#f4ead2' : '#2a2038',
          sh(foot[0], foot[1] - sl - 6, foot[0], foot[1], sock && side < 0 ? '#ffffff' : '#c08a5a', 0.7 * sun));
        if (!(sock && side < 0) && h > 300) for (let i = 0; i < 4; i += 1) form(c, poly(foot[0] - sw * 0.62, foot[1] - sl * 0.7 + i * sl * 0.36, sw * 1.24, sl * 0.12), '#120d24');
      } else {
        form(c, (q) => blob(q, [[foot[0] - 42, foot[1] + 14], [foot[0], foot[1] - 14], [foot[0] + 42, foot[1] + 14], [foot[0] + 38, 0 - up * 200], [foot[0] - 38, 0 - up * 200]]), shoe, sh(foot[0], foot[1] - 20, foot[0], foot[1] + 24, hell, 0.5 * sun));
      }
    }
    c.save();
    c.translate(0, -bob);
    const swing = Math.sin(2 * Math.PI * ph);
    for (const side of [-1, 1]) {
      const s = side * swing;
      const S = [side * 122, -634];
      const down = [[side * 200, -540 + 24 * s], [side * (182 - 40 * Math.max(0, s)), -430 - 130 * Math.max(0, s)]];
      const high = [[side * 224, -752 + 14 * s], [side * (212 + 20 * s), -936 + 20 * s]];
      const [E, F] = [0, 1].map((i) => [mix(down[i][0], high[i][0], joy), mix(down[i][1], high[i][1], joy)]);
      form(c, circlePts(F[0], F[1], 33, 24), skin, sh(F[0], F[1] - 36, F[0], F[1] + 10, skinLit, 0.8 * sun));
      form(c, limb([S, E, F], [46, 40, 33]), coat, sh(side * 260, E[1] - 30, side * 176, E[1], hell, 0.75 * sun), sh(side * 90, -600, side * 170, -590, dark, 0.6));
    }
    form(c, (q) => blob(q, [[-118, -664], [0, -692], [118, -664], [138, -540], [140, -396], [0, -366], [-140, -396], [-138, -540]]), coat, sh(0, -720, 0, -590, hell, 0.6 * sun), sh(0, -360, 0, -600, dark, 0.8), sh(150, 0, 86, 0, hell, 0.7 * sun), sh(-150, 0, -96, 0, hell, 0.6 * sun));
    if (bib) { // dungarees from behind: the seat, and two straps that cross
      form(c, (q) => blob(q, [[-62, -574], [62, -574], [98, -524], [137, -486], [140, -396], [0, -360], [-140, -396], [-137, -486], [-98, -524]]), hose, sh(0, -590, 0, -470, hell, 0.45 * sun), sh(0, -356, 0, -520, hoseDark, 0.8), sh(150, 0, 86, 0, hell, 0.7 * sun), sh(-150, 0, -96, 0, hell, 0.6 * sun));
      for (const side of [-1, 1]) form(c, limb([[side * -40, -560], [side * 26, -622], [side * 80, -678]], [15, 15, 16]), hose, sh(0, -690, 0, -580, hell, 0.6 * sun));
    }
    c.translate(turn * 16, 0);
    form(c, limb([[0, -650], [0, -712]], [38, 36]), skinDark);
    const top = mixHex(look.hair, '#ffd890', 0.55);
    if (hair === 'curl') for (let i = 0; i < 11; i += 1) { const w = -Math.PI * (0.02 + 0.96 * (i / 10)); form(c, circlePts(116 * Math.cos(w), -846 + 108 * Math.sin(w), 52, 30), look.hair, orb(116 * Math.cos(w), -900 + 108 * Math.sin(w), 46, top, 0.7 * sun)); }
    for (const side of [-1, 1]) if (hair === 'short') form(c, circlePts(side * 108, -816, 20, 20), skin, sh(side * 130, -816, side * 100, -816, skinLit, 0.8 * sun));
    const low = hair === 'bob' ? -684 : -716;
    form(c, (q) => blob(q, [[-114, -846], [-86, -962], [0, -996], [86, -962], [114, -846], [hair === 'bob' ? 124 : 92, low - 30], [0, low], [hair === 'bob' ? -124 : -92, low - 30]]), look.hair, sh(0, -1010, 0, -890, top, 0.75 * sun), sh(128, 0, 76, 0, top, 0.6 * sun), sh(-128, 0, -84, 0, top, 0.5 * sun));
    c.restore();
  });
}
/** The same child as a small finished picture, 14 phases, for a crowd */
const lauf = (i, phase, joy) => art(`renner ${i} ${phase} ${joy}`, 330, 640, (c) => renner(c, 165, 625, 590, { ph: phase / 14, who: LAUF[i], joy: joy ? 1 : 0 }));

/** WOW: from the ground, children run over us, up the hill and into the sun. u0 = the second at which the first ones come, los 0..1 = how much of the crowd is there, freeze for a still */
const HERDE = memo('herde', () => { const r = prng(77); return Array.from({ length: 96 }, (_, i) => ({ x: (r() - 0.5) * 2, start: -4.2 + i * 0.105 + r() * 0.08, who: Math.floor(r() * 6), over: i % 3 === 0, tall: 0.94 + r() * 0.42, speed: 4.1 + r() * 0.2, joy: r() < 0.3, ph: r() })); });
export const SONNE = [1130, 372];
export const GRAT = (x) => 560 - 150 * Math.exp(-(((x - 1130) / 760) ** 2)) + 6 * Math.sin(x / 90);
export function kinderZurSonne(ctx, t, { a = 0 } = {}) {
  const [sx, sy] = SONNE;
  grund(ctx, 'sonne himmel', [sx, sy], 900, [[0, '#4a2f6e'], [0.25, '#a8546a'], [0.5, '#e98a52'], [0.78, '#ffbf62'], [1, '#ffd88a']], { low: 0.05, high: 0.93, pow: 1.15 });
  // rays
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 14; i += 1) {
    const w = (i / 14) * 2 * Math.PI + t * 0.02;
    const half = 0.05 + 0.03 * Math.sin(i * 2.1);
    form(ctx, [[sx, sy], [sx + 2200 * Math.cos(w - half), sy + 2200 * Math.sin(w - half)], [sx + 2200 * Math.cos(w + half), sy + 2200 * Math.sin(w + half)]], rgba('#ffcf7a', 0.13));
  }
  ctx.restore();
  halo(ctx, sx, sy, 760, '#ffd07a', 0.55);
  form(ctx, circlePts(sx, sy, 176), '#fffbe2', orbIn(sx, sy, 176, '#ffe08a', 0.7, 4));
  // far hills, then ours
  form(ctx, (q) => { q.moveTo(-100, 700); for (let x = -100; x <= 2020; x += 40) q.lineTo(x, 545 + 34 * Math.sin(x / 260 + 1) - (x > 1500 ? (x - 1500) * 0.12 : 0)); q.lineTo(2020, 800); q.lineTo(-100, 800); }, '#a8566a', sh(sx, 480, sx, 640, '#ffb86a', 0.7));
  const hill = (q) => { q.moveTo(-100, 1200); for (let x = -100; x <= 2020; x += 30) q.lineTo(x, GRAT(x)); q.lineTo(2020, 1200); };
  ctx.save();
  ctx.beginPath();
  hill(ctx);
  ctx.clip();
  flaeche(ctx, 'sonne hang', [-100, 380, W + 200, 820], [sx, 420], 640, [[0, '#24183c'], [0.25, '#4a3a34'], [0.5, '#8a7a34'], [0.75, '#d9a544'], [1, '#ffe598']], { low: 0.06, high: 0.92, pow: 1.1, flat: 0.72, extra: (x, y) => 0.05 * Math.sin(x / 7 + 3 * Math.sin(y / 60)) * clamp((y - 480) / 500) });
  ctx.restore();
  // everybody. z = metres from the lens, the hill climbs away from us
  const f = 860;
  const place = (z, x) => { const k = f / z; const away = clamp((z - 1.5) / 24); const px = mix(960, sx, s2(away) * 0.94) + (x * mix(1.5, 7.2, away)) * k * mix(1, 0.62, away); return [px, mix(1052, GRAT(px) + 4, 1 - (1 - away) ** 2.4), k]; };
  const crowd = HERDE.map((one) => ({ ...one, z: (t - a - one.start) * one.speed + 0.25 })).filter(({ z }) => z > 0.3 && z < 27); // the first one is the farthest, and nobody overtakes
  for (const { x, z, over, who, tall, joy, ph } of crowd) {
    const [mid, ground, k] = place(Math.max(z, 1.35), x * mix(0.95, 1, clamp(z / 4)));
    const px = over ? mid : mid + (x < 0 ? -1 : 1) * 1500 * s2(clamp((4.6 - z) / 3)); // one in three runs over us, the others come in from the sides
    if (!over && z < 1.8) continue;
    const air = over && z < 3.1 ? clamp((3.1 - z) / 2.8) : 0; // still in the air above us
    const size = Math.min(tall * k * (z < 1.35 ? 1.35 / z : 1), 2100);
    const y = ground - (air ** 1.35) * 1250;
    const gone = z > 25 ? (27 - z) / 2 : 1; // over the ridge
    const long = (alpha) => form(ctx, [[px - size * 0.12, y], [px + size * 0.12, y], [px + (px - sx) * 0.24 + size * 0.1, y + size * 0.62], [px + (px - sx) * 0.24 - size * 0.14, y + size * 0.62]], rgba('#2a1838', alpha));
    if (size > 330) {
      const close = lin(330, 460, size);
      if (close < 1) long(0.34 * (1 - close));
      ctx.save();
      halo(ctx, px, ground, size * 0.5, '#2a1838', 0.3 * close, { flat: 0.16, op: 'multiply' });
      ctx.restore();
      const phase = t * 1.75 + ph;
      renner(ctx, px, y, size, { ph: size < 460 ? Math.floor(phase * 14) / 14 : phase, who: LAUF[who], joy: joy ? 1 : 0, dim: Math.round(10 * 0.5 * lin(460, 1100, size)) / 10 });
    } else {
      const step = Math.floor((((t * 1.75 + ph) % 1) + 1) % 1 * 14);
      const w = (330 / 590) * size;
      const high = (640 / 590) * size;
      ctx.save();
      if (gone < 1) { ctx.beginPath(); ctx.rect(px - w, 0, 2 * w, GRAT(px) + 5); ctx.clip(); }
      long(0.34);
      ctx.drawImage(lauf(who, step, joy), px - w / 2, y - high * (625 / 640) + (1 - gone) * high, w, high);
      ctx.restore();
    }
  }
  // dust, lit from behind
  for (let i = 0; i < 9; i += 1) {
    const life = ((t * 0.42 + i * 0.37) % 1 + 1) % 1;
    halo(ctx, (i * 397) % 2000, 1010 - 190 * life - (i % 3) * 60, 240 + 220 * life, '#ffcf8a', 0.34 * Math.sin(Math.PI * life), { flat: 0.55 });
  }
}
/** Tall grass right in front of the lens */
export function gras(ctx, t, key, { y = 1100, colour = '#1a1230', lit = '#d98f3f', n = 34, high = 260, seed = 5 } = {}) {
  const random = prng(seed);
  for (let i = 0; i < n; i += 1) {
    const x = -40 + (i / (n - 1)) * 2000 + (random() - 0.5) * 60;
    const h = high * (0.45 + 0.75 * random()) * (0.65 + 0.5 * Math.abs((x - 960) / 960));
    const bend = (random() - 0.5) * 120 + 16 * Math.sin(t * 1.6 + i);
    form(ctx, limb([[x, y], [x + bend * 0.25, y - h * 0.6], [x + bend, y - h]], [9, 6, 1.6], 14), colour, sh(x + bend, y - h - 10, x, y - h * 0.35, lit, 0.7));
  }
}

// ── two fingers above the last line ──
const PENCIL = makeThing({ long: 820, hold: [120, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  turnedBody(c, view, [[-300, 26], [330, 26]], { colours: ['#d79f38', '#fff0b0', '#7a4a1c'], light, shade });
  turnedBody(c, view, [[-372, 22], [-300, 26]], { colours: ['#c98a7a', '#ffd9c0', '#6a3a3a'], light, shade });
  turnedBody(c, view, [[330, 26], [420, 7]], { colours: ['#efd3a0', '#fff6dc', '#9a6a3a'], light, shade });
  return turnedBody(c, view, [[420, 7], [448, 1.5]], { colours: ['#2a2138', '#6d6480', '#100c1c'], light, shade });
});
export const ZWEI = { ...POSE.scissors, index: [-4, 2, 4, 3], middle: [2.6, 2, 4, 3], ring: [0, 80, 104, 58], little: [0, 84, 102, 56], thumb: [10, 40, 30, 40, 40] };
const FINGER = { pose: ZWEI, yaw: 180, roll: -90, side: 'right', l: 0.55, r: 0.35, top: 0.7, elbow: [2300, 700] };
/** The hand with the two fingers lying side by side as one finished picture, fingertips at (tx, middle of both). gap = how thick both together are in px */
export function zweiFingerHand(ctx, tx, y, gap, { look = WHO.you.look, key = 'you', sway = 0 } = {}) {
  const size = gap * 6.9;
  const picture = art(`zwei finger ${key} ${Math.round(size)}`, size * 3.2, size * 1.6, (c) => hand(c, size * 0.95, size * 0.8, size, { ...FINGER, look, elbow: [size * 3.6, size * 0.95] }));
  const { index, middle } = memo(`zwei finger at ${Math.round(size)}`, () => handAt(size * 0.95, size * 0.8, size, { ...FINGER, elbow: [size * 3.6, size * 0.95] }));
  const tip = Math.min(index[0], middle[0]) - index[3];
  ctx.drawImage(picture, tx - tip, y - (index[1] + middle[1]) / 2 + sway);
}
/**
 * The key gesture of the film, very close at the post (post from x0, wide). Times in 0..1:
 * kopf = the child leans against the wood (0 gone, 1 there) · buch = the book comes down on her hair · stift = the pencil draws the new line · finger = two fingers lie between old and new line (0 away … 1 they fit)
 * who = the child, look = whose hands, alt = heights of the old lines (the first one is the last line), neu = height of the new one, texts = [label of the last line, label of the new one]
 */
export function zweiFinger(ctx, t, { kopf = 1, buch = 1, stift = 1, finger = 1, who = WHO.daughter, look = WHO.you.look, key = 'you', alt = [562, 716, 846], neu = 468, texts = ['MAY 3', ''], tone = 'lampe', hof = 1, schreib = 0, weg = 0 } = {}) {
  const [x, wide] = [1010, 1060];
  grund(ctx, `zwei grund ${tone}`, [1500, 260], 1100, tone === 'tag' ? [[0, '#3a2a44'], [0.4, '#8a5f4c'], [1, '#fbe6b8']] : [[0, '#0b0c2a'], [0.35, '#2b1f4c'], [0.7, '#7a4a3c'], [1, '#e8a05a']], { low: 0.08, high: 0.6 });
  pfosten(ctx, x, -100, H + 100, wide, { size: 'nah', side: 0.13, tone, from: 760, l: 0.9, r: 0 });
  halo(ctx, 1330, 380, 760, P.amber, 0.34 * hof);
  alt.forEach((y, i) => strich(ctx, 1000 - i * 8, y, 372 - i * 22, { thick: 9, seed: 21 + i, label: i === 0 ? texts[0] : '', size: 58 }));
  strich(ctx, 1000, neu, 384, { thick: 10, seed: 31, u: stift, color: '#1c1630' });
  if (schreib > 0 && texts[1]) type(ctx, texts[1], 1376, neu - 18, { size: 62, align: 'right', color: '#1c1630', a: schreib });
  // graphite and dust fall from the point of the pencil
  if (stift > 0 && stift < 1) {
    const random = prng(8);
    for (let i = 0; i < 22; i += 1) {
      const life = (t * 1.7 + random()) % 1;
      const px = 1000 + 384 * stift - random() * 90;
      form(ctx, circlePts(px + (random() - 0.5) * 30 * life, neu + 12 + 170 * life * life, 1.6 + 2.6 * random(), 10), rgba(i % 3 ? '#ffe2ae' : '#2a2138', 0.8 * (1 - life)));
    }
  }
  // the child: only the back of her head and her shoulders reach into the picture
  if (kopf > 0.001) {
    const lean = 1 - kopf;
    const kx = 800 - 760 * lean;
    const ky = neu + 1000 + 330 * lean + (1 - buch) * 3;
    form(ctx, (q) => blob(q, [[kx - 116, ky - 870], [kx + 40, ky - 1006], [kx + 196, ky - 860], [kx + 330, ky - 560], [kx + 330, ky + 100], [kx - 100, ky + 100]]), rgba('#2a1430', 0.42)); // her shadow on the wood
    kindF(ctx, kx, ky, 1000, { who, t, turn: -0.12 + 0.2 * osc(t, 1, 2), l: 0.35, r: 1, nod: 0.1 });
  }
  if (buch > 0) {
    const by = mix(150, neu - 74, clamp(buch)) + weg * -620;
    const tip = 0.05 * (1 - clamp(buch));
    ctx.save();
    ctx.translate(760, by + 37);
    ctx.rotate(-tip * 3);
    form(ctx, poly(-250, 40, 520, 16), rgba('#1a1030', 0.45));
    form(ctx, poly(-262, -30, 500, 60), '#efe3c4', sh(0, -34, 0, 6, '#fffaf0', 0.7), sh(0, 34, 0, -8, '#a88a6a', 0.7));
    for (let i = 0; i < 6; i += 1) form(ctx, poly(-262, -22 + i * 9, 500, 2), rgba('#8a6a4a', 0.35));
    form(ctx, poly(-276, -40, 540, 13), '#2f6a5a', sh(300, 0, -40, 0, '#bfe0a8', 0.6));
    form(ctx, poly(-276, 28, 540, 13), '#2f6a5a', sh(300, 0, 0, 0, '#bfe0a8', 0.35), sh(0, 42, 0, 26, '#0f2c2c', 0.6));
    form(ctx, (q) => blob(q, [[222, -40, 1], [258, -38], [278, 0], [258, 40], [222, 41, 1]]), '#2f6a5a', sh(284, 0, 226, 0, '#dff0b8', 0.8)); // its back, rounded
    ctx.restore();
  }
  return { x, wide };
}
/** The hand with the pencil, its point at (x, y) */
export function stiftHand(ctx, x, y, size = 560, { look = WHO.you.look, key = 'you' } = {}) {
  const box2 = [size * 3, size * 2.6];
  const options = { pose: POSE.pinch3, yaw: 118, roll: -78, look, holds: PENCIL.held(), l: 0.3, r: 0.9, top: 0.5, elbow: [size * 3.4, size * 2.1], grip: { along: [-0.52, -0.62, 0.42] } };
  const from = [size * 1.3, size * 1.15];
  const picture = art(`stift hand ${key} ${size}`, ...box2, (c) => hand(c, ...from, size, options));
  const { along } = memo(`stift at ${size}`, () => handAt(...from, size, options));
  const tip = along(328);
  ctx.drawImage(picture, x - tip[0], y - tip[1]);
}

// ── your street, one strip a year ──
export const STREIFEN = 7;
export const STREIF_W = 290;
/** One house front of the year i (0 … 6): 290 × 1000 px. Everything grows a little: roof, tree, lamp, flowers. fenster: which window is lighter 0..1 */
export function haus(c, i, { fenster = 0, wide = STREIF_W } = {}) {
  const g = i / 6;
  const sky = [farbe('#232a5e', '#f2b46c', g), farbe('#5a4f86', '#ffe9b4', g)];
  form(c, poly(0, 0, wide, 1000), sky[0], sh(0, 660, 0, 80, sky[1], 0.95));
  // the tree behind, a head higher each year
  const th = 90 + 62 * i;
  const tx = 238;
  form(c, limb([[tx, 700], [tx + 4, 700 - th * 0.55], [tx, 700 - th]], [9 + i, 7 + i, 4]), '#4a2f38', sh(tx - 14, 0, tx + 4, 0, '#c98b4a', 0.5));
  for (let k = 0; k < 4 + i; k += 1) { const w = k * 2.4; form(c, circlePts(tx + (18 + 5 * i) * Math.cos(w), 700 - th + (16 + 5 * i) * Math.sin(w) * 0.8, 26 + 5.5 * i, 40), farbe('#33475a', '#6f8a3e', g), orb(tx - 20 + (18 + 5 * i) * Math.cos(w), 676 - th + (16 + 5 * i) * Math.sin(w) * 0.8, 40 + 4 * i, farbe('#6a7a8a', '#e6dc7a', g), 0.75)); }
  // the house
  const top = 470 - 26 * i - (i > 3 ? 74 : 0);
  const wall = farbe('#4b4470', '#e0a862', g);
  form(c, poly(24, top, 186, 720 - top), wall, sh(14, 0, 130, 0, farbe('#8a7aa0', '#ffe9ba', g), 0.75), sh(216, 0, 150, 0, '#2a1c48', 0.5));
  form(c, i > 1 ? [[8, top + 6], [116, top - 96], [226, top + 6]] : [[8, top + 6], [100, top - 40], [150, top - 26], [226, top + 12]], farbe('#2a2350', '#8a4f38', g), sh(0, top - 60, 130, top, farbe('#5a5084', '#f0b070', g), 0.7)); // from a patched roof to a whole one
  if (i > 4) { form(c, poly(60, top - 84, 26, 46), '#8a4f38', sh(56, 0, 80, 0, '#f0b070', 0.7)); }
  const rows = i > 3 ? 3 : 2;
  for (let r = 0; r < rows; r += 1) for (let k = 0; k < 2; k += 1) {
    const [x, y] = [48 + k * 78, top + 34 + r * 92];
    const on = clamp((k + r * 2 < 1 + i * 0.9 ? 0.45 + 0.09 * i : 0.05) + (r === 0 && k === 1 ? fenster : 0));
    form(c, poly(x, y, 52, 64), farbe('#1b1c4a', '#ffd985', on), orb(x + 26, y + 30, 44, '#fff6cf', on * 0.8));
    form(c, poly(x + 24, y, 4, 64), '#3a2440');
    form(c, poly(x, y + 28, 52, 4), '#3a2440');
    form(c, poly(x - 5, y + 64, 62, 7), farbe('#6a6090', '#f6d79e', g));
    if (i > 2) for (let f = 0; f < i; f += 1) form(c, circlePts(x + 4 + f * 9, y + 60, 5.5, 12), f % 2 ? '#e8b64a' : '#c58ad0');
  }
  // door, pavement, street
  form(c, poly(92, 632, 50, 88), farbe('#24304a', '#2f6a5a', g), sh(88, 0, 132, 0, '#9fc48a', 0.4));
  form(c, poly(0, 716, wide, 46), farbe('#3a3868', '#c99a68', g), sh(0, 714, 0, 740, farbe('#6a6090', '#ffe3a8', g), 0.7));
  form(c, poly(0, 762, wide, 260), farbe('#1b1c44', '#80583f', g), sh(0, 758, 0, 850, farbe('#33346a', '#d99a5a', g), 0.7), sh(0, 1000, 0, 860, '#140f30', 0.7));
  if (i < 2) for (const [x, w] of [[60, 60], [190, 44]]) form(c, (q) => q.ellipse(x, 850 + w * 0.6, w, 12, 0, 0, 7), '#0d0e2c', sh(x, 830, x, 880, '#5a5f9a', 0.6)); // potholes with rain in them
  // the street lamp
  form(c, limb([[258, 742], [258, 560]], [6, 5]), '#1c1838', sh(250, 0, 260, 0, '#d9a55c', 0.6));
  form(c, [[242, 560], [274, 560], [268, 526], [248, 526]], farbe('#4a4470', '#fff0c0', 0.25 + 0.75 * g));
  halo(c, 258, 545, 60 + 26 * i, P.amber, 0.3 + 0.09 * i);
}
export const hausBild = (i, licht = 0) => art(`haus ${i} ${licht}`, STREIF_W, 1000, (c) => haus(c, i, { fenster: licht }), 1.7);

/** A kick scooter from the side, wheels on y, 100 units long */
export function roller(ctx, x, y, size, { rot = 0, colour = '#2f8f8a', flip = false } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    c.lineWidth = 4;
    for (const wx of [-38, 40]) { form(c, circlePts(wx, -10, 10, 24), '#14102c', orb(wx - 3, -13, 9, '#8a84b8', 0.8)); }
    form(c, limb([[-34, -14], [10, -13], [32, -20]], [4.5, 4.5, 4]), colour, sh(0, -22, 0, -12, '#d8fff0', 0.6));
    form(c, limb([[40, -12], [32, -50], [26, -84]], [3.6, 3.2, 3.2]), colour, sh(22, 0, 34, 0, '#d8fff0', 0.6));
    form(c, limb([[14, -86], [36, -84]], [3.4, 3.4]), '#1c1838');
  }, rot, flip);
}

// ── rough stone ──
/** A boulder with facets inside the box x, y (foot, middle), w, h */
export const fels = (key, w, h, seed, [base, lit, dark] = ['#5d5a86', '#ffd9a0', '#1c1a40'], rough = 0.13) => art(`fels ${key} ${w} ${h}`, w * 1.1, h * 1.1, (c) => {
  const random = prng(seed);
  c.translate(w * 0.55, h * 1.04);
  const n = 17;
  const pts = Array.from({ length: n }, (_, i) => { const a = Math.PI * (1 + i / (n - 1)); const r = 1 - rough * random(); return [Math.cos(a) * w * 0.5 * r, Math.min(0, Math.sin(a) * h * r)]; });
  pts.push([w * 0.44, 10], [-w * 0.44, 10]);
  form(c, pts, base, sh(-w * 0.5, -h, w * 0.05, -h * 0.35, lit, 0.7), sh(w * 0.5, 0, -w * 0.1, -h * 0.5, dark, 0.9));
  c.save();
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  for (let i = 0; i < 15; i += 1) { // facets
    const [x, y] = [(random() - 0.5) * w, -random() * h];
    const s = (0.1 + 0.16 * random()) * Math.min(w, h * 1.4);
    const bright = x < 0 && y < -h * 0.3;
    form(c, [[x - s, y - s * 0.2], [x + s * 0.2, y - s * 0.7], [x + s, y + s * 0.1], [x + s * 0.1, y + s * 0.6]], null, sh(x - s, y - s, x + s * 0.8, y + s * 0.6, bright ? lit : dark, bright ? 0.4 : 0.42));
  }
  for (let i = 0; i < 6; i += 1) { const [x, y] = [(random() - 0.5) * w * 0.8, -random() * h * 0.9]; form(c, limb([[x, y], [x + w * 0.05, y + h * 0.08], [x + w * 0.02, y + h * 0.18]], [2.2, 3, 1]), rgba(dark, 0.7)); }
  c.restore();
}, w < 200 ? 2 : 1);

// ── a frame of film ──
/** 120 × 84 px, eight different little films */
export const filmBild = (i, density = 1.4) => art(`filmbild ${i} ${density}`, 124, 92, (c) => {
  c.translate(2, 4);
  form(c, poly(0, 0, 120, 84), '#14102c', sh(0, -4, 0, 60, '#4a3f78', 0.5));
  for (let k = 0; k < 7; k += 1) for (const y of [5, 72]) form(c, poly(7 + k * 16, y, 9, 7), '#e8dcc0');
  c.beginPath();
  c.rect(8, 17, 104, 50);
  c.clip();
  const sky = [['#e98a52', '#ffe2a0'], ['#2450b8', '#8fc8e6'], ['#3b2f6e', '#c9a0d8'], ['#1f5a4c', '#c8e0a0'], ['#f2c46a', '#fff4d0'], ['#16307f', '#4f7be0'], ['#8a4660', '#ffc0a0'], ['#d8d2ea', '#ffffff']][i];
  form(c, poly(0, 0, 124, 84), sky[0], sh(0, 70, 0, 20, sky[1], 0.9));
  if (i === 0) { form(c, circlePts(60, 48, 15), '#fff6cf'); form(c, [[0, 60], [40, 44], [70, 58], [124, 42], [124, 84], [0, 84]], '#4a2f48'); }
  if (i === 1) { form(c, [[30, 55], [94, 55], [82, 67], [42, 67]], '#f3efe2'); form(c, [[60, 52], [60, 24], [84, 50]], '#ffd58a'); }
  if (i === 2) { personF(c, 44, 92, 62, { look: flatLook('#1a1238') }); personF(c, 74, 92, 58, { look: flatLook('#241848'), hair: 'bob' }); }
  if (i === 3) for (let k = 0; k < 5; k += 1) form(c, [[8 + k * 24, 70], [18 + k * 24, 26 + (k % 2) * 10], [30 + k * 24, 70]], '#0b2a2a');
  if (i === 4) { form(c, poly(26, 34, 70, 34), '#c98b4a'); form(c, [[18, 36], [60, 20], [104, 36]], '#7a3b17'); form(c, poly(54, 46, 14, 22), '#3a1c18'); }
  if (i === 5) { form(c, circlePts(80, 32, 9), '#f3efe2'); for (let k = 0; k < 6; k += 1) form(c, poly(8 + k * 18, 46 - (k % 3) * 8, 15, 40), '#0a1136'); }
  if (i === 6) { form(c, circlePts(60, 50, 20), '#2a1430'); form(c, circlePts(52, 46, 4), '#ffc0a0'); form(c, circlePts(68, 46, 4), '#ffc0a0'); }
  if (i === 7) { form(c, [[0, 66], [50, 24], [74, 48], [90, 34], [124, 66]], '#7d86b8'); form(c, [[38, 34], [50, 24], [60, 34], [50, 32]], '#ffffff'); }
}, density);

/** Falling snow. depth 0 far … 1 near */
export function schnee(ctx, t, { n = 90, seed = 3, x0 = -50, x1 = 1970, y0 = -40, y1 = 1100, big = 5, a = 0.9, fall = 90 } = {}) {
  const random = prng(seed);
  ctx.save();
  ctx.fillStyle = rgba('#f4f8ff', a);
  ctx.beginPath();
  for (let i = 0; i < n; i += 1) {
    const [rx, ry, d] = [random(), random(), 0.3 + 0.7 * random()];
    const y = y0 + ((ry * (y1 - y0) + t * fall * d) % (y1 - y0));
    const x = x0 + ((rx * (x1 - x0) + 26 * Math.sin(t * 0.8 + i) * d + (x1 - x0)) % (x1 - x0));
    ctx.moveTo(x + big * d, y);
    ctx.arc(x, y, big * d, 0, 7);
  }
  ctx.fill();
  ctx.restore();
}
export { hand, handAt, handShape, makeThing, mixPose, board, space, turnedBody, POSE, stufe, clipTo };

// ── more ways between two pictures ──
let blattSeite = null;
/** One of the two pictures of a transition as a finished page, so that it can be put down in several pieces and is painted only once */
export const seite = (draw) => { blattSeite ??= canvas(W, H); const [bild, c] = blattSeite; c.reset(); draw(c); return bild; };
/** Outline of a rectangle with round corners */
export const rundeck = (x, y, w, h, r) => [[x + w - r, y + r, -1], [x + w - r, y + h - r, 0], [x + r, y + h - r, 1], [x + r, y + r, 2]].flatMap(([cx, cy, q]) => Array.from({ length: 9 }, (_, i) => { const a = (q + i / 8) * (Math.PI / 2); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }));
/** Through a lit window: wo(t) = [x, y, w, h] of the window in A. It flies towards us with its glazing bars, and B is behind the glass */
export const durchsFenster = (wo, { lead = 0.45, dur = 1.1, nahe = 5, licht = '#ffdf9a', holz: bar = '#5a3222' } = {}) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after, t) {
  const [x, y, w, h] = wo(t);
  const [cx, cy] = [x + w / 2, y + h / 2];
  const e = s2(u); // a small thing that fills the picture: anything steeper looks like a cut
  const grenze = 1.3 * Math.log(nahe);
  const z = Math.exp(grenze * (1 - Math.exp((-e * Math.log((W * 1.5) / w)) / grenze))); // the house comes along with its window as long as it can
  nah(ctx, z, cx, cy, before, mix(0, 960 - cx, e), mix(0, 540 - cy, e));
  if (u <= 0) return;
  const [mx, my] = [mix(cx, 960, e), mix(cy, 540, e)];
  const [ww, hh] = [Math.exp(mix(Math.log(w), Math.log(W * 1.5), e)), Math.exp(mix(Math.log(h), Math.log(H * 1.62), e))];
  const da = lin(0, 0.12, u);
  halo(ctx, mx, my, ww * 1.3 + 60, licht, 0.7 * da * (1 - lin(0.55, 0.85, u)));
  ctx.save();
  ctx.globalAlpha *= da;
  clipTo(ctx, poly(mx - ww / 2, my - hh / 2, ww, hh), (c) => {
    const k = Math.min(1, Math.max(ww / W, hh / H));
    c.save();
    c.translate(mx, my);
    c.scale(k, k);
    c.translate(-960, -540);
    after(c);
    c.restore();
    const hell = 1 - s2(lin(0.36, 0.78, u));
    if (hell > 0) form(c, poly(mx - ww / 2, my - hh / 2, ww, hh), rgba(licht, hell), orb(mx, my, ww * 0.6, '#fff8dc', 0.7 * hell));
  });
  // its two wings swing open towards us, and we are inside
  const dick = ww * 0.075;
  const auf = 1.62 * s2(lin(0.36, 0.86, u));
  for (const side of [-1, 1]) {
    const pt = (a, b2) => [mx + side * (ww / 2) * (1 - a * Math.cos(auf)), my + (b2 - 0.5) * hh * (1 + 0.34 * a * Math.sin(auf))];
    const leiste = (a0, a1, b0, b1) => form(ctx, [pt(a0, b0), pt(a1, b0), pt(a1, b1), pt(a0, b1)], bar, sh(...pt(a1, b0), ...pt(a0 - (a1 - a0), b0 + 0.02), '#e0a060', 0.55));
    const [da2, db] = [dick / ww, (dick / hh) * 0.55];
    leiste(0, da2, 0, 1);
    leiste(1 - da2, 1, 0, 1);
    for (const b2 of [0, 0.42 - db / 2, 1 - db]) leiste(0, 1, b2, b2 + db);
  }
  band(ctx, poly(mx - ww / 2, my - hh / 2, ww, hh), -2, dick * 1.1, '#7a4628');
  ctx.restore();
} });
/** The camera pans: B lies next to A. way [dx, dy] = where A goes in px. seam(ctx, u, t) is painted over everything */
export const schwenk = ([dx, dy], { lead = 0.45, dur = 1.1, seam = null, ease = q4 } = {}) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after, t, s) {
  const e = ease(u);
  ctx.save(); ctx.translate(dx * e, dy * e); before(ctx); ctx.restore();
  if (u > 0) {
    const [bx, by] = [dx * (e - 1), dy * (e - 1)];
    clipTo(ctx, poly(dx ? bx : -10, dy ? by : -10, W + (dx ? 0 : 20), H + (dy ? 0 : 20)), (c) => { c.save(); c.translate(bx, by); after(c); c.restore(); });
  }
  if (seam && u > 0 && u < 1) seam(ctx, u, t, s);
} });
/** The picture splits along a band and B lies between the halves. y [upper, lower] edge of the band, move: the halves drift apart (else only the opening grows) */
export const spalt = ({ y: [ya, yb], lead = 0.4, dur = 1.1, move = true, edge = null, ease = q4 }) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after, t) {
  const e = ease(u);
  const [top, low] = [mix(ya, -90, e), mix(yb, H + 90, e)];
  const seen = lin(0, 0.14, u);
  if (!move) before(ctx);
  else {
    clipTo(ctx, poly(-10, -10, W + 20, top + 10), (c) => { c.save(); c.translate(0, top - ya); before(c); c.restore(); });
    clipTo(ctx, poly(-10, low, W + 20, H + 20), (c) => { c.save(); c.translate(0, low - yb); before(c); c.restore(); });
    if (seen < 1) clipTo(ctx, poly(-10, top, W + 20, low - top), before);
  }
  if (u <= 0) return;
  ctx.save();
  ctx.globalAlpha *= seen;
  clipTo(ctx, poly(-10, top, W + 20, Math.max(0.1, low - top)), after);
  ctx.restore();
  if (edge && u < 1) edge(ctx, top, low, u);
} });
/** Light pools grow into columns, and B stands in them. at = [[x, y], …] */
export const saeulen = (spots, { lead = 0.5, dur = 1.2 } = {}) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after) {
  before(ctx);
  if (u <= 0) return;
  const [rise, wide] = [s2(lin(0, 0.55, u)), q4(lin(0.25, 1, u))];
  spots.forEach(([x, y], i) => halo(ctx, x, mix(y, 420, rise), 260 + 300 * rise, '#ffcf8a', 0.5 * (1 - wide) * lin(0, 0.15, u), { flat: 1 + rise }));
  ctx.save();
  ctx.beginPath();
  if (u >= 1) ctx.rect(-200, -200, W + 400, H + 400);
  else for (const [x, y] of spots) { const half = mix(4, 60, rise) + 560 * wide; ctx.rect(x - half, mix(y, -90, rise), 2 * half, mix(30, H + 260, rise)); }
  ctx.clip();
  ctx.globalAlpha *= lin(0, 0.2, u);
  after(ctx);
  ctx.restore();
} });
/** A cloud swells and B lies in it. puffs = [[x, y, size], …], colour of its rim */
export const wolke = (puffs, { lead = 0.5, dur = 1.1, colour = '#ffe2b0' } = {}) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after) {
  before(ctx);
  if (u <= 0) return;
  const e = s2(u);
  const at2 = puffs.map(([x, y, size], i) => [x, y, size * (e * 2.4 - i * 0.02)]).filter(([, , r]) => r > 1);
  for (const [x, y, r] of at2) halo(ctx, x, y, r * 1.6 + 40, colour, 0.75 * lin(0, 0.12, u) * (1 - lin(0.75, 1, u)), { grain: 0.6 });
  if (!at2.length) return;
  ctx.save();
  ctx.beginPath();
  if (u >= 1) ctx.rect(-200, -200, W + 400, H + 400);
  else for (const [x, y, r] of at2) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); }
  ctx.clip();
  after(ctx);
  form(ctx, VOLL, rgba(colour, 0.85 * (1 - s2(lin(0.1, 0.75, u)))));
  ctx.restore();
} });
/** The whole of A runs through a funnel into the thin stream at x, from height y down, and B is what stands round it */
export const trichter = ({ x, y, breit = 70, lead = 0.55, dur = 1.0, sand = '#c9a06a' }) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  after(ctx);
  if (u >= 1) return;
  const [oben2, mitte, unten2] = [q4(lin(0, 0.94, u)), q4(lin(0.02, 0.86, u)), q4(lin(0, 0.78, u))];
  const weg = lin(0.78, 0.98, u); // the last of it runs out downwards
  const halb = (v) => mix(1130, (breit / 2) * (1 + 0.9 * v), v < 0.5 ? mix(oben2, mitte, v * 2) : mix(mitte, unten2, v * 2 - 1)) * (1 - 0.6 * weg);
  const cx = (v) => mix(960, x + 26 * v, v < 0.5 ? mix(oben2, mitte, v * 2) : mix(mitte, unten2, v * 2 - 1));
  const [top, low] = [mix(mix(-120, y, oben2), H + 90, weg ** 1.5), H + 120];
  const seite = (s) => Array.from({ length: 25 }, (_, i) => { const v = i / 24; return [cx(v) + s * halb(v), mix(top, low, v)]; });
  const [links, rechts] = [seite(-1), seite(1)];
  clipTo(ctx, [...links, ...rechts.toReversed()], (c) => {
    form(c, VOLL, sand);
    c.save();
    c.globalAlpha *= 1 - s2(lin(0.62, 0.86, u));
    const eng = Math.max(0.1, Math.max(halb(0), halb(0.5)) / 1130);
    c.translate(mix(960, x, mitte), mix(0, y * 0.6, oben2) + 260 * u);
    c.scale(eng, mix(1, 0.72, mitte));
    c.translate(-960, 0);
    before(c);
    c.restore();
  });
  if (u > 0.1) for (const kante2 of [links, rechts]) form(ctx, limb(kante2, kante2.map(() => 5 * lin(0.1, 0.3, u) * (1 - weg)), 40), '#ffe2ae');
} });
/** A turns away like a page, hinged at the side x */
export const klapp = ({ x = W, lead = 0.45, dur = 1.05 } = {}) => ({ k: 'fn', lead, dur, fn(ctx, u, before, after) {
  const e = s2(u);
  const wide = Math.max(0.002, Math.cos(e * Math.PI / 2));
  if (u > 0) after(ctx);
  if (u >= 1) return;
  ctx.save();
  ctx.translate(x, H / 2);
  ctx.transform(wide, 0.16 * Math.sin(e * Math.PI / 2) * (x > 960 ? -1 : 1) * 0.6, 0, 1, 0, 0);
  ctx.translate(-x, -H / 2);
  if (u > 0) { ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.clip(); }
  before(ctx);
  if (u > 0) form(ctx, VOLL, rgba('#0a0d2a', 0.55 * e));
  ctx.restore();
} });

// ── people of this station ──
/** Where a foot of personS is at this phase of the walk, forward only: the hem follows it */
const tritt = (phase) => { const p = ((phase % 1) + 1) % 1; return p < 0.6 ? mix(180, -180, p / 0.6) : mix(-180, 180, s2((p - 0.6) / 0.4)); };
const LEINEN = ['#eadfcd', '#fffdf4', '#a2909c'];
/** The pleated flounce below the coat: outline from its left upper corner to the right one, falten = how many pleats */
const volant = (c, look, [ol, or, oy], [ul, ur, uy], { t, l, r, falten = 7, vorn = 0, saum = 1 }) => {
  const [coat, lit, dark] = look.coat;
  const unten = Array.from({ length: falten * 2 + 1 }, (_, i) => { const v = i / (falten * 2); return [mix(ul, ur, v) + 3 * Math.sin(t * 1.3 + i), uy + (i % 2 ? 9 : 0) + 10 * Math.sin(Math.PI * v) + vorn * 22 * Math.sin(Math.PI * v)]; });
  const rand = (dy) => (q) => { q.moveTo(ol, oy); q.quadraticCurveTo(mix(ol, ul, 0.35), mix(oy, uy, 0.55), ul, uy + dy); unten.forEach(([px, py]) => q.lineTo(px, py + dy)); q.quadraticCurveTo(mix(or, ur, 0.35), mix(oy, uy, 0.55), or, oy); q.quadraticCurveTo((ol + or) / 2, oy + 14, ol, oy); q.closePath(); };
  form(c, rand(0), coat, sh(0, uy + 30, 0, oy, dark, 0.55), sh(Math.min(ol, ul) - 4, 0, mix(ul, ur, 0.3), 0, lit, 0.85 * l), sh(Math.max(or, ur) + 4, 0, mix(ul, ur, 0.72), 0, lit, 0.8 * r));
  if (look.flat) return;
  for (let i = 1; i < falten; i += 1) { const v = i / falten; const [x0, x1] = [mix(ol, or, v), mix(ul, ur, v)]; form(c, [[x0 - 1, oy + 12], [x0 + 1, oy + 12], [x1 + 6, uy + 8], [x1 - 7, uy + 8]], rgba(dark, 0.55)); }
  form(c, limb([[ol + 2, oy + 3], [(ol + or) / 2, oy + 13], [or - 2, oy + 3]], [7, 7, 7], 24), LEINEN[0], sh(ol, 0, mix(ol, or, 0.4), 0, LEINEN[1], 0.8 * l), sh(or, 0, mix(ol, or, 0.55), 0, LEINEN[2], 0.7 * (1 - r))); // the ribbon where it is sewn on
  if (saum) form(c, limb(unten.map(([px, py]) => [px, py - 26]), unten.map(() => 4), 40), LEINEN[0], sh(ul, 0, mix(ul, ur, 0.4), 0, LEINEN[1], 0.7 * l), sh(ur, 0, mix(ul, ur, 0.5), 0, LEINEN[2], 0.7 * (1 - r)));
};
/** The woman of 1926 from the side: the plum coat of the kit with a flounce down to her calves and a white collar. Options like personS */
export function frauS(ctx, x, y, h, { look = WHO.woman1926.look, hair = WHO.woman1926.hair, kragen = true, ...o } = {}) {
  personS(ctx, x, y, h, { look, hair, ...o });
  const { t = 0, ph = 0, amp = 0, sit = 0, lean = 0, bow = 0, dip = 0, wind = 0, flip = false, l = 1, r = 0.4 } = o;
  scaled(ctx, x, y, h / 1000, (c) => {
    const cycle = 2 * Math.PI * ph;
    const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle)));
    const hip = [mix(0, -30, sit), mix(-502, -292, sit) + bob + (1 - sit) * 8 * amp + dip];
    const beine = [ph, ph + 0.5].map((p, far) => {
      const stand = (far ? 38 : -40) * (1 - amp);
      const ankle = [mix(mix(stand, far ? 202 : 176, sit), tritt(p), amp) - 6, -50];
      return [joint(hip, ankle, 238, 224), ankle];
    });
    const auf = (hoch) => beine.map(([k, a]) => mix(k[0], a[0], clamp((hoch - k[1]) / (a[1] - k[1])))); // where the legs are at this height
    const knie = beine.map(([k]) => k[0] - hip[0]);
    const sway = 9 * amp * Math.sin(2 * cycle - 0.8);
    const zug = [sway - 90 * wind + amp * 0.7 * Math.min(0, Math.min(...knie) + 20), 0.6 * sway + amp * 0.55 * Math.max(0, Math.max(...knie) - 40)];
    const saum = auf(-140);
    const oben = [mix(-118 + 0.8 * zug[0] + hip[0], 74, sit), mix(103 + 0.8 * zug[1] + hip[0], 246, sit), mix(-334 + bob, -252, sit)];
    const unten = [mix(Math.min(-150, Math.min(...saum) - 58) - 60 * wind, 92, sit), mix(Math.max(128, Math.max(...saum) + 56), 276, sit), mix(-134, -116, sit)];
    if (sit > 0.5) form(c, (q) => blob(q, [[-128, -290], [60, -304], [206, -302], [248, -272], [250, -234], [150, -218], [-40, -208], [-124, -224]]), look.coat[0], sh(0, -300, 0, -250, look.coat[1], 0.35 * l), sh(0, -200, 0, -262, look.coat[2], 0.6)); // it lies over her knees
    volant(c, look, oben, unten, { t, l, r, falten: sit > 0.5 ? 5 : 7 });
    if (!kragen || look.flat) return;
    c.translate(hip[0] - 40 * lean, bob + sit * 214 + dip - breath(t));
    c.rotate(0.1 * lean + 0.01 * amp * Math.sin(2 * cycle));
    if (bow) { c.translate(0, -474); c.rotate(bow); c.translate(0, 474); }
    form(c, (q) => blob(q, [[-74, -822], [-44, -856], [0, -862], [44, -850], [72, -812], [46, -782], [4, -792], [-40, -778]]), LEINEN[0], sh(-80, 0, -10, 0, LEINEN[1], 0.8 * l), sh(80, 0, 20, 0, LEINEN[1], 0.6 * r), sh(0, -776, 0, -826, LEINEN[2], 0.6));
  }, 0, flip);
}
/** The same from the front. Options like personF */
export function frauF(ctx, x, y, h, { look = WHO.woman1926.look, hair = WHO.woman1926.hair, ...o } = {}) {
  const { t = 0, sit = 0, lean = 0, l = 1, r = 1 } = o;
  personF(ctx, x, y, h, { look, hair, ...o });
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(lean, 0);
    volant(c, look, [mix(-160, -192, sit), mix(160, 192, sit), mix(-336, -262, sit)], [mix(-206, -212, sit), mix(206, 212, sit), mix(-134, -92, sit)], { t, l, r, vorn: sit, falten: 9 });
    c.translate(0, sit * 214 - breath(t));
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 3, -836, 1], [side * 40, -858], [side * 82, -826], [side * 74, -786], [side * 30, -776], [side * 3, -800, 1]]), LEINEN[0], sh(-84, 0, -10, 0, LEINEN[1], 0.8 * l), sh(84, 0, 10, 0, LEINEN[1], 0.8 * r), sh(0, -774, 0, -820, LEINEN[2], 0.55));
  });
}
/** A child sitting, from the side, faces right: feet at (x, y). kurz 0..1 = how much too short the trousers have become, arm: [x, y] of the hand in units (1000 = height) */
export function kindSitz(ctx, x, y, h, { t = 0, who = WHO.daughter, flip = false, kurz = 0, arm = [250, -470], turn = 0, nod = 0, l = 1, r = 0.4 } = {}) {
  const { look, hair } = who;
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const [leg, legLit, legDark] = look.legs;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const breathe = 2 * Math.sin(t * 1.9);
    for (const far of [true, false]) {
      const dx = far ? 34 : 0;
      form(c, limb([[196 + dx, -300], [186 + dx, -120], [184 + dx, -40]], [34, 31, 30]), '#f0e6d2', sh(150 + dx, 0, 200 + dx, 0, '#ffffff', 0.5), sh(240 + dx, 0, 200 + dx, 0, '#a08a9a', 0.6));
      if (kurz > 0) form(c, limb([[190 + dx, -196], [188 + dx, -100 - 60 * kurz]], [31, 31]), skin, sh(150 + dx, 0, 196 + dx, 0, skinLit, 0.7 * l));
      form(c, limb([[-20, -300], [190 + dx, -300], [188 + dx, mix(-66, -186, kurz)]], [76, 56, 46]), far ? legDark : leg, ...(far ? [] : [sh(0, -380, 0, -290, legLit, 0.5 * l), sh(130, 0, 190, 0, legLit, 0.25)]));
      form(c, (q) => blob(q, [[148 + dx, -36], [160 + dx, -66], [212 + dx, -62], [280 + dx, -26], [276 + dx, 2], [150 + dx, 2]]), look.shoe, sh(140 + dx, 0, 200 + dx, 0, lit, 0.45 * l));
    }
    c.save();
    c.translate(-26, 142 + breathe);
    const reach = (far) => {
      const S = [8, -640];
      const Hd = [arm[0] + 26 + (far ? 26 : 0), arm[1] - 142 + (far ? -14 : 0)];
      const E = [(S[0] + Hd[0]) / 2 - 34, Math.max(S[1], Hd[1]) + 34];
      form(c, circlePts(Hd[0], Hd[1], 31, 24), far ? skinDark : skin, far ? null : sh(Hd[0] - 30, 0, Hd[0] + 10, 0, skinLit, 0.6 * l));
      form(c, limb([S, E, Hd], [46, 40, 32]), far ? dark : coat, far ? null : sh(E[0] - 60, E[1] - 50, E[0] + 10, E[1] + 10, lit, 0.5 * l));
    };
    reach(true);
    form(c, (q) => blob(q, [[-92, -640], [0, -692], [84, -640], [104, -520], [92, -392], [-6, -372], [-104, -400], [-114, -520]]), coat, sh(-116, 0, -30, 0, lit, 0.7 * l), sh(110, 0, 20, 0, dark, 0.5), sh(0, -370, 0, -500, dark, 0.5));
    form(c, limb([[4, -650], [16, -716]], [36, 34]), skinDark);
    c.translate(0, nod * -8);
    c.rotate(-0.05 * nod);
    if (hair === 'bob') form(c, (q) => blob(q, [[-126, -850], [-70, -986], [40, -998], [96, -930], [30, -820], [-26, -690], [-132, -712]]), look.hair);
    form(c, (q) => blob(q, [[-80, -850], [-40, -956], [46, -966], [104, -890], [116, -822], [98, -742], [36, -700], [-40, -740]]), skin, sh(120, 0, 60, 0, skinLit, 0.75 * r), orb(10, -730, 90, skinDark, 0.5));
    form(c, circlePts(-8, -820, 22, 24), skinDark);
    form(c, (q) => blob(q, [[-104, -800], [-108, -920], [-30, -994], [70, -976], [106, -906], [30, -894], [-16, -860], [-40, -770]]), look.hair, orb(-50, -950, 70, mixHex(look.hair, lit, 0.5), 0.6 * l));
    c.restore();
    c.save();
    c.translate(-26, 142 + breathe);
    reach(false);
    c.restore();
  });
}
/** Raised wooden letter, as if somebody had sawn it: a picture w × h, its foot at y = h − 30. Returns { picture, w, h } */
export const holzBuchstabe = (sign, size, { font = 'serif', weight = 800, tone = 'tag', deep = 18, seed = 1 } = {}) => memo(`buchstabe ${sign} ${size} ${font} ${tone} ${seed}`, () => {
  const [, probe] = canvas(8, 8);
  const w = Math.ceil(widthOf(probe, sign, { size, font, weight })) + 60;
  const h = Math.ceil(size * 0.82) + 60;
  const picture = art(`buchstabe bild ${sign} ${size} ${font} ${tone} ${seed}`, w, h, (c) => {
    const put = (q, dx, dy, color) => type(q, sign, 30 + dx, h - 34 + dy, { size, font, weight, color });
    for (let i = deep; i > 0; i -= 1) put(c, i, i * 0.35, i > deep - 2 ? '#2a1430' : '#5c3222');
    const [face, q] = canvas(w, h);
    put(q, 0, 0, '#c98b4a');
    q.globalCompositeOperation = 'source-atop';
    q.drawImage(holz(`letters ${tone}`, 600, 700, { tone }), -((seed * 83) % 160), -((seed * 57) % 180));
    form(q, poly(0, 0, w, h), null, sh(0, h * 0.1, w * 0.5, h * 0.5, '#fff3cf', 0.5), sh(w, h, w * 0.4, h * 0.6, '#6b3a20', 0.55));
    c.drawImage(face, 0, 0);
  });
  return { picture, w, h };
});
/** A hand with its sleeve as a finished picture, its palm at (x, y). arm [x, y] = where the elbow lies, in sizes of the hand. Never draw the same key with other options */
export function handBild(ctx, key, x, y, size, { arm = [0.2, 4], rot = 0, ...options } = {}) {
  const [x0, x1] = [Math.min(-1.05, arm[0] - 0.4), Math.max(1.05, arm[0] + 0.4)];
  const [y0, y1] = [Math.min(-1.05, arm[1] - 0.4), Math.max(1.05, arm[1] + 0.4)];
  const picture = art(`hand ${key} ${size}`, (x1 - x0) * size, (y1 - y0) * size, (c) => hand(c, -x0 * size, -y0 * size, size, { ...options, elbow: [(arm[0] - x0) * size, (arm[1] - y0) * size] }));
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.drawImage(picture, x0 * size, y0 * size);
  ctx.restore();
}
/** A strip of old paint that was scraped off and rolls up: middle x, y */
export function span(ctx, x, y, size, rot, [front, back] = ['#efe9dc', '#9fc4b0']) {
  scaled(ctx, x, y, size / 100, (c) => {
    const line = Array.from({ length: 20 }, (_, i) => { const a = i * 0.32; const r = 50 - i * 1.7; return [r * Math.cos(a) - 6, r * Math.sin(a) * 0.72]; });
    form(c, limb(line, [5, 9, 10, 8, 4]), front, sh(-50, -40, 20, 10, '#ffffff', 0.6), sh(50, 40, -10, 0, back, 0.85));
  }, rot);
}
/** A cardboard box, foot at y */
export const kiste = (key, w, h, { tape = '#d9b27a', colour = '#a8794a', offen = false } = {}) => art(`kiste ${key} ${w} ${h}`, w + 60, h + 70, (c) => {
  c.translate(30, 60);
  form(c, [[0, 0], [w * 0.68, 0], [w * 0.68, h], [0, h]], colour, sh(-10, 0, w * 0.4, h * 0.3, '#ecc68c', 0.65), sh(0, h + 6, 0, h * 0.45, '#5a3526', 0.6));
  form(c, [[w * 0.68, 0], [w, -h * 0.1], [w, h * 0.9], [w * 0.68, h]], mixHex(colour, '#3a2230', 0.45), sh(w * 0.66, 0, w * 0.9, 0, colour, 0.5));
  form(c, [[0, 0], [w * 0.3, -h * 0.1], [w, -h * 0.1], [w * 0.68, 0]], mixHex(colour, '#ffe0a8', 0.35), sh(0, 0, w, 0, '#ffe9bc', 0.4));
  form(c, poly(w * 0.29, 0, w * 0.1, h * 0.42), tape, sh(0, h * 0.42, 0, 0, '#8a5f3a', 0.4));
  if (offen) { form(c, [[0, 0], [w * 0.68, 0], [w * 0.6, h * 0.24], [-w * 0.07, h * 0.22]], mixHex(colour, '#ffe0a8', 0.25), sh(0, h * 0.26, 0, 0, '#7a4a30', 0.6)); }
});
