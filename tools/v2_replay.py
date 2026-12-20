"""CI for an immutable, controller-validated package. Never check out a fork."""
import hashlib, io, json, os, re, subprocess, tempfile, urllib.request, zipfile
from pathlib import Path

IMAGE = 'docker.io/library/python@sha256:139b4d7d7a59d354cc889099e972f4b3e1652b71ee03209024e74c76660d8ac7'
ROOT = Path(__file__).resolve().parents[1]
M = 1048576

def require(ok):
    if not ok:
        raise ValueError("Inconsistent package or output")

def digest(data):
    return hashlib.sha256(data).hexdigest()

def extract(data, p):
    require(len(data) <= 2*M and digest(data) == p['archive'])
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        require(sorted(z.namelist()) == ['SHA256SUMS','construction.json','program.json','src/solve.py'])
        require(all(v.compress_type == zipfile.ZIP_STORED and not v.flag_bits
                    and v.file_size == v.compress_size <= M and v.external_attr>>16 == 0o100644
                    for v in z.infolist()))
        src = z.read('src/solve.py')
        require(0 < len(src) <= M//2 and digest(src)==p['source'])
        require(digest(z.read('construction.json')) == p['expected'])
    name = p['task']
    require(re.fullmatch(r'[A-Z0-9]{3,4}-[0-9]+',name))
    kit = (ROOT/'docs/v2/kits'/(name+'.zip')).read_bytes()
    require(digest(kit)==p['kit'])
    with zipfile.ZipFile(io.BytesIO(kit)) as z:
        instance = z.read('v2/instance.json') if 'v2/instance.json' in z.namelist() else b''
    return src,instance

def run(p):
    require(re.fullmatch('[0-9a-f]{40}',p['blob']))
    require(re.fullmatch(r'[a-zA-Z0-9-]+/[a-zA-Z0-9_.-]+',p['repo']))
    require(re.fullmatch(r'[0-9a-f]{40}',p['head']))
    require(re.fullmatch(r'v2-submissions/[a-z0-9-]+/[A-Z0-9]{3,4}-[0-9]+/submission[.]zip',p['path']))
    url='https://raw.githubusercontent.com/'+p['repo']+'/'+p['head']+'/'+p['path']
    class FixedHost(urllib.request.HTTPRedirectHandler):
        def redirect_request(self,*args):return None
    client=urllib.request.build_opener(FixedHost)
    with client.open(url,timeout=35) as stream:
        src,instance=extract(stream.read(2*M+1),p)
    subprocess.run(['docker','pull',IMAGE],check=True,timeout=90)
    with tempfile.TemporaryDirectory() as d:
        root=Path(d)
        mounts=[]
        def bind(name,path,data,readonly):
            f=root/name
            f.write_bytes(data)
            f.chmod(0o444 if readonly else 0o666)
            mounts.extend(['--mount', 'type=bind,src='+str(f)+',dst='+path+(',readonly' if readonly else '')])
            return f
        bind('solve.py','/submission/src/solve.py',src,True)
        if instance:
            bind('instance.json','/v2/instance.json',instance,True)
        output=bind('output','/submission/construction.json',b'',False)
        args=['docker','run','--rm','--name','mw-replay','--pull=never','--network=none',
              '--user=65534:65534','--cap-drop=ALL','--security-opt=no-new-privileges',
              '--read-only','--pids-limit=1','--cpus=1','--memory=1g','--memory-swap=1g',
              '--ulimit=cpu=300:300','--ulimit=as=1073741824:1073741824','--ulimit=core=0:0',
              '--ulimit=fsize=1048576:1048576','--ulimit=nofile=32:32','--log-driver=none',
              '--ipc=none','--workdir=/submission',*mounts,IMAGE,'python3','-ISB','src/solve.py']
        try:
            subprocess.run(args,stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,
                           stderr=subprocess.DEVNULL,check=True,timeout=315)
        except subprocess.TimeoutExpired:
            subprocess.run(['docker','kill','mw-replay'],timeout=15,check=False)
            raise
        require(output.is_file() and 0 < output.stat().st_size <= M)
        require(digest(output.read_bytes())==p['expected'])
        print('Byte-for-byte reproduction passed.')

if __name__=='__main__':
    run(json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_bytes())['client_payload'])
