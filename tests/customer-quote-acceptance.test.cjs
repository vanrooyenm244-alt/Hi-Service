const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('Hi Service PDF includes both service marketing and quote acceptance URL, only for valid secure link',()=>{
 let c={atob,TextEncoder};vm.createContext(c);vm.runInContext(read('hi-quote-pdf.js'),c);
 let valid='https://script.google.com/macros/s/ABC/exec?action=quoteReview&company=hi&token='+'b'.repeat(64);
 let d={customer:'Test only',date:'2026-12-23',work:'Example',lines:[{name:'Test item',qty:1}],sub:100,vat:15,total:115,complete:true,quoteNumber:'HI-TEST',acceptUrl:valid,expiry:'2027-01-06'};
 let pdf=Buffer.from(c.HiQuotePdf.make(d)).toString();
 assert.ok(pdf.includes(valid));assert.ok(pdf.includes('action=customerRequest&kind=installation&company=Hi%20Service&token='));assert.ok(pdf.includes('services.html'));assert.match(pdf,/\/Subtype \/Link/);assert.ok(!Buffer.from(c.HiQuotePdf.make({...d,acceptUrl:'https://bad.example/'})).toString().includes('bad.example'));
});
test('Hi scripts parse, new client cache and POST account/read routes included, no issue without review and saved draft',()=>{
 let html=read('index.html');for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
 for(let x of ['hi-smart-quotes.js','hi-quote-pdf.js','quote-acceptance-client.js','sw.js'])new vm.Script(read(x));
 assert.match(html,/api\(\{action:'userAccess'/);assert.match(html,/api\(\{action:'hiRead'/);
 assert.match(read('hi-smart-quotes.js'),/if\(problems.length\|\|!complete\(\)\)/);assert.match(read('hi-smart-quotes.js'),/await saveCentralSnapshot\(identity,snapshot\)/);assert.match(read('hi-smart-quotes.js'),/quoteCustomerIssue/);assert.match(read('sw.js'),/quote-acceptance-client.js\?release=hi-service-v76-quote-acceptance/);
});
