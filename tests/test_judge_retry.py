import hashlib
import io
import json
import os
from pathlib import Path
import sys
import unittest
from unittest.mock import call, patch
from urllib.error import HTTPError

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'tools/judge'))
import bench
import hosted as h


class RetryTests(unittest.TestCase):
    row = dict(repo='owner/repo', head='a'*40, path='file.zip',
               blob=hashlib.sha1(b'blob 3\0zip').hexdigest())

    @patch('bench.time.sleep')
    @patch('bench.urllib.request.build_opener')
    def test_503_fallback_and_integrity(self, build, sleep):
        fetch = build.return_value.open
        fetch.side_effect = [HTTPError('',503,'busy',{},None), io.BytesIO(b'zip')]
        self.assertEqual(bench.download(self.row), b'zip')
        self.assertIn('/git/blobs/'+self.row['blob'],fetch.call_args.args[0].full_url)
        sleep.assert_called_once_with(2)
        sleep.reset_mock()
        fetch.side_effect = [TimeoutError(), io.BytesIO(b'bad'), ConnectionResetError()]
        with self.assertRaises(bench.Unavailable):
            bench.download(self.row)
        self.assertEqual(sleep.call_args_list,[call(2),call(4)])
        self.assertEqual(fetch.call_count,5)

    @patch('bench.urllib.request.urlopen')
    def test_only_explicit_rejection_counts(self, logs):
        job = dict(id=1, conclusion='failure')
        logs.side_effect = [io.BytesIO(b'time HTTP 503'), TimeoutError(),
                            io.BytesIO(b'time MW_REPLAY_REJECTED_V1\n')]
        for expected in (None,None,{'error':'replay'}):
            self.assertEqual(bench.evaluate({},job,'fake'),expected)
        self.assertNotIn('Authorization',logs.call_args.args[0].headers)
        self.assertIsNone(bench.evaluate({},dict(conclusion='cancelled'),'fake'))
        with patch.object(bench,'download',side_effect=bench.Unavailable):
            self.assertIsNone(bench.evaluate({},dict(conclusion='success'),'fake'))

    def test_partial_batch_and_stop(self):
        a = dict(key='a',pr=1,uid=1,blob='zip')
        b = dict(key='b',pr=2,uid=2,blob='ok')
        state = dict(waiting={'a':a,'b':b},done={'past':'old'},
                     scored={'past':'old'},receipts={})
        with patch.object(h,'load',return_value=(state,'sha')), patch.object(h,'save'), \
             patch.object(h,'frame',side_effect=[bench.Unavailable(),{'key':'new'}]), \
             patch.object(h,'current',return_value=True), patch.object(h,'commit') as commit, \
             patch.object(h,'receipt',return_value=False) as receipt, patch.object(h,'status') as status, \
             patch.object(h,'refresh_site'),patch.object(h,'close_published'):
            for n in range(3):
                batch=list(state['waiting'].values())
                state['active']=dict(run=h.RUN,batch=batch)
                results={'a':None} if n else {'a':{},'b':{}}
                with patch.dict(os.environ,BATCH=json.dumps(batch),RESULTS=json.dumps(results)):
                    h.publish()
                self.assertEqual(state['scored'],{'past':'old','2-ok':'new'})
                self.assertEqual(state['done']['past'],'old')
                if n<2:
                    self.assertEqual(state['waiting']['a']['infra_failures'],n+1)
                    self.assertNotIn('a',state['done'])
            self.assertEqual(state['waiting'],{})
            self.assertEqual(state['done']['a'],'infrastructure')
            self.assertEqual(receipt.call_args.args[1]['error'],'infrastructure')
            self.assertEqual(status.call_count,2)
            commit.assert_called_once_with([(b,{'key':'new'})])

    @patch('bench.time.monotonic', side_effect=[0,0,0,43])
    @patch('bench.urllib.request.build_opener')
    def test_deadline_stops_slow_stream(self, build, clock):
        build.return_value.open.return_value = io.BytesIO(b'zip')
        with self.assertRaises(bench.Unavailable):
            bench.download(self.row)
        self.assertEqual(build.return_value.open.call_count,1)

    def test_replay_reuses_checked_bytes(self):
        key = next(iter(bench.tasks))
        with patch.object(bench,'download',return_value=b'archive') as fetch, \
             patch.object(bench,'prepare',return_value=(b'src',b'raw',b'')), \
             patch.object(bench,'run') as run:
            bench.replay(dict(self.row,task=key))
            fetch.assert_called_once()
            self.assertEqual(run.call_args.kwargs['data'],b'archive')
            self.assertEqual(run.call_args.args[0]['archive'],bench.sha(b'archive'))

    @patch('bench.time.sleep')
    @patch('bench.urllib.request.build_opener')
    def test_jobs_outage_keeps_confirmed_success_only(self, build, sleep):
        ok = dict(name='Replay a',conclusion='success')
        page = io.BytesIO(json.dumps(dict(jobs=[ok],total_count=2)).encode())
        build.return_value.open.side_effect=[page,TimeoutError(),TimeoutError(),TimeoutError()]
        jobs=bench.replay_outcomes([dict(key='a'),dict(key='b')],'https://example.org/jobs?',{})
        self.assertEqual(jobs,{'Replay a':ok})
        self.assertEqual(sleep.call_args_list,[call(2),call(4)])
