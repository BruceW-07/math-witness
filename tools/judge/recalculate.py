"""Rebuild only the community standings from an existing verified snapshot."""
import json
import re
import sys
from pathlib import Path
from copy import deepcopy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from board import check, enc
from core import SITE, sha
from standings import board


def recalculate(site):
    pointer = site / 'revision.json'
    previous = json.loads(pointer.read_bytes())['revision']
    check(re.fullmatch('[a-f0-9]{64}', previous))
    payload = (site / 'updates' / (previous + '.json')).read_bytes()
    check(sha(payload) == previous)
    feed = json.loads(payload)
    raw = (site / 'data.js').read_bytes()
    check(sha(raw) == feed['base'])
    atlas = json.loads(raw.split(b' = ', 1)[1].strip()[:-1])
    check(atlas['version'] == feed['version'])
    tasks = {t['id']: t for t in atlas['tasks']}
    seen = set()
    for change in feed['changes']:
        key = change['id']
        task = tasks[key]
        scene = change['scene']
        check(key not in seen and scene['id'] == key and task['revision'] == change['prior'])
        seen.add(key)
        check(sha(enc(scene))[:16] == change['revision'])
        for frame, summary in zip(scene['frames'], change['frames'], strict=True):
            check(all(frame.get(k) == summary.get(k) for k in ('key', 'author', 'value', 'points')))
            check(sha(frame['raw'].encode()) == frame['sha'])
        task['frames'] = deepcopy(change['frames'])
    users = board(atlas['tasks'])
    def records(rows):
        return sorted((u['id'], h['task'], h['key'], h['value'], h['rank'], h['best'])
                      for u in rows for h in u['history'])
    check(records(users) == records(feed['users']))
    feed['users'] = users
    data = enc(feed)
    revision = sha(data)
    if revision != previous:
        (site / 'updates' / (revision + '.json')).write_bytes(data)
        check(json.loads(pointer.read_bytes())['revision'] == previous)
        pointer.write_bytes(enc(dict(revision=revision)))
    return revision


if __name__ == '__main__':
    print(recalculate(SITE))
