// The shadows of three people who read a letter (4.45): head, neck and shoulder from the side, looking to the right. Only an outline, no face.
// In units of the head: 1000 = from the crown to the chin, [0, 0] = the ear, y down.
import { blob, circlePts } from '../../../../bausatz/index.mjs';

/** From the collar up over the throat to the hair: the line by which one knows somebody. [x, y, 1] = a hard corner */
const FACES = {
  woman: [[250, 1250], [205, 960], [118, 760], [120, 610], [215, 500], [318, 462], [380, 415], [384, 366], [360, 328], [402, 288], [410, 262], [376, 243, 1], [412, 214], [408, 186], [376, 142], [398, 112], [482, 74], [486, 48], [432, -28], [372, -108], [384, -170], [386, -262], [340, -372]],
  man: [[330, 1250], [262, 1010], [200, 850], [262, 690], [388, 640], [470, 540], [478, 430], [440, 336], [454, 290], [424, 262, 1], [462, 228], [424, 176], [446, 146], [566, 104], [566, 70], [492, -40], [408, -118], [438, -176], [420, -290], [372, -396]],
  round: [[250, 1250], [214, 970], [150, 780], [156, 620], [252, 530], [352, 498], [414, 438], [410, 382], [384, 346], [434, 300], [438, 268], [400, 246, 1], [446, 210], [436, 176], [396, 138], [424, 112], [508, 104], [530, 62], [494, 18], [416, -58], [386, -120], [404, -182], [390, -270], [330, -360]],
};
/** Over the hair and down the back of the head to the shoulders */
const HAIR = {
  woman: [[180, -478], [-60, -520], [-290, -470], [-420, -300], [-430, -90], [-352, 110], [-262, 260], [-238, 470], [-262, 690], [-420, 860], [-760, 990], [-1000, 1250]],
  man: [[410, -470], [250, -590], [-40, -590], [-300, -500], [-440, -300], [-452, -60], [-392, 170], [-340, 380], [-330, 620], [-520, 820], [-900, 970], [-1150, 1250]],
  round: [[200, -470], [-60, -560], [-380, -420], [-460, -100], [-380, 220], [-300, 420], [-290, 660], [-460, 840], [-820, 980], [-1060, 1250]],
};
/** Round things that belong to the hair: [x, y, radius] */
const CURLS = {
  woman: [[-470, -372, 168]],
  man: [],
  round: [[300, -400, 120], [150, -520, 150], [-60, -580, 165], [-270, -520, 165], [-430, -370, 170], [-500, -170, 165], [-470, 40, 165], [-380, 220, 150], [-270, 340, 110]],
};
/** Adds the shape of one of them to the path of ctx, in the units above. name: 'woman' (with a bun) | 'man' (with a beard) | 'round' (curls and glasses) */
export function profile(ctx, name) {
  blob(ctx, [...FACES[name], ...HAIR[name]], { k: 0.42 });
  for (const [x, y, r] of CURLS[name]) { // in the same direction as the outline, so that nothing of it is cut out
    const [first, ...others] = circlePts(x, y, r, 40).toReversed();
    ctx.moveTo(...first);
    for (const point of others) ctx.lineTo(...point);
    ctx.closePath();
  }
}
/** The glasses of 'round', as lines in the colour of ctx */
export function glasses(ctx) {
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.ellipse(462, -66, 34, 84, 0.1, 0, 7);
  ctx.moveTo(436, -92);
  ctx.lineTo(60, -70);
  ctx.stroke();
}
