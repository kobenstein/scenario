// Film 96 · STUB for c05 (B2 replaces it). Starts on the seam picture seamD01 (lib/f87_seams.mjs).
import { stubChunk } from '../lib/f87_stub.mjs';
import { seamD01 } from '../lib/f87_seams.mjs';
export default async () => stubChunk('c05', { pre: .35, first: seamD01 });
