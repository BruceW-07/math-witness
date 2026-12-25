"""Read-only jobs. The verifier never executes a contributor's program."""
import hashlib
import http.client
import time
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.request
from fractions import Fraction

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
from core import tasks, sha, prepare, Invalid
from rules import score, show
from v2_replay import run


def output(key, value):
    with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
        print(key + '=' + json.dumps(value, separators=(',', ':')), file=f)


class FixedHost(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class Unavailable(Exception):
    """The judge could not obtain a trusted input."""


def download(row):
    # No credentials or redirects. The same immutable blob must match on either host.
    raw = 'https://raw.githubusercontent.com/{repo}/{head}/{path}'.format(**row)
    blob = 'https://api.github.com/repos/ZJUVAI/math-witness/git/blobs/'+row['blob']
    client = urllib.request.build_opener(FixedHost)
    deadline = time.monotonic() + 42
    for attempt, (delay,url) in enumerate(((0,raw), (2,blob), (4,raw))):
        if time.monotonic() + delay >= deadline:
            break
        if delay:
            time.sleep(delay)
        req = urllib.request.Request(url, headers={'Accept':'application/vnd.github.raw+json'})
        try:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            with client.open(req, timeout=min(12, remaining)) as response:
                buf = bytearray()
                while len(buf) <= 2097152:
                    chunk = response.read1(2097153 - len(buf))
                    if time.monotonic() >= deadline:
                        raise Unavailable('Package fetch deadline reached.')
                    if not chunk:
                        break
                    buf.extend(chunk)
                data = bytes(buf)
        except (OSError, http.client.HTTPException) as exc:
            print('Package fetch unavailable', attempt+1, getattr(exc, 'code', type(exc).__name__))
            continue
        if len(data) > 2097152:
            raise Invalid('Package size exceeded.')
        if hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest() == row['blob']:
            return data
    raise Unavailable('Cannot retrieve the expected Git blob.')


def verify(row, data):
    key = row['task']
    _, raw, _ = prepare(key, data)
    proc = subprocess.run([sys.executable, '-ISB', str(HERE/'verify.py'), key],
                          cwd=HERE, input=raw, capture_output=True, timeout=105,
                          env={'PATH':'/usr/bin:/bin', 'LC_ALL':'C'})
    if proc.returncode or len(proc.stdout)>4096:
        raise Invalid('Verifier could not certify the result.')
    x = str(Fraction(proc.stdout.strip().decode()))
    return dict(objective=x, digest=sha(raw), archive=sha(data), points=points(key,x))


def points(key, x):
    t = tasks[key]
    return show(score(t['dir'], t['l'], t['s'], t['t'], x))


def replay(row):
    data = download(row)
    src, raw, _ = prepare(row['task'], data)
    run(dict(row, archive=sha(data), expected=sha(raw), source=sha(src),
             kit=tasks[row['task']]['sha']), data=data)


# The isolated container cannot write runner logs. Only an explicit controller
# rejection is a submission failure. Missing logs never authorize a score.
REJECTED = 'MW_REPLAY_REJECTED_V1'


def rejected(job, token):
    if job['conclusion'] != 'failure':
        return False
    url = 'https://api.github.com/repos/ZJUVAI/math-witness/actions/jobs/%d/logs' % job['id']
    request = urllib.request.Request(url)
    # Actions redirects to a signed URL. Never forward the token.
    request.add_unredirected_header('Authorization', 'Bearer '+token)
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            return any(line.rstrip().endswith(b' '+REJECTED.encode())
                       for line in response.read(2**20).splitlines())
    except (OSError, http.client.HTTPException):
        return False


def evaluate(row, job, token):
    if job['conclusion'] != 'success':
        return {'error':'replay'} if rejected(job, token) else None
    try:
        return verify(row, download(row))
    except (Invalid, ArithmeticError, ValueError, TypeError, subprocess.TimeoutExpired):
        return {'error':'verify'}
    except (Unavailable, OSError):
        return None


def replay_outcomes(batch, endpoint, headers):
    # Keep completed jobs across partial API outages. An unknown outcome can
    # only defer the row, never authorize execution or publication.
    outcomes = {}
    client = urllib.request.build_opener(FixedHost)
    for delay in (0,2,4):
        if delay:
            time.sleep(delay)
        seen = 0
        try:
            for page in range(1,4):
                req = urllib.request.Request(endpoint + '&page='+str(page), headers=headers)
                with client.open(req, timeout=12) as response:
                    part = json.load(response)
                outcomes.update((j['name'],j) for j in part['jobs'] if j['conclusion'])
                seen += len(part['jobs'])
                if seen >= part['total_count']:
                    break
        except (OSError, http.client.HTTPException, ValueError):
            continue
        if all('Replay '+row['key'] in outcomes for row in batch):
            break
    return outcomes


if __name__ == '__main__':
    if sys.argv[1] == 'replay':
        try:
            replay(json.loads(os.environ['TICKET']))
        except (Invalid, ValueError):
            print(REJECTED, flush=True)
            raise
    elif sys.argv[1] == 'verify':
        token = os.environ.pop('GH_TOKEN')
        batch = json.loads(os.environ['BATCH'])
        endpoint = ('https://api.github.com/repos/ZJUVAI/math-witness/actions/runs/'
                    + os.environ['GITHUB_RUN_ID'] + '/attempts/'
                    + os.environ['GITHUB_RUN_ATTEMPT'] + '/jobs?per_page=100')
        headers = {'Authorization':'Bearer '+token,'User-Agent':'Math-Witness-V2'}
        outcomes = replay_outcomes(batch, endpoint, headers)
        # A failed entry must not invalidate other authors' independent results.
        from concurrent.futures import ThreadPoolExecutor
        def check(row):
            job = outcomes.get('Replay '+row['key'])
            return evaluate(row, job, token) if job else None
        with ThreadPoolExecutor(max_workers=4) as workers:
            results = {r['key']:v for r,v in zip(batch,workers.map(check,batch))}
        output('results',results)
