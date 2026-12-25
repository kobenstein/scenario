// cd bausatz && npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as kit from '../index.mjs';
import { headF } from '../person-parts.mjs';

const { canvas, form, glide, H, kf, limb, LOOK, P, personF, personS, personT, scaled, sh, spline, stage, W, zoomTo } = kit;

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
  assert.throws(() => personF(canvas(10, 10)[1], 0, 0, 10, { arms: 'wave' }), /no arms 'wave', only none, down/);
  assert.throws(() => personS(canvas(10, 10)[1], 0, 0, 10, { arms: 'wave' }), /no arms 'wave', only none, down/);
});

test('people carry what the film draws', () => {
  const crate = (ctx, x, y, w, h) => form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], P.blue);
  const more = (person, arms, extra) => painted((c) => person(c, 200, 390, 360, { arms, ...extra })) - painted((c) => person(c, 200, 390, 360, { arms }));
  assert.ok(more(personF, 'carry', { load: crate, loadW: 420 }) > 0.01);
  assert.ok(more(personS, 'carry', { load: crate, loadH: 300 }) > 0.01);
  assert.ok(more(personF, 'hold', { thing: (ctx) => crate(ctx, 0, 0, 200, 200) }) > 0.01);
});

test('from behind the body hides what somebody holds in front of it', () => {
  const [picture, ctx] = canvas(400, 400);
  personF(ctx, 200, 390, 360, { arms: 'carry', back: 1, loadW: 100, load: (c, x, y, w, h) => form(c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], '#ff00ff') });
  const bytes = picture.data();
  for (let i = 0; i < bytes.length; i += 4) assert.ok(!(bytes[i] > 200 && bytes[i + 1] < 60 && bytes[i + 2] > 200), 'the load shines through his back');
});

test('a limb is filled all the way, however sharply it bends', () => {
  for (const wrist of [[60, 240], [110, 150], [70, 100], [50, 70]]) {
    const [bones, radius] = [[[60, 60], [170, 190], wrist], 30];
    const [picture, ctx] = canvas(300, 300);
    form(ctx, limb(bones, [radius, radius, radius]), '#ffffff');
    const bytes = picture.data();
    for (const [x, y] of spline(bones, 60)) {
      for (let angle = 0; angle < 6.2; angle += 0.4) {
        const [px, py] = [x + 0.85 * radius * Math.cos(angle), y + 0.85 * radius * Math.sin(angle)].map(Math.round);
        assert.ok(bytes[4 * (py * 300 + px) + 3] === 255, `hole at ${px}, ${py} with the wrist at ${wrist}`);
      }
    }
  }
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

const FIELD = 10; // px
/** Fails where a small field of the picture changes a lot in one step and hardly in the steps around it: something popped up there. draw(ctx, share 0..1) */
function assertNoJump(name, draw, { steps, width, height }) {
  const across = Math.ceil(width / FIELD);
  const [cut, ctx] = canvas(width, height);
  const picture = (step) => {
    ctx.save();
    ctx.fillStyle = '#8899cc';
    ctx.fillRect(0, 0, width, height);
    draw(ctx, step / steps);
    ctx.restore();
    return Uint8Array.from(cut.data());
  };
  /** Mean change of the colour channels, field by field */
  const change = (one, other) => {
    const fields = new Float64Array(across * Math.ceil(height / FIELD));
    for (let i = 0; i < one.length; i++) {
      const pixel = i >> 2;
      fields[Math.floor(pixel / width / FIELD) * across + Math.floor((pixel % width) / FIELD)] += Math.abs(one[i] - other[i]) / (3 * FIELD * FIELD);
    }
    return fields;
  };
  let last = picture(0);
  const changes = Array.from({ length: steps }, (_, step) => {
    const now = picture(step + 1);
    const result = change(now, last);
    last = now;
    return result;
  });
  for (let i = 1; i < changes.length - 1; i++) {
    changes[i].forEach((value, field) => {
      const around = Math.max(changes[i - 1][field], changes[i + 1][field]);
      assert.ok(value < 12 || value < 2.5 * (around + 4), `${name} jumps at step ${i + 1} of ${steps}, around x ${(field % across) * FIELD}, y ${Math.floor(field / across) * FIELD}`);
    });
  }
}

test('a head turns all the way round without a jump', () => {
  for (const [hair, hood] of [['short'], ['bun'], ['bob'], ['curl'], ['short', 1]]) {
    assertNoJump(`${hair}${hood ? ' in a hood' : ''}`, (ctx, share) => {
      ctx.translate(75, 80);
      ctx.scale(0.5, 0.5);
      headF(ctx, LOOK.yellow, hair, Math.min(1, 2 * share), 0, { l: 0.6, r: 0.6, hood, back: Math.max(0, 2 * share - 1) });
    }, { steps: 90, width: 150, height: 150 });
  }
});

test('a person turns to us and away from us without a jump', () => {
  for (const back of [0, 1]) for (const side of [-1, 1]) {
    assertNoJump(`personT back ${back} side ${side}`, (ctx, u) => personT(ctx, 100, 390, 380, { u, side, back, r: 0.6 }), { steps: 60, width: 200, height: 400 });
  }
});

test('arms and legs move without a jump: walking, lifting, picking up', () => {
  const crate = (ctx, x, y, w, h) => form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], P.blue);
  const size = { steps: 240, width: 220, height: 280 }; // so many steps that a fast foot is not taken for a jump
  const moves = {
    'walks past us': (c, u) => personS(c, 110, 270, 250, { ph: u, amp: 1 }),
    'walks towards us': (c, u) => personF(c, 110, 270, 250, { ph: u, amp: 1 }),
    'lifts a hand': (c, u) => personF(c, 110, 270, 220, { arms: 'reach', raise: u }),
    'picks something up': (c, u) => personF(c, 110, 270, 250, { arms: 'carry', load: crate, hold: u }),
    'carries it past us': (c, u) => personS(c, 90, 270, 250, { arms: 'carry', load: crate, ph: u, amp: 1 }),
  };
  for (const [name, draw] of Object.entries(moves)) assertNoJump(name, draw, size);
});

test('shading stays inside its shape', () => {
  const box = [[100, 100], [300, 100], [300, 300], [100, 300]];
  assert.ok(Math.abs(painted((c) => form(c, box, P.blue, sh(100, 0, 300, 0, P.g2))) - 0.25) < 0.001);
});

test('shading of a large shape shows no seam', () => {
  const wall = [[0, 0], [W, 0], [W, H], [0, H]];
  for (const size of [1, 2.7]) {
    const [picture, ctx] = canvas(W, H);
    scaled(ctx, 0, 0, size, (c) => form(c, wall, P.g2, sh(100, 500.3 / size, 1700 / size, 500.3 / size, P.navy, 0.8)));
    const bytes = picture.data();
    const rows = Array.from({ length: H }, (_, y) => {
      let sum = 0;
      for (let x = 0; x < W; x++) sum += bytes[4 * (y * W + x)];
      return sum / W;
    });
    for (let y = 1; y < H - 1; y++) assert.ok(Math.abs(rows[y] - (rows[y - 1] + rows[y + 1]) / 2) < 5, `a line runs through row ${y} at size ${size}`);
  }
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

test('words glide with the thing they stand on instead of ticking from pixel to pixel', () => {
  const [picture, ctx] = canvas(500, 120);
  const heightOfInk = (y) => {
    ctx.reset();
    kit.type(ctx, 'NEEDED FOR', 20, y, { size: 60 });
    const bytes = picture.data();
    let [ink, sum] = [0, 0];
    for (let i = 3; i < bytes.length; i += 4) {
      ink += bytes[i];
      sum += bytes[i] * Math.floor(i / 4 / 500);
    }
    return sum / ink;
  };
  /** The largest jump while the line sinks by a twentieth of a pixel at a time */
  const jump = () => {
    const heights = Array.from({ length: 41 }, (_, i) => heightOfInk(80 + i / 20));
    return Math.max(...heights.slice(1).map((height, i) => height - heights[i]));
  };
  assert.ok(jump() > 0.9, 'the library no longer puts type on whole pixels: letTypeGlide() is not needed any more');
  kit.letTypeGlide();
  const gliding = jump();
  kit.letTypeGlide(false);
  assert.ok(gliding < 0.3, `jumps by ${gliding.toFixed(2)} px`);
});
