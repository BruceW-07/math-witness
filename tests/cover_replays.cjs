// Check that the showcase and the scored search menu can share the lazy loader
// without replacing the 40-piece challenge with the 106-piece control.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict'), crypto = require('node:crypto');
const read = name => fs.readFileSync(path.join(__dirname, '../docs', name), 'utf8');
const ctx = vm.createContext({});
const run = code => vm.runInContext(code, ctx);
run(read('traces.js'));
run(read('data.js'));
run(read('curation.js'));
assert.equal(run("selection['PK24-106']"), 'Control');
assert.equal(run("selection['YA09-40']"), 'Challenge');
(async () => {
  for (const preview of run('searchReplays.previews')) {
    const {id,rev,steps,frames} = preview;
    const script = read('replays/'+id+'.js');
    assert.equal(crypto.createHash('sha256').update(script).digest('hex').slice(0,16),rev,id);
    run(script);
    const trace = await run('searchReplays.load('+JSON.stringify(id)+')');
    assert.equal(trace.id,id);
    assert.equal(trace.frames.length,steps+1,id);
    assert.deepEqual(frames[0],trace.frames[0],id);
    assert.deepEqual(frames[1],trace.frames.at(-1),id);
    if (id==='PK24-106'||id==='YA09-40') {
      for (const frame of trace.frames) assert.equal(frame.p.length,Number(id.split('-')[1]),id);
    }
  }
})().catch(error=>{console.error(error);process.exitCode=1});
