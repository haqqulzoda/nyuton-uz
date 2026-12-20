import re,json,sys
s=open('/home/claude/nyuton-uz/index.html',encoding='utf-8').read()
out=[]
for m in re.finditer(r'\ben:\s*',s):
    i=m.end(); depth=0; j=i; instr=None
    while j<len(s):
        c=s[j]
        if instr:
            if c=='\\': j+=2; continue
            if c==instr: instr=None
        else:
            if c in '"\'`': instr=c
            elif c in '([{': depth+=1
            elif c in ')]}':
                if depth==0: break
                depth-=1
            elif c==',' and depth==0: break
        j+=1
    expr=s[i:j].strip()
    if '+' not in expr or not re.search(r'"',expr): continue
    if expr.startswith('"') and expr.endswith('"') and expr.count('"')==2: continue
    # tokenize top-level +
    toks=[];depth=0;instr=None;cur=''
    for c in expr:
        if instr:
            cur+=c
            if c==instr and not cur.endswith('\\'+c): instr=None
            continue
        if c in '"\'': instr=c; cur+=c; continue
        if c in '([{': depth+=1
        if c in ')]}': depth-=1
        if c=='+' and depth==0: toks.append(cur.strip()); cur=''; continue
        cur+=c
    toks.append(cur.strip())
    parts=[]
    for t in toks:
        if len(t)>=2 and t[0]=='"' and t[-1]=='"' and t.count('"')==2: parts.append(('L',json.loads(t)))
        else: parts.append(('V',t))
    if not any(p[0]=='L' and re.search('[A-Za-z]{3,}',p[1]) for p in parts): continue
    key=json.dumps(parts,ensure_ascii=False)
    if key not in [json.dumps(o,ensure_ascii=False) for o in out]: out.append(parts)
json.dump(out,open('tpl_raw.json','w'),ensure_ascii=False,indent=0)
for k,p in enumerate(out): print(k, ' + '.join(('«'+x+'»') if t=='L' else '{'+x[:30]+'}' for t,x in p))
