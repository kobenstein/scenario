// Your home: everything a scene needs from group C. Import only this file.
//
// Every place is a function that returns { S?, L, at, back(ctx, t), front(ctx, t) }:
//   back → the figures, standing on at.giant / at.you → front. All spots under `at` are pixels in 1920 × 1080.
// light: 'dawn' | 'day' | 'evening' | 'night' | 'cold', or ['dawn', 'night', 0.3] to cross from one to the other.
// cam: { x, h, d } moves the camera of a room, in metres. zoom, x, y do it for the flat pictures (valley, above, tubAbove).
// The full options stand as a comment above each function, a picture of every one with its options in docs/home.jpg.

// outside
export { house, houseAt, HOUSE } from './home_house.mjs'; // the house as a thing, of any size
export { homeStreet, homeValley, homeAbove, tree } from './home_yard.mjs'; // from the front, small in the valley, from above
export { kerb } from './home_sofa.mjs'; // the old sofa on the pavement
// your front door
export { frontDoor, LEAF } from './home_door.mjs'; // from outside
export { doorAbove, doorWall, smallDoor, doorStyle, YOURS } from './home_door_views.mjs'; // from above; one of a hundred doors
export { bell, rings, lightRing, peephole } from './home_rings.mjs';
// inside
export { hall, umbrellaStand, jacketOnHook, chainLinks, beam } from './home_hall.mjs'; // the door from inside, chain, handle, peephole
export { bath, drape } from './home_bath.mjs';
export { tubAbove } from './home_tub.mjs';
export { corridor, childSign, rabbit, stairway } from './home_upstairs.mjs';
export { lounge, sofa, floorLamp, SOFA } from './home_sofa.mjs';
// who lives there
export { cat, dog, DOG_STRIDE } from './home_pets.mjs';
// shadows that lie on the floor of these rooms, reflections, light
export { floorShadow, mirrorImage } from './home_stage.mjs';
export { GLOW, LIGHT, SKY, lightOf, material } from './home_light.mjs';
