// lib/kit.mjs · the drawing kit of this film, all of it in one import. Scenes and their parts draw with nothing else.
//
//   grain.mjs    the palette P, light and shade out of grain (sh, orb, orbIn, aura, halo), painted sheets (plate, pixels)
//   shape.mjs    smooth outlines (blob, spline, limb, form) and one shape that becomes another (even, resample, morph)
//   space.mjs    a camera over a floor in metres (stage, orbitStage), flat layers with parallax (layer)
//   type.mjs     words that are set on the voice (type, spoken, words)
//   time.mjs     how things move (at, glide, kf, spring, the curves)
//   people       front.mjs personF · side.mjs personS · turning.mjs personT · shadow.mjs castShadow · figure.mjs LOOK and everything the views share
//
// What makes a picture belong to this film:
//   · Flat shapes with a clear outline, no lines around them. Volume is only grain that gets denser towards the shade.
//   · One light per picture. Every edge that faces it gets the warm rim, everything else sinks into blue and violet.
//   · Gold is the light and what it is worth, blue is everything around it, white paper is what somebody has made.
//   · Things have weight: they start slowly, land and settle. Nothing pops up, nothing fades in on its own.
//   · People carry the story with their whole body. They have no faces.
export { H, W, canvas, clamp, freeze, lin, mix, prng, rgba } from '../engine.mjs';
export { P, aura, halo, memo, mixHex, orb, orbIn, pixels, plate, scaled, sh, unit } from './kit/grain.mjs';
export { art, blob, circlePts, even, form, limb, morph, resample, rrPts, soft, spline, trace } from './kit/shape.mjs';
export { layer, orbitStage, stage } from './kit/space.mjs';
export { spoken, type, widthOf, words } from './kit/type.mjs';
export { at, bk, c3i, c3o, glide, kf, osc, q4, ring, s2, spring, xi, xo } from './kit/time.mjs';
export { LOOK, flatLook } from './kit/figure.mjs';
export { personF } from './kit/front.mjs';
export { STRIDE, personS } from './kit/side.mjs';
export { personT } from './kit/turning.mjs';
export { castShadow } from './kit/shadow.mjs';
