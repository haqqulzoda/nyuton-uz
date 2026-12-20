"""Build i18n/ru.js (English text -> Russian) from the translated groups."""
import json, glob, os, re
D = {}
en = json.load(open('/home/claude/ru/en_strings.json'))
def load(group, files):
    ru = []
    for f in files: ru += json.load(open(f))
    src = en[group]
    assert len(src) == len(ru), (group, len(src), len(ru))
    for a, b in zip(src, ru):
        D[a] = b
load('ui', ['/home/claude/ru/ru_ui.json'])
load('gloss', ['/home/claude/ru/ru_gloss.json'])
load('sims', ['/home/claude/ru/ru_sims.json'])
load('labinfo', sorted(glob.glob('/home/claude/ru/ru_labinfo_*.json')))
load('chertov', ['/home/claude/ru/ru_chertov.json'])
if os.path.exists('/home/claude/ru/ru_amaliy_1.json'):
    load('amaliy', sorted(glob.glob('/home/claude/ru/ru_amaliy_*.json'), key=lambda f: int(re.findall(r'_(\d+)\.json', f)[0])))
for f in sorted(glob.glob('/home/claude/ru/ru_lec_L*.json')):
    g = os.path.basename(f)[3:-5]
    if g in en: load(g, [f])
os.makedirs('/home/claude/nyuton-uz/i18n', exist_ok=True)
with open('/home/claude/nyuton-uz/i18n/ru.js', 'w', encoding='utf8') as o:
    o.write('/* Nyuton: rus tili lug‘ati (inglizcha matn -> ruscha). build_dict.py tomonidan yaratilgan. */\n')
    o.write('window.RU_DICT = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('entries', len(D), 'bytes', os.path.getsize('/home/claude/nyuton-uz/i18n/ru.js'))
