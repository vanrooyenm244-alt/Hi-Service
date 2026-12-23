(function(){
'use strict';
const FALLBACK=[
  {
    "id": "S2-2-1",
    "name": "Cupboard Install (Fit - R859,66) (Lab - R1053,38) = R2200",
    "price": 1913.04,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B2; label R2200 conflicts with D39 VAT label"
  },
  {
    "id": "S2-2-3",
    "name": "15mm Copper Pipe P/m",
    "price": 289.99,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D2"
  },
  {
    "id": "S2-2-5",
    "name": "Plum 15mm Cobra (Standard) P/m",
    "price": 92.5,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F2"
  },
  {
    "id": "S2-3-1",
    "name": "LP Single Pigtail Reg Installation (4kg/h)(PEX)(2m)",
    "price": 2505.54,
    "basis": "incl",
    "category": "Gas packages & services",
    "source": "Sheet2!B3"
  },
  {
    "id": "S2-3-3",
    "name": "15mm Main Shutt Off Complete",
    "price": 438.3,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D3"
  },
  {
    "id": "S2-3-5",
    "name": "Plum 15mm Cobra (Lagging) P/m",
    "price": 196.7,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F3"
  },
  {
    "id": "S2-4-1",
    "name": "LP Changeover Pigtail Reg Installation (4kg/h)(PEX)(2m)",
    "price": 2705.54,
    "basis": "incl",
    "category": "Gas packages & services",
    "source": "Sheet2!B4"
  },
  {
    "id": "S2-4-3",
    "name": "15mm Isolation Shutt Off Complete",
    "price": 413.07,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D4"
  },
  {
    "id": "S2-4-5",
    "name": "Plum 15mm Copper Pipe (Standard) P/m",
    "price": 146.79,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F4"
  },
  {
    "id": "S2-5-1",
    "name": "LP Single Pigtail Reg Installation (4kg/h)(Copper)(2m)",
    "price": 2961.57,
    "basis": "incl",
    "category": "Gas packages & services",
    "source": "Sheet2!B5"
  },
  {
    "id": "S2-5-3",
    "name": "22mm Copper Pipe P/m",
    "price": 396.76,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D5"
  },
  {
    "id": "S2-5-5",
    "name": "Plum 15mm Copper Pipe (Lagging) P/m",
    "price": 250.99,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F5"
  },
  {
    "id": "S2-6-1",
    "name": "LP Changeover Pigtail Reg Installation (4kg/h)(Copper)(2m)",
    "price": 3161.57,
    "basis": "incl",
    "category": "Gas packages & services",
    "source": "Sheet2!B6"
  },
  {
    "id": "S2-6-3",
    "name": "22mm Ball Valve Complete",
    "price": 294.46,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D6"
  },
  {
    "id": "S2-6-5",
    "name": "Plum 22mm Cobra (Standard) P/m",
    "price": 134.7,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F6"
  },
  {
    "id": "S2-7-3",
    "name": "22mm Main Shutt Off Valve Complete",
    "price": 679.76,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D7"
  },
  {
    "id": "S2-7-5",
    "name": "Plum 22mm Cobra (Lagging) P/m",
    "price": 218.41,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F7"
  },
  {
    "id": "S2-8-1",
    "name": "LP Paloma Geyser Point Connection (22mm)(1m Pipe + 10kg Reg)",
    "price": 1575.24,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B8"
  },
  {
    "id": "S2-8-5",
    "name": "Plum 22mm Copper Pipe (Standard) P/m",
    "price": 401.04,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F8"
  },
  {
    "id": "S2-9-1",
    "name": "LP Geyser Point Connection (15mm)(1m Pipe + Reg)",
    "price": 1117.99,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B9"
  },
  {
    "id": "S2-9-3",
    "name": "1216 Pex Pipe p/m (Buried)(No Sleeve)",
    "price": 47.93,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D9"
  },
  {
    "id": "S2-9-5",
    "name": "Plum 22mm Copper Pipe (Lagging) P/m",
    "price": 503.74,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F9"
  },
  {
    "id": "S2-10-3",
    "name": "1216 Pex Pipe P/m (Internal)",
    "price": 144.16,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D10"
  },
  {
    "id": "S2-10-5",
    "name": "Plum 15mm Cobra Geyser Connection (Standard-Hot & Cold)",
    "price": 797.81,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F10"
  },
  {
    "id": "S2-11-1",
    "name": "LP Bullnose Regulator",
    "price": 110,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B11"
  },
  {
    "id": "S2-11-3",
    "name": "1216 Pex Pipe P/m (External)(Conduate)",
    "price": 173.39,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D11"
  },
  {
    "id": "S2-11-5",
    "name": "Plum 15mm Copper Geyser Connection (Standard-Hot & Cold)",
    "price": 643.7,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F11"
  },
  {
    "id": "S2-12-1",
    "name": "LP Swiwel Regualtor",
    "price": 110,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B12"
  },
  {
    "id": "S2-12-3",
    "name": "1216 Pex Main Shutt Off Valve (Complete)",
    "price": 245.33,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D12"
  },
  {
    "id": "S2-12-5",
    "name": "Plum 22mm Cobra Geyser Connection (Standard-Hot & Cold)",
    "price": 1196.51,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F12"
  },
  {
    "id": "S2-13-1",
    "name": "LP Astro 4kg/h Inline Reg",
    "price": 220,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B13"
  },
  {
    "id": "S2-13-3",
    "name": "1216 Pex Isolation Shutt Off Valve (Complete)",
    "price": 440.79,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D13"
  },
  {
    "id": "S2-13-5",
    "name": "Plum 22mm Copper Geyser Connection (Standard-Hot & Cold)",
    "price": 995.31,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F13"
  },
  {
    "id": "S2-14-1",
    "name": "LP Astro Single Pigtail 4kg/h Inline Reg",
    "price": 450,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B14"
  },
  {
    "id": "S2-14-3",
    "name": "1620 Pex Pipe p/m (Buried)(No Sleeve)",
    "price": 60.93,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D14"
  },
  {
    "id": "S2-14-5",
    "name": "Plum Geyser Accessories 15mm Combo (Non-Return Valve & Y-Strainer)",
    "price": 675.8,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F14"
  },
  {
    "id": "S2-15-1",
    "name": "LP Astro Changeover 4kg/h Inline Reg",
    "price": 750,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B15"
  },
  {
    "id": "S2-15-3",
    "name": "1620 Pex Pipe P/m (Internal)",
    "price": 201.13,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D15"
  },
  {
    "id": "S2-15-5",
    "name": "Plum Geyser Accessories 22mm Combo (Non-Return Valve & Y-Strainer)",
    "price": 809.21,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F15"
  },
  {
    "id": "S2-16-1",
    "name": "LP 10kg/h Red Barren Regulator",
    "price": 465,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B16"
  },
  {
    "id": "S2-16-3",
    "name": "1620 Pex Pipe P/m (External)(Conduate)",
    "price": 206.16,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D16"
  },
  {
    "id": "S2-17-1",
    "name": "LP 10kg/h Red Barren Changeover Regulator",
    "price": 1060,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B17"
  },
  {
    "id": "S2-17-3",
    "name": "1620 Pex Main Shutt Off Valve (Complete)",
    "price": 248.59,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D17"
  },
  {
    "id": "S2-17-5",
    "name": "Electrical Cable p/m",
    "price": 30,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F17"
  },
  {
    "id": "S2-18-1",
    "name": "LP 12kg/h Cremonini Astro Regulator",
    "price": 525,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B18"
  },
  {
    "id": "S2-18-3",
    "name": "1620 Pex Isolation Shutt Off Valve (Complete)",
    "price": 407.21,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D18"
  },
  {
    "id": "S2-18-5",
    "name": "Plugand Weaterbox 4x2",
    "price": 235.31,
    "basis": "unknown",
    "category": "Plumbing & electrical",
    "source": "Sheet2!F18"
  },
  {
    "id": "S2-19-1",
    "name": "HP 20kg/h GCE 401",
    "price": 1350,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B19"
  },
  {
    "id": "S2-19-3",
    "name": "2025 Pex Pipe p/m (Buried)(No Sleeve)",
    "price": 79,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D19"
  },
  {
    "id": "S2-20-1",
    "name": "Changeover Valve",
    "price": 160,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B20"
  },
  {
    "id": "S2-20-3",
    "name": "2025 Pex Pipe P/m (Internal)",
    "price": 274.17,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D20"
  },
  {
    "id": "S2-21-1",
    "name": "Pigtail (500mm)",
    "price": 185,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B21"
  },
  {
    "id": "S2-21-3",
    "name": "2025 Pex Pipe P/m (External)(Conduate)",
    "price": 332.94,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D21"
  },
  {
    "id": "S2-22-1",
    "name": "Pigtail (1m)",
    "price": 230,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B22"
  },
  {
    "id": "S2-22-3",
    "name": "2025 Pex Main Shutt Off Valve (Complete)",
    "price": 329.43,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D22"
  },
  {
    "id": "S2-23-3",
    "name": "2025 Pex Isolation Shutt Off Valve (Complete)",
    "price": 486.2,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D23"
  },
  {
    "id": "S2-24-1",
    "name": "Call out Fee",
    "price": 850,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B24"
  },
  {
    "id": "S2-25-1",
    "name": "Labour 1 Hour",
    "price": 750,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B25"
  },
  {
    "id": "S2-25-3",
    "name": "Safety Signage Kit (Commercial)",
    "price": 169.51,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D25"
  },
  {
    "id": "S2-26-1",
    "name": "Half Day Labour Rate 4 Hours",
    "price": 3000,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B26"
  },
  {
    "id": "S2-27-1",
    "name": "Full Day Labour Rate 8 Hours",
    "price": 6000,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B27"
  },
  {
    "id": "S2-27-3",
    "name": "Galv Single 9kg Gas Cage",
    "price": 2400,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D27"
  },
  {
    "id": "S2-28-3",
    "name": "Galv Dbl 9kg Gas Cage",
    "price": 2500,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D28"
  },
  {
    "id": "S2-29-1",
    "name": "Fan Forced Gas Geyser Service/Repair",
    "price": 950,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B29"
  },
  {
    "id": "S2-29-3",
    "name": "Nutec Dbl 9kg Gas Cage",
    "price": 3300,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D29"
  },
  {
    "id": "S2-30-1",
    "name": "Battery Gas Geyser Service Service/Repair",
    "price": 950,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B30"
  },
  {
    "id": "S2-30-3",
    "name": "Galv Single 19kg Gas Cage",
    "price": 2600,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D30"
  },
  {
    "id": "S2-31-1",
    "name": "Convector space Heater Service/Repair",
    "price": 750,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B31"
  },
  {
    "id": "S2-31-3",
    "name": "Galv Dbl 19kg Gas Cage",
    "price": 3100,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D31"
  },
  {
    "id": "S2-32-1",
    "name": "Roll about Space Heater Service/Repair",
    "price": 375,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B32"
  },
  {
    "id": "S2-32-3",
    "name": "Nutec Dbl 19kg Gas Cage",
    "price": 3900,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D32"
  },
  {
    "id": "S2-33-1",
    "name": "Heatpump Service & Repair",
    "price": 950,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B33"
  },
  {
    "id": "S2-33-3",
    "name": "Galv Single 48kg Gas Cage",
    "price": 3400,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D33"
  },
  {
    "id": "S2-34-1",
    "name": "Aircon Service",
    "price": 750,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B34"
  },
  {
    "id": "S2-34-3",
    "name": "Galv Dbl 48kg Gas Cage",
    "price": 4500,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D34"
  },
  {
    "id": "S2-35-3",
    "name": "Nutec Dbl 48kg Gas Cage",
    "price": 5200,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D35"
  },
  {
    "id": "S2-36-1",
    "name": "Granite Cut",
    "price": 1434.78,
    "basis": "unknown",
    "category": "Gas packages & services",
    "source": "Sheet2!B36"
  },
  {
    "id": "S2-37-3",
    "name": "D Cell Battery Pack",
    "price": 150,
    "basis": "unknown",
    "category": "Gas pipe & fittings",
    "source": "Sheet2!D37"
  }
];
let catalog=FALLBACK.slice(),who=null,ready=false,savedFingerprint='';
const byId=id=>catalog.find(x=>x.id===id);
const dollar=n=>document.getElementById(n);
const escText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'R '+Number(n||0).toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});
const round=n=>Math.round((Number(n)+Number.EPSILON)*100)/100;
const totalLine=x=>{let q=Math.max(0,Number(x.qty)||0),p=Math.max(0,Number(x.sale)||0),net=round((x.basis==='incl'?p/1.15:p)*q);return {net,vat:x.basis==='incl'?round(round(p*q)-net):round(net*.15)}};
const missing=x=>Number(x.qty)>0&&(x.basis==='unknown'||(!Number(x.sale)&&!x.included));
const id=()=> 'HIQ-'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2,14));
const specs={
 geyser:{label:'Gas geyser — new installation',checks:['Appliance model and gas load','Gas supply / regulator and cylinder location','Approved gas pipe and route','Hot and cold water connections','Power / flue / ventilation as specified','Labour and CoC / commissioning']},
 replacement:{label:'Gas geyser — replacement',checks:['Appliance model and supplier','Existing gas system capacity verified','Water connections / accessories','Electrical / flue as required','Labour and CoC / commissioning']},
 connect:{label:'Gas geyser — connect only',checks:['Customer supplied approved appliance','Connection assembly and pipe sizing','Water / power / flue as required','Labour and CoC / commissioning']},
 stove:{label:'Gas hob / stove',checks:['Appliance and gas load','Gas connection and approved isolation','Granite cutting if needed','Labour and CoC / commissioning']},
 cupboard:{label:'Cupboard installation',package:'S2-2-1',checks:['Cupboard suitability / ventilation verified','Appliance compatibility and access','Scope of package and CoC verified']},
 single:{label:'Single cylinder supply',package:'S2-3-1',checks:['Cylinder / regulator capacity and permitted location','Pipe route and approved material','CoC / commissioning scope']},
 double:{label:'Double cylinder / changeover',package:'S2-4-1',checks:['Cylinder / changeover and regulator capacity','Pipe route, cage and location','CoC / commissioning scope']},
 service:{label:'Fan-forced geyser service',package:'S2-29-1',checks:['Confirm diagnosis and spares','Service scope / relevant certification']},
 battery:{label:'Battery geyser service',package:'S2-30-1',checks:['Confirm diagnosis and spares','Service scope / relevant certification']},
 leak:{label:'Gas leak / fault investigation',package:'S2-24-1',checks:['Registered practitioner inspection','Any repair and required certification']},
 inspection:{label:'Gas compliance inspection',checks:['Registered practitioner assessment','CoC charge / remediation if applicable']},
 custom:{label:'Manual / other work',checks:['Confirm scope and price']},
 both:{label:'Stove + geyser',checks:['Gas load for both appliances','Water / electrical / flue as required','Gas supply, labour and CoC']},
};
const recipeSelect=dollar('estType');recipeSelect.innerHTML=Object.entries(specs).map(([k,v])=>'<option value="'+k+'">'+escText(v.label)+'</option>').join('');
let form=dollar('estBuild').closest('.card');
let section=document.createElement('div');section.className='card smart-quote-review';section.innerHTML='<h3>Guided installation scope</h3><div class="grid"><label class="field">Appliance model<input id="smartAppliance" placeholder="e.g. Paloma 26L"></label><label class="field">Gas pipe route<select id="smartRoute"><option value="">Confirm route</option><option value="internal">Internal</option><option value="external">External conduit</option><option value="buried">Buried (verify suitability)</option></select></label><label class="field">Supply package<select id="smartSupply"><option value="">None / confirm</option><option value="S2-3-1">Single cylinder PEX – 2m included</option><option value="S2-4-1">Double cylinder PEX – 2m included</option><option value="S2-5-1">Single cylinder copper – 2m included</option><option value="S2-6-1">Double cylinder copper – 2m included</option></select></label><label class="field">Commercial allowance (metres included)<input id="smartAllowance" type="number" min="0" step=".1" value="0" disabled></label></div><p class="small">Diameter and regulator are manually confirmed from appliance load, pipe route and approved sizing tables. Package allowance is not a technical pipe-sizing rule.</p><div id="smartChecks"></div><label class="small"><input id="smartVerified" type="checkbox"> Scope, technical requirements and all required components verified by responsible practitioner</label><div id="smartStatus" class="msg" role="status"></div>';
form.after(section);
dollar('estMarkup').closest('.field').classList.add('hidden');dollar('estMarkup').value='0';dollar('estVat').value='15';dollar('estVat').disabled=true;
dollar('estBuild').textContent='Suggest recipe items';dollar('estBuild').closest('.card').querySelector('.estWarn').innerHTML='<b>Draft estimating only:</b> Final pipe and regulator sizing, permitted appliances, cylinder locations, ventilation and all applicable requirements need registered practitioner verification.';
for(let k of ['estEmergency','estRegulator','estGeyserMode']){let e=dollar(k);if(e)(e.closest('label')||e.closest('.field'))?.classList.add('hidden');}
const extra=document.createElement('div');extra.className='toolbar';extra.innerHTML='<button type="button" id="smartSave" class="btn primary">Save to central Quote Sheet</button><button type="button" id="smartOpen" class="btn">Open saved quote</button><button type="button" id="smartNew" class="btn">New quote</button><div id="smartCloud" class="small" role="status"></div>';dollar('estLines').before(extra);
const catbox=document.createElement('div');catbox.className='toolbar';let cat='';catbox.innerHTML='<label class="field">Category<select id="smartCat"><option value="">All price-list categories</option>'+[...new Set(FALLBACK.map(x=>x.category))].map(c=>'<option>'+escText(c)+'</option>').join('')+'</select></label>';dollar('estSearch').before(catbox);
dollar('estPipe').insertAdjacentHTML('afterbegin','<option value="">Confirm approved pipe</option>');
function blank(){return {id:id(),lines:[],jobType:'geyser',customer:'',phone:'',appliance:'',route:'',pipe:'',pipeM:0,supply:'',verified:false,checks:{},expiry:QuoteAcceptance.expiry()}}
function capture(){if(!EST.expiry)EST.expiry=QuoteAcceptance.expiry();EST.customer=dollar('estCustomer').value;EST.phone=dollar('estPhone').value;EST.jobType=recipeSelect.value;EST.appliance=dollar('smartAppliance').value;EST.route=dollar('smartRoute').value;EST.pipe=dollar('estPipe').value;EST.pipeM=Number(dollar('estPipeM').value)||0;EST.supply=dollar('smartSupply').value;EST.verified=dollar('smartVerified').checked;EST.work=specs[EST.jobType]?.label||'Custom';}
function saveLocal(){capture();let issue=dollar('smartIssue');if(issue)issue.replaceChildren();if(who)try{localStorage.setItem('hiservice-smart-quote-v2:'+who,JSON.stringify(EST))}catch(e){dollar('smartCloud').textContent='Local draft storage failed. Save centrally.'}}
function setFields(){recipeSelect.value=specs[EST.jobType]?EST.jobType:'geyser';for(let [id,k] of [['estCustomer','customer'],['estPhone','phone'],['smartAppliance','appliance'],['smartRoute','route'],['estPipe','pipe'],['estPipeM','pipeM'],['smartSupply','supply']])dollar(id).value=EST[k]??'';dollar('smartVerified').checked=!!EST.verified;dollar('smartAllowance').value=EST.supply||['single','double'].includes(EST.jobType)?2:0;checks();}
function checks(){let sp=specs[recipeSelect.value]||specs.custom;dollar('smartChecks').innerHTML=sp.checks.map((x,i)=>'<label style="display:block;margin:8px 0"><input type="checkbox" data-check="'+i+'" '+(EST.checks?.[i]?'checked':'')+'> '+escText(x)+'</label>').join('');dollar('smartChecks').querySelectorAll('input').forEach(x=>x.onchange=()=>{EST.checks=EST.checks||{};EST.checks[x.dataset.check]=x.checked;if(!x.checked)dollar('smartVerified').checked=false;saveLocal();render()})}
function verified(){return dollar('smartVerified').checked&&(specs[recipeSelect.value]||specs.custom).checks.every((x,i)=>EST.checks?.[i]);}
function isSaved(){capture();return !!savedFingerprint&&savedFingerprint===JSON.stringify(EST)}
function complete(){return !!dollar('estCustomer').value.trim()&&EST.lines.some(x=>x.qty>0)&&!EST.lines.some(missing)&&verified()}
function add(item,qty){if(!item)return;let old=EST.lines.find(x=>x.key===item.id&&x.sale===item.price&&x.basis===item.basis);if(old)old.qty=round(old.qty+qty);else EST.lines.push({key:item.id,name:item.name,qty,sale:item.price,basis:item.basis,source:item.source||'',included:false})}
function placeholder(name){EST.lines.push({key:'custom-'+id(),name,qty:1,sale:0,basis:'unknown',source:'Select or confirm price',included:false})}
function build(){if(EST.lines.length&&!confirm('Replace existing quote lines with this recipe?'))return;capture();EST.lines=[];EST.checks={};dollar('smartVerified').checked=false;let sp=specs[recipeSelect.value]||specs.custom,pkg=(['geyser','replacement','connect','stove','both','single','double'].includes(recipeSelect.value)?dollar('smartSupply').value:'')||sp.package,base=byId(pkg),allow=base&&['S2-3-1','S2-4-1','S2-5-1','S2-6-1'].includes(pkg)?2:0;dollar('smartAllowance').value=allow;if(base)add(base,1);
 let pipeM=Math.max(0,Number(dollar('estPipeM').value)||0),extra=Math.max(0,round(pipeM-allow));let pipe=dollar('estPipe').value,route=dollar('smartRoute').value;
 if(extra>0){let r={1216:{internal:10,external:11,buried:9},1620:{internal:15,external:16,buried:14},2025:{internal:20,external:21,buried:19}}[pipe]?.[route];let p=(!base||!pkg||!['S2-5-1','S2-6-1'].includes(pkg))&&r&&byId('S2-'+r+'-3');if(p)add(p,extra);else placeholder('Additional '+extra+'m gas pipe — confirm approved material, route and unit price');}
 if(['geyser','replacement','connect','both'].includes(recipeSelect.value)){if(recipeSelect.value!=='connect')placeholder('Gas geyser — '+(EST.appliance||'select approved model and price'));placeholder('Geyser connection / approved water & electrical materials — confirm required scope');}
 if(['geyser','connect','replacement','stove','both','inspection','custom'].includes(recipeSelect.value)&&!base)placeholder('Labour / site work — confirm scope and selling price');
 if(!['service','battery'].includes(recipeSelect.value))placeholder('Testing / CoC where required — confirm charge or included');
 saveLocal();checks();render();}
function search(){let q=dollar('estSearch').value.toLowerCase().trim().split(/\s+/).filter(Boolean);let rows=catalog.filter(x=>(!cat||x.category===cat)&&q.every(w=>(x.name+' '+x.id+' '+x.category).toLowerCase().includes(w))).slice(0,100);let b=dollar('estSearchResults');b.classList.remove('hidden');b.innerHTML=rows.map((x,i)=>'<button type="button" data-i="'+i+'"><b>'+escText(x.name)+'</b><span class="small">'+fmt(x.price)+' · '+(x.basis==='unknown'?'VAT verification required':x.basis==='incl'?'VAT included':'VAT excluded')+'</span></button>').join('')||'<p>No matching items.</p>';b.querySelectorAll('button').forEach(x=>x.onclick=()=>{add(rows[+x.dataset.i],1);dollar('smartVerified').checked=false;saveLocal();render()});}
function totals(){let sub=0,vat=0;EST.lines.forEach(x=>{if(x.basis==='unknown')return;let t=totalLine(x);sub+=t.net;vat+=t.vat});return {sub:round(sub),vat:round(vat),total:round(sub+vat)}}
function render(){let box=dollar('estLines');box.innerHTML=EST.lines.map((x,i)=>'<div class="smart-line" data-i="'+i+'"><div><b>'+escText(x.name)+'</b><div class="small">'+escText(x.source||'Manual line')+'</div></div><label>Qty<input class="sq" type="number" min="0" step=".1" value="'+Number(x.qty)+'"></label><label>Sell price<input class="sp" type="number" min="0" step=".01" value="'+Number(x.sale)+'"></label><label>VAT basis<select class="sv"><option value="unknown" '+(x.basis==='unknown'?'selected':'')+'>Verify VAT</option><option value="incl" '+(x.basis==='incl'?'selected':'')+'>Included</option><option value="excl" '+(x.basis==='excl'?'selected':'')+'>Excluded</option></select></label><button class="btn" type="button" data-remove>×</button><label class="small"><input type="checkbox" class="si" '+(x.included?'checked':'')+'> Included / no separate charge</label></div>').join('')||'<p>No quote lines yet.</p>';
 box.querySelectorAll('.smart-line').forEach(r=>{let i=Number(r.dataset.i),x=EST.lines[i];['sq','sp','sv','si'].forEach(c=>r.querySelector('.'+c).onchange=e=>{if(c==='sq')x.qty=Math.max(0,Number(e.target.value)||0);else if(c==='sp'){x.sale=Math.max(0,Number(e.target.value)||0);x.included=false;}else if(c==='sv')x.basis=e.target.value;else{x.included=e.target.checked;if(x.included){x.sale=0;x.basis='excl'}}saveLocal();render()});r.querySelector('[data-remove]').onclick=()=>{EST.lines.splice(i,1);dollar('smartVerified').checked=false;saveLocal();render()};});let t=totals(),n=EST.lines.filter(missing).length;dollar('estTotals').innerHTML='<div>Confirmed subtotal '+fmt(t.sub)+'</div><div>VAT '+fmt(t.vat)+'</div><div class="grand">Confirmed total '+fmt(t.total)+'</div>'+(n?'<p class="danger">'+n+' line(s) require price or VAT verification and are excluded until resolved.</p>':'')+(!verified()?'<p class="small">Technical and scope review outstanding.</p>':'');
 dollar('estPriceStatus').textContent=catalog.length+' Sheet2 sale prices · no extra markup · '+(ready?'central catalogue':'source catalogue; initialise central storage');
 if(!dollar('estProposalCard').classList.contains('hidden'))preview();}
function data(){capture();return {customer:EST.customer,date:new Date().toLocaleDateString('en-ZA',{timeZone:'Africa/Johannesburg'}),work:EST.work,lines:EST.lines.filter(x=>x.qty>0).map(x=>({name:x.name+(missing(x)?' [VERIFY]':''),qty:x.qty})),...totals(),complete:complete()&&isSaved()}}
function preview(){let d=data(),rows=d.lines.map(x=>'<tr><td>'+escText(x.name)+'</td><td>'+x.qty+'</td></tr>').join('');dollar('estProposalPreview').innerHTML='<div class="estimateDoc"><h2>HI SERVICE SOLUTIONS</h2><p>'+escText(d.customer||'Customer')+' · '+escText(d.date)+'</p><h3>'+escText(d.work)+'</h3><table><thead><tr><th>Included work / items</th><th>Qty</th></tr></thead><tbody>'+rows+'</tbody></table><div class="docTotal">'+(d.complete?'Total':'DRAFT — confirmed items only')+': '+fmt(d.total)+'</div><p>Subject to site verification and registered practitioner approval.</p><section class="smart-ad"><h2>Your home. Our responsibility.</h2><p>We do more than gas. Plumbing · Solar · Electrical · Heat pumps</p><a href="'+HiQuotePdf.url+'" target="_blank" rel="noopener">Explore our services and request a quote →</a></section></div>';}
function download(){if(!EST.lines.length)return alert('Add quote lines first.');saveLocal();let d=data();d.complete=false;let blob=new Blob([HiQuotePdf.make(d)],{type:'application/pdf'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(d.complete?'Hi Service Proposal':'Hi Service DRAFT')+' - '+(d.customer||'Customer').replace(/[^a-zA-Z0-9 -]/g,'')+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);dollar('estMsg').textContent='PDF generated'+(d.complete?'.':' (draft — review required).');}
let onlineBusy=false;
const issueHost=document.createElement('div');issueHost.id='smartIssue';issueHost.setAttribute('role','status');dollar('estXeroSend').after(issueHost);
const refreshIssue=document.createElement('button');refreshIssue.className='btn';refreshIssue.type='button';refreshIssue.textContent='Refresh Xero acceptance status';issueHost.after(refreshIssue);
refreshIssue.onclick=async()=>{let identity=who,doc=EST.id;try{let r=await api({action:'quoteCustomerStatus',draftId:doc});if(who===identity&&EST.id===doc)QuoteAcceptance.status(issueHost,r.quotes);}catch(e){issueHost.textContent=e.message;}};
async function share(){
 if(onlineBusy)return;
 if(!complete()||!isSaved())return alert('Complete price, VAT and technical review, then save to the central Quote Sheet before issuing.');
 if(!confirm('Issue this reviewed Hi Service quote in the connected Xero organisation and prepare its customer PDF? No invoice will be created.'))return;
 onlineBusy=true;dollar('estShare').disabled=true;dollar('estXeroSend').disabled=true;issueHost.textContent='Verifying customer and exact quote in Xero…';
 const identity=who,snapshot=JSON.stringify(EST),doc=EST.id;
 try{
  let contact=hiXeroSelectedContact_&&hiXeroSelectedContact_.name===EST.customer?hiXeroSelectedContact_:null;
  if(!contact){if(!confirm('No Xero contact selected. Find or create a contact for '+EST.customer+'?'))throw Error('Select the correct contact first.');contact=await api({action:'hiXeroCreateContact',contact:{name:EST.customer,number:EST.phone}});}
  if(who!==identity||snapshot!==JSON.stringify(EST))throw Error('Draft or account changed. Recheck before issuing.');
  if(!contact?.contactID)throw Error('Xero contact not confirmed.');
  let t=totals(),items=EST.lines.filter(x=>x.qty>0).map(x=>({description:x.name,quantity:Number(x.qty),unitAmount:x.basis==='incl'?Number(x.sale)/1.15:Number(x.sale)}));
  let quote={contactID:contact.contactID,clientName:EST.customer,title:'Hi Service — '+EST.work,reference:EST.id,expiryDate:EST.expiry,items,sub:t.sub,vat:t.vat,total:t.total,scope:'Work and equipment specifically listed in this quotation.',terms:'Subject to site verification, final quantities, appliance requirements and registered gas practitioner approval. Additional work or variations require a separate quotation and customer approval.'};
  let r=await api({action:'quoteCustomerIssue',draftId:doc,quote});
  if(!r.quoteID||!QuoteAcceptance.url(r.url)||!['SENT','ACCEPTED','ACCEPTANCE_PENDING'].includes(r.status))throw Error('Xero or online customer link not confirmed.');
  if(who!==identity||snapshot!==JSON.stringify(EST))throw Error('Earlier revision issued, but this draft changed. Refresh its status; no PDF was shared.');
  let d={...data(),acceptUrl:r.url,quoteNumber:r.quoteNumber,expiry:EST.expiry},blob=new Blob([HiQuotePdf.make(d)],{type:'application/pdf'});QuoteAcceptance.render(issueHost,r,blob,'Hi Service Quote '+r.quoteNumber+'.pdf');
 }catch(e){issueHost.textContent='Not ready to send: '+e.message+'. Retain this draft and retry or refresh status.';}finally{onlineBusy=false;dollar('estShare').disabled=false;dollar('estXeroSend').disabled=false;}
}
async function central(){saveLocal();let b=dollar('smartSave');b.disabled=true;try{let snapshot=JSON.stringify(EST),identity=who;let r=await api({action:'hiQuoteDraftSave',draft:JSON.parse(snapshot)});if(who!==identity||snapshot!==JSON.stringify(EST))throw Error('Quote changed while saving. Save again.');if(!r.ok||r.id!==EST.id)throw Error('Save not acknowledged');ready=true;savedFingerprint=snapshot;dollar('smartCloud').textContent='Saved to dedicated Google Sheet · '+r.id;dollar('smartCloud').dataset.book=r.bookId;await refresh();}catch(e){dollar('smartCloud').textContent='Local draft retained; central save failed: '+String(e.message||e)}finally{b.disabled=false;}}
async function open(){try{let r=await apiGet('hiQuoteDraftList');if(!r.ok)throw Error(r.error||'Read failed');let drafts=r.drafts||[];if(!drafts.length){dollar('smartCloud').textContent='No saved quotes';return}let sel=document.createElement('select');sel.innerHTML='<option value="">Select saved draft</option>'+drafts.map((x,i)=>'<option value="'+i+'">'+escText(x.customer||x.id)+' · '+escText(String(x.updated||'').slice(0,10))+'</option>').join('');dollar('smartCloud').replaceChildren(sel);sel.onchange=()=>{if(sel.value==='')return;if(EST.lines.length&&!confirm('Open saved quote and replace current local draft?'))return;EST=drafts[Number(sel.value)].draft;setFields();saveLocal();savedFingerprint=JSON.stringify(EST);render()}}catch(e){dollar('smartCloud').textContent='Could not load saved quotes: '+e.message}}
async function refresh(){let identity=who;try{if(!identity)return;let j=await apiGet('hiQuoteCatalog');if(who!==identity)return;if(j.ok&&Array.isArray(j.items)){catalog=j.items;ready=!!j.ready;render();search();}}catch(e){if(who===identity)dollar('smartCloud').textContent='Central catalogue unavailable. Source list retained; confirm before issuing.'}}
function session(){let user=String(S.username||'').toLowerCase();if(user===who)return;who=user;hiXeroSelectedContact_=null;let selected=dollar('estContactSelected');if(selected)selected.textContent='No Xero contact selected';savedFingerprint='';catalog=FALLBACK.slice();ready=false;EST=blank();if(who){try{let d=JSON.parse(localStorage.getItem('hiservice-smart-quote-v2:'+who)||'null');if(d&&Array.isArray(d.lines)&&d.id)EST=d}catch(e){}}setFields();render();if(who)refresh()}
function greeting(){let hour=Number(new Intl.DateTimeFormat('en-ZA',{hour:'numeric',hourCycle:'h23',timeZone:'Africa/Johannesburg'}).format(new Date())),w=dollar('smartGreeting');if(w)w.textContent=S.name||S.username?(hour<12?'Good morning':hour<18?'Good afternoon':'Good evening')+', '+String(S.name||S.username).split(' ')[0]+'.':'Welcome to Hi Service';}
let style=document.createElement('style');style.textContent='.smart-line{display:grid;grid-template-columns:minmax(150px,2fr) minmax(60px,.7fr) minmax(95px,1fr) minmax(110px,1fr) 40px;gap:9px;align-items:end;padding:12px 0;border-bottom:1px solid var(--line,#8885)}.smart-line label{font-size:12px;min-width:0}.smart-line input:not([type=checkbox]),.smart-line select{width:100%;min-width:0;box-sizing:border-box}.smart-line .small{grid-column:1/-1}.smart-ad{background:#14563b;color:#fff;padding:24px;border-radius:10px;margin-top:30px}.smart-ad h2,.smart-ad p,.smart-ad a{color:#fff!important}.smart-ad a{font-weight:700;text-decoration:underline}.smart-quote-review input[type=checkbox]{width:auto}.smart-quote-review .grid{gap:10px}@media(max-width:650px){.smart-line{grid-template-columns:1fr 1fr 1fr 36px}.smart-line>div:first-child{grid-column:1/-1}.smart-line .small{grid-column:1/-1}}';document.head.append(style);
let home=document.querySelector('.hs-welcome');if(home){let g=document.createElement('h2');g.id='smartGreeting';g.style.margin='12px 0 4px';home.append(g);greeting();}
const legacyRender=estRender_;['estCustomer','estType'].forEach(k=>dollar(k).removeEventListener('change',legacyRender));estSearch_=search;estLoad_=session;estSell_=x=>x.basis==='incl'?Number(x.sale||0)/1.15:Number(x.sale||0);estNeedsPrice_=missing;estRender_=render;estSave_=saveLocal;estCustomerDoc_=()=>{preview();return dollar('estProposalPreview').innerHTML};
dollar('estBuild').onclick=build;dollar('estClear').onclick=dollar('smartNew').onclick=()=>{if(EST.lines.length&&!confirm('Start a new quote? Save the current draft centrally first.'))return;EST=blank();setFields();saveLocal();render()};dollar('estSearch').oninput=search;dollar('smartCat').onchange=e=>{cat=e.target.value;search()};dollar('estCustom').onclick=()=>{let name=prompt('Custom item description');if(name){placeholder(name);saveLocal();render()}};
dollar('estReview').onclick=()=>{dollar('estProposalCard').classList.remove('hidden');preview();dollar('estProposalCard').scrollIntoView({behavior:'smooth'})};dollar('estPrint').onclick=download;dollar('estPrint').textContent='Download draft PDF';dollar('estShare').onclick=share;dollar('smartSave').onclick=central;dollar('smartOpen').onclick=open;
dollar('estXeroSend').onclick=share;dollar('estXeroSend').textContent='Issue Xero quote & customer PDF';dollar('estShare').textContent='Send to customer';
['estCustomer','estPhone','smartAppliance','smartRoute','estPipe','estPipeM','smartSupply','smartVerified'].forEach(k=>dollar(k).addEventListener('change',()=>{if(['smartAppliance','smartRoute','estPipe','estPipeM','smartSupply'].includes(k)){dollar('smartVerified').checked=false;dollar('smartStatus').textContent='Configuration changed. Review the recipe and update quantities before issuing.';}dollar('smartAllowance').value=dollar('smartSupply').value?2:0;saveLocal();render()}));recipeSelect.onchange=()=>{EST.checks={};dollar('smartVerified').checked=false;checks();saveLocal();render()};window.addEventListener('app-session-ready',()=>{session();greeting();hiXeroStatus_()});window.addEventListener('focus',()=>{session();greeting()});const origSignOut=signOut;signOut=function(){origSignOut();session();greeting()};session();search();
let inboxButton=document.createElement('button'),inboxHost=document.createElement('div');inboxButton.className='btn';inboxButton.type='button';inboxButton.textContent='Refresh customer acceptances (admin)';dollar('smartOpen').after(inboxButton,inboxHost);inboxButton.onclick=async()=>{try{QuoteAcceptance.inbox(inboxHost,(await api({action:'quoteCustomerInbox'})).quotes);}catch(e){inboxHost.textContent=e.message;}};
})();

