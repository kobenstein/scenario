// One big hand with bones: the giant's, yours or one in a lab glove. It bends from pose to pose without a jump and tells where its fingertips are.
import { blob, clamp, LOOK, memo, mix, mixHex, P, plate, scaled, spline } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

const smooth = (points) => (ctx) => blob(ctx, points);
const open = (points) => (ctx) => blob(ctx, points, { close: false });

// ── poses: right hand from its back, wrist in the origin, fingers up the page, about 440 units long ──
// fingers from the little one to the thumb as [knuckle, joint, joint, tip] · low = edge from the arm to the thumb · web = edge from the thumb to the first finger · edge = the other side, back to the arm
const POSES = {
  open: {
    fingers: [
      [[84, -178], [114, -246], [130, -294], [140, -334]], [[36, -204], [50, -300], [58, -360], [62, -408]], [[-18, -214], [-22, -318], [-24, -384], [-26, -434]], [[-70, -196], [-90, -290], [-102, -350], [-110, -398]],
      [[-6, -56], [-120, -120], [-172, -186], [-204, -244]],
    ],
    low: [[-58, 40], [-56, 0], [-62, -30]], web: [[-88, -120], [-103, -150], [-105, -190]], edge: [[114, -190], [116, -140], [88, -60], [62, -8], [58, 40]],
  },
  pinch: { // thumb and first finger hold something flat, the others are loose
    fingers: [
      [[84, -172], [104, -236], [92, -282], [66, -306]], [[38, -200], [42, -292], [22, -342], [-8, -364]], [[-16, -212], [-30, -314], [-56, -364], [-88, -386]], [[-68, -196], [-120, -276], [-156, -322], [-176, -364]],
      [[-6, -56], [-134, -130], [-184, -220], [-194, -312]],
    ],
    low: [[-58, 40], [-56, 0], [-62, -30]], web: [[-92, -122], [-104, -150], [-104, -188]], edge: [[114, -184], [116, -134], [88, -58], [62, -8], [58, 40]],
  },
  press: { // the first finger pushes, the others are folded away
    fingers: [
      [[82, -170], [92, -222], [70, -222], [54, -184]], [[36, -196], [42, -262], [20, -258], [8, -204]], [[-18, -206], [-20, -278], [-38, -270], [-42, -208]], [[-70, -196], [-94, -290], [-110, -350], [-122, -400]],
      [[-6, -56], [-120, -118], [-146, -190], [-122, -244]],
    ],
    low: [[-58, 40], [-56, 0], [-62, -30]], web: [[-90, -122], [-104, -150], [-105, -188]], edge: [[114, -178], [114, -130], [88, -58], [62, -8], [58, 40]],
  },
  offer: { // palm up, seen from the side: the palm looks to the left of the page
    fingers: [
      [[0, -196], [-4, -282], [-22, -340], [-48, -380]], [[4, -204], [6, -300], [-12, -364], [-40, -406]], [[8, -206], [14, -308], [0, -374], [-26, -422]], [[12, -200], [24, -296], [14, -358], [-10, -406]],
      [[-6, -40], [-60, -150], [-88, -222], [-98, -282]],
    ],
    low: [[-48, 40], [-50, 0], [-54, -40]], web: [[-46, -130], [-34, -170], [-26, -204]], edge: [[46, -204], [62, -150], [66, -80], [52, -8], [50, 40]],
  },
};
const WIDE = [[31, 28, 25, 20], [34, 32, 28, 23], [35, 33, 29, 24], [34, 32, 28, 23], [50, 42, 34, 26]];
const ARM = [[400, 1.75], [200, 1.55]]; // [units behind the wrist, thickness]

/** Pose between two poses: 'open' or ['pinch', 'press', 0..1] */
function poseOf(pose) {
  if (typeof pose === 'string') return POSES[pose];
  const [from, to, share] = pose;
  const between = (a, b) => a.map(([x, y], i) => [mix(x, b[i][0], share), mix(y, b[i][1], share)]);
  const [a, b] = [POSES[from], POSES[to]];
  return { fingers: a.fingers.map((finger, i) => between(finger, b.fingers[i])), low: between(a.low, b.low), web: between(a.web, b.web), edge: between(a.edge, b.edge) };
}
/** A finger with its joints: { left, right, outline, normal }, left seen in the direction of the tip */
function tube(bones, radii) {
  const count = 20;
  const line = spline(bones, count);
  const thick = (share) => { // thicker at the joints, thinner between them
    const at = share * (bones.length - 1);
    const i = Math.min(bones.length - 2, Math.floor(at));
    return mix(radii[i], radii[i + 1], at - i) * (1 - 0.085 * Math.sin(Math.PI * (at - i)));
  };
  const normal = (i) => {
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(count, i + 1)];
    const size = Math.hypot(bx - ax, by - ay) || 1;
    return [-(by - ay) / size, (bx - ax) / size];
  };
  const side = (sign) => line.map(([x, y], i) => {
    const [nx, ny] = normal(i);
    const r = thick(i / count) * sign;
    return [x + nx * r, y + ny * r];
  });
  const left = side(-1);
  const right = side(1);
  const [nx, ny] = normal(count);
  const r = radii.at(-1);
  const [tx, ty] = line.at(-1);
  const cap = [-0.7, 0, 0.7].map((bend) => [tx + (Math.sin(bend) * nx + Math.cos(bend) * ny) * r, ty + (Math.sin(bend) * ny - Math.cos(bend) * nx) * r]);
  return { left, right, outline: [...left, ...cap, ...right.toReversed()], normal };
}
/** A knuckle as a small dome, lit from the left */
const knob = (name, [lit, shade]) => memo(`hand knob ${name}`, () => plate(120, 120, (x, y) => {
  const [u, v] = [(x - 60) / 58, (y - 60) / 58];
  const d = Math.hypot(u, v);
  if (d >= 1) return 0.5;
  return 0.5 - u * 1.5 * (1 - d) ** 0.8;
}, [[0, shade, 0.95], [0.3, shade, 0], [0.62, lit, 0], [0.95, lit, 0.95]], { grain: 0.35 }));

const LOOKS = {
  giant: { skin: '#0b1645', far: '#081036', crease: '#050822', warm: [P.g4, P.g3, P.g1], cool: [P.ultra, P.sky], nail: '#14225f', knob: [P.g3, '#050822'] },
  you: { skin: LOOK.yellow.skin[0], far: '#a87350', crease: LOOK.yellow.skin[2], warm: ['#dca06c', LOOK.yellow.skin[1], '#ffe6bd'], cool: ['#7d5561', '#8a6a86'], nail: '#dba684', knob: ['#eeb988', '#84503d'] },
  glove: { skin: '#aebfe6', far: '#8c9fd2', crease: '#4a5c9e', warm: ['#d5e0f8', '#eef3ff', '#ffffff'], cool: ['#7488c6', '#5b70b2'], nail: null, knob: ['#eef3ff', '#7488c6'] },
};
const SLEEVES = { you: LOOK.yellow.coat, glove: ['#c4d1ee', '#ffffff', '#6f83bd'] };

/**
 * hand(ctx, x, y, size, options): a big hand, (x, y) = its wrist, size = px from the wrist to the tip of the longest finger. Returns { pinch, tip, palm }: where thumb and first finger meet, the tip of the first finger, the middle of the palm.
 *
 * pose    'open' | 'pinch' (holds something flat) | 'press' (one finger pushes) | 'offer' (palm up, from the side, looks to the left of the page) or between two: ['pinch', 'press', 0..1]
 * rot     turns the hand around its wrist, 0 = fingers up · mirror = true for the other hand
 * look    'giant' night blue, lit by the key · 'you' skin with a yellow cuff · 'glove' lab glove with a white cuff
 * light   [dx, dy] = where on the page the warm light is · warm 0..1 how strong · aura 0..1 = cool light from the other side
 * arm     length of the arm behind the wrist in units (440 = as long as the hand)
 * held(ctx) is drawn between the thumb and the first finger, in the units and the turn of the hand, origin at the pinch: something it holds
 */
export function hand(ctx, x, y, size, { pose = 'open', rot = 0, mirror = false, look = 'giant', light = [-1, 0], warm = 1, aura = 1, arm = 900, held = null } = {}) {
  const paint = LOOKS[look];
  const side = pose === 'offer' || (pose.includes?.('offer') && pose[2] === (pose[0] === 'offer' ? 0 : 1));
  const { fingers, low, web, edge } = poseOf(pose);
  const s = size / 458;
  // where the light is for the turned hand
  const [cos, sin] = [Math.cos(-rot), Math.sin(-rot)];
  const long = Math.hypot(...light) || 1;
  const from = [((light[0] * cos - light[1] * sin) / long) * (mirror ? -1 : 1), (light[0] * sin + light[1] * cos) / long];
  const facing = (nx, ny) => clamp((nx * from[0] + ny * from[1]) * 1.2 + 0.12);
  const angle = Math.atan2(from[1], from[0]) + Math.PI; // the domes are lit from the left

  scaled(ctx, x, y, s, (c) => {
    /** Light and night along one edge whose outside looks to (nx, ny) */
    const edged = (path, nx, ny, wide) => {
      const lit = warm * facing(nx, ny);
      const night = aura * facing(-nx, -ny);
      return [
        rim(path, paint.cool[0], wide * 0.9, 0.95 * night, { open: true }), rim(path, paint.warm[0], wide * 1.1, 0.95 * lit, { open: true }), rim(path, paint.warm[1], wide * 0.6, 0.95 * lit, { open: true }),
        rim(path, paint.warm[2], wide * 0.18, 0.75 * lit, { open: true }), rim(path, paint.cool[1], wide * 0.16, 0.7 * night, { open: true }),
      ];
    };
    const dome = (q, px, py, r, alpha) => scaled(q, px, py, 1, (p) => {
      p.globalAlpha *= alpha * warm;
      p.drawImage(knob(look, paint.knob), -r, -r, 2 * r, 2 * r);
    }, angle);
    const finger = (index) => {
      const bones = fingers[index];
      const radii = WIDE[index];
      const shape = tube(bones, radii);
      const tip = bones[3];
      const folded = Math.hypot(tip[0] - bones[0][0], tip[1] - bones[0][1]) < 100 && index < 4;
      const [nx, ny] = shape.normal(10);
      const aim = Math.atan2(tip[1] - bones[2][1], tip[0] - bones[2][0]) + Math.PI / 2;
      body(c, smooth(shape.outline), index < 3 ? mixHex(paint.skin, paint.far, 0.4) : paint.skin,
        ...edged(open(shape.left), -nx, -ny, radii[1] * 1.05), ...edged(open(shape.right), nx, ny, radii[1] * 1.05),
        folded ? null : (q) => { for (const joint of [1, 2]) dome(q, ...bones[joint], radii[joint] * 0.95, 0.55); },
        folded || side || !paint.nail ? null : (q) => scaled(q, ...tip, radii[3], (p) => {
          body(p, (r) => r.roundRect(-0.56, -0.62, 1.12, 1.45, 0.5), paint.nail, fade(-0.7, 0, 0.3, 0, paint.warm[1], 0.5 * warm * facing(-1, 0)), fade(0.7, 0, -0.3, 0, paint.warm[1], 0.5 * warm * facing(1, 0)));
        }, aim),
        rim(smooth(shape.outline), paint.crease, 3, 0.75));
    };

    c.save();
    if (mirror) c.scale(-1, 1);
    c.rotate(mirror ? -rot : rot);
    finger(4);
    if (held) scaled(c, ...pinchOf(fingers), 1, held);
    for (const index of [0, 1, 2, 3]) finger(index);

    // arm, wrist and the back of the hand are one form that closes over the knuckles
    const wrist = 58;
    const behind = arm > 0 ? ARM.map(([v, wide]) => [wrist * wide, Math.min(v, arm)]) : [];
    const leftArm = arm > 0 ? [[-wrist * 1.85, arm, 1], ...behind.map(([w, v]) => [-w, v])] : [];
    const rightArm = arm > 0 ? [...behind.map(([w, v]) => [w, v]).toReversed(), [wrist * 1.85, arm, 1]] : [];
    const domes = [3, 2, 1, 0].map((i) => {
      const [kx, ky] = fingers[i][0];
      const [jx, jy] = fingers[i][1];
      const reach = 22 / (Math.hypot(jx - kx, jy - ky) || 1);
      return [kx + (jx - kx) * reach, ky + (jy - ky) * reach];
    });
    const back = [...leftArm, ...low, ...web, ...domes, ...edge, ...rightArm];
    const lower = open([...leftArm, ...low]);
    const upper = open(web);
    const outer = open([...edge, ...rightArm]);
    body(c, smooth(back), paint.skin,
      ...edged(lower, -1, 0, 52), ...edged(outer, 1, 0, 60), ...edged(upper, -1, 0, 44),
      ...(side ? [] : [[2, 3], [1, 2], [0, 1]].map(([a, b]) => (q) => { // valleys between the tendons
        const at = [(fingers[a][0][0] + fingers[b][0][0]) / 2, (fingers[a][0][1] + fingers[b][0][1]) / 2 + 4];
        const to = (share) => [mix(at[0], 0, share), mix(at[1], -30, share)];
        rim(open([at, to(0.3)]), paint.crease, 17, 0.5, { open: true, fall: 1 })(q);
        rim(open([at, to(0.45), to(0.75)]), paint.crease, 8, 0.45, { open: true, fall: 1 })(q);
      })),
      ...(side ? [] : [(q) => { for (const i of [0, 1, 2, 3]) dome(q, fingers[i][0][0], fingers[i][0][1] + 6, 36, 0.75); }]));

    if (look !== 'giant' && arm > 0) {
      const [coat, lit, dark] = SLEEVES[look];
      const cuff = [[-wrist * 1.42, 74, 1], [-wrist * 1.7, 200], [-wrist * 2.2, arm, 1], [wrist * 2.2, arm, 1], [wrist * 1.75, 200], [wrist * 1.42, 74, 1], [0, 90]];
      const right = facing(1, 0) > facing(-1, 0);
      body(c, smooth(cuff), coat, fade(right ? -130 : 130, 0, right ? 20 : -20, 0, dark, 0.95), rim(open(right ? cuff.slice(3, 6) : cuff.slice(0, 3)), lit, 60, warm, { open: true }), rim(open([[-90, 98], [0, 113], [90, 98]]), dark, 7, 0.9, { open: true }));
    }
    c.restore();
  });

  const { pinch: pinchAt, tip, palm } = handPlaces(size, { pose, rot, mirror });
  return { pinch: [x + pinchAt[0], y + pinchAt[1]], tip: [x + tip[0], y + tip[1]], palm: [x + palm[0], y + palm[1]] };
}
/** Where pinch, tip and palm of hand() lie from its wrist, in px, without painting it: subtract one of them to put a fingertip on a point */
export function handPlaces(size, { pose = 'open', rot = 0, mirror = false } = {}) {
  const { fingers, web, edge } = poseOf(pose);
  const s = size / 458;
  const place = ([px, py]) => {
    const [mx, my] = [(mirror ? -px : px) * s, py * s];
    return [mx * Math.cos(rot) - my * Math.sin(rot), mx * Math.sin(rot) + my * Math.cos(rot)];
  };
  return { pinch: place(pinchOf(fingers)), tip: place(fingers[3][3]), palm: place([(web[0][0] + edge[1][0]) / 2, -130]) };
}
const pinchOf = (fingers) => {
  const [thumbTip, firstTip] = [fingers[4][3], fingers[3][3]];
  return [(thumbTip[0] + firstTip[0]) / 2 - 2, (thumbTip[1] + firstTip[1]) / 2 - 16];
};
