#!/bin/bash
# Biofizika bo'limini yig'ish: tools/mol/src/*.js -> mol/mol.js
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../mol/mol.js"
mkdir -p "$(dirname "$OUT")"
cd "$HERE/src"
{ echo "/* nyuton.uz — Molekulyar fizika bo‘limi (avtomatik yig'ilgan) */"; for f in $(ls *.js | sort); do echo "/* ==== $f ==== */"; cat "$f"; echo; done; } > "$OUT"
node --check "$OUT" && echo "built $(wc -c < "$OUT") bytes"
