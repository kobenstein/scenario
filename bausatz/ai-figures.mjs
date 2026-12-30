// Claude, ChatGPT and Gemini as three little figures: our coat people with their logo as a head. Same look in every film that asks the three AIs.
import { Path2D } from '@napi-rs/canvas';
import { mix } from './base.mjs';
import { art, halo, orb, scaled, sh, unit } from './light.mjs';
import { dress } from './person-parts.mjs';
import { personF } from './person-front.mjs';
import { form } from './shapes.mjs';

/** The outlines of the logos in a box of 24 × 24 (simple-icons, CC0). The logos belong to Anthropic, OpenAI and Google: here they only say who is speaking. */
const OUTLINE = {
  claude: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
  chatgpt: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
  gemini: 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81',
};
export const AIS = ['claude', 'chatgpt', 'gemini'];
export const AI_NAME = { claude: 'Claude', chatgpt: 'ChatGPT', gemini: 'Gemini' };
/** glow = the light round the head, size = height of the head in units of the body, look = coat, gloves in place of skin */
const KIND = {
  claude: { glow: '#e08a5c', size: 480, look: dress(['#c4623f', '#ffd9b0', '#6e2f2c'], ['#f0dcc0', '#fff8e6', '#b08a78'], {}) },
  chatgpt: { glow: '#cfe0ff', size: 455, look: dress(['#d9deea', '#ffffff', '#7f88b4'], ['#2a2f4c', '#aebbe8', '#12152c'], {}) },
  gemini: { glow: '#6fa4ff', size: 560, look: dress(['#3f74e0', '#cfe2ff', '#1d2f86'], ['#dbe6ff', '#ffffff', '#8a9ad8'], {}) },
};
const BOX = 600; // the logo is painted into this square, 480 high
const paths = {};
/** The outline in px of the box, its middle at 0/0. Not drawn under a scale, or the grain of the shading would grow with it */
const logoPath = (who, scale = 20) => (paths[`${who} ${scale}`] ??= (() => {
  const path = new Path2D();
  path.addPath(new Path2D(OUTLINE[who]), { a: scale, b: 0, c: 0, d: scale, e: -12 * scale, f: -12 * scale });
  return path;
})());
/** The knot stands on a round plate, so the background never shows through it */
const plate = (q) => q.arc(0, 0, 272, 0, 7);
const outline = (who) => (who === 'chatgpt' ? plate : logoPath(who));
const inBox = (draw) => (c) => { c.translate(BOX / 2, BOX / 2); draw(c); };
const FACE = {
  claude: (c) => form(c, logoPath('claude'), '#d97757', sh(-260, -260, 20, 20, '#ffc79c', 0.75), sh(280, 300, 30, 30, '#a3452f', 0.8)),
  chatgpt: (c) => {
    form(c, plate, '#eef1f8', sh(-280, -280, 0, 0, '#ffffff', 1), sh(320, 340, 60, 60, '#9fabd4', 0.85));
    form(c, logoPath('chatgpt', 18.4), '#11131c', sh(-240, -240, 0, 40, '#3c435e', 0.6));
  },
  gemini: (c) => form(c, logoPath('gemini'), '#3d86f6', orb(0, -250, 230, '#f2503f', 1), orb(-250, 0, 220, '#f7bd1c', 1), orb(0, 250, 220, '#2fae5b', 1), orb(150, -30, 130, '#8fbcff', 0.6)),
};
const EDGE = { claude: '#8c3b2b', chatgpt: '#8791bb', gemini: '#1c3f9e' };
const DENSITIES = [0.25, 0.5, 1, 2, 3];
const picture = (kind, who, size, draw) => {
  const den = DENSITIES.find((step) => step >= size * unit() * 0.92) ?? 3;
  return art(`ai ${kind} ${who} ${den}`, BOX, BOX, inBox(draw), den);
};
/**
 * The logo alone, drawn as a thick plate: x, y = its middle, h = its height. turn −1..1 = turned to the left or right, then its edge shows, rot = tilted,
 * glow 0..1 = light round it, on 0..1 = awake (0 = asleep, dull)
 */
export function aiLogo(ctx, x, y, h, { who = 'claude', turn = 0, rot = 0, glow = 0.6, on = 1 } = {}) {
  if (glow * on > 0) halo(ctx, x, y, h * 1.15, KIND[who].glow, 0.55 * glow * on);
  const size = h / 480 / (who === 'chatgpt' ? 1.13 : 1);
  const narrow = Math.cos(turn * 1.05);
  const thick = 34 * Math.sin(turn * 1.05);
  const edge = picture('edge', who, size, (c) => form(c, outline(who), EDGE[who]));
  const face = picture('face', who, size, FACE[who]);
  const asleep = on < 1 ? picture('asleep', who, size, (c) => form(c, outline(who), '#1c2a5e')) : null;
  scaled(ctx, x, y, size, (c) => {
    const put = (what, dx, dy) => c.drawImage(what, dx - (BOX * narrow) / 2, dy - BOX / 2, BOX * narrow, BOX);
    const layers = 9;
    for (let i = layers; i > 0; i--) put(edge, (-thick * i) / layers + (4 * i) / layers, (12 * i) / layers);
    put(face, 0, 0);
    if (asleep) { c.globalAlpha *= 0.8 * (1 - on); put(asleep, 0, 0); }
  }, rot);
}
/**
 * One of the three as a figure: feet at x, y, h = height in px with the head. All poses and options of personF, and:
 * who 'claude' | 'chatgpt' | 'gemini' · talk 0..1 = is speaking, the head bobs and shines · tilt = head tilted (radians) · on 0..1 = awake · flip = mirrored, the logo stays the right way round
 */
export function aiFigure(ctx, x, y, h, { who = 'claude', t = 0, talk = 0, tilt = 0, on = 1, glow = 0.5, flip = false, ...pose } = {}) {
  const { size, look } = KIND[who];
  const beat = talk * (0.6 * Math.sin(t * 13) + 0.4 * Math.sin(t * 21 + 1));
  scaled(ctx, x, y, h / 1320, (c) => personF(c, 0, 0, 1000, {
    t, look, short: 0.35, ...pose,
    head: (q, { turn, nod }) => scaled(q, 0, 0, 1, (p) => aiLogo(p, 0, (who === 'gemini' ? -150 : -140) - 26 * nod - 9 * beat, size * (1 + 0.025 * beat), {
      who, on, turn: (flip ? -1 : 1) * turn, rot: tilt + 0.03 * Math.sin(t * 1.3) + 0.035 * beat, glow: mix(glow, 1.15, talk),
    }), 0, flip),
  }), 0, flip);
}
/** Where the middle of the head is, for a speech bubble */
export const aiHead = (x, y, h) => [x, y - (h * 1064) / 1320];
