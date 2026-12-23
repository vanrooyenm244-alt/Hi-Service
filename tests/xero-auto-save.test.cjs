const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('hi-smart-quotes.js','utf8');
function harness(opts={}){
 const fields={},get=k=>fields[k]??={textContent:'',disabled:false,dataset:{}},calls=[],issueHost={textContent:''};
 const c={EST:{id:'HIQ-test-12345678',customer:'Test customer',phone:'',work:'Custom',expiry:'2027-01-06',lines:[{name:'Test item',qty:1,sale:100,basis:'excl'}]},who:'test',savedFingerprint:'',onlineBusy:false,hiXeroSelectedContact_:null,ready:false,issueHost,Blob,
  dollar:get,capture(){},saveLocal(){},missing:x=>x.basis==='unknown',verified:()=>!opts.unverified,complete:()=>!opts.unverified,fmt:String,totals:()=>({sub:100,vat:15,total:115}),confirm:()=>!opts.cancel,
  isSaved:()=>JSON.stringify(c.EST)===c.savedFingerprint,data:()=>({customer:c.EST.customer}),HiQuotePdf:{make:()=>new Uint8Array()},QuoteAcceptance:{url:()=>true,render:()=>{issueHost.textContent='Issued';}},
  api:async body=>{calls.push(body.action);if(body.action==='hiQuoteDraftSave'){if(opts.failSave)throw Error('Sheet is full');if(opts.wrongAck)return {ok:true,id:'wrong'};if(opts.editDuringSave)c.EST.lines[0].qty=2;return {ok:true,id:body.draft.id,bookId:'mock'};}if(body.action==='hiXeroCreateContact')return {contactID:'mock-contact'};if(opts.failIssue)throw Error('Response lost');return {quoteID:'mock',quoteNumber:'MOCK',status:'SENT',url:'mock'};}
 };
 vm.createContext(c);vm.runInContext(code.slice(code.indexOf('let centralBusy=false;'),code.indexOf('async function open(){')),c);
 return {c,calls,issueHost,get,share:()=>vm.runInContext('share()',c)};
}
test('one action saves first, then resolves contact and issues exact draft',async()=>{let h=harness();await h.share();assert.deepEqual(h.calls,['hiQuoteDraftSave','hiXeroCreateContact','quoteCustomerIssue']);assert.equal(h.issueHost.textContent,'Issued');assert.equal(h.get('estXeroSend').disabled,false);});
test('failed or mismatched save blocks any Xero mutation, keeps draft and permits retry',async()=>{for(let opt of [{failSave:true},{wrongAck:true}]){let h=harness(opt);await h.share();assert.deepEqual(h.calls,['hiQuoteDraftSave']);assert.match(h.issueHost.textContent,/Automatic save failed/);assert.equal(h.c.EST.lines.length,1);assert.equal(h.get('estXeroSend').disabled,false);}});
test('editing while saving blocks Xero issue of stale revision',async()=>{let h=harness({editDuringSave:true});await h.share();assert.deepEqual(h.calls,['hiQuoteDraftSave']);assert.match(h.issueHost.textContent,/changed while saving/);});
test('review still required, plus unresolved VAT visible before any write',async()=>{let h=harness({unverified:true});h.c.EST.lines[0].basis='unknown';await h.share();assert.equal(h.calls.length,0);assert.match(h.issueHost.textContent,/price \/ VAT/);assert.match(h.issueHost.textContent,/practitioner review/);});
test('already saved version skips save; duplicate simultaneous clicks serialize; failed issue can retry exact saved quote',async()=>{let h=harness({failIssue:true});h.c.savedFingerprint=JSON.stringify(h.c.EST);await Promise.all([h.share(),h.share()]);assert.deepEqual(h.calls,['hiXeroCreateContact','quoteCustomerIssue']);assert.match(h.issueHost.textContent,/retry this exact quote/);});
test('cancelling confirmation does not write centrally or to Xero',async()=>{let h=harness({cancel:true});await h.share();assert.equal(h.calls.length,0);});
