// Film 96 · STUB for c08 (B3 replaces it). Starts on the seam picture seamF09 (lib/f87_seams.mjs).
import { stubChunk } from '../lib/f87_stub.mjs';
import { seamF09 } from '../lib/f87_seams.mjs';
export default async () => stubChunk('c08', { pre: .35, first: seamF09 });
