// cd bausatz && npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aim, board, changeHand, hand, handAt, handInHand, handPath, letGo, makeThing, mixPose, pat, POSE, press, roll, snap, space, turnedBody, turnTo, wave } from '../hands.mjs';
import { canvas, flatLook, form, LOOK, rgb } from '../index.mjs';

const SIDE = 240;
/** The bytes of a picture that `draw` paints on an empty canvas */
function picture(draw) {
  const [made, ctx] = canvas(SIDE, SIDE);
  draw(ctx);
  return Buffer.from(made.data());
}
const covered = (bytes) => bytes.reduce((count, value, i) => count + (i % 4 === 3 && value > 0), 0) / (SIDE * SIDE);
const alphaAt = (bytes, x, y) => bytes[4 * (Math.round(y) * SIDE + Math.round(x)) + 3];
/** Share of the picture in a colour, a little light and shadow on it allowed */
function share(bytes, colour) {
  const wanted = rgb(colour);
  let count = 0;
  for (let i = 0; i < bytes.length; i += 4) count += bytes[i + 3] > 200 && wanted.every((value, k) => Math.abs(bytes[i + k] - value) < 8);
  return count / (SIDE * SIDE);
}
const PINK = '#ff00ff';
const stick = makeThing({ long: 900 }, (c, { tilt, turn, light, shade }) => turnedBody(c, space({ tilt, turn }), [[-450, 56], [450, 56]], { colours: [PINK, PINK, PINK], light, shade }));
const card = makeThing({ long: 420, hold: [-190, 0] }, (c, { tilt, turn, light, shade }) => board(c, space({ tilt, turn }), [420, 300, 6], { colours: [PINK, PINK, PINK], light, shade }));

test('every pose can be drawn from every side, bare, gloved and as a silhouette', () => {
  for (const [name, pose] of Object.entries(POSE)) {
    for (const yaw of [0, 90, 180, 270]) assert.ok(covered(picture((c) => hand(c, 120, 120, 150, { pose, yaw }))) > 0.08, `${name} from ${yaw}`);
    for (const options of [{ sleeve: false, side: 'left' }, { plain: true, girth: 1.1 }, { look: flatLook('#123456') }]) assert.ok(covered(picture((c) => hand(c, 120, 120, 150, { pose, ...options }))) > 0.08, name);
  }
});

test('the same numbers give the same picture, whatever was drawn before', () => {
  const options = { pose: mixPose(POSE.open, POSE.grip, 0.4), yaw: 40, pitch: 20, roll: -70, t: 1.7, holds: stick.held() };
  const first = picture((c) => hand(c, 120, 120, 150, options));
  picture((c) => handInHand(c, 120, 120, 150, { held: { look: LOOK.plum }, u: 0.5 }));
  assert.ok(first.equals(picture((c) => hand(c, 120, 120, 150, options))));
});

test('a finger touches the point it is aimed at', () => {
  const point = [120, 60];
  for (const [pose, place, turn] of [[POSE.point, 'index', {}], [POSE.open, 'middle', { yaw: 180 }], [POSE.press, 'index', { yaw: 90, roll: 40 }], [POSE.thumb, 'thumb', { roll: -90 }]]) {
    const options = { pose, ...turn };
    const [x, y] = aim(point, place, 150, options);
    const [dx, dy] = handAt(x, y, 150, options).out(place);
    const bytes = picture((c) => hand(c, x, y, 150, options));
    assert.ok(alphaAt(bytes, point[0] - 4 * dx, point[1] - 4 * dy) > 0, `${place} does not reach the point`);
    assert.ok(alphaAt(bytes, point[0] + 4 * dx, point[1] + 4 * dy) === 0, `${place} goes past the point`);
  }
});

test('a held thing lies between the fingers and can be drawn in between by the film', () => {
  for (const [pose, thing, view] of [[POSE.grip, stick, { yaw: 40, roll: 60 }], [POSE.pinch, card, { yaw: 45, roll: 60 }]]) {
    const options = { pose, ...view, holds: thing.held() };
    const held = share(picture((c) => hand(c, 120, 120, 150, options)), PINK);
    assert.ok(held > 0.01, 'the thing cannot be seen');
    assert.equal(share(picture((c) => hand(c, 120, 120, 150, { ...options, only: 'behind' })), PINK), 0, "only: 'behind' leaves the thing to the film");
    const before = covered(picture((c) => hand(c, 120, 120, 150, { ...options, only: 'before' })));
    assert.ok(before > 0.002 && before < 0.1, `nothing or everything lies in front of the thing: ${before}`);
  }
});

test('a film can draw its own hand on the same bones', () => {
  let got = null;
  const bytes = picture((c) => hand(c, 120, 120, 150, { pose: POSE.fist, glow: 3, holds: stick.held(), paint: (q, seen, options) => { got = { seen, options }; form(q, [[-50, -50], [50, -50], [0, 50]], PINK); } }));
  assert.ok(share(bytes, PINK) > 0 && covered(bytes) < 0.05, 'only the film draws');
  assert.equal(got.options.glow, 3);
  assert.equal(got.options.things.length, 1);
  for (const finger of ['thumb', 'index', 'middle', 'ring', 'little']) assert.equal(got.seen.bones[finger].points.length, 4, `the bones of ${finger}`);
});

test('hands change, meet and let go without an empty picture', () => {
  for (const u of [0, 0.3, 0.7, 1]) {
    assert.ok(covered(picture((c) => changeHand(c, 120, 120, 150, u, { to: { look: LOOK.slate } }))) > 0.08, `changeHand ${u}`);
    assert.ok(covered(picture((c) => handInHand(c, 120, 120, 150, { u }))) > 0.1, `handInHand ${u}`);
  }
  const drops = [0, 0.1, 0.3, 0.45].map((t) => share(picture((c) => letGo(c, 120, 80, 120, t, { pose: POSE.grip, holds: stick.held(), yaw: 40, roll: 60 })), PINK));
  assert.ok(drops.every((value) => value > 0.005), `the thing vanished while it falls: ${drops}`);
  assert.ok(covered(picture((c) => form(c, handPath(120, 120, 150, { pose: POSE.spread }), PINK))) > 0.1);
});

test('the movements begin and end where a scene expects it', () => {
  assert.equal(pat(-1).high, 1);
  for (const touch of pat(0).touch) assert.ok(pat(touch).high < 0.01, 'the hand is down at its touch');
  assert.ok(press(0).away > 0.99 && press(0.35).away < 0.01 && press(0.45).push > 0.9);
  assert.equal(snap(0.49).spark, 0);
  assert.ok(snap(0.51).spark > 0.9);
  assert.deepEqual(roll(POSE.open, POSE.fist, 0).index, POSE.open.index);
  assert.deepEqual(roll(POSE.open, POSE.fist, 9), mixPose(POSE.open, POSE.fist, 1));
  assert.equal(wave(0).roll, 0);
  const { yaw, pitch, roll: tilt } = turnTo([0, -1, 0], [0, 0, 1]);
  assert.ok([yaw, pitch, tilt].every((angle) => Math.abs(angle) < 1e-6), 'fingers up and palm to us is yaw 0, pitch 0, roll 0');
});
