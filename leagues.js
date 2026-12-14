/* Match Lab: all leagues. ESPN (about 220 soccer competitions, full match data) + TheSportsDB free API (Egyptian and Arab leagues: fixtures, scores, tables).
   TheSportsDB free tier has no lineups or event coordinates, so those matches show score and info only (stated on the page). */
(function(){
/* LG lives in app.js as a top-level const. Do not depend on it: if app.js fails or an old copy is cached, this file must still run. */
const LGT=(typeof LG!=='undefined')?LG:(window.LG||(window.LG={}));
const TS='https://www.thesportsdb.com/api/v1/json/123/';
const AR={'Egyptian Premier League':'الدوري المصري الممتاز','Egypt League Cup':'كأس الرابطة المصرية','Saudi Pro League':'الدوري السعودي','FIFA World Cup':'كأس العالم','Africa Cup of Nations':'كأس الأمم الأفريقية','CAF Champions League':'دوري أبطال أفريقيا','CAF Confederation Cup':'الكونفدرالية الأفريقية','Arabian Gulf Cup':'كأس الخليج العربي','UEFA Champions League':'دوري أبطال أوروبا','UEFA Europa League':'الدوري الأوروبي','English Premier League':'الدوري الإنجليزي','Spanish LALIGA':'الدوري الإسباني','Italian Serie A':'الدوري الإيطالي','German Bundesliga':'الدوري الألماني','French Ligue 1':'الدوري الفرنسي'};
const nm=n=>AR[n]?AR[n]+' · '+n:n;
const get=async u=>{for(const x of [u,u.replace('site.api','site.web.api')]){try{const r=await fetch(x);if(r.ok)return await r.json()}catch(e){}}throw 0};
const cache=(k,ttl)=>{try{const o=JSON.parse(localStorage.getItem(k)||'null');if(o&&Date.now()-o.t<ttl)return o.v}catch(e){}return null};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify({t:Date.now(),v}))}catch(e){}};
let ALL=[]; // {k,name,src}
async function loadEspn(){let v=cache('ml_espn',864e5);if(!v){try{const d=await get('https://site.api.espn.com/apis/site/v2/leagues/dropdown?sport=soccer&limit=500');v=(d.leagues||[]).map(l=>({k:l.slug,name:l.name,st:l.hasStandings!==false}));save('ml_espn',v)}catch(e){v=[]}}return v.map(l=>({k:l.k,name:l.name,src:'ESPN'}))}
const CT=['Egypt','Saudi_Arabia','Morocco','Algeria','Tunisia','United_Arab_Emirates','Qatar','Jordan','Iraq','Kuwait','Bahrain','Oman','Libya','Sudan','Lebanon','Syria','Palestine','Yemen'];
const SEED=[{k:'tsdb:4829',name:'Egyptian Premier League',src:'TSDB'},{k:'tsdb:5185',name:'Egypt League Cup',src:'TSDB'}];
async function loadTs(){let v=cache('ml_ts',6048e5);if(!v){v=[];for(const c of CT){try{const r=await fetch(TS+'search_all_leagues.php?c='+c+'&s=Soccer');if(!r.ok)continue;const d=await r.json();(d.countries||[]).forEach(l=>v.push({k:'tsdb:'+l.idLeague,name:l.strLeague,cc:c}))}catch(e){}await new Promise(r=>setTimeout(r,500))}if(v.length>3)save('ml_ts',v)}
 return v.map(l=>({k:l.k,name:l.name+(l.cc?' ('+l.cc.replace(/_/g,' ')+')':''),src:'TSDB'}))}
async function init(){ALL=[...SEED,...await loadEspn()];render();const ts=await loadTs();const have=new Set(ALL.map(x=>x.k));ts.forEach(l=>{if(!have.has(l.k)){ALL.push(l);have.add(l.k)}});ALL.forEach(l=>{if(!LGT[l.k])LGT[l.k]=AR[l.name]||l.name.replace(/ \(.*/,'')});render()}
// ---- league picker ----
const btn=document.createElement('button');btn.id='allbtn';btn.textContent='🔎 كل الدوريات';btn.style.cssText='background:#35d07f;color:#04210f;font-weight:800;margin:4px';
const wrap=document.getElementById('lg');wrap.parentNode.insertBefore(btn,wrap);
const pk=document.createElement('div');pk.style.cssText='display:none;position:fixed;inset:0;z-index:50;background:#0b1220f2;padding:12px;overflow:auto;direction:rtl';
pk.innerHTML='<div style="display:flex;gap:8px;margin-bottom:8px"><input id="lq" placeholder="ابحث عن دوري أو بطولة أو دولة (Egypt, Saudi, CAF...)" style="flex:1;padding:12px;border-radius:10px;border:1px solid #fff3;background:#16213a;color:#fff;font-size:16px"><button id="lx">✕</button></div><div id="ll"></div>';document.body.appendChild(pk);
function render(){const q=(pk.querySelector('#lq').value||'').trim().toLowerCase();const L=ALL.filter(l=>!q||l.name.toLowerCase().includes(q)||(AR[l.name]||'').includes(q)||l.k.includes(q));
 pk.querySelector('#ll').innerHTML=`<div style="color:#9fb0d0;font-size:12px;margin:4px">${ALL.length} دوري وبطولة · ${L.length} نتيجة</div>`+L.slice(0,300).map(l=>`<div class="card" data-k="${l.k}" style="cursor:pointer;padding:10px">${nm(l.name)} <small style="color:#9fb0d0">${l.src=='TSDB'?'· نتائج وجداول':'· تفاصيل كاملة'}</small></div>`).join('')}
pk.querySelector('#lq').oninput=render;pk.querySelector('#lx').onclick=()=>pk.style.display='none';
pk.querySelector('#ll').onclick=e=>{const c=e.target.closest('[data-k]');if(!c)return;const k=c.dataset.k;const l=ALL.find(x=>x.k==k);LGT[k]=AR[l.name]||l.name;S.lg=localStorage.lg=k;pk.style.display='none';chips();list()};
btn.onclick=()=>{pk.style.display='block';render();pk.querySelector('#lq').focus()};
// ---- TSDB adapters ----
const isT=()=>String(S.lg).startsWith('tsdb:');
const tid=()=>S.lg.slice(5);
function conv(e){const st=e.strStatus||'';const fin=/FT|AET|PEN|Finished|Match Finished/i.test(st);const live=/^(1H|2H|HT|ET|LIVE|P)$/i.test(st)||/live|in play/i.test(st);const state=live?'in':fin?'post':'pre';
 const date=(e.strTimestamp||(e.dateEvent+'T'+(e.strTime||'00:00:00')))+(/Z|\+/.test(e.strTimestamp||'')?'':'Z');
 return {id:'t'+e.idEvent,name:e.strEvent||(e.strHomeTeam+' vs '+e.strAwayTeam),date,_t:e,status:{displayClock:st,type:{state}},competitions:[{competitors:[{homeAway:'home',score:e.intHomeScore??'',team:{displayName:e.strHomeTeam,logo:e.strHomeTeamBadge?e.strHomeTeamBadge+'/tiny':''}},{homeAway:'away',score:e.intAwayScore??'',team:{displayName:e.strAwayTeam,logo:e.strAwayTeamBadge?e.strAwayTeamBadge+'/tiny':''}}]}]}}
const _list=window.list;
window.list=async function(){if(!isT())return _list();
 $('#dt').value=S.date.toISOString().slice(0,10);location.hash='';$('#app').innerHTML='<div class="card">جاري التحميل...</div>';
 const d=S.date.toISOString().slice(0,10);let ev=[];
 try{const r=await fetch(TS+'eventsday.php?d='+d+'&l='+tid());const j=await r.json();ev=j.events||[]}catch(e){}
 if(!ev.length){ // fall back to latest + next matches of the league
  for(const ep of ['eventspastleague.php','eventsnextleague.php']){try{const j=await (await fetch(TS+ep+'?id='+tid())).json();ev=ev.concat(j.events||[])}catch(e){}}
  S._note='مفيش ماتشات في اليوم ده. ده آخر وأقرب ماتش للدوري.'}else S._note='';
 S.ev=ev.map(conv);window.render();if(S._note&&S.ev.length)$('#app').insertAdjacentHTML('afterbegin','<div class="card" style="color:#ffd45a">'+S._note+'</div>')};
const _table=window.table;
window.table=async function(){if(!isT())return _table();const el=$('#app');el.innerHTML='<div class="card">جاري تحميل الترتيب...</div>';
 try{let ss='';const lg=await (await fetch(TS+'lookupleague.php?id='+tid())).json();ss=lg.leagues?.[0]?.strCurrentSeason||'';
  const j=await (await fetch(TS+'lookuptable.php?l='+tid()+'&s='+ss)).json();const t=j.table||[];if(!t.length)throw 0;
  el.innerHTML=`<div class="card"><h3>جدول ${LGT[S.lg]||''} ${ss}</h3><table><tr><th>#</th><th>الفريق</th><th>لعب</th><th>ف</th><th>ت</th><th>خ</th><th>فارق</th><th>نقاط</th></tr>${t.map(r=>`<tr><td>${r.intRank}</td><td>${r.strTeam}</td><td>${r.intPlayed}</td><td>${r.intWin}</td><td>${r.intDraw}</td><td>${r.intLoss}</td><td>${r.intGoalDifference}</td><td><b>${r.intPoints}</b></td></tr>`).join('')}</table></div>`}catch(e){el.innerHTML='<div class="card">الترتيب مش متاح مجاناً للدوري ده دلوقتي.</div>'}};
const _openM=window.openM;
window.mlBar=function(arr,h,a){const ev=(arr||[]).filter(x=>x.intTime&&!isNaN(+x.intTime)&&/goal|card|subst/i.test((x.strTimeline||'')+' '+(x.strTimelineDetail||'')));if(!ev.length)return'';const mx=Math.max(95,...ev.map(x=>+x.intTime+1));const ic=x=>{const t=((x.strTimeline||'')+' '+(x.strTimelineDetail||'')).toLowerCase();return /goal/.test(t)?'⚽':/red/.test(t)?'🟥':/yellow/.test(t)?'🟨':'🔁'};
 const dot=x=>{const home=x.strHome=='Yes';const l=Math.min(97,Math.max(3,(+x.intTime/mx)*100));return `<div title="${(x.strPlayer||'')} ${x.intTime}'" style="position:absolute;left:${l}%;${home?'top:0':'bottom:0'};transform:translateX(-50%);font-size:15px;text-align:center;line-height:1">${ic(x)}<div style="font-size:9px;color:#aab">${x.intTime}'</div></div>`};
 return `<div class="card"><h3>خط زمني للماتش (رسم تخطيطي - مش 3D)</h3><div style="display:flex;justify-content:space-between;font-size:11px;color:#aab"><span>${h}</span><span>${a}</span></div><div style="position:relative;height:84px;margin:6px 8px;direction:ltr"><div style="position:absolute;left:0;right:0;top:50%;height:3px;background:#2d3a5a"></div>${ev.map(dot).join('')}</div><small style="color:#aab">فوق: ${h} · تحت: ${a}. الأحداث من TheSportsDB وده مش تتبع حقيقي للاعيبة.</small></div>`};
window.openM=async function(id,nh){if(!String(id).startsWith('t'))return _openM(id,nh);
 if(!nh)location.hash='m'+id;const el=$('#app');el.innerHTML='<div class="card">جاري التحميل...</div>';
 let e=(S.ev.find(x=>x.id==id)||{})._t;try{const j=await (await fetch(TS+'lookupevent.php?id='+id.slice(1))).json();e=j.events?.[0]||e}catch(x){}
 if(!e){el.innerHTML='<button onclick="history.back()">← رجوع</button><div class="card">مقدرتش أحمل الماتش.</div>';return}
 const c=conv(e),st=c.status.type.state;const h=e.strHomeTeam,a=e.strAwayTeam;
 const rows=[['الدوري',e.strLeague],['الموسم',e.strSeason],['الجولة',e.intRound],['التاريخ',e.dateEvent],['الوقت (توقيت عالمي)',e.strTime],['الملعب',e.strVenue],['الحكم',e.strOfficial],['الجمهور',e.intSpectators],['الحالة',e.strStatus]].filter(r=>r[1]);
 let extra='';
 for(const [ep,t] of [['lookuptimeline.php','أحداث الماتش'],['lookuplineup.php','التشكيلة']]){try{const r=await fetch(TS+ep+'?id='+id.slice(1));const j=await r.json();const arr=j.timeline||j.lineup||[];if(arr.length&&ep=='lookuptimeline.php')extra+=window.mlBar(arr,h,a);if(arr.length)extra+=`<div class="card"><h3>${t}</h3>${arr.map(x=>`<div>${x.intTime?x.intTime+"' ":''}${x.strPlayer||''} ${x.strTimeline||x.strPosition||''} ${x.strTimelineDetail||''} <small>${x.strHome=='Yes'?h:x.strHome=='No'?a:''}</small></div>`).join('')}</div>`}catch(x){}}
 el.innerHTML=`<button onclick="history.back()">← رجوع</button><div class="card" style="text-align:center"><h2>${h} ${st=='pre'?'vs':e.intHomeScore+' - '+e.intAwayScore} ${a}</h2><div>${st=='post'?'انتهت':st=='in'?'🔴 مباشر':'لم تبدأ'}</div></div>
 <div class="card"><h3>بيانات الماتش</h3>${rows.map(r=>`<div>${r[0]}: <b>${r[1]}</b></div>`).join('')}</div>${extra}
 <div class="card" style="color:#ffd45a">بصراحة: المصدر المجاني للدوريات دي (TheSportsDB) بيدي النتائج والجداول والمواعيد بس. التشكيلات وأحداث الماتش ومواضع التسديدات (اللي بيتبني عليها الملعب والـ3D) مش متاحة مجاناً للدوري ده. لما أي مصدر مجاني يوفرها هتظهر أوتوماتيك.</div>`};
// default chips: Egyptian first
for(const k of Object.keys(LG))if(k=='egy.1')delete LGT[k];
const first={'tsdb:4829':'الدوري المصري','tsdb:5185':'كأس الرابطة المصرية','caf.champions':'دوري أبطال أفريقيا'};Object.assign(LG,first,LG);
const keep=Object.assign({},first,LG);for(const k of Object.keys(LG))delete LGT[k];Object.assign(LG,keep);
const FAV=['tsdb:4829','tsdb:5185','caf.champions','eng.1','esp.1','ita.1','ger.1','fra.1','uefa.champions','uefa.europa','ksa.1','eng.2','ned.1','por.1'];
window.chips=function(){const ks=[...FAV];if(!ks.includes(S.lg))ks.push(S.lg);$('#lg').innerHTML=ks.map(k=>`<button data-l="${k}" class="${k==S.lg?'on':''}">${LGT[k]||k}</button>`).join('')};
chips();init();
})();
