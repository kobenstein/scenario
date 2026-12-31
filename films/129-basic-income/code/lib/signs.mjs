// The fixed signs of film 129, one import for all scenes: import { paycheck, hangingLand, floorEye, clipboard, booth, … } from '../lib/signs.mjs'
// How they look in every state: docs/zeichen.jpg (drawn by lib/signs/bogen.mjs). All options stand above each function.
//
//   leitbild      paycheck  thread  clod  hangingLand  clodAt  car           signs/paper.mjs, signs/hanging.mjs
//   golden floor  floorTop  floorEye  floorEdge  pillar  lay                 signs/floor.mjs, signs/base.mjs
//   the bill      clipboard  clipPoint  ballpoint  beadChain                 signs/clipboard.mjs   writingHand  signs/writing.mjs
//   machines      machine  booth  boothPoint  boothFigure  MACHINES  figureOf  signs/booths.mjs
//   the three AIs aiFigure  aiLogo  aiHead  AIS  AI_NAME                 signs/ais.mjs
//   things        envelope  pinNote  pot  potLevel  mug  glassDoor  showerDoor  waterDrop  sofa  train  rail
//   people        WHO.you … WHO.bergmann, crowd(i)                           signs/things.mjs
//   band          checkBelt  capitol                                         signs/belt.mjs
//   helpers       stamp  densityFor  placed  jagged  chances  dusk  TONE     signs/base.mjs
//   ways          dive  comeOut  pan: ready-made transitions                 signs/ways.mjs
export * from './signs/base.mjs';
export * from './signs/paper.mjs';
export * from './signs/hanging.mjs';
export * from './signs/floor.mjs';
export * from './signs/clipboard.mjs';
export * from './signs/writing.mjs';
export * from './signs/ais.mjs';
export * from './signs/booths.mjs';
export * from './signs/things.mjs';
export * from './signs/belt.mjs';
export * from './signs/ways.mjs';
