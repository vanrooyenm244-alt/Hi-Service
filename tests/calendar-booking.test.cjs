const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function fixture(){
 const nodes={}, fields={},calls=[],refreshes=[],buttons=[];let reject=false;
 function node(){const classes=new Set();return {style:{},dataset:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c)},append(){},before(){},setAttribute(){},addEventListener(){},replaceChildren(){},scrollIntoView(){},querySelector(){return null;}}}
 const $=id=>nodes[id]||(nodes[id]=node());
 for(const k of ['customer','site','jobNo','jobType','date','endDate','startTime','endTime','notes','repeat','allDay'])fields[k]={value:'',checked:false};
 const form=node(),save=node(),msg=node(),cancel=node(),chosen={value:'andre-fixture',dataset:{name:'Andre Fixture'}};
 let selected=[];
 form.elements=fields;form.reset=()=>{Object.values(fields).forEach(f=>{f.value='';f.checked=false;});selected=[];};form.querySelector=q=>q==='[type=submit]'?save:q==='[role=status]'?msg:cancel;form.querySelectorAll=()=>selected;
 const page=$('calendar');page.querySelector=q=>q==='.head'?$('head'):q==='.card'?$('card'):q==='#hiCalGrid'?$('hiCalGrid'):null;
 const document={getElementById:$,createElement:t=>{if(t==='form')return form;const el=node();if(t==='button')buttons.push(el);return el;},head:node(),addEventListener(){}};
 const S={role:'Admin',username:'fixture'};
 const c={document,$,S,hiCan:()=>true,Intl,Date,Math,setInterval(){},addEventListener(){},apiGet:async()=>({}),api:async p=>{calls.push(p);if(p.action==='hiCalendarTechnicians')return {technicians:[]};if(reject)throw Error('offline fixture');return {id:p.event.id,event:{googleEventId:'fixture'}};},hiCalendarShowBookingDay:async date=>refreshes.push(date),FormData:class{forEach(fn){Object.entries(fields).forEach(([k,v])=>{if(k!=='allDay'||v.checked)fn(v.value,k);});}}};
 c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('schedule-jobs.js','utf8'),c);
 vm.runInContext(fs.readFileSync('app-calendar-tools.js','utf8'),c);
 return {c,form,save,msg,fields,$,calls,refreshes,buttons,select:()=>selected=[chosen],reject:v=>reject=v};
}
test('both scheduling entry points use the selected date and open the same form',async()=>{
 const f=fixture();f.$('hiCalJump').value='2026-12-30';await f.$('hiScheduleNew').onclick();assert.equal(f.fields.date.value,'2026-12-30');assert.equal(f.form.classList.contains('hidden'),false);
 f.$('hiCalJump').value='2027-01-05';await f.buttons.find(b=>b.textContent==='+ Book selected day').onclick();assert.equal(f.fields.date.value,'2027-01-05');
 f.c.S.role='Worker';assert.equal(await f.c.HiServiceCalendarBridge.newOnDay('2027-01-06'),false);assert.match(f.$('hiCalMsg').textContent,/scheduling permission/);
});
test('booking sends selected technician and date to the existing calendar backend; failed save retains fields and retry ID',async()=>{
 const f=fixture();await f.c.HiServiceCalendarBridge.newOnDay('2026-12-30');f.fields.customer.value='Fixture';f.fields.site.value='Fixture address';f.select();f.reject(true);await f.form.onsubmit({preventDefault(){}});assert.match(f.msg.textContent,/offline fixture/);assert.equal(f.fields.customer.value,'Fixture');assert.equal(f.form.classList.contains('hidden'),false);
 f.reject(false);await f.form.onsubmit({preventDefault(){}});const writes=f.calls.filter(p=>p.action==='hiScheduleJob');assert.equal(writes.length,2);assert.equal(writes[0].event.id,writes[1].event.id);assert.equal(writes[1].event.date,'2026-12-30');assert.equal(writes[1].event.assignedUsernames[0],'andre-fixture');assert.deepEqual(f.refreshes,['2026-12-30']);assert.match(f.$('hiCalMsg').textContent,/Job scheduled in Google Calendar/);assert.equal(f.form.classList.contains('hidden'),true);
});
