// Film 96 · STUB for c02 (B1 replaces it). Starts on the seam picture seamA01 (lib/f87_seams.mjs).
import { stubChunk } from '../lib/f87_stub.mjs';
import { seamA01 } from '../lib/f87_seams.mjs';
export default async () => stubChunk('c02', { pre: .35, first: seamA01 });
