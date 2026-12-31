const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function goPage(id)'),end=html.indexOf('window.addEventListener(\'popstate\'',start);
function fixture(){
 const pages=['home','stock','users','move'].map(id=>({id,on:id==='home',classList:{toggle(k,v){this.p.on=v;}}}));
 for(const p of pages)p.classList.p=p;
 const writes=[],alerts=[],pushes=[],back={style:{}},perms=new Set(['stock.view']);
 const active=()=>pages.find(p=>p.on);
 const c={PAGE_KEY:'resume',localStorage:{setItem:(k,v)=>writes.push(v)},hiCan:k=>perms.has(k),alert:m=>alerts.push(m),loadUsers(){},loadHiCalendar(){},renderOverview(){},renderLocations(){},renderStock(){},document:{querySelector:q=>q==='.page.on'?active():null,querySelectorAll:()=>pages,getElementById:id=>pages.find(p=>p.id===id),createElement:()=>back},history:{pushState:(s,t,u)=>pushes.push(u)}};
 vm.createContext(c);vm.runInContext(html.slice(start,end),c);
 return {c,pages,writes,alerts,pushes,back,perms,active};
}
test('denied module does not replace last authorized resume page or show Back on Home',()=>{
 const f=fixture();f.c.goPage('home');f.c.goPage('users');
 assert.equal(f.active().id,'home');assert.equal(f.writes.at(-1),'home');assert.equal(f.back.style.display,'none');assert.equal(f.alerts.length,1);assert.equal(f.pushes.length,0);
});
test('allowed navigation persists; denied stock movement leaves active view and resume intact',()=>{
 const f=fixture();f.c.goPage('stock');f.c.goPage('move');
 assert.equal(f.active().id,'stock');assert.equal(f.writes.at(-1),'stock');assert.equal(f.back.style.display,'inline-block');assert.equal(f.pushes.length,1);
});
test('valid navigation returns to Home; nonexistent route cannot clear display',()=>{
 const f=fixture();f.c.goPage('stock');f.c.goPage('no-such-page');assert.equal(f.active()?.id,'stock');assert.equal(f.writes.at(-1),'stock');
 f.c.goPage('home');assert.equal(f.active().id,'home');assert.equal(f.back.style.display,'none');
});
