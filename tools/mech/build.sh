#!/bin/bash
# Mexanika ma'ruzalarini chuqurlashtirish: tools/mech/src/*.js -> mech/deep.js
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../mech/deep.js"
cd "$HERE/src"
{ echo "/* nyuton.uz — Mexanika: ta'rif/qonun bloklari va formulalar zanjiri (avtomatik yig'ilgan) */"; for f in $(ls *.js | sort); do echo "/* ==== $f ==== */"; cat "$f"; echo; done; } > "$OUT"
node --check "$OUT" && echo "built $(wc -c < "$OUT") bytes"
