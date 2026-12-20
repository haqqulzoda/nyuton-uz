#!/bin/bash
# Biofizika bo'limini yig'ish: tools/bio/src/*.js -> bio/bio.js
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../bio/bio.js"
mkdir -p "$(dirname "$OUT")"
cd "$HERE/src"
{ echo "/* nyuton.uz — Biofizika bo'limi (avtomatik yig'ilgan) */"; for f in $(ls *.js | sort); do echo "/* ==== $f ==== */"; cat "$f"; echo; done; } > "$OUT"
node --check "$OUT" && echo "built $(wc -c < "$OUT") bytes"
