#!/usr/bin/env bash
# solid.c -> solid.wasm (committed, so nobody needs clang just to render). Needs clang with the wasm32 target and wasm-ld.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
clang --target=wasm32 -msimd128 -mbulk-memory -O3 -ffast-math -fno-math-errno -nostdlib -Wall -Wno-unused-function \
  -Wl,--no-entry -Wl,-z,stack-size=1048576 -Wl,--stack-first -Wl,--initial-memory=134217728 -o solid.wasm solid.c
ls -la solid.wasm
