#!/bin/bash
# Yangi versiya belgisi: skript havolalariga ?v= va /version.json
set -e
cd "$(dirname "$0")/.."
V=$(date -u +%Y%m%d%H%M%S)
python3 - "$V" <<'PY'
import re,sys
v=sys.argv[1]; p='index.html'; s=open(p,encoding='utf-8').read()
s=re.sub(r'(<script src="/(?:i18n/ru|i18n/ru_tpl|bio/bio|mol/mol|mech/deep|el/el)\.js)(\?v=\w+)?(")', r'\1?v='+v+r'\3', s)
s=re.sub(r'window\.NYUTON_VER="\w*"', 'window.NYUTON_VER="'+v+'"', s)
open(p,'w',encoding='utf-8').write(s)
open('version.json','w').write('{"v":"'+v+'"}\n')
PY
echo "version $V"
