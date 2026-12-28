#!/usr/bin/env bash
# Saves the files of one part to GitHub, and nothing else:  bash tools/sichern.sh s2a "2.01 bis 2.10 stehen"
# Part hook also saves the shared things it builds. Two agents may call it at the same moment, the lock keeps them apart.
set -euo pipefail
part=$1; note=$2
cd "$(dirname "$0")/.."
exec 9>/tmp/f110/git.lock; flock 9
files=(scenes/"$part".mjs lib/"$part"_*.mjs docs/geraeusche/"$part".md docs/bau-notizen/"$part".md docs/kritik/"$part"-*.md)
case $part in
  hook) files+=(lib/{scan,files,star,clinic,parking,path,coal}.mjs sheets/*.mjs docs/dinge.jpg) ;;
  s1a) files+=(lib/{whale,stone}.mjs) ;;
  s2c) files+=(lib/{kyra,balloon}.mjs) ;;
  s3) files+=(lib/phone.mjs) ;;
  ton) files=(audio/sfx/*.{py,json,md} audio/mix.py audio/README.md docs/bau-notizen/ton.md) ;;
esac
for file in "${files[@]}"; do [ -f "$file" ] && git add -- "$file"; done
git diff --cached --quiet && { echo 'nichts Neues'; exit 0; }
git commit -qm "#110 $part: $note" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01J4Qb9ZCJz2YGH6fq1GiScK"
branch=$(git branch --show-current)
for wait in 2 4 8 16; do git push -q origin "$branch" && { echo "gesichert: $(git log --oneline -1)"; exit 0; }; sleep $wait; done
echo 'eingecheckt, aber nicht hochgeladen'; exit 1
