#!/usr/bin/env bash
# Renders every picture as PNG into the folder given as $1 (about 25 minutes on 8 cores).
# Then run: python3 tools/pictures.py <that folder>
set -euo pipefail
out=$1; mkdir -p "$out"; cd "$(dirname "$0")"; cargo build --release -q; r=./target/release/render
for v in 0 1 2 3 4 5; do $r marble $v 288 300 "$out/marble-$v.png"; done
$r shadow 320 1200 "$out/shadow.png"
$r board strip empty 1100 160 "$out/strip-empty.png"
for s in triangle english european diamond plus circle arrow; do $r board $s empty 1400 110 "$out/$s-empty.png"; done
$r tilt english won 1800 1300 140 "$out/tilt-won.png"
$r tilt english start 1500 1080 110 "$out/tilt-start.png"
for s in triangle english european diamond plus circle arrow; do $r board $s start 800 130 "$out/$s-start.png"; done
