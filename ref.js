
window.mlCal119=function(){return `<div style="font-size:13px;line-height:1.9">الـxG اللي في الصفحة دي موديل بتاعي من مكان التسديدة وزاويتها ونوعها، مش رقم رسمي زي Opta. عشان أعرف أثق فيه قد إيه، جرّبته على <b>146 ماتش</b> خلصوا فعلًا (<b>4,153 تسديدة</b> و<b>375 هدف</b>، في الدوري الإيطالي والإسباني والإنجليزي من أول نوفمبر لـ 8 ديسمبر 2026): ظبطت المعايرة على نص الماتشات، وقست على النص التاني اللي الموديل ما شافهوش.</div>`+
   `<table style="margin-top:8px"><tr><th>فئة التسديدة</th><th>عدد</th><th>متوقع</th><th>فعلي</th></tr>`+
   `<tr><td class="mut">0.02 – 0.05</td><td>867</td><td>3.9%</td><td>3.2%</td></tr>`+
   `<tr><td class="mut">0.05 – 0.10</td><td>772</td><td>7.0%</td><td>9.2%</td></tr>`+
   `<tr><td class="mut">0.10 – 0.20</td><td>280</td><td>13.7%</td><td>11.4%</td></tr>`+
   `<tr><td class="mut">0.20 – 0.35</td><td>75</td><td>25.4%</td><td>29.3%</td></tr>`+
   `<tr><td class="mut">0.35 +</td><td>80</td><td>54.4%</td><td>37.5%</td></tr>`+
   '</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">الإجمالي مظبوط: <b>189</b> هدف متوقع مقابل <b>184</b> حصلوا فعلًا في نص العينة. لكن أكبر الفرص لسه الموديل بيكبّرها: بيقول <b>54%</b> والحقيقي <b>37.5%</b>، وده ضعف عارفه ولسه محتاج تصليح.</div>`+
   `<div style="font-size:12.5px;line-height:1.8;margin-top:6px">الموديل بيفرّق كويس بين الفرصة الكبيرة والصغيرة (AUC <b>0.76</b>). لكن مقياس Brier (الأقل أحسن) على مستوى التسديدة الواحدة <b>0.079</b> مقابل <b>0.081</b> لو خمّنت بنسبة ثابتة، يعني تحسن بسيط، والسبب إن الأهداف نادرة (9% من التسديدات) فالمقياس ده مش بيكافئ التفريق الحقيقي.</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">الأرقام دي محسوبة بره الصفحة على عينة ثابتة ومكتوبة هنا كنص، مش بتتحسب على تليفونك. من v131 بقيت أخصم من قيمة كل رأس (مش بس اللي ESPN يصنّفها رأس) وده قرّب الإجمالي من الأهداف الحقيقية.</div>`;};
window.mlMkt122=function(){return `<div style="font-size:13px;line-height:1.9">قبل ما تقارن توقعي بالسوق في كارت "موديلي مقابل السوق"، محتاج تعرف السوق نفسه بيغلط قد إيه. خدت أسعار الإغلاق من ESPN لـ <b>146 ماتش</b> خلصوا فعلًا (إيطاليا وإسبانيا وإنجلترا، من أول نوفمبر لـ 8 ديسمبر)، شلت الهامش، وقارنت الاحتمالات باللي حصل.</div>`+
   `<table style="margin-top:8px"><tr><th>البند</th><th>النتيجة</th></tr>`+
   `<tr><td class="mut">السوق اختار الفريق الغالب صح</td><td dir="ltr"><b>51.4%</b> (75 من 146)</td></tr>`+
   `<tr><td class="mut">دقة احتمالاته (Brier، الأقل أحسن)</td><td dir="ltr"><b>0.195</b></td></tr>`+
   `<tr><td class="mut">لو خمّنت بنسبة ثابتة (Brier)</td><td dir="ltr"><b>0.216</b></td></tr>`+
   `<tr><td class="mut">احتماله للتعادل مقابل اللي حصل</td><td dir="ltr"><b>24.0%</b> مقابل <b>25.3%</b></td></tr>`+
   '</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">يعني السوق أحسن من التخمين الثابت بحوالي <b>9.6%</b> بس، وبيكسب توقعه في نص الماتشات تقريبًا. ده طبيعي في كورة: التعادل والنتايج المفاجئة بتضرب أي توقع.</div>`+
   `<table style="margin-top:8px"><tr><th>احتمال المرشح</th><th>ماتشات</th><th>متوقع</th><th>فعلي</th></tr>`+
   `<tr><td class="mut">33-40%</td><td>15</td><td>38.0%</td><td>40.0%</td></tr>`+
   `<tr><td class="mut">40-45%</td><td>20</td><td>42.6%</td><td>40.0%</td></tr>`+
   `<tr><td class="mut">45-50%</td><td>35</td><td>47.4%</td><td>34.3%</td></tr>`+
   `<tr><td class="mut">50-55%</td><td>16</td><td>52.7%</td><td>62.5%</td></tr>`+
   `<tr><td class="mut">55-60%</td><td>16</td><td>57.1%</td><td>50.0%</td></tr>`+
   `<tr><td class="mut">60-70%</td><td>26</td><td>64.5%</td><td>61.5%</td></tr>`+
   `<tr><td class="mut">70%+</td><td>18</td><td>76.9%</td><td>83.3%</td></tr>`+
   '</table>'+
   `<div class="mut" style="font-size:11px;margin-top:6px">العينة 146 ماتش في 3 دوريات خلال 5 أسابيع، وأسعار الإغلاق من كتابة واحدة عن طريق ESPN. كل خانة فيها 15-35 ماتش بس، فالفروق الصغيرة بين المتوقع والفعلي مش معناها حاجة. الهامش اتشال بتوزيع نسبي.</div>`;};

window.mkBlk=function(card,xgCalc,plays,hn,an){
  const xr132=xgCalc(plays,hn,an);
  const T=[[hn,'h'],[an,'a']].map(([n,k])=>{const s=xr132.sh.filter(o=>o.tm==n),b=s.filter(o=>o.blk);
   return {n,s:s.length,b:b.length,xb:b.reduce((q,o)=>q+o.v,0),pc:s.length?100*b.length/s.length:0,big:b.slice().sort((p,q)=>q.v-p.v)[0]}});
  const H=T[0],A=T[1];
  if(H.s+A.s>0&&H.b+A.b>0){
   const w=T.slice().sort((x,y)=>y.pc-x.pc)[0],l=T.slice().sort((x,y)=>x.pc-y.pc)[0];
   const big=T.map(t=>t.big).filter(Boolean).sort((x,y)=>y.v-x.v)[0];
   const row=t=>`<tr><td class="mut">${t.n}</td><td>${t.s}</td><td><b>${t.b}</b></td><td>${t.pc.toFixed(0)}%</td><td dir="ltr">${t.xb.toFixed(2)}</td></tr>`;
   card('🧱 التسديدات المحجوبة: مين بيسدد في الزحمة',
    `<div style="font-size:13px;line-height:1.9">التسديدة المحجوبة = الكرة مش وصلت للمرمى لأن حد وقف قدامها، يعني الفريق بيسدد من غير مساحة.</div>`+
    `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدات</th><th>محجوبة</th><th>نسبة</th><th>xG منها</th></tr>`+row(H)+row(A)+'</table>'+
    `<div style="font-size:13px;line-height:1.9;margin-top:8px">${w.pc-l.pc>=8?`<b>${w.n}</b> بيسدد في زحمة أكتر: <b>${w.pc.toFixed(0)}%</b> من تسديداته اتحجبت مقابل <b>${l.pc.toFixed(0)}%</b> لـ ${l.n}.`:`الفريقين بيتحجبوا بنفس النسبة تقريبًا (${H.pc.toFixed(0)}% و${A.pc.toFixed(0)}%).`}`+
    (big?` أكبر فرصة اتحجبت كانت في الدقيقة ${big.min} وقيمتها ${big.v.toFixed(2)} xG.`:'')+`</div>`+
    `<div class="mut" style="font-size:11px;margin-top:6px">الحجب مسجل على الفريق اللي سدد مش على المدافع. الموديل بيخصم 15% من قيمة التسديدة المحجوبة.</div>`);
  }
 };

window.mkGM133=function(card,plays,hn,an,s){
 const B=[[0,15],[15,30],[30,45],[45,60],[60,75],[75,90],[90,999]];
 const L=['0-15','15-30','30-45','45-60','60-75','75-90','90+'];
 const S=[12.9, 14.1, 13.8, 18.8, 16.3, 17.1, 6.9];
 const g=[];
 const ke=(s&&s.keyEvents)||[];
 if(ke.length){
  ke.forEach(e=>{if(!e||!e.scoringPlay||e.shootout)return;const tm=(e.team&&e.team.displayName)||'';if(tm!=hn&&tm!=an)return;
   g.push({m:((e.clock&&e.clock.value)||0)/60,tm,min:(e.clock&&e.clock.displayValue)||'؟'})});
 }else{
  (plays||[]).forEach(p=>{const t=(p.type&&p.type.type)||'';
   if(!/^goal/.test(t)&&t!='penalty---scored')return;
   const tm=p.team&&p.team.displayName;if(tm!=hn&&tm!=an)return;
   const m=((p.clock&&p.clock.value)||0)/60;
   g.push({m,tm,min:(p.clock&&p.clock.displayValue)||'؟'})});
 }
 const cnt=B.map(b=>g.filter(o=>o.m>=b[0]&&o.m<b[1]).length);
 const mx=S.indexOf(Math.max.apply(null,S));
 const rows=B.map((b,i)=>`<tr><td class="mut" dir="ltr">${L[i]}</td><td dir="ltr">${S[i].toFixed(1)}%</td><td><b>${cnt[i]}</b></td></tr>`).join('');
 const mins=g.slice().sort((x,y)=>x.m-y.m).map(o=>o.min).join('، ');
 const heavy=cnt.indexOf(Math.max.apply(null,cnt));
 card('⏰ إمتى بتيجي الأهداف: الماتش ده مقابل 617 ماتش',
  `<div style="font-size:13px;line-height:1.9">الأهداف مش بتتوزع بالتساوي على الماتش. دي نسبة الأهداف في كل فترة من <b>617 ماتش</b> (<b>1878 هدف</b>) في نفس الدوريات، وجنبها أهداف الماتش ده.</div>`+
  `<table style="margin-top:8px"><tr><th>الفترة (دقيقة)</th><th>العينة</th><th>الماتش ده</th></tr>`+rows+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">أكتر فترة بتولد أهداف في العينة هي <b>${L[mx]}</b> بـ<b>${S[mx].toFixed(1)}%</b>، وأقلها <b>${L[S.indexOf(Math.min.apply(null,S))]}</b>.`+
  (g.length?` الماتش ده أهدافه جت في: <span dir="ltr">${mins}</span>${cnt[heavy]>1?`، وأكتر فترة شافت أهداف كانت <b>${L[heavy]}</b> (${cnt[heavy]}).`:'.'}`:` الماتش ده لسه من غير أهداف.`)+`</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">العينة 617 ماتش خلصوا في 5 دوريات (إنجلترا وإسبانيا وإيطاليا وألمانيا وفرنسا)، والأهداف بتشمل العكسية. النسب تقريبية، والفروق الصغيرة مش معناها حاجة.</div>`);
};

window.mkOff=function(card,plays,hn,an){
 const T={};[hn,an].forEach(n=>{T[n]={n,c:0,hi:0,xs:[],pl:{},h1:0,h2:0}});
 (plays||[]).forEach(p=>{const t=(p.type&&p.type.type)||'';if(t!='offside')return;
  const tm=p.team&&p.team.displayName;const o=T[tm];if(!o)return;
  o.c++;const x=p.fieldPositionX;if(x!=null){o.xs.push(x);if(x>66)o.hi++;}
  const m=((p.clock&&p.clock.value)||0)/60;if(m<45)o.h1++;else o.h2++;
  const mt=(p.text||'').match(/\.\s*([^.]+?)\s+is caught offside/);
  const nm=(mt&&mt[1])||((p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'');
  if(nm)o.pl[nm]=(o.pl[nm]||0)+1;});
 const A=T[hn],B=T[an];
 if(A.c+B.c>0){
  const top=o=>{const k=Object.keys(o.pl).sort((x,y)=>o.pl[y]-o.pl[x])[0];return k?`${k} (${o.pl[k]})`:'-'};
  const ax=o=>o.xs.length?(o.xs.reduce((q,v)=>q+v,0)/o.xs.length):null;
  const row=o=>`<tr><td class="mut">${o.n}</td><td><b>${o.c}</b></td><td>${o.c?Math.round(100*o.hi/o.xs.length||0)+'%':'-'}</td><td dir="ltr">${ax(o)==null?'-':ax(o).toFixed(0)}</td><td dir="ltr">${o.h1}/${o.h2}</td></tr>`;
  const hi=[A,B].sort((x,y)=>y.c-x.c)[0];
  card('🚩 التسلل: مين بيجري بدري',
   `<div style="font-size:13px;line-height:1.9">التسلل مش حظ بس: هو بيقول إن الفريق بيلعب على آخر مدافع. الرقم المهم هنا هو مكان التسلل، لأن التسلل في التلت الأخير معناه إن الهجمة وصلت وخط الدفاع قفش، والتسلل في نص الملعب معناه تمركز غلط.</div>`+
   `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسلل</th><th>في التلت الأخير</th><th>متوسط المكان</th><th>شوط 1/2</th></tr>`+row(A)+row(B)+'</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">${A.c+B.c} تسلل في الماتش (${A.c} لـ${A.n} و${B.c} لـ${B.n})، ومتوسط العينة 1.9 لكل فريق في الماتش.`+
   ` أكتر واحد اتقفش: ${top(hi)}.`+`</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">العينة 146 ماتش فيها 561 تسلل، و46% منهم في التلت الأخير ومتوسط المكان 60 من 100 (الـ100 عند مرمى الخصم).</div>`);
 }
};

window.mkBook=function(card,plays,hn,an){
 const P=plays||[];const mn=p=>((p.clock&&p.clock.value)||0)/60;
 const nm=p=>((p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||'');
 const ys=[],reds=[],fouls=[];
 P.forEach(p=>{const t=(p.type&&p.type.type)||'';const tm=p.team&&p.team.displayName;
  if(tm!=hn&&tm!=an)return;
  if(t=='yellow-card')ys.push({n:nm(p),tm,m:mn(p),min:(p.clock&&p.clock.displayValue)||'؟'});
  if(/^red/.test(t)||t=='yellow-card---second')reds.push({n:nm(p),tm,m:mn(p),min:(p.clock&&p.clock.displayValue)||'؟'});
  if(t=='foul')fouls.push({n:nm(p),m:mn(p)});});
 const risk=ys.filter(y=>y.n).map(y=>{const af=fouls.filter(f=>f.n==y.n&&f.m>y.m);return {...y,af:af.length,last:af.length?af[af.length-1].m:null}})
   .sort((a,b)=>b.af-a.af);
 if(risk.length){
  const top=risk.filter(x=>x.af>0).slice(0,5);
  const rows=(top.length?top:risk.slice(0,5)).map(x=>`<tr><td>${x.n}</td><td class="mut">${x.tm}</td><td dir="ltr">${x.min}</td><td><b>${x.af}</b></td><td dir="ltr">${x.last==null?'-':Math.round(x.last)+"'"}${''}</td></tr>`).join('');
  const w=top[0];
  if(w)card('🟨 المهددين: مين كان قريب من الطرد',
   `<div style="font-size:13px;line-height:1.9">الإنذار مش نهاية الحكاية: اللاعب اللي بيفضل يخشّن بعد الكارت بيلعب على حافة الطرد. الجدول بيعدّ أخطاء كل لاعب <b>بعد</b> ما اتإنذر.</div>`+
   `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>الإنذار</th><th>أخطاء بعده</th><th>آخر خطأ</th></tr>`+rows+'</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">أكبر مهدد: <b>${w.n}</b> (${w.tm})، اتإنذر في الدقيقة ${w.min} وعمل <b>${w.af}</b> ${w.af==1?'خطأ':'أخطاء'} بعدها.`+
   (()=>{const c={};fouls.forEach(f=>{if(f.n)c[f.n]=(c[f.n]||0)+1});
     const t=Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).filter(k=>c[k]>1);
     return t.length?` أكتر ناس عملوا أخطاء في الماتش: ${t.map(k=>k+' ('+c[k]+')').join('، ')}.`:''})()+
   (reds.length?` وفي الماتش ${reds.length} كارت أحمر (${reds.map(x=>x.n+' '+x.min).join('، ')}).`:'')+`</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">الأخطاء والكروت من أحداث ESPN، والعدّ للّاعب نفسه بالاسم زي ما ESPN مسجلة. مش كل خطأ بيتحسب إنذار، فالرقم ده مؤشر مش حكم.</div>`);
 }
};

window.mkMin=function(card,plays,hn,an,rosters,xr){
 const P=plays||[];const mn=p=>{const c=(p.clock||{});const q=String(c.displayValue||'').match(/(\d+)(?:\+(\d+))?/);return q?(+q[1])+(+(q[2]||0)):((c.value||0)/60)};
 const T=Math.max(90,...P.map(p=>mn(p)));
 const subs=P.filter(p=>p.type&&p.type.type=='substitution'&&p.participants&&p.participants.length>=2)
  .map(p=>({m:mn(p),on:(p.participants[0].athlete||{}).displayName||'',off:(p.participants[1].athlete||{}).displayName||'',tm:(p.team||{}).displayName||''}));
 const offAt={},onAt={};
 subs.forEach(x=>{if(x.off&&offAt[x.off]==null)offAt[x.off]=x.m;if(x.on&&onAt[x.on]==null)onAt[x.on]=x.m});
 const pl=xr.pl||{};
 const rows=[];
 (rosters||[]).forEach(r0=>{const tm=(r0.team||{}).displayName;if(tm!=hn&&tm!=an)return;
  (r0.roster||[]).forEach(p=>{const n=(p.athlete||{}).displayName;if(!n)return;
   const on=p.starter?0:onAt[n];if(on==null)return;
   const off=offAt[n]!=null?offAt[n]:T;const mins=Math.max(0,off-on);
   const o=pl[n];const xg=o?o.xg:0;
   rows.push({n,tm,mins,xg,sh:o?o.s:0})})});
 const ok=rows.filter(x=>x.mins>=30&&x.xg>0);
 if(ok.length>=6){
  const top=ok.slice().sort((a,b)=>((b.xg/Math.max(1,b.mins))-(a.xg/Math.max(1,a.mins)))).slice(0,6);
  const long=rows.slice().sort((a,b)=>b.mins-a.mins)[0];
  const first=subs.slice().sort((a,b)=>a.m-b.m)[0];
  const row=x=>`<tr><td>${x.n}</td><td class="mut">${x.tm}</td><td dir="ltr">${Math.round(x.mins)}</td><td dir="ltr">${x.xg.toFixed(2)}</td><td dir="ltr"><b>${(90*x.xg/Math.max(1,x.mins)).toFixed(2)}</b></td></tr>`;
  card('⏱️ مين بيصنع خطورة في الوقت اللي بيلعبه',
   `<div style="font-size:13px;line-height:1.9">الـxG الخام بيظلم اللاعب اللي دخل بديل، واللاعب اللي اتشال بدري. الجدول بيقسم الـxG على الدقايق اللي كل لاعب لعبها فعلًا (من التشكيلة والتبديلات) ويطلعه لكل 90 دقيقة.</div>`+
   `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>دقايق</th><th>xG</th><th>xG/90</th></tr>`+top.map(row).join('')+'</table>'+
   `<div style="font-size:13px;line-height:1.9;margin-top:8px">${long?`أكتر واحد لعب: <b>${long.n}</b> (${Math.round(long.mins)} دقيقة).`:''}${first?` أول تبديل كان في الدقيقة ${Math.round(first.m)} (${first.on} دخل بدل ${first.off}).`:''}</div>`+
   `<div class="mut" style="font-size:11px;margin-top:6px">دقايق اللعب محسوبة من التشكيلة الرسمية ووقت كل تبديل، والوقت بدل الضائع مش داخل. الحساب مش بيتعامل مع الإصابات، والـxG لكل 90 على عينة ماتش واحد حاجة إشارة مش حكم على اللاعب.</div>`);
 }
};

window.mkWin=function(card,hn,an,ph,pa,xh,xa,gh,ga){
 if(ph==null||pa==null||ph===pa)return;
 const P=[{n:hn,p:ph,x:xh,g:gh},{n:an,p:pa,x:xa,g:ga}];
 const pos=P.slice().sort((a,b)=>b.p-a.p)[0],xgl=P.slice().sort((a,b)=>b.x-a.x)[0];
 const same=pos.n===xgl.n;
 const row=(l,a,b,c)=>`<tr><td class="mut">${l}</td><td dir="ltr"><b>${a}</b></td><td dir="ltr">${b}</td><td dir="ltr">${c}</td></tr>`;
 card('🧮 مين بيكسب فعلًا: صاحب الكورة ولا صاحب الفرص؟',
  `<div style="font-size:13px;line-height:1.9">السؤال ده بيتكرر كل ماتش: فريق بيستحوذ وفريق بيهدد. قِست على <b>144 ماتش</b> خلصوا في العينة: مين اللي كسب فعلًا، صاحب الاستحواذ الأعلى ولا صاحب الـxG الأعلى؟</div>`+
  `<table style="margin-top:8px"><tr><th>الحالة</th><th>كسب</th><th>تعادل</th><th>خسر</th></tr>`+
  row('صاحب الاستحواذ الأعلى','38%','25%','37%')+row('صاحب الـxG الأعلى','51%','25%','24%')+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">يعني الكورة لوحدها مش بتكسب: اللي استحوذ أكتر كسب في <b>38%</b> بس وخسر في <b>37%</b>، بينما اللي عمل فرص أكتر كسب في <b>51%</b>. الاستحواذ مفيد لما يتحول لفرص، ومش مفيد لما يبقى تمرير في نص الملعب.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">في الماتش ده: صاحب الاستحواذ <b>${pos.n}</b> (${Math.round(pos.p)}%)، وصاحب الخطورة <b>${xgl.n}</b> (${xgl.x.toFixed(2)} xG). ${same?'الاتنين نفس الفريق.':`يعني الكورة مع فريق والخطورة مع التاني.`} النتيجة ${gh}-${ga}.</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">العينة 144 ماتش من 146 (اتشالت الماتشات اللي فيها استحواذ متساوي)، من أول نوفمبر لـ 8 ديسمبر 2026، والـxG بموديلي مش رقم رسمي. الأرقام دي معدلات عامة، مش قاعدة لكل ماتش.</div>`);
};

window.mkFoul=function(card,plays,hn,an,gh,ga){
 const P=plays||[];
 const cnt=(tm,t)=>(P.filter(p=>((p.type&&p.type.type)||'')==t&&(p.team||{}).displayName==tm).length);
 const F={},Y={};[hn,an].forEach(n=>{F[n]=cnt(n,'foul');Y[n]=cnt(n,'yellow-card')});
 const tf=F[hn]+F[an],ty=Y[hn]+Y[an];
 const rat=(f,y)=>y?Math.round(10*f/y)/10:null;
 const row=(n)=>`<tr><td class="mut">${n}</td><td dir="ltr">${F[n]}</td><td dir="ltr">${Y[n]}</td><td dir="ltr"><b>${rat(F[n],Y[n])==null?'-':rat(F[n],Y[n])}</b></td></tr>`;
 card('⚖️ الحكم: ساب لعب ولا طلّع كروت بسرعة؟',
  `<div style="font-size:13px;line-height:1.9">مش كل خطأ بيتحول إنذار. في العينة (617 ماتش) كان فيه <b>14,446 خطأ</b> و<b>2,310 إنذار</b>، يعني إنذار كل <b>6.3</b> خطأ في المتوسط. الرقم ده بيفرق من ماتش لماتش حسب الحكم وأسلوب الفريقين.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أخطاء</th><th>إنذارات</th><th>خطأ لكل إنذار</th></tr>`+row(hn)+row(an)+
  `<tr><td class="mut"><b>الماتش</b></td><td dir="ltr"><b>${tf}</b></td><td dir="ltr"><b>${ty}</b></td><td dir="ltr"><b>${rat(tf,ty)==null?'-':rat(tf,ty)}</b></td></tr></table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">`+
  (ty===0?`الماتش ده لسه من غير إنذارات، والـ${tf} خطأ اللي حصلوا كلهم عدّوا من غير كارت.`
   :(rat(tf,ty)>=8?`الحكم ساب لعب: إنذار كل <b>${rat(tf,ty)}</b> خطأ، أعلى من متوسط العينة (6.3).`
   :(rat(tf,ty)<=4?`الحكم كان سريع في الكروت: إنذار كل <b>${rat(tf,ty)}</b> خطأ، أقل من متوسط العينة (6.3).`
   :`الحكم قريب من متوسط العينة: إنذار كل <b>${rat(tf,ty)}</b> خطأ مقابل 6.3 في المتوسط.`)))+
  `</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الأخطاء والإنذارات من أحداث ESPN. العينة 617 ماتش في 5 دوريات. عدد الأخطاء المسجلة في الكومنتري ممكن يقل شوية عن الواقع، فالرقم ده مؤشر مش حكم على الحكم.</div>`);
};

window.mkVar=function(card,plays,hn,an){
 const V=(plays||[]).filter(p=>{const t=((p.type&&p.type.type)||'');return t.indexOf('var')===0||t=='deleted-after-review'});
 if(!V.length)return;
 const seen={},list=[];
 V.forEach(p=>{const m=(p.clock&&p.clock.displayValue)||'';
  const k=m+'|'+(p.team||{}).displayName;
  if(seen[k])return;seen[k]=1;list.push(p)});
 const kind=p=>{const x=(((p.type||{}).type||'')+' '+(p.text||'')).toLowerCase();
  if(x.indexOf('overturned')>=0||x.indexOf('no goal')>=0)return 'هدف اتلغى';
  if(x.indexOf('no penalty')>=0)return 'ضربة جزاء اتلغت';
  if(x.indexOf('upgraded')>=0||x.indexOf('card')>=0)return 'الكارت اتغير';
  if(x.indexOf('confirmed')>=0)return 'القرار اتأكد';
  return 'مراجعة'};
 const rows=list.sort((a,b)=>((a.clock&&a.clock.value)||0)-((b.clock&&b.clock.value)||0)).map(p=>{
  const tm=(p.team||{}).displayName||'';
  return `<tr><td dir="ltr">${(p.clock&&p.clock.displayValue)||'؟'}</td><td class="mut">${tm}</td><td><b>${kind(p)}</b></td></tr>`});
 const up=list.filter(p=>kind(p)=='هدف اتلغى').length;
 const pen=list.filter(p=>kind(p)=='ضربة جزاء اتلغت').length;
 const cd=list.filter(p=>kind(p)=='الكارت اتغير').length;
 card('🎥 الـVAR: القرارات اللي اتلغت أو اتأكدت',
  `<div style="font-size:13px;line-height:1.9">كل تدخل من الـVAR في الماتش ده، بوقته وفريقه ونوع القرار. الأرقام من أحداث ESPN المسجلة، ومش بتقول إن القرار صح أو غلط.</div>`+
  `<table style="margin-top:8px"><tr><th>الدقيقة</th><th>الفريق</th><th>القرار</th></tr>`+rows.join('')+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">`+
  (up?`<b>${up}</b> هدف اتلغى بعد المراجعة. `:'')+(pen?`<b>${pen}</b> ضربة جزاء اتلغت. `:'')+(cd?`<b>${cd}</b> كارت اتغير بعد المراجعة. `:'')+
  `في العينة (146 ماتش) كان فيه 57 تدخل من الـVAR، يعني حوالي تدخل كل ماتشين ونص.</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">العينة 146 ماتش من أول نوفمبر لـ 8 ديسمبر 2026. ESPN ساعات بتسجل نفس القرار مرتين (مرة للفريق ومرة للنتيجة)، فشيلت السطور المكررة.</div>`);
};

window.mkBuild=function(card,hn,an,s){
 const bt=((s&&s.boxscore)||{}).teams||[];
 const get=tm=>{const t=bt.find(x=>x.team&&x.team.displayName==tm)||{};const m={};
  (t.statistics||[]).forEach(x=>{m[x.name]=parseFloat(String(x.displayValue).replace('%',''))});
  return {tp:m.totalPasses,ap:m.accuratePasses,lb:m.totalLongBalls,cr:m.totalCrosses,ac:m.accurateCrosses}};
 const H=get(hn),A=get(an);
 const ok=x=>x&&isFinite(x.tp)&&x.tp>0;
 if(!ok(H)||!ok(A))return;
 const pc=(a,b)=>b?Math.round(1000*a/b)/10:null;
 const row=(n,x)=>`<tr><td class="mut">${n}</td><td dir="ltr">${Math.round(x.tp)}</td><td dir="ltr">${pc(x.ap,x.tp)}%</td><td dir="ltr">${pc(x.lb,x.tp)}%</td><td dir="ltr">${isFinite(x.cr)?Math.round(x.cr):'-'}</td><td dir="ltr">${x.cr?pc(x.ac,x.cr)+'%':'-'}</td></tr>`;
 const lh=pc(H.lb,H.tp),la=pc(A.lb,A.tp);
 const dir=lh>la?{n:hn,v:lh}:{n:an,v:la};
 const short=lh>la?{n:an,v:la}:{n:hn,v:lh};
 card('🔗 البناء: تمرير قصير ولا كورة طويلة؟',
  `<div style="font-size:13px;line-height:1.9">الأرقام دي بتقول كل فريق بيبني لعبته إزاي: تمرير قصير على الأرض ولا كورة طويلة. في العينة (146 ماتش، 292 فريق) متوسط التمريرات <b>453</b> لكل فريق بدقة <b>83%</b>، والكورة الطويلة <b>11.3%</b> من التمريرات.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تمريرات</th><th>دقة</th><th>كورة طويلة</th><th>عرضيات</th><th>دقة العرضيات</th></tr>`+row(hn,H)+row(an,A)+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px"><b>${dir.n}</b> بيلعب مباشر أكتر (${dir.v}% كورة طويلة من تمريراته)، و<b>${short.n}</b> بيمرر قصير أكتر (${short.v}%).`+
  (Math.abs(lh-la)<2?' الفرق بينهم صغير، يعني الفريقين بيبنوا بنفس الطريقة تقريبًا.':(dir.v>=20?' وده رقم عالي جدًا مقارنة بالعينة (11.3%).':''))+`</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الأرقام من إحصائيات ESPN الرسمية للماتش. الكورة الطويلة محسوبة كنسبة من إجمالي التمريرات، وممكن تطلع أعلى من الواقع في الماتشات اللي فيها ضغط عالي. العينة 146 ماتش من أول نوفمبر لـ 8 ديسمبر 2026.</div>`);
};
window.mkSpace=function(card,plays,hn,an){
 const P=plays||[];
 const T={};[hn,an].forEach(n=>{T[n]={n,sh:0,sp:0,g:0,gs:0,ex:[]}});
 P.forEach(p=>{const t=(p.type&&p.type.type)||'';if(!/^(shot-|goal)/.test(t)||/own/.test(t))return;
  const tm=p.team&&p.team.displayName;const o=T[tm];if(!o)return;
  const isg=/^goal/.test(t);o.sh++;if(isg)o.g++;
  const txt=((p.text||'')+' '+(p.shortText||'')).toLowerCase();
  if(/fast break|through ball/.test(txt)){o.sp++;if(isg){o.gs++;o.ex.push(((p.clock&&p.clock.displayValue)||'')+' '+((p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||''))}}
 });
 const A=T[hn],B=T[an];
 if(A.sp+B.sp<1)return;
 const pc=(a,b)=>b?Math.round(1000*a/b)/10:0;
 const row=o=>`<tr><td class="mut">${o.n}</td><td dir="ltr">${o.sh}</td><td dir="ltr"><b>${o.sp}</b></td><td dir="ltr">${pc(o.sp,o.sh)}%</td><td dir="ltr">${o.gs}</td><td dir="ltr">${o.sp?pc(o.gs,o.sp)+'%':'-'}</td><td dir="ltr">${o.g} (${pc(o.g,o.sh)}%)</td></tr>`;
 const hi=A.sp>=B.sp?A:B, lo=A.sp>=B.sp?B:A;
 const tot=A.sp+B.sp;
 card('⚡ الضرب في المساحة: مرتدة ولا كورة بين الخطوط؟',
  `<div style="font-size:13px;line-height:1.9">الفرصة اللي بتيجي من هجمة مرتدة أو كورة بين الخطوط مش زي أي فرصة: في العينة <b>27%</b> من التسديدات دي بتتحول لهدف، مقابل <b>7.6%</b> لأي تسديدة تانية. وبتمثل <b>6.1%</b> بس من كل التسديدات، لكنها بتعمل <b>21.9%</b> من الأهداف.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدات</th><th>من مساحة</th><th>نسبتهم</th><th>أهداف منهم</th><th>تحويلهم</th><th>كل الأهداف</th></tr>`+row(A)+row(B)+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">الماتش ده فيه <b>${tot}</b> تسديدة من مساحة (${A.sp} لـ${A.n} و${B.sp} لـ${B.n})، ومتوسط العينة <b>0.85</b> لكل فريق في الماتش. `+
  (A.sp===B.sp?'الفريقين بنفس الاعتماد على المساحات تقريبًا.':`<b>${hi.n}</b> بيلعب على المساحة أكتر، و<b>${lo.n}</b> بيعتمد أكتر على بناء اللعب.`)+
  (hi.gs?` أهداف من المساحة: ${A.ex.concat(B.ex).filter(Boolean).join('، ')}.`:' مفيش هدف منهم في الماتش ده.')+`</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">المرتدة/الكورة بين الخطوط بتتعرف من وصف ESPN للتسديدة (fast break أو through ball)، فممكن يكون فيه حالات مش موصوفة كده، يعني الرقم ده حد أدنى. العينة 146 ماتش من أول نوفمبر لـ 8 ديسمبر 2026.</div>`);
};

window.mkShots=function(card,plays,hn,an,gh,ga){
 const T={};[hn,an].forEach(n=>{T[n]={n,sh:0,on:0}});
 (plays||[]).forEach(p=>{const t=(p.type&&p.type.type)||'';if(!/^(shot-|goal)/.test(t)||/own/.test(t))return;
  const tm=p.team&&p.team.displayName;const o=T[tm];if(!o)return;
  o.sh++;if(t=='shot-on-target'||/^goal/.test(t))o.on++;});
 const A=T[hn],B=T[an];
 if(A.sh+B.sh<6)return;
 const dH=A.sh-B.sh, dOn=A.on-B.on;
 const lead=dH>0?A:(dH<0?B:null);
 const abs=Math.abs(dH);
 const BK=[[1,3,45,35.6,40.0,24.4],[4,7,30,50.0,23.3,26.7],[8,99,67,53.7,16.4,29.9]];
 const bk=abs===0?null:BK.find(x=>abs>=x[0]&&abs<=x[1]);
 const row=o=>`<tr><td class="mut">${o.n}</td><td dir="ltr">${o.sh}</td><td dir="ltr">${o.on}</td><td dir="ltr">${o.sh?Math.round(100*o.on/o.sh):0}%</td></tr>`;
 const bkr=BK.map(x=>`<tr><td class="mut" dir="ltr">${x[0]===1?'+1 لـ 3':x[0]===4?'+4 لـ 7':'+8 أو أكتر'}</td><td dir="ltr">${x[2]}</td><td dir="ltr">${x[3]}%</td><td dir="ltr">${x[4]}%</td><td dir="ltr">${x[5]}%</td></tr>`).join('');
 card('📉 التسديد مش نتيجة: مين بيسدد أكتر بيكسب بكام؟',
  `<div style="font-size:13px;line-height:1.9">التسديد الكتير لوحده مش فوز. في العينة (146 ماتش) الفريق اللي سدد أكتر من خصمه كسب <b>47.2%</b> بس، وتعادل 25.4%، وخسر 27.5%. اللي سدد <b>على المرمى</b> أكتر كسب <b>54.5%</b>. يعني الفارق الحقيقي في الجودة مش في العدد.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدات</th><th>على المرمى</th><th>الدقة</th></tr>`+row(A)+row(B)+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">`+
  (dH===0?`الفريقين سددوا نفس العدد (${A.sh})، وده يحصل قليل.`
   :`<b>${lead.n}</b> سدد أكتر بفارق <b>${abs}</b> (${lead.sh} مقابل ${(lead===A?B:A).sh})`+(bk?`، وفي التاريخ الفريق اللي بيسدد أكتر بـ${abs} تسديدة بيكسب ${bk[3]}% من المرات.`:`، وده فارق نادر.`))+
  (dOn!==0?` الفريق اللي كان أدق على المرمى: <b>${dOn>0?hn:an}</b>.`:'')+
  ` النتيجة النهائية ${gh}-${ga}، يعني ${(dH>0&&gh>ga)||(dH<0&&ga>gh)?'اللي سدد أكتر كسب':(gh===ga?'اللي سدد أكتر ما كسبش':'اللي سدد أكتر خسر')}.`+
  `</div>`+
  `<table style="margin-top:8px"><tr><th>فارق التسديد</th><th>ماتشات</th><th>كسب</th><th>تعادل</th><th>خسر</th></tr>`+bkr+`</table>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">التسديدات محسوبة من وصف ESPN لكل تسديدة (الركلات مش داخلة)، فممكن يكون فيه تسديدة ناقصة هنا وهناك. العينة 146 ماتش من أول نوفمبر لـ 8 ديسمبر 2026.</div>`);
};

window.mkGap=function(card,plays,hn,an,gh,ga){
 const P=plays||[];
 let g=0,sh=0;
 P.forEach(p=>{const t=(p.type&&p.type.type)||'';if(/own/.test(t))return;
  if(/^goal/.test(t))g++;else if(/^shot-/.test(t))sh++;});
 const tot=(isFinite(gh)?gh:0)+(isFinite(ga)?ga:0);
 if(!isFinite(gh)||!isFinite(ga))return;
 if(g>=tot)return;
 const miss=tot-g;
 card('⚠️ دقة البيانات: ESPN وصف '+g+' أهداف من '+tot,
  `<div style="font-size:13px;line-height:1.9">النتيجة الرسمية ${gh}-${ga}، لكن وصف ESPN للماتش فيه <b>${g}</b> أهداف بس، يعني <b>${miss}</b> ${miss===1?'هدف':'أهداف'} مش موصوف${miss===1?'':'ة'}. عشان كده أي كارت في الصفحة بيعد الأهداف أو بيحسب وقتها (تحليل الأهداف، تدفق الخطورة، أهداف آخر الدقايق، الرد بعد الهدف) بيطلع أقل من الحقيقة.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">التسديدات كذلك ممكن تكون أقل من الواقع: الصفحة شايفة <b>${sh}</b> تسديدة من الفريقين. الأرقام اللي جاية من جدول ESPN الرسمي (الاستحواذ، التسديدات الكلية، التمريرات، الركنيات) سليمة ومش متأثرة.</div>`+
  `<div style="margin-top:10px"><button onclick="window.fullGoals&&window.fullGoals();window.toFull&&window.toFull()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">حمّل الأرقام الكاملة دلوقتي</button></div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">دي مشكلة في مصدر البيانات المجاني مش في الحساب. الكارت ده بيظهر بس لما يكون فيه فرق بين الوصف والنتيجة.</div>`);
 window.toFull=function(){try{const h=[...document.querySelectorAll('.card h3')].find(x=>x.textContent.indexOf('الأرقام الرسمية')>=0);if(!h)return;const c=h.closest('.card');window.scrollTo(0,c.getBoundingClientRect().top+window.pageYOffset-200)}catch(e){}};
};

window.mkFullGoals=function(card,hn,an,gh,ga,slug,comps){
 const mid=(location.hash||'').replace(/[^0-9]/g,'');
 if(!mid)return;
 const TM={};(comps||[]).forEach(c=>{const id=String((c.team&&c.team.id)||'');if(id)TM[id]=(c.team&&c.team.displayName)||'';});
 const done=(function(){try{return !!sessionStorage.getItem('fg_'+mid)}catch(e){return false}})();
 card('📜 الأرقام الرسمية الكاملة: الأهداف وxG بتاع ESPN',
  `<div style="font-size:13px;line-height:1.9">وصف ESPN المختصر بينقص أهداف أحيانًا. الزرار ده بيحمّل <b>كل أحداث الماتش</b> (حوالي 2 ميجا) ويستخدمهم في حاجتين: قائمة الأهداف الكاملة، ومقارنة بين <b>xG بتاعي</b> و<b>xG بتاع ESPN</b> على نفس التسديدات.</div>`+
  `<div style="margin-top:8px"><button onclick="fullGoals()" style="padding:10px 14px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">${done?'الصفحة محمّلة بالأرقام الكاملة، اضغط لتحديثها':'حمّل الأرقام الكاملة'}</button></div>`+
  `<div id="fg144" style="margin-top:8px"></div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">التحميل مرة واحدة لكل ماتش وبيتخزن في المتصفح. xG بتاعي محسوب من المسافة والزاوية، وxG بتاع ESPN من موديلهم، فالفروق طبيعية.</div>`);
 window.fullGoals=async function(){
  const el=document.getElementById('fg144');if(!el)return;
  el.innerHTML='<div class="mut" style="font-size:12px">بحمّل الأحداث...</div>';
  const base='https://sports.core.api.espn.com/v2/sports/soccer/leagues/'+slug+'/events/'+mid+'/competitions/'+mid+'/plays?limit=1000';
  try{
   let all=[],page=1,pc=1;
   do{const r=await fetch(base+'&page='+page);if(!r.ok)throw new Error('http '+r.status);
    const d=await r.json();pc=d.pageCount||1;all=all.concat(d.items||[]);page++;}
   while(page<=pc&&page<=4);
   let ph=0,pa=0;const gs=[];all.forEach(x=>{const h=x.homeScore,a=x.awayScore;if(h==null||a==null)return;
    if(h>ph||a>pa){x.__who=(h>ph)?hn:an;gs.push(x)}ph=h;pa=a;});
   const tid=p=>{const r=(p.team&&p.team.$ref)||'';const m=r.match(/teams\/(\d+)/);return m?m[1]:'';};
   const sh=[],ex={h:0,a:0};
   all.forEach(p=>{const t=((p.type||{}).type)||'';
    if(!(/^shot-/.test(t)||t=='goal'||/^penalty/.test(t)))return;
    const nm=TM[tid(p)]||'';if(!nm)return;
    sh.push({type:{type:t},team:{displayName:nm},clock:p.clock||{},text:p.text||'',who:((p.participants&&p.participants[0]&&p.participants[0].athlete&&p.participants[0].athlete.displayName)||(function(t){t=String(t||'');const k=t.indexOf('. ');const af=k>-1?t.slice(k+2):t;return af.split(' (')[0]||'-'})(p.text)),fieldPositionX:p.fieldPositionX,fieldPositionY:p.fieldPositionY,xg:(p.expectedGoals!=null?p.expectedGoals:null)});
    if(p.expectedGoals!=null){if(nm==hn)ex.h+=p.expectedGoals;else if(nm==an)ex.a+=p.expectedGoals;}});
   const mine=(window.xgCalc&&sh.length)?window.xgCalc(sh,hn,an):{h:0,a:0};
   const nm2=p=>{const a=(p.participants&&p.participants[0]&&p.participants[0].athlete)||{};if(a.displayName)return a.displayName;const t=(p.text||'').replace(/^Goal!\s*/,'');const af=t.indexOf('. ')>-1?t.slice(t.indexOf('. ')+2):t;return af.split(' (')[0]||'-'};
   const rows=gs.map(p=>`<tr><td dir="ltr">${(p.clock&&p.clock.displayValue)||''}</td><td>${nm2(p)}</td><td class="mut">${p.__who||''}</td><td dir="ltr">${p.homeScore}-${p.awayScore}</td></tr>`).join('');
   const tot=(isFinite(gh)?gh:0)+(isFinite(ga)?ga:0);
   const top5=sh.filter(x=>x.xg!=null).sort((a,b)=>b.xg-a.xg).slice(0,5);
   const lab=t=>/^goal/.test(t)?'هدف':t=='shot-on-target'?'على المرمى':t=='shot-blocked'?'اتصدت':t=='shot-hit-woodwork'?'قائم/عارضة':'برا';
   const bigT=top5.length?`<table style="margin-top:8px"><tr><th>الدقيقة</th><th>اللاعب</th><th>الفريق</th><th>xG ESPN</th><th>النتيجة</th></tr>`+top5.map(x=>`<tr><td dir="ltr">${(x.clock&&x.clock.displayValue)||''}</td><td>${x.who||'-'}</td><td class="mut">${x.team.displayName}</td><td dir="ltr">${x.xg.toFixed(2)}</td><td>${lab(x.type.type)}</td></tr>`).join('')+`</table>`:'';
   const cmp=`<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدات</th><th>xG بتاعي</th><th>xG ESPN</th><th>أهداف</th></tr>`+
    `<tr><td class="mut">${hn}</td><td dir="ltr">${sh.filter(x=>x.team.displayName==hn).length}</td><td dir="ltr">${mine.h.toFixed(2)}</td><td dir="ltr">${ex.h.toFixed(2)}</td><td dir="ltr">${isFinite(gh)?gh:'-'}</td></tr>`+
    `<tr><td class="mut">${an}</td><td dir="ltr">${sh.filter(x=>x.team.displayName==an).length}</td><td dir="ltr">${mine.a.toFixed(2)}</td><td dir="ltr">${ex.a.toFixed(2)}</td><td dir="ltr">${isFinite(ga)?ga:'-'}</td></tr></table>`;
   const dH=ex.h-mine.h,dA=ex.a-mine.a;
   const big=Math.abs(dH)>=Math.abs(dA)?{n:hn,d:dH}:{n:an,d:dA};
   try{sessionStorage.setItem('fg_'+mid,JSON.stringify(gs.map(p=>({id:p.id,type:p.type,text:p.text,shortText:p.shortText,participants:p.participants,clock:p.clock,fieldPositionX:p.fieldPositionX,fieldPositionY:p.fieldPositionY,homeScore:p.homeScore,awayScore:p.awayScore,__who:p.__who}))))}catch(e){}
   el.innerHTML=`<table><tr><th>الدقيقة</th><th>اللاعب</th><th>الفريق</th><th>النتيجة</th></tr>${rows}</table>`+
    `<div style="font-size:12.5px;margin-top:6px">${gs.length} هدف في القائمة، والنتيجة الرسمية ${gh}-${ga}${gs.length===tot?'، يعني القائمة كاملة.':'، يعني لسه فيه فرق.'}</div>`+
    bigT+cmp+
    `<div style="font-size:12.5px;margin-top:6px">أكبر فرق بين الموديلين: <b>${big.n}</b> بفارق ${big.d>0?'+':''}${big.d.toFixed(2)} (${big.d>0?'ESPN أعلى':'موديلي أعلى'}).</div>`+
    `<div style="margin-top:8px"><button onclick="location.reload()" style="padding:9px 13px;border-radius:10px;border:1px solid #35d07f;background:#0f2a1d;color:#8ef0b8;font-weight:700">حدّث الصفحة بالأرقام الكاملة</button></div>`;
   if(window.toFull)window.toFull();
  }catch(e){el.innerHTML='<div class="mut" style="font-size:12px">التحميل فشل ('+String(e.message||e)+'). جرّب تاني.</div>';}
 };
};
window.mkMerge=function(plays,mid){
 try{
  const raw=sessionStorage.getItem('fg_'+mid);if(!raw)return plays;
  const gs=JSON.parse(raw),have={};
  plays.forEach(p=>{have[String(p.id)]=1});
  const add=gs.filter(g=>!have[String(g.id)]).map(g=>({id:g.id,type:{type:(g.type&&g.type.type)||'goal',text:'Goal'},team:{displayName:g.__who||''},clock:g.clock||{},text:g.text||'',shortText:g.shortText||'',participants:g.participants||[],fieldPositionX:g.fieldPositionX,fieldPositionY:g.fieldPositionY,scoringPlay:true}));
  return add.length?plays.concat(add):plays;
 }catch(e){return plays}
};

window.mkRank=function(card,hn,an,s,gh,ga){
 const bt=((s&&s.boxscore)||{}).teams||[];
 const get=tm=>{const t=bt.find(x=>x.team&&x.team.displayName==tm)||{};const m={};
  (t.statistics||[]).forEach(x=>{let v=parseFloat(String(x.displayValue).replace('%',''));if(x.name=='passPct'&&isFinite(v)&&v<=1)v=Math.round(v*1000)/10;if(isFinite(v))m[x.name]=v});return m};
 const H=get(hn),A=get(an);
 const M=[['shotsOnTarget','التسديد على المرمى',57.6,20.5],['totalShots','التسديدات',47.2,28.2],['totalLongBalls','الكورة الطويلة',44.3,30.7],['interceptions','الاعتراضات',44.1,30.9],['totalClearance','التشتيت',40.3,34.5],['wonCorners','الركنيات',39.8,35.3],['totalPasses','التمريرات',37.7,37.0],['passPct','دقة التمرير',37.6,37.6],['possessionPct','الاستحواذ',37.5,38.2],['effectiveTackles','التدخلات',37.0,38.4],['totalCrosses','العرضيات',33.3,40.4],['saves','التصديات',31.0,46.5]];
 const rows=M.filter(m=>isFinite(H[m[0]])&&isFinite(A[m[0]])).map(m=>{
  const hv=H[m[0]],av=A[m[0]];const lead=hv>av?hn:(av>hv?an:null);
  return `<tr><td class="mut">${m[1]}</td><td dir="ltr">${hv}</td><td dir="ltr">${av}</td><td>${lead?lead:'متساوي'}</td><td dir="ltr">${m[2]}%</td><td dir="ltr">${m[3]}%</td></tr>`}).join('');
 const top=M.slice(0,1)[0];
 card('📊 الأرقام اللي بتفرق فعلًا: مين بيكسب معاه؟',
  `<div style="font-size:13px;line-height:1.9">حسبت على 146 ماتش: الفريق اللي بيتفوق في كل رقم بيكسب كام. النتيجة مفاجئة شوية: <b>التسديد على المرمى</b> هو اللي بيفرق (57.6% فوز لصاحبه)، أما <b>الاستحواذ</b> (37.5%) و<b>التمريرات</b> (37.7%) فمش بيفرقوا خالص، والفريق اللي حارسه بيتصدى كتير غالبًا خسران (31%).</div>`+
  `<table style="margin-top:8px"><tr><th>الرقم</th><th>${hn}</th><th>${an}</th><th>المتفوق</th><th>بيكسب</th><th>بيخسر</th></tr>`+rows+`</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">${(()=>{const a=H[top[0]],b=A[top[0]];if(!isFinite(a)||!isFinite(b))return '';const l=a>b?hn:(b>a?an:null);return l?`في الماتش ده <b>${l}</b> تفوق في التسديد على المرمى (${Math.max(a,b)} مقابل ${Math.min(a,b)})، والنتيجة النهائية ${gh}-${ga}.`:'الفريقين تعادلوا في التسديد على المرمى.'})()}</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الأرقام من جدول ESPN الرسمي. النسب محسوبة على الماتشات اللي الفريقين مش متساويين فيها في الرقم (146 ماتش من أول نوفمبر لـ 8 ديسمبر 2026)، فعدد الماتشات بيختلف من رقم للتاني.</div>`);
};

window.mkScore=function(card,hn,an,gh,ga){
 if(!isFinite(gh)||!isFinite(ga))return;
 const N=617,EX={"2-1":98,"3-0":38,"0-0":39,"2-2":39,"2-0":75,"4-0":20,"1-1":59,"1-0":86,"3-1":44,"3-2":36,"4-1":15,"6-5":1,"4-4":4,"6-1":3,"4-2":8,"5-1":9,"3-3":4,"4-3":9,"6-2":2,"5-2":13,"5-0":10,"5-3":1,"7-2":1,"8-1":1,"6-0":1,"7-0":1};
 const TOT={"3":136,"0":39,"4":103,"2":134,"1":86,"5":61,"11":1,"8":7,"7":26,"6":22,"9":2},MAR={"1":230,"3":66,"0":145,"2":128,"4":31,"5":14,"7":2,"6":1};
 const top=[[2,1,98],[1,0,86],[2,0,75],[1,1,59],[3,1,44],[0,0,39],[2,2,39],[3,0,38]];
 const k=gh+'-'+ga,tot=gh+ga,m=Math.abs(gh-ga);
 const ex=EX[k]||0,st=TOT[tot]||0,sm=MAR[m]||0,pc=x=>Math.round(x/N*1000)/10,pl=(n,a,b,c)=>n===1?a:(n>=3&&n<=10?b:c);
 const rows=top.map(t=>`<tr><td dir="ltr">${t[0]}-${t[1]}</td><td dir="ltr">${t[2]}</td><td dir="ltr">${pc(t[2])}%</td></tr>`).join('');
 card('📊 النتيجة دي حصلت كام مرة؟ مقارنة بـ617 ماتش',
  `<div style="font-size:13px;line-height:1.9">النتيجة <b dir="ltr">${gh}-${ga}</b>: ${ex?`نفس النتيجة بالظبط حصلت <b>${ex} ${pl(ex,'مرة','مرات','مرة')}</b> من ${N} ماتش (${pc(ex)}%)`:'النتيجة دي بالظبط ماحصلتش ولا مرة في الـ617 ماتش'}.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">الماتش خلص بـ <b>${tot} ${pl(tot,'هدف','أهداف','هدف')}</b>. ${st} ماتش من ${N} خلصوا بنفس عدد الأهداف (${pc(st)}%)، ومتوسط السامبل <b>3.04 هدف</b> للماتش. والفارق كان <b>${m} ${pl(m,'هدف','أهداف','هدف')}</b>: ${sm} ماتش بفارق زي ده (${pc(sm)}%)، ومتوسط الفارق 1.46. الفارق 3 أهداف أو أكتر حصل في 18.5% بس من الماتشات.</div>`+
  `<table style="margin-top:8px"><tr><th>أكتر النتائج تكرارًا</th><th>كام مرة</th><th>النسبة</th></tr>`+rows+`</table>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">محسوبة على 617 ماتش في 5 دوريات من نتيجة الماتش الرسمية عند ESPN (مش من التعليق). النتائج مكتوبة كبير-صغير، يعني 2-1 معناها الفريق اللي كسب سجل 2. النسب مقرّبة.</div>`);
};

window.mkFirst=function(card,hn,an,s,gh,ga){
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 ke.sort((a,b)=>((a.clock&&a.clock.value)||0)-((b.clock&&b.clock.value)||0));
 const comps=((s&&s.header&&s.header.competitions&&s.header.competitions[0]&&s.header.competitions[0].competitors)||[]);
 const idOf=tm=>{const c=comps.find(x=>x.team&&x.team.displayName==tm);return c&&c.team?String(c.team.id):''};
 const fg=ke[0];
 let head='',tail='';
 if(fg){
  const tid=String((fg.team&&fg.team.id)||''),isH=tid&&tid===idOf(hn),who=isH?hn:(tid===idOf(an)?an:'');
  const min=Math.round(((fg.clock&&fg.clock.value)||0)/60);
  const res=isH?(gh>ga?'كسب':(gh===ga?'اتعادل':'خسر')):(ga>gh?'كسب':(gh===ga?'اتعادل':'خسر'));
  head=`الهدف الأول في الماتش ده جه من <b>${who||'فريق'}</b> في الدقيقة <b>${min}</b>، والنتيجة النهائية <b dir="ltr">${gh}-${ga}</b>، يعني الفريق اللي سجل الأول <b>${res}</b>.`;
 } else if(gh+ga===0){
  head=`الماتش ده خلص <b dir="ltr">0-0</b>، فمفيش هدف أول. ده حصل في <b>9 ماتشات من 146</b> في السامبل (6.2%).`;
 } else {
  head=`مفيش بيانات أهداف مرتبة للماتش ده، فمش هقدر أقول مين سجل الأول.`;
 }
 tail=`في الـ146 ماتش: الفريق اللي سجل الأول <b>كسب في 67.2%</b> من الماتشات اللي فيها أهداف (137 ماتش)، واتعادل في 20.4%، وخسر في 12.4% بس. يعني اللي بيسجل الأول بيكسب في حوالي تلتين الماتشات، والتغيير جاي في 1 من كل 8.`;
 card('⚡ اللي بيسجل الأول: بيكسب كام؟',
  `<div style="font-size:13px;line-height:1.9">${head}</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">${tail}</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الترتيب من أحداث ESPN الرسمية (keyEvents) اللي فيها الأهداف بترتيب الدقايق. أهداف الأحداث الرسمية طابقت النتيجة النهائية في 146 ماتش من 146، وده أدق من التعليق اللي بيسيب أهداف. النسب على 137 ماتش فيها أهداف، والـ9 الباقيين خلصوا 0-0.</div>`);
};

// v155: pin favourite sections (452 sections is a lot to scroll)
(function(){
 const KEY='mlpins',get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}},save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,12)))}catch(e){}};
 const ctitle=c=>{
  if(c.getAttribute('data-pt')!==null)return c.getAttribute('data-pt');
  const h=c.querySelector('h3');let t='';
  if(h){const cl=h.cloneNode(true);cl.querySelectorAll('.pinb').forEach(x=>x.remove());t=cl.textContent.trim()}
  c.setAttribute('data-pt',t);return t;
 };
 let bar=null;
 const draw=()=>{
  const h=document.querySelector('header');if(!h)return;
  if(!bar){bar=document.createElement('div');bar.className='row';bar.id='pinsbar';bar.style.cssText='margin-top:6px';h.appendChild(bar)}
  const a=get();
  bar.innerHTML=a.length?a.map(t=>`<button data-pin="${t.replace(/"/g,'&quot;')}" style="font-size:12px">★ ${t.length>26?t.slice(0,26)+'…':t}</button>`).join('')+'<button id="pinclear" style="font-size:12px;color:#8fa0c4">مسح</button>':'';
  bar.style.display=a.length?'flex':'none';
  bar.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>jump(b.getAttribute('data-pin')));
  const cl=bar.querySelector('#pinclear');if(cl)cl.onclick=()=>{save([]);draw();paint()};
 };
 const paint=()=>{
  const a=get();
  document.querySelectorAll('.card').forEach(c=>{
   const h=c.querySelector('h3');if(!h)return;
   const t=ctitle(c);if(!t)return;
   let b=h.querySelector('.pinb');
   if(!b){
    b=document.createElement('button');b.className='pinb';b.title='ثبّت القسم ده فوق';
    b.style.cssText='float:left;background:none;border:0;font-size:15px;padding:0 2px;cursor:pointer;line-height:1.2';
    b.onclick=ev=>{ev.stopPropagation();toggle(t)};
    h.appendChild(b);
   }
   const on=a.indexOf(t)>=0;b.textContent=on?'★':'☆';b.style.color=on?'#ffd45a':'#7f8db0';
  });
 };
 const toggle=t=>{let a=get();a=a.indexOf(t)>=0?a.filter(x=>x!==t):a.concat([t]);save(a);draw();paint()};
 const jump=(t,n)=>{
  n=n||0;const cards=[...document.querySelectorAll('.card')];
  const c=cards.find(x=>ctitle(x)===t);
  if(c){window.scrollBy(0,c.getBoundingClientRect().top-230);return}
  if(n>3)return;
  const bs=[...document.querySelectorAll('#tocb button')];
  const b=bs.find(x=>x.textContent.trim()===t)||bs.find(x=>x.textContent.indexOf(t)>=0);
  if(b){const i=parseInt((b.getAttribute('onclick')||'').replace(/[^0-9]/g,''),10);
   if(!isNaN(i)&&window._jumpTo){window._jumpTo(i);setTimeout(()=>jump(t,n+1),1600);return}
   b.click();setTimeout(()=>jump(t,n+1),1600);return}
 };
 setInterval(()=>{try{paint();draw()}catch(e){}},1000);
 window.mlPins={get:get,clear:()=>{save([]);draw();paint()}};
})();

window.mkHome=function(card,hn,an,gh,ga){
 if(!isFinite(gh)||!isFinite(ga))return;
 const N=617,HW=44.9,DR=23.5,AW=31.6,AH=1.69,AA=1.35,CS=28.5,BTS=56.2;
 const res=gh>ga?'صاحب الأرض كسب':(gh===ga?'اتعادلوا':'الضيف كسب');
 const cs=ga===0,bts=gh>0&&ga>0;
 card('🏟️ أرضك ولا برّه: أرقام السامبل',
  `<div style="font-size:13px;line-height:1.9">الماتش ده <b>${hn}</b> على أرضه ضد <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b> يعني <b>${res}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">في الـ${N} ماتش بتوع السامبل: صاحب الأرض كسب <b>${HW}%</b>، والتعادل <b>${DR}%</b>، والضيف كسب <b>${AW}%</b>. ومعدل أهداف صاحب الأرض <b>${AH}</b> للماتش مقابل <b>${AA}</b> للضيف، يعني أرضه بتساوي حوالي <b>تلت هدف</b> في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">شبكة صاحب الأرض فضلت نظيفة في <b>${CS}%</b> من الماتشات${cs?` (وحصلت في الماتش ده)`:''}، والفريقين سجلوا في <b>${BTS}%</b>${bts?` (وحصلت في الماتش ده برضه)`:''}.</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الأرقام من نتايج الماتشات الرسمية في السامبل (617 ماتش، 5 دوريات)، والأرض والضيف من بيانات ESPN. الفرق بين 1.69 و1.35 صغير في ماتش واحد بس، فمتقراهوش كحكم على فريق.</div>`);
};

window.mkGsrc=function(card,hn,an,s,gh,ga){
 const KE=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const cls=t=>{t=(t||'').toLowerCase();
  if(t.indexOf('own goal')>=0)return 'own';
  if(t.indexOf('penalty')>=0)return 'penalty';
  if(t.indexOf('following a corner')>=0||t.indexOf('from a corner')>=0||t.indexOf('after a corner')>=0||t.indexOf('corner kick')>=0)return 'corner';
  if(t.indexOf('free kick')>=0||t.indexOf('free-kick')>=0)return 'freekick';
  if(t.indexOf('fast break')>=0||t.indexOf('counter')>=0)return 'counter';
  if(t.indexOf('through ball')>=0||t.indexOf('throughball')>=0)return 'through';
  if(t.indexOf('with a cross')>=0||t.indexOf('cross from')>=0||t.indexOf('following a cross')>=0)return 'cross';
  return 'open'};
 const L=[['open','لعب مفتوح',48.8],['counter','هجمة مرتدة',12.0],['corner','من كورنر',11.3],['cross','من عرضية',10.4],['penalty','ركلة جزاء',8.3],['through','بينية',4.5],['own','هدف عكسي',3.3],['freekick','من فري كيك',1.4]];
 const mine={};KE.forEach(e=>{const k=cls(e.text);mine[k]=(mine[k]||0)+1});
 const tot=KE.length;
 const mineTxt=tot?L.filter(x=>mine[x[0]]).map(x=>`${mine[x[0]]} ${x[1]}`).join('، '):'';
 const rows=L.map(x=>`<tr><td>${x[1]}</td><td dir="ltr">${mine[x[0]]||0}</td><td dir="ltr">${x[2]}%</td></tr>`).join('');
 card('🧩 إزاي بتتجاب الأهداف؟ من نص الهدف الرسمي',
  `<div style="font-size:13px;line-height:1.9">في الماتش ده ${tot?`<b>${tot} ${tot===2?'هدفين':(tot>=3&&tot<=10?'أهداف':'هدف')}</b>: ${mineTxt}`:'مفيش أهداف'}. وفي الـ146 ماتش (424 هدف) توزيع الأهداف كده:</div>`+
  `<table style="margin-top:8px"><tr><th>طريقة الهدف</th><th>الماتش ده</th><th>السامبل</th></tr>`+rows+`</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">القراءة السريعة: <b>نص الأهداف تقريبًا من لعب مفتوح</b>، والهجمة المرتدة (12%) بتجيب أهداف أكتر من الكورنر (11.3%) والعرضية (10.4%)، والركلات الجزاء لوحدها <b>8.3%</b> من كل الأهداف، وده رقم أكبر من اللي الناس بتفتكره.</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">التصنيف من نص الهدف الرسمي في أحداث ESPN (زي "following a fast break" أو "with a cross"). الهدف اللي النص مش بيقول سببه بيتحسب لعب مفتوح، فخانة اللعب المفتوح سقف مش رقم دقيق. الأهداف العكسية منسوبة للفريق اللي استفاد.</div>`);
};

window.mkStars=function(card,hn,an){
 const SC=[['Raphinha',18,'Barcelona'],['Kylian Mbappé',14,'Real Madrid'],['Patrik Schick',13,'Bayer Leverkusen'],['Erling Haaland',12,'Manchester City'],['Yassir Zabiri',12,'Racing Santander'],['Esteban Lepaul',11,'Stade Rennais']];
 const AS=[['Lamine Yamal',11,'Barcelona'],['Florian Thauvin',8,'Lens'],['Harry Kane',8,'Bayern Munich'],['Javi Hernandez',7,'Espanyol'],['Antonio Nusa',7,'RB Leipzig'],['Álex Berenguer',6,'Athletic Club']];
 const row=(x,i,n)=>{const mine=x[2]==hn||x[2]==an;return `<tr${mine?' style="background:#35d07f1a"':''}><td dir="ltr">${i+1}</td><td>${x[0]}</td><td class="mut" style="font-size:11px">${x[2]}</td><td dir="ltr"><b>${x[1]}</b></td></tr>`};
 const t1=SC.map(row).join(''),t2=AS.map(row).join('');
 card('👑 نجوم السامبل: أكتر هدافين وصنّاع في 617 ماتش',
  `<div style="font-size:13px;line-height:1.9">أرقام من الـ617 ماتش نفسها (1878 هدف). الصف الملوّن هو لاعب من فريق في الماتش ده.</div>`+
  `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">`+
  `<table style="flex:1;min-width:250px"><tr><th>#</th><th>الهداف</th><th>فريقه</th><th>أهداف</th></tr>${t1}</table>`+
  `<table style="flex:1;min-width:250px"><tr><th>#</th><th>الصانع</th><th>فريقه</th><th>أسيست</th></tr>${t2}</table>`+
  `</div>`+
  `<div class="mut" style="font-size:11px;margin-top:6px">الأسماء والأهداف من أحداث ESPN الرسمية للماتشات الـ617 (5 دوريات). دي مش قائمة هدافي الدوري، دي بس الماتشات اللي في العينة، فلاعب من فريق مش موجود في العينة مش هيظهر. الأسيست مش محسوب للاعب لو الهدف جه من ركلة جزاء أو من غير ممرّر.</div>`);
};

window.mkGoals87=function(card,hn,an,s,plays){
 const ty=p=>((p.type&&p.type.type)||'');
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const dist=(x,y)=>{if(x==null||y==null)return 'مش محدد';const d=Math.hypot(Math.max(.5,(100-x)*1.05),(y-50)*.68);return d>18?'من برا المنطقة':'من جوه المنطقة'};
 const cmap={};
 (plays||[]).forEach(p=>{const t=ty(p);if(!/^goal/.test(t)&&t!='penalty---scored'&&!/own/.test(t))return;
  const tm=(p.team&&p.team.displayName)||'',mm=Math.round(((p.clock&&p.clock.value)||0)/60);
  (cmap[tm]=cmap[tm]||[]).push({mm,x:p.fieldPositionX,y:p.fieldPositionY})});
 const near=(tm,km)=>{const a=cmap[tm]||[];let best=null,bd=99;
  a.forEach(o=>{const d=Math.abs(o.mm-km);if(d<bd&&o.x!=null){bd=d;best=o}});
  return bd<=2?best:null};
 let G=[];
 if(ke.length){
  G=ke.map(e=>{const tx=(e.text||'').toLowerCase();
   const who=(((e.participants||[])[0]||{}).athlete||{}).displayName||'';
   let k;
   if(tx.indexOf('own goal')>=0)k='هدف عكسي';
   else if(tx.indexOf('header')>=0)k='رأسية';
   else if(tx.indexOf('free kick')>=0||tx.indexOf('free-kick')>=0)k='كرة ثابتة';
   else if(tx.indexOf('penalty')>=0)k='بينالتي';
   else if(tx.indexOf('volley')>=0)k='تسديدة مباشرة';
   else{
    const tm=(e.team&&e.team.displayName)||'',km=Math.round(((e.clock&&e.clock.value)||0)/60);
    let x=e.fieldPositionX,y=e.fieldPositionY;
    if(x==null){const f=near(tm,km);if(f){x=f.x;y=f.y}}
    k=dist(x,y);
   }
   return {tm:(e.team&&e.team.displayName)||'',m:(e.clock&&e.clock.displayValue)||'',who,k}});
 }else{
  const gs=(plays||[]).filter(p=>/^goal/.test(ty(p))||ty(p)=='penalty---scored'||/own/.test(ty(p)));
  G=gs.map(g=>{const t=ty(g),tx=(g.text||'').toLowerCase();
   let k;
   if(/own/.test(t)||tx.indexOf('own goal')>=0)k='هدف عكسي';
   else if(/header/.test(t)||tx.indexOf('header')>=0)k='رأسية';
   else if(/free-kick/.test(t))k='كرة ثابتة';
   else if(/penalty/.test(t))k='بينالتي';
   else if(/volley/.test(t))k='تسديدة مباشرة';
   else k=dist(g.fieldPositionX,g.fieldPositionY);
   const a=g.participants&&g.participants[0]&&g.participants[0].athlete;
   const nm=((a&&a.displayName)||((g.text||'').replace(/^Goal!\s*/,'').split(/[,(]/)[0]||'').trim());
   return {tm:(g.team&&g.team.displayName)||'',m:(g.clock&&g.clock.displayValue)||'',who:nm,k}});
 }
 if(!G.length)return;
 const blk=t=>{const mine=G.filter(o=>o.tm!==t);
  if(!mine.length)return `<div class="lesson"><b>${t}</b><div style="font-size:13px">ما دخلش عليه ولا هدف.</div></div>`;
  const c={};mine.forEach(o=>c[o.k]=(c[o.k]||0)+1);
  const ents=Object.entries(c).sort((a,b)=>b[1]-a[1]),top=ents[0],tied=ents.filter(e=>e[1]===top[1]).length>1;
  const sum=tied?('التوزيع: '+ents.map(e=>e[0]+' ('+e[1]+')').join(' • ')):('أغلب اللي دخل عليه: '+top[0]+' ('+top[1]+')');
  return `<div class="lesson"><b>${t}</b> <span class="pill">دخل عليه ${mine.length}</span><div style="font-size:13px;line-height:1.8">${mine.map(o=>`<div><bdi>${o.m}</bdi> ${o.who||'؟'} — <span class="mut">${o.k}</span></div>`).join('')}</div><div class="mut" style="font-size:12px">${sum}</div></div>`};
 card('🚨 إزاي دخلت الأهداف',blk(hn)+blk(an)+window.NT5);
};


// v162: who led at half time, and what that's worth across the 146-match sample (real counts, not a model)
window.mkHT=function(card,hn,an,s,gh,ga){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const ht={};ht[hn]=0;ht[an]=0;
 ke.forEach(e=>{const t=(e.team&&e.team.displayName)||'';if(t!==hn&&t!==an)return;if(pm(e.clock&&e.clock.displayValue)<=45)ht[t]++});
 const d=ht[hn]-ht[an],ad=Math.abs(d);
 const k=d===0?'level':(ad===1?'lead1':'lead2');
 const rows=[{k:'lead1',t:'متقدم بهدف',n:252,w:66.3,dr:21.4,l:12.3},{k:'lead2',t:'متقدم بـ2 أو أكتر',n:114,w:89.5,dr:8.8,l:1.8},{k:'level',t:'متعادل في النص',n:251,w:38.2,dr:32.3,l:29.5}];
 const cur=rows.find(r=>r.k===k);
 const lead=d>0?hn:(d<0?an:'');
 const fin=lead?(gh>ga?(lead===hn?'خلص كاسب':'خلص خاسر'):(gh===ga?'خلص متعادل':(lead===hn?'خلص خاسر':'خلص كاسب'))):'';
 const tr=r=>`<tr${r.k===k?' style="background:#0f2a1d"':''}><td>${r.t}</td><td dir="ltr">${r.n}</td><td><b dir="ltr">${r.w.toFixed(1)}%</b></td></tr>`;
 const line1=`نص الماتش هنا: <bdi>${hn}</bdi> <b dir="ltr">${ht[hn]}-${ht[an]}</b> <bdi>${an}</bdi>`+(lead?`، و<bdi>${lead}</bdi> كان متقدم ${ad===1?'بهدف':('بـ'+ad+' أهداف')}`:'، يعني الاتنين متعادلين');
 const line2=lead?`<bdi>${lead}</bdi> ${fin} في الآخر (النتيجة <b dir="ltr">${gh}-${ga}</b>). اللي بيدخل نص الماتش متقدم ${k==='lead1'?'بهدف':'بهدفين أو أكتر'} بيكسب في <b>${cur.w.toFixed(1)}%</b> من الحالات (${cur.n} ماتش).`
  :`النتيجة النهائية <b dir="ltr">${gh}-${ga}</b>، يعني ${gh===ga?'خلصت تعادل':((gh>ga?hn:an)+' كسب')}. الماتشات اللي كانت متعادلة في نص الماتش خلصت بتعادل في <b>${rows[2].dr.toFixed(1)}%</b> من الحالات (${rows[2].n} ماتش).`;
 card('⏱️ اللي متقدم في نص الماتش: بيكسب قد إيه؟',
  `<div style="font-size:14px;line-height:1.95">${line1}.<br>${line2}</div>`+
  `<table style="margin-top:10px"><tr><th>نص الماتش</th><th>ماتشات</th><th>كسب</th></tr>`+rows.map(tr).join('')+'</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">اللي متقدم بهدف في النص بيكسب 66.3%، واللي متقدم بهدفين بيكسب 89.5%، والمتعادلين في النص بيكسبوا 38.2% بس.</div>`+
  `<div class="mut" style="font-size:11px">617 ماتش في السامبل (5 دوريات). النسب للفريق اللي كان متقدم في نص الماتش، والنتيجة في النص محسوبة من دقايق الأهداف الرسمية في ESPN (keyEvents) مش من التعليق.</div>`);
};

// v163: defensive work without the ball (tackles, interceptions, clearances, passing) against the 146-match sample means
window.mkDef=function(card,hn,an,stH,stA){
 const g=(a,k)=>{const x=(a||[]).find(y=>y.name===k);const v=x&&x.displayValue;const n=parseFloat(String(v));return isNaN(n)?null:n};
 const T=g(stH,'totalTackles'),TA=g(stA,'totalTackles');
 if(T==null||TA==null)return;
 const S={t:16.6,tp:60,i:9.5,c:24.6,p:80};
 const pct=v=>v==null?'—':Math.round(v*100)+'%';
 const num=v=>v==null?'—':String(v);
 const tr=(k,h,a,s)=>`<tr><td class="mut">${k}</td><td><b>${h}</b></td><td><b>${a}</b></td><td>${s}</td></tr>`;
 const pkH=g(stH,'tacklePct'),pkA=g(stA,'tacklePct');
 const iH=g(stH,'interceptions'),iA=g(stA,'interceptions');
 const cH=g(stH,'totalClearance'),cA=g(stA,'totalClearance');
 const pH=g(stH,'passPct'),pA=g(stA,'passPct');
 const cmp=(h,a,avg)=>h==null||a==null?'':(h>avg&&a>avg?'الاتنين فوق متوسط السامبل':(h<avg&&a<avg?'الاتنين تحت متوسط السامبل':'واحد فوق المتوسط والتاني تحته'));
 card('🧱 الشغل من غير كورة: تدخلات واعتراضات',
  `<table><tr><th>البند</th><th>${hn}</th><th>${an}</th><th>متوسط السامبل</th></tr>`+
  tr('تدخلات',num(T),num(TA),S.t.toFixed(1))+
  tr('نجاح التدخلات',pct(pkH),pct(pkA),S.tp+'%')+
  tr('اعتراضات',num(iH),num(iA),S.i.toFixed(1))+
  tr('تشتيت',num(cH),num(cA),S.c.toFixed(1))+
  tr('دقة التمرير',pct(pH),pct(pA),S.p+'%')+
  '</table>'+
  `<div style="font-size:13px;line-height:1.9">الماتش ده في التدخلات: ${cmp(T,TA,S.t)}، وفي الاعتراضات: ${cmp(iH,iA,S.i)}.</div>`+
  `<div style="font-size:13px;margin-top:6px">في السامبل، الفريق اللي بيعمل تدخلات أكتر من خصمه كسب <b>42.0%</b> وخسر <b>34.5%</b> (576 ماتش)، يعني كتر التدخلات مش دليل إنه كان أحسن. اللي بيعترض أكتر كسب <b>40.9%</b> (562 ماتش).</div>`+
  `<div class="mut" style="font-size:11px">الأرقام من إحصائيات ESPN الرسمية للماتش، والمتوسطات من 617 ماتش في السامبل (1234 فريق). النسب محسوبة على الفريق اللي رقمه أعلى من خصمه.</div>`);
};

// v165: how unusual this match is against the 146-match sample (both teams combined, deciles from the sample)
window.mkOdd=function(card,hn,an,stH,stA,gh,ga){
 const g=(a,k)=>{const x=(a||[]).find(y=>y.name===k);const n=parseFloat(String(x&&x.displayValue));return isNaN(n)?0:n};
 const tot=k=>g(stH,k)+g(stA,k);
 if(tot('totalShots')<=0)return;
 const M=[
  {k:'أهداف',v:gh+ga,m:3.0,p10:1,p25:2,p75:4,p90:5},
  {k:'تسديدات',v:tot('totalShots'),m:28.3,p10:20,p25:24,p75:32,p90:37},
  {k:'تسديدات على المرمى',v:tot('shotsOnTarget'),m:9.6,p10:5,p25:7,p75:12,p90:14},
  {k:'ركنيات',v:tot('wonCorners'),m:9.8,p10:6,p25:7,p75:12,p90:15},
  {k:'أخطاء',v:tot('foulsCommitted'),m:23.4,p10:17,p25:20,p75:27,p90:31},
  {k:'كروت',v:tot('yellowCards')+tot('redCards'),m:3.7,p10:1,p25:2,p75:5,p90:6}
 ];
 const where=o=>o.v>o.p90?{t:'أعلى من 90% من ماتشات السامبل',s:o.v-o.p90}:o.v<o.p10?{t:'من أقل 10% في السامبل',s:o.p10-o.v}:o.v>o.p75?{t:'أعلى من 75%',s:(o.v-o.p75)/2}:o.v<o.p25?{t:'من أقل 25%',s:(o.p25-o.v)/2}:{t:'في النص',s:0};
 const rows=M.map(o=>({k:o.k,v:o.v,m:o.m,w:where(o)}));
 const top=rows.filter(o=>o.w.s>0).sort((a,b)=>b.w.s-a.w.s).slice(0,2);
 card('🧪 الماتش ده غريب قد إيه؟ مقابل 617 ماتش',
  `<table><tr><th>البند</th><th>الماتش ده</th><th>متوسط السامبل</th></tr>`+
  rows.map(o=>`<tr><td class="mut">${o.k}</td><td><b dir="ltr">${Math.round(o.v*10)/10}</b></td><td dir="ltr">${o.m}</td></tr>`).join('')+
  '</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">${top.length?top.map(o=>`<div><b>${o.k}:</b> ${Math.round(o.v*10)/10} — ${o.w.t}</div>`).join(''):'<div>كل أرقام الماتش ده قريبة من متوسط السامبل، مفيش حاجة طالعة بره المألوف.</div>'}</div>`+
  `<div class="mut" style="font-size:11px">الأرقام للفريقين مع بعض في الماتش. الحدود من 617 ماتش في السامبل (10% و25% و75% و90% لكل بند)، والمتوسط لكل ماتش.</div>`);
};

// v166: what actually decides matches in the 146-match sample (win rates for the side that had more of each thing)
window.mkTruth=function(card,hn,an,stH,stA,gh,ga){
 const g=(a,k)=>{const x=(a||[]).find(y=>y.name==k);const n=parseFloat(String(x&&x.displayValue));return isNaN(n)?null:n};
 const R=[
  {k:'تسديدات على المرمى أكتر',w:58.8,n:561},
  {k:'تسديدات أكتر',w:48.1,n:605},
  {k:'دقة تمرير أعلى',w:44.3,n:377},
  {k:'دقة عرضية أعلى',w:43.8,n:484},
  {k:'كرات طويلة أكتر',w:43.5,n:593},
  {k:'تدخلات أكتر',w:42.0,n:576},
  {k:'استحواذ أكتر',w:41.0,n:615},
  {k:'اعتراضات أكتر',w:40.9,n:562},
  {k:'ركنيات أكتر',w:39.5,n:564},
  {k:'أخطاء أكتر',w:37.1,n:569},
  {k:'تصديات أكتر',w:33.2,n:549},
  {k:'عرضيات أكتر',w:30.6,n:598}
 ];
 const sH=g(stH,'shotsOnTarget'),sA=g(stA,'shotsOnTarget');
 let line='';
 if(sH!=null&&sA!=null&&sH!==sA){
  const hi=sH>sA?hn:an,hv=Math.max(sH,sA),lv=Math.min(sH,sA);
  const r=gh>ga?(hi===hn?'كسب':'خسر'):(gh===ga?'اتعادل':(hi===hn?'خسر':'كسب'));
  line=`في الماتش ده <bdi>${hi}</bdi> كان أكتر تسديد على المرمى (<b dir="ltr">${hv}-${lv}</b>) و${r}.`;
 } else if(sH!=null&&sH===sA){line=`الاتنين سددوا نفس العدد على المرمى (<b dir="ltr">${sH}-${sA}</b>).`;}
 card('🧠 إيه اللي بيفرق فعلاً؟ 617 ماتش',
  `<div style="font-size:14px;line-height:1.9">كل رقم تحت بيقارن الفريق اللي مؤشره أعلى بخصمه في نفس الماتش، ويقول نسبة فوزه.</div>`+
  `<table><tr><th>المؤشر</th><th>نسبة الفوز</th><th>ماتشات</th></tr>`+
  R.map(o=>`<tr${o.k.indexOf('على المرمى')>=0?' style="background:#0f2a1d"':''}><td>${o.k}</td><td><b dir="ltr">${o.w.toFixed(1)}%</b></td><td dir="ltr">${o.n}</td></tr>`).join('')+
  '</table>'+
  (line?`<div style="font-size:13px;margin-top:8px">${line}</div>`:'')+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">التسديد على المرمى هو المؤشر الأقوى: اللي بيسدد أكتر على المرمى بيكسب <b>58.8%</b>. الاستحواذ شبه ما بيفرقش (41.0%)، وأكتر حاجة بتخسر هي العرضيات الكتير: اللي بيعمل عرضيات أكتر بيكسب 30.6% بس، لأنها خطة الفريق اللي ورا في النتيجة.</div>`+
  `<div class="mut" style="font-size:11px">617 ماتش خلصت من 5 دوريات (England، Spain، Italy، Germany، France). الماتشات اللي الرقمين فيها متساويين مش محسوبة، والعدد المكتوب جانب كل مؤشر هو عدد الماتشات اللي اتحسب عليها. النسب من النتائج الرسمية.</div>`);
};

// v167: the sample's market profile (BTTS, over lines, clean sheets, margins) with this match's outcome ticked
window.mkMkt=function(card,hn,an,s,gh,ga){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const mins=ke.map(e=>pm(e.clock&&e.clock.displayValue));
 const tot=gh+ga;
 const R=[
  {k:'الاتنين سجلوا',p:56.2,ok:gh>0&&ga>0},
  {k:'فوق 1.5 هدف',p:79.7,ok:tot>1.5},
  {k:'فوق 2.5 هدف',p:58.0,ok:tot>2.5},
  {k:'فوق 3.5 هدف',p:36.0,ok:tot>3.5},
  {k:'تعادل سلبي 0-0',p:6.3,ok:tot===0},
  {k:'واحد على الأقل بشباك نضيفة',p:43.8,ok:gh===0||ga===0},
  {k:'الماتش اتحسم بهدف واحد',p:37.3,ok:Math.abs(gh-ga)===1},
  {k:'هدف في أول 15 دقيقة',p:33.1,ok:mins.some(m=>m<=15)},
  {k:'هدف بعد الدقيقة 80',p:45.1,ok:mins.some(m=>m>=80)}
 ];
 const tick=o=>o.ok?'<b style="color:#35d07f">✔</b>':'<span class="mut">✖</span>';
 card('🎲 أسواق السامبل: الماتش ده طلع إيه فيها',
  `<table><tr><th>الحالة</th><th>في السامبل</th><th>الماتش ده</th></tr>`+
  R.map(o=>`<tr${o.ok?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.p.toFixed(1)}%</td><td>${tick(o)}</td></tr>`).join('')+
  '</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">الماتش ده خلص <b dir="ltr">${gh}-${ga}</b>، يعني ${tot} ${tot===1?'هدف':(tot===2?'هدفين':'أهداف')}، والعلامة ✔ جنب كل حالة طلعت في الماتش ده.</div>`+
  `<div class="mut" style="font-size:11px">النسب من 617 ماتش في السامبل (5 دوريات)، والنتايج رسمية. دي إحصاءات السامبل مش توقعات.</div>`);
};

// v168: how each league in the sample plays (goals, home edge, BTTS, cards), with this match's league highlighted
window.mkLg=function(card,s){
 const lg=(((s||{}).header||{}).league||{}).slug||'';
 const N={'ita.1':'إيطاليا','eng.1':'إنجلترا','esp.1':'إسبانيا','fra.1':'فرنسا','ger.1':'ألمانيا'};
 const L=[
  {k:'ger.1',n:108,g:3.43,h:49.1,d:22.2,b:59.3},
  {k:'esp.1',n:135,g:3.11,h:43.0,d:21.5,b:57.8},
  {k:'ita.1',n:125,g:3.06,h:47.2,d:20.0,b:54.4},
  {k:'fra.1',n:114,g:2.99,h:44.7,d:21.9,b:60.5},
  {k:'eng.1',n:135,g:2.70,h:41.5,d:31.1,b:50.4}
 ];
 const cur=L.find(x=>x.k===lg);
 const best=L.slice().sort((x,y)=>y.g-x.g)[0], home=L.slice().sort((x,y)=>y.h-x.h)[0], btts=L.slice().sort((x,y)=>y.b-x.b)[0], draw=L.slice().sort((x,y)=>y.d-x.d)[0];
 card('🌍 الدوريات في السامبل: دوريك بيلعب إزاي',
  `<table><tr><th>الدوري</th><th>ماتشات</th><th>أهداف/ماتش</th><th>فوز الأرض</th><th>الاتنين سجلوا</th></tr>`+
  L.map(o=>`<tr${o.k===lg?' style="background:#0f2a1d"':''}><td>${N[o.k]||o.k}</td><td dir="ltr">${o.n}</td><td><b dir="ltr">${o.g.toFixed(2)}</b></td><td dir="ltr">${o.h.toFixed(1)}%</td><td dir="ltr">${o.b.toFixed(1)}%</td></tr>`).join('')+
  '</table>'+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">${cur?`دوريك (${N[lg]}) بيسجل ${cur.g.toFixed(2)} هدف في الماتش، وصاحب الأرض بيكسب ${cur.h.toFixed(1)}%، والاتنين بيسجلوا في ${cur.b.toFixed(1)}% من ماتشاته.`:'الدوري ده مش من الخمسة اللي في السامبل، فالجدول للمقارنة بس.'}</div>`+
  `<div style="font-size:13px;margin-top:6px">${(()=>{const seen={};const out=[];[['أكتر دوري بيسجل',best,x=>x.g.toFixed(2)],['أقوى أفضلية أرض',home,x=>x.h.toFixed(1)+'%'],['أكتر دوري بيتسجل فيه من الفريقين',btts,x=>x.b.toFixed(1)+'%'],['أعلى تعادل',draw,x=>x.d.toFixed(1)+'%']].forEach(function(it){if(seen[it[1].k])return;seen[it[1].k]=1;out.push(it[0]+': <b>'+N[it[1].k]+'</b> ('+it[2](it[1])+')')});return out.join(' • ')})()}</div>`+
  `<div class="mut" style="font-size:11px">النسب من ماتشات السامبل لكل دوري (617 ماتش إجمالاً)، والنتايج رسمية من ESPN.</div>`);
};

// v169: late goals (after minute 85) in the sample, top teams, and this match's late goals
window.mkLate=function(card,hn,an,s){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const mine=ke.filter(e=>pm(e.clock&&e.clock.displayValue)>=85).map(e=>{
  const t=(e.team&&e.team.displayName)||'';
  const who=((e.participants||[])[0]||{}).athlete||{};
  return {t,m:pm(e.clock&&e.clock.displayValue),n:who.displayName||''};
 });
 const T=[
  {n:'Mainz',c:9,g:12},
  {n:'AS Roma',c:8,g:11},
  {n:'Atlético Madrid',c:8,g:16},
  {n:'Alavés',c:7,g:14},
  {n:'Real Madrid',c:7,g:16},
  {n:'Werder Bremen',c:7,g:12}
 ];
 card('⏰ الوقت القاتل: مين بيسجل بعد الدقيقة 85',
  `<table><tr><th>الفريق</th><th>أهداف بعد 85</th><th>ماتشات في السامبل</th></tr>`+
  T.map(o=>`<tr${(o.n===hn||o.n===an)?' style="background:#0f2a1d"':''}><td>${o.n}</td><td><b dir="ltr">${o.c}</b></td><td dir="ltr">${o.g}</td></tr>`).join('')+
  '</table>'+
  (mine.length?`<div style="font-size:13px;line-height:1.9;margin-top:8px">في الماتش ده: ${mine.map(o=>`<bdi>${o.n||o.t}</bdi> (${o.t}) د ${o.m}`).join(' • ')}</div>`:'<div style="font-size:13px;margin-top:8px">الماتش ده مفيش فيه أهداف بعد الدقيقة 85.</div>')+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">في السامبل <b>14.0%</b> من الأهداف (262 من 1878) جت بعد الدقيقة 85، يعني الأهداف المتأخرة مش نادرة زي ما الناس فاكرة.</div>`+
  `<div class="mut" style="font-size:11px">العدد من الأحداث الرسمية (keyEvents) في 617 ماتش، وكل فريق لعب من 11 لـ16 ماتش في السامبل، فالفروق بين الفرق هنا صغيرة ومش حكم على الفريق.</div>`);
};

// v171: who scored first, and what it was worth
window.mkCome=function(card,hn,an,s,gh,ga){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const comps=(s&&s.header&&s.header.competitions&&s.header.competitions[0]&&s.header.competitions[0].competitors)||[];
 const idOf=n=>{const c=comps.find(x=>x.team&&x.team.displayName===n);return c&&c.team?String(c.team.id):n};
 const hid=idOf(hn),aid=idOf(an);
 const ev=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout).map(e=>{
  const t=e.team||{},who=(((e.participants||[])[0]||{}).athlete)||{};
  return {m:Math.min(90,pm(e.clock&&e.clock.displayValue)),h:String(t.id||t.displayName||'')===hid,n:who.displayName||'',own:!!e.ownGoal};
 }).sort((a,b)=>a.m-b.m);
 const T='🥇 الهدف الأول: مين سجّله وطلعت إيه';
 if(!ev.length){
  card(T,`<div style="font-size:14px;line-height:1.9">الماتش ده خلص <b dir="ltr">${gh}-${ga}</b>، يعني مفيش هدف أول خالص.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">في السامبل (617 ماتش) <b dir="ltr">39</b> ماتش خلصت سلبية، يعني <b dir="ltr">6.3%</b>. مش نادرة زي ما الناس فاكرة، والفرق اللي بيسدد ومبيسجلش بيبقى فيه كلام تاني: جودة التسديد مش عدد التسديدات.</div>`+
  `<div class="mut" style="font-size:11px">السامبل: 617 ماتش خلصت من 5 دوريات (England، Spain، Italy، Germany، France).</div>`);
  return;
 }
 const f=ev[0],firstTeam=f.h?hn:an,secondTeam=f.h?an:hn;
 const fs=f.h?gh:ga, ss=f.h?ga:gh;
 const firstRes=fs>ss?'كسب':(fs===ss?'اتعادل':'خسر');
 let sc=0,prev=0,lead={h:0,a:0,t:0};
 const seg=(a,b)=>{const d=b-a;if(d>0){if(sc>0)lead.h+=d;else if(sc<0)lead.a+=d;else lead.t+=d;}};
 ev.forEach(e=>{seg(prev,e.m);sc+=e.h?1:-1;prev=e.m;});
 seg(prev,90);
 const B=[{l:'أول 15 دقيقة',n:204,w:31,d:32},{l:'من 16 لـ 30',n:143,w:24,d:28},{l:'من 31 لـ 45',n:86,w:10,d:22},{l:'بعد الدقيقة 45',n:145,w:10,d:24}];
 const bi=f.m<=15?0:(f.m<=30?1:(f.m<=45?2:3));
 const pc=(x,n)=>Math.round(x/n*1000)/10;
 const mw=n=>n===1?'دقيقة':(n===2?'دقيقتين':(n>=3&&n<=10?'دقايق':'دقيقة'));
 card(T,
  `<div style="font-size:14px;line-height:1.9">أول هدف في الماتش جاب <b>${firstTeam}</b>${f.n?` عن طريق <bdi>${f.n}</bdi>${f.own?' (في مرماه)':''}`:''} في الدقيقة <b dir="ltr">${f.m}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">الماتش خلص <b dir="ltr">${gh}-${ga}</b>، يعني اللي سجل الأول <b>${firstRes}</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>اللي بيسجل الأول في السامبل</th><th>عدد</th><th>%</th></tr>`+
   `<tr><td>كسب</td><td>397</td><td dir="ltr">68.7</td></tr>`+
   `<tr><td>اتعادل</td><td>106</td><td dir="ltr">18.3</td></tr>`+
   `<tr><td>خسر</td><td>75</td><td dir="ltr">13.0</td></tr>`+
  `</table>`+
  `<div class="mut" style="font-size:11px;margin-top:4px">من 578 ماتش فيها أهداف على الأقل.</div>`+
  `<div style="font-size:13px;margin-top:10px">توقيت الهدف الأول بيفرق؟</div>`+
  `<table><tr><th>الهدف الأول</th><th>ماتشات</th><th>اللي اتأخر كسب</th><th>تعادل</th></tr>`+
   B.map((o,i)=>`<tr${i===bi?' style="background:#0f2a1d"':''}><td>${o.l}</td><td>${o.n}</td><td dir="ltr">${pc(o.w,o.n)}%</td><td dir="ltr">${pc(o.d,o.n)}%</td></tr>`).join('')+
  `</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">في الماتش ده: <b>${firstTeam}</b> كان متقدم <b dir="ltr">${firstTeam===hn?lead.h:lead.a}</b> ${mw(firstTeam===hn?lead.h:lead.a)}، و<b>${secondTeam}</b> متقدم <b dir="ltr">${secondTeam===hn?lead.h:lead.a}</b> ${mw(secondTeam===hn?lead.h:lead.a)}، و<b dir="ltr">${lead.t}</b> ${mw(lead.t)} كانوا متعادلين.</div>`+
  `<div class="mut" style="font-size:11px">الفكرة: الهدف الأول بيفرق، بس اللي بيسجل في أول ربع ساعة مش أضمن من اللي بيسجل في آخر نص ساعة بكتير (15.2% مقابل 6.9% للرجوع). الأرقام من 617 ماتش (5 دوريات)، والفروق دي مش حكم على فريق.</div>`);
};

// v172: crossing volume vs crossing accuracy
window.mkCross=function(card,hn,an,s){
 const bs=((s&&s.boxscore&&s.boxscore.teams)||[]);
 if(bs.length!==2)return;
 const g=(t,n)=>{const x=((t&&t.statistics)||[]).find(y=>y.name===n);return x?x.displayValue:null};
 const pick=n=>bs.find(t=>(t.team||{}).displayName===n);
 const H0=pick(hn),A0=pick(an);
 if(!H0||!A0)return;
 const v=(t,n)=>{const x=g(t,n);return x==null?null:(+x)};
 const ct=v(H0,'totalCrosses'),ca=v(A0,'totalCrosses');
 if(ct==null||ca==null)return;
 const cp=(t)=>{const x=v(t,'crossPct');return x==null?null:Math.round(x*1000)/10};
 const ac=(t)=>{const x=v(t,'accurateCrosses');return x==null?null:x};
 const lb=(t)=>{const x=v(t,'totalLongBalls');return x==null?null:x};
 const f=x=>x==null?'—':String(x);
 const more=ct>ca?hn:(ca>ct?an:'');
 const T='📤 العرضيات: الكتير مش أحسن';
 card(T,
  `<table><tr><th>الماتش ده</th><th>${hn}</th><th>${an}</th></tr>`+
   `<tr><td>عرضيات</td><td dir="ltr">${f(ct)}</td><td dir="ltr">${f(ca)}</td></tr>`+
   `<tr><td>عرضيات وصلت</td><td dir="ltr">${f(ac(H0))}</td><td dir="ltr">${f(ac(A0))}</td></tr>`+
   `<tr><td>دقة العرضية</td><td dir="ltr">${f(cp(H0))}%</td><td dir="ltr">${f(cp(A0))}%</td></tr>`+
   `<tr><td>كرات طويلة</td><td dir="ltr">${f(lb(H0))}</td><td dir="ltr">${f(lb(A0))}</td></tr>`+
  `</table>`+
  (more?`<div style="font-size:13px;margin-top:6px">اللي عمل عرضيات أكتر: <b>${more}</b>.</div>`:'<div style="font-size:13px;margin-top:6px">الفريقين عملوا نفس عدد العرضيات.</div>')+
  `<div style="font-size:13px;margin-top:10px">في السامبل (617 ماتش) مين بيكسب؟</div>`+
  `<table><tr><th>الحالة</th><th>ماتشات</th><th>كسب</th><th>تعادل</th><th>خسر</th></tr>`+
   `<tr><td>عمل عرضيات أكتر</td><td>598</td><td dir="ltr">30.6%</td><td dir="ltr">23.7%</td><td dir="ltr">45.7%</td></tr>`+
   `<tr><td>عمل عرضيات صح أكتر</td><td>555</td><td dir="ltr">34.6%</td><td dir="ltr">23.4%</td><td dir="ltr">42.0%</td></tr>`+
   `<tr style="background:#0f2a1d"><td>دقته في العرضية أعلى</td><td>484</td><td dir="ltr">43.8%</td><td dir="ltr">23.8%</td><td dir="ltr">32.4%</td></tr>`+
   `<tr><td>لعب كرات طويلة أكتر</td><td>593</td><td dir="ltr">43.5%</td><td dir="ltr">23.6%</td><td dir="ltr">32.9%</td></tr>`+
  `</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:8px">اللي بيعمل عرضيات أكتر بيخسر أكتر ما بيكسب (45.7% خسارة مقابل 30.6% كسب)، لأن العرضيات بتبقى خطة الفريق اللي ورا في النتيجة. اللي دقة عرضيته أعلى بيكسب 43.8%، يعني <b>الدقة أهم من الكمية</b>. متوسط الفريق في السامبل 17.3 عرضية، منها 4.3 وصلت.</div>`+
  `<div class="mut" style="font-size:11px">الأرقام دي حسابي على 617 ماتش من 5 دوريات، وعدد العرضيات من إحصائيات ESPN الرسمية. مش حكم على فريق، والفروق بين 30% و44% في سامبل زي ده جزء منها صدفة.</div>`);
};

// v175: who converts their chances (goals per shot on target) across the 617-match sample
window.mkConv=function(card,hn,an,stH,stA,gh,ga){
 const g=(a,k)=>{const x=(a||[]).find(y=>y.name===k);const n=parseFloat(String(x&&x.displayValue));return isNaN(n)?null:n};
 const C=window.CONV||{};
 const rows=Object.keys(C).map(k=>({k:k,p:Math.round(C[k][1]/C[k][2]*1000)/10,n:C[k][0],g:C[k][1],s:C[k][2]})).filter(o=>o.n>=10).sort((a,b)=>b.p-a.p);
 if(rows.length<10)return;
 const top=rows.slice(0,5), bot=rows.slice(-5).reverse();
 const one=n=>{const o=rows.find(r=>r.k===n);return o?`<div><b>${n}</b>: ${o.g} هدف من ${o.s} تسديدة على المرمى في ${o.n} ماتش، يعني <b dir="ltr">${o.p.toFixed(1)}%</b>.</div>`:''};
 const sH=g(stH,'shotsOnTarget'),sA=g(stA,'shotsOnTarget');
 const tbl=(list,cls)=>`<table><tr><th>الفريق</th><th>هدف/تسديدة على المرمى</th><th>ماتشات</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td><b dir="ltr">${o.p.toFixed(1)}%</b></td><td dir="ltr">${o.n}</td></tr>`).join('')+'</table>';
 card('🎯 مين بيحوّل فرصه؟ هدف لكل تسديدة على المرمى',
  `<div style="font-size:14px;line-height:1.95">في السامبل، كل <b>31.8%</b> من التسديدات اللي على المرمى بتتحول لهدف (1878 هدف من 5901 تسديدة على المرمى في 617 ماتش).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <bdi>${hn}</bdi> جاب <b dir="ltr">${gh}</b> من <b dir="ltr">${sH==null?'—':sH}</b> على المرمى، و<bdi>${an}</bdi> جاب <b dir="ltr">${ga}</b> من <b dir="ltr">${sA==null?'—':sA}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:4px">${one(hn)}${one(an)}</div>`+
  `<div style="font-size:13px;margin-top:10px">أعلى 5 في السامبل:</div>`+tbl(top)+
  `<div style="font-size:13px;margin-top:10px">أقل 5:</div>`+tbl(bot)+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل فريق لعب من 11 لـ16 ماتش في السامبل، والفرق بين 50% و20% في عدد ماتشات زي ده فيه حظ كبير، فخد الأرقام كإشارة مش كحكم. التسديدات على المرمى من إحصائيات ESPN الرسمية.</div>`);
};

// v176: defensive profile - shots on target allowed per match across the 617-match sample
window.mkDefR=function(card,hn,an,stH,stA,gh,ga){
 const g=(a,k)=>{const x=(a||[]).find(y=>y.name===k);const n=parseFloat(String(x&&x.displayValue));return isNaN(n)?null:n};
 const D=window.DEFR||{};
 const rows=Object.keys(D).map(k=>({k:k,n:D[k][0],spm:D[k][1]/D[k][0],gpm:D[k][2]/D[k][0]})).filter(o=>o.n>=10);
 if(rows.length<10)return;
 rows.sort((a,b)=>a.spm-b.spm);
 const best=rows.slice(0,5), worst=rows.slice(-5).reverse();
 const mine=n=>{const o=rows.find(r=>r.k===n);return o?`<div><b>${n}</b>: في السامبل ${o.spm.toFixed(1)} تسديدة على مرماه في الماتش و${o.gpm.toFixed(2)} هدف دخلوا عليه (${o.n} ماتش).</div>`:''};
 const sH=g(stH,'shotsOnTarget'),sA=g(stA,'shotsOnTarget');
 const tbl=list=>`<table><tr><th>الفريق</th><th>تسديدات</th><th>أهداف</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k} <span class="mut" style="font-size:11px">(${o.n})</span></td><td><b dir="ltr">${o.spm.toFixed(1)}</b></td><td dir="ltr">${o.gpm.toFixed(2)}</td></tr>`).join('')+'</table>';
 card('🧱 مين أصعب فريق تتسدد عليه؟ 617 ماتش',
  `<div style="font-size:14px;line-height:1.95">متوسط الفريق في السامبل بيستقبل <b>4.8</b> تسديدة على مرماه في الماتش، و<b>1.52</b> هدف.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <bdi>${hn}</bdi> استقبل <b dir="ltr">${sA==null?'—':sA}</b> تسديدة على مرماه و<b dir="ltr">${ga}</b> هدف، و<bdi>${an}</bdi> استقبل <b dir="ltr">${sH==null?'—':sH}</b> و<b dir="ltr">${gh}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:4px">${mine(hn)}${mine(an)}</div>`+
  `<div style="font-size:13px;margin-top:10px">أصعب 5: أقل تسديدات على مرماه في الماتش</div>`+tbl(best)+
  `<div style="font-size:13px;margin-top:10px">أسهل 5: أكتر تسديدات على مرماه في الماتش</div>`+tbl(worst)+
  `<div class="mut" style="font-size:11px;line-height:1.7">الرقم اللي بين قوسين جانب كل فريق هو عدد ماتشاته في السامبل (من 11 لـ16)، والترتيب ده بيتغير مع الوقت، فخده كإشارة على الشكل الدفاعي مش حكم نهائي. التسديدات والأهداف من إحصائيات ESPN الرسمية.</div>`);
};

// v177: penalties in this match and in the 617-match sample
window.mkPen=function(card,hn,an,s,gh,ga){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ev=((s&&s.keyEvents)||[]).filter(e=>e&&!/shootout/i.test(JSON.stringify(e.shootout||''))&&/Penalty/i.test(((e.type||{}).text)||''));
 const rows=ev.map(e=>{
  const t=((e.type||{}).text)||'';
  const who=(((e.participants||[])[0]||{}).athlete||{}).displayName||'';
  const team=(e.team&&e.team.displayName)||'';
  const res=/Scored/i.test(t)?'جول':(/Saved/i.test(t)?'اتصدت':'بره المرمى');
  return {m:pm(e.clock&&e.clock.displayValue),who:who,team:team,res:res,ok:/Scored/i.test(t)};
 });
 const T='🅿️ الركلات: كام ركلة وكم بتتحول؟';
 const list=rows.length?rows.map(o=>`<div class="ev" style="font-size:13.5px">د <b dir="ltr">${o.m}</b> — <bdi>${o.who||o.team}</bdi> <span class="mut">(${o.team})</span> — <b style="color:${o.ok?'#35d07f':'#ff5d6c'}">${o.res}</b></div>`).join('')
  :'<div style="font-size:13.5px">الماتش ده مفيش فيه ركلة جزاء.</div>';
 card(T,
  `<div style="font-size:14px;line-height:1.95">في السامبل: <b>177</b> ركلة جزاء في 617 ماتش، <b>76.8%</b> منها بقت جول.</div>`+
  `<div style="font-size:13px;margin-top:8px">في الماتش ده:</div>`+list+
  `<table style="margin-top:8px"><tr><th>البند</th><th>الرقم</th></tr>`+
   `<tr><td>ركلات في السامبل</td><td dir="ltr">177</td></tr>`+
   `<tr><td>دخلت جول</td><td dir="ltr">136 · 76.8%</td></tr>`+
   `<tr><td>اتصدت من الحارس</td><td dir="ltr">31 · 17.5%</td></tr>`+
   `<tr><td>بره المرمى</td><td dir="ltr">10 · 5.6%</td></tr>`+
   `<tr><td>ماتشات فيها ركلة</td><td dir="ltr">143 / 617 · 23.2%</td></tr>`+
   `<tr><td>اللي خد أول ركلة كسب</td><td dir="ltr">81 / 143 · 56.6%</td></tr>`+
  `</table>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الركلات من الأحداث الرسمية في ESPN (جول/اتصدت/بره)، والسامبل 617 ماتش من 5 دوريات. معدل الركلات في الماتش 0.29، يعني الركلة مش حاجة بتحصل كل ماتش.</div>`);
};

// v178: the two teams side by side on the 617-match sample
window.mkVersus=function(card,hn,an){
 const C=window.CONV||{}, D=window.DEFR||{};
 const row=n=>{
  const c=C[n], d=D[n];
  const nn=(c&&c[0])||(d&&d[0])||0;
  const g=c?c[1]/c[0]:null, sot=c?c[2]/c[0]:null;
  const sota=d?d[1]/d[0]:null, ga=d?d[2]/d[0]:null;
  const conv=(c&&c[2])?c[1]/c[2]*100:null;
  return {n:nn,g:g,sot:sot,sota:sota,ga:ga,conv:conv};
 };
 const A=row(hn), B=row(an);
 if(!A.n&&!B.n)return;
 const f=(v,d)=>v==null?'—':v.toFixed(d);
 const win=(a,b,lower)=>a==null||b==null?'':(a===b?'':((lower?(a<b):(a>b))?'left':'right'));
 const mark=(side)=>(side==='left'||side==='right')?' style="background:#0f2a1d"':'';
 const tr=(label,va,vb,side)=>`<tr${side?mark(side):''}><td>${label}</td><td><b dir="ltr">${va}</b></td><td><b dir="ltr">${vb}</b></td></tr>`;
 card('🆚 الفريقين في السامبل: مين أحسن في الأرقام؟',
  `<table><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
   tr('ماتشات في السامبل',A.n,B.n,'')+
   tr('أهداف/ماتش',f(A.g,2),f(B.g,2),win(A.g,B.g,false))+
   tr('أهداف دخلت عليه/ماتش',f(A.ga,2),f(B.ga,2),win(A.ga,B.ga,true))+
   tr('تسديدات على المرمى/ماتش',f(A.sot,1),f(B.sot,1),win(A.sot,B.sot,false))+
   tr('تسديدات عليه/ماتش',f(A.sota,1),f(B.sota,1),win(A.sota,B.sota,true))+
   tr('تحويل الفرص %',f(A.conv,1),f(B.conv,1),win(A.conv,B.conv,false))+
  `</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">${(()=>{
    const out=[];
    if(A.g!=null&&B.g!=null&&A.g!==B.g) out.push(`الأكتر تسجيلاً: <b>${A.g>B.g?hn:an}</b>`);
    if(A.ga!=null&&B.ga!=null&&A.ga!==B.ga) out.push(`الأقوى دفاعاً: <b>${A.ga<B.ga?hn:an}</b>`);
    if(A.conv!=null&&B.conv!=null&&A.conv!==B.conv) out.push(`الأكفأ في التحويل: <b>${A.conv>B.conv?hn:an}</b>`);
    return out.join(' • ')||'الفريقين قريبين من بعض في كل البنود';
   })()}</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الصف الأخضر هو الأفضل في البند. الأرقام من ماتشات السامبل (617 ماتش، 5 دوريات) لكل فريق، وكل فريق لعب من 11 لـ16 ماتش بس، فالفروق الصغيرة مش حكم.</div>`);
};

// v179: each team's last three sample matches
window.mkForm=function(card,hn,an){
 const F=window.FORM||{};
 const one=n=>{
  const arr=F[n];
  if(!arr||!arr.length)return '';
  const rows=arr.map(x=>{
   const p=x.split('|'); const sc=p[2].split('-'); const gf=+sc[0], ga=+sc[1];
   const r=gf>ga?'W':(gf===ga?'D':'L');
   const lab=r==='W'?'كسب':(r==='D'?'تعادل':'خسر');
   const col=r==='W'?'#35d07f':(r==='D'?'#8fa0c4':'#ff5d6c');
   return `<div class="ev" style="font-size:13.5px">${p[0].replace('-','/')} — <bdi>${p[1]}</bdi> <span class="mut">(${p[3]==='H'?'على أرضه':'بره'})</span> — <b dir="ltr">${p[2]}</b> <b style="color:${col}">${lab}</b></div>`;
  }).join('');
  const w=arr.filter(x=>{const sc=x.split('|')[2].split('-');return +sc[0]>+sc[1]}).length;
  const d=arr.filter(x=>{const sc=x.split('|')[2].split('-');return +sc[0]===+sc[1]}).length;
  const l=3-w-d;
  return `<div style="font-size:13px;margin-top:8px"><b>${n}</b> <span class="mut">— آخر 3: <bdi>كسب ${w}</bdi> · <bdi>تعادل ${d}</bdi> · <bdi>خسارة ${l}</bdi></span></div>`+rows;
 };
 const a=one(hn), b=one(an);
 if(!a&&!b)return;
 card('📈 شكل الفريقين: آخر 3 ماتشات في السامبل',
  a+b+
  `<div class="mut" style="font-size:11px;line-height:1.7">آخر 3 ماتشات لكل فريق في السامبل (617 ماتش من 5 دوريات، لحد 10 ديسمبر). ممكن الماتش اللي بتقراه يكون واحد منهم لو داخل السامبل، والنتايج رسمية من ESPN.</div>`);
};

// v180: when each team scores - first half vs second half, from the 617-match sample
window.mkHalf=function(card,hn,an,s){
 const H=window.HALF||{};
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const mine=n=>{const a=ke.filter(e=>((e.team||{}).displayName)===n);const h1=a.filter(e=>pm(e.clock&&e.clock.displayValue)<=45).length;return {h1:h1,h2:a.length-h1,n:a.length}};
 const A=H[hn],B=H[an];
 const rows=Object.keys(H).map(k=>({k:k,a:H[k][0],b:H[k][1],n:H[k][0]+H[k][1],p:H[k][0]/(H[k][0]+H[k][1])*100})).filter(o=>o.n>=10);
 if(!rows.length)return;
 rows.sort((x,y)=>y.p-x.p);
 const top=rows.slice(0,4), bot=rows.slice(-4).reverse();
 const line=(n)=>{
  const a=H[n]; if(!a)return '';
  const p=Math.round(a[0]/(a[0]+a[1])*1000)/10;
  const m=mine(n);
  return `<div style="font-size:13px;line-height:1.95"><b>${n}</b>: في السامبل ${a[0]} في الشوط الأول و${a[1]} في التاني (<b dir="ltr">${p}%</b> في الأول). في الماتش ده ${m.h1} و${m.h2}.</div>`;
 };
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>نسبة الشوط الأول</th><th>العدد</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td><b dir="ltr">${o.p.toFixed(1)}%</b></td><td dir="ltr">${o.n}</td></tr>`).join('')+'</table>';
 card('⏱️ أهداف كل فريق: الشوط الأول ولا التاني؟',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b>40.8%</b> من الأهداف (767 من 1878) جت في الشوط الأول، يعني التاني فيه أهداف أكتر.</div>`+
  `<div style="margin-top:6px">${line(hn)}${line(an)}</div>`+
  tbl(top,'أكتر فرق بتسجل في الشوط الأول:')+
  tbl(bot,'أقل فرق بتسجل في الشوط الأول (يعني بتسجل في التاني):')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من أهداف السامبل الرسمية (617 ماتش، 5 دوريات)، والفرق اللي سجل أقل من 10 أهداف مش داخلة. كل فريق لعب من 11 لـ16 ماتش، فالترتيب ده بيتقلب بسهولة.</div>`);
};

// v181: substitution timing - the team that changes first usually loses
window.mkSub=function(card,hn,an,s,gh,ga){
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ev=((s&&s.keyEvents)||[]).filter(e=>e&&(((e.type||{}).text)==='Substitution'));
 if(!ev.length)return;
 const per={};
 ev.forEach(e=>{const t=((e.team||{}).displayName)||'';const m=pm(e.clock&&e.clock.displayValue);
  const o=per[t]=per[t]||{n:0,first:null,list:[]};
  const who=(((e.participants||[])[1]||{}).athlete||{}).displayName||((((e.participants||[])[0]||{}).athlete)||{}).displayName||'';
  o.n++; o.list.push({m:m,who:who});
  if(o.first==null||m<o.first)o.first=m;});
 const A=per[hn],B=per[an];
 const f=x=>x==null?'—':String(x);
 const row=(lab,a,b)=>`<tr><td>${lab}</td><td><b dir="ltr">${f(a)}</b></td><td><b dir="ltr">${f(b)}</b></td></tr>`;
 const early=(A&&B&&A.first!=null&&B.first!=null)?(A.first<B.first?hn:(B.first<A.first?an:'')):'';
 const earlyRes=!early?'':(gh>ga?(early===hn?'كسب':'خسر'):(gh===ga?'اتعادل':(early===an?'كسب':'خسر')));
 card('🔁 التبديلات: مين بدّل بدري وطلعت إيه؟',
  `<table><tr><th>البند</th><th>${hn}</th><th>${an}</th></tr>`+
   row('عدد التبديلات',A?A.n:null,B?B.n:null)+
   row('أول تبديل (دقيقة)',A?A.first:null,B?B.first:null)+
  `</table>`+
  (early?`<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي بدّل الأول: <b>${early}</b> في الدقيقة <b dir="ltr">${early===hn?A.first:B.first}</b>، و${earlyRes} في الآخر (<b dir="ltr">${gh}-${ga}</b>).</div>`:'')+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل (569 ماتش الفريقين فيهم بدّلوا): الفريق اللي بدّل الأول <b>كسب 29.5%</b> بس، و<b>خسر 47.1%</b>. مش لأن التبديل بيخسّر، لكن لأن الفريق اللي ورا في النتيجة هو اللي بيسرّع ويبدّل.</div>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:6px">متوسط أول تبديل في السامبل الدقيقة <b dir="ltr">48.8</b>، ومتوسط التبديلات 9.3 في الماتش (5767 تبديل في 617 ماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">التبديلات من أحداث ESPN الرسمية. النسب ارتباط مش سببية، والترتيب ده مش نصيحة تدريب.</div>`);
};

// v182: who throws away a half-time lead
window.mkLead=function(card,hn,an,s,gh,ga){
 const L=window.LEAD||{};
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ke=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout);
 const ht={};ht[hn]=0;ht[an]=0;
 ke.forEach(e=>{const t=((e.team||{}).displayName)||'';if(t!==hn&&t!==an)return;if(pm(e.clock&&e.clock.displayValue)<=45)ht[t]++});
 const rows=Object.keys(L).map(k=>({k:k,n:L[k][0],w:L[k][1],d:L[k][2]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.bl=o.n-o.w;o.p=o.bl/o.n*100});
 rows.sort((a,b)=>b.p-a.p||b.bl-a.bl);
 const worst=rows.slice(0,4), best=rows.slice(-4).reverse();
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>تقدم في النص</th><th>ضيّعه</th><th>%</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.n}</td><td dir="ltr">${o.bl}</td><td><b dir="ltr">${o.p.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const d=ht[hn]-ht[an];
 const lead=d>0?hn:(d<0?an:'');
 const leadRes=!lead?'':(gh>ga?(lead===hn?'كسب':'خسر'):(gh===ga?'اتعادل':(lead===an?'كسب':'خسر')));
 card('🧨 مين بيضيّع تقدمه؟ التقدم في نص الماتش',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b>366</b> ماتش كان فيه فريق متقدم في نص الماتش، و<b>97</b> منهم (<b>26.5%</b>) ضيّعوا التقدم ومكسبوش.</div>`+
  (lead?`<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده <b>${lead}</b> كان متقدم في النص (<b dir="ltr">${ht[hn]}-${ht[an]}</b>) و${leadRes} في الآخر (<b dir="ltr">${gh}-${ga}</b>).</div>`
      :`<div style="font-size:13px;line-height:1.95;margin-top:6px">نص الماتش ده كان <b dir="ltr">${ht[hn]}-${ht[an]}</b>، يعني مفيش فريق كان متقدم.</div>`)+
  tbl(worst,'أكتر فرق ضيّعت تقدمها في النص:')+
  tbl(best,'أكتر فرق حافظت على تقدمها:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الترتيب للفرق اللي كانت متقدمة في النص 5 مرات على الأقل، وده 5 لـ10 ماتشات لكل فريق، فالفروق هنا إشارة مش حكم. النتيجة في النص من دقايق الأهداف الرسمية، والنتايج النهائية رسمية.</div>`);
};

window.mkBack=function(card,hn,an,s,gh,ga){
 const B=window.BACK||{};
 const pm=dv=>{const q=String(dv||'0').match(/(\d+)'?(?:\+(\d+))?/);return q?(+q[1]+(+(q[2]||0))):0};
 const ev=((s&&s.keyEvents)||[]).filter(e=>e&&e.scoringPlay&&!e.shootout).map(e=>{
  const t=e.team||{};return {m:pm(e.clock&&e.clock.displayValue),n:String(t.displayName||'')};
 }).sort((a,b)=>a.m-b.m);
 const firstTeam=ev.length?ev[0].n:'';
 const conc=firstTeam===hn?an:(firstTeam===an?hn:'');
 const rows=Object.keys(B).map(k=>({k:k,n:B[k][0],w:B[k][1],d:B[k][2]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.bk=o.w+o.d;o.p=o.bk/o.n*100});
 rows.sort((a,b)=>b.p-a.p||b.n-a.n);
 const best=rows.slice(0,4), worst=rows.slice(-4).reverse();
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>خد الأول</th><th>رجع</th><th>%</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.n}</td><td dir="ltr">${o.bk}</td><td><b dir="ltr">${o.p.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 let mline='';
 if(!ev.length){
  mline=`<div style="font-size:13px;line-height:1.95;margin-top:6px">الماتش ده خلص سلبية، يعني محدش خد هدف في وشه أصلاً.</div>`;
 }else{
  const res=conc?(conc===hn?(gh>ga?'كسب':(gh===ga?'اتعادل':'خسر')):(ga>gh?'كسب':(gh===ga?'اتعادل':'خسر'))):'';
  mline=`<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده أول هدف جابه <b>${firstTeam}</b>، يعني <b>${conc}</b> خد الهدف في وشه والماتش خلص <b dir="ltr">${gh}-${ga}</b>: <b>${res}</b>.</div>`;
 }
 card('🩹 اللي بياخد الهدف الأول في وشه، بيرجع؟',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b>578</b> ماتش فيه أهداف، الفريق اللي خد الهدف الأول في وشه ما خسرش في <b>181</b> منهم (<b>31.3%</b>): كسب <b>75</b> (<b>13.0%</b>) وتعادل <b>106</b> (<b>18.3%</b>). يعني الرجوع مش أسطورة، بس هو الحالة الأقل.</div>`+
  mline+
  tbl(best,'أكتر فرق بترجع بعد ما تخد الهدف الأول:')+
  tbl(worst,'أقل فرق بترجع بعد ما تخد الهدف الأول:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الترتيب للفرق اللي خدت الهدف الأول في وشها 5 مرات على الأقل (74 فريق). 5 لـ10 ماتشات لكل فريق، فالفروق هنا إشارة مش حكم. ترتيب الأهداف من دقايق الأهداف الرسمية، والنتايج النهائية رسمية.</div>`);
};

window.mkPoss=function(card,hn,an,s,gh,ga){
 const P=window.POSS||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const poss=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='possessionPct');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const ph=poss(hn),pa=poss(an);
 const rows=Object.keys(P).map(k=>({k:k,n:P[k][0],p:P[k][1],w:P[k][2],d:P[k][3],l:P[k][4]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const top=rows.slice().sort((a,b)=>b.p-a.p).slice(0,4);
 const dull=rows.filter(o=>o.p>=53&&o.wr<34).sort((a,b)=>a.wr-b.wr).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>استحواذ</th><th>فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.n}</td><td dir="ltr">${o.p.toFixed(1)}%</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ph===null||pa===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده الاستحواذ <b dir="ltr">${ph}%</b> لـ <b>${hn}</b> و<b dir="ltr">${pa}%</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🔄 الاستحواذ لوحده مش بيكسب',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: الفريق اللي مسك الكورة أكتر من <b>60%</b> كسب <b>45.6%</b> من اللي لعبهم (261 حالة). اللي بين 45% و55% كسب <b>38.2%</b>، واللي تحت 45% كسب <b>35.0%</b>. يعني الاستحواذ بيفرق لما يبقى ساحق، وإنما بين 45 و55 فمفيش فرق حقيقي.</div>`+
  mline+
  tbl(top,'أكتر فرق بتمسك الكورة:')+
  (dull.length?tbl(dull,'بيمسكوا الكورة ومش بيكسبوا:'):'')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الاستحواذ رقم ESPN الرسمي لكل ماتش. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkCards=function(card,hn,an,s,gh,ga){
 const K=window.CARDS||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const get=(n,key)=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name===key);if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const yh=get(hn,'yellowCards'),ya=get(an,'yellowCards'),rh=get(hn,'redCards'),ra=get(an,'redCards');
 const rows=Object.keys(K).map(k=>({k:k,n:K[k][0],y:K[k][1],r:K[k][2],w:K[k][3],f:K[k][4]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.y-a.y).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.y-b.y).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>أصفر/ماتش</th><th>فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.n}</td><td dir="ltr">${o.y.toFixed(2)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const yw=n=>n===0?'مفيش كروت':(n===1?'كارت أصفر واحد':(n===2?'كارتين صفرا':(n<=10?n+' كروت صفرا':n+' كارت أصفر')));
 const mline=(yh===null||ya===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده: <b>${hn}</b> خد <bdi>${yw(yh)}</bdi>${rh?` و<b dir="ltr">${rh}</b> أحمر`:''}، و<b>${an}</b> خد <bdi>${yw(ya)}</bdi>${ra?` و<b dir="ltr">${ra}</b> أحمر`:''}. النتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🟨 الكروت: مين بياخد أكتر وبياخد إيه',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>1.87</b> كارت أصفر لكل فريق في الماتش، و<b>11.7</b> فاول لكل فريق. الفريق اللي خد كروت أكتر من خصمه كسب <b>32.4%</b> بس من 469 ماتش. ده ارتباط مش سببية: اللي بيجري ورا النتيجة بيعمل فاول أكتر، مش العكس.</div>`+
  mline+
  tbl(most,'أكتر فرق بتاخد كروت:')+
  tbl(least,'أقل فرق بتاخد كروت:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت والفاولات من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkPass=function(card,hn,an,s,gh,ga){
 const P=window.PASSP||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const pp=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const S=(t.statistics||[]).filter(Boolean);
  const g=k=>{const z=S.find(y=>y.name===k);return z?parseFloat(String(z.displayValue||'').replace('%','')):null};
  const a=g('accuratePasses'),tt=g('totalPasses');
  if(a===null||!tt)return null;
  return Math.round(a/tt*1000)/10;};
 const ph=pp(hn),pa=pp(an);
 const rows=Object.keys(P).map(k=>({k:k,n:P[k][0],p:P[k][1],w:P[k][2],d:P[k][3],l:P[k][4]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const best=rows.slice().sort((a,b)=>b.p-a.p).slice(0,4);
 const worst=rows.slice().sort((a,b)=>a.p-b.p).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>دقة التمرير</th><th>فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td>${o.k}</td><td dir="ltr">${o.n}</td><td dir="ltr">${o.p.toFixed(1)}%</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ph===null||pa===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده دقة التمرير <b dir="ltr">${ph}%</b> لـ <b>${hn}</b> و<b dir="ltr">${pa}%</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🎯 التمرير النضيف مش ضمان',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: الفريق اللي مرر أدق من خصمه كسب <b>42.6%</b> بس (263 من 617). يعني دقة التمرير لوحدها مش بتكسب، لأن الفريق اللي متأخر بيمرر أقل دقة وهو بيحاول يجيب النتيجة.</div>`+
  mline+
  tbl(best,'أدق فرق في التمرير:')+
  tbl(worst,'أقل فرق دقة في التمرير:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الدقة رقم ESPN الرسمي لكل ماتش (نسبة التمريرات الناجحة من الإجمالي). الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkSaves=function(card,hn,an,s,gh,ga){
 const V=window.SAVES||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const sv=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='saves');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const sh=sv(hn),sa=sv(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],sv:V[k][1],ga:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.sv-a.sv).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.sv-b.sv).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تصديات/ماتش</th><th style="white-space:nowrap">أهداف عليه</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.sv.toFixed(2)}</td><td dir="ltr">${o.ga.toFixed(2)}</td></tr>`).join('')+'</table>';
 const mline=(sh===null||sa===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده التصديات: <b dir="ltr">${sh}</b> لـ <b>${hn}</b> و<b dir="ltr">${sa}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🧤 الحارس اللي بيتصدى كتير بيبقى خسران',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>3.24</b> تصدي لكل فريق في الماتش. الفريق اللي حارسه اتصدى أكتر من حارس الخصم كسب <b>33.2%</b> بس من 549 ماتش. التصدي الكتير مش مهارة حارس بس، هو كمان دليل إن الفريق بيتسدد عليه كتير.</div>`+
  mline+
  tbl(most,'أكتر فرق بتتصدى:')+
  tbl(least,'أقل فرق بتتصدى:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">التصديات والأهداف من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkCorn=function(card,hn,an,s,gh,ga){
 const V=window.CORN||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const cn=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='wonCorners');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const ch=cn(hn),ca=cn(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],c:V[k][1],gf:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.c-a.c).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.c-b.c).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">كورنر/ماتش</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.c.toFixed(2)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ch===null||ca===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده الكورنرات: <b dir="ltr">${ch}</b> لـ <b>${hn}</b> و<b dir="ltr">${ca}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('⛳ الكورنر: مين بيجيب أكتر وبيستفيد إيه',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>4.92</b> كورنر لكل فريق في الماتش. الفريق اللي جاب كورنرات أكتر من خصمه كسب <b>39.5%</b> بس من 564 ماتش. الكورنر الكتير معناه إن الفريق بيوصل لمنطقة الجزاء، بس مش معناه إنه بيتحكم في النتيجة.</div>`+
  mline+
  tbl(most,'أكتر فرق بتجيب كورنرات:')+
  tbl(least,'أقل فرق بتجيب كورنرات:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكورنرات من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkOffT=function(card,hn,an,s,gh,ga){
 const V=window.OFFS||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const of=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='offsides');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const oh=of(hn),oa=of(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],o:V[k][1],gf:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.o-a.o).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.o-b.o).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تسلل/ماتش</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.o.toFixed(2)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(oh===null||oa===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده التسلل: <b dir="ltr">${oh}</b> لـ <b>${hn}</b> و<b dir="ltr">${oa}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🏃 التسلل: مين بيعيش في التسلل',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>1.82</b> تسلل لكل فريق في الماتش. الفريق اللي اتسلل أكتر من خصمه كسب <b>37.0%</b> بس من 484 ماتش. التسلل الكتير معناه إن الفريق بيلعب على العمق وبيكسر الخط، بس بيتقف بدري كتير.</div>`+
  mline+
  tbl(most,'أكتر فرق بتتسلل:')+
  tbl(least,'أقل فرق بتتسلل:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">التسلل من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkLong=function(card,hn,an,s,gh,ga){
 const V=window.LONGB||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const lp=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const S=(t.statistics||[]).filter(Boolean);
  const g=k=>{const z=S.find(y=>y.name===k);return z?parseFloat(String(z.displayValue||'').replace('%','')):null};
  const lb=g('totalLongBalls'),tp=g('totalPasses');
  if(lb===null||!tp)return null;
  return Math.round(lb/tp*1000)/10;};
 const lh=lp(hn),la=lp(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],p:V[k][1],w:V[k][2],d:V[k][3],l:V[k][4]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.p-a.p).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.p-b.p).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">كورة طويلة</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.p.toFixed(1)}%</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(lh===null||la===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده نسبة الكورة الطويلة من التمريرات: <b dir="ltr">${lh}%</b> لـ <b>${hn}</b> و<b dir="ltr">${la}%</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('📏 الكورة الطويلة: مين بيلعب على الطوال',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>10.7%</b> من التمريرات كورة طويلة. الفريق اللي لعب طوال أكتر من خصمه كسب <b>36.6%</b> بس من 617 ماتش. الفرق الكبيرة بتلعب قصير، واللي بيلعب طوال غالبًا بيحاول يوصل بسرعة لأنه مش قادر يبني من ورا.</div>`+
  mline+
  tbl(most,'أكتر فرق بيلعب كورة طويلة:')+
  tbl(least,'أقل فرق بيلعب كورة طويلة:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">النسب محسوبة من إحصائيات ESPN الرسمية (كورة طويلة ÷ إجمالي التمريرات) لكل ماتش. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق).</div>`);
};

window.mkClear=function(card,hn,an,s,gh,ga){
 const V=window.CLEAR||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const cl=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='totalClearance');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const ch=cl(hn),ca=cl(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],c:V[k][1],ga:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.c-a.c).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.c-b.c).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تشتيت/ماتش</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.c.toFixed(1)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ch===null||ca===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده التشتيت: <b dir="ltr">${ch}</b> لـ <b>${hn}</b> و<b dir="ltr">${ca}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🧹 التشتيت: مين بينضف الكورة',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>24.6</b> تشتيت لكل فريق في الماتش. الفريق اللي شتت أكتر من خصمه كسب <b>44.3%</b> من 591 ماتش، يعني مفيش فرق كبير. اللي بيشتت كتير غالبًا فريق بيتدافع، وده اللي بيبان في الجدول: الفرق اللي فوق بتشتت 30+ في الماتش وبتكسب قليل.</div>`+
  mline+
  tbl(most,'أكتر فرق بتشتت:')+
  tbl(least,'أقل فرق بتشتت:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">التشتيت من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkInter=function(card,hn,an,s,gh,ga){
 const V=window.INTER||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const iv=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='interceptions');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const ih=iv(hn),ia=iv(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],i:V[k][1],gf:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.i-a.i).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.i-b.i).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">اعتراض/ماتش</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.i.toFixed(1)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ih===null||ia===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده الاعتراضات: <b dir="ltr">${ih}</b> لـ <b>${hn}</b> و<b dir="ltr">${ia}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🛡️ الاعتراضات: مين بيقطع الكورة',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>9.46</b> اعتراض لكل فريق في الماتش. الفريق اللي قطع أكتر من خصمه كسب <b>40.9%</b> من 562 ماتش. الاعتراض الكتير بيلعب لصالح الفريق اللي بيتدافع، لكن اللي بيقطع أكتر بيكسب أقل من نص ماتشاته.</div>`+
  mline+
  tbl(most,'أكتر فرق بتعترض:')+
  tbl(least,'أقل فرق بتعترض:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الاعتراضات من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkTack=function(card,hn,an,s,gh,ga){
 const V=window.TACK||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const tk=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const S=(t.statistics||[]).filter(Boolean);
  const g=k=>{const z=S.find(y=>y.name===k);return z?parseFloat(String(z.displayValue||'').replace('%','')):null};
  const tt=g('totalTackles'),et=g('effectiveTackles');
  if(!tt||et===null)return null;
  return {tt:tt,succ:Math.round(et/tt*1000)/10};};
 const H=tk(hn),A=tk(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],tk:V[k][1],succ:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const best=rows.slice().sort((a,b)=>b.succ-a.succ).slice(0,4);
 const worst=rows.slice().sort((a,b)=>a.succ-b.succ).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">نجاح التدخل</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.succ.toFixed(1)}%</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(!H||!A)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده: <b>${hn}</b> ${H.tt} تدخل بنجاح <b dir="ltr">${H.succ}%</b>، و<b>${an}</b> ${A.tt} تدخل بنجاح <b dir="ltr">${A.succ}%</b>. النتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('⚔️ التدخلات: مين بيكسب الكورة في الأرض',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>16.6</b> تدخل لكل فريق في الماتش، و<b>60.7%</b> منهم ناجح. الفريق اللي نسبة نجاحه في التدخلات أعلى من خصمه كسب <b>39.5%</b> من 607 ماتش. اللي بيتدخل أحسن غالبًا فريق بيدافع كتير، فمش غريب إن نصيبه من الفوز أقل.</div>`+
  mline+
  tbl(best,'أعلى نسبة نجاح في التدخلات:')+
  tbl(worst,'أقل نسبة نجاح في التدخلات:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">التدخلات من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkCrossT=function(card,hn,an,s,gh,ga){
 const V=window.CROSS||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const cr=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='totalCrosses');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const ch=cr(hn),ca=cr(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],c:V[k][1],gf:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.c-a.c).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.c-b.c).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">عرضية/ماتش</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.c.toFixed(1)}</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 const mline=(ch===null||ca===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده العرضيات: <b dir="ltr">${ch}</b> لـ <b>${hn}</b> و<b dir="ltr">${ca}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🎯 العرضيات: مين بيعتمد عليها',
  `<div style="font-size:14px;line-height:1.95">في 613 ماتش: <b>17.3</b> عرضية لكل فريق في الماتش، و<b>24.6%</b> بس منهم بتوصل لزميل. الفريق اللي عرض أكتر من خصمه كسب <b>30.6%</b> بس من 594 ماتش. العرضية أسهل طريقة توصل بيها الكورة للمنطقة، وأصعب طريقة تعمل بيها فرصة حقيقية.</div>`+
  mline+
  tbl(most,'أكتر فرق بتعرض:')+
  tbl(least,'أقل فرق بتعرض:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">العرضيات من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};

window.mkSaveP=function(card,hn,an,s,gh,ga){
 const V=window.SAVEP||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const sv=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='saves');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const sh=sv(hn),sa=sv(an);
 const gah=gh,gaa=ga;
 const pct=(sv2,conceded)=>(sv2+conceded)>0?Math.round(sv2/(sv2+conceded)*1000)/10:null;
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],p:V[k][1],w:V[k][4],d:V[k][5],l:V[k][6]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const best=rows.slice().sort((a,b)=>b.p-a.p).slice(0,4);
 const worst=rows.slice().sort((a,b)=>a.p-b.p).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">نسبة التصدي</th><th style="white-space:nowrap">فوز</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.p.toFixed(1)}%</td><td><b dir="ltr">${o.wr.toFixed(0)}%</b></td></tr>`).join('')+'</table>';
 let mline='';
 if(sh!==null&&sa!==null){
  const ph=pct(sh,gaa),pa=pct(sa,gah);
  mline=`<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده: <b>${hn}</b> صد <b dir="ltr">${sh}</b> ودخل عليه <b dir="ltr">${gaa}</b> (نسبة <b dir="ltr">${ph}%</b>)، و<b>${an}</b> صد <b dir="ltr">${sa}</b> ودخل عليه <b dir="ltr">${gah}</b> (نسبة <b dir="ltr">${pa}%</b>).</div>`;
 }
 card('🧤 نسبة التصدي: مين حارسه بيوقف أكتر',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: نسبة التصدي في السامبل <b>68.0%</b>، يعني من كل 3 كور على المرمى حارس بيوقف 2 وواحدة بتدخل. أحسن الفرق: لوريان <b>84.2%</b> وهال سيتي <b>81.3%</b>، وأقلهم إلفرسبيرج <b>52.7%</b>.</div>`+
  mline+
  tbl(best,'أعلى نسبة تصدي:')+
  tbl(worst,'أقل نسبة تصدي:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">نسبة التصدي هنا = التصديات ÷ (التصديات + الأهداف اللي دخلت)، لأن ESPN مش بينشر عدد التسديدات على المرمى في كل ماتش. يعني الرقم ده مؤشر تقريبي، مش نسبة تصدي رسمية (مش بيحسب الكور اللي خبطت في العارضة). الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق).</div>`);
};

window.mkBlockT=function(card,hn,an,s,gh,ga){
 const V=window.BLOCK||{};
 const bs=(s&&s.boxscore&&s.boxscore.teams)||[];
 const bk=n=>{const t=bs.find(x=>((x.team||{}).displayName||'')===n);if(!t)return null;
  const st=(t.statistics||[]).find(z=>z&&z.name==='blockedShots');if(!st)return null;
  const v=parseFloat(String(st.displayValue||'').replace('%',''));return isNaN(v)?null:v;};
 const bh=bk(hn),ba=bk(an);
 const rows=Object.keys(V).map(k=>({k:k,n:V[k][0],b:V[k][1],ga:V[k][2],w:V[k][3],d:V[k][4],l:V[k][5]})).filter(o=>o.n>=5);
 if(!rows.length)return;
 rows.forEach(o=>{o.wr=o.w/o.n*100});
 const most=rows.slice().sort((a,b)=>b.b-a.b).slice(0,4);
 const least=rows.slice().sort((a,b)=>a.b-b.b).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">محجوب/ماتش</th><th style="white-space:nowrap">هدفه عليه</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.b.toFixed(2)}</td><td dir="ltr">${o.ga.toFixed(2)}</td></tr>`).join('')+'</table>';
 const mline=(bh===null||ba===null)?'':
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في الماتش ده التسديد المحجوب: <b dir="ltr">${bh}</b> لـ <b>${hn}</b> و<b dir="ltr">${ba}</b> لـ <b>${an}</b>، والنتيجة <b dir="ltr">${gh}-${ga}</b>.</div>`;
 card('🧱 التسديد المحجوب: مين بيدافع بجسمه',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>3.74</b> تسديدة محجوبة لكل فريق في الماتش. الرقم مش بيفرق في النتيجة لوحده، بس بيقول حاجة مهمة: بايرن بيحجب <b>6.67</b> في الماتش وبياخد <b>0.83</b> هدف بس، ومان يونايتد بيحجب <b>6.07</b> وبياخد <b>2.14</b>. نفس عدد الأجسام، فرق كبير في النتيجة.</div>`+
  mline+
  tbl(most,'أكتر فرق بتحجب تسديد:')+
  tbl(least,'أقل فرق بتحجب تسديد:')+
  `<div class="mut" style="font-size:11px;line-height:1.7">التسديد المحجوب من boxscore ESPN الرسمي. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 لـ10 ماتشات لكل فريق، فالأرقام إشارة مش حكم نهائي.</div>`);
};


window.mkStab=function(card,hn,an,s,gh,ga){
 const V=window.STAB||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],gd:a[1],sd:a[2],w:a[3],d:a[4],l:a[5],tg:a[6]};});
 if(!rows.length)return;
 const vol=rows.slice().sort((a,b)=>b.sd-a.sd).slice(0,4);
 const con=rows.slice().sort((a,b)=>a.sd-b.sd).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">انحراف</th><th style="white-space:nowrap">فارق/ماتش</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere">${o.k}</td><td dir="ltr">${o.sd.toFixed(2)}</td><td dir="ltr">${(o.gd>0?'+':'')+o.gd.toFixed(2)}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `انحرافه <b dir="ltr">${o.sd.toFixed(2)}</b> وفارقه <b dir="ltr">${(o.gd>0?'+':'')+o.gd.toFixed(2)}</b>، و<b dir="ltr">${o.tg}%</b> من ماتشاته خلصت بفارق هدف أو تعادل`;};
 const mline=(gh===null||ga===null||isNaN(gh)||isNaN(ga))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)}؛ و<b>${an}</b> ${one(an)}. النتيجة <b dir="ltr" style="white-space:nowrap">${gh}-${ga}</b>${Math.abs(gh-ga)===0?' (تعادل)':'، الفارق <b dir="ltr">'+Math.abs(gh-ga)+'</b>'}</div>`;
 card('🎢 الثبات: مين نتيجته بتتوقع ومين بيلعب يوم ويوم',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>60.8%</b> من الماتشات خلصت بفارق هدف واحد أو تعادل، ومتوسط فارق الأهداف <b>1.46</b> هدف. الانحراف المعياري للفارق في السامبل كله <b>1.94</b>، وده الرقم اللي بيفرّق بين فريق نتيجته بتتوقع وفريق بيلعب يوم ويوم.</div>`+
  mline+
  tbl(vol,'أكتر فرق بتتقلب نتيجتها:')+
  tbl(con,'أكتر فرق ثابتة:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">لايبزيج انحرافه <b dir="ltr">3.30</b> وفارقه <b dir="ltr">+1.33</b> ونتايجه <b dir="ltr">7-1-4</b> (فوز، تعادل، خسارة): متوسط محترم، بس <b dir="ltr">8%</b> بس من ماتشاته خلصت بفارق هدف واحد: أكبر فوز <b dir="ltr">6-0</b> وأكبر خسارة <b dir="ltr">0-5</b>. يعني الفريق مش متوسط، ده فريق يا بيكتسح يا بيتكتسح. فولهام عكسه: انحراف <b dir="ltr">0.66</b>، و<b dir="ltr">100%</b> من ماتشاته بفارق هدف أو تعادل (<b dir="ltr" style="white-space:nowrap">2-7-4</b>)، ما كسبش ولا خسر بفارق أكتر من هدف في 13 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الانحراف المعياري محسوب على فارق الأهداف في كل ماتش لكل فريق (5 ماتشات على الأقل، ${rows.length} فريق). فارق/ماتش = متوسط (أهداف الفريق − أهداف الخصم). كل ما الانحراف زاد، كل ما توقع نتيجة الفريق من أرقام الموسم بقى أضعف، وده اللي بيخلي الموديل يغلط في فرق زي لايبزيج. البيانات من نتائج ESPN الرسمية للسامبل (617 ماتش، 5 دوريات).</div>`);
};


window.mkSos=function(card,hn,an,s,gh,ga){
 const V=window.SOS||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],ppg:a[1],tp:a[2],tn:a[3],bp:a[4],bn:a[5],gap:a[4]-a[2]};});
 if(!rows.length)return;
 const pad=rows.slice().sort((a,b)=>b.gap-a.gap).slice(0,4);
 const big=rows.slice().sort((a,b)=>a.gap-b.gap).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">مع الكبار</th><th style="white-space:nowrap">مع الضعاف</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.tp.toFixed(2)} <span class="mut" style="font-size:11px">(${o.tn})</span></td><td dir="ltr">${o.bp.toFixed(2)} <span class="mut" style="font-size:11px">(${o.bn})</span></td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `<b dir="ltr">${o.tp.toFixed(2)}</b> مع الكبار في <b dir="ltr">${o.tn}</b> ماتشات، و<b dir="ltr">${o.bp.toFixed(2)}</b> مع الضعاف في <b dir="ltr">${o.bn}</b> ماتشات`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🥊 مين بياخد نقاطه من الضعاف ومين بيعرف ياخد من الكبار',
  `<div style="font-size:14px;line-height:1.95">جدول الدوري بيقول مين أحسن، بس مش بيقول مين بياخد نقاطه من مين. قسمت فرق كل دوري بالنص حسب ترتيبهم في الـ617 ماتش نفسها، وحسبت لكل فريق نقاطه في الماتش مع فرق النص الأعلى (الكبار) وفي الماتش مع النص التاني (الضعاف). الرقم اللي بين قوسين هو عدد الماتشات.</div>`+
  mline+
  tbl(pad,'أكتر فرق بتاخد نقاطها من الضعاف:')+
  tbl(big,'فرق بتاخد نقاط أكتر من الكبار:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">ريال سوسيداد أوضح مثال: <b dir="ltr">0.33</b> نقطة في الماتش مع الكبار في <b dir="ltr">9</b> ماتشات، و<b dir="ltr">3.00</b> مع الضعاف في <b dir="ltr">5</b> ماتشات، يعني متوسطه <b dir="ltr">1.29</b> مضلّل: نص نقاطه جاية من الفرق اللي تحته. ولومان العكس: <b dir="ltr">1.50</b> مع الكبار و<b dir="ltr">0.60</b> مع الضعاف، يعني بيضيع نقاطه في الماتشات السهلة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكبار والضعاف هنا محسوبين من ترتيب السامبل نفسه (نقاط كل فريق في الـ617 ماتش)، مش من جدول رسمي كامل الموسم، فالتقسيم تقريبي. الجدولين للفرق اللي عندها 3 ماتشات على الأقل في كل نص (${rows.length} فريق). 3 ل9 ماتشات في كل خانة، فالأرقام إشارة تستاهل المتابعة مش حكم نهائي.</div>`);
};


window.mkCS=function(card,hn,an,s,gh,ga){
 const V=window.CS||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],cs:a[1],fts:a[2],bt:a[3]};});
 if(!rows.length)return;
 const top=rows.slice().sort((a,b)=>b.cs-a.cs).slice(0,4);
 const dry=rows.slice().sort((a,b)=>b.fts-a.fts).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">شباك نظيف</th><th style="white-space:nowrap">من غير هدف</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.cs}%</td><td dir="ltr">${o.fts}%</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `شباكه نظيف في <b dir="ltr">${o.cs}%</b> من ماتشاته، وما سجلش في <b dir="ltr">${o.fts}%</b>، والفريقين سجلوا في <b dir="ltr">${o.bt}%</b>`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🧱 الشباك النظيف: مين بيقفل ومين بيقف على الصفر',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: كل فريق بيخلص <b>25.0%</b> من ماتشاته بشباك نظيف، و<b>25.0%</b> من غير ما يسجل. الرقمين متساويين بالظبط، ومحدش فيهم بيعني إن الفريق دفاعه أحسن، الفرق في إمتى بيحصل. الفريقين سجلوا في <b>56.2%</b> من الماتشات.</div>`+
  mline+
  tbl(top,'أكتر فرق بتقفل شباكها:')+
  tbl(dry,'أكتر فرق بتقف على الصفر:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">برايتون أغرب رقم: شباكه نظيف في <b dir="ltr">64%</b> من ماتشاته (9 من 14) بس ما سجلش في <b dir="ltr">36%</b>، والفريقين سجلوا في <b dir="ltr">14%</b> بس. يعني ماتشاته يا بتتقفل يا بتتقفل عليه، مش ماتشات مفتوحة. تورينو عكسه: <b dir="ltr">0%</b> شباك نظيف في 11 ماتش، والفريقين سجلوا في <b dir="ltr">82%</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">النسب محسوبة من نتايج ESPN الرسمية للـ617 ماتش (5 دوريات)، والجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 ل14 ماتش لكل فريق، فالنسبة بتتحرك بسرعة، خصوصاً في الفرق اللي عندها 5 ماتشات.</div>`);
};


window.mkTime=function(card,hn,an,s,gh,ga){
 const V=window.TIME||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],g:a[1],f30:a[2],m60:a[3],m75:a[4],l15:a[5]};});
 if(!rows.length)return;
 const late=rows.slice().sort((a,b)=>b.l15-a.l15).slice(0,4);
 const early=rows.slice().sort((a,b)=>a.l15-b.l15).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">آخر ربع</th><th style="white-space:nowrap">أهدافه</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.l15}%</td><td dir="ltr">${o.g}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `سجل <b dir="ltr">${o.l15}%</b> من أهدافه بعد الدقيقة 75 (<b dir="ltr">${o.g}</b> هدف في <b dir="ltr">${o.n}</b> ماتش)، و<b dir="ltr">${o.f30}%</b> في أول 30 دقيقة`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⏰ مين بيسجل امتى: كل فريق وبوابة أهدافه',
  `<div style="font-size:14px;line-height:1.95">توزيع الـ<b dir="ltr">1,878</b> هدف في السامبل على وقت الماتش: <b dir="ltr">25.7%</b> في أول 30 دقيقة، <b dir="ltr">33.0%</b> من 30 ل60، <b dir="ltr">16.9%</b> من 60 ل75، و<b dir="ltr">24.5%</b> بعد الدقيقة 75. يعني الربع ساعة الأخير فيه أهداف أكتر من الربع ساعة اللي قبله، وده اللي بيخلي الفرق اللي بتسجل متأخر مختلفة عن اللي بتخلص بدري.</div>`+
  mline+
  tbl(late,'أكتر فرق أهدافها بتجيلها متأخر:')+
  tbl(early,'أقل فرق بتسجل في آخر ربع ساعة:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">ماينز سجل <b dir="ltr">12</b> هدف من <b dir="ltr">24</b> بعد الدقيقة 75، نص أهدافه بالظبط. رايو فاييكانو عكسه: <b dir="ltr">0</b> هدف بعد 75 من <b dir="ltr">14</b> هدف. وميلان عنده <b dir="ltr">30</b> هدف و<b dir="ltr">7%</b> بس منهم متأخر، يعني مش فريق بيسيب الأهداف للنهاية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية (keyEvents، الأهداف بس من غير ركلات الترجيح)، والوقت هو دقيقة الهدف. الجدولين للفرق اللي عندها 12 هدف على الأقل و5 ماتشات (${rows.length} فريق من 96). عدد الأهداف لكل فريق 12 ل30، فالنسبة بتتحرك بهدف واحد أو اتنين، خدها كإشارة مش كحكم.</div>`);
};

/* moved from app.js (v-next): arShot + arComm commentary translators, now global */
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



window.mkLateP=function(card,hn,an,s,gh,ga){
 const V=window.LATEP||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],g:a[1],l:a[2],lg:a[3],lc:a[4]};});
 if(!rows.length)return;
 const gain=rows.slice().sort((a,b)=>b.g-a.g).slice(0,4);
 const lost=rows.slice().sort((a,b)=>b.l-a.l).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">كسب متأخر</th><th style="white-space:nowrap">ضيّع متأخر</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.g}</td><td dir="ltr">${o.l}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `أهداف بعد الدقيقة 75 كسبتله <b dir="ltr">${o.g}</b> نقطة وضيّعتله <b dir="ltr">${o.l}</b> نقطة في <b dir="ltr">${o.n}</b> ماتش`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⏱️ مين بينقذ نفسه في آخر ربع ساعة ومين بيضيع متأخر',
  `<div style="font-size:14px;line-height:1.95">حسبت الفرق لو شيلنا كل هدف بعد الدقيقة 75 وأعدت حساب النقاط: في الـ617 ماتش الأهداف المتأخرة كسبت <b dir="ltr">302</b> نقطة وضيّعت <b dir="ltr">283</b> نقطة. يعني آخر ربع ساعة لوحده بيحرك نقاط أكتر من ماتش كامل في السامبل، والفرق بين فريق بينقذ نفسه وفريق بيسيبها بيفرق في جدول آخر الموسم.</div>`+
  mline+
  tbl(gain,'أكتر فرق بتكسب نقاط متأخر:')+
  tbl(lost,'أكتر فرق بتضيع نقاط متأخر:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">إنتر كسب <b dir="ltr">11</b> نقطة من أهداف بعد 75 وضيّع <b dir="ltr">2</b> بس في 13 ماتش، وليفركوزن <b dir="ltr">10</b> مقابل <b dir="ltr">1</b>. مونشنغلادباخ عكسه تماماً: كسب <b dir="ltr">1</b> نقطة وضيّع <b dir="ltr">12</b>، ودخل مرماه <b dir="ltr">14</b> هدف بعد الدقيقة 75 في 12 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الطريقة: لكل فريق في كل ماتش حسبت نقاطه الحقيقية، ونقاطه لو اتشالت أهدافه المتأخرة (بعد 75)، ونقاطه لو اتشالت أهداف الخصم المتأخرة، والفرق الموجب هو اللي اتكسب أو اتضاع. الأهداف من أحداث ESPN الرسمية من غير ركلات الترجيح. الجدولين للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). الرقم بيتراكم على 5 ل16 ماتش، ففريق عنده ماتشين متأخرين ممكن يطلع فوق الترتيب.</div>`);
};


window.mkComeT=function(card,hn,an,s,gh,ga){
 const V=window.COME||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],cf:a[1],cb:a[2],r:Math.round(a[2]/a[1]*100)};});
 if(!rows.length)return;
 const best=rows.slice().sort((a,b)=>b.r-a.r||b.cb-a.cb).slice(0,4);
 const worst=rows.slice().sort((a,b)=>a.r-b.r||b.cf-a.cf).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">رجع</th><th style="white-space:nowrap">استقبل الأول</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.cb}</td><td dir="ltr">${o.cf}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `استقبل الأول في <b dir="ltr">${o.cf}</b> ماتشات ورجع بنقطة أو أكتر في <b dir="ltr">${o.cb}</b> منهم (<b dir="ltr">${o.r}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🔄 مين بيرجع في الماتش ومين بيستسلم لو استقبل الأول',
  `<div style="font-size:14px;line-height:1.95">في السامبل فيه <b dir="ltr">578</b> مرة فريق استقبل الهدف الأول، ورجع بنقطة أو أكتر في <b dir="ltr">181</b> منهم، يعني <b>31.3%</b> بس. الفريق اللي بيسجل الأول بيكسب الماتش في أغلب الحالات، بس الفرق بين فريق بيرجع وفريق بيسيب هو اللي بيفرق في الجدول.</div>`+
  mline+
  tbl(best,'أكتر فرق بترجع في الماتش:')+
  tbl(worst,'أكتر فرق بتستسلم بعد الهدف الأول:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">سان جيرمان استقبل الأول في <b dir="ltr">5</b> ماتشات ورجع في <b dir="ltr">5</b> كلهم، وإنتر <b dir="ltr">5</b> من <b dir="ltr">6</b>، وأرسنال <b dir="ltr">4</b> من <b dir="ltr">5</b>. في المقابل مونزا وريال سوسيداد وليهافر استقبلوا الأول <b dir="ltr">8</b> مرات كل واحد فيهم، وما رجعوش ولا مرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الهدف الأول من أحداث ESPN الرسمية (keyEvents، من غير ركلات الترجيح)، والرجوع معناه تعادل أو فوز بعد ما استقبل الأول. الجدولين للفرق اللي عندها 5 ماتشات على الأقل و4 ماتشات استقبلت فيهم الأول (${rows.length} فريق). العدد في كل خانة 4 ل8 ماتشات، فماتش واحد بيفرق كتير في النسبة.</div>`);
};


window.mkHA=function(card,hn,an,s,gh,ga){
 const V=window.HA||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,hn:a[0],hp:a[1],an:a[2],ap:a[3],gap:a[1]-a[3]};});
 if(!rows.length)return;
 const home=rows.slice().sort((a,b)=>b.gap-a.gap).slice(0,4);
 const away=rows.slice().sort((a,b)=>a.gap-b.gap).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">على أرضه</th><th style="white-space:nowrap">بره</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.hp.toFixed(2)} <span class="mut" style="font-size:11px">(${o.hn})</span></td><td dir="ltr">${o.ap.toFixed(2)} <span class="mut" style="font-size:11px">(${o.an})</span></td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `<b dir="ltr">${o.hp.toFixed(2)}</b> نقطة في الماتش على أرضه في <b dir="ltr">${o.hn}</b> ماتشات، و<b dir="ltr">${o.ap.toFixed(2)}</b> بره في <b dir="ltr">${o.an}</b> ماتشات`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🏟️ مين بيكبر على أرضه ومين بيكبر بره',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: صاحب الأرض كسب <b>44.9%</b> والتعادل <b>23.5%</b> والضيف <b>31.6%</b>، وأهداف صاحب الأرض <b>1.69</b> للماتش مقابل <b>1.35</b> للضيف، وشبكته فضلت نظيفة في <b>28.5%</b> مقابل <b>21.6%</b> للضيف. بس الفرق الحقيقي مش في المتوسط، هو في الفرق اللي بتحول أرضها لنقاط واللي بتضيعها.</div>`+
  mline+
  tbl(home,'أكتر فرق بتستفيد من أرضها:')+
  tbl(away,'فرق بتجيب نقاطها بره أكتر من أرضها:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">أوساسونا <b dir="ltr">1.83</b> نقطة على أرضه في <b dir="ltr">6</b> ماتشات و<b dir="ltr">0.20</b> بره في <b dir="ltr">5</b>، وستاد رينيه <b dir="ltr">2.29</b> مقابل <b dir="ltr">0.67</b>. على الناحية التانية فالنسيا <b dir="ltr">0.38</b> على أرضه في <b dir="ltr">8</b> ماتشات و<b dir="ltr">1.86</b> بره في <b dir="ltr">7</b>، ونيوكاسل <b dir="ltr">1.12</b> على أرضه مقابل <b dir="ltr">2.50</b> بره.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الرقم بين قوسين هو عدد الماتشات في الخانة. الجدولين للفرق اللي لعبت 3 ماتشات على الأقل على أرضها و3 بره (${rows.length} فريق). 3 ل8 ماتشات في كل خانة، فماتش واحد بيغير الرقم بشكل واضح، خصوصاً في فرق زي نيوكاسل اللي عندها 4 ماتشات بره بس.</div>`);
};

window.FPRINT={"AS Roma":[11,59.0,0.5,18.9,18.4,9.5,14.7,2.1,5.7,7.3],"Monza":[13,42.7,0.4,16.5,21.9,11.5,18.4,2.2,3.1,3.9],"Frosinone":[13,45.6,0.3,19.0,26.2,11.8,20.2,3.0,4.6,7.0],"Torino":[11,49.7,0.4,16.5,28.8,9.2,15.7,1.4,2.8,4.1],"Napoli":[14,54.1,0.5,20.8,21.5,7.1,15.1,2.9,4.3,6.4],"Lecce":[11,39.2,0.4,17.2,31.7,9.6,21.9,1.7,2.5,5.1],"Cagliari":[12,40.1,0.4,10.9,28.0,10.1,17.1,2.5,2.0,3.0],"Atalanta":[11,50.2,0.5,16.4,27.0,10.1,16.2,1.5,3.6,3.9],"Sassuolo":[14,46.6,0.5,12.9,21.9,8.6,16.5,2.8,3.6,3.6],"Internazionale":[13,61.7,0.6,22.9,19.0,9.0,15.8,2.5,4.8,5.8],"Como":[13,63.0,0.6,21.8,18.9,8.7,15.7,1.2,4.7,6.2],"Lazio":[12,55.7,0.5,18.3,22.3,7.6,13.1,1.8,3.0,5.3],"Venezia":[13,49.5,0.5,16.7,26.5,6.8,15.1,2.3,4.3,3.8],"Udinese":[11,51.2,0.4,18.3,23.5,7.0,13.6,1.4,3.2,4.8],"Juventus":[14,55.2,0.5,21.4,17.6,7.8,15.9,2.8,4.0,8.0],"Genoa":[14,42.4,0.4,15.1,27.6,9.9,17.8,1.9,3.7,4.3],"Fiorentina":[12,47.8,0.5,17.6,20.7,8.8,16.5,1.6,4.1,5.2],"Parma":[12,38.8,0.4,13.2,32.0,9.2,16.0,1.4,1.8,2.8],"Bologna":[12,46.9,0.5,20.2,24.7,9.3,16.8,2.0,3.8,5.2],"AC Milan":[14,58.2,0.5,15.0,21.1,8.5,16.5,1.0,2.9,3.6],"Nottingham Forest":[14,45.2,0.4,16.8,27.6,7.8,18.9,1.4,4.7,4.1],"Brighton & Hove Albion":[14,60.6,0.5,22.5,24.1,8.6,15.5,1.8,4.4,5.0],"Newcastle United":[12,47.0,0.3,18.0,30.2,7.3,13.7,2.1,3.8,5.2],"Sunderland":[14,42.2,0.4,15.7,32.6,8.9,15.3,2.1,3.5,3.2],"Tottenham Hotspur":[13,61.1,0.5,20.8,18.3,7.2,18.1,2.1,4.8,7.2],"Fulham":[13,54.1,0.5,15.8,27.1,8.2,15.4,2.1,3.5,5.2],"Brentford":[14,46.9,0.4,18.9,26.3,10.6,13.9,1.6,4.3,4.3],"Arsenal":[13,59.2,0.4,16.1,21.8,7.1,13.1,2.9,4.5,5.3],"Aston Villa":[13,52.4,0.4,12.0,23.1,7.5,17.8,1.0,4.2,5.2],"Everton":[14,44.8,0.4,19.5,28.7,8.6,16.0,1.6,4.1,5.1],"Ipswich Town":[14,45.4,0.4,13.9,24.7,9.4,16.8,1.9,2.6,3.4],"Manchester City":[14,61.0,0.5,17.2,20.4,6.6,13.4,1.4,5.1,5.8],"Liverpool":[14,55.2,0.5,21.2,24.7,8.9,15.6,1.9,6.2,6.4],"Manchester United":[14,54.2,0.4,18.0,20.1,10.5,18.1,1.8,6.1,5.7],"Leeds United":[13,48.2,0.4,20.2,29.1,9.4,17.5,2.2,3.7,4.4],"AFC Bournemouth":[14,49.7,0.4,17.7,28.3,10.9,15.1,1.6,3.8,5.0],"Hull City":[14,33.0,0.4,17.0,29.2,9.2,18.5,1.4,2.4,4.2],"Coventry City":[12,41.8,0.4,15.9,31.1,9.4,12.7,1.6,3.0,3.8],"Chelsea":[13,54.5,0.4,18.1,20.5,9.5,15.3,1.2,3.8,5.8],"Crystal Palace":[14,43.8,0.4,14.1,31.8,9.6,20.1,2.1,2.3,3.2],"Real Sociedad":[14,53.3,0.5,15.8,18.7,8.8,18.4,1.5,5.1,6.3],"Real Madrid":[16,54.6,0.6,17.6,17.2,9.5,16.5,2.5,4.4,7.0],"Barcelona":[14,68.6,0.6,11.4,19.2,7.2,16.1,1.9,4.3,5.9],"Atlético Madrid":[16,56.6,0.5,13.4,17.0,10.0,18.4,2.5,4.3,5.6],"Villarreal":[13,56.7,0.5,14.7,20.5,8.3,16.8,1.9,4.7,6.5],"Sevilla":[13,44.1,0.4,16.6,23.2,8.8,19.9,2.1,2.6,3.6],"Málaga":[13,50.5,0.5,15.0,22.7,8.6,17.2,2.2,2.7,4.9],"Rayo Vallecano":[12,52.0,0.4,21.2,24.2,10.3,16.8,1.7,3.7,4.9],"Levante":[13,43.5,0.5,19.8,22.5,9.2,18.2,1.0,3.3,4.0],"Racing Santander":[15,49.2,0.4,13.3,28.9,9.0,17.7,1.4,3.7,5.1],"Deportivo":[13,47.2,0.4,19.0,28.2,10.2,16.8,0.9,2.8,5.8],"Osasuna":[11,42.8,0.5,19.8,24.2,7.4,16.7,1.9,3.3,3.5],"Elche":[13,51.6,0.5,15.5,20.9,8.7,15.6,1.3,2.2,4.9],"Getafe":[11,38.3,0.4,18.0,26.7,9.2,13.9,2.1,2.3,3.9],"Valencia":[15,43.2,0.4,15.1,28.6,9.0,17.0,2.7,2.7,3.9],"Celta Vigo":[12,46.5,0.5,11.7,20.2,8.6,14.6,3.5,2.7,2.8],"Real Betis":[13,50.7,0.5,17.7,23.8,11.5,17.8,1.7,3.2,5.5],"Athletic Club":[14,56.3,0.5,20.6,19.6,9.3,14.9,1.1,3.4,6.2],"Alavés":[14,39.9,0.5,19.0,26.7,10.0,18.1,3.1,3.3,4.2],"Espanyol":[15,48.8,0.4,17.8,27.6,8.2,16.5,1.9,3.5,3.4],"Troyes":[13,38.7,0.5,22.6,17.2,9.1,17.0,2.0,4.0,6.0],"Lyon":[12,55.6,0.5,19.0,22.2,7.6,14.9,1.5,2.7,4.2],"Toulouse":[12,48.8,0.5,12.8,27.8,8.0,17.1,1.8,2.2,4.1],"Paris Saint-Germain":[12,67.1,0.6,13.7,13.2,8.1,14.4,1.9,4.6,6.0],"Strasbourg":[13,52.7,0.5,14.6,17.2,8.7,16.8,1.5,3.8,3.6],"Lorient":[12,44.9,0.5,15.3,26.9,12.3,15.7,1.0,1.7,3.2],"Stade Rennais":[13,53.2,0.5,19.2,21.8,10.8,16.8,1.3,4.7,5.8],"Brest":[12,41.8,0.5,14.8,25.0,11.8,19.7,1.4,3.5,3.8],"Paris FC":[13,55.5,0.5,15.4,19.2,10.5,16.7,1.5,3.8,4.3],"Le Mans":[13,44.2,0.5,16.9,23.1,11.6,16.2,1.7,2.3,3.2],"AS Monaco":[13,52.3,0.6,18.2,21.5,10.0,16.7,2.0,2.9,4.3],"Angers":[13,45.3,0.6,23.0,24.9,9.9,14.5,1.1,3.5,5.1],"Marseille":[13,56.9,0.5,14.5,22.0,10.0,15.2,1.3,3.1,4.5],"Nice":[13,51.2,0.5,17.6,22.5,10.6,16.2,2.6,2.7,5.4],"Lille":[12,52.3,0.5,15.7,24.2,9.9,15.4,2.0,3.5,4.4],"AJ Auxerre":[13,41.6,0.4,12.3,28.0,11.2,15.8,1.2,2.6,4.4],"Lens":[13,52.4,0.5,22.9,18.8,11.0,17.0,1.4,3.5,6.0],"Le Havre AC":[13,46.2,0.5,24.2,21.2,12.6,20.0,1.8,4.2,4.8],"SV Elversberg":[12,46.7,0.4,13.4,28.5,10.7,16.3,1.9,3.8,5.0],"VfB Stuttgart":[12,53.8,0.4,20.6,32.1,9.9,14.8,1.2,5.1,5.9],"Schalke 04":[12,41.1,0.4,12.6,34.3,12.2,21.5,2.1,3.8,3.2],"Borussia Dortmund":[12,54.3,0.5,19.0,30.4,11.2,17.2,1.9,4.0,5.2],"1. FC Union Berlin":[12,42.1,0.4,16.8,32.1,9.5,16.9,2.0,3.8,3.2],"Hamburg SV":[12,42.4,0.4,16.1,28.8,11.8,17.6,1.4,2.9,4.4],"FC Augsburg":[12,45.8,0.4,19.3,26.6,12.5,18.0,1.3,4.4,5.3],"FC Cologne":[12,48.6,0.4,16.2,30.2,10.2,18.2,1.3,4.1,4.8],"Eintracht Frankfurt":[12,50.7,0.4,17.9,30.8,11.0,17.2,2.0,4.7,6.3],"Werder Bremen":[12,48.1,0.5,16.2,30.1,10.8,20.6,1.8,4.1,4.2],"SC Freiburg":[12,50.8,0.5,16.2,26.6,9.6,15.4,1.2,4.7,4.4],"TSG Hoffenheim":[12,53.8,0.5,21.2,33.1,12.5,16.9,2.1,5.3,6.1],"Bayer Leverkusen":[12,59.7,0.5,25.5,20.2,8.2,14.5,1.1,4.1,7.7],"Borussia Mönchengladbach":[12,42.7,0.4,16.2,31.3,8.7,15.8,1.9,4.5,5.1],"RB Leipzig":[12,56.6,0.5,14.0,22.1,8.6,17.2,1.2,4.8,5.5],"Mainz":[12,48.0,0.4,22.8,26.8,11.0,18.0,2.4,3.6,5.4],"Bayern Munich":[12,66.4,0.6,15.4,15.0,8.1,15.6,2.3,6.7,7.8],"SC Paderborn 07":[12,48.4,0.5,18.5,31.0,13.1,18.2,1.5,3.9,4.2]};

window.mkFPrint=function(card,hn,an,s,gh,ga){
 const V=window.FPRINT||{};
 const teams=Object.keys(V);
 if(!teams.length||!V[hn]||!V[an])return;
 const LBL=[
  ['استحواذ',1,1,'%'],['دقة الطوال',2,100,'%'],['عرضيات/ماتش',3,1,''],['تشتيت/ماتش',4,1,''],
  ['اعتراضات/ماتش',5,1,''],['تدخلات/ماتش',6,1,''],['تسلل/ماتش',7,1,''],['تسديد محجوب/ماتش',8,1,''],['كورنر/ماتش',9,1,'']
 ];
 const pct=(idx,val)=>{let c=0;teams.forEach(t=>{const v=V[t][idx];if(v!=null&&v<val)c++});return Math.round(c/teams.length*100)};
 const rowHtml=(lbl,idx,scale,unit)=>{
  const a0=V[hn][idx],b0=V[an][idx];
  if(a0==null||b0==null)return '';
  const a=a0*scale,b=b0*scale;
  const pa=pct(idx,a0),pb=pct(idx,b0);
  const fa=(scale===100?a.toFixed(0):a.toFixed(1))+unit, fb=(scale===100?b.toFixed(0):b.toFixed(1))+unit;
  const hl=' style="font-weight:700;color:#9fe3b8"';
  return `<tr><td class="mut" style="overflow-wrap:anywhere">${lbl}</td><td dir="ltr"${a>b?hl:''}>${fa} <span class="mut" style="font-size:11px">(${pa})</span></td><td dir="ltr"${b>a?hl:''}>${fb} <span class="mut" style="font-size:11px">(${pb})</span></td></tr>`;
 };
 const rows=LBL.map(l=>rowHtml(l[0],l[1],l[2],l[3])).filter(Boolean).join('');
 let gap=null;
 LBL.forEach(l=>{const a=V[hn][l[1]],b=V[an][l[1]];if(a==null||b==null)return;
  const g=Math.abs(pct(l[1],a)-pct(l[1],b));if(!gap||g>gap.g)gap={g:g,l:l[0],a:a,b:b,pa:pct(l[1],a),pb:pct(l[1],b)};});
 const gline=gap?`<div style="font-size:14px;line-height:1.95;margin-top:10px">أكبر فرق بين الفريقين في <b>${gap.l}</b>: <b>${hn}</b> في المرتبة <b dir="ltr">${gap.pa}</b> من 96 و<b>${an}</b> في المرتبة <b dir="ltr">${gap.pb}</b>.</div>`:'';
 card('🎭 بصمة الفريقين: كل فريق بيلعب إزاي',
  `<div style="font-size:14px;line-height:1.95">كل رقم هنا متوسط الفريق في السامبل (617 ماتش)، والرقم بين قوسين هو ترتيبه بين 96 فريق: 100 يعني الأعلى في السامبل و0 الأدنى. الرقم الغامق هو الأقوى في البند ده بين الفريقين.</div>`+
  `<table style="margin-top:8px"><tr><th>البند</th><th style="white-space:nowrap">${hn}</th><th style="white-space:nowrap">${an}</th></tr>${rows}</table>`+
  gline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من boxscore ESPN الرسمي، متوسط لكل ماتش للفرق اللي عندها 5 ماتشات على الأقل (96 فريق). الترتيب محسوب جوه السامبل (5 دوريات، 5 ل16 ماتش لكل فريق) مش على كل فرق الدوري، فممكن فريق يطلع ترتيبه أعلى أو أوطى من حقيقته. البصمة بتوصف أسلوب، مش نتيجة.</div>`);
};

window.FIRSTG={"AS Roma":[11,6,5,1],"Frosinone":[13,9,6,3],"Lecce":[11,4,4,0],"Internazionale":[13,7,6,1],"Como":[13,6,6,0],"Lazio":[12,10,8,2],"Udinese":[11,3,2,1],"Juventus":[14,7,7,0],"AC Milan":[14,12,10,2],"Brighton & Hove Albion":[14,7,7,0],"Newcastle United":[12,7,5,2],"Sunderland":[14,3,3,0],"Tottenham Hotspur":[13,5,4,1],"Arsenal":[13,8,6,2],"Aston Villa":[13,6,3,3],"Manchester City":[14,9,7,2],"Liverpool":[14,7,6,1],"Manchester United":[14,4,1,3],"Hull City":[14,7,5,2],"Real Sociedad":[14,6,6,0],"Real Madrid":[16,11,11,0],"Barcelona":[14,10,10,0],"Elche":[13,4,2,2],"Getafe":[11,3,2,1],"Real Betis":[13,8,6,2],"Athletic Club":[14,8,6,2],"Toulouse":[12,6,4,2],"Lorient":[12,6,5,1],"Stade Rennais":[13,7,5,2],"Le Mans":[13,5,2,3],"AS Monaco":[13,5,3,2],"Lille":[12,7,5,2],"AJ Auxerre":[13,4,2,2],"SV Elversberg":[12,4,4,0],"Hamburg SV":[12,5,5,0],"FC Cologne":[12,4,2,2],"Bayer Leverkusen":[12,6,5,1],"RB Leipzig":[12,6,6,0],"Mainz":[12,3,3,0],"Bayern Munich":[12,8,7,1],"SC Paderborn 07":[12,4,3,1],"Brentford":[14,10,5,4],"AFC Bournemouth":[14,9,6,2],"Borussia Dortmund":[12,9,7,1],"SC Freiburg":[12,9,6,2],"Napoli":[14,8,5,2],"Bologna":[12,8,5,2],"Paris FC":[13,8,7,0],"Marseille":[13,8,7,0],"Nottingham Forest":[14,7,3,3],"Atlético Madrid":[16,14,11,1],"Alavés":[14,7,5,1],"Lyon":[12,7,6,0],"Paris Saint-Germain":[12,7,6,0],"Eintracht Frankfurt":[12,7,4,2],"Genoa":[14,6,5,0],"Leeds United":[13,6,4,1],"Osasuna":[11,6,3,2],"Valencia":[15,6,4,1],"Espanyol":[15,6,4,1],"VfB Stuttgart":[12,6,4,1],"Monza":[13,5,3,1],"Atalanta":[11,5,3,1],"Everton":[14,5,3,1],"Coventry City":[12,5,4,0],"Rayo Vallecano":[12,5,4,0],"Werder Bremen":[12,5,4,0],"Torino":[11,4,1,2],"Chelsea":[13,8,5,1],"Sevilla":[13,8,5,1],"Celta Vigo":[12,4,2,1],"Lens":[13,4,3,0],"1. FC Union Berlin":[12,4,1,2],"Fulham":[13,7,2,3],"Brest":[12,10,5,2],"Venezia":[13,3,2,0],"Ipswich Town":[14,3,1,1],"Villarreal":[13,6,4,0],"Levante":[13,3,2,0],"Troyes":[13,3,2,0],"Nice":[13,6,4,0],"FC Augsburg":[12,9,4,2],"TSG Hoffenheim":[12,6,4,0],"Cagliari":[12,8,4,1],"Sassuolo":[14,5,2,1],"Racing Santander":[15,5,2,1],"Strasbourg":[13,5,2,1],"Le Havre AC":[13,4,1,1],"Angers":[13,5,2,0],"Fiorentina":[12,3,0,1],"Crystal Palace":[14,3,0,1],"Borussia Mönchengladbach":[12,4,0,1]};

window.mkFirstG=function(card,hn,an,s,gh,ga){
 const V=window.FIRSTG||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],ff:a[1],fw:a[2],fd:a[3],fl:a[1]-a[2]-a[3],hold:Math.round((a[2]+a[3])/a[1]*100)};});
 if(!rows.length)return;
 const best=rows.slice().sort((a,b)=>b.hold-a.hold||b.ff-a.ff).slice(0,4);
 const worst=rows.slice().sort((a,b)=>a.hold-b.hold||b.ff-a.ff).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">سجل الأول</th><th style="white-space:nowrap">كسب-تعادل-خسر</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.ff}</td><td dir="ltr" style="white-space:nowrap">${o.fw}-${o.fd}-${o.fl}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `سجل الأول في <b dir="ltr">${o.ff}</b> ماتشات، وطلع منهم <b dir="ltr">${o.fw}</b> فوز و<b dir="ltr">${o.fd}</b> تعادل و<b dir="ltr">${o.fl}</b> خسارة`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🚀 اللي بيسجل الأول: مين بيحافظ على تقدمه',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">578</b> مرة فريق سجل الأول: كسب <b dir="ltr">397</b> (<b>68.7%</b>)، وتعادل <b dir="ltr">106</b> (<b>18.3%</b>)، وخسر <b dir="ltr">75</b> (<b>13.0%</b>). يعني اللي بيسجل الأول بيخلص الماتش من غير خسارة في <b>87%</b> من الحالات. الفرق اللي تحت هنا هي اللي بتفلت من التقدم.</div>`+
  mline+
  tbl(best,'أكتر فرق بتحافظ على تقدمها:')+
  tbl(worst,'أكتر فرق بتفلت من التقدم:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">ريال مدريد سجل الأول <b dir="ltr">11</b> مرة في 16 ماتش وكسب الـ<b dir="ltr">11</b> كلهم، وبرشلونة <b dir="ltr">10</b> من <b dir="ltr">10</b>. مونشنغلادباخ عكسه: تقدم في <b dir="ltr">4</b> ماتشات، خسر <b dir="ltr">3</b> وتعادل في <b dir="ltr">1</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الهدف الأول من أحداث ESPN الرسمية (keyEvents، من غير ركلات الترجيح). الجدولين للفرق اللي عندها 5 ماتشات على الأقل وسجلت الأول في 3 ماتشات على الأقل (${rows.length} فريق). العدد في كل خانة 3 ل10 ماتشات، فماتش واحد بيغير النسبة كتير.</div>`);
};

window.TREND={"Osasuna":[11,0.2,5,1.83,6],"Marseille":[13,1.0,6,2.57,7],"Tottenham Hotspur":[13,0.5,6,2.0,7],"AFC Bournemouth":[14,0.86,7,2.29,7],"Genoa":[14,0.57,7,1.86,7],"Paris Saint-Germain":[12,1.83,6,3.0,6],"Villarreal":[13,0.83,6,1.86,7],"Bologna":[12,1.33,6,2.33,6],"Coventry City":[12,0.5,6,1.5,6],"Valencia":[15,0.57,7,1.5,8],"Atalanta":[11,0.6,5,1.5,6],"Borussia Mönchengladbach":[12,0.0,6,0.83,6],"Athletic Club":[14,1.29,7,2.0,7],"AS Roma":[11,1.8,5,2.5,6],"Leeds United":[13,1.17,6,1.86,7],"RB Leipzig":[12,1.5,6,2.17,6],"Racing Santander":[15,1.0,7,1.62,8],"Nottingham Forest":[14,0.71,7,1.29,7],"Sunderland":[14,0.57,7,1.14,7],"Venezia":[13,0.5,6,1.0,7],"Fiorentina":[12,0.67,6,1.17,6],"Lorient":[12,1.33,6,1.83,6],"Eintracht Frankfurt":[12,1.33,6,1.83,6],"SC Paderborn 07":[12,0.83,6,1.33,6],"AC Milan":[14,2.14,7,2.57,7],"Hull City":[14,1.29,7,1.71,7],"Nice":[13,1.33,6,1.71,7],"Rayo Vallecano":[12,1.17,6,1.5,6],"Troyes":[13,0.67,6,1.0,7],"Brest":[12,1.33,6,1.67,6],"VfB Stuttgart":[12,1.0,6,1.33,6],"FC Augsburg":[12,1.33,6,1.67,6],"Como":[13,1.83,6,2.14,7],"Fulham":[13,0.83,6,1.14,7],"Juventus":[14,1.57,7,1.86,7],"Brentford":[14,1.43,7,1.71,7],"Le Mans":[13,1.0,6,1.29,7],"Lens":[13,1.17,6,1.43,7],"Espanyol":[15,1.0,7,1.25,8],"Aston Villa":[13,1.33,6,1.57,7],"Monza":[13,0.67,6,0.86,7],"Lyon":[12,1.83,6,2.0,6],"Werder Bremen":[12,1.5,6,1.67,6],"TSG Hoffenheim":[12,1.0,6,1.17,6],"Liverpool":[14,1.71,7,1.86,7],"Real Madrid":[16,2.25,8,2.38,8],"Le Havre AC":[13,0.33,6,0.43,7],"Udinese":[11,0.8,5,0.83,6],"Paris FC":[13,1.83,6,1.86,7],"Parma":[12,0.67,6,0.67,6],"Frosinone":[13,1.67,6,1.57,7],"Levante":[13,0.83,6,0.71,7],"Elche":[13,0.83,6,0.71,7],"Napoli":[14,1.43,7,1.29,7],"Alavés":[14,1.43,7,1.29,7],"AJ Auxerre":[13,1.0,6,0.86,7],"Toulouse":[12,1.5,6,1.33,6],"Borussia Dortmund":[12,2.33,6,2.17,6],"FC Cologne":[12,1.17,6,1.0,6],"Bayer Leverkusen":[12,2.17,6,2.0,6],"Deportivo":[13,1.33,6,1.14,7],"Everton":[14,1.43,7,1.14,7],"Strasbourg":[13,1.17,6,0.86,7],"Lazio":[12,2.67,6,2.33,6],"Hamburg SV":[12,1.5,6,1.17,6],"SC Freiburg":[12,2.17,6,1.83,6],"Bayern Munich":[12,2.33,6,2.0,6],"Málaga":[13,0.5,6,0.14,7],"Chelsea":[13,1.67,6,1.29,7],"Manchester United":[14,1.0,7,0.57,7],"Barcelona":[14,3.0,7,2.57,7],"Newcastle United":[12,1.83,6,1.33,6],"Atlético Madrid":[16,2.38,8,1.88,8],"Lille":[12,1.83,6,1.33,6],"Schalke 04":[12,0.83,6,0.33,6],"1. FC Union Berlin":[12,0.83,6,0.33,6],"Real Betis":[13,2.17,6,1.57,7],"Arsenal":[13,2.5,6,1.86,7],"Internazionale":[13,2.67,6,2.0,7],"SV Elversberg":[12,1.67,6,1.0,6],"Mainz":[12,1.67,6,1.0,6],"Getafe":[11,1.4,5,0.67,6],"Ipswich Town":[14,1.29,7,0.43,7],"Crystal Palace":[14,1.0,7,0.14,7],"Real Sociedad":[14,1.71,7,0.86,7],"Sassuolo":[14,1.14,7,0.14,7],"Sevilla":[13,2.17,6,1.14,7],"Angers":[13,1.17,6,0.14,7],"AS Monaco":[13,2.33,6,1.29,7],"Torino":[11,1.4,5,0.33,6],"Lecce":[11,1.8,5,0.67,6],"Brighton & Hove Albion":[14,2.29,7,1.14,7],"Cagliari":[12,1.67,6,0.5,6],"Celta Vigo":[12,1.5,6,0.33,6],"Stade Rennais":[13,2.17,6,1.0,7],"Manchester City":[14,3.0,7,0.86,7]};

window.mkTrend=function(card,hn,an,s,gh,ga){
 const V=window.TREND||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],f:a[1],nf:a[2],s:a[3],ns:a[4],d:a[3]-a[1]};});
 if(!rows.length)return;
 const up=rows.slice().sort((a,b)=>b.d-a.d).slice(0,4);
 const dn=rows.slice().sort((a,b)=>a.d-b.d).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">أول نص</th><th style="white-space:nowrap">تاني نص</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.f.toFixed(2)} <span class="mut" style="font-size:11px">(${o.nf})</span></td><td dir="ltr">${o.s.toFixed(2)} <span class="mut" style="font-size:11px">(${o.ns})</span></td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `كان <b dir="ltr">${o.f.toFixed(2)}</b> نقطة في الماتش في أول <b dir="ltr">${o.nf}</b> ماتشات، وبقى <b dir="ltr">${o.s.toFixed(2)}</b> في آخر <b dir="ltr">${o.ns}</b>`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('📉 مين بيتحسن ومين بيقع: نص السامبل الأول مقابل التاني',
  `<div style="font-size:14px;line-height:1.95">قسمت ماتشات كل فريق بالتاريخ لنصين متساويين، وحسبت نقاطه في كل نص. مش شكل الفريق في آخر 3 ماتشات بس، ده اتجاه على 8 ل16 ماتش. الفرق اللي فرقها كبير هنا هي اللي بتتغير فعلاً خلال الموسم.</div>`+
  mline+
  tbl(up,'أكتر فرق اتحسنت:')+
  tbl(dn,'أكتر فرق وقعت:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">مان سيتي أكبر هبوط في السامبل: <b dir="ltr">3.00</b> نقطة في الماتش في أول <b dir="ltr">7</b> ماتشات، و<b dir="ltr">0.86</b> في آخر <b dir="ltr">7</b>، يعني خسر أكتر من نقطتين في الماتش. أوساسونا العكس: <b dir="ltr">0.20</b> في أول <b dir="ltr">5</b> و<b dir="ltr">1.83</b> في آخر <b dir="ltr">6</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">التقسيم بالتاريخ من بيانات ESPN، وكل نص فيه 4 ل8 ماتشات للفريق (الجدول للفرق اللي عندها 8 ماتشات على الأقل، ${rows.length} فريق). الفرق بين نصين مش معناه إن الفريق اتغير فعلاً، ممكن يكون التقى خصوم أسهل أو أصعب، ومكتوب عدد الماتشات جنب كل رقم.</div>`);
};

window.TOTG={"Barcelona":[14,5.07,100,0],"RB Leipzig":[12,4.5,83,0],"Stade Rennais":[13,4.31,85,8],"FC Augsburg":[12,4.17,83,0],"Internazionale":[13,4.08,77,8],"SV Elversberg":[12,4.0,75,25],"Bayer Leverkusen":[12,4.0,92,0],"Borussia Mönchengladbach":[12,4.0,83,17],"Mainz":[12,4.0,83,17],"Real Sociedad":[14,3.93,86,14],"Racing Santander":[15,3.93,87,7],"Atalanta":[11,3.91,82,9],"Frosinone":[13,3.85,62,15],"AS Roma":[11,3.82,73,18],"Crystal Palace":[14,3.79,71,7],"Werder Bremen":[12,3.75,75,8],"Monza":[13,3.62,77,8],"Strasbourg":[13,3.62,77,8],"Eintracht Frankfurt":[12,3.58,75,25],"Sassuolo":[14,3.57,71,7],"Chelsea":[13,3.54,69,8],"Fiorentina":[12,3.5,83,8],"Real Betis":[13,3.46,38,38],"Atlético Madrid":[16,3.44,75,12],"Manchester United":[14,3.43,57,7],"VfB Stuttgart":[12,3.42,58,33],"Bayern Munich":[12,3.42,67,25],"Marseille":[13,3.38,54,15],"Lazio":[12,3.33,75,8],"1. FC Union Berlin":[12,3.33,58,17],"TSG Hoffenheim":[12,3.33,75,8],"Aston Villa":[13,3.31,69,23],"Real Madrid":[16,3.31,81,12],"Sevilla":[13,3.31,62,23],"AJ Auxerre":[13,3.31,54,15],"Ipswich Town":[14,3.29,64,7],"Paris Saint-Germain":[12,3.25,67,17],"Angers":[13,3.23,54,15],"Lens":[13,3.23,69,23],"Málaga":[13,3.15,46,23],"AC Milan":[14,3.14,57,14],"Manchester City":[14,3.14,57,21],"Osasuna":[11,3.09,36,9],"Levante":[13,3.08,62,15],"Toulouse":[12,3.08,58,8],"Brest":[12,3.08,58,25],"Le Havre AC":[13,3.08,54,31],"Hamburg SV":[12,3.08,67,25],"SC Freiburg":[12,3.08,67,17],"Le Mans":[13,3.0,62,8],"Alavés":[14,2.93,64,29],"Rayo Vallecano":[12,2.92,67,25],"Deportivo":[13,2.92,54,23],"Nice":[13,2.92,62,23],"Torino":[11,2.91,64,9],"Villarreal":[13,2.85,62,31],"Coventry City":[12,2.83,58,33],"Brentford":[14,2.79,50,0],"Athletic Club":[14,2.79,50,21],"Elche":[13,2.77,46,23],"Troyes":[13,2.77,46,23],"FC Cologne":[12,2.75,50,17],"SC Paderborn 07":[12,2.75,50,42],"Lecce":[11,2.73,64,9],"Udinese":[11,2.73,45,27],"Juventus":[14,2.71,43,7],"Genoa":[14,2.64,50,14],"AFC Bournemouth":[14,2.64,50,14],"Bologna":[12,2.58,50,25],"Brighton & Hove Albion":[14,2.57,36,29],"Liverpool":[14,2.57,57,21],"AS Monaco":[13,2.54,46,15],"Parma":[12,2.5,58,25],"Everton":[14,2.5,43,21],"Lyon":[12,2.5,50,17],"Como":[13,2.46,38,15],"Venezia":[13,2.46,38,31],"Paris FC":[13,2.46,54,46],"Napoli":[14,2.43,36,36],"Arsenal":[13,2.38,46,23],"Hull City":[14,2.36,36,29],"Getafe":[11,2.36,55,27],"Newcastle United":[12,2.33,42,33],"Borussia Dortmund":[12,2.33,50,42],"Valencia":[15,2.27,47,47],"Cagliari":[12,2.25,33,42],"Nottingham Forest":[14,2.21,36,36],"Sunderland":[14,2.21,29,36],"Celta Vigo":[12,2.17,50,33],"Lille":[12,2.17,33,25],"Schalke 04":[12,2.17,42,50],"Fulham":[13,2.15,31,31],"Espanyol":[15,2.13,47,33],"Leeds United":[13,2.0,31,31],"Tottenham Hotspur":[13,1.92,15,23],"Lorient":[12,1.75,25,42]};

window.mkTotG=function(card,hn,an,s,gh,ga){
 const V=window.TOTG||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],avg:a[1],o25:a[2],u15:a[3]};});
 if(!rows.length)return;
 const hi=rows.slice().sort((a,b)=>b.avg-a.avg).slice(0,4);
 const lo=rows.slice().sort((a,b)=>a.avg-b.avg).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">أهداف/ماتش</th><th style="white-space:nowrap">فوق 2.5</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.avg.toFixed(2)}</td><td dir="ltr">${o.o25}%</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `ماتشاته بتخلص بمتوسط <b dir="ltr">${o.avg.toFixed(2)}</b> هدف، و<b dir="ltr">${o.o25}%</b> منها فيها 3 أهداف أو أكتر، و<b dir="ltr">${o.u15}%</b> فيها هدف واحد أو أقل`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⚽ ماتشات الفريق فيها كام هدف: مفتوح ولا مقفول',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b>58.0%</b> من الماتشات فيها 3 أهداف أو أكتر، والمتوسط <b>3.04</b> هدف للماتش. بس ده المتوسط العام، والفرق بين فريق بيلعب ماتشات مفتوحة وفريق بيلعب مقفول كبير جداً، وده اللي بيحدد شكل الماتش قبل ما يبدأ.</div>`+
  mline+
  tbl(hi,'أكتر فرق ماتشاتها مفتوحة:')+
  tbl(lo,'أكتر فرق ماتشاتها مقفولة:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">برشلونة كل ماتشاته الـ<b dir="ltr">14</b> فيها 3 أهداف أو أكتر، بمتوسط <b dir="ltr">5.07</b> هدف للماتش. لوريان عكسه: <b dir="ltr">1.75</b> هدف للماتش و<b dir="ltr">25%</b> بس فوق 2.5. وتوتنهام حالة غريبة: متوسط <b dir="ltr">1.92</b> بس <b dir="ltr">15%</b> بس من ماتشاته فوق 2.5، يعني ماتشاته إما هدف أو هدفين أو صفر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من النتيجة الرسمية (هدفين الفريقين مع بعض). الجدولين للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 ل15 ماتش لكل فريق، وماتشين كبار أو صغيرين بيغيروا المتوسط، فخدها كإشارة على أسلوب الفريق مش كتوقع للماتش الجاي.</div>`);
};

window.PEN={"AS Roma":[11,1,0,1,1],"Monza":[13,4,3,1,1],"Frosinone":[13,0,0,3,2],"Torino":[11,0,0,0,0],"Napoli":[14,3,1,0,0],"Lecce":[11,0,0,2,0],"Cagliari":[12,2,2,1,1],"Atalanta":[11,4,3,4,3],"Sassuolo":[14,0,0,3,1],"Internazionale":[13,4,4,1,1],"Como":[13,1,1,0,0],"Lazio":[12,3,1,2,1],"Venezia":[13,1,0,4,3],"Udinese":[11,0,0,1,0],"Juventus":[14,1,1,0,0],"Genoa":[14,1,0,1,1],"Fiorentina":[12,0,0,2,2],"Parma":[12,2,1,2,2],"Bologna":[12,3,3,4,2],"AC Milan":[14,2,1,0,0],"Nottingham Forest":[14,2,2,1,1],"Brighton & Hove Albion":[14,2,2,1,1],"Newcastle United":[12,2,1,2,2],"Sunderland":[14,5,4,1,1],"Tottenham Hotspur":[13,0,0,1,0],"Fulham":[13,1,1,1,0],"Brentford":[14,1,0,4,4],"Arsenal":[13,1,1,1,0],"Aston Villa":[13,2,1,1,1],"Everton":[14,0,0,0,0],"Ipswich Town":[14,2,2,1,1],"Manchester City":[14,1,1,1,1],"Liverpool":[14,1,1,2,2],"Manchester United":[14,2,2,3,3],"Leeds United":[13,1,1,0,0],"AFC Bournemouth":[14,0,0,2,2],"Hull City":[14,2,2,1,0],"Coventry City":[12,1,1,2,2],"Chelsea":[13,1,1,3,3],"Crystal Palace":[14,1,1,0,0],"Real Sociedad":[14,1,1,4,4],"Real Madrid":[16,5,3,1,1],"Barcelona":[14,7,5,0,0],"Atlético Madrid":[16,5,5,4,4],"Villarreal":[13,3,3,3,2],"Sevilla":[13,3,2,1,1],"Málaga":[13,1,0,0,0],"Rayo Vallecano":[12,1,0,5,5],"Levante":[13,0,0,3,2],"Racing Santander":[15,3,2,6,5],"Deportivo":[13,1,1,1,0],"Osasuna":[11,3,3,1,1],"Elche":[13,3,3,4,3],"Getafe":[11,0,0,3,2],"Valencia":[15,2,2,1,1],"Celta Vigo":[12,1,1,2,1],"Real Betis":[13,1,1,2,1],"Athletic Club":[14,3,2,1,1],"Alavés":[14,4,3,3,1],"Espanyol":[15,0,0,2,2],"Troyes":[13,2,2,1,1],"Lyon":[12,0,0,1,1],"Toulouse":[12,3,3,1,1],"Paris Saint-Germain":[12,4,2,1,0],"Strasbourg":[13,2,1,3,2],"Lorient":[12,3,1,1,1],"Stade Rennais":[13,6,6,6,5],"Brest":[12,4,3,3,2],"Paris FC":[13,3,3,3,3],"Le Mans":[13,2,1,3,2],"AS Monaco":[13,0,0,2,2],"Angers":[13,1,1,2,1],"Marseille":[13,4,3,4,3],"Nice":[13,2,2,4,3],"Lille":[12,2,2,0,0],"AJ Auxerre":[13,1,1,5,5],"Lens":[13,3,3,1,1],"Le Havre AC":[13,2,2,3,3],"SV Elversberg":[12,2,0,2,2],"VfB Stuttgart":[12,0,0,0,0],"Schalke 04":[12,0,0,2,2],"Borussia Dortmund":[12,0,0,1,0],"1. FC Union Berlin":[12,0,0,5,3],"Hamburg SV":[12,2,1,0,0],"FC Augsburg":[12,2,2,2,0],"FC Cologne":[12,1,0,1,0],"Eintracht Frankfurt":[12,1,0,3,1],"Werder Bremen":[12,3,3,2,1],"SC Freiburg":[12,2,1,1,1],"TSG Hoffenheim":[12,3,1,1,0],"Bayer Leverkusen":[12,2,2,1,1],"Borussia Mönchengladbach":[12,3,2,2,2],"RB Leipzig":[12,3,3,1,1],"Mainz":[12,1,0,4,3],"Bayern Munich":[12,2,1,0,0],"SC Paderborn 07":[12,2,2,1,1]};

window.mkPenT=function(card,hn,an,s,gh,ga){
 const V=window.PEN||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],p:a[1],s:a[2],pc:a[3],pcs:a[4],conv:a[1]?Math.round(a[2]/a[1]*100):null};});
 if(!rows.length)return;
 const got=rows.filter(o=>o.p>=2).slice().sort((a,b)=>b.p-a.p||b.s-a.s).slice(0,4);
 const con=rows.filter(o=>o.pc>=2).slice().sort((a,b)=>b.pc-a.pc||b.pcs-a.pcs).slice(0,4);
 const tbl=(list,label,c1,c2,f1,f2)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">${c1}</th><th style="white-space:nowrap">${c2}</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${f1(o)}</td><td dir="ltr">${f2(o)}</td></tr>`).join('')+'</table>';
 const pn=n=>n===1?'جزاء واحد':n===2?'جزاءين':n<=10?n+' جزاءات':n+' جزاء';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `أخد <b dir="ltr">${pn(o.p)}</b> في <b dir="ltr">${o.n}</b> ماتش وسجل <b dir="ltr">${o.s}</b> منهم، واتحسب عليه <b dir="ltr">${pn(o.pc)}</b> دخل منها <b dir="ltr">${o.pcs}</b>`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🎯 ضربات الجزاء: مين بياخدها ومين بيحوّلها',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b dir="ltr">180</b> ضربة جزاء (0.29 في الماتش)، دخل منهم <b dir="ltr">136</b> يعني <b>75.6%</b>، و<b dir="ltr">44</b> اتصدوا أو بره. الفرق اللي بتاخد جزاءات أكتر بتاخد فرص مجانية، والفرق اللي بتتحسب عليها أكتر بتدفع تمن أخطاء جوه المنطقة.</div>`+
  mline+
  tbl(got,'أكتر فرق بتاخد جزاءات:', 'جزاء له','سجل منها',o=>o.p,o=>o.s)+
  tbl(con,'أكتر فرق بيتحسب عليها جزاء:', 'جزاء عليه','دخل منها',o=>o.pc,o=>o.pcs)+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">برشلونة أخد <b dir="ltr">7</b> جزاءات في 14 ماتش (سجل 5) واتحسب عليه <b dir="ltr">0</b>. ستاد رينيه أخد <b dir="ltr">6</b> سجلهم كلهم، بس اتحسب عليه <b dir="ltr">6</b> برضه. ورايـو فاييكانو اتحسب عليه <b dir="ltr">5</b> جزاءات دخلوا كلهم، وما أخدش غير جزاء واحد في 12 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الجزاءات من أحداث ESPN الرسمية (keyEvents، من غير ركلات الترجيح). الجدولين للفرق اللي عندها 5 ماتشات على الأقل و2 جزاء على الأقل في الخانة (${rows.length} فريق إجمالاً). الأعداد صغيرة جداً (2 ل7 جزاء لكل فريق)، فجزاء واحد بيغير النسبة بشكل كبير.</div>`);
};

window.CTIME={"AS Roma":[11,12,17,50,0,33],"Monza":[13,29,31,38,21,10],"Frosinone":[13,23,30,35,22,13],"Torino":[11,19,5,37,26,32],"Napoli":[14,15,20,33,20,27],"Lecce":[11,17,53,6,24,18],"Cagliari":[12,17,29,35,0,35],"Atalanta":[11,24,29,46,4,21],"Sassuolo":[14,33,24,42,18,15],"Internazionale":[13,18,39,39,11,11],"Como":[13,11,64,36,0,0],"Lazio":[12,11,36,27,27,9],"Venezia":[13,23,17,35,22,26],"Udinese":[11,21,19,48,14,19],"Juventus":[14,15,27,20,27,27],"Genoa":[14,22,32,36,9,23],"Fiorentina":[12,24,33,33,17,17],"Parma":[12,21,10,33,29,29],"Bologna":[12,13,31,15,31,23],"AC Milan":[14,14,29,7,29,36],"Nottingham Forest":[14,18,6,56,11,28],"Brighton & Hove Albion":[14,10,60,10,10,20],"Newcastle United":[12,12,8,50,8,33],"Sunderland":[14,21,29,43,5,24],"Tottenham Hotspur":[13,12,17,25,42,17],"Fulham":[13,15,13,27,20,40],"Brentford":[14,13,31,31,15,23],"Arsenal":[13,11,9,73,9,9],"Aston Villa":[13,22,32,36,5,27],"Everton":[14,19,26,26,21,26],"Ipswich Town":[14,28,39,32,14,14],"Manchester City":[14,17,47,24,12,18],"Liverpool":[14,15,33,20,20,27],"Manchester United":[14,30,23,33,17,27],"Leeds United":[13,11,18,36,36,9],"AFC Bournemouth":[14,17,24,29,24,24],"Hull City":[14,14,29,21,36,14],"Coventry City":[12,23,26,35,17,22],"Chelsea":[13,22,18,41,14,27],"Crystal Palace":[14,35,26,40,3,31],"Real Sociedad":[14,32,16,25,31,28],"Real Madrid":[16,14,14,43,21,21],"Barcelona":[14,16,38,19,6,38],"Atlético Madrid":[16,20,10,50,15,25],"Villarreal":[13,17,6,47,24,24],"Sevilla":[13,20,25,30,25,20],"Málaga":[13,30,27,37,17,20],"Rayo Vallecano":[12,21,29,33,19,19],"Levante":[13,24,25,33,21,21],"Racing Santander":[15,35,26,37,14,23],"Deportivo":[13,21,33,33,10,24],"Osasuna":[11,21,24,29,24,24],"Elche":[13,22,32,23,18,27],"Getafe":[11,20,20,15,25,40],"Valencia":[15,21,29,24,10,38],"Celta Vigo":[12,15,20,33,20,27],"Real Betis":[13,21,14,33,29,24],"Athletic Club":[14,14,21,50,7,21],"Alavés":[14,20,10,50,20,20],"Espanyol":[15,16,44,0,12,44],"Troyes":[13,24,21,50,8,21],"Lyon":[12,11,27,18,27,27],"Toulouse":[12,18,28,28,17,28],"Paris Saint-Germain":[12,12,42,25,17,17],"Strasbourg":[13,26,12,38,15,35],"Lorient":[12,9,33,44,22,0],"Stade Rennais":[13,28,29,36,14,21],"Brest":[12,16,12,38,25,25],"Paris FC":[13,11,27,9,36,27],"Le Mans":[13,22,14,50,23,14],"AS Monaco":[13,14,29,50,14,7],"Angers":[13,30,23,37,17,23],"Marseille":[13,17,29,12,18,41],"Nice":[13,17,29,41,6,24],"Lille":[12,11,27,27,18,27],"AJ Auxerre":[13,28,21,32,21,25],"Lens":[13,19,21,42,11,26],"Le Havre AC":[13,28,32,32,14,21],"SV Elversberg":[12,26,15,23,27,35],"VfB Stuttgart":[12,22,23,27,23,27],"Schalke 04":[12,20,35,25,5,35],"Borussia Dortmund":[12,9,0,33,22,44],"1. FC Union Berlin":[12,30,27,23,23,27],"Hamburg SV":[12,25,24,32,20,24],"FC Augsburg":[12,21,24,24,24,29],"FC Cologne":[12,17,18,29,18,35],"Eintracht Frankfurt":[12,23,22,43,9,26],"Werder Bremen":[12,20,35,35,10,20],"SC Freiburg":[12,13,31,38,0,31],"TSG Hoffenheim":[12,23,26,30,17,26],"Bayer Leverkusen":[12,19,37,32,5,26],"Borussia Mönchengladbach":[12,32,28,16,12,44],"RB Leipzig":[12,19,32,37,11,21],"Mainz":[12,24,46,33,12,8],"Bayern Munich":[12,10,20,10,30,40],"SC Paderborn 07":[12,17,35,35,6,24]};

window.mkCTime=function(card,hn,an,s,gh,ga){
 const V=window.CTIME||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],g:a[1],f30:a[2],m60:a[3],m75:a[4],l15:a[5]};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.g>=12);
 const late=cand.slice().sort((a,b)=>b.l15-a.l15||b.g-a.g).slice(0,4);
 const early=cand.slice().sort((a,b)=>b.f30-a.f30||b.g-a.g).slice(0,4);
 const tbl=(list,label,col,val)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">${col}</th><th style="white-space:nowrap">أهداف عليه</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${val(o)}%</td><td dir="ltr">${o.g}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `دخل مرماه <b dir="ltr">${o.g}</b> هدف، <b dir="ltr">${o.l15}%</b> منهم بعد الدقيقة 75 و<b dir="ltr">${o.f30}%</b> في أول 30 دقيقة`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🕳️ مين بيسيب أهدافه في الآخر: توقيت الأهداف اللي بتدخل مرماه',
  `<div style="font-size:14px;line-height:1.95">نفس تقسيم كارت الأهداف بالظبط، بس على الأهداف اللي بتدخل مرمى كل فريق: <b dir="ltr">25.7%</b> في أول 30 دقيقة، <b dir="ltr">33.0%</b> من 30 ل60، <b dir="ltr">16.9%</b> من 60 ل75، و<b dir="ltr">24.5%</b> بعد 75. المتوسط واحد للكل، لكن اللي بيسيب أهدافه في الآخر غير اللي بتتدخل عليه بدري، وده بيفرق في إزاي بتقرا ماتشاته.</div>`+
  mline+
  tbl(late,'أكتر فرق بتستقبل في آخر ربع ساعة:','آخر ربع',o=>o.l15)+
  tbl(early,'أكتر فرق بتستقبل في أول 30 دقيقة:','أول 30',o=>o.f30)+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">إسبانيول أغرب حالة: <b dir="ltr">16</b> هدف دخلوا مرماه، <b dir="ltr">44%</b> منهم بعد 75 و<b dir="ltr">44%</b> في أول 30، يعني نص أهدافه عليه في الطرفين ومفيش وسط. ومونشنغلادباخ <b dir="ltr">32</b> هدف عليهم، <b dir="ltr">14</b> منهم بعد الدقيقة 75.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية (keyEvents، من غير ركلات الترجيح)، ودقيقة الهدف من ساعة الماتش. الجدولين للفرق اللي عندها 5 ماتشات و12 هدف عليهم على الأقل (${cand.length} فريق داخل الجدولين من ${rows.length}). 12 ل32 هدف لكل فريق، فالنسبة بتتحرك بهدف أو اتنين.</div>`);
};

window.DRAW={"Fulham":[13,7,1],"Aston Villa":[13,7,2],"Brentford":[14,7,0],"Le Mans":[13,6,1],"Everton":[14,6,1],"Hull City":[14,6,1],"Celta Vigo":[12,5,4],"Toulouse":[12,5,1],"Bayern Munich":[12,5,2],"Tottenham Hotspur":[13,5,2],"Leeds United":[13,5,2],"AS Monaco":[13,5,0],"Nottingham Forest":[14,5,2],"Manchester United":[14,5,0],"Athletic Club":[14,5,2],"Bologna":[12,4,1],"Newcastle United":[12,4,0],"Espanyol":[15,5,2],"Lorient":[12,4,2],"Lille":[12,4,0],"Schalke 04":[12,4,4],"1. FC Union Berlin":[12,4,1],"FC Cologne":[12,4,1],"Eintracht Frankfurt":[12,4,0],"Werder Bremen":[12,4,0],"SC Paderborn 07":[12,4,2],"Arsenal":[13,4,0],"Málaga":[13,4,1],"Levante":[13,4,2],"Deportivo":[13,4,1],"Elche":[13,4,2],"Napoli":[14,4,1],"Liverpool":[14,4,1],"AFC Bournemouth":[14,4,1],"Alavés":[14,4,2],"AS Roma":[11,3,1],"Torino":[11,3,0],"Atalanta":[11,3,0],"Udinese":[11,3,1],"Osasuna":[11,3,0],"Valencia":[15,4,2],"Lazio":[12,3,0],"Brest":[12,3,0],"Borussia Dortmund":[12,3,1],"FC Augsburg":[12,3,0],"SC Freiburg":[12,3,0],"Frosinone":[13,3,0],"Internazionale":[13,3,0],"Villarreal":[13,3,1],"Sevilla":[13,3,1],"Real Betis":[13,3,1],"Paris FC":[13,3,3],"AJ Auxerre":[13,3,0],"Sassuolo":[14,3,1],"Juventus":[14,3,0],"AC Milan":[14,3,0],"Brighton & Hove Albion":[14,3,2],"Sunderland":[14,3,2],"Ipswich Town":[14,3,0],"Manchester City":[14,3,0],"Getafe":[11,2,1],"Fiorentina":[12,2,0],"Parma":[12,2,1],"Lyon":[12,2,1],"Paris Saint-Germain":[12,2,0],"VfB Stuttgart":[12,2,1],"Borussia Mönchengladbach":[12,2,1],"Como":[13,2,1],"Troyes":[13,2,2],"Stade Rennais":[13,2,0],"Angers":[13,2,2],"Nice":[13,2,1],"Lens":[13,2,0],"Le Havre AC":[13,2,1],"Genoa":[14,2,0],"Crystal Palace":[14,2,1],"Racing Santander":[15,2,0],"Lecce":[11,1,0],"Monza":[13,1,0],"Cagliari":[12,1,0],"Venezia":[13,1,1],"Chelsea":[13,1,0],"Rayo Vallecano":[12,1,0],"Strasbourg":[13,1,0],"SV Elversberg":[12,1,1],"Hamburg SV":[12,1,1],"TSG Hoffenheim":[12,1,0],"Bayer Leverkusen":[12,1,0],"RB Leipzig":[12,1,0],"Mainz":[12,1,1],"Real Madrid":[16,1,0],"Atlético Madrid":[16,1,0],"Coventry City":[12,0,0],"Real Sociedad":[14,0,0],"Barcelona":[14,0,0],"Marseille":[13,0,0]};

window.mkDraw=function(card,hn,an,s,gh,ga){
 const V=window.DRAW||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],d:a[1],z:a[2],r:Math.round(a[1]/a[0]*100)};});
 if(!rows.length)return;
 const most=rows.slice().sort((a,b)=>b.d-a.d||b.r-a.r).slice(0,4);
 const few=rows.slice().sort((a,b)=>a.d-b.d||a.r-b.r).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تعادل</th><th style="white-space:nowrap">نسبة</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.d}</td><td dir="ltr">${o.r}%</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `تعادل في <b dir="ltr">${o.d}</b> من <b dir="ltr">${o.n}</b> ماتش (<b dir="ltr">${o.r}%</b>)، ومنهم <b dir="ltr">${o.z}</b> سلبية`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🤝 التعادل: مين بيخلص ماتشاته تعادل ومين ما بيعرفش يتعادل',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b dir="ltr">145</b> تعادل (<b>23.5%</b>)، منهم <b dir="ltr">39</b> سلبية من غير أهداف، يعني <b>6.3%</b> من كل الماتشات و<b>27%</b> من التعادلات. التعادل مش حظ متساوي بين الفرق: فيه فرق بتخلص نص ماتشاتها تعادل وفيه فرق ما بتتعادلش خالص.</div>`+
  mline+
  tbl(most,'أكتر فرق بتخلص تعادل:')+
  tbl(few,'أقل فرق بتتعادل:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">فولهام وأستون فيلا تعادلوا <b dir="ltr">7</b> مرات من <b dir="ltr">13</b> ماتش لكل واحد فيهم (<b dir="ltr">54%</b>). وعلى الناحية التانية برشلونة وريال سوسيداد ومارسيليا وكوفنتري ما تعادلوش ولا مرة، وريال مدريد تعادل مرة واحدة في <b dir="ltr">16</b> ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">النتايج من بيانات ESPN الرسمية للسامبل (617 ماتش، 5 دوريات). الجدولين للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق)، والعدد في كل خانة 5 ل16 ماتش، فتعادل واحد بيغير النسبة بشكل واضح.</div>`);
};

window.STREAK={"AS Roma":[11,7,10,2,1],"Monza":[13,9,1,1,5],"Frosinone":[13,4,4,1,2],"Torino":[11,6,3,0,2],"Napoli":[14,6,3,2,2],"Lecce":[11,2,2,1,2],"Cagliari":[12,3,3,1,3],"Atalanta":[11,4,4,1,4],"Sassuolo":[14,7,3,1,6],"Internazionale":[13,13,8,1,1],"Como":[13,4,5,2,1],"Lazio":[12,12,12,1,0],"Venezia":[13,2,2,1,5],"Udinese":[11,4,2,1,3],"Juventus":[14,6,3,2,1],"Genoa":[14,5,3,2,3],"Fiorentina":[12,8,2,0,3],"Parma":[12,3,2,2,4],"Bologna":[12,8,7,2,1],"AC Milan":[14,14,8,2,1],"Nottingham Forest":[14,2,3,1,3],"Brighton & Hove Albion":[14,7,5,4,2],"Newcastle United":[12,4,4,1,1],"Sunderland":[14,3,2,2,4],"Tottenham Hotspur":[13,4,4,2,2],"Fulham":[13,10,5,2,2],"Brentford":[14,9,6,2,1],"Arsenal":[13,9,9,4,1],"Aston Villa":[13,7,10,1,1],"Everton":[14,3,6,2,2],"Ipswich Town":[14,5,2,0,2],"Manchester City":[14,8,7,2,3],"Liverpool":[14,4,5,3,1],"Manchester United":[14,3,3,0,3],"Leeds United":[13,3,4,1,1],"AFC Bournemouth":[14,7,7,3,2],"Hull City":[14,4,4,3,1],"Coventry City":[12,3,1,1,4],"Chelsea":[13,4,2,1,3],"Crystal Palace":[14,5,2,1,7],"Real Sociedad":[14,8,4,1,4],"Real Madrid":[16,12,6,2,1],"Barcelona":[14,14,7,2,1],"Atlético Madrid":[16,12,7,3,2],"Villarreal":[13,4,2,1,2],"Sevilla":[13,9,4,2,3],"Málaga":[13,5,2,1,5],"Rayo Vallecano":[12,5,2,1,2],"Levante":[13,5,2,1,2],"Racing Santander":[15,4,3,0,2],"Deportivo":[13,3,3,1,2],"Osasuna":[11,8,4,1,3],"Elche":[13,4,4,3,2],"Getafe":[11,3,3,1,2],"Valencia":[15,3,3,1,4],"Celta Vigo":[12,3,5,2,3],"Real Betis":[13,7,4,2,1],"Athletic Club":[14,4,5,2,1],"Alavés":[14,4,4,2,2],"Espanyol":[15,8,5,4,2],"Troyes":[13,3,2,2,5],"Lyon":[12,4,5,2,1],"Toulouse":[12,5,6,2,1],"Paris Saint-Germain":[12,12,9,2,1],"Strasbourg":[13,6,3,0,4],"Lorient":[12,6,5,4,1],"Stade Rennais":[13,8,4,1,2],"Brest":[12,8,3,3,2],"Paris FC":[13,5,5,2,1],"Le Mans":[13,6,4,1,2],"AS Monaco":[13,6,6,2,1],"Angers":[13,3,2,2,5],"Marseille":[13,9,5,2,4],"Nice":[13,8,3,1,1],"Lille":[12,9,5,1,2],"AJ Auxerre":[13,9,2,1,3],"Lens":[13,5,3,0,2],"Le Havre AC":[13,3,1,1,8],"SV Elversberg":[12,3,2,1,3],"VfB Stuttgart":[12,3,4,2,2],"Schalke 04":[12,1,3,1,2],"Borussia Dortmund":[12,6,10,2,1],"1. FC Union Berlin":[12,3,4,2,4],"Hamburg SV":[12,3,3,1,3],"FC Augsburg":[12,12,3,2,2],"FC Cologne":[12,5,2,1,1],"Eintracht Frankfurt":[12,5,5,1,1],"Werder Bremen":[12,8,7,1,1],"SC Freiburg":[12,12,5,2,2],"TSG Hoffenheim":[12,7,2,1,2],"Bayer Leverkusen":[12,6,5,1,2],"Borussia Mönchengladbach":[12,4,2,1,6],"RB Leipzig":[12,8,5,2,1],"Mainz":[12,11,2,2,4],"Bayern Munich":[12,8,12,2,0],"SC Paderborn 07":[12,2,4,2,2]};

window.mkStreak=function(card,hn,an,s,gh,ga){
 const V=window.STREAK||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],sc:a[1],un:a[2],cs:a[3],lo:a[4]};});
 if(!rows.length)return;
 const sc=rows.slice().sort((a,b)=>b.sc-a.sc||b.un-a.un).slice(0,4);
 const lo=rows.slice().sort((a,b)=>b.lo-a.lo||a.un-b.un).slice(0,4);
 const tblA=`<div style="font-size:13px;margin-top:10px">أطول سلسلة تسجيل متتالي:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">سجل في</th><th style="white-space:nowrap">من غير خسارة</th></tr>`+
  sc.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.sc}/${o.n}</td><td dir="ltr">${o.un}</td></tr>`).join('')+'</table>';
 const tblB=`<div style="font-size:13px;margin-top:10px">أطول سلسلة خسارة متتالية:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">أطول خسارة</th><th style="white-space:nowrap">من أصل</th></tr>`+
  lo.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.lo}</td><td dir="ltr">${o.n}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `أطول سلسلة تسجيل عنده <b dir="ltr">${o.sc}</b> ماتش من <b dir="ltr">${o.n}</b>، وأطول سلسلة من غير خسارة <b dir="ltr">${o.un}</b>`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🔗 السلاسل: أطول سلسلة تسجيل وأطول سلسلة من غير خسارة',
  `<div style="font-size:14px;line-height:1.95">رتبت ماتشات كل فريق بالتاريخ وحسبت أطول سلسلة متتالية في السامبل. أطول سلسلة تسجيل متتالي: ميلان وبرشلونة سجلوا في كل ماتشاتهم الـ<b dir="ltr">14</b>، وإنتر <b dir="ltr">13</b> من <b dir="ltr">13</b>. وأطول سلسلة من غير خسارة: لاتسيو وبايرن <b dir="ltr">12</b> ماتش، يعني السامبل كله.</div>`+
  mline+
  tblA+
  tblB+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">على الناحية التانية لوهافر خسر <b dir="ltr">8</b> ماتشات ورا بعض من <b dir="ltr">13</b>، وكريستال بالاس <b dir="ltr">7</b> من <b dir="ltr">14</b>، وساسولو ومونشنغلادباخ <b dir="ltr">6</b> لكل واحد. وفريق زي مونزا سجل في <b dir="ltr">9</b> ماتشات متتالية بس خسر <b dir="ltr">5</b> ورا بعض في نفس السامبل، يعني فريقه متقلب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الترتيب بالتاريخ من بيانات ESPN، والسلسلة محسوبة جوه السامبل بس (5 ل16 ماتش لكل فريق)، فمش معناها سلسلة رسمية من أول الموسم. الجداول للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق).</div>`);
};

window.NARROW={"AS Roma":[11,7,1,1],"Monza":[13,3,1,5],"Frosinone":[13,6,1,2],"Torino":[11,2,2,4],"Napoli":[14,5,2,4],"Lecce":[11,4,2,3],"Cagliari":[12,4,4,3],"Atalanta":[11,3,3,3],"Sassuolo":[14,2,2,3],"Internazionale":[13,9,3,0],"Como":[13,8,2,0],"Lazio":[12,9,4,0],"Venezia":[13,3,3,3],"Udinese":[11,2,2,2],"Juventus":[14,7,1,1],"Genoa":[14,5,3,3],"Fiorentina":[12,3,0,4],"Parma":[12,2,1,4],"Bologna":[12,6,4,1],"AC Milan":[14,10,5,0],"Nottingham Forest":[14,3,2,3],"Brighton & Hove Albion":[14,7,1,2],"Newcastle United":[12,5,3,3],"Sunderland":[14,3,3,2],"Tottenham Hotspur":[13,4,0,2],"Fulham":[13,2,2,4],"Brentford":[14,5,0,1],"Arsenal":[13,8,5,0],"Aston Villa":[13,4,4,1],"Everton":[14,4,2,1],"Ipswich Town":[14,3,3,4],"Manchester City":[14,8,4,2],"Liverpool":[14,7,3,1],"Manchester United":[14,2,0,2],"Leeds United":[13,5,3,1],"AFC Bournemouth":[14,6,2,2],"Hull City":[14,5,2,3],"Coventry City":[12,4,2,3],"Chelsea":[13,6,2,3],"Crystal Palace":[14,2,1,4],"Real Sociedad":[14,6,5,3],"Real Madrid":[16,12,5,3],"Barcelona":[14,13,3,1],"Atlético Madrid":[16,11,5,3],"Villarreal":[13,5,2,5],"Sevilla":[13,6,3,0],"Málaga":[13,0,0,5],"Rayo Vallecano":[12,5,4,3],"Levante":[13,2,0,2],"Racing Santander":[15,6,5,3],"Deportivo":[13,4,3,3],"Osasuna":[11,3,1,1],"Elche":[13,2,0,4],"Getafe":[11,3,2,0],"Valencia":[15,4,3,4],"Celta Vigo":[12,2,1,2],"Real Betis":[13,7,5,1],"Athletic Club":[14,6,2,1],"Alavés":[14,5,2,4],"Espanyol":[15,4,2,5],"Troyes":[13,3,1,2],"Lyon":[12,7,3,1],"Toulouse":[12,4,2,0],"Paris Saint-Germain":[12,9,4,1],"Strasbourg":[13,4,1,3],"Lorient":[12,5,3,2],"Stade Rennais":[13,6,4,3],"Brest":[12,5,3,4],"Paris FC":[13,7,4,3],"Le Mans":[13,3,3,1],"AS Monaco":[13,6,4,1],"Angers":[13,2,0,2],"Marseille":[13,8,3,4],"Nice":[13,6,3,4],"Lille":[12,5,3,3],"AJ Auxerre":[13,3,2,1],"Lens":[13,5,2,6],"Le Havre AC":[13,1,1,5],"SV Elversberg":[12,5,3,4],"VfB Stuttgart":[12,4,1,4],"Schalke 04":[12,1,0,4],"Borussia Dortmund":[12,8,6,1],"1. FC Union Berlin":[12,1,1,2],"Hamburg SV":[12,5,4,1],"FC Augsburg":[12,5,0,3],"FC Cologne":[12,3,2,3],"Eintracht Frankfurt":[12,5,3,1],"Werder Bremen":[12,5,2,2],"SC Freiburg":[12,7,4,1],"TSG Hoffenheim":[12,4,3,4],"Bayer Leverkusen":[12,8,4,1],"Borussia Mönchengladbach":[12,1,1,5],"RB Leipzig":[12,7,0,0],"Mainz":[12,5,3,3],"Bayern Munich":[12,7,3,0],"SC Paderborn 07":[12,3,1,2]};

window.mkNarrow=function(card,hn,an,s,gh,ga){
 const V=window.NARROW||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],w:a[1],w1:a[2],l1:a[3],p:a[1]?Math.round(a[2]/a[1]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.w>=4);
 const many=cand.slice().sort((a,b)=>b.w1-a.w1||b.p-a.p).slice(0,4);
 const big=cand.slice().sort((a,b)=>(b.w-b.w1)-(a.w-a.w1)||b.w-a.w).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">انتصارات</th><th style="white-space:nowrap">بفارق هدف</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.w}</td><td dir="ltr">${o.w1} (${o.p}%)</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `كسب <b dir="ltr">${o.w}</b> ماتشات، <b dir="ltr">${o.w1}</b> منهم بفارق هدف واحد (<b dir="ltr">${o.p}%</b>)، وخسر <b dir="ltr">${o.l1}</b> بفارق هدف`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('😬 الانتصارات بالمليم: مين بيكسب بفارق هدف ومين بيكتسح',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">472</b> انتصار، <b dir="ltr">230</b> منهم بفارق هدف واحد يعني <b>48.7%</b>. يعني نص الانتصارات في السامبل جت بفارق هدف، والفرق اللي بتكسب بفارق كبير غير اللي بتعرف تخلص الماتش بفارق هدف، وده بيفرق في توقع النتيجة.</div>`+
  mline+
  tbl(many,'أكتر فرق بتكسب بفارق هدف واحد:')+
  tbl(big,'أكتر فرق بتكسب بفارق كبير:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">برشلونة كسب <b dir="ltr">13</b> ماتش، <b dir="ltr">10</b> منهم بفارق هدفين أو أكتر. ولايبزيج <b dir="ltr">7</b> انتصارات كلهم بفارق كبير، ما كسبش ولا ماتش بفارق هدف. وعلى الناحية التانية أستون فيلا كسب <b dir="ltr">4</b> ماتشات كلهم بفارق هدف واحد، وكالياري <b dir="ltr">4</b> من <b dir="ltr">4</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">النتايج من بيانات ESPN الرسمية للسامبل (617 ماتش). الجدولين للفرق اللي عندها 4 انتصارات على الأقل (${cand.length} فريق من ${rows.length}). عدد الانتصارات لكل فريق 4 ل11، فنسبة الفريق اللي عنده 4 انتصارات بتتحرك بانتصار واحد.</div>`);
};

window.LCARD={"AS Roma":[11,21,7],"Monza":[13,23,7],"Frosinone":[13,27,6],"Torino":[11,14,2],"Napoli":[14,16,7],"Lecce":[11,21,6],"Cagliari":[12,22,9],"Atalanta":[11,16,8],"Sassuolo":[14,21,7],"Internazionale":[13,18,4],"Como":[13,13,4],"Lazio":[12,15,6],"Venezia":[13,29,8],"Udinese":[11,16,4],"Juventus":[14,17,3],"Genoa":[14,26,12],"Fiorentina":[12,23,7],"Parma":[12,21,7],"Bologna":[12,24,6],"AC Milan":[14,23,10],"Nottingham Forest":[14,31,12],"Brighton & Hove Albion":[14,36,10],"Newcastle United":[12,38,13],"Sunderland":[14,32,10],"Tottenham Hotspur":[13,25,7],"Fulham":[13,27,9],"Brentford":[14,29,13],"Arsenal":[13,23,10],"Aston Villa":[13,29,10],"Everton":[14,27,11],"Ipswich Town":[14,28,9],"Manchester City":[14,20,11],"Liverpool":[14,35,9],"Manchester United":[14,31,14],"Leeds United":[13,24,6],"AFC Bournemouth":[14,35,13],"Hull City":[14,40,7],"Coventry City":[12,12,4],"Chelsea":[13,28,10],"Crystal Palace":[14,29,12],"Real Sociedad":[14,30,6],"Real Madrid":[16,36,16],"Barcelona":[14,26,10],"Atlético Madrid":[16,35,16],"Villarreal":[13,37,18],"Sevilla":[13,41,20],"Málaga":[13,29,10],"Rayo Vallecano":[12,31,14],"Levante":[13,20,10],"Racing Santander":[15,36,10],"Deportivo":[13,26,14],"Osasuna":[11,30,11],"Elche":[13,32,13],"Getafe":[11,34,9],"Valencia":[15,37,12],"Celta Vigo":[12,22,9],"Real Betis":[13,28,14],"Athletic Club":[14,34,13],"Alavés":[14,33,10],"Espanyol":[15,45,23],"Troyes":[13,21,8],"Lyon":[12,18,8],"Toulouse":[12,25,7],"Paris Saint-Germain":[12,12,6],"Strasbourg":[13,23,7],"Lorient":[12,15,5],"Stade Rennais":[13,29,8],"Brest":[12,17,4],"Paris FC":[13,31,11],"Le Mans":[13,33,13],"AS Monaco":[13,23,6],"Angers":[13,21,8],"Marseille":[13,21,13],"Nice":[13,29,14],"Lille":[12,25,11],"AJ Auxerre":[13,30,9],"Lens":[13,26,10],"Le Havre AC":[13,23,10],"SV Elversberg":[12,19,8],"VfB Stuttgart":[12,19,4],"Schalke 04":[12,18,10],"Borussia Dortmund":[12,24,10],"1. FC Union Berlin":[12,30,8],"Hamburg SV":[12,22,8],"FC Augsburg":[12,19,3],"FC Cologne":[12,27,11],"Eintracht Frankfurt":[12,25,10],"Werder Bremen":[12,22,5],"SC Freiburg":[12,25,8],"TSG Hoffenheim":[12,22,9],"Bayer Leverkusen":[12,25,9],"Borussia Mönchengladbach":[12,34,13],"RB Leipzig":[12,13,1],"Mainz":[12,28,14],"Bayern Munich":[12,13,4],"SC Paderborn 07":[12,14,5]};

window.mkLCard=function(card,hn,an,s,gh,ga){
 const V=window.LCARD||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],c:a[1],l:a[2],p:a[1]?Math.round(a[2]/a[1]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.c>=10);
 const hi=cand.slice().sort((a,b)=>b.p-a.p||b.l-a.l).slice(0,4);
 const lo=cand.slice().sort((a,b)=>a.p-b.p||a.l-b.l).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">كروت</th><th style="white-space:nowrap">بعد 75</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.c}</td><td dir="ltr">${o.l} (${o.p}%)</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `أخد <b dir="ltr">${o.c}</b> كارت في <b dir="ltr">${o.n}</b> ماتش، <b dir="ltr">${o.l}</b> منهم بعد الدقيقة 75 (<b dir="ltr">${o.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🟨 الكروت المتأخرة: مين بيفقد أعصابه في آخر ربع ساعة',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">2,448</b> كارت (أصفر وأحمر)، <b dir="ltr">886</b> منهم طلعوا بعد الدقيقة 75، يعني <b>36.2%</b> من كل الكروت في آخر ربع ساعة. الوقت ده فيه تعب وقرارات متسرعة، والفرق بتختلف فيه بشكل واضح.</div>`+
  mline+
  tbl(hi,'أكتر فرق بتاخد كروت متأخرة:')+
  tbl(lo,'أقل فرق بتاخد كروت متأخرة:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">مارسيليا أخد <b dir="ltr">13</b> كارت بعد الدقيقة 75 من <b dir="ltr">21</b> (<b dir="ltr">62%</b>)، وإسبانيول <b dir="ltr">23</b> من <b dir="ltr">45</b>. وعلى الناحية التانية لايبزيج كارت واحد بس بعد 75 من <b dir="ltr">13</b> كارت، وتورينو <b dir="ltr">2</b> من <b dir="ltr">14</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت من أحداث ESPN الرسمية (keyEvents، أصفر وأحمر)، ودقيقة الكارت من ساعة الماتش. الجدولين للفرق اللي عندها 5 ماتشات و10 كروت على الأقل (${cand.length} فريق من ${rows.length}). 10 ل45 كارت لكل فريق، فالنسبة بتتحرك بكارت أو اتنين.</div>`);
};

window.HT2={"Villarreal":[13,10,6],"Espanyol":[15,10,7],"Hamburg SV":[12,8,4],"Torino":[11,7,5],"Getafe":[11,7,7],"Alavés":[14,9,5],"Venezia":[13,8,8],"Fulham":[13,8,6],"Deportivo":[13,8,5],"Real Betis":[13,8,7],"Valencia":[15,9,8],"Parma":[12,7,7],"Lorient":[12,7,6],"Napoli":[14,8,7],"Nottingham Forest":[14,8,6],"Sunderland":[14,8,6],"Everton":[14,8,6],"Atlético Madrid":[16,9,7],"Chelsea":[13,7,5],"Sassuolo":[14,7,5],"Bologna":[12,6,4],"Manchester United":[14,7,5],"Real Sociedad":[14,7,5],"Celta Vigo":[12,6,5],"Athletic Club":[14,7,7],"Borussia Dortmund":[12,6,6],"1. FC Union Berlin":[12,6,4],"Eintracht Frankfurt":[12,6,2],"Borussia Mönchengladbach":[12,6,2],"Racing Santander":[15,7,2],"Tottenham Hotspur":[13,6,6],"Arsenal":[13,6,4],"Leeds United":[13,6,5],"Sevilla":[13,6,5],"Levante":[13,6,4],"Elche":[13,6,6],"Paris FC":[13,6,6],"Angers":[13,6,3],"Marseille":[13,6,5],"Real Madrid":[16,7,5],"Juventus":[14,6,5],"Hull City":[14,6,5],"Cagliari":[12,5,3],"Coventry City":[12,5,4],"Toulouse":[12,5,4],"SV Elversberg":[12,5,5],"VfB Stuttgart":[12,5,3],"Schalke 04":[12,5,4],"FC Cologne":[12,5,3],"Werder Bremen":[12,5,3],"SC Freiburg":[12,5,2],"Monza":[13,5,2],"Internazionale":[13,5,3],"Aston Villa":[13,5,3],"Le Mans":[13,5,3],"Nice":[13,5,3],"AJ Auxerre":[13,5,3],"AC Milan":[14,5,5],"Liverpool":[14,5,3],"Fiorentina":[12,4,2],"Newcastle United":[12,4,4],"Lyon":[12,4,3],"TSG Hoffenheim":[12,4,2],"SC Paderborn 07":[12,4,3],"Troyes":[13,4,3],"Strasbourg":[13,4,3],"Stade Rennais":[13,4,1],"AS Monaco":[13,4,2],"Lens":[13,4,2],"Le Havre AC":[13,4,3],"Brighton & Hove Albion":[14,4,4],"Brentford":[14,4,2],"Ipswich Town":[14,4,1],"AFC Bournemouth":[14,4,2],"Crystal Palace":[14,4,3],"AS Roma":[11,3,3],"Atalanta":[11,3,2],"Udinese":[11,3,3],"Lazio":[12,3,2],"Rayo Vallecano":[12,3,2],"Bayer Leverkusen":[12,3,1],"RB Leipzig":[12,3,1],"Mainz":[12,3,1],"Bayern Munich":[12,3,2],"Málaga":[13,3,3],"Genoa":[14,3,2],"Manchester City":[14,3,2],"Lecce":[11,2,2],"Osasuna":[11,2,2],"Brest":[12,2,0],"Lille":[12,2,1],"FC Augsburg":[12,2,2],"Frosinone":[13,2,2],"Como":[13,2,2],"Barcelona":[14,2,0],"Paris Saint-Germain":[12,1,1]};

window.mkHT2=function(card,hn,an,s,gh,ga){
 const V=window.HT2||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],d:a[1],z:a[2],p:Math.round(a[1]/a[0]*100)};});
 if(!rows.length)return;
 const hi=rows.slice().sort((a,b)=>b.p-a.p||b.z-a.z).slice(0,4);
 const lo=rows.slice().sort((a,b)=>a.p-b.p||a.z-b.z).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تعادل نص</th><th style="white-space:nowrap">0-0 نص</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.d}/${o.n} (${o.p}%)</td><td dir="ltr">${o.z}</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `خلص نص الماتش تعادل في <b dir="ltr">${o.d}</b> من <b dir="ltr">${o.n}</b> ماتش (<b dir="ltr">${o.p}%</b>)، ومنهم <b dir="ltr">${o.z}</b> سلبية 0-0`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⏸️ الشوط الأول: مين بيخلص نص الماتش تعادل',
  `<div style="font-size:14px;line-height:1.95">في 617 ماتش: <b dir="ltr">250</b> ماتش كانوا تعادل في نص الماتش (<b>40.5%</b>)، و<b dir="ltr">178</b> منهم كانوا <b dir="ltr">0-0</b> (<b>28.8%</b>). يعني الشوط الأول بيتقفل في أكتر من تلت الماتشات، وفيه فرق نص ماتشاتها بتخلص سلبية في الشوط الأول وفيه فرق بتفتح بدري.</div>`+
  mline+
  tbl(hi,'أكتر فرق بتخلص نص الماتش تعادل:')+
  tbl(lo,'أقل فرق بتتعادل في نص الماتش:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">فياريال خلص نص الماتش تعادل في <b dir="ltr">10</b> من <b dir="ltr">13</b> (<b dir="ltr">77%</b>)، و<b dir="ltr">6</b> منهم سلبية. وإسبانيول <b dir="ltr">10</b> من <b dir="ltr">15</b>. وعلى الناحية التانية سان جيرمان تعادل في نص الماتش مرة واحدة بس من <b dir="ltr">12</b>، وبرشلونة <b dir="ltr">2</b> من <b dir="ltr">14</b> وما كانش 0-0 ولا مرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">نتايج الشوط الأول من بيانات ESPN الرسمية (linescores). الجدولين للفرق اللي عندها 5 ماتشات على الأقل (${rows.length} فريق). 5 ل15 ماتش لكل فريق، فماتش واحد بيغير النسبة بدرجة أو اتنين.</div>`);
};

window.HTCB={"AS Roma":[11,2,1,6,5],"Monza":[13,5,0,3,2],"Frosinone":[13,5,1,6,4],"Torino":[11,2,1,2,1],"Napoli":[14,3,1,3,1],"Lecce":[11,6,0,3,3],"Cagliari":[12,5,0,2,1],"Atalanta":[11,4,1,4,2],"Sassuolo":[14,5,0,2,0],"Internazionale":[13,3,2,5,4],"Como":[13,5,2,6,6],"Lazio":[12,1,1,8,6],"Venezia":[13,5,1,0,0],"Udinese":[11,5,1,3,2],"Juventus":[14,4,1,4,4],"Genoa":[14,6,1,5,5],"Fiorentina":[12,6,1,2,2],"Parma":[12,3,1,2,2],"Bologna":[12,2,2,4,2],"AC Milan":[14,1,1,8,7],"Nottingham Forest":[14,3,0,3,2],"Brighton & Hove Albion":[14,4,1,6,6],"Newcastle United":[12,4,2,4,3],"Sunderland":[14,4,0,2,2],"Tottenham Hotspur":[13,3,1,4,3],"Fulham":[13,1,1,4,1],"Brentford":[14,4,3,6,4],"Arsenal":[13,2,1,5,3],"Aston Villa":[13,3,2,5,3],"Everton":[14,3,1,3,2],"Ipswich Town":[14,8,1,2,1],"Manchester City":[14,5,2,6,5],"Liverpool":[14,5,3,4,4],"Manchester United":[14,5,0,2,1],"Leeds United":[13,4,2,3,2],"AFC Bournemouth":[14,2,0,8,5],"Hull City":[14,3,1,5,3],"Coventry City":[12,5,0,2,2],"Chelsea":[13,3,1,3,3],"Crystal Palace":[14,8,1,2,1],"Real Sociedad":[14,3,0,4,4],"Real Madrid":[16,2,1,7,7],"Barcelona":[14,2,1,10,10],"Atlético Madrid":[16,1,0,6,5],"Villarreal":[13,2,1,1,0],"Sevilla":[13,3,1,4,3],"Málaga":[13,8,2,2,0],"Rayo Vallecano":[12,5,1,4,3],"Levante":[13,5,0,2,1],"Racing Santander":[15,6,2,2,2],"Deportivo":[13,4,2,1,1],"Osasuna":[11,4,0,5,3],"Elche":[13,5,0,2,2],"Getafe":[11,4,1,0,0],"Valencia":[15,4,0,2,1],"Celta Vigo":[12,3,0,3,1],"Real Betis":[13,2,1,3,2],"Athletic Club":[14,2,0,5,5],"Alavés":[14,2,1,3,3],"Espanyol":[15,2,0,3,2],"Troyes":[13,7,0,2,2],"Lyon":[12,2,0,6,6],"Toulouse":[12,4,2,3,2],"Paris Saint-Germain":[12,3,3,8,7],"Strasbourg":[13,5,1,4,3],"Lorient":[12,3,0,2,1],"Stade Rennais":[13,4,0,5,4],"Brest":[12,2,0,8,5],"Paris FC":[13,1,0,6,5],"Le Mans":[13,5,2,3,2],"AS Monaco":[13,4,3,5,3],"Angers":[13,6,0,1,1],"Marseille":[13,2,0,5,4],"Nice":[13,4,1,4,4],"Lille":[12,5,2,5,3],"AJ Auxerre":[13,5,1,3,1],"Lens":[13,5,3,4,3],"Le Havre AC":[13,8,0,1,1],"SV Elversberg":[12,3,1,4,4],"VfB Stuttgart":[12,3,0,4,4],"Schalke 04":[12,6,0,1,1],"Borussia Dortmund":[12,2,2,4,3],"1. FC Union Berlin":[12,4,1,2,0],"Hamburg SV":[12,3,0,1,1],"FC Augsburg":[12,4,2,6,3],"FC Cologne":[12,5,2,2,1],"Eintracht Frankfurt":[12,1,0,5,2],"Werder Bremen":[12,5,3,2,2],"SC Freiburg":[12,3,2,4,3],"TSG Hoffenheim":[12,3,0,5,3],"Bayer Leverkusen":[12,4,2,5,4],"Borussia Mönchengladbach":[12,4,0,2,0],"RB Leipzig":[12,4,1,5,5],"Mainz":[12,6,1,3,3],"Bayern Munich":[12,1,1,8,7],"SC Paderborn 07":[12,5,0,3,2]};

window.mkHTCB=function(card,hn,an,s,gh,ga){
 const V=window.HTCB||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],tr:a[1],cb:a[2],ld:a[3],lw:a[4],p:a[1]?Math.round(a[2]/a[1]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.tr>=4);
 const best=cand.slice().sort((a,b)=>b.p-a.p||b.cb-a.cb).slice(0,4);
 const none=cand.filter(o=>o.cb===0).sort((a,b)=>b.tr-a.tr).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">متأخر في نص</th><th style="white-space:nowrap">رجع</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.tr}</td><td dir="ltr">${o.cb} (${o.p}%)</td></tr>`).join('')+'</table>';
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `متأخر في نص الماتش في <b dir="ltr">${o.tr}</b> من <b dir="ltr">${o.n}</b> ماتش، ورجع بنقطة أو أكتر في <b dir="ltr">${o.cb}</b> منهم (<b dir="ltr">${o.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🔁 المتأخر في نص الماتش: مين بيرجع ومين بيسيب',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">367</b> مرة فريق كان متأخر في نص الماتش، ورجع بنقطة أو أكتر في <b dir="ltr">92</b> منهم يعني <b>25.1%</b>. وفي نفس الوقت <b dir="ltr">367</b> مرة فريق كان متقدم في نص الماتش وكسب <b dir="ltr">275</b> منهم (<b>74.9%</b>). يعني اللي بيخلص الشوط الأول متقدم بيكمل غالباً، واللي متأخر بيرجع في ربع الحالات بس.</div>`+
  mline+
  tbl(best,'أكتر فرق بترجع بعد تأخرها في نص الماتش:')+
  tbl(none,'فرق ما رجعتش ولا مرة بعد تأخرها في نص الماتش:')+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">برينتفورد وموناكو رجعوا في <b dir="ltr">3</b> من <b dir="ltr">4</b>، وليفربول ولانس وفيردر <b dir="ltr">3</b> من <b dir="ltr">5</b>. وعلى الناحية التانية لوهافر كان متأخر <b dir="ltr">8</b> مرات وما رجعش ولا مرة، وتروا <b dir="ltr">7</b> مرات وليتشي وأنجيه <b dir="ltr">6</b> مرات برضه صفر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">نتيجة نص الماتش من بيانات ESPN (linescores) والنتيجة النهائية من النتيجة الرسمية. الجدولين للفرق اللي عندها 5 ماتشات و4 مرات تأخر في نص الماتش على الأقل (${cand.length} فريق من ${rows.length}). الأعداد صغيرة (4 ل8 مرات لكل فريق)، فمرة واحدة بتغير النسبة بشكل كبير.</div>`);
};

window.LEAD2={"1. FC Union Berlin":[12,0,0,0],"AC Milan":[14,8,8,0],"AFC Bournemouth":[14,6,5,1],"AJ Auxerre":[13,1,1,0],"AS Monaco":[13,3,2,1],"AS Roma":[11,7,6,1],"Alavés":[14,4,4,0],"Angers":[13,2,2,0],"Arsenal":[13,3,3,0],"Aston Villa":[13,2,1,1],"Atalanta":[11,2,1,1],"Athletic Club":[14,5,5,0],"Atlético Madrid":[16,9,8,1],"Barcelona":[14,11,11,0],"Bayer Leverkusen":[12,6,6,0],"Bayern Munich":[12,5,5,0],"Bologna":[12,3,3,0],"Borussia Dortmund":[12,4,3,1],"Borussia Mönchengladbach":[12,3,1,2],"Brentford":[14,5,5,0],"Brest":[12,3,3,0],"Brighton & Hove Albion":[14,6,6,0],"Cagliari":[12,0,0,0],"Celta Vigo":[12,2,2,0],"Chelsea":[13,5,5,0],"Como":[13,6,6,0],"Coventry City":[12,2,2,0],"Crystal Palace":[14,2,1,1],"Deportivo":[13,1,1,0],"Eintracht Frankfurt":[12,3,2,1],"Elche":[13,2,2,0],"Espanyol":[15,2,2,0],"Everton":[14,2,2,0],"FC Augsburg":[12,6,5,1],"FC Cologne":[12,1,1,0],"Fiorentina":[12,3,3,0],"Frosinone":[13,7,6,1],"Fulham":[13,0,0,0],"Genoa":[14,4,4,0],"Getafe":[11,1,1,0],"Hamburg SV":[12,2,2,0],"Hull City":[14,4,4,0],"Internazionale":[13,7,6,1],"Ipswich Town":[14,0,0,0],"Juventus":[14,6,6,0],"Lazio":[12,8,7,1],"Le Havre AC":[13,0,0,0],"Le Mans":[13,2,1,1],"Lecce":[11,3,3,0],"Leeds United":[13,2,2,0],"Lens":[13,4,4,0],"Levante":[13,2,2,0],"Lille":[12,3,2,1],"Liverpool":[14,4,4,0],"Lorient":[12,3,2,1],"Lyon":[12,5,5,0],"Mainz":[12,3,3,0],"Manchester City":[14,5,5,0],"Manchester United":[14,2,2,0],"Marseille":[13,7,6,1],"Monza":[13,3,3,0],"Málaga":[13,0,0,0],"Napoli":[14,5,3,2],"Newcastle United":[12,4,4,0],"Nice":[13,4,4,0],"Nottingham Forest":[14,2,2,0],"Osasuna":[11,2,2,0],"Paris FC":[13,4,4,0],"Paris Saint-Germain":[12,6,6,0],"Parma":[12,1,1,0],"RB Leipzig":[12,7,7,0],"Racing Santander":[15,4,3,1],"Rayo Vallecano":[12,3,3,0],"Real Betis":[13,4,4,0],"Real Madrid":[16,8,8,0],"Real Sociedad":[14,2,2,0],"SC Freiburg":[12,4,3,1],"SC Paderborn 07":[12,3,2,1],"SV Elversberg":[12,4,4,0],"Sassuolo":[14,0,0,0],"Schalke 04":[12,1,1,0],"Sevilla":[13,3,3,0],"Stade Rennais":[13,6,5,1],"Strasbourg":[13,3,3,0],"Sunderland":[14,0,0,0],"TSG Hoffenheim":[12,3,2,1],"Torino":[11,1,1,0],"Tottenham Hotspur":[13,4,4,0],"Toulouse":[12,4,4,0],"Troyes":[13,3,3,0],"Udinese":[11,1,1,0],"Valencia":[15,1,1,0],"Venezia":[13,0,0,0],"VfB Stuttgart":[12,3,3,0],"Villarreal":[13,4,3,1],"Werder Bremen":[12,4,4,0]};

window.L2DROP=[["Atlético Madrid","5-6","Real Betis","31'"],["Borussia Mönchengladbach","3-4","SV Elversberg","56'"],["FC Augsburg","2-3","Werder Bremen","58'"],["Marseille","2-3","Le Mans","40'"],["Napoli","2-3","Internazionale","53'"],["TSG Hoffenheim","2-3","Borussia Dortmund","54'"],["Villarreal","2-3","Barcelona","7'"]];

window.mkLEAD2=function(card,hn,an,s,gh,ga){
 const V=window.LEAD2||{}; const D=window.L2DROP||[];
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],l2:a[1],hd:a[2],dp:a[3]};});
 if(!rows.length)return;
 const never=rows.filter(o=>o.dp===0&&o.l2>=4).sort((a,b)=>b.l2-a.l2).slice(0,4);
 const cand=rows.filter(o=>o.l2>=4);
 const bestTbl=`<div style="font-size:13px;margin-top:10px">فرق ما ضيّعتش تقدم بهدفين ولا مرة:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تقدم بهدفين</th><th style="white-space:nowrap">حافظ</th></tr>`+
  never.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.l2}</td><td dir="ltr">${o.hd} (100%)</td></tr>`).join('')+`</table>`;
 const dropTbl=`<div style="font-size:13px;margin-top:10px">الـ7 ماتشات اللي التقدم بهدفين فيها اتقلب خسارة:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">النتيجة</th><th>الخصم</th></tr>`+
  D.map(o=>`<tr><td style="overflow-wrap:anywhere"><bdi>${o[0]}</bdi></td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td style="overflow-wrap:anywhere"><bdi>${o[2]}</bdi></td></tr>`).join('')+`</table>`;
 const tm=`<div style="font-size:13px;margin-top:10px">إمتى جالهم التقدم بهدفين:</div>`+
  `<table><tr><th>وقت التقدم بهدفين</th><th style="white-space:nowrap">حالات</th><th style="white-space:nowrap">ضيّعوا</th></tr>`+
  [['أول 45 دقيقة',144,18],['من 46 لـ70',110,6],['بعد الدقيقة 70',76,3]].map(r=>`<tr><td>${r[0]}</td><td dir="ltr">${r[1]}</td><td dir="ltr">${r[2]} (${(r[2]/r[1]*100).toFixed(1)}%)</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `كان متقدم بهدفين في <b dir="ltr">${o.l2}</b> من <b dir="ltr">${o.n}</b> ماتش، وحافظ على الفوز في <b dir="ltr">${o.hd}</b> منهم`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'عمره ما كان متقدم بهدفين'}; و<b>${an}</b> ${one(an)||'عمره ما كان متقدم بهدفين'}.</div>`;
 card('🧱 التقدم بهدفين: مين بيحافظ عليه ومين بيضيّعه',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">330</b> مرة فريق كان متقدم بهدفين أو أكتر في أي لحظة من الماتش: كسب <b dir="ltr">303</b> منهم يعني <b>91.8%</b>، وضيّع النقاط في <b dir="ltr">27</b> حالة (<b dir="ltr">20</b> تعادل و<b dir="ltr">7</b> خسارة). يعني التقدم بهدفين شبه مقفول، بس فيه <b dir="ltr">27</b> مرة اتفتح.</div>`+
  tm+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">كل ما التقدم بهدفين يجي بدري كل ما يضيع أكتر: <b>12.5%</b> لما يجي في الشوط الأول مقابل <b>3.9%</b> لما يجي بعد الدقيقة 70.</div>`+
  bestTbl+
  dropTbl+
  mline+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">من الـ27: تعادلات زي <bdi>Internazionale</bdi> 4-4 <bdi>Atalanta</bdi> و<bdi>Frosinone</bdi> 4-4 <bdi>Internazionale</bdi> و<bdi>Aston Villa</bdi> 4-4 <bdi>Manchester United</bdi>، وخسائر زي <bdi>Atlético Madrid</bdi> 5-6 <bdi>Real Betis</bdi> و<bdi>Napoli</bdi> 2-3 <bdi>Internazionale</bdi>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">ترتيب الأهداف وتوقيتها من keyEvents بتاعة ESPN، والنتيجة النهائية من النتيجة الرسمية. 617 ماتش. الجدولين للفرق اللي عندها 4 مرات تقدم بهدفين على الأقل (${cand.length} فريق من ${rows.length})، و${rows.filter(o=>o.dp===0&&o.l2>=4).length} فريق منهم ما ضيّعوش ولا مرة. الأعداد لكل فريق صغيرة (4 لـ11 مرة)، فالجدول للاستدلال مش للحكم.</div>`);
};

window.QUICK={"1. FC Union Berlin":[30,2,8],"AC Milan":[14,1,5],"AFC Bournemouth":[17,2,5],"AJ Auxerre":[28,5,14],"AS Monaco":[14,1,9],"AS Roma":[12,3,9],"Alavés":[20,3,15],"Angers":[30,2,11],"Arsenal":[11,2,7],"Aston Villa":[22,4,10],"Atalanta":[24,5,12],"Athletic Club":[14,1,8],"Atlético Madrid":[20,2,10],"Barcelona":[16,5,12],"Bayer Leverkusen":[19,2,14],"Bayern Munich":[10,3,7],"Bologna":[13,0,6],"Borussia Dortmund":[9,1,4],"Borussia Mönchengladbach":[32,2,10],"Brentford":[13,2,7],"Brest":[16,5,9],"Brighton & Hove Albion":[10,1,5],"Cagliari":[17,0,3],"Celta Vigo":[15,1,5],"Chelsea":[22,1,9],"Como":[11,2,5],"Coventry City":[23,0,5],"Crystal Palace":[35,4,15],"Deportivo":[21,3,12],"Eintracht Frankfurt":[23,5,8],"Elche":[22,2,9],"Espanyol":[16,1,8],"Everton":[19,3,7],"FC Augsburg":[21,2,12],"FC Cologne":[17,3,11],"Fiorentina":[24,3,10],"Frosinone":[23,4,11],"Fulham":[15,4,6],"Genoa":[22,0,5],"Getafe":[20,0,1],"Hamburg SV":[25,1,5],"Hull City":[14,2,7],"Internazionale":[18,5,15],"Ipswich Town":[28,5,20],"Juventus":[15,1,6],"Lazio":[11,3,6],"Le Havre AC":[28,3,14],"Le Mans":[22,1,8],"Lecce":[17,3,7],"Leeds United":[11,1,4],"Lens":[19,3,11],"Levante":[24,1,12],"Lille":[11,0,6],"Liverpool":[15,0,6],"Lorient":[9,0,5],"Lyon":[11,1,5],"Mainz":[24,5,23],"Manchester City":[17,3,11],"Manchester United":[30,2,9],"Marseille":[17,3,6],"Monza":[29,3,13],"Málaga":[30,5,12],"Napoli":[15,2,5],"Newcastle United":[12,2,4],"Nice":[17,2,9],"Nottingham Forest":[18,1,4],"Osasuna":[21,3,7],"Paris FC":[11,3,6],"Paris Saint-Germain":[12,4,9],"Parma":[21,2,7],"RB Leipzig":[19,4,14],"Racing Santander":[35,3,12],"Rayo Vallecano":[21,0,6],"Real Betis":[21,5,12],"Real Madrid":[14,4,13],"Real Sociedad":[32,6,15],"SC Freiburg":[13,0,6],"SC Paderborn 07":[17,0,3],"SV Elversberg":[26,4,10],"Sassuolo":[33,7,16],"Schalke 04":[20,3,9],"Sevilla":[20,1,11],"Stade Rennais":[28,3,16],"Strasbourg":[26,2,7],"Sunderland":[21,3,10],"TSG Hoffenheim":[23,2,7],"Torino":[19,0,10],"Tottenham Hotspur":[12,1,5],"Toulouse":[18,4,7],"Troyes":[24,3,11],"Udinese":[21,2,7],"Valencia":[21,2,7],"Venezia":[23,2,8],"VfB Stuttgart":[22,3,12],"Villarreal":[17,1,8],"Werder Bremen":[20,4,15]};

window.mkQUICK=function(card,hn,an,s,gh,ga){
 const V=window.QUICK||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,cd:a[0],f:a[1],any:a[2],p:a[0]?Math.round(a[1]/a[0]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.cd>=20);
 const fast=cand.slice().sort((a,b)=>b.p-a.p||b.f-a.f).slice(0,4);
 const slow=cand.slice().sort((a,b)=>a.p-b.p||a.any-b.any).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">استقبل</th><th style="white-space:nowrap">رد في 10 دقايق</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.cd}</td><td dir="ltr">${o.f} (${o.p}%)</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `استقبل <b dir="ltr">${o.cd}</b> هدف، ورد في 10 دقايق في <b dir="ltr">${o.f}</b> منهم (<b dir="ltr">${o.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⚡ الرد السريع: مين بيرد على الهدف في 10 دقايق',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">1878</b> هدف اتسجل، صاحب المرمى رد بهدف في أول 10 دقايق في <b dir="ltr">231</b> منهم يعني <b>12.3%</b> بس. والرد جه قبل ما الخصم يسجل تاني في <b dir="ltr">858</b> حالة (<b>45.7%</b>). يعني الهدف مش بيرجّع الماتش على طول: أقل من نص الحالات الفريق بيسجل قبل الخصم، والرد السريع في 10 دقايق حاجة نادرة.</div>`+
  tbl(fast,'أسرع فرق في الرد على الهدف (10 دقايق):')+
  tbl(slow,'فرق بترد ببطء أو ما بتردش:')+
  mline+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">ريال بيتيس وفريق فرانكفورت ردوا في 10 دقايق في <b dir="ltr">5</b> من <b dir="ltr">21</b> و<b dir="ltr">23</b>، وساسولو وأتالانتا وماينز <b dir="ltr">5</b> لـ<b dir="ltr">7</b> من <b dir="ltr">24</b> لـ<b dir="ltr">33</b>. وعلى الناحية التانية خيتافي استقبل <b dir="ltr">20</b> هدف ورد في <b dir="ltr">1</b> بس قبل ما الخصم يسجل تاني، وجنوى وكوفنتري ورايو فاييكانو صفر رد سريع.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف وترتيبها من keyEvents بتاعة ESPN. "رد في 10 دقايق" = الفريق سجل هدف في أول 10 دقايق بعد ما استقبل، و"قبل ما الخصم يسجل تاني" = الفريق سجل الهدف اللي بعده. 617 ماتش، 1878 هدف. الجدولين للفرق اللي استقبلت 20 هدف على الأقل (${cand.length} فريق من ${rows.length})، والأعداد صغيرة نسبيًا.</div>`);
};

window.mkL90=function(card,hn,an,s,gh,ga){
 const V=window.L90||{}; const F=window.L90F||[];
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[3],g:a[0],st45:a[1],st90:a[2],p:a[0]?Math.round(a[2]/a[0]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.n>=10);
 const best=cand.slice().sort((a,b)=>b.st90-a.st90||b.p-a.p).slice(0,5);
 const flipTbl=`<div style="font-size:13px;margin-top:10px">نماذج من ${F.length} ماتش نتيجتها اتغيرت بهدف في الوقت بدل الضائع:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">النتيجة</th><th>الخصم</th></tr>`+
  F.slice(0,6).map(o=>`<tr><td style="overflow-wrap:anywhere"><bdi>${o[0]}</bdi></td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td style="overflow-wrap:anywhere"><bdi>${o[2]}</bdi></td></tr>`).join('')+`</table>`;
 const tbl=`<div style="font-size:13px;margin-top:10px">أكتر فرق بتسجل في الوقت بدل الضائع:</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">أهداف 90+</th><th style="white-space:nowrap">من إجمالي</th></tr>`+
  best.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.st90}</td><td dir="ltr">${o.g} (${o.p}%)</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';const pl=n=>n===1?'هدف':(n===2?'هدفين':'أهداف');if(!o.st90)return `ما سجلش ولا هدف في الوقت بدل الضائع من <b dir="ltr">${o.g}</b> هدف`;return `سجل <b dir="ltr">${o.st90}</b> ${pl(o.st90)} في الوقت بدل الضائع من <b dir="ltr">${o.g}</b> هدف (<b dir="ltr">${o.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⏱️ الوقت بدل الضائع: مين بينقذ نفسه في الدقايق الأخيرة',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">1878</b> هدف في السامبل، <b dir="ltr">150</b> منهم اتسجلوا بعد الدقيقة 90 يعني <b>8.0%</b>، وفيه <b dir="ltr">44</b> هدف كمان في الوقت بدل الضائع بتاع الشوط الأول. والأهم: <b dir="ltr">49</b> ماتش من <b dir="ltr">617</b> (7.9%) نتيجتهم اتغيرت بسبب هدف في الوقت بدل الضائع.</div>`+
  tbl+
  flipTbl+
  mline+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">رين سجل <b dir="ltr">6</b> أهداف في 90+ من <b dir="ltr">28</b>، وإنتر وإبسويتش وألافيس وماينز <b dir="ltr">5</b> لكل واحد. وريال مدريد <b dir="ltr">4</b> من <b dir="ltr">39</b> وروما <b dir="ltr">4</b> من <b dir="ltr">30</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">التوقيت من keyEvents بتاعة ESPN، والنتيجة النهائية من النتيجة الرسمية. 617 ماتش و1878 هدف. الجدول للفرق اللي لعبت 10 ماتشات على الأقل (${cand.length} فريق من ${rows.length}). "الوقت بدل الضائع" = الدقيقة 90 أو أكتر، و45+ للشوط الأول.</div>`);
 if(window.mkREC)window.mkREC(card,hn,an,s,gh,ga);
 if(window.mkSC)window.mkSC(card,hn,an,s,gh,ga);
};

window.mkEARLY=function(card,hn,an,s,gh,ga){
 const V=window.EARLY||{};
 const rows=Object.keys(V).map(k=>{const a=V[k];return {k:k,n:a[0],e:a[1],p:a[0]?Math.round(a[1]/a[0]*100):0};});
 if(!rows.length)return;
 const cand=rows.filter(o=>o.n>=10);
 const most=cand.slice().sort((a,b)=>b.e-a.e||b.p-a.p).slice(0,4);
 const none=cand.filter(o=>o.e===0).sort((a,b)=>b.n-a.n).slice(0,4);
 const tbl=(list,label)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">أهداف أول 10</th><th style="white-space:nowrap">من ماتشات</th></tr>`+
  list.map(o=>`<tr${(o.k===hn||o.k===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.k}</bdi></td><td dir="ltr">${o.e}</td><td dir="ltr">${o.n} (${o.p}%)</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.k===k);if(!o)return '';return `سجل في أول 10 دقايق في <b dir="ltr">${o.e}</b> من <b dir="ltr">${o.n}</b> ماتش (<b dir="ltr">${o.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 const tm=`<table><tr><th>دقيقة أول هدف</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">كسب صاحب الهدف</th></tr>`+
  [['أول 10 دقايق',138,98],['11 لـ30',209,134],['31 لـ45',92,59],['بعد الشوط الأول',139,106]].map(r=>`<tr><td>${r[0]}</td><td dir="ltr">${r[1]}</td><td dir="ltr">${r[2]} (${(r[2]/r[1]*100).toFixed(1)}%)</td></tr>`).join('')+`</table>`;
 card('⚡ الهدف المبكر: توقيت أول هدف بيفرق في النتيجة؟',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">578</b> ماتش فيهم أهداف، الفريق اللي سجل الأول كسب في <b>68.7%</b> منهم. بس التوقيت بيفرق: لما أول هدف جه في أول 10 دقايق كسب في <b>71.0%</b>، ولما جه بين 11 و45 كسب في <b>64.1%</b>، ولما جه بعد الشوط الأول كسب في <b>76.3%</b>. يعني الهدف المبكر بيدي أفضلية واضحة، لكن الهدف المتأخر أقوى لأنه بيسب مساحة أقل للرد.</div>`+
  `<div style="font-size:13px;margin-top:10px">كسب صاحب أول هدف حسب توقيته:</div>`+
  tm+
  tbl(most,'أكتر فرق بتسجل في أول 10 دقايق:')+
  tbl(none,'فرق ما سجلتش في أول 10 دقايق ولا مرة:')+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">التوقيت والترتيب من keyEvents بتاعة ESPN، والنتيجة النهائية من النتيجة الرسمية. 617 ماتش، منهم 578 فيهم هدف واحد على الأقل و39 سلبية. الجداول للفرق اللي لعبت 10 ماتشات على الأقل (${cand.length} فريق من ${rows.length}). الأعداد صغيرة لكل فريق، فالنِسَب للاستدلال مش للحكم.</div>`);
};

window.mkREC=function(card,hn,an,s,gh,ga){
 const R=window.REC||{};
 if(!R.top)return;
 const rows=(list,extra)=>`<table><tr><th>الفريق</th><th style="white-space:nowrap">النتيجة</th><th>الخصم</th></tr>`+
  list.map(o=>`<tr${(o[0]===hn||o[0]===an||o[2]===hn||o[2]===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o[0]}</bdi></td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td style="overflow-wrap:anywhere"><bdi>${o[2]}</bdi></td></tr>`).join('')+`</table>`;
 const fm=o=>`<bdi>${o[0]}</bdi> <span dir="ltr" style="white-space:nowrap">${o[1]}</span> <bdi>${o[2]}</bdi>`;
 const tot=gh+ga;
 const mline=(!isFinite(gh)||!isFinite(ga))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">الماتش ده فيه <b dir="ltr">${tot}</b> ${tot===1?'هدف':(tot===2?'هدفين':'أهداف')}${Math.abs(gh-ga)>=3?' وفارق <b dir="ltr">'+Math.abs(gh-ga)+'</b> أهداف، يعني داخل في قايمة الفروق الكبيرة':''}.</div>`;
 card('🏆 الأرقام القياسية: أعلى النتائج وأكبر فوز في السامبل',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${R.n}</b> ماتش: <b dir="ltr">${R.n7}</b> ماتش فيهم 7 أهداف أو أكتر، و<b dir="ltr">${R.n4}</b> ماتش انتهوا بفارق 4 أهداف أو أكتر، و<b dir="ltr">${R.n5}</b> بفارق 5 أو أكتر. يعني الماتشات اللي بتتحول لضرب عددها مش قليل زي ما الناس فاكرة.</div>`+
  `<div style="font-size:13px;margin-top:10px">أعلى نتائج من ناحية عدد الأهداف:</div>`+
  rows(R.top)+
  `<div style="font-size:13px;margin-top:10px">أكبر فروق فوز:</div>`+
  rows(R.big)+
  mline+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">أعلى نتيجة في السامبل: ${fm(R.top[0])} بـ<b dir="ltr">${R.top[0][3]}</b> هدف، وبعدها ${fm(R.top[1])} و${fm(R.top[2])}. وأكبر فارق: ${fm(R.big[0])} و${fm(R.big[1])}.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل الأرقام من النتيجة الرسمية عند ESPN لـ617 ماتش في 5 دوريات. ده مش كل ماتشات الموسم، فممكن تكون فيه نتائج أكبر برة السامبل.</div>`);
};

window.mkSC=function(card,hn,an,s,gh,ga){
 const L=window.SC||[]; const T=window.SCT||{};
 if(!L.length)return;
 const top=L.slice(0,6);
 const tbl=`<table><tr><th>اللاعب</th><th>الفريق</th><th style="white-space:nowrap">أهداف</th></tr>`+
  top.map(o=>`<tr${(o[1]===hn||o[1]===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o[0]}</bdi></td><td style="overflow-wrap:anywhere"><bdi>${o[1]}</bdi></td><td dir="ltr">${o[2]}</td></tr>`).join('')+`</table>`;
 const best=t=>{const r=L.filter(o=>o[1]===t).sort((a,b)=>b[2]-a[2])[0];if(!r)return null;return {n:r[0],g:r[2],tot:T[t]||0,p:T[t]?Math.round(r[2]/T[t]*100):0};};
 const one=t=>{const b=best(t);if(!b)return '';return `هدافه <bdi>${b.n}</bdi> بـ<b dir="ltr">${b.g}</b> ${b.g===1?'هدف':(b.g===2?'هدفين':'أهداف')} من <b dir="ltr">${b.tot}</b> للفريق (<b dir="ltr">${b.p}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${hn}</b> ${one(hn)||'مفيش لاعب عنده 4 أهداف'}; و<b>${an}</b> ${one(an)||'مفيش لاعب عنده 4 أهداف'}.</div>`;
 card('👟 هدافو السامبل: مين أكتر واحد بيسجل',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">617</b> ماتش اتسجل <b dir="ltr">1878</b> هدف على <b dir="ltr">895</b> لاعب مختلف. الهداف الأول <bdi>Raphinha</bdi> بـ<b dir="ltr">18</b> هدف، وبعده <bdi>Kylian Mbappé</bdi> <b dir="ltr">14</b> و<bdi>Patrik Schick</bdi> <b dir="ltr">13</b>. فيه <b dir="ltr">79</b> لاعب عندهم 5 أهداف أو أكتر، يعني الأهداف مش موزعة على شوية ناس بس.</div>`+
  `<div style="font-size:13px;margin-top:10px">أعلى 6 هدافين:</div>`+
  tbl+
  mline+
  `<div style="font-size:14px;line-height:1.95;margin-top:10px">أغرب اسم في القايمة <bdi>Yassir Zabiri</bdi> بتاع <bdi>Racing Santander</bdi> بـ<b dir="ltr">12</b> هدف، وأقل أسماء متوقعة زي <bdi>Gustavo Varela</bdi> بتاع <bdi>Monza</bdi> بـ<b dir="ltr">10</b>. و<bdi>Lamine Yamal</bdi> عنده <b dir="ltr">10</b> لبرشلونة، يعني برشلونة عندها اتنين في القايمة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف واللاعبين من keyEvents بتاعة ESPN للسامبل (617 ماتش، 1878 هدف). الأهداف العكسية مش محسوبة على أي لاعب. القايمة للاعبين اللي عندهم 4 أهداف أو أكتر (${L.length} لاعب)، والموسم لسه مكملش فالأرقام هتتغير.</div>`);
};
