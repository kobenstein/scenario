// Film 87 · c02 · STUB (runnable placeholder: one shot per row with its "shows literally" text). The builder replaces this file with the
// real chunk: docs/BRIEF-builders.md, docs/shots.md §2 (rows of c02), docs/MOTION.md.
// Seam from c01: the first shot is 'A.01' with pre .35 and starts on c01's end picture endK(ctx, t) (the upright K, bend .75, you under
// the arm). c01 ends in a plain cut onto this identical picture, so the hand-over is invisible; carry the K on from there.
import { stubChunk } from '../lib/f87_stub.mjs';
import { endK } from './c01.mjs';
export default async function c02() { return stubChunk('c02', { pre: .35, first: (ctx, t) => endK(ctx, t) }); }
