// cd bausatz && npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as kit from '../index.mjs';

const { canvas, form, glide, H, kf, LOOK, P, personF, personS, personT, sh, stage, W, zoomTo } = kit;

/** Share of the pixels that a drawing touches */
function painted(draw, width = 400, height = 400) {
  const [picture, ctx] = canvas(width, height);
  draw(ctx);
  const bytes = picture.data();
  let count = 0;
  for (let i = 3; i < bytes.length; i += 4) count += bytes[i] > 0;
  return count / (width * height);
}

test('every pose of a person can be drawn, an unknown one says what there is', () => {
  for (const arms of ['down', 'pocket', 'carry', 'hold', 'phone', 'reach', 'none']) assert.ok(painted((c) => personF(c, 200, 390, 360, { arms })) > 0.08, `personF ${arms}`);
  for (const arms of ['down', 'carry', 'desk', 'pull', 'open', 'none']) assert.ok(painted((c) => personS(c, 200, 390, 360, { arms })) > 0.05, `personS ${arms}`);
  for (const look of Object.values(LOOK)) for (const hair of ['short', 'bob', 'curl', 'bun']) assert.ok(painted((c) => personF(c, 200, 390, 360, { look, hair })) > 0.08);
  assert.throws(() => personF(canvas(10, 10)[1], 0, 0, 10, { arms: 'wave' }), /unknown arms 'wave', there are down/);
  assert.throws(() => personS(canvas(10, 10)[1], 0, 0, 10, { arms: 'wave' }), /unknown arms 'wave', there are/);
});

test('people carry what the film draws', () => {
  const crate = (ctx, x, y, w, h) => form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], P.blue);
  const more = (person, arms, extra) => painted((c) => person(c, 200, 390, 360, { arms, ...extra })) - painted((c) => person(c, 200, 390, 360, { arms }));
  assert.ok(more(personF, 'carry', { load: crate, loadW: 420 }) > 0.01);
  assert.ok(more(personS, 'carry', { load: crate, loadH: 300 }) > 0.01);
  assert.ok(more(personF, 'hold', { thing: (ctx) => crate(ctx, 0, 0, 200, 200) }) > 0.01);
});

test('a person turns without a jump: both ends of personT match the other views', () => {
  const difference = (one, other) => {
    const [a, b] = [one, other].map((draw) => {
      const [picture, ctx] = canvas(400, 400);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 400, 400);
      draw(ctx);
      return picture.data();
    });
    let count = 0;
    for (let i = 0; i < a.length; i += 4) count += Math.abs(a[i] - b[i]) > 60;
    return count / (400 * 400);
  };
  const at = [200, 390, 360];
  assert.ok(difference((c) => personT(c, ...at, { t: 1, u: 0 }), (c) => personS(c, ...at, { t: 1 })) < 0.012);
  assert.ok(difference((c) => personT(c, ...at, { t: 1, u: 1, r: 1 }), (c) => personF(c, ...at, { t: 1 })) < 0.012);
});

test('shading stays inside its shape', () => {
  const box = [[100, 100], [300, 100], [300, 300], [100, 300]];
  assert.ok(Math.abs(painted((c) => form(c, box, P.blue, sh(100, 0, 300, 0, P.g2))) - 0.25) < 0.001);
});

test('camera paths: glide passes its keys without overshoot, kf holds at both ends', () => {
  const keys = [[0, 0], [1, 10], [2, 10], [3, 4]];
  for (const [t, value] of keys) assert.ok(Math.abs(glide(t, keys) - value) < 1e-9);
  for (let t = 0; t <= 3; t += 0.01) assert.ok(glide(t, keys) <= 10 + 1e-9 && glide(t, keys) >= 0);
  assert.equal(kf(-1, keys), 0);
  assert.equal(kf(9, keys), 4);
  assert.deepEqual(kf(0.5, [[0, [0, 2]], [1, [10, 4], (x) => x]]), [5, 3]);
});

test('zoomTo starts and ends exactly on its framings and keeps one point still', () => {
  const [from, to] = [{ s: 1, x: 0, y: 0 }, { s: 6, x: -3000, y: -900 }];
  assert.deepEqual(zoomTo(from, to, 0), from);
  const end = zoomTo(from, to, 1);
  for (const key of ['s', 'x', 'y']) assert.ok(Math.abs(end[key] - to[key]) < 1e-6);
  const still = [600, 180]; // the point that lies in both framings at the same place
  for (const share of [0.2, 0.5, 0.8]) {
    const { s, x, y } = zoomTo(from, to, share);
    assert.ok(Math.abs(x + s * still[0] - still[0]) < 1e-6 && Math.abs(y + s * still[1] - still[1]) < 1e-6);
  }
});

test('stage: what stands on the floor gets smaller towards the horizon', () => {
  const S = stage({ h: 1.6, d: 10, yh: 500 });
  assert.ok(S.k(0) > S.k(10));
  assert.ok(S.Y(0, 0) > S.Y(0, 10) && S.Y(0, 1000) > 500);
  assert.deepEqual(S.fl(0, 0).map(Math.round), [W / 2, Math.round(500 + 1.6 * 170)]);
  assert.ok(H === 1080);
});
