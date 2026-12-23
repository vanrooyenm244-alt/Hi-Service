const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),source=fs.readFileSync('purchase-orders.js','utf8');
function fixture(){
 const ids={},calls=[],storage=new Map(),handlers={};let isAdmin=true,resolveCreate;
 function node(){const classes=new Set();return {hidden:false,style:{},value:'',textContent:'',children:[],classList:{toggle:(k,on)=>on?classes.add(k):classes.delete(k),contains:k=>classes.has(k)},appendChild(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},addEventListener(){},querySelectorAll(){return []},querySelector(){return null}}}
 const get=id=>ids[id]||(ids[id]=node());get('hiPurchaseOrders');get('poOverlay').hidden=true;
 const document={readyState:'complete',getElementById:get,querySelectorAll(q){return q==='#poLines .po-line'?get('poLines').children:q==='#poLines .po-item'?get('poLines').children.map(x=>x.querySelector('.po-item')):[];},createElement(tag){const n=node();if(tag==='div'){
 const fields=Object.fromEntries(['.po-item','.po-desc','.po-qty','.po-price','.po-account','button'].map(k=>[k,node()]));fields['.po-qty'].value='1';n.querySelector=q=>fields[q];n.querySelectorAll=()=>[fields['.po-desc'],fields['.po-qty'],fields['.po-price']];n.remove=()=>{};}
 if(tag==='section')return get('poOverlay');return n;},body:node(),head:node()};
 const c={document,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},history:{pushState(){},back(){}},addEventListener:(e,f)=>handlers[e]=f,hiPurchaseAllowed:()=>isAdmin,alert(){},setTimeout,clearTimeout,crypto:{randomUUID:()=> '01234567-0123-0123-0123-012345678901'},apiGet:async(a,p)=>{calls.push({action:a,...p});if(a==='hiXeroContacts')return {contacts:[{name:'Test Supplier',contactID:'fixture-contact'}]};if(a==='xeroItems')return {items:[]};return {purchaseOrders:[]};},api:p=>{calls.push(p);if(p.action==='poCreate')return new Promise(r=>resolveCreate=r);if(p.action==='poPdf')return Promise.reject(Error('fixture PDF unavailable'));}};
 c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('po-inventory.js','utf8'),c);vm.runInContext(source,c);
 return {c,get,calls,storage,deny:()=>{isAdmin=false;handlers['app-session-ready']()},complete:()=>resolveCreate({purchaseOrderID:'fixture-id',purchaseOrderNumber:'PO-FIX',status:'DRAFT'})};
}
const tick=()=>new Promise(r=>setImmediate(r));
test('current Hi Service home mounts Purchase Orders, not the removed homeMenu',()=>{
 assert.match(html,/id="hiPurchaseOrders" class="hs-action hidden"/);const f=fixture();assert.equal(typeof f.get('hiPurchaseOrders').onclick,'function');assert.equal(f.get('hiPurchaseOrders').classList.contains('hidden'),false);f.deny();assert.equal(f.get('hiPurchaseOrders').classList.contains('hidden'),true);
});
test('admin can open purchase form, find Xero supplier, create a single Hi Service draft and recover Xero ID',async()=>{
 const f=fixture();f.get('hiPurchaseOrders').onclick();assert.equal(f.get('poOverlay').hidden,false);await tick();f.get('poSupplier').value='Test';f.get('poFindContact').onclick();await tick();f.get('poResults').children.at(-1).onclick();
 const line=f.get('poLines').children[0];line.querySelector('.po-desc').value='Fixture item';line.querySelector('.po-qty').value='2';line.querySelector('.po-price').value='100';line.querySelector('.po-account').value='310';f.get('poRef').value='Fixture';
 f.get('poCreate').onclick();f.get('poCreate').onclick();const writes=f.calls.filter(p=>p.action==='poCreate');assert.equal(writes.length,1);assert.equal(writes[0].purchaseOrder.company,'Hi Service');assert.equal(writes[0].purchaseOrder.contactID,'fixture-contact');assert.equal(writes[0].purchaseOrder.items[0].quantity,2);
 f.complete();await tick();assert.match(f.get('poNumber').textContent,/PO-FIX/);assert.equal(f.get('poCreate').disabled,true);
});
