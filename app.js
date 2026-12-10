
const API='https://site.api.espn.com/apis/site/v2/sports/soccer/';
const LG={'eng.1':'الدوري الإنجليزي','esp.1':'الدوري الإسباني','ita.1':'الدوري الإيطالي','ger.1':'الدوري الألماني','fra.1':'الدوري الفرنسي','uefa.champions':'دوري الأبطال','uefa.europa':'الدوري الأوروبي','caf.champions':'دوري أبطال أفريقيا','egy.1':'الدوري المصري','ksa.1':'الدوري السعودي','eng.2':'التشامبيونشيب','ned.1':'الهولندي','por.1':'البرتغالي'};
const S={lg:'esp.1',date:new Date(),f:'all',ev:[],feat:0};window.__lg=()=>S.lg;
const $=s=>document.querySelector(s),ymd=d=>d.toISOString().slice(0,10).replaceAll('-','');
const J=async u=>{for(const x of [u,u.replace('site.api','site.web.api')]){try{const r=await fetch(x);if(r.ok)return await r.json()}catch(e){}}throw 0};
// v90 cache layer: a finished match's summary is reused from localStorage for 6 hours (5 minutes while live), so a repeat visit paints without the network round-trip on mobile
const JC=async u=>{window._mlCache=window._mlCache||{hit:0,miss:0};
 try{if(/\/summary\?event=/.test(u)){const raw=localStorage.getItem('ml:'+u);if(raw){const o=JSON.parse(raw);const cp=o.d&&o.d.header&&o.d.header.competitions&&o.d.header.competitions[0];const done=!!(cp&&cp.status&&cp.status.type&&cp.status.type.completed);const ttl=done?21600000:300000;if(Date.now()-(o.t||0)<ttl){window._mlCache.hit++;window._mlCache.t=o.t;window._mlCache.done=done;return o.d}}}}catch(e){}
 window._mlCache.miss++;
 let d;
 try{d=await J(u);window._mlStale=0}catch(e){
  try{if(/\/summary\?event=/.test(u)){const raw=localStorage.getItem('ml:'+u);if(raw){const o=JSON.parse(raw);if(o&&o.d){window._mlStale=o.t||1;window._mlCache.stale=1;d=o.d}}}}catch(e2){}
  if(!d)throw e;
 }
 try{if(/\/summary\?event=/.test(u)){const ks=Object.keys(localStorage).filter(x=>x.indexOf('ml:')===0);if(ks.length>=3){ks.sort((a,b)=>{try{return (JSON.parse(localStorage.getItem(a)).t||0)-(JSON.parse(localStorage.getItem(b)).t||0)}catch(e){return 0}});for(let i=0;i<ks.length-2;i++)localStorage.removeItem(ks[i])}localStorage.setItem('ml:'+u,JSON.stringify({t:Date.now(),d}))}}catch(e){}
 return d};
const num=v=>parseFloat(v)||0;
function chips(){ $('#lg').innerHTML=Object.entries(LG).map(([k,v])=>`<button data-l="${k}" class="${k==S.lg?'on':''}">${v}</button>`).join('')}
$('#lg').onclick=e=>{if(e.target.dataset.l){S.lg=localStorage.lg=e.target.dataset.l;chips();list()}};
document.querySelector('header').onclick=e=>{const f=e.target.dataset.f;if(f){S.f=f;document.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f==f));render()}};
$('#pd').onclick=()=>{S.date=new Date(S.date-864e5);list()};$('#nd').onclick=()=>{S.date=new Date(+S.date+864e5);list()};
$('#dt').onchange=e=>{S.date=new Date(e.target.value);list()};$('#q').oninput=render;
async function list(){ $('#dt').value=S.date.toISOString().slice(0,10);location.hash='';
 $('#app').innerHTML='<div class="card">جاري التحميل...</div>';
 try{const d=await J(`${API}${S.lg}/scoreboard?dates=${ymd(S.date)}`);S.ev=d.events||[];S.lerr=false;S.lnote=''}catch(e){S.ev=[];S.lerr=true;}
 if(!S.ev.length&&!S.lerr&&ymd(S.date)===ymd(new Date())){return mlLatest()}
 render()}
async function table(){const el=$('#app');el.innerHTML='<div class="card">جاري تحميل الترتيب...</div>';try{const d=await J(`https://site.api.espn.com/apis/v2/sports/soccer/${S.lg}/standings`);const en=d.children?.[0]?.standings?.entries||[];const g=(e,k)=>e.stats.find(x=>x.name==k)?.displayValue??'';
 el.innerHTML=`<div class="card"><h3>جدول ${LG[S.lg]||''}</h3><table><tr><th>#</th><th>الفريق</th><th>لعب</th><th>ف</th><th>ت</th><th>خ</th><th>فارق</th><th>نقاط</th></tr>${en.sort((a,b)=>num(g(a,'rank'))-num(g(b,'rank'))).map(e=>`<tr><td>${g(e,'rank')}</td><td><img src="${e.team.logos?.[0]?.href||''}" style="width:18px;vertical-align:middle"> ${e.team.displayName}</td><td>${g(e,'gamesPlayed')}</td><td>${g(e,'wins')}</td><td>${g(e,'ties')}</td><td>${g(e,'losses')}</td><td>${g(e,'pointDifferential')}</td><td><b>${g(e,'points')}</b></td></tr>`).join('')}</table></div>`}catch(e){el.innerHTML='<div class="card">الترتيب مش متاح للدوري ده.</div>'}}
function render(){ if(location.hash.startsWith('#m'))return;if(S.f=='table')return table();const q=$('#q').value.trim().toLowerCase();
 const L=S.ev.filter(e=>(S.f=='all'||e.status.type.state==S.f)&&(!q||e.name.toLowerCase().includes(q)));
 $('#app').innerHTML=L.length?L.map(e=>{const c=e.competitions[0],h=c.competitors.find(x=>x.homeAway=='home'),a=c.competitors.find(x=>x.homeAway=='away'),st=e.status.type;
 return `<div class="card m" onclick="openM('${e.id}')"><div class="tm">${teamLogo(h.team)?`<img src="${teamLogo(h.team)}">`:''}${h.team.displayName}</div>
 <div><div class="sc">${st.state=='pre'?new Date(e.date).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):h.score+' - '+a.score}</div>
 <div class="st ${st.state=='in'?'live':''}">${st.state=='in'?'🔴 '+e.status.displayClock:st.state=='post'?'انتهت':'لم تبدأ'}</div></div>
 <div class="tm e">${a.team.displayName}${teamLogo(a.team)?`<img src="${teamLogo(a.team)}">`:''}</div></div>`}).join(''):(S.lerr?`<div class="card">بيانات ${LG[S.lg]||'الدوري ده'} مش متاحة من ESPN — المصدر نفسه مش بيغطي الدوري ده، فمفيش ماتشات أقدر أعرضها. جرّب دوري تاني من اللي فوق.</div>`:`<div class="card">مفيش ماتشات في اليوم ده للدوري ده. جرب يوم تاني.${String(S.lg).startsWith('tsdb:')?'':`<div style="margin-top:10px"><button onclick="mlLatest()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:800">🔎 شوف أحدث جولة متاحة في ${LG[S.lg]||'الدوري ده'}</button></div>`}</div>`)}
window.mlLatest=async()=>{const el=$('#app');el.innerHTML='<div class="card">جاري التحميل...</div>';
 try{const d=await J(`${API}${S.lg}/scoreboard`);S.ev=d.events||[];S.lerr=false;S.lnote='مفيش ماتشات في اليوم ده في بيانات ESPN — دي أقرب ماتشات متاحة للدوري.'}catch(err){S.ev=[];S.lerr=true}
 render();if(S.lnote&&S.ev.length)$('#app').insertAdjacentHTML('afterbegin','<div class="card" style="color:#ffd45a">'+S.lnote+'</div>')};
window.onhashchange=()=>{if(!location.hash.startsWith('#m'))render();else openM(location.hash.slice(2),1)};
// v35: the 3 feature bundles (~270KB) load only when a match is opened, so the match list shows up sooner
let _featP=null;function loadFeats(){if(window.FEATS&&window.FEATS2&&window.FEATS2.aider)return Promise.resolve();return _featP||(_featP=Promise.all(['features.js','features2a.js','features2b.js'].map(f=>new Promise(r=>{const e=document.createElement('script');e.src=f+'?v=35';e.onload=e.onerror=()=>r();document.head.appendChild(e)}))))}
setTimeout(()=>{try{loadFeats()}catch(e){}},4000);
// v83 lazy paint + v85 quick index: only the first screenful is in the DOM, the rest load as you scroll, and an index jumps anywhere
window.mlTocFilter=q=>{const b=[...document.querySelectorAll('#tocb button')];const t=(q||'').trim().toLowerCase();let n=0;
 b.forEach(x=>{const ok=!t||(x.textContent||'').toLowerCase().includes(t);x.style.display=ok?'':'none';if(ok)n++});
 const lab=document.getElementById('tocn');if(lab)lab.textContent=t?(n?n+' قسم فيه «'+q+'»':'مفيش قسم بالاسم ده — جرّب كلمة تانية'):''};
function paintCards(html){
 const app=$('#app');const t=document.createElement('div');t.innerHTML=html;
 const kids=[...t.childNodes];app.innerHTML='';
 const sent=document.createElement('div');sent.id='more-sent';
 sent.style.cssText='text-align:center;padding:14px 0;color:#7dd3fc;font-size:13px';
 sent.textContent='⏳ باقي الأقسام بتحمّل وأنت بتنزل';
 let i=0,last=0;const FIRST=8,STEP=30;
 const stop=()=>{try{window.removeEventListener('scroll',onS);window.removeEventListener('resize',onS)}catch(e){}};
 const pump=()=>{const n=Math.min(kids.length,i+(i===0?FIRST:STEP));for(;i<n;i++){const k=kids[i];if(k.nodeType===1&&!k.id)k.id='card-'+i;app.insertBefore(k,sent)}
  if(i>=kids.length){sent.remove();stop()}};
 const near=()=>{if(!sent.isConnected)return false;const r=sent.getBoundingClientRect();return r.top<window.innerHeight+1500};
 const onS=()=>{const now=Date.now();if(now-last<180)return;if(near()){last=now;pump()}};
 const items=kids.map((n,k)=>{const h=(n.nodeType===1&&n.querySelector)?n.querySelector('h3'):null;return h?{k:k,t:(h.textContent||'').trim()}:null}).filter(o=>o&&o.t&&o.t.length<=70);
 if(items.length>6){
  const idx=document.createElement('div');idx.className='card';idx.id='toc';
  idx.innerHTML='<details><summary style="cursor:pointer;font-size:14px">🧭 فهرس: روح لأي قسم ('+items.length+window.NT1+items.map(o=>'<button onclick="_jumpTo('+o.k+')" style="font-size:12px;padding:5px 9px;border-radius:999px;background:#0b1220;color:#cbd5e1;border:1px solid #334155">'+o.t.replace(/</g,'&lt;').replace(/"/g,'&quot;')+'</button>').join('')+'</div></details>';
  app.appendChild(idx);
 }
 window._jumpTo=k=>{while(i<=k&&i<kids.length)pump();const el=document.getElementById('card-'+k);if(!el)return;
  const hd=document.querySelector('header');const hh=hd?hd.getBoundingClientRect().height:0;const y=el.getBoundingClientRect().top+window.scrollY;window.scrollTo(0,Math.max(0,y-hh-6))};
 app.appendChild(sent);pump();
 window.addEventListener('scroll',onS,{passive:true});window.addEventListener('resize',onS);
}
window._mlAuto=0;
window.mlStopAuto=()=>{if(window._mlAuto){try{clearInterval(window._mlAuto)}catch(e){}window._mlAuto=0}};
window.mlStartAuto=(id,ms)=>{window.mlStopAuto();window._mlAuto=setInterval(()=>{if(document.visibilityState==='visible'&&location.hash==='#m'+id)mlRefresh(id)},ms||180000)};
window.mlRefresh=async id=>{try{Object.keys(localStorage).filter(k=>k.indexOf('ml:')===0&&k.indexOf('event='+id)>=0).forEach(k=>localStorage.removeItem(k))}catch(e){}
 const hd0=document.querySelector('header');const hh0=hd0?hd0.getBoundingClientRect().height:0;
 const cs0=[...document.querySelectorAll('[id^="card-"]')];
 const anc=cs0.find(c=>c.getBoundingClientRect().bottom>hh0+40)||null;
 const ancOff=anc?anc.getBoundingClientRect().top:0;
 const y=window.scrollY;await openM(id,1);
 try{const bs=[...document.querySelectorAll('#toc button')];const ks=bs.map(b=>parseInt((b.getAttribute('onclick')||'').replace(/[^0-9]/g,''),10)).filter(x=>!isNaN(x));if(ks.length)window._jumpTo(Math.max(...ks))}catch(e){}
 try{if(anc){const el=document.getElementById(anc.id);if(el){window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-ancOff))}else window.scrollTo(0,y)}else window.scrollTo(0,y)}catch(e){}};
async function openM(id,nh){ mlStopAuto();if(!nh)location.hash='m'+id;$('#app').innerHTML='<div class="card">جاري تحليل الماتش...</div>';await loadFeats();
 try{const s=await JC(`${API}${S.lg}/summary?event=${id}`);const _st124=window._mlStale?('<span style="margin-inline-start:8px;color:#f59e0b;font-size:12px">📴 مفيش نت دلوقتي، البيانات دي من آخر زيارة ('+new Date(window._mlStale).toLocaleString('ar-EG')+')</span>'):'';paintCards('<button onclick="history.back()">← رجوع</button><button onclick="mlRefresh(\''+id+'\')" style="margin-inline-start:8px;padding:6px 12px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">🔄 تحديث الأرقام</button>'+_st124+(s.header.competitions[0].status.type.state=='in'?'<span style="margin-inline-start:8px;color:#ff8a8a;font-size:12px">🔴 الماتش شغال — الأرقام بتتحدث لوحدها كل ٣ دقايق، وفيه زر تحديث فوق</span>':'')+analyze(s));if(s.header.competitions[0].status.type.state=='in')mlStartAuto(id);}catch(e){console.error("ERR",e.stack);$("#app").innerHTML=`<button onclick="history.back()">← رجوع</button><div class="card">مقدرتش أحمل بيانات الماتش.</div>`}}
const T=(k)=>{k=k||'';return /^goal|own-goal/.test(k)?(/own/.test(k)?'هدف عكسي':'هدف'):/corner/.test(k)?'ركنية':/on-target/.test(k)?'تسديدة على المرمى':/off-target/.test(k)?'تسديدة برا':/blocked/.test(k)?'تسديدة متصدية':/save/.test(k)?'تصدي':/penalty/.test(k)?'ركلة جزاء':/shot/.test(k)?'تسديدة':k};
const mn=c=>Math.floor((c?.value||0)/60);
// v37 defensive-errors explainer. Inputs are REAL events only (goals from keyEvents, neighbours from commentary plays).
// Output is an explanation by pattern (probable cause), NOT a video verdict.
function defReasons(goals,plays,hn,an){
 const mnt=k=>(k.clock?.value||0)/60,sec=k=>k.clock?.value||0;
 const tn=k=>k.team?.displayName||'';
 const gs=goals.slice().sort((a,b)=>sec(a)-sec(b));
 const stp=k=>/\+/.test((k.clock&&k.clock.displayValue)||'');const near=(g,rx,win,sameTeam,beforeOnly=true)=>plays.filter(p=>{const d=sec(g)-sec(p);if(d<0||d>win||stp(g)||stp(p))return false;if(p.period?.number!=g.period?.number)return false;
  if(!rx.test(p.type?.type||''))return false;const pt=p.team?.displayName;if(sameTeam===true&&pt!==tn(g))return false;if(sameTeam===false&&pt===tn(g))return false;return true});
 const res=[];let hs=0,as=0;
 gs.forEach((g,i)=>{
  const scorer=tn(g),conceder=scorer===hn?an:hn;const t=g.type?.type||'',tx=(g.text||'');const why=[],lesson=[],keys=[];const W=(k,tx2,pr)=>{why.push({k,tx:tx2,pr});keys.push(k)};
  const gx=g.fieldPositionX,gy=g.fieldPositionY;
  const own=/own/.test(t);
  if(own){W('own','هدف عكسي',1);lesson.push('تفاهم بين المدافع والحارس وتأمين التمريرات العرضية')}
  else{
   if(/penalty/.test(t)||/penalty/.test(tx.slice(0,60))&&/penalty/.test(t)){W('pen','ركلة جزاء: غالباً تدخل أو لمسة يد داخل المنطقة',1);lesson.push('تفادي التدخل المتهور داخل المنطقة')}
   if(near(g,/corner/,30,true).length){W('corner','جه بعد ركنية بثواني: الكرة الثابتة',2);lesson.push('تمركز ومراقبة الرجل على الكرات الثابتة')}
   if(near(g,/foul/,25,false).length&&!/penalty/.test(t)){const f=near(g,/foul/,25,false)[0];const fx=f.fieldPositionX;if(fx==null||Math.min(fx,100-fx)<38){W('foul','بعد خطأ من '+conceder+' قريب من مرماه',3)}else{W('foulfar','بعد خطأ من '+conceder+' (بعيد عن المرمى، تأثيره محدود)',8)}lesson.push('الانضباط في التدخلات قرب المنطقة، وتنظيم الحيطة والمراقبة على الكرة الثابتة')}
   if(/with a cross/.test(tx)||/header/.test(t)&&/cross/.test(tx)){W('cross','جه من عرضية: مسدد حر في منطقة الجزاء',4);lesson.push('مراقبة اللاعب داخل المنطقة، مش الكرة بس')}
   else if(/header/.test(t)){W('header','ضربة راس: غلبة جوية للمهاجم',5);lesson.push('التمركز الصح وقت الكرات العالية')}
   if(/outside the box|from outside|long range|more than 20|from long/i.test(tx)){W('long','تسديدة من برا المنطقة: ضغط ضعيف على المسدد',5);lesson.push('تقليل المساحة قدام حامل الكرة قبل التسديد')}
   if(/counter|breakaway|one-on-one/i.test(tx)){W('counter','هجمة مرتدة سريعة',4);lesson.push('التوازن الدفاعي عند فقدان الكرة')}
   if(!(g.participants||[])[1]&&!/penalty/.test(t)&&!own){}
   }
  const m=mnt(g),per=g.period?.number||1;
  if(per==1&&m<10){W('early','هدف مبكر (قبل الدقيقة 10)',6);lesson.push('التركيز في أول دقايق')}
  if(per==2&&m<48.5){W('restart','هدف في أول دقايق الشوط التاني',6);lesson.push('التركيز بعد الاستراحة')}
  if((per==1&&m>=43.5)||(per==2&&m>=88.5)){W('late','هدف في آخر دقايق الشوط',6);lesson.push('إدارة آخر دقايق الشوط')}
  const prev=gs.slice(0,i).reverse().find(x=>tn(x)===scorer);
  const prevAny=gs[i-1];
  if(prevAny&&!stp(g)&&!stp(prevAny)&&tn(prevAny)===scorer&&sec(g)-sec(prevAny)<=300&&prevAny.period?.number==per){W('collapse','هدف تاني لنفس الفريق في أقل من 5 دقايق',4);lesson.push('الرد النفسي بعد استقبال هدف')}
  const sub=plays.filter(p=>/substitution/.test(p.type?.type||'')&&p.team?.displayName===conceder&&!stp(g)&&!stp(p)&&sec(g)-sec(p)>0&&sec(g)-sec(p)<=240&&p.period?.number==per);
  if(sub.length){W('sub','بعد تغيير في '+conceder+' بدقايق (توقيت بس، مش سبب مؤكد)',9)}
  scorer===hn?hs++:as++;
  why.sort((a,b)=>a.pr-b.pr);res.push({g,scorer,conceder,why:why.slice(0,3),all:keys,lesson:[...new Set(lesson)].slice(0,2),score:hs+'-'+as,m});
 });
 return res;
}


const __xgM=new WeakMap();
function teamLogo(t){if(!t)return '';const u=(t.logos&&t.logos[0]&&t.logos[0].href)||t.logo||'';return u}
function xgCalc(plays,hn,an){
 const __k=hn+'|'+an,__e=__xgM.get(plays);
 if(__e&&__e[__k])return __e[__k];
 const out={h:0,a:0,hs:0,as:0,sh:[],pl:{}};
 plays.forEach(p=>{const t=(p.type&&p.type.type)||'';
  if(!/^(shot-|goal|penalty)/.test(t)||/own/.test(t)||/missed|saved/.test(t)&&/^penalty/.test(t)&&false)return;
  const x=p.fieldPositionX,y=p.fieldPositionY;const tm=p.team&&p.team.displayName;if(tm!=hn&&tm!=an)return;
  let v;const pen=/^penalty/.test(t)||/penalty/.test(p.text||'')&&/^goal/.test(t)&&false;
  if(pen)v=0.78;
  else{if(x==null||y==null)return;const dx=Math.max(0.5,(100-x)*1.05),dy=(y-50)*0.68;const d=Math.hypot(dx,dy);
   const ang=Math.atan2(7.32*dx,dx*dx+dy*dy-3.66*3.66);const a=ang<0?ang+Math.PI:ang;
   v=1/(1+Math.exp(-(-3.0+2.8*a-0.03*d)));
   if(t.indexOf('header')>=0||(p.text||'').toLowerCase().indexOf('header')>=0)v*=0.6;if(t=='shot-blocked')v*=0.85;v=Math.min(0.6,v);
   v=Math.max(1e-4,v);v=1/(1+Math.exp(-(-0.5+0.88*Math.log(v/(1-v)))))}
  const isg=/^goal/.test(t)||t=='penalty---scored';
  const side=tm==hn?'h':'a';out[side]+=v;out[side+'s']++;
  const nm=(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||(p.shortText||'').replace(/ (Goal|Shot).*$/,'')||'؟';
  const o=out.pl[nm]=out.pl[nm]||{n:nm,tm,xg:0,s:0,g:0};o.xg+=v;o.s++;if(isg)o.g++;
  out.sh.push({min:p.clock&&p.clock.displayValue,v,isg,tm,blk:t=='shot-blocked'})});
 if(__e)__e[__k]=out;else __xgM.set(plays,{[__k]:out});
 return out}
const _lgc={};
function lgTable(slug){if(!slug)return Promise.reject(new Error('no league'));
 if(_lgc[slug])return _lgc[slug];
 _lgc[slug]=J(`https://site.api.espn.com/apis/v2/sports/soccer/${slug}/standings`).then(d=>{
  const G=(d.children&&d.children[0]&&d.children[0].standings&&d.children[0].standings.entries)||[];
  const nm=e=>typeof e.team=='string'?e.team:(e.team&&e.team.displayName);
  const gv=(e,n)=>{const x=(e.stats||[]).find(y=>y.name===n);if(!x)return NaN;return parseFloat(String(x.value!=null?x.value:x.displayValue).replace(/[^0-9.-]/g,''))};
  return G.map(e=>({n:nm(e),gp:gv(e,'gamesPlayed'),pts:gv(e,'points'),gf:gv(e,'pointsFor'),ga:gv(e,'pointsAgainst')}))
   .filter(o=>o.n&&isFinite(o.gp)&&o.gp>0&&isFinite(o.gf)&&isFinite(o.ga));
 }).catch(e=>{delete _lgc[slug];throw e});
 return _lgc[slug]}
const _rsc={};
function teamRos(tid,slug){if(!tid||!slug)return Promise.reject(new Error('no team'));
 const k=slug+':'+tid; if(_rsc[k])return _rsc[k];
 _rsc[k]=J(`https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/teams/${tid}/roster`).then(d=>{
  const out={};
  (d.athletes||[]).forEach(a=>{
   const cats=(a.statistics&&a.statistics.splits&&a.statistics.splits.categories)||[]; if(!cats.length)return;
   const cv=(cn,sn)=>{const c=cats.find(x=>x.name===cn);if(!c)return 0;const s=(c.stats||[]).find(y=>y.name===sn);return s?num(s.value):0};
   out[String(a.id)]={n:a.displayName,ap:cv('general','appearances'),gl:cv('offensive','totalGoals'),as:cv('offensive','goalAssists'),yc:cv('general','yellowCards'),si:cv('general','subIns')};
  });
  return out;
 }).catch(e=>{delete _rsc[k];throw e});
 return _rsc[k]}

function seasonPred(hn,an,T){
 const totGP=T.reduce((a,o)=>a+o.gp,0), totGF=T.reduce((a,o)=>a+o.gf,0);
 const avg=totGP>0?totGF/totGP:0; if(!(avg>0))return null;
 const atk=o=>(o.gf/o.gp)/avg, def=o=>(o.ga/o.gp)/avg;
 const HFA=1.08, cl=v=>Math.max(0.2,Math.min(4.2,v));
 const lH=cl(atk(hn)*def(an)*avg*HFA), lA=cl(atk(an)*def(hn)*avg/HFA);
 const P=(l,k)=>{let r=Math.exp(-l);for(let i=1;i<=k;i++)r*=l/i;return r};
 const N=8; let pw=0,pd=0,pl=0; const scores=[];
 for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const pr=P(lH,i)*P(lA,j);if(i>j)pw+=pr;else if(i===j)pd+=pr;else pl+=pr;scores.push({i:i,j:j,p:pr})}
 const t=pw+pd+pl; pw/=t;pd/=t;pl/=t;
 scores.sort((a,b)=>b.p-a.p);
 return {lH:lH,lA:lA,pw:pw,pd:pd,pl:pl,scores:scores,top:scores.slice(0,3)};
}
function pois(l,k){let r=Math.exp(-l);for(let i=1;i<=k;i++)r*=l/i;return r}
function deserved(h,a){let H=0,D=0,A=0;for(let i=0;i<=9;i++)for(let j=0;j<=9;j++){const p=pois(h,i)*pois(a,j);if(i>j)H+=p;else if(i==j)D+=p;else A+=p}const s=H+D+A;return{H:H/s,D:D/s,A:A/s}}
function arN(n,s1,s2,sp){n=Math.abs(n);return n==1?s1:n==2?s2:(n>=3&&n<=10?sp:s1)}
function arPh(n,s1,s2,sp){n=Math.abs(n);return n==2?s2:(n+' '+(n>=3&&n<=10?sp:s1))}


function analyze(s){ S.feat=0; const out=[]; const card=(t,b)=>{S.feat++;out.push(`<div class="card"><h3>${t}</h3>${b}</div>`)};
 const comp=s.header.competitions[0],cs=comp.competitors,H=cs.find(x=>x.homeAway=='home'),A=cs.find(x=>x.homeAway=='away');
 const hn=H.team.displayName,an=A.team.displayName,N2=[H.team.displayName,A.team.displayName],hid=H.team.id,aid=A.team.id,state=comp.status.type.state;
 const scv103=x=>{const v=x&&x.score;if(v==null)return null;return typeof v=='object'?(v.displayValue!=null?v.displayValue:(v.value!=null?v.value:null)):v};
 const side=id=>id==hid?'h':id==aid?'a':null; const nm=id=>id==hid?hn:an;
 const bt=s.boxscore?.teams||[],stH=bt.find(t=>t.team.id==hid)?.statistics||[],stA=bt.find(t=>t.team.id==aid)?.statistics||[];
 const g=(arr,k)=>num(arr.find(x=>x.name==k)?.displayValue);
 const key=s.keyEvents||[],com=(s.commentary||[]).filter(c=>c.play).map(c=>c.play);
 const dup=new Map();com.forEach(p=>dup.set(p.id,p));const plays=(window.mkMerge?window.mkMerge([...dup.values()],(location.hash||'').replace(/[^0-9]/g,'')):[...dup.values()]);
 const isShotP=p=>{const t=(p.type&&p.type.type)||'';if(!/^(shot-|goal|penalty)/.test(t)||/own/.test(t))return false;const tm=p.team&&p.team.displayName;if(tm!=hn&&tm!=an)return false;return /^penalty/.test(t)||(p.fieldPositionX!=null&&p.fieldPositionY!=null)};
 // 1 header
 const sH103=scv103(H),sA103=scv103(A);
 const scH103=(sH103!=null&&sA103!=null)?`${sH103} - ${sA103}`:`<span style="font-size:16px">${state=='pre'?'لسه ما بدأتش':(state=='in'?'شغالة دلوقتي':'—')}</span>`;
 const det103=comp.status.type.detail||'';
 const when103=(()=>{if(state!=='pre')return '';const d=comp.date?new Date(comp.date):null;if(!d||isNaN(d.getTime()))return det103;try{return d.toLocaleString('ar-EG',{timeZone:'Africa/Cairo',weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}catch(e){return det103}})();
 card('ملخص الماتش',`<div class="m"><div class="tm">${teamLogo(H.team)?`<img src="${teamLogo(H.team)}">`:''}${hn}</div><div class="sc">${scH103}</div><div class="tm e">${an}${teamLogo(A.team)?`<img src="${teamLogo(A.team)}">`:''}</div></div>
 <div class="st">${comp.status.type.description}${state=='pre'&&when103?' • '+when103:''} • ${s.gameInfo?.venue?.fullName||''} ${s.gameInfo?.attendance?'• حضور '+s.gameInfo.attendance.toLocaleString('ar-EG'):''}</div>`);
 try{if(window.mkGap)window.mkGap(card,plays,hn,an,num(H.score),num(A.score))}catch(e){console.error('gap143',e)}
 try{const pv=window.pitchView&&window.pitchView(s);if(pv){S.feat++;out.push(pv)}}catch(e){console.error('pitch',e)}
 if(state=='pre'){ const pc=s.pickcenter?.[0]; card('قبل الماتش',`<div class="big">${(s.lastFiveGames||[]).map(t=>`<div>${t.team.displayName}: ${(t.events||[]).map(e=>e.gameResult).join(' ')}</div>`).join('')||'مفيش بيانات تحليل قبل الماتش لسه.'}${pc?`<div class="mut">${pc.provider?.name||''}: ${pc.details||''}</div>`:''}</div>`);
  return out.join('')}
 // 2 stats
 const pairs=stH.map(x=>{const pc=x.label.trim().startsWith('%'),k=pc?100:1,o=stA.find(y=>y.name==x.name);return [x.label,Math.round(num(x.displayValue)*k*10)/10,Math.round(num(o?.displayValue)*k*10)/10]});
 card('مقارنة الإحصائيات',`<div class="sr"><b>${hn}</b><b>${an}</b></div>`+pairs.map(([l,a,b])=>{const t=(a+b)||1;return `<div class="sr"><span>${a}</span><span class="mut">${l}</span><span>${b}</span></div><div class="bar"><i style="width:${a/t*100}%"></i><b style="width:${b/t*100}%"></b></div>`}).join(''));
 // 3 timeline
 const evs=key.filter(k=>!['kickoff','halftime','start-2nd-half','end-regular-time','start-delay','end-delay'].includes(k.type.type));
 card('تسلسل الأحداث',evs.map(k=>`<div class="ev"><bdi>${k.clock?.displayValue||''}</bdi> ${k.scoringPlay?'⚽':k.type.type.includes('yellow')?'🟨':k.type.type.includes('red')?'🟥':k.type.type=='substitution'?'🔁':'•'} <b>${k.team?.displayName||''}</b> <span class="mut">${k.text||k.type.text}</span></div>`).join('')||'مفيش أحداث.');
 // 4 goals analysis
 const goals=key.filter(k=>k.scoringPlay);
 let hs=0,as=0;const gl=goals.map(k=>{const sd=side(k.team?.id);sd=='h'?hs++:as++;const t=k.type.type,how=t.includes('header')?'بالراس':t.includes('volley')?'فولية':t.includes('penalty')?'ركلة جزاء':t.includes('own')?'هدف عكسي':'من اللعب';
  const p=k.participants||[];return `<div class="lesson"><bdi>${k.clock.displayValue}</bdi> — ${p[0]?.athlete.displayName||''} (${nm(k.team.id)}) ${how}${p[1]?` • صناعة: ${p[1].athlete.displayName}`:' • بدون صناعة مسجلة'} <span class="pill">${hs}-${as}</span></div>`}).join('');
 card('تحليل الأهداف',gl||'ماتش من غير أهداف.');
 // 5 first goal/comeback/lead changes
 if(goals.length){const f=goals[0],lastT=goals[goals.length-1];card('سيناريو الماتش',`<div class="big">أول هدف: ${nm(f.team.id)} في الدقيقة ${f.clock.displayValue}.<br>آخر هدف: ${nm(lastT.team.id)} في ${lastT.clock.displayValue}.<br>${goals.filter(k=>mn(k.clock)<=45).length} أهداف في الشوط الأول و${goals.filter(k=>mn(k.clock)>45).length} في التاني.<br>${H.winner||A.winner?'اللي كسب: '+(H.winner?hn:an):'تعادل'}${(()=>{let a=0,b=0,lead=null,ch=0;goals.forEach(k=>{side(k.team.id)=='h'?a++:b++;const l=a>b?'h':b>a?'a':null;if(lead&&l&&l!=lead)ch++;if(l)lead=l});return ch?`<br>الصدارة اتغيرت ${ch} مرة (انقلاب).`:''})()}</div>`)}
 // v36 top-3 moments: ranked from REAL events only (goals, cards, shots on target); the reasons are computed from the real score line and minute
 try{const mnt=k=>(k.clock?.value||0)/60;const tn=k=>k.team?.displayName||'';
  const gs=goals.slice().sort((x,y)=>mnt(x)-mnt(y));let sh=0,sa=0;const cand=[];
  gs.forEach(k=>{const hh=tn(k)==hn;const pb=hh?sh-sa:sa-sh;hh?sh++:sa++;const m=mnt(k),t=k.type.type,why=[];let sc=10;
   if(pb==0&&sh+sa==1){sc+=3;why.push('فتح التسجيل')}else if(pb==-1){sc+=6;why.push('هدف التعادل')}else if(pb<-1){sc+=3;why.push('تقليل الفارق')}else if(pb==0){sc+=5;why.push('هدف يقلب النتيجة')}
   if(m>=80){sc+=3;why.push('هدف متأخر')}if(/penalty/.test(t)){sc+=1;why.push('ركلة جزاء')}if(/own/.test(t)){why.push('هدف عكسي')}
   cand.push({m,sc,k,ic:'⚽',ttl:`هدف ${tn(k)}: ${k.participants?.[0]?.athlete.displayName||''}`,why,score:`${sh}-${sa}`})});
  const seen=new Set();plays.forEach(p=>{const t=p.type?.type||'';const m=mnt(p);if(/red-card/.test(t)){cand.push({m,sc:9,k:p,ic:'🟥',ttl:`طرد ${p.team?.displayName||''}: ${p.participants?.[0]?.athlete.displayName||''}`,why:['طرد غيّر شكل الماتش'],score:''})}
   else if(t=='shot-on-target'||t=='shot-blocked'&&false){const x=p.fieldPositionX,y=p.fieldPositionY;if(x==null)return;const tm=p.team?.displayName==hn;const dist=Math.min(Math.hypot(100-x,50-y),Math.hypot(x,50-y));let sc=3+Math.max(0,(30-dist)/6);const why=['تسديدة على المرمى'];if(dist<18){why.push('من داخل المنطقة تقريباً')}
    if(!seen.has(p.id)&&!goals.some(g=>Math.abs(mnt(g)-m)<.2)){seen.add(p.id);cand.push({m,sc,k:p,ic:'🧤',ttl:`فرصة خطيرة لـ${p.team?.displayName||''}: ${p.participants?.[0]?.athlete.displayName||''}`,why,score:''})}}});
  cand.sort((a,b)=>b.sc-a.sc);const top=[];cand.forEach(c=>{if(top.length<3&&top.every(o=>Math.abs(o.m-c.m)>=3))top.push(c)});top.sort((a,b)=>a.m-b.m);
  if(top.length){card('🌟 أهم 3 لحظات في الماتش',top.map((c,i)=>`<div class="lesson"><b>${i+1}. ${c.ic} ${c.k.clock?.displayValue||Math.floor(c.m)+"'"} — ${c.ttl}</b>${c.score?` <span class="pill">${c.score}</span>`:''}<div class="mut" style="font-size:12px">ليه؟ ${c.why.join(' + ')}${c.ic=='⚽'&&c.k.participants?.[1]?'<br>صناعة: '+c.k.participants[1].athlete.displayName:''}</div><button class="b3" onclick="window._m3dResume=${Math.max(0,c.m-.4).toFixed(2)};var b=document.getElementById('pv-3d');if(b)b.click()">▶ شوفها في الـ3D</button></div>`).join('')+'<div class="mut" style="font-size:11px">الترتيب محسوب من أحداث الماتش الحقيقية (الأهداف، الكروت، التسديدات على المرمى) ونتيجة الماتش في وقتها. أما الحركة في الـ3D فإعادة بناء.</div>')}
 }catch(e){console.error('top3',e)}
 // v37 defensive errors explained (pattern-based, from REAL events; probable cause, not a video verdict)
 try{const dr=defReasons(goals,plays,hn,an);if(dr.length){const KL={corner:'كرات ثابتة (ركنيات)',foul:'أخطاء قرب المرمى',cross:'عرضيات',header:'ضربات راس',long:'تسديدات من بعيد',counter:'مرتدات',early:'أهداف مبكرة',restart:'بداية الشوط التاني',late:'آخر دقايق الشوط',collapse:'انهيار بعد هدف',pen:'ركلات جزاء',own:'أهداف عكسية'};
  const cnt={};dr.forEach(r=>{cnt[r.conceder]=cnt[r.conceder]||{};r.all.forEach(k=>{if(KL[k])cnt[r.conceder][k]=(cnt[r.conceder][k]||0)+1})});
  const sum=Object.entries(cnt).map(([t,o])=>{const top=Object.entries(o).sort((x,y)=>y[1]-x[1]).filter(x=>x[1]>=2).slice(0,2);return top.length?`<div class="mut" style="font-size:12px"><b>${t}</b>: النمط المتكرر في الأهداف اللي دخلته: ${top.map(([k,n])=>KL[k]+' ('+n+')').join('، ')}</div>`:''}).join('');
  card('🛡️ أخطاء دفاعية بتفسير',dr.map(r=>`<div class="lesson"><b>${r.g.clock.displayValue} ⚽ ${r.scorer}</b> <span class="pill">${r.score}</span> <span class="mut" style="font-size:12px">دفاع ${r.conceder}</span>${r.why.length?'<ul style="margin:4px 0;padding-inline-start:18px">'+r.why.map(w=>`<li>${w.tx}</li>`).join('')+'</ul>':'<div class="mut" style="font-size:12px">مفيش نمط واضح من البيانات المتاحة.</div>'}${r.lesson.length?`<div style="font-size:12px;color:#7dd3fc">درس: ${r.lesson.join(' • ')}</div>`:''}</div>`).join('')+sum+'<div class="mut" style="font-size:11px">التفسير مبني على نمط الأحداث الحقيقية (توقيت الركنيات والأخطاء والتغييرات ووصف الهدف من ESPN)، فهو احتمال مش حكم نهائي من الفيديو.</div>')}}catch(e){console.error('def',e)}
 // v38 estimated xG (from real shot coordinates; simple model, labelled estimate)
 try{const xr=xgCalc(plays,hn,an);if(xr.hs+xr.as>=4){const gh=hs,ga=as;const dv=deserved(xr.h,xr.a);const mx=Math.max(xr.h,xr.a,gh,ga,.5);
  const bar=(n,x,g,c)=>`<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><b>${n}</b><span>xG ${x.toFixed(2)} • أهداف ${g}</span></div><div style="background:#1e293b;border-radius:4px;height:10px;position:relative"><div style="width:${x/mx*100}%;background:${c};height:10px;border-radius:4px"></div><div style="position:absolute;top:-2px;left:${Math.min(100,g/mx*100)}%;width:2px;height:14px;background:#fff"></div></div></div>`;
  const pl=Object.values(xr.pl).sort((x,y)=>y.xg-x.xg).slice(0,3).map(o=>`<li>${o.n} (${o.tm}): ${o.xg.toFixed(2)} xG من ${o.s} تسديدات${o.g?' • سجّل '+o.g:''}</li>`).join('');
  const dif=(n,x,g)=>Math.abs(g-x)>=1.2?`<div style="font-size:12px">${n}: ${g>x?'سجّل أكتر من المتوقع بـ '+(g-x).toFixed(1)+' (فعالية عالية أو حظ)':'سجّل أقل من المتوقع بـ '+(x-g).toFixed(1)+' (إهدار أو حارس شاطر)'}</div>`:'';
  const pc=v=>Math.round(v*100)+'%';
  card('🎯 xG تقديري والنتيجة المستحقة',bar(hn,xr.h,gh,'#38bdf8')+bar(an,xr.a,ga,'#34d399')+`<div style="font-size:13px;margin:6px 0">النتيجة المستحقة تقريباً من جودة الفرص: فوز ${hn} ${pc(dv.H)} • تعادل ${pc(dv.D)} • فوز ${an} ${pc(dv.A)}</div>`+dif(hn,xr.h,gh)+dif(an,xr.a,ga)+(pl?'<div style="font-size:12px;margin-top:6px">أخطر مسددين:</div><ul style="margin:4px 0;padding-inline-start:18px;font-size:13px">'+pl+'</ul>':'')+'<div class="mut" style="font-size:11px">تقدير بنموذج بسيط من مكان وزاوية كل تسديدة (ESPN مفيهاش xG رسمي)، مش رقم Opta. العلامة البيضا = الأهداف الفعلية.</div>')}}catch(e){console.error('xg',e)}
 // v39 cumulative xG timeline (estimate, real shot times)
 try{const xr=xgCalc(plays,hn,an);if(xr.hs+xr.as>=4){const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const sh=xr.sh.map(o=>({...o,t:pm(o.min)})).sort((a,b)=>a.t-b.t);const T=Math.max(90,...sh.map(o=>o.t))+1;const W=320,H=130,P=22;
  const cum={};cum[hn]=0;cum[an]=0;const pts={};pts[hn]=[[0,0]];pts[an]=[[0,0]];
  sh.forEach(o=>{cum[o.tm]+=o.v;pts[o.tm].push([o.t,cum[o.tm]])});
  const mx=Math.max(cum[hn],cum[an],1)*1.1;const X=t=>P+t/T*(W-P-6),Y=v=>H-14-v/mx*(H-24);
  const path=(k,c)=>{const a=pts[k].concat([[T,cum[k]]]);let d='M'+X(0)+','+Y(0);let pv=0;a.slice(1).forEach(q=>{d+=` L${X(q[0])},${Y(pv)} L${X(q[0])},${Y(q[1])}`;pv=q[1]});return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`};
  const col={};col[hn]='#38bdf8';col[an]='#34d399';
  const cc={};cc[hn]=0;cc[an]=0;
  const gm=sh.filter(o=>o.isg).map(o=>{cc[o.tm]+=0;const v=sh.filter(z=>z.tm==o.tm&&z.t<=o.t).reduce((a,z)=>a+z.v,0);return `<circle cx="${X(o.t)}" cy="${Y(v)}" r="4" fill="#fff" stroke="${col[o.tm]}" stroke-width="2"/>`}).join('');
  const half=`<line x1="${X(45)}" y1="6" x2="${X(45)}" y2="${H-14}" stroke="#334155" stroke-dasharray="3 3"/><text x="${X(45)}" y="${H-3}" fill="#94a3b8" font-size="9" text-anchor="middle">45'</text><text x="${X(90)}" y="${H-3}" fill="#94a3b8" font-size="9" text-anchor="middle">90'</text><text x="${P}" y="${H-3}" fill="#94a3b8" font-size="9">0'</text>`;
  let lead='';const ls=[[hn,pts[hn]],[an,pts[an]]];const at=(k,t)=>pts[k].filter(q=>q[0]<=t).slice(-1)[0][1];let best=null;for(let t=0;t<=T;t+=15){const d=at(hn,t)-at(an,t);if(best==null||Math.abs(d)>Math.abs(best.d))best={d,t}}
  const ph=(a,b)=>{const g=k=>sh.filter(o=>o.tm==k&&o.t>a&&o.t<=b).reduce((x,o)=>x+o.v,0);return[g(hn),g(an)]};const f=ph(0,45),sc=ph(45,200);
  const dom=(n,x,y)=>Math.abs(x-y)<0.25?'متكافئ':(x>y?hn:an)+' أخطر بفارق '+Math.abs(x-y).toFixed(1)+' xG';
  card('📈 تدفق الخطورة (xG تراكمي)',`<svg viewBox="0 0 ${W} ${H}" style="width:100%;direction:ltr">${half}${path(hn,col[hn])}${path(an,col[an])}${gm}</svg><div style="font-size:12px"><span style="color:#38bdf8">● ${hn}</span> &nbsp; <span style="color:#34d399">● ${an}</span> &nbsp; ⚪ = هدف</div><div style="font-size:13px;margin-top:6px">الشوط الأول: ${dom('',f[0],f[1])} (${f[0].toFixed(1)} - ${f[1].toFixed(1)})<br>الشوط التاني: ${dom('',sc[0],sc[1])} (${sc[0].toFixed(1)} - ${sc[1].toFixed(1)})</div><div class="mut" style="font-size:11px">الخط بيطلع مع كل تسديدة حسب خطورتها. التقدير من أماكن التسديدات الحقيقية، مش رقم رسمي.</div>`)}}catch(e){console.error('xgt',e)}
 // v40 substitution impact (xG before/after, real sub minutes; indicator only)
 try{const xr=xgCalc(plays,hn,an);const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const subs=plays.filter(p=>p.type&&p.type.type=='substitution'&&p.team);
  if(subs.length&&xr.hs+xr.as>=4){const sh=xr.sh.map(o=>({...o,t:pm(o.min)}));const T=Math.max(90,...sh.map(o=>o.t),...subs.map(p=>pm(p.clock&&p.clock.displayValue)));
   const grp=[];subs.sort((a,b)=>pm(a.clock.displayValue)-pm(b.clock.displayValue)).forEach(p=>{const t=pm(p.clock.displayValue),tm=p.team.displayName;const g=grp.find(x=>x.tm==tm&&Math.abs(x.t-t)<=2);const nm=(p.participants||[]).map(z=>z.athlete&&z.athlete.displayName);const ln=nm.length>=2?`${nm[0]} بدل ${nm[1]}`:'';if(g)g.l.push(ln);else grp.push({tm,t,l:[ln]})});
   const rows=grp.filter(g=>g.t>=46||g.t>0).map(g=>{const w=(a,b)=>{const f=sh.filter(o=>o.tm==g.tm&&o.t>a&&o.t<=b).reduce((x,o)=>x+o.v,0),ag=sh.filter(o=>o.tm!=g.tm&&o.t>a&&o.t<=b).reduce((x,o)=>x+o.v,0);return[f,ag]};
    const b0=Math.max(0,g.t-15),be=g.t-b0,ae=Math.min(T,g.t+15)-g.t;if(be<5||ae<5)return null;
    const B=w(b0,g.t),A=w(g.t,g.t+15);const nb=(B[0]-B[1])/be*15,na=(A[0]-A[1])/ae*15,d=na-nb;
    const v=d>=0.3?['✅ التغيير نفع','#34d399']:d<=-0.3?['⚠️ الفريق نزل بعد التغيير','#f87171']:['➖ تأثير محايد','#94a3b8'];
    return `<div class="lesson" style="border-inline-start:3px solid ${v[1]}"><b>${g.t}' ${g.tm}</b> <span class="mut" style="font-size:12px">${g.l.filter(Boolean).join(' • ')}</span><div style="font-size:13px">قبل (آخر ${be} د): له ${B[0].toFixed(2)} / عليه ${B[1].toFixed(2)} xG<br>بعد (${ae} د): له ${A[0].toFixed(2)} / عليه ${A[1].toFixed(2)} xG</div><div style="font-size:13px;color:${v[1]}">${v[0]} (صافي الخطورة ${d>=0?'+':''}${d.toFixed(2)} لكل 15 د)</div></div>`}).filter(Boolean);
   if(rows.length)card('🔄 تأثير التبديلات',rows.join('')+'<div class="mut" style="font-size:11px">مؤشر مش حكم: بنقارن خطورة الفريق (xG التقديري) قبل وبعد التبديل بنفس المدة، وده بيتأثر كمان بنتيجة الماتش وإرهاق الخصم. المدة الأقل من 5 دقايق بتتشال.</div>')}}catch(e){console.error('sub',e)}
 // v41 shot map sized by xG, one half-pitch per team (real coordinates, estimated xG)
 try{const shp=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.fieldPositionX!=null&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(shp.length>=4){const mk=(tn,c)=>{const L=shp.filter(p=>p.team.displayName==tn);const W=170,H=120;const X=y=>8+y/100*(W-16),Y=x=>8+(100-x)/50*(H-16)*1.0;let tot=0,on=0,g=0;
   const dots=L.map(p=>{const t=p.type.type,r=xgCalc([p],tn,tn==hn?an:hn),v=(r.h+r.a);tot+=v;const isg=/^goal/.test(t);if(isg)g++;if(t=='shot-on-target'||isg)on++;const rad=3+Math.sqrt(v)*13;const fill=isg?'#fff':t=='shot-on-target'?c:t=='shot-blocked'?'none':c;const op=isg?1:.55;return `<circle cx="${X(p.fieldPositionY)}" cy="${Y(p.fieldPositionX)}" r="${rad.toFixed(1)}" fill="${fill}" fill-opacity="${op}" stroke="${isg?c:c}" stroke-width="${isg?2.5:1.2}" ${t=='shot-off-target'?'stroke-dasharray="2 2"':''}><title>${p.clock.displayValue} ${v.toFixed(2)}xG</title></circle>`}).join('');
   const pit=`<rect x="8" y="8" width="${W-16}" height="${H-16}" fill="#14532d" stroke="#86efac" stroke-width="1"/><rect x="${X(21)}" y="8" width="${X(79)-X(21)}" height="${Y(84)-8}" fill="none" stroke="#86efac" stroke-width="1"/><rect x="${X(37)}" y="8" width="${X(63)-X(37)}" height="${Y(94.5)-8}" fill="none" stroke="#86efac" stroke-width="1"/>`;
   return `<div style="flex:1;min-width:150px"><div style="font-size:13px"><b style="color:${c}">${tn}</b></div><svg viewBox="0 0 ${W} ${H}" style="width:100%;direction:ltr">${pit}${dots}</svg><div style="font-size:12px">${L.length} تسديدة • ${on} على المرمى • ${g} هدف • xG ${tot.toFixed(2)}</div></div>`};
   card('🎯 خريطة التسديدات (حجم الدايرة = خطورة الفرصة)','<div style="display:flex;gap:10px;flex-wrap:wrap">'+mk(hn,'#38bdf8')+mk(an,'#34d399')+window.NT6)}}catch(e){console.error('shotmap',e)}
 // v42 shareable text report (copy / WhatsApp)
 try{const xr=xgCalc(plays,hn,an),dv=deserved(xr.h,xr.a),pc=v=>Math.round(v*100)+'%';
  const L=[`⚽ ${hn} ${hs}-${as} ${an}`,''];
  if(goals.length){L.push('الأهداف:');goals.forEach(g=>{const sc=(g.shortText||'').replace(/\s*(Goal|Penalty).*$/i,'')||'؟';L.push(`• ${g.clock.displayValue} ${sc} (${g.team&&g.team.displayName||''})`)});L.push('')}
  if(xr.hs+xr.as>=4){L.push(`xG تقديري: ${hn} ${xr.h.toFixed(2)} - ${xr.a.toFixed(2)} ${an}`,`النتيجة المستحقة: ${hn} ${pc(dv.H)} • تعادل ${pc(dv.D)} • ${an} ${pc(dv.A)}`,`تسديدات: ${xr.hs} - ${xr.as}`);const top=Object.values(xr.pl).sort((a,b)=>b.xg-a.xg)[0];if(top)L.push(`أخطر مسدد: ${top.n} (${top.xg.toFixed(2)} xG)`);L.push('')}
  try{const dr=defReasons(goals,plays,hn,an);const lines=dr.filter(r=>r.why.length).slice(0,3).map(r=>`• ${r.g.clock.displayValue} (دفاع ${r.conceder}): ${r.why[0].tx}`);if(lines.length){L.push('أبرز أسباب الأهداف (نمط من الأحداث):',...lines,'')}}catch(e){}
  L.push('تحليل تلقائي من بيانات ESPN الحقيقية. xG والأسباب تقدير مش رقم رسمي.','https://y21uu2.github.io/match-lab/');
  const txt=L.join('\n');const esc=txt.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  card('📤 تقرير الماتش للمشاركة',`<textarea id="rpt" readonly style="width:100%;min-height:150px;background:#0b1220;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:8px;font-size:13px;direction:ltr;unicode-bidi:plaintext;text-align:start">${esc}</textarea><div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"><button class="chip" onclick="const t=document.getElementById('rpt');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}this.textContent='✅ اتنسخ'">📋 انسخ التقرير</button><a class="chip" style="text-decoration:none;color:#fff;background:#16a34a;padding:8px 12px;border-radius:8px;display:inline-block" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">💬 ابعته واتساب</a></div><div class="mut" style="font-size:11px">التقرير بيتبني من نفس أرقام الصفحة.</div>`)}catch(e){console.error('rpt',e)}
 // v43 set pieces: corners and what came from them (real events, 20s window)
 try{const T=p=>p.clock&&p.clock.value!=null?p.clock.value+(p.period&&p.period.number>1?0:0):null;
  const stq=k=>/\+/.test((k.clock&&k.clock.displayValue)||'');const cs=plays.filter(p=>p.type&&p.type.type=='corner-awarded'&&p.team&&T(p)!=null&&!stq(p));
  if(cs.length>=3){const st={};[hn,an].forEach(n=>st[n]={c:0,sh:0,on:0,g:0,xg:0,ex:[]});
   const sp=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&T(p)!=null);
   cs.forEach(c=>{const n=c.team.displayName;if(!st[n])return;const o=st[n];o.c++;const t=T(c);
    const f=sp.filter(x=>!stq(x)&&x.team.displayName==n&&x.period&&c.period&&x.period.number==c.period.number&&T(x)>=t&&T(x)-t<=20);
    if(f.length){o.sh+=f.length;f.forEach(x=>{const r=xgCalc([x],n,n==hn?an:hn);o.xg+=r.h+r.a;if(/^goal/.test(x.type.type)){o.g++;o.ex.push(x.clock.displayValue+' '+((x.shortText||'').replace(/\s*Goal.*/,'')))}else if(x.type.type=='shot-on-target')o.on++})}});
   const row=n=>{const o=st[n];return `<div class="lesson"><b>${n}</b>: ${o.c} ركنية → ${o.sh} تسديدة (${o.on} على المرمى) • ${o.g} هدف • ${o.xg.toFixed(2)} xG${o.ex.length?'<div style="font-size:12px;color:#7dd3fc">⚽ '+o.ex.join(' • ')+'</div>':''}</div>`};
   const a=st[hn],b=st[an];const eff=o=>o.c?o.xg/o.c:0;const bt=eff(a)>eff(b)?hn:an;
   const note=(a.c+b.c>=6&&Math.abs(eff(a)-eff(b))>0.03)?`<div style="font-size:13px">أخطر استغلال للركنيات: <b>${bt}</b> (${eff(bt==hn?a:b).toFixed(2)} xG لكل ركنية)</div>`:'';
   card('🚩 الكرات الثابتة (الركنيات)',row(hn)+row(an)+note+window.NT17)}}catch(e){console.error('sp',e)}
 // v44 discipline: fouls, cards, dangerous-zone fouls (real events)
 try{const tm=p=>p.team&&p.team.displayName;const fo=plays.filter(p=>p.type&&p.type.type=='foul'&&(tm(p)==hn||tm(p)==an));
  const cd=plays.filter(p=>p.type&&/^(yellow|red)-card/.test(p.type.type)&&(tm(p)==hn||tm(p)==an));
  if(fo.length+cd.length>=6){const nm=p=>{const a=(p.participants||[])[0];return (a&&a.athlete&&a.athlete.displayName)||(p.shortText||'').replace(/\s*(Yellow|Red).*$/i,'')||'؟'};
   const dz=p=>p.fieldPositionX!=null&&Math.min(p.fieldPositionX,100-p.fieldPositionX)<=30;
   const st=n=>{const f=fo.filter(p=>tm(p)==n),c=cd.filter(p=>tm(p)==n);const y=c.filter(p=>/yellow/.test(p.type.type)),r=c.filter(p=>/red/.test(p.type.type));
    const f1=f.filter(p=>p.period&&p.period.number==1).length,f2=f.filter(p=>p.period&&p.period.number>1).length;
    const dg=f.filter(dz).length;const withPos=f.filter(p=>p.fieldPositionX!=null).length;
    return `<div class="lesson"><b>${n}</b>: ${f.length} خطأ (${f1} في الأول / ${f2} في التاني) • 🟨 ${y.length}${r.length?' • 🟥 '+r.length:''}${c.length?'<div style="font-size:12px">'+c.map(p=>`${/red/.test(p.type.type)?'🟥':'🟨'} ${p.clock.displayValue} ${nm(p)}`).join(' • ')+'</div>':''}</div>`};
   const fa=fo.filter(p=>tm(p)==hn).length,fb=fo.filter(p=>tm(p)==an).length;
   const rough=fa+fb>=10&&Math.abs(fa-fb)>=Math.max(4,0.25*(fa+fb))?`<div style="font-size:13px">الأعنف: <b>${fa>fb?hn:an}</b> (${Math.max(fa,fb)} خطأ مقابل ${Math.min(fa,fb)})</div>`:'';
   const early=cd.filter(p=>p.clock.value!=null&&!/\+/.test(p.clock.displayValue)&&p.clock.value<1800&&/yellow/.test(p.type.type));
   const risk=cd.filter(p=>/yellow/.test(p.type.type)&&p.period&&p.period.number==1&&!/\+/.test(p.clock.displayValue)&&p.clock.value<1800).map(p=>nm(p));
   card('🟨 الانضباط والكروت',st(hn)+st(an)+rough+(risk.length?`<div style="font-size:12px;color:#fbbf24">كرت أصفر مبكر (قبل 30 د) يحدّ من جرأة اللاعب: ${risk.join('، ')}</div>`:'')+'<div class="mut" style="font-size:11px">من أحداث ESPN الحقيقية.</div>')}}catch(e){console.error('disc',e)}
 // v45 game state: time leading/tied/trailing and chance quality in each state
 try{const xr=xgCalc(plays,hn,an);const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  if(xr.hs+xr.as>=4&&goals.length){const gs=goals.map(g=>({t:pm(g.clock&&g.clock.displayValue),h:(g.team&&g.team.displayName)==hn})).sort((a,b)=>a.t-b.t);
   const END=Math.max(90,...xr.sh.map(o=>pm(o.min)),gs.length?gs[gs.length-1].t:0);
   const seg=[];let a=0,b=0,t0=0;gs.forEach(g=>{if(g.t>t0)seg.push({a:t0,b:g.t,d:a-b});if(g.h)a++;else b++;t0=Math.max(t0,g.t)});seg.push({a:t0,b:END,d:a-b});
   const sh=xr.sh.map(o=>({...o,t:pm(o.min)}));
   const state=t=>{const x=seg.find(z=>t>z.a&&t<=z.b)||seg[seg.length-1];return x.d};
   const calc=(tn,sgn)=>{const o={lead:[0,0,0],tie:[0,0,0],trail:[0,0,0]};seg.forEach(z=>{const d=z.d*sgn,k=d>0?'lead':d<0?'trail':'tie';o[k][0]+=Math.max(0,z.b-z.a)});
    sh.filter(x=>x.tm==tn).forEach(x=>{const d=state(x.t)*sgn,k=d>0?'lead':d<0?'trail':'tie';o[k][1]++;o[k][2]+=x.v});return o};
   const H=calc(hn,1),A=calc(an,-1);
   const row=(n,o)=>{const L={lead:'متقدم',tie:'متعادل',trail:'متأخر'};return `<div class="lesson"><b>${n}</b>`+['lead','tie','trail'].filter(k=>o[k][0]>0).map(k=>`<div style="font-size:13px">${L[k]} ${o[k][0]} د • ${o[k][1]} تسديدة • ${o[k][2].toFixed(2)} xG</div>`).join('')+'</div>'};
   const first=gs[0];const fn=first.h?hn:an;const tot=END;const lead=(first.h?H:A).lead[0];const rep=(()=>{const o=first.h?H:A,ot=first.h?A:H;const ex=ot.trail[2];const mine=o.lead[2];
     if(o.lead[0]>=20&&ot.trail[0]>=20&&ot.trail[2]-o.lead[2]>=0.4)return `${fn} فضل متقدم لكن الخصم (${first.h?an:hn}) ضغط وخلق فرص أكتر وهو متأخر (${ot.trail[2].toFixed(2)} xG مقابل ${o.lead[2].toFixed(2)})`;
     if(o.lead[0]>=20&&o.lead[2]<=0.3)return `${fn} حافظ على التقدم وقلّل المخاطرة (xG وهو متقدم ${o.lead[2].toFixed(2)} فقط)`;return ''})();
   card('⏱️ سيناريو النتيجة (حالة الماتش)',row(hn,H)+row(an,A)+(rep?`<div style="font-size:13px;color:#7dd3fc">${rep}</div>`:'')+`<div style="font-size:13px">أول هدف: ${first.t}' لـ ${fn}${first.t<=15?' (مبكر، حدد شكل الماتش)':''}</div>`+'<div class="mut" style="font-size:11px">الحالة محسوبة من توقيت الأهداف الحقيقية، والـxG تقديري. وقت بدل الضايع محسوب بدقائقه المكتوبة.</div>')}}catch(e){console.error('gs',e)}
 // v46 win-probability timeline (retrospective estimate: score + remaining xG at the match's own xG rate)
 try{const xr=xgCalc(plays,hn,an);const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  if(xr.hs+xr.as>=4&&goals.length){const gs=goals.map(g=>({t:pm(g.clock&&g.clock.displayValue),h:(g.team&&g.team.displayName)==hn,s:(g.shortText||'').replace(/\s*(Goal|Penalty).*$/i,'')})).sort((a,b)=>a.t-b.t);
   const END=Math.max(90,gs[gs.length-1].t);const rh=Math.max(xr.h,.15)/END,ra=Math.max(xr.a,.15)/END;
   const wp=t=>{let a=0,b=0;gs.forEach(g=>{if(g.t<=t){g.h?a++:b++}});const rem=Math.max(0,END-t);const lh=rh*rem,la=ra*rem;let H=0,D=0,A=0;for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const p=pois(lh,i)*pois(la,j);const d=a+i-(b+j);if(d>0)H+=p;else if(d==0)D+=p;else A+=p}const z=H+D+A;return[H/z,D/z,A/z]};
   const W=320,Ht=120,P=4;const X=t=>P+t/END*(W-2*P),Y=v=>8+(1-v)*(Ht-24);
   const pts=[];for(let t=0;t<=END;t++){pts.push([t,wp(t)]);if(gs.some(g=>g.t==t))pts.push([t+0.01,wp(t+0.01)])}
   const hl=pts.map(q=>`${X(q[0]).toFixed(1)},${Y(q[1][0]).toFixed(1)}`),hd=pts.map(q=>`${X(q[0]).toFixed(1)},${Y(q[1][0]+q[1][1]).toFixed(1)}`);
   const base=Y(0).toFixed(1),top=Y(1).toFixed(1);
   const areaH=`M${X(0)},${base} L${hl.join(' L')} L${X(END)},${base} Z`;
   const areaD=`M${hl.map((p,i)=>p).join(' L')} L${hd.slice().reverse().join(' L')} Z`;
   const areaA=`M${hd.join(' L')} L${X(END)},${top} L${X(0)},${top} Z`;
   const mk=gs.map(g=>`<line x1="${X(g.t)}" y1="8" x2="${X(g.t)}" y2="${Ht-16}" stroke="#fff" stroke-width=".8" stroke-dasharray="2 2"/><text x="${X(g.t)}" y="${Ht-6}" fill="#e2e8f0" font-size="8" text-anchor="middle">⚽${g.t}'</text>`).join('');
   let best=null;gs.forEach(g=>{const b=wp(g.t-0.01),a=wp(g.t+0.01);const d=g.h?a[0]-b[0]:a[2]-b[2];if(!best||d>best.d)best={d,g,tn:g.h?hn:an}});
   const f=wp(0),e=pm('0');
   card('📉 احتمالية الفوز عبر الماتش (تقدير)',`<svg viewBox="0 0 ${W} ${Ht}" style="width:100%;direction:ltr"><path d="${areaH}" fill="#38bdf8" opacity=".75"/><path d="${areaD}" fill="#64748b" opacity=".7"/><path d="${areaA}" fill="#34d399" opacity=".75"/>${mk}</svg><div style="font-size:12px"><span style="color:#38bdf8">■ فوز ${hn}</span> &nbsp; <span style="color:#94a3b8">■ تعادل</span> &nbsp; <span style="color:#34d399">■ فوز ${an}</span></div><div style="font-size:13px;margin-top:4px">نقطة التحول: هدف <b>${best.g.s||'؟'}</b> (${best.g.t}') رفع فرصة ${best.tn} بـ ${Math.round(best.d*100)} نقطة مئوية.</div><div class="mut" style="font-size:11px">تقدير بأثر رجعي: النتيجة الحالية + الفرص المتبقية بنفس معدل xG الفريق في الماتش كله (يعني مش توقع لحظي حقيقي). xG تقديري.</div>`)}}catch(e){console.error('wp',e)}
 // v47 why-the-match-went-this-way: rule-based verdict from the numbers above
 try{const xr=xgCalc(plays,hn,an);if(xr.hs+xr.as>=4){const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const B=[];const dv=deserved(xr.h,xr.a);const win=hs>as?hn:as>hs?an:null;const xw=win==hn?xr.h:xr.a,xl=win==hn?xr.a:xr.h;const lose=win==hn?an:hn;
  if(win){if(xw-xl>=0.5)B.push(`✅ ${win} كسب ومعاه الأفضلية في الفرص: ${xw.toFixed(2)} xG مقابل ${xl.toFixed(2)}`);else if(xl-xw>=0.5)B.push(`⚠️ ${win} كسب رغم إن ${lose} خلق فرص أكتر (${xl.toFixed(2)} مقابل ${xw.toFixed(2)} xG): الفوز جه من الفعالية والحظ`);else B.push(`⚖️ الفرص كانت متقاربة (${xw.toFixed(2)} مقابل ${xl.toFixed(2)} xG) والتفاصيل حسمت لـ${win}`)}
  else B.push(Math.abs(xr.h-xr.a)<0.5?`⚖️ تعادل منطقي: الفرص متقاربة (${xr.h.toFixed(2)} - ${xr.a.toFixed(2)} xG)`:`⚠️ تعادل ظالم لـ${xr.h>xr.a?hn:an}: خلق ${Math.max(xr.h,xr.a).toFixed(2)} xG مقابل ${Math.min(xr.h,xr.a).toFixed(2)}`);
  [[hn,xr.h,hs],[an,xr.a,as]].forEach(([n,x,g])=>{if(g-x>=1.2)B.push(`🎯 ${n} سجّل ${g} من ${x.toFixed(2)} xG: تسجيل فوق المتوقع بـ ${(g-x).toFixed(1)}`);else if(x-g>=1.2)B.push(`🧱 ${n} أهدر: ${x.toFixed(2)} xG ومسجّل ${g} فقط (إهدار أو حارس شاطر)`)});
  const reds=plays.filter(p=>p.type&&/^red-card/.test(p.type.type)&&p.team);reds.forEach(p=>{B.push(`🟥 كرت أحمر لـ${p.team.displayName} في ${p.clock.displayValue}: لعب بعدها بنقص`)});
  if(goals.length){const g0=goals[0],t0=pm(g0.clock.displayValue);if(t0<=15)B.push(`⏱️ هدف مبكر في ${g0.clock.displayValue} لـ${g0.team&&g0.team.displayName}: حدد شكل الماتش من بدايته`)}
  const late=goals.filter(g=>pm(g.clock.displayValue)>=85);if(late.length)B.push(`🕘 ${late.length} ${late.length>1?'أهداف':'هدف'} في آخر 5 دقايق`+(win&&late.some(g=>(g.team&&g.team.displayName)!=null)?'':''));
  const top=Object.values(xr.pl).sort((a,b)=>b.xg-a.xg)[0];if(top&&top.xg>=0.8)B.push(`⭐ ${top.n} (${top.tm}) صاحب أكبر خطورة: ${top.xg.toFixed(2)} xG من ${top.s} تسديدات`);
  card('🧠 ليه الماتش اتحسم كده؟',`<ul style="margin:4px 0;padding-inline-start:18px;font-size:13px;line-height:1.7">${B.slice(0,5).map(x=>`<li>${x}</li>`).join('')}</ul><div class="mut" style="font-size:11px">خلاصة بقواعد ثابتة من أرقام الماتش الحقيقية وxG التقديري، مش تحليل فيديو.</div>`)}}catch(e){console.error('why',e)}
 // v48 chance creators: assists/key passes parsed from ESPN shot text (real), xG created is estimated
 try{const sp=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an)&&/Assisted by/.test(p.text||''));
  if(sp.length>=4){const C={};const how=t=>/through ball/.test(t)?'تمريرة بينية':/cross/.test(t)?'عرضية':/corner/.test(t)?'ركنية':/set piece/.test(t)?'كرة ثابتة':'تمريرة';
   sp.forEach(p=>{const m=(p.text||'').match(/Assisted by ([^.]*?)(?: with (?:a|an) ([^.]*))?\./);if(!m)return;const nm=m[1].replace(/\s+following .*$/,'').trim();const tn=p.team.displayName;const r=xgCalc([p],tn,tn==hn?an:hn);const v=r.h+r.a;const k=tn+'|'+nm;const o=C[k]=C[k]||{n:nm,tm:tn,k:0,xg:0,g:0,ty:{}};o.k++;o.xg+=v;if(/^goal/.test(p.type.type))o.g++;const h=how(m[2]||'');o.ty[h]=(o.ty[h]||0)+1});
   const L=Object.values(C).sort((a,b)=>b.xg-a.xg||b.k-a.k);
   const rows=n=>{const l=L.filter(o=>o.tm==n).slice(0,3);return `<div class="lesson"><b>${n}</b>${l.length?l.map(o=>`<div style="font-size:13px">${o.n}: ${o.k} فرصة صنعها • ${o.xg.toFixed(2)} xG${o.g?' • '+o.g+' أسيست':''} <span class="mut" style="font-size:11px">(${Object.entries(o.ty).sort((a,b)=>b[1]-a[1]).map(([h,c])=>h+' '+c).join('، ')})</span></div>`).join(''):'<div class="mut" style="font-size:12px">مفيش تمريرات حاسمة مسجلة</div>'}</div>`};
   const pairs={};sp.filter(p=>/^goal/.test(p.type.type)).forEach(p=>{const m=(p.text||'').match(/\)\s*.*?Assisted by ([^.]*?)(?: with|\.)/);const sc=(p.shortText||'').replace(/\s*Goal.*$/,'');if(m)pairs[m[1].replace(/\s+following .*$/,'').trim()+' → '+sc]=p.clock.displayValue});
   const pl=Object.entries(pairs).map(([k,v])=>`<li>${v} ${k}</li>`).join('');
   card('🧩 صنّاع الفرص (تمريرات المفتاح)',rows(hn)+rows(an)+(pl?'<div style="font-size:12px;margin-top:6px">أهداف بصناعة: </div><ul style="margin:4px 0;padding-inline-start:18px;font-size:13px">'+pl+'</ul>':'')+'<div class="mut" style="font-size:11px">الأسماء ونوع التمريرة من وصف ESPN الحقيقي لكل تسديدة. الـxG المصنوع تقدير. التمريرات العادية غير المنتهية بتسديدة مش متاحة.</div>')}}catch(e){console.error('cre',e)}
 // v49 keeper performance: xG of on-target shots faced vs goals conceded (estimate)
 try{const on=plays.filter(p=>p.type&&(p.type.type=='shot-on-target'||/^goal/.test(p.type.type))&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(on.length>=3){const K={};[hn,an].forEach(n=>K[n]={faced:0,xg:0,g:0,sv:0,names:{}});
   const vv=on.map(p=>{const q=xgCalc([p],p.team.displayName,p.team.displayName==hn?an:hn);return q.h+q.a});const mv=vv.reduce((x,y)=>x+y,0)/vv.length||.1;
   on.forEach((p,ix)=>{const atk=p.team.displayName,def=atk==hn?an:hn;const v=Math.min(.95,.30*vv[ix]/mv);const o=K[def];o.faced++;o.xg+=v;if(/^goal/.test(p.type.type))o.g++;else{o.sv++;const m=(p.text||'').match(/saved[^.]*? by ([^()]+?) \(/);if(m){const nm=m[1].trim();o.names[nm]=(o.names[nm]||0)+1}}});
   const row=n=>{const o=K[n];const nm=Object.entries(o.names).sort((a,b)=>b[1]-a[1])[0];const d=o.xg-o.g;const v=o.faced<3?['عدد قليل من التسديدات للحكم','#94a3b8']:d>=0.6?['🧤 أنقذ أكتر من المتوقع (+'+d.toFixed(1)+' هدف)','#34d399']:d<=-0.6?['⚠️ دخل عليه أكتر من المتوقع ('+d.toFixed(1)+' هدف)','#f87171']:['➖ في حدود المتوقع','#94a3b8'];
    return `<div class="lesson" style="border-inline-start:3px solid ${v[1]}"><b>حارس ${n}</b>${nm?' <span class="mut" style="font-size:12px">'+nm[0]+'</span>':''}<div style="font-size:13px">واجه ${o.faced} تسديدة على المرمى • ${o.sv} تصدي • ${o.g} هدف • xG المتوقع ${o.xg.toFixed(2)}</div><div style="font-size:13px;color:${v[1]}">${v[0]}</div></div>`};
   card('🧤 أداء الحراس (xG المواجه)',row(hn)+row(an)+window.NT21)}}catch(e){console.error('gk',e)}
 // v50 player spotlight: pick a player, see his real event involvement + estimated xG
 try{const ev=plays.filter(p=>p.participants&&p.participants.length&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const P={};const nmOf=x=>x&&x.athlete&&x.athlete.displayName;
  const get=(n,t)=>P[t+'|'+n]=P[t+'|'+n]||{n,t,sh:0,on:0,g:0,xg:0,as:0,kp:0,xa:0,fc:0,fs:0,y:0,r:0,off:0,ev:[]};
  ev.forEach(p=>{const t=p.type.type,tn=p.team.displayName,m=p.clock.displayValue,pa=p.participants||[];const a=nmOf(pa[0]);if(!a)return;
   if(/^(shot-|goal)/.test(t)&&!/own/.test(t)){const o=get(a,tn),q=xgCalc([p],tn,tn==hn?an:hn),v=q.h+q.a;o.sh++;o.xg+=v;if(t=='shot-on-target'||/^goal/.test(t))o.on++;if(/^goal/.test(t)){o.g++;o.ev.push(m+' ⚽ هدف')}else o.ev.push(m+' تسديدة ('+(t=='shot-on-target'?'على المرمى':t=='shot-blocked'?'اتصدت':t=='shot-hit-woodwork'?'قائم/عارضة':'برا')+', '+v.toFixed(2)+' xG)');
    const mm=(p.text||'').match(/Assisted by ([^.]*?)(?: with|\.|$)/);if(mm){const an2=mm[1].replace(/\s+following .*$/,'').trim();const o2=get(an2,tn);o2.kp++;o2.xa+=v;if(/^goal/.test(t)){o2.as++;o2.ev.push(m+' 🅰️ أسيست')}else o2.ev.push(m+' صنع فرصة ('+v.toFixed(2)+' xG)')}}
   else if(t=='foul'){get(a,tn).fc++;if(pa[1]&&nmOf(pa[1])){const o=get(nmOf(pa[1]),tn==hn?an:hn);o.fs++}}
   else if(/^yellow-card/.test(t)){const o=get(a,tn);o.y++;o.ev.push(m+' 🟨')}else if(/^red-card/.test(t)){const o=get(a,tn);o.r++;o.ev.push(m+' 🟥')}
   else if(t=='offside'){get(a,tn).off++}
   else if(t=='substitution'){const o=get(a,tn);o.ev.push(m+' 🔄 دخل بدل '+(nmOf(pa[1])||'؟'));if(pa[1]&&nmOf(pa[1]))get(nmOf(pa[1]),tn).ev.push(m+' 🔄 خرج')}});
  const L=Object.values(P).filter(o=>o.sh+o.kp+o.fc+o.y+o.r+o.g>0).sort((a,b)=>(b.xg+b.xa)-(a.xg+a.xa)||b.sh-a.sh);
  if(L.length>=4){window._spot=L;window._spotShow=function(i){const o=window._spot[i];const e=document.getElementById('spot-out');if(!o||!e)return;const ev=o.ev.slice().sort((a,b)=>parseInt(a)-parseInt(b));e.innerHTML=`<div style="font-size:14px"><b>${o.n}</b> <span class="mut">${o.t}</span></div><div style="font-size:13px;line-height:1.7">تسديدات ${o.sh} (${o.on} على المرمى) • أهداف ${o.g} • xG ${o.xg.toFixed(2)}<br>فرص صنعها ${o.kp} (${o.xa.toFixed(2)} xG) • أسيست ${o.as}<br>أخطاء ارتكبها ${o.fc} • اتعمل عليه ${o.fs} • أوفسايد ${o.off} • 🟨 ${o.y}${o.r?' • 🟥 '+o.r:''}</div>${ev.length?'<div style="font-size:12px;margin-top:4px;color:#7dd3fc">'+ev.join(' • ')+'</div>':''}`};
   setTimeout(()=>{try{window._spotShow(0)}catch(e){}},0);
   card('🔍 ركّز على لاعب',`<select id="spot-sel" onchange="_spotShow(this.value)" style="width:100%;padding:8px;border-radius:8px;background:#0b1220;color:#e2e8f0;border:1px solid #334155;font-size:14px">${L.map((o,i)=>`<option value="${i}">${o.n} (${o.t})</option>`).join('')}</select><div id="spot-out" style="margin-top:8px"></div><div class="mut" style="font-size:11px">كل رقم من أحداث ESPN الحقيقية (التسديدات والأخطاء والكروت والتبديلات والتمريرات اللي انتهت بتسديدة). xG تقديري. مفيش لمسات أو تمريرات عادية.</div>`)}}catch(e){console.error('spot',e)}
 // v51 match excitement score (transparent rule-based, 0-10)
 try{const xr=xgCalc(plays,hn,an);if(xr.hs+xr.as>=4&&goals.length){const pm=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const gs=goals.map(g=>({t:pm(g.clock&&g.clock.displayValue),h:(g.team&&g.team.displayName)==hn})).sort((a,b)=>a.t-b.t);
  let a=0,b=0,lc=0,prev=0;gs.forEach(g=>{g.h?a++:b++;const d=Math.sign(a-b);if(prev!==0&&d!==prev)lc++;if(d!==0||prev!==0)prev=d||prev;if(d===0)prev=0});
  let ld=0;{let aa=0,bb=0,last=0;gs.forEach(g=>{g.h?aa++:bb++;const d=Math.sign(aa-bb);if(d!==0&&last!==0&&d!==last)ld++;if(d!==0)last=d})}
  const tot=gs.length,xt=xr.h+xr.a,margin=Math.abs(hs-as),late=gs.filter(g=>g.t>=80).length;
  const reds=plays.filter(p=>p.type&&/^red-card/.test(p.type.type)).length;
  const items=[['أهداف',Math.min(3,tot*0.6),tot+' هدف'],['خطورة الفرص',Math.min(2.5,xt*0.7),'مجموع xG '+xt.toFixed(1)],['تبادل التقدم',Math.min(2,ld*1.0),ld+' مرة اتغير فيها المتقدم'],['قرب النتيجة',margin==0?1.5:margin==1?1.2:margin==2?0.5:0,'فارق '+margin],['أهداف متأخرة',Math.min(1,late*0.5),late+' بعد الدقيقة 80'],['كروت حمرا',Math.min(0.5,reds*0.5),reds+' كرت']];
  const sc=Math.min(10,items.reduce((x,y)=>x+y[1],0));const lab=sc>=7.5?'🔥 ماتش نار':sc>=5.5?'👍 ماتش حلو':sc>=3.5?'😐 عادي':'😴 هادي';
  card('🔥 مقياس حماس الماتش',`<div style="font-size:26px;font-weight:700">${sc.toFixed(1)} <span style="font-size:14px">/ 10 ${lab}</span></div><div style="background:#1e293b;border-radius:6px;height:10px;margin:6px 0"><div style="width:${sc*10}%;background:linear-gradient(90deg,#38bdf8,#f97316);height:10px;border-radius:6px"></div></div>${items.map(i=>`<div style="display:flex;justify-content:space-between;font-size:12px"><span>${i[0]}: ${i[2]}</span><b>+${i[1].toFixed(1)}</b></div>`).join('')}<div class="mut" style="font-size:11px;margin-top:4px">معادلة بسيطة ومكشوفة من أحداث الماتش الحقيقية وxG التقديري، مش رأي. مفيش حساب للأداء الفني أو الإيقاع.</div>`)}}catch(e){console.error('exc',e)}
 // v52 missed chances: every shot that died, ranked by my xG model (estimate)
 try{const sh=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const M=sh.map(p=>{const tn=p.team.displayName;const q=xgCalc([p],tn,tn==hn?an:hn);const v=q.h+q.a;const t=p.type.type;const isG=/^goal/.test(t);
   const out=isG?'⚽ هدف':t=='shot-on-target'?'اتصدت':t=='shot-blocked'?'اتقفلت':t=='shot-hit-woodwork'?'قائم/عارضة':'برا';
   const nm=(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'لاعب';return{tn,nm,v,isG,out,m:p.clock.displayValue}});
  const miss=M.filter(o=>!o.isG);
  if(sh.length>=8&&miss.filter(o=>o.v>=0.15).length>=1){
   const row=n=>{const t=miss.filter(o=>o.tn==n).sort((a,b)=>b.v-a.v);const wasted=t.reduce((x,y)=>x+y.v,0);const bg=t.filter(o=>o.v>=0.25).length;
    return `<div class="lesson"><b>${n}</b><div style="font-size:13px;line-height:1.7">${t.length?t.slice(0,3).map(o=>`${o.m} — ${o.nm}: ${o.v.toFixed(2)} xG (${o.out})`).join('<br>'):'مفيش تسديدات ضائعة مسجلة'}</div>${t.length?`<div class="mut" style="font-size:12px">ضيّع ${wasted.toFixed(2)} xG في ${arPh(t.length,'تسديدة','تسديدتين','تسديدات')} من غير هدف${bg?' • منها '+bg+' '+(bg==1?'فرصة كبيرة':'فرص كبيرة'):''}</div>`:''}</div>`};
   const best=miss.slice().sort((a,b)=>b.v-a.v)[0];const big=miss.filter(o=>o.v>=0.25);
   card('😱 الفرص اللي ضاعت',row(hn)+row(an)+`<div style="font-size:13px;margin-top:6px">🔎 أخطر فرصة ضاعت: <b>${best.nm}</b> (${best.tn}) في ${best.m} — ${best.v.toFixed(2)} xG ونهايتها ${best.out}</div>`+(big.length?`<div class="mut" style="font-size:12px;margin-top:4px">لو الفرص الكبيرة (0.25 xG أو أكتر) دخلت، النتيجة كانت هتبقى ${(+H.score)+big.filter(o=>o.tn==hn).length}-${(+A.score)+big.filter(o=>o.tn==an).length} — سيناريو افتراضي مش النتيجة الحقيقية.</div>`:'')+'<div class="mut" style="font-size:11px">xG تقديري من المسافة والزاوية (مش زاوية التصويب جوه المرمى). الأسماء والدقايق ونوع النهاية من أحداث ESPN الحقيقية.</div>')}}catch(e){console.error('bigch',e)}
 // v53 individual finishing: goals vs my estimated xG per player
 try{const xr=xgCalc(plays,hn,an);const pls=Object.values(xr.pl).filter(o=>o.s>=2&&o.xg>0);
  if(pls.length>=3){const dd=o=>o.g-o.xg;const over=pls.filter(o=>dd(o)>0.15).sort((a,b)=>dd(b)-dd(a)).slice(0,3);
   const under=pls.filter(o=>dd(o)<-0.15).sort((a,b)=>dd(a)-dd(b)).slice(0,3);
   const line=(o,c)=>`<div style="font-size:13px;line-height:1.6">${o.n} <span class="mut">(${o.tm})</span>: ${arPh(o.g,'هدف','هدفين','أهداف')} من ${o.xg.toFixed(2)} xG في ${arPh(o.s,'تسديدة','تسديدتين','تسديدات')} <b style="color:${c}">${dd(o)>0?'+':''}${dd(o).toFixed(2)}</b></div>`;
   const ok=pls.length-over.length-under.length;
   if(over.length||under.length)card('🎯 مين أنهى أحسن من المتوقع؟',(over.length?`<div class="lesson" style="border-inline-start:3px solid #34d399"><b style="color:#34d399">فوق المتوقع</b>${over.map(o=>line(o,'#34d399')).join('')}</div>`:'')+(under.length?`<div class="lesson" style="border-inline-start:3px solid #f87171"><b style="color:#f87171">تحت المتوقع</b>${under.map(o=>line(o,'#f87171')).join('')}</div>`:'')+`<div class="mut" style="font-size:12px;margin-top:4px">${ok} لاعب تانيين في حدود المتوقع (±0.15). الفارق = الأهداف ناقص الـxG التقديري لكل لاعب من تسديداته.</div><div class="mut" style="font-size:11px">الفارق مش حكم على مهارة اللاعب: تسديدة واحدة صعبة دخلت بترفع الرقم. الـxG تقديري من المسافة والزاوية.</div>`)}}catch(e){console.error('fin',e)}
 // v54 where the danger came from: set pieces, headers, long range (real ESPN shot text + my xG)
 try{const sh=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(sh.length>=8){const B={};[hn,an].forEach(n=>B[n]={tot:0,sp:0,hd:0,out:0,spn:0,hdn:0,outn:0,cnt:0});
   sh.forEach(p=>{const tn=p.team.displayName;const q=xgCalc([p],tn,tn==hn?an:hn);const v=q.h+q.a;const tx=p.text||'';const b=B[tn];b.tot+=v;b.cnt++;
    if(/following a corner|from a corner|from a free kick|following a free kick|set piece|from a penalty/i.test(tx)){b.sp+=v;b.spn++}
    if(/header/i.test(tx)){b.hd+=v;b.hdn++}
    if(/from outside the box|from long range/i.test(tx)){b.out+=v;b.outn++}});
   const pct=(a,t)=>t>0?Math.round(a/t*100):0;
   const bar=(lab,cnt,v,tot,col)=>`<div style="display:flex;align-items:center;gap:6px;font-size:12px;margin:3px 0"><span style="width:118px;white-space:nowrap">${lab} <span class="mut">(${cnt})</span></span><div style="flex:1;background:#1e293b;height:8px;border-radius:4px"><div style="width:${pct(v,tot)}%;background:${col};height:8px;border-radius:4px"></div></div><b style="width:42px;text-align:left;white-space:nowrap">${pct(v,tot)}%</b></div>`;
   const row=n=>{const b=B[n];return `<div class="lesson"><b>${n}</b>${bar('كرات ثابتة',b.spn,b.sp,b.tot,'#f59e0b')}${bar('رأسيات',b.hdn,b.hd,b.tot,'#a78bfa')}${bar('من برا المنطقة',b.outn,b.out,b.tot,'#38bdf8')}<div class="mut" style="font-size:11px">إجمالي ${b.tot.toFixed(2)} xG من ${arPh(b.cnt,'تسديدة','تسديدتين','تسديدات')}</div></div>`};
   const V=[];[hn,an].forEach(n=>{const b=B[n];const s1=pct(b.sp,b.tot),s2=pct(b.out,b.tot),s3=pct(b.hd,b.tot);
    if(b.spn>=2&&s1>=35)V.push(`⚙️ ${n}: ${s1}% من خطورته من كرات ثابتة (${b.spn} تسديدة)`);
    if(b.outn>=3&&s2>=35)V.push(`🚀 ${n}: ${s2}% من برا المنطقة (${b.outn} تسديدة بعيدة)`);
    if(b.hdn>=3&&s3>=30)V.push(`🎯 ${n}: ${s3}% من رأسيات (${b.hdn} تسديدة بالرأس)`)});
   card('🎯 من فين جت الخطورة؟',row(hn)+row(an)+(V.length?`<ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;line-height:1.7">${V.map(x=>`<li>${x}</li>`).join('')}</ul>`:'')+window.NT24)}}catch(e){console.error('src',e)}
 // v55 response after each goal: shots and xG in the next 10 minutes (real events + my xG)
 try{const pm3=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const sh=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const gs=goals.map(g=>({t:pm3(g.clock&&g.clock.displayValue),tm:g.team&&g.team.displayName,sc:(g.shortText||'').replace(/\s*Goal.*$/,'').trim()})).filter(g=>(g.tm==hn||g.tm==an)&&g.t<=85&&!(g.t>40&&g.t<48)).sort((a,b)=>a.t-b.t);
  if(gs.length>=2&&sh.length>=8){
   const calc=(a,b)=>{const w=sh.filter(p=>{const t=pm3(p.clock&&p.clock.displayValue);return t>a&&t<=b});const o={};[hn,an].forEach(n=>o[n]={c:0,x:0});w.forEach(p=>{const tn=p.team.displayName;const q=xgCalc([p],tn,tn==hn?an:hn);o[tn].c++;o[tn].x+=q.h+q.a});return o};
   const R=gs.slice(0,4).map(g=>{const o=calc(g.t,g.t+10);const con=g.tm==hn?an:hn;return{g,o,con,cd:o[con].x-o[g.tm].x}});
   const line=r=>{const g=r.g;const other=g.tm==hn?an:hn;return `<div class="lesson" style="border-inline-start:3px solid ${r.cd>0?'#34d399':'#94a3b8'}"><b>${g.t}'</b> هدف ${g.tm}${g.sc?' — '+g.sc:''}<div style="font-size:13px;line-height:1.7">بعديه 10 دقايق: ${other} ${arPh(r.o[other].c,'تسديدة','تسديدتين','تسديدات')} (${r.o[other].x.toFixed(2)} xG) • ${g.tm} ${arPh(r.o[g.tm].c,'تسديدة','تسديدتين','تسديدات')} (${r.o[g.tm].x.toFixed(2)} xG)</div><div style="font-size:12px;color:${r.cd>0.15?'#34d399':'#94a3b8'}">${(r.o[hn].c+r.o[an].c)===0?'مفيش ولا تسديدة في الـ10 دقايق اللي بعد الهدف':r.cd>0.15?other+' رد بقوة بعد ما دخل عليه':r.cd<-0.15?g.tm+' كمّل ضغطه بعد الهدف':'مفيش أفضلية واضحة لحد بعد الهدف'}</div></div>`};
   const best=R.slice().sort((a,b)=>b.cd-a.cd)[0];
   card('⚡ الرد بعد الهدف',R.map(line).join('')+(best&&best.cd>0.15?`<div style="font-size:13px;margin-top:6px">🏅 أقوى رد في الماتش: <b>${best.con}</b> بعد هدف ${best.g.tm} في ${best.g.t}'</div>`:'')+(gs.length>4?`<div class="mut" style="font-size:11px">بنعرض أول ${R.length} أهداف من ${gs.length}.</div>`:'')+'<div class="mut" style="font-size:11px">التسديدات والدقايق من أحداث ESPN الحقيقية، والـxG تقديري. الأهداف في آخر 5 دقايق أو قرب نهاية الشوط الأول مش بنحسب لها نافذة.</div>')}}catch(e){console.error('resp',e)}
 // v56 best player in each half (real events + my xG)
 try{const pm4=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const ev=plays.filter(p=>p.participants&&p.participants.length&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const P={};const nmOf=x=>x&&x.athlete&&x.athlete.displayName;
  const get=(n,t,h)=>P[h+'|'+t+'|'+n]=P[h+'|'+t+'|'+n]||{n,t,h,sh:0,on:0,g:0,xg:0,kp:0};
  ev.forEach(p=>{const t=p.type.type,m=p.clock.displayValue;const h=/\+/.test(String(m))||pm4(m)<45?'١':'٢';const tn=p.team.displayName;const pa=p.participants||[];const a=nmOf(pa[0]);if(!a)return;
   if(/^(shot-|goal)/.test(t)&&!/own/.test(t)){const o=get(a,tn,h);const q=xgCalc([p],tn,tn==hn?an:hn);o.sh++;o.xg+=q.h+q.a;if(t=='shot-on-target'||/^goal/.test(t))o.on++;if(/^goal/.test(t))o.g++;
    const mm=(p.text||'').match(/Assisted by ([^.]*?)(?: with|\.|$)/);if(mm){const a2=mm[1].replace(/\s+following .*$/,'').trim();const o2=get(a2,tn,h);o2.kp++}}});
  const all=Object.values(P).filter(o=>o.sh+o.kp>0);
  const score=o=>o.g*1.2+o.xg+o.kp*0.35;
  if(all.length>=6){const best=(n,h)=>{const l=all.filter(o=>o.t==n&&o.h==h).sort((a,b)=>score(b)-score(a));return l[0]||null};
   const line=(n,h)=>{const o=best(n,h);if(!o)return `<div style="font-size:13px;line-height:1.7"><b>${n}</b> — الشوط ${h=='١'?'الأول':'التاني'}: مفيش بيانات كفاية</div>`;
    return `<div style="font-size:13px;line-height:1.7"><b>${n}</b> — الشوط ${h=='١'?'الأول':'التاني'}: <b>${o.n}</b> (${arPh(o.sh,'تسديدة','تسديدتين','تسديدات')} • ${o.xg.toFixed(2)} xG${o.g?' • '+o.g+' '+arN(o.g,'هدف','هدفين','أهداف'):''}${o.kp?' • صنع '+o.kp:''})</div>`};
   const tot={};all.forEach(o=>{const k=o.t+'|'+o.n;tot[k]=tot[k]||{n:o.n,t:o.t,v:0};tot[k].v+=score(o)});
   const mvp=Object.values(tot).sort((a,b)=>b.v-a.v)[0];
   card('🏅 أحسن لاعب في كل شوط',line(hn,'١')+line(an,'١')+line(hn,'٢')+line(an,'٢')+`<div style="font-size:13px;margin-top:6px">⭐ أحسن لاعب في الماتش بالأرقام: <b>${mvp.n}</b> (${mvp.t})</div><div class="mut" style="font-size:11px">الترتيب = أهداف + xG تقديري + 0.35 لكل فرصة صنعها. مفيش تمريرات أو تتبع لاعبين في بيانات ESPN المجانية، فالترتيب مبني على التسديدات والصناعة والأهداف بس.</div>`)}}catch(e){console.error('half',e)}
 // v57 first half vs second half per team (real events + my xG)
 try{const hf=m=>{const q=String(m||'0').match(/(\d+)/);const b=q?+q[1]:0;return b<=45?1:2};
  const sh=plays.filter(p=>p.type&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(sh.length>=15){const H={};[hn,an].forEach(n=>H[n]={1:{x:0,s:0,on:0,g:0,c:0,f:0},2:{x:0,s:0,on:0,g:0,c:0,f:0}});
   sh.forEach(p=>{const t=p.type.type,tn=p.team.displayName;const o=H[tn][hf(p.clock&&p.clock.displayValue)];
    if(/^(shot-|goal)/.test(t)&&!/own/.test(t)){const q=xgCalc([p],tn,tn==hn?an:hn);o.x+=q.h+q.a;o.s++;if(t=='shot-on-target'||/^goal/.test(t))o.on++;if(/^goal/.test(t))o.g++}
    else if(/^corner/.test(t))o.c++;else if(t=='foul')o.f++});
   const tot1=H[hn][1].x+H[an][1].x,tot2=H[hn][2].x+H[an][2].x;
   const line=(n,k)=>{const o=H[n][k];return `<div style="font-size:13px;line-height:1.7">الشوط ${k==1?'الأول':'التاني'}: ${o.g} ${arN(o.g,'هدف','هدفين','أهداف')} • ${o.s} ${arN(o.s,'تسديدة','تسديدتين','تسديدات')} (${o.on} على المرمى) • ${o.x.toFixed(2)} xG • ${o.c} ${arN(o.c,'ركنية','ركنيتين','ركنيات')} • ${o.f} ${arN(o.f,'خطأ','خطأين','أخطاء')}</div>`};
   const verdict=n=>{const a=H[n][1].x,b=H[n][2].x,d=b-a;const c=d>0.4&&b>=a*1.4?['#34d399','خلق خطورة أكتر بعد الاستراحة']:d<-0.4&&a>=b*1.4?['#f87171','خطورته نزلت بعد الاستراحة']:['#94a3b8','نفس مستوى الخطورة في الشوطين'];return `<div style="font-size:12px;color:${c[0]}">${c[1]}</div>`};
   const mt=tot2>=tot1*1.4&&tot2-tot1>=0.5?`🔓 الماتش اتفتح في الشوط التاني: ${tot2.toFixed(2)} xG مقابل ${tot1.toFixed(2)}`:tot1>=tot2*1.4&&tot1-tot2>=0.5?`🔒 الشوط الأول كان الأخطر: ${tot1.toFixed(2)} xG مقابل ${tot2.toFixed(2)}`:`⚖️ الشوطين قريبين في الخطورة (${tot1.toFixed(2)} - ${tot2.toFixed(2)} xG)`;
   card('⏱️ الشوط الأول ضد التاني',[hn,an].map(n=>`<div class="lesson"><b>${n}</b>${line(n,1)}${line(n,2)}${verdict(n)}</div>`).join('')+`<div style="font-size:13px;margin-top:6px">${mt}</div><div class="mut" style="font-size:11px">التقسيم على الشوطين من دقايق أحداث ESPN الحقيقية (الوقت بدل الضائع بيتحسب مع شوطه)، والـxG تقديري. مفيش أرقام استحواذ أو تمريرات في البيانات المجانية.</div>`)}}catch(e){console.error('halves',e)}
 // v58 set-piece defence: corners won/conceded and danger conceded from set pieces (real events + my xG)
 try{const sh=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const cor=plays.filter(p=>p.type&&/^corner/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  const isSP=p=>/following a corner|from a corner|from a free kick|following a free kick|set piece|from a penalty/i.test(p.text||'');
  if(sh.length>=8&&cor.length>=6){const D={};[hn,an].forEach(n=>D[n]={won:0,con:0,x:0,n:0,g:0});
   cor.forEach(p=>{const t=p.team.displayName;D[t].won++;D[t==hn?an:hn].con++});
   sh.filter(isSP).forEach(p=>{const atk=p.team.displayName,def=atk==hn?an:hn;const q=xgCalc([p],atk,def);D[def].x+=q.h+q.a;D[def].n++;if(/^goal/.test(p.type.type))D[def].g++});
   const row=n=>{const o=D[n];const bad=(o.g>=1&&o.x>=0.35)||o.x>=0.6;const v=bad?['#f87171','⚠️ الكرات الثابتة كانت مصدر قلق على مرماه']:o.n>=3&&o.x<=0.25&&o.g===0?['#34d399','🧱 دفاع قوي في الكرات الثابتة']:['#94a3b8','➖ في الحدود الطبيعية'];
    return `<div class="lesson" style="border-inline-start:3px solid ${v[0]}"><b>${n}</b><div style="font-size:13px;line-height:1.7">كسب ${o.won} ${arN(o.won,'ركنية','ركنيتين','ركنيات')} • استقبل ${o.con} ${arN(o.con,'ركنية','ركنيتين','ركنيات')}<br>خطورة من كرات ثابتة على مرماه: ${o.x.toFixed(2)} xG من ${o.n} ${arN(o.n,'تسديدة','تسديدتين','تسديدات')}${o.g?' • دخل عليه '+o.g+' '+arN(o.g,'هدف','هدفين','أهداف'):''}</div><div style="font-size:12px;color:${v[0]}">${v[1]}</div></div>`};
   card('🧱 الدفاع في الكرات الثابتة',row(hn)+row(an)+window.NT22)}}catch(e){console.error('spdef',e)}
 // v59 department scorecard 0-10: attack, defence, set pieces, discipline, finishing (my transparent formula)
 try{const xr=xgCalc(plays,hn,an);
  const cnt=(n,re)=>plays.filter(p=>p.type&&re.test(p.type.type)&&p.team&&p.team.displayName==n).length;
  const onT=n=>plays.filter(p=>p.type&&(p.type.type=='shot-on-target'||/^goal/.test(p.type.type))&&!/own/.test(p.type.type)&&p.team&&p.team.displayName==n).length;
  const spX=n=>{let s=0;plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&p.team.displayName==n&&/following a corner|from a corner|from a free kick|following a free kick|set piece|from a penalty/i.test(p.text||'')).forEach(p=>{const q=xgCalc([p],n,n==hn?an:hn);s+=q.h+q.a});return s};
  if(xr.hs+xr.as>=8){const cl=v=>Math.max(0,Math.min(10,v));const col=v=>v>=7?'#34d399':v>=5?'#facc15':'#f87171';
   const d=n=>{const isH=n==hn;const xf=isH?xr.h:xr.a,xa=isH?xr.a:xr.h;const gf=isH?+H.score:+A.score,ga=isH?+A.score:+H.score;const spf=spX(n),spa=spX(isH?an:hn);
    return{n,spf,spa,rows:[['هجوم',cl(xf*2.2+onT(n)*0.25),xf.toFixed(2)+' xG و'+onT(n)+' تسديدة على المرمى'],['دفاع',cl(10-ga*1.6-xa*1.2),'استقبل '+xa.toFixed(2)+' xG و'+(ga?ga+' '+arN(ga,'هدف','هدفين','أهداف'):'مفيش أهداف')],['كرات ثابتة',cl(5+(spf-spa)*2.5),'خطورة ثابتة له '+spf.toFixed(2)+' وعليه '+spa.toFixed(2)],['انضباط',cl(10-cnt(n,/^yellow-card/)-cnt(n,/^red-card/)*4),cnt(n,/^yellow-card/)+' أصفر'+(cnt(n,/^red-card/)?' و'+cnt(n,/^red-card/)+' أحمر':'')],['فعالية',cl(5+(gf-xf)*2),(gf?gf+' '+arN(gf,'هدف','هدفين','أهداف'):'مسجلش')+' من '+xf.toFixed(2)+' xG']]}};
   const block=n=>{const o=d(n);return `<div class="lesson"><b>${o.n}</b>${o.rows.map(r=>`<div style="display:flex;align-items:center;gap:6px;font-size:12px;margin:4px 0 0"><span style="width:70px;white-space:nowrap">${r[0]}</span><div style="flex:1;background:#1e293b;height:8px;border-radius:4px"><div style="width:${r[1]*10}%;background:${col(r[1])};height:8px;border-radius:4px"></div></div><b style="width:26px;text-align:left;white-space:nowrap">${r[1].toFixed(1)}</b></div><div class="mut" style="font-size:11px;margin-bottom:2px">${r[2]}</div>`).join('')}</div>`};
   const avg=o=>o.rows.reduce((s,r)=>s+r[1],0)/o.rows.length;const A1=d(hn),A2=d(an);const av1=avg(A1),av2=avg(A2);
   const best=av1>=av2?[hn,av1,an,av2]:[an,av2,hn,av1];
   card('📊 تقييم الأقسام (من 10)',block(hn)+block(an)+`<div style="font-size:13px;margin-top:6px">🏆 الأعلى في المتوسط: <b>${best[0]}</b> ${best[1].toFixed(1)} مقابل ${best[3].toFixed(1)} لـ${best[2]}</div><div class="mut" style="font-size:11px">كل قسم محسوب بمعادلة ثابتة من أرقام الماتش الحقيقية والـxG التقديري: الهجوم من الـxG والتسديد على المرمى، الدفاع من الـxG والأهداف اللي دخلت، الثابتة من فرق الخطورة بين الفريقين، الانضباط من الكروت، والفعالية من الأهداف ناقص الـxG. الدرجة للمقارنة بين الفريقين في نفس الماتش، مش تقييم مطلق.</div>`)}}catch(e){console.error('dept',e)}
 // v60 start vs finish: first 15 minutes vs last 15 (real events + my xG)
 try{const pm5=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const sh=plays.filter(p=>p.type&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(sh.length>=15){const W={};[hn,an].forEach(n=>W[n]={a:{s:0,on:0,g:0,x:0,c:0},b:{s:0,on:0,g:0,x:0,c:0}});
   sh.forEach(p=>{const t=p.type.type,m=pm5(p.clock&&p.clock.displayValue);const w=m<=15?'a':m>=75?'b':null;if(!w)return;const tn=p.team.displayName;const o=W[tn][w];
    if(/^(shot-|goal)/.test(t)&&!/own/.test(t)){const q=xgCalc([p],tn,tn==hn?an:hn);o.x+=q.h+q.a;o.s++;if(t=='shot-on-target'||/^goal/.test(t))o.on++;if(/^goal/.test(t))o.g++}
    else if(/^corner/.test(t))o.c++});
   const line=(n,w,lab)=>{const o=W[n][w];return `<div style="font-size:13px;line-height:1.7">${lab}: ${o.g} ${arN(o.g,'هدف','هدفين','أهداف')} • ${o.s} ${arN(o.s,'تسديدة','تسديدتين','تسديدات')} (${o.on} على المرمى) • ${o.x.toFixed(2)} xG • ${o.c} ${arN(o.c,'ركنية','ركنيتين','ركنيات')}</div>`};
   const vd=n=>{const a=W[n].a.x+W[n].a.g*0.6,b=W[n].b.x+W[n].b.g*0.6,d=b-a;const c=d>=0.4&&b>=a*1.5?['#34d399','🚀 بيبدأ هادي وبيخلص بقوة']:d<=-0.4&&a>=b*1.5?['#f87171','😴 بيبدأ قوي وبيخف في الآخر']:['#94a3b8','➖ مستواه ثابت من البداية للنهاية'];return `<div style="font-size:12px;color:${c[0]}">${c[1]}</div>`};
   const tA=W[hn].a.x+W[an].a.x,tB=W[hn].b.x+W[an].b.x;
   card('⏳ البداية ضد النهاية',[hn,an].map(n=>`<div class="lesson"><b>${n}</b>${line(n,'a','أول 15 دقيقة')}${line(n,'b','آخر 15 دقيقة')}${vd(n)}</div>`).join('')+`<div style="font-size:13px;margin-top:6px">${tB>=tA*1.4&&tB-tA>=0.5?'📈 الماتش سخن في آخره: '+tB.toFixed(2)+' xG في آخر ربع ساعة مقابل '+tA.toFixed(2)+' في أوله':tA>=tB*1.4&&tA-tB>=0.5?'📉 أقوى فترات الماتش كانت في أوله: '+tA.toFixed(2)+' xG مقابل '+tB.toFixed(2)+' في الآخر':'⚖️ أول الماتش وآخره قريبين ('+tA.toFixed(2)+' - '+tB.toFixed(2)+' xG)'}</div><div class="mut" style="font-size:11px">فترتين بس (أول 15 دقيقة وآخر 15 دقيقة + الوقت بدل الضائع). الـxG تقديري، والأرقام من أحداث ESPN الحقيقية.</div>`)}}catch(e){console.error('startfin',e)}
 // v61 goal-mouth columns: where shots beat the keeper (left / centre / right) from ESPN shot text
 try{const Z={};[hn,an].forEach(n=>Z[n]={left:{s:0,g:0},centre:{s:0,g:0},right:{s:0,g:0}});
  const zm=t=>/left/.test(t)?'left':/right/.test(t)?'right':(/centre|center/.test(t)?'centre':null);
  const on=plays.filter(p=>p.type&&(p.type.type=='shot-on-target'||/^goal/.test(p.type.type))&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  let mt=0;
  on.forEach(p=>{const atk=p.team.displayName,def=atk==hn?an:hn;const tx=(p.text||'').replace(/ following .*$/,'');const isG=/^goal/.test(p.type.type);let z=null;
   if(isG){const m=tx.match(/to the ([a-z ]+?)(?:\.|$)/);if(m)z=zm(m[1])}else{const m=tx.match(/saved in the ([a-z ]+?)(?: by|\.|$)/);if(m)z=zm(m[1])}
   if(!z)return;mt++;const o=Z[def][z];if(isG)o.g++;else o.s++});
  if(mt>=6){const nm={left:'شمال',centre:'النص',right:'يمين'};
   const cell=(k,o)=>{const t=o.s+o.g;const pr=t?o.g/t:0;const bg=pr>=0.5?'#7f1d1d':pr>0?'#3f2a12':'#14351f';return `<div style="flex:1;text-align:center;background:${bg};border-radius:8px;padding:6px 2px;margin:0 2px"><div style="font-size:11px;color:#cbd5e1">${nm[k]}</div><div style="font-size:17px;font-weight:700">${o.g}</div><div class="mut" style="font-size:10px">من ${t} ${arN(t,'تسديدة','تسديدتين','تسديدات')}</div></div>`};
   const blk=n=>{const o=Z[n];const g=o.left.g+o.centre.g+o.right.g,s=o.left.s+o.centre.s+o.right.s;return `<div class="lesson"><b>مرمى ${n}</b><div style="display:flex;margin:6px 0">${['left','centre','right'].map(k=>cell(k,o[k])).join('')}</div><div style="font-size:12px" class="mut">استقبل ${g} ${arN(g,'هدف','هدفين','أهداف')} من ${g+s} ${arN(g+s,'تسديدة على المرمى','تسديدتين على المرمى','تسديدات على المرمى')}</div></div>`};
   const sg=Z[hn].left.g+Z[hn].right.g+Z[an].left.g+Z[an].right.g,cg=Z[hn].centre.g+Z[an].centre.g;
   const ss=Z[hn].left.s+Z[hn].right.s+Z[an].left.s+Z[an].right.s,cs=Z[hn].centre.s+Z[an].centre.s;
   const v=sg>cg&&cs>=ss?`🎯 الأهداف بتيجي على الجوانب (${sg} هدف شمال/يمين مقابل ${cg} في النص)، والتصديات أكتر في النص (${cs} تصدي)`:sg>cg?`🎯 الأهداف أكتر على الجوانب (${sg} مقابل ${cg} في النص)`:'➖ التوزيع متقارب بين النص والجوانب';
   card('🥅 فين بيتصدى وفين بتدخل؟',blk(hn)+blk(an)+`<div style="font-size:13px;margin-top:6px">${v}</div><div class="mut" style="font-size:11px">التقسيم لشمال/نص/يمين من وصف ESPN الحقيقي لكل تسديدة على المرمى (فين اتصدت وفين دخلت). مش بنقسم فوق وتحت لأن الوصف مش بيحددها في كل التسديدات. الأرقام هي التسديدات اللي وصفها فيه المكان بس.</div>`)}}catch(e){console.error('mouth',e)}
 // v62 match strip: goals, shots (sized by my xG) and cards on one timeline
 try{const pm6=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const sh=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an));
  if(sh.length>=10){const W=720,Hh=132,X=m=>24+Math.min(90,m)/90*672,y=n=>n==hn?44:86;
   const colT=n=>n==hn?'#38bdf8':'#34d399';
   let el='';
   for(let m=0;m<=90;m+=15){el+=`<line x1="${X(m)}" y1="24" x2="${X(m)}" y2="108" stroke="#1e293b" stroke-width="1"/><text x="${X(m)}" y="124" fill="#64748b" font-size="10" text-anchor="middle">${m}'</text>`}
   el+=`<line x1="${X(45)}" y1="20" x2="${X(45)}" y2="108" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/><text x="${X(45)+4}" y="16" fill="#94a3b8" font-size="9">استراحة</text>`;
   sh.forEach(p=>{const t=p.type.type,tn=p.team.displayName,m=pm6(p.clock&&p.clock.displayValue),cx=X(m),cy=y(tn),c=colT(tn);
    const q=xgCalc([p],tn,tn==hn?an:hn);const v=q.h+q.a;const isG=/^goal/.test(t);
    el+=`<circle cx="${cx}" cy="${cy}" r="${isG?6:Math.min(7,1.6+v*11)}" fill="${isG?'#fff':c}" stroke="${isG?c:'none'}" stroke-width="2" opacity="${isG?1:.55}"><title>${m}' ${tn}${isG?' هدف':''} ${v.toFixed(2)} xG</title></circle>`;
    if(isG)el+=`<text x="${cx}" y="${cy-9}" fill="#e2e8f0" font-size="9" text-anchor="middle">${p.clock.displayValue}</text>`});
   plays.filter(p=>p.type&&/^(yellow-card|red-card)/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an)).forEach(p=>{const red=/^red-card/.test(p.type.type);const cy=y(p.team.displayName)+13;el+=`<rect x="${X(pm6(p.clock&&p.clock.displayValue))-2.5}" y="${cy}" width="5" height="7" rx="1" fill="${red?'#ef4444':'#facc15'}"/>`});
   el+=`<text x="24" y="${y(hn)-14}" fill="${colT(hn)}" font-size="11">${hn}</text><text x="24" y="${y(an)-14}" fill="${colT(an)}" font-size="11">${an}</text>`;
   card('🎞️ شريط الماتش',`<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;direction:ltr">${el}</svg><div class="mut" style="font-size:11px">دايرة كبيرة بيضا = هدف، الدواير الملوّنة = تسديدات وحجمها على قد الـxG التقديري، المربعات الصغيرة = كروت (أصفر/أحمر). كل حاجة من أحداث ESPN الحقيقية، والـxG تقديري.</div>`)}}catch(e){console.error('strip',e)}
 // v63 deadliest duos: assistant -> shooter pairs (real ESPN shot text + my xG)
 try{const sp=plays.filter(p=>p.type&&/^(shot-|goal)/.test(p.type.type)&&!/own/.test(p.type.type)&&p.team&&(p.team.displayName==hn||p.team.displayName==an)&&p.participants&&p.participants.length&&/Assisted by/.test(p.text||''));
  if(sp.length>=6){const P={};
   sp.forEach(p=>{const m=(p.text||'').match(/Assisted by ([^.]*?)(?: with (?:a|an) ([^.]*))?\./);if(!m)return;
    const as=m[1].replace(/\s+following .*$/,'').trim();const sh=(p.participants[0].athlete||{}).displayName||'';if(!as||!sh||as==sh)return;
    const tn=p.team.displayName;const q=xgCalc([p],tn,tn==hn?an:hn);const v=q.h+q.a;const k=tn+'|'+as+'|'+sh;
    const o=P[k]=P[k]||{tn,as,sh,n:0,x:0,g:0,ty:{}};o.n++;o.x+=v;if(/^goal/.test(p.type.type))o.g++;const how=/through ball/.test(m[2]||'')?'بينية':/cross/.test(m[2]||'')?'عرضية':/corner/.test(m[2]||'')?'ركنية':'تمريرة';o.ty[how]=(o.ty[how]||0)+1});
   const L=Object.values(P).sort((a,b)=>b.x-a.x||b.n-a.n);
   if(L.length>=2){const row=n=>{const t=L.filter(o=>o.tn==n).slice(0,3);return `<div class="lesson"><b>${n}</b>${t.length?t.map(o=>`<div style="font-size:13px;line-height:1.7">${o.as} مرّر لـ${o.sh}: ${o.n} ${arN(o.n,'تسديدة','تسديدتين','تسديدات')} • ${o.x.toFixed(2)} xG${o.g?' • '+o.g+' '+arN(o.g,'هدف','هدفين','أهداف'):''} <span class="mut" style="font-size:11px">(${Object.entries(o.ty).sort((a,b)=>b[1]-a[1]).map(([k,c])=>k+' '+c).join('، ')})</span></div>`).join(''):'<div class="mut" style="font-size:12px">مفيش ثنائيات مسجلة</div>'}</div>`};
    const top=L[0];
    card('🤝 أخطر الثنائيات',row(hn)+row(an)+`<div style="font-size:13px;margin-top:6px">⭐ أقوى ثنائية في الماتش: <b>${top.as} مرّر لـ${top.sh}</b> (${top.tn}) بـ${top.x.toFixed(2)} xG من ${top.n} ${arN(top.n,'تسديدة','تسديدتين','تسديدات')}</div><div class="mut" style="font-size:11px">الثنائية = مين مرّر ومين سدّد، من وصف ESPN الحقيقي لكل تسديدة فيها "Assisted by". الـxG تقديري. التسديدات اللي وصفها مفيهوش اسم الممرر مش داخلة.</div>`)}}}catch(e){console.error('duos',e)}
 // v64 compare two players side by side (reuses the player table built by the spotlight card)
 try{const L=window._spot;
  if(L&&L.length>=4){const opts=L.map((o,i)=>`<option value="${i}">${o.n} (${o.t})</option>`).join('');
   window._cmpShow=function(){const ea=document.getElementById('cmp-a'),eb=document.getElementById('cmp-b'),e=document.getElementById('cmp-out');if(!ea||!eb||!e)return;
    const a=L[+ea.value],b=L[+eb.value];if(!a||!b)return;
    const rows=[['تسديدات',a.sh,b.sh,1],['على المرمى',a.on,b.on,1],['أهداف',a.g,b.g,1],['xG تقديري',a.xg,b.xg,1,1],['فرص صنعها',a.kp,b.kp,1],['xG صنعها',a.xa,b.xa,1,1],['أسيست',a.as,b.as,1],['أخطاء',a.fc,b.fc,-1],['كروت',a.y+a.r*2,b.y+b.r*2,-1]];
    const fmt=(v,f)=>f?v.toFixed(2):v;
    const line=r=>{const[lab,ra,rb,dir,f]=r;const d=dir*(ra-rb);const ca=d>0?'#34d399':d<0?'#94a3b8':'#e2e8f0',cb=d<0?'#34d399':d>0?'#94a3b8':'#e2e8f0';
     return `<div style="display:flex;align-items:center;font-size:12px;padding:3px 0;border-bottom:1px solid #1e293b"><span style="width:34%;text-align:right;color:${ca};font-weight:${d>0?700:400}">${fmt(ra,f)}</span><span class="mut" style="width:32%;text-align:center;font-size:11px">${lab}</span><span style="width:34%;text-align:left;color:${cb};font-weight:${d<0?700:400}">${fmt(rb,f)}</span></div>`};
    const imp=o=>o.xg+o.xa;const w=imp(a)>=imp(b)?a:b;const w2=imp(a)>=imp(b)?b:a;
    e.innerHTML=`<div style="display:flex;font-size:12px;font-weight:700;padding:4px 0"><span style="width:34%;text-align:right">${a.n}</span><span style="width:32%;text-align:center" class="mut">${a.t==b.t?'نفس الفريق':'مقارنة'}</span><span style="width:34%;text-align:left">${b.n}</span></div>`+rows.map(line).join('')+`<div style="font-size:12px;margin-top:6px">⭐ الأكتر تأثيرًا: <b>${w.n}</b> (${imp(w).toFixed(2)} مقابل ${imp(w2).toFixed(2)} من xG + xG صناعة)</div>`};
   setTimeout(()=>{try{window._cmpShow()}catch(e){}},0);
   card('⚖️ قابل لاعبين',`<div style="display:flex;gap:6px;flex-wrap:wrap"><select id="cmp-a" onchange="_cmpShow()" style="flex:1;min-width:0;padding:8px;border-radius:8px;background:#0b1220;color:#e2e8f0;border:1px solid #334155;font-size:13px">${opts}</select><select id="cmp-b" onchange="_cmpShow()" style="flex:1;min-width:0;padding:8px;border-radius:8px;background:#0b1220;color:#e2e8f0;border:1px solid #334155;font-size:13px">${L.map((o,i)=>`<option value="${i}"${i===1?' selected':''}>${o.n} (${o.t})</option>`).join('')}</select></div><div id="cmp-out" style="margin-top:8px"></div><div class="mut" style="font-size:11px">اختار لاعب من كل قايمة والباقي بيتحسب لوحده. الأرقام من أحداث ESPN الحقيقية (تسديدات، فرص صنعها، أخطاء، كروت) والـxG تقديري. اللاعبين اللي مالهمش أي حدث مسجل مش موجودين في القايمة.</div>`)}}
 catch(e){console.error('cmp',e)}
 // v65 lineups and formation from the real ESPN rosters
 try{const R=(s.rosters||[]).filter(r=>r.team&&(r.team.displayName==hn||r.team.displayName==an));
  if(R.length===2){const nmOf=x=>x&&x.athlete&&x.athlete.displayName;
   const subs=plays.filter(p=>p.type&&p.type.type=='substitution'&&p.participants&&p.participants.length>=2);
   const shN=n=>{for(const r of R){const q=(r.roster||[]).find(x=>x.athlete.displayName==n);if(q)return q.athlete.shortName||n}return n||'؟'};
   const blk=r=>{const t=r.team.displayName;const ros=r.roster||[];const st=ros.filter(p=>p.starter);
    const list=st.map(p=>`${p.jersey?'#'+p.jersey+' ':''}${p.athlete.shortName||p.athlete.displayName}`).join(' • ');
    const su=subs.filter(p=>ros.some(x=>x.athlete.displayName==nmOf(p.participants[0])));
    return `<div class="lesson"><b>${t}</b>${r.formation?`<span class="mut" style="font-size:12px"> خطة ${r.formation}</span>`:''}<div style="font-size:12px;line-height:1.9">${list||'مفيش تشكيلة متاحة'}</div>${su.length?`<div style="font-size:12px;margin-top:4px">🔄 ${su.map(p=>`${p.clock.displayValue} ${shN(nmOf(p.participants[0]))} دخل بدل ${shN(nmOf(p.participants[1]))}`).join(' • ')}</div>`:''}</div>`};
   card('📋 التشكيلة والخطة',R.map(blk).join('')+window.NT37)}}catch(e){console.error('lineup',e)}
 // v66 substitution impact: what changed in the 15 minutes after each change (real sub events + real shot data)
 try{const SBS=plays.filter(p=>p.type&&p.type.type=='substitution'&&p.participants&&p.participants.length>=2).map(p=>({m:mn(p.clock),tm:p.team?.displayName||'',on:p.participants[0].athlete?.displayName||'',off:p.participants[1].athlete?.displayName||''})).filter(x=>x.tm==hn||x.tm==an).sort((a,b)=>a.m-b.m);
  if(SBS.length>=2){
   const X6=xgCalc(plays,hn,an),pm=s=>{const q=String(s||'').match(/(\d+)/);return q?+q[1]:0};
   const SH=X6.sh.map(o=>({t:pm(o.min),v:o.v,tm:o.tm}));
   const gt=g=>g.team?.displayName||'';
   const wins=x=>{const a=x.m,b=Math.min(x.m+15,96);const f=SH.filter(o=>o.tm==x.tm&&o.t>a&&o.t<=b),ag=SH.filter(o=>o.tm!=x.tm&&o.t>a&&o.t<=b);
    const gf=goals.filter(g=>gt(g)==x.tm&&mn(g.clock)>a&&mn(g.clock)<=b).length,ga=goals.filter(g=>gt(g)!=x.tm&&mn(g.clock)>a&&mn(g.clock)<=b).length;
    const sc=goals.filter(g=>mn(g.clock)>a&&mn(g.clock)<=b&&(g.participants||[]).some(pp=>pp.athlete?.displayName==x.on)).length;
    return{a,b,xf:f.reduce((s,o)=>s+o.v,0),xa:ag.reduce((s,o)=>s+o.v,0),sf:f.length,gf,ga,sc}};
   const grp={};SBS.forEach(x=>{const kk=x.tm+'|'+x.m;grp[kk]=grp[kk]||{m:x.m,tm:x.tm,ins:[],outs:[]};grp[kk].ins.push(x.on);grp[kk].outs.push(x.off)});
   const rows=Object.values(grp).map(x=>{x.on=x.ins.join('، ');const w=wins(x),d=w.xf-w.xa;
    const v=w.gf>w.ga?['🟢','غيّر الماتش لصالحه']:w.gf<w.ga?['🔴','دخل هدف في مرماه بعد التبديل']:d>=0.35?['🟢','ضغط أعلى بعد التبديل']:d<=-0.35?['🟠','الفريق تراجع بعد التبديل']:['⚪','مفيش فرق واضح'];
    return{...x,w,d,ic:v[0],vd:v[1]}});
   const blk6=t=>{const rr=rows.filter(r=>r.tm==t);if(!rr.length)return '';
    const xf=rr.reduce((s,r)=>s+r.w.xf,0),xa=rr.reduce((s,r)=>s+r.w.xa,0);
    return `<div class="lesson"><b>${t}</b><span class="mut" style="font-size:12px"> ${rr.length} ${arN(rr.length,'تبديل','تبديلين','تبديلات')} • في الربع ساعة بعدهم: xG ${xf.toFixed(2)} ليه و${xa.toFixed(2)} عليه</span>${rr.map(r=>`<div style="font-size:12px;margin:5px 0;line-height:1.7">${r.ic} <bdi>${r.m}'</bdi> <b>${r.on}</b> ← ${r.outs.join('، ')} — ${r.vd}<div class="mut">من ${r.w.a}' لـ ${r.w.b}': ${r.w.sf} تسديدة (xG ${r.w.xf.toFixed(2)}) • ${r.w.gf} هدف ليه و${r.w.ga} عليه${r.w.sc?' • '+r.on+' سجّل في الفترة دي':''}</div></div>`).join('')}</div>`};
   const best=rows.slice().sort((a,b)=>(b.d+b.w.gf*1.5)-(a.d+a.w.gf*1.5))[0];
   card('🔁 أثر التبديلات',blk6(hn)+blk6(an)+(best&&best.d>0.2?`<div style="font-size:13px;color:#7dd3fc">أكتر تبديل غيّر الإيقاع: ${best.on} (${best.tm}) في الدقيقة ${best.m} — فريقه ضغط أكتر بـ ${best.d.toFixed(2)} xG في الربع ساعة اللي بعده.</div>`:'')+window.NT34);
  }}catch(e){console.error('subs',e)}
 // v67 control by block: which team owned each 15-minute window by shot quality (real shots + estimated xG)
 try{const X7=xgCalc(plays,hn,an);
  const isS=isShotP;
  const fs=plays.filter(isS);
  if(X7.sh.length===fs.length&&fs.length>=8){
   const pm7=s=>{const q=String(s||'').match(/(\d+)/);return q?+q[1]:0};
   const SH7=fs.map((p,i)=>({m:pm7(p.clock&&p.clock.displayValue),v:X7.sh[i].v,tm:X7.sh[i].tm,g:X7.sh[i].isg,ty:(p.type&&p.type.type)||'',n:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'؟'}));
   const BL=[[0,15,'0-15'],[15,30,'15-30'],[30,45,'30-45'],[45,60,'45-60'],[60,75,'60-75'],[75,200,'75-90+']];
   const oc=o=>o.g?'⚽ جول':/on-target/.test(o.ty)||/saved/.test(o.ty)?'🧤 اتصدت':/blocked/.test(o.ty)?'🧱 اتصد':'🎯 برّا المرمى';
   const rows7=BL.map(([a,b,lb])=>{const inw=SH7.filter(o=>o.m>a&&o.m<=b);
    const h=inw.filter(o=>o.tm==hn),aw=inw.filter(o=>o.tm!=hn);
    const xh=h.reduce((s,o)=>s+o.v,0),xa=aw.reduce((s,o)=>s+o.v,0);
    const top=inw.slice().sort((x,y)=>y.v-x.v)[0];
    return {lb,a,b,xh,xa,nh:h.length,na:aw.length,top,d:Math.abs(xh-xa),lead:xh>xa?hn:xa>xh?an:''}});
   const anyx=rows7.some(r=>r.xh+r.xa>0);
   if(anyx){const mx7=Math.max(.01,...rows7.map(r=>r.xh+r.xa));
    const body7=rows7.filter(r=>r.nh+r.na>0).map(r=>{const t=(r.xh+r.xa)||1;
     return `<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;font-size:12px"><span>${r.xh.toFixed(2)}</span><span class="mut">${r.lb}${r.lead?' • '+r.lead:''}</span><span>${r.xa.toFixed(2)}</span></div><div class="bar"><i style="width:${r.xh/mx7*100}%"></i><b style="width:${r.xa/mx7*100}%"></b></div><div class="mut" style="font-size:11px">${r.nh+r.na} تسديدة (${r.nh} لـ${hn} / ${r.na} لـ${an})${r.top?` • أخطرها: ${r.top.n} د ${r.top.m}' — xG ${r.top.v.toFixed(2)}، ${oc(r.top)}`:''}</div></div>`}).join('');
    const best7=rows7.slice().sort((x,y)=>y.d-x.d)[0];
    const cnt7=t=>SH7.filter(o=>o.tm==t).length;
    card('⏱️ مين سيطر في كل ربع ساعة',body7+
     (best7&&best7.d>=0.3?`<div style="font-size:13px;color:#7dd3fc">أوضح ربع ساعة: ${best7.lb} — ${best7.lead} كان أخطر بفارق ${best7.d.toFixed(2)} xG.</div>`:'')+
     `<div class="mut" style="font-size:11px">كل رقم هنا من تسديدات ESPN الحقيقية وأوقاتها؛ العمود الشمال لـ${hn} واليمين لـ${an}. الـxG تقدير بنموذجي (مسافة وزاوية التسديدة)، والتقسيم 15 دقيقة.</div>`)}
  }}catch(e){console.error('blocks',e)}
 // v68 chance profile: central vs wide, inside vs outside the box, from real shot coordinates + estimated xG
 try{const X8=xgCalc(plays,hn,an);
  const isS8=isShotP;
  const fs8=plays.filter(isS8);
  if(X8.sh.length===fs8.length&&fs8.length>=8){
   const S8=fs8.map((p,i)=>({x:p.fieldPositionX,y:p.fieldPositionY,v:X8.sh[i].v,tm:X8.sh[i].tm,g:X8.sh[i].isg,
    n:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'؟'}));
   const Q=(o,k)=>{const ins=o.x!=null&&o.x>=84;const cen=o.y!=null&&Math.abs(o.y-50)<=13;
    return k==='ci'?ins&&cen:k==='cw'?ins&&!cen:k==='oi'?!ins&&cen:!ins&&!cen};
   const QN={ci:'داخل المنطقة • عمق',cw:'داخل المنطقة • طرف',oi:'برّا المنطقة • عمق',ow:'برّا المنطقة • طرف'};
   const blk8=t=>{const mine=S8.filter(o=>o.tm==t);if(!mine.length)return '';
    const tot=mine.reduce((s,o)=>s+o.v,0)||0.0001;
    const cells=['ci','cw','oi','ow'].map(k=>{const a=mine.filter(o=>Q(o,k));const xg=a.reduce((s,o)=>s+o.v,0);
     const top=a.slice().sort((p,q)=>q.v-p.v)[0];
     return {k,xg,n:a.length,g:a.filter(o=>o.g).length,pct:xg/tot*100,top}});
    const best=cells.slice().sort((a,b)=>b.xg-a.xg)[0];
    return `<div class="lesson"><b>${t}</b><span class="mut" style="font-size:12px"> ${mine.length} تسديدة • xG ${tot.toFixed(2)}</span>
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0">${cells.map(c=>`<div style="background:#0b1220;border:1px solid #1e293b;border-radius:8px;padding:6px"><div style="font-size:11px;color:#94a3b8">${QN[c.k]}</div><div style="font-size:13px;font-weight:700">${c.xg.toFixed(2)} xG <span class="mut" style="font-size:11px">${Math.round(c.pct)}%</span></div><div class="mut" style="font-size:11px">${c.n} تسديدة${c.g?' • '+c.g+' هدف':''}</div><div style="background:#1e293b;border-radius:3px;height:4px;margin-top:3px"><div style="width:${Math.min(100,c.pct)}%;background:#38bdf8;height:4px;border-radius:3px"></div></div>${c.top?`<div class="mut" style="font-size:11px;margin-top:2px">أخطرها: ${c.top.n} (${c.top.v.toFixed(2)})</div>`:''}</div>`).join('')}</div>
     ${best?`<div style="font-size:12px;color:#7dd3fc">أكبر مصدر خطورة: ${QN[best.k]} — ${Math.round(best.pct)}% من الـxG.</div>`:''}</div>`};
    const mk8=t=>{const mine=S8.filter(o=>o.tm==t);const tot=mine.reduce((s,o)=>s+o.v,0)||0.0001;
     const out=mine.filter(o=>!(o.x!=null&&o.x>=84)).reduce((s,o)=>s+o.v,0);
     const wide=mine.filter(o=>!(o.y!=null&&Math.abs(o.y-50)<=13)).reduce((s,o)=>s+o.v,0);
     return {out:out/tot*100,wide:wide/tot*100}};
    const A8=mk8(hn),B8=mk8(an);const V8=[];
    if(A8.out>=55)V8.push(`${hn}: ${Math.round(A8.out)}% من خطورته من برّا المنطقة`);
    if(B8.out>=55)V8.push(`${an}: ${Math.round(B8.out)}% من خطورته من برّا المنطقة`);
    if(A8.wide>=55)V8.push(`${hn}: ${Math.round(A8.wide)}% من الأطراف`);
    if(B8.wide>=55)V8.push(`${an}: ${Math.round(B8.wide)}% من الأطراف`);
    card('🧭 بروفايل الفرص: عمق ولا أطراف',blk8(hn)+blk8(an)+(V8.length?`<ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;line-height:1.7">${V8.map(x=>`<li>${x}</li>`).join('')}</ul>`:'')+window.NT11);
  }}catch(e){console.error('profile',e)}
 // v69 performance by scoreline state: shots and xG while level, leading and trailing (real goals + shots)
 try{const X9=xgCalc(plays,hn,an);
  const isS9=isShotP;
  const fs9=plays.filter(isS9);
  if(X9.sh.length===fs9.length&&fs9.length>=8){
   const pm9=s=>{const q=String(s||'').match(/(\d+)/);return q?+q[1]:0};
   const gl9=goals.map(g=>({m:pm9(g.clock&&g.clock.displayValue),sd:side(g.team&&g.team.id)})).filter(g=>g.sd).sort((a,b)=>a.m-b.m);
   const segs=[];let a9=0,s9=0;
   gl9.forEach(g=>{segs.push({a:a9,b:g.m,s:s9});s9+=g.sd=='h'?1:-1;a9=g.m});
   segs.push({a:a9,b:96,s:s9});
   const stAt=(t,m)=>{let sv=0;for(const sg of segs){if(m>=sg.a&&m<sg.b){sv=sg.s;break}}const rel=t=='h'?sv:-sv;return rel>0?'lead':rel<0?'trail':'level'};
   const mins=t=>{const o={lead:0,level:0,trail:0};segs.forEach(sg=>{const d=Math.max(0,sg.b-sg.a);const rel=t=='h'?sg.s:-sg.s;if(rel>0)o.lead+=d;else if(rel<0)o.trail+=d;else o.level+=d});return o};
   const SH9=fs9.map((p,i)=>({m:pm9(p.clock&&p.clock.displayValue),v:X9.sh[i].v,tm:X9.sh[i].tm,g:X9.sh[i].isg}));
   const agg=t=>{const o={lead:{n:0,xg:0,g:0},level:{n:0,xg:0,g:0},trail:{n:0,xg:0,g:0}};
    SH9.filter(s=>s.tm==t).forEach(s=>{const k=stAt(t==hn?'h':'a',s.m);o[k].n++;o[k].xg+=s.v;if(s.g)o[k].g++});return o};
   const MN={lead:'متقدم',level:'متعادل',trail:'متأخر'};
   const blk9=t=>{const ag=agg(t),mi=mins(t==hn?'h':'a');const tot=ag.lead.xg+ag.level.xg+ag.trail.xg||0.0001;
    const order=['lead','level','trail'].filter(k=>mi[k]>0||ag[k].n>0);
    if(!order.length)return '';
    const rate=k=>mi[k]>=5?ag[k].xg/mi[k]*15:null;
    const rows=order.map(k=>{const r=rate(k);
     return `<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0;border-top:1px solid #1e293b"><span style="min-width:52px"><b>${MN[k]}</b></span><span class="mut">${mi[k]} دقيقة</span><span>${ag[k].n} تسديدة</span><span>xG ${ag[k].xg.toFixed(2)}</span><span>${r!=null?r.toFixed(2)+' /15د':'—'}</span><span>${ag[k].g?'⚽ '+ag[k].g:'—'}</span></div>`}).join('');
    const bestk=order.slice().sort((x,y)=>((rate(y)??-1)-(rate(x)??-1)))[0];const bR=bestk?rate(bestk):null;
    const topK=order.slice().sort((x,y)=>ag[y].xg-ag[x].xg)[0];const topPct=topK?Math.round(ag[topK].xg/tot*100):0;
    return `<div class="lesson"><b>${t}</b><span class="mut" style="font-size:12px">${topPct>0?' '+topPct+'% من خطورته وهو '+MN[topK]:''}</span>${rows}${bR!=null?`<div style="font-size:12px;color:#7dd3fc">أخطر فترة: وهو ${MN[bestk]} — ${bR.toFixed(2)} xG كل 15 دقيقة.</div>`:''}</div>`};
   const A9=blk9(hn),B9=blk9(an);
   if(A9||B9)card('📊 الأداء حسب حالة النتيجة',(A9||'')+(B9||'')+window.NT7);
  }}catch(e){console.error('state',e)}
 // v70 five numbers that explain the match: computed extremes from real shots and goals
 try{const X10=xgCalc(plays,hn,an);
  const isS10=isShotP;
  const fs10=plays.filter(isS10);
  if(X10.sh.length===fs10.length&&fs10.length>=6){
   const pm10=s=>{const q=String(s||'').match(/(\d+)/);return q?+q[1]:0};
   const S10=fs10.map((p,i)=>({m:pm10(p.clock&&p.clock.displayValue),v:X10.sh[i].v,tm:X10.sh[i].tm,g:X10.sh[i].isg,
    n:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'؟',
    ty:(p.type&&p.type.type)||''})).sort((a,b)=>a.m-b.m);
   const L10=[];
   const gf=goals.map(g=>({m:pm10(g.clock&&g.clock.displayValue),tm:g.team&&g.team.displayName,sc:(g.participants&&g.participants[0]&&g.participants[0].athlete&&g.participants[0].athlete.displayName)||''})).filter(g=>g.tm==hn||g.tm==an);
   if(gf.length){const f=gf.slice().sort((a,b)=>a.m-b.m)[0];
    L10.push({ic:'⚡',t:`أول هدف في الدقيقة ${f.m}'`,d:`${f.sc||'؟'} (${f.tm}) — ${f.m<=15?'هدف بدري بيفتح الماتش بدري ويغيّر خطة الخصم.':'أول هدف في الماتش، وهو اللي كسر التعادل وفتح اللعب.'}`})}
   const mx10=S10.slice().sort((a,b)=>b.v-a.v)[0];
   if(mx10)L10.push({ic:'🎯',t:`أكبر فرصة: ${mx10.v.toFixed(2)} xG`,d:`${mx10.n} (${mx10.tm}) في الدقيقة ${mx10.m}' — ${mx10.g?'دخلت':/on-target/.test(mx10.ty)?'اتصدت':'ضاعت'}.`});
   const byP={};S10.forEach(o=>{const k=o.n+'|'+o.tm;byP[k]=byP[k]||{n:o.n,tm:o.tm,c:0,xg:0,g:0};byP[k].c++;byP[k].xg+=o.v;if(o.g)byP[k].g++});
   const mp=Object.values(byP).sort((a,b)=>b.c-a.c||b.xg-a.xg)[0];
   if(mp&&mp.c>=2)L10.push({ic:'🔫',t:`أكتر لاعب سدّد: ${mp.n}`,d:`${mp.c} تسديدة (xG ${mp.xg.toFixed(2)}${mp.g?'، '+arPh(mp.g,'هدف','هدفين','أهداف'):''}) لـ${mp.tm}.`});
   let run={c:0,tm:''},bestRun={c:0,tm:'',a:0,b:0};
   S10.forEach(o=>{if(o.tm==run.tm){run.c++}else{run={c:1,tm:o.tm,a:o.m};run.a=o.m}run.b=o.m;if(run.c>bestRun.c)bestRun={...run}});
   if(bestRun.c>=3)L10.push({ic:'🔥',t:`أطول سلسلة تسديدات: ${bestRun.c} لـ${bestRun.tm}`,d:`${bestRun.c} تسديدة ورا بعض من الدقيقة ${bestRun.a}' لـ ${bestRun.b}'، من غير تسديدة واحدة للخصم في النص.`});
   const gaps=[];let prev=0;S10.forEach(o=>{gaps.push(o.m-prev);prev=o.m});gaps.push(90-prev);
   const gi=gaps.indexOf(Math.max(...gaps));const gapEnd=gi<S10.length?S10[gi].m:90;const gapStart=gi===0?0:S10[gi-1].m;
   if(Math.max(...gaps)>=15)L10.push({ic:'😴',t:`أطول فترة من غير تسديد: ${Math.max(...gaps)} دقيقة`,d:`من الدقيقة ${gapStart}' لـ ${gapEnd}' — مفيش تسديدة من أي فريق في الفترة دي.`});
   if(L10.length>=3)card('🔎 أرقام تشرح الماتش',L10.slice(0,5).map(o=>`<div class="lesson"><b>${o.ic} ${o.t}</b><div class="mut" style="font-size:12px;line-height:1.7">${o.d}</div></div>`).join('')+'<div class="mut" style="font-size:11px">كل رقم محسوب من تسديدات وأهداف ESPN الحقيقية ودقايقها؛ القيمة xG تقديرية بنموذجي (مسافة وزاوية).</div>');
  }}catch(e){console.error('nums',e)}
 // v72 substitute impact at the player level: what each sub did himself after coming on (real events)
 try{const X12=xgCalc(plays,hn,an);
  const isS12=isShotP;
  const fs12=plays.filter(isS12);
  const subs=plays.filter(p=>p.type&&p.type.type=='substitution'&&p.participants&&p.participants.length>=2&&p.team&&(p.team.displayName==hn||p.team.displayName==an))
   .map(p=>({m:mn(p.clock),tm:p.team.displayName,on:(p.participants[0].athlete&&p.participants[0].athlete.displayName)||'',off:(p.participants[1].athlete&&p.participants[1].athlete.displayName)||''}));
  if(X12.sh.length===fs12.length&&subs.length>=2){
   const SH12=fs12.map((p,i)=>({m:mn(p.clock),v:X12.sh[i].v,g:X12.sh[i].isg,n:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||''}));
   const AS12=goals.map(g=>({m:mn(g.clock),n:(g.participants&&g.participants[1]&&g.participants[1].athlete&&g.participants[1].athlete.displayName)||''})).filter(o=>o.n);
   const rows=subs.map(s=>{const sh=SH12.filter(o=>o.n==s.on&&o.m>s.m);
    const xg=sh.reduce((a,o)=>a+o.v,0),gg=sh.filter(o=>o.g).length,aa=AS12.filter(o=>o.n==s.on&&o.m>=s.m).length;
    return {...s,ns:sh.length,xg,gg,aa,score:gg*3+xg+aa*1.5}});
   const shown=rows.filter(r=>r.ns>0||r.aa>0||r.gg>0).sort((a,b)=>b.score-a.score||a.m-b.m).slice(0,5);
   const best=rows.slice().sort((a,b)=>b.score-a.score)[0];
   if(shown.length&&(best.score>0.2||rows.some(r=>r.gg))){
    const line=r=>`<div style="display:flex;justify-content:space-between;gap:6px;font-size:12px;padding:4px 0;border-top:1px solid #1e293b"><span><bdi>${r.m}'</bdi> <b>${r.on}</b></span><span class="mut" style="font-size:11px">${r.tm}</span><span>${r.ns} تسديدة</span><span>xG ${r.xg.toFixed(2)}</span><span>${r.gg?'⚽ '+r.gg:'—'}</span><span>${r.aa?'🅰️ '+r.aa:'—'}</span></div>`;
    card('🔁 البدلاء: مين عمل فرق بنفسه',shown.map(line).join('')+
     (best&&best.score>0.2?`<div style="font-size:13px;color:#7dd3fc;margin-top:6px">أحسن بديل: ${best.on} (${best.tm}) دخل ${best.m}' — ${best.ns} تسديدة، xG ${best.xg.toFixed(2)}${best.gg?'، '+best.gg+' هدف':''}${best.aa?'، صناعة '+best.aa:''}.</div>`:'')+
     `<div class="mut" style="font-size:11px">كل الأرقام للاعب نفسه بعد ما دخل بس (تسديدات، xG تقديري، أهداف، صناعة) من أحداث ESPN الحقيقية. مش بيتقاس أثر التبديل على الفريق كله — ده في كارت «أثر التبديلات» فوق.</div>`);
   }
  }}catch(e){console.error('subimpact',e)}
 // v73 goals against the run of play: compare the xG of the 10 minutes before each goal (real shots, estimated xG)
 try{const X13=xgCalc(plays,hn,an);
  const isS13=isShotP;
  const fs13=plays.filter(isS13);
  const gf13=goals.map(g=>({m:mn(g.clock),tm:g.team&&g.team.displayName,sc:(g.participants&&g.participants[0]&&g.participants[0].athlete&&g.participants[0].athlete.displayName)||'',mv:g.clock&&g.clock.displayValue})).filter(g=>g.tm==hn||g.tm==an).sort((a,b)=>a.m-b.m);
  if(X13.sh.length===fs13.length&&gf13.length>=2){
   const SH13=fs13.map((p,i)=>({m:mn(p.clock),v:X13.sh[i].v,tm:X13.sh[i].tm}));
   const pre=(tm,m)=>{const a=Math.max(0,m-10);const own=SH13.filter(o=>o.tm==tm&&o.m>=a&&o.m<m).reduce((s,o)=>s+o.v,0);
    const opp=SH13.filter(o=>o.tm!=tm&&o.m>=a&&o.m<m).reduce((s,o)=>s+o.v,0);return {own,opp,mins:m-a}};
   const rows=gf13.map(g=>{const p=pre(g.tm,g.m);const flag=p.opp-p.own>=0.18&&p.mins>=4;return {...g,p,flag}});
   const flagged=rows.filter(r=>r.flag);
   if(rows.length){const chn=flagged.filter(r=>r.tm==hn).length,can=flagged.filter(r=>r.tm==an).length;const sumTxt=flagged.length?((chn?hn+': '+chn+' '+(chn==1?'هدف':'أهداف')+' ضد مجرى اللعب. ':'')+(can?an+': '+can+' '+(can==1?'هدف':'أهداف')+' ضد مجرى اللعب.':'')):'مفيش هدف جاله ضد مجرى اللعب بشكل واضح — كل هدف كان صاحبه هو اللي ضاغط في الدقايق اللي قبله.';
    const cnt=t=>flagged.filter(r=>r.tm==t).length;
    card('🎯 أهداف ضد مجرى اللعب',rows.map(r=>`<div class="lesson" style="opacity:${r.flag?1:.62}"><b><bdi>${r.mv||r.m+"'"}</bdi> ${r.sc} (${r.tm})</b>${r.flag?' <span class="pill">ضد المجرى</span>':''}<div class="mut" style="font-size:12px">الـ10 دقايق اللي قبله: ${r.tm} ${r.p.own.toFixed(2)} xG مقابل الخصم ${r.p.opp.toFixed(2)}</div></div>`).join('')+
     `<div style="font-size:13px;color:#7dd3fc;margin-top:6px">${sumTxt}</div>`+
     window.NT13);
   }
  }}catch(e){console.error('runplay',e)}
 // v74 score progression line: every goal with the running score and the goal that decided it
 try{const gl74=goals.map(g=>({m:mn(g.clock),mv:(g.clock&&g.clock.displayValue)||'',tm:g.team&&g.team.displayName,sc:(g.participants&&g.participants[0]&&g.participants[0].athlete&&g.participants[0].athlete.displayName)||'؟'})).filter(g=>g.tm==hn||g.tm==an);
  if(gl74.length>=2){
   let a74=0,b74=0;const rows=gl74.map(g=>{g.tm==hn?a74++:b74++;return {m:g.m,mv:g.mv,tm:g.tm,sc:g.sc,a:a74,b:b74,lead:a74-b74}});
   const fa=rows[rows.length-1].a,fb=rows[rows.length-1].b;const win=fa>fb?hn:fb>fa?an:null;
   let decI=-1;
   if(win){const sg=win==hn?1:-1;let lastNonPos=-1;rows.forEach((r,i)=>{if(r.lead*sg<=0)lastNonPos=i});if(lastNonPos+1<rows.length)decI=lastNonPos+1}
   const dec=decI>=0?rows[decI]:null;
   card('📈 خط زمني للنتيجة',`<div class="mut" style="font-size:11px;margin-bottom:2px">الرقم الأول ${hn} والتاني ${an}</div>`+rows.map((r,i)=>`<div class="ev" style="display:flex;justify-content:space-between;gap:8px"><span><bdi>${r.mv||r.m+"'"}</bdi> <b>${r.sc}</b> <span class="mut" style="font-size:12px">${r.tm}</span>${i===decI?' <span class="pill">هدف الحسم</span>':''}</span><b style="font-variant-numeric:tabular-nums">${r.a}-${r.b}</b></div>`).join('')+
    `<div style="font-size:13px;margin-top:6px"><b>${hn} ${fa} - ${fb} ${an}</b>${win?` — ${win} كسب${dec?`، وهدف الحسم في الدقيقة ${dec.mv||dec.m+"'"} (${dec.sc})`:''}`:' — تعادل'}</div>`+
    '<div class="mut" style="font-size:11px">النتيجة بترتيب الأهداف الحقيقية من ESPN. «هدف الحسم» = الهدف اللي بعديه الفريق الكسبان فضل متقدم لحد آخر الماتش.</div>');
  }}catch(e){console.error('prog',e)}
 // v75 danger from crosses: shots whose ESPN text says the assist came with a cross (real text, estimated xG)
 try{const X15=xgCalc(plays,hn,an);
  const isS15=isShotP;
  const fs15=plays.filter(isS15);
  if(X15.sh.length===fs15.length&&fs15.length>=6){
   const A15=fs15.map((p,i)=>({v:X15.sh[i].v,g:X15.sh[i].isg,tm:X15.sh[i].tm,txt:p.text||'',
    cr:/with a cross/i.test(p.text||''),cor:/following a corner/i.test(p.text||''),
    pas:(p.participants&&p.participants[1]&&p.participants[1].athlete&&p.participants[1].athlete.displayName)||''}));
   const crs=A15.filter(o=>o.cr);
   if(crs.length>=2){
    const blk=t=>{const mine=A15.filter(o=>o.tm==t),c=crs.filter(o=>o.tm==t);
     const tot=mine.reduce((s,o)=>s+o.v,0)||0.0001;const cx=c.reduce((s,o)=>s+o.v,0);
     const g=c.filter(o=>o.g).length;
     const by={};c.forEach(o=>{if(o.pas)by[o.pas]=(by[o.pas]||0)+1});
     const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];
     const names=c.filter(o=>o.pas).map(o=>o.pas).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
     return {t,n:c.length,xg:cx,pct:Math.round(cx/tot*100),g,top,names,shots:mine.length}};
    const H15=blk(hn),A15b=blk(an);
    const row15=o=>`<div class="lesson"><b>${o.t}</b><div style="font-size:13px;line-height:1.7">${o.n} فرصة جت من عرضية (xG ${o.xg.toFixed(2)}، ${o.pct}% من إجمالي خطورته)${o.g?' • منها '+o.g+' هدف':''}</div>${o.top?`<div class="mut" style="font-size:12px">أكتر واحد مرّر عرضيات خطرة: ${o.top[0]} (${o.top[1]})${o.names.length>1?' • كمان: '+o.names.filter(n=>n!=o.top[0]).join('، '):''}</div>`:'<div class="mut" style="font-size:12px">مفيش اسم ممرّر مسجل في النص.</div>'}</div>`;
    const both=H15.n+A15b.n;
    card('📮 الخطورة من العرضيات',row15(H15)+row15(A15b)+(both>=4?`<div style="font-size:13px;color:#7dd3fc">${both} فرصة من إجمالي ${A15.length} جت من كرة عرضية — ${Math.round(crs.reduce((s,o)=>s+o.v,0)/A15.reduce((s,o)=>s+o.v,0)*100)}% من خطورة الماتش.</div>`:'')+window.NT30);
   }
  }}catch(e){console.error('crosses',e)}
 // v77 margins: woodwork, offsides and handballs per team (real ESPN play-by-play types)
 try{const ty=p=>(p.type&&p.type.type)||'';const mine=p=>p.team&&(p.team.displayName==hn||p.team.displayName==an);
  const ww=plays.filter(p=>ty(p)=='shot-hit-woodwork'&&mine(p));
  const off=plays.filter(p=>ty(p)=='offside'&&mine(p));
  const hb=plays.filter(p=>ty(p)=='handball'&&mine(p));
  if(ww.length+off.length+hb.length>=2){
   const blk=t=>{const w=ww.filter(o=>o.team.displayName==t),o2=off.filter(o=>o.team.displayName==t),h=hb.filter(o=>o.team.displayName==t);
    const wl=w.map(x=>`<bdi>${x.clock&&x.clock.displayValue}</bdi> ${(x.participants&&x.participants[0]&&x.participants[0].athlete&&x.participants[0].athlete.displayName)||'لاعب'}`).join(' • ');
    return `<div class="lesson"><b>${t}</b><div style="font-size:13px;line-height:1.8">${w.length?'🪵 عارضة/قايمة: '+w.length+(wl?' — '+wl:''):'🪵 مفيش تسديدة في العارضة'}<br>🚩 تسلل: ${o2.length}${h.length?'<br>✋ لمسة يد: '+h.length:''}</div></div>`};
   const wn=t=>ww.filter(o=>o.team.displayName==t).length;
   const cf=(wn(hn)+wn(an))>0?`<div style="font-size:13px;color:#7dd3fc;margin-top:4px">لو التسديدات اللي جابت العارضة دخلت، النتيجة كانت هتبقى ${(+H.score)+wn(hn)}-${(+A.score)+wn(an)} — سيناريو افتراضي مش النتيجة الحقيقية.</div>`:'';
   card('🪵 الحظ: العارضة والتسلل',blk(hn)+blk(an)+cf+'<div class="mut" style="font-size:11px">العارضة والتسلل ولمسة اليد من أحداث ESPN الحقيقية لكل ماتش. التسلل بيتحسب على الفريق اللي اتسلل لاعب منه، والعارضة على الفريق اللي سدد.</div>');
  }}catch(e){console.error('margins',e)}
 // v78 data provenance: what is real, what is estimated, what is missing (keeps the app honest)
 try{const ty18=p=>(p.type&&p.type.type)||'';
  const n18=(re)=>plays.filter(p=>re.test(ty18(p))).length;
  const sh18=plays.filter(p=>/^(shot-|goal|penalty)/.test(ty18(p))&&!/own/.test(ty18(p)));
  const xy18=sh18.filter(p=>p.fieldPositionX!=null&&p.fieldPositionY!=null).length;
  if(plays.length>=20){
   const R=[['تسديدات مسجلة',sh18.length],['منها بإحداثيات على الملعب',xy18],['أهداف',n18(/^goal/)],['تبديلات',n18(/^substitution/)],['كروت',n18(/card/)],['ركنيات',n18(/^corner/)]];
   card('🔍 من فين جت الأرقام؟',
    `<div style="font-size:13px;line-height:1.9">${R.map(([k,v])=>`<div style="display:flex;justify-content:space-between;border-bottom:1px solid #1e293b;padding:2px 0"><span class="mut">${k}</span><b>${v}</b></div>`).join('')}</div>`+
    `<div style="font-size:13px;margin-top:8px"><b>حقيقي من ESPN:</b> التسديدات وأوقاتها، الأهداف ومين سجل ومين مرّر، التبديلات، الكروت، الركنيات، التسلل، والعارضة.</div>`+
    `<div style="font-size:13px;margin-top:6px"><b>تقديري (مش رسمي):</b> xG بيتحسب بنموذج بسيط من مسافة وزاوية كل تسديدة، والنتيجة المستحقة والأحكام (زي «ضد مجرى اللعب» و«أثر التبديل») محسوبة من الأرقام دي مش من فيديو.</div>`+
    `<div style="font-size:13px;margin-top:6px"><b>مش موجود خالص:</b> تمريرات اللاعبين، تحركهم على الملعب، xG رسمي من مزوّد بيانات، وتقييمات من مشاهدة الفيديو.</div>`+
    (xy18<sh18.length?`<div class="mut" style="font-size:11px;margin-top:6px">${sh18.length-xy18} تسديدة من غير إحداثيات، فالكروت اللي بتعتمد على مكان التسديدة مش بتحسبها.</div>`:'')+
    '<div class="mut" style="font-size:11px;margin-top:6px">الكارت ده بيوضح مصادر كل رقم في الصفحة عشان تعرف تعتمد على إيه.</div>'+
    `<div style="font-size:12px;margin-top:8px;padding:6px 8px;background:#0b1220;border-radius:8px;border:1px solid #1e293b">${(()=>{const C=window._mlCache||{};if(!C.t)return '<b>حالة الأرقام:</b> محمّلة الآن من ESPN في الزيارة دي.';const dt=new Date(C.t);const m0=Math.round((Date.now()-C.t)/60000);const mins=m0<1?'أقل من دقيقة':(m0<60?m0+' دقيقة':Math.round(m0/60)+' ساعة');const hh=String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0');return `<b>حالة الأرقام:</b> محفوظة في المتصفح من آخر زيارة (اتحمّلت من ESPN الساعة ${hh}، من ${mins}). لو الماتش لسه شغال اعمل تحديث للصفحة عشان تجيب أرقام أحدث.`})()}</div>`);
  }}catch(e){console.error('prov',e)}
 // v79 league context: where the two teams stand in the table when the match was played
 try{const G=(s.standings&&s.standings.groups&&s.standings.groups[0]&&s.standings.groups[0].standings&&s.standings.groups[0].standings.entries)||[];
  const fnd=t=>G.find(e=>(typeof e.team=='string'?e.team:(e.team&&e.team.displayName))==t);
  const stt=e=>{const g=n=>{const x=(e.stats||[]).find(y=>y.name==n);return x?x.displayValue:''};return {rank:g('rank'),pts:g('points'),gp:g('gamesPlayed'),w:g('wins'),d:g('ties'),l:g('losses'),gd:g('pointDifferential')}};
  const eh=fnd(hn),ea=fnd(an);
  if(eh&&ea&&G.length>=4){
   const A=stt(eh),B=stt(ea);
   const row=(k,a,b)=>`<div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0;border-top:1px solid #1e293b"><span style="min-width:70px"><b>${a}</b></span><span class="mut">${k}</span><span><b>${b}</b></span></div>`;
   const gap=Math.abs((+A.pts||0)-(+B.pts||0));
   card('📊 مكانة الفريقين في الجدول',
    row('المركز',A.rank,B.rank)+row('نقاط',A.pts,B.pts)+row('ماتشات',A.gp,B.gp)+row('ف-ت-خ',`${A.w}-${A.d}-${A.l}`,`${B.w}-${B.d}-${B.l}`)+row('فارق الأهداف',A.gd,B.gd)+
    `<div style="font-size:13px;margin-top:6px">${(+A.rank<+B.rank?hn:an)} أعلى في الجدول${gap?` بفارق ${gap} نقطة`:''} — ده سياق الماتش قبل ما يبدأ، مش تفسير للنتيجة.</div>`+
    '<div class="mut" style="font-size:11px">الجدول من ESPN وقت الماتش (الموسم الحالي للدوري اللي فيه الماتش). الأرقام دي مش محسوبة مني.</div>');
  }}catch(e){console.error('table',e)}
 // v80 most likely scorelines: Poisson on the estimated xG (a model, clearly labelled)
 try{const xr80=xgCalc(plays,hn,an);
  if(xr80.h+xr80.a>=1.5){
   const L80=[];for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){const p=pois(xr80.h,i)*pois(xr80.a,j);L80.push({i,j,p})}
   L80.sort((a,b)=>b.p-a.p);const top3=L80.slice(0,3);
   const act=L80.find(o=>o.i==(+H.score)&&o.j==(+A.score));
   const pc=v=>Math.round(v*1000)/10;
   card('🎲 لو الماتش اتلعب تاني',top3.map((o,k)=>`<div class="lesson"><b>${k+1}. ${hn} ${o.i} - ${o.j} ${an}</b> <span class="pill">${pc(o.p)}%</span><div class="mut" style="font-size:12px">احتمال النتيجة دي لو الفريقين كرروا نفس مستوى الفرص.</div></div>`).join('')+
    (act?`<div style="font-size:13px;margin-top:6px">النتيجة اللي حصلت فعلاً (${H.score}-${A.score}) كان احتمالها ${pc(act.p)}% من نفس النموذج.</div>`:'')+
    window.NT36);
  }}catch(e){console.error('likely',e)}
 // v81 form: the two teams' real last-5 results from ESPN lastFiveGames, and how that lined up with this result
 try{const LF=(s.lastFiveGames||[]).filter(t=>t&&t.team&&(t.events||[]).length);
  const pick=nm=>(LF.find(t=>t.team.displayName==nm)||null);
  const A81=pick(hn),B81=pick(an);
  if((A81&&A81.events.length>=3)||(B81&&B81.events.length>=3)){
   const f81=(t)=>{const evs=(t.events||[]).slice(0,5);let gf=0,ga=0,pts=0;
    const rows=evs.map(e=>{const th=String(e.homeTeamId)===String(t.team.id);
     const f=+(th?e.homeTeamScore:e.awayTeamScore)||0,ag=+(th?e.awayTeamScore:e.homeTeamScore)||0;
     gf+=f;ga+=ag;pts+=e.gameResult=='W'?3:e.gameResult=='D'?1:0;
     const cp=(e.competitionName||'').replace(/^\d{4}-\d{2}\s/,'');
     const dt=(e.gameDate||'').slice(5,10).replace('-','/');
     const col=e.gameResult=='W'?'#34d399':e.gameResult=='D'?'#fbbf24':'#f87171';
     return `<div style="display:flex;justify-content:space-between;gap:6px;font-size:12px;padding:3px 0;border-top:1px solid #1e293b"><span><b style="color:${col}">${e.gameResult||'-'}</b> <bdi>${f}-${ag}</bdi> <span class="mut">${e.atVs=='@'?'بره':'على أرضه'} ${e.opponent?.abbreviation||e.opponent?.displayName||''}</span></span><span class="mut" style="font-size:11px;text-align:end">${cp} • ${dt}</span></div>`}).join('');
    return {h:`<div class="lesson"><b>${t.team.displayName}</b> <span class="pill">${pts} من ${evs.length*3} نقطة</span><div style="font-size:12px;margin:4px 0 5px">سجل ${gf} واستقبل ${ga} في آخر ${evs.length} — معدل ${(gf/evs.length).toFixed(1)} هدف للماتش</div>${rows}</div>`,pts,gf,ga,n:evs.length};
   };
   const X=A81?f81(A81):null,Y=B81?f81(B81):null;
   const w81=+H.score>+A.score?hn:+A.score>+H.score?an:'';
   let v81='';
   if(X&&Y){const lead=X.pts>Y.pts?hn:Y.pts>X.pts?an:'';const hi=Math.max(X.pts,Y.pts),lo=Math.min(X.pts,Y.pts);
    if(!lead)v81=`⚖️ الفريقين دخلوا الماتش بنفس رصيد الفورمة (${X.pts} نقطة لكل واحد من آخر ${X.n} و${Y.n} ماتش).`;
    else if(!w81)v81=`↔️ ${lead} كان جاي بفورمة أحسن (${hi} مقابل ${lo} نقطة) والماتش انتهى بتعادل.`;
    else if(lead===w81)v81=`✅ ${lead} كان جاي بفورمة أحسن (${hi} مقابل ${lo} نقطة) وكسب فعلاً.`;
    else v81=`⚠️ ${lead} كان جاي بفورمة أحسن (${hi} مقابل ${lo} نقطة) لكن ${w81} هو اللي كسب — الفورمة مكانتش مقياس للماتش ده.`;
   }
   card('📉 الفورمة: آخر 5 ماتشات قبل الماتش ده',(X?X.h:'')+(Y?Y.h:'')+(v81?`<div style="font-size:13px;margin-top:6px">${v81}</div>`:'')+
    window.NT26);
  }}catch(e){console.error('form',e)}
 // v82 keeper: xG faced vs goals conceded on real on-target shots, plus the biggest save (model clearly labelled)
 try{const ty82=p=>((p.type&&p.type.type)||'');
  const onT82=p=>/^goal/.test(ty82(p))||ty82(p)=='shot-on-target'||(/^penalty/.test(ty82(p))&&/scored/.test(ty82(p)));
  const isG82=p=>/^goal/.test(ty82(p))||ty82(p)=='penalty---scored';
  const shooter82=p=>{const a=p.participants&&p.participants[0]&&p.participants[0].athlete;if(a&&a.displayName)return a.displayName;const m=(p.text||'').match(/^[^.]*\.\s*([^()]+?)\s*\(/);return m?m[1]:''};
  const gkName82=t=>{const r=(s.rosters||[]).find(x=>x.team&&x.team.displayName==t);if(!r)return '';const k=(r.roster||[]).find(p=>p.starter&&p.position&&p.position.abbreviation=='G');return k?k.athlete.displayName:''};
  const gk82=t=>{const opp=t==hn?an:hn;
   const shots=plays.filter(p=>p.team&&p.team.displayName==opp&&/^(shot-|goal|penalty)/.test(ty82(p)));
   let faced=0,on=0,gc=0,noXY=0,best=null;
   shots.forEach(p=>{if(!onT82(p))return;on++;
    if(p.fieldPositionX==null||p.fieldPositionY==null){noXY++;return}
    const q=xgCalc([p],opp,t),v=q.h+q.a;faced+=v;
    if(isG82(p))gc++;else if(!best||v>best.v)best={v,m:p.clock&&p.clock.displayValue||'',sh:shooter82(p)};});
   return {t,opp,on,noXY,faced,gc,kept:faced-gc,best,name:gkName82(t),real:t==hn?+A.score:+H.score};
  };
  const K1=gk82(hn),K2=gk82(an);
  if(K1.on+K2.on>=3){
   const row82=(k,n)=>`<div class="lesson"><b>🧤 ${n||('حارس '+k.t)}</b>
    <div style="font-size:13px;line-height:1.7">واجه ${k.on} تسديدة على مرماه بقيمة ${k.faced.toFixed(2)} xG، ودخل ${k.gc} — ${k.kept>=0?'منع':'دخل أكتر من المتوقع بـ'} ${Math.abs(k.kept).toFixed(2)} xG</div>
    ${k.noXY?`<div class="mut" style="font-size:11px">${k.noXY} تسديدة على مرماه من غير إحداثيات على الملعب، مش داخلة في الحساب${k.real!==k.gc?` (منهم ${k.real-k.gc} هدف)` :''}</div>`:''}
    ${k.best?`<div style="font-size:12px" class="mut">أكبر تصدي: الدقيقة ${k.best.m} ضد ${k.best.sh||'الخصم'} (${k.best.v.toFixed(2)} xG)</div>`:''}</div>`;
   const b82=K1.kept>K2.kept?K1:K2.kept>K1.kept?K2:null;
   const other=b82?(b82===K1?K2:K1):null;
   const v82=b82?`<div style="font-size:13px;margin-top:6px">${b82.kept>0?'✅':'➖'} ${b82.name||b82.t} الأفضل في منع الأهداف المتوقعة: ${b82.kept>=0?'+':''}${b82.kept.toFixed(2)} xG مقابل ${other.kept.toFixed(2)} للخصم.</div>`:'<div style="font-size:13px;margin-top:6px">➖ الحارسين قريبين جداً في منع الأهداف المتوقعة.</div>';
   card('🧤 الحارس: قد إيه أنقذ فعلاً',row82(K1,K1.name)+row82(K2,K2.name)+v82+
    window.NT3);
  }}catch(e){console.error('keeper',e)}
 // v84 build-up: the real recorded sequence before each goal (ESPN has no pass data)
 try{const pm84=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const lab84=t=>/^goal/.test(t)?'هدف':t=='corner-awarded'?'ركنية':t=='shot-on-target'?'تسديدة على المرمى':t=='shot-off-target'?'تسديدة برا':t=='shot-blocked'?'تسديدة اتصدت':t=='shot-hit-woodwork'?'قائم/عارضة':/^penalty/.test(t)?'بينالتي':t=='offside'?'تسلل':t=='foul'?'خطأ':t=='handball'?'لمسة يد':'';
  const P84=[...plays].filter(p=>p.clock).sort((a,b)=>pm84(a.clock.displayValue)-pm84(b.clock.displayValue));
  const gs84=P84.filter(p=>/^goal/.test((p.type&&p.type.type)||''));
  if(gs84.length){
   const G84=gs84.map(g=>{const tm=(g.team&&g.team.displayName)||'',t0=pm84(g.clock.displayValue),gi=P84.indexOf(g),chain=[];
    for(let k=gi-1;k>=0&&chain.length<3;k--){const p=P84[k];const t=pm84(p.clock.displayValue);if(t>t0||t0-t>120)break;
     const ty=(p.type&&p.type.type)||'';const L=lab84(ty);if(!L)continue;
     if(p.team&&p.team.displayName&&p.team.displayName!==tm)break;
     chain.unshift({m:p.clock.displayValue,l:L});}
    const start=chain.length?chain[chain.length-1].l:'';
    const from=start=='ركنية'?'من ركنية':start=='بينالتي'?'من بينالتي':start=='لمسة يد'?'من لمسة يد':start=='خطأ'?'من كرة ثابتة':'من لعب مفتوح';
    return {g,tm,chain,start,from};});
   const set84=G84.filter(o=>o.start=='ركنية'||o.start=='خطأ'||o.start=='بينالتي').length;
   card('🔗 إزاي اتجاب الهدف',G84.slice(0,8).map(o=>`<div class="lesson"><b><bdi>${o.g.clock.displayValue||''}</bdi> ${o.tm}</b> <span class="pill">${o.from}</span>
     <div style="font-size:12px;margin-top:3px">${o.chain.length?o.chain.map(c=>`<span class="mut">${c.l} ${c.m}</span>`).join(' ← ')+' ← ':''}<b>هدف</b></div></div>`).join('')+
    `<div style="font-size:13px;margin-top:6px">${set84?`${set84} من ${G84.length} أهداف جت بعد كرة ثابتة مباشرة (ركنية أو خطأ أو بينالتي)`:G84.length+' أهداف كلها جت بعد لعب مفتوح حسب الأحداث المسجلة'}</div>`+
    window.NT18);
  }}catch(e){console.error('buildup',e)}
 // v86 playing style: pass / long-ball / cross / tackle profile from the real boxscore team stats
 try{const S86=(arr)=>{const o={};['accuratePasses','totalPasses','totalLongBalls','accurateLongBalls','totalCrosses','accurateCrosses','totalTackles','effectiveTackles','interceptions','totalClearance','blockedShots'].forEach(k=>{const x=arr.find(y=>y.name==k);o[k]=x?num(x.displayValue):0});return o};
  const A86=S86(stH),B86=S86(stA);
  if(A86.totalPasses>=80&&B86.totalPasses>=80){
   const r86=o=>({acc:o.accuratePasses/o.totalPasses,long:o.totalLongBalls/o.totalPasses,cross:o.totalCrosses/o.totalPasses});
   const ra=r86(A86),rb=r86(B86);
   const tags86=(o,r)=>{const L=[];
    if(r.acc>=.85)L.push('بناء من الخلف بكرة قصيرة');
    if(r.long>=.28)L.push('بيلعب كرات طويلة');
    if(r.cross>=.055)L.push('بيعتمد على العرضيات');
    if(o.totalClearance>=18)L.push('بيشتى ويدافع متكتل');
    if(o.totalTackles+o.interceptions>=30)L.push('ضغط واستخلاص في النص');
    return L.length?L.slice(0,2):['أسلوب متوازن']};
   const blk86=(n,o,r)=>`<div class="lesson"><b>${n}</b> <span class="pill">${tags86(o,r).join(' • ')}</span>
    <div style="font-size:13px;line-height:1.8">دقة التمرير: <b>${Math.round(r.acc*100)}%</b> (${o.accuratePasses} من ${o.totalPasses})<br>كرات طويلة: ${o.totalLongBalls} (${Math.round(r.long*100)}% من تمريراته)<br>عرضيات: ${o.totalCrosses} (${o.accurateCrosses} وصلت)<br>تدخلات: ${o.totalTackles} (${o.effectiveTackles} ناجحة) • استخلاصات: ${o.interceptions} • تشتيت: ${o.totalClearance}</div></div>`;
   const dAcc=Math.round((ra.acc-rb.acc)*100),dLong=Math.round((ra.long-rb.long)*100);
   const v86=(dAcc>=0?`${hn} أدق في التمرير بـ ${Math.abs(dAcc)} نقطة`:`${an} أدق في التمرير بـ ${Math.abs(dAcc)} نقطة`)+'، '+
    (Math.abs(dLong)>=3?(dLong>=0?`و${hn} بيلعب كرات طويلة أكتر (${Math.round(ra.long*100)}% مقابل ${Math.round(rb.long*100)}%)`:`و${an} بيلعب كرات طويلة أكتر (${Math.round(rb.long*100)}% مقابل ${Math.round(ra.long*100)}%)`):'والفريقين قريبين في نسبة الكرات الطويلة');
   card('🧠 أسلوب اللعب',blk86(hn,A86,ra)+blk86(an,B86,rb)+`<div style="font-size:13px;margin-top:6px">${v86}.</div>`+
    window.NT23);
  }}catch(e){console.error('style',e)}
 // v87 how the goals went in: each goal classified by the shot itself (header / free kick / penalty / from outside the box), per team
 try{const pm87=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const ty87=p=>((p.type&&p.type.type)||'');
  const gs87=plays.filter(p=>/^goal/.test(ty87(p))||ty87(p)=='penalty---scored');
  if(gs87.length){
   const cls87=g=>{const t=ty87(g),tx=(g.text||'').toLowerCase();
    if(/header/.test(t)||/header/.test(tx))return 'رأسية';
    if(/free-kick/.test(t))return 'كرة ثابتة';
    if(/penalty/.test(t))return 'بينالتي';
    if(/volley/.test(t))return 'تسديدة مباشرة';
    const x=g.fieldPositionX,y=g.fieldPositionY;
    if(x==null||y==null)return 'مش محدد';
    const d=Math.hypot(Math.max(.5,(100-x)*1.05),(y-50)*.68);
    return d>18?'من برا المنطقة':'من جوه المنطقة'};
   const sh87=g=>{const a=g.participants&&g.participants[0]&&g.participants[0].athlete;return (a&&a.displayName)||((g.text||'').replace(/^Goal!\s*/,'').split(/[,(]/)[0]||'').trim()};
   const G87=gs87.map(g=>({g,tm:(g.team&&g.team.displayName)||'',m:g.clock&&g.clock.displayValue||'',who:sh87(g),k:cls87(g)}));
   const blk87=t=>{const mine=G87.filter(o=>o.tm!==t);if(!mine.length)return `<div class="lesson"><b>${t}</b><div style="font-size:13px">ما دخلش عليه ولا هدف.</div></div>`;
    const c={};mine.forEach(o=>c[o.k]=(c[o.k]||0)+1);
    const ents=Object.entries(c).sort((a,b)=>b[1]-a[1]),top=ents[0],tied=ents.filter(e=>e[1]===top[1]).length>1;
    const sum87=tied?('التوزيع: '+ents.map(e=>e[0]+' ('+e[1]+')').join(' • ')):('أغلب اللي دخل عليه: '+top[0]+' ('+top[1]+')');
    return `<div class="lesson"><b>${t}</b> <span class="pill">دخل عليه ${mine.length}</span><div style="font-size:13px;line-height:1.8">${mine.map(o=>`<div><bdi>${o.m}</bdi> ${o.who||'؟'} — <span class="mut">${o.k}</span></div>`).join('')}</div><div class="mut" style="font-size:12px">${sum87}</div></div>`};
   card('🚨 إزاي دخلت الأهداف',blk87(hn)+blk87(an)+
    window.NT5);
  }}catch(e){console.error('goals87',e)}
 // v88 turning point: which 15-minute block actually decided the direction of the match (xG per block, my model)
 try{const pm88=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const ty88=p=>((p.type&&p.type.type)||'');
  const B88=Array.from({length:6},()=>({h:0,a:0,hg:0,ag:0}));
  plays.forEach(p=>{const t=ty88(p);if(!/^(shot-|goal|penalty)/.test(t)||/own/.test(t))return;
   const tm=p.team&&p.team.displayName;if(tm!==hn&&tm!==an)return;
   const b=Math.min(5,Math.max(0,Math.floor(pm88(p.clock&&p.clock.displayValue)/15)));
   const q=xgCalc([p],tm,tm===hn?an:hn),v=q.h+q.a,s=tm===hn?'h':'a';
   B88[b][s]+=v;if(/^goal/.test(t))B88[b][s+'g']++;});
  const tot88=B88.reduce((s,b)=>s+b.h+b.a,0);
  if(tot88>=1.2){
   const rows88=B88.map((b,i)=>({i,h:b.h,a:b.a,hg:b.hg,ag:b.ag,d:b.h-b.a,lab:(i*15)+'-'+(i*15+15)}));
   const top88=[...rows88].sort((x,y)=>Math.abs(y.d)-Math.abs(x.d)).slice(0,3);
   const win88=rows88.filter(b=>b.d>0.05).length,winA=rows88.filter(b=>b.d<-0.05).length;
   const big=top88[0];
   const who=big.d>0?hn:an;
   const fmt88=(b,i)=>`<div class="lesson"><b><bdi>${b.lab}'</bdi></b> <span class="pill">${Math.abs(b.d)>=0.15?(b.d>0?'لصالح ':'لصالح ')+(b.d>0?hn:an):'متكافئ'}</span>
     <div style="font-size:13px;margin-top:3px">${hn} ${b.h.toFixed(2)} xG${b.hg?' • '+b.hg+' هدف':''} &nbsp;|&nbsp; ${an} ${b.a.toFixed(2)} xG${b.ag?' • '+b.ag+' هدف':''}</div></div>`;
   card('⏱️ نقطة التحول',top88.map(fmt88).join('')+
    `<div style="font-size:13px;margin-top:6px">أكبر تحول في الماتش كان في الدقيقة ${big.lab} لصالح <b>${who}</b> (${Math.abs(big.d).toFixed(2)} xG فرق). ${win88>winA?hn:winA>win88?an:'الفريقين'} كان الأحسن في ${Math.max(win88,winA)} من 6 أرباع.</div>`+
    window.NT31);
  }}catch(e){console.error('turning',e)}
 // v89 combined XI: the best eleven across both teams from ESPN player numbers (my own score, not an official rating)
 try{const num89=v=>{const x=parseFloat(String(v==null?'':v).replace(/[^\d.\-]/g,''));return isNaN(x)?0:x};
  const grp89=p=>{const nm=((p.position&&p.position.name)||'').toLowerCase(),ab=((p.position&&p.position.abbreviation)||'').toUpperCase();
   if(/goal/.test(nm)||ab==='G')return 'GK';if(/defend/.test(nm)||/^(D|CD|LB|RB|CB|LWB|RWB)/.test(ab))return 'DEF';
   if(/mid/.test(nm)||/^(M|CM|DM|AM|LM|RM)/.test(ab))return 'MID';if(/forward|striker|attack/.test(nm)||/^(F|CF|ST|LW|RW)/.test(ab))return 'FWD';return 'MID'};
  const all89=[];
  (s.rosters||[]).forEach(r=>(r.roster||[]).forEach(p=>{
   const st0=Object.fromEntries((p.stats||[]).map(x=>[x.name,num89(x.value)]));
   const st=new Proxy(st0,{get:(o,k)=>o[k]||0});
   let sc=6+st.totalGoals*1.2+st.goalAssists*0.8+st.shotsOnTarget*0.25+st.saves*0.3-st.foulsCommitted*0.1-st.yellowCards*0.4-st.redCards*2-st.ownGoals*1.5+(st.shotsFaced&&!st.goalsConceded?0.6:0);
   all89.push({n:p.athlete.displayName,t:r.team.displayName,g:grp89(p),sc:Math.max(3,Math.min(10,sc)),start:!!p.starter,st});
  }));
  const xi89=[],used89=new Set(),pick89=(g,n)=>{const pool=all89.filter(x=>x.g===g&&!used89.has(x)).sort((a,b)=>(b.start-a.start)||(b.sc-a.sc));pool.slice(0,n).forEach(x=>{xi89.push(x);used89.add(x)})};
  if(all89.length>=14){
   pick89('GK',1);pick89('DEF',4);pick89('MID',3);pick89('FWD',3);
   while(xi89.length<11){const rest=all89.filter(x=>!used89.has(x)).sort((a,b)=>b.sc-a.sc);if(!rest.length)break;xi89.push(rest[0]);used89.add(rest[0])}
   const nh=xi89.filter(x=>x.t===hn).length,na=xi89.filter(x=>x.t===an).length;
   const best=xi89.slice().sort((a,b)=>b.sc-a.sc)[0];
   const lab89={GK:'حارس',DEF:'دفاع',MID:'وسط',FWD:'هجوم'};

   const row89=g=>xi89.filter(x=>x.g===g).map(x=>`<tr><td>${x.start?'':'🔼'}</td><td>${x.n}</td><td class="mut">${x.t}</td><td><b>${x.sc.toFixed(1)}</b></td></tr>`).join('');
   const grp89h=g=>`<tr><td colspan="4" class="mut" style="font-size:11px">${lab89[g]}</td></tr>`;
   card('🥇 تشكيلة الماتش (أفضل 11 من الفريقين)','<table style="margin-bottom:14px"><tr><th></th><th>لاعب</th><th>فريق</th><th>تقييم</th></tr>'+['GK','DEF','MID','FWD'].map(g=>grp89h(g)+row89(g)).join('')+'</table>'+
    `<div style="font-size:13px;margin-top:14px;clear:both">التشكيلة ${nh} من <bdi>${hn}</bdi> و${na} من <bdi>${an}</bdi>. أعلى تقييم: <b>${best.n}</b> (${best.t}) بـ${best.sc.toFixed(1)}.</div>`+
    window.NT4);
  }}catch(e){console.error('xi89',e)}
 // v91 shot distance bands: where each team's threat actually comes from
 try{const ty91=p=>((p.type&&p.type.type)||'');
  const bands91=[[0,6,'0-6 م'],[6,12,'6-12 م'],[12,18,'12-18 م'],[18,25,'18-25 م'],[25,99,'25+ م']];
  const B91=bands91.map(b=>({lab:b[2],h:{s:0,x:0,g:0},a:{s:0,x:0,g:0}}));
  let tot91=0;
  plays.forEach(p=>{const t=ty91(p);if(!/^(shot-|goal)/.test(t)||/own/.test(t))return;
   const tm=p.team&&p.team.displayName;if(tm!==hn&&tm!==an)return;
   const x=p.fieldPositionX,y=p.fieldPositionY;if(x==null||y==null)return;
   const dx=Math.max(0.5,(100-x)*1.05),dy=(y-50)*0.68,d=Math.hypot(dx,dy);
   const bi=bands91.findIndex(b=>d>=b[0]&&d<b[1]);if(bi<0)return;
   const q=xgCalc([p],tm,tm===hn?an:hn),v=q.h+q.a,side=tm===hn?'h':'a';
   B91[bi][side].s++;B91[bi][side].x+=v;if(/^goal/.test(t))B91[bi][side].g++;tot91+=v});
  if(tot91>=1){
   const cell91=o=>o.s?o.s+' ('+o.x.toFixed(2)+' xG'+(o.g?' • '+o.g+' هدف':'')+')':'—';
   const row91=b=>`<tr><td>${b.lab}</td><td>${cell91(b.h)}</td><td>${cell91(b.a)}</td></tr>`;
   const inH=B91.slice(0,3).reduce((s2,b)=>s2+b.h.x,0),outH=B91.slice(3).reduce((s2,b)=>s2+b.h.x,0);
   const inA=B91.slice(0,3).reduce((s2,b)=>s2+b.a.x,0),outA=B91.slice(3).reduce((s2,b)=>s2+b.a.x,0);
   const shareH=(inH+outH)>0?inH/(inH+outH):0,shareA=(inA+outA)>0?inA/(inA+outA):0;
   const deep=shareH>=shareA?hn:an,far=shareH>=shareA?an:hn,farPct=Math.round((1-Math.min(shareH,shareA))*100);
   card('📏 من أي مسافة بتجيلك الخطورة','<table style="margin-bottom:14px"><tr><th>المسافة من المرمى</th><th>'+hn+'</th><th>'+an+'</th></tr>'+B91.map(row91).join('')+'</table>'+
    `<div style="font-size:13px;margin-top:12px">جوه المنطقة (أقل من 18 متر): <bdi>${hn}</bdi> ${(shareH*100).toFixed(0)}% من خطورته، و<bdi>${an}</bdi> ${(shareA*100).toFixed(0)}%.</div>`+
    `<div style="font-size:13px;margin-top:4px"><bdi>${deep}</bdi> أكتر فريق بيوصل للمنطقة، و<bdi>${far}</bdi> بيعتمد على التسديد من بره أكتر (${farPct}% من خطورته من 18 متر وطالع).</div>`+
    window.NT38);
  }}catch(e){console.error('dist91',e)}
 // v92 per-player xG: who creates danger for himself (my model)
 try{const xr92=xgCalc(plays,hn,an);
  const list92=Object.values(xr92.pl||{}).filter(o=>o.s>=1).sort((a,b)=>b.xg-a.xg);
  if(list92.length>=4&&(xr92.h+xr92.a)>=0.8){
   const top92=list92.slice(0,10);
   const row92=o=>{const d=o.g-o.xg;return `<tr><td>${o.n}</td><td class="mut">${o.tm}</td><td>${o.s}</td><td>${o.xg.toFixed(2)}</td><td>${o.g}</td><td>${Math.abs(d)>=0.5?(d>0?'+':'')+d.toFixed(1):'—'}</td></tr>`};
   const over=list92.filter(o=>o.g-o.xg>=0.5).sort((a,b)=>(b.g-b.xg)-(a.g-a.xg))[0];
   const under=list92.filter(o=>o.xg-o.g>=0.5&&o.xg>=0.6).sort((a,b)=>(b.xg-b.g)-(a.xg-a.g))[0];
   card('🎯 مين بيعمل فرص لنفسه: xG لكل لاعب','<table style="margin-bottom:12px"><tr><th>لاعب</th><th>فريق</th><th>تسديد</th><th>xG</th><th>أهداف</th><th>الفرق</th></tr>'+top92.map(row92).join('')+'</table>'+
    (over?`<div style="font-size:13px;margin-top:10px">أكتر واحد سجل فوق المتوقع: <b>${over.n}</b> (<bdi>${over.tm}</bdi>) — ${over.g} ${over.g==1?"هدف":"أهداف"} مقابل ${over.xg.toFixed(2)} xG (+${(over.g-over.xg).toFixed(1)}).</div>`:'')+
    (under?`<div style="font-size:13px;margin-top:4px">أكتر واحد ضيّع من فرصه: <b>${under.n}</b> (<bdi>${under.tm}</bdi>) — ${under.xg.toFixed(2)} xG مقابل ${under.g} ${under.g==1?"هدف":"أهداف"}.</div>`:'')+
    window.NT33);
  }}catch(e){console.error('pxg92',e)}
 // v93 droughts and bursts: longest spell without a shot for each team, and the hottest five-minute window
 try{const pm93=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const ty93=p=>((p.type&&p.type.type)||'');
  const sh93={};sh93[hn]=[];sh93[an]=[];
  plays.forEach(p=>{const t=ty93(p);if(!/^(shot-|goal)/.test(t)||/own/.test(t))return;
   const tm=p.team&&p.team.displayName;if(tm!==hn&&tm!==an)return;
   sh93[tm].push(pm93(p.clock&&p.clock.displayValue))});
  const end93=Math.max(90,...sh93[hn],...sh93[an]);
  const calc93=a0=>{const a=a0.slice().sort((x,y)=>x-y);if(!a.length)return null;
   let gap=0,at=0,prev=0;
   a.forEach(m=>{const g=m-prev;if(g>gap){gap=g;at=prev}prev=m});
   const tail=end93-prev;if(tail>gap){gap=tail;at=prev}
   let best=0,bestAt=0;
   a.forEach(m=>{const c=a.filter(x=>x>=m&&x<m+5).length;if(c>best){best=c;bestAt=m}});
   return {n:a.length,gap:Math.round(gap),at:Math.round(at),best,bestAt:Math.round(bestAt)}};
  const H93=calc93(sh93[hn]),A93=calc93(sh93[an]);
  if(H93&&A93&&(H93.n+A93.n)>=6){
   const row93=(n,o)=>`<tr><td><bdi>${n}</bdi></td><td>${o.n}</td><td>${o.gap} دقيقة (من الدقيقة ${o.at})</td><td>${o.best} تسديدة</td></tr>`;
   const quiet=H93.gap>=A93.gap?hn:an,hot=H93.best>=A93.best?hn:an;
   const hotN=Math.max(H93.best,A93.best),hotW=(hotN>=3&&hotN<=10)?'تسديدات':'تسديدة';
   const line93=quiet===hot?`<bdi>${quiet}</bdi> قعد أطول فترة من غير تسديدة، وفي نفس الوقت كان صاحب أعلى ضغط في 5 دقايق (${hotN} ${hotW}).`:`<bdi>${quiet}</bdi> قعد أطول فترة من غير ما يسدد، و<bdi>${hot}</bdi> كان صاحب أعلى ضغط في 5 دقايق (${hotN} ${hotW}).`;
   card('🌵 الجفاف والانفجار','<table style="margin-bottom:12px"><tr><th></th><th>تسديدات</th><th>أطول فترة من غير تسديدة</th><th>أعلى ضغط في 5 دقايق</th></tr>'+row93(hn,H93)+row93(an,A93)+'</table>'+
    `<div style="font-size:13px">${line93}</div>`+
    '<div class="mut" style="font-size:11px">محسوب من دقايق التسديدات الحقيقية في ESPN. الفترة الطويلة بتتحسب من صافرة البداية لأول تسديدة، وبين كل تسديدة واللي بعدها، ومن آخر تسديدة لنهاية الماتش.</div>');
  }}catch(e){console.error('drought93',e)}
 // v94 where the defence that lost got hurt: conceded shots by channel and by inside/outside the box
 try{const ty94=p=>((p.type&&p.type.type)||'');
  const g94={};g94[hn]=0;g94[an]=0;
  plays.forEach(p=>{const t=ty94(p);const isg=/^goal/.test(t)||t==='penalty---scored';
   if(!isg||/own/.test(t))return;const tm=p.team&&p.team.displayName;if(tm===hn||tm===an)g94[tm]++});
  const xr94=xgCalc(plays,hn,an);
  const loser94=g94[hn]<g94[an]?hn:g94[an]<g94[hn]?an:(xr94.a>xr94.h?hn:an);
  const att94=loser94===hn?an:hn;
  const rows94=[{ch:'يسار',in:{s:0,x:0},out:{s:0,x:0}},{ch:'وسط',in:{s:0,x:0},out:{s:0,x:0}},{ch:'يمين',in:{s:0,x:0},out:{s:0,x:0}}];
  const ch92=[];
  plays.forEach(p=>{const t=ty94(p);if(!/^(shot-|goal|penalty)/.test(t)||/own/.test(t))return;
   const tm=p.team&&p.team.displayName;if(tm!==att94)return;
   const x=p.fieldPositionX,y=p.fieldPositionY;if(x==null||y==null)return;
   const dx=Math.max(0.5,(100-x)*1.05),dy=(y-50)*0.68,d=Math.hypot(dx,dy);
   const r=rows94[y<35?0:y>65?2:1];const b=d<18?r.in:r.out;
   const q=xgCalc([p],tm,tm===hn?an:hn),v=q.h+q.a;b.s++;b.x+=v;
   ch92.push({m:(p.clock&&p.clock.displayValue)||'',v,isg:/^goal/.test(t),
    who:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||''})});
  const tot94=rows94.reduce((s2,r)=>s2+r.in.x+r.out.x,0);
  if(tot94>=0.8&&(rows94.reduce((s2,r)=>s2+r.in.s+r.out.s,0))>=4){
   const cell=(o)=>o.s?o.s+' ('+o.x.toFixed(2)+')':'—';
   const worst=rows94.map(r=>({ch:r.ch,zone:r.in.x>=r.out.x?'جوه المنطقة':'بره المنطقة',x:Math.max(r.in.x,r.out.x),s:(r.in.x>=r.out.x?r.in:r.out).s})).sort((a,b)=>b.x-a.x)[0];
   const share=Math.round(worst.x/tot94*100);
   const top=ch92.slice().sort((a,b)=>b.v-a.v).slice(0,2);
   card('🛡️ من وين اتضرب دفاع الخاسر','<table style="margin-bottom:12px"><tr><th>الجهة</th><th>جوه المنطقة</th><th>بره المنطقة</th></tr>'+
    rows94.map(r=>`<tr><td>${r.ch}</td><td>${cell(r.in)}</td><td>${cell(r.out)}</td></tr>`).join('')+'</table>'+
    `<div style="font-size:13px"><bdi>${loser94}</bdi> استقبل ${Math.round(tot94*100)/100} xG من <bdi>${att94}</bdi>، وأكبر مصدر كان من ناحية <b>${worst.ch}</b>، <b>${worst.zone}</b>: ${worst.s} تسديدة بـ${worst.x.toFixed(2)} xG (${share}% من الإجمالي).</div>`+
    (top.length?`<div style="font-size:13px;margin-top:6px">أخطر تسديدتين عليه: ${top.map(o=>`<bdi>${o.who||'؟'}</bdi> د ${o.m} — ${o.v.toFixed(2)} xG${o.isg?' ⚽':''}`).join(' • ')}</div>`:'')+
    window.NT16);
  }}catch(e){console.error('def94',e)}
 // v97 dominance index: one number for who actually controlled the match (xG, shots, possession)
 try{const xr97=xgCalc(plays,hn,an);
  const po97=[g(stH,'possessionPct'),g(stA,'possessionPct')];
  const sh97=[g(stH,'totalShots'),g(stA,'totalShots')];
  const xd97=xr97.h-xr97.a,sd97=sh97[0]-sh97[1],pd97=(po97[0]||50)-(po97[1]||50);
  if(xr97.h+xr97.a>=1&&sh97[0]+sh97[1]>=8){
   const idx97=0.55*Math.tanh(xd97/1.5)+0.25*Math.tanh(sd97/6)+0.2*Math.tanh(pd97/12);
   const hp=Math.round((idx97+1)/2*100),ap=100-hp;
   const lead=idx97>0?hn:an,abs=Math.abs(idx97);
   const verdict=abs<0.15?'الماتش كان متكافئ فعلاً':abs<0.45?('أفضلية واضحة لـ'+lead):('سيطرة كاملة لـ'+lead);
   card('⚖️ مؤشر السيطرة','<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin-bottom:8px"><i style="width:'+hp+'%;background:#38bdf8"></i><i style="width:'+ap+'%;background:#34d399"></i></div>'+
    `<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:10px"><span><bdi>${hn}</bdi> <b>${hp}%</b></span><span><bdi>${an}</bdi> <b>${ap}%</b></span></div>`+
    `<div style="font-size:13px">${verdict}.</div>`+
    `<div style="font-size:12px;margin-top:6px" class="mut">xG: ${xr97.h.toFixed(2)} ضد ${xr97.a.toFixed(2)} • تسديدات: ${sh97[0]} ضد ${sh97[1]} • استحواذ: ${po97[0]||'?'}% ضد ${po97[1]||'?'}%</div>`+
    window.NT35);
  }}catch(e){console.error('dom97',e)}
 // v98 defensive workload against outcome: how much defending each team did for each unit of danger conceded
 try{const D98=arr=>({tk:g(arr,'effectiveTackles')||0,tt:g(arr,'totalTackles')||0,it:g(arr,'interceptions')||0,cl:g(arr,'totalClearance')||0,bs:g(arr,'blockedShots')||0,sv:g(arr,'saves')||0});
  const h98=D98(stH),a98=D98(stA);
  const xr98=xgCalc(plays,hn,an);
  const acts98=o=>o.tk+o.it+o.cl+o.bs;
  const conc98=n=>n===hn?xr98.a:xr98.h;
  if(acts98(h98)+acts98(a98)>=10&&(xr98.h+xr98.a)>=0.8){
   const per98=(o,n)=>{const c=conc98(n);return c>0.05?acts98(o)/c:null};
   const row98=(n,o)=>{const pv=per98(o,n);
    return `<tr><td><bdi>${n}</bdi></td><td>${o.tk}/${o.tt}</td><td>${o.it}</td><td>${o.cl}</td><td>${o.bs}</td><td>${conc98(n).toFixed(2)}</td><td>${pv?pv.toFixed(0):'—'}</td></tr>`};
   const ah=acts98(h98),aa=acts98(a98),moreAct=ah>=aa?hn:an,lessXg=conc98(hn)<=conc98(an)?hn:an;
   const v98=`<bdi>${moreAct}</bdi> عمل أكتر إجراءات دفاعية (${Math.max(ah,aa)} ضد ${Math.min(ah,aa)})، و<bdi>${lessXg}</bdi> هو اللي استقبل أقل xG (${Math.min(conc98(hn),conc98(an)).toFixed(2)} ضد ${Math.max(conc98(hn),conc98(an)).toFixed(2)}).`;
   card('🛡️ الدفاع: شغل أكتر ولا نتيجة أحسن؟','<table style="margin-bottom:12px"><tr><th></th><th>تدخلات ناجحة</th><th>اعتراضات</th><th>تشتيت</th><th>كرات متصدية</th><th>xG استقبله</th><th>إجراء لكل 1 xG</th></tr>'+row98(hn,h98)+row98(an,a98)+'</table>'+
    (v98?`<div style="font-size:13px">${v98}</div>`:'')+
    window.NT2);
  }}catch(e){console.error('def98',e)}

 // v100 dependence: how much of a team's danger comes from one player
 try{const xr100=xgCalc(plays,hn,an);
  const pls100=Object.values(xr100.pl||{}).filter(o=>o.s>=1&&o.xg>0);
  if(pls100.length>=4&&(xr100.h+xr100.a)>=0.8){
   const st100=t=>{const L=pls100.filter(o=>o.tm===t).sort((a,b)=>b.xg-a.xg);
    const tot=L.reduce((s,o)=>s+o.xg,0);if(!tot||L.length<2)return null;
    const sh=L.map(o=>o.xg/tot);const hhi=sh.reduce((s,v)=>s+v*v,0);
    return {tot,top:L[0],topSh:sh[0],top2:(L[0].xg+L[1].xg)/tot,eff:hhi?1/hhi:0,goals:L.reduce((s,o)=>s+o.g,0),n:L.length}};
   const H100=st100(hn),A100=st100(an);
   if(H100&&A100){
    const pct100=v=>(v*100).toFixed(0)+'%';
    const r100=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
    const dep100=H100.topSh>=A100.topSh?{t:hn,s:H100,o:an,os:A100}:{t:an,s:A100,o:hn,os:H100};
    const half100=lim=>{const f=plays.filter(p=>{const q=String((p.clock&&p.clock.displayValue)||'0').match(/(\d+)/);return q&&lim(+q[1])});
     const x=xgCalc(f,hn,an);const out={};
     [hn,an].forEach(t=>{const L=Object.values(x.pl||{}).filter(o=>o.tm===t&&o.xg>0).sort((a,b)=>b.xg-a.xg);
      const tot=L.reduce((s,o)=>s+o.xg,0);out[t]=(tot>=0.15&&L.length)?{n:L[0].n,sh:L[0].xg/tot}:null});
     return out};
    const h1_100=half100(m=>m<=45),h2_100=half100(m=>m>45);
    const a1=h1_100[dep100.t],a2=h2_100[dep100.t];
    card('🎯 اعتماد الفريق على لاعب واحد',
     `<table style="margin-bottom:12px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
     r100('إجمالي xG (تقديري)',H100.tot.toFixed(2),A100.tot.toFixed(2))+
     r100('أكبر مساهم',`${H100.top.n} (${H100.top.xg.toFixed(2)})`,`${A100.top.n} (${A100.top.xg.toFixed(2)})`)+
     r100('نسبة أكبر مساهم',pct100(H100.topSh),pct100(A100.topSh))+
     r100('أفضل لاعبين مع بعض',pct100(H100.top2),pct100(A100.top2))+
     r100('عدد اللاعبين الفعليين',H100.eff.toFixed(1),A100.eff.toFixed(1))+
     r100('أهداف أكبر مساهم',`${H100.top.g} من ${H100.goals}`,`${A100.top.g} من ${A100.goals}`)+
     '</table>'+
     `<div style="font-size:13px;line-height:1.9">أكتر فريق معتمد على فرد: <bdi>${dep100.t}</bdi> — <b>${pct100(dep100.s.topSh)}</b> من خطورته من <b>${dep100.s.top.n}</b>، مقابل <b>${pct100(dep100.os.topSh)}</b> عند <bdi>${dep100.o}</bdi>.</div>`+
     `<div style="font-size:13px;margin-top:4px">${dep100.s.topSh>=0.45?'ده اعتماد واضح على رجل واحد، مش خطورة موزّعة.':(dep100.s.topSh>=0.3?'اعتماد ملحوظ: نص خطورة الفريق بيدور حواليه.':'مفيش فريق معتمد على رجل واحد في الماتش ده — الخطورة موزعة بين اللاعبين.')}</div>`+
     (dep100.s.topSh>=0.35?`<div style="font-size:13px;margin-top:4px">لو الخصم قفل <b>${dep100.s.top.n}</b> تمامًا، <bdi>${dep100.t}</bdi> كان هيخسر حوالي <b>${pct100(dep100.s.topSh)}</b> من خطورته (تقدير من الأرقام، مش حقيقة).</div>`:'')+
     (a1&&a2?`<div style="font-size:13px;margin-top:4px">والتوزيع اتغير بين الشوطين: في الأول <b>${a1.n}</b> كان ورا ${pct100(a1.sh)} من خطورة <bdi>${dep100.t}</bdi>، وفي التاني <b>${a2.n}</b> ورا ${pct100(a2.sh)}.</div>`:'')+
     window.NT9);
   }
  }}catch(e){console.error('conc100',e)}

 // v101 pressure sequences: consecutive shots by one team with no opponent shot in between
 try{const pm101=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const ty101=p=>((p.type&&p.type.type)||'');
  const sh101=plays.filter(p=>/^(shot-|goal)/.test(ty101(p))&&!/own/.test(ty101(p))).map(p=>{
    const tm=p.team&&p.team.displayName;const q=xgCalc([p],hn,an);
    const ath=p.participants&&p.participants[0]&&p.participants[0].athlete;
    return {t:tm,m:pm101(p.clock&&p.clock.displayValue),xg:q.h+q.a,g:/^goal/.test(ty101(p))?1:0,n:(ath&&ath.displayName)||''}})
   .filter(o=>(o.t===hn||o.t===an)).sort((a,b)=>a.m-b.m);
  if(sh101.length>=10){
   const runs101=[];let cur=null;
   sh101.forEach(o=>{if(cur&&cur.t===o.t&&(o.m-cur.end)<=3){cur.k++;cur.xg+=o.xg;cur.g+=o.g;cur.end=o.m}else{cur={t:o.t,k:1,xg:o.xg,g:o.g,start:o.m,end:o.m};runs101.push(cur)}});
   const agg101=t=>{const R=runs101.filter(r=>r.t===t);const tot=R.reduce((s,r)=>s+r.xg,0);
    const long3=R.filter(r=>r.k>=3);const xg3=long3.reduce((s,r)=>s+r.xg,0);
    const best=R.slice().sort((a,b)=>b.xg-a.xg)[0];
    const longest=R.slice().sort((a,b)=>(b.k-a.k)||(b.xg-a.xg))[0];
    return {tot,runs:R.length,long3:long3.length,xg3,share:tot>0?xg3/tot:0,best,longest,
      avg:R.length?sh101.filter(o=>o.t===t).length/R.length:0}};
   const A101=agg101(hn),B101=agg101(an);
   const pct101=v=>(v*100).toFixed(0)+'%';
   const r101=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
   const span=r=>r.start===r.end?`الدقيقة ${r.start}`:`من الدقيقة ${r.start} لـ ${r.end}`;
   const bA=A101.best,bB=B101.best;
   const killer=(bA&&bB&&Math.max(bA.k,bB.k)>=3)?(bA.xg>=bB.xg?{t:hn,r:bA,o:an}:{t:an,r:bB,o:hn}):null;
   card('🔗 سلاسل الضغط: مين كان بيسدد ورا بعض',
    `<table style="margin-bottom:12px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
    r101('عدد السلاسل',A101.runs,B101.runs)+
    r101('متوسط تسديدات في السلسلة',A101.avg.toFixed(1),B101.avg.toFixed(1))+
    r101('أطول سلسلة',`${A101.longest?A101.longest.k+' تسديدة':'-'}`,B101?`${B101.longest?B101.longest.k+' تسديدة':'-'}`:'-')+
    r101('سلاسل 3 تسديدات أو أكتر',A101.long3,B101.long3)+
    r101('xG جوه السلاسل الطويلة',A101.xg3.toFixed(2),B101.xg3.toFixed(2))+
    r101('نسبة الخطورة من السلاسل الطويلة',pct101(A101.share),pct101(B101.share))+
    '</table>'+
    (killer?`<div style="font-size:13px;line-height:1.9">أخطر سلسلة في الماتش: <bdi>${killer.t}</bdi> — <b>${killer.r.k}</b> ${killer.r.k===1?'تسديدة':'تسديدات'} ورا بعض (${span(killer.r)}) بـ<b>${killer.r.xg.toFixed(2)}</b> xG${killer.r.g?`، منها ${killer.r.g} ${killer.r.g===1?'هدف':'أهداف'}`:''}.</div>`:'')+
    (A101.longest&&B101.longest?`<div style="font-size:13px;margin-top:4px">أطول سلسلة: <bdi>${A101.longest.k>=B101.longest.k?hn:an}</bdi> بـ${Math.max(A101.longest.k,B101.longest.k)} تسديدة من غير ما الخصم يسدد في النص.</div>`:'')+
    `<div style="font-size:13px;margin-top:4px">${A101.share>=0.5||B101.share>=0.5?`الخطورة كانت بتيجي في موجات: <bdi>${A101.share>=B101.share?hn:an}</bdi> ${pct101(Math.max(A101.share,B101.share))} من خطورته جوه سلاسل 3 تسديدات أو أكتر، يعني كان بيسدد في دفعات مش مرة واحدة.`:'الخطورة كانت متفرقة: الفريقين مش بيعملوا سلاسل تسديد طويلة، كل فرصة جاية لوحدها.'}</div>`+
    window.NT10);
  }}catch(e){console.error('seq101',e)}

 // v102 season pace: where the current points-per-game rate takes each team by the end of the season
 try{const G=(s.standings&&s.standings.groups&&s.standings.groups[0]&&s.standings.groups[0].standings&&s.standings.groups[0].standings.entries)||[];
  const nm102=e=>typeof e.team=='string'?e.team:(e.team&&e.team.displayName);
  const gv102=(e,n)=>{const x=(e.stats||[]).find(y=>y.name===n);if(!x)return NaN;return parseFloat(String(x.value!=null?x.value:x.displayValue).replace(/[^0-9.-]/g,''))};
  const T102=G.map(e=>({n:nm102(e),pts:gv102(e,'points'),gp:gv102(e,'gamesPlayed'),gd:gv102(e,'pointDifferential')}))
   .filter(o=>o.n&&isFinite(o.pts)&&isFinite(o.gp)&&o.gp>0);
  if(T102.length>=6){
   const tot102=2*(T102.length-1);
   T102.forEach(o=>{o.ppg=o.pts/o.gp;o.proj=o.ppg*tot102});
   const S102=T102.slice().sort((a,b)=>(b.proj-a.proj)||((b.gd||0)-(a.gd||0)));
   S102.forEach((o,i)=>{o.pr=i+1});
   const X102=T102.find(o=>o.n===hn),Y102=T102.find(o=>o.n===an);
   if(X102&&Y102){
    const r102=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
    const gap102=Math.abs(X102.proj-Y102.proj);
    card('📈 لو الدوري كمل بنفس المعدل',
     `<table style="margin-bottom:12px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
     r102('النقاط الحالية',X102.pts,Y102.pts)+
     r102('المعدل لكل ماتش',X102.ppg.toFixed(2),Y102.ppg.toFixed(2))+
     r102('متوقع آخر الموسم',X102.proj.toFixed(0),Y102.proj.toFixed(0))+
     r102('المركز المتوقع',`${X102.pr} من ${T102.length}`,`${Y102.pr} من ${T102.length}`)+
     '</table>'+
     `<div style="font-size:13px;line-height:1.9">لو الاتنين كمّلوا بنفس معدل النقاط: <bdi>${hn}</bdi> في طريقه لحوالي <b>${X102.proj.toFixed(0)}</b> نقطة في آخر الموسم (المركز ${X102.pr} من ${T102.length})، و<bdi>${an}</bdi> لحوالي <b>${Y102.proj.toFixed(0)}</b> نقطة (المركز ${Y102.pr}).</div>`+
     (gap102<8?`<div style="font-size:13px;margin-top:4px">الفرق بينهم في التوقع ${gap102.toFixed(0)} نقطة بس — يعني الترتيب بينهم لسه مفتوح على آخر الموسم.</div>`:'')+
     (Math.min(X102.gp,Y102.gp)<10?`<div style="font-size:13px;margin-top:4px">خد بالك: ${X102.gp<=Y102.gp?hn:an} لعب ${Math.min(X102.gp,Y102.gp)} ماتش بس، والمعدل في أول الموسم بيتغير بسرعة.</div>`:'')+
     (Math.max(X102.proj,Y102.proj)>95?`<div style="font-size:13px;margin-top:4px">المعدل الحالي أعلى من أي موسم كامل تقريبًا، فالرقم ده سقف نظري مش توقع واقعي.</div>`:'')+
     window.NT15);
   }
  }}catch(e){console.error('pace102',e)}

 // v103 repeated spots: which players keep shooting from the same patch of the pitch
 try{const zn103=(x,y)=>{const d=x>=84?'جوه المنطقة':(x>=72?'على حدود المنطقة':'من بره');const sd=y<34?'على اليمين':(y>66?'على الشمال':'في النص');return d+' '+sd};
  const ty103=p=>((p.type&&p.type.type)||'');
  const sh103=plays.filter(p=>/^(shot-|goal)/.test(ty103(p))&&!/own/.test(ty103(p))&&p.fieldPositionX!=null&&p.fieldPositionY!=null).map(p=>{
   const ath=p.participants&&p.participants[0]&&p.participants[0].athlete;const q=xgCalc([p],hn,an);
   return {n:(ath&&ath.displayName)||'',t:(p.team&&p.team.displayName)||'',z:zn103(+p.fieldPositionX,+p.fieldPositionY),xg:q.h+q.a}})
   .filter(o=>o.n&&(o.t===hn||o.t===an));
  if(sh103.length>=12){
   const by103={};
   sh103.forEach(o=>{const k=o.t+'|'+o.n;const e=by103[k]||(by103[k]={n:o.n,t:o.t,tot:0,xg:0,z:{}});e.tot++;e.xg+=o.xg;e.z[o.z]=(e.z[o.z]||0)+1});
   const rows103=Object.values(by103).map(e=>{let bz='',bn=0;Object.keys(e.z).forEach(z=>{if(e.z[z]>bn){bn=e.z[z];bz=z}});return {...e,bz,bn}})
    .filter(e=>e.tot>=3&&e.bn>=2).sort((a,b)=>(b.bn/b.tot-a.bn/a.tot)||(b.bn-a.bn)||(b.xg-a.xg));
   const team103=t=>{const L=sh103.filter(o=>o.t===t);const z={};L.forEach(o=>{z[o.z]=(z[o.z]||0)+1});
    let bz='',bn=0;Object.keys(z).forEach(k=>{if(z[k]>bn){bn=z[k];bz=k}});return {tot:L.length,bz,bn,sh:L.length?bn/L.length:0}};
   const TH103=team103(hn),TA103=team103(an);
   const r103=e=>`<tr><td>${e.n}</td><td class="mut">${e.t}</td><td>${e.tot}</td><td class="mut">${e.bz}</td><td>${e.bn} (${Math.round(e.bn/e.tot*100)}%)</td></tr>`;
   const top103=rows103.slice(0,6);
   const best103=top103[0];
   const pct103=v=>(v*100).toFixed(0)+'%';
   card('🎯 نفس البقعة: مين بيسدد من نفس المكان',
    (top103.length?`<table style="margin-bottom:12px"><tr><th>لاعب</th><th>فريق</th><th>تسديدات</th><th>أكتر بقعة</th><th>منها</th></tr>`+top103.map(r103).join('')+'</table>':'')+
    (best103?`<div style="font-size:13px;line-height:1.9">أكتر واحد بيكرر نفس البقعة: <b>${best103.n}</b> (<bdi>${best103.t}</bdi>) — <b>${best103.bn}</b> من ${best103.tot} تسديدة ${best103.bz}، يعني الفريق بيوصله نفس النوع من الكرات.</div>`:'')+
    `<div style="font-size:13px;margin-top:4px">على مستوى الفريق: <bdi>${hn}</bdi> ${pct103(TH103.sh)} من تسديداته من بقعة واحدة (${TH103.bz})، و<bdi>${an}</bdi> ${pct103(TA103.sh)} (${TA103.bz}).</div>`+
    `<div style="font-size:13px;margin-top:4px">${Math.max(TH103.sh,TA103.sh)>=0.35?'ده تكرار واضح: دفاع الخصم عارف الكرة جاية من فين.':'التسديدات متوزعة على أكتر من بقعة، مفيش نمط واحد واضح.'}</div>`+
    window.NT14);
  }}catch(e){console.error('zone103',e)}
 // v110 foul map: where each team breaks play, and what those fouls cost
 try{const ty110=p=>((p.type&&p.type.type)||'');const tmf110=p=>(p.team&&p.team.displayName)||'';
  const seq110=plays.filter(p=>p.clock&&p.clock.value!=null).slice().sort((a,b)=>a.clock.value-b.clock.value);
  const f110=t=>{const rows=[];seq110.forEach((p,i)=>{if(ty110(p)==='foul'&&tmf110(p)===t)rows.push({p:p,i:i})});
   const xs=rows.map(o=>o.p.fieldPositionX).filter(v=>v!=null);
   const z=lo=>rows.filter(o=>o.p.fieldPositionX!=null&&lo(o.p.fieldPositionX)).length;
   let cost=0;const other=t===hn?an:hn;
   rows.forEach(o=>{const t0=o.p.clock.value;for(let j=o.i+1;j<seq110.length;j++){const q=seq110[j];if(q.clock.value-t0>90)break;if(tmf110(q)===other&&/^(shot-|goal|penalty)/.test(ty110(q))){cost++;break}}});
   return {n:rows.length,known:xs.length,mean:xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:null,
     own:z(v=>v<33),mid:z(v=>v>=33&&v<=66),fin:z(v=>v>66),box:z(v=>v<28),cost:cost};
  };
  const Hf=f110(hn),Af=f110(an);
  if(Hf.n+Af.n>=6&&Hf.known+Af.known>=4){
   const pct110=(v,t)=>t?Math.round(v/t*100)+'%':'—';
   const zone110=(lab,c,tot,col)=>`<div style="display:flex;align-items:center;gap:6px;font-size:12px;margin:3px 0"><span style="width:118px;white-space:nowrap">${lab}</span><div style="flex:1;background:#1e293b;height:8px;border-radius:4px"><div style="width:${tot?c/tot*100:0}%;background:${col};height:8px;border-radius:4px"></div></div><b style="width:52px;text-align:left;white-space:nowrap">${c} <span class="mut">${tot?'('+Math.round(c/tot*100)+'%)':''}</span></b></div>`;
   const blk110=(n,s)=>`<div style="margin:10px 0 2px"><div style="font-size:13px;font-weight:700;margin-bottom:2px">${n} <span class="mut" style="font-weight:400">(${s.n} خطأ)</span></div>`+
     zone110('في تلتهم الدفاعي',s.own,s.known,'#38bdf8')+zone110('في النص',s.mid,s.known,'#94a3b8')+zone110('في تلت الخصم',s.fin,s.known,'#f97316')+`</div>`;
   const r110=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
   const dmean=(Hf.mean!=null&&Af.mean!=null)?Math.abs(Hf.mean-Af.mean):0;
   const deeper=(dmean>=5)?(Hf.mean<Af.mean?{n:hn,x:Hf.mean,o:an,ox:Af.mean}:{n:an,x:Af.mean,o:hn,ox:Hf.mean}):null;
   const costT=Hf.cost===Af.cost?null:(Hf.cost>Af.cost?{n:hn,c:Hf.cost,s:Hf,t:Af.cost,os:Af}:{n:an,c:Af.cost,s:Af,t:Hf.cost,os:Hf});
   card('🧯 خريطة الأخطاء: فين بيكسر اللعب وقد إيه كلّفته',
    `<table style="margin-bottom:10px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
    r110('عدد الأخطاء',Hf.n,Af.n)+
    r110('قرب مرماهم (أقل من ~30 متر)',Hf.box,Af.box)+
    r110('متوسط مكان الخطأ',Hf.mean!=null?Hf.mean.toFixed(0)+'% من ملعبهم':'—',Af.mean!=null?Af.mean.toFixed(0)+'% من ملعبهم':'—')+
    r110('كلّفت فرصة للخصم',`${Hf.cost} من ${Hf.n} (${pct110(Hf.cost,Hf.n)})`,`${Af.cost} من ${Af.n} (${pct110(Af.cost,Af.n)})`)+
    '</table>'+
    blk110(hn,Hf)+blk110(an,Af)+
    (deeper?`<div style="font-size:13px;line-height:1.9;margin-top:8px">أخطاء <bdi>${deeper.n}</bdi> بتيجي أقرب لمرماها (متوسط <b>${deeper.x.toFixed(0)}%</b> من ملعبهم مقابل <b>${deeper.ox.toFixed(0)}%</b> لـ<bdi>${deeper.o}</bdi>) — يعني بيدافعوا بضغط أقل وصبر أقل في المنطقة الخطرة.</div>`:'')+
    (costT?`<div style="font-size:13px;margin-top:4px">أخطاء <bdi>${costT.n}</bdi> اتحولت لتسديدة للخصم <b>${costT.c}</b> مرة (${pct110(costT.c,costT.s.n)}) مقابل <b>${costT.t}</b> مرة (${pct110(costT.t,costT.os.n)}) لـ<bdi>${costT.os===Hf?hn:an}</bdi>.</div>`:'')+
    ((Hf.box>=5||Af.box>=5)?`<div style="font-size:13px;margin-top:4px">عدد الأخطاء القريبة من مرمى <bdi>${Hf.box>=Af.box?hn:an}</bdi> (<b>${Math.max(Hf.box,Af.box)}</b>) معناه كرات ثابتة خطيرة متكررة في منطقة الخطر.</div>`:'')+
    (dmean>0&&dmean<5?`<div style="font-size:13px;margin-top:4px">مكان الأخطاء متقارب بين الفريقين (الفرق <b>${dmean.toFixed(0)}</b> نقطة بس)، فمفيش فرق حقيقي في مكان التدخل.</div>`:'')+
    `<div class="mut" style="font-size:11px;margin-top:6px">مكان الخطأ من إحداثيات ESPN محسوبة على مرمى الفريق اللي غلط (0% = مرماهم، 100% = مرمى الخصم). عدد الأخطاء ده اللي ESPN سجلته (حوالي 6 لـ12 لكل فريق) وممكن يكون أقل من إحصائيات مصادر تانية. «كلّفت فرصة» = تسديدة للخصم في الـ90 ثانية اللي بعد الخطأ — ده ارتباط زمني مش إثبات إن الهدف جاي منه، ومش كل خطأ بيوصله تسديدة في الفترة دي.</div>`)
  }
 }catch(e){console.error('foul110',e)}

 // v111 player-level fouls: who breaks play, who gets kicked
 try{const rs111=(s.rosters||[]).map(t=>{const nm=t.team&&t.team.displayName;if(nm!==hn&&nm!==an)return null;
   const ps=[];(t.roster||[]).forEach(p=>{const st={};((p.stats)||[]).forEach(x=>{st[x.name]=x.displayValue});
    const gi=k=>{const v=parseFloat(st[k]);return isNaN(v)?0:v};
    const name=(p.athlete&&p.athlete.displayName)||'';
    const fc=gi('foulsCommitted'),fs=gi('foulsSuffered'),yc=gi('yellowCards'),rc=gi('redCards');
    if(name&&(fc||fs))ps.push({n:name,fc:fc,fs:fs,yc:yc,rc:rc});});
   return {t:nm,ps:ps}}).filter(Boolean);
  if(rs111.length===2&&(rs111[0].ps.length+rs111[1].ps.length)>=5){
   const XG111=xgCalc(plays,hn,an).pl;
   const nrm111=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
   const xgOf111=n=>{const k=nrm111(n),kl=k.split(' ').slice(-1)[0];let hit=null,rank=0;
    Object.keys(XG111).forEach(kk=>{const a=nrm111(kk),al=a.split(' ').slice(-1)[0];
     if(a===k&&rank<9){hit=XG111[kk];rank=9}else if(kl&&al===kl&&rank<5){hit=XG111[kk];rank=5}});
    return hit};
   const tg111=(t,k)=>rs111.find(r=>r.t===t).ps.slice().sort((a,b)=>b[k]-a[k])[0]||null;
   const sum111=(t,k)=>rs111.find(r=>r.t===t).ps.reduce((a,b)=>a+b[k],0);
   const line111=p=>`<div style="font-size:12.5px;margin:3px 0"><bdi>${p.n}</bdi> <span class="mut">— أخطاء <b>${p.fc}</b> • اتعمل عليه <b>${p.fs}</b></span>${p.yc?' 🟨'.repeat(Math.min(2,p.yc)):''}${p.rc?' 🟥':''}</div>`;
   const side111=t=>{const ps=rs111.find(r=>r.t===t).ps.filter(p=>(p.fc+p.fs)>=2).sort((a,b)=>(b.fc+b.fs)-(a.fc+a.fs)).slice(0,5);return ps.length?ps.map(line111).join(''):'<div class="mut" style="font-size:12px">مفيش لاعب اتكرر اسمه في الأخطاء أكتر من مرة.</div>'};
   const r111=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
   const Hf1=tg111(hn,'fc'),Af1=tg111(an,'fc'),Hf2=tg111(hn,'fs'),Af2=tg111(an,'fs');
   const totH=sum111(hn,'fc'),totA=sum111(an,'fc');
   const risky=[];
   rs111.forEach(r=>r.ps.forEach(p=>{if(p.fc>=2&&p.yc>=1)risky.push({n:p.n,t:r.t,fc:p.fc,yc:p.yc})}));
   const cross=(t,p)=>{if(!p||!p.n)return '';const xg=xgOf111(p.n);const top=Object.values(XG111).filter(o=>o.tm===t).sort((a,b)=>b.xg-a.xg);
    const idx=xg?top.findIndex(o=>o.n===xg.n):-1;
    if(xg&&idx>=0&&idx<3&&xg.s>=2)return `<div style="font-size:13px;margin-top:4px">الخصم بيراقب <bdi>${p.n}</bdi> بقوة: اتعمل عليه <b>${arPh(p.fs,'مرة','مرتين','مرات')}</b>، وهو من أخطر 3 لاعبين في <bdi>${t}</bdi> (xG تقديري <b>${xg.xg.toFixed(2)}</b> من ${xg.s} تسديدة).</div>`;
    if(xg&&idx>=3)return `<div style="font-size:13px;margin-top:4px">أكتر واحد بيتكسر عليه في <bdi>${t}</bdi> هو <bdi>${p.n}</bdi> (${arPh(p.fs,'مرة','مرتين','مرات')})، ومش من أخطر اللاعبين في فريقه (xG تقديري ${xg.xg.toFixed(2)}) — الأخطاء عليه غالباً صراع عادي مش رقابة على مهاجم.</div>`;
    return `<div style="font-size:13px;margin-top:4px">أكتر واحد بيتكسر عليه في <bdi>${t}</bdi> هو <bdi>${p.n}</bdi> (${arPh(p.fs,'مرة','مرتين','مرات')}).</div>`};
   card('🎯 الأخطاء على مستوى اللاعب: مين بيكسر ومين بيتكسر عليه',
    `<table style="margin-bottom:10px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
    r111('إجمالي أخطاء الفريق',totH,totA)+
    r111('أكتر لاعب بيعمل أخطاء',Hf1?`${Hf1.n} (${Hf1.fc})`:'—',Af1?`${Af1.n} (${Af1.fc})`:'—')+
    r111('أكتر لاعب بيتكسر عليه',Hf2?`${Hf2.n} (${Hf2.fs})`:'—',Af2?`${Af2.n} (${Af2.fs})`:'—')+
    r111('لاعبين دخلوا في الأخطاء',rs111.find(r=>r.t===hn).ps.filter(p=>p.fc||p.fs).length,rs111.find(r=>r.t===an).ps.filter(p=>p.fc||p.fs).length)+
    '</table>'+
    `<div style="font-size:13px;font-weight:700;margin:2px 0">${hn} <span class="mut" style="font-weight:400;font-size:11px">(اللاعبين اللي اتكرروا في الأخطاء)</span></div>`+side111(hn)+
    `<div style="font-size:13px;font-weight:700;margin:8px 0 2px">${an} <span class="mut" style="font-weight:400;font-size:11px">(اللاعبين اللي اتكرروا في الأخطاء)</span></div>`+side111(an)+
    cross(hn,Hf2)+cross(an,Af2)+
    (risky.length?`<div style="font-size:13px;margin-top:6px">⚠️ على وش إنذار تاني: ${risky.map(p=>`<bdi>${p.n}</bdi> (${p.fc} أخطاء + ${p.yc} إنذار)`).join(' • ')}</div>`:'')+
    `<div class="mut" style="font-size:11px;margin-top:6px">الأرقام دي من إحصائيات ESPN لكل لاعب (أخطاء اتعملت وأخطاء اتعملت عليه)، ومجموعها بيساوي إجمالي الفريق في boxscore. الأخطاء على اللاعب بتتحسب من سجل الماتش نفسه، فممكن تكون أقل من إحصائية تانية. ربط الأخطاء بخطورة اللاعب تقدير من أرقام الماتش مش تقرير رسمي.</div>`)
  }
 }catch(e){console.error('plf111',e)}

 // v112 table luck: actual points vs what the goals-for/against ratio deserves (on demand, one extra fetch)
 try{
  const inL112=!!(s.standings&&s.standings.groups&&s.standings.groups[0]);
  if(inL112){
   card('🍀 حظ الفريقين في الجدول: نقاطهم مقابل اللي أهدافهم تستحقها',
    `<div style="font-size:13px;line-height:1.9">بحسب نقاط «مستحقة» من أهداف كل فريق في الدوري (له وعليه) وأقارنها بنقاطه الفعلية — يعني مين بياخد أكتر من حقه ومين النتايج ظلمته.</div>`+
    `<div style="margin-top:8px"><button onclick="luck112()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">احسب حظ الفريقين في الدوري</button></div>`+
    `<div id="luck112" style="margin-top:8px"></div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">الحساب بيجيب جدول الدوري من ESPN لما تدوس (طلب واحد صغير). التقدير مني: نسبة الأهداف لبعضها بأس 1.7 متظبطة على متوسط نقاط الدوري، ومابيعرفش قوة المنافسين ولا الإصابات.</div>`)
   const LG112=(s.header&&s.header.league&&s.header.league.slug)||S.lg;
   window.luck112=async function(){const el=document.getElementById('luck112');if(!el)return;
    if(el.getAttribute('data-done'))return; el.innerHTML='<div class="mut" style="font-size:12px">بحسب...</div>';
    try{const d=await J(`https://site.api.espn.com/apis/v2/sports/soccer/${LG112}/standings`);
     const G=(d.children&&d.children[0]&&d.children[0].standings&&d.children[0].standings.entries)||[];
     const nm=e=>typeof e.team=='string'?e.team:(e.team&&e.team.displayName);
     const gv=(e,n)=>{const x=(e.stats||[]).find(y=>y.name===n);if(!x)return NaN;return parseFloat(String(x.value!=null?x.value:x.displayValue).replace(/[^0-9.-]/g,''))};
     const k=1.7;
     const raw=G.map(e=>{const gp=gv(e,'gamesPlayed'),pts=gv(e,'points'),gf=gv(e,'pointsFor'),ga=gv(e,'pointsAgainst');
      if(!isFinite(gp)||!isFinite(pts)||!isFinite(gf)||!isFinite(ga)||gp<5||(gf+ga)<3)return null;
      const r=Math.pow(gf,k)/(Math.pow(gf,k)+Math.pow(ga,k));return {n:nm(e),gp:gp,pts:pts,gf:gf,ga:ga,r:r}}).filter(Boolean);
     if(raw.length<6){el.innerHTML='<div class="mut" style="font-size:12px">جدول الدوري مش كامل من ESPN، فالحساب مش موثوق.</div>';return}
     const avgR=raw.reduce((a,o)=>a+o.r,0)/raw.length, avgP=raw.reduce((a,o)=>a+o.pts,0)/raw.reduce((a,o)=>a+o.gp,0);
     const T=raw.map(o=>{const xp=o.gp*avgP*(o.r/avgR);return {n:o.n,gp:o.gp,pts:o.pts,gf:o.gf,ga:o.ga,xp:xp,d:o.pts-xp}});
     const pick=n=>T.find(o=>o.n===n)||T.find(o=>n&&o.n&&(o.n.indexOf(n)>=0||n.indexOf(o.n)>=0));
     const H=pick(hn),A=pick(an);
     if(!H||!A){el.innerHTML='<div class="mut" style="font-size:12px">مش لاقي الفريقين في جدول الدوري ده.</div>';return}
     const sorted=T.slice().sort((a,b)=>b.d-a.d), rk=o=>sorted.findIndex(x=>x.n===o.n)+1;
     const sg=v=>(v>=0?'+':'')+v.toFixed(0);
     const who=(H.d>A.d?{s:H,o:A}:{s:A,o:H}), gap=Math.abs(H.d-A.d);
     const over=(H.d>=A.d?{s:H,o:A}:{s:A,o:H});
     const verdict=(Math.abs(H.d)<1.5&&Math.abs(A.d)<1.5)
       ? `الاتنين قريبين من اللي أهدافهم تستحقها (الفرق ${Math.abs(H.d-A.d).toFixed(0)} نقطة بس)، فمفيش حظ واضح في الجدول.`
       : (H.d>0&&A.d>0)
        ? (Math.abs(H.d-A.d)<0.5
            ? `الاتنين بياخدوا أكتر من اللي أهدافهم تستحقها بنفس الفارق تقريباً (<b>+${Math.abs(H.d).toFixed(0)}</b> نقطة لكل واحد).`
            : `الاتنين بياخدوا أكتر من اللي أهدافهم تستحقها، و<bdi>${over.s.n}</bdi> أكترهم (<b>+${Math.abs(over.s.d).toFixed(0)}</b> نقطة) مقابل <b>+${Math.abs(over.o.d).toFixed(0)}</b> لـ<bdi>${over.o.n}</bdi>.`)
        : (H.d<0&&A.d<0)
         ? `الاتنين بياخدوا أقل من اللي أهدافهم تستحقها: <bdi>${hn}</bdi> <b>${sg(H.d)}</b> و<bdi>${an}</bdi> <b>${sg(A.d)}</b> — يعني نتايجهم أقل من أهدافهم، وأقربهم للاستحقاق <bdi>${over.s.n}</bdi>.`
         : `<bdi>${over.s.n}</bdi> بياخد نقاط أكتر من اللي أهدافه تستحقها بفارق <b>${Math.abs(over.s.d).toFixed(0)}</b> نقطة، و<bdi>${over.o.n}</bdi> <b>${sg(over.o.d)}</b> — يعني نتايجه أقل من أهدافه.`;
     el.innerHTML=`<table style="margin-bottom:10px"><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
      `<tr><td class="mut">ماتشات</td><td><b>${H.gp}</b></td><td><b>${A.gp}</b></td></tr>`+
      `<tr><td class="mut">أهداف له / عليه</td><td><b>${H.gf} / ${H.ga}</b></td><td><b>${A.gf} / ${A.ga}</b></td></tr>`+
      `<tr><td class="mut">النقاط الفعلية</td><td><b>${H.pts}</b></td><td><b>${A.pts}</b></td></tr>`+
      `<tr><td class="mut">نقاط متوقعة من الأهداف</td><td><b>${H.xp.toFixed(0)}</b></td><td><b>${A.xp.toFixed(0)}</b></td></tr>`+
      `<tr><td class="mut">الفرق (حظ / فعالية)</td><td><b>${sg(H.d)}</b></td><td><b>${sg(A.d)}</b></td></tr></table>`+
      `<div style="font-size:13px;line-height:1.9">${verdict}</div>`+
      `<div style="font-size:13px;margin-top:4px">في الدوري كله: <bdi>${sorted[0].n}</bdi> أكتر فريق بياخد أكتر من حقه (<b>${sg(sorted[0].d)}</b>)، و<bdi>${sorted[sorted.length-1].n}</bdi> أكتر واحد ظلمته النتايج (<b>${sg(sorted[sorted.length-1].d)}</b>). ترتيبهم هنا: <bdi>${hn}</bdi> رقم <b>${rk(H)}</b> من ${T.length}، و<bdi>${an}</bdi> رقم <b>${rk(A)}</b>.</div>`;
     el.setAttribute('data-done','1');
    }catch(e){el.innerHTML='<div class="mut" style="font-size:12px">جدول الدوري مش متاح للدوري ده من ESPN.</div>'}
   };
  }
 }catch(e){console.error('luck112',e)}

 // v113 data quality: what the numbers are built on, and what is missing
 try{const ty113=p=>((p.type&&p.type.type)||'');
  const pl113=plays||[];
  const sh113=pl113.filter(p=>/^(shot-|goal|penalty)/.test(ty113(p))&&!/own/.test(ty113(p)));
  const shx113=sh113.filter(p=>p.fieldPositionX!=null&&p.fieldPositionY!=null);
  const gl113=pl113.filter(p=>/^goal/.test(ty113(p))||ty113(p)=='penalty---scored');
  const glx113=gl113.filter(p=>p.fieldPositionX!=null);
  const com113=(s.commentary||[]).length;
  const ros113=(s.rosters||[]).filter(t=>t.roster&&t.roster.length).length;
  const box113=(s.boxscore&&s.boxscore.teams||[]).filter(t=>t.statistics&&t.statistics.length).length;
  const st113=!!(s.standings&&s.standings.groups&&s.standings.groups[0]);
  const pct113=(a,b)=>b?Math.round(a/b*100)+'%':'—';
  const ok=v=>v?'<b style="color:#35d07f">متاح</b>':'<b style="color:#f59e0b">ناقص</b>';
  const r113=(k,a,b)=>`<tr><td class="mut">${k}</td><td><b>${a}</b></td><td>${b}</td></tr>`;
  card('🔍 جودة البيانات: الأرقام دي مبنية على إيه',
   `<table style="margin-bottom:10px"><tr><th>البند</th><th>القيمة</th><th>الحالة</th></tr>`+
   r113('أحداث الماتش',pl113.length,pl113.length?'<b style="color:#35d07f">متاح</b>':'<b style="color:#f59e0b">ناقص</b>')+
   r113('أحداث بمكان على الملعب',`${pl113.filter(p=>p.fieldPositionX!=null).length} (${pct113(pl113.filter(p=>p.fieldPositionX!=null).length,pl113.length)})`,ok(pl113.filter(p=>p.fieldPositionX!=null).length>=10))+
   r113('تسديدات',sh113.length,ok(sh113.length>=3))+
   r113('تسديدات بإحداثيات',`${shx113.length} (${pct113(shx113.length,sh113.length)})`,ok(shx113.length>=3))+
   r113('أهداف',gl113.length,ok(gl113.length>0))+
   r113('أهداف بإحداثيات',glx113.length,ok(glx113.length===gl113.length))+
   r113('إحصائيات الفريقين',box113?'الاتنين':'—',ok(box113===2))+
   r113('تشكيلات اللاعبين',ros113?'الاتنين':'—',ok(ros113===2))+
   r113('جدول الدوري',st113?'متاح':'—',ok(st113))+
   '</table>'+
   `<div style="font-size:13px;line-height:1.9">${shx113.length<sh113.length?`${sh113.length-shx113.length} تسديدة من غير إحداثيات، فالكروت اللي بتحسب مكان أو مسافة التسديدة بتحسب <b>${shx113.length}</b> بس من <b>${sh113.length}</b> — والنسب جواها بتتحسب على اللي عندها إحداثيات.`:'كل التسديدات عندها إحداثيات، فكروت المسافة والزاوية والخرايط شغالة على الماتش كله.'}</div>`+
   `<div style="font-size:13px;margin-top:4px">${ros113<2?'مفيش تشكيلات كاملة من ESPN للماتش ده، فكروت اللاعبين والحراس بتظهر ناقصة أو مش بتظهر.':'كروت اللاعبين (أخطاء، حراس، أفضل لاعبين) مبنية على تشكيلات ESPN وإحصائيات كل لاعب.'}</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">ده مش تقييم للدقة، ده بيان بالمصادر: كل رقم في الصفحة إما حدث حقيقي من ESPN أو حساب مني على الأحداث دي. الأرقام اللي من عندي مكتوب عليها «تقدير» في كارت كل واحد. مفيش هنا أي بيانات من مصدر مدفوع.</div>`)
 }catch(e){console.error('dq113',e)}

 // v114 this match vs each team's season rate (on demand, shares the league table cache with v112)
 try{const LG114=(s.header&&s.header.league&&s.header.league.slug)||S.lg;
  const gH114=num(sH103),gA114=num(sA103);
  if(state!=='pre'&&isFinite(gH114)&&isFinite(gA114)){
   card('📊 الماتش ده مقابل معدل كل فريق في الموسم',
    `<div style="font-size:13px;line-height:1.9">بيقارن أهداف الماتش بمعدل كل فريق في الدوري (أهداف له وعليه لكل ماتش) — يعني الفريق سجل أكتر ولا أقل من اللي بيعمله عادةً، واستقبل أكتر ولا أقل.</div>`+
    `<div style="margin-top:8px"><button onclick="rate114()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">احسب معدلات الموسم</button></div>`+
    `<div id="rate114" style="margin-top:8px"></div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">المعدلات من جدول الدوري على ESPN وقت الضغط (أهداف لكل ماتش). المقارنة حساب مني على أرقام الموسم، مش تقييم أداء، ومش بتاخد في اعتبارها قوة المنافس في الماتش ده.</div>`)
   window.rate114=async function(){const el=document.getElementById('rate114');if(!el)return;
    if(el.getAttribute('data-done'))return; el.innerHTML='<div class="mut" style="font-size:12px">بحسب...</div>';
    try{const T=await lgTable(LG114);
     const pick=n=>T.find(o=>o.n===n)||T.find(o=>n&&o.n&&(o.n.indexOf(n)>=0||n.indexOf(o.n)>=0));
     const H=pick(hn),A=pick(an);
     if(!H||!A||!T.length){el.innerHTML='<div class="mut" style="font-size:12px">جدول الدوري مش متاح للدوري ده من ESPN، فمفيش معدلات للمقارنة.</div>';return}
     const gfpg=o=>o.gf/o.gp, gapg=o=>o.ga/o.gp;
     const dH=gH114-gfpg(H), dA=gA114-gfpg(A);
     const cH=num(sH103)-num(sA103);
     const sg=v=>(v>=0?'+':'')+v.toFixed(1);
     const one=(o,scored,conceded,ds,dc)=>`<tr><td class="mut">${o.n}</td><td><b>${scored}</b> <span class="mut">(معدله ${gfpg(o).toFixed(2)})</span></td><td><b>${conceded}</b> <span class="mut">(معدله ${gapg(o).toFixed(2)})</span></td><td><b>${sg(ds)}</b> / ${sg(dc)}</td></tr>`;
     const verdict=(t,scored,conceded,ds,dc)=>{
      const a=(Math.abs(ds)>=1)?(ds>0?`سجل أكتر من معدله بـ<b>${ds.toFixed(1)}</b> هدف`:`سجل أقل من معدله بـ<b>${Math.abs(ds).toFixed(1)}</b> هدف`):`سجل قريب من معدله (${sg(ds)})`;
      const b=(Math.abs(dc)>=1)?(dc>0?`واستقبل أكتر من معدله بـ<b>${dc.toFixed(1)}</b> هدف`:`واستقبل أقل من معدله بـ<b>${Math.abs(dc).toFixed(1)}</b> هدف`):`واستقبل قريب من معدله (${sg(dc)})`;
      return `<bdi>${t}</bdi> ${a} ${b}`};
     el.innerHTML=`<table style="margin-bottom:10px"><tr><th>الفريق</th><th>سجل / معدله</th><th>استقبل / معدله</th><th>الفرق</th></tr>`+
      one(H,gH114,num(sA103),dH,gA114-gapg(H))+one(A,gA114,num(sH103),dA,gH114-gapg(A))+
      `</table>`+
      `<div style="font-size:13px;line-height:1.9">${verdict(hn,gH114,num(sA103),dH,gA114-gapg(H))}. ${verdict(an,gA114,num(sH103),dA,gH114-gapg(A))}.</div>`+
      `<div style="font-size:13px;margin-top:4px">${Math.abs(Math.abs(dH)-Math.abs(dA))>=1?`<bdi>${Math.abs(dH)>Math.abs(dA)?hn:an}</bdi> أبعد عن معدله المعتاد في التسجيل، والنتيجة شكلها أقرب لليلة استثنائية منهم.`:`الاتنين تقريباً على نفس المسافة من معدلهم المعتاد في التسجيل.`}</div>`;
     el.setAttribute('data-done','1');
    }catch(e){el.innerHTML='<div class="mut" style="font-size:12px">مش قادر أجيب جدول الدوري دلوقتي — جرّب تاني.</div>'}
   };
  }
 }catch(e){console.error('rate114',e)}

 // v115 season-rate prediction (works for upcoming matches too; for finished ones it scores the model against what happened)
 try{const LG115=(s.header&&s.header.league&&s.header.league.slug)||S.lg;
  const done115=(state!=='pre'&&isFinite(num(sH103))&&isFinite(num(sA103)));
  card('🔮 توقع النتيجة من أرقام الموسم (تقدير)',
   `<div style="font-size:13px;line-height:1.9">موديل بسيط من أهداف كل فريق في الدوري: بيطلع نسبة الفوز والتعادل و% احتمالات، وأكتر 3 نتايج متوقعة.${done115?' وبعدين بيقارن توقعه باللي حصل فعلاً في الماتش ده.':''}</div>`+
   `<div style="margin-top:8px"><button onclick="pred115()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">احسب التوقع</button></div>`+
   `<div id="pred115" style="margin-top:8px"></div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">الحساب مني على أرقام جدول الدوري (ESPN): قوة هجوم ودفاع كل فريق نسبة لمتوسط الدوري، مع أفضلية أرض بسيطة للمستضيف. مابيعرفش التشكيل ولا الإصابات ولا الحالة، وفي أول الموسم الأرقام بتتقلب بسرعة. ده تقدير رياضي مش نصيحة.</div>`)
  window.pred115=async function(){const el=document.getElementById('pred115');if(!el)return;
   if(el.getAttribute('data-done'))return; el.innerHTML='<div class="mut" style="font-size:12px">بحسب...</div>';
   try{const T=await lgTable(LG115);
    const pick=n=>T.find(o=>o.n===n)||T.find(o=>n&&o.n&&(o.n.indexOf(n)>=0||n.indexOf(o.n)>=0));
    const H=pick(hn),A=pick(an);
    if(!H||!A||T.length<6){el.innerHTML='<div class="mut" style="font-size:12px">جدول الدوري مش متاح للدوري ده من ESPN، فمفيش توقع.</div>';return}
    const M=seasonPred(H,A,T); if(!M){el.innerHTML='<div class="mut" style="font-size:12px">أرقام الدوري مش كاملة.</div>';return}
    const lH=M.lH,lA=M.lA,pw=M.pw,pd=M.pd,pl=M.pl,top=M.top,scores=M.scores;
    const pc=v=>(v*100).toFixed(0)+'%';
    const bar=(lab,v,col)=>`<div style="display:flex;align-items:center;gap:6px;font-size:12.5px;margin:4px 0"><span style="flex:0 0 128px;max-width:128px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${lab}</span><div style="flex:1;background:#1e293b;height:8px;border-radius:4px"><div style="width:${v*100}%;background:${col};height:8px;border-radius:4px"></div></div><b style="width:44px;text-align:left">${pc(v)}</b></div>`;
    let cmp='';
    if(done115){const gH=num(sH103),gA=num(sA103);
     const act=(gH>gA?'h':(gH===gA?'d':'a'));
     const pAct=act==='h'?pw:(act==='d'?pd:pl);
     const inTop=top.some(x=>x.i===gH&&x.j===gA);
     cmp=`<div style="font-size:13px;line-height:1.9;margin-top:8px">اللي حصل: <b>${gH} - ${gA}</b>. الموديل كان مدّي النتيجة دي احتمال <b>${pc((scores.find(x=>x.i===gH&&x.j===gA)||{p:0}).p)}</b>، والاحتمال اللي حصل (${act==='h'?'فوز '+hn:act==='d'?'تعادل':'فوز '+an}) كان <b>${pc(pAct)}</b> — ${inTop?'وهي من أكتر 3 نتايج كان متوقعها.':(pAct>=0.5?'ونتيجة الماتش كانت الاحتمال الأكبر عنده.':'ونتيجة الماتش مكانتش من أكتر 3 نتايج كان متوقعها.')}</div>`}
    el.innerHTML=`<div style="font-size:12.5px;margin-bottom:6px">أهداف متوقعة: <bdi>${hn}</bdi> <b>${lH.toFixed(2)}</b> — <bdi>${an}</bdi> <b>${lA.toFixed(2)}</b></div>`+
     bar('فوز '+hn,pw,'#35d07f')+bar('تعادل',pd,'#94a3b8')+bar('فوز '+an,pl,'#f97316')+
     `<div style="font-size:13px;margin-top:8px">أكتر 3 نتايج متوقعة: ${top.map(t=>`<b>${t.i}-${t.j}</b> (${pc(t.p)})`).join(' • ')}</div>`+cmp;
    el.setAttribute('data-done','1');
   }catch(e){el.innerHTML='<div class="mut" style="font-size:12px">مش قادر أجيب جدول الدوري دلوقتي — جرّب تاني.</div>'}
  };
 }catch(e){console.error('pred115',e)}

 // v116 my season model vs the bookmaker line
 try{const LG116=(s.header&&s.header.league&&s.header.league.slug)||S.lg;
  const pc116=(s.pickcenter&&s.pickcenter[0])||null;
  const ml116=pc116&&pc116.moneyline&&pc116.moneyline.home&&pc116.moneyline.home.close&&pc116.moneyline.home.close.odds;
  const done116=(state!=='pre'&&isFinite(num(sH103))&&isFinite(num(sA103)));
  if(pc116&&ml116){
   card('⚖️ موديلي مقابل السوق',
    `<div style="font-size:13px;line-height:1.9">نفس موديل أرقام الموسم جانب توقعات السوق (${(pc116.provider&&pc116.provider.name)||'السوق'}) — الفرق بين الاتنين بيقولك فين السوق شايف حاجة الموديل مش شايفها.</div>`+
    `<div style="margin-top:8px"><button onclick="mkt116()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">قارن موديلي بالسوق</button></div>`+
    `<div id="mkt116" style="margin-top:8px"></div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">توقعات السوق من ESPN (سعر إغلاق الموني لاين من ${(pc116.provider&&pc116.provider.name)||'مصدر السوق'})، والهامش بيتشال بتوزيع نسبي. الموديل بتاعي من أهداف الموسم بس. الأرقام دي للمقارنة مش نصيحة ولا توصية، ومفيش أي حاجة هنا بتراهن.</div>`)
   window.mkt116=async function(){const el=document.getElementById('mkt116');if(!el)return;
    if(el.getAttribute('data-done'))return; el.innerHTML='<div class="mut" style="font-size:12px">بحسب...</div>';
    try{const T=await lgTable(LG116);
     const pick=n=>T.find(o=>o.n===n)||T.find(o=>n&&o.n&&(o.n.indexOf(n)>=0||n.indexOf(o.n)>=0));
     const H=pick(hn),A=pick(an); const M=(H&&A)?seasonPred(H,A,T):null;
     const am=v=>{const x=parseFloat(String(v).replace('+',''));if(!isFinite(x))return NaN;return x<0?(-x)/(-x+100):100/(x+100)};
     const ml=pc116.moneyline, oH=am(ml.home&&ml.home.close&&ml.home.close.odds), oD=am(ml.draw&&ml.draw.close&&ml.draw.close.odds), oA=am(ml.away&&ml.away.close&&ml.away.close.odds);
     if(!M||!isFinite(oH)||!isFinite(oA)||!isFinite(oD)){el.innerHTML='<div class="mut" style="font-size:12px">مفيش أرقام كافية للمقارنة (جدول الدوري أو أسعار السوق ناقصة).</div>';return}
     const s0=oH+oD+oA, mH=oH/s0, mD=oD/s0, mA=oA/s0;
     const pcv=v=>(v*100).toFixed(0)+'%';
     const row=(lab,mo,mk)=>{const d=(mo-mk)*100;return `<tr><td class="mut">${lab}</td><td><b>${pcv(mo)}</b></td><td><b>${pcv(mk)}</b></td><td style="color:${Math.abs(d)>=8?'#f59e0b':'#94a3b8'}"><b>${Math.abs(d)<0.5?'0':((d>0?'+':'')+d.toFixed(0))}</b></td></tr>`};
     const diffs=[{lab:'فوز '+hn,mo:M.pw,mk:mH},{lab:'تعادل',mo:M.pd,mk:mD},{lab:'فوز '+an,mo:M.pl,mk:mA}].sort((a,b)=>Math.abs(b.mo-b.mk)-Math.abs(a.mo-a.mk));
     const big=diffs[0];
     let cmp='';
     if(done116){const gH=num(sH103),gA=num(sA103);const act=gH>gA?'h':(gH===gA?'d':'a');
      const mo=act==='h'?M.pw:(act==='d'?M.pd:M.pl), mk=act==='h'?mH:(act==='d'?mD:mA);
      cmp=`<div style="font-size:13px;line-height:1.9;margin-top:8px">اللي حصل: <b>${gH} - ${gA}</b>. للنتيجة دي الموديل كان مدّي <b>${pcv(mo)}</b> والسوق <b>${pcv(mk)}</b> — ${Math.abs(mo-mk)<0.03?'الاتنين شايفينها بنفس الشكل تقريباً':(mo>mk?'موديلي كان أقرب لها من السوق':'السوق كان أقرب لها من موديلي')}.</div>`}
     el.innerHTML=`<table style="margin-bottom:8px"><tr><th>البند</th><th>موديلي</th><th>السوق</th><th>الفرق</th></tr>`+
      row('فوز '+hn,M.pw,mH)+row('تعادل',M.pd,mD)+row('فوز '+an,M.pl,mA)+'</table>'+
      `<div style="font-size:13px;line-height:1.9">أكبر فرق: <b>${big.lab}</b> — موديلي <b>${pcv(big.mo)}</b> والسوق <b>${pcv(big.mk)}</b> (${Math.abs((big.mo-big.mk)*100).toFixed(0)} نقطة مئوية).</div>`+
      `<div style="font-size:13px;margin-top:4px">هامش السوق (الـoverround) = <b>${((s0-1)*100).toFixed(1)}%</b> — ده اللي الكتبة بتاخده فوق الاحتمالات الحقيقية. سعر الإغلاق: ${hn} ${(ml.home.close.odds)}, تعادل ${(ml.draw.close.odds)}, ${an} ${(ml.away.close.odds)}.</div>`+cmp;
     el.setAttribute('data-done','1');
    }catch(e){el.innerHTML='<div class="mut" style="font-size:12px">مش قادر أجيب جدول الدوري دلوقتي — جرّب تاني.</div>'}
   };
  }
 }catch(e){console.error('mkt116',e)}

 // v117 squad vs season regulars
 try{
  const LG117=(s.header&&s.header.league&&s.header.league.slug)||S.lg;
  const sq117=nm=>{const r=(s.rosters||[]).find(x=>x.team&&x.team.displayName==nm);return (r&&r.roster)||[]};
  if(sq117(hn).length&&sq117(an).length&&LG117){
   card('🧭 مين لعب ومين غاب: التشكيلة مقابل الموسم',
    `<div style="font-size:13px;line-height:1.9">التشكيلة اللي نزلت النهاردة مقابل عدد مباريات كل لاعب في الموسم — بيبان منها مين ركيزة أساسية، مين المدرب بيريحه، ومين الفريق لعب من غيره.</div>`+
    `<div style="margin-top:8px"><button onclick="rot117()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">شوف التشكيلة مقابل الموسم</button></div>`+
    `<div id="rot117" style="margin-top:8px"></div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">مباريات وأهداف الموسم من إجماليات ESPN للدوري. "غايب" معناها اللاعب مش في قايمة الماتش، مش بالضرورة إصابة.</div>`);
   window.rot117=async function(){
    const el=document.getElementById('rot117'); if(!el)return;
    if(el.getAttribute('data-done'))return;
    el.innerHTML='<div class="mut" style="font-size:12px">بحسب...</div>';
    try{
     const RH=await teamRos(hid,LG117), RA=await teamRos(aid,LG117);
     if(!Object.keys(RH).length&&!Object.keys(RA).length){el.innerHTML='<div class="mut" style="font-size:12px">مفيش إحصائيات موسم للفريقين على ESPN.</div>';return}
     const block=(nm,SEA)=>{
      const sq=sq117(nm); if(!sq.length)return '';
      const S2=SEA||{}; const get=p=>S2[String(p.athlete&&p.athlete.id)]||null;
      const maxAp=Math.max(1,...Object.values(S2).map(o=>o.ap||0));
      const st=sq.filter(p=>p.starter), ids=new Set(sq.map(p=>String(p.athlete&&p.athlete.id)));
      const withAp=st.map(p=>({p:p,o:get(p)})).sort((a,b)=>((b.o&&b.o.ap)||0)-((a.o&&a.o.ap)||0));
      const known=withAp.filter(x=>x.o&&x.o.ap>0);
      const reg=known.filter(x=>x.o.ap>=maxAp*0.6).length;
      const abs=Object.entries(S2).filter(e=>!ids.has(e[0])&&e[1].ap>=Math.max(4,Math.round(maxAp*0.6))).sort((a,b)=>b[1].ap-a[1].ap).slice(0,4);
      const subs=sq.filter(p=>!p.starter).map(p=>({p:p,o:get(p)})).filter(x=>x.o&&x.o.ap>=maxAp*0.5).sort((a,b)=>b.o.ap-a.o.ap).slice(0,3);
      const tops=sq.map(p=>({p:p,o:get(p)})).filter(x=>x.o&&x.o.gl>0).sort((a,b)=>b.o.gl-a.o.gl).slice(0,2);
      const row=(x,tag)=>{const o=x.o,nmx=o?o.n:((x.p.athlete&&x.p.athlete.displayName)||'');
       return `<tr><td style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nmx}</td><td>${o&&o.ap?o.ap:'-'}</td><td>${o&&o.gl?o.gl:0}</td><td class="mut">${tag}</td></tr>`};
      return `<div style="margin-top:10px"><div style="font-weight:700;font-size:13px">${nm}</div>`+
       `<div style="font-size:12.5px;line-height:1.8">${known.length?`<b>${reg}</b> من <b>${known.length}</b> أساسي عندهم 60%+ من مباريات الفريق (أعلى لاعب ${maxAp} مباراة).`:'مفيش أرقام موسم كافية للأساسيين.'}`+
       (tops.length?`<br>أخطر مسجلين في القايمة النهاردة: ${tops.map(x=>x.o.n+' ('+x.o.gl+')').join('، ')}.`:'')+
       (subs.length?`<br>دخلوا بدلاء وهم أساسيين في العادة: ${subs.map(x=>x.o.n+' ('+x.o.ap+')').join('، ')}.`:'')+
       (abs.length?`<br><span style="color:#f59e0b">غايبين عن القايمة:</span> ${abs.map(e=>e[1].n+' ('+e[1].ap+')').join('، ')}.`:'<br>مفيش غياب كبير عن القايمة.')+
       `</div><details style="margin-top:4px"><summary class="mut" style="font-size:12px">كل القايمة</summary><table><tr><th>اللاعب</th><th>م</th><th>أ</th><th></th></tr>${withAp.map(x=>row(x,'أساسي')).join('')}${sq.filter(p=>!p.starter).map(p=>({p:p,o:get(p)})).map(x=>row(x,'بديل')).join('')}</table></details></div>`;
     };
     el.innerHTML=block(hn,RH)+block(an,RA);
     el.setAttribute('data-done','1');
    }catch(e){console.error('rot117',e);el.innerHTML='<div class="mut" style="font-size:12px">مش قادر أجيب أرقام الموسم دلوقتي — جرّب تاني.</div>'}
   };
  }
 }catch(e){console.error('rot117x',e)}


 // v118 xG gap decomposition: volume vs quality
 try{
  const xr118=xgCalc(plays,hn,an), nH118=xr118.hs, nA118=xr118.as, xH118=xr118.h, xA118=xr118.a;
  if(nH118>=2&&nA118>=2){
   const qH=xH118/nH118, qA=xA118/nA118, dX=xH118-xA118;
   const vol=(nH118-nA118)*((qH+qA)/2), qual=((nH118+nA118)/2)*(qH-qA);
   const bH=xr118.sh.filter(o=>o.v>=0.15&&o.tm==hn).length, bA=xr118.sh.filter(o=>o.v>=0.15&&o.tm==an).length;
   const gH118=num(H.score), gA118=num(A.score);
   const sg=v=>(v>0?'+':'')+v.toFixed(2);
   const row=(lab,a,b)=>`<tr><td class="mut">${lab}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
   const tot=Math.abs(vol)+Math.abs(qual);
   const volP=tot>0?Math.abs(vol)/tot*100:50, qualP=100-volP;
   let verdict;
   if(Math.abs(dX)<0.05)verdict=`الفرق في الـxG صغير (${Math.abs(dX).toFixed(2)} بس) — الفريقين خلقوا نفس القدر من الخطر تقريباً.`;
   else{const lead=dX>0?hn:an;
    verdict=`فرق الـxG <b>${Math.abs(dX).toFixed(2)}</b> لصالح <b>${lead}</b>: <b>${volP.toFixed(0)}%</b> منه جاي من <b>عدد التسديدات</b> و<b>${qualP.toFixed(0)}%</b> من <b>جودة الفرص</b>. `+
    (volP>=60?'يعني الفرق جه بالكم مش بالنوعية — سدد أكتر وخلاص.':(qualP>=60?'يعني الفرق في النوعية: فرصه كانت أخطر من فرص التاني حتى لو العدد قريب.':'الاتنين اتحركوا مع بعض — سدد أكتر ومن أماكن أحسن.'))}
   card('🧮 فرق الـxG: عدد تسديدات ولا جودة فرص؟',
    `<div style="font-size:13px;line-height:1.9">نفس رقم الـxG ممكن يطلع من طريقتين مختلفين خالص: تسديد كتير من بعيد، ولا تسديد أقل من أماكن خطرة. الكارت ده بيفصل الاتنين.</div>`+
    `<table style="margin-top:8px"><tr><th></th><th>${hn}</th><th>${an}</th></tr>`+
    row('عدد التسديدات',nH118,nA118)+
    row('متوسط جودة التسديدة (xG)',qH.toFixed(3),qA.toFixed(3))+
    row('إجمالي xG تقديري',xH118.toFixed(2),xA118.toFixed(2))+
    row('فرص كبيرة (xG 0.15+)',bH,bA)+
    row('أهداف',gH118,gA118)+
    `<tr><td class="mut">الحصيلة: أهداف ناقص xG</td><td dir="ltr"><b>${sg(gH118-xH118)}</b></td><td dir="ltr"><b>${sg(gA118-xA118)}</b></td></tr>`+
    '</table>'+
    `<div style="font-size:13px;line-height:1.9;margin-top:8px">${verdict}</div>`+
    `<div style="font-size:12.5px;line-height:1.8;margin-top:6px">الحصيلة الموجبة معناها الفريق سجل أكتر من اللي فرصه تستحقه، والسلبية العكس. ده مش حكم على مستواه — ممكن خلاصة تسديد وحظ في ماتش واحد.</div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">الـxG تقديري من مكان وزاوية كل تسديدة (نموذج بسيط، مش رقم رسمي زي Opta). التفكيك رياضي: فرق الـxG = (فرق عدد التسديدات × متوسط الجودة) + (متوسط العدد × فرق الجودة).</div>`);
  }
 }catch(e){console.error('xgdecomp',e)}


 // v119 xG model calibration card (body lives in ref.js)
 try{
  if(window.mlCal119)card('🎯 دقة موديل الـxG: اتظبط على أرقام حقيقية',window.mlCal119());
 }catch(e){console.error('cal119',e)}


 // v120 on-pitch impact: xG for and against while each player was on
 try{
  const sq120=nm=>{const r=(s.rosters||[]).find(x=>x.team&&x.team.displayName==nm);return (r&&r.roster)||[]};
  const pm120=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  if(sq120(hn).length&&sq120(an).length){
   const xr120=xgCalc(plays,hn,an);
   const shT=xr120.sh.map(o=>({t:pm120(o.min),v:o.v,tm:o.tm}));
   const gT=goals.map(k=>({t:pm120(k.clock&&k.clock.displayValue),tm:k.team&&k.team.displayName}));
   const subK=key.filter(k=>k.type&&k.type.type=='substitution'&&k.team);
   const block120=nm=>{
    const sq=sq120(nm); if(!sq.length)return '';
    const inMap={},outMap={};
    subK.filter(k=>k.team.displayName==nm).forEach(k=>{const t=pm120(k.clock&&k.clock.displayValue),P=k.participants||[];
     const pi=P[0]&&P[0].athlete&&P[0].athlete.displayName, po=P[1]&&P[1].athlete&&P[1].athlete.displayName;
     if(pi)inMap[pi]=t; if(po)outMap[po]=t;});
    const rows=sq.map(p=>{const n2=p.athlete&&p.athlete.displayName; if(!n2)return null;
     const i0=p.starter?0:(inMap[n2]!=null?inMap[n2]:null); if(i0==null)return null;
     const o0=outMap[n2]!=null?outMap[n2]:90; if(o0<=i0)return null;
     const xf=shT.filter(o=>o.tm==nm&&o.t>i0&&o.t<=o0).reduce((a,o)=>a+o.v,0);
     const xa=shT.filter(o=>o.tm!=nm&&o.t>i0&&o.t<=o0).reduce((a,o)=>a+o.v,0);
     return {n:n2,mins:o0-i0,xf:xf,xa:xa,d:xf-xa}}).filter(Boolean).filter(r=>r.mins>=20).sort((x,y)=>(y.d-x.d)||(y.mins-x.mins));
    if(!rows.length)return '';
    const best=rows[0],worst=rows[rows.length-1];
    const sg=v=>(v>0?'+':'')+v.toFixed(2);
    return `<div style="margin-top:10px"><div style="font-weight:700;font-size:13px">${nm}</div>`+
     `<div style="font-size:12.5px;line-height:1.8">أفضل فارق وهو في الملعب: <b>${best.n}</b> (${sg(best.d)})`+
     (rows.length>1?` • أسوأ فارق: <b>${worst.n}</b> (${sg(worst.d)})`:``)+`.</div>`+
     `<table style="margin-top:4px"><tr><th>اللاعب</th><th>دقايق</th><th>xG له</th><th>xG عليه</th><th>الفارق</th></tr>`+
     rows.map(r=>`<tr><td style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.n}</td><td>${Math.round(r.mins)}</td><td dir="ltr">${r.xf.toFixed(2)}</td><td dir="ltr">${r.xa.toFixed(2)}</td><td dir="ltr"><b style="color:${r.d>0.05?'#34d399':(r.d<-0.05?'#f87171':'#94a3b8')}">${sg(r.d)}</b></td></tr>`).join('')+
     '</table></div>';
   };
   const bH120=block120(hn),bA120=block120(an);
   if(bH120||bA120){
    card('➕➖ مين كان في الملعب: الخطورة معاه وضده',
     `<div style="font-size:13px;line-height:1.9">لكل لاعب: قد إيه الفريق سدد وهو في الملعب (xG له) وقد إيه الخصم سدد (xG عليه)، محسوب من توقيت التبديلات الحقيقي. الفارق بيقول مين كان موجود في الفترات اللي الفريق كان فيها أحسن.</div>`+
     bH120+bA120+
     `<div class="mut" style="font-size:11px;margin-top:6px">الفارق = xG للفريق ناقص xG للخصم في دقايق اللاعب. بادئ الماتش من الدقيقة 0، والبديل من دقيقة دخوله، واللي اتشال لحد خروجه. اللاعيبة اللي لعبت أقل من 20 دقيقة مش ظاهرة. ده مش تقييم فردي — 11 لاعب بيتحركوا مع بعض، والعينة ماتش واحد.</div>`);
   }
  }
 }catch(e){console.error('pm120',e)}


 // v121 match vs league sample of 146 finished matches (computed offline)
 try{
  if(state!='pre'){
   const SAM121=window.SAM121||{sh:'',g:'',xg:'',fo:'',co:'',ye:'',of:''};
   const A121=k=>SAM121[k].split(',').map(Number);
   const pct121=(k,v)=>{const a=A121(k);let c=0;for(let i=0;i<a.length;i++)if(a[i]<v)c++;return Math.round(c/a.length*100)};
   const avg121=k=>{const a=A121(k);let s=0;for(let i=0;i<a.length;i++)s+=a[i];return s/a.length};
   const xr121=xgCalc(plays,hn,an);
   const cnt121=re=>plays.filter(p=>re.test((p.type&&p.type.type)||'')).length;
   const rows121=[
    ['تسديدات',xr121.hs+xr121.as,'sh',v=>v],
    ['أهداف',num(H.score)+num(A.score),'g',v=>v],
    ['xG تقديري',xr121.h+xr121.a,'xg',v=>v.toFixed(2)],
    ['أخطاء',cnt121(/^foul$/),'fo',v=>v],
    ['ركنيات',cnt121(/^corner/),'co',v=>v],
    ['كروت صفراء',cnt121(/^yellow/),'ye',v=>v],
    ['تسلل',cnt121(/^offside/),'of',v=>v]
   ].map(r=>({lab:r[0],v:r[1],p:pct121(r[2],r[1]),tx:r[3](r[1]),av:avg121(r[2])}));
   const ext=rows121.slice().sort((a,b)=>Math.abs(b.p-50)-Math.abs(a.p-50))[0];
   const ph=v=>v<=0?'الأقل في العينة':(v>=100?'الأعلى في العينة':(v>=50?('أعلى من '+v+'%'):('أقل من '+(100-v)+'%')));
   const dpOf=l=>l=='xG تقديري'?2:(l=='أهداف'?1:0);
   const col=v=>v>=80?'#f59e0b':(v<=20?'#7dd3fc':'#94a3b8');
   card('📐 الماتش ده مقابل 146 ماتش تانية',
    `<div style="font-size:13px;line-height:1.9">جمعت 146 ماتش خلصوا في الدوري الإيطالي والإسباني والإنجليزي من أول نوفمبر لـ 8 ديسمبر، وحسبت متوسطاتهم بنفس الطريقة اللي بحسب بيها الماتش ده، عشان تعرف الماتش ده عادي ولا غريب.</div>`+
    `<table style="margin-top:8px"><tr><th>البند</th><th>الماتش ده</th><th>المتوسط</th><th>مكانه</th></tr>`+
    rows121.map(r=>`<tr><td class="mut">${r.lab}</td><td dir="ltr"><b>${r.tx}</b></td><td dir="ltr">${r.av.toFixed(dpOf(r.lab))}</td><td style="color:${col(r.p)}"><b>${ph(r.p)}</b></td></tr>`).join('')+
    '</table>'+
    `<div style="font-size:13px;line-height:1.9;margin-top:8px">أكتر حاجة غريبة في الماتش: <b>${ext.lab}</b> — ${ext.tx} مقابل متوسط ${ext.av.toFixed(dpOf(ext.lab))}، وده ${ph(ext.p)} الماتشات في العينة.</div>`+
    (state=='in'?'<div style="font-size:12.5px;color:#f59e0b;margin-top:6px">الماتش لسه شغال، فالأرقام دي لحد دلوقتي والمقارنة تقريبية.</div>':'')+
    `<div class="mut" style="font-size:11px;margin-top:6px">العينة 146 ماتش، والمتوسطات محسوبة على نفس تعريفات الصفحة (التسديدات والـxG بنفس الموديل، والأخطاء والركنيات والكروت من أحداث ESPN). العينة مش الموسم كامل، والفروق الصغيرة بين المتوسط والرقم مش معناها حاجة.</div>`);
  }
 }catch(e){console.error('lg121',e)}


 // v122 how good was the market itself (body lives in ref.js)
 try{
  if(window.mlMkt122)card('🧮 السوق نفسه: قد إيه كان صح في 146 ماتش',window.mlMkt122());
 }catch(e){console.error('mkt122',e)}


 // v123 red card impact: what changed after the sending off
 try{
  const pm123=m=>{const q=String(m||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):0};
  const reds123=key.filter(k=>k.type&&/^red/.test(k.type.type)&&k.team);
  if(reds123.length){
   const xr123=xgCalc(plays,hn,an);
   const S123=xr123.sh.map(o=>({t:pm123(o.min),v:o.v,tm:o.tm}));
   const gT=goals.map(k=>({t:pm123(k.clock&&k.clock.displayValue),tm:k.team&&k.team.displayName}));
   const r=reds123[0], t0=pm123(r.clock&&r.clock.displayValue), rt=r.team.displayName, opp=rt==hn?an:hn;
   const blk=(tm,a,b)=>{const sel=S123.filter(o=>o.tm==tm&&o.t>=a&&o.t<b);const dur=Math.max(1,b-a);
    return {x:sel.reduce((q,o)=>q+o.v,0),n:sel.length,g:gT.filter(g=>g.tm==tm&&g.t>=a&&g.t<b).length,r:sel.reduce((q,o)=>q+o.v,0)/dur*15}};
   const T123=Math.max(90,...S123.map(o=>o.t),...gT.map(g=>g.t));
   const bT=blk(rt,0,t0), bO=blk(opp,0,t0), aT=blk(rt,t0,T123), aO=blk(opp,t0,T123);
   const scoreAt=(()=>{const h=gT.filter(g=>g.tm==hn&&g.t<t0).length,a=gT.filter(g=>g.tm==an&&g.t<t0).length;return h+'-'+a})();
   const f2=v=>v.toFixed(2);
   const who=(r.participants&&r.participants[0]&&r.participants[0].athlete&&r.participants[0].athlete.displayName)||'لاعب';
   const more=aO.r>bO.r;
   card('🟥 الكارت الأحمر: إيه اللي اتغير بعده',
    `<div style="font-size:13px;line-height:1.9">${who} من <b>${rt}</b> أخد كارت أحمر في الدقيقة <b dir="ltr">${r.clock.displayValue}</b> والنتيجة كانت <b dir="ltr">${scoreAt}</b>. الأرقام تحت بتقارن قبل الكارت وبعده.</div>`+
    `<table style="margin-top:8px"><tr><th></th><th>${rt} قبل</th><th>${rt} بعد</th><th>${opp} قبل</th><th>${opp} بعد</th></tr>`+
    `<tr><td class="mut">xG</td><td dir="ltr">${f2(bT.x)}</td><td dir="ltr">${f2(aT.x)}</td><td dir="ltr">${f2(bO.x)}</td><td dir="ltr">${f2(aO.x)}</td></tr>`+
    `<tr><td class="mut">تسديدات</td><td dir="ltr">${bT.n}</td><td dir="ltr">${aT.n}</td><td dir="ltr">${bO.n}</td><td dir="ltr">${aO.n}</td></tr>`+
    `<tr><td class="mut">أهداف</td><td dir="ltr">${bT.g}</td><td dir="ltr">${aT.g}</td><td dir="ltr">${bO.g}</td><td dir="ltr">${aO.g}</td></tr>`+
    `<tr><td class="mut">xG لكل 15 دقيقة</td><td dir="ltr">${f2(bT.r)}</td><td dir="ltr">${f2(aT.r)}</td><td dir="ltr">${f2(bO.r)}</td><td dir="ltr">${f2(aO.r)}</td></tr>`+
    '</table>'+
    `<div style="font-size:13px;line-height:1.9;margin-top:8px">معدل خطورة <b>${opp}</b> لكل 15 دقيقة ${more?'زاد':'قل'} من <b>${f2(bO.r)}</b> لـ <b>${f2(aO.r)}</b> بعد الطرد، ومعدل <b>${rt}</b> ${aT.r<bT.r?'نزل':'طلع'} من <b>${f2(bT.r)}</b> لـ <b>${f2(aT.r)}</b>.</div>`+
    (reds123.length>1?`<div style="font-size:12.5px;margin-top:4px">في الماتش ${reds123.length} كروت حمرا، والتحليل هنا على الأول.</div>`:'')+
    `<div class="mut" style="font-size:11px;margin-top:6px">المقارنة قبل/بعد مش تجربة علمية: بعد الطرد المدرب بيغيّر الخطة ويعمل تبديلات، والفريق اللي ناقص بيدافع أكتر. والعينة ماتش واحد. الأرقام من أحداث ESPN ونموذج الـxG بتاعي.</div>`);
  }
 }catch(e){console.error('red123',e)}


try{ // v125 xG by 15-min window vs the 146-match sample
 const WM=[0.163,0.178,0.195,0.247,0.203,0.201,0.073],WL=[[0,15],[15,30],[30,45],[45,60],[60,75],[75,90],[90,999]];
 const sh125=plays.filter(p=>{const t=p.type?.type||'';return /^(shot-|goal|penalty)/.test(t)&&!/own/.test(t)&&p.team&&(p.team.displayName==hn||p.team.displayName==an)});
 if(sh125.length>=6){
  const per=WL.map(()=>({h:0,a:0}));let lm=0;
  sh125.forEach(p=>{const r=xgCalc([p],hn,an),v=p.team.displayName==hn?r.h:r.a,m=mn(p.clock);if(m>lm)lm=m;const i=WL.findIndex(w=>m>=w[0]&&m<w[1]);if(i<0)return;per[i][p.team.displayName==hn?'h':'a']+=v});
  const cur=state=='post'?999:(comp.status&&comp.status.clock?mn(comp.status.clock):lm);
  const f=v=>v.toFixed(2),lbl=i=>WL[i][1]<999?`${WL[i][0]} - ${WL[i][1]}`:'90+';
  let rows='',best={v:-1,i:0,s:'h'};
  per.forEach((o,i)=>{const done=WL[i][0]<=cur,hi=Math.max(o.h,o.a);
   if(done&&hi>best.v)best={v:hi,i,s:o.h>=o.a?'h':'a'};
   const hi2=`style="color:#8ef0b8;font-weight:700"`;
   rows+=`<tr><td class="mut">${lbl(i)}</td>`+(done?`<td dir="ltr"${o.h>=2*WM[i]?' '+hi2:''}>${f(o.h)}</td><td dir="ltr"${o.a>=2*WM[i]?' '+hi2:''}>${f(o.a)}</td>`:'<td class="mut">لسه</td><td class="mut">لسه</td>')+`<td class="mut" dir="ltr">${f(WM[i])}</td></tr>`});
  const th=per.reduce((s,o)=>s+o.h,0),ta=per.reduce((s,o)=>s+o.a,0),bn=best.s=='h'?hn:an;
  card('⏱️ الخطورة في كل ربع ساعة: الماتش ده مقابل 146 ماتش',
   `<div style="font-size:13px;line-height:1.9">كل خانة هي <b>xG</b> الفريق في الربع ده. عمود المتوسط هو متوسط نفس الربع في 146 ماتش من نفس الدوريات، يعني 0.20 معناها إن فريق عادي بيعمل فرص بقيمة 0.20 هدف في الربع ده.</div>`+
   `<table style="margin-top:8px"><tr><th>الربع</th><th>${hn}</th><th>${an}</th><th>متوسط</th></tr>${rows}</table>`+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">أعنف ربع ساعة كان <b>${lbl(best.i)}</b> لصالح <b>${bn}</b> بـ <b dir="ltr">${f(Math.max(best.v,0))}</b> xG${WM[best.i]>0?`، يعني ${(Math.max(best.v,0)/WM[best.i]).toFixed(1)} ضعف المتوسط`:''}. إجمالي الماتش <b dir="ltr">${f(th)}</b> مقابل <b dir="ltr">${f(ta)}</b>، ومتوسط ماتش كامل في العينة <b dir="ltr">1.40</b> للفريق الواحد.</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">العينة: 146 ماتش خلصت في الدوريات الإنجليزي والإسباني والإيطالي من 1 نوفمبر لـ 8 ديسمبر 2026، بنفس نموذج الـxG في الحالتين. تقسيم الأرباع بعدد الدقايق المسجل عند ESPN، فممكن يزحف دقيقة أو دقيقتين مع الوقت الضايع. الـxG تقدير مني مش إحصائية رسمية.</div>`);
 }
}catch(e){console.error('win125',e)}

try{ // v126 big chances (xG >= 0.30): who wasted them and who took them
 const BC=[];
 plays.filter(isShotP).forEach(p=>{const r=xgCalc([p],hn,an),v=p.team.displayName==hn?r.h:r.a;if(v<0.30)return;const t=p.type.type;BC.push({v,isg:t.indexOf('goal')==0||t=='penalty---scored',tm:p.team.displayName,min:mn(p.clock),nm:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'لاعب'})});
 if(BC.length){
  const f=v=>v.toFixed(2);
  const blk=tm=>{const a=BC.filter(o=>o.tm==tm),g=a.filter(o=>o.isg),xg=a.reduce((s,o)=>s+o.v,0),gx=g.reduce((s,o)=>s+o.v,0);
   const miss=a.filter(o=>!o.isg).sort((p,q)=>q.v-p.v).slice(0,3);
   if(!a.length)return `<div style="margin-top:10px"><b>${tm}</b>: مفيش ولا فرصة كبيرة في الماتش.</div>`;
   return `<div style="margin-top:10px"><b>${tm}</b>: <b dir="ltr">${a.length}</b> ${a.length==1?'فرصة كبيرة':'فرص كبيرة'}، منها <b dir="ltr">${g.length}</b> جول (${Math.round(100*g.length/a.length)}%). قيمتها <b dir="ltr">${f(xg)}</b> xG، واللي ضاع <b dir="ltr">${f(xg-gx)}</b> xG.</div>`+
    (miss.length?miss.map(o=>`<div class="ev" style="font-size:12.5px">د <span dir="ltr">${o.min}</span>، ${o.nm}: <span dir="ltr">${f(o.v)}</span> xG ضاعت</div>`).join(''):'<div class="mut" style="font-size:12.5px">مفيش فرصة كبيرة ضاعت.</div>')};
  card('😤 الفرص الكبيرة: مين ضيّع ومين استغل',
   `<div style="font-size:13px;line-height:1.9">الفرصة الكبيرة هنا = تسديدة قيمتها <b>0.30</b> xG أو أكتر، تقدير مني من مكان التسديدة والزاوية. في العينة (146 ماتش) الفريق الواحد بيعمل <b>0.54</b> فرصة كبيرة في الماتش وبيحوّل <b>34%</b> منها لجول.</div>`+
   blk(hn)+blk(an)+
   `<div class="mut" style="font-size:11px;margin-top:8px">ده بيقيس الفرص مش الأداء: فريق ممكن يعمل فرصة كبيرة واحدة ويجيبها. والقيمة من نموذجي أنا، مش إحصائية رسمية من ESPN.</div>`);
 }
}catch(e){console.error('bc126',e)}

try{ // v127 how each team played while ahead / level / behind
 const gl127=plays.filter(p=>{const t=p.type?.type||'';return (t.indexOf('goal')==0||t=='penalty---scored'||t=='own-goal')&&p.team&&(p.team.displayName==hn||p.team.displayName==an)})
  .map(p=>{const own=p.type.type=='own-goal',tm=p.team.displayName;return{m:((p.clock&&p.clock.value)||0)/60,sc:own?(tm==hn?'a':'h'):(tm==hn?'h':'a')}}).sort((a,b)=>a.m-b.m);
 if(gl127.length){
  const endM=state=='post'?Math.max(90,...gl127.map(o=>o.m)):Math.max(1,((comp.status&&comp.status.clock&&comp.status.clock.value)||0)/60);
  const segs=[];let t0=0,sh=0,sa=0;
  gl127.forEach(o=>{if(o.m>t0)segs.push({a:t0,b:o.m,sh,sa});if(o.sc=='h')sh++;else sa++;t0=o.m});
  if(endM>t0)segs.push({a:t0,b:endM,sh,sa});
  const kk=(s,k)=>{const d=k=='h'?s.sh-s.sa:s.sa-s.sh;return d>0?'lead':d<0?'beh':'lvl'};
  const st={h:{lead:{m:0,x:0},lvl:{m:0,x:0},beh:{m:0,x:0}},a:{lead:{m:0,x:0},lvl:{m:0,x:0},beh:{m:0,x:0}}};
  segs.forEach(s=>{const d=Math.max(0,s.b-s.a);['h','a'].forEach(k=>{st[k][kk(s,k)].m+=d})});
  plays.filter(isShotP).forEach(p=>{const r=xgCalc([p],hn,an),v=p.team.displayName==hn?r.h:r.a,m=((p.clock&&p.clock.value)||0)/60;const s=segs.find(q=>m>=q.a&&m<q.b)||segs[segs.length-1];if(!s)return;const k=p.team.displayName==hn?'h':'a';st[k][kk(s,k)].x+=v});
  const f=v=>v.toFixed(2),LB={lead:'متقدم',lvl:'متعادل',beh:'متأخر'},rate=o=>o.m>0?o.x/o.m*15:0;
  const row=(nm,k)=>{const o=st[k];const best=Object.keys(LB).filter(z=>o[z].m>=10).sort((p,q)=>rate(o[q])-rate(o[p]))[0];
   return `<div style="margin-top:10px"><b>${nm}</b>: `+Object.keys(LB).filter(z=>o[z].m>0).map(z=>`${LB[z]} ${Math.round(o[z].m)} د (${f(o[z].x)} xG، ${f(rate(o[z]))} لكل 15 د)`).join(' • ')+
   (best?`<div style="font-size:12.5px;margin-top:2px">أعلى معدل خطورة كان وهو <b>${LB[best]}</b> (${f(rate(o[best]))} xG لكل 15 دقيقة).</div>`:'')+'</div>'};
  card('📈 اللعب على النتيجة: مين ضغط وهو متقدم ومين نام',
   `<div style="font-size:13px;line-height:1.9">قسّمنا وقت كل فريق على حسب النتيجة وقت اللعب: وهو متقدم، متعادل، ومتأخر. xG لكل 15 دقيقة بيخلي المقارنة عادلة لو الحالة استمرت دقايق قليلة.</div>`+
   row(hn,'h')+row(an,'a')+
   `<div class="mut" style="font-size:11px;margin-top:8px">الحالات مرتبطة بحاجات تانية (تبديلات، طرد، إرهاق)، والوقت في الحالة الواحدة ممكن يبقى قصير فأرقامه بتتقلب. الفواصل من دقايق أهداف ESPN، والـxG تقدير مني.</div>`);
 }
}catch(e){console.error('gs127',e)}

try{ // v128 is the danger concentrated in one chance? fragility of the xG verdict
 const S128=plays.filter(isShotP).map(p=>{const r=xgCalc([p],hn,an);return{v:p.team.displayName==hn?r.h:r.a,tm:p.team.displayName,min:mn(p.clock),nm:(p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'لاعب'}});
 const by128=tm=>S128.filter(o=>o.tm==tm).sort((a,b)=>b.v-a.v);
 const T128={};[hn,an].forEach(tm=>{const a=by128(tm),tot=a.reduce((s,o)=>s+o.v,0);T128[tm]={a,tot,top:a[0]?a[0].v:0,t3:a.slice(0,3).reduce((s,o)=>s+o.v,0)}});
 const A=T128[hn],B=T128[an];
 if(A.tot>=0.3&&B.tot>=0.3){
  const f=v=>v.toFixed(2),pc=v=>Math.round(100*v);
  const line=(tm,o,oth)=>{if(!o.a.length)return `<div style="margin-top:10px"><b>${tm}</b>: مفيش تسديدات مسجلة.</div>`;
   const t=o.a[0],share=o.top/o.tot,warn=share>=0.4;
   return `<div style="margin-top:10px"><b>${tm}</b>: ${f(o.tot)} xG، أكبر فرصة لوحدها <b dir="ltr">${f(o.top)}</b> (${pc(share)}% من خطورة الفريق) في الدقيقة <span dir="ltr">${t.min}</span> من ${t.nm}. أول 3 فرص = ${pc(o.t3/o.tot)}% من الخطورة.`+
    (warn?`<div style="font-size:12.5px;color:#f59e0b">⚠️ خطورة مركزة في فرصة واحدة، فالحكم على أداء الفريق مش ثابت.</div>`:'')+
    `<div style="font-size:12.5px;margin-top:2px">من غير أكبر فرصة للفريقين: ${f(o.tot-o.top)} مقابل ${f(oth.tot-oth.top)}.</div></div>`};
  const aw=A.tot-A.top,bw=B.tot-B.top,flip=(A.tot>B.tot)!==(aw>bw);
  card('🧪 الخطورة دي معتمدة على فرصة واحدة؟',
   `<div style="font-size:13px;line-height:1.9">بنشيل أكبر فرصة من كل فريق ونشوف التحليل بيتغير ولا لأ. في العينة (146 ماتش) أكبر فرصة بتمثل <b>23%</b> من xG الفريق في نص الحالات، وأول 3 فرص حوالي <b>48%</b>، وإن فرصة واحدة تبقى 40% أو أكتر بيحصل في <b>12%</b> من الحالات بس.</div>`+
   line(hn,A,B)+line(an,B,A)+
   `<div style="font-size:13px;margin-top:8px">${flip?'لو شيلنا أكبر فرصة من كل فريق، <b>الأحقية بتنقلب</b> للفريق التاني.':(Math.abs(aw-bw)<0.25?'بعد شيل أكبر فرصة، الفريقين قريبين جداً من بعض.':'الأحقية ما اتغيرتش لما شيلنا أكبر فرصة من كل فريق.')}</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">العينة 146 ماتش في 3 دوريات، والـxG تقدير مني. شيل أكبر فرصة اختبار بسيط مش موديل إحصائي كامل.</div>`);
 }
}catch(e){console.error('fr128',e)}

try{ // v129 shot technique split: right foot / left foot / header, vs the sample
 const TK={};
 [hn,an].forEach(tm=>{TK[tm]={right:{n:0,x:0,g:0},left:{n:0,x:0,g:0},header:{n:0,x:0,g:0}}});
 plays.filter(isShotP).forEach(p=>{const t=p.type.type;if(t.indexOf('penalty')==0)return;
  const tx=(p.text||'').toLowerCase(),k=(tx.indexOf('header')>=0||t.indexOf('header')>=0)?'header':(tx.indexOf('right footed')>=0?'right':(tx.indexOf('left footed')>=0?'left':null));
  if(!k)return;const r=xgCalc([p],hn,an),v=p.team.displayName==hn?r.h:r.a,o=TK[p.team.displayName][k];
  o.n++;o.x+=v;if(t.indexOf('goal')==0)o.g++});
 const T1=TK[hn],T2=TK[an],n1=T1.right.n+T1.left.n+T1.header.n,n2=T2.right.n+T2.left.n+T2.header.n;
 if(n1>=3&&n2>=3){
  const f=v=>v.toFixed(2),LB={right:'رجل يمين',left:'رجل شمال',header:'رأس'};
  const rows=['right','left','header'].map(k=>`<tr><td class="mut">${LB[k]}</td><td dir="ltr">${f(T1[k].x)} (${T1[k].n})</td><td dir="ltr">${f(T2[k].x)} (${T2[k].n})</td></tr>`).join('');
  const best=t=>{const ks=['right','left','header'].filter(k=>t[k].n>0).sort((a,b)=>t[b].x-t[a].x);return ks[0]};
  const gsum=t=>t.right.g+t.left.g+t.header.g;
  card('🦶 الراس ولا الرجل: إزاي كل فريق بيسدد',
   `<div style="font-size:13px;line-height:1.9">الخانة = xG (وبين القوسين عدد التسديدات). الركلات مش داخلة. في العينة (146 ماتش): 50% من التسديدات بالرجل اليمين، 32% بالشمال، 17% بالراس، والراس بياخد xG أعلى لكل تسديدة (0.11 مقابل 0.08) لأنه غالباً من جوّه المنطقة.</div>`+
   `<table style="margin-top:8px"><tr><th>التقنية</th><th>${hn}</th><th>${an}</th></tr>${rows}</table>`+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">أخطر تقنية عند <b>${hn}</b>: <b>${LB[best(T1)]}</b> بـ <b dir="ltr">${f(T1[best(T1)].x)}</b> xG، وأهدافهم ${gsum(T1)}. وعند <b>${an}</b>: <b>${LB[best(T2)]}</b> بـ <b dir="ltr">${f(T2[best(T2)].x)}</b> xG، وأهدافهم ${gsum(T2)}.</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">التصنيف من وصف ESPN لكل تسديدة، والـxG تقدير مني. الموديل بيخصم من قيمة كل رأس (0.6 من قيمة نفس المكان بالرجل)، لأن الرؤوس بتتحول لأهداف أقل.</div>`);
 }
}catch(e){console.error('tk129',e)}

try{ // v130 where does my xG model miss? distance bands and technique, this match vs the 146-match sample
 const B130=[['0 - 8 م',8,408,103.2,115],['8 - 16 م',16,1510,135.8,159],['16 - 25 م',25,1364,68.3,84],['25+ م',999,829,28.0,17]];
 const mt=B130.map(()=>[0,0]),hd=[0,0],ft=[0,0];
 plays.filter(isShotP).forEach(p=>{const t=p.type.type;if(t.indexOf('penalty')==0)return;const x=p.fieldPositionX,y=p.fieldPositionY;
  if(x==null||y==null)return;const dx=Math.max(0.5,(100-x)*1.05),dy=(y-50)*0.68,dd=Math.hypot(dx,dy);
  const r=xgCalc([p],hn,an),v=p.team.displayName==hn?r.h:r.a,isg=t.indexOf('goal')==0;
  const i=B130.findIndex(b=>dd<b[1]);if(i<0)return;mt[i][0]+=v;if(isg)mt[i][1]++;
  const isH=t.indexOf('header')>=0||(p.text||'').toLowerCase().indexOf('header')>=0;const o=isH?hd:ft;o[0]+=v;if(isg)o[1]++;});
 if(mt.some(o=>o[0]>0)){
  const f=v=>v.toFixed(2),row=(l,m,s)=>`<tr><td class="mut">${l}</td><td dir="ltr">${f(m[0])} / ${m[1]}</td><td class="mut" dir="ltr">${s?s[0].toFixed(1)+' / '+s[1]:'-'}</td></tr>`;
  card('🔬 الموديل بيغلط فين؟ الدقة حسب مسافة التسديدة',
   `<div style="font-size:13px;line-height:1.9">الخانة = <b>xG المتوقع / الأهداف اللي دخلت فعلاً</b>. لو الرقمين قريبين يبقى الموديل مظبوط في الفئة دي. العينة 146 ماتش (نفس الدوريات) وبنفس النموذج.</div>`+
   `<table style="margin-top:8px"><tr><th>الفئة</th><th>الماتش ده</th><th>العينة (146)</th></tr>`+
   B130.map((b,i)=>row(b[0],mt[i],[b[2]?b[3]:0,b[4]])).join('')+
   row('رأس',hd,[76.5,50])+row('رجل',ft,[258.7,325])+
   '</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">الخلاصة من العينة: الموديل <b>متحفظ</b> مع التسديد من جوّه المنطقة (115 هدف مقابل 103 xG) و<b>متحفظ أكتر</b> مع الرؤوس (50 مقابل 76.5)، لكنه <b>مبالغ</b> في التسديد من 25 متر وبرّا (17 هدف مقابل 28 xG).</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">الركلات مش داخلة في الجدول. المسافة محسوبة على محاور الملعب (105×68). في الماتش الواحد الأعداد صغيرة، فقراءة صف واحد مش كفاية للحكم على الموديل.</div>`);
 }
}catch(e){console.error('bd130',e)}

 try{if(window.mkBlk)window.mkBlk(card,xgCalc,plays,hn,an)}catch(e){console.error('blk132',e)}



 try{if(window.mkGM133)window.mkGM133(card,plays,hn,an)}catch(e){console.error('gm133',e)}

 try{if(window.mkOff)window.mkOff(card,plays,hn,an)}catch(e){console.error('off134',e)}

 try{if(window.mkBook)window.mkBook(card,plays,hn,an)}catch(e){console.error('book135',e)}

 try{if(window.mkMin)window.mkMin(card,plays,hn,an,s.rosters,xgCalc(plays,hn,an))}catch(e){console.error('min136',e)}

 try{if(window.mkWin)window.mkWin(card,hn,an,g(stH,'possessionPct'),g(stA,'possessionPct'),xgCalc(plays,hn,an).h,xgCalc(plays,hn,an).a,num(H.score),num(A.score))}catch(e){console.error('win137',e)}

 try{if(window.mkFoul)window.mkFoul(card,plays,hn,an,num(H.score),num(A.score))}catch(e){console.error('foul138',e)}

 try{if(window.mkVar)window.mkVar(card,plays,hn,an)}catch(e){console.error('var139',e)}

 try{if(window.mkBuild)window.mkBuild(card,hn,an,s)}catch(e){console.error('b140',e)}
 try{if(window.mkSpace)window.mkSpace(card,plays,hn,an)}catch(e){console.error('sp141',e)}
 try{if(window.mkShots)window.mkShots(card,plays,hn,an,num(H.score),num(A.score))}catch(e){console.error('sh142',e)}
 try{if(window.mkFullGoals)window.mkFullGoals(card,hn,an,num(H.score),num(A.score),((s.header&&s.header.league&&s.header.league.slug)||S.lg),((s.header&&s.header.competitions&&s.header.competitions[0]&&s.header.competitions[0].competitors)||[]))}catch(e){console.error('fg144',e)}
 try{if(window.mkRank)window.mkRank(card,hn,an,s,num(H.score),num(A.score))}catch(e){console.error('rank150',e)}
 try{if(window.mkScore)window.mkScore(card,hn,an,num(H.score),num(A.score))}catch(e){console.error('score153',e)}
 // 6 momentum
 const bk=Array.from({length:7},()=>({h:0,a:0}));plays.forEach(p=>{const t=p.type?.type||'';if(!/shot|goal|corner|save|penalty/.test(t))return;const sd=side(p.team?.id||p.team?.displayName);const s2=p.team?.displayName==hn?'h':p.team?.displayName==an?'a':sd;if(!s2)return;const b=Math.min(6,Math.floor(mn(p.clock)/15));bk[b][s2]++});
 const mx=Math.max(1,...bk.map(b=>Math.max(b.h,b.a)));
 card('الزخم (هجمات كل ربع ساعة)',`<div class="mb">${bk.map(b=>`<div><i style="height:${b.h/mx*80}px" title="${hn}"></i><b style="height:${b.a/mx*80}px" title="${an}"></b></div>`).join('')}</div><div class="sr mut"><span>0'</span><span>45'</span><span>90'+</span></div><div class="pill" style="background:var(--a);color:#000">${hn}</div><div class="pill" style="background:var(--b);color:#000">${an}</div>`);
 // 7 efficiency
 const sh=[g(stH,'totalShots'),g(stA,'totalShots')],so=[g(stH,'shotsOnTarget'),g(stA,'shotsOnTarget')],gs=[num(H.score),num(A.score)],pos=[g(stH,'possessionPct'),g(stA,'possessionPct')];
 const eff=i=>sh[i]?Math.round(gs[i]/sh[i]*100):0,acc=i=>sh[i]?Math.round(so[i]/sh[i]*100):0;
 card('الكفاءة',`<table><tr><th></th><th>${hn}</th><th>${an}</th></tr><tr><td>تسديدات</td><td>${sh[0]}</td><td>${sh[1]}</td></tr><tr><td>دقة التسديد</td><td>${acc(0)}%</td><td>${acc(1)}%</td></tr><tr><td>تحويل التسديد لهدف</td><td>${eff(0)}%</td><td>${eff(1)}%</td></tr><tr><td>تسديدة لكل 1% استحواذ</td><td>${pos[0]?(sh[0]/pos[0]).toFixed(2):'-'}</td><td>${pos[1]?(sh[1]/pos[1]).toFixed(2):'-'}</td></tr></table>`);
 // 8 shot map & heat from positions
 const pts=plays.filter(p=>p.fieldPositionX!=null&&p.fieldPositionY!=null);
 const dots=(types,col)=>pts.filter(p=>types.test(p.type?.type||'')).map(p=>`<circle cx="${p.fieldPositionY*1.05}" cy="${p.fieldPositionX*0.68}" r="1.6" fill="${col}" opacity=".8"/>`).join('');
 if(pts.length)card('خريطة الأحداث على الملعب (تقريبية)',`<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff6"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="#fff6"/>${dots(/foul/,'#ffd45a')}${dots(/shot|save/,'#4aa8ff')}${dots(/^goal/,'#fff')}</svg><div class="pill">🟡 أخطاء</div><div class="pill">🔵 تسديدات</div><div class="pill">⚪ أهداف</div>`);
 // 9 mistakes
 const cnt=(re,id)=>plays.filter(p=>re.test(p.type?.type||'')&&(p.team?.displayName==id)).length;
 const mist=[];plays.forEach(p=>{const t=p.type?.type||'',x=p.text||'';const m=p.clock?.displayValue||'';const who=p.team?.displayName||'';
  if(/yellow|red-card/.test(t))mist.push(`${m} 🟥🟨 ${who}: ${x} — <i>الدرس: الانضباط. كارت بدري بيقيد اللاعب ويخلي المدرب يبدله.</i>`);
  else if(/own-goal/.test(t))mist.push(`${m} 🥅 ${x} — <i>الدرس: التغطية والتواصل بين الدفاع والحارس.</i>`);
  else if(/penalty/.test(t)&&!/scored/.test(t))mist.push(`${m} ${x}`);
  else if(/offside/.test(t))mist.push(`${m} 🚩 ${who}: ${x} — <i>الدرس: توقيت الانطلاق مع خط الدفاع.</i>`)});
 const mc=mist.slice(0,25);card(`أخطاء وانضباط (${mist.length})`,mc.map(x=>`<div class="ev">${x}</div>`).join('')||'مفيش أخطاء كبيرة مسجلة.');
 // 10 sequences
 const seq=[];let cur=[];plays.forEach(p=>{const t=p.type?.type||'';if(/corner|shot|save|goal|penalty/.test(t)){if(cur.length&&(p.team?.displayName!=cur[0].team?.displayName||mn(p.clock)-mn(cur[cur.length-1].clock)>1)){if(cur.length>1)seq.push(cur);cur=[]}cur.push(p)}});if(cur.length>1)seq.push(cur);
 card(`تسلسلات هجومية (${seq.length})`,seq.slice(0,15).map(q=>`<div class="ev">${q[0].clock.displayValue} <b>${q[0].team?.displayName}</b>: ${q.map(p=>T(p.type.type)).join(' ← ')}</div>`).join('')||'مفيش تسلسلات واضحة.');
 // 11 players
 const pl=[];(s.rosters||[]).forEach(r=>(r.roster||[]).forEach(p=>{const st0=Object.fromEntries((p.stats||[]).map(x=>[x.name,num(x.value)]));const st=new Proxy(st0,{get:(o,k)=>o[k]||0});
  let sc=6+st.totalGoals*1.2+st.goalAssists*0.8+st.shotsOnTarget*0.25+st.saves*0.3-st.foulsCommitted*0.1-st.yellowCards*0.4-st.redCards*2-st.ownGoals*1.5+(st.shotsFaced&&!st.goalsConceded?0.6:0);
  pl.push({n:p.athlete.displayName,t:r.team.displayName,pos:p.position?.abbreviation,sc:Math.max(3,Math.min(10,sc)),st,start:p.starter,out:p.subbedOut,inn:p.subbedIn})}));
 if(pl.length){const top=[...pl].sort((a,b)=>b.sc-a.sc).slice(0,8);
  card('أفضل اللاعبين (تقييم محسوب من الأرقام)',`<table>${top.map(p=>`<tr><td>${p.n}</td><td class="mut">${p.t}</td><td>${p.st.totalGoals?'⚽'.repeat(p.st.totalGoals):''}${p.st.goalAssists?'🅰️'.repeat(p.st.goalAssists):''}</td><td><b>${p.sc.toFixed(1)}</b></td></tr>`).join('')}</table><div class="mut" style="font-size:12px">التقييم دا حساب من أرقام ESPN (أهداف، صناعة، تسديد، تصديات، أخطاء، كروت) مش تقييم رسمي.</div>`);
  card('كل اللاعبين',(s.rosters||[]).map(r=>`<details><summary>${r.team.displayName} ${r.formation?'• '+r.formation:''}</summary><table>${r.roster.map(p=>{const q=pl.find(x=>x.n==p.athlete.displayName&&x.t==r.team.displayName);return `<tr><td>${p.jersey||''}</td><td>${p.athlete.displayName}</td><td class="mut">${p.position?.abbreviation||''}</td><td>${p.starter?'أساسي':p.subbedIn?'بديل 🔼':'احتياطي'}${p.subbedOut?' 🔽':''}</td><td>${q?q.sc.toFixed(1):''}</td></tr>`}).join('')}</table></details>`).join(''));
  const gk=pl.filter(p=>p.pos=='G'&&p.start);card('الحراس',gk.map(p=>`<div class="ev">${p.n} (${p.t}): ${p.st.saves||0} تصدي، استقبل ${p.st.goalsConceded||0}</div>`).join(''))}
 // 12 subs
 const subs=key.filter(k=>k.type.type=='substitution');card(`التبديلات (${subs.length})`,subs.map(k=>`<div class="ev">${k.clock.displayValue} ${k.team.displayName}: دخل ${k.participants?.[0]?.athlete.displayName} مكان ${k.participants?.[1]?.athlete.displayName}</div>`).join('')||'-');
 // batch2: halves, discipline, strengths, h2h, odds
 const half=(fn)=>[plays.filter(p=>p.period?.number==1&&fn(p)).length,plays.filter(p=>p.period?.number==2&&fn(p)).length];
 const hf=half(p=>/shot|goal|save/.test(p.type?.type||'')),ff=half(p=>/foul/.test(p.type?.type||''));
 card('إيقاع الشوطين',`<table><tr><th></th><th>الشوط 1</th><th>الشوط 2</th></tr><tr><td>محاولات هجومية</td><td>${hf[0]}</td><td>${hf[1]}</td></tr><tr><td>أخطاء</td><td>${ff[0]}</td><td>${ff[1]}</td></tr></table><div class="mut" style="font-size:12px">${hf[1]>hf[0]*1.3?'الماتش سخن في التاني: التغييرات رفعت الإيقاع.':hf[0]>hf[1]*1.3?'الشوط الأول كان أسرع والتاني هدي.':'إيقاع متوازن.'}</div>`);
 const sw=[0,1].map(i=>{const a=i?stA:stH,b=i?stH:stA,r=[];if(g(a,'possessionPct')>g(b,'possessionPct')+10)r.push('سيطرة على الكورة');if(g(a,'totalShots')>g(b,'totalShots')*1.5)r.push('ضغط هجومي');if(g(a,'wonCorners')>g(b,'wonCorners')+3)r.push('ركنيات كتير');if(g(a,'saves')>=6)r.push('حارس في يومه');if(g(a,'foulsCommitted')>g(b,'foulsCommitted')+5)r.push('خشونة زيادة (نقطة ضعف)');if(g(a,'offsides')>=4)r.push('تسللات كتير (توقيت الانطلاق)');return `<div class="ev"><b>${N2[i]}</b>: ${r.map(x=>`<span class="pill">${x}</span>`).join('')||'<span class="mut">مفيش حاجة بارزة</span>'}</div>`});
 card('مميزات وعيوب كل فريق',sw.join(''));
 if(s.seasonseries?.length){card('المواجهات المباشرة',s.seasonseries.map(x=>`<div class="ev">${x.title||''}: ${(x.events||[]).map(e=>e.score||e.name||'').join(' | ')}</div>`).join(''))}
 const od=s.pickcenter?.[0];if(od)card('توقعات السوق قبل الماتش',`<div class="big mut">${od.provider?.name||''}: ${od.details||''}</div>`);
 const ld=(s.leaders||[]).flatMap(t=>(t.leaders||[]).map(l=>`${l.displayName||l.name}: ${l.leaders?.[0]?.athlete?.displayName||''} (${l.leaders?.[0]?.displayValue||''})`));if(ld.length)card('قادة الماتش',ld.map(x=>`<div class="ev">${x}</div>`).join(''));
 card('شارك الدرس',`<button onclick="navigator.share?navigator.share({title:document.title,text:window._facts,url:location.href}):navigator.clipboard.writeText(window._facts+' '+location.href)">📤 شارك ملخص الماتش</button>`);
 // lessons
 // 13 lessons
 const L=[];const w=gs[0]>gs[1]?0:gs[1]>gs[0]?1:-1,N=[hn,an];
 if(pos[0]&&pos[1]){const pw=pos[0]>pos[1]?0:1;if(Math.abs(pos[0]-pos[1])>=15)L.push(w==-1?`${N[pw]} استحوذ أكتر (${Math.max(...pos)}%) بس النتيجة تعادل: الاستحواذ من غير اختراق مش بيكسب.`:w==pw?`${N[pw]} كسب بالاستحواذ (${Math.max(...pos)}%): السيطرة على الكورة قللت فرص الخصم.`:`${N[1-pw]} كسب رغم استحواذ أقل (${Math.min(...pos)}%): هجمات سريعة وكفاءة عالية بتغلب الاستحواذ.`)}
 [0,1].forEach(i=>{if(sh[i]>=12&&eff(i)<=10)L.push(`${N[i]} سدد ${sh[i]} مرة وسجل ${gs[i]}: مشكلة في اللمسة الأخيرة أو اختيار التسديدة.`);if(sh[i]&&gs[i]>=2&&eff(i)>=30)L.push(`${N[i]} واقعي جدا: ${eff(i)}% من تسديداته بقت أهداف.`)});
 [0,1].forEach(i=>{const y=g(i?stA:stH,'yellowCards'),r=g(i?stA:stH,'redCards'),f=g(i?stA:stH,'foulsCommitted');if(r)L.push(`${N[i]} لعب بنقص: الكارت الأحمر غيّر الخطة والإيقاع.`);if(f>=15)L.push(`${N[i]} ارتكب ${f} خطأ: ضغط عالي بيجيب أخطاء، والأخطاء القريبة من الصندوق خطر.`)});
 if(goals.some(k=>mn(k.clock)>=80))L.push('في أهداف متأخرة (بعد الدقيقة 80): اللياقة والتركيز في آخر الماتش بيفرقوا.');
 if(goals.some(k=>mn(k.clock)<=10))L.push('هدف بدري في أول 10 دقايق: أول ربع ساعة بيحدد شكل الماتش، الاستعداد الذهني مهم.');
 const hd=goals.filter(k=>/header/.test(k.type.type)).length;if(hd)L.push(`${hd} هدف بالراس: الكرات العرضية والثابتة سلاح، والتمركز الدفاعي في الكرات الهوائية مهم.`);
 card('دروس مستفادة',L.map(x=>`<div class="lesson">${x}</div>`).join('')||'<div class="lesson">ماتش متوازن من غير فروق كبيرة في الأرقام.</div>');
 
// ESPN English commentary -> Egyptian Arabic (template-based; unmatched lines stay English)
function arShot(d){return d
 .replace(/right footed shot/g,'شوت بالرجل اليمنى').replace(/left footed shot/g,'شوت بالرجل الشمال')
 .replace(/header/g,'رأسية')
 .replace(/from the centre of the box/g,'من نص المنطقة').replace(/from outside the box/g,'من بره المنطقة')
 .replace(/from the left side of the box/g,'من شمال المنطقة').replace(/from the right side of the box/g,'من يمين المنطقة')
 .replace(/from the centre of the field/g,'من نص الملعب').replace(/from close range/g,'من قريب')
 .replace(/from a free kick/g,'من ضربة حرة').replace(/from the penalty spot/g,'من نقطة الجزاء')
 .replace(/to the centre of the goal/g,'في نص المرمى')
 .replace(/to the top right corner/g,'في الزاوية اليمين العليا').replace(/to the top left corner/g,'في الزاوية الشمال العليا')
 .replace(/to the bottom right corner/g,'في الزاوية اليمين السفلى').replace(/to the bottom left corner/g,'في الزاوية الشمال السفلى')
 .replace(/to the right/g,'على اليمين').replace(/to the left/g,'على الشمال')
 .replace(/in the bottom right corner/g,'في الزاوية اليمين السفلى').replace(/in the bottom left corner/g,'في الزاوية الشمال السفلى')
 .replace(/in the top right corner/g,'في الزاوية اليمين العليا').replace(/in the top left corner/g,'في الزاوية الشمال العليا')
 .replace(/in the centre of the goal/g,'في نص المرمى')
 .replace(/is saved in/g,'اتصدت في').replace(/is saved/g,'اتصدت').replace(/is blocked/g,'اتحظرت')
 .replace(/misses to the right/g,'تعدي على اليمين').replace(/misses to the left/g,'تعدي على الشمال')
 .replace(/is too high/g,'تطلع فوق العارضة')
 .replace(/hits the right post/g,'في القائم اليمين').replace(/hits the left post/g,'في القائم الشمال').replace(/hits the bar/g,'في العارضة')
 .replace(/Assisted by ([^.,]+)(?: with a cross)?/g,'بصناعة $1')
 .replace(/for a bad foul/g,'بسبب تدخل عنيف').replace(/for dissent/g,'بسبب الاعتراض').replace(/for hand ball/g,'بسبب لمسة يد')
 .replace(/following a corner/g,'بعد كورنر').replace(/following a fast break/g,'من هجمة مرتدة')
 .replace(/with a through ball/g,'بكرة بينية')}
function arComm(t){if(!t)return t;let m;
 if(m=t.match(/^Goal!\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)\.\s*(.+?)\s*\((.+?)\)\s*(.*)$/))return '⚽ جووون! '+m[5]+' ('+m[6]+') يسجل'+(m[7]?' '+arShot(m[7]):'')+' النتيجة: '+m[1]+' '+m[2]+' - '+m[3]+' '+m[4]+'.';
 if(m=t.match(/^Own Goal (?:by )?(.+?),\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)\.?(.*)$/))return '⚽ هدف في مرماه من '+m[1]+'! النتيجة: '+m[2]+' '+m[3]+' - '+m[4]+' '+m[5]+'.';
 if(m=t.match(/^Penalty (?:scored|converted)!?\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)\.\s*(.+?)\s*\((.+?)\)(.*)$/))return '⚽ ضربة جزاء في المرمى! '+m[5]+' ('+m[6]+'). النتيجة: '+m[1]+' '+m[2]+' - '+m[3]+' '+m[4]+'.';
 if(m=t.match(/^Attempt saved\.\s*(.+?)\s*\((.+?)\)\s*(.*)$/))return '🧤 الحارس يتصدى! '+m[1]+' ('+m[2]+'): '+arShot(m[3]);
 if(m=t.match(/^Attempt missed\.\s*(.+?)\s*\((.+?)\)\s*(.*)$/))return 'تسديدة '+m[1]+' ('+m[2]+') تضيع: '+arShot(m[3])+'.';
 if(m=t.match(/^Attempt blocked\.\s*(.+?)\s*\((.+?)\)\s*(.*)$/))return 'تسديدة '+m[1]+' ('+m[2]+') اتحظرت: '+arShot(m[3])+'.';
 if(m=t.match(/^Penalty saved!\s*(.+?)\s*\((.+?)\)\s*(.*)$/))return '🧤 ضربة جزاء متصدودة! '+m[1]+' ('+m[2]+').';
 if(m=t.match(/^Penalty missed!\s*(.+?)\s*\((.+?)\)(.*)$/))return 'ضربة جزاء ضايعة من '+m[1]+' ('+m[2]+')!';
 if(m=t.match(/^Foul by\s*(.+?)\s*\((.+?)\)\.?\s*$/))return 'فاول من '+m[1]+' ('+m[2]+').';
 if(m=t.match(/^(.+?)\s*\((.+?)\)\s*wins a free kick in the attacking half/))return 'ضربة حرة هجومية لـ '+m[1]+' ('+m[2]+').';
 if(m=t.match(/^(.+?)\s*\((.+?)\)\s*wins a free kick/))return 'ضربة حرة لـ '+m[1]+' ('+m[2]+').';
 if(m=t.match(/^Corner,\s*(.+?)\.\s*Conceded by\s*(.+?)\.?\s*$/))return 'كورنر لـ '+m[1]+' بعد تدخل '+m[2]+'.';
 if(m=t.match(/^Corner,\s*(.+?)\.?\s*$/))return 'كورنر لـ '+m[1]+'.';
 if(m=t.match(/^Offside,\s*(.+?)\..*?but\s*(.+?)\s*is caught offside/))return '🚩 تسلل على '+m[2]+' ('+m[1]+').';
 if(m=t.match(/^Offside,\s*(.+?)\.?\s*$/))return '🚩 تسلل ضد '+m[1]+'.';
 if(m=t.match(/^Substitution,\s*(.+?)\.\s*(.+?)\s*replaces\s*(.+?)\.?\s*$/))return '🔁 تبديل في '+m[1]+': '+m[2]+' ينزل مكان '+m[3]+'.';
 if(m=t.match(/^(.+?)\s*\((.+?)\)\s*is shown the yellow card\s*(.*)$/))return '🟨 كارت أصفر لـ '+m[1]+' ('+m[2]+')'+(m[3]?' - '+arShot(m[3].replace(/\.*$/,'')):'')+'.';
 if(m=t.match(/^(.+?)\s*\((.+?)\)\s*is shown the red card\s*(.*)$/))return '🟥 كارت أحمر لـ '+m[1]+' ('+m[2]+')!';
 if(m=t.match(/^Second yellow card to\s*(.+?)\s*\((.+?)\)/))return '🟨🟥 إنذار تاني وطرد لـ '+m[1]+' ('+m[2]+')!';
 if(m=t.match(/^First Half ends,\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)/))return 'نهاية الشوط الأول: '+m[1]+' '+m[2]+' - '+m[3]+' '+m[4]+'.';
 if(m=t.match(/^Second Half ends,\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)/))return 'صافرة النهاية! '+m[1]+' '+m[2]+' - '+m[3]+' '+m[4]+'.';
 if(m=t.match(/^Match ends,\s*(.+?)\s*(\d+),\s*(.+?)\s*(\d+)/))return 'انتهى الماتش: '+m[1]+' '+m[2]+' - '+m[3]+' '+m[4]+'.';
 if(/^First Half begins/.test(t))return 'بداية الشوط الأول.';
 if(/^Second Half begins/.test(t))return 'بداية الشوط التاني.';
 if(/^Match begins/.test(t))return 'بداية الماتش.';
 if(/^Delay over/.test(t))return 'الماتش رجع يشتغل.';
 if(/^Lineups are announced/.test(t))return 'التشكيل معلن.';
 if(/^VAR Decision/.test(t))return 'قرار الفار: '+t.replace(/^VAR Decision:?\s*/,'')+'.';
 if(/^Hand ball by\s*(.+?)\s*\((.+?)\)/.exec(t)&&(m=t.match(/^Hand ball by\s*(.+?)\s*\((.+?)\)/)))return 'لمسة يد على '+m[1]+' ('+m[2]+').';
 const s2=arShot(t);return s2===t?t:s2}
window.arComm=arComm;

// 14 article & commentary
 if(s.article?.headline)card('الخبر',`<b>${s.article.headline}</b><div class="big mut">${s.article.description||''}</div>`);
 card(`التعليق الكامل (${(s.commentary||[]).length})`,`<details><summary>اعرض</summary>${(s.commentary||[]).map(c=>`<div class="ev"><bdi>${c.time?.displayValue||''}</bdi> ${arComm(c.text)}</div>`).join('')}</details>`);
 // 15 standings
 // 9-tools feature batch
 const TN={codex:'Kareem • مؤشرات متقدمة',opencode:'Nour • سياق وفورمة',gemini:'Salma • رسومات',qwen:'Hassan • سرد وحكي',kilo:'Mariam • جودة البيانات',cline:'Omar • تقارير',goose:'Laila • سكريبتات صوتية',hermes:'Tarek • توحيد وتطبيع',aider:'Youssef • عرض وتجميع'};
 let ft=0;
 const BAD=/جماهير|الجماهير|حماس|أجواء|الأجواء|مدرجات|هتاف|صخب|ضجيج|الطقس|طقس|مزاج|ملحمة|ملحمي|لهب|نار|سحر|دراما|ساحرة|تاريخي|لا ينسى|لن ينسى|بكاء|دموع/;
 const clean=html=>html.replace(/>([^<>]+)</g,(m,t)=>'>'+t.split(/(?<=[.!؟?])\s+/).filter(x=>!BAD.test(x)).join(' ')+'<');
 const txt=h=>h.replace(/<[^>]*>/g,'').trim();
 const mk=(src)=>Object.entries(src||{}).map(([t,fns])=>{let h='',c=0;fns.forEach(f=>{try{const r=f(s);if(r&&r.html){let hh=r.html;if(t=='qwen'){hh=clean(hh);if(txt(hh).length<15)return}c++;h+=`<div class="card" style="margin:6px 0"><h3>${r.title||r.key}</h3>${hh}</div>`}}catch(e){}});return {t,c,h}});
 const FA=mk(window.FEATS),FB=mk(window.FEATS2);
 const fb=Object.keys(TN).map(t=>{const a=FA.find(x=>x.t==t)||{c:0,h:''},b=FB.find(x=>x.t==t)||{c:0,h:''};const c=a.c+b.c;ft+=c;return c?`<details><summary>${TN[t]||t} (${c})</summary>${a.h}${b.h}</details>`:''}).join('');
 if(ft){S.feat+=ft;out.push(`<div class="card"><h3>🧰 ميزات إضافية من الأدوات التسعة (${ft})</h3>${fb}</div>`)}
 // AI narrative
 const facts=`${hn} ${H.score}-${A.score} ${an}. استحواذ ${pos}. تسديدات ${sh}. على المرمى ${so}. أهداف: ${goals.map(k=>k.clock.displayValue+' '+(k.participants?.[0]?.athlete.displayName||'')).join('، ')}.`;
 window._facts=facts;
 out.push(`<div class="card"><h3>🤖 شرح بالذكاء الاصطناعي (نموذج مفتوح المصدر شغال في متصفحك، مجاني)</h3><button onclick="ai()">اشرحلي الماتش كأني بتعلم</button><div id="ai" class="big"></div></div>`);
 $('#fc').textContent=`• ${S.feat+1} قسم تحليل`;
 return out.join('')}
async function ai(){const el=$('#ai');el.textContent='بحمل النموذج (أول مرة ~400MB) ...';
 try{const w=await import('https://esm.run/@mlc-ai/web-llm');const e=await w.CreateMLCEngine('Qwen2.5-0.5B-Instruct-q4f16_1-MLC',{initProgressCallback:p=>el.textContent=p.text});
 const r=await e.chat.completions.create({messages:[{role:'system',content:window.NT42},{role:'user',content:'حلل الماتش واشرح الدروس: '+window._facts}]});el.textContent=r.choices[0].message.content}catch(err){el.textContent='متصفحك مش بيدعم تشغيل النموذج (محتاج WebGPU). التحليل اللي فوق شغال عادي.'}}
chips();location.hash.startsWith('#m')?openM(location.hash.slice(2),1):list();
