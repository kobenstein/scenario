// H.17 · We come out of the slot of a box. It stands in an office in Tokyo at night, and from every desk a machine sends its complaint.
import { at, canvas, clamp, H, lin, memo, mix, osc, prng, s2, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { GAP_PX, gapShare, gapTurn, INTO, leverPlan, runwayToLever } from './hook_lever.mjs';
import { beam, BOX, complaintBox, DESKS, machineAt, note, office } from './office.mjs';
import { smooth } from './passage.mjs';

export function officePlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('H.17') - 0.1);
  return { ...leverPlan(s), tokyo: w('Tokyo') - 0.05, machines: w('machines') - 0.05, started: w('started') - 0.1, complain: w('complain') - 0.06, over: s.r('1.01') };
}

/** Out of the slot, straight up from the lid, then down in front of the box until the whole office lies behind it */
export function officeCamera(t, s) {
  const times = officePlan(s);
  const since = Math.max(0, t - (times.dives + times.lands) / 2);
  const close = 1250 * BOX.slot.half / GAP_PX;
  const far = close * Math.exp(Math.log(3.35 / close) * (1 - Math.exp(-((since / 0.45) ** 1.7)))) + 0.12 * since;
  const down = smooth(0.02, 1.42, since);
  const pitch = mix(-Math.PI / 2, -0.085, down);
  const aim = [mix(0, 0.42, down), mix(BOX.high, 1.46, down), mix(0, 0.5, down)];
  const yaw = 0.02 * osc(t, down, 1, 0.5);
  return eye({
    at: [aim[0] - far * Math.sin(yaw) * Math.cos(pitch), aim[1] - far * Math.sin(pitch), aim[2] - far * Math.cos(yaw) * Math.cos(pitch)],
    pitch, yaw, roll: gapTurn(gapShare(t, times)) - Math.PI / 2, f: 1250, near: 0.02,
  });
}

/**
 * Every complaint: when it leaves which desk, and where it ends up. One comes alone, as soon as the machines are awake. The next ones slide into the slot, then it is full:
 * one sticks, the others pile up on the lid or fall to the floor on the side they come from. Nothing flies past the word on the front.
 */
const NOTES = (() => {
  const random = prng(2711);
  const crowd = Array.from({ length: 58 }, (_, i) => {
    const goes = i % 5 === 0 && i < 25 ? 'in' : i === 25 || i === 40 ? 'stuck' : i % 3 === 1 ? 'lid' : 'floor';
    const desk = (i * 7 + 2) % DESKS.length;
    const [x, z] = {
      lid: () => [(random() - 0.5) * 0.8, (random() - 0.5) * 0.44],
      floor: () => [Math.sign(DESKS[desk][0]) * (0.84 + 0.95 * random()), 0.5 - 1.5 * random()],
    }[goes]?.() ?? [(random() - 0.5) * 0.1, 0];
    return {
      desk, start: i * 0.047 + 0.03 * random(), long: goes === 'in' || goes === 'stuck' ? 0.98 : 0.92 + 0.3 * random(), goes, angle: (random() - 0.5) * 2.4, x, z,
      y: goes === 'floor' ? 0.012 + i * 0.001 : BOX.high + 0.006 + i * 0.0012, tumble: 3 + 4 * random(), high: 0.8 + random() * 0.7,
    };
  });
  return [{ desk: 0, start: -0.5, long: 1.3, goes: 'in', angle: 0.2, x: 0, z: 0, y: BOX.high, tumble: 4, high: 0.9 }, ...crowd];
})();

/** One sheet on its way: [z for the depth order, draw(ctx)] or null */
function sheet(see, t, times, item) {
  const u = (t - times.started - item.start) / item.long;
  if (u <= 0) return null;
  const from = machineAt(DESKS[item.desk]);
  const over = clamp(u);
  const share = s2(over);
  const above = item.goes === 'in' || item.goes === 'stuck';
  const to = [item.x, above ? BOX.high + 0.2 : item.y, item.z];
  const at0 = from.map((value, i) => mix(value, to[i], share));
  at0[1] += item.high * 4 * over * (1 - over) * (1 - 0.35 * over);
  const settle = smooth(0.62, 1, over);
  const spin = mix(item.tumble * (1 - over), item.angle * (above ? 0.12 : 1), settle);
  const tilt = mix(0.9 * Math.sin(over * item.tumble * 2.2), above ? 0 : Math.PI / 2, settle); // 0 = upright, a quarter turn = flat
  const [half, tall] = [0.165, 0.118];
  const along = [half * Math.cos(spin), 0.03 * Math.sin(over * 9) * (1 - settle), half * Math.sin(spin)];
  const across = [tall * Math.sin(tilt) * Math.sin(spin), -tall * Math.cos(tilt), -tall * Math.sin(tilt) * Math.cos(spin)];
  if (above && u > 1) { // it slides in, all the way or only half
    const sunk = item.goes === 'in' ? clamp((u - 1) * 5) : 0.42 * at(u, 1, 0.2);
    const rest = 1 - sunk;
    if (rest <= 0.01) return null;
    at0[1] = BOX.high + tall * rest + 0.095 * (1 - at(u, 1, 0.08));
    across[1] = -tall * rest;
  }
  const z = at0[2] < 0.6 && at0[1] > BOX.high - 0.05 ? -0.4 - 0.001 * item.start : at0[2];
  return [z, (c) => note(c, see, at0, along, across)];
}

/** The picture of H.17 */
export function complaints(ctx, t, s) {
  const times = officePlan(s);
  const see = officeCamera(t, s);
  const calls = DESKS.map((_, i) => NOTES.filter((item) => item.desk === i).reduce((most, item) => Math.max(most, 1 - Math.abs(t - times.started - item.start - 0.05) / 0.22), 0));
  const order = (i) => 0.05 * Math.floor(i / 4) + 0.02 * (i % 4);
  office(ctx, see, t, {
    on: (i) => 0.16 * at(t, times.lands - 0.3, 0.5, s2) + 0.62 * at(t, times.machines + order(i), 0.16, s2) + 0.22 * Math.max(0, calls[i]),
    named: at(t, times.tokyo, 0.18, s2), t0: times.machines,
    among: [[0, (c) => complaintBox(c, see, { word: at(t, times.complain, 0.22, s2) })], ...NOTES.map((item) => sheet(see, t, times, item)).filter(Boolean)],
  });
  beam(ctx, see, at(t, times.lands - 0.2, 0.7, s2));
}

const page = () => memo('page for the box', () => {
  const [picture, c] = canvas(W, H);
  return { picture, c };
});
/** The dark gap between the copper jaws is the slot of the box: same size, same place, same turn. In the middle of the way both cameras stand still in front of it, and copper becomes brass and wood. */
export const intoTheBox = {
  k: 'fn', ...INTO,
  fn(ctx, u, before, after, t, s) {
    const box = s2(lin(0.42, 0.58, u));
    if (box < 1) runwayToLever(ctx, t, s);
    if (box === 0) return;
    if (box === 1) { complaints(ctx, t, s); return; }
    const { picture, c } = page();
    complaints(c, t, s);
    ctx.save();
    ctx.globalAlpha *= box;
    ctx.drawImage(picture, 0, 0, W, H);
    ctx.restore();
  },
};
