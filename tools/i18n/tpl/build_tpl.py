import json,re
raw=json.load(open('/home/claude/ru/tpl/tpl_raw.json'))
lit=json.load(open('/home/claude/ru/tpl/ru_tpl_lit.json'))
out=[]
for i,parts in enumerate(raw):
    rl=lit[str(i)]
    en_lits=[x for t,x in parts if t=='L']
    assert len(en_lits)==len(rl),(i,en_lits,rl)
    rx='^'; rep=[]; li=0; gi=0
    for t,x in parts:
        if t=='L':
            rx+=re.escape(x); rep.append(rl[li]); li+=1
        else:
            gi+=1; rx+='(.*?)'; rep.append(gi)  # group number
    rx+='$'
    out.append([rx.replace('\\ ',' '),rep])
js='window.RU_TPL = '+json.dumps(out,ensure_ascii=False)+';\n'
open('/home/claude/ru/tpl/ru_tpl.js','w').write(js)
print(len(out))
