"""Combine trusted verifier results with all previously published scores."""
import json, re, hashlib
from core import sha, tasks, SITE
from standings import rank
def enc(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).encode()
def check(ok):
 if not ok:raise RuntimeError('public result guard')
def emit(site,old,k,f):
 raw=(site/'data.js').read_bytes();a=json.loads(raw.split(b' = ',1)[1].strip()[:-1])
 check(a['version']==tasks[k]['version'])
 feed=dict(version=a['version'],base=sha(raw),changes=[])
 if old:
  check(old['version']==a['version'] and old['base']==feed['base'])
  feed['changes']=old['changes']
 byid={t['id']:t for t in a['tasks']}
 existing={c['id']:c for c in feed['changes']}
 if k not in existing:
  z=json.loads((site/'scenes'/(k+'.json')).read_bytes())
  existing[k]=dict(id=k,prior=byid[k]['revision'],scene=z)
  feed['changes'].append(existing[k])
 for c in feed['changes']:
  t=byid[c['id']];check(t['revision']==c['prior'] and c['scene']['id']==t['id'])
  if 'frames'in c:t['frames']=c['frames']
 c=existing[k]
 found=next((r for r in c['scene']['frames'] if r['key']==f['key']),None)
 if found:check(found==f)
 else:
  c['scene']['frames'].append(f)
  byid[k]['frames'].append({x:y for x,y in f.items() if x not in ('sha','raw','links')})
 rank(a);feed['users']=a['users']
 for c in feed['changes']:
  c['revision']=sha(enc(c['scene']))[:16];c['frames']=byid[c['id']]['frames']
  from rendered_result import update_summary
  update_summary(c,byid[c["id"]])
 return feed
