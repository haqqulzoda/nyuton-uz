#!/bin/bash
# Elektr va magnetizm bo'limini yig'ish: tools/el/src/*.js -> el/el.js
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../el/el.js"
mkdir -p "$(dirname "$OUT")"
cd "$HERE/src"
{ echo "/* nyuton.uz — Elektr va magnetizm bo‘limi (avtomatik yig'ilgan) */"; for f in $(ls *.js | sort); do echo "/* ==== $f ==== */"; cat "$f"; echo; done; } > "$OUT"
node --check "$OUT" && echo "built $(wc -c < "$OUT") bytes"
