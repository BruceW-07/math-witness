"""Aggregate already verified records. One best result per author and instance."""
from fractions import Fraction as F
from collections import defaultdict
from rules import score,show
def ranks(entries,key):
 last=None;out=[]
 for pos,e in enumerate(sorted(entries,key=key,reverse=True),1):
  if key(e)!=last:rank=pos
  last=key(e)
  out.append(dict(e,rank=rank))
 return out
def board(tasks):
 users={};history=defaultdict(list)
 for t in tasks:
  d=1 if t['dir']=='max'else -1
  subs=[r for r in t['frames'] if r.get('author')]
  best={}
  for r in subs:
   user=r['author'];x=d*F(r['value'])
   users.setdefault(user,dict(id=user,name=r['who'],points=F(0),breakthroughs=0,sizes=0,verified=0))
   users[user]['verified']+=1
   if user not in best or best[user][0]<x:best[user]=(x,r)
  for user,(v,r)in best.items():
   u=users[user];u['sizes']+=1
   if t['group']=='Challenge':
    x=score(t['dir'],t['l'],t['s'],t['t'],r['value'])
    u['points']+=max(0,x-60);u['breakthroughs']+=int(x>60)
  for r in subs:
   user=r['author']
   r['rank']=1+sum(v[0]>d*F(r['value'])for other,v in best.items() if other!=user)
   r['best']=best[user][1] is r
   history[user].append(dict(task=t['id'],key=r['key'],rank=r['rank'],value=r['value'],best=r['best']))
 result=ranks(users.values(),lambda u:(u['points'],u['breakthroughs']))
 for u in result:
  u['history']=history[u['id']];u['points']=show(u['points'])
 return result
def rank(data):
    data['users']=board(data['tasks'])
    for t in data['tasks']:
        eligible=[]
        for f in t['frames']:
            f.pop('place',None)
            if f.get('author'):
                if f['best']:eligible.append(f)
            elif f['key']=='sol' or f.get('kind')=='verified-program':
                eligible.append(f)
        sign={'min':-1,'max':1}[t['dir']]
        order=ranks(eligible,lambda f:sign*F(f['value']))
        by_key={f['key']:f['rank'] for f in order}
        for f in eligible:f['place']=by_key[f['key']]
