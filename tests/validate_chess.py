"""Independent verification of the lesson positions; run python tests/validate_chess.py. No dependencies. Covers exercise FENs without castling or en passant; those rules are in the website engine."""
import json,re,collections, pathlib
P=pathlib.Path(__file__).resolve().parents[1] / 'index.html'
text=P.read_text()
data=json.loads(re.search(r'^const DATA=(.*);$',text,re.M).group(1))
NAMES={'p':'pion','n':'paard','b':'loper','r':'toren','q':'dame','k':'koning'}
VAL={'p':1,'n':3,'b':3,'r':5,'q':9,'k':100}
def sq(s): return (ord(s[0])-97,int(s[1])-1)
def name(p): return chr(p[0]+97)+str(p[1]+1)
def inside(p): return 0<=p[0]<8 and 0<=p[1]<8
def color(p): return 'w' if p.isupper() else 'b'
def enemy(c): return 'b' if c=='w' else 'w'
def parse(f):
 r,c,*rest=f.split(); b={}
 for y,row in enumerate(r.split('/')[::-1]):
  x=0
  for p in row:
   if p.isnumeric():x+=int(p)
   else:b[x,y]=p;x+=1
  assert x==8
 assert len(r.split('/'))==8
 return b,c
def fen(b,c):
 rows=[]
 for y in range(7,-1,-1):
  r='';n=0
  for x in range(8):
   if (x,y) not in b:n+=1
   else:
    if n:r+=str(n);n=0
    r+=b[x,y]
  if n:r+=str(n)
  rows.append(r)
 return '/'.join(rows)+' '+c+' - - 0 1'
def king(b,c): return next((s for s,p in b.items() if p==('K' if c=='w' else 'k')),None)
ORTH=((0,1),(0,-1),(1,0),(-1,0)); DIAG=((1,1),(1,-1),(-1,1),(-1,-1))
KNIGHT=((1,2),(2,1),(-1,2),(-2,1),(1,-2),(2,-1),(-1,-2),(-2,-1))
def attacks(b,s):
 p=b[s].lower(); x,y=s
 if p=='p':
  d=1 if color(b[s])=='w' else -1
  return {a for a in ((x+1,y+d),(x-1,y+d)) if inside(a)}
 if p in 'nk':
  return {a for dx,dy in (KNIGHT if p=='n' else ORTH+DIAG) if inside(a:=(x+dx,y+dy))}
 result=set()
 for dx,dy in (DIAG if p=='b' else ORTH if p=='r' else ORTH+DIAG):
  for i in range(1,8):
   a=x+i*dx,y+i*dy
   if not inside(a):break
   result.add(a)
   if a in b:break
 return result
def attacked(b,s,c):return any(s in attacks(b,a) for a,p in b.items() if color(p)==c)
def check(b,c):return attacked(b,king(b,c),enemy(c))
def after(b,m):
 a,z,p=m; new=b.copy();piece=new.pop(a);new[z]=(p.upper() if piece.isupper() else p) if p else piece;return new
def code(m):return name(m[0])+name(m[1])+m[2]
def legal(b,c):
 moves=[]
 for s,p in b.items():
  if color(p)!=c:continue
  t=p.lower();x,y=s
  if t=='p':
   d=1 if c=='w' else -1
   targets={z for z in attacks(b,s) if z in b and color(b[z])!=c}
   z=x,y+d
   if inside(z) and z not in b:
    targets.add(z)
    z=x,y+2*d
    if y==(1 if c=='w' else 6) and z not in b:targets.add(z)
  else:targets=attacks(b,s)
  for z in targets:
   if z in b and (color(b[z])==c or b[z].lower()=='k'):continue
   for promo in ('q','r','b','n') if t=='p' and z[1] in (0,7) else ('',):
    m=s,z,promo
    if not check(after(b,m),c):moves.append(m)
 return sorted(moves,key=code)
def mate(b,c):return check(b,c) and not legal(b,c)
def hits(b,s,c):return [z for z in attacks(b,s) if z in b and color(b[z])!=c]
def pin_targets(b,z,c):
 result=[]
 for t in hits(b,z,c):
  if b[t].lower() not in 'nbrq':continue
  b2=b.copy();del b2[t]
  if king(b,enemy(c)) in attacks(b2,z):result.append(t)
 return result
def fork_targets(b,z,c):return [t for t in hits(b,z,c) if b[t].lower() in 'rq']
def is_valid(b,c):
 return len([p for p in b.values() if p=='K'])==1 and len([p for p in b.values() if p=='k'])==1 and not check(b,enemy(c)) and not any(p.lower()=='p' and sqr[1] in (0,7) for sqr,p in b.items()) and all(sum(color(p)==side for p in b.values())<=16 and sum(p.lower()=='p' and color(p)==side for p in b.values())<=8 for side in ['w','b'])
def solutions(q,strict=False):
 b,c=parse(q['fen']);e=enemy(c)
 if not is_valid(b,c):return []
 candidates=[];best=-1
 target=sq(q['target'][0]) if q['target'] else None
 for m in legal(b,c):
  a,z,p=m;piece=b[a].lower();new=after(b,m);replies=legal(new,e);safe=all(r[1]!=z for r in replies)
  mod=q['mod'];kind=q['kind'];valid=False
  if mod=='vision':
   if z in b and safe:
    value=VAL[b[z].lower()]
    if value>best:best=value;candidates=[]
    valid=value==best
  elif mod=='defense':
   pos=z if a==target else target
   valid=pos in new and color(new[pos])==c and not attacked(new,pos,e)
  elif mod=='fork':
   targets=fork_targets(new,z,c) if piece=='n' else []
   valid=piece=='n' and z not in b and king(new,e) in attacks(new,z) and bool(targets) and safe and bool(replies)
   if valid and strict:
    # Every escape still leaves a legal fork capture of at least one original target.
    valid=all(any(r2[0]==z and r2[1] in targets for r2 in legal(after(new,r),c)) for r in replies)
  elif mod=='pin':
   valid=piece in 'brq' and z not in b and bool(pin_targets(new,z,c)) and safe
  elif mod=='mate' or kind=='elementair mat':valid=mate(new,e)
  elif kind=='promotie':valid=a==target and p=='q' and safe and (bool(replies) or check(new,e))
  if valid:candidates.append(m)
 return candidates
def audit(q):
 b,c=parse(q['fen']); ans=[code(m) for m in solutions(q)]
 old=q['answers']; probs=[]
 if not is_valid(b,c):probs.append('invalid position')
 if not ans:probs.append('no solution')
 if set(old)!=set(ans): probs.append('answers differ')
 if q['mod']=='defense':
  t=sq(q['target'][0])
  if t not in b or not attacked(b,t,enemy(c)) or attacked(b,t,c):probs.append('initial target not attacked/undefended')
 if q['mod']=='fork' and set(ans)!=set(code(m) for m in solutions(q,True)):probs.append('fork not guaranteed')
 return probs,ans
def material(b,c):return sum(VAL[p.lower()]*(1 if color(p)==c else -1) for p in b.values() if p.lower()!='k')
def quality(q,sol=None):
 b,c=parse(q['fen']);e=enemy(c)
 if not is_valid(b,c) or check(b,c):return False
 if q['mod']=='defense':
  t=sq(q['target'][0])
  if t not in b or not attacked(b,t,e) or attacked(b,t,c):return False
 if q['mod'] not in ['mate','endgame'] and any(mate(after(b,m),e) for m in legal(b,c)):return False
 sol=solutions(q) if sol is None else sol
 if not sol:return False
 if q['mod']=='fork' and set(sol)!=set(solutions(q,True)):return False
 if q['mod']=='mate' or q['kind']=='elementair mat': return True
 before=material(b,c)
 for m in sol:
  bb=after(b,m)
  for r in legal(bb,e):
   b2=after(bb,r)
   if mate(b2,c):return False
   if q['mod']=='vision':
    v=material(b2,c)-before
    if r[1] in bb:
     v=max([v,*[material(after(b2,t),c)-before for t in legal(b2,c) if t[1]==r[1]]])
    if v<=0:return False
 return True

if __name__=='__main__':
    errors=[]
    for q in data["all"]:
        probs,ans=audit(q)
        if not quality(q):probs.append("didactic quality check")
        if set(q.get("explanations",{}))!=set(q["answers"]):probs.append("missing per-move explanation")
        if probs:errors.append((q["id"],probs))
    assert not errors,errors
    print(f"PASS: {len(data['all'])} exercises, {sum(len(q['answers']) for q in data['all'])} accepted solutions")
