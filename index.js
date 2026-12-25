
const K='cm_fresh_v3';try{localStorage.removeItem('cm1');localStorage.removeItem('cm_fresh_v1');localStorage.removeItem('cm_fresh_v2');localStorage.removeItem('cm_customer_session');Object.keys(localStorage).filter(k=>k.indexOf('cm1_')===0||k.indexOf('cm_fresh_v1')===0||k.indexOf('cm_fresh_v2')===0).forEach(k=>localStorage.removeItem(k));if(typeof indexedDB!=='undefined')indexedDB.deleteDatabase('cm_safety')}catch(e){}const LOGO='images/image-2.jpg';const SIG='images/image-3.png';const WMI='images/image-4.png';let S=null,D;
const seed=()=>({n:1,cust:[],veh:[],staff:[],jobs:[],parts:[],att:[],pay:[],exp:[],led:[],log:[],pin:'ish@n5870',set:{addr:'',phone:'',gst:0,upi:'ishankhan005@axl',upiName:'ZAHIDA PARWEEN',wa:'9304112333'},bg:{},jn:0,in:0,cn:0,cards:[],cardPlans:[],chat:[],rd:{},sadj:[],exc:[]});
const APP_VERSION='3.0.0',SCHEMA_V=4;let NOSAVE=false,BOOTERR='',BOOTRAW='',SNAPS=null,DCHK=null;
const MIGS=[{v:1,name:'Baseline: customers, vehicles, job cards, staff',fn:d=>{}},{v:2,name:'Salary entries and excused days',fn:d=>{d.sadj=d.sadj||[];d.exc=d.exc||[];d.chat=d.chat||[];d.rd=d.rd||{}}},{v:3,name:'Upgrade log and backup history',fn:d=>{d.ulog=d.ulog||[];d.bk=d.bk||[]}},{v:4,name:'Service cards, online card registration and UPI payment',fn:d=>{d.cards=d.cards||[];d.cardPlans=d.cardPlans||[];d.cn=d.cn||0;d.set=d.set||{};if(d.set.upi==null)d.set.upi='';if(!d.set.upiName)d.set.upiName='Craft Motors';if(d.set.wa==null)d.set.wa=''}}];
function migrate(d){const from=+d.sv||0;if(from>SCHEMA_V)throw new Error('this data comes from a newer version of the app (data version '+from+')');for(const m of MIGS)if(m.v>from){m.fn(d);d.sv=m.v;(d.ulog=d.ulog||[]).push({t:new Date().toISOString(),type:'migration',x:'Data version '+m.v+': '+m.name})}return d}
function idbDo(mode,fn){return new Promise((res,rej)=>{if(typeof indexedDB=='undefined')return rej(new Error('Browser snapshots are not available here'));const q=indexedDB.open('cm_safety',1);q.onupgradeneeded=()=>q.result.createObjectStore('snaps',{keyPath:'id',autoIncrement:true});q.onerror=()=>rej(q.error);q.onsuccess=()=>{const db=q.result,tx=db.transaction('snaps',mode),r=fn(tx.objectStore('snaps'));tx.oncomplete=()=>{db.close();res(r&&r.result)};tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)}})}
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return''}}
const counts=d=>({customers:d.cust.length,vehicles:d.veh.length,jobs:d.jobs.length,invoices:d.jobs.filter(j=>j.inv).length,payments:d.pay.length,expenses:d.exp.length,staff:d.staff.length,attendance:d.att.length,salaryEntries:(d.sadj||[]).length,chatMessages:(d.chat||[]).length,serviceCards:(d.cards||[]).length});
const listSnaps=()=>idbDo('readonly',s=>s.getAll()).then(a=>a||[]);
async function snapNow(reason,raw,keep){const data=raw||JSON.stringify(D),rec={t:new Date().toISOString(),reason,size:data.length,sha:await sha(data),v:APP_VERSION,sv:(D&&D.sv)||0,keep:!!keep,data};await idbDo('readwrite',s=>s.add(rec));const all=(await listSnaps()).filter(x=>!x.keep).sort((a,b)=>b.id-a.id);/* history is never deleted */SNAPS=null;return rec}
let RAW0=null;
try{let raw=null;try{raw=localStorage.getItem(K)}catch(e){BOOTERR='Browser storage is blocked, so data cannot be saved here.';NOSAVE=true}
if(raw){RAW0=raw;try{D=JSON.parse(raw);if(!D||typeof D!='object'||!Array.isArray(D.jobs))throw new Error('bad shape')}catch(e){BOOTERR='Your saved data could not be read. It has not been changed or deleted.';BOOTRAW=raw;NOSAVE=true;D=seed();try{localStorage.setItem(K+'_unreadable_'+Date.now(),raw)}catch(e2){}}
if(!NOSAVE){const copy=raw;try{D=migrate(D)}catch(e){BOOTERR='The upgrade was stopped: '+e.message+'. Your saved data was not changed.';BOOTRAW=copy;NOSAVE=true;D=JSON.parse(copy)}}}
else if(!NOSAVE){D=migrate(seed())}else D=migrate(seed())}catch(e){D=seed();NOSAVE=true;BOOTERR=BOOTERR||'The app could not start safely: '+e.message}
if(!NOSAVE){D.ulog=D.ulog||[];if(D.appv!==APP_VERSION){D.ulog.push({t:new Date().toISOString(),type:'upgrade',x:RAW0?'App version '+(D.appv||'1.x')+' to '+APP_VERSION:'First start, version '+APP_VERSION});D.appv=APP_VERSION;if(RAW0)snapNow('Before upgrade to '+APP_VERSION,RAW0,true).catch(()=>{})}
setTimeout(async()=>{try{const a=await listSnaps(),last=a.map(s=>s.t).sort().pop();if(!last||Date.now()-new Date(last)>864e5)await snapNow('Daily automatic snapshot')}catch(e){}},3000)}
const save=()=>{if(NOSAVE)return false;try{localStorage.setItem(K,JSON.stringify(D));return true}catch(e){toast('Phone storage full hai. More → Data Backup se backup download karein.');return false}};
const id=()=>D.n++,fmt=n=>{n=+n||0;return '₹'+n.toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})},today=()=>new Date().toISOString().slice(0,10),now=()=>new Date().toTimeString().slice(0,5);
const IC={home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',jobs:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',cust:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14c2.2.6 3.5 2.5 3.5 6"/>',staff:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c.6-2 2.2-3 4-3s3.4 1 4 3"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',att:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',photos:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',me:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',veh:'<path d="M4 15l1.5-5A2 2 0 017.4 8.5h9.2a2 2 0 011.9 1.5L20 15v4h-3v-2H7v2H4zM7 13h.01M17 13h.01"/>',inv:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',exp:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',rep:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',audit:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'};
IC.chat='<path d="M4 5h16v11H9l-5 4z"/>';IC.card='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>';
const CARP='<path d="M12 80 C12 68 24 63 42 61 L66 37 C72 31 80 29 90 29 L150 29 C162 29 170 33 178 41 L198 61 C214 63 228 68 228 80 L228 88 L12 88 Z"/><path d="M72 59 L88 39 L120 39 L120 59 Z"/><path d="M128 39 L152 39 C158 39 162 42 166 47 L176 59 L128 59 Z"/><circle cx="62" cy="90" r="17"/><circle cx="178" cy="90" r="17"/><circle cx="62" cy="90" r="6"/><circle cx="178" cy="90" r="6"/>';
const CAR=()=>`<svg viewBox="0 0 240 112" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:auto;display:block">${CARP}</svg>`;
const WM=()=>`<img class="wm" src="${WMI}" alt="">`;
const ic=(k,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const log=a=>{D.log.unshift({t:today()+' '+now(),u:S.name,a});D.log=D.log.slice(0,200)};
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2000)};
const isO=()=>S&&(S.role=='owner'||S.role=='manager'),isOwner=()=>S&&S.role=='owner',isM=()=>S&&S.role=='manager';
// --- data access with permission guards (staff only get own records)
const jobsFor=()=>isO()?D.jobs:D.jobs.filter(j=>j.svc.some(w=>w.staff==S.id)||(j.team||[]).includes(S.id));
const getJob=i=>jobsFor().find(j=>j.id==i);
const staffOf=i=>{if(!isOwner()&&i!=S.id)return null;return D.staff.find(s=>s.id==i)};
const cu=i=>D.cust.find(c=>c.id==i)||{name:'?'},ve=i=>D.veh.find(v=>v.id==i)||{plate:'?'};
const svcT=j=>j.svc.reduce((a,s)=>a+s.p,0),partT=j=>j.parts.reduce((a,p)=>a+p.q*p.p,0);
const sub=j=>svcT(j)+partT(j)-(+j.disc||0),tax=j=>sub(j)*((+j.tax||0)/100),total=j=>sub(j)+tax(j),paid=j=>D.pay.filter(p=>p.job==j.id).reduce((a,p)=>a+p.a,0)+(+j.adv||0),bal=j=>total(j)-paid(j);
const led=s=>D.led.filter(l=>l.s==s);
const earn=s=>{const L=led(s),f=t=>L.filter(l=>l.t==t).reduce((a,l)=>a+l.a,0);const st=D.staff.find(x=>x.id==s);return{com:f('commission'),bon:f('bonus'),sal:f('salary'),adv:f('advance'),ded:f('deduction'),net:f('commission')+f('bonus')+f('salary')-f('advance')-f('deduction')}};
const CHK=f=>f.c.map(x=>{const[v,l]=Array.isArray(x)?x:[x,x],csl=f.cs?(typeof f.cs=='function'?f.cs(v):f.cs):null;return `${f.cs?'<div class="cr">':''}<label style="display:flex;gap:10px;align-items:center;color:var(--t);font-size:15px;margin:8px 0"><input type="checkbox" name="${f.n}" value="${esc(v)}" ${(f.cv||[]).includes(v)?'checked':''} style="width:22px;height:22px;margin:0" onchange="var c=this.closest('.cr');if(c)c.querySelector('select').style.display=this.checked?'block':'none'"> ${esc(l)}</label>${f.cs?`<select style="display:none;margin:0 0 8px 32px;width:calc(100% - 32px)">${csl.map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('')}</select></div>`:''}`}).join('');
// --- modal form
function form(title,fields,cb){const o=document.createElement('div');o.className='ov';
o.innerHTML=`<div><h2>${title}</h2>${fields.map(f=>`<label>${f.l}${f.r?' *':''}</label>`+(f.txt?`<div class="m" style="margin-bottom:8px">${f.txt}</div>`:f.info?'<div id="sug"></div>':f.c?CHK(f):f.o?`<select name="${f.n}">${f.o.map(x=>`<option value="${x[0]}" ${f.v!=null&&String(f.v)==String(x[0])?'selected':''}>${esc(x[1])}</option>`).join('')}</select>`:f.t=='area'?`<textarea name="${f.n}" rows="3"></textarea>`:`<input name="${f.n}" type="${f.t||'text'}" value="${esc(f.v??'')}" ${f.t=='number'?'step="any" inputmode="decimal"':''} ${f.dl?`list="dl_${f.n}" autocomplete="off"`:''} ${f.h?`oninput="${f.h}"`:''}>${f.dl?`<datalist id="dl_${f.n}">${f.dl.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`:''}`)).join('')}<div id="er" style="color:var(--r)"></div><div class="row"><button class="s" type="button" id="x">Cancel</button><button type="button" id="ok">Save</button></div></div>`;
document.body.appendChild(o);o.querySelector('#x').onclick=()=>o.remove();
o.querySelector('#ok').onclick=()=>{const v={};for(const f of fields){if(f.info||f.txt)continue;if(f.c){const ck=[...o.querySelectorAll('[name='+f.n+']:checked')];v[f.n]=ck.map(e=>e.value);v[f.n+'_staff']={};ck.forEach(e=>{const sl=e.closest('.cr')&&e.closest('.cr').querySelector('select');if(sl)v[f.n+'_staff'][e.value]=sl.value});if(f.r&&!v[f.n].length)return o.querySelector('#er').textContent=f.l+' is required';continue}let x=o.querySelector(`[name=${f.n}]`).value.trim();if(f.r&&!x)return o.querySelector('#er').textContent=f.l+' is required';if(f.t=='number'&&x!==''){x=+x;if(isNaN(x)||x<0)return o.querySelector('#er').textContent=f.l+' must be a positive number'}v[f.n]=x}
const e=cb(v);if(e===false){o.remove();return}if(e)return o.querySelector('#er').textContent=e;save();o.remove();toast('Saved');render()}}
function cf(msg,yes,danger){const o=document.createElement('div');o.className='ov ctr';o.innerHTML=`<div style="border-radius:18px;max-width:340px;margin:16px"><p style="font-size:16px;margin:6px 0 16px">${esc(msg)}</p><div class="row"><button class="s" id="cn" style="flex:1">Cancel</button><button class="${danger?'d':''}" id="cy" style="flex:1">Confirm</button></div></div>`;document.body.appendChild(o);o.querySelector('#cn').onclick=()=>o.remove();o.querySelector('#cy').onclick=()=>{o.remove();yes()}}
const ask=(m,f)=>cf(m,()=>{f();save();render()},/delete|erase|remove/i.test(m));
function photo(cb,w=300){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,w/im.width);c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.6));save();render()};im.src=r.result};if(i.files[0])r.readAsDataURL(i.files[0])};i.click()}
const ST=['New','Inspection','Assigned','Work Started','In Progress','Waiting for Parts','Quality Check','Completed','Billed','Paid','Delivered'];
const CATS=['Minor Work','General Service','Insurance Claim','Denting','Painting','Parts Replacement','Parts Change','Washing','Deep Washing','Other Work'],WS=['Not Started','Started','In Progress','Waiting for Parts','Completed'],SLOTS=[['front','Front'],['right','Right'],['left','Left'],['back','Back'],['boot','Boot']];
const SHOP={addr:'Ranchi Road, Near Pashuplan Vibhag, Daltonganj 822102',lines:['Ranchi Road','Near Pashuplan Vibhag','DALTONGANJ-822102'],phone:'9304112333, 8340702827',gstin:'204EXPA5247GIZN'};const GSTIN=()=>((D.set&&D.set.gstin)||SHOP.gstin||'').toUpperCase();
if(!D.pin||D.pin=='5870'||D.pin=='Cm@9341#KQ'||D.pin=='ISH@N5870')D.pin='ish@n5870';D.bk=D.bk||[];D.ulog=D.ulog||[];D.set=D.set||{addr:'',phone:'',gst:0};D.set.addr=D.set.addr||SHOP.addr;D.set.phone=D.set.phone||SHOP.phone;D.bg=D.bg||{};D.chat=D.chat||[];D.rd=D.rd||{};D.jn=D.jn||0;D.in=D.in||0;ensureCards();
const SM={'Job Card Created':0,'Vehicle Received':0,Open:0,'Work In Progress':4,'Parts/Material Added':4,'Work Completed':7,'Final Inspection':7,'Bill Created':8,'Payment Pending/Paid':9,'Vehicle Delivered':10,'Job Card Closed':10};
D.veh.forEach(v=>v.plate=String(v.plate).toUpperCase().replace(/\s/g,''));
D.jobs.forEach(j=>{j.tl=j.tl||[];j.disc=j.disc||0;j.tax=j.tax||0;j.time=j.time||'00:00';if(!ST.includes(j.st)){const was=j.st;j.st=ST[SM[was]??0];if(was=='Job Card Closed')j.closed=true}j.svc.forEach(w=>{if(!w.id){w.id=D.n++;w.staff=j.staff||0;w.ws=ST.indexOf(j.st)>=7?'Completed':'Not Started';w.cm=j.comm!=null?0:null}});j.ins=j.ins||{extra:[]}});
const DONE=j=>ST.indexOf(j.st)>=7,stc=j=>{const i=ST.indexOf(j.st);return i>=7?3:i>=2?1:0},jn=j=>'CM-'+String(j.no||j.id).padStart(6,'0');
const fd=d=>d?new Date(d+'T00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'}):'';
const ft=t=>{if(!t)return'';const[h,m]=t.split(':');return String(h%12||12).padStart(2,'0')+':'+m+(h>=12?' PM':' AM')};
const tl=(j,x)=>j.tl.push({d:today(),t:now(),by:S?S.name:'',x});
const pst=j=>total(j)>0&&bal(j)<=.005?'Paid':paid(j)>0?'Partially Paid':'Pending';
const HB=()=>D.bg.home?` style="background-image:linear-gradient(#000a,#000d),url(${D.bg.home});background-size:cover;background-position:center"`:'';
const todayJ=j=>j.date==today()||j.tl.some(t=>t.d==today());
let F={mode:'today',day:today(),month:today().slice(0,7),year:today().slice(0,4),from:today(),to:today(),q:'',staff:''};
const inR=d=>{if(!d)return false;const m=F.mode;return m=='all'||(m=='today'&&d==today())||(m=='day'&&d==F.day)||(m=='month'&&d.slice(0,7)==F.month)||(m=='year'&&d.slice(0,4)==F.year)||(m=='range'&&d>=F.from&&d<=F.to)};
const fbar=sf=>`<div class="card"><div class="grid"><select onchange="F.mode=this.value;render()">${[['today','Today'],['day','Day'],['month','Month'],['year','Year'],['range','Custom range'],['all','All dates']].map(([k,l])=>`<option value="${k}" ${F.mode==k?'selected':''}>${l}</option>`).join('')}</select>${F.mode=='day'?`<input type="date" value="${F.day}" onchange="F.day=this.value;render()">`:F.mode=='month'?`<input type="month" value="${F.month}" onchange="F.month=this.value;render()">`:F.mode=='year'?`<input type="number" value="${F.year}" onchange="F.year=this.value;render()">`:F.mode=='range'?`<input type="date" value="${F.from}" onchange="F.from=this.value;render()">`:'<div></div>'}</div>${F.mode=='range'?`<input type="date" value="${F.to}" onchange="F.to=this.value;render()">`:''}${sf?`<select onchange="F.staff=this.value;render()"><option value="">All staff</option>${D.staff.map(s=>`<option value="${s.id}" ${F.staff==s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>`:''}</div>`;
const carRow=j=>{const v=ve(j.veh),o=isO();return `<a class="card" data-s="${stc(j)}" href="#job/${j.id}"><div class="row"><b>${esc(v.model||'Vehicle')}</b><span class="tag t${stc(j)}">${j.st}</span></div><div><span class="plate">${esc(v.plate)}</span> <span class="m">${jn(j)}</span></div><div class="m">${o?esc(cu(j.cust).name)+'. '+esc('Staff: '+(snames(j)||'Unassigned')):esc(j.svc.filter(w=>w.staff==S.id).map(w=>w.n).join(', '))}. In ${ft(j.time)}</div></a>`};
const attRow=(a,full)=>{const s=D.staff.find(x=>x.id==a.s)||{name:'?'};return `<div class="card row"><div class="row" style="justify-content:flex-start">${a.ph?`<img class="p" src="${a.ph}">`:''}<div><b>${esc(s.name)}</b><div class="m">${fd(a.d)}</div><div class="m">In ${ft(a.in)}${full?`, out ${a.out?ft(a.out):'-'}, ${a.h||0} h`:''}</div></div></div><span class="tag ${a.late?'low':'ok'}">${a.late?'Late':'Present'}</span></div>`};
const gs=q=>{F.q=q.trim();F.mode='all';location.hash='#cars'};
const mkW=(n,d,p,s)=>({id:id(),n,d:d||'',p:p||0,staff:s||0,ws:'Not Started'}),wc=w=>({Completed:3,'In Progress':1,Started:1,'Waiting for Parts':2})[w.ws]??0,snames=j=>[...new Set(j.svc.map(w=>w.staff).filter(Boolean))].map(i=>(D.staff.find(s=>s.id==i)||{}).name).filter(Boolean).join(', '),myWork=()=>D.jobs.flatMap(j=>j.svc.filter(w=>w.staff==S.id).map(w=>({j,w})));
const IA={safety:'audit',salary:'me',team:'staff',bills:'exp',me:'staff',dash:'home',sdash:'home',cars:'veh',attn:'att',earn:'me',pay:'exp',cards:'card',buycard:'card',mycard:'card',myhistory:'card'};
// --- views
const V={};
const empty=m=>`<div class="card m emp"><div class="cm" style="width:84px;margin:0 auto 6px;opacity:.55">${CAR()}</div>${m}</div>`;
const search=(ph)=>`<input id="q" placeholder="${ph}" oninput="Q=this.value;render(1)" value="${esc(Q)}">`;let Q='';
const hit=(s)=>!Q||s.toLowerCase().includes(Q.toLowerCase());
let LT='c';
V.login=()=>`<div class="lg${D.bg.login?' bg':''}" ${D.bg.login?`style="background-image:linear-gradient(#0008,#000c),url(${D.bg.login})"`:''}><img src="${LOGO}" alt="Craft Motors" class="lgl"><h1>Sign in to your workshop</h1><div class="m">Choose how you are signing in</div></div><div class="card"><div class="seg"><button class="${LT=='o'?'on':''}" onclick="LT='o';render()">Owner</button><button class="${LT=='s'?'on':''}" onclick="LT='s';render()">Staff</button></div>${LT=='s'?`<label>Staff name</label><select id="who">${D.staff.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')||'<option value="">No staff added yet</option>'}</select>`:''}<label>PIN</label><input id="pin" type="password" inputmode="numeric" placeholder="4-digit PIN"><div id="le" style="color:var(--r);margin-bottom:8px"></div><button onclick="login()" style="width:100%">Sign in as ${LT=='o'?'owner':'staff'}</button></div><p class="m" style="text-align:center">${LT=='o'?'Owner sees everything.':'Staff see only their own work, attendance and photos.'}</p><a class="btn" href="#buycard" style="display:block;margin-top:14px">Buy a Craft Motors Service Card online</a><p class="m" style="text-align:center">Customer? Card khareedne ke liye login ki zaroorat nahi hai.</p>`;
function login(){const w=LT=='o'?'o':(document.getElementById('who')||{}).value,p=pin.value;if(!w)return le.textContent='No staff accounts yet - ask the owner';if(w=='o'){if(p!=D.pin)return le.textContent='Wrong PIN';S={role:'owner',name:'Owner',id:0}}else{const s=D.staff.find(x=>x.id==w);if(!s||s.pin!=p)return le.textContent='Wrong PIN';S={role:s.mgr?'manager':'staff',name:s.name,id:s.id}}log('Login');save();location.hash=isO()?'#dash':'#sdash'}
function logout(){S=null;location.hash='#login';render()}
V.dash=()=>{if(isM())return V.mdash();const tj=D.jobs.filter(todayJ),act=D.jobs.filter(j=>!DONE(j)),dn=D.jobs.filter(DONE),rev=D.pay.reduce((a,p)=>a+p.a,0)+D.jobs.reduce((a,j)=>a+(+j.adv||0),0),out=D.jobs.reduce((a,j)=>a+Math.max(0,bal(j)),0),at=D.att.filter(a=>a.d==today()),ec=D.led.filter(l=>l.t=='commission'&&l.d==today()).reduce((a,l)=>a+l.a,0),low=D.parts.filter(p=>p.st<=p.min);
const T=[['cars',"Today's cars",tj.length,'veh'],['attn','Attendance',at.length+'/'+D.staff.length,'att'],['earn','Earnings today',fmt(ec),'me'],['veh','Cars',D.veh.length,'veh'],['jobs','Job cards',act.length+' active, '+dn.length+' done','jobs'],['cust','Customers',D.cust.length,'cust'],['staff','Staff',D.staff.length,'staff'],['pay','Pending payments',fmt(out),'exp'],['cards','Service Cards',(D.cards||[]).filter(c=>c.payStatus=='Paid'&&!c.cancelled).length+' active','card']];
const own=isOwner();return `${own?`<div class="hero"${HB()}><span class="hcar">${CAR()}</span><div class="m2">Revenue collected</div><div class="big">${fmt(rev)}</div><div class="m2">${fmt(out)} still to collect</div></div>`:`<h2>Manager desk</h2>${myAtt()}`}
<div class="card" style="padding:10px"><label>Search vehicle number</label><div class="row"><input id="vs" placeholder="e.g. JH01AB1234" style="margin:0;text-transform:uppercase" onkeydown="if(event.key=='Enter')gs(this.value)"><button onclick="gs(document.getElementById('vs').value)">Search</button></div></div>
<div class="grid">${T.filter(t=>own||!['earn','staff'].includes(t[0])).map(([k,l,v,i])=>`<a class="card tile" href="#${k}"><span class="ico">${ic(i,26)}</span><span class="k" style="font-size:22px">${v}</span><span class="m">${l}</span></a>`).join('')}</div>
${own&&(!lastBk()||Date.now()-new Date(lastBk())>6048e5)?`<a class="card" href="#safety" style="display:block;margin-top:10px;border-left:4px solid var(--r)"><b>Data Backup karein</b><div class="m">${lastBk()?'Aakhri backup '+ago(lastBk()):'Abhi tak koi backup nahi liya'}. Har hafte ek backup file download karke safe jagah rakhein.</div></a>`:''}${own?(()=>{const m=today().slice(0,7),T=salSum(m);return `<a class="card" href="#salary" style="display:block;margin-top:10px"><div class="row"><b>Staff salary, ${mlabel(m)}</b><span class="m">Open</span></div><div class="row" style="margin-top:8px"><span class="m">Total deductions</span><b style="color:var(--r)">- ${fmt(T.cut)}</b></div><div class="row"><span class="m">Extra payments</span><b style="color:var(--g)">+ ${fmt(T.add)}</b></div><div class="row"><span class="m">Final salary to pay</span><b>${fmt(T.pay)}</b></div></a>`})():''}${own&&low.length?`<a class="card" href="#inv" style="display:block;margin-top:10px"><span class="tag low">Low stock</span> ${low.map(p=>esc(p.name)+' ('+p.st+')').join(', ')}</a>`:''}
<div class="dcols"><div><h3>Today's cars</h3>${tj.slice(0,5).map(carRow).join('')||empty('No cars today. New job cards appear here.')}${tj.length?'<a href="#cars">Open today\'s cars</a>':''}
</div><div><h3>Staff attendance today</h3>${at.map(a=>attRow(a)).join('')||empty('No staff has checked in yet.')}</div>
<div><h3>Recent job cards</h3>${D.jobs.slice(0,5).map(carRow).join('')||empty('No job cards yet.')}</div></div>`};
V.cust=()=>`<h2>Customers</h2>${search('Search name or phone')}<button onclick="addCust()" style="width:100%">+ Add customer</button>${D.cust.filter(c=>hit(c.name+c.phone)).map(c=>`<a class="card row" href="#cust/${c.id}" style="text-decoration:none;color:inherit"><span>${esc(c.name)}<br><span class="m">${esc(c.phone)}</span></span><span class="m">${D.veh.filter(v=>v.cust==c.id).length} 🚗</span></a>`).join('')||empty('No customers yet')}`;
function addCust(c){form(c?'Edit customer':'Add customer',[{n:'name',l:'Name',r:1,v:c?.name},{n:'phone',l:'Phone',r:1,v:c?.phone},{n:'email',l:'Email',v:c?.email},{n:'addr',l:'Address',v:c?.addr},{n:'notes',l:'Customer notes',v:c?.notes}],v=>{if(!/^[0-9+\-\s]{7,15}$/.test(v.phone))return'Invalid phone';if(c)Object.assign(c,v);else D.cust.push({id:id(),...v});log((c?'Edit':'Add')+' customer '+v.name)})}
V.custp=i=>{const c=D.cust.find(x=>x.id==i);if(!c)return empty('Not found');const js=D.jobs.filter(j=>j.cust==i);return `<a href="#cust">← Customers</a><h2>${esc(c.name)}</h2><div class="card">${esc(c.phone)}<br>${esc(c.email||'')}<br><b>Balance due: ${fmt(js.reduce((a,j)=>a+Math.max(0,bal(j)),0))}</b><div class="row" style="margin-top:8px"><button class="sm s" onclick='addCust(D.cust.find(x=>x.id==${i}))'>Edit</button>${isOwner()?`<button class="sm d" onclick="delCust(${i})">Delete</button>`:''}</div></div><h3>Vehicles</h3><button class="sm" onclick="addVeh(${i})">+ Add vehicle</button>${D.veh.filter(v=>v.cust==i).map(v=>`<a class="card" href="#veh/${v.id}" style="display:block;text-decoration:none;color:inherit">${esc(v.plate)} · ${esc(v.model)}</a>`).join('')}<h3>Jobs</h3>${js.map(j=>`<a class="card row" href="#job/${j.id}" style="text-decoration:none;color:inherit"><span>#${j.id} ${esc(ve(j.veh).plate)}</span><span class="tag t${stc(j)}">${j.st}</span></a>`).join('')||empty('No jobs')}`};
function delCust(i){if(!isOwner())return;if(D.jobs.some(j=>j.cust==i))return toast('Has jobs; cannot delete');ask('Delete customer and vehicles?',()=>{D.cust=D.cust.filter(c=>c.id!=i);D.veh=D.veh.filter(v=>v.cust!=i);log('Delete customer');location.hash='#cust'})}
D.exc=D.exc||[];if(D.set.off==null)D.set.off='';D.staff.forEach(s=>{s.joined=s.joined||(D.att.filter(a=>a.s==s.id).map(a=>a.d).sort()[0]||today())});
const actW=s=>D.jobs.flatMap(j=>j.svc.filter(w=>w.staff==s.id&&['Started','In Progress','Waiting for Parts'].includes(w.ws)).map(w=>({j,w}))),busy=s=>actW(s).length>0,
bl=s=>{const a=actW(s)[0];if(a)return 'Busy: '+a.w.n+' on '+ve(a.j.veh).model;const p=D.jobs.reduce((n,j)=>n+j.svc.filter(w=>w.staff==s.id&&w.ws=='Not Started'&&!DONE(j)).length,0);return p?'Free, '+p+' work waiting to start':'Free'},
rat=s=>{const r=D.jobs.flatMap(j=>j.svc.filter(w=>w.staff==s.id&&w.rev).map(w=>w.rev.r));return r.length?{avg:(r.reduce((a,b)=>a+b,0)/r.length).toFixed(1),n:r.length}:null},ratT=s=>{const r=rat(s);return r?'★ '+r.avg+' ('+r.n+' reviews)':'No reviews yet'};
const mdays=m=>{const[y,mo]=m.split('-');return new Date(y,mo,0).getDate()};let MS=today().slice(0,7);
D.sadj=D.sadj||[];if(D.set.days==null)D.set.days=30;
const sdays=()=>+D.set.days||30,r2=n=>Math.round(n*100)/100,perDay=s=>r2((+s.sal||0)/sdays()),smode=s=>s.cmode||'auto',paidM=(s,m)=>D.led.some(l=>l.s==s.id&&l.t=='salary'&&l.m==m),
offDay=d=>D.set.off!==''&&D.set.off!=null&&String(new Date(d+'T00:00').getDay())==String(D.set.off),
mlabel=m=>new Date(m+'-01T00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'}),
dayDone=(s,d)=>D.sadj.some(a=>a.s==s.id&&a.day==d)||D.exc.includes(s.id+'|'+d);
function absDays(s,m){const r=[],t=today(),jd=s.joined||'0000-00-00';for(let d=1;d<=mdays(m);d++){const ds=m+'-'+String(d).padStart(2,'0');if(offDay(ds)||ds>=t||ds<jd)continue;if(!D.att.some(a=>a.s==s.id&&a.d==ds))r.push(ds)}return r}
function adj(s,m,type,kind,amt,reason,day){D.sadj.push({id:id(),s:s.id,m,d:today(),t:now(),day:day||'',type,kind,amt:r2(amt),reason,by:S?S.name:'System'})}
function syncAuto(){let ch=false;const t=today();D.staff.forEach(s=>{if(smode(s)!='auto'||!(+s.sal>0))return;const af=s.autoFrom||'0000-00-00';let m=(s.autoFrom||s.joined||t).slice(0,7);for(let k=0;k<36&&m<=t.slice(0,7);k++){if(!paidM(s,m))absDays(s,m).forEach(d=>{if(d>=af&&!dayDone(s,d)){D.sadj.push({id:id(),s:s.id,m,d:t,t:now(),day:d,type:'cut',kind:'auto',amt:perDay(s),reason:'Absent on '+fd(d),by:'System'});ch=true}});const[y,mo]=m.split('-'),nx=new Date(y,mo,1);m=nx.getFullYear()+'-'+String(nx.getMonth()+1).padStart(2,'0')}});return ch}
function salInfo(s,m){const R=D.sadj.filter(a=>a.s==s.id&&a.m==m).sort((a,b)=>(b.d+b.t).localeCompare(a.d+a.t)),cut=R.filter(a=>a.type=='cut').reduce((a,b)=>a+b.amt,0),add=R.filter(a=>a.type=='add').reduce((a,b)=>a+b.amt,0),base=+s.sal||0;return{base,per:perDay(s),days:sdays(),pres:new Set(D.att.filter(a=>a.s==s.id&&a.d.slice(0,7)==m).map(a=>a.d)).size,ab:absDays(s,m),R,cut:r2(cut),add:r2(add),pay:Math.max(0,r2(base-cut+add)),paid:paidM(s,m)}}
const salSum=m=>{const L=D.staff.filter(s=>+s.sal>0).map(s=>salInfo(s,m));return{n:L.length,base:r2(L.reduce((a,x)=>a+x.base,0)),cut:r2(L.reduce((a,x)=>a+x.cut,0)),add:r2(L.reduce((a,x)=>a+x.add,0)),pay:r2(L.reduce((a,x)=>a+x.pay,0))}};
const okMgr=()=>{if(!isO()){toast('Only the owner or a manager can cut salary');return false}return true};
const okOwner=()=>{if(!isOwner()){toast('Only the owner can change salary');return false}return true};
function setCm(i,mode){if(!okOwner())return;const s=D.staff.find(x=>x.id==i);if(!s||smode(s)==mode)return;cf(mode=='auto'?`Turn Auto Cut ON for ${s.name}? From today, each absent day cuts ${fmt(perDay(s))}.`:`Turn No Cut for ${s.name}? Absent days will not cut any salary.`,()=>{s.cmode=mode;if(mode=='auto')s.autoFrom=today();log('Salary rule '+s.name+': '+mode);save();render()})}
function setDays(n){if(!okOwner()||sdays()==n)return;cf(`Calculate salary on ${n} days? One day salary will be monthly salary / ${n}. Entries already saved keep their amount.`,()=>{D.set.days=n;log('Salary days '+n);save();render()})}
function sOpts(s,f){return absDays(s,MS).filter(f).map(d=>[d,fd(d)])}
function manualCut(i){if(!okMgr())return;const s=D.staff.find(x=>x.id==i);if(!(+s.sal>0))return toast('Set a monthly salary for this staff first');if(paidM(s,MS))return toast('Salary for '+mlabel(MS)+' is already paid');
form('Cut 1 day salary',[{n:'x',l:'',txt:`${esc(s.name)}, ${mlabel(MS)}. One day salary is ${fmt(perDay(s))} (${fmt(s.sal)} / ${sdays()} days).`},{n:'day',l:'Absent date (a date can be cut only once)',o:[['','No specific date'],...sOpts(s,d=>!D.sadj.some(a=>a.s==s.id&&a.day==d&&a.type=='cut'))]},{n:'reason',l:'Reason',v:'Absent'}],v=>{if(v.day&&D.sadj.some(a=>a.s==s.id&&a.day==v.day&&a.type=='cut'))return'This day is already cut';cf(`Cut ${fmt(perDay(s))} from ${s.name}'s salary?`,()=>{if(v.day&&D.sadj.some(a=>a.s==s.id&&a.day==v.day&&a.type=='cut'))return toast('This day is already cut');adj(s,v.day?v.day.slice(0,7):MS,'cut','manual',perDay(s),v.reason||'Manual 1 day cut',v.day);log('Manual cut '+s.name);save();render();toast('Salary cut saved')});return false})}
function manualAdd(i){if(!okOwner())return;const s=D.staff.find(x=>x.id==i);if(!(+s.sal>0))return toast('Set a monthly salary for this staff first');if(paidM(s,MS))return toast('Salary for '+mlabel(MS)+' is already paid');
form('Add 1 day salary',[{n:'x',l:'',txt:`${esc(s.name)}, ${mlabel(MS)}. ${fmt(perDay(s))} will be added to the salary. If you pick an absent date, auto cut will not apply to that day.`},{n:'day',l:'For absent date (optional)',o:[['','No specific date (extra pay)'],...sOpts(s,d=>!D.sadj.some(a=>a.s==s.id&&a.day==d&&a.type=='add'))]},{n:'reason',l:'Reason',v:'Extra day'}],v=>{cf(`Add ${fmt(perDay(s))} to ${s.name}'s salary?`,()=>{if(v.day&&D.sadj.some(a=>a.s==s.id&&a.day==v.day&&a.type=='add'))return toast('This day is already added');adj(s,v.day?v.day.slice(0,7):MS,'add','manual',perDay(s),v.reason||'Manual 1 day add',v.day);log('Manual add '+s.name);save();render();toast('Salary added')});return false})}
function customAdj(i){if(!okMgr())return;const s=D.staff.find(x=>x.id==i);if(paidM(s,MS))return toast('Salary for '+mlabel(MS)+' is already paid');
form('Custom amount',[{n:'x',l:'',txt:`${esc(s.name)}, ${mlabel(MS)}`},{n:'type',l:'Action',o:isOwner()?[['add','Add to salary'],['cut','Deduct from salary']]:[['cut','Deduct from salary']]},{n:'amt',l:'Amount (₹)',r:1,t:'number'},{n:'reason',l:'Reason',r:1}],v=>{if(!isOwner()&&v.type!='cut')return'Only the owner can add salary';if(!(v.amt>0))return'Enter an amount more than 0';if(v.type=='cut'&&v.amt>salInfo(s,MS).pay)return'Deduction is more than the salary left ('+fmt(salInfo(s,MS).pay)+')';cf(`${v.type=='add'?'Add':'Deduct'} ${fmt(v.amt)} ${v.type=='add'?'to':'from'} ${s.name}'s salary?`,()=>{adj(s,MS,v.type,'custom',v.amt,v.reason);log('Custom '+v.type+' '+s.name);save();render();toast('Saved')});return false})}
function rmAdj(rid){if(!okOwner())return;const a=D.sadj.find(x=>x.id==rid);if(!a)return;const s=D.staff.find(x=>x.id==a.s);if(paidM(s,a.m))return toast('Salary for this month is already paid, entry is locked');cf(`Remove this ${a.type=='cut'?'deduction':'extra payment'} of ${fmt(a.amt)}?`,()=>{D.sadj=D.sadj.filter(x=>x.id!=rid);if(a.type=='cut'&&a.day&&!D.exc.includes(s.id+'|'+a.day))D.exc.push(s.id+'|'+a.day);log('Salary entry removed '+s.name);save();render()},true)}
function paySal(i,m){if(!okOwner())return;const s=D.staff.find(x=>x.id==i),si=salInfo(s,m);if(si.paid)return toast('Salary for this month is already paid');cf(`Pay final salary ${fmt(si.pay)} to ${s.name} for ${mlabel(m)}? (${fmt(si.base)} - ${fmt(si.cut)} + ${fmt(si.add)}). Entries will be locked.`,()=>{D.led.push({id:id(),s:i,t:'salary',a:si.pay,d:today(),m,n:'Salary '+m+(si.cut?', deductions '+fmt(si.cut):'')+(si.add?', extra '+fmt(si.add):'')});log('Salary paid '+s.name);save();render()})}
const salCard=(s,o)=>{const si=salInfo(s,MS),md=smode(s),st=d=>{const c=D.sadj.find(a=>a.s==s.id&&a.day==d&&a.type=='cut'),ad=D.sadj.find(a=>a.s==s.id&&a.day==d&&a.type=='add');return ad&&c?'restored':c?(c.kind=='auto'?'auto cut':'cut'):ad?'added':D.exc.includes(s.id+'|'+d)?'no cut':'not cut'};
return `<h3>Salary and absence</h3><div class="card"><input type="month" value="${MS}" onchange="MS=this.value;render()">
<div class="row"><span>Monthly salary</span><b>${fmt(si.base)}</b></div><div class="row"><span>1 day salary (${fmt(si.base)} / ${si.days} days)</span><b>${fmt(si.per)}</b></div><div class="row"><span>Days present</span><span>${si.pres}</span></div><div class="row"><span>Days absent</span><b>${si.ab.length}</b></div><div class="row"><span>Absence rule</span><span class="tag ${md=='auto'?'low':'ok'}">${md=='auto'?'Auto Cut':'No Cut'}</span></div>
${si.ab.length?`<div class="m" style="margin-top:8px">Absent dates</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${si.ab.map(d=>`<span class="tag ${/cut/.test(st(d))&&st(d)!='no cut'?'low':''}">${d.slice(8)}: ${st(d)}</span>`).join('')}</div>`:''}
<hr style="border:0;border-top:1px solid var(--b);margin:10px 0"><div class="row"><span>Total deductions</span><b style="color:var(--r)">- ${fmt(si.cut)}</b></div><div class="row"><span>Extra payments</span><b style="color:var(--g)">+ ${fmt(si.add)}</b></div><div class="row" style="margin-top:6px"><b>Final salary</b><b class="big2">${fmt(si.pay)}</b></div>${si.paid?'<div style="margin-top:8px"><span class="tag ok">Salary paid, entries locked</span></div>':''}
${o?`<div class="seg" style="margin:12px 0 8px"><button class="${md=='auto'?'on':''}" onclick="setCm(${s.id},'auto')">Auto Cut</button><button class="${md=='none'?'on':''}" onclick="setCm(${s.id},'none')">No Cut</button></div>${si.paid?'':`<div class="row" style="flex-wrap:wrap;justify-content:flex-start;gap:6px"><button class="sm d" onclick="manualCut(${s.id})">Cut 1 day</button><button class="sm" style="background:var(--g)" onclick="manualAdd(${s.id})">Add 1 day</button><button class="sm s" onclick="customAdj(${s.id})">Custom amount</button></div><button style="width:100%;margin-top:10px" onclick="paySal(${s.id},MS)">Pay final salary ${fmt(si.pay)}</button>`}`:''}</div>
<h3>Salary record</h3>${si.R.map(a=>`<div class="card"><div class="row"><span><span class="tag ${a.type=='cut'?'low':'ok'}">${a.type=='cut'?'Cut':'Add'}</span> <span class="m">${a.kind=='auto'?'Auto':a.kind=='manual'?'Manual':'Custom'}</span></span><b style="color:${a.type=='cut'?'var(--r)':'var(--g)'}">${a.type=='cut'?'-':'+'} ${fmt(a.amt)}</b></div><div>${esc(a.reason)}</div><div class="m">${esc(s.name)}, ${fd(a.d)} ${ft(a.t)}, by ${esc(a.by)}</div>${o&&!si.paid?`<a class="lnk" onclick="rmAdj(${a.id})">Remove</a>`:''}</div>`).join('')||empty('No salary cuts or extra payments this month')}`};
V.mcut=()=>{const L=D.staff.filter(s=>+s.sal>0&&!s.mgr),R=D.sadj.filter(a=>a.m==MS&&a.type=='cut').sort((a,b)=>(b.d+b.t).localeCompare(a.d+a.t));return `<h2>Salary cutting</h2><div class="card"><label>Month</label><input type="month" value="${MS}" onchange="MS=this.value;render()"></div>${L.map(s=>{const si=salInfo(s,MS);return `<div class="card"><div class="row"><b>${esc(s.name)}</b><b>${fmt(si.pay)}</b></div><div class="m">Salary ${fmt(si.base)}, cut ${fmt(si.cut)}, extra ${fmt(si.add)}. 1 day ${fmt(si.per)}. Absent ${si.ab.length} days</div>${si.paid?'<div style="margin-top:6px"><span class="tag ok">Paid, locked</span></div>':`<div class="row" style="gap:6px;margin-top:8px;justify-content:flex-start;flex-wrap:wrap"><button class="sm d" onclick="manualCut(${s.id})">Cut 1 day</button><button class="sm s" onclick="customAdj(${s.id})">Custom deduction</button></div>`}</div>`}).join('')||empty('No staff with a monthly salary yet')}<h3>Cuts this month</h3>${R.map(a=>{const s=D.staff.find(x=>x.id==a.s)||{name:'?'};return `<div class="card"><div class="row"><span><b>${esc(s.name)}</b> <span class="tag low">Cut</span></span><b style="color:var(--r)">- ${fmt(a.amt)}</b></div><div>${esc(a.reason)}</div><div class="m">${fd(a.d)} ${ft(a.t)}, by ${esc(a.by)}</div></div>`}).join('')||empty('No cuts this month')}`};
V.salary=()=>{if(!isOwner())return isM()?V.mcut():V.dash();const T=salSum(MS),L=D.staff.filter(s=>+s.sal>0),R=D.sadj.filter(a=>a.m==MS).sort((a,b)=>(b.d+b.t).localeCompare(a.d+a.t));
return `<h2>Staff salary</h2><div class="card"><label>Month</label><input type="month" value="${MS}" onchange="MS=this.value;render()"><label>Salary calculation days (1 day salary = monthly salary / days)</label><div class="seg" style="margin:4px 0 0"><button class="${sdays()==26?'on':''}" onclick="setDays(26)">26 days</button><button class="${sdays()==30?'on':''}" onclick="setDays(30)">30 days</button></div></div>
<div class="grid"><div class="card kp"><div class="k">${fmt(T.base)}</div><div class="m">Total monthly salary</div></div><div class="card kp"><div class="k" style="color:var(--r)">${fmt(T.cut)}</div><div class="m">Total deductions</div></div><div class="card kp"><div class="k" style="color:var(--g)">${fmt(T.add)}</div><div class="m">Extra payments</div></div><div class="card kp"><div class="k">${fmt(T.pay)}</div><div class="m">Final salary to pay</div></div></div>
<h3>Staff</h3>${L.map(s=>{const si=salInfo(s,MS);return `<a class="card" href="#staff/${s.id}"><div class="row"><b>${esc(s.name)}</b><b>${fmt(si.pay)}</b></div><div class="m">${fmt(si.base)} - ${fmt(si.cut)} + ${fmt(si.add)}. 1 day ${fmt(si.per)}</div><div style="margin-top:4px"><span class="tag ${smode(s)=='auto'?'low':'ok'}">${smode(s)=='auto'?'Auto Cut':'No Cut'}</span> ${si.paid?'<span class="tag ok">Paid</span>':''}</div></a>`}).join('')||empty('No staff with a monthly salary yet. Add the salary in Staff, Edit.')}
<h3>All salary records</h3>${R.map(a=>{const s=D.staff.find(x=>x.id==a.s)||{name:'?'};return `<div class="card"><div class="row"><span><b>${esc(s.name)}</b> <span class="tag ${a.type=='cut'?'low':'ok'}">${a.type=='cut'?'Cut':'Add'}</span> <span class="m">${a.kind=='auto'?'Auto':a.kind=='manual'?'Manual':'Custom'}</span></span><b style="color:${a.type=='cut'?'var(--r)':'var(--g)'}">${a.type=='cut'?'-':'+'} ${fmt(a.amt)}</b></div><div>${esc(a.reason)}</div><div class="m">${fd(a.d)} ${ft(a.t)}, by ${esc(a.by)}</div></div>`}).join('')||empty('No records this month')}`};

const myAtt=()=>{const a=D.att.find(x=>x.s==S.id&&x.d==today());return `<div class="card row"><span><b>${a?(a.out?'Checked out '+ft(a.out):'Checked in '+ft(a.in)):'Not checked in'}</b><br><span class="m">Your attendance today</span></span>${a?'<span class="tag ok">Present</span>':`<button class="sm" onclick="checkIn()">${isM()?'I am present':'Check in'}</button>`}</div>`};
const SCATS=['Garage / General Mechanic','Denting','Painting','Repairing','Service Engineer','Opening Parts','Engine Work','Bumper Work','Body Work','Washing','Fitting Parts','Electrical','Other'];
const WMAP={'Minor Work':['Garage / General Mechanic','Repairing','Service Engineer'],'General Service':['Service Engineer','Garage / General Mechanic','Repairing'],'Insurance Claim':['Body Work','Denting','Painting','Bumper Work'],Denting:['Denting','Body Work','Bumper Work'],Painting:['Painting','Body Work','Bumper Work'],'Parts Replacement':['Opening Parts','Fitting Parts','Repairing','Garage / General Mechanic','Engine Work'],'Parts Change':['Opening Parts','Fitting Parts','Repairing','Garage / General Mechanic','Engine Work'],Washing:['Washing'],'Deep Washing':['Washing'],'Other Work':[]};
const scat=s=>(s.cats||[]).join(', '),rank=(s,w)=>{const m=WMAP[w]||[],r=(s.cats||[]).map(c=>m.indexOf(c)).filter(x=>x>=0);return r.length?Math.min(...r):99},match=(s,w)=>rank(s,w)<99,catTags=s=>(s.cats||[]).map(c=>`<span class="tag">${esc(c)}</span>`).join(' ');
let SC='';
const workers=()=>D.staff.filter(s=>!s.mgr),sOptFor=w=>workers().slice().sort((a,b)=>rank(a,w)-rank(b,w)).map(s=>[s.id,s.name+(match(s,w)?' (matches this work)':'')+' - '+(scat(s)||'no category')+' - '+bl(s)+' - '+ratT(s)]),lastPay=j=>{const p=D.pay.filter(x=>x.job==j.id).slice(-1)[0];return p?{a:p.a,d:p.d}:(j.lp!=null&&j.lp!==''?{a:+j.lp,d:null}:null)};
const cByName=n=>D.cust.find(c=>c.name.toLowerCase()==String(n).trim().toLowerCase()),np=p=>String(p).toUpperCase().replace(/\s/g,''),vByPlate=p=>D.veh.find(v=>v.plate==np(p)),fv=n=>document.querySelector('.ov [name='+n+']');
function ensureCust(name,phone){let c=cByName(name);if(!c){c={id:id(),name:name.trim(),phone:phone||'',email:'',addr:'',notes:''};D.cust.push(c);log('New customer '+c.name)}else if(phone&&!c.phone)c.phone=phone;return c}
function ensureVeh(plate,model,type,c){plate=np(plate);let v=vByPlate(plate);if(!v){v={id:id(),cust:c.id,plate,model,type,year:'',reg:'',added:today(),imgs:[]};D.veh.push(v);log('New vehicle '+plate)}else{v.cust=c.id;if(model)v.model=model;if(type)v.type=type}return v}
function fillC(){const c=cByName(fv('cname').value),sg=document.getElementById('sug');if(!sg)return;if(!c){sg.innerHTML='';return}const ph=fv('cphone');if(ph)ph.value=c.phone||'';const vs=D.veh.filter(v=>v.cust==c.id),last=D.jobs.find(j=>j.cust==c.id),ids=D.jobs.filter(j=>j.cust==c.id).map(j=>j.id),lpay=D.pay.filter(x=>ids.includes(x.job)).slice(-1)[0],lpE=fv('lp');if(lpE&&lpay)lpE.value=lpay.a;
sg.innerHTML=`<div class="card" style="border-left:4px solid var(--a)"><b>Returning customer: ${esc(c.name)}</b><div class="m">${last?`Last visit ${fd(last.date)}: ${esc(last.svc.map(w=>w.n).join(', '))} on ${esc(ve(last.veh).model)}`:'No previous jobs'}${lpay?`<br>Last payment ${fmt(lpay.a)} on ${fd(lpay.d)}`:''}</div>${vs.map(v=>`<button type="button" class="sm s" style="margin:6px 6px 0 0" onclick="pickV(${v.id})">${esc(v.model)} ${esc(v.plate)}</button>`).join('')}</div>`}
function pickV(i){const v=D.veh.find(x=>x.id==i);['plate','model','type','year','reg'].forEach(k=>{const e=fv(k);if(e&&v[k]!=null&&v[k]!=='')e.value=v[k]})}
function fillV(){const v=vByPlate(fv('plate').value);if(!v)return;pickV(v.id);const c=D.cust.find(x=>x.id==v.cust);if(c&&fv('cname')){fv('cname').value=c.name;fv('cphone').value=c.phone||'';fillC()}}
const CF=()=>[{n:'cname',l:'Customer name (type, saved names are suggested)',r:1,dl:D.cust.map(c=>c.name),h:'fillC()'},{n:'cphone',l:'Customer phone'},{n:'sug',info:1}];
const phOk=p=>!p||/^[0-9+\-\s]{7,15}$/.test(p);
function addVeh(c){form('Add vehicle',[...(c?[]:CF()),{n:'model',l:'Vehicle name (e.g. Toyota Fortuner)',r:1},{n:'plate',l:'Vehicle number',r:1,dl:D.veh.map(v=>v.plate),h:'fillV()'},{n:'type',l:'Vehicle type',o:['Car','SUV','Bike','Truck','Other'].map(x=>[x,x])},{n:'year',l:'Model year',t:'number'},{n:'vin',l:'VIN / Chassis Number'},{n:'fuel',l:'Fuel Type',o:[['Petrol','Petrol'],['Diesel','Diesel'],['CNG','CNG'],['Electric','Electric'],['Hybrid','Hybrid']]},{n:'odo',l:'Current Odometer / KM reading',t:'number'},{n:'reg',l:'Registration info'}],v=>{if(!phOk(v.cphone))return'Invalid phone number';v.plate=np(v.plate);if(vByPlate(v.plate))return'Vehicle number already exists';const cc=c?D.cust.find(x=>x.id==c):ensureCust(v.cname,v.cphone);D.veh.push({id:id(),cust:cc.id,plate:v.plate,model:v.model,type:v.type,year:v.year,vin:v.vin,fuel:v.fuel,odo:v.odo,reg:v.reg,added:today(),imgs:[]});log('Add vehicle '+v.plate)})}
V.veh=()=>`<h2>Vehicles</h2>${search('Search vehicle name or number')}<button onclick="addVeh()" style="width:100%">+ Add vehicle</button>${D.veh.filter(v=>hit(v.plate+v.model)).map(v=>`<a class="card row" href="#veh/${v.id}"><span><b>${esc(v.model)}</b><br><span class="plate">${esc(v.plate)}</span></span><span class="m">${esc(cu(v.cust).name)}</span></a>`).join('')||empty('No vehicles yet. Add a customer, then their vehicle.')}`;
function insUI(k,i){const j=k=='j'?getJob(i):null,v=k=='j'?D.veh.find(x=>x.id==j.veh):D.veh.find(x=>x.id==i),P=k=='j'?(j.ins=j.ins||{}):(v.ph=v.ph||{}),ex=k=='j'?(P.extra=P.extra||[]):(v.imgs=v.imgs||[]);return `<div class="slots">${SLOTS.map(([s,l])=>`<div class="slot" onclick="insPhoto('${k}',${i},'${s}')">${P[s]?`<img src="${P[s]}">`:'<span>📷</span>'}<b>${l}</b></div>`).join('')}</div><div>${ex.map(p=>`<img class="p" src="${p}">`).join('')}</div><button class="sm s" onclick="insPhoto('${k}',${i},'extra')">+ Additional photo</button>`}
function insPhoto(k,i,s){photo(d=>{let v,j=null;if(k=='j'){j=getJob(i);v=D.veh.find(x=>x.id==j.veh);j.ins=j.ins||{}}else v=D.veh.find(x=>x.id==i);v.ph=v.ph||{};if(s=='extra'){(v.imgs=v.imgs||[]).push(d);if(j)(j.ins.extra=j.ins.extra||[]).push(d)}else{v.ph[s]=d;if(j)j.ins[s]=d}},480)}
V.vehp=i=>{const v=D.veh.find(x=>x.id==i);if(!v)return empty('Not found');const js=D.jobs.filter(j=>j.veh==i),W=js.flatMap(j=>j.svc.map(w=>({j,w}))),sn=w=>(D.staff.find(x=>x.id==w.staff)||{name:'unassigned'}).name,ln=({j,w})=>`<div class="row" style="margin:5px 0"><span>${esc(w.n)} <span class="m">${esc(w.d||'')}</span><br><span class="m">${esc(sn(w))}</span></span><span class="m">${fd(j.date)}</span></div>`,grp=(t,f)=>{const a=W.filter(f);return a.length?`<h3>${t}</h3><div class="card">${a.map(ln).join('')}</div>`:''},P=js.flatMap(j=>j.parts.map(x=>({j,x}))),bj=js.filter(j=>j.inv);
return `<a href="#veh">← Vehicles</a><h2>${esc(v.model)}</h2><div class="card"><span class="plate">${esc(v.plate)}</span> <span class="m">${esc(v.type||'')} ${esc(v.year||'')}</span><br>Owner: <a href="#cust/${v.cust}">${esc(cu(v.cust).name)}</a> ${esc(cu(v.cust).phone||'')}<br><span class="m">Registration: ${esc(v.reg||'-')}. Added ${fd(v.added)}</span></div><h3>Vehicle photos</h3><div class="card">${insUI('v',i)}</div>
${grp('Denting and painting',x=>/Dent|Paint/.test(x.w.n))}${grp('Washing',x=>/Wash/.test(x.w.n))}${grp('Services and repairs',x=>!/Dent|Paint|Wash/.test(x.w.n))}${P.length?`<h3>Parts changed</h3><div class="card">${P.map(({j,x})=>`<div class="row" style="margin:5px 0"><span>${esc((D.parts.find(p=>p.id==x.pid)||{}).name||'?')} x${x.q}</span><span class="m">${fd(j.date)}</span></div>`).join('')}</div>`:''}
${bj.length?`<h3>Bills and payments</h3>${bj.map(j=>`<a class="card" href="#bill/${j.id}"><div class="row"><b>${j.inv}</b><b>${fmt(total(j))}</b></div><div class="m">${pst(j)}. ${D.pay.filter(p=>p.job==j.id).map(p=>fmt(p.a)+' on '+fd(p.d)).join(', ')||'No payments yet'}</div></a>`).join('')}`:''}
<h3>Job cards (${js.length})</h3>${js.map(carRow).join('')||empty('No service history yet')}`};
V.jobs=()=>{if(!isO())return `<h2>My work</h2>${myWork().map(({j,w})=>`<a class="card" data-s="${wc(w)}" href="#job/${j.id}"><div class="row"><b>${esc(ve(j.veh).model)}</b><span class="tag t${wc(w)}">${w.ws}</span></div><div><span class="plate">${esc(ve(j.veh).plate)}</span> <span class="m">${jn(j)}</span></div><div>${esc(w.n)}</div></a>`).join('')||empty('No work assigned to you yet.')}`;
const list=D.jobs.filter(j=>hit(jn(j)+ve(j.veh).plate+ve(j.veh).model+cu(j.cust).name+j.st));return `<h2>Job cards</h2>${search('Search job no, vehicle, number, status')}<button onclick="addJob()" style="width:100%;margin-bottom:6px">+ Open job card</button>${list.map(carRow).join('')||empty('No job cards yet. Add a customer and vehicle, then open a job card.')}`};
function addJob(){form('Open job card',[{n:'x1',l:'',txt:`Date and time are saved automatically: ${fd(today())}, ${ft(now())}`},{n:'cname',l:'Customer name (type, saved names are suggested)',r:1,dl:D.cust.map(c=>c.name),h:'fillC();jobMemRefresh()'},{n:'cphone',l:'Customer number',r:1,h:'jobMemRefresh()'},{n:'caddr',l:'Customer ka Address (ghar ka pata)'},{n:'sug',info:1},{n:'model',l:'Car name (e.g. Toyota Fortuner)',r:1},{n:'plate',l:'Car number',r:1,dl:D.veh.map(v=>v.plate),h:'fillV();jobMemRefresh()'},{n:'mem',l:'Membership Card',txt:'<label style="display:flex;gap:12px;align-items:center;border:2px solid var(--a);border-radius:14px;padding:14px;cursor:pointer"><input type="checkbox" id="jobMemToggle" onchange="jobMemToggle(this)" style="width:28px;height:28px"><span><b style="font-size:18px">Apply Membership Card</b><br><span class="m">Tick karte hi customer ke plan ke saare coupon neeche khul jayenge</span></span></label><div id="jobMemLib" style="display:none"></div>'},{n:'cats',l:'Work: tick each work, then choose which staff will do it',r:1,c:CATS,cs:w=>[['','Staff: choose later'],...sOptFor(w)]},{n:'ow',l:'Other work details'},{n:'calc',l:'Calculator',txt:'<button type="button" class="s" style="width:100%;padding:13px;font-size:17px" onclick="openCalc()">🧮 Calculator kholein</button><div id="jobLiveTotal"></div>'},{n:'est',l:'Total payment (₹) — sirf extra kaam/parts ka paisa likho, coupon ka paisa automatic judega',r:1,t:'number',h:'updateJobTotal()'},{n:'disc',l:'Discount (₹), only if you want to give one',t:'number'},{n:'adv',l:'Down payment (₹), optional',t:'number'}],v=>{if(!/^[0-9+\-\s]{7,15}$/.test(v.cphone))return'Enter a valid customer number';const dc=+v.disc||0;if(v.est<0||(v.est==0&&!(window._jobCoupons&&window._jobCoupons.length)))return'Total payment likhein — Membership coupon tick kiya hai to 0 chalega';if(dc>v.est)return'Discount cannot be more than total payment';if(v.adv>v.est-dc)return'Down payment cannot be more than total payment minus discount';const c=ensureCust(v.cname,v.cphone);if(v.caddr)c.addr=v.caddr;const q=ensureVeh(v.plate,v.model,'Car',c),sm=v.cats_staff||{};const j={id:id(),no:++D.jn,veh:q.id,cust:c.id,comp:'',adv:v.adv||0,est:v.est,st:ST[0],date:today(),time:now(),svc:v.cats.map(x=>mkW(x,x=='Other Work'?v.ow:'',0,sm[x]?+sm[x]:0)),parts:[],photos:[],notes:[],tl:[],rev:null,disc:dc,tax:D.set.gst||0,team:[],ins:{...(q.ph||{}),extra:[]}};const n=j.svc.length,each=Math.floor(v.est/n*100)/100;j.svc.forEach((w,x)=>{w.p=x?each:+(v.est-each*(n-1)).toFixed(2)});j.team=[...new Set(j.svc.map(w=>w.staff).filter(Boolean))];D.jobs.unshift(j);tl(j,'Job card opened: '+v.cats.join(', '));if(j.team.length){j.st=ST[2];tl(j,'Staff on this car: '+snames(j))}if(window._jobCoupons&&window._jobCoupons.length){const card=custCardFor(c)||(D.cards||[]).find(x=>String(x.plate||'').toUpperCase().replace(/\s+/g,'')==String(q.plate||'').toUpperCase().replace(/\s+/g,''));if(card&&cardState(card)=='Active'){window._jobCoupons.forEach(n=>{const spec=COUPONS.find(([x])=>x==n);if(spec&&couponUsed(card,n).length<spec[1]){(card.couponsUsed=card.couponsUsed||[]).push({name:n,d:today(),by:S?S.name:'',job:j.id});D.pay.push({id:id(),job:j.id,a:0,m:'Membership Card',dest:'Paid via Membership Card Coupon — '+n,by:S?S.name:'',d:today()});j.membership=true;addCouponChargeToJob(j,n)}});tl(j,'Membership coupon applied: '+window._jobCoupons.join(', '))}window._jobCoupons=[]}log('Open job '+jn(j))})}
V.job=i=>{const j=getJob(i);if(!j)return empty('Job not found or access denied');const o=isO(),v=ve(j.veh),c=cu(j.cust),k=ST.indexOf(j.st),mine=o?j.svc:j.svc.filter(w=>w.staff==S.id),TL=o?j.tl:j.tl.filter(t=>!/^(Payment|Bill|Discount)/.test(t.x));
const wcard=w=>{const s=D.staff.find(x=>x.id==w.staff),mw=o||w.staff==S.id;return `<div class="card" style="background:var(--c2)"><div class="row"><b>${esc(w.n)}</b><span class="tag t${wc(w)}">${w.ws}</span></div>${w.d?`<div class="m">${esc(w.d)}</div>`:''}<div>Staff: <b>${s?esc(s.name):'Not assigned'}</b>${o?` <a class="lnk" onclick="assignW(${j.id},${w.id})">${s?'change':'assign'}</a>`:''}${o&&s?` <span class="tag ${busy(s)?'low':'ok'}">${busy(s)?'Busy':'Free'}</span> <span class="m">${ratT(s)}</span>`:''}</div><div class="m">Started: ${w.sd?fd(w.sd)+' '+ft(w.st):'-'}<br>Completed: ${w.ed?fd(w.ed)+' '+ft(w.et):'-'}</div>${o?`<div>Labour charge: <b>${fmt(w.p)}</b> <a class="lnk" onclick="chargeW(${j.id},${w.id})">edit</a></div>`:''}<div class="row" style="flex-wrap:wrap;justify-content:flex-start;margin-top:8px">${mw&&w.ws!='Completed'?['Started','In Progress','Waiting for Parts','Completed'].filter(x=>x!=w.ws).map(x=>`<button class="sm ${x=='Completed'?'':'s'}" onclick="setWs(${j.id},${w.id},'${x}')">${x=='Started'?'Start':x=='Completed'?'Complete':x}</button>`).join(''):''}${isOwner()&&w.ws=='Completed'?(w.rev?`<span class="m">${'★'.repeat(w.rev.r)}${'☆'.repeat(5-w.rev.r)} ${esc(w.rev.x||'')}</span>`:`<button class="sm" onclick="revW(${j.id},${w.id})">Review staff</button>`):''}${o?`<a class="lnk" onclick="rmW(${j.id},${w.id})">✕ remove</a>`:''}</div></div>`};
return `<a href="#jobs">← ${o?'Job cards':'My work'}</a><h2>${jn(j)} <span class="tag t${stc(j)}">${j.closed?'Closed':j.st}</span></h2>
<div class="card"><div class="m">Vehicle name</div><div style="font:700 24px var(--fd)">${esc(v.model)}</div><span class="plate">${esc(v.plate)}</span> <span class="m">${esc(v.type||'')}</span><hr style="border:0;border-top:1px solid var(--b)"><div class="m">Opened ${fd(j.date)} at ${ft(j.time)}</div>${o?`<div>Customer: <a href="#cust/${j.cust}">${esc(c.name)}</a> ${esc(c.phone||'')}</div>${j.instr?`<div>Instructions: ${esc(j.instr)}</div>`:''}<div>Total payment: <b>${fmt(j.est||total(j))}</b>, down payment: <b>${fmt(j.adv)}</b>${j.disc>0?`, discount: <b>${fmt(j.disc)}</b>`:''}, last payment: <b>${(lp=>lp?fmt(lp.a)+(lp.d?' on '+fd(lp.d):''):'-')(lastPay(j))}</b></div>${j.exp?`<div>Expected delivery ${fd(j.exp)}</div>`:''}`:''}${j.comp?`<div>Complaint: ${esc(j.comp)}</div>`:''}${j.cond||j.odo?`<div>Condition: ${esc(j.cond||'-')}, odometer ${esc(j.odo||'-')} km</div>`:''}<div>Staff on this car: <b>${esc(snames(j)||'Not assigned yet')}</b></div></div>
${o?(j.closed?'':k==10?`<button style="width:100%" onclick="closeJob(${j.id})">Close job card</button>`:k==7?`<button style="width:100%" onclick="createBill(${j.id})">Create bill</button>`:k==8?'<div class="card m">Record the payment below to mark this job Paid.</div>':`<button style="width:100%" onclick="setSt(${j.id},'${ST[k+1]}')">Next: ${ST[k+1]}${k==6?' (final inspection)':''}</button>`)+`<label style="margin-top:10px;display:block">Set status</label><select onchange="setSt(${j.id},this.value)">${ST.map(x=>`<option ${x==j.st?'selected':''}>${x}</option>`).join('')}</select>`:''}
<h3>Vehicle photos / inspection</h3><div class="card">${insUI('j',j.id)}</div>
<h3>${o?'Work and assigned staff':'My work'}</h3>${mine.map(wcard).join('')||empty('No work here yet')}${o?`<button class="sm s" onclick="addWork(${j.id})">+ Add work</button>`:''}
${o?`<h3>Staff busy or free</h3><div class="card">${workers().map(s=>`<div class="row" style="margin:7px 0"><span><b>${esc(s.name)}</b><br><span class="m">${esc(scat(s)||'No category')}</span><br><span class="m">${esc(bl(s))}</span></span><span style="text-align:right"><span class="tag ${busy(s)?'low':'ok'}">${busy(s)?'Busy':'Free'}</span><br><span class="m">${ratT(s)}</span></span></div>`).join('')||'<span class="m">No staff added yet</span>'}</div>`:''}${isOwner()&&j.svc.some(w=>w.rev)?`<h3>Staff reviews on this car</h3>${j.svc.filter(w=>w.rev).map(w=>{const s=D.staff.find(x=>x.id==w.staff)||{name:'?'};return `<div class="card"><div class="row"><b>${esc(s.name)}</b><span>${'★'.repeat(w.rev.r)}${'☆'.repeat(5-w.rev.r)}</span></div><div>${esc(w.rev.x||'No comment')}</div><div class="m">${esc(w.n)}, ${fd(w.rev.d)}. Total rating: ${ratT(s)}</div></div>`}).join('')}`:''}
${o?`<h3>Parts, charges and bill</h3><div class="card"><button class="sm s" onclick="addPart(${j.id})">+ Part</button> <button class="sm s" onclick="addDisc(${j.id})">Discount / tax</button><hr style="border:0;border-top:1px solid var(--b)">${j.parts.map((x,n)=>`<div class="row"><span>${esc((D.parts.find(p=>p.id==x.pid)||{}).name)} x${x.q}</span><span>${fmt(x.q*x.p)} <a class="lnk" onclick="rmPart(${j.id},${n})">✕</a></span></div>`).join('')}<div class="row"><span>Labour and work charges</span><span>${fmt(svcT(j))}</span></div><div class="row"><span>Parts</span><span>${fmt(partT(j))}</span></div>${j.disc>0?`<div class="row"><span>Discount</span><span>-${fmt(j.disc)}</span></div>`:''}${j.tax>0?`<div class="row"><span>Tax ${j.tax}%</span><span>${fmt(tax(j))}</span></div>`:''}<div class="row"><b>Grand total</b><b>${fmt(total(j))}</b></div><div class="row"><span>Paid (incl. advance)</span><span>${fmt(paid(j))}</span></div><div class="row"><b>Balance due</b><b style="color:${bal(j)>0?'var(--r)':'var(--g)'}">${fmt(bal(j))}</b></div><div class="row" style="margin-top:10px"><span class="tag">${pst(j)}</span><span><button class="sm s" onclick="addPay(${j.id})">+ Payment</button> ${k>=7?(j.inv?`<a class="btn sm" href="#bill/${j.id}">View bill</a>`:`<button class="sm" onclick="createBill(${j.id})">Create bill</button>`):''}</span></div></div>`:''}
<h3>Work photos</h3><div>${j.photos.map(p=>`<img class="p" src="${p}">`).join('')}</div><button class="sm s" onclick="photo(d=>getJob(${j.id}).photos.push(d))">📷 Add work photo</button>
<h3>Timeline</h3><div class="card">${TL.map(t=>`<div class="row" style="align-items:flex-start;margin:6px 0"><span>${esc(t.x)}<br><span class="m">${esc(t.by)}</span></span><span class="m" style="text-align:right">${ft(t.t)}<br>${fd(t.d)}</span></div>`).join('')||'<span class="m">No events yet</span>'}</div>
<h3>Work notes</h3>${j.notes.map(n=>`<div class="card m">${fd(n.t)} ${esc(n.by)}: ${esc(n.x)}</div>`).join('')}<button class="sm s" onclick="addNote(${j.id})">+ Note</button>
${isOwner()?`<button class="d sm" style="margin-top:16px;display:block" onclick="delJob(${j.id})">Delete job card</button>`:''}`};
function setWs(i,wid,ws,force){const j=getJob(i);if(!j)return;const w=j.svc.find(x=>x.id==wid);if(!w)return;if(!isO()&&w.staff!=S.id)return toast('Not permitted');if(ws=='Completed'&&!w.staff&&!force){cf('No staff is assigned to this work. Complete anyway?',()=>setWs(i,wid,ws,1));return}
w.ws=ws;const k=ST.indexOf(j.st),s=D.staff.find(x=>x.id==w.staff);if(!w.sd){w.sd=today();w.st=now()}
if(ws=='Completed'){w.ed=today();w.et=now();if(w.cm==null&&s){w.cm=w.p*(s.pct/100);D.led.push({id:id(),s:s.id,t:'commission',a:w.cm,d:today(),job:j.id,w:w.id,n:jn(j)+' '+w.n})}}else{w.ed=null;w.et=null}
tl(j,`${w.n}: ${ws}${s?' ('+s.name+')':''}`);if(ws=='Started'&&k<3)j.st=ST[3];if(ws=='In Progress'&&k<4)j.st=ST[4];if(ws=='Waiting for Parts'&&k<6)j.st=ST[5];
if(j.svc.every(x=>x.ws=='Completed')&&k<6){j.st=ST[6];tl(j,'All work completed, ready for quality check')}log(jn(j)+' '+w.n+' → '+ws);save();render()}
function assignW(i,wid){if(!D.staff.length)return toast('Add staff first');const w0=getJob(i).svc.find(x=>x.id==wid);form('Assign staff to this work',[{n:'s',l:'Staff member (best category match first)',o:[['','Unassigned'],...sOptFor(w0.n)]}],v=>{const j=getJob(i),w=j.svc.find(x=>x.id==wid);w.staff=v.s?+v.s:0;if(w.staff&&ST.indexOf(j.st)<2)j.st=ST[2];tl(j,`${w.n} assigned to ${w.staff?D.staff.find(s=>s.id==w.staff).name:'nobody'}`);log('Assign '+jn(j))})}
function chargeW(i,wid){const w=getJob(i).svc.find(x=>x.id==wid);form('Labour charge',[{n:'p',l:'Charge (₹)',r:1,t:'number',v:w.p}],v=>{w.p=v.p})}
function addWork(i){form('Add work',[{n:'n',l:'Work type',o:CATS.map(x=>[x,x])},{n:'d',l:'Description'},{n:'p',l:'Labour charge (₹)',t:'number'},{n:'s',l:'Staff',o:[['','Unassigned'],...workers().map(s=>[s.id,s.name+' - '+(scat(s)||'no category')+' - '+bl(s)+' - '+ratT(s)])]}],v=>{const j=getJob(i);j.svc.push(mkW(v.n,v.d,v.p,v.s?+v.s:0));tl(j,'Work added: '+v.n);if(v.s&&ST.indexOf(j.st)<2)j.st=ST[2]})}
function rmW(i,wid){ask('Remove this work?',()=>{const j=getJob(i);j.svc=j.svc.filter(x=>x.id!=wid)})}
function revW(i,wid){form('Review staff',[{n:'r',l:'Rating',o:[[5,'★★★★★ 5'],[4,'★★★★ 4'],[3,'★★★ 3'],[2,'★★ 2'],[1,'★ 1']]},{n:'x',l:'Review / comment'}],v=>{const j=getJob(i),w=j.svc.find(x=>x.id==wid);w.rev={r:+v.r,x:v.x,d:today()};tl(j,'Staff review added: '+w.n);log('Staff review')})}
function setSt(i,st,force){const j=getJob(i);if(!j||!isO())return render();const k=ST.indexOf(st);if(k==8){toast('Use Create bill');return render()}if(k>=8&&!j.inv){toast('Create the bill first');return render()}if(k==9&&bal(j)>.005){toast('Record the payment first');return render()}
if(k==7&&!force&&!j.svc.every(w=>w.ws=='Completed')){cf('Some work is not completed. Continue?',()=>setSt(i,st,1));return render()}if(k==10&&!force&&bal(j)>.005){cf('Balance is still due. Deliver anyway?',()=>setSt(i,st,1));return render()}
j.st=st;tl(j,k==7?'Final inspection passed, work completed':st);log(jn(j)+' → '+st);save();render()}
function closeJob(i){ask('Close this job card?',()=>{const j=getJob(i);j.closed=true;tl(j,'Job card closed')})}
function createBill(i){const j=getJob(i);if(!isO()||!j)return;if(ST.indexOf(j.st)<7)return toast('Complete the work and final inspection first');if(total(j)<=0)return toast('Add labour charges or parts first');if(!j.inv){D.in++;j.inv='INV-'+String(D.in).padStart(6,'0');j.invd=today();tl(j,'Bill created '+j.inv)}if(ST.indexOf(j.st)<8)j.st=ST[8];if(bal(j)<=.005&&ST.indexOf(j.st)<9)j.st=ST[9];log('Bill '+j.inv);save();location.hash='#bill/'+i}
const rupWords=n=>{n=Math.round((+n||0)*100)/100;const r=Math.floor(n),p=Math.round((n-r)*100);const o=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],t=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];const two=x=>x<20?o[x]:t[Math.floor(x/10)]+(x%10?' '+o[x%10]:''),three=x=>(x>=100?o[Math.floor(x/100)]+' Hundred'+(x%100?' ':''):'')+(x%100?two(x%100):'');const w=x=>{if(x==0)return 'Zero';const a=[],cr=Math.floor(x/1e7);x%=1e7;const lk=Math.floor(x/1e5);x%=1e5;const th=Math.floor(x/1e3);x%=1e3;if(cr)a.push(three(cr)+' Crore');if(lk)a.push(two(lk)+' Lakh');if(th)a.push(two(th)+' Thousand');if(x)a.push(three(x));return a.join(' ')};return 'Rupees '+w(r)+(p?' and '+two(p)+' Paise':'')+' Only'};
const TERMS=['Goods and services once sold will not be taken back or exchanged.','Please check the vehicle and your belongings before taking delivery.','The balance amount is to be paid in full at the time of delivery.','Parts warranty is as given by the part maker. Labour is not covered for misuse or accident.','All disputes are subject to Ranchi jurisdiction.'];
const BM=j=>{const v=ve(j.veh),c=cu(j.cust),L=[];j.svc.forEach(w=>L.push({n:w.n,d:w.d||'',q:1,r:w.p,a:w.p,k:'Work'}));j.parts.forEach(p=>{L.push({n:(D.parts.find(q=>q.id==p.pid)||{}).name||'Part',d:'',q:p.q,r:p.p,a:p.q*p.p,k:'Part'})});const gross=svcT(j)+partT(j),disc=+j.disc||0,taxable=gross-disc,tp=+j.tax||0,tx=taxable*tp/100,tot=taxable+tx,pd=paid(j),bl=tot-pd,ps=pst(j);return{v,c,L,gross,disc,taxable,tp,half:tp/2,cg:tx/2,tx,tot,pd,bl,ps,psT:ps=='Paid'?'Fully paid':ps=='Partially Paid'?'Part payment received':'Payment pending',words:rupWords(tot),title:tp>0?'TAX INVOICE':'INVOICE'}};
V.bill=i=>{const j=D.jobs.find(x=>x.id==i);if(!j||!j.inv)return empty('No bill yet');const B=BM(j),W=D.set,ad=(!W.addr||W.addr==SHOP.addr)?SHOP.lines.map(esc).join('<br>'):esc(W.addr),kv=(k,v)=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`,c=B.c,v=B.v;
return `<div class="row noprint" style="flex-wrap:wrap"><a href="#job/${j.id}">← Job card</a><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="sm s" onclick="dlBill(${j.id},this)">Download PDF</button><a class="btn sm s" style="color:var(--t)" target="_blank" rel="noopener" href="${waLink(j)}">WhatsApp</a><button class="sm" onclick="sharePdf(${j.id},this)">Share PDF</button><button class="sm s" onclick="shareBill(${j.id})">Share text</button></span></div>
<div class="card inv tin">${WM()}<div class="th"><img src="${WMI}" alt="Craft Motors"><div class="ta">${ad}<br>Phone: ${esc(W.phone||SHOP.phone)}<br><b>GSTIN: ${esc(GSTIN())}</b></div></div>
<div class="tt">${B.title}</div>
<div class="tg"><div>${kv('Invoice no.',esc(j.inv))}${kv('Invoice date',fd(j.invd))}${kv('Job card no.',esc(jn(j)))}${kv('Payment',B.psT)}</div><div>${kv('Customer',esc(c.name))}${kv('Phone',esc(c.phone||'-'))}${kv('Vehicle',esc(v.model)+(v.year?' ('+esc(v.year)+')':''))}${kv('Vehicle no.',`<span class="plate">${esc(v.plate)}</span>`)}</div></div>
<div class="sc2"><table class="it"><thead><tr><th>#</th><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${B.L.map((x,k)=>`<tr><td>${k+1}</td><td class="l">${esc(x.n)}${x.d?`<br><span class="m">${esc(x.d)}</span>`:''}</td><td>${x.q}</td><td>${fmt(x.r)}</td><td>${fmt(x.a)}</td></tr>`).join('')}</tbody></table></div>
<table class="tz">${(B.disc>0||B.tp>0)?`<tr><td>Total before discount</td><td>${fmt(B.gross)}</td></tr>`:''}${B.disc>0?`<tr><td>Discount</td><td>- ${fmt(B.disc)}</td></tr><tr><td>${B.tp>0?'Taxable value':'After discount'}</td><td>${fmt(B.taxable)}</td></tr>`:B.tp>0?`<tr><td>Taxable value</td><td>${fmt(B.taxable)}</td></tr>`:''}${B.tp>0?`<tr><td>CGST ${B.half}%</td><td>${fmt(B.cg)}</td></tr><tr><td>SGST ${B.half}%</td><td>${fmt(B.cg)}</td></tr>`:''}<tr class="gt"><td>Total bill</td><td>${fmt(B.tot)}</td></tr><tr><td>Amount paid</td><td>${fmt(B.pd)}</td></tr><tr class="bl"><td>Balance to pay</td><td style="color:${B.bl>0.005?'#c42b20':'#15803d'}">${fmt(Math.max(0,B.bl))}</td></tr></table>
<div class="tw"><span class="m">Amount in words</span><br><b>${esc(B.words)}</b></div>
<div class="tc"><b>Terms and conditions</b><ol>${TERMS.map(t=>'<li>'+esc(t)+'</li>').join('')}</ol></div>
<div class="row" style="align-items:flex-end;margin-top:18px"><div class="sg0"><div class="m" style="border-top:1px solid #bbb;padding-top:3px;margin-top:52px">Customer signature</div></div><div style="text-align:center"><img src="${SIG}" alt="Signature" style="height:58px;border-radius:0;display:block;margin:0 auto"><div class="m" style="border-top:1px solid #bbb;padding-top:3px">Authorised signatory<br>For Craft Motors</div></div></div><div class="m" style="text-align:center;margin-top:14px">Thank you for choosing Craft Motors</div></div>`};
const billText=j=>{const v=ve(j.veh);return `Craft Motors invoice ${j.inv}\nGSTIN: ${GSTIN()}\n${v.model} ${v.plate}\nDate: ${fd(j.invd)}\nTotal ${fmt(total(j))}, paid ${fmt(paid(j))}, balance ${fmt(bal(j))} (${pst(j)})`};
const waLink=j=>{const ph=(cu(j.cust).phone||'').replace(/\D/g,'');return 'https://wa.me/'+(ph.length==10?'91'+ph:ph)+'?text='+encodeURIComponent(billText(j))};
function txtModal(t){const o=document.createElement('div');o.className='ov';o.innerHTML=`<div><h2>Share bill</h2><textarea id="tx" rows="6" readonly>${esc(t)}</textarea><div class="row"><button class="s" id="cl" style="flex:1">Close</button><button id="cp" style="flex:1">Copy text</button></div></div>`;document.body.appendChild(o);o.querySelector('#cl').onclick=()=>o.remove();o.querySelector('#cp').onclick=()=>{const ta=o.querySelector('#tx');ta.select();const ok=()=>toast('Copied');try{navigator.clipboard.writeText(t).then(ok,()=>{document.execCommand('copy');ok()})}catch(e){try{document.execCommand('copy');ok()}catch(e2){toast('Select the text and copy it')}}}}
function shareBill(i){const j=D.jobs.find(x=>x.id==i),t=billText(j);try{if(navigator.share)navigator.share({title:j.inv,text:t}).catch(()=>txtModal(t));else txtModal(t)}catch(e){txtModal(t)}}
const loadImg=s=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=s});
const b64b=u=>{const s=atob(u.split(',')[1]),a=new Uint8Array(s.length);for(let k=0;k<s.length;k++)a[k]=s.charCodeAt(k);return a};
function pdfFrom(jp,w,h){const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=b=>{if(typeof b=='string')b=enc.encode(b);parts.push(b);len+=b.length},obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
push('%PDF-1.4\n');const N=jp.length;obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids ['+jp.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] /Count '+N+' >>');
jp.forEach((b,i)=>{const p=3+3*i,cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(p,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(p+2)+' 0 R >> >> /Contents '+(p+1)+' 0 R >>');obj(p+1,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');offs[p+2]=len;push((p+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream\n');push(b);push('\nendstream\nendobj\n')});
const xr=len,tot=3*N+3;push('xref\n0 '+tot+'\n0000000000 65535 f \n');for(let n=1;n<tot;n++)push(String(offs[n]).padStart(10,'0')+' 00000 n \n');push('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
const out=new Uint8Array(len);let o=0;parts.forEach(b=>{out.set(b,o);o+=b.length});return out}
async function makeBillPdf(j){try{await document.fonts.ready}catch(e){}
const W=794,H=1123,S=2,M=40,R=W-M,FD="'Barlow Semi Condensed','Barlow',system-ui,sans-serif",FB="'Barlow',system-ui,sans-serif",RED='#d93a2f',INK='#15171c',MUT='#6b7280',LNC='#cfd3da',SHD='#f1f2f5',B=BM(j),v=B.v,c=B.c;
const [lg,sg]=await Promise.all([loadImg(WMI),loadImg(SIG)]);const NP=4,tall=document.createElement('canvas');tall.width=W*S;tall.height=H*NP*S;const x=tall.getContext('2d');x.scale(S,S);let y=0;
const T=(t,px,py,o={})=>{x.font=(o.w||400)+' '+(o.s||14)+'px '+(o.f||FB);x.fillStyle=o.c||INK;x.textAlign=o.a||'left';let s=String(t);if(o.mw){while(x.measureText(s).width>o.mw&&s.length>1)s=s.slice(0,-1);if(s!=String(t))s=s.slice(0,-1)+'...'}x.fillText(s,px,py)};
const WR=(t,mw,s,w)=>{x.font=(w||400)+' '+s+'px '+FB;const out=[];let cur='';String(t).split(/\s+/).forEach(wd=>{const nx=cur?cur+' '+wd:wd;if(x.measureText(nx).width>mw&&cur){out.push(cur);cur=wd}else cur=nx});if(cur)out.push(cur);return out.length?out:['']};
const LN=(x1,y1,x2,y2,col)=>{x.strokeStyle=col||LNC;x.lineWidth=1;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()},RC=(a,b,w,h,f,s)=>{if(f){x.fillStyle=f;x.fillRect(a,b,w,h)}if(s){x.strokeStyle=s;x.lineWidth=1;x.strokeRect(a,b,w,h)}};
const chk=hh=>{if((y%H)+hh>H-46)y=(Math.floor(y/H)+1)*H+40};
const lw=150,lh=lw*lg.height/lg.width;x.drawImage(lg,M,30,lw,lh);
const ad=(!D.set.addr||D.set.addr==SHOP.addr)?SHOP.lines:WR(D.set.addr,300,13),sl=[...ad,'Phone: '+(D.set.phone||SHOP.phone)];sl.forEach((t,k)=>T(t,R,44+k*17,{s:13,c:MUT,a:'right'}));T('GSTIN: '+GSTIN(),R,44+sl.length*17,{s:14,w:700,a:'right'});
y=Math.max(30+lh,44+(sl.length+1)*17)+16;
RC(M,y,W-2*M,34,RED);T(B.title,W/2,y+23,{s:19,w:700,f:FD,c:'#fff',a:'center'});y+=34;
const side=(rows,cw)=>{const o=[];rows.forEach(r=>{const ls=WR(r[1],cw,14,600).slice(0,3);o.push([r[0],ls])});return o};
const L1=side([['Invoice no.',j.inv],['Invoice date',fd(j.invd)],['Job card no.',jn(j)],['Payment',B.psT]],170),R1=side([['Customer',c.name],['Phone',c.phone||'-'],['Vehicle',v.model+(v.year?' ('+v.year+')':'')],['Vehicle no.',v.plate]],205);
const hgt=a=>a.reduce((s,r)=>s+r[1].length*17+8,0),bh=Math.max(hgt(L1),hgt(R1))+14;chk(bh+20);
RC(M,y,W-2*M,bh,null,LNC);LN(M+W/2-M-30,y,M+W/2-M-30,y+bh);const dx=M+W/2-M-30;
const draw=(a,px,cw)=>{let yy=y+20;a.forEach(r=>{T(r[0],px,yy-2,{s:11,c:MUT});r[1].forEach((t,k)=>T(t,px+(cw==170?88:78),yy+k*17-2,{s:14,w:600}));yy+=r[1].length*17+8})};draw(L1,M+12,170);draw(R1,dx+12,205);y+=bh+14;
const cQ=R-222,cR=R-128,cA=R-12;chk(70);RC(M,y,W-2*M,28,SHD,LNC);T('#',M+10,y+19,{s:12,w:700,c:MUT});T('Description',M+34,y+19,{s:12,w:700,c:MUT});T('Qty',cQ,y+19,{s:12,w:700,c:MUT,a:'right'});T('Rate',cR,y+19,{s:12,w:700,c:MUT,a:'right'});T('Amount',cA,y+19,{s:12,w:700,c:MUT,a:'right'});y+=28;
B.L.forEach((it,k)=>{const dl=WR(it.n,R-M-34-250,15,500).slice(0,2),dd=it.d?WR(it.d,R-M-34-250,12).slice(0,2):[],rh=Math.max(34,dl.length*18+dd.length*15+16);chk(rh);T(k+1,M+10,y+22,{s:14,c:MUT});dl.forEach((t,m)=>T(t,M+34,y+22+m*18,{s:15,w:500}));dd.forEach((t,m)=>T(t,M+34,y+22+dl.length*18+m*15-2,{s:12,c:MUT}));T(it.q,cQ,y+22,{s:14,a:'right'});T(fmt(it.r),cR,y+22,{s:14,a:'right'});T(fmt(it.a),cA,y+22,{s:15,w:600,a:'right'});y+=rh;LN(M,y,R,y)});
y+=16;const rows=[...((B.disc>0||B.tp>0)?[['Total before discount',fmt(B.gross)]]:[]),...(B.disc>0?[['Discount','- '+fmt(B.disc)]]:[]),...((B.disc>0||B.tp>0)?[[B.tp>0?'Taxable value':'After discount',fmt(B.taxable)]]:[]),...(B.tp>0?[['CGST '+B.half+'%',fmt(B.cg)],['SGST '+B.half+'%',fmt(B.cg)]]:[])];
const wl=WR(B.words,300,14,600),th=rows.length*24+86+Math.max(0,wl.length*18-70);chk(Math.max(th,150));const tx0=W-M-290;
T('Amount in words',M,y+14,{s:11,c:MUT});wl.forEach((t,k)=>T(t,M,y+34+k*18,{s:14,w:600}));T(B.psT,M,y+34+wl.length*18+14,{s:14,w:700,c:B.ps=='Paid'?'#15803d':MUT});
rows.forEach(r=>{T(r[0],tx0,y+14,{s:14,c:MUT});T(r[1],R,y+14,{s:14,a:'right'});y+=24});
RC(tx0-8,y+2,298,40,SHD);T('Total bill',tx0,y+28,{s:17,w:700});T(fmt(B.tot),R,y+30,{s:24,w:700,f:FD,a:'right'});y+=52;
T('Amount paid',tx0,y+10,{s:14,c:MUT});T(fmt(B.pd),R,y+10,{s:15,w:600,a:'right'});y+=28;const bb=B.bl>.005;T('Balance to pay',tx0,y+10,{s:16,w:700});T(fmt(Math.max(0,B.bl)),R,y+12,{s:22,w:700,f:FD,a:'right',c:bb?'#c42b20':'#15803d'});y+=46;
const tl=[];TERMS.forEach((t,k)=>WR((k+1)+'. '+t,W-2*M,11).forEach((q,m)=>tl.push(m?'    '+q:q)));chk(tl.length*15+40+120);
T('Terms and conditions',M,y,{s:12,w:700});y+=8;tl.forEach(t=>{y+=15;T(t,M,y,{s:11,c:MUT})});y+=30;
const sw=150,sh=sw*sg.height/sg.width;chk(sh+60);LN(M,y+sh,M+190,y+sh,'#9aa0ab');T('Customer signature',M,y+sh+16,{s:12,c:MUT});x.drawImage(sg,R-sw,y,sw,sh);LN(R-190,y+sh,R,y+sh,'#9aa0ab');T('Authorised signatory',R-95,y+sh+16,{s:12,c:MUT,a:'center'});T('For Craft Motors',R-95,y+sh+31,{s:12,c:MUT,a:'center'});y+=sh+52;T('Thank you for choosing Craft Motors',W/2,y,{s:13,c:MUT,a:'center'});y+=24;
const pages=Math.min(NP,Math.max(1,Math.ceil(y/H))),jp=[];LASTPG=[];
for(let p=0;p<pages;p++){const pc=document.createElement('canvas');pc.width=W*S;pc.height=H*S;const q=pc.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,pc.width,pc.height);q.globalAlpha=.1;const ww=580,wh=ww*lg.height/lg.width;q.drawImage(lg,(W-ww)/2*S,(H-wh)/2*S,ww*S,wh*S);q.globalAlpha=1;q.drawImage(tall,0,p*H*S,W*S,H*S,0,0,W*S,H*S);{const du=pc.toDataURL('image/jpeg',.93);LASTPG.push(du);jp.push(b64b(du))}}
return pdfFrom(jp,W*S,H*S)}
async function sharePdf(i,btn){const j=D.jobs.find(x=>x.id==i);if(!j)return;btnBusy(btn,1,'Making PDF...');try{let pdf;try{pdf=await makeBillPdf(j)}catch(e){return toast('Could not draw the bill: '+((e&&e.message)||'unknown error'))}if(!pdfOk(pdf))return toast('The PDF file was not built correctly. Please try again.');const r=await pdfShare(pdf,pdfName(j));if(r=='shared'||r=='cancel')return;pdfModal(pdf,pdfName(j))}finally{btnBusy(btn,0)}}
let LASTPG=[];const getDl=async()=>{try{if(!window.claude||!claude.use)return null;return await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),2500))])}catch(e){return null}};
const btnBusy=(b,on,t)=>{if(!b)return;if(on){b.dataset.t=b.textContent;b.disabled=true;b.textContent=t}else{b.disabled=false;b.textContent=b.dataset.t||b.textContent}};
const pdfName=j=>'CraftMotors_'+j.inv+'.pdf';
const pdfOk=b=>b&&b.length>1500&&String.fromCharCode(b[0],b[1],b[2],b[3],b[4])=='%PDF-'&&String.fromCharCode.apply(null,b.subarray(b.length-8)).includes('%%EOF');
async function nativeSave(pdf,nm,mode){let b64='';for(let i=0;i<pdf.length;i+=8192)b64+=String.fromCharCode.apply(null,pdf.subarray(i,i+8192));b64=btoa(b64);const w=window,fn=mode=='share'?'sharePdf':'savePdf';
try{const C=w.Capacitor&&w.Capacitor.Plugins;if(C&&C.Filesystem){const r=await C.Filesystem.writeFile({path:nm,data:b64,directory:'DOCUMENTS'});if(mode=='share'&&C.Share)await C.Share.share({title:nm,url:r.uri});return 'capacitor'}}catch(e){}
try{const N=w.CraftNative;if(N&&typeof N[fn]=='function'){await N[fn](nm,b64);return 'native'}}catch(e){}
try{if(w.ReactNativeWebView&&w.ReactNativeWebView.postMessage){w.ReactNativeWebView.postMessage(JSON.stringify({type:'craft-pdf',mode,name:nm,mime:'application/pdf',base64:b64}));return 'rn'}}catch(e){}
return ''}
async function devCheck(pdf,nm){const w=window,ua=navigator.userAgent,L=[];const yn=x=>x?'yes':'no';
let blobOk='no';try{const u=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));const r=await fetch(u);const b=await r.blob();blobOk=yn(b.size==pdf.length&&b.type=='application/pdf');URL.revokeObjectURL(u)}catch(e){blobOk='no ('+((e&&e.message)||'blocked')+')'}
let canShareFiles='no';try{canShareFiles=yn(navigator.canShare&&navigator.canShare({files:[new File([pdf],nm,{type:'application/pdf'})]}))}catch(e){}
const bridges=['Android','AndroidInterface','AndroidBridge','NativeBridge','JSInterface','AppInventor','CraftNative','ReactNativeWebView','Capacitor','cordova','flutter_inappwebview','__TAURI__'].filter(k=>{try{return w[k]!==undefined}catch(e){return false}});
let mh=[];try{mh=Object.keys((w.webkit&&w.webkit.messageHandlers)||{})}catch(e){}
const wv=/Android/.test(ua)&&(/; wv\)/.test(ua)||(/Version\/[\d.]+/.test(ua)&&/Chrome\//.test(ua)))?'Android WebView (likely)':/iPhone|iPad/.test(ua)&&!/Safari\//.test(ua)?'iOS WebView (likely)':'regular browser (likely)';
L.push('Address type: '+location.protocol+'//'+(location.host||'(none)'));L.push('Runtime guess: '+wv);L.push('Secure context: '+yn(w.isSecureContext));L.push('PDF: '+nm+', '+pdf.length+' bytes, valid '+yn(pdfOk(pdf)));L.push('Blob/object URL readable: '+blobOk);L.push('Share files: '+canShareFiles+' (navigator.share '+yn(navigator.share)+')');L.push('Save-file dialog: '+yn(w.showSaveFilePicker));L.push('Print: '+yn(w.print));L.push('App bridges found: '+(bridges.length?bridges.join(', '):'none')+(mh.length?'; iOS handlers: '+mh.join(', '):''));L.push('Browser: '+ua);return L.join('\n')}
async function pdfSave(pdf,nm,picker){if(await nativeSave(pdf,nm,'save'))return 'native';const blob=new Blob([pdf],{type:'application/pdf'});
if(picker&&window.showSaveFilePicker){try{const h=await showSaveFilePicker({suggestedName:nm,types:[{description:'PDF',accept:{'application/pdf':['.pdf']}}]}),w=await h.createWritable();await w.write(blob);await w.close();return 'picker'}catch(e){if(e&&e.name=='AbortError')return 'cancel'}}
const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=nm;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),180000);return 'anchor'}
async function pdfShare(pdf,nm){if(await nativeSave(pdf,nm,'share'))return 'shared';try{const f=new File([pdf],nm,{type:'application/pdf'});if(!(navigator.canShare&&navigator.canShare({files:[f]})))return 'unsupported';await navigator.share({files:[f],title:nm});return 'shared'}catch(e){return e&&e.name=='AbortError'?'cancel':'unsupported'}}
function pdfModal(pdf,nm){const o=document.createElement('div');o.className='ov ctr noprint';const u=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));
o.innerHTML=`<div><h2>Bill PDF is ready</h2><p class="m">${esc(nm)} · ${Math.round(pdf.length/1024)} KB · PDF file</p><button id="sv" style="width:100%;margin-bottom:8px">Save PDF</button><button id="sh" style="width:100%;margin-bottom:8px">Share PDF</button><a class="btn s" id="op" target="_blank" rel="noopener" href="${u}" style="display:block;margin-bottom:8px;color:var(--t)">Open PDF</a><button class="s" id="pr" style="width:100%;margin-bottom:8px">Print / Save as PDF</button><div class="m" id="st" style="margin-bottom:8px"></div><button class="s" id="dg" style="width:100%;margin-bottom:8px">Device check</button><textarea id="dgt" rows="9" readonly hidden style="font-size:12px"></textarea><button class="s" id="vw" style="width:100%;margin-bottom:8px">View bill as pictures</button><div id="pics"></div><button class="s" id="cl" style="width:100%">Close</button></div>`;document.body.appendChild(o);
const q=x=>o.querySelector(x),st=t=>{q('#st').textContent=t};
q('#cl').onclick=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(u),180000)};
q('#sv').onclick=async()=>{try{const r=await pdfSave(pdf,nm,true);st(r=='cancel'?'Save cancelled.':r=='native'?'Sent to the app to save.':'Save started. If no file appears in Downloads, tap Share PDF or Print / Save as PDF.')}catch(e){st('Could not save: '+((e&&e.message)||'blocked'))}};
q('#sh').onclick=async()=>{const r=await pdfShare(pdf,nm);st(r=='unsupported'?'Sharing files is not supported on this device or app. Try Save PDF or Print / Save as PDF, or tap Device check and send me the result.':r=='cancel'?'Share cancelled.':'Shared.')};
q('#pr').onclick=()=>{if(o._p)return;o._p=1;try{o.style.display='none';setTimeout(()=>{try{window.print()}catch(e){st('Printing is not supported here.')}o.style.display='';o._p=0},50)}catch(e){st('Printing is not supported here.')}};
q('#dg').onclick=async()=>{const t=q('#dgt');t.hidden=false;t.value='Checking...';t.value=await devCheck(pdf,nm);t.select()};
q('#vw').onclick=()=>{q('#pics').innerHTML='<p class="m">Press and hold a page, then choose Save image or Share.</p>'+LASTPG.map(x=>`<img src="${x}" alt="Bill page" style="width:100%;border:1px solid var(--b);margin-bottom:8px;border-radius:0">`).join('')}}
async function dlBill(i,btn){const j=D.jobs.find(x=>x.id==i);if(!j)return;btnBusy(btn,1,'Making PDF...');try{let pdf;try{pdf=await makeBillPdf(j)}catch(e){return toast('Could not draw the bill: '+((e&&e.message)||'unknown error'))}
if(!pdfOk(pdf))return toast('The PDF file was not built correctly. Please try again.');const nm=pdfName(j),d=await getDl();
if(d){try{await d.save({filename:nm,data:pdf});return toast('Bill PDF saved')}catch(e){if(e&&e.code=='declined')return toast('Download cancelled')}}
try{await pdfSave(pdf,nm,false)}catch(e){}pdfModal(pdf,nm)}finally{btnBusy(btn,0)}}
function addPart(i){if(!D.parts.length)return toast('Add inventory parts first');form('Add part',[{n:'pid',l:'Part',r:1,o:D.parts.map(p=>[p.id,`${p.name} (stock ${p.st})`])},{n:'q',l:'Quantity',r:1,t:'number'}],v=>{const p=D.parts.find(x=>x.id==v.pid);if(v.q<=0||v.q>p.st)return'Insufficient stock';p.st-=v.q;const j=getJob(i);j.parts.push({pid:p.id,q:v.q,p:p.price});tl(j,'Part added: '+p.name+' x'+v.q);log('Use part '+p.name)})}
function rmPart(i,k){ask('Remove part and restore stock?',()=>{const x=getJob(i).parts.splice(k,1)[0];D.parts.find(p=>p.id==x.pid).st+=x.q})}
function addDisc(i){const j=getJob(i);form('Discount and tax',[{n:'disc',l:'Discount (₹)',t:'number',v:j.disc},{n:'tax',l:'Tax / GST %',t:'number',v:j.tax}],v=>{if(v.tax>100)return'Tax max 100%';j.disc=v.disc||0;j.tax=v.tax||0})}
function addPay(i){form('Record payment',[{n:'a',l:'Amount (₹)',r:1,t:'number'},{n:'m',l:'Method',o:[['Cash','Cash'],['UPI','UPI'],['Card','Card'],['Bank transfer','Bank transfer']]}],v=>{const j=getJob(i);if(v.a<=0||v.a>bal(j)+.001)return'Amount must be between 0 and balance '+fmt(bal(j));D.pay.push({id:id(),job:i,a:v.a,m:v.m,d:today()});tl(j,'Payment received '+fmt(v.a));if(bal(j)<=.005&&j.inv&&ST.indexOf(j.st)==8){j.st=ST[9];tl(j,'Payment complete, marked Paid')}log('Payment '+fmt(v.a))})}
function addNote(i){form('Work note',[{n:'x',l:'Note',r:1,t:'area'}],v=>{const j=getJob(i);j.notes.push({t:today(),by:S.name,x:v.x});tl(j,'Note: '+v.x.slice(0,40))})}
function delJob(i){if(!isOwner())return;ask('Delete job card? Parts return to stock.',()=>{const j=getJob(i);j.parts.forEach(x=>D.parts.find(p=>p.id==x.pid).st+=x.q);D.jobs=D.jobs.filter(x=>x.id!=i);D.led=D.led.filter(l=>l.job!=i);D.pay=D.pay.filter(p=>p.job!=i);location.hash='#jobs'})}
V.cars=()=>{const q=F.q.toLowerCase(),vs=q?D.veh.filter(v=>v.plate.toLowerCase().includes(q)||v.model.toLowerCase().includes(q)):[],js=D.jobs.filter(j=>(F.mode=='all'||inR(j.date)||j.tl.some(t=>inR(t.d)))&&(!q||ve(j.veh).plate.toLowerCase().includes(q)));
let chips='';if(F.mode=='month'){const[y,m]=F.month.split('-'),n=new Date(y,m,0).getDate();chips=`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${Array.from({length:n},(_,x)=>{const d=F.month+'-'+String(x+1).padStart(2,'0'),c=D.jobs.filter(j=>j.date==d).length;return `<button class="sm ${c?'':'s'}" onclick="F.mode='day';F.day='${d}';render()">${String(x+1).padStart(2,'0')}${c?' ('+c+')':''}</button>`}).join('')}</div>`}
return `<h2>${F.mode=='today'&&!q?"Today's cars":'Cars'}</h2><input id="q" placeholder="Search vehicle number" value="${esc(F.q)}" oninput="F.q=this.value;render(1)" style="text-transform:uppercase">${fbar()}${chips}${vs.length?`<h3>Matching vehicles</h3>${vs.map(v=>`<a class="card row" href="#veh/${v.id}"><span><b>${esc(v.model)}</b><br><span class="plate">${esc(v.plate)}</span></span><span class="m">${D.jobs.filter(j=>j.veh==v.id).length} jobs, full history</span></a>`).join('')}`:''}<h3>Job cards (${js.length})</h3>${js.map(carRow).join('')||empty('No cars in this period. Try another date or search a vehicle number.')}<a href="#veh">All vehicle records</a>`};
V.attn=()=>{const mine=isM()?myAtt():'';const l=D.att.filter(a=>inR(a.d)&&(!F.staff||a.s==F.staff)).slice().reverse();return `<h2>Attendance</h2>${mine}${fbar(1)}${l.map(a=>attRow(a,1)).join('')||empty('No attendance in this period.')}`};
V.earn=()=>{const rows=D.staff.filter(s=>!F.staff||s.id==F.staff).map(s=>{const L=led(s.id).filter(l=>inR(l.d)),f=t=>L.filter(l=>l.t==t).reduce((a,l)=>a+l.a,0),ent=L.filter(l=>l.t=='commission'),js=[...new Set(ent.map(l=>l.job))].map(x=>D.jobs.find(j=>j.id==x)).filter(Boolean),lab=ent.reduce((a,l)=>{const j=D.jobs.find(x=>x.id==l.job),w=j&&j.svc.find(x=>x.id==l.w);return a+(w?w.p:j?svcT(j):0)},0);return{s,js,com:f('commission'),net:f('commission')+f('bonus')+f('salary')-f('advance')-f('deduction'),lab,cars:new Set(js.map(j=>j.veh)).size}});return `<h2>Staff earnings</h2>${fbar(1)}<div class="hero"${HB()}><div class="m2">Total earned in this period</div><div class="big">${fmt(rows.reduce((a,r)=>a+r.net,0))}</div></div>${rows.map(r=>`<a class="card" href="#staff/${r.s.id}"><div class="row"><b>${esc(r.s.name)}</b><b>${fmt(r.net)}</b></div><div class="m">${r.js.length} job cards, ${r.cars} cars, work value ${fmt(r.lab)}, commission ${fmt(r.com)}</div></a>`).join('')||empty('No staff yet')}`};
V.pay=()=>{const bl=D.jobs.filter(j=>total(j)>0),pn=bl.filter(j=>pst(j)!='Paid'),pd=bl.filter(j=>pst(j)=='Paid'),row=j=>`<a class="card row" href="#job/${j.id}"><span>${jn(j)} ${esc(ve(j.veh).model)}<br><span class="m">${esc(cu(j.cust).name)}, ${pst(j)}</span></span><b>${fmt(pst(j)=='Paid'?total(j):bal(j))}</b></a>`;return `<h2>Payments</h2><h3>Pending (${pn.length})</h3>${pn.map(row).join('')||empty('No pending payments')}<h3>Completed (${pd.length})</h3>${pd.map(row).join('')||empty('No completed payments')}<h3>Payment history</h3>${D.pay.slice().reverse().map(p=>{const j=D.jobs.find(x=>x.id==p.job);return `<div class="card row"><span>${j?jn(j):'?'}, ${p.m}<br><span class="m">${fd(p.d)}</span></span><b>${fmt(p.a)}</b></div>`}).join('')||empty('No payments recorded')}`};
V.staff=()=>{const L=D.staff.filter(s=>!SC||(s.cats||[]).includes(SC));return `<h2>Staff</h2><button onclick="addStaff()" style="width:100%">+ Add staff</button><label style="display:block;margin-top:10px">Show staff by category</label><select onchange="SC=this.value;render()"><option value="">All categories</option>${SCATS.map(c=>`<option ${SC==c?'selected':''}>${esc(c)}</option>`).join('')}</select>${L.map(s=>`<a class="card row" href="#staff/${s.id}" style="text-decoration:none;color:inherit"><span>${esc(s.name)} <span class="tag ${busy(s)?'low':'ok'}">${busy(s)?'Busy':'Free'}</span><br><span class="m">${esc(scat(s)||'No category yet')}</span><br><span class="m">${esc(bl(s))}. ${ratT(s)}</span></span><b>${fmt(earn(s.id).net)}</b></a>`).join('')||empty(SC?'No staff in this category':'No staff yet')}`};
function addStaff(s){window._staffQr=s?.upiQr||'';window._aadF=s?.aadF||'';window._aadB=s?.aadB||'';form(s?'Edit staff':'Add staff',[{n:'name',l:'Name',r:1,v:s?.name},{n:'phone',l:'Phone',r:1,v:s?.phone},{n:'role',l:'Role',v:s?.role||'Mechanic'},{n:'cats',l:'Staff category (select all that apply)',c:SCATS,cv:s?.cats||[]},{n:'mgr',l:'Account type',v:s&&s.mgr?'1':'',o:[['','Staff (mechanic)'],['1','Manager']]},{n:'sal',l:'Monthly salary',t:'number',v:s?.sal},{n:'pct',l:'Commission % of services',t:'number',v:s?.pct},{n:'upi',l:'UPI ID (salary / card payments)',v:s?.upi},{l:'Staff QR code image (salary payment ke liye)',txt:'<button type="button" class="s" onclick="uploadStaffQr()">QR image add / change karein</button><div id="staffQrPrev">'+(s&&s.upiQr?'<img src="'+s.upiQr+'" style="width:170px;border-radius:12px;margin-top:8px;display:block">':'<div class="m" style="margin-top:6px">Staff ke PhonePe/Google Pay QR ki photo yahan add karein. Salary dete time yehi QR scan hoga.</div>')+'</div>'},{l:'Aadhaar Card photo — Front',txt:'<button type="button" class="s" onclick="uploadAadhaar(\'front\')">Aadhaar Front photo add karein</button><div id="aadFrontPrev">'+(s&&s.aadF?'<img src="'+s.aadF+'" style="width:260px;max-width:85vw;border-radius:12px;margin-top:8px;display:block">':'')+'</div>'},{l:'Aadhaar Card photo — Back',txt:'<button type="button" class="s" onclick="uploadAadhaar(\'back\')">Aadhaar Back photo add karein</button><div id="aadBackPrev">'+(s&&s.aadB?'<img src="'+s.aadB+'" style="width:260px;max-width:85vw;border-radius:12px;margin-top:8px;display:block">':'')+'</div>'},{n:'pin',l:s?'New PIN (leave blank to keep the old one)':'PIN (4 digits)',r:!s,v:''}],v=>{if(v.pin&&!/^\d{4}$/.test(v.pin))return'PIN must be 4 digits';if(v.pct>100)return'Max 100%';if(s)Object.assign(s,{cats:v.cats||[],mgr:v.mgr=='1',name:v.name,phone:v.phone,role:v.role,sal:v.sal||0,pct:v.pct||0,upi:(v.upi||'').trim(),upiQr:window._staffQr||s.upiQr||'',aadF:window._aadF||s.aadF||'',aadB:window._aadB||s.aadB||'',...(v.pin?{pin:v.pin}:{})});else D.staff.push({id:id(),joined:today(),cats:v.cats||[],mgr:v.mgr=='1',name:v.name,phone:v.phone,role:v.role,sal:v.sal||0,pct:v.pct||0,upi:(v.upi||'').trim(),upiQr:window._staffQr||'',aadF:window._aadF||'',aadB:window._aadB||'',pin:v.pin});log('Save staff '+v.name)})}
V.staffp=i=>{const s=staffOf(i);if(!s)return empty('Access denied');const o=isO(),e=earn(i),L=D.jobs.flatMap(j=>j.svc.filter(w=>w.staff==i).map(w=>({j,w}))),act=L.filter(x=>x.w.ws!='Completed'),dn=L.filter(x=>x.w.ws=='Completed'),rv=dn.filter(x=>x.w.rev),avg=rv.length?(rv.reduce((a,x)=>a+x.w.rev.r,0)/rv.length).toFixed(1):'-',eon=o||s.earn!==false,
wrow=({j,w})=>`<a class="card" href="#job/${j.id}"><div class="row"><b>${esc(ve(j.veh).model)} <span class="plate">${esc(ve(j.veh).plate)}</span></b><span class="tag t${wc(w)}">${w.ws}</span></div><div>${esc(w.n)} <span class="m">${jn(j)}</span></div><div class="m">${w.sd?fd(w.sd)+' '+ft(w.st):'Not started'}${w.ed?' to '+fd(w.ed)+' '+ft(w.et):''}</div></a>`;
return `${o?'<a href="#staff">← Staff</a>':''}<h2>${esc(s.name)}</h2><div class="card">${s.ph?`<img class="p" src="${s.ph}"><br>`:''}${esc(s.role||'Staff')}, ${esc(s.phone)}<br>${catTags(s)}${(s.cats||[]).length?'<br>':''}<span class="tag">Staff ID: ${sid(s)}</span><br><button class="sm s" onclick="photo(d=>staffOf(${i}).ph=d)">📷 Staff photo</button><br>Salary ${fmt(s.sal)}, commission ${s.pct}%${o?`<div class="row" style="margin-top:8px;flex-wrap:wrap;justify-content:flex-start"><button class="sm s" onclick='addStaff(D.staff.find(x=>x.id==${i}))'>Edit</button><button class="sm s" onclick="D.staff.find(x=>x.id==${i}).earn=${s.earn===false};save();render()">Earnings: ${s.earn===false?'hidden from staff':'visible to staff'}</button><button class="sm d" onclick="delStaff(${i})">Delete</button></div>`:''}</div>
<h3>Assigned work (${act.length})</h3>${act.map(wrow).join('')||empty('No current work')}
${eon?`<h3>Earnings</h3><div class="grid"><div class="card m">Commission<div class="k">${fmt(e.com)}</div></div><div class="card m">Bonus<div class="k">${fmt(e.bon)}</div></div><div class="card m">Salary paid<div class="k">${fmt(e.sal)}</div></div><div class="card m">Advance<div class="k">${fmt(e.adv)}</div></div><div class="card m">Deductions<div class="k">${fmt(e.ded)}</div></div><div class="card m">Net<div class="k">${fmt(e.net)}</div></div></div>${o?`<button class="sm" style="margin-top:8px" onclick="addLed(${i})">+ Salary / bonus / advance / deduction</button>`:''}`:''}
${(o||s.earn!==false)?salCard(s,o):''}<h3>Performance and reviews</h3><div class="card">Work completed: <b>${dn.length}</b>, average rating: <b>${avg}${avg!='-'?' / 5':''}</b></div>${rv.slice().reverse().map(({j,w})=>`<div class="card"><div>${'★'.repeat(w.rev.r)}${'☆'.repeat(5-w.rev.r)} <span class="m">${fd(w.rev.d)}</span></div><div>${esc(w.rev.x||'No comment')}</div><div class="m">${esc(ve(j.veh).model)} ${esc(ve(j.veh).plate)}, ${esc(w.n)}, ${jn(j)}</div></div>`).join('')||empty('No reviews yet. The owner can review completed work.')}
<h3>Work history</h3>${dn.map(wrow).join('')||empty('No completed work')}
<h3>Attendance</h3>${D.att.filter(a=>a.s==i).slice().reverse().slice(0,15).map(a=>attRow(a,1)).join('')||empty('No attendance')}
${eon?`<h3>Earnings ledger</h3>${led(i).slice().reverse().map(l=>`<div class="card row"><span>${fd(l.d)}, ${l.t}<br><span class="m">${esc(l.n||'')}</span></span><b>${fmt(l.a)}</b></div>`).join('')||empty('No entries')}`:''}`};
function addLed(i){form('Ledger entry',[{n:'t',l:'Type',o:[['salary','Salary'],['bonus','Bonus'],['advance','Advance'],['deduction','Deduction']]},{n:'a',l:'Amount',r:1,t:'number'},{n:'n',l:'Note'}],v=>{D.led.push({id:id(),s:i,t:v.t,a:v.a,d:today(),n:v.n});log(v.t+' '+fmt(v.a))})}
function delStaff(i){if(D.jobs.some(j=>j.svc.some(w=>w.staff==i)))return toast('Has jobs; reassign first');ask('Delete staff and records?',()=>{D.staff=D.staff.filter(s=>s.id!=i);D.att=D.att.filter(a=>a.s!=i);D.led=D.led.filter(l=>l.s!=i);location.hash='#staff'})}
V.inv=()=>`<h2>Inventory</h2><button onclick="addStock()" style="width:100%">+ Add part</button>${D.parts.map(p=>`<div class="card"><div class="row"><b>${esc(p.name)}</b><span class="tag ${p.st<=p.min?'low':'ok'}">${p.st<=p.min?'LOW ':''}${p.st} in stock</span></div><div class="m">${fmt(p.price)} · min ${p.min} · Supplier: ${esc(p.sup||'-')}</div><button class="sm s" onclick="restock(${p.id})">+ Purchase stock</button> <button class="sm s" onclick="addStock(${p.id})">Edit</button> <button class="sm d" onclick="ask('Delete part?',()=>D.parts=D.parts.filter(x=>x.id!=${p.id}))">Delete</button></div>`).join('')||empty('No parts yet')}`;
function addStock(i){const p=D.parts.find(x=>x.id==i);form(p?'Edit part':'Add part',[{n:'name',l:'Part name',r:1,v:p?.name},{n:'price',l:'Sale price',r:1,t:'number',v:p?.price},{n:'st',l:'Stock',r:!p,t:'number',v:p?.st},{n:'min',l:'Minimum level',r:1,t:'number',v:p?.min},{n:'sup',l:'Supplier',v:p?.sup}],v=>{if(p)Object.assign(p,{name:v.name,price:v.price,st:v.st===''?p.st:v.st,min:v.min,sup:v.sup});else D.parts.push({id:id(),name:v.name,price:v.price,st:v.st,min:v.min,sup:v.sup})})}
function restock(i){form('Purchase stock',[{n:'q',l:'Quantity',r:1,t:'number'}],v=>{D.parts.find(p=>p.id==i).st+=v.q;log('Restock')})}
V.exp=()=>`<h2>Expenses</h2><button onclick="addExp()" style="width:100%">+ Add expense</button>${D.exp.map(e=>`<div class="card row"><span>${esc(e.n)}<br><span class="m">${e.d} · ${esc(e.c)}</span></span><span><b>${fmt(e.a)}</b> <a class="lnk" onclick="ask('Delete expense?',()=>D.exp=D.exp.filter(x=>x.id==${e.id}?0:1))">✕</a></span></div>`).join('')||empty('No expenses')}`;
function addExp(){form('Add expense',[{n:'n',l:'Description',r:1},{n:'c',l:'Category',o:[['Rent','Rent'],['Utilities','Utilities'],['Tools','Tools'],['Other','Other']]},{n:'a',l:'Amount',r:1,t:'number'}],v=>{D.exp.push({id:id(),n:v.n,c:v.c,a:v.a,d:today()})})}
V.rep=()=>{const inv=D.jobs.reduce((a,j)=>a+total(j),0),col=D.pay.reduce((a,p)=>a+p.a,0)+D.jobs.reduce((a,j)=>a+(+j.adv||0),0),ex=D.exp.reduce((a,e)=>a+e.a,0),sp=D.led.filter(l=>l.t!='advance'||1).reduce((a,l)=>a+(['commission','bonus','salary'].includes(l.t)?l.a:0),0);
return `<h2>Reports</h2><div class="card"><h3>Sales</h3>Invoiced ${fmt(inv)}<br>Collected ${fmt(col)}<br>Outstanding ${fmt(inv-col)}</div><div class="card"><h3>Expenses</h3>Total ${fmt(ex)}</div><div class="card"><h3>Profit / Loss</h3>Collected − expenses − staff pay (${fmt(sp)}) = <b style="color:${col-ex-sp>=0?'var(--g)':'var(--r)'}">${fmt(col-ex-sp)}</b></div>
<div class="card"><h3>Staff earnings</h3>${D.staff.map(s=>`<div class="row"><span>${esc(s.name)}</span><b>${fmt(earn(s.id).net)}</b></div>`).join('')||'<span class="m">No staff</span>'}</div><div class="card"><h3>Attendance (all time)</h3>${D.staff.map(s=>`<div class="row"><span>${esc(s.name)}</span><span>${D.att.filter(a=>a.s==s.id).length} days · ${D.att.filter(a=>a.s==s.id&&a.late).length} late</span></div>`).join('')}</div>
<div class="card"><h3>Jobs by status</h3>${ST.map(x=>`<div class="row"><span>${x}</span><b>${D.jobs.filter(j=>j.st==x).length}</b></div>`).join('')}</div>`};
V.audit=()=>`<h2>Settings</h2><div class="card"><b>Workshop details</b><div class="m">${esc(D.set.addr||'No address yet')} ${esc(D.set.phone||'')} GST ${D.set.gst||0}%. Salary days ${sdays()}</div><button class="sm s" onclick="setShop()" style="margin-top:8px">Edit details</button></div><div class="card"><b>Background images</b><div class="m">Shown behind the login and home banner with a dark overlay so text stays readable.</div><div class="row" style="margin-top:8px;flex-wrap:wrap;justify-content:flex-start"><button class="sm s" onclick="bgup('login')">Login image</button><button class="sm s" onclick="bgup('home')">Home banner</button><button class="sm d" onclick="D.bg={};save();render()">Remove</button></div></div><div class="card row"><button class="sm s" onclick="chPin(1)">Change owner PIN</button><button class="sm d" onclick="resetAll()">Reset all data</button></div><h3>Audit log</h3>${D.log.map(l=>`<div class="card m">${l.t} ${esc(l.u)}: ${esc(l.a)}</div>`).join('')||empty('Empty')}`;
function bgup(k){photo(d=>{D.bg[k]=d},900)}
function setShop(){form('Workshop details',[{n:'addr',l:'Address',v:D.set.addr},{n:'phone',l:'Phone',v:D.set.phone},{n:'gstin',l:'GSTIN (shown on bills)',v:GSTIN()},{n:'gst',l:'Default GST / tax %',t:'number',v:D.set.gst},{n:'upi',l:'Owner UPI ID (card payments)',v:D.set.upi||''},{n:'upiName',l:'UPI payee name',v:D.set.upiName||'Craft Motors'},{n:'wa',l:'Workshop WhatsApp number',v:D.set.wa||''},{n:'off',l:'Weekly off day (no salary cut)',v:D.set.off,o:[['','No weekly off'],['0','Sunday'],['1','Monday'],['2','Tuesday'],['3','Wednesday'],['4','Thursday'],['5','Friday'],['6','Saturday']]}],v=>{D.set={...D.set,addr:v.addr,phone:v.phone,gstin:(v.gstin||'').trim().toUpperCase(),gst:v.gst||0,off:v.off,upi:(v.upi||'').trim(),upiName:v.upiName||'Craft Motors',wa:String(v.wa||'').replace(/\D/g,'')}})}
function chPin(o){form('Change PIN',[{n:'p',l:'New 4-digit PIN',r:1}],v=>{if(!/^\d{4}$/.test(v.p))return'4 digits';if(o)D.pin=v.p;else D.staff.find(s=>s.id==S.id).pin=v.p})}
// staff pages
V.photos=()=>{const js=jobsFor();return `<h2>Work photos</h2>${js.map(j=>`<div class="card"><div class="row"><b>#${j.id} ${esc(ve(j.veh).plate)}</b><button class="sm" onclick="photo(d=>getJob(${j.id}).photos.push(d))">📷 Add</button></div><div>${j.photos.map(p=>`<img class="p" src="${p}">`).join('')||'<span class="m">No photos yet</span>'}</div></div>`).join('')||empty('No assigned jobs')}`};
const sid=s=>'CS-'+String(s.id).padStart(4,'0');
V.sdash=()=>{const me=staffOf(S.id),e=earn(S.id),L=myWork(),act=L.filter(x=>['Started','In Progress','Waiting for Parts'].includes(x.w.ws)),cur=act.find(x=>x.w.ws=='In Progress')||act[0],a=D.att.find(x=>x.s==S.id&&x.d==today()),un=unread();
const T=[['cards','Sell Service Card','Register a customer online','#buycard'],['att','Attendance',a?(a.out?'Done for today':'Checked in '+ft(a.in)):'Check in now','#att'],['staff','My work',L.filter(x=>x.w.ws!='Completed').length+' to do','#jobs'],['photos','Work photos','Add car photos','#photos'],['chat','Chat',un?un+' new messages':'Messages','#chat'],['cust','My profile','History and reviews','#me'],...(me.earn!==false?[['me','Earnings',fmt(e.net),'#me']]:[])];
return `<div class="card idc"><div class="row" style="justify-content:flex-start;gap:14px"><div class="av" onclick="photo(d=>staffOf(${S.id}).ph=d)">${me.ph?`<img src="${me.ph}" alt="">`:esc(me.name[0])}</div><div><div style="font:700 22px var(--fd)">${esc(me.name)}</div><div class="m">${esc(me.role||'Staff')}</div><div style="margin:4px 0">${catTags(me)}</div><span class="tag">Staff ID: ${sid(me)}</span></div></div><div class="m" style="margin-top:8px">Tap your photo to change it</div></div>
<div class="card" style="border-left:4px solid var(--a)"><div class="m">Currently working</div>${cur?`<a href="#job/${cur.j.id}" style="color:inherit;text-decoration:none;display:block"><div style="font:700 22px var(--fd)">${esc(ve(cur.j.veh).model)}</div><div>Car number: <span class="plate">${esc(ve(cur.j.veh).plate)}</span></div><div>Work: <b>${esc(cur.w.n)}</b></div><div>Status: <span class="tag t${wc(cur.w)}">${cur.w.ws}</span></div></a>`:'<div>No active work right now. Open My work to start a task.</div>'}</div>
<div class="grid">${T.map(([k,l,s,href])=>`<a class="card tile stile" href="${href}"><span class="ico big">${ic(IA[k]||k,30)}</span><span style="font-size:16px">${l}</span><span class="m" style="font-weight:400">${esc(s)}</span></a>`).join('')}</div><button class="s sm" style="margin-top:12px" onclick="chPin()">Change my PIN</button>`};
V.att=()=>{const a=D.att.find(x=>x.s==S.id&&x.d==today());return `<h2>My attendance</h2><div class="card">${!a?`<button onclick="checkIn()" style="width:100%">${isM()?'I am present':'📷 Check in'}</button>`:!a.out?`Checked in ${a.in}${a.late?' (late)':''}<br><span class="m">Check-out is automatic at 10:00 PM</span>`:`Done: ${a.in}–${a.out} (${a.h}h)`}</div>${D.att.filter(x=>x.s==S.id).reverse().map(x=>`<div class="card row"><span>${x.d} ${x.in}–${x.out||'…'} ${x.ph?`<img class="p" style="width:32px;height:32px" src="${x.ph}">`:''}</span><span class="tag ${x.late?'low':'ok'}">${x.late?'Late':'Present'}${x.h?' · '+x.h+'h':''}</span></div>`).join('')}`};
function checkIn(){if(isM()){const t=now();D.att.push({id:id(),s:S.id,d:today(),in:t,late:t>'09:30',ph:null});log('Check in');save();toast('Marked present');return render()}photo(ph=>{const t=now();D.att.push({id:id(),s:S.id,d:today(),in:t,late:t>'09:30',ph});log('Check in')})}
function autoOut(){const t=today(),n=now();let ch=false;D.att.forEach(a=>{if(a.out||!a.in)return;if(a.d<t||(a.d==t&&n>='22:00')){const o=a.in>'22:00'?a.in:'22:00',[h1,m1]=a.in.split(':'),[h2,m2]=o.split(':');a.out=o;a.auto=true;a.h=Math.max(0,((h2*60+ +m2)-(h1*60+ +m1))/60).toFixed(2);ch=true}});return ch}
function checkOut(){const a=D.att.find(x=>x.s==S.id&&x.d==today());if(!a||a.out)return;const t=now(),[h1,m1]=a.in.split(':'),[h2,m2]=t.split(':');a.out=t;a.h=Math.max(0,((h2*60+ +m2)-(h1*60+ +m1))/60).toFixed(2);log('Check out');save();render()}
V.more=()=>`<h2>More</h2>${isM()?'<button class="s sm" style="margin-bottom:10px" onclick="chPin()">Change my PIN</button>':''}<div class="grid">${(isOwner()?[['cards','Service Cards'],['bills','Bills'],['cust','Customers'],['staff','Staff'],['salary','Salary'],['safety','Data Backup (Suraksha)'],['earn','Earnings'],['pay','Payments'],['veh','Vehicles'],['inv','Inventory'],['exp','Expenses'],['rep','Reports'],['audit','Settings and logs']]:[['cards','Service Cards'],['salary','Salary cutting'],['attn','Attendance'],['cars',"Today's cars"],['cust','Customers'],['veh','Vehicles'],['pay','Payments']]).map(([k,l])=>`<a class="card tile" href="#${k}"><span class="ico">${ic(IA[k]||k,26)}</span>${l}</a>`).join('')}</div>`;
const meK=()=>String(isOwner()?'o':S.id),pk=(a,b)=>'p:'+[String(a),String(b)].sort().join('|'),uname=k=>k=='o'?'Owner':(D.staff.find(s=>String(s.id)==String(k))||{name:'Staff'}).name,tk=k=>k=='g'?'g':pk(meK(),k);
const myThreads=()=>[['g','Group chat','Everyone in the workshop'],...['o',...D.staff.map(s=>String(s.id))].filter(k=>k!=meK()).map(k=>[k,uname(k),k=='o'?'Owner':(D.staff.find(s=>String(s.id)==k).role||'Staff')])];
const unreadT=k=>D.chat.filter(m=>m.k==tk(k)&&m.f!=meK()&&m.id>((D.rd[meK()]||{})[tk(k)]||0)).length,unread=()=>S?myThreads().reduce((a,t)=>a+unreadT(t[0]),0):0;let FOC=0;
V.chat=()=>`<h2>Chat</h2>${myThreads().map(([k,n,sub])=>{const L=D.chat.filter(m=>m.k==tk(k)),m=L[L.length-1],u=unreadT(k),s=D.staff.find(x=>String(x.id)==k);return `<a class="card row" href="#chat/${k}"><div class="row" style="justify-content:flex-start;gap:12px">${s&&s.ph?`<img src="${s.ph}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:`<span class="avt">${k=='g'?'👥':esc(n[0])}</span>`}<div><b>${esc(n)}</b><div class="m">${m?esc((m.img?'📷 ':'')+(m.x||'')).slice(0,40):esc(sub)}</div></div></div>${u?`<span class="bd2">${u}</span>`:''}</a>`}).join('')}`;
V.thread=k=>{if(k!='g'&&!myThreads().some(t=>t[0]==k))return empty('Chat not found');const K=tk(k),L=D.chat.filter(m=>m.k==K),me=meK();(D.rd[me]=D.rd[me]||{})[K]=L.length?L[L.length-1].id:0;save();let pd='';
return `<a href="#chat">← Chat</a><h2>${k=='g'?'Group chat':esc(uname(k))}</h2>${L.map(m=>{const dh=m.d!=pd?`<div class="m" style="text-align:center;margin:10px 0 4px">${fd(m.d)}</div>`:'';pd=m.d;const mine=m.f==me;return dh+`<div style="display:flex;justify-content:${mine?'flex-end':'flex-start'}"><div class="bub ${mine?'me':''}">${!mine&&k=='g'?`<div class="m" style="font-weight:600">${esc(uname(m.f))}</div>`:''}${m.img?`<img src="${m.img}" style="max-width:100%;border-radius:8px">`:''}${m.x?`<div>${esc(m.x)}</div>`:''}<div class="tm">${ft(m.t)}</div></div></div>`}).join('')||empty('No messages yet. Say hello.')}<div class="cin"><button class="s" onclick="chatPhoto('${k}')">📷</button><input id="cm" placeholder="Type a message" style="margin:0" onkeydown="if(event.key=='Enter')sendMsg('${k}')"><button onclick="sendMsg('${k}')">Send</button></div>`};
function sendMsg(k){const e=document.getElementById('cm'),x=e?e.value.trim():'';if(!x)return;D.chat.push({id:id(),k:tk(k),f:meK(),x,img:'',d:today(),t:now()});FOC=1;save();render()}
function chatPhoto(k){photo(d=>{D.chat.push({id:id(),k:tk(k),f:meK(),x:'',img:d,d:today(),t:now()})},480)}
const staffRow=s=>{const a=D.att.find(x=>x.s==s.id&&x.d==today());return `<div class="card"><div class="row"><div class="row" style="justify-content:flex-start;gap:12px">${s.ph?`<img src="${s.ph}" style="width:44px;height:44px;border-radius:50%;object-fit:cover" alt="">`:`<span class="avt">${esc(s.name[0])}</span>`}<div><b>${esc(s.name)}</b><div class="m">${esc(s.role||'Staff')}${s.phone?', '+esc(s.phone):''}</div><div class="m">${esc(scat(s))}</div></div></div><span class="tag ${a?(a.late?'low':'ok'):'low'}">${a?(a.late?'Late':'Present'):'Not in'}</span></div><div class="m" style="margin-top:6px">${a?'In '+ft(a.in)+(a.out?', out '+ft(a.out):''):'No attendance yet today'}</div>${s.mgr?'':`<div style="margin-top:4px"><span class="tag ${busy(s)?'low':'ok'}">${busy(s)?'Busy':'Free'}</span> <span class="m">${esc(bl(s))}</span></div>`}</div>`};
V.mdash=()=>{const tj=D.jobs.filter(todayJ),act=D.jobs.filter(j=>!DONE(j)),W=workers(),pres=D.att.filter(a=>a.d==today()),ready=D.jobs.filter(j=>ST.indexOf(j.st)>=7&&!j.inv),due=D.jobs.filter(j=>j.inv&&bal(j)>.005).reduce((a,j)=>a+bal(j),0);
return `<div class="hero"${HB()}><span class="hcar">${CAR()}</span><div class="m2">${fd(today())}</div><div class="big" style="font-size:32px">Manager desk</div><div class="m2">${esc(S.name)}, Craft Motors</div></div>${myAtt()}
<div class="qa"><button class="qb p" onclick="addJob()">${ic('jobs',28)}<span>New job card</span><small>Customer, car and work</small></button><a class="qb" href="#bills">${ic('exp',28)}<span>Bills</span><small>${ready.length} ready to bill</small></a><a class="qb" href="#team">${ic('staff',28)}<span>Staff check</span><small>${pres.length} present, ${W.filter(busy).length} busy</small></a><a class="qb" href="#attn">${ic('att',28)}<span>Attendance</span><small>All staff with photos</small></a></div>
<div class="grid"><a class="card kp" href="#cars"><div class="k">${tj.length}</div><div class="m">Today's cars</div></a><a class="card kp" href="#jobs"><div class="k">${act.length}</div><div class="m">Active job cards</div></a><a class="card kp" href="#pay"><div class="k">${fmt(due)}</div><div class="m">Balance to collect</div></a><a class="card kp" href="#cust"><div class="k">${D.cust.length}</div><div class="m">Customers</div></a></div>
<h3>Staff right now</h3>${D.staff.map(staffRow).join('')||empty('No staff added yet')}
<h3>Ready to bill (${ready.length})</h3>${ready.map(j=>`<div class="card row"><span><b>${esc(ve(j.veh).model)}</b> <span class="plate">${esc(ve(j.veh).plate)}</span><br><span class="m">${esc(cu(j.cust).name)}, ${fmt(total(j))}</span></span><button class="sm" onclick="createBill(${j.id})">Create bill</button></div>`).join('')||empty('No finished jobs waiting for a bill')}
<h3>Today's cars</h3>${tj.slice(0,5).map(carRow).join('')||empty('No cars today yet')}`};
V.team=()=>{const pres=D.att.filter(a=>a.d==today()).length;return `<h2>Staff check</h2><div class="grid"><div class="card kp"><div class="k">${pres}/${D.staff.length}</div><div class="m">Present today</div></div><div class="card kp"><div class="k">${workers().filter(busy).length}/${workers().length}</div><div class="m">Busy now</div></div></div><h3>All staff</h3>${D.staff.map(staffRow).join('')||empty('No staff added yet')}<a href="#attn">Full attendance records</a>`};
let BS='all';
V.bills=()=>{const L=D.jobs.filter(j=>j.inv&&hit(j.inv+ve(j.veh).plate+ve(j.veh).model+cu(j.cust).name)&&(BS=='all'||(BS=='paid'?pst(j)=='Paid':pst(j)!='Paid'))).sort((a,b)=>b.inv.localeCompare(a.inv)),ready=D.jobs.filter(j=>ST.indexOf(j.st)>=7&&!j.inv),due=D.jobs.filter(j=>j.inv).reduce((a,j)=>a+Math.max(0,bal(j)),0);
return `<h2>Bills</h2><div class="grid"><div class="card kp"><div class="k">${D.jobs.filter(j=>j.inv).length}</div><div class="m">Bills made</div></div><div class="card kp"><div class="k">${fmt(due)}</div><div class="m">Balance to collect</div></div></div>
${ready.length?`<h3>Ready to bill (${ready.length})</h3>${ready.map(j=>`<div class="card row"><span><b>${esc(ve(j.veh).model)}</b> <span class="plate">${esc(ve(j.veh).plate)}</span><br><span class="m">${jn(j)}, ${esc(cu(j.cust).name)}, ${fmt(total(j))}</span></span><button class="sm" onclick="createBill(${j.id})">Create bill</button></div>`).join('')}`:''}
<h3>All bills</h3>${search('Search bill no, car number, customer')}<div class="seg">${[['all','All'],['paid','Paid'],['due','Not fully paid']].map(([k,l])=>`<button class="${BS==k?'on':''}" onclick="BS='${k}';render()">${l}</button>`).join('')}</div>
${L.map(j=>`<div class="card"><div class="row"><b>${j.inv}</b><b>${fmt(total(j))}</b></div><div>${esc(ve(j.veh).model)} <span class="plate">${esc(ve(j.veh).plate)}</span></div><div class="m">${esc(cu(j.cust).name)}, ${fd(j.invd)}</div><div class="row" style="margin-top:8px"><span class="tag ${pst(j)=='Paid'?'ok':''}">${pst(j)=='Paid'?'Fully paid':'Balance '+fmt(bal(j))}</span><span style="display:flex;gap:6px"><a class="btn sm" href="#bill/${j.id}">View</a><a class="btn sm s" style="color:var(--t)" target="_blank" rel="noopener" href="${waLink(j)}">WhatsApp</a><button class="sm s" onclick="shareBill(${j.id})">Share</button></span></div></div>`).join('')||empty('No bills found')}`};
V.gate=()=>`<div class="lg"><img src="${LOGO}" class="lgl" alt="Craft Motors"><h1>Give attendance first</h1><div class="m">${esc(S.name)}, ${isM()?'tap the button to mark yourself present':'take your photo to check in'} and continue</div></div><div class="card" style="text-align:center"><div style="font:700 36px var(--fd)">${ft(now())}</div><div class="m">${fd(today())}</div><button style="width:100%;margin-top:14px" onclick="checkIn()">${isM()?'I am present':'📷 Take photo and check in'}</button><button class="s" style="width:100%;margin-top:8px" onclick="logout()">Cancel and sign out</button></div>`;

async function saveFile(name,data,type){const d=await getDl();
if(d){try{await d.save({filename:name,data});return true}catch(e){if(e&&e.code=='declined')return false}}
try{const u=URL.createObjectURL(new Blob([data],{type:type||'application/octet-stream'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},60000);return true}catch(e){toast('Could not save the file');return false}}
async function buildBackup(){const data=JSON.stringify(D),sum=await sha(data);return JSON.stringify({format:'craft-motors-backup',appVersion:APP_VERSION,schemaVersion:D.sv,createdAt:new Date().toISOString(),counts:counts(D),sha256:sum,data})}
async function verifyBackup(text){try{const f=JSON.parse(text);if(f.format!=='craft-motors-backup'||typeof f.data!=='string')return{ok:false,err:'This is not a Craft Motors backup file'};const sum=await sha(f.data);if(f.sha256&&sum&&sum!==f.sha256)return{ok:false,err:'The file is damaged or was edited (checksum does not match)'};let d;try{d=JSON.parse(f.data)}catch(e){return{ok:false,err:'The data inside is not readable'}}
if(!d||!Array.isArray(d.jobs)||!Array.isArray(d.cust)||!Array.isArray(d.veh)||!Array.isArray(d.staff))return{ok:false,err:'The data inside is incomplete'};if((+f.schemaVersion||+d.sv||0)>SCHEMA_V)return{ok:false,err:'This backup is from a newer version of the app. Update the app first.'};
try{d=migrate(d)}catch(e){return{ok:false,err:'Backup could not be upgraded: '+e.message}}return{ok:true,d,counts:counts(d),when:f.createdAt,ver:f.appVersion}}catch(e){return{ok:false,err:'This file could not be read'}}}
async function downloadBackup(){toast('Preparing backup...');const txt=await buildBackup(),v=await verifyBackup(txt);if(!v.ok)return toast('Backup check failed: '+v.err);const nm='craft-motors-backup-'+today()+'-'+now().replace(':','')+'.json';if(await saveFile(nm,txt,'application/json')){D.bk=D.bk||[];D.bk.push({t:new Date().toISOString(),name:nm,size:txt.length,counts:v.counts});D.ulog.push({t:new Date().toISOString(),type:'backup',x:'Backup file saved and checked ('+v.counts.customers+' customers, '+v.counts.jobs+' job cards)'});save();toast('Backup saved and checked');render()}}
async function snapManual(){try{await snapNow('Manual snapshot',null,true);toast('Snapshot saved on this phone');render()}catch(e){toast(e.message)}}
const CNL={customers:'Customers',vehicles:'Vehicles',jobs:'Job cards',invoices:'Invoices',payments:'Payments',expenses:'Expenses',staff:'Staff',attendance:'Attendance',salaryEntries:'Salary entries',chatMessages:'Chat messages'};
function previewRestore(title,newD,when,done){const cur=counts(D),nw=counts(newD),o=document.createElement('div');o.className='ov';o.innerHTML=`<div><h2>${esc(title)}</h2><div class="m" style="margin-bottom:8px">${when?'Saved on '+esc(new Date(when).toLocaleString('en-GB')):''}</div><table style="width:100%;border-collapse:collapse"><tr><td></td><td class="m" style="text-align:right">Now</td><td class="m" style="text-align:right">After restore</td></tr>${Object.keys(CNL).map(k=>`<tr><td>${CNL[k]}</td><td style="text-align:right">${cur[k]}</td><td style="text-align:right"><b style="color:${nw[k]<cur[k]?'var(--r)':'inherit'}">${nw[k]}</b></td></tr>`).join('')}</table><p class="m">Your current data is saved as a safety snapshot first, so this can be undone.</p><div class="row"><button class="s" id="rn" style="flex:1">Cancel</button><button id="ry" style="flex:1">Restore</button></div></div>`;document.body.appendChild(o);o.querySelector('#rn').onclick=()=>o.remove();o.querySelector('#ry').onclick=async()=>{o.remove();try{if(!NOSAVE)await snapNow('Before restore',null,true)}catch(e){if(!confirm('A safety snapshot could not be saved on this phone. Continue anyway?'))return}
D=newD;D.ulog=D.ulog||[];D.ulog.push({t:new Date().toISOString(),type:'restore',x:title+' ('+nw.customers+' customers, '+nw.jobs+' job cards)'});D.appv=APP_VERSION;NOSAVE=false;BOOTERR='';BOOTRAW='';save();S=null;toast('Restored. Please sign in again.');done&&done();location.hash='#login';render()}}
function restoreFile(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{const v=await verifyBackup(r.result);if(!v.ok)return toast(v.err);previewRestore('Restore from backup file',v.d,v.when)};r.readAsText(f)};i.click()}
async function restoreSnap(sid){try{const all=await listSnaps(),s=all.find(x=>x.id==sid);if(!s)return toast('Snapshot not found');const sum=await sha(s.data);if(s.sha&&sum&&sum!==s.sha)return toast('This snapshot is damaged and was not used');let d=JSON.parse(s.data);d=migrate(d);previewRestore('Go back to snapshot',d,s.t)}catch(e){toast('Could not open the snapshot: '+e.message)}}
function dataCheck(d){const R=[],add=(sev,x,n)=>{if(n)R.push({sev,x,n})},dup=(a,f)=>{const m={};a.forEach(o=>{const k=f(o);if(k)m[k]=(m[k]||0)+1});return Object.values(m).filter(c=>c>1).length},has=(a,i)=>a.some(x=>x.id==i);
add('error','Vehicles with the same number',dup(d.veh,v=>v.plate));add('error','Invoices with the same number',dup(d.jobs,j=>j.inv));add('error','Job cards with the same number',dup(d.jobs,j=>j.no));add('warn','Customers with the same name',dup(d.cust,c=>String(c.name).toLowerCase().trim()));
add('error','Job cards linked to a missing vehicle',d.jobs.filter(j=>!has(d.veh,j.veh)).length);add('error','Job cards linked to a missing customer',d.jobs.filter(j=>!has(d.cust,j.cust)).length);add('error','Vehicles linked to a missing customer',d.veh.filter(v=>!has(d.cust,v.cust)).length);
add('error','Payments linked to a missing job card',d.pay.filter(p=>!has(d.jobs,p.job)).length);add('error','Attendance for a missing staff member',d.att.filter(a=>!has(d.staff,a.s)).length);add('error','Salary or earning entries for a missing staff member',d.led.filter(l=>!has(d.staff,l.s)).length+(d.sadj||[]).filter(a=>!has(d.staff,a.s)).length);
add('warn','Work assigned to a missing staff member',d.jobs.reduce((n,j)=>n+j.svc.filter(w=>w.staff&&!has(d.staff,w.staff)).length,0));add('error','Amounts that are not valid numbers',d.pay.filter(p=>!isFinite(+p.a)||+p.a<0).length+d.jobs.reduce((n,j)=>n+j.svc.filter(w=>!isFinite(+w.p)||+w.p<0).length,0));add('warn','Parts with negative stock',d.parts.filter(p=>p.st<0).length);
add('warn','Job cards paid more than their total',d.jobs.filter(j=>{const t=j.svc.reduce((a,w)=>a+w.p,0)+j.parts.reduce((a,p)=>a+p.q*p.p,0)-(+j.disc||0),pd=d.pay.filter(p=>p.job==j.id).reduce((a,p)=>a+p.a,0)+(+j.adv||0);return t>0&&pd>t*(1+(+j.tax||0)/100)+.01}).length);return R}
function runCheck(){DCHK=dataCheck(D);render()}
function resetAll(){form('Erase everything',[{n:'x',l:'',txt:'This removes all customers, vehicles, job cards, bills, staff and chat from this phone. This cannot be undone.'},{n:'w',l:'Type DELETE to confirm',r:1}],v=>{if(v.w!=='DELETE')return'Type DELETE in capital letters';(async()=>{try{await snapNow('Before erase all',null,true)}catch(e){return toast('A safety snapshot could not be saved. Download a backup file first, then try again.')}const u=D.ulog||[];D=migrate(seed());D.ulog=[...u,{t:new Date().toISOString(),type:'reset',x:'All data erased by owner'}];D.appv=APP_VERSION;save();S=null;location.hash='#login';render()})();return false})}
const lastBk=()=>{const b=(D.bk||[]).slice(-1)[0];return b?b.t:null},ago=t=>{const d=Math.floor((Date.now()-new Date(t))/864e5);return d<=0?'today':d==1?'yesterday':d+' days ago'};
V.safety=()=>{if(!isOwner())return V.dash();if(SNAPS===null){SNAPS=[];listSnaps().then(a=>{SNAPS=a.sort((x,y)=>y.id-x.id);if(location.hash=='#safety')render()}).catch(()=>{SNAPS=[]})}
const c=counts(D),lb=lastBk();return `<h2>Backup and versions</h2><div class="card"><div class="row"><span>App version</span><b>${APP_VERSION}</b></div><div class="row"><span>Data version</span><b>${D.sv}</b></div><div class="row"><span>Last backup file</span><b style="color:${lb&&Date.now()-new Date(lb)<6048e5?'var(--g)':'var(--r)'}">${lb?ago(lb):'Never'}</b></div><div class="row"><span>Saved on this phone</span><span>${Object.keys(CNL).map(k=>c[k]+' '+CNL[k].toLowerCase()).slice(0,4).join(', ')}</span></div></div>
<button style="width:100%;margin-bottom:8px" onclick="downloadBackup()">Download backup file</button><div class="row" style="gap:8px"><button class="s" style="flex:1" onclick="restoreFile()">Restore from file</button><button class="s" style="flex:1" onclick="snapManual()">Save snapshot</button></div>
<p class="m">Keep backup files somewhere safe, such as Google Drive or WhatsApp saved messages. Each file is checked before it is saved and before it is restored.</p>
<h3>Snapshots on this phone (${SNAPS.length})</h3>${SNAPS.map(s=>`<div class="card"><div class="row"><span><b>${esc(s.reason)}</b><br><span class="m">${new Date(s.t).toLocaleString('en-GB')}, app ${esc(s.v||'')}, ${(s.size/1024).toFixed(0)} KB${s.keep?', kept':''}</span></span><button class="sm s" onclick="restoreSnap(${s.id})">Go back</button></div></div>`).join('')||empty('No snapshots yet. One is saved automatically every day and before every upgrade.')}
<h3>Data check</h3><div class="card"><button class="sm" onclick="runCheck()">Run data check</button>${DCHK?(DCHK.length?DCHK.map(r=>`<div class="row" style="margin-top:8px"><span><span class="tag ${r.sev=='error'?'low':''}">${r.sev=='error'?'Problem':'Check'}</span> ${esc(r.x)}</span><b>${r.n}</b></div>`).join('')+'<div class="m" style="margin-top:8px">Nothing is changed or deleted automatically. Fix these by hand, or ask for help.</div>':'<div style="margin-top:8px"><span class="tag ok">All good</span> No duplicates, broken links or invalid amounts.</div>'):''}</div>
<h3>Upgrade log</h3>${(D.ulog||[]).slice().reverse().slice(0,40).map(u=>`<div class="card"><div class="row"><span>${esc(u.x)}</span><span class="tag">${esc(u.type)}</span></div><div class="m">${new Date(u.t).toLocaleString('en-GB')}</div></div>`).join('')||empty('No entries yet')}
<h3>Danger zone</h3><div class="card"><button class="sm d" onclick="resetAll()">Erase all data</button><div class="m" style="margin-top:6px">Needs typing DELETE. A safety snapshot is saved first.</div></div>`};
V.recover=()=>`<div class="lg"><img src="${LOGO}" class="lgl" alt="Craft Motors"><h1>Your data is safe</h1><div class="m">${esc(BOOTERR)}</div></div><div class="card"><p>The app has stopped saving so nothing can be overwritten. Your existing data is still on this phone.</p><button style="width:100%;margin-bottom:8px" onclick="restoreFile()">Restore from a backup file</button>${BOOTRAW?'<button class="s" style="width:100%;margin-bottom:8px" onclick="saveFile(\'craft-motors-unreadable-data.json\',BOOTRAW,\'application/json\')">Save the unreadable data to a file</button>':''}<button class="s" style="width:100%" onclick="startEmpty()">Start with empty data</button></div>`;
function startEmpty(){cf('Start with empty data? Your old data stays on this phone as a separate copy and can still be recovered.',()=>{const u=D.ulog||[];D=migrate(seed());D.ulog=[...u,{t:new Date().toISOString(),type:'reset',x:'Started with empty data after a startup problem'}];D.appv=APP_VERSION;NOSAVE=false;BOOTERR='';save();location.hash='#login';render()})}
const MEMBER_IMG='images/image-5.jpg';
const BOOKLET_IMG='images/image-6.jpg';
const OWNER_QR='images/image-7.jpg';
// --- Craft Motors Service Cards: selling, online registration and UPI payment ---
function ensureCards(){
  D.cards=D.cards||[];D.cardPlans=D.cardPlans||[];D.cn=D.cn||D.cards.length;
  D.set=D.set||{};if(!D.set.upi)D.set.upi='ishankhan005@axl';if(!D.set.upiName||D.set.upiName=='Craft Motors')D.set.upiName='ZAHIDA PARWEEN';if(!D.set.wa)D.set.wa='9304112333';
  const planDesc='1 Year validity. Total 30 coupons: Oil Service x4 (Free), Washing x6 (@ ₹99), Alignment x4 (@ ₹99), Scanning x2 (Free), General Check-up x2 (Free), Flushing x4 (Free), Tyre Rotation x2 (Free), AC Check-up x2 (Free), Teflon Coating x2 (₹3500 par 50% discount, ₹1750 dena hai), Interior Cleaning x2 (₹1500 par 50% discount, ₹750 dena hai). Consumable oil, parts, chemical aur gas charges alag se chargeable; labour free jahan likha hai.';
  if(!D.cardPlans.length)D.cardPlans.push({id:id(),name:'Craft Motors - Complete Privilege Booklet',price:1999,days:365,desc:planDesc,active:true});
  D.cardPlans.forEach(pl=>{if(+pl.price==1999&&String(pl.desc||'').indexOf('Total 30')<0)pl.desc=planDesc});
  D.cards.forEach(c=>{c.days=+c.days||365;c.price=+c.price||0;c.start=c.start||today();c.exp=c.exp||dAdd(c.start,c.days)});
}
let CDF='all',BC={done:0};
const cardNo=c=>'CMC-'+String(c.no||c.id).padStart(6,'0');
const dAdd=(d,n)=>{const x=new Date((d||today())+'T00:00');x.setDate(x.getDate()+(+n||0));return x.toISOString().slice(0,10)};
const dDiff=(a,b)=>Math.round((new Date(b+'T00:00')-new Date(a+'T00:00'))/864e5);
const cardExp=c=>c.exp||dAdd(c.start||today(),c.days||365);
const cardLeft=c=>dDiff(today(),cardExp(c));
const cardAge=c=>Math.max(0,dDiff(c.start||today(),today()));
const cardState=c=>c.cancelled?'Cancelled':c.payStatus!='Paid'?'Pending verification':cardLeft(c)<0?'Expired':cardLeft(c)<=30?'Expiring soon':'Active';
const cardTag=c=>{const s=cardState(c);return `<span class="tag ${s=='Active'?'ok':(s=='Expired'||s=='Cancelled')?'low':''}">${s}</span>`};
const planById=i=>D.cardPlans.find(p=>p.id==i)||D.cardPlans[0]||{};
const payees=()=>[{key:'owner',name:(D.set.upiName||'Craft Motors')+' (Owner)',upi:D.set.upi||'',qr:D.set.upiQr||''},
  ...D.staff.filter(s=>s.upi).map(s=>({key:'staff:'+s.id,name:s.name+' (Staff ID: '+sid(s)+')',upi:s.upi,qr:s.upiQr||''}))];
const payeeByKey=k=>payees().find(p=>p.key==k)||payees()[0];
const upiLink=(p,amount,note)=>{if(!p||!p.upi)return'';let u='upi://pay?pa='+encodeURIComponent(p.upi)+'&pn='+encodeURIComponent(p.name.replace(/ \(.*\)$/,''))+'&cu=INR&tn='+encodeURIComponent(note||'Craft Motors Service Card');if(+amount>0)u+='&am='+encodeURIComponent(amount);return u};
const waNum=()=>{let n=String(D.set.wa||D.set.phone||SHOP.phone||'').split(',')[0].replace(/\D/g,'');if(n.length==10)n='91'+n;return n};
const cardWaText=c=>`Namaste Craft Motors, maine Service Card ke liye online registration kiya hai.\nCard request: ${cardNo(c)}\nName: ${c.name}\nPhone: ${c.phone}\nVehicle: ${c.plate||'-'} ${c.model||''}\nPlan: ${c.planName} (${fmt(c.price)}, ${c.days} days)\nPayment to: ${c.payeeName||'-'} (${c.payeeUpi||'-'})\nPlease verify and activate my card.`;
const cardWaLink=c=>'https://wa.me/'+waNum()+'?text='+encodeURIComponent(cardWaText(c));
const custWaLink=c=>'https://wa.me/'+(String(c.phone||'').replace(/\D/g,'').length==10?'91'+String(c.phone).replace(/\D/g,''):String(c.phone||'').replace(/\D/g,''))+'?text='+encodeURIComponent(`Namaste ${c.name}, your Craft Motors Service Card ${cardNo(c)} is ${cardState(c)}. Valid till ${fd(cardExp(c))} (${cardLeft(c)>=0?cardLeft(c)+' days left':'expired'}).`);

V.cards=()=>{ensureCards();
  const all=D.cards.slice().sort((a,b)=>String(b.start).localeCompare(String(a.start))||b.id-a.id);
  const act=all.filter(c=>cardState(c)=='Active'||cardState(c)=='Expiring soon');
  const pend=all.filter(c=>cardState(c)=='Pending verification');
  const expd=all.filter(c=>cardState(c)=='Expired');
  const rev=all.filter(c=>c.payStatus=='Paid'&&!c.cancelled).reduce((a,c)=>a+(+c.price||0),0);
  const L=all.filter(c=>(CDF=='all'||cardState(c)==CDF)&&hit([c.name,c.phone,c.plate,c.model,c.planName,cardNo(c),c.txn].join(' ')));
  return `<h2>Service Cards</h2>
  <div class="grid">
    <div class="card kp"><div class="k">${all.length}</div><div class="m">Total cards registered</div></div>
    <div class="card kp"><div class="k">${act.length}</div><div class="m">Active cards</div></div>
    <div class="card kp"><div class="k">${pend.length}</div><div class="m">Payment to verify</div></div>
    <div class="card kp"><div class="k">${fmt(rev)}</div><div class="m">Card amount collected</div></div>
  </div>
  ${!D.set.upi?`<div class="card" style="border-left:4px solid var(--r)"><b>Owner UPI ID is not set yet</b><div class="m">Online card payment ke liye pehle Card payment settings mein apni UPI ID daalein. Staff ki UPI ID Staff &gt; Edit staff mein daali ja sakti hai.</div></div>`:''}
  <div class="row" style="flex-wrap:wrap;justify-content:flex-start;margin:10px 0">
    <button onclick="registerCard()">+ Register / sell a card</button>
    <a class="btn s" href="#buycard" style="background:var(--c2);color:var(--t);border:1px solid var(--b)">Open online buy form</a>
    <button class="s" onclick="sendCardLink()">Customer ko card link bhejein</button>
    <button class="s" onclick="planForm()">+ Add card plan</button>
    <button class="s" onclick="cardSettings()">Card payment settings</button>
    <button class="s" onclick="photo(d=>D.set.upiQr=d,700)">Upload owner QR</button>
  </div>
  <h3>Card plans for sale</h3>
  ${D.cardPlans.map(p=>`<div class="card row"><span><b>${esc(p.name)}</b> ${p.active?'':'<span class="tag low">Hidden</span>'}<br><span class="m">${p.price?fmt(p.price):'Price not set'} · ${p.days} days validity${p.desc?' · '+esc(p.desc):''}</span></span><button class="sm s" onclick="planForm(D.cardPlans.find(x=>x.id==${p.id}))">Edit</button></div>`).join('')||empty('No card plans yet')}
  <h3>Payment UPI IDs</h3>
  <div class="card"><b>Owner:</b> ${esc(D.set.upi||'Not set yet')}<br><span class="m">Payee name: ${esc(D.set.upiName||'Craft Motors')}${D.set.upiQr?' · QR image uploaded':''}</span></div>
  ${D.staff.filter(s=>s.upi).map(s=>`<div class="card row"><span><b>${esc(s.name)}</b> <span class="tag">Staff ID: ${sid(s)}</span><br><span class="m">${esc(s.upi)}${s.upiQr?' · QR image uploaded':''}</span></span><button class="sm s" onclick="photo(d=>D.staff.find(x=>x.id==${s.id}).upiQr=d,700)">Upload QR</button></div>`).join('')||'<div class="card m">No staff UPI ID added yet. Staff edit karke unki UPI ID daalein, phir online form mein payment ke liye staff ka option dikhega.</div>'}
  <h3>All card registrations (${L.length})</h3>
  ${search('Search name, phone, vehicle or card number')}
  <select onchange="CDF=this.value;render()">${['all','Active','Expiring soon','Pending verification','Expired','Cancelled'].map(x=>`<option value="${x}" ${CDF==x?'selected':''}>${x=='all'?'All cards':x}</option>`).join('')}</select>
  ${L.map(c=>`<a class="card" href="#card/${c.id}" style="display:block;text-decoration:none;color:inherit">
    <div class="row"><b>${esc(c.name)}</b>${cardTag(c)}</div>
    <div class="m">${cardNo(c)} · ${esc(c.phone)}${c.plate?' · <span class="plate">'+esc(c.plate)+'</span>':''}${c.model?' '+esc(c.model):''}</div>
    <div>${esc(c.planName||'Service Card')} · ${fmt(c.price)} · ${esc(c.payStatus||'Pending')} (${esc(c.payMethod||'UPI')})</div>
    <div class="m">Bought: ${fd(c.start)} (${cardAge(c)} days ago) · Valid till: ${fd(cardExp(c))} · <b>${cardLeft(c)>=0?cardLeft(c)+' days left':'Expired '+Math.abs(cardLeft(c))+' days ago'}</b></div>
    <div class="m">Payment to: ${esc(c.payeeName||'-')} · ${esc(c.source||'')}</div>
  </a>`).join('')||empty('No card registrations found. Register a card or share the online buy form.')}`};

V.cardp=i=>{ensureCards();const c=D.cards.find(x=>x.id==i);if(!c)return empty('Card not found');
  return `<a href="#cards">← Service Cards</a><h2>${esc(c.name)}</h2>
  <div class="card cmcard">
    <div class="row"><b>Craft Motors Service Card</b>${cardTag(c)}</div>
    <div style="font:700 26px var(--fd);letter-spacing:1px;margin:8px 0">${cardNo(c)}</div>
    <div>${esc(c.planName||'Service Card')} · ${fmt(c.price)}</div>
    <div class="m" style="color:#ffffffc9">${c.plate?esc(c.plate)+' · ':''}${esc(c.model||'')} · ${esc(c.phone)}</div>
  </div>
  <div class="card">
    <div class="row"><span class="m">Bought / registered</span><b>${fd(c.start)} (${cardAge(c)} days ago)</b></div>
    <div class="row"><span class="m">Validity</span><b>${c.days} days</b></div>
    <div class="row"><span class="m">Valid till</span><b>${fd(cardExp(c))}</b></div>
    <div class="row"><span class="m">Remaining</span><b>${cardLeft(c)>=0?cardLeft(c)+' days left':'Expired '+Math.abs(cardLeft(c))+' days ago'}</b></div>
    <div class="row"><span class="m">Payment</span><b>${esc(c.payStatus||'Pending')} · ${esc(c.payMethod||'UPI')}</b></div>
    <div class="row"><span class="m">Payment to</span><b>${esc(c.payeeName||'-')}</b></div>
    <div class="row"><span class="m">UPI ID</span><b>${esc(c.payeeUpi||'-')}</b></div>
    <div class="row"><span class="m">Source</span><b>${esc(c.source||'-')}${c.createdBy?' by '+esc(c.createdBy):''}</b></div>
    ${c.notes?`<div style="margin-top:8px"><span class="m">Notes</span><br>${esc(c.notes)}</div>`:''}
    ${(c.renews||[]).length?`<h3>Renewals</h3>${c.renews.map(r=>`<div class="m">${fd(r.d)} · +${r.days} days · ${fmt(r.price)} · ${esc(r.payStatus||'')}</div>`).join('')}`:''}
  </div>
  ${couponHtml(c,true)}
  <div class="row" style="flex-wrap:wrap;justify-content:flex-start">
    ${c.payStatus!='Paid'?`<button onclick="approveCard(${c.id})">Verify payment &amp; activate</button>`:''}
    <button class="s" onclick="registerCard(D.cards.find(x=>x.id==${c.id}))">Edit registration</button>
    <button class="s" onclick="renewCard(${c.id})">Renew card</button>
    <a class="btn s" target="_blank" href="${custWaLink(c)}" style="background:var(--c2);color:var(--t);border:1px solid var(--b)">WhatsApp customer</a>
    <button class="s" onclick="toggleCancelCard(${c.id})">${c.cancelled?'Restore card':'Cancel card'}</button>
    <button class="d" onclick="deleteCard(${c.id})">Delete</button>
  </div>`};

function registerCard(c){ensureCards();const p=planById(c&&c.planId);
  form(c?'Edit card registration':'Register / sell a card',[
    {n:'name',l:'Customer name',r:1,v:c?.name},
    {n:'phone',l:'Customer mobile number',r:1,v:c?.phone},
    {n:'plate',l:'Vehicle number',v:c?.plate},
    {n:'model',l:'Vehicle model',v:c?.model},
    {n:'planId',l:'Card plan',v:c?.planId||p.id,o:D.cardPlans.map(x=>[x.id,x.name+' — '+(x.price?fmt(x.price):'price not set')+', '+x.days+' days'])},
    {l:'',txt:'Plan change karne par neeche price aur validity bhi usi plan ke hisaab se check kar lein.'},
    {n:'start',l:'Card bought / start date',t:'date',r:1,v:c?.start||today()},
    {n:'days',l:'Validity (days)',t:'number',r:1,v:c?.days||p.days||365},
    {n:'price',l:'Card price (₹)',t:'number',r:1,v:c?.price??p.price??0},
    {n:'payStatus',l:'Payment status',v:c?.payStatus||'Paid',o:[['Paid','Paid'],['Pending','Pending verification']]},
    {n:'payMethod',l:'Payment method',v:c?.payMethod||'UPI',o:[['UPI','UPI / QR code'],['Cash','Cash'],['Card','Debit / credit card'],['Bank transfer','Bank transfer']]},
    {n:'payTo',l:'Payment received by (owner / staff UPI)',v:c?.payTo||'owner',o:payees().map(x=>[x.key,x.name+(x.upi?' — '+x.upi:' — UPI not set')])},
    {n:'notes',l:'Notes',t:'area',v:c?.notes}
  ],v=>{
    const phone=String(v.phone||'').replace(/\D/g,'');
    if(phone.length<10)return'Enter a valid 10-digit mobile number';
    if(!v.start)return'Start date is required';
    if(!( +v.days>0))return'Validity must be more than 0 days';
    const plan=planById(+v.planId),payee=payeeByKey(v.payTo);
    const data={name:v.name,phone:v.phone,plate:String(v.plate||'').toUpperCase().replace(/\s/g,''),model:v.model,
      planId:plan.id,planName:plan.name,start:v.start,days:+v.days,exp:dAdd(v.start,+v.days),price:+v.price||0,
      payStatus:v.payStatus,payMethod:v.payMethod,payTo:payee.key,payeeName:payee.name,payeeUpi:payee.upi,txn:v.txn,notes:v.notes};
    if(c){Object.assign(c,data);log('Edit service card '+cardNo(c)+' '+c.name)}
    else{const nc={id:id(),no:++D.cn,...data,source:'Registered by '+(isM()?'manager':'owner'),createdBy:S?S.name:'',createdAt:today()+' '+now(),renews:[]};
      D.cards.push(nc);log('Register service card '+cardNo(nc)+' '+nc.name)}
  })}

function planForm(p){ensureCards();
  form(p?'Edit card plan':'Add card plan',[
    {n:'name',l:'Plan name',r:1,v:p?.name},
    {n:'price',l:'Price (₹)',t:'number',r:1,v:p?.price??0},
    {n:'days',l:'Validity (days)',t:'number',r:1,v:p?.days||365},
    {n:'desc',l:'Benefits / details shown to customer',t:'area',v:p?.desc},
    {n:'active',l:'Show in online buy form?',v:p&&!p.active?'':'1',o:[['1','Yes, show online'],['','No, hide online']]}
  ],v=>{
    if(!( +v.days>0))return'Validity must be more than 0 days';
    const data={name:v.name,price:+v.price||0,days:+v.days,desc:v.desc,active:v.active=='1'};
    if(p)Object.assign(p,data);else D.cardPlans.push({id:id(),...data});
    log('Save card plan '+v.name);
  })}

function cardSettings(){ensureCards();
  form('Card payment settings',[
    {n:'upi',l:'Owner UPI ID',v:D.set.upi},
    {n:'upiName',l:'Owner / shop name shown in UPI payment',v:D.set.upiName||'Craft Motors'},
    {n:'wa',l:'Workshop WhatsApp number for online registrations',v:D.set.wa||''},
    {l:'',txt:'Staff ki UPI ID add karne ke liye Staff > Edit staff mein “UPI ID (for card payments)” bharein. QR image Service Cards page se upload kar sakte hain.'}
  ],v=>{
    const upi=String(v.upi||'').trim();
    if(upi&&!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi))return'Enter a valid UPI ID, for example name@okhdfcbank';
    D.set.upi=upi;D.set.upiName=v.upiName||'Craft Motors';D.set.wa=String(v.wa||'').replace(/\D/g,'');
    log('Update card payment settings');
  })}

function approveCard(i){const c=D.cards.find(x=>x.id==i);if(!c)return;c.payStatus='Paid';c.cancelled=false;log('Verify card payment '+cardNo(c));save();toast('Card activated');render()}
function toggleCancelCard(i){const c=D.cards.find(x=>x.id==i);if(!c)return;c.cancelled=!c.cancelled;log((c.cancelled?'Cancel':'Restore')+' service card '+cardNo(c));save();render()}
function deleteCard(i){ask('Delete this card registration?',()=>{D.cards=D.cards.filter(x=>x.id!=i);location.hash='#cards'})}
function renewCard(i){const c=D.cards.find(x=>x.id==i);if(!c)return;const p=planById(c.planId);
  form('Renew '+cardNo(c),[
    {n:'days',l:'Add validity (days)',t:'number',r:1,v:p.days||365},
    {n:'price',l:'Renewal price (₹)',t:'number',r:1,v:p.price||0},
    {n:'payStatus',l:'Payment status',v:'Paid',o:[['Paid','Paid'],['Pending','Pending verification']]},
    {n:'payMethod',l:'Payment method',v:'UPI',o:[['UPI','UPI / QR code'],['Cash','Cash'],['Card','Debit / credit card'],['Bank transfer','Bank transfer']]},
    {n:'payTo',l:'Payment received by',v:c.payTo||'owner',o:payees().map(x=>[x.key,x.name+(x.upi?' — '+x.upi:'')])},
  ],v=>{
    if(!( +v.days>0))return'Validity must be more than 0 days';
    const base=cardLeft(c)>=0?cardExp(c):today(),payee=payeeByKey(v.payTo);
    c.exp=dAdd(base,+v.days);c.days=dDiff(c.start,c.exp);c.price=(+c.price||0)+(+v.price||0);
    c.payStatus=v.payStatus;c.payMethod=v.payMethod;c.payTo=payee.key;c.payeeName=payee.name;c.payeeUpi=payee.upi;c.txn='';c.cancelled=false;
    (c.renews=c.renews||[]).push({d:today(),days:+v.days,price:+v.price||0,payStatus:v.payStatus,payMethod:v.payMethod,payeeName:payee.name,txn:''});
    log('Renew service card '+cardNo(c));
  })}

// Public online form: no login needed. On a single-file app the request is saved
// in this browser and also sent to the workshop on WhatsApp for verification.
V.buycard=()=>{ensureCards();
  const done=BC.done&&D.cards.find(c=>c.id==BC.done);
  if(done)return `<div class="lg"><img src="${LOGO}" alt="Craft Motors" class="lgl"><h1>Registration received</h1><div class="m">Payment verification ke baad owner/manager aapka card activate karenge.</div></div>
    <div class="card cmcard"><div class="row"><b>Craft Motors Service Card</b>${cardTag(done)}</div>
    <div style="font:700 26px var(--fd);letter-spacing:1px;margin:8px 0">${cardNo(done)}</div>
    <div>${esc(done.name)} · ${esc(done.planName)} · ${fmt(done.price)}</div>
    <div class="m" style="color:#ffffffc9">Valid till ${fd(cardExp(done))}</div></div>
    <a class="btn" target="_blank" href="${cardWaLink(done)}" style="display:block">Send registration to Craft Motors on WhatsApp</a>
    <button class="s" style="width:100%;margin-top:10px" onclick="BC.done=0;render()">Buy another card</button>
    <a class="btn s" href="#${S?'dash':'login'}" style="display:block;margin-top:10px;background:var(--c2);color:var(--t);border:1px solid var(--b)">${S?'Back to app':'Back to sign in'}</a>`;
  const plans=D.cardPlans.filter(p=>p.active);
  return `<div class="lg"><img src="${LOGO}" alt="Craft Motors" class="lgl"><h1>Membership Card khareedein</h1>
    <div class="m">Sirf 3 easy step: <b>1.</b> Apni jaankari bharein &nbsp; <b>2.</b> QR scan karke payment karein &nbsp; <b>3.</b> Registration bhejein</div></div>
  <div class="card">
    <label>Step 1 — Aapka naam *</label><input id="bc_name" autocomplete="name" placeholder="Full name">
    <label>Aapka mobile number *</label><input id="bc_phone" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number">
    <label>Gaadi ka number</label><input id="bc_plate" placeholder="e.g. JH01AB1234" style="text-transform:uppercase">
    <label>Gaadi ka model</label><input id="bc_model" placeholder="e.g. Swift, Creta, Scorpio">
    <label>Card plan chunein *</label>
    <select id="bc_plan" onchange="bcUpdate()">${plans.map(p=>`<option value="${p.id}">${esc(p.name)} — ${p.price?fmt(p.price):'price to confirm'} · ${p.days} days</option>`).join('')||'<option value="">No plan available online yet</option>'}</select>
    <div id="bc_desc" class="m" style="margin:-4px 0 10px"></div>
    <label>Step 2 — Payment kisko karna hai *</label>
    <select id="bc_payto" onchange="bcUpdate()">${payees().map(p=>`<option value="${esc(p.key)}">${esc(p.name)}${p.upi?' — '+esc(p.upi):' — UPI ID not set'}</option>`).join('')}</select>
    <div class="card" style="text-align:center;background:var(--c2)">
      <div class="m">Aapko itna payment karna hai</div><div id="bc_amount" style="font:700 34px var(--fd)">-</div>
      <div id="bc_qr" class="qrbox"></div>
      <div id="bc_upi" class="m" style="word-break:break-all"></div>
      <div class="row" style="justify-content:center;flex-wrap:wrap;margin-top:10px">
        <a id="bc_phonepe" class="btn" href="#" style="background:#5f259f">PhonePe</a>
        <a id="bc_gpay" class="btn" href="#" style="background:#1a73e8">Google Pay</a>
        <a id="bc_paytm" class="btn" href="#" style="background:#00b9f1">Paytm</a>
        <a id="bc_bhim" class="btn" href="#" style="background:#f26522">BHIM UPI</a>
        <a id="bc_pay" class="btn" href="#">Any UPI app</a>
        <button type="button" class="s" onclick="bcCopyUpi()">Copy UPI ID</button>
      </div>
      <div class="m" style="margin-top:8px">PhonePe, Google Pay, Paytm ya BHIM — kisi bhi app se QR scan karke payment karein. Amount apne aap bhara aayega.</div>
    </div>
    <div class="m" style="margin:6px 0 10px"><b>Step 3 —</b> Payment ke baad neeche wala button dabakar registration bhej dein.</div>
    <label>Kuch aur batana hai? (optional)</label><textarea id="bc_notes" rows="2" placeholder="Koi extra jaankari"></textarea>
    <div id="bc_er" style="color:var(--r);margin-bottom:8px"></div>
    <button style="width:100%" onclick="bcSubmit()">Registration bhejein</button>
    <div class="m" style="margin-top:8px">Registration bhejne ke baad WhatsApp wala button dabayein, taaki workshop aapka payment check karke card chalu kar de.</div>
  </div>
  <div class="card">
    <b>Pehle se card liya hai?</b>
    <div class="m">Apna mobile number daal kar dekhein card kitne din aur chalega.</div>
    <input id="bc_check" placeholder="Mobile number or CMC-000001">
    <button class="s" style="width:100%" onclick="bcCheck()">Mera card dekhein</button>
    <div id="bc_result" style="margin-top:10px"></div>
  </div>
  <a class="btn s" href="#${S?'dash':'login'}" style="display:block;background:var(--c2);color:var(--t);border:1px solid var(--b)">${S?'Back to app':'Workshop sign in'}</a>`};

function bcSel(){ensureCards();const plan=planById(+(document.getElementById('bc_plan')||{}).value);
  const payee=payeeByKey((document.getElementById('bc_payto')||{}).value||'owner');return{plan,payee}}
function bcUpdate(){const a=document.getElementById('bc_amount');if(!a)return;const{plan,payee}=bcSel();
  document.getElementById('bc_desc').textContent=plan.desc||'';
  a.textContent=plan.price?fmt(plan.price):'Price to confirm';
  document.getElementById('bc_upi').textContent=payee.upi?('UPI ID: '+payee.upi):'Is payee ki UPI ID abhi set nahi hai. Workshop se sampark karein.';
  const link=upiLink(payee,plan.price,'Craft Motors Service Card - '+plan.name);
  const pay=document.getElementById('bc_pay');pay.href=link||'#';pay.style.opacity=link?'1':'.45';pay.style.pointerEvents=link?'auto':'none';
  [['bc_phonepe',phonePeLink(payee,plan.price,'Craft Motors Service Card')],['bc_gpay',gpayLink(payee,plan.price,'Craft Motors Service Card')],['bc_paytm',paytmLink(payee,plan.price,'Craft Motors Service Card')],['bc_bhim',bhimLink(payee,plan.price,'Craft Motors Service Card')]].forEach(([id,u])=>{const a=document.getElementById(id);if(a){a.href=u||'#';a.style.opacity=u?'1':'.45';a.style.pointerEvents=u?'auto':'none'}});
  const box=document.getElementById('bc_qr');box.innerHTML='';
  if(payee.qr){box.innerHTML=`<img src="${payee.qr}" alt="UPI QR code" style="width:220px;max-width:80vw;border-radius:12px;background:#fff;padding:8px">`}
  else if(link&&window.QRCode){try{new QRCode(box,{text:link,width:220,height:220,correctLevel:QRCode.CorrectLevel.M})}catch(e){box.innerHTML='<div class="m">QR code nahi ban paya. UPI ID ya Pay with UPI app button use karein.</div>'}}
  else box.innerHTML='<div class="m">QR code ke liye internet chahiye, ya workshop QR image upload kare. Tab tak UPI ID / Pay button use karein.</div>';
}
function bcCopyUpi(){const{payee}=bcSel();if(!payee.upi)return toast('UPI ID not set');
  if(navigator.clipboard)navigator.clipboard.writeText(payee.upi).then(()=>toast('UPI ID copied')).catch(()=>toast(payee.upi));else toast(payee.upi)}
function bcSubmit(){ensureCards();const{plan,payee}=bcSel();
  const g=x=>document.getElementById(x).value.trim(),er=document.getElementById('bc_er');
  const name=g('bc_name'),phone=g('bc_phone');
  if(!name)return er.textContent='Please enter your name';
  if(phone.replace(/\D/g,'').length<10)return er.textContent='Please enter a valid 10-digit mobile number';
  if(!plan.id)return er.textContent='No card plan is available online yet';
  const c={id:id(),no:++D.cn,name,phone,plate:g('bc_plate').toUpperCase().replace(/\s/g,''),model:g('bc_model'),
    planId:plan.id,planName:plan.name,start:today(),days:+plan.days||365,exp:dAdd(today(),+plan.days||365),price:+plan.price||0,
    payStatus:'Pending',payMethod:'UPI',payTo:payee.key,payeeName:payee.name,payeeUpi:payee.upi,txn:'',notes:g('bc_notes'),
    source:'Online buy form',createdBy:S?S.name:'Customer online',createdAt:today()+' '+now(),renews:[]};
  D.cards.push(c);BC.done=c.id;if(S)log('Online service card registration '+cardNo(c));save();render();window.scrollTo(0,0)}
function bcCheck(){ensureCards();const q=document.getElementById('bc_check').value.trim().toLowerCase(),box=document.getElementById('bc_result');
  if(!q)return box.innerHTML='<div class="m">Mobile number ya card number daalein.</div>';
  const L=D.cards.filter(c=>cardNo(c).toLowerCase()==q||String(c.phone).replace(/\D/g,'').endsWith(q.replace(/\D/g,''))&&q.replace(/\D/g,'').length>=10);
  box.innerHTML=L.length?L.map(c=>`<div class="card" style="margin:8px 0"><div class="row"><b>${cardNo(c)}</b>${cardTag(c)}</div><div>${esc(c.name)} · ${esc(c.planName||'')}</div><div class="m">Bought ${fd(c.start)} (${cardAge(c)} days ago) · Valid till ${fd(cardExp(c))} · ${cardLeft(c)>=0?cardLeft(c)+' days left':'Expired'}</div><div class="m">Coupons left: ${couponLeftText(c)}</div></div>`).join('')
    :'<div class="m">Is number par koi card registration nahi mila. Agar aapne abhi khareeda hai to workshop se payment verification karwayein.</div>'}


// --- Craft Motors Privilege Card coupon management (exact booklet) ---
const COUPONS=[
  ['Oil Service Offer (Free Labor + Alignment)',4,'Free'],
  ['Complete Car Washing',6,'@ ₹99'],
  ['Wheel Alignment',4,'@ ₹99'],
  ['Engine Scanning',2,'Free'],
  ['General Check-up',2,'Free'],
  ['Engine Flushing (Chemical Charges Extra)',4,'Free'],
  ['Tyre Rotation',2,'Free'],
  ['AC Check-up (Gas Charges Extra)',2,'Free'],
  ['Teflon Coating (3500 @ 50% Disc.)',2,'50% Disc.'],
  ['Interior Cleaning (1500 @ 50% Disc.)',2,'50% Disc.']
];
const COUPON_ALIAS={'Oil Service Offer (labour free)':'Oil Service Offer (Free Labor + Alignment)','Wheel Alignment Offer':'Wheel Alignment','AC Check-up Offer':'AC Check-up (Gas Charges Extra)','Engine Scanning Offer':'Engine Scanning','Washing':'Complete Car Washing','Flushing':'Engine Flushing (Chemical Charges Extra)'};
const couponName=n=>COUPON_ALIAS[n]||n;
// Coupon par customer ko kitna paisa dena hai (booklet ke hisaab se)
const couponPay=name=>{
  const n=couponName(String(name||'').replace('Paid via Membership Card Coupon — ',''));
  if(n=='Complete Car Washing'||n=='Wheel Alignment')return{amt:99,text:'Customer ko sirf ₹99 dena hai'};
  if(n.indexOf('Teflon')==0)return{amt:1750,text:'₹3,500 par 50% discount — customer ko ₹1,750 dena hai'};
  if(n.indexOf('Interior Cleaning')==0)return{amt:750,text:'₹1,500 par 50% discount — customer ko ₹750 dena hai'};
  if(n.indexOf('Engine Flushing')==0)return{amt:0,text:'Free — ₹0 (chemical charges alag)'};
  if(n.indexOf('AC Check-up')==0)return{amt:0,text:'Free — ₹0 (gas charges alag)'};
  if(n.indexOf('Oil Service')==0)return{amt:0,text:'Labour Free — ₹0 (oil/parts alag)'};
  return{amt:0,text:'Free — ₹0'};
};
const couponUsed=(c,name)=>(c.couponsUsed||[]).filter(u=>couponName(u.name)==name);
const couponLeftText=c=>COUPONS.map(([n,t])=>n.split(' (')[0]+' '+(t-couponUsed(c,n).length)+'/'+t).join(' · ');
const ordinal=n=>n+(n==1?'st':n==2?'nd':n==3?'rd':'th');
function couponHtml(c,canUse){
  const expired=cardLeft(c)<0,active=cardState(c)=='Active'||cardState(c)=='Expiring soon';
  const logRows=[];
  const cards=COUPONS.map(([n,t,tag])=>{
    const used=couponUsed(c,n),left=Math.max(0,t-used.length);
    used.forEach((u,i)=>logRows.push({n,num:i+1,d:u.d}));
    const chips=Array.from({length:t},(_,i)=>{
      const u=used[i];
      if(u)return `<div style="border:1px solid var(--b);border-radius:12px;padding:9px;background:var(--c2);opacity:.75"><b>${ordinal(i+1)} Coupon</b><div class="m">Used: ${fd(u.d)}</div></div>`;
      if(i==used.length&&canUse&&isO()&&active&&!expired)
        return `<div style="border:1px solid var(--g);border-radius:12px;padding:9px"><b>${ordinal(i+1)} Coupon</b><button class="sm" style="display:block;width:100%;margin-top:7px;background:var(--g)" onclick="useCoupon(${c.id},'${esc(n)}')">Redeem / Use Coupon</button></div>`;
      return `<div style="border:1px dashed var(--b);border-radius:12px;padding:9px"><b>${ordinal(i+1)} Coupon</b><div class="m">${expired?'Card expired':active?'Available':'Card active hone par milega'}</div></div>`;
    }).join('');
    return `<div class="card" style="margin:0"><div class="row"><b>${esc(n)}</b><span class="tag ${left?'ok':'low'}">${tag}</span></div>
    <div style="margin:6px 0"><b>Used: ${used.length} / ${t}</b> &nbsp;·&nbsp; <b>Remaining: ${left}</b></div><div class="m" style="margin-bottom:6px">💵 ${couponPay(n).text}</div>
    <div style="height:8px;background:var(--c2);border-radius:99px;overflow:hidden;margin-bottom:10px"><div style="height:100%;width:${t?used.length/t*100:0}%;background:var(--a)"></div></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px">${chips}</div>
    ${canUse&&isO()&&used.length?`<button class="sm s" style="margin-top:9px" onclick="undoCoupon(${c.id},'${esc(n)}')">Undo last coupon</button>`:''}</div>`;
  }).join('');
  logRows.sort((a,b)=>String(a.d).localeCompare(String(b.d)));
  const logTable=logRows.length?`<h3>Date of using Coupons</h3><div class="card" style="padding:6px 14px">${logRows.map(r=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--b)"><span><b>${esc(r.n)}</b><br><span class="m">${ordinal(r.num)} Coupon</span></span><b>${fd(r.d)}</b></div>`).join('')}</div>`
    :`<h3>Date of using Coupons</h3><div class="card m">Abhi koi coupon use nahi hua hai.</div>`;
  return `<h3>Craft Motors Privilege Card — Coupons</h3>
  ${expired?'<div class="card" style="border-color:var(--r);color:var(--r)"><b>Card Expired</b> — 1 saal ki validity khatm ho gayi hai. Coupons ab redeem nahi honge.</div>':''}
  <div class="grid">${cards}</div>
  ${logTable}
  <div class="m" style="margin:10px 0">Important: All types of consumable oil, spare parts, chemical charges (flushing) aur gas charges (AC check-up) alag se chargeable hain. Sirf jahan likha hai wahan labour free hai.</div>`;
}
function useCoupon(i,name){const c=D.cards.find(x=>x.id==i);if(!c)return;
  const spec=COUPONS.find(([n])=>n==name);if(!spec)return;
  if(cardLeft(c)<0){toast('Card expired hai — coupon redeem nahi hoga');return}
  if(cardState(c)!='Active'&&cardState(c)!='Expiring soon'){toast('Pehle payment verify karke card active karein');return}
  const used=couponUsed(c,name);
  if(used.length>=spec[1]){toast('Is service ke saare '+spec[1]+' coupon use ho chuke hain');return}
  (c.couponsUsed=c.couponsUsed||[]).push({name,d:today(),by:S?S.name:''});
  log('Redeem coupon '+name+' '+ordinal(used.length+1)+' on '+cardNo(c));save();toast('Coupon redeemed — '+fd(today()));render()}
function undoCoupon(i,name){const c=D.cards.find(x=>x.id==i);if(!c||!c.couponsUsed)return;
  for(let k=c.couponsUsed.length-1;k>=0;k--)if(couponName(c.couponsUsed[k].name)==name){c.couponsUsed.splice(k,1);break}
  log('Undo coupon '+name+' on '+cardNo(c));save();render()}

// --- Front page, like the Craft Motors membership-card design ---
function frontHero(){
  ensureCards();const p=D.cardPlans.find(x=>x.active)||D.cardPlans[0]||{price:1999,days:365,name:'Privilege Membership Card'};
  return `<div class="proHero">
    <img src="${LOGO}" alt="Craft Motors logo" class="proLogo">
    <h1>Craft Motors</h1>
    <div class="proTag">Happy to Service</div>
    <p class="proSub">Multi Brand Car Service Centre<br>Ranchi Road, Near Pashuplan Vibhag, Daltonganj</p>
    <img src="${MEMBER_IMG}" alt="Craft Motors Membership Card" class="proCardImg">
    <div class="proPrice"><span><b>Privilege Membership Card</b><br><span class="m">Poora 1 saal valid · Service coupons included</span></span><b class="proAmt">${fmt(p.price||1999)}</b></div>
    <a class="btn proCta" href="#buycard">Membership Card khareedein — ${fmt(p.price||1999)}</a>
    <a class="btn proCta2" target="_blank" href="https://wa.me/${waNum()}?text=${encodeURIComponent('Namaste Craft Motors, mujhe apni car ki service book karni hai.')}">WhatsApp par Service Book karein</a>
    <div class="proBenefits">
      <div><b>Oil Service</b><span>Labour Free</span></div>
      <div><b>Wheel Alignment</b><span>Sirf ₹99</span></div>
      <div><b>AC Check-up</b><span>Free</span></div>
      <div><b>Engine Scanning</b><span>Free</span></div>
    </div>
    <div class="proSteps">
      <div><span>1</span><b>Form bharein</b><small>Naam aur mobile number</small></div>
      <div><span>2</span><b>Payment karein</b><small>QR scan ya PhonePe / GPay</small></div>
      <div><span>3</span><b>Card activate</b><small>Workshop verify karke chalu karega</small></div>
    </div>
    <div class="proCall">
      <a href="tel:9304112333">Call: 9304112333</a>
      <a href="tel:8340702827">Call: 8340702827</a>
    </div>
    <details class="proBooklet"><summary>Poori Privilege Booklet aur coupons dekhein</summary>
      <img src="${BOOKLET_IMG}" alt="Craft Motors Privilege Booklet">
    </details>
  </div>`;
}
function custLogin(){
  const inp=document.getElementById('custPhone'),er=document.getElementById('le');
  const phone=(inp.value||'').replace(/\D/g,'');
  if(phone.length<10)return er.textContent='Enter your 10-digit mobile number';
  ensureCards();const c=D.cards.find(x=>String(x.phone).replace(/\D/g,'').endsWith(phone.slice(-10)));
  S={role:'customer',name:c?c.name:'Customer',phone,id:0};
  location.hash='#mycard';render();
}
V.login=()=>`${frontHero()}
<div class="card">
  <h2 style="text-align:center;margin-bottom:4px">Login karein</h2>
  <p class="m" style="text-align:center;margin-top:0">Aap customer hain, owner hain ya staff?</p>
  <div class="seg">
    <button class="${LT=='c'?'on':''}" onclick="LT='c';render()">Customer</button>
    <button class="${LT=='o'?'on':''}" onclick="LT='o';render()">Owner</button>
    <button class="${LT=='s'?'on':''}" onclick="LT='s';render()">Staff</button>
  </div>
  ${LT=='c'?`<label>Mobile number</label><input id="custPhone" inputmode="tel" autocomplete="tel" placeholder="Apna 10-digit mobile number likhein">
    <div id="le" style="color:var(--r);margin-bottom:8px"></div>
    <button onclick="custLogin()" style="width:100%">Customer login</button>
    <p class="m" style="text-align:center">Apna card, bachi hui validity aur coupons dekhein.</p>
    <a class="btn s" href="#buycard" style="display:block;background:var(--c2);color:var(--t);border:1px solid var(--b)">Naye customer? Membership Card khareedein — ₹1999 / 1 Saal</a>`
  :`${LT=='s'?`<label>Staff name</label><select id="who">${D.staff.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')||'<option value="">No staff added yet</option>'}</select>`:''}
    ${LT=='o'&&!D.pin?`<label>Create owner Password</label><input id="pin" type="password" placeholder="Owner password likhein">
    <label>Confirm owner Password</label><input id="pin2" type="password" placeholder="Dobara password likhein">
    <div id="le" style="color:var(--r);margin-bottom:8px"></div>
    <button onclick="setupOwnerPin()" style="width:100%">Create owner account &amp; sign in</button>`
    :`<label>${LT=='o'?'Owner Password':'Staff PIN'}</label><input id="pin" type="password" placeholder="${LT=='o'?'Owner password likhein':'Staff PIN likhein'}">
    <div id="le" style="color:var(--r);margin-bottom:8px"></div>
    <button onclick="login()" style="width:100%">Sign in as ${LT=='o'?'owner':'staff'}</button>`}
    <p class="m" style="text-align:center">${LT=='o'?'Owner sees everything, including all card registrations.':'Staff see only their own work, attendance and photos.'}</p>`}
</div>`;

V.mycard=()=>{ensureCards();
  const phone=String(S&&S.phone||'').replace(/\D/g,'');
  const mine=D.cards.filter(c=>String(c.phone).replace(/\D/g,'').endsWith(phone.slice(-10)));
  if(!mine.length)return `${frontHero()}<div class="card" style="text-align:center"><h2>Abhi aapka Membership Card nahi mila</h2>
    <p class="m">Is mobile number (${esc(S.phone||'')}) par koi card registration nahi hai. Online form bhar kar UPI/QR se payment karein, workshop verify karke card activate kar dega.</p>
    <a class="btn" href="#buycard" style="display:block">Buy Membership Card — ₹1999 / 1 Year</a></div>`;
  return `<h2>My Membership Card</h2>${mine.map(c=>`
    <div class="card cmcard"><div class="row"><b>Craft Motors</b>${cardTag(c)}</div>
      <div style="font:700 26px var(--fd);letter-spacing:1px;margin:8px 0">${cardNo(c)}</div>
      <div>${esc(c.name)} · ${esc(c.planName||'Privilege Membership Card')}</div>
      <div class="m" style="color:#ffffffc9">${c.plate?esc(c.plate)+' · ':''}${esc(c.model||'')}</div>
    </div>
    <div class="card">
      <div class="row"><span class="m">Card liya tha</span><b>${fd(c.start)} (${cardAge(c)} din pehle)</b></div>
      <div class="row"><span class="m">Valid till</span><b>${fd(cardExp(c))}</b></div>
      <div class="row"><span class="m">Kitna bacha hai</span><b>${cardLeft(c)>=0?cardLeft(c)+' days left':'Expired'}</b></div>
      <div class="row"><span class="m">Payment</span><b>${esc(c.payStatus||'Pending')} · ${fmt(c.price)}</b></div>
    </div>
    <a class="btn bookBtn" target="_blank" href="https://wa.me/${waNum()}?text=${encodeURIComponent('Namaste Craft Motors, mujhe service book karni hai. Mera card number '+cardNo(c)+' hai.')}">🗓 Book Service</a>
  `).join('')}`};

function setupOwnerPin(){
  const p=document.getElementById('pin').value,p2=document.getElementById('pin2').value,er=document.getElementById('le');
  if(!/^\d{4}$/.test(p))return er.textContent='PIN must be 4 digits';
  if(p!==p2)return er.textContent='Both PINs do not match';
  D.pin=p;S={role:'owner',name:'Owner',id:0};log('Owner account created');save();location.hash='#dash';render();
}
// Fresh system: no backup snapshots are kept in this version.
async function snapNow(){return null}

// --- QR / UPI / PhonePe payments everywhere ---
const appPayLink=(scheme,p,amount,note)=>{if(!p||!p.upi)return'';let u=scheme+'pay?pa='+encodeURIComponent(p.upi)+'&pn='+encodeURIComponent(p.name.replace(/ \(.*\)$/,''))+'&cu=INR&tn='+encodeURIComponent(note||'Craft Motors payment');if(+amount>0)u+='&am='+encodeURIComponent(amount);return u};
const phonePeLink=(p,amount,note)=>appPayLink('phonepe://',p,amount,note);
const gpayLink=(p,amount,note)=>appPayLink('tez://upi/',p,amount,note);
const paytmLink=(p,amount,note)=>appPayLink('paytmmp://',p,amount,note);
const bhimLink=(p,amount,note)=>appPayLink('bhim://',p,amount,note);
function payQrHtml(p,amount,note){
  const link=upiLink(p,amount,note),pp=phonePeLink(p,amount,note);
  if(!p||!p.upi)return `<div class="card" style="border-left:4px solid var(--r)"><b>UPI ID set nahi hai</b><div class="m">Pehle UPI ID daalein, phir QR code aur PhonePe payment automatic amount ke saath chalega.</div></div>`;
  return `<div class="card" style="text-align:center">
    <div class="m">Scan karke payment karein</div>
    <div style="font:700 34px var(--fd)">${amount?fmt(amount):'Amount daalein'}</div>
    <div class="qrbox">${p.qr?`<img src="${p.qr}" alt="UPI QR code" style="width:220px;max-width:80vw">`:`<div class="qrgen" data-link="${esc(link)}"></div>`}</div>
    <div><b>${esc(p.name)}</b></div><div class="m" style="word-break:break-all">UPI ID: ${esc(p.upi)}</div>
    <div class="row" style="justify-content:center;flex-wrap:wrap;margin-top:12px">
      <a class="btn" href="${pp}" style="background:#5f259f">PhonePe</a>
      <a class="btn" href="${gpayLink(p,amount,note)}" style="background:#1a73e8">Google Pay</a>
      <a class="btn" href="${paytmLink(p,amount,note)}" style="background:#00b9f1">Paytm</a>
      <a class="btn" href="${bhimLink(p,amount,note)}" style="background:#f26522">BHIM UPI</a>
      <a class="btn" href="${link}">Any UPI app</a>
      <button type="button" class="s" onclick="copyText('${esc(p.upi)}','UPI ID copied')">Copy UPI ID</button>
    </div>
    <div class="m" style="margin-top:8px">PhonePe, Google Pay, Paytm, BHIM ya koi bhi UPI app khulte hi amount automatic bhara milega.</div>
    ${p.key=='owner'?`<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600;color:var(--a)">Owner ka original scanner dekhein</summary><img src="${OWNER_QR}" alt="Owner UPI scanner" style="width:230px;max-width:80vw;border-radius:14px;margin-top:10px"></details>`:''}
  </div>`;
}
function drawQrs(){
  document.querySelectorAll('.qrgen').forEach(el=>{
    if(el.dataset.done)return;el.dataset.done='1';
    if(window.QRCode){try{new QRCode(el,{text:el.dataset.link,width:220,height:220,correctLevel:QRCode.CorrectLevel.M})}catch(e){el.innerHTML='<div class="m">QR nahi ban paya, UPI ID use karein.</div>'}}
    else el.innerHTML='<div class="m">QR ke liye internet chahiye. UPI ID / PhonePe button use karein.</div>';
  });
}
function copyText(t,msg){
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast(msg||'Copied')).catch(()=>toast(t));
  else toast(t);
}
function payModal(payeeKey,amount,note,title){
  ensureCards();const p=payeeByKey(payeeKey);
  const o=document.createElement('div');o.className='ov';
  o.innerHTML=`<div><h2>${esc(title||'Online payment')}</h2>${payQrHtml(p,amount,note)}
  <button class="s" style="width:100%" onclick="this.closest('.ov').remove()">Close</button></div>`;
  document.body.appendChild(o);drawQrs();
}
const buyCardLink=()=>location.href.split('#')[0]+'#buycard';
function sendCardLink(){
  const link=buyCardLink();
  const text=`Namaste! Craft Motors (Ranchi Road, Daltonganj) ka Privilege Membership Card ab online mil raha hai — sirf ₹1999 me poora 1 saal, service coupons aur offers ke saath.\nCard lene ke liye yahan click karein: ${link}\nPayment UPI/QR/PhonePe se online ho jayega. Call: 9304112333 / 8340702827\n— Craft Motors, Happy to Service`;
  const o=document.createElement('div');o.className='ov';
  o.innerHTML=`<div><h2>Customer ko card buying link bhejein</h2>
  <div class="card m" style="word-break:break-all">${esc(link)}</div>
  <div class="row" style="flex-wrap:wrap;justify-content:flex-start">
    <a class="btn" target="_blank" href="https://wa.me/?text=${encodeURIComponent(text)}">WhatsApp par bhejein</a>
    <button class="s" onclick="copyText('${esc(link)}','Card link copied')">Copy link</button>
    <button class="s" onclick="copyText(\`${esc(text)}\`,'Message copied')">Copy message</button>
  </div>
  <button class="s" style="width:100%;margin-top:12px" onclick="this.closest('.ov').remove()">Close</button></div>`;
  document.body.appendChild(o);
}
function ownerPayUpdate(){
  const a=+(document.getElementById('op_amount')||{}).value||0;
  const n=(document.getElementById('op_note')||{}).value||'Craft Motors payment';
  const box=document.getElementById('op_qr');if(!box)return;
  box.innerHTML=payQrHtml(payeeByKey('owner'),a,n);drawQrs();
}
// Payments page: owner QR at top, pending bills with direct PhonePe/QR
const _payView=V.pay;
V.pay=()=>{ensureCards();
  const pn=D.jobs.filter(j=>total(j)>0&&pst(j)!='Paid');
  const pendTotal=pn.reduce((a,j)=>a+Math.max(0,bal(j)),0);
  return `<h2>Payments</h2>
  <div class="card"><b>Owner ko online payment lein</b>
    <div class="m">Amount daalein — QR code, PhonePe aur UPI link mein amount automatic aa jayega. Customer scan karke ya PhonePe se direct pay karega.</div>
    <label>Amount (₹)</label><input id="op_amount" type="number" inputmode="decimal" value="${pendTotal||''}" placeholder="e.g. 1999" oninput="ownerPayUpdate()">
    <label>Payment kis liye hai</label><input id="op_note" value="Craft Motors payment" oninput="ownerPayUpdate()">
    ${!D.set.upi?`<button class="s" onclick="cardSettings()">Owner UPI ID daalein</button>`:''}
  </div>
  <div id="op_qr">${payQrHtml(payeeByKey('owner'),pendTotal,'Craft Motors payment')}</div>
  <button style="width:100%;margin-bottom:12px" onclick="sendCardLink()">Customer ko Membership Card buying link bhejein</button>
  ${pn.length?`<h3>Pending bill payment — direct PhonePe / QR</h3>${pn.map(j=>{
    const amt=Math.max(0,bal(j)),note='Craft Motors bill '+(j.inv||jn(j)),p=payeeByKey('owner');
    const wa='https://wa.me/'+(String(cu(j.cust).phone||'').replace(/\D/g,'').length==10?'91'+String(cu(j.cust).phone).replace(/\D/g,''):String(cu(j.cust).phone||'').replace(/\D/g,''))
      +'?text='+encodeURIComponent(`Namaste ${cu(j.cust).name}, Craft Motors bill ${j.inv||jn(j)} ka balance ${fmt(amt)} hai.\nUPI se pay karein: ${upiLink(p,amt,note)}\nOwner UPI ID: ${p.upi||'-'}\n— Craft Motors`);
    return `<div class="card"><div class="row"><span><b>${jn(j)} ${esc(ve(j.veh).model)}</b><br><span class="m">${esc(cu(j.cust).name)} · Balance</span></span><b>${fmt(amt)}</b></div>
    <div class="row" style="flex-wrap:wrap;justify-content:flex-start;margin-top:8px">
      <button class="sm" onclick="payModal('owner',${amt},'${esc(note)}','Bill payment QR')">QR code dikhayein</button>
      <a class="btn sm" href="${phonePeLink(p,amt,note)}" style="background:#5f259f">PhonePe se pay</a>
      <a class="btn sm s" target="_blank" href="${wa}" style="color:var(--t)">Customer ko payment link bhejein</a>
    </div></div>`}).join('')}`:''}
  ${_payView().replace('<h2>Payments</h2>','')}`;
};
// Bill page: balance payment QR + PhonePe at the bottom
const _billView=V.bill;
V.bill=i=>{ensureCards();const j=D.jobs.find(x=>x.id==i);let h=_billView(i);
  if(j&&j.inv&&bal(j)>0.005)h+=`<div class="noprint"><h3>Balance online pay karein</h3>${payQrHtml(payeeByKey('owner'),Math.max(0,bal(j)),'Craft Motors bill '+(j.inv||jn(j)))}</div>`;
  return h};
// Salary page: scan & pay each staff salary to their own UPI
const _salaryView=V.salary;
V.salary=()=>{ensureCards();let h=_salaryView();
  if(!isOwner())return h;
  const L=D.staff.filter(s=>+s.sal>0);
  h+=`<h3>Staff salary online payment — QR / PhonePe</h3>
  <div class="m" style="margin-bottom:8px">Har staff ki final salary amount automatic bhara aayega. QR scan karke ya PhonePe se direct staff ke UPI par salary bhejein, phir upar “Pay final salary” se record mark karein.</div>
  ${L.map(s=>{const si=salInfo(s,MS),p={key:'staff:'+s.id,name:s.name+' (Staff ID: '+sid(s)+')',upi:s.upi||'',qr:s.upiQr||''};
    return `<div class="card"><div class="row"><span><b>${esc(s.name)}</b> <span class="tag">Staff ID: ${sid(s)}</span><br><span class="m">${s.upi?'UPI: '+esc(s.upi):'Staff UPI ID nahi daali hai — Staff > Edit staff mein daalein'}</span></span><b>${fmt(si.pay)}</b></div>
    <div class="row" style="flex-wrap:wrap;justify-content:flex-start;margin-top:8px">
      ${s.upi?`<button class="sm" onclick="payModal('staff:${s.id}',${si.pay},'Craft Motors salary ${MS}','${esc(s.name)} salary QR')">QR scan karke salary dein</button>
      <a class="btn sm" href="${phonePeLink(p,si.pay,'Craft Motors salary '+MS)}" style="background:#5f259f">PhonePe se salary dein</a>
      <button class="sm s" onclick="photo(d=>D.staff.find(x=>x.id==${s.id}).upiQr=d,700)">Staff QR upload</button>`
      :`<button class="sm s" onclick="addStaff(D.staff.find(x=>x.id==${s.id}))">Staff UPI ID daalein</button>`}
    </div></div>`}).join('')||empty('Pehle staff add karke unki monthly salary aur UPI ID daalein')}`;
  return h};

// --- Staff QR image upload + confirm/countdown before opening payment app ---
function uploadQrImage(cb){
  const i=document.createElement('input');i.type='file';i.accept='image/*';
  i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;const r=new FileReader();
    r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),sc=Math.min(1,700/im.width);
      c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      cb(c.toDataURL('image/jpeg',.85))};im.src=r.result};
    r.readAsDataURL(f)};
  i.click();
}
function uploadStaffQr(){
  uploadQrImage(d=>{window._staffQr=d;
    const pv=document.getElementById('staffQrPrev');
    if(pv)pv.innerHTML=`<img src="${d}" alt="Staff QR code" style="width:170px;max-width:70vw;border-radius:12px;margin-top:8px;display:block">`;
    toast('Staff QR image added')});
}
const PAY_APPS=[['phonepe://','PhonePe'],['tez://','Google Pay'],['paytmmp://','Paytm'],['bhim://','BHIM UPI'],['upi://','UPI app']];
function confirmPay(appName,href){
  let pa='',pn='',am='';
  try{const u=new URL(href.replace(/^(phonepe|paytmmp|bhim|upi):\/\//,'https://x/').replace(/^tez:\/\/upi\//,'https://x/'));
    pa=u.searchParams.get('pa')||'';pn=u.searchParams.get('pn')||'';am=u.searchParams.get('am')||''}catch(e){}
  const o=document.createElement('div');o.className='ov ctr';o.id='payConfirm';
  o.innerHTML=`<div style="border-radius:20px;max-width:380px;margin:16px;text-align:center">
    <img src="${LOGO}" alt="Craft Motors" style="width:150px;border-radius:14px;margin-bottom:10px">
    <h2 style="margin:4px 0">${esc(appName)} se payment</h2>
    <div class="m">Payment is person ko jayega</div>
    <div style="font:700 22px var(--fd);margin-top:6px">${esc(pn||'Craft Motors')}</div>
    <div class="m" style="word-break:break-all">${esc(pa)}</div>
    <div style="font:700 42px var(--fd);color:var(--a);margin:10px 0">${am?fmt(+am):'Amount app mein bharein'}</div>
    <div id="payTimerBox">
      <div class="row"><button class="s" style="flex:1" onclick="document.getElementById('payConfirm').remove()">Cancel</button>
      <button style="flex:1" onclick="startPayTimer('${esc(appName)}','${esc(href)}')">Confirm — ${esc(appName)} kholein</button></div>
      <div class="m" style="margin-top:10px">Confirm karte hi timer chalega aur screen apne aap ${esc(appName)} app par chali jayegi. Amount pehle se bhara milega.</div>
    </div>
  </div>`;
  document.body.appendChild(o);
}
function startPayTimer(appName,href){
  const box=document.getElementById('payTimerBox');if(!box)return;
  let n=3;
  const draw=()=>{box.innerHTML=`<div class="m">${esc(appName)} khul raha hai…</div>
    <div style="font:700 72px/1.1 var(--fd);color:var(--a)">${n}</div>
    <div class="m">Timer khatm hote hi screen ${esc(appName)} app par switch ho jayegi</div>
    <button class="s" style="width:100%;margin-top:12px" onclick="window.location.href='${esc(href)}'">Wait nahi karna — abhi kholein</button>`};
  draw();
  const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);
      box.innerHTML=`<div style="font:700 30px var(--fd);color:var(--a)">${esc(appName)} khul raha hai…</div>`;
      window.location.href=href;
      setTimeout(()=>{const o=document.getElementById('payConfirm');if(o)o.remove()},2500);
    }else draw()},1000);
}
document.addEventListener('click',e=>{
  const a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
  const href=a.getAttribute('href')||'';
  const app=PAY_APPS.find(([scheme])=>href.indexOf(scheme)===0);
  if(!app)return;
  e.preventDefault();confirmPay(app[1],href);
});

// --- Digital membership card, universal payment links, smart-link portal ---
function custPendingByPhone(phone){
  const c=(D.cust||[]).find(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==String(phone||'').replace(/\D/g,'').slice(-10));
  if(!c)return 0;
  return (D.jobs||[]).filter(j=>j.cust==c.id).reduce((a,j)=>a+Math.max(0,bal(j)),0);
}
function digitalCardHtml(c){
  const st=cardState(c),rem=cardLeft(c),pend=custPendingByPhone(c.phone);
  const col=st=='Active'?'#128c4a':st=='Pending verification'?'#d97706':'#c81e1e';
  return `<div style="background:linear-gradient(135deg,#151515,#3a0d0d);color:#fff;border-radius:22px;padding:20px;margin-bottom:14px;box-shadow:0 14px 34px #00000033">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <img src="${LOGO}" alt="Craft Motors" style="width:130px;border-radius:12px">
      <span style="background:${col};color:#fff;font-weight:700;padding:6px 12px;border-radius:999px;font-size:13px">${esc(st)}</span>
    </div>
    <div style="margin-top:14px;font-size:13px;opacity:.75">MEMBERSHIP CARD · ${esc(cardNo(c))}</div>
    <div style="font:700 30px/1.15 var(--fd)">${esc(c.name)}</div>
    <div style="font-size:17px;margin-top:2px">${esc(c.plate||c.vehicle||'Gaadi number nahi diya')}${c.model?' · '+esc(c.model):''}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px">
      <div style="background:#ffffff1a;border-radius:14px;padding:12px"><div style="font-size:12px;opacity:.75">VALIDITY</div><b style="font-size:18px">${rem>=0?rem+' din bache':'Khatm ho gaya'}</b><div style="font-size:13px;opacity:.85">${fd(cardExp(c))} tak</div></div>
      <div style="background:#ffffff1a;border-radius:14px;padding:12px"><div style="font-size:12px;opacity:.75">PENDING / BALANCE</div><b style="font-size:18px">${pend>0?fmt(pend)+' baki':'Kuch baki nahi'}</b><div style="font-size:13px;opacity:.85">Card: ${fmt(c.price||0)}</div></div>
    </div>
  </div>`;
}
function smartLinkBanner(){
  return `<div class="card" style="text-align:center">
    <b>Craft Motors App</b>
    <div class="m" style="margin:4px 0 10px">App hai to seedha app mein kholein, nahi hai to phone mein add kar lein.</div>
    <div class="row">
      <button style="flex:1" onclick="openInApp()">Open in App</button>
      <button class="s" style="flex:1" onclick="downloadApp()">Download App</button>
    </div>
  </div>`;
}
function openInApp(){
  const target='craftmotors://'+location.hash.replace(/^#/,'');
  const t=Date.now();window.location.href=target;
  setTimeout(()=>{if(Date.now()-t<2200&&!document.hidden)toast('App nahi mila — Download App dabakar phone mein add kar lein')},1800);
}
function downloadApp(){
  modal(`<h2 style="text-align:center">Craft Motors App phone mein add karein</h2>
  <div style="line-height:1.7">
  <p><b>iPhone:</b> Safari mein neeche <b>Share</b> button dabayein → <b>Add to Home Screen</b></p>
  <p><b>Android:</b> Chrome mein upar <b>⋮ menu</b> dabayein → <b>Add to Home screen / Install app</b></p>
  <p class="m">Uske baad Craft Motors ka icon aapke phone ki home screen par aa jayega, bilkul app ki tarah.</p>
  </div><button style="width:100%" onclick="closeModal()">Ok, samajh gaya</button>`);
}
function paymentLink(amount,note,name){
  const base=location.href.split('#')[0];
  return base+'#paylink?amt='+encodeURIComponent(amount||'')+'&for='+encodeURIComponent(note||'Craft Motors payment')+'&name='+encodeURIComponent(name||'');
}
function sharePaymentWhatsApp(phone,amount,note,name){
  const link=paymentLink(amount,note,name);
  const msg=`Namaste ${name||''}, Craft Motors ki taraf se payment link bheja ja raha hai.\n\n${note||'Payment'}: ${fmt(amount)}\n\nLink khol kar QR Code Scanner se scan karein, ya PhonePe/Google Pay/Paytm/BHIM/kisi bhi UPI app se payment karein. Amount pehle se bhara milega.\nUPI ID: ${D.set.upi||''} (${D.set.upiName||'Craft Motors'})\n${link}`;
  const num=String(phone||'').replace(/\D/g,'').slice(-10);
  window.open('https://wa.me/'+(num?'91'+num:'')+'?text='+encodeURIComponent(msg),'_blank');
}
function resendPaymentLink(phone,amount,note,name){sharePaymentWhatsApp(phone,amount,note,name);toast('Payment link dobara bhejne ke liye WhatsApp khul gaya')}
V.paylink=function(){
  ensureCards();
  const q=new URLSearchParams((location.hash.split('?')[1]||''));
  const amt=+q.get('amt')||0,note=q.get('for')||'Craft Motors payment',name=q.get('name')||'';
  return `<div class="lg"><img src="${LOGO}" alt="Craft Motors" style="width:190px;border-radius:16px">
    <h1>Craft Motors Payment</h1>
    <div class="m">${name?'Namaste '+esc(name)+', ':''}${esc(note)}</div></div>
  ${payQrHtml(payeeByKey('owner'),amt,note)}
  <button style="width:100%;background:#128c4a;margin-bottom:10px" onclick="paymentDone(${amt},'${esc(note).replace(/'/g,"\\'")}')">Payment ho gaya — Ok Done</button>
  <button class="s" style="width:100%;margin-bottom:14px" onclick="resendPaymentLink('',${amt},'${esc(note).replace(/'/g,"\\'")}','${esc(name).replace(/'/g,"\\'")}')">Send Again / Resend Payment Link</button>
  ${smartLinkBanner()}`;
};
function paymentDone(amount,note){
  const msg=`Namaste Craft Motors, maine ${fmt(amount)} ka payment kar diya hai (${note}). Kripya confirm kar dein.`;
  modal(`<div style="text-align:center">
    <div style="font-size:54px">✅</div>
    <h2>Payment Successful</h2>
    <div style="font:700 34px var(--fd);color:var(--g)">${fmt(amount)}</div>
    <p class="m">${esc(note)}<br>Ok Done — dhanyavaad!</p>
    <a class="btn" target="_blank" style="display:block;background:#128c4a;margin-bottom:10px" href="https://wa.me/${waNum()}?text=${encodeURIComponent(msg)}">WhatsApp par workshop ko confirm karein</a>
    <button class="s" style="width:100%" onclick="closeModal()">Band karein</button>
  </div>`);
}
// My Card + card detail: big digital card on top
const _mycard=V.mycard;
V.mycard=function(){
  ensureCards();
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  const c=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone).sort((a,b)=>(b.created||0)-(a.created||0))[0];
  return (c?digitalCardHtml(c):'')+_mycard()+smartLinkBanner();
};
// Customer profile: digital card + two payment options + bill PDF
const _custp=V.custp;
V.custp=function(i){
  const c=D.cust.find(x=>x.id==i);let h=_custp(i);
  if(!c)return h;
  const pend=(D.jobs||[]).filter(j=>j.cust==i).reduce((a,j)=>a+Math.max(0,bal(j)),0);
  const card=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==String(c.phone||'').replace(/\D/g,'').slice(-10)).sort((a,b)=>(b.created||0)-(a.created||0))[0];
  const lastJob=(D.jobs||[]).filter(j=>j.cust==i).sort((a,b)=>(b.created||b.id||0)-(a.created||a.id||0))[0];
  h+=(card?digitalCardHtml(card):`<div class="card"><b>Membership Card nahi hai</b><div class="m">Customer ko card khareedne ka link bhejein — ₹1999 / 1 saal.</div></div>`);
  h+=`<div class="card"><h3 style="margin-top:0">Payment bhejein</h3>
    <div class="m" style="margin-bottom:10px">Pending balance: <b>${fmt(pend)}</b></div>
    <div class="row">
      <button style="flex:1;background:#128c4a" onclick="sharePaymentWhatsApp('${esc(c.phone||'')}','${pend}','Craft Motors pending payment','${esc(c.name).replace(/'/g,"\\'")}')">1. WhatsApp Payment Link</button>
      <button class="s" style="flex:1" onclick="sendCardLink()">2. Membership Card Link</button>
    </div>
    <div class="row" style="margin-top:10px">
      <button class="s" style="flex:1" onclick="resendPaymentLink('${esc(c.phone||'')}','${pend}','Craft Motors pending payment','${esc(c.name).replace(/'/g,"\\'")}')">Resend Payment Link</button>
      ${lastJob?`<a class="btn s" style="flex:1" href="#bill/${lastJob.id}">Bill / Invoice PDF</a>`:''}
    </div>
    ${lastJob?'<div class="m" style="margin-top:8px">Bill khol kar Print / Save as PDF se invoice PDF bana kar WhatsApp par bhej sakte hain.</div>':''}
  </div>`;
  return h;
};
// Payments page: resend link on pending bills
const _pay2=V.pay;
V.pay=function(){
  let h=_pay2();
  return h;
};

// --- Service history, WhatsApp bill/pending links, detailed payment tracking ---
function jobDate(j){return j.d||j.date||(j.inv&&j.inv.d)||j.created||today()}
function custCardFor(c){return (D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==String(c.phone||'').replace(/\D/g,'').slice(-10)).sort((a,b)=>(b.created||0)-(a.created||0))[0]}
const _custp2=V.custp;
V.custp=function(i){
  let h=_custp2(i);const c=D.cust.find(x=>x.id==i);if(!c)return h;
  const card=custCardFor(c);
  const jobs=(D.jobs||[]).filter(j=>j.cust==i).sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a))));
  const hist=jobs.length?jobs.map(j=>{
    const v=ve(j.veh),withCard=card&&String(jobDate(j))>=String(card.start||'')&&String(jobDate(j))<=String(cardExp(card));
    const pays=(D.pay||[]).filter(p=>p.job==j.id);
    return `<div class="card" style="margin:0 0 10px">
      <div class="row"><b>${jn(j)} · ${fd(jobDate(j))}</b><span class="tag ${withCard?'ok':''}">${withCard?'Membership Card ke saath':'Bina Membership Card (Regular)'}</span></div>
      <div>${esc(v.plate||v.no||'')} ${esc(v.model||'')}</div>
      <div class="m">Kaam: ${esc((j.svc||[]).map(w=>w.n).join(', ')||'Service')}</div>
      <div class="m">Status: ${esc(j.st||'')} · Bill: <b>${fmt(total(j))}</b> · Paid: <b>${fmt(paid(j))}</b> · Pending: <b>${fmt(Math.max(0,bal(j)))}</b></div>
      ${pays.length?`<div class="m">Payments: ${pays.map(p=>fmt(p.a)+' · '+esc(p.m||'')+(p.dest?' → '+esc(p.dest):'')+' · '+fd(p.d)).join('<br>')}</div>`:''}
      <div class="row" style="margin-top:8px;justify-content:flex-start">
        <a class="btn sm s" href="#job/${j.id}">Job Card dekhein</a>
        ${j.inv?`<a class="btn sm s" href="#bill/${j.id}">Final Bill / PDF</a>`:''}
        ${bal(j)>0?`<button class="sm" style="background:#128c4a" onclick="sharePaymentWhatsApp('${esc(c.phone||'')}','${bal(j)}','Craft Motors pending bill ${jn(j)}','${esc(c.name).replace(/'/g,"\\'")}')">WhatsApp Payment Link</button>`:''}
      </div>
    </div>`;
  }).join(''):'<div class="card m">Abhi tak koi service history nahi hai. Jab bhi customer gaadi layega — card ke saath ya bina card — poori history yahan dikhegi.</div>';
  const couponLog=card&&(card.couponsUsed||[]).length?`<div class="card"><b>Membership coupon history</b>${card.couponsUsed.map(u=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(couponName(u.name))}</span><b>${fd(u.d)}</b></div>`).join('')}</div>`:'';
  return h+`<h3>Complete Service History (Customer ID)</h3>${hist}${couponLog}`;
};
// Job card + final bill: WhatsApp payment link
function billPayButton(j){
  const c=cu(j.cust),amt=Math.max(0,bal(j));
  if(!amt)return `<div class="card" style="border-color:var(--g)"><b>✅ Payment complete</b><div class="m">Is bill ka kuch baki nahi hai.</div></div>`;
  return `<div class="card"><h3 style="margin-top:0">${j.inv?'Final Bill':'Pending Payment'} — ${fmt(amt)} baki</h3>
    <div class="m" style="margin-bottom:10px">Customer ko WhatsApp par payment link bhejein. Link khol kar woh PhonePe, Google Pay, Paytm, BHIM, kisi bhi UPI app, UPI ID ya QR scanner se payment kar sakta hai — amount pehle se bhara milega.</div>
    <button style="width:100%;background:#128c4a" onclick="sharePaymentWhatsApp('${esc(c.phone||'')}','${amt}','Craft Motors ${j.inv?'final bill':'pending payment'} ${jn(j)}','${esc(c.name).replace(/'/g,"\\'")}')">Send Payment Link on WhatsApp</button>
    <button class="s" style="width:100%;margin-top:8px" onclick="resendPaymentLink('${esc(c.phone||'')}','${amt}','Craft Motors pending payment ${jn(j)}','${esc(c.name).replace(/'/g,"\\'")}')">Send Again / Resend Payment Link</button>
  </div>`;
}
const _job=V.job;
V.job=function(i){const h=_job(i);const j=(D.jobs||[]).find(x=>x.id==i);return j?h+billPayButton(j):h};
const _bill2=V.bill;
V.bill=function(i){const h=_bill2(i);const j=(D.jobs||[]).find(x=>x.id==i);return j&&j.inv?h+'<div class="noprint">'+billPayButton(j)+'</div>':h};
// Detailed payment recording: method + destination/account holder
function addPay(i){
  const dests=[['Garage Account','Garage Account'],[(D.set.upiName||'Owner')+' (Owner)','Owner — '+(D.set.upiName||'Owner')],['Online payment through app','Online payment through app'],['Membership Card coupon','Membership Card coupon'],...(D.staff||[]).map(s=>[s.name+' (Staff)',s.name+' (Staff)'])];
  form('Record payment',[
    {n:'calc',l:'Calculator',txt:'<button type="button" class="s" style="width:100%;padding:13px;font-size:17px" onclick="openCalc()">🧮 Calculator kholein — hisaab karke amount bharein</button>'},
    {n:'a',l:'Amount (₹)',r:1,t:'number'},
    {n:'m',l:'Payment method',o:[['UPI','UPI'],['PhonePe','PhonePe'],['Google Pay','Google Pay'],['Paytm','Paytm'],['BHIM UPI','BHIM UPI'],['UPI ID','UPI ID'],['Card','Card'],['Cheque','Cheque'],['Cash','Cash'],['Bank transfer','Bank transfer'],['Membership Card','Membership Card (coupon se paid)']]},
    {n:'dest',l:'Payment kiske account mein gaya?',o:dests}
  ],v=>{
    const j=getJob(i);
    if(v.a<=0||v.a>bal(j)+.001)return'Amount must be between 0 and balance '+fmt(bal(j));
    D.pay.push({id:id(),job:i,a:v.a,m:v.m,dest:v.dest,by:S?S.name:'',d:today()});
    tl(j,'Payment received '+fmt(v.a)+' via '+v.m+' → '+v.dest);
    if(bal(j)<=.005&&j.inv&&ST.indexOf(j.st)==8){j.st=ST[9];tl(j,'Payment complete, marked Paid')}
    log('Payment '+fmt(v.a)+' '+v.m+' → '+v.dest);
  });
}
// Payments page: detailed records with method + destination
const _pay3=V.pay;
V.pay=function(){
  let h=_pay3();
  const recs=(D.pay||[]).slice().reverse();
  h+=`<h3>Detailed Payment Records</h3>`+(recs.length?recs.map(p=>{
    const j=(D.jobs||[]).find(x=>x.id==p.job),c=j?cu(j.cust):null;
    return `<div class="card" style="margin:0 0 8px"><div class="row"><b>${fmt(p.a)}</b><span class="tag ok">${esc(p.m||'—')}</span></div>
    <div class="m">${j?jn(j):''}${c?' · '+esc(c.name):''} · ${fd(p.d)}</div>
    <div class="m">Payment gaya: <b>${esc(p.dest||'Garage Account')}</b>${p.by?' · Recorded by '+esc(p.by):''}</div></div>`;
  }).join(''):'<div class="card m">Abhi koi payment record nahi hai.</div>');
  return h;
};

// --- Vehicle dashboard, job editing/dates, Aadhaar, membership job workflow ---
function vehicleCardHtml(v){
  const js=(D.jobs||[]).filter(j=>j.veh==v.id);
  const last=js.slice().sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a))))[0];
  const kv=(k,val)=>`<div style="background:var(--c2);border:1px solid var(--b);border-radius:12px;padding:10px"><div class="m" style="font-size:12px">${k}</div><b>${esc(val||'—')}</b></div>`;
  return `<div class="card"><div class="row"><b style="font-size:19px">${esc(v.model||'Car')}</b><span class="plate">${esc(v.plate||'')}</span></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
    ${kv('Car Model / Make',v.model)}${kv('Registration Number',v.plate)}
    ${kv('VIN / Chassis Number',v.vin)}${kv('Fuel Type',v.fuel)}
    ${kv('Year',v.year)}${kv('Odometer / KM Reading',v.odo?Number(v.odo).toLocaleString('en-IN')+' km':'')}
    ${kv('Vehicle Type',v.type)}${kv('Total Services',js.length)}
    ${kv('Last Service',last?fd(jobDate(last)):'—')}${kv('Pending Balance',fmt(js.reduce((a,j)=>a+Math.max(0,bal(j)),0)))}
  </div>
  <div class="row" style="margin-top:12px;justify-content:flex-start">
    <a class="btn sm s" href="#veh/${v.id}">Vehicle History dekhein</a>
    ${isO()?`<button class="sm s" onclick="editVeh(${v.id})">Car details edit karein</button>`:''}
  </div></div>`;
}
function editVeh(i){
  const v=D.veh.find(x=>x.id==i);if(!v)return;
  form('Edit car details',[
    {n:'model',l:'Car Model / Make',r:1,v:v.model},
    {n:'plate',l:'Registration Number (Number Plate)',r:1,v:v.plate},
    {n:'vin',l:'VIN / Chassis Number',v:v.vin},
    {n:'fuel',l:'Fuel Type',o:[['Petrol','Petrol'],['Diesel','Diesel'],['CNG','CNG'],['Electric','Electric'],['Hybrid','Hybrid']],v:v.fuel},
    {n:'year',l:'Year',t:'number',v:v.year},
    {n:'odo',l:'Current Odometer / KM reading',t:'number',v:v.odo},
    {n:'type',l:'Vehicle type',o:['Car','SUV','Bike','Truck','Other'].map(x=>[x,x]),v:v.type}
  ],x=>{Object.assign(v,{model:x.model,plate:np(x.plate),vin:x.vin,fuel:x.fuel,year:x.year,odo:x.odo,type:x.type});log('Edit vehicle '+v.plate)});
}
const _custp3=V.custp;
V.custp=function(i){
  let h=_custp3(i);const c=D.cust.find(x=>x.id==i);if(!c)return h;
  const vs=(D.veh||[]).filter(v=>v.cust==i);
  return h+`<h3>Car / Vehicle Details</h3>`+(vs.length?vs.map(vehicleCardHtml).join(''):'<div class="card m">Abhi koi car add nahi hai.</div>');
};
const _vehp=V.vehp;
V.vehp=function(i){const v=D.veh.find(x=>x.id==i);return v?vehicleCardHtml(v)+_vehp(i):_vehp(i)};
// Aadhaar upload + profile display
function uploadAadhaar(side){
  uploadQrImage(d=>{
    if(side=='front')window._aadF=d;else window._aadB=d;
    const pv=document.getElementById(side=='front'?'aadFrontPrev':'aadBackPrev');
    if(pv)pv.innerHTML=`<img src="${d}" alt="Aadhaar ${side}" style="width:260px;max-width:85vw;border-radius:12px;margin-top:8px;display:block">`;
    toast('Aadhaar '+side+' photo added');
  });
}
const _staffp=V.staffp;
V.staffp=function(i){
  let h=_staffp(i);const s=(D.staff||[]).find(x=>x.id==i);
  if(!s||!isO())return h;
  if(s.aadF||s.aadB)h+=`<div class="card"><h3 style="margin-top:0">Aadhaar Card</h3>
    ${s.aadF?`<div class="m">Front</div><img src="${s.aadF}" alt="Aadhaar front" style="width:100%;max-width:420px;border-radius:14px;margin:6px 0 12px">`:''}
    ${s.aadB?`<div class="m">Back</div><img src="${s.aadB}" alt="Aadhaar back" style="width:100%;max-width:420px;border-radius:14px;margin:6px 0">`:''}
  </div>`;
  return h;
};
// Job card: dates, edit, membership toggle
function saveJobDates(i){
  const j=D.jobs.find(x=>x.id==i);if(!j||!isO())return;
  const d=document.getElementById('jobDate'),cd=document.getElementById('jobDoneDate');
  if(d&&d.value)j.date=d.value;
  if(cd)j.doneDate=cd.value||'';
  log('Job dates updated '+jn(j));save();toast('Job card dates saved');render();
}
function editJobCard(i){
  const j=D.jobs.find(x=>x.id==i);if(!j||!isO())return;
  if(pst(j)=='Paid'&&j.inv){toast('Final/Paid job card edit nahi hoga');return}
  const fields=[
    ...(j.svc||[]).map((w,k)=>({n:'svc'+k,l:'Service: '+w.n+' — price (₹)',t:'number',v:w.p})),
    {n:'disc',l:'Discount (₹)',t:'number',v:j.disc||0},
    {n:'adv',l:'Advance / down payment (₹)',t:'number',v:j.adv||0},
    {n:'note',l:'Note add karein',t:'area'}
  ];
  form('Edit Job Card '+jn(j),fields,v=>{
    (j.svc||[]).forEach((w,k)=>{if(v['svc'+k]!=null&&v['svc'+k]!=='')w.p=+v['svc'+k]||0});
    j.disc=+v.disc||0;j.adv=+v.adv||0;
    if(v.note){(j.notes=j.notes||[]).push({t:today(),by:S.name,x:v.note});tl(j,'Note: '+v.note.slice(0,60))}
    log('Edit job card '+jn(j));
  });
}
function applyJobCoupons(i){
  const j=D.jobs.find(x=>x.id==i),c=cu(j.cust),card=custCardFor(c);
  if(!card){toast('Customer ka Membership Card nahi mila');return}
  const boxes=[...document.querySelectorAll('.jobCoupon:checked')];
  if(!boxes.length){toast('Pehle coupon tick karein');return}
  if(cardLeft(card)<0){toast('Membership Card expired hai');return}
  let applied=[];
  for(const b of boxes){
    const name=b.value,spec=COUPONS.find(([n])=>n==name);
    if((card.couponsUsed||[]).some(u=>u.job==j.id&&couponName(u.name)==name)){toast(name+' coupon is Job Card par pehle se laga hai');continue}
    if(couponUsed(card,name).length>=spec[1]){toast(name+' ke coupon khatm ho chuke hain');continue}
    (card.couponsUsed=card.couponsUsed||[]).push({name,d:today(),by:S?S.name:'',job:j.id});
    applied.push(name);
  }
  if(applied.length){j.membership=true;applied.forEach(n=>D.pay.push({id:id(),job:j.id,a:0,m:'Membership Card',dest:'Paid via Membership Card Coupon — '+n,by:S?S.name:'',d:today()}));tl(j,'Membership coupon applied: '+applied.join(', '));log('Membership coupons on '+jn(j)+': '+applied.join(', '));save();toast(applied.length+' coupon apply ho gaya');render()}
}
function membershipJobHtml(j){
  const c=cu(j.cust),card=custCardFor(c);
  const inner=!card?`<div class="m">Is customer ka Membership Card nahi hai. Regular billing chalegi, ya customer ko card link bhejein.</div>
    <button class="sm" style="margin-top:8px" onclick="sendCardLink()">Membership Card link bhejein</button>`
  :`${digitalCardHtml(card)}
    <b>Is job mein kaun se coupon apply karne hain? Tick karein:</b>
    <div style="display:grid;gap:8px;margin:10px 0">${COUPONS.map(([n,t,tag])=>{
      const used=couponUsed(card,n).length,left=t-used;
      return `<label style="display:flex;gap:10px;align-items:center;border:1px solid var(--b);border-radius:12px;padding:11px;${left?'':'opacity:.5'}">
        <input type="checkbox" class="jobCoupon" value="${esc(n)}" ${left&&cardLeft(card)>=0?'':'disabled'} style="width:22px;height:22px">
        <span style="flex:1"><b>${esc(n)}</b> <span class="tag ${left?'ok':'low'}">${tag}</span><br><span class="m">Used: ${used} / ${t} · Remaining: ${left}<br>💵 ${couponPay(n).text}</span></span></label>`;
    }).join('')}</div>
    <button style="width:100%;background:var(--g)" onclick="applyJobCoupons(${j.id})">Tick kiye hue coupon apply karein</button>
    <h3>Membership usage history</h3>
    ${(card.couponsUsed||[]).length?card.couponsUsed.map(u=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(couponName(u.name))}</span><b>${fd(u.d)}</b></div>`).join(''):'<div class="m">Abhi koi coupon use nahi hua.</div>'}`;
  return `<div class="card">
    <label style="display:flex;gap:12px;align-items:center;cursor:pointer">
      <input type="checkbox" id="memToggle" ${j.membership?'checked':''} onchange="document.getElementById('memSection').style.display=this.checked?'block':'none'" style="width:26px;height:26px">
      <span><b style="font-size:18px">Apply Membership Card?</b><br><span class="m">Tick karne par Membership Menu &amp; History khulega. Bina tick regular billing hogi.</span></span>
    </label>
    <div id="memSection" style="display:${j.membership?'block':'none'};margin-top:14px">${inner}</div>
  </div>`;
}
const _job2=V.job;
V.job=function(i){
  let h=_job2(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  if(isO())h+=`<div class="card"><h3 style="margin-top:0">Job Card Dates &amp; Edit</h3>
    <label>Job card creation date</label><input type="date" id="jobDate" value="${esc(j.date||today())}">
    <label>Completion date</label><input type="date" id="jobDoneDate" value="${esc(j.doneDate||'')}">
    <div class="row"><button class="s" style="flex:1" onclick="saveJobDates(${j.id})">Dates save karein</button>
    <button style="flex:1" onclick="editJobCard(${j.id})">Edit Job Card</button></div>
  </div>`;
  h+=membershipJobHtml(j);
  return h;
};

// --- Simple owner-only data backup (fresh data only; old data stays deleted) ---
V.safety=function(){
  if(!isOwner())return V.dash();
  const lb=lastBk(),stale=!lb||Date.now()-new Date(lb)>6048e5;
  return `<h2>Data Backup (Suraksha)</h2>
  <div class="card" style="border-left:4px solid var(--${stale?'r':'g'})">
    <div class="row"><span>Aakhri backup</span><b style="color:var(--${stale?'r':'g'})">${lb?ago(lb):'Abhi tak nahi liya'}</b></div>
    <div class="m" style="margin-top:8px">Is phone mein abhi: <b>${(D.cust||[]).length} customer</b>, <b>${(D.jobs||[]).length} job card</b>, <b>${(D.cards||[]).length} membership card</b>, <b>${(D.staff||[]).length} staff</b>.</div>
    <div class="m" style="margin-top:8px">Ye saara data sirf is phone/browser mein hai. Phone kho jaye, browser data clear ho jaye ya file doosri jagah se khule to history, payment record aur staff Aadhaar photo sab ja sakta hai.</div>
  </div>
  <button style="width:100%;padding:16px;font-size:17px;margin-bottom:10px" onclick="downloadBackup()">1. Backup file download karein</button>
  <button class="s" style="width:100%;padding:15px;font-size:16px" onclick="restoreFile()">2. Backup file se data wapas laayein (Restore)</button>
  <div class="card" style="margin-top:14px">
    <b>Har hafte sirf ye 3 kaam:</b>
    <div class="m" style="margin-top:8px;line-height:1.7">1. Upar wala backup button dabayein.<br>2. Download hui file ko apne Google Drive mein private rakhein.<br>3. Naya phone mile to yehi file Restore kar dein — saara data wapas aa jayega.</div>
  </div>
  <div class="card" style="border-left:4px solid var(--r)">
    <b>⚠ Backup file kisi ko mat bhejein</b>
    <div class="m" style="margin-top:6px">Is file mein customer history ke saath staff ki Aadhaar photo bhi hoti hai. Ise sirf apne paas private rakhein, WhatsApp par customer ya staff ko na bhejein.</div>
  </div>`;
};

// --- Unified search, membership billing, staff check-in ---
function unifiedSearchHtml(){
  return `<div class="card" style="border:2px solid var(--a)">
    <b style="font-size:18px">Customer / Gaadi Search</b>
    <div class="m" style="margin:4px 0 10px">Gaadi number, 10-digit mobile number ya customer ka naam likhein. Membership wale aur regular — dono customer milenge.</div>
    <input id="usq" placeholder="e.g. JH01AB1234 / 9876543210 / Ramesh" oninput="unifiedSearch(this.value)" style="margin:0">
    <div id="usResults" style="margin-top:12px"></div>
  </div>`;
}
function unifiedSearch(q){
  const box=document.getElementById('usResults');if(!box)return;
  q=String(q||'').trim().toLowerCase();const qd=q.replace(/\D/g,'');
  if(q.length<2){box.innerHTML='';return}
  const matches=(D.cust||[]).filter(c=>{
    const vs=(D.veh||[]).filter(v=>v.cust==c.id);
    return c.name.toLowerCase().includes(q)
      ||(qd.length>=3&&String(c.phone||'').replace(/\D/g,'').includes(qd))
      ||vs.some(v=>String(v.plate||'').toLowerCase().replace(/\s/g,'').includes(q.replace(/\s/g,'')));
  }).slice(0,8);
  box.innerHTML=matches.length?matches.map(c=>{
    const vs=(D.veh||[]).filter(v=>v.cust==c.id),card=custCardFor(c);
    const jobs=(D.jobs||[]).filter(j=>j.cust==c.id).sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a))));
    const st=card?cardState(card):'No Membership Card';
    const left=card?COUPONS.map(([n,t])=>n.split(' (')[0]+' '+(t-couponUsed(card,n).length)+'/'+t).join(' · '):'';
    return `<div class="card" style="margin:0 0 10px;background:var(--c2)">
      <div class="row"><b style="font-size:18px">${esc(c.name)}</b><span class="tag ${st=='Active'?'ok':st=='No Membership Card'?'':'low'}">${esc(st)}</span></div>
      <div class="m">${esc(c.phone||'')} · ${vs.map(v=>esc(v.model||'')+' '+esc(v.plate||'')).join(', ')||'Gaadi add nahi hai'}</div>
      ${card?`<div class="m" style="margin-top:6px"><b>Membership:</b> ${cardLeft(card)>=0?cardLeft(card)+' din bache':'Expired'} · Coupons bache: ${esc(left)}</div>`
            :`<div class="m" style="margin-top:6px">Membership Card nahi hai — regular customer</div>`}
      <div class="m" style="margin-top:6px"><b>Job Card History (${jobs.length}):</b><br>
      ${jobs.length?jobs.slice(0,5).map(j=>jn(j)+' · '+fd(jobDate(j))+' · '+esc((j.svc||[]).map(w=>w.n).join(', '))+' · Bill '+fmt(total(j))+' · Pending '+fmt(Math.max(0,bal(j)))).join('<br>'):'Abhi koi job card nahi hai'}</div>
      <div class="row" style="margin-top:10px;justify-content:flex-start">
        <a class="btn sm" href="#cust/${c.id}">Customer ID kholein</a>
        ${card&&st=='Active'?`<span class="tag ok">Membership active — Job Card mein coupon apply karein</span>`
          :`<button class="sm s" onclick="sendCardLink()">Membership Card link bhejein</button>`}
      </div>
    </div>`;
  }).join(''):'<div class="m">Koi customer nahi mila. Gaadi number, mobile number ya naam dobara check karein.</div>';
}
const _cust=V.cust;
V.cust=function(){return unifiedSearchHtml()+_cust()};
const _jobs=V.jobs;
if(_jobs)V.jobs=function(){return unifiedSearchHtml()+_jobs()};
// Membership Card in billing/payment
const _bill3=V.bill;
V.bill=function(i){
  let h=_bill3(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
  if(j.membership||memPays.length)h+=`<div class="card noprint" style="border-color:var(--g)">
    <b>Paid via Membership Card Coupon</b>
    <div class="m">Free coupon ka paisa ₹0 hai. Washing/Alignment coupon par ₹99, Teflon par ₹1,750 aur Interior Cleaning par ₹750 customer ko dena hai. Extra parts, oil, chemical ya gas charges alag rahenge.</div>
    ${memPays.map(p=>`<div class="m">${esc(p.dest||'Membership Card coupon')} · ${fd(p.d)}</div>`).join('')}
  </div>`;
  return h;
};
// Staff check-in
function staffCheckIn(i){
  const s=(D.staff||[]).find(x=>x.id==i);if(!s)return;
  D.checkins=D.checkins||[];
  const t=now(),existing=(D.att||[]).find(a=>a.s==i&&a.d==today());
  D.checkins.push({id:id(),s:i,d:today(),t});
  if(!existing){
    D.att.push({id:id(),s:i,d:today(),in:t,late:t>'09:30',ph:null});
    log('Check in '+s.name);save();toast('✅ Present mark ho gaya — '+ft(t));render();
  }else{
    log('Additional check-in '+s.name+' '+t);save();toast('Check-in record ho gaya — '+ft(t)+' (aaj ki attendance pehle se Present hai)');render();
  }
}
const _staffp2=V.staffp;
V.staffp=function(i){
  let h=_staffp2(i);const s=(D.staff||[]).find(x=>x.id==i);if(!s)return h;
  const att=(D.att||[]).find(a=>a.s==i&&a.d==today());
  const logs=(D.checkins||[]).filter(x=>x.s==i&&x.d==today());
  h+=`<div class="card"><h3 style="margin-top:0">Attendance</h3>
    <div class="m" style="margin-bottom:10px">Aaj: <b>${att?'✅ Present — pehla check-in '+ft(att.in):'Abhi check-in nahi hua'}</b></div>
    <button style="width:100%;padding:16px;font-size:18px;background:var(--g)" onclick="staffCheckIn(${i})">I am Checking In</button>
    ${logs.length?`<div class="m" style="margin-top:10px">Aaj ke check-in records:<br>${logs.map(x=>'• '+fd(x.d)+' '+ft(x.t)).join('<br>')}</div>`:''}
  </div>`;
  return h;
};

// --- Auto-capital vehicle numbers, coupon removal, hybrid bill, visit timeline ---
document.addEventListener('input',e=>{
  const el=e.target;if(!el||el.tagName!='INPUT')return;
  const hint=((el.id||'')+' '+(el.name||'')+' '+(el.placeholder||'')).toLowerCase();
  const label=el.closest&&el.closest('div')?el.closest('div').textContent.toLowerCase():'';
  if(/plate|vehicle number|car number|gaadi.*number|registration number/.test(hint)||/vehicle number|car number|gaadi ka number|registration number/.test(label.slice(0,80))){
    const pos=el.selectionStart;el.value=el.value.toUpperCase().replace(/\s+/g,'');
    try{el.setSelectionRange(pos,pos)}catch(err){}
  }
});
function removeJobCoupon(i,name){
  const j=D.jobs.find(x=>x.id==i),c=cu(j.cust),card=custCardFor(c);
  if(!card)return;
  const idx=(card.couponsUsed||[]).findIndex(u=>u.job==j.id&&couponName(u.name)==name);
  if(idx>=0)card.couponsUsed.splice(idx,1);
  D.pay=(D.pay||[]).filter(p=>!(p.job==j.id&&p.m=='Membership Card'&&String(p.dest||'').includes(name)));
  j.membership=(card.couponsUsed||[]).some(u=>u.job==j.id);
  tl(j,'Membership coupon removed: '+name);log('Remove coupon '+name+' from '+jn(j));
  save();toast('Coupon hata diya gaya — job card waisa hi rahega');render();
}
const _job3=V.job;
V.job=function(i){
  let h=_job3(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  const c=cu(j.cust),card=custCardFor(c);
  const applied=card?(card.couponsUsed||[]).filter(u=>u.job==j.id):[];
  if(applied.length)h+=`<div class="card"><h3 style="margin-top:0">Is Job Card par lage Membership Coupons</h3>
    <div class="m" style="margin-bottom:8px">Customer bole "ye coupon mat lagao" to bas tick hata dein — coupon wapas mil jayega, job card reset nahi hoga.</div>
    ${applied.map(u=>`<label style="display:flex;gap:10px;align-items:center;border:1px solid var(--g);border-radius:12px;padding:11px;margin-bottom:8px">
      <input type="checkbox" checked onchange="if(!this.checked)removeJobCoupon(${j.id},'${esc(couponName(u.name))}')" style="width:24px;height:24px">
      <span style="flex:1"><b>${esc(couponName(u.name))}</b><br><span class="m">Paid via Membership Card Coupon · ${fd(u.d)}</span></span></label>`).join('')}
  </div>`;
  return h;
};
// Hybrid bill breakdown
const _bill4=V.bill;
V.bill=function(i){
  let h=_bill4(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
  const otherPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m!='Membership Card');
  if(memPays.length||j.membership)h+=`<div class="card"><h3 style="margin-top:0">Bill Breakdown — Hybrid Billing</h3>
    <b>Membership Card Coupon se cover:</b>
    ${memPays.length?memPays.map(p=>{const cp=couponPay(p.dest);return `<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))}<br><span class="m">Paid via Membership Card Coupon · ${cp.text}</span></span><b>${cp.amt?fmt(cp.amt)+' dena hai':'₹0'}</b></div>`}).join(''):'<div class="m">Coupon applied</div>'}
    <b style="display:block;margin-top:12px">Alag se chargeable (extra parts / oil / paid work):</b>
    <div class="row" style="padding:7px 0"><span>Total bill</span><b>${fmt(total(j))}</b></div>
    ${otherPays.map(p=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(p.m)} → ${esc(p.dest||'Garage Account')} · ${fd(p.d)}</span><b>${fmt(p.a)}</b></div>`).join('')}
    <div class="row" style="padding:7px 0"><span><b>Baki pending</b></span><b>${fmt(Math.max(0,bal(j)))}</b></div>
  </div>`;
  return h;
};
// Visit counter + detailed timeline in customer profile
const _custp4=V.custp;
V.custp=function(i){
  let h=_custp4(i);const c=D.cust.find(x=>x.id==i);if(!c)return h;
  const jobs=(D.jobs||[]).filter(j=>j.cust==i).sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a))));
  h+=`<div class="card" style="text-align:center"><div style="font:700 42px var(--fd);color:var(--a)">${jobs.length}</div>
    <b>baar car service ke liye aayi hai</b><div class="m">Total visits / Job Cards</div></div>`;
  if(jobs.length)h+=`<h3>Visit Timeline</h3>`+jobs.map(j=>`<div class="card" style="margin:0 0 10px">
    <div class="row"><b>${fd(jobDate(j))} · ${jn(j)}</b><b>${fmt(total(j))}</b></div>
    <div class="m">Work done: ${esc((j.svc||[]).map(w=>w.n).join(', ')||'Service')}</div>
    ${(j.parts||[]).length?`<div class="m">Parts replaced: ${esc(j.parts.map(p=>(p.n||p.name||'Part')+' x'+(p.q||1)).join(', '))}</div>`:''}
    ${(j.notes||[]).length?`<div class="m">Technician notes: ${esc(j.notes.map(n=>n.x).join(' · '))}</div>`:''}
    <div class="row" style="margin-top:8px;justify-content:flex-start">
      <a class="btn sm s" href="#job/${j.id}">Job Card</a>
      ${j.inv?`<a class="btn sm" href="#bill/${j.id}">View / Download PDF Bill</a>`:''}
    </div></div>`).join('');
  return h;
};

// --- Membership coupon library inside Job Card creation form ---
function jobCouponPick(){
  window._jobCoupons=[...document.querySelectorAll('.jobCreateCoupon:checked')].map(x=>x.value);
}
function jobMemRefresh(){
  const t=document.getElementById('jobMemToggle');
  if(t&&t.checked)jobMemToggle(t);
}
function jobMemToggle(el){
  const lib=document.getElementById('jobMemLib');if(!lib)return;
  if(!el.checked){lib.style.display='none';window._jobCoupons=[];return}
  lib.style.display='block';
  const formEl=el.closest('.ov')||document;
  const val=n=>{const x=formEl.querySelector('[name='+n+']');return x?x.value.trim():''};
  const phone=val('cphone').replace(/\D/g,'').slice(-10),plate=val('plate').toUpperCase().replace(/\s+/g,'');
  ensureCards();
  const byPhone=phone?(D.cards||[]).find(c=>String(c.phone||'').replace(/\D/g,'').slice(-10)==phone):null;
  const byPlate=plate?(D.cards||[]).find(c=>String(c.plate||'').toUpperCase().replace(/\s+/g,'')==plate):null;
  const card=byPhone||byPlate;
  if(!phone&&!plate){window._jobCoupons=[];lib.innerHTML='<div class="m" style="margin-top:8px">Upar customer ka mobile number aur gaadi number bharo — bharte hi usi customer ke plan ke coupon yahan apne aap khul jayenge.</div>';return}
  if(byPhone&&byPlate&&byPhone.id!=byPlate.id){window._jobCoupons=[];lib.innerHTML='<div class="m" style="margin-top:8px;color:var(--r)"><b>Dhyan dein:</b> mobile number ek customer ke card se aur gaadi number doosre customer ke card se mil raha hai. Pehle sahi mobile number / gaadi number check karein, phir coupon tick karein.</div>';return}
  if(!card){lib.innerHTML='<div class="m" style="margin-top:8px">Is customer ka Membership Card nahi mila. Regular Job Card banega, ya customer ko Membership Card link bhej kar card dilwa sakte ho.</div>';window._jobCoupons=[];return}
  const st=cardState(card);
  lib.innerHTML=`<div style="margin-top:10px">
    <div class="row"><b>${esc(card.name)} · ${esc(card.planName||'Craft Motors - Complete Privilege Booklet')}</b><span class="tag ${st=='Active'?'ok':'low'}">${esc(st)}</span></div>
    <div class="m">Validity: ${cardLeft(card)>=0?cardLeft(card)+' din bache':'Expired'} · Jo coupon is job mein use karna hai, use tick karo:</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
    ${COUPONS.map(([n,t,tag])=>{
      const used=couponUsed(card,n).length,left=t-used;
      return `<label style="border:1px solid ${left?'var(--g)':'var(--b)'};border-radius:14px;padding:12px;display:block;${left?'':'opacity:.5'}">
        <input type="checkbox" class="jobCreateCoupon" value="${esc(n)}" ${left&&st=='Active'?'':'disabled'} onchange="jobCouponPick()" style="width:24px;height:24px;vertical-align:middle">
        <b>${esc(n)}</b> <span class="tag ${left?'ok':'low'}">${tag}</span>
        <div class="m" style="margin-top:4px">Total ${t} · Used ${used} · <b>Remaining ${left}</b><br>💵 <b>${couponPay(n).text}</b></div>
      </label>`;
    }).join('')}
    </div>
    ${(card.couponsUsed||[]).length?`<div class="m" style="margin-top:10px"><b>Pehle use hue coupon:</b><br>${card.couponsUsed.map(u=>esc(couponName(u.name))+' — '+fd(u.d)).join('<br>')}</div>`:''}
  </div>`;
  jobCouponPick();
}

// --- Simple coupon summary, clear bill payment summary, easy parts add ---
function simpleCouponSummary(card){
  if(!card)return `<div class="card"><b style="font-size:19px">Membership Card nahi hai</b><div class="m">Ye regular customer hai. Card lene par yahan saare coupon saaf dikhenge — kitna use hua, kitna bacha hai.</div></div>`;
  const total=COUPONS.reduce((a,[,t])=>a+t,0);
  const used=COUPONS.reduce((a,[n])=>a+couponUsed(card,n).length,0);
  return `<div class="card" style="border:2px solid var(--a)">
    <b style="font-size:20px">Membership Card — Coupon hisaab</b>
    <div class="m">${esc(card.planName||'Craft Motors - Complete Privilege Booklet')} · ${cardLeft(card)>=0?cardLeft(card)+' din aur chalega':'Card khatm ho gaya (Expired)'}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0;text-align:center">
      <div style="background:var(--c2);border-radius:14px;padding:12px"><div style="font:700 34px var(--fd)">${total}</div><div class="m">Total Coupon</div></div>
      <div style="background:var(--c2);border-radius:14px;padding:12px"><div style="font:700 34px var(--fd);color:var(--r)">${used}</div><div class="m">Use ho gaya</div></div>
      <div style="background:var(--c2);border-radius:14px;padding:12px"><div style="font:700 34px var(--fd);color:var(--g)">${total-used}</div><div class="m">Abhi bacha hai</div></div>
    </div>
    ${COUPONS.map(([n,t,tag])=>{
      const u=couponUsed(card,n),left=t-u.length;
      const dots=Array.from({length:t},(_,i)=>`<span style="display:inline-block;width:22px;height:22px;border-radius:50%;margin-right:5px;text-align:center;line-height:22px;font-size:12px;font-weight:700;background:${i<u.length?'var(--r)':'var(--g)'};color:#fff">${i<u.length?'✓':i+1}</span>`).join('');
      return `<div style="padding:11px 0;border-bottom:1px solid var(--b)">
        <div class="row"><b>${esc(n)}</b><span class="tag ${left?'ok':'low'}">${tag}</span></div>
        <div style="margin:7px 0">${dots}</div>
        <div class="m"><b>${u.length} use ho gaya</b> · <b>${left} bacha hai</b> · Total ${t}${u.length?' · Use ki date: '+u.map(x=>fd(x.d)).join(', '):''}<br>💵 ${couponPay(n).text}</div>
      </div>`;
    }).join('')}
    <div class="m" style="margin-top:10px">Laal gola = coupon use ho gaya · Hara gola = coupon abhi bacha hai</div>
  </div>`;
}
const _custp5=V.custp;
V.custp=function(i){
  const c=D.cust.find(x=>x.id==i);
  return (c?simpleCouponSummary(custCardFor(c)):'')+_custp5(i);
};
const _mycard2=V.mycard;
V.mycard=function(){
  ensureCards();
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  const c=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone).sort((a,b)=>(b.created||0)-(a.created||0))[0];
  return simpleCouponSummary(c)+_mycard2();
};
// Clear payment summary on bill
const _bill5=V.bill;
V.bill=function(i){
  let h=_bill5(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
  const otherPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m!='Membership Card');
  const paidOther=otherPays.reduce((a,p)=>a+(+p.a||0),0);
  const row=(k,v,bold)=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--b)"><span>${k}</span><b style="${bold?'font-size:20px':''}">${v}</b></div>`;
  h+=`<div class="card" style="border:2px solid var(--a)"><h3 style="margin-top:0">Payment ka poora hisaab</h3>
    ${row('Total bill',fmt(total(j)))}
    ${(j.parts||[]).length?row('🔩 Parts ka alag payment ('+j.parts.map(p=>esc(p.n||p.name||'Part')+' x'+(p.q||1)).join(', ')+')',fmt(j.parts.reduce((a,p)=>a+(p.q||1)*(p.p||0),0))):''}
    ${memPays.length?memPays.map(p=>{const cp=couponPay(p.dest);return row('🎟️ '+esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))+'<br><span class="m">Membership Card coupon laga · '+cp.text+'</span>',cp.amt?fmt(cp.amt)+' dena hai':'₹0')}).join('')
      :row('Membership Card coupon','Use nahi hua')}
    ${otherPays.length?otherPays.map(p=>row('💵 '+esc(p.m)+' se payment ho gaya<br><span class="m">'+esc(p.dest||'Garage Account')+' · '+fd(p.d)+'</span>',fmt(p.a))).join('')
      :row('Cash / UPI se payment','Abhi nahi hua')}
    ${row('Abhi kitna dena baki hai',fmt(Math.max(0,bal(j))),true)}
    <div class="m" style="margin-top:8px">Matlab: Free coupon ka paisa nahi dena hai. Washing/Alignment par ₹99, Teflon par ₹1,750 aur Interior Cleaning par ₹750 dena hai — ye paisa Total bill mein shaamil hona chahiye. Aakhir mein sirf upar wala Baki amount Cash/UPI se dena hai.</div>
  </div>`;
  return h;
};
// Easy parts add in job card
function addSimplePart(i){
  const common=['Engine Oil','Oil Filter','Air Filter','Fuel Filter','Brake Pad','Brake Shoe','Clutch Plate','Coolant','Battery','Spark Plug','Wiper Blade','Headlight Bulb','Other Part'];
  form('Part add karein',[
    {n:'name',l:'Part chunein',o:common.map(x=>[x,x])},
    {n:'custom',l:'Part ka naam (agar upar nahi hai)'},
    {n:'q',l:'Quantity (kitna)',t:'number',r:1,v:1},
    {n:'p',l:'Ek part ki keemat (₹)',t:'number',r:1}
  ],v=>{
    const j=getJob(i);if(!j)return'Job nahi mila';
    const name=(v.custom||'').trim()||v.name;
    j.parts=j.parts||[];j.parts.push({n:name,name,q:+v.q||1,p:+v.p||0});
    tl(j,'Part added: '+name+' x'+(+v.q||1)+' — '+fmt((+v.q||1)*(+v.p||0)));
    log('Add part '+name+' on '+jn(j));
  });
}
function removeSimplePart(i,idx){
  const j=D.jobs.find(x=>x.id==i);if(!j||!j.parts)return;
  const p=j.parts[idx];j.parts.splice(idx,1);
  tl(j,'Part removed: '+(p.n||p.name||'Part'));save();toast('Part hata diya');render();
}
const _job4=V.job;
V.job=function(i){
  let h=_job4(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  const parts=j.parts||[];
  h+=`<div class="card"><h3 style="margin-top:0">Parts</h3>
    ${parts.length?parts.map((p,idx)=>{
      const inv=p.pid?(D.parts||[]).find(x=>x.id==p.pid):null;
      const name=p.n||p.name||(inv?inv.name:'Part');
      return `<div class="row" style="padding:9px 0;border-bottom:1px solid var(--b)"><span><b>${esc(name)}</b> x ${p.q||1}<br><span class="m">${fmt(p.p||0)} each</span></span><span><b>${fmt((p.q||1)*(p.p||0))}</b> ${isO()?`<button class="sm d" onclick="removeSimplePart(${j.id},${idx})">Hatao</button>`:''}</span></div>`;
    }).join(''):'<div class="m">Abhi koi part add nahi hai.</div>'}
    <button style="width:100%;margin-top:12px" onclick="addSimplePart(${j.id})">+ Part Add Karein</button>
    <div class="m" style="margin-top:6px">Engine Oil, Oil Filter, Brake Pad jaise common part list se chunein, ya apna naam likhein. Part ki keemat bill mein apne aap jud jayegi.</div>
  </div>`;
  return h;
};

// --- Booklet info for customers: welcome offer, rules, facilities ---
function bookletInfoHtml(){
  const sec=(title,items)=>`<details class="proBooklet"><summary>${title}</summary>
    <div style="text-align:left;line-height:1.75;padding:6px 2px">${items.map(x=>'❖ '+esc(x)).join('<br>')}</div></details>`;
  return `<div class="card" style="text-align:left">
    <b style="font-size:19px">Customer ke liye Membership jaankari</b>
    ${sec('🎁 WELCOME OFFER — Card mein kya-kya milega',[
      '4 baar Oil Service aur iske saath Alignment muft',
      '6 baar sampoorn car dhulai ₹99/- (har baar)',
      '4 baar Wheel Alignment ₹99/- (har baar)',
      '2 baar General Check-up muft',
      '2 baar Engine Scanning muft',
      '4 baar Engine Flushing muft (chemical charges alag)',
      '2 baar Tyre Rotation muft',
      '2 baar AC Check-up muft (gas charges alag)',
      '2 baar Teflon Coating — ₹3500 par 50% discount, customer ko ₹1750 dena hai',
      '2 baar Interior Cleaning — ₹1500 par 50% discount, customer ko ₹750 dena hai',
      'Kul milakar Total 30 Coupon',
      'Sabhi prakar ke oil evam parts ka charge alag se lagega'
    ])}
    ${sec('📜 नियम एवं शर्तें',[
      'Privilege Card Craft Motors par maanya hoga',
      'Privilege Card ki validity 1 YEAR tak hogi',
      'Card jaari hone ke baad wapas nahi hoga',
      'Bahar se kharida gaya engine oil, oil filter ya spare parts service station mein maanya nahi hoga',
      'Sabhi prakar ke kar atirikt dey honge',
      'Sampoorn offer labour charge par hi maanya hoga',
      'Koi munh-zabani baat sweekar nahi hogi, card mein likhe offer hi maanya honge',
      'Card prapti se pehle niyam va shartein dhyaan se padhein, uske baad hastakshar karein',
      'Kisi vivaad ki sthiti mein workshop manager ka nirnay maanya hoga',
      'Parts par kisi tarah ka Discount Offer nahi hai'
    ])}
    ${sec('🏭 सुविधाएँ',[
      'Naveentam vishwa-stariya upkaranon se susajjit aadhunik workshop evam body shop',
      'Company dwara prashikshit engineer evam mechanic dwara vahan sudhar karya',
      'Car lift, 3D computerized alignment',
      'Computerized AC gas charging',
      'Denting-painting, colour mixing machine se susajjit body shop',
      'Laptop dwara samast vahanon ki jaanch suvidha',
      'High pressure car washer evam vacuum cleaner dwara dhulai',
      'Sabhi vahanon ke asli spare parts',
      'Pickup and drop suvidha (service/major karya ke liye 5 KM ke andar)',
      'Customer lounge',
      'Workshop samay: subah 9:00 se shaam 6:00 tak, Ravivaar band (6 Days Open)',
      'Sabhi prakar ke insurance claim ki suvidha uplabdh hai'
    ])}
    ${sec('🔧 Oil Service mein shaamil (sirf labour charges muft)',[
      'Engine oil, oil filter, fuel filter, spark plug, gear oil, coolant change ityadi',
      'Sabhi dikki, darwaze, bonnet ka adjustment evam lubrication',
      'Brake ka adjustment',
      'Tyre ka pressure check-up',
      'Sabhi light evam headlight ka check-up',
      'Chassis ke nuts-bolts tight karna',
      'Electrical check-up evam battery ka paani top-up',
      'Wiper blade adjustment evam water spray nozzles theek karna',
      'Wheel Alignment'
    ])}
  </div>`;
}
const _frontHero=frontHero;
frontHero=function(){return _frontHero()+bookletInfoHtml()};

// --- Coupon paisa automatic bill mein add + payment calculator ---
function addCouponChargeToJob(j,name){
  const amt=couponPay(name).amt;
  j.svc=j.svc||[];
  if(!j.svc.some(w=>w.coupon==name))
    j.svc.push({id:id(),n:name+' (Membership Coupon)',d:couponPay(name).text,p:amt,staff:0,ws:'Pending',coupon:name});
  return amt;
}
const _applyJobCoupons=applyJobCoupons;
applyJobCoupons=function(i){
  const j=D.jobs.find(x=>x.id==i);
  const before=j?couponUsed(custCardFor(cu(j.cust))||{couponsUsed:[]},'__none__').length:0;
  _applyJobCoupons(i);
  if(!j)return;
  const card=custCardFor(cu(j.cust));if(!card)return;
  let added=0;
  (card.couponsUsed||[]).filter(u=>u.job==j.id).forEach(u=>{added+=addCouponChargeToJob(j,couponName(u.name))});
  if(added>0){tl(j,'Coupon ka paisa automatic bill mein add: '+fmt(added));save();toast('Coupon ka '+fmt(added)+' automatic bill mein add ho gaya');render()}
};
const _removeJobCoupon=removeJobCoupon;
removeJobCoupon=function(i,name){
  const j=D.jobs.find(x=>x.id==i);
  if(j&&j.svc)j.svc=j.svc.filter(w=>w.coupon!=name);
  _removeJobCoupon(i,name);
};
// Calculator
let _calcExpr='';
function openCalc(){
  _calcExpr='';
  modal(`<h2 style="text-align:center">Calculator</h2>
  <div id="calcDisp" style="font:700 36px var(--fd);text-align:right;background:var(--c2);border:1px solid var(--b);border-radius:14px;padding:16px;min-height:74px;word-break:break-all">0</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px">
    ${['7','8','9','÷','4','5','6','×','1','2','3','-','0','.','C','+'].map(k=>`<button class="${'÷×-+C'.includes(k)?'s':''}" style="padding:16px;font-size:20px" onclick="calcKey('${k}')">${k}</button>`).join('')}
    <button style="grid-column:span 2;padding:16px;font-size:20px;background:var(--g)" onclick="calcKey('=')">= Barabar</button>
    <button class="s" style="grid-column:span 2;padding:16px" onclick="calcUse()">Ye amount payment mein bharein</button>
  </div>
  <button class="s" style="width:100%;margin-top:10px" onclick="closeModal()">Band karein</button>`);
}
function calcKey(k){
  const d=document.getElementById('calcDisp');if(!d)return;
  if(k=='C')_calcExpr='';
  else if(k=='='){
    try{
      const expr=_calcExpr.replace(/×/g,'*').replace(/÷/g,'/');
      if(!/^[0-9+\-*/. ]+$/.test(expr))throw 0;
      const val=Function('"use strict";return('+expr+')')();
      _calcExpr=String(Math.round(val*100)/100);
    }catch(e){_calcExpr='';toast('Galat calculation hai')}
  }else _calcExpr+=k;
  d.textContent=_calcExpr||'0';
}
function calcUse(){
  calcKey('=');
  const amt=parseFloat(_calcExpr)||0;
  closeModal();
  const inputs=[...document.querySelectorAll('input[name=a],input[name=amt],input[name=est]')];
  const target=inputs[inputs.length-1];
  if(target){target.value=amt;target.focus();toast(fmt(amt)+' payment amount mein bhar diya')}
  else toast('Amount: '+fmt(amt));
}
// Calculator button on payment/bill sections
const _billPayButton=billPayButton;
billPayButton=function(j){
  return _billPayButton(j)+`<button class="s" style="width:100%;margin-top:10px;padding:14px;font-size:17px" onclick="openCalc()">🧮 Calculator</button>`;
};
const _pay4=V.pay;
V.pay=function(){return `<button class="s" style="width:100%;margin-bottom:12px;padding:14px;font-size:17px" onclick="openCalc()">🧮 Calculator — payment jodne ke liye</button>`+_pay4()};

// --- Unlimited staff for one car + live total calculation ---
function toggleJobStaff(i,sid,el){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  j.team=j.team||[];
  if(el.checked&&!j.team.includes(sid))j.team.push(sid);
  if(!el.checked)j.team=j.team.filter(x=>x!=sid);
  const s=(D.staff||[]).find(x=>x.id==sid);
  tl(j,(el.checked?'Staff added: ':'Staff removed: ')+(s?s.name:sid));
  save();toast(el.checked?'Staff add ho gaya':'Staff hata diya');
  const box=document.getElementById('jobTeamCount');
  if(box)box.textContent=j.team.length+' staff is car par kaam kar rahe hain';
}
const _job5=V.job;
V.job=function(i){
  let h=_job5(i);const j=(D.jobs||[]).find(x=>x.id==i);if(!j)return h;
  j.team=j.team||[];
  const staffList=D.staff||[];
  h+=`<div class="card"><h3 style="margin-top:0">Is car par kaun-kaun staff kaam karega?</h3>
    <div class="m" id="jobTeamCount">${j.team.length} staff is car par kaam kar rahe hain</div>
    <div class="m" style="margin-bottom:10px">Jitne staff chahiye, sabko tick karo — unlimited staff ek car ke liye choose kar sakte ho.</div>
    ${staffList.length?staffList.map(s=>`<label style="display:flex;gap:12px;align-items:center;border:1px solid var(--b);border-radius:12px;padding:12px;margin-bottom:8px;cursor:pointer">
      <input type="checkbox" ${j.team.includes(s.id)?'checked':''} onchange="toggleJobStaff(${j.id},${s.id},this)" style="width:26px;height:26px">
      <span style="flex:1"><b>${esc(s.name)}</b><br><span class="m">${esc(s.role||'Staff')}${s.mgr?' · Manager':''}</span></span>
    </label>`).join(''):'<div class="m">Pehle Staff page se staff add karo.</div>'}
  </div>`;
  // Live total calculation
  const svcTotal=(j.svc||[]).filter(w=>!w.coupon).reduce((a,w)=>a+(+w.p||0),0);
  const couponTotal=(j.svc||[]).filter(w=>w.coupon).reduce((a,w)=>a+(+w.p||0),0);
  const partsTotal=(j.parts||[]).reduce((a,p)=>a+(p.q||1)*(p.p||0),0);
  const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
  const row=(k,v,bold)=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--b)"><span>${k}</span><b style="${bold?'font-size:21px':''}">${v}</b></div>`;
  h+=`<div class="card" style="border:2px solid var(--a)"><h3 style="margin-top:0">Total Calculation</h3>
    ${row('Service / labour ka paisa',fmt(svcTotal))}
    ${row('Parts ka paisa',fmt(partsTotal))}
    ${memPays.length?memPays.map(p=>row('🎟️ '+esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))+'<br><span class="m">'+couponPay(p.dest).text+'</span>',fmt(couponPay(p.dest).amt))).join('')
      :row('Membership coupon ka paisa','Coupon use nahi hua')}
    ${j.disc?row('Discount','− '+fmt(j.disc)):''}
    ${row('TOTAL kitna lagega',fmt(total(j)),true)}
    ${row('Payment ho gaya',fmt(paid(j)))}
    ${row('Abhi kitna dena baki hai',fmt(Math.max(0,bal(j))),true)}
    <button class="s" style="width:100%;margin-top:12px;padding:14px;font-size:17px" onclick="openCalc()">🧮 Calculator</button>
  </div>`;
  return h;
};

// --- Live total while opening Job Card ---
function updateJobTotal(){
  const box=document.getElementById('jobLiveTotal');if(!box)return;
  const couponTotal=(window._jobCoupons||[]).reduce((a,n)=>a+couponPay(n).amt,0);
  const estEl=document.querySelector('input[name=est]');
  const est=estEl?parseFloat(estEl.value)||0:0;
  box.innerHTML=`<div style="border:2px solid var(--a);border-radius:14px;padding:14px;margin-top:8px">
    <div class="row"><span>🎟️ Coupon ka paisa (${(window._jobCoupons||[]).length} coupon)</span><b>${fmt(couponTotal)}</b></div>
    ${(window._jobCoupons||[]).map(n=>`<div class="row m"><span>${esc(n)}</span><span>${fmt(couponPay(n).amt)}</span></div>`).join('')}
    <div class="row"><span>+ Total payment mein likha amount (extra kaam/parts)</span><b>${fmt(est)}</b></div>
    <div class="row" style="border-top:1px solid var(--b);margin-top:8px;padding-top:10px"><b>KUL TOTAL kitna lagega</b><b style="font-size:24px;color:var(--a)">${fmt(couponTotal+est)}</b></div>
    <div class="m">Coupon ka paisa automatic jud gaya hai. Total payment wale khane mein sirf extra kaam/parts ka paisa likho.</div>
  </div>`;
}
const _jobCouponPick=jobCouponPick;
jobCouponPick=function(){_jobCouponPick();updateJobTotal()};
const _jobMemToggle=jobMemToggle;
jobMemToggle=function(el){_jobMemToggle(el);updateJobTotal()};

// --- Customer ID: meri gaadi ki history + photos ---
function customerHistoryHtml(phone){
  const cust=(D.cust||[]).find(c=>String(c.phone||'').replace(/\D/g,'').slice(-10)==phone);
  const jobs=cust?(D.jobs||[]).filter(j=>j.cust==cust.id).sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a)))):[];
  if(!jobs.length)return `<div class="card"><b style="font-size:19px">Meri Gaadi ki History</b>
    <div class="m">Abhi tak aapki gaadi ki koi service history nahi hai. Jab bhi aap Craft Motors mein gaadi laayenge, yahan date ke saath poora kaam, bill aur photo dikhega.</div></div>`;
  return `<h3>Meri Gaadi ki History — ${jobs.length} baar service hui</h3>`+jobs.map(j=>{
    const v=ve(j.veh),photos=j.photos||[];
    const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
    return `<details class="card" style="margin:0 0 12px">
      <summary style="cursor:pointer;list-style:none">
        <div class="row"><b style="font-size:18px">${fd(jobDate(j))}</b><span class="tag ${bal(j)<=0?'ok':''}">${esc(j.st||'')}</span></div>
        <div>${esc(v.model||'Car')} · ${esc(v.plate||'')}</div>
        <div class="m">Kaam: ${esc((j.svc||[]).map(w=>w.n).join(', ')||'Service')}</div>
        <div class="m">Bill: <b>${fmt(total(j))}</b> · Payment ho gaya: <b>${fmt(paid(j))}</b> · Baki: <b>${fmt(Math.max(0,bal(j)))}</b></div>
        <div class="m" style="color:var(--a);font-weight:700;margin-top:6px">👆 Yahan dabakar poori detail aur photo dekhein</div>
      </summary>
      <div style="margin-top:12px">
        <b>Kya-kya kaam hua:</b>
        ${(j.svc||[]).map(w=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(w.n)}<br><span class="m">${esc(w.ws||'')}${w.ed?' · Complete: '+fd(w.ed):''}</span></span><b>${fmt(w.p||0)}</b></div>`).join('')}
        ${(j.parts||[]).length?`<b style="display:block;margin-top:12px">Parts lage:</b>${j.parts.map(p=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(p.n||p.name||'Part')} x ${p.q||1}</span><b>${fmt((p.q||1)*(p.p||0))}</b></div>`).join('')}`:''}
        ${memPays.length?`<b style="display:block;margin-top:12px">🎟️ Membership coupon use hua:</b>${memPays.map(p=>`<div class="m">${esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))} — ${couponPay(p.dest).text} · ${fd(p.d)}</div>`).join('')}`:''}
        ${(j.notes||[]).length?`<div class="m" style="margin-top:10px"><b>Note:</b> ${esc(j.notes.map(n=>n.x).join(' · '))}</div>`:''}
        <b style="display:block;margin-top:14px">📷 Gaadi ki Photo</b>
        ${photos.length?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
          <div><img src="${photos[0]}" alt="Gaadi aane par" style="width:100%;border-radius:14px;display:block"><div class="m" style="text-align:center;margin-top:4px">Gaadi aane par</div></div>
          <div><img src="${photos[photos.length-1]}" alt="Kaam complete hone par" style="width:100%;border-radius:14px;display:block"><div class="m" style="text-align:center;margin-top:4px">Kaam complete hone par / jaane ke time</div></div>
        </div>
        ${photos.length>2?`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">${photos.slice(1,-1).map(p=>`<img src="${p}" alt="Service photo" style="width:100%;border-radius:12px;display:block">`).join('')}</div>`:''}`
        :'<div class="m">Is job ki photo abhi add nahi hai.</div>'}
        ${j.inv?`<a class="btn" style="display:block;text-align:center;margin-top:14px;padding:15px;font-size:17px" href="#bill/${j.id}">🧾 Bill PDF Dekhein / Download Karein</a>`:''}
      </div>
    </details>`;
  }).join('');
}
const _mycard3=V.mycard;
V.mycard=function(){
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  return _mycard3()+customerHistoryHtml(phone);
};

// --- Customer History page (bottom tab) ---
V.myhistory=function(){
  ensureCards();
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  const card=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone).sort((a,b)=>(b.created||0)-(a.created||0))[0];
  const used=card?(card.couponsUsed||[]).slice().sort((a,b)=>String(b.d).localeCompare(String(a.d))):[];
  let h=`<h2>Meri Poori History</h2>
  <div class="card"><b style="font-size:19px">🎟️ Use hue Coupon ki History</b>
  ${used.length?used.map((u,i)=>`<div class="row" style="padding:11px 0;border-bottom:1px solid var(--b)">
      <span><b>${esc(couponName(u.name))}</b><br><span class="m">${couponPay(u.name).text}</span></span>
      <b>${fd(u.d)}</b></div>`).join('')
    :'<div class="m" style="margin-top:8px">Abhi tak koi coupon use nahi hua hai. Jab coupon use hoga, yahan date ke saath saaf dikhega.</div>'}
  ${card?`<div class="m" style="margin-top:10px">Total 30 coupon mein se <b>${used.length} use ho gaya</b>, <b>${30-used.length} bacha hai</b>.</div>`:''}
  </div>`;
  h+=customerHistoryHtml(phone);
  return h;
};

// --- Customer address on job card / bill / profile ---
const _job6=V.job;
V.job=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_job6(i);if(!j)return h;
  const c=cu(j.cust);
  return `<div class="card"><b style="font-size:18px">${esc(c.name||'Customer')}</b>
    <div class="m">📱 ${esc(c.phone||'')}</div>
    <div class="m">🏠 Address: <b>${esc(c.addr||'Address nahi diya gaya')}</b></div>
  </div>`+h;
};
const _bill6=V.bill;
V.bill=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_bill6(i);if(!j)return h;
  const c=cu(j.cust);
  return h+`<div class="card"><b>Customer:</b> ${esc(c.name||'')}<br>
  <span class="m">📱 ${esc(c.phone||'')} · 🏠 ${esc(c.addr||'Address nahi diya gaya')}</span></div>`;
};

// --- Saaf billing + half Cash / half UPI payment ---
function splitPay(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const due=Math.max(0,bal(j));
  form('Payment lein — Cash + UPI dono chalega',[
    {n:'x',l:'',txt:`<div style="font-size:18px">Abhi kul dena hai: <b style="font-size:24px;color:var(--a)">${fmt(due)}</b><br><span class="m">Customer jitna Cash de raha hai aur jitna UPI kar raha hai, dono alag-alag likho. Sirf Cash hai to UPI mein 0 likho, sirf UPI hai to Cash mein 0 likho.</span></div>`},
    {n:'cash',l:'💵 Cash kitna mila (₹)',t:'number',v:0},
    {n:'upi',l:'📱 UPI kitna mila (₹)',t:'number',v:0},
    {n:'app',l:'UPI kis app se aaya?',o:['PhonePe','Google Pay','Paytm','BHIM UPI','UPI']},
    {n:'calc',l:'Calculator',txt:'<button type="button" class="s" style="width:100%;padding:13px;font-size:17px" onclick="openCalc()">🧮 Calculator kholein</button>'}
  ],v=>{
    const cash=+v.cash||0,upi=+v.upi||0,sum=cash+upi;
    if(sum<=0)return'Cash ya UPI mein amount likho';
    if(sum>due+1)return'Amount baki rakam se zyada hai. Baki sirf '+fmt(due)+' hai';
    if(cash>0)D.pay.push({id:id(),job:j.id,a:cash,m:'Cash',dest:'Garage Account',d:today(),by:S?S.name:''});
    if(upi>0)D.pay.push({id:id(),job:j.id,a:upi,m:v.app||'UPI',dest:'Owner',d:today(),by:S?S.name:''});
    tl(j,'Payment mila: '+(cash>0?'Cash '+fmt(cash):'')+(cash>0&&upi>0?' + ':'')+(upi>0?(v.app||'UPI')+' '+fmt(upi):''));
    log('Payment '+fmt(sum)+' job '+j.no);
    toast('Payment save ho gaya: '+fmt(sum));
  });
}
const _job7=V.job;
V.job=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_job7(i);if(!j)return h;
  const pays=(D.pay||[]).filter(p=>p.job==j.id);
  const memPays=pays.filter(p=>p.m=='Membership Card');
  const moneyPays=pays.filter(p=>p.m!='Membership Card');
  const line=(k,v,big,color)=>`<div class="row" style="padding:11px 0;border-bottom:1px solid var(--b)"><span style="font-size:${big?19:16}px">${k}</span><b style="font-size:${big?26:18}px;${color?'color:'+color:''}">${v}</b></div>`;
  h+=`<div class="card" style="border:3px solid var(--g)">
    <div style="font-size:22px;font-weight:800;margin-bottom:6px">💰 BILLING — Paisa ka poora hisaab</div>
    ${line('1️⃣ Kul bill kitna bana',fmt(total(j)),true)}
    ${memPays.length?memPays.map(p=>line('🎟️ Membership coupon use hua: '+esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ','')),fmt(couponPay(p.dest).amt))).join(''):''}
    ${(j.parts||[]).length?line('🔩 Parts ka paisa',fmt(j.parts.reduce((a,p)=>a+(p.q||1)*(p.p||0),0))):''}
    ${moneyPays.length?moneyPays.map(p=>line('✅ Payment mil gaya — '+esc(p.m)+' ('+fd(p.d)+')',fmt(p.a))).join(''):line('✅ Payment mil gaya',fmt(0))}
    ${line('2️⃣ Abhi kitna dena baki hai',fmt(Math.max(0,bal(j))),true,bal(j)>0?'var(--r)':'var(--g)')}
    ${bal(j)<=0?'<div style="font-size:19px;font-weight:800;color:var(--g);margin-top:10px">✅ Poora payment ho gaya hai. Kuch dena baki nahi hai.</div>':`
    <button style="width:100%;margin-top:14px;padding:17px;font-size:19px;background:var(--g)" onclick="splitPay(${j.id})">💵📱 Payment Lein — Half Cash / Half UPI</button>
    <div class="m" style="margin-top:8px;text-align:center">Customer aadha Cash aur aadha UPI de to dono ek saath likh sakte ho.</div>`}
  </div>`;
  return h;
};

// --- Customer history matching fix: phone + gaadi number dono se dhoondho ---
const _customerHistoryHtml=customerHistoryHtml;
customerHistoryHtml=function(phone){
  ensureCards();
  const card=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone).sort((a,b)=>(b.created||0)-(a.created||0))[0];
  const plate=card?String(card.plate||'').replace(/\s/g,'').toUpperCase():'';
  const custIds=(D.cust||[]).filter(c=>String(c.phone||'').replace(/\D/g,'').slice(-10)==phone).map(c=>c.id);
  const vehIds=(D.veh||[]).filter(v=>plate&&String(v.plate||'').replace(/\s/g,'').toUpperCase()==plate).map(v=>v.id);
  const jobs=(D.jobs||[]).filter(j=>custIds.includes(j.cust)||vehIds.includes(j.veh))
    .sort((a,b)=>String(jobDate(b)).localeCompare(String(jobDate(a))));
  if(!jobs.length)return _customerHistoryHtml(phone);
  const cust=(D.cust||[]).find(c=>custIds.includes(c.id))||{};
  return `<h3>Meri Gaadi ki History — ${jobs.length} baar service hui</h3>
  <div class="card"><b style="font-size:18px">${esc(card?card.name:cust.name||'Customer')}</b>
    <div class="m">📱 ${esc(phone)}${plate?' · 🚗 '+esc(plate):''}</div>
    <div class="m">🏠 Address: ${esc(cust.addr||'Address nahi diya gaya')}</div>
  </div>`+jobs.map(j=>{
    const v=ve(j.veh),photos=j.photos||[];
    const memPays=(D.pay||[]).filter(p=>p.job==j.id&&p.m=='Membership Card');
    const due=Math.max(0,bal(j));
    return `<details class="card" style="margin:0 0 12px" open>
      <summary style="cursor:pointer;list-style:none">
        <div class="row"><b style="font-size:19px">Job Card ${esc(j.no||'')} · ${fd(jobDate(j))}</b>
        <span class="tag ${due<=0?'ok':''}">${due<=0?'✅ Paid':'⏳ Pending '+fmt(due)}</span></div>
        <div>${esc(v.model||'Car')} · ${esc(v.plate||plate||'')}</div>
        <div class="m">Kaam: ${esc((j.svc||[]).map(w=>w.n).join(', ')||'Service')}</div>
        <div style="font-size:17px;margin-top:6px">Bill: <b>${fmt(total(j))}</b> · Paid ho gaya: <b style="color:var(--g)">${fmt(paid(j))}</b> · Pending: <b style="color:${due>0?'var(--r)':'var(--g)'}">${fmt(due)}</b></div>
      </summary>
      <div style="margin-top:12px">
        <b>Kya-kya kaam hua:</b>
        ${(j.svc||[]).map(w=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(w.n)}<br><span class="m">${esc(w.ws||'')}${w.ed?' · Complete: '+fd(w.ed):''}</span></span><b>${fmt(w.p||0)}</b></div>`).join('')}
        ${(j.parts||[]).length?`<b style="display:block;margin-top:12px">Parts lage:</b>${j.parts.map(p=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--b)"><span>${esc(p.n||p.name||'Part')} x ${p.q||1}</span><b>${fmt((p.q||1)*(p.p||0))}</b></div>`).join('')}`:''}
        ${memPays.length?`<b style="display:block;margin-top:12px">🎟️ Membership coupon use hua:</b>${memPays.map(p=>`<div class="m">${esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))} — ${couponPay(p.dest).text} · ${fd(p.d)}</div>`).join('')}`:''}
        <b style="display:block;margin-top:14px">📷 Gaadi ki Photo — pehle aur baad mein</b>
        ${photos.length?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
          <div><img src="${photos[0]}" alt="Gaadi aane par" style="width:100%;border-radius:14px;display:block"><div class="m" style="text-align:center;margin-top:4px">Pehle — gaadi aane par</div></div>
          <div><img src="${photos[photos.length-1]}" alt="Kaam complete hone par" style="width:100%;border-radius:14px;display:block"><div class="m" style="text-align:center;margin-top:4px">Baad mein — kaam complete / jaane ke time</div></div>
        </div>`:'<div class="m">Photo add hone par yahan pehle aur baad ki photo dikhegi.</div>'}
        <a class="btn" style="display:block;text-align:center;margin-top:14px;padding:15px;font-size:17px" href="#bill/${j.id}">🧾 Bill PDF Dekhein / Download Karein</a>
      </div>
    </details>`;
  }).join('');
};

// --- Bill PDF (print / save as PDF) + Test Drive status ---
function billInvoiceHtml(j){
  const c=cu(j.cust),v=ve(j.veh);
  const pays=(D.pay||[]).filter(p=>p.job==j.id);
  const row=(a,b)=>`<tr><td style="padding:8px;border-bottom:1px solid #ddd">${a}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right"><b>${b}</b></td></tr>`;
  return `<div style="font-family:Arial,sans-serif;color:#111;max-width:640px;margin:auto">
    <div style="text-align:center;border-bottom:3px solid #c00;padding-bottom:12px">
      <div style="font-size:30px;font-weight:900;color:#c00">CRAFT MOTORS</div>
      <div>Happy to Service · Multi Brand Car Service Centre</div>
      <div>Ranchi Road, Near Pashuplan Vibhag, Daltonganj-822102</div>
      <div>📱 9304112333 · 8340702827</div>
    </div>
    <h2 style="text-align:center;margin:16px 0 4px">BILL / INVOICE</h2>
    <div style="text-align:center;color:#555">Job Card ${esc(j.no||'')} · ${fd(jobDate(j))}${j.inv?' · Invoice '+esc(j.inv):''}</div>
    <table style="width:100%;margin-top:16px;border-collapse:collapse">
      ${row('Customer',esc(c.name||''))}
      ${row('Mobile',esc(c.phone||''))}
      ${row('Address',esc(c.addr||'-'))}
      ${row('Gaadi',esc((v.model||'Car')+' · '+(v.plate||'')))}
    </table>
    <h3>Kaam / Service</h3>
    <table style="width:100%;border-collapse:collapse">
      ${(j.svc||[]).map(w=>row(esc(w.n),fmt(w.p||0))).join('')}
      ${(j.parts||[]).map(p=>row('Part: '+esc(p.n||p.name||'Part')+' x '+(p.q||1),fmt((p.q||1)*(p.p||0)))).join('')}
      ${j.disc?row('Discount','- '+fmt(j.disc)):''}
      ${row('<b>KUL BILL</b>','<b>'+fmt(total(j))+'</b>')}
    </table>
    <h3>Payment</h3>
    <table style="width:100%;border-collapse:collapse">
      ${pays.length?pays.map(p=>p.m=='Membership Card'
        ?row('🎟️ '+esc(String(p.dest||'').replace('Paid via Membership Card Coupon — ',''))+' (Membership coupon)',fmt(couponPay(p.dest).amt))
        :row('✅ '+esc(p.m)+' · '+fd(p.d),fmt(p.a))).join('')
        :row('Payment','Abhi nahi hua')}
      ${row('Paid ho gaya',fmt(paid(j)))}
      ${row('<b>Pending baki</b>','<b>'+fmt(Math.max(0,bal(j)))+'</b>')}
    </table>
    <div style="margin-top:18px;font-size:17px"><b>🚗 Test Drive: ${j.testDrive?'✅ Ho gaya hai':'⏳ Abhi nahi hua hai'}</b></div>
    <div style="text-align:center;margin-top:24px;color:#555">Dhanyavaad! · Craft Motors · Your Vehicle, Our Care</div>
  </div>`;
}
function openBillPdf(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  modal(`<div id="billPrintArea" style="background:#fff;color:#111;border-radius:14px;padding:18px">${billInvoiceHtml(j)}</div>
  <button style="width:100%;margin-top:14px;padding:16px;font-size:18px;background:var(--g)" onclick="printBill(${j.id})">📄 PDF Banayein / Print Karein</button>
  <div class="m" style="text-align:center;margin-top:8px">Button dabane par print khulega — wahan “Save as PDF” chun kar bill PDF mein save kar sakte ho.</div>
  <button class="s" style="width:100%;margin-top:10px" onclick="closeModal()">Band karein</button>`);
}
function printBill(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const w=window.open('','_blank');
  if(w){
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Craft Motors Bill ${esc(j.no||'')}</title></head><body>${billInvoiceHtml(j)}<script>setTimeout(()=>window.print(),400)<\/script></body></html>`);
    w.document.close();
  }else{
    // Popup band ho to isi page se print
    const area=document.getElementById('billPrintArea');
    if(area){const old=document.body.innerHTML;document.body.innerHTML=area.innerHTML;window.print();document.body.innerHTML=old;location.reload()}
  }
}
function setTestDrive(i,done){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  j.testDrive=!!done;j.testDriveDate=done?today():null;
  tl(j,done?'Test Drive ho gaya':'Test Drive abhi nahi hua');
  save();toast(done?'✅ Test Drive ho gaya — save ho gaya':'Test Drive abhi nahi hua — save ho gaya');render();
}
const _job8=V.job;
V.job=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_job8(i);if(!j)return h;
  h+=`<div class="card" style="border:3px solid var(--a)">
    <div style="font-size:22px;font-weight:800">🚗 TEST DRIVE</div>
    <div style="font-size:19px;margin:10px 0">${j.testDrive?'✅ <b style="color:var(--g)">Gaadi ka Test Drive ho gaya hai</b>'+(j.testDriveDate?' · '+fd(j.testDriveDate):'')
      :'⏳ <b style="color:var(--r)">Gaadi ka Test Drive abhi nahi hua hai</b>'}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <button style="padding:16px;font-size:17px;background:var(--g)" onclick="setTestDrive(${j.id},true)">✅ Test Drive Ho Gaya</button>
      <button class="s" style="padding:16px;font-size:17px" onclick="setTestDrive(${j.id},false)">⏳ Abhi Nahi Hua</button>
    </div>
    <button style="width:100%;margin-top:12px;padding:16px;font-size:18px" onclick="openBillPdf(${j.id})">🧾 Bill PDF Dekhein / Download Karein</button>
  </div>`;
  return h;
};

// --- Asli PDF file (download + share) ---
function makePdf(lines){
  const escPdf=s=>String(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)').replace(/[^\x20-\x7E]/g,'');
  let content='BT /F1 13 Tf 50 800 Td 18 TL\n';
  lines.forEach((l,i)=>{
    const size=l.startsWith('#')?20:l.startsWith('##')?15:12;
    const text=l.replace(/^#+/,'');
    content+=`/F1 ${size} Tf (${escPdf(text)}) Tj T*\n`;
  });
  content+='ET';
  const objs=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'
  ];
  let pdf='%PDF-1.4\n';const offsets=[];
  objs.forEach((o,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`});
  const xref=pdf.length;
  pdf+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`;
  offsets.forEach(o=>{pdf+=String(o).padStart(10,'0')+' 00000 n \n'});
  pdf+=`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf],{type:'application/pdf'});
}
function billPdfBlob(j){
  const c=cu(j.cust),v=ve(j.veh);
  const pays=(D.pay||[]).filter(p=>p.job==j.id);
  const rs=n=>'Rs. '+(+n||0).toLocaleString('en-IN');
  const lines=[
    '#CRAFT MOTORS','Happy to Service - Multi Brand Car Service Centre',
    'Ranchi Road, Near Pashuplan Vibhag, Daltonganj-822102',
    'Mobile: 9304112333, 8340702827','',
    '##BILL / INVOICE',
    `Job Card: ${j.no||''}    Date: ${fd(jobDate(j))}${j.inv?'    Invoice: '+j.inv:''}`,'',
    `Customer: ${c.name||''}`,`Mobile: ${c.phone||''}`,`Address: ${c.addr||'-'}`,
    `Gaadi: ${v.model||'Car'} - ${v.plate||''}`,'',
    '##Kaam / Service',
    ...(j.svc||[]).map(w=>`${w.n} .... ${rs(w.p||0)}`),
    ...(j.parts||[]).map(p=>`Part: ${p.n||p.name||'Part'} x ${p.q||1} .... ${rs((p.q||1)*(p.p||0))}`),
    ...(j.disc?[`Discount .... - ${rs(j.disc)}`]:[]),
    `KUL BILL .... ${rs(total(j))}`,'',
    '##Payment',
    ...(pays.length?pays.map(p=>p.m=='Membership Card'
      ?`Membership Coupon: ${String(p.dest||'').replace('Paid via Membership Card Coupon — ','')} .... ${rs(couponPay(p.dest).amt)}`
      :`${p.m} (${fd(p.d)}) .... ${rs(p.a)}`):['Payment abhi nahi hua']),
    `Paid ho gaya .... ${rs(paid(j))}`,
    `Pending baki .... ${rs(Math.max(0,bal(j)))}`,'',
    `Test Drive: ${j.testDrive?'Ho gaya hai':'Abhi nahi hua hai'}`,'',
    'Dhanyavaad! Craft Motors - Your Vehicle, Our Care'
  ];
  return makePdf(lines);
}
function downloadBillPdf(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const blob=billPdfBlob(j);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='Craft-Motors-Bill-'+(j.no||j.id)+'.pdf';
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('Bill PDF download ho raha hai');
}
async function shareBillPdf(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const file=new File([billPdfBlob(j)],'Craft-Motors-Bill-'+(j.no||j.id)+'.pdf',{type:'application/pdf'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:'Craft Motors Bill',text:'Craft Motors bill PDF'});return}catch(e){}
  }
  downloadBillPdf(i);
  toast('PDF download ho gaya — ab WhatsApp se customer ko bhej do');
}
// Bill modal: asli PDF download/share buttons
const _openBillPdf=openBillPdf;
openBillPdf=function(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  modal(`<div style="background:#fff;color:#111;border-radius:14px;padding:18px">${billInvoiceHtml(j)}</div>
  <button style="width:100%;margin-top:14px;padding:17px;font-size:19px;background:var(--g)" onclick="downloadBillPdf(${j.id})">📄 Bill PDF Download Karein</button>
  <button style="width:100%;margin-top:10px;padding:17px;font-size:19px;background:#25D366" onclick="shareBillPdf(${j.id})">📲 Customer ko PDF Bhejein (WhatsApp)</button>
  <button class="s" style="width:100%;margin-top:10px" onclick="closeModal()">Band karein</button>`);
};
// --- Customer ID mein pending bill + wahi se payment ---
function pendingBillHtml(phone){
  ensureCards();
  const card=(D.cards||[]).filter(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone)[0];
  const plate=card?String(card.plate||'').replace(/\s/g,'').toUpperCase():'';
  const custIds=(D.cust||[]).filter(c=>String(c.phone||'').replace(/\D/g,'').slice(-10)==phone).map(c=>c.id);
  const vehIds=(D.veh||[]).filter(v=>plate&&String(v.plate||'').replace(/\s/g,'').toUpperCase()==plate).map(v=>v.id);
  const pending=(D.jobs||[]).filter(j=>(custIds.includes(j.cust)||vehIds.includes(j.veh))&&bal(j)>0);
  if(!pending.length)return '';
  return pending.map(j=>`<div class="card" style="border:3px solid var(--r)">
    <div style="font-size:21px;font-weight:800">⏳ Pending Bill hai</div>
    <div style="font-size:18px;margin:8px 0">Job Card ${esc(j.no||'')} · ${fd(jobDate(j))}<br>
    Kul bill: <b>${fmt(total(j))}</b> · Paid: <b>${fmt(paid(j))}</b><br>
    <b style="font-size:24px;color:var(--r)">Abhi dena hai: ${fmt(bal(j))}</b></div>
    <div class="m">Kripya itna payment kar dijiye. Neeche button dabakar yahi se payment kar sakte hain.</div>
    ${payQrHtml(payeeByKey('owner'),bal(j),'Craft Motors pending bill '+(j.no||''))}
    <a class="btn s" style="display:block;text-align:center;margin-top:10px;padding:14px" href="#bill/${j.id}">🧾 Bill PDF Dekhein</a>
  </div>`).join('');
}
const _mycard4=V.mycard;
V.mycard=function(){
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  return pendingBillHtml(phone)+_mycard4();
};
const _myhistory2=V.myhistory;
V.myhistory=function(){
  const phone=S&&S.phone?String(S.phone).replace(/\D/g,'').slice(-10):'';
  return pendingBillHtml(phone)+_myhistory2();
};
// --- Speed: photo lazy-load ---
const _renderSpeed=typeof render=='function'?render:null;
if(_renderSpeed){render=function(){_renderSpeed();document.querySelectorAll('img:not([loading])').forEach(im=>{im.loading='lazy';im.decoding='async'})}}

// --- Customer login fix: number dalte hi ID khule ---
custLogin=function(){
  const inp=document.getElementById('custPhone'),er=document.getElementById('le');
  let phone=(inp&&inp.value||'').replace(/\D/g,'');
  if(phone.length>10)phone=phone.slice(-10);
  if(phone.length<10){if(er)er.textContent='Sahi 10-digit mobile number likho';if(inp)inp.focus();return}
  try{
    ensureCards();
    const c=(D.cards||[]).find(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone);
    const cu2=(D.cust||[]).find(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone);
    S={role:'customer',name:c?c.name:(cu2?cu2.name:'Customer'),phone,id:0};
    if(location.hash!='#mycard')location.hash='#mycard';
    render();window.scrollTo(0,0);
    toast('Namaste '+S.name+'! Aapki ID khul gayi hai');
  }catch(e){
    if(er)er.textContent='ID khulne mein dikkat aayi, dobara try karo';
  }
};

// --- Customer ID yaad rakho + number na mile to saaf batao ---
try{
  const saved=JSON.parse(localStorage.getItem('cm_customer_session')||'null');
  if(saved&&saved.phone&&!S)S={role:'customer',name:saved.name||'Customer',phone:saved.phone,id:0};
}catch(e){}
const _custLogin2=custLogin;
custLogin=function(){
  const inp=document.getElementById('custPhone'),er=document.getElementById('le');
  let phone=(inp&&inp.value||'').replace(/\D/g,'');if(phone.length>10)phone=phone.slice(-10);
  _custLogin2();
  if(phone.length==10&&S&&S.role=='customer'){
    try{localStorage.setItem('cm_customer_session',JSON.stringify({name:S.name,phone:S.phone}))}catch(e){}
    ensureCards();
    const found=(D.cards||[]).some(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone)
      ||(D.cust||[]).some(x=>String(x.phone||'').replace(/\D/g,'').slice(-10)==phone);
    if(!found)setTimeout(()=>toast('Is number par is phone mein card nahi mila. Wahi number likho jis par card bana tha'),600);
  }
};

// --- Ek baar ka fresh reset: job/history/staff delete, customer + naya 30 coupon plan ---
try{
  if(!localStorage.getItem('cm_reset_20261220')){
    ensureCards();
    D.jobs=[];D.pay=[];D.staff=[];
    (D.cards||[]).forEach(c=>{
      c.couponsUsed=[];c.status='Active';c.created=Date.now();
      const ex=new Date();ex.setFullYear(ex.getFullYear()+1);
      c.expiry=ex.toISOString().slice(0,10);
      if(c.price)c.paid=c.price;
    });
    localStorage.setItem('cm_reset_20261220','1');
    save();
  }
}catch(e){}

// --- Modal helper (bill PDF / calculator ke liye) ---
function modal(html){
  closeModal();
  const o=document.createElement('div');o.className='ov';o.id='cmModal';
  o.innerHTML=`<div style="max-height:92vh;overflow:auto">${html}</div>`;
  o.addEventListener('click',e=>{if(e.target===o)closeModal()});
  document.body.appendChild(o);
}
function closeModal(){const o=document.getElementById('cmModal');if(o)o.remove()}

// --- Bill seedha browser mein kholo ---
function openBillInBrowser(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const url=URL.createObjectURL(billPdfBlob(j));
  const w=window.open(url,'_blank');
  if(!w){location.href=url}
}
const _openBillPdf2=openBillPdf;
openBillPdf=function(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  modal(`<div style="background:#fff;color:#111;border-radius:14px;padding:18px">${billInvoiceHtml(j)}</div>
  <button style="width:100%;margin-top:14px;padding:17px;font-size:19px;background:var(--a)" onclick="openBillInBrowser(${j.id})">🌐 Bill Browser Mein Kholein (PDF)</button>
  <button style="width:100%;margin-top:10px;padding:17px;font-size:19px;background:var(--g)" onclick="downloadBillPdf(${j.id})">📄 Bill PDF Download Karein</button>
  <button style="width:100%;margin-top:10px;padding:17px;font-size:19px;background:#25D366" onclick="shareBillPdf(${j.id})">📲 Customer ko PDF Bhejein (WhatsApp)</button>
  <button class="s" style="width:100%;margin-top:10px" onclick="closeModal()">Band karein</button>`);
};

// --- Purane vehicle/history remove (ek baar) ---
try{
  if(!localStorage.getItem('cm_reset_veh_20261220')){
    D.veh=[];D.jobs=[];D.pay=[];
    localStorage.setItem('cm_reset_veh_20261220','1');save();
  }
}catch(e){}
// --- Record payment: alag-alag method, alag-alag amount ---
addPay=function(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const due=Math.max(0,bal(j));
  form('Record Payment — alag-alag tareeke se',[
    {n:'x',l:'',txt:`<div style="font-size:18px">Abhi kul dena hai: <b style="font-size:24px;color:var(--a)">${fmt(due)}</b><br><span class="m">Customer jaise-jaise paisa de raha hai, har tareeke ke saamne utna amount likho. Jaise ₹550 online aur ₹50 cash. Jo tareeka nahi hai, usme 0 rakho.</span></div>`},
    {n:'cash',l:'💵 Cash kitna mila (₹)',t:'number',v:0},
    {n:'phonepe',l:'📱 PhonePe kitna mila (₹)',t:'number',v:0},
    {n:'gpay',l:'📱 Google Pay kitna mila (₹)',t:'number',v:0},
    {n:'paytm',l:'📱 Paytm kitna mila (₹)',t:'number',v:0},
    {n:'upi',l:'📱 UPI / BHIM kitna mila (₹)',t:'number',v:0},
    {n:'card',l:'💳 Card kitna mila (₹)',t:'number',v:0},
    {n:'bank',l:'🏦 Bank transfer kitna mila (₹)',t:'number',v:0},
    {n:'calc',l:'Calculator',txt:'<button type="button" class="s" style="width:100%;padding:13px;font-size:17px" onclick="openCalc()">🧮 Calculator kholein</button>'}
  ],v=>{
    const parts=[['Cash',+v.cash||0],['PhonePe',+v.phonepe||0],['Google Pay',+v.gpay||0],['Paytm',+v.paytm||0],['UPI',+v.upi||0],['Card',+v.card||0],['Bank transfer',+v.bank||0]].filter(p=>p[1]>0);
    const sum=parts.reduce((a,p)=>a+p[1],0);
    if(sum<=0)return'Kisi ek tareeke mein amount likho';
    if(sum>due+1)return'Amount baki rakam se zyada hai. Baki sirf '+fmt(due)+' hai';
    parts.forEach(p=>D.pay.push({id:id(),job:j.id,a:p[1],m:p[0],dest:p[0]=='Cash'?'Garage Account':'Owner',d:today(),by:S?S.name:''}));
    tl(j,'Payment mila: '+parts.map(p=>p[0]+' '+fmt(p[1])).join(' + '));
    log('Payment '+fmt(sum)+' job '+j.no);
    toast('Payment save ho gaya: '+parts.map(p=>p[0]+' '+fmt(p[1])).join(' + '));
  });
};

// --- Job Card rate option ---
function editRates(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const fields=(j.svc||[]).map((w,k)=>({n:'r'+k,l:w.n+' ka rate (₹)',t:'number',v:w.p||0}));
  if(!fields.length)return toast('Pehle kaam add karo');
  form('Rate likhein — kitna rate hai',fields,v=>{
    (j.svc||[]).forEach((w,k)=>{w.p=+v['r'+k]||0});
    tl(j,'Rate update: '+(j.svc||[]).map(w=>w.n+' '+fmt(w.p)).join(', '));
    save();toast('Rate save ho gaya. Kul payment: '+fmt(total(j)));render();
  });
}
const _job9=V.job;
V.job=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_job9(i);if(!j)return h;
  h+=`<div class="card" style="border:3px solid var(--a)">
    <div style="font-size:22px;font-weight:800">🏷️ RATE — Kitna rate hai, kitna payment karna hai</div>
    ${(j.svc||[]).map(w=>`<div class="row" style="padding:10px 0;border-bottom:1px solid var(--b)"><span style="font-size:17px">${esc(w.n)}</span><b style="font-size:19px">${fmt(w.p||0)}</b></div>`).join('')||'<div class="m">Abhi koi kaam add nahi hai</div>'}
    ${(j.parts||[]).map(p=>`<div class="row" style="padding:10px 0;border-bottom:1px solid var(--b)"><span style="font-size:17px">🔩 ${esc(p.n||p.name||'Part')} x ${p.q||1}</span><b style="font-size:19px">${fmt((p.q||1)*(p.p||0))}</b></div>`).join('')}
    <div class="row" style="padding:12px 0"><b style="font-size:19px">Kul payment karna hai</b><b style="font-size:27px;color:var(--a)">${fmt(total(j))}</b></div>
    <div class="row"><span>Payment ho gaya</span><b>${fmt(paid(j))}</b></div>
    <div class="row"><span>Abhi dena baki hai</span><b style="color:${bal(j)>0?'var(--r)':'var(--g)'}">${fmt(Math.max(0,bal(j)))}</b></div>
    ${isO()?`<button class="s" style="width:100%;margin-top:12px;padding:15px;font-size:17px" onclick="editRates(${j.id})">✏️ Rate Badlein / Likhein</button>`:''}
  </div>`;
  return h;
};

// --- Record Payment: tick karo, amount likho ---
addPay=function(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const due=Math.max(0,bal(j));
  const methods=['Cash','UPI','PhonePe','Google Pay','Paytm','BHIM UPI','Card','Cheque','Bank transfer'];
  modal(`<h2 style="margin-top:0">Record Payment</h2>
  <div style="font-size:18px;margin-bottom:12px">Abhi kul dena hai: <b style="font-size:25px;color:var(--a)">${fmt(due)}</b></div>
  <div class="m" style="margin-bottom:12px">Customer ne jaise-jaise payment kiya hai, us par <b>tick ✓</b> karo aur saamne amount likho. Ek se zyada par tick kar sakte ho — jaise UPI bhi aur Cash bhi.</div>
  ${methods.map((m,k)=>`<div style="border:1px solid var(--b);border-radius:14px;padding:12px;margin-bottom:10px">
    <label style="display:flex;gap:12px;align-items:center;cursor:pointer;font-size:18px;font-weight:700">
      <input type="checkbox" id="payTick${k}" onchange="payTickToggle(${k})" style="width:27px;height:27px"> ${m}
    </label>
    <div id="payAmtBox${k}" style="display:none;margin-top:10px">
      <label>${m} mein kitna payment hua (₹)</label>
      <input id="payAmt${k}" type="number" inputmode="numeric" placeholder="Amount likho" oninput="payTickTotal()">
    </div>
  </div>`).join('')}
  <div id="payTickTotal" style="font-size:20px;font-weight:800;margin:14px 0">Kul payment: ₹0</div>
  <button class="s" style="width:100%;padding:14px;font-size:17px;margin-bottom:10px" onclick="openCalc()">🧮 Calculator</button>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
    <button class="s" style="padding:16px;font-size:17px" onclick="closeModal()">Cancel</button>
    <button style="padding:16px;font-size:17px;background:var(--g)" onclick="saveTickPayment(${j.id})">✅ Done — Save Karein</button>
  </div>`);
  window._payMethods=methods;
};
function payTickToggle(k){
  const tick=document.getElementById('payTick'+k),box=document.getElementById('payAmtBox'+k);
  if(box)box.style.display=tick&&tick.checked?'block':'none';
  if(tick&&tick.checked){const inp=document.getElementById('payAmt'+k);if(inp)setTimeout(()=>inp.focus(),50)}
  payTickTotal();
}
function payTickTotal(){
  let sum=0;
  (window._payMethods||[]).forEach((m,k)=>{
    const tick=document.getElementById('payTick'+k),inp=document.getElementById('payAmt'+k);
    if(tick&&tick.checked&&inp)sum+=parseFloat(inp.value)||0;
  });
  const el=document.getElementById('payTickTotal');
  if(el)el.textContent='Kul payment: '+fmt(sum);
  return sum;
}
function saveTickPayment(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const due=Math.max(0,bal(j));const parts=[];
  (window._payMethods||[]).forEach((m,k)=>{
    const tick=document.getElementById('payTick'+k),inp=document.getElementById('payAmt'+k);
    const amt=inp?parseFloat(inp.value)||0:0;
    if(tick&&tick.checked&&amt>0)parts.push([m,amt]);
  });
  const sum=parts.reduce((a,p)=>a+p[1],0);
  if(!parts.length)return toast('Pehle tick karo aur amount likho');
  if(sum>due+1)return toast('Amount baki rakam se zyada hai. Baki sirf '+fmt(due)+' hai');
  parts.forEach(p=>D.pay.push({id:id(),job:j.id,a:p[1],m:p[0],dest:p[0]=='Cash'?'Garage Account':'Owner',d:today(),by:S?S.name:''}));
  tl(j,'Payment mila: '+parts.map(p=>p[0]+' '+fmt(p[1])).join(' + '));
  log('Payment '+fmt(sum)+' job '+j.no);save();closeModal();
  toast('✅ Payment save ho gaya: '+parts.map(p=>p[0]+' '+fmt(p[1])).join(' + '));
  render();
}

// --- Payment ho gaya message owner ko + har jagah Back button ---
function paymentDoneMessage(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const c=cu(j.cust),v=ve(j.veh);
  const txt=`Namaste Craft Motors, mera pending bill payment ho gaya hai.\nNaam: ${c.name||''}\nMobile: ${c.phone||''}\nGaadi: ${v.model||''} ${v.plate||''}\nJob Card: ${j.no||''}\nAmount: ${fmt(bal(j))}\nKripya verify karke bill update kar dijiye.`;
  window.open('https://wa.me/91'+'9304112333'+'?text='+encodeURIComponent(txt),'_blank');
}
const _pendingBillHtml=pendingBillHtml;
pendingBillHtml=function(phone){
  let h=_pendingBillHtml(phone);
  if(!h)return h;
  // har pending card ke bill button ke baad message button jodo
  return h.replace(/href="#bill\/(\d+)">🧾 Bill PDF Dekhein<\/a>/g,
    `href="#bill/$1">🧾 Bill PDF Dekhein</a>
     <button style="width:100%;margin-top:10px;padding:16px;font-size:18px;background:#25D366" onclick="paymentDoneMessage($1)">✅ Payment Ho Gaya — Owner ko Message Bhejein</button>
     <div class="m" style="text-align:center;margin-top:8px">Payment karne ke baad ye button dabao, owner ko WhatsApp par message jayega aur woh verify karke bill update kar dega.</div>`);
};
// Back button har screen par
const _renderBack=render;
render=function(){
  _renderBack();
  if(S&&location.hash&&location.hash!='#login'&&!document.getElementById('cmBackBtn')){
    const b=document.createElement('button');
    b.id='cmBackBtn';b.textContent='← Back';
    b.style.cssText='position:fixed;left:14px;bottom:86px;z-index:60;padding:12px 20px;border-radius:999px;font-size:16px;font-weight:800;box-shadow:0 4px 16px rgba(0,0,0,.35)';
    b.onclick=()=>{if(history.length>1)history.back();else location.hash=S.role=='customer'?'#mycard':'#dash'};
    document.body.appendChild(b);
  }
  const bb=document.getElementById('cmBackBtn');
  if(bb)bb.style.display=(!S||location.hash=='#login'||location.hash=='')?'none':'block';
};

// --- Galti se payment ho gaya to pending wapas karo ---
function undoLastPayment(i){
  const j=D.jobs.find(x=>x.id==i);if(!j)return;
  const pays=(D.pay||[]).filter(p=>p.job==j.id&&p.m!='Membership Card');
  if(!pays.length)return toast('Koi payment record nahi hai');
  const last=pays[pays.length-1];
  if(!confirm('Kya sach mein '+last.m+' wala '+fmt(last.a)+' payment cancel karke bill phir se PENDING karna hai?'))return;
  D.pay=D.pay.filter(p=>p.id!=last.id);
  tl(j,'Payment cancel: '+last.m+' '+fmt(last.a)+' — bill phir se pending');
  log('Payment cancel '+fmt(last.a)+' job '+j.no);
  save();toast('Payment cancel ho gaya, bill phir se pending hai: '+fmt(Math.max(0,bal(j))));render();
}
const _job10=V.job;
V.job=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);let h=_job10(i);if(!j)return h;
  const pays=(D.pay||[]).filter(p=>p.job==j.id&&p.m!='Membership Card');
  if(pays.length&&isO()){
    const last=pays[pays.length-1];
    h+=`<div class="card" style="border:2px dashed var(--r)">
      <div style="font-size:18px;font-weight:800">Galti se payment OK ho gaya?</div>
      <div class="m">Agar payment cancel ho gaya tha ya galti se click ho gaya, to last payment (${esc(last.m)} ${fmt(last.a)}) hata kar bill phir se pending kar sakte ho.</div>
      <button class="s" style="width:100%;margin-top:12px;padding:15px;font-size:17px;color:var(--r)" onclick="undoLastPayment(${j.id})">↩️ Payment Nahi Hua — Pending Wapas Karo</button>
    </div>`;
  }
  return h;
};

// --- Har jagah wahi asli Invoice bill (PDF + text share ke saath) ---
openBillPdf=function(i){location.hash='#bill/'+i;render();window.scrollTo(0,0)};

// --- Customer bill hamesha khule: invoice na bana ho to automatic banao ---
const _billFinal=V.bill;
V.bill=function(i){
  const j=(D.jobs||[]).find(x=>x.id==i);
  if(j&&!j.inv){
    const n=(D.jobs||[]).filter(x=>x.inv).length+1;
    j.inv='INV-'+String(n).padStart(6,'0');
    save();
  }
  return _billFinal(i);
};

// --- Bill button pakka kaam kare ---
openBillPdf=function(i){
  const target='#bill/'+i;
  if(location.hash===target){render()}
  else location.hash=target;
  setTimeout(()=>window.scrollTo(0,0),80);
};

// --- Customer ko sirf bill dikhe, Job Card nahi ---
const _billCustOnly=V.bill;
V.bill=function(i){
  let h=_billCustOnly(i);
  if(S&&S.role=='customer'){
    h=h.replace(/<a href="#job\/\d+">← Job card<\/a>/,'<a href="#myhistory">← History</a>');
  }
  return h;
};

// --- App version ---
const CM_VERSION='1.0';
const _loginVersion=V.login;
V.login=function(){return _loginVersion()+`<div class="m" style="text-align:center;margin-top:14px">Craft Motors App · Version ${CM_VERSION}</div>`};

// router
const OWN=[['dash','Home'],['jobs','Jobs'],['cars','Cars'],['attn','Attendance'],['more','More']];
const MGR=[['dash','Home'],['jobs','Jobs'],['bills','Bills'],['team','Staff'],['more','More']];
const STF=[['sdash','Home'],['jobs','My work'],['att','Attendance'],['photos','Photos'],['me','Profile']];
function render(keep){const h=(location.hash||'#login').slice(1).split('?')[0],[r,a]=h.split('/');if(window._lh!==location.hash){window._lh=location.hash;window.scrollTo(0,0)}let el=document.activeElement,pos=el&&el.id=='q'?el.selectionStart:null;
if(BOOTERR){document.getElementById('app').innerHTML=V.recover();document.getElementById('hd').style.display='none';document.getElementById('nav').style.display='none';return}
if(!S&&!['login','buycard','paylink'].includes(r)){location.hash='#login';return}
if(S&&(autoOut()|syncAuto()))save();
if(S&&!isOwner()&&S.role!='customer'&&r!='login'&&r!='out'&&r!='buycard'&&!D.att.some(a=>a.s==S.id&&a.d==today())){document.getElementById('app').innerHTML=V.gate();document.getElementById('hd').style.display='none';document.getElementById('nav').style.display='none';return}
const own=['dash','cust','veh','staff','inv','exp','rep','audit','more','cars','attn','earn','pay','bill','bills','team','salary','safety','cards'],stf=['sdash','att','me','photos'];
let html;if(r=='login')html=V.login();else if(r=='out'){logout();return}
else if(isO()&&stf.includes(r))html=V.dash();
else if(isM()&&own.includes(r)&&!['dash','cust','veh','cars','attn','pay','bill','bills','team','more','salary','cards'].includes(r))html=V.dash();
else if((!isO()&&own.includes(r)&&!(S&&S.role=='customer'&&r=='bill'))||(!isO()&&['custp','vehp'].includes(r)))html=V.sdash();
else if(r=='me'){html=V.staffp(S.id)}
else{const m={dash:V.dash,cust:V.cust,veh:V.veh,jobs:V.jobs,staff:V.staff,inv:V.inv,exp:V.exp,rep:V.rep,audit:V.audit,more:V.more,cars:V.cars,salary:V.salary,safety:V.safety,bills:V.bills,team:V.team,attn:V.attn,earn:V.earn,pay:V.pay,sdash:V.sdash,att:V.att,photos:V.photos,cards:V.cards};
if(r=='cust'&&a)html=V.custp(a);else if(r=='veh'&&a)html=V.vehp(a);else if(r=='chat')html=a?V.thread(a):V.chat();else if(r=='job')html=V.job(a);else if(r=='bill')html=V.bill(a);else if(r=='staff'&&a)html=V.staffp(a);else if(S&&S.role=='customer'&&!['mycard','buycard','myhistory','bill'].includes(r))html=V.mycard();else if(r=='mycard')html=S&&S.role=='customer'?V.mycard():V.cards();else if(r=='card'&&a)html=isO()?V.cardp(a):V.sdash();else if(r=='buycard')html=V.buycard();else if(r=='myhistory')html=V.myhistory();else if(r=='paylink')html=V.paylink();else html=(m[r]||V.dash)()}
if(!isO()&&r=='staff')html=V.sdash();
document.getElementById('app').innerHTML=html;setTimeout(()=>{window.drawQrs&&drawQrs();if(r=='buycard')window.bcUpdate&&bcUpdate()},0);
const nv=document.getElementById('nav');const items=!S?[]:S.role=='customer'?[['mycard','My Card'],['myhistory','History'],['buycard','Buy Card']]:isM()?MGR:isO()?OWN:STF;nv.style.display=S?'flex':'none';
nv.innerHTML=items.map(([k,l])=>`<a href="#${k}" class="${r==k||(r=='job'&&k=='jobs')||(r=='bill'&&k=='bills')||(k=='more'&&(isM()?['attn','cars','cust','veh','pay','salary','cards','card']:['cust','staff','salary','safety','earn','pay','veh','inv','exp','rep','audit','bills','cards','card']).includes(r))?'on':''}">${ic(IA[k]||k)}<span>${l}</span></a>`).join('');
const hd=document.getElementById('hd');hd.style.display=S&&r!='login'?'block':'none';hd.innerHTML=S?`<div class="in"><img src="${LOGO}" alt=""><div class="who"><b>${esc(S.name)}</b><span>${isOwner()?'Owner':isM()?'Manager':S.role=='customer'?'Customer':'Staff'}</span></div>${S.role=='customer'?'':`<a class="btn sm hb" href="#chat" style="position:relative;padding:7px 10px">${ic('chat')}${unread()?`<span class="bd">${unread()}</span>`:''}</a>`}<button class="sm hb" onclick="logout()">Sign out</button></div>`:'';
if(pos!==null){const q=document.getElementById('q');q&&(q.focus(),q.setSelectionRange(pos,pos))}
if(r=='chat'&&a){window.scrollTo(0,document.body.scrollHeight);if(FOC){FOC=0;const ci=document.getElementById('cm');ci&&ci.focus()}}}
window.onhashchange=()=>{Q='';render()};render();setInterval(()=>{try{if(S&&autoOut()){save();render()}}catch(e){}},60000);
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
