/* Match Lab pitch view: real lineups in formation + real event coordinates from ESPN. */
(function(){
const num=v=>parseFloat(v)||0;
const mnOf=c=>Math.floor((c?.value||0)/60);
const RANK={LB:0,LWB:0,'CD-L':0.5,LCB:0.5,CB:1,CD:1,SW:1,'CD-R':1.5,RCB:1.5,RWB:2,RB:2,
 LDM:0,'DM':1,RDM:2,'CM-L':0,LCM:0,LM:-1,CM:1,'CM-R':2,RCM:2,RM:3,LAM:0,AM:1,RAM:2,LW:-1,LF:0,SS:0.8,F:1,CF:1,ST:1,RF:2,RW:3};
const DEPTH={DM:0,LDM:0,RDM:0,CDM:0,CM:1,'CM-L':1,'CM-R':1,LCM:1,RCM:1,LM:1.5,RM:1.5,AM:2,LAM:2,RAM:2,CAM:2};
const lineOf=a=>{a=a||'';if(a=='G'||a=='GK')return 0;if(/F$|^F|ST|CF|SS|LW|RW|^W/.test(a)&&!/^DM|CM|AM/.test(a))return 4;if(/B$|^CD|^SW|CB|WB/.test(a))return 1;return 2.5};
function layout(r){ // returns [{p,x,y}] for starters, x in 0..52 (own half), y 0..68
 const st=(r.roster||[]).filter(p=>p.starter);const f=(r.formation||'4-4-2').split('-').map(Number).filter(n=>n>0);
 const gk=st.filter(p=>lineOf(p.position?.abbreviation)==0);
 const def=st.filter(p=>lineOf(p.position?.abbreviation)==1),fw=st.filter(p=>lineOf(p.position?.abbreviation)==4),mid=st.filter(p=>lineOf(p.position?.abbreviation)==2.5);
 mid.sort((a,b)=>(DEPTH[a.position?.abbreviation]??1)-(DEPTH[b.position?.abbreviation]??1));
 const lines=[];let rest=[...mid];
 // formation lines: first = defenders, last = forwards, middle = midfield rows
 const nmid=f.slice(1,-1);
 const rows=[def,...nmid.map(n=>{const g=rest.splice(0,n);return g}),fw];
 // fix mismatches: move extra/shortfall players between rows to match the formation counts
 const want=f;const flat=[...def,...mid,...fw];let i=0;
 const rows2=want.map(n=>{const g=flat.slice(i,i+n);i+=n;return g});
 const use=(rows.every((g,k)=>g.length==want[k]))?rows:rows2;
 const out=[];if(gk[0])out.push({p:gk[0],x:5,y:34});
 const n=use.length;
 use.forEach((g,k)=>{const x=n>1?16+k*(34/(n-1)):30;const s=[...g].sort((a,b)=>(RANK[a.position?.abbreviation]??1)-(RANK[b.position?.abbreviation]??1));
  s.forEach((p,j)=>out.push({p,x,y:(j+1)*68/(s.length+1)}))});
 return out}
window.pvLayout=layout;
window.pitchView=function(s){
 window._pvSummary=s;
 const comp=s.header.competitions[0],cs=comp.competitors,H=cs.find(x=>x.homeAway=='home'),A=cs.find(x=>x.homeAway=='away');
 const rs=s.rosters||[];if(rs.length<2||!(rs[0].roster||[]).length)return '';
 const teams=[H,A].map((c,i)=>{const r=rs.find(x=>x.team.id==c.team.id)||rs[i];return {c,r,id:c.team.id,name:c.team.displayName,home:i==0,color:'#'+(c.team.color||(i?'4aa8ff':'35d07f')),L:layout(r)}});
 // plays
 const raw=(s.commentary||[]).filter(c=>c.play).map(c=>c.play);const seen=new Set(),plays=[];
 raw.forEach(p=>{if(!seen.has(p.id)){seen.add(p.id);plays.push(p)}});
 (s.keyEvents||[]).forEach(k=>{if(!seen.has(k.id)){seen.add(k.id);plays.push(k)}});
 plays.forEach(p=>{p._t=p.type?.type||'';p._m=mnOf(p.clock);p._team=p.team?.id||(p.team?.displayName==teams[0].name?teams[0].id:p.team?.displayName==teams[1].name?teams[1].id:null)});
 plays.sort((a,b)=>(a.sequence||0)-(b.sequence||0)||a._m-b._m);
 const maxM=Math.max(90,...plays.map(p=>p._m));
 const isGoal=p=>/^goal|penalty---scored/.test(p._t)&&p.scoringPlay!==false||p.scoringPlay;
 const sideOf=id=>teams.findIndex(t=>t.id==id);
 const pt=(p,key,k2)=>{ // pitch coords
  const X=p[key],Y=p[k2];if(X==null||Y==null)return null;const sd=sideOf(p._team);if(sd<0)return null;
  return sd==0?[X*1.05,Y*0.68]:[105-X*1.05,68-Y*0.68]};
 const subs=plays.filter(p=>p._t=='substitution');
 const nameKey=n=>(n||'').trim();
 // per-player index
 const info={};
 teams.forEach((t,ti)=>(t.r.roster||[]).forEach(p=>{const n=nameKey(p.athlete.displayName);info[n]={n,team:ti,p,st:Object.fromEntries((p.stats||[]).map(x=>[x.name,num(x.value)])),ev:[],inM:p.starter?0:null,outM:null}}));
 subs.forEach(p=>{const a=nameKey(p.participants?.[0]?.athlete.displayName),b=nameKey(p.participants?.[1]?.athlete.displayName);if(info[a])info[a].inM=p._m;if(info[b])info[b].outM=p._m});
 plays.forEach(p=>{(p.participants||[]).forEach((q,idx)=>{const n=nameKey(q.athlete.displayName);if(info[n])info[n].ev.push({p,idx})})});
 const ratingOf=i=>{const st=i.st;const g=k=>st[k]||0;return Math.max(3,Math.min(10,6+g('totalGoals')*1.2+g('goalAssists')*0.8+g('shotsOnTarget')*0.25+g('saves')*0.3-g('foulsCommitted')*0.1-g('yellowCards')*0.4-g('redCards')*2-g('ownGoals')*1.5+(g('shotsFaced')&&!g('goalsConceded')?0.6:0)))};
 const V={t:maxM,sel:null,show:{shot:true,goal:true,foul:true,off:true,corner:false},only:null};
 window._pvState=V;
 function slotsAt(T){ // who is on pitch at minute T, with sub replacement into slot
  return teams.map((t,ti)=>{const sl=t.L.map(o=>({o,p:o.p,name:nameKey(o.p.athlete.displayName)}));
   subs.filter(p=>p._m<=T&&sideOf(p._team)==ti).forEach(p=>{const a=nameKey(p.participants?.[0]?.athlete.displayName),b=nameKey(p.participants?.[1]?.athlete.displayName);const slot=sl.find(x=>x.name==b);const pl=(t.r.roster||[]).find(x=>nameKey(x.athlete.displayName)==a);if(slot&&pl){slot.p=pl;slot.name=a;slot.subbed=true}});
   return sl})}
 function badge(name,T){let g=0,y=0,r=0,og=0;(info[name]?.ev||[]).forEach(({p,idx})=>{if(p._m>T||idx!=0)return;if(isGoal(p)){/own/.test(p._t)?og++:g++}else if(/yellow/.test(p._t))y++;else if(/red/.test(p._t))r++});return {g,y,r,og}}
 function score(T){const sc=[0,0];plays.forEach(p=>{if(p._m>T||!isGoal(p))return;let sd=sideOf(p._team);if(/own/.test(p._t))sd=1-sd;if(sd>=0)sc[sd]++});return sc}
 function svg(){const T=V.t;const parts=[];
  parts.push('<rect x="0" y="0" width="105" height="68" fill="#15803d"/>');
  for(let i=0;i<7;i++)parts.push(`<rect x="${i*15}" y="0" width="7.5" height="68" fill="#16863f" opacity=".5"/>`);
  parts.push('<g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".35"><rect x=".3" y=".3" width="104.4" height="67.4"/><line x1="52.5" y1="0" x2="52.5" y2="68"/><circle cx="52.5" cy="34" r="9.15"/><rect x=".3" y="13.8" width="16.5" height="40.3"/><rect x=".3" y="24.8" width="5.5" height="18.3"/><rect x="88.2" y="13.8" width="16.5" height="40.3"/><rect x="99.2" y="24.8" width="5.5" height="18.3"/></g>');
  const sel=V.sel;
  plays.forEach(p=>{if(p._m>T)return;const sd=sideOf(p._team);if(sd<0)return;const col=teams[sd].color;let selOk=!V.only||(info[V.only]?.ev||[]).some(e=>e.p===p&&e.idx==0);
   if(V.only&&!selOk)return;
   const t=p._t;
   if(/^goal|penalty---scored|own-goal/.test(t)&&V.show.goal){const a=pt(p,'fieldPositionX','fieldPositionY'),b=pt(p,'fieldPosition2X','fieldPosition2Y');if(a){if(b)parts.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#fff" stroke-width=".6"/>`);parts.push(`<circle cx="${a[0]}" cy="${a[1]}" r="1.6" fill="#fff" stroke="${col}" stroke-width=".7"><title>${p.shortText||p.text||'هدف'} ${p._m}'</title></circle>`)}}
   else if(/^shot/.test(t)&&V.show.shot){const a=pt(p,'fieldPositionX','fieldPositionY'),b=pt(p,'fieldPosition2X','fieldPosition2Y');const c=/on-target/.test(t)?'#4aa8ff':/blocked/.test(t)?'#ff9f43':'#9aa6bd';if(a){if(b)parts.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width=".35" stroke-dasharray="1 .7" opacity=".9"/>`);parts.push(`<circle cx="${a[0]}" cy="${a[1]}" r="1" fill="${c}"><title>${p.text||''} ${p._m}'</title></circle>`)}}
   else if(/foul|handball/.test(t)&&V.show.foul){const a=pt(p,'fieldPositionX','fieldPositionY');if(a)parts.push(`<rect x="${a[0]-.8}" y="${a[1]-.8}" width="1.6" height="1.6" fill="#ffd45a" opacity=".85"><title>${p.text||''} ${p._m}'</title></rect>`)}
   else if(/offside/.test(t)&&V.show.off){const a=pt(p,'fieldPositionX','fieldPositionY');if(a)parts.push(`<text x="${a[0]}" y="${a[1]}" font-size="3" text-anchor="middle" dominant-baseline="central">🚩<title>${p.text||''} ${p._m}'</title></text>`)}
  });
  const S=slotsAt(T);
  S.forEach((sl,ti)=>sl.forEach((x,k)=>{const o=x.o;const X=ti==0?o.x:105-o.x,Y=ti==0?o.y:68-o.y;const b=badge(x.name,T);const on=V.sel===x.name;const jr=x.p.jersey||'';
   parts.push(`<g style="cursor:pointer" onclick="pvPick('${x.name.replace(/'/g,"\\'")}')"><circle cx="${X}" cy="${Y}" r="${on?3.9:3.2}" fill="${teams[ti].color}" stroke="${on?'#ffd45a':'#fff'}" stroke-width="${on?.9:.5}"/><text x="${X}" y="${Y}" font-size="2.7" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central" style="paint-order:stroke;stroke:#0008;stroke-width:.5px">${jr}</text>`+
   `<text x="${X}" y="${Y+5.6}" font-size="2.3" fill="#fff" text-anchor="middle" style="paint-order:stroke;stroke:#000b;stroke-width:.6px">${(x.p.athlete.shortName||x.name).split(' ').slice(-1)[0]}</text>`+
   (b.g?`<text x="${X+3.3}" y="${Y-3}" font-size="2.8">⚽${b.g>1?b.g:''}</text>`:'')+(b.y?`<rect x="${X-4.6}" y="${Y-4.2}" width="1.8" height="2.6" fill="#ffd45a"/>`:'')+(b.r?`<rect x="${X-4.6}" y="${Y-4.2}" width="1.8" height="2.6" fill="#ff3b3b"/>`:'')+(x.subbed?`<text x="${X-3.6}" y="${Y+3}" font-size="2.6">🔁</text>`:'')+`</g>`)}));
  return `<svg viewBox="-1 -1 107 70" style="width:100%;border-radius:10px;touch-action:manipulation">${parts.join('')}</svg>`}
 function panel(){const n=V.sel;if(!n||!info[n])return '<div class="mut" style="padding:8px">اضغط على أي لاعب في الملعب لتشوف كل اللي عمله في الماتش.</div>';
  const i=info[n],t=teams[i.team],st=i.st,p=i.p;const g=k=>st[k]||0;const end=i.outM??maxM,start=i.inM??0,mins=i.inM===null&&!p.starter?0:Math.max(0,end-start);
  const lines=[];
  const evs=i.ev.slice().sort((a,b)=>a.p._m-b.p._m);
  evs.forEach(({p,idx})=>{const t=p._t,m=p._m+"'";const o=p.participants?.[1-idx]?.athlete.displayName;
   if(/^goal|penalty---scored/.test(t)&&idx==0)lines.push(`⚽ ${m} سجل هدف${/header/.test(t)?' بالراس':/volley/.test(t)?' فولية':/penalty/.test(t)?' من ركلة جزاء':''}${o?' (صناعة: '+o+')':''}`);
   else if(/^goal|penalty---scored/.test(t)&&idx==1)lines.push(`🅰️ ${m} صنع هدف لـ ${o||''}`);
   else if(/own-goal/.test(t)&&idx==0)lines.push(`🥅 ${m} هدف عكسي`);
   else if(/yellow/.test(t))lines.push(`🟨 ${m} كارت أصفر`);else if(/red/.test(t))lines.push(`🟥 ${m} كارت أحمر`);
   else if(/^shot/.test(t)&&idx==0)lines.push(`🎯 ${m} ${/on-target/.test(t)?'تسديدة على المرمى':/blocked/.test(t)?'تسديدة اتصدت':'تسديدة برا المرمى'}`);
   else if(/^shot/.test(t)&&idx==1)lines.push(`➡️ ${m} مرر تمريرة تسديدة لـ ${o||''}`);
   else if(/foul/.test(t)&&idx==0)lines.push(`⚠️ ${m} ارتكب خطأ${o?' على '+o:''}`);
   else if(/foul/.test(t)&&idx==1)lines.push(`🤕 ${m} اتعمل عليه خطأ`);
   else if(/offside/.test(t)&&idx==0)lines.push(`🚩 ${m} تسلل`);else if(/handball/.test(t)&&idx==0)lines.push(`✋ ${m} لمسة يد`);
   else if(t=='substitution')lines.push(idx==0?`🔼 ${m} دخل مكان ${o||''}`:`🔽 ${m} خرج وحل مكانه ${o||''}`);
   else lines.push(`• ${m} ${p.shortText||t}`)});
  const mist=[];if(g('foulsCommitted')>=3)mist.push(`${g('foulsCommitted')} أخطاء: خشونة`);if(g('yellowCards'))mist.push('كارت أصفر');if(g('redCards'))mist.push('كارت أحمر');if(g('ownGoals'))mist.push('هدف عكسي');const off=evs.filter(e=>/offside/.test(e.p._t)&&e.idx==0).length;if(off)mist.push(off+' تسلل');const offT=evs.filter(e=>/shot-off|blocked/.test(e.p._t)&&e.idx==0).length;if(offT>=2)mist.push(offT+' تسديدات ضايعة');
  const row=(a,b)=>`<td class="mut">${a}</td><td><b>${b}</b></td>`;
  const stats=[['أهداف',g('totalGoals')],['صناعة',g('goalAssists')],['تسديدات',g('totalShots')],['على المرمى',g('shotsOnTarget')],['أخطاء ارتكبها',g('foulsCommitted')],['أخطاء عليه',g('foulsSuffered')],['تصديات',g('saves')],['استقبل',g('goalsConceded')]].filter(x=>x[1]||/أهداف|تسديدات/.test(x[0]));
  const showOn=V.only==n;
  return `<div class="card" style="margin:8px 0;border-color:${t.color}"><div class="row" style="justify-content:space-between"><div><b style="font-size:16px">${p.jersey?'#'+p.jersey+' ':''}${i.n}</b><div class="mut">${t.name} • ${p.position?.displayName||''} • ${p.starter?'أساسي':p.subbedIn?'بديل':'احتياطي'}${t.r.formation?' • <bdi>'+t.r.formation+'</bdi>':''}</div></div><div style="text-align:center"><div style="font-size:26px;font-weight:800;color:var(--a)">${ratingOf(i).toFixed(1)}</div><div class="mut" style="font-size:11px">تقييم محسوب</div></div></div>
  <div class="row" style="margin:6px 0"><span class="pill">⏱ ${mins} دقيقة</span>${stats.map(x=>`<span class="pill">${x[0]}: ${x[1]}</span>`).join('')}</div>
  ${mist.length?`<div class="lesson"><b>أخطاء/ملاحظات:</b> ${mist.join(' • ')}</div>`:''}
  <div>${lines.map(l=>`<div class="ev">${l}</div>`).join('')||'<div class="mut">مفيش أحداث مسجلة للاعب ده في الماتش.</div>'}</div>
  <div style="margin-top:6px"><button onclick="pvOnly('${n.replace(/'/g,"\\'")}')">${showOn?'اعرض كل أحداث الماتش':'اعرض أحداثه بس على الملعب'}</button></div></div>`}
 function bar(){const sc=score(V.t);return `<div class="m" style="cursor:default"><div class="tm"><span style="width:12px;height:12px;border-radius:50%;background:${teams[0].color};display:inline-block"></span>${teams[0].name}</div><div class="sc">${sc[0]} - ${sc[1]}<div class="st">${V.t>=maxM?'نهاية الماتش':"الدقيقة "+V.t+"'"}</div></div><div class="tm e">${teams[1].name}<span style="width:12px;height:12px;border-radius:50%;background:${teams[1].color};display:inline-block"></span></div></div>`}
 function draw(){const el=document.getElementById('pv');if(!el)return;el.querySelector('#pv-bar').innerHTML=bar();el.querySelector('#pv-svg').innerHTML=svg();el.querySelector('#pv-panel').innerHTML=panel();el.querySelector('#pv-t').value=V.t;el.querySelector('#pv-tl').textContent=V.t+"'"}
 window.pvPick=n=>{V.sel=V.sel===n?null:n;if(V.only&&V.sel!==V.only)V.only=null;draw()};
 window.pvOnly=n=>{V.only=V.only===n?null:n;draw()};
 window.pvT=v=>{V.t=+v;draw()};
 window.pvToggle=k=>{V.show[k]=!V.show[k];document.querySelectorAll('#pv [data-k]').forEach(b=>b.classList.toggle('on',!!V.show[b.dataset.k]));draw()};
 let timer=null;window.pvPlay=()=>{if(timer){clearInterval(timer);timer=null;document.getElementById('pv-play').textContent='▶ شغّل الماتش';return}if(V.t>=maxM)V.t=0;document.getElementById('pv-play').textContent='⏸ وقف';timer=setInterval(()=>{if(!document.getElementById('pv')){clearInterval(timer);timer=null;return}V.t++;draw();if(V.t>=maxM){clearInterval(timer);timer=null;document.getElementById('pv-play').textContent='▶ شغّل الماتش'}},350)};
 setTimeout(draw,0);
 const bench=teams.map(t=>`<details><summary>${t.name}: الاحتياطي</summary>${(t.r.roster||[]).filter(p=>!p.starter).map(p=>`<span class="pill" style="cursor:pointer" onclick="pvPick('${p.athlete.displayName.replace(/'/g,"\\'")}')">${p.jersey||''} ${p.athlete.displayName}${p.subbedIn?' 🔼':''}</span>`).join('')}</details>`).join('');
 return `<div class="card" id="pv"><h3>🏟️ الملعب: التشكيلة والأحداث الحقيقية</h3><div id="pv-bar"></div>
 <div class="row" style="margin:6px 0"><button data-k="shot" class="on" onclick="pvToggle('shot')">🎯 تسديدات</button><button data-k="goal" class="on" onclick="pvToggle('goal')">⚽ أهداف</button><button data-k="foul" class="on" onclick="pvToggle('foul')">🟨 أخطاء</button><button data-k="off" class="on" onclick="pvToggle('off')">🚩 تسلل</button></div>
 <div id="pv-svg"></div>
 <div class="row" style="margin:6px 0"><button id="pv-3d" onclick="window.open3D?open3D():alert('جاري التحميل')" style="background:#35d07f;color:#04210f;font-weight:800">🎥 شاهد الماتش 3D</button><button id="pv-play" onclick="pvPlay()">▶ شغّل الماتش</button><input id="pv-t" type="range" min="0" max="${maxM}" value="${maxM}" style="flex:1" oninput="pvT(this.value)"><b id="pv-tl">${maxM}'</b></div>
 <div id="pv-panel"></div>${bench}
 <div class="mut" style="font-size:11px;margin-top:6px">المصدر: ESPN. أماكن اللاعبين مرسومة من التشكيلة الرسمية (مش تتبع حقيقي لحركتهم). أماكن التسديدات والأخطاء والتسللات إحداثيات حقيقية من تسجيل الماتش. التمريرات ومسار اللاعبين مش متاحين في أي مصدر مجاني.</div></div>`;
};
})();
