// H.10 ⇒ H.11: nothing of the volcano gets lost. Its clouds and its ash draw together into sheep, its fire flies off and is the moon, and grass grows over the mountain while it lies down as the hill behind the meadow.
//   toTheMeadow(ctx, u, t, { start, end, volcano, meadow })   start, end = the seconds of the way · volcano, meadow = the seconds of the two rows
import { art, bk, c3i, c3o, circlePts, clamp, form, H, lin, memo, mix, mixHex, orb, prng, s2, sh, W } from '../../../../bausatz/index.mjs';
import { bed, counting, fence, NEAR, shadows, slat } from './hook_meadow.mjs';
import { crestY, eye, hill, moon, moonAt, sky, spot, tuft, tufts, VIEW } from './hook_night.mjs';
import { zoomed } from './hook_parts.mjs';
import { counted, curl, curls, inTheSky, smallSheep, whereIs } from './hook_sheep.mjs';
import { ASHES, blaze, CRATER, drawFlake, drawPines, flakesOf, flank, nearFlakes, nightSky, opened, puff, puffs, viewAt } from './hook_volcano.mjs';
import { AMBER } from './look.mjs';

const S = eye(VIEW.bed);
const between2 = ([ax, ay], [bx, by], u) => [mix(ax, bx, u), mix(ay, by, u)];

/** Clouds and flakes on the screen at second t */
function ashAt(t, start, volcano) {
  const { s, from, to } = viewAt(start, volcano);
  const put = ({ x, y, ...more }) => ({ ...more, x: to[0] + (x - from[0]) * s, y: to[1] + (y - from[1]) * s });
  return {
    clouds: puffs(t, volcano).map((one) => ({ ...put(one), wide: one.wide * s })),
    large: flakesOf(1, t, start).map((one) => ({ ...put(one), r: one.r * s })),
    small: flakesOf(0, t, start).map((one) => ({ ...put(one), r: one.r * s })),
  };
}
/** Who becomes what. Every sheep of the sky comes from one cloud or one flake, and 22 flakes are the curls of the first sheep: { sheep: [{ number, cloud | flake, late }], wool: [{ flake, late }], dust: [{ flake, number | null, late }] } */
const cast = (start, volcano, apex) => memo(`ash cast ${start}`, () => {
  const random = prng(17);
  const { clouds, large, small } = ashAt(start, start, volcano);
  const seen = ({ x, y }) => x > -60 && x < W + 60 && y > -60 && y < H + 60;
  const from = (list, field) => list.map((one, i) => ({ [field]: i, ...one })).sort((a, b) => a.x - b.x);
  const bySize = inTheSky(S, start).sort((a, b) => b.k - a.k);
  const leftToRight = (list) => list.sort((a, b) => a.px - b.px);
  const goal = whereIs(S, start, 1, apex);
  const near = large.map((one, flake) => ({ flake, far: Math.hypot(one.x - goal.x, one.y - goal.y) + (seen(one) ? 0 : 2000) })).sort((a, b) => a.far - b.far).slice(0, curls(1).length);
  const taken = new Set(near.map(({ flake }) => flake));
  const rest = from(large, 'flake').filter(({ flake }) => !taken.has(flake));
  const sheep = [
    ...leftToRight(bySize.slice(0, clouds.length)).map(({ number }, i) => ({ number, cloud: from(clouds, 'cloud')[i].cloud, late: random() })),
    ...leftToRight(bySize.slice(clouds.length)).map(({ number }, i) => ({ number, flake: rest[i].flake, late: random() })),
  ];
  const dust = small.map((one, flake) => ({ flake, number: random() < 0.45 ? null : sheep[Math.floor(random() * sheep.length)].number, late: random() }));
  return { sheep, wool: near.map(({ flake }) => ({ flake, late: random() })), dust };
});

const GROWING = memo('ash growing grass', () => {
  const random = prng(29);
  return Array.from({ length: 96 }, (_, i) => ({ x: ((i + random()) / 96) * (W + 160) - 80, kind: Math.floor(6 * random()), big: mix(0.75, 1.35, random()), flip: random() < 0.5, deep: random() })).sort((a, b) => a.deep - b.deep);
});

/** The mountain as it stands at the end of H.10. It sinks down to the crest of the hill, in upright strips that are sheared so that its outline stays smooth */
function sinking(ctx, u, start, volcano) {
  const { s, from, to } = viewAt(start, volcano);
  const picture = art(`ash mountain ${start}`, W, H + 60, (c) => zoomed(c, s, from, to, (q) => opened(q, start, volcano)));
  const sink = s2(lin(0.04, 0.74, u));
  if (sink === 0) {
    ctx.drawImage(picture, 0, 0);
    return;
  }
  const STRIP = 16;
  const edge = Array.from({ length: W / STRIP + 1 }, (_, i) => {
    const top = to[1] + (flank(from[0] + (i * STRIP - to[0]) / s) - from[1]) * s;
    return { top, now: mix(top, crestY(S, i * STRIP) + 26, sink) };
  });
  for (let i = 0; i < W / STRIP; i++) {
    const [a, b] = [edge[i], edge[i + 1]];
    const r = (2 * H - a.now - b.now) / (2 * H - a.top - b.top);
    const shear = (b.now - a.now - r * (b.top - a.top)) / STRIP;
    ctx.save();
    ctx.transform(1, shear, 0, r, 0, a.now - r * a.top - shear * i * STRIP);
    ctx.drawImage(picture, i * STRIP, 0, STRIP, H + 60, i * STRIP, 0, STRIP + 0.5, H + 60);
    ctx.restore();
  }
}

const ember = (ctx, x, y, r) => form(ctx, circlePts(x, y, r, 60), AMBER.light, sh(x - r, y + r, x + 0.3 * r, y - 0.3 * r, AMBER.base, 0.9), sh(x + r, y - r, x - 0.1 * r, y + 0.1 * r, AMBER.core, 0.9));

export function toTheMeadow(ctx, u, t, { start, end, volcano, meadow }) {
  const { apex } = counting(meadow);
  const { s, from, to } = viewAt(start, volcano);
  const { sheep, wool, dust } = cast(start, volcano, apex[0]);
  const ash = ashAt(t, start, volcano);
  const places = new Map(inTheSky(S, t).map((one) => [one.number, one]));

  // the fire leaves the crater and is the moon
  const fly = s2(lin(0.02, 0.8, u));
  const [mx, my, mr] = moonAt(S);
  const crater = [to[0] + (CRATER.x - from[0]) * s, to[1] + (CRATER.y - from[1]) * s + 165];
  const over = [1310, -60];
  const [x, y] = between2(between2(crater, over, fly), between2(over, [mx, my], fly), fly);
  const r = mix(104, mr, s2(lin(0, 0.8, u)));
  const amber = 1 - s2(lin(0.36, 0.82, u));

  // ── the sky: the night stays, only the glow of the fire goes, and the light round the moon comes with it
  const old = 1 - s2(lin(0.06, 0.56, u));
  if (old < 1) sky(ctx, S, x - mx);
  ctx.save();
  ctx.globalAlpha *= old;
  if (old > 0) zoomed(ctx, s, from, to, nightSky);
  ctx.restore();

  // ── the clouds shrink to night cloudlets
  const flying = sheep.map(({ number, cloud, flake, late }) => {
    const { px, py, k } = places.get(number);
    const go = flake === undefined ? s2(lin(0.2 * late, 0.66 + 0.2 * late, u)) : s2(lin(0.05 + 0.3 * late, 0.65 + 0.3 * late, u));
    const source = flake === undefined ? ash.clouds[cloud] : ash.large[flake];
    return { number, source, isCloud: flake === undefined, go, k, at: between2([source.x, source.y], [px, py], go) };
  });
  const inOrder = flying.filter(({ isCloud }) => isCloud).sort((a, b) => a.source.i - b.source.i); // the way the volcano piles them up
  for (const { source, go, k, at: [px, py] } of inOrder) {
    const w = Math.exp(mix(Math.log(source.wide), Math.log(2.3 * k), go));
    if (go >= 0.92 || py + w / 2 < 0) continue;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.6, 0.92, go));
    ctx.drawImage(puff(source.i), px - w / 2, py - w / 2, w, w);
    ctx.restore();
  }
  const burning = 1 - s2(lin(0, 0.36, u));
  if (burning > 0) zoomed(ctx, s, from, to, (c) => blaze(c, t, { power: burning, glow: burning }));

  if (amber > 0) orb(x, y, r * 3.6, AMBER.base, 0.62 * amber * s2(lin(0, 0.16, u)), 1.5)(ctx);
  moon(ctx, x, y, r, { glow: 1 - amber });
  if (amber > 0) {
    ctx.save();
    ctx.globalAlpha *= amber;
    ember(ctx, x, y, r);
    ctx.restore();
  }

  // ── grass grows from below over the mountain
  sinking(ctx, u, start, volcano);
  const grow = s2(lin(0.08, 0.92, u));
  const swell = Math.sin(Math.PI * grow);
  const front = (px) => mix(H + 90, crestY(S, px) - 8, grow) + swell * (34 * Math.sin(px * 0.0052 + 2.2 + 2 * u) + 15 * Math.sin(px * 0.016 - 5 * u));
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(W + 10, H + 10);
  ctx.lineTo(-10, H + 10);
  for (let px = -10; px <= W + 10; px += 16) ctx.lineTo(px, front(px));
  ctx.closePath();
  ctx.clip();
  hill(ctx, S);
  shadows(ctx, S, { a: s2(lin(0.55, 0.95, u)) });
  ctx.restore();
  const sprung = (px, py, over = 1.4) => bk(clamp((py - front(px)) / 130), over);
  tufts(ctx, S, t, { near: VIEW.bed.d + NEAR, grown: sprung });
  const up = (i) => {
    const { y: ground, z } = slat(i);
    return sprung(...spot(S, 0, ground, z), 2.2);
  };
  fence(ctx, S, { up, rails: s2(lin(0.62, 1, u)) });
  if (grow < 1) {
    for (const { x: px, kind, big, flip, deep } of GROWING) {
      const foot = front(px) + 10 + 26 * deep;
      const k = big * (16 + 190 * clamp((foot - 330) / 760) ** 1.25) * clamp((1 - grow) * 9) * s2(lin(0, 0.12, grow));
      if (k > 8 && foot - k < H) tuft(ctx, kind, px, foot, k, { lean: 0.12 * Math.sin(px * 0.01 + 9 * u), flip });
    }
  }

  // ── the ash draws together: a sheep for every flake in the sky …
  for (const { number, source, isCloud, go, k, at: [px, py] } of flying) {
    if (!isCloud && go < 0.7) {
      ctx.save();
      ctx.globalAlpha *= 1 - lin(0.45, 0.7, go);
      ctx.fillStyle = mixHex(ASHES[1], '#3a4a9c', Math.round(6 * go) / 6);
      ctx.beginPath();
      drawFlake(ctx, { ...source, x: px, y: py, r: mix(source.r, 0.36 * k, s2(lin(0.2, 0.7, go))) });
      ctx.fill();
      ctx.restore();
    }
    const clear = clamp((Math.hypot(px - x, py - y) - r) / (0.8 * k)); // none passes in front of the moon
    if (go > 0.4) smallSheep(ctx, number, 'dim', px, py, k * (isCloud ? 1 : mix(0.3, 1, s2(lin(0.4, 1, go)))), 0.9 * s2(lin(0.45, 0.85, go)) * clear);
  }
  // … and 22 of them for the first one that will be counted
  const first = whereIs(S, t, 1, apex[0]);
  const k = first.k / 100;
  const turned = ([cx, cy]) => [first.x + k * (cx * Math.cos(first.tilt) - cy * Math.sin(first.tilt)), first.y + k * (cx * Math.sin(first.tilt) + cy * Math.cos(first.tilt))];
  const woolly = s2(lin(0.8, 0.92, u));
  ctx.fillStyle = ASHES[0];
  ctx.beginPath();
  for (const { flake, number, late } of dust) {
    const go = s2(lin(0.02 + 0.3 * late, 0.42 + 0.4 * late, u));
    if (go >= 1) continue;
    const at = ash.small[flake];
    const goal = number ? places.get(number) : null;
    const [px, py] = between2([at.x, at.y], goal ? [goal.px, goal.py] : [first.x, first.y], go);
    drawFlake(ctx, { ...at, x: px, y: py, r: at.r * (1 - lin(0.75, 1, go)) });
  }
  ctx.fill();
  if (woolly < 1) {
    wool.forEach(({ flake, late }, i) => {
      const at = ash.large[flake];
      const go = s2(lin(0.06 + 0.26 * late, 0.46 + 0.28 * late, u));
      const [cx, cy, cr] = curls(1)[i];
      const [px, py] = between2([at.x, at.y], turned([cx, cy]), go);
      const size = mix(at.r, cr * k, go < 0.7 ? 0.2 * lin(0, 0.7, go) : mix(0.2, 1, bk(lin(0.7, 1, go), 2.4)));
      if (go < 0.7) {
        ctx.beginPath();
        ctx.fillStyle = mixHex(ASHES[1], '#ccd4f5', Math.round(6 * lin(0, 0.7, go)) / 6);
        drawFlake(ctx, { ...at, x: px, y: py, r: size });
        ctx.fill();
      } else curl(ctx, px, py, size);
    });
  }
  if (woolly > 0) counted(ctx, S, t, 1, apex[0], { wool: woolly, grown: bk(lin(0.8, 1, u), 1.6) });

  // ── the bed comes up with the grass before the lens
  const rise = c3o(lin(0.3, 0.97, u));
  if (rise > 0) {
    const picture = art(`ash bed ${end}`, W, H, (c) => {
      bed(c, S, end, { still: true });
      tufts(c, S, end, { far: VIEW.bed.d + NEAR });
    });
    ctx.drawImage(picture, 0, Math.round(640 * (1 - rise)));
  }
  const gone = c3i(lin(0, 0.46, u));
  if (gone < 1) {
    ctx.save();
    ctx.translate(500 * gone, 0);
    drawPines(ctx, 1, 1000 * gone);
    ctx.restore();
  }
  nearFlakes(ctx, t, 1 - s2(lin(0.05, 0.5, u)));
}
