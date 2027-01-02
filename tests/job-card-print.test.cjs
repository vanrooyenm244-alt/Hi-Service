const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('hi-jobcards.js','utf8');
const actual=source.slice(source.indexOf('function saveJobCardWithPdf_('),source.indexOf('function formatDuration('));
const ctx=vm.createContext({Promise,Error});vm.runInContext(source.slice(source.indexOf('function minutes('),source.indexOf('function formatDuration(')),ctx);
function harness(status='SUBMITTED'){
 let calls=[],release,fail;
 const job={status,customer:'QA TEST'},photos={before:[{name:'QA photo'}],after:[]};
 const popup={closed:false,close(){calls.push('close');this.closed=true;}};
 const result=new Promise((r,j)=>{release=r;fail=j;});
 const options={open(){calls.push('open');return popup;},save(j){calls.push('save');assert.equal(j,job);return result;},print(j,p,w){calls.push('print');assert.equal(j,job);assert.equal(p,photos);assert.equal(w,popup);}};
 return {job,photos,popup,calls,release,fail,options,run:()=>ctx.saveJobCardWithPdf_(job,photos,options)};
}
test('opens synchronously under click activation, then prints only acknowledged snapshot',async()=>{const h=harness(),p=h.run();assert.deepEqual(h.calls,['open']);await Promise.resolve();assert.deepEqual(h.calls,['open','save']);h.release({ok:true});assert.equal(await p,'Job Card submitted.');assert.deepEqual(h.calls,['open','save','print']);});
test('blocked popup does not prevent or disguise successful submission',async()=>{const h=harness();h.options.open=()=>null;const p=h.run();h.release({ok:true});assert.match(await p,/Job Card submitted.*PDF not opened/);assert.deepEqual(h.calls,['save']);});
test('popup exception leaves successful submission truthful',async()=>{const h=harness();h.options.open=()=>{throw Error('blocked')};const p=h.run();h.release({ok:true});assert.match(await p,/Job Card submitted/);});
test('print exception after committed save is not reported as failed save',async()=>{const h=harness();h.options.print=()=>{throw Error('print failed')};const p=h.run();h.release({ok:true});assert.match(await p,/Job Card submitted.*PDF could not/);assert.equal(h.popup.closed,true);});
test('server refusal closes reserved popup, does not print',async()=>{const h=harness(),p=h.run();h.release({ok:false,error:'denied'});await assert.rejects(p,/denied/);assert.deepEqual(h.calls,['open','save','close']);});
test('lost acknowledgement closes reserved popup, does not print',async()=>{const h=harness(),p=h.run();h.fail(Error('timed out'));await assert.rejects(p,/timed out/);assert.deepEqual(h.calls,['open','save','close']);});
test('draft never opens print and never pretends submitted',async()=>{const h=harness('DRAFT'),p=h.run();h.release({ok:true});assert.equal(await p,'Draft saved.');assert.deepEqual(h.calls,['save']);});
test('closed popup still confirms persisted data',async()=>{const h=harness(),p=h.run();h.popup.closed=true;h.release({ok:true});assert.match(await p,/Job Card submitted.*PDF not opened/);});
test('editor blocks writes until existing record lookup and passes collected snapshot',()=>{assert.match(source,/save\.disabled=submit\.disabled=true;\s*apiGet\('jobCards'/);assert.match(source,/var job=collect\(status\),photoSnapshot=snapshotPhotos\(\)/);assert.match(source,/jobCard:snapshot/);assert.match(source,/photoSnapshot\[k\]/);assert.match(source,/addEventListener\('load',printOnce,\{once:true\}\);w\.document\.close\(\)/);});

test('duration rejects negative, fractional, nonnumeric and excessive breaks instead of fabricating totals',()=>{for(const v of [-1,1.5,'oops',61,Infinity])assert.equal(ctx.duration('10:00','11:00',v),null);assert.equal(ctx.duration('10:00','11:00',15),45);assert.equal(ctx.duration('23:00','01:00',15),105);assert.equal(ctx.duration('10:00','11:00',''),60);});
