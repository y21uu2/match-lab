/* Match Lab cards3.js — v322: the 19-21 December round sample expanded to 36 matches.
   Kept in its own small file because cards2.js is now too large for the GitHub web editor. */

/* --- corrected round cards (36 matches, 117 goals, 4 leagues) --- */
window.CARD314A={n:36,g:117,gpm:3.25,base:3.0,hw:19,hp:52.8,dp:16.7,ap:30.6,bh:43.8,bd:24.1,ba:32.1};
window.mkR2G314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314A;if(!D)return;
 card('⚽ جولات 19-21 ديسمبر: 3.25 هدف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 19 و20 و21 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش مقابل <b dir="ltr">${D.base}</b> في سامبل الـ274.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>الجولات</th><th>سامبل 274</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق مش في الأهداف بس — الأرض كسبت <b dir="ltr">${D.hw}</b> من <b dir="ltr">${D.n}</b> (52.8% مقابل 43.8%)، والتعادل نزل لـ16.7%. تلات جولات مش كفاية للحكم على اتجاه، بس النسبة لسه أعلى من السامبل الكبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 36 ماتش مكتمل (17 من 19 ديسمبر + 15 من 20 ديسمبر + 4 من 21 ديسمبر) في 4 دوريات — الدوري الفرنسي مفيش له ماتشات في الفترة دي. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD314B={n:36,cards:4.86,fouls:21.39,cbase:4.12,fbase:22.4};
window.mkR2C314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314B;if(!D)return;
 card('🟨 الجولات: 4.86 كارت على 21.4 خطأ',
  `<table><tr><th></th><th>الجولات</th><th>سامبل 274</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.cbase}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.fbase}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى كروت (4.86 مقابل 4.12) على أخطاء أقل (21.4 مقابل 22.4) — نفس نمط جولة 19 ديسمبر لوحدها. الحكام بيطلعوا كروت أسرع في الجولات المتوترة، والجولات دي فيهم ماتشات قمة كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 36 ماتش (19-21 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر.</div>`);
};
window.CARD314C={n:36,zz:0,bs:5.5,open:100.0};
window.mkR2ZZ314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314C;if(!D)return;
 card('😴 صفر 0-0 في 36 ماتش',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش في الجولات دي، مفيش ولا ماتش 0-0 — مقابل <b dir="ltr">${D.bs}%</b> في سامبل الـ274 (15 ماتش من 274).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">احتمال إن 36 ماتش تعدي من غير 0-0 لو الاحتمال 5.5% هو حوالي 13% — يعني ممكن يحصل، بس مش مستحيل. ومع 3.25 هدف في الماتش، الجولات دي كانت مفتوحة فعلًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 36 ماتش (19-21 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD314D={n:36,shots:28.78,sot:10.33,bshots:29.0,bsot:9.3,h2:54.7};
window.mkR2S314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314D;if(!D)return;
 card('🎯 الجولات: 28.8 تسديدة للماتش',
  `<div style="font-size:14px;line-height:1.95">متوسط التسديد في الجولات <b dir="ltr">${D.shots}</b> للماتش و<b dir="ltr">${D.sot}</b> على المرمى — قريب جدًا من سامبل الـ274 (<b dir="ltr">${D.bshots}</b> و<b dir="ltr">${D.bsot}</b>).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأهداف أعلى (3.25 مقابل 3.0) بس التسديد مش أعلى — يعني الجولات دي الكفاءة كانت أحسن، مش حجم الفرص. وده متسق مع <b dir="ltr">${D.h2}%</b> من الأهداف في الشوط التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 36 ماتش (19-21 ديسمبر 2026)، من أحداث ESPN الرسمية (تسديدات على المرمى وبرا ومتصدية). الأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.CARD315E={n:36,rows:[["2-1",7],["2-0",6],["3-0",4],["4-1",3],["1-1",3],["2-2",3]]};
window.mkR2SC315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('📋 أشهر نتايج جولات 19-21 ديسمبر',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">2-1 أشهر نتيجة في الـ36 ماتش (7 مرات)، وبعدها 2-0 (6) و3-0 (4). 2-1 و2-0 مع بعض = 13 ماتش من 36 — الجولات دي كانت مفتوحة بس مش عبثية، وده متسق مع 3.25 هدف في الماتش و<strong>صفر 0-0</strong>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 36 ماتش (19-21 ديسمبر 2026، 4 دوريات)، من نتايج ESPN الرسمية. 36 ماتش سامبل صغير للنسب.</div>`);
};

/* --- new cards: what the round says that the season sample doesn't --- */
window.CARD322A={n:36,dec:30,less:6,pct:20.0};
window.mkR2LESS322=function(card,hn,an,s,gh,ga){
 const D=window.CARD322A;if(!D)return;
 card('🎯 الجولة: 6 انتصارات بتسديد أقل',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.dec}</b> ماتش محسوم في الجولة، <b dir="ltr">${D.less}</b> منهم الفريق اللي كسب سدّد <b>أقل</b> من اللي خسر — <b dir="ltr">${D.pct}%</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني في ماتش من كل 5، الكسبان مكانش الأكتر تسديدًا. اللي بيفرق مش الكمية، هي جودة الفرصة والتنفيذ: نفس الحكاية اللي بتتكرر في السامبل الكبير، وهنا ظاهرة في جولة واحدة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 36 ماتش مكتمل (19-21 ديسمبر 2026، 4 دوريات — الدوري الفرنسي مفيش له ماتشات)، من أحداث ESPN الرسمية بعد إزالة المكرر.</div>`);
};
window.CARD322B={n:36,cs:14,slots:72,pct:19.4,zz:0};
window.mkR2CS322=function(card,hn,an,s,gh,ga){
 const D=window.CARD322B;if(!D)return;
 card('🧱 الجولة: 14 كلين شيت ومفيش 0-0',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.cs}</b> شبكة نظيفة من <b dir="ltr">${D.slots}</b> (<b dir="ltr">${D.pct}%</b>) في الـ36 ماتش، و<b>صفر</b> ماتش 0-0.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">14 كلين شيت مع 117 هدف معناها إن الأهداف اتوزعت على ماتشات مفتوحة، مش إن الدفاعات كانت مسيطرة. وولا ماتش خلص سلبي — نسبة 0-0 في السامبل الكبير 5.5%، فغيابها في 36 ماتش مش مفاجأة بس لسه ملاحظ.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 36 ماتش (19-21 ديسمبر 2026)، من نتايج وأحداث ESPN الرسمية. الكلين شيت = الفريق استقبل صفر، مش شرط يفوز.</div>`);
};
window.CARD322C={cnt:5,rows:[["Rayo Vallecano","Málaga","0-1","3-2"],["Athletic Club","Real Betis","0-1","2-1"],["Sassuolo","Parma","0-1","4-1"],["Bologna","Fiorentina","0-1","3-1"],["FC Augsburg","SC Paderborn 07","0-1","3-2"]]};
window.mkR2CB322=function(card,hn,an,s,gh,ga){
 const D=window.CARD322C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🔁 الجولة: 5 فرق رجعت من تأخر الاستراحة',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.cnt}</b> فرق كانت خسرانة بعد الشوط الأول وكسبت الماتش في الجولة.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>الخصم</th><th>بعد الأول</th><th>النهاية</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كلهم كانوا متأخرين 0-1، وكلهم كسبوا في التاني. الشوط التاني في الجولة دي كان بيقلب الماتشات — 55% من أهدافها جت بعده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 36 ماتش (19-21 ديسمبر 2026)، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للفريق المسجل.</div>`);
};
window.CARD322D={n:36,g:117,g1:49,g2:64,pct:54.7,base:59.8};
window.mkR2H2322=function(card,hn,an,s,gh,ga){
 const D=window.CARD322D;if(!D)return;
 card('⏱️ الجولة: 55% من الأهداف في الشوط التاني',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g2}</b> من <b dir="ltr">${D.g}</b> هدف جت بعد الاستراحة — <b dir="ltr">${D.pct}%</b> مقابل <b dir="ltr">${D.g1}</b> في الأول.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">النسبة أقل شوية من السامبل الكبير (59.8%)، بس الاتجاه واحد: الشوط التاني فيه أهداف أكتر. الفرق 15 هدف — مش حاجة تعتمد عليها في ماتش واحد، بس على مستوى جولة كاملة بتتكرر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 36 ماتش، 117 هدف (19-21 ديسمبر 2026)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للأحداث.</div>`);
};
window.CARD322E={rows:[["1. FC Union Berlin","1-5","TSG Hoffenheim"],["Brighton & Hove Albion","4-0","Ipswich Town"],["Sevilla","4-0","Racing Santander"],["Brentford","1-4","Newcastle United"]],top:[["TSG Hoffenheim",5],["Newcastle United",4],["Brighton & Hove Albion",4],["Sevilla",4],["Sassuolo",4]]};
window.mkR2BIG322=function(card,hn,an,s,gh,ga){
 const D=window.CARD322E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🏆 الجولة: هوفنهايم 5 أهداف و1-5 في برلين',
  `<div style="font-size:13px;line-height:1.9">أكبر نتايج الجولة (36 ماتش، 19-21 ديسمبر):</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا في الجولة:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هوفنهايم سجل 5 في ماتش واحد (1-5 في برلين) وبقى أكتر فريق تهديفًا في الجولة. الأربعة اللي بعديه سجلوا 4 لكل واحد — منهم نيوكاسل اللي سجل 4 بره أرضه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 36 ماتش (19-21 ديسمبر 2026، 4 دوريات)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkR2LESS322','mkR2CS322','mkR2CB322','mkR2H2322','mkR2BIG322');

/* ===== v323: possession, passing and saves across the 274-match league sample ===== */
window.CARD323A={n:96,c:0.379,rows:[["Barcelona",68.0,100],["Bayern Munich",66.8,53],["Como",66.0,67],["Strasbourg",64.8,33],["Hull City",30.1,72],["Sunderland",31.2,44]]};
window.mkPOSPTS323=function(card,hn,an,s,gh,ga){
 const D=window.CARD323A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}%</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🧭 الاستحواذ والنقاط: الارتباط 0.38 بس',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> فريق لعبوا 5 ماتشات على الأقل، الارتباط بين متوسط الاستحواذ ونسبة النقاط <b dir="ltr">${D.c}</b> — علاقة موجودة بس ضعيفة.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استحواذ</th><th>٪ النقاط</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">برشلونة 68% استحواذ وكل النقاط، وبايرن 66.8% و53% بس، وستراسبورغ 64.8% و33%. وفي المقابل هال سيتي بـ30% استحواذ و72% من النقاط. الاستحواذ مؤشر على إنك مسيطر، مش على إنك بتكسب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، فرق لعبت 5 ماتشات أو أكتر بس. من إحصائيات ESPN الرسمية. الارتباط بيرسون محسوب على متوسطات الفرق. الرقم تقدير محسوب.</div>`);
};
window.CARD323B={n:96,c:0.407,rows:[["Barcelona",708,3.67],["Internazionale",621,3.4],["Bayer Leverkusen",631,2.8],["Paris Saint-Germain",749,2.17],["Paris FC",671,1.67]]};
window.mkPASSGOAL323=function(card,hn,an,s,gh,ga){
 const D=window.CARD323B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 التمرير بيجيب أهداف؟ الارتباط 0.41',
  `<table><tr><th>الفريق</th><th>تمريرات/ماتش</th><th>أهداف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">باريس سان جيرمان أكتر فريق بيمرر (749) وبيسجل 2.17 بس، وباريس إف سي 671 تمريرة و1.67 هدف. برشلونة 708 و3.67، وإنتر 621 و3.4. الارتباط <b dir="ltr">${D.c}</b>: التمرير بيبني السيطرة، بس مش هو اللي بيحط الكورة في الشبكة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق لعبوا 5+ ماتشات. من إحصائيات ESPN الرسمية (إجمالي التمريرات والأهداف).</div>`);
};
window.CARD323C={n:96,c:-0.479,rows:[["Hull City",5.67,30.1],["Borussia Mönchengladbach",5.4,36.1],["Marseille",5.17,53.7],["Real Madrid",1.86,60.1],["Como",1.5,66.0],["Stade Rennais",1.4,57.8]]};
window.mkSAVEPOS323=function(card,hn,an,s,gh,ga){
 const D=window.CARD323C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🧤 الإنقاذ والاستحواذ: ارتباط سالب -0.48',
  `<div style="font-size:14px;line-height:1.95">كل ما الفريق بيستحوذ أقل، حارسه بيشتغل أكتر — الارتباط <b dir="ltr">${D.c}</b>، وهو أقوى ارتباط في السامبل بين الاستحواذ وأي حاجة تانية.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>إنقاذ/ماتش</th><th>استحواذ</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هال سيتي 5.67 إنقاذ في الماتش باستحواذ 30%، وريال مدريد 1.86 باستحواذ 60%. الإنقاذ العالي مش علامة على حارس عظيم بالضرورة — في الغالب هو علامة على دفاع بيسمح بفرص كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق (5+ ماتشات). الإنقاذات والاستحواذ من إحصائيات ESPN الرسمية.</div>`);
};
window.CARD323D={n:96,med:318,rows:[["Hull City",149,1.67],["Frosinone",165,2.17],["Alavés",167,2.0],["Napoli",1086,0.5],["Elche",1099,0.5]]};
window.mkPPG323=function(card,hn,an,s,gh,ga){
 const D=window.CARD323D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 كام تمريرة لكل هدف؟ من 149 لـ1099',
  `<div style="font-size:14px;line-height:1.95">متوسط السامبل <b dir="ltr">${D.med}</b> تمريرة لكل هدف. أقل فريق <b dir="ltr">149</b> وأكترهم <b dir="ltr">1099</b> — فرق سبع مرات.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تمريرة/هدف</th><th>أهداف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هال سيتي بيسجل بهدف كل 149 تمريرة (كورة مباشرة)، ونابولي وإلتشي محتاجين أكتر من 1000 تمريرة للهدف الواحد — سيطرة من غير حسم. الرقم مش بيقول مين أحسن، بس بيقول إزاي كل فريق بيوصل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق لعبوا 5+ ماتشات. التمريرات من إحصاءات ESPN. الأهداف العكسية محسوبة للفريق المستفيد.</div>`);
};
window.CARD323E={rows:[["20-29%",26,26.9,26.9],["30-39%",99,35.4,20.2],["40-49%",146,39.0,25.3],["50-59%",150,34.7,27.3],["60-69%",99,44.4,20.2],["70%+",27,48.1,25.9]]};
window.mkPOSBUCK323=function(card,hn,an,s,gh,ga){
 const D=window.CARD323E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🧭 الاستحواذ: النص منطقة ميتة',
  `<table><tr><th>الاستحواذ</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">العلاقة مش خط مستقيم: 40-49% استحواذ بيكسب 39%، و50-59% بينزل لـ34.7% قبل ما يطلع تاني لـ44.4% عند 60-69%. الفريق اللي في النص (بيستحوذ شوية زيادة بس مش مسيطر) أسوأ من اللي بيسيب الكورة ويضرب. الاستحواذ بيفرق لما يكون كامل، مش نص.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، 548 حالة فريق-ماتش. من إحصائيات ESPN الرسمية. الخانات سامبلات صغيرة (26 و27 حالة في الطرفين) فالنسب فيها تقلب.</div>`);
};
window.MLNEXT.push('mkPOSPTS323','mkPASSGOAL323','mkSAVEPOS323','mkPPG323','mkPOSBUCK323');

/* ===== v324: a second-tier sample — 497 matches across 7 leagues, 1 Nov – 21 Dec 2026 ===== */
window.CARD324A={n:497,g:1431,gpm:2.88,base:3.0,lg:[["eng.2",108,2.72,45.4],["esp.2",84,2.64,45.2],["ger.2",57,3.02,50.9],["ita.2",85,2.73,47.1],["ned.1",56,3.45,37.5],["por.1",48,2.81,39.6],["tur.1",59,3.1,47.5]]};
window.mkD2G324=function(card,hn,an,s,gh,ga){
 const D=window.CARD324A;if(!D)return;
 const rows=D.lg.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🅱️ الدرجة التانية: 2.88 هدف في 497 ماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 7 دوريات (إنجليزي تاني، إسباني تاني، إيطالي تاني، ألماني تاني، هولندي، برتغالي، تركي) من 1 نوفمبر لـ21 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش مقابل <b dir="ltr">${D.base}</b> في الدوريات الخمسة الكبيرة.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>هدف/ماتش</th><th>فوز الأرض</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفروق بين الدوريات نفسها أكبر من الفرق بين الدرجة التانية والكبار: الهولندي 3.45 هدف في الماتش والإسباني التاني 2.64. يعني «الدرجة التانية» مش أسلوب واحد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش مكتمل، 7 دوريات، 1 نوفمبر–21 ديسمبر 2026، من نتايج ESPN الرسمية. إحصاءات الأحداث (تسديد/أخطاء/ركنيات) في الدوريات دي ناقصة عند ESPN، فالكروت دي مبنية على النتايج والأهداف بس. الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD324B={n:497,hw:224,dr:135,aw:138,hp:45.1,dp:27.2,ap:27.8,bh:43.8,bd:24.1,ba:32.1};
window.mkD2DRAW324=function(card,hn,an,s,gh,ga){
 const D=window.CARD324B;if(!D)return;
 card('🅱️ الدرجة التانية بتتعادل أكتر: 27.2%',
  `<table><tr><th></th><th>الدرجة التانية</th><th>الخمسة الكبار</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التعادل <b dir="ltr">${D.dp}%</b> مقابل 24.1% في الكبار — 135 تعادل من 497. وميزة الأرض شبه واحدة (45.1% مقابل 43.8%)، والضيف بيكسب أقل (27.8% مقابل 32.1%). الفرق الحقيقي إن الماتشات بتقفل أكتر، مش إن الأرض بقت أقوى.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات، 1 نوفمبر–21 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD324C={n:497,rows:[["1-0",82,16.5],["2-1",68,13.7],["1-1",64,12.9],["2-0",56,11.3],["3-1",36,7.2],["2-2",34,6.8]],zz:29,zzp:5.8,three:266,threep:53.5};
window.mkD2SC324=function(card,hn,an,s,gh,ga){
 const D=window.CARD324C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🅱️ أشهر نتيجة في الدرجة التانية: 1-0',
  `<table><tr><th>النتيجة</th><th>مرات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-0 أشهر نتيجة (82 مرة، 16.5%)، و0-0 في <b dir="ltr">${D.zz}</b> ماتش بس (<b dir="ltr">${D.zzp}%</b>). ومع كده <b dir="ltr">${D.threep}%</b> من الماتشات فيها 3 أهداف أو أكتر — يعني السامبل مش مقفول عمومًا، بس القمة بتتحسم بهدف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، من نتايج ESPN الرسمية. النتايج محسوبة من منظور صاحب الأرض.</div>`);
};
window.CARD324D={n:497,rows:[["Excelsior","0-9","FC Twente"],["Genclerbirligi","5-0","Alanyaspor"],["Çorum FK","0-5","Fenerbahce"],["Bristol City","0-5","Norwich City"]],top:[["Besiktas",22],["Palermo",22],["Norwich City",21],["Cardiff City",21],["FC Twente",20]]};
window.mkD2BIG324=function(card,hn,an,s,gh,ga){
 const D=window.CARD324D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🅱️ أكبر نتيجة في الدرجة التانية: 0-9',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج في الـ497 ماتش:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا في السامبل:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إكسلسيور خسر 0-9 على أرضه من توينتي — أكبر نتيجة في السامبل كله، وأكبر من أي نتيجة في الدوريات الخمسة الكبيرة (6-0). والنتايج الكبيرة هنا بتيجي من فرق بتسيب الدفاع لما تتأخر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD324E={n:497,g:1390,g1:617,g2:773,pct:55.6,base:59.8};
window.mkD2H2324=function(card,hn,an,s,gh,ga){
 const D=window.CARD324E;if(!D)return;
 card('🅱️ الدرجة التانية: 55.6% من الأهداف بعد الاستراحة',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g2}</b> من <b dir="ltr">${D.g}</b> هدف مسجل بالشوط في الشوط التاني — <b dir="ltr">${D.pct}%</b> مقابل 59.8% في الخمسة الكبار.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">نفس الاتجاه (الشوط التاني فيه أهداف أكتر) بفارق أقل. الفرق 156 هدف بين الشوطين على 497 ماتش — يعني أقل من نص هدف زيادة في الماتش بعد الاستراحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، من أحداث ESPN الرسمية (أهداف مسجلة بالشوط). الأهداف العكسية مش محسوبة.</div>`);
};
window.MLNEXT.push('mkD2G324','mkD2DRAW324','mkD2SC324','mkD2BIG324','mkD2H2324');

/* ===== v325: team-level tables from the 497-match second-tier sample ===== */
window.CARD325A={n:86,rows:[["Castellón","esp.2",20,8,83],["Besiktas","tur.1",17,7,81],["Modena","ita.2",19,8,79],["Trabzonspor","tur.1",15,7,71],["Stoke City","eng.2",19,9,70],["Palermo","ita.2",18,9,67]]};
window.mkD2TAB325=function(card,hn,an,s,gh,ga){
 const D=window.CARD325A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td>${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}%</td></tr>`).join('');
 card('🅱️ جدول الدرجة التانية: كاستيون 83% من النقاط',
  `<table><tr><th>الفريق</th><th>الدوري</th><th>نقاط</th><th>ماتشات</th><th>٪ النقاط</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كاستيون (الإسباني التاني) جمع 20 نقطة من 24 — 83% من المتاح. بشكتاش 17 من 21 في التركي، ومودينا 19 من 24 في الإيطالي التاني. الأرقام من نتايج السامبل بس، مش جدول رسمي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات، 1 نوفمبر–21 ديسمبر 2026. الجدول محسوب من نتايج السامبل لفرق لعبت 7 ماتشات أو أكتر (86 فريق). من نتايج ESPN الرسمية.</div>`);
};
window.CARD325B={rows:[["Besiktas","tur.1",22,7,3.14],["Istanbul Basaksehir","tur.1",19,7,2.71],["Córdoba","esp.2",19,7,2.71],["Amed SFK","tur.1",18,7,2.57],["Palermo","ita.2",22,9,2.44],["Norwich City","eng.2",21,9,2.33]]};
window.mkD2ATT325=function(card,hn,an,s,gh,ga){
 const D=window.CARD325B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td>${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🅱️ هجوم الدرجة التانية: بشكتاش 3.14 هدف',
  `<table><tr><th>الفريق</th><th>الدوري</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بشكتاش سجل 22 هدف في 7 ماتشات — أعلى متوسط في السامبل (3.14). التركي مسيطر على القايمة: تلات فرق من أول خمسة. للمقارنة، أعلى هجوم في سامبل الخمسة الكبار كان 3.67 هدف في الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، فرق لعبت 7+ ماتشات. من نتايج ESPN الرسمية. الأهداف العكسية محسوبة للفريق المستفيد.</div>`);
};
window.CARD325C={rows:[["Castellón","esp.2",2,8,0.25],["Modena","ita.2",2,8,0.25],["Wrexham","eng.2",5,9,0.56],["Trabzonspor","tur.1",4,7,0.57],["Granada","esp.2",5,8,0.62],["West Bromwich Albion","eng.2",6,9,0.67]]};
window.mkD2DEF325=function(card,hn,an,s,gh,ga){
 const D=window.CARD325C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td>${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🅱️ دفاع الدرجة التانية: هدفين في 8 ماتشات',
  `<table><tr><th>الفريق</th><th>الدوري</th><th>استقبل</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كاستيون ومودينا استقبلوا هدفين بس في 8 ماتشات — 0.25 هدف في الماتش. ريكسهام 5 في 9 برضه رقم قوي. الدفاع في الدرجة التانية مش بالضرورة أضعف من الكبار: أقل دفاع في الخمسة الكبار كان 0.8 هدف في الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، فرق لعبت 7+ ماتشات. من نتايج ESPN الرسمية.</div>`);
};
window.CARD325D={rows:[["CD Sabadell","esp.2",5,7,71],["Ascoli","ita.2",6,9,67],["Norwich City","eng.2",5,9,56],["Burnley","eng.2",5,9,56],["Tenerife","esp.2",4,8,50],["Mallorca","esp.2",4,8,50]]};
window.mkD2DRW325=function(card,hn,an,s,gh,ga){
 const D=window.CARD325D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td>${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}%</td></tr>`).join('');
 card('🅱️ أكتر فرق بتتعادل: ساباديل 5 من 7',
  `<table><tr><th>الفريق</th><th>الدوري</th><th>تعادلات</th><th>ماتشات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ساباديل تعادل في 5 من 7 (71%) وأسكولي في 6 من 9 (67%). دي الفرق اللي بتقفل ماتشاتها — مش بالضرورة ضعيفة، بس مش بتاخد مخاطرة. متوسط السامبل 27.2%، فدول ضعف المتوسط مرتين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، فرق لعبت 7+ ماتشات. من نتايج ESPN الرسمية.</div>`);
};
window.CARD325E={cnt:10,rows:[["Bolton Wanderers","eng.2",9],["Norwich City","eng.2",9],["Swansea City","eng.2",9],["Palermo","ita.2",9],["FC Andorra","esp.2",8],["FC Groningen","ned.1",7]]};
window.mkD2NB325=function(card,hn,an,s,gh,ga){
 const D=window.CARD325E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td>${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🅱️ 10 فرق ماغابوش ولا ماتش من غير هدف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.cnt}</b> فرق من 86 سجلوا في كل ماتشاتهم في السامبل.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>الدوري</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بولتون ونوريتش وسوانزي وباليرمو سجلوا في 9 من 9. الفريق اللي بيسجل كل ماتش بيضمن نقطة على الأقل في الغالب — وده اللي بيفرق في دوري بيتحسم على فارق الأهداف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 497 ماتش، 7 دوريات (1 نوفمبر–21 ديسمبر 2026)، فرق لعبت 7+ ماتشات. من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkD2TAB325','mkD2ATT325','mkD2DEF325','mkD2DRW325','mkD2NB325');

/* ===== v326: Saudi Pro League sample — 40 matches, 1 Nov – 22 Dec 2026 ===== */
window.CARD326A={n:40,g:128,gpm:3.2,b5:3.0,d2:2.88};
window.mkKSAG326=function(card,hn,an,s,gh,ga){
 const D=window.CARD326A;if(!D)return;
 card('🇸🇦 الدوري السعودي: 3.2 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في الدوري السعودي من 1 نوفمبر لـ22 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>السامبل</th><th>هدف/ماتش</th></tr><tr><td>السعودي</td><td dir="ltr">${D.gpm}</td></tr><tr><td>الخمسة الكبار</td><td dir="ltr">${D.b5}</td></tr><tr><td>الدرجة التانية (7 دوريات)</td><td dir="ltr">${D.d2}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى من الاتنين. 62.5% من الماتشات فيها 3 أهداف أو أكتر، و15% فيها 5 أو أكتر — دوري بيفتح بدري وبيسيب مساحات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 40 ماتش مكتمل في الدوري السعودي (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. إحصاءات الأحداث (تسديد/أخطاء/ركنيات) مش متاحة للدوري ده عند ESPN، فالكروت مبنية على النتايج والأهداف بس. الرقم تقدير محسوب.</div>`);
};
window.CARD326B={n:40,hw:20,dr:9,aw:11,hp:50.0,dp:22.5,ap:27.5,bh:43.8,bd:24.1,ba:32.1};
window.mkKSAHA326=function(card,hn,an,s,gh,ga){
 const D=window.CARD326B;if(!D)return;
 card('🇸🇦 الأرض في السعودي بتكسب 50%',
  `<table><tr><th></th><th>السعودي</th><th>الخمسة الكبار</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأرض كسبت <b dir="ltr">${D.hw}</b> من 40 (50%) مقابل 43.8% في الكبار، والضيف أقل (27.5% مقابل 32.1%). الفرق مش ضخم بس في نفس الاتجاه: ميزة الأرض في السعودي أقوى شوية، والتعادل أقل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 40 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. 40 ماتش سامبل صغير للنسب.</div>`);
};
window.CARD326C={n:40,rows:[["3-1",7],["1-0",7],["2-1",7],["2-2",3],["2-0",3],["1-1",3]],zz:2,zzp:5.0};
window.mkKSASC326=function(card,hn,an,s,gh,ga){
 const D=window.CARD326C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🇸🇦 السعودي: 3-1 و1-0 و2-1 في القمة',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تلات نتايج متساوية في القمة (7 مرات لكل واحدة) — واحد مقفول (1-0) وواحد متوسط (2-1) وواحد مفتوح (3-1). و0-0 في <b dir="ltr">${D.zz}</b> ماتش بس (<b dir="ltr">${D.zzp}%</b>)، وهو أقل من نص نسبة الكبار (5.5%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 40 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.CARD326D={top:[["Al Hilal",13,5,2.6],["Al Ahli",12,5,2.4],["Al Shabab",11,5,2.2],["Al Qadsiah",10,4,2.5],["Al Ittihad",10,5,2.0]],big:[["Al Hazem","1-6","Al Qadsiah"],["Al Riyadh","2-6","Al Hazem"],["Al Khaleej","1-5","Al Diriyah"],["Al Riyadh","0-4","Al Hilal"]]};
window.mkKSATEAM326=function(card,hn,an,s,gh,ga){
 const D=window.CARD326D;if(!D)return;
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🇸🇦 الهلال 13 هدف في 5 و1-6 أكبر نتيجة',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق سجلوا في الـ40 ماتش:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الهلال 13 هدف في 5 ماتشات (2.6) وأهلي 12. الحزم استقبل 6 مرتين — مرة من القادسية (1-6) ومرة سجل 6 بره في الرياض (2-6)، وهو أغرب سطر في السامبل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 40 ماتش (1 نوفمبر–22 ديسمبر 2026)، 18 فريق، أقصى عدد ماتشات لفريق 5. من نتايج ESPN الرسمية.</div>`);
};
window.CARD326E={g1:59,g2:67,pct:53.2,base:59.8};
window.mkKSAH2326=function(card,hn,an,s,gh,ga){
 const D=window.CARD326E;if(!D)return;
 card('🇸🇦 53.2% من أهداف السعودي في الشوط التاني',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g2}</b> هدف بعد الاستراحة مقابل <b dir="ltr">${D.g1}</b> في الأول — <b dir="ltr">${D.pct}%</b>، مقابل 59.8% في الخمسة الكبار.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أقل توزيعًا لصالح الشوط التاني من الكبار ومن الدرجة التانية (55.6%). يعني الأهداف في السعودي موزعة أكتر بين الشوطين، والفرق بتفتح من بدري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 40 ماتش (1 نوفمبر–22 ديسمبر 2026)، من أحداث ESPN الرسمية (126 هدف مسجل بالشوط من 128 — هدفين مش مسجلين بالتوقيت).</div>`);
};
window.MLNEXT.push('mkKSAG326','mkKSAHA326','mkKSASC326','mkKSATEAM326','mkKSAH2326');

/* ===== v327: an Americas sample — Mexico, Argentina and the USA, 1 Nov – 22 Dec 2026 ===== */
window.CARD327A={n:122,g:336,gpm:2.75,b5:3.0,lg:[["usa.1",49,3.02,63.3],["arg.1",38,2.58,47.4],["mex.1",35,2.57,42.9]]};
window.mkAMG327=function(card,hn,an,s,gh,ga){
 const D=window.CARD327A;if(!D)return;
 const rows=D.lg.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🌎 الأمريكتين: 2.75 هدف في 122 ماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في المكسيكي والأرجنتيني والأمريكي من 1 نوفمبر لـ22 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش مقابل <b dir="ltr">${D.b5}</b> في الخمسة الكبار.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>هدف/ماتش</th><th>فوز الأرض</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأمريكي (MLS) أعلى بفارق واضح (3.02)، والمكسيكي والأرجنتيني متقاربين (2.57 و2.58). الفترة دي في التلاتة كانت أدوار حسم، وده اللي بيفرق في الأرقام.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 122 ماتش مكتمل (المكسيكي 35، الأرجنتيني 38، الأمريكي 49)، 1 نوفمبر–22 ديسمبر 2026، من نتايج ESPN الرسمية. الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD327B={n:122,hw:64,dr:26,aw:32,hp:52.5,dp:21.3,ap:26.2,bh:43.8,bd:24.1,ba:32.1,usa:63.3};
window.mkAMHA327=function(card,hn,an,s,gh,ga){
 const D=window.CARD327B;if(!D)return;
 card('🌎 الأرض في الأمريكتين: 52.5%',
  `<table><tr><th></th><th>الأمريكتين</th><th>الخمسة الكبار</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأرض كسبت <b dir="ltr">${D.hw}</b> من 122 (52.5%) — أعلى من الكبار بـ8.7 نقطة، والضيف أقل (26.2% مقابل 32.1%). أعلى رقم في السامبل كله كان الأمريكي: <b dir="ltr">${D.usa}%</b> فوز لأصحاب الأرض، وده فرق سفر كبير بين الولايات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 122 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD327C={n:122,rows:[["1-0",24],["2-0",24],["2-1",19],["1-1",11],["3-1",11],["2-2",10]],zz:3,zzp:2.5,three:60,threep:49.2};
window.mkAMSC327=function(card,hn,an,s,gh,ga){
 const D=window.CARD327C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🌎 أشهر نتايج الأمريكتين: 1-0 و2-0',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-0 و2-0 في القمة (24 مرة لكل واحدة) — الشبكة النظيفة هي القاعدة: 0-0 في <b dir="ltr">${D.zz}</b> ماتش بس (<b dir="ltr">${D.zzp}%</b>)، و<b dir="ltr">${D.threep}%</b> من الماتشات 3 أهداف أو أكتر. يعني ماتشات بتتحسم من غير ما تفتح.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 122 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.CARD327D={n:122,shots:28.34,sot:9.65,cards:4.66,fouls:24.26,corn:10.16,off:3.4,bshots:29.0,bcards:4.12,bfouls:22.4};
window.mkAMST327=function(card,hn,an,s,gh,ga){
 const D=window.CARD327D;if(!D)return;
 card('🌎 الأمريكتين أخشن: 24.3 خطأ في الماتش',
  `<table><tr><th></th><th>الأمريكتين</th><th>الخمسة الكبار</th></tr><tr><td>تسديدات</td><td dir="ltr">${D.shots}</td><td dir="ltr">${D.bshots}</td></tr><tr><td>على المرمى</td><td dir="ltr">${D.sot}</td><td dir="ltr">9.3</td></tr><tr><td>أخطاء</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.bfouls}</td></tr><tr><td>كروت</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.bcards}</td></tr><tr><td>ركنيات</td><td dir="ltr">${D.corn}</td><td dir="ltr">9.6</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">نفس عدد التسديدات تقريبًا (28.3 مقابل 29.0)، بس أخطاء أكتر (24.3 مقابل 22.4) وكروت أكتر (4.66 مقابل 4.12) وركنيات أكتر (10.2 مقابل 9.6). اللعب بيقطع أكتر والكرة بتخرج أكتر — ومع 2.75 هدف بس، الفرص أقل جودة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 122 ماتش (1 نوفمبر–22 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر. الكروت = أصفر وأحمر وأصفر تانية.</div>`);
};
window.CARD327E={big:[["River Plate","6-1","Independiente"],["Vancouver Whitecaps","5-1","Seattle Sounders FC"],["Toluca","4-0","Monterrey"],["León","0-4","Cruz Azul"]],top:[["Cruz Azul",17,9,1.89],["Vancouver Whitecaps",17,7,2.43],["River Plate",12,6,2.0],["Guadalajara",11,8,1.38]]};
window.mkAMBIG327=function(card,hn,an,s,gh,ga){
 const D=window.CARD327E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🌎 ريفر بليت 6-1 وأكبر نتيجة في الأمريكتين',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ريفر بليت 6-1 على إندبندنتي أكبر نتيجة في السامبل، وفانكوفر 5-1 في نصف نهائي MLS. كروز أزول وفانكوفر 17 هدف لكل واحد، بس فانكوفر في 7 ماتشات بس (2.43).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 122 ماتش، 78 فريق (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkAMG327','mkAMHA327','mkAMSC327','mkAMST327','mkAMBIG327');

/* ===== v328: an Asia/Africa sample — Japan, Australia, India, South Africa, 1 Nov – 22 Dec 2026 ===== */
window.CARD328A={n:172,g:419,gpm:2.44,lg:[["jpn.1",73,2.36,43.8],["ind.1",41,2.9,26.8],["aus.1",31,2.65,32.3],["rsa.1",27,1.7,40.7]]};
window.mkASG328=function(card,hn,an,s,gh,ga){
 const D=window.CARD328A;if(!D)return;
 const rows=D.lg.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🌏 آسيا وأفريقيا: 2.44 هدف — أقل سامبل',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في الياباني والهندي والأسترالي وجنوب أفريقي (1 نوفمبر–22 ديسمبر)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش، أقل من كل السامبلات التانية (الخمسة الكبار 3.0، السعودي 3.2، الأمريكتين 2.75).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>هدف/ماتش</th><th>فوز الأرض</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">جنوب أفريقيا 1.7 هدف في الماتش — أقل دوري في كل السامبلات. الياباني 2.36 مع 73 ماتش، والهندي 2.9 (أعلى واحد في المجموعة).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 172 ماتش مكتمل (الياباني 73، الهندي 41، الأسترالي 31، جنوب أفريقي 27)، 1 نوفمبر–22 ديسمبر 2026، من نتايج ESPN الرسمية. إحصاءات الأحداث (تسديد/أخطاء/ركنيات) ناقصة في الدوريات دي، فالكروت على النتايج والأهداف بس. الرقم تقدير محسوب.</div>`);
};
window.CARD328B={n:172,hw:64,dr:51,aw:57,hp:37.2,dp:29.7,ap:33.1,bh:43.8,bd:24.1,ba:32.1};
window.mkASHA328=function(card,hn,an,s,gh,ga){
 const D=window.CARD328B;if(!D)return;
 card('🌏 الضيف بيكسب أكتر من صاحب الأرض',
  `<table><tr><th></th><th>آسيا وأفريقيا</th><th>الخمسة الكبار</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أول سامبل في التطبيق الضيف فيه أحسن من صاحب الأرض: 57 فوز للضيف مقابل 64 للأرض من 172 (33.1% مقابل 37.2%). في الكبار الأرض 43.8% والضيف 32.1% — الفرق 11.7 نقطة، هنا الفرق 4.1 بس في الاتجاه المعاكس. التعادل 29.7% هو الأعلى في كل السامبلات كمان.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 172 ماتش، 4 دوريات (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. سفر طويل وملاعب مختلفة = ميزة أرض أضعف.</div>`);
};
window.CARD328C={n:172,zz:19,zzp:11.0,rows:[["1-0",41],["2-1",25],["1-1",20],["0-0",19],["2-0",15],["2-2",11]]};
window.mkASSC328=function(card,hn,an,s,gh,ga){
 const D=window.CARD328C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🌏 0-0 في 11% من ماتشات آسيا وأفريقيا',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.zz}</b> ماتش من <b dir="ltr">${D.n}</b> خلصوا سلبي — <b dir="ltr">${D.zzp}%</b>، أعلى نسبة 0-0 في كل السامبلات (الكبار 5.5%، الأمريكتين 2.5%).</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-0 أشهر نتيجة (41 مرة، 24%)، و0-0 في المرتبة الرابعة — حاجة مش موجودة في أي سامبل تاني. الدوري الياباني لوحده فيه 27 من 73 ماتش انتهوا 1-0 أو 0-1 أو 0-0 (37%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 172 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.CARD328D={lg:[["jpn.1",73,2.36,43.8,31.5],["ind.1",41,2.9,26.8,26.8],["aus.1",31,2.65,32.3,29.0],["rsa.1",27,1.7,40.7,29.6]]};
window.mkASLG328=function(card,hn,an,s,gh,ga){
 const D=window.CARD328D;if(!D)return;
 const rows=D.lg.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td><td dir="ltr">${o[4]}%</td></tr>`).join('');
 card('🌏 الهند: 26.8% فوز أرض بس',
  `<table><tr><th>الدوري</th><th>ماتشات</th><th>هدف/ماتش</th><th>فوز الأرض</th><th>تعادل</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الهندي أغرب دوري في السامبل: 2.9 هدف في الماتش (الأعلى) بس الأرض بتكسب 26.8% بس — يعني الضيف بيكسب أكتر منها. جنوب أفريقيا العكس: 1.7 هدف بس والأرض 40.7%. الياباني أقرب للطبيعي (2.36 و43.8%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 172 ماتش، 4 دوريات (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. الأسترالي 31 ماتش والجنوب أفريقي 27 — سامبلات صغيرة للنسب.</div>`);
};
window.CARD328E={big:[["Western Sydney Wanderers FC","1-6","Wellington Phoenix"],["Kyoto Sanga","5-1","Fagiano Okayama"],["Kruger United","1-5","Mamelodi Sundowns"],["Nagoya Grampus","0-4","Sanfrecce Hiroshima"]],top:[["FC GOA",17,8,2.12],["Chennaiyin FC",17,6,2.83],["Kawasaki Frontale",14,8,1.75],["Kyoto Sanga",14,6,2.33]]};
window.mkASBIG328=function(card,hn,an,s,gh,ga){
 const D=window.CARD328E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🌏 ويلينجتون 6-1 وأكتر فرق آسيا سجلوا',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ويلينجتون سجل 6 بره أرضه في سيدني — أكبر نتيجة في السامبل. وفريقين من الهند في القمة: غوا وتشيناي بـ17 هدف لكل واحد، وتشيناي في 6 ماتشات بس (2.83 للماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 172 ماتش، 61 فريق (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkASG328','mkASHA328','mkASSC328','mkASLG328','mkASBIG328');

/* ===== v329: the dashboard — every sample side by side (1,447 matches total) ===== */
window.CARD329A={tot:1447,goals:4234,gpm:2.93,rows:[["دوري الأبطال",90,3.67],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["الأمريكتين",122,2.75],["آسيا وأفريقيا",172,2.44]]};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.44 في آسيا وأفريقيا — فرق 1.23 هدف في الماتش بين أعلى وأقل مسابقة. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274 (1 نوفمبر–14 ديسمبر 2026)، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["آسيا وأفريقيا",172,37.2]]};
window.mkDHA329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📊 ميزة الأرض في كل السامبلات',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>فوز الأرض</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 52.8% في جولات ديسمبر لـ37.2% في آسيا وأفريقيا. الخمسة الكبار (43.8%) في نص الجدول — يعني «الأرض بتفرق» مش قاعدة واحدة، هي رقم بيتغير من مسابقة لمسابقة. آسيا وأفريقيا أقل سامبل في فوز الأرض (37.2%)، بس حتى فيها الضيف (33.1%) لسه أقل من الأرض.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل الأرقام من نتايج ESPN الرسمية على السامبلات المكتوبة (1 نوفمبر–22 ديسمبر 2026 للجديدة، و1 نوفمبر–14 ديسمبر للخمسة الكبار). السامبلات الصغيرة (36 و40) نسبها بتقلب أكتر.</div>`);
};
window.CARD329C={rows:[["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.mkDDR329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📊 التعادل: من 29.7% لـ16.7%',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>تعادل</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آسيا وأفريقيا أعلى نسبة تعادل (29.7%)، وجولات ديسمبر أقل واحدة (16.7%). المسابقات الأوروبية (الأبطال 17.8، الأوروبي والمؤتمر 19.4) أقل من الدوريات المحلية (24.1) — الفرق بتحسب الفارق هناك أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من نتايج ESPN الرسمية على السامبلات المكتوبة. جولات ديسمبر 36 ماتش بس، فنسبتها أقل ثباتًا.</div>`);
};
window.CARD329D={rows:[["آسيا وأفريقيا",172,19,11.0],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.mkDZZ329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('📊 الماتشات السلبية: من 11% لصفر',
  `<table><tr><th>السامبل</th><th>0-0</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آسيا وأفريقيا 19 ماتش سلبي (11%) — ضعف أي سامبل تاني. الأمريكتين 2.5%، وجولات ديسمبر صفر من 36. الفرق بين 11% و2.5% هو الفرق بين دوري بيقفل ودوري بيفتح.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من نتايج ESPN الرسمية. 0-0 = الماتش خلص بلا أهداف من الفريقين.</div>`);
};
window.CARD329E={tot:1447,goals:4234,gpm:2.93,n:9};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 1,447 ماتش و4,234 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 9 سامبلات (1 نوفمبر–22 ديسمبر 2026). الرقم تقدير محسوب.</div>`);
};
window.MLNEXT.push('mkDBG329','mkDHA329','mkDDR329','mkDZZ329','mkDTOT329');

/* ===== v330: a smaller-European-leagues sample — Belgium, Greece, Scotland, Austria, Denmark, Norway ===== */
window.CARD330A={n:248,g:838,gpm:3.38,lg:[["nor.1",45,4.24,51.1],["aut.1",33,3.58,39.4],["sco.1",43,3.56,46.5],["bel.1",50,3.24,44.0],["den.1",29,2.86,44.8],["gre.1",48,2.73,50.0]]};
window.mkEUG330=function(card,hn,an,s,gh,ga){
 const D=window.CARD330A;if(!D)return;
 const rows=D.lg.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🇪🇺 أوروبا الأصغر: 3.38 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في البلجيكي واليوناني والاسكتلندي والنمساوي والدنماركي والنرويجي (1 نوفمبر–22 ديسمبر)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش، أعلى من الخمسة الكبار (3.0) بفارق كبير.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>هدف/ماتش</th><th>فوز الأرض</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">النرويجي 4.24 هدف في الماتش — أعلى دوري في كل السامبلات. واليوناني أقل واحد (2.73) رغم إنه أعلى نسبة فوز أرض (50%). الفروق بين الدوريات دي أكبر من الفرق بينها وبين الكبار.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 248 ماتش مكتمل (البلجيكي 50، اليوناني 48، النرويجي 45، الاسكتلندي 43، النمساوي 33، الدنماركي 29)، 1 نوفمبر–22 ديسمبر 2026، من نتايج ESPN الرسمية. إحصاءات الأحداث (تسديد/أخطاء/ركنيات) ناقصة في الدوريات دي، فالكروت على النتايج والأهداف والتوقيت. الرقم تقدير محسوب.</div>`);
};
window.CARD330B={n:45,g:191,gpm:4.24,lgbase:3.0};
window.mkEUNOR330=function(card,hn,an,s,gh,ga){
 const D=window.CARD330B;if(!D)return;
 card('🇪🇺 النرويجي 4.24 هدف — أعلى دوري في التطبيق',
  `<div style="font-size:14px;line-height:1.95">الدوري النرويجي في السامبل: <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>هدف/ماتش</th></tr><tr><td>النرويجي</td><td dir="ltr">${D.gpm}</td></tr><tr><td>دوري الأبطال (أعلى مسابقة أوروبية)</td><td dir="ltr">3.67</td></tr><tr><td>الخمسة الكبار</td><td dir="ltr">${D.lgbase}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">4.24 هدف في الماتش يعني ماتش من كل تلاتة فيه 5 أهداف أو أكتر تقريبًا. الدوري النرويجي بيلعب في الصيف وملاعب صغيرة وفرق متقاربة — النتيجة إن الدفاعات بتفتح أكتر من أي دوري تاني في السامبل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 45 ماتش نرويجي (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. 45 ماتش سامبل صغير — الرقم ممكن يتحرك.</div>`);
};
window.CARD330C={n:248,hw:115,dr:53,aw:80,hp:46.4,dp:21.4,ap:32.3,bh:43.8,bd:24.1,ba:32.1};
window.mkEUHA330=function(card,hn,an,s,gh,ga){
 const D=window.CARD330C;if(!D)return;
 card('🇪🇺 أوروبا الأصغر: أرض 46.4% وتعادل 21.4%',
  `<table><tr><th></th><th>أوروبا الأصغر</th><th>الخمسة الكبار</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأرض 46.4% (أعلى من الكبار بـ2.6 نقطة)، والتعادل 21.4% (أقل بـ2.7). الضيف بيكسب 32.3% زي الكبار تقريبًا. يعني الماتشات بتتحسم أكتر وبتتعادل أقل — وده متسق مع 3.38 هدف في الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 248 ماتش، 6 دوريات (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD330D={n:248,rows:[["2-1",35],["1-0",32],["2-0",27],["2-2",23],["3-0",21],["3-1",14]],zz:10,zzp:4.0,three:66.5};
window.mkEUSC330=function(card,hn,an,s,gh,ga){
 const D=window.CARD330D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🇪🇺 أشهر نتايج أوروبا الأصغر: 2-1',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">2-1 أشهر نتيجة (35 مرة) وبعدها 1-0 (32) و2-0 (27). 0-0 في <b dir="ltr">${D.zz}</b> ماتش بس (<b dir="ltr">${D.zzp}%</b>)، و<b dir="ltr">${D.three}%</b> من الماتشات 3 أهداف أو أكتر — أعلى من الخمسة الكبار بفارق واضح.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 248 ماتش (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.CARD330E={big:[["Dundee","0-8","Heart of Midlothian"],["Rapid Vienna","6-0","Wolfsberger"],["Bodo/Glimt","6-0","KFUM Oslo"],["Dundee United","2-7","St Johnstone"]],top:[["Heart of Midlothian",26,7,3.71],["Viking FK",22,5,4.4],["Rangers",18,7,2.57],["RB Salzburg",18,6,3.0]]};
window.mkEUBIG330=function(card,hn,an,s,gh,ga){
 const D=window.CARD330E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🇪🇺 دندي 0-8 هارتس وأكبر نتيجة',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هارتس سجل 8 في دندي (0-8) — أكبر نتيجة في كل السامبلات، وأكبر من أي نتيجة في الأمريكتين وآسيا. وفيكينج النرويجي 22 هدف في 5 ماتشات (4.4 للماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 248 ماتش، 84 فريق (1 نوفمبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkEUG330','mkEUNOR330','mkEUHA330','mkEUSC330','mkEUBIG330');

/* dashboard update: the new sample joins the comparison tables */
window.CARD329A={tot:1695,goals:5072,gpm:2.99,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["الأمريكتين",122,2.75],["آسيا وأفريقيا",172,2.44]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["دوري الأبطال",90,47.8],["أوروبا الأصغر",248,46.4],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["أوروبا الأصغر",248,21.4],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["آسيا وأفريقيا",172,19,11.0],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["أوروبا الأصغر",248,10,4.0],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:1695,goals:5072,gpm:2.99,n:10};

/* fix: the dashboard titles must follow the data (1,695 matches / 10 samples) */
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: '+D.tot.toLocaleString('en-US')+' ماتش و'+D.goals.toLocaleString('en-US')+' هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار و248 من أوروبا الأصغر هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على ${D.n} سامبلات (1 نوفمبر–22 ديسمبر 2026). الرقم تقدير محسوب.</div>`);
};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.44 في آسيا وأفريقيا — فرق 1.23 هدف في الماتش بين أعلى وأقل مسابقة. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274 (1 نوفمبر–14 ديسمبر 2026)، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};

/* ===== v331: a national-team sample — UEFA Nations League, 104 matches ===== */
window.CARD331A={n:104,g:287,gpm:2.76,clubs:3.0};
window.mkNTG331=function(card,hn,an,s,gh,ga){
 const D=window.CARD331A;if(!D)return;
 card('🌍 المنتخبات: 2.76 هدف مقابل 3.0 في الأندية',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش منتخبات في دوري الأمم الأوروبية (أكتوبر–ديسمبر)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش مقابل <b dir="ltr">${D.clubs}</b> في دوريات الأندية الخمسة الكبار.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>هدف/ماتش</th></tr><tr><td>منتخبات (دوري الأمم)</td><td dir="ltr">${D.gpm}</td></tr><tr><td>أندية (الخمسة الكبار)</td><td dir="ltr">${D.clubs}</td></tr><tr><td>أندية (أوروبا الأصغر)</td><td dir="ltr">3.38</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المنتخبات بتسجل أقل من الأندية. الفرق مش في الهجوم بس: 56.7% من الماتشات فيها 3 أهداف أو أكتر، بس 8.7% خلصت 0-0 — يعني الماتشات إما بتتفتح أو بتقفل تمامًا، مفيش وسط.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 104 ماتش منتخبات في دوري الأمم الأوروبية (1 أكتوبر–22 ديسمبر 2026)، من نتايج وأحداث ESPN الرسمية. الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD331B={n:104,hw:51,dr:25,aw:28,hp:49.0,dp:24.0,ap:26.9,bh:43.8,bd:24.1,ba:32.1};
window.mkNTHA331=function(card,hn,an,s,gh,ga){
 const D=window.CARD331B;if(!D)return;
 card('🌍 المنتخبات: الأرض 49% والضيف 26.9%',
  `<table><tr><th></th><th>منتخبات</th><th>أندية (الخمسة الكبار)</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأرض في المنتخبات 49.0% مقابل 43.8% في الأندية، والضيف 26.9% مقابل 32.1%. يعني في المنتخبات الأرض بتفرق أكتر — عكس المتوقع إن السفر بالطيران والجمهور المحايد بيقلل ميزة الأرض. التعادل شبه ثابت (24.0% مقابل 24.1%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 104 ماتش منتخبات (1 أكتوبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD331C={n:104,shots:27.19,sot:8.81,cards:4.04,fouls:22.28,corn:9.57,off:2.94,bshots:29.0,bsot:9.3,bcards:4.12,bfouls:22.4,boff:3.64};
window.mkNTST331=function(card,hn,an,s,gh,ga){
 const D=window.CARD331C;if(!D)return;
 card('🌍 المنتخبات: أقل تسديد وأقل تسلل',
  `<table><tr><th></th><th>منتخبات</th><th>أندية (الخمسة الكبار)</th></tr><tr><td>تسديدات</td><td dir="ltr">${D.shots}</td><td dir="ltr">${D.bshots}</td></tr><tr><td>على المرمى</td><td dir="ltr">${D.sot}</td><td dir="ltr">${D.bsot}</td></tr><tr><td>تسلل</td><td dir="ltr">${D.off}</td><td dir="ltr">${D.boff}</td></tr><tr><td>أخطاء</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.bfouls}</td></tr><tr><td>كروت</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.bcards}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المنتخبات بتسدد أقل (27.2 مقابل 29.0) وبتتسلل أقل بفارق واضح (2.94 مقابل 3.64) — فرق الانسجام: اللاعيبة بتلعب مع بعض مرات قليلة، فالتوقيت على خط الدفاع أقل دقة. الكروت والأخطاء شبه زي الأندية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 104 ماتش منتخبات (1 أكتوبر–22 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر.</div>`);
};
window.CARD331D={n:104,rows:[["2-1",23],["1-0",15],["1-1",11],["2-0",10],["0-0",9],["3-0",8]],zz:9,zzp:8.7,three:56.7};
window.mkNTSC331=function(card,hn,an,s,gh,ga){
 const D=window.CARD331D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🌍 المنتخبات: 2-1 أشهر نتيجة و0-0 في 8.7%',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">2-1 في القمة (23 مرة، 22%)، و0-0 في <b dir="ltr">${D.zz}</b> ماتش (<b dir="ltr">${D.zzp}%</b>) — أعلى من الأندية (5.5%). ومع كده <b dir="ltr">${D.three}%</b> من الماتشات 3 أهداف أو أكتر. التوزيع مش طبيعي: قمة عند 2-1 وذيل عند 0-0، والقليل في النص.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 104 ماتش منتخبات (1 أكتوبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD331E={big:[["Croatia","0-7","England"],["Netherlands","7-0","Greece"],["Poland","6-0","Romania"],["Finland","7-2","San Marino"]],top:[["England",15,4,3.75],["Netherlands",11,4,2.75],["Iceland",11,4,2.75],["Portugal",10,4,2.5]]};
window.mkNTBIG331=function(card,hn,an,s,gh,ga){
 const D=window.CARD331E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🌍 إنجلترا 0-7 في كرواتيا و7-0 في اليونان',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر منتخبات سجلوا:</div>`+
  `<table style="margin-top:6px"><tr><th>المنتخب</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إنجلترا سجلت 7 بره أرضها في كرواتيا (0-7) و7 في اليونان — أكبر نتيجتين في السامبل. إنجلترا كمان أكتر منتخب تهديفًا: 15 هدف في 4 ماتشات (3.75).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 104 ماتش، 54 منتخب (1 أكتوبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkNTG331','mkNTHA331','mkNTST331','mkNTSC331','mkNTBIG331');

/* dashboard: the national-team sample joins the tables */
window.CARD329A={tot:1799,goals:5359,gpm:2.98,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["آسيا وأفريقيا",172,2.44]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["المنتخبات",104,49.0],["دوري الأبطال",90,47.8],["أوروبا الأصغر",248,46.4],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["الخمسة الكبار",274,24.1],["المنتخبات",104,24.0],["السعودي",40,22.5],["أوروبا الأصغر",248,21.4],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["آسيا وأفريقيا",172,19,11.0],["المنتخبات",104,9,8.7],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["أوروبا الأصغر",248,10,4.0],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:1799,goals:5359,gpm:2.98,n:11};

/* ===== v332: continental club football outside Europe — AFC + CAF Champions League, 136 matches ===== */
window.CARD332A={n:136,g:380,gpm:2.79,afc:[79,3.24],caf:[57,2.18]};
window.mkCTG332=function(card,hn,an,s,gh,ga){
 const D=window.CARD332A;if(!D)return;
 card('🌍 أبطال آسيا وأفريقيا: 2.79 هدف في 136 ماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في دوري أبطال آسيا وأفريقيا (أكتوبر–ديسمبر)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>المسابقة</th><th>ماتشات</th><th>هدف/ماتش</th></tr><tr><td>أبطال آسيا</td><td dir="ltr">${D.afc[0]}</td><td dir="ltr">${D.afc[1]}</td></tr><tr><td>أبطال أفريقيا</td><td dir="ltr">${D.caf[0]}</td><td dir="ltr">${D.caf[1]}</td></tr><tr><td>دوري أبطال أوروبا</td><td dir="ltr">90</td><td dir="ltr">3.67</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفارق بين القارتين أكبر من الفارق بين أي مسابقتين في التطبيق: آسيا 3.24 هدف في الماتش، أفريقيا 2.18 — فرق هدف كامل. المتوسط المجمع (2.79) بيخفي الفرق ده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 136 ماتش (آسيا 79، أفريقيا 57)، 1 أكتوبر–22 ديسمبر 2026، من نتايج ESPN الرسمية. إحصاءات الأحداث ناقصة في المسابقتين، فالكروت على النتايج والأهداف والتوقيت. الرقم تقدير محسوب.</div>`);
};
window.CARD332B={n:57,g:124,gpm:2.18,uefa:3.67,afc:3.24};
window.mkCTCAF332=function(card,hn,an,s,gh,ga){
 const D=window.CARD332B;if(!D)return;
 card('🌍 أبطال أفريقيا: 2.18 هدف — أقل مسابقة',
  `<div style="font-size:14px;line-height:1.95">دوري أبطال أفريقيا: <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>المسابقة</th><th>هدف/ماتش</th></tr><tr><td>أفريقيا</td><td dir="ltr">${D.gpm}</td></tr><tr><td>آسيا</td><td dir="ltr">${D.afc}</td></tr><tr><td>أوروبا (الأبطال)</td><td dir="ltr">${D.uefa}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أقل متوسط تهديف في كل السامبلات اللي عندنا — أقل من آسيا وأفريقيا مجمّعة، وأقل من أي دوري محلي. الماتشات بتتحسم بهدف واحد: 1-0 أشهر نتيجة في السامبل كله (32 مرة).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 57 ماتش في دوري أبطال أفريقيا (1 أكتوبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية. 57 ماتش سامبل صغير نسبيًا.</div>`);
};
window.CARD332C={n:136,hw:70,dr:28,aw:38,hp:51.5,dp:20.6,ap:27.9,ah:43.8,au:47.8};
window.mkCTHA332=function(card,hn,an,s,gh,ga){
 const D=window.CARD332C;if(!D)return;
 card('🌍 القاري خارج أوروبا: الأرض 51.5%',
  `<table><tr><th></th><th>آسيا وأفريقيا</th><th>أوروبا (الأبطال)</th><th>دوريات أوروبا</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.au}</td><td dir="ltr">${D.ah}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">17.8</td><td dir="ltr">24.1</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">34.4</td><td dir="ltr">32.1</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأرض في القاري بره أوروبا بتكسب 51.5% — أعلى من دوريات أوروبا (43.8%) وأعلى من دوري أبطال أوروبا نفسه (47.8%). التعادل 20.6%، أقل من الدوريات الأوروبية (24.1%). الرحلات الطويلة في آسيا وأفريقيا مقللتش ميزة الأرض، زوّدتها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 136 ماتش (آسيا 79، أفريقيا 57)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD332D={n:136,rows:[["1-0",32],["2-0",17],["1-1",12],["2-1",12],["3-1",10],["0-0",10]],zz:10,zzp:7.4,three:47.8};
window.mkCTSC332=function(card,hn,an,s,gh,ga){
 const D=window.CARD332D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🌍 القاري: 1-0 أشهر نتيجة في 32 ماتش',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-0 في 32 ماتش (23.5%) و2-0 في 17 — النتايج الضيقة هي القاعدة، و0-0 في <b dir="ltr">${D.zz}</b> (<b dir="ltr">${D.zzp}%</b>). <b dir="ltr">${D.three}%</b> بس من الماتشات 3 أهداف أو أكتر، أقل من كل السامبلات التانية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 136 ماتش (آسيا 79، أفريقيا 57)، 1 أكتوبر–22 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD332E={big:[["Al Sadd","6-1","Al-Quwa Al-Jawiya"],["15 de Agosto","1-6","Simba SC"],["Al-Gharafa","0-5","Al Qadsiah"],["Kashiwa Reysol","5-0","Cong An Ha Noi"]],top:[["Al Qadsiah",15,5,3.0],["Al Wasl",14,4,3.5],["Al Nassr",14,4,3.5],["Kashiwa Reysol",14,5,2.8]]};
window.mkCTBIG332=function(card,hn,an,s,gh,ga){
 const D=window.CARD332E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const tp=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🌍 السد 6-1 والقادسية 15 هدف في آسيا',
  `<div style="font-size:13px;line-height:1.9">أكبر النتايج:</div>`+
  `<table style="margin-top:6px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر فرق سجلوا:</div>`+
  `<table style="margin-top:6px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${tp}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">السد 6-1 على القوة الجوية أكبر نتيجة في آسيا، وسيمبا سجل 6 بره في أنغولا. الفرق الخليجية مسيطرة على قايمة الهدافين: القادسية والوصل والنصر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 136 ماتش، 65 فريق (1 أكتوبر–22 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkCTG332','mkCTCAF332','mkCTHA332','mkCTSC332','mkCTBIG332');

/* dashboard: continental sample joins the tables */
window.CARD329A={tot:1935,goals:5739,gpm:2.97,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["آسيا وأفريقيا (دوري)",172,2.44]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["آسيا وأفريقيا (قاري)",136,51.5],["السعودي",40,50.0],["المنتخبات",104,49.0],["دوري الأبطال",90,47.8],["أوروبا الأصغر",248,46.4],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["آسيا وأفريقيا (دوري)",172,37.2]]};
window.CARD329C={rows:[["آسيا وأفريقيا (دوري)",172,29.7],["الدرجة التانية",497,27.2],["الخمسة الكبار",274,24.1],["المنتخبات",104,24.0],["السعودي",40,22.5],["أوروبا الأصغر",248,21.4],["الأمريكتين",122,21.3],["آسيا وأفريقيا (قاري)",136,20.6],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["آسيا وأفريقيا (دوري)",172,19,11.0],["المنتخبات",104,9,8.7],["آسيا وأفريقيا (قاري)",136,10,7.4],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["أوروبا الأصغر",248,10,4.0],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:1935,goals:5739,gpm:2.97,n:12};

/* ===== v333: record holders across every sample ===== */
window.CARD333A={rows:[["الخمسة الكبار","Barcelona",100,6],["الأبطال","Real Madrid",100,5],["الأوروبي","Juventus",89,6],["المؤتمر","AS Monaco",89,6],["الدرجة التانية","PSV Eindhoven",100,6],["السعودي","Al Hilal",87,5],["الأمريكتين","Vancouver Whitecaps",100,7],["آسيا وأفريقيا","Chennaiyin FC",89,6],["أوروبا الأصغر","Bodo/Glimt",100,5],["المنتخبات","England",100,4],["القاري","Al Nassr",100,4]]};
window.mkRCBEST333=function(card,hn,an,s,gh,ga){
 const D=window.CARD333A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}%</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏅 أحسن فريق في كل سامبل',
  `<table><tr><th>السامبل</th><th>الفريق</th><th>٪ النقاط</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">7 فرق من 11 عندها 100% من النقاط في سامبلها — يعني كسبوا كل ماتشاتهم في الفترة دي. برشلونة (6 من 6) وريال مدريد (5 من 5) وPSV (6 من 6) وفانكوفر (7 من 7) وبودو/جليمت (5 من 5) وإنجلترا (4 من 4) والنصر (4 من 4). الأرقام من نتايج السامبل مش جداول رسمية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية (1 نوفمبر–22 ديسمبر 2026، والأبطال/الأوروبي/المؤتمر حتى 9-11 ديسمبر). الشرط: 4 ماتشات على الأقل للفريق. الرقم تقدير محسوب.</div>`);
};
window.CARD333B={rows:[["الخمسة الكبار","Paris Saint-Germain",2,5,0.4],["الأبطال","Atlético Madrid",4,5,0.8],["الأوروبي","Bayer Leverkusen",1,6,0.17],["المؤتمر","AGF",3,6,0.5],["الدرجة التانية","Castellón",2,8,0.25],["السعودي","Al Hilal",3,5,0.6],["الأمريكتين","Boca Juniors",2,5,0.4],["آسيا وأفريقيا","Marumo Gallants",1,4,0.25],["أوروبا الأصغر","Anderlecht",1,5,0.2],["المنتخبات","Iceland",0,4,0.0],["القاري","Kashima Antlers",1,5,0.2]]};
window.mkRCDEF333=function(card,hn,an,s,gh,ga){
 const D=window.CARD333B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🏅 أقوى دفاع في كل سامبل',
  `<table><tr><th>السامبل</th><th>الفريق</th><th>استقبل</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آيسلندا في دوري الأمم: صفر أهداف في 4 ماتشات — الوحيد في كل السامبلات اللي مخدش ولا هدف. ليفركوزن 1 في 6 (0.17) وأندرلخت 1 في 5 وكاشيما 1 في 5. الدفاعات دي أقوى من أي دفاع في الخمسة الكبار (PSG 0.4).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية. الشرط: 4 ماتشات على الأقل للفريق. الأهداف العكسية محسوبة على الفريق المستفيد.</div>`);
};
window.CARD333C={rows:[["الخمسة الكبار","Barcelona",22,6,3.67],["الأبطال","Real Madrid",20,5,4.0],["الأوروبي","Juventus",20,6,3.33],["المؤتمر","AS Monaco",18,6,3.0],["الدرجة التانية","FC Twente",20,6,3.33],["السعودي","Al Hilal",13,5,2.6],["الأمريكتين","Vancouver Whitecaps",17,7,2.43],["آسيا وأفريقيا","Chennaiyin FC",17,6,2.83],["أوروبا الأصغر","Viking FK",22,5,4.4],["المنتخبات","England",15,4,3.75],["القاري","Al Wasl",14,4,3.5]]};
window.mkRCATT333=function(card,hn,an,s,gh,ga){
 const D=window.CARD333C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🏅 أكتر فريق سجل في كل سامبل',
  `<table><tr><th>السامبل</th><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى متوسط في التطبيق: فيكينج النرويجي 22 هدف في 5 ماتشات (4.4)، وريال مدريد 4.0 في الأبطال. أقل «أعلى هداف»: الهلال 2.6 في السعودي وفانكوفر 2.43 — يعني حتى أقوى هجوم في الدوريات دي أقل من متوسط الأبطال.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية. الشرط: 4 ماتشات على الأقل للفريق.</div>`);
};
window.CARD333D={rows:[["الخمسة الكبار","SC Paderborn 07","8-1","Schalke 04"],["الأبطال","Lens","1-9","Como"],["الأوروبي","Lillestrom","0-6","Real Sociedad"],["المؤتمر","AS Monaco","6-0","Lincoln Red Imps"],["الدرجة التانية","Excelsior","0-9","FC Twente"],["السعودي","Al Hazem","1-6","Al Qadsiah"],["الأمريكتين","River Plate","6-1","Independiente"],["آسيا وأفريقيا","Western Sydney Wanderers FC","1-6","Wellington Phoenix"],["أوروبا الأصغر","Dundee","0-8","Heart of Midlothian"],["المنتخبات","Croatia","0-7","England"],["القاري","Al Sadd","6-1","Al-Quwa Al-Jawiya"]]};
window.mkRCBIG333=function(card,hn,an,s,gh,ga){
 const D=window.CARD333D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td style="overflow-wrap:anywhere">${o[3]}</td></tr>`).join('');
 card('🏅 أكبر نتيجة في كل سامبل',
  `<table><tr><th>السامبل</th><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أكبر نتيجة في التطبيق: لانس 1-9 كومو في الأبطال — 8 أهداف فرق. وبعدها بادربورن 8-1 شالكه في الخمسة الكبار وإكسلسيور 0-9 توينتي في الدرجة التانية. الملفت إن أكبر نتيجة في الأبطال جت من فريق خسر 1-9 على أرضه، مش من فريق كبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية (1 نوفمبر–22 ديسمبر 2026). النتيجة بفارق الأهداف مش بعدد الأهداف.</div>`);
};
window.CARD333E={rows:[["الخمسة الكبار","Málaga",0,5],["الأبطال","Slovan Bratislava",0,5],["الأوروبي","Ararat-Armenia",0,6],["المؤتمر","KuPS Kuopio",6,6],["الدرجة التانية","Çorum FK",0,6],["السعودي","Al Riyadh",7,5],["الأمريكتين","América",17,4],["آسيا وأفريقيا","Inter Kashi",5,7],["أوروبا الأصغر","Lyngby Boldklub",8,4],["المنتخبات","Luxembourg",0,4],["القاري","Al-Gharafa",0,5]]};
window.mkRCWR333=function(card,hn,an,s,gh,ga){
 const D=window.CARD333E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}%</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏅 أسوأ فريق في كل سامبل',
  `<table><tr><th>السامبل</th><th>الفريق</th><th>٪ النقاط</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">6 فرق مخدوش ولا نقطة في سامبلاتهم: ملقة (5 ماتشات)، سلوفان براتيسلافا (5)، أرارات-أرمينيا (6)، تشوروم (6)، لوكسمبورغ (4)، الغرافة (5). المقابل: بعضهم في نفس السامبل اللي فيه فريق بـ100% من النقاط — الفروق في الدوريات دي أوسع من الكبار.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية. الشرط: 4 ماتشات على الأقل للفريق. النسبة محسوبة من 3 نقاط للفوز ونقطة للتعادل.</div>`);
};
window.MLNEXT.push('mkRCBEST333','mkRCDEF333','mkRCATT333','mkRCBIG333','mkRCWR333');

/* ===== v334: the numbers guide — what is inside, how it is computed, what is missing ===== */
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"]],tot:1935};
window.mkGD12_334=function(card,hn,an,s,gh,ga){
 const D=window.CARD334A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td>${o[2]}</td></tr>`).join('');
 card('📚 السامبلات الـ12 اللي التطبيق مبني عليها',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>الفترة</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إجمالي <b dir="ltr">${D.tot}</b> ماتش مكتمل. كل كارت في التطبيق بيقول سامبله في سطر صغير تحت — لو السامبل مش مكتوب، الكارت ده بيتحسب من بيانات الماتش اللي فاتحه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل السامبلات من نتايج وأحداث ESPN الرسمية. الفترات مكتوبة بالتاريخ الفعلي لكل سامبل، مش تاريخ ثابت.</div>`);
};
window.CARD334B={};
window.mkGDHOW_334=function(card,hn,an,s,gh,ga){
 card('📚 إزاي بنحسب الأرقام',
  `<div style="font-size:13px;line-height:1.95">كل رقم في التطبيق محسوب من بيانات السامبل، مش منقول من مصدر تاني. القواعد:</div>`+
  `<div style="font-size:13px;line-height:2;margin-top:6px">• النتايج والأهداف من نتايج ESPN الرسمية.<br>• الأحداث (تسديد/أخطاء/كروت/ركنيات) من التعليق الرسمي بعد إزالة الأحداث المكررة بنفس المعرّف.<br>• الهدف العكسي بيتحسب للفريق المستفيد، ومش بيتحسب كتسديدة.<br>• النقاط: 3 للفوز، 1 للتعادل، 0 للخسارة — الجداول محسوبة من السامبل مش جداول رسمية.<br>• نسبة الشوط التاني من توقيت الهدف المسجل، والهدف اللي مش متسجل بتوقيته بيستبعد من النسبة دي بس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل الأرقام تقديرات محسوبة، مش إحصاءات رسمية. لو ESPN عدّلت بيانات ماتش بعد كده، الرقم عندنا ممكن يختلف عن الرقم الرسمي.</div>`);
};
window.mkGDMISS_334=function(card,hn,an,s,gh,ga){
 card('📚 إيه اللي مش موجود في التطبيق',
  `<div style="font-size:13px;line-height:2">• <b>الدوري المصري</b>: ESPN بترجع صفر ماتشات ليه، فمفيش كروت عنه.<br>• <b>إحصاءات الأحداث</b> (تسديد/أخطاء/ركنيات): ناقصة عند ESPN في السعودي والدرجة التانية والأمريكتين وآسيا وأفريقيا وأوروبا الأصغر والقاري — الكروت هناك على النتايج والأهداف والتوقيت بس.<br>• <b>xG</b>: مش إحصائية رسمية من ESPN؛ أي كارت فيه xG مكتوب فيه إنه موديل محسوب.<br>• <b>التمريرات والاستحواذ</b>: متاحة في الخمسة الكبار بس، فكروت التمرير على سامبل الـ274.<br>• <b>الإصابات والغيابات</b>: مش في مصدر البيانات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">ده مش نقص في الحساب، ده نقص في المصدر. كل كارت بيقول مصدره.</div>`);
};
window.mkGDSIZE_334=function(card,hn,an,s,gh,ga){
 card('📚 إزاي تقرأ نسبة من سامبل صغير',
  `<div style="font-size:13px;line-height:1.95">سامبل 36 ماتش وسامبل 497 ماتش مش نفس الحاجة:</div>`+
  `<table style="margin-top:6px"><tr><th>السامبل</th><th>ماتشات</th><th>لو النسبة 20%</th></tr><tr><td>جولات ديسمبر</td><td dir="ltr">36</td><td dir="ltr">7 ماتشات</td></tr><tr><td>الأمريكتين</td><td dir="ltr">122</td><td dir="ltr">24</td></tr><tr><td>الدرجة التانية</td><td dir="ltr">497</td><td dir="ltr">99</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في سامبل 36، ماتش واحد بيغير النسبة بـ2.8 نقطة. في سامبل 497، ماتش واحد بيغيرها بـ0.2 نقطة. عشان كده الكروت الصغيرة بتكتب «سامبل صغير» — مش عشان الرقم غلط، عشان ما تبنيش عليه قرار كبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">قاعدة عامة: أي فرق أقل من 5 نقاط في سامبل أقل من 100 ماتش ممكن يكون صدفة.</div>`);
};
window.mkGDMATCH_334=function(card,hn,an,s,gh,ga){
 card('📚 الفرق بين كارت الماتش وكارت السامبل',
  `<div style="font-size:13px;line-height:1.95">التطبيق فيه نوعين من الكروت:</div>`+
  `<table style="margin-top:6px"><tr><th></th><th>كارت الماتش</th><th>كارت السامبل</th></tr><tr><td>بيتحسب من</td><td>بيانات الماتش اللي فاتحه</td><td>سامبل ثابت (12 سامبل)</td></tr><tr><td>بيتغير</td><td>مع كل ماتش</td><td>لأ، ثابت لحد تحديث السامبل</td></tr><tr><td>الفايدة</td><td>تحليل الماتش ده</td><td>مقارنة عامة</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الكروت اللي فيها «السامبل» أو «الـ274» أو «الـ497» هي كروت سامبل — نفس الرقم هيظهر في أي ماتش تفتحه. الكروت اللي بتتكلم عن «الماتش ده» بتتغير من ماتش لماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">لو لقيت رقم في كارت سامبل مش مطابق لكارت تاني، ابعتلي — ده بيبقى إما سامبل مختلف (ومكتوب) أو غلط محتاج تصحيح.</div>`);
};
window.MLNEXT.push('mkGD12_334','mkGDHOW_334','mkGDMISS_334','mkGDSIZE_334','mkGDMATCH_334');

/* ===== v335: the goal environment of each team in the 274-match league sample ===== */
window.CARD335A={n:96,rows:[["Internazionale",5.6,5],["Atlético Madrid",4.83,6],["Barcelona",4.67,6],["Aston Villa",4.5,6],["Crystal Palace",4.33,6]],avg:3.0};
window.mkENVH335=function(card,hn,an,s,gh,ga){
 const D=window.CARD335A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🧨 ماتشات مين فيها أكتر أهداف',
  `<table><tr><th>الفريق</th><th>هدف/ماتش في ماتشاته</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ماتشات إنتر فيها 5.6 هدف في المتوسط — أعلى رقم في السامبل، وماتشات أتلتيكو 4.83 وبرشلونة 4.67. للمقارنة: متوسط السامبل كله <b dir="ltr">${D.avg}</b> هدف. يعني لو بتتابع ماتشات الفرق دي، احتمال «ماتش مفتوح» أعلى بكتير من المتوسط.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، 96 فريق لعبوا 5+ ماتشات. الرقم = إجمالي أهداف الماتش (للفريقين) مقسوم على عدد ماتشات الفريق. من نتايج ESPN الرسمية.</div>`);
};
window.CARD335B={rows:[["Brighton & Hove Albion",1.33,6],["Napoli",1.33,6],["Espanyol",1.4,5],["Bologna",1.8,5],["Bayern Munich",2.0,5]]};
window.mkENVL335=function(card,hn,an,s,gh,ga){
 const D=window.CARD335B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🧊 ماتشات مين أقفل',
  `<table><tr><th>الفريق</th><th>هدف/ماتش في ماتشاته</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ماتشات برايتون ونابولي 1.33 هدف في المتوسط — أقل من نص متوسط السامبل. مش معناها إنهم دفاع قوي: نابولي في 6 ماتشات سجل 3 بس واستقبل 5 — نتايجه 0-2 و1-1 و1-0 و0-0 و0-1 و1-1، يعني مفيش ماتش فيه أكتر من هدفين. برايتون نفس الحكاية من غير أهداف. الفريق اللي بيلعب ماتشات مقفولة بيقلل المخاطرة في الاتجاهين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق (5+ ماتشات). من نتايج ESPN الرسمية.</div>`);
};
window.CARD335C={rows:[["SC Paderborn 07",3.0,5],["Málaga",2.8,5],["Coventry City",2.67,6],["Barcelona",2.67,6],["Real Madrid",2.43,7]]};
window.mkENVM335=function(card,hn,an,s,gh,ga){
 const D=window.CARD335C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📏 مين ماتشاتها بتحسم بفارق كبير',
  `<table><tr><th>الفريق</th><th>متوسط الفارق</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بادربورن 3.0 هدف فرق في المتوسط (منها 8-1 على شالكه)، وملقة 2.8 — بس ملقة صفر نقاط! الفارق الكبير مش دليل قوة: الفريق الضعيف بيخسر بفارق كبير زي ما القوي بيكسب بفارق كبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق (5+ ماتشات). متوسط |فارق الأهداف| في ماتشات الفريق. من نتايج ESPN الرسمية.</div>`);
};
window.CARD335D={rows:[["Espanyol",0.2,5],["Fulham",0.5,6],["Alavés",0.6,5],["Levante",0.6,5],["Bologna",0.6,5]]};
window.mkENVN335=function(card,hn,an,s,gh,ga){
 const D=window.CARD335D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🧷 مين ماتشاتها متقاربة دايمًا',
  `<table><tr><th>الفريق</th><th>متوسط الفارق</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إسبانيول 0.2 هدف فرق في المتوسط — يعني ماتشاته بتخلص بتعادل أو بفارق هدف. فولهام وألافيس وليفانتي وبولونيا 0.5-0.6. ماتشات الفرق دي أقل عرضة للنتايج الكبيرة، وده مفيد لو بتختار ماتش تتفرج عليه وانت عايز إثارة متوازنة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق (5+ ماتشات). من نتايج ESPN الرسمية.</div>`);
};
window.CARD335E={rows:[["Rayo Vallecano",3,6,50],["Brest",3,6,50],["Newcastle United",3,7,43],["Sunderland",2,6,33],["Arsenal",2,7,29]]};
window.mkENVNAR335=function(card,hn,an,s,gh,ga){
 const D=window.CARD335E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('🎯 مين ماتشاتها بتخلص 1-0',
  `<table><tr><th>الفريق</th><th>1-0/0-1</th><th>ماتشات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">رايـو وبريست نص ماتشاتهم خلصت 1-0 (3 من 6)، ونيوكاسل 3 من 7. في المقابل 5 فرق في السامبل ماعندهاش ولا ماتش 1-0: كوفنتري وفولهام ونوتنجهام وسيتي وبرينتفورد — ماتشاتهم دايمًا فيها هدفين على الأقل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات: 274 ماتش، 96 فريق (5+ ماتشات). 1-0 أو 0-1 من منظور الفريق. من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkENVH335','mkENVL335','mkENVM335','mkENVN335','mkENVNAR335');

/* ===== v336: national teams at event level (Nations League, 104 matches) ===== */
window.CARD336A={n:48,rows:[["Germany",23.25,4],["France",20.5,4],["Armenia",18.25,4],["Spain",18.25,4],["Austria",17.75,4]],avg:27.19};
window.mkNTSH336=function(card,hn,an,s,gh,ga){
 const D=window.CARD336A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 المنتخبات: ألمانيا 23.25 تسديدة في الماتش',
  `<table><tr><th>المنتخب</th><th>تسديدات/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ألمانيا أكتر منتخب بيسدد (23.25 في الماتش)، وفرنسا 20.5. المتوسط العام في دوري الأمم 27.19 للماتش للفريقين مع بعض — يعني ألمانيا لوحدها بتاخد 85% من متوسط الماتش كله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المنتخبات: 104 ماتش (دوري الأمم، 1 أكتوبر–22 ديسمبر 2026)، 48 منتخب لعبوا 4+ ماتشات. التسديدات من أحداث ESPN الرسمية بعد إزالة المكرر. الأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.CARD336B={rows:[["Portugal",7.75,4],["France",7.25,4],["Belgium",7.0,4],["Germany",6.75,4],["Netherlands",6.25,4]],avg:8.81};
window.mkNTSOT336=function(card,hn,an,s,gh,ga){
 const D=window.CARD336B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 المنتخبات: البرتغال 7.75 تسديدة على المرمى',
  `<table><tr><th>المنتخب</th><th>على المرمى/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">البرتغال وفرنسا وبلجيكا فوق 7 تسديدات على المرمى في الماتش. متوسط السامبل <b dir="ltr">${D.avg}</b> لكل الماتش (الفريقين) — يعني الفرق دي لوحدها قريبة من متوسط الماتش كامل. الدقة أهم من الكمية: ألمانيا أكتر تسديد (23.25) بس 6.75 بس على المرمى (29%)، والبرتغال أقل تسديد وأكتر وصول للمرمى.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المنتخبات: 104 ماتش، 48 منتخب (4+ ماتشات). من أحداث ESPN الرسمية.</div>`);
};
window.CARD336C={rows:[["Romania",4.25,4],["San Marino",4.0,4],["Slovenia",3.5,4],["Montenegro",3.25,4],["Belarus",3.25,4]],avg:4.04};
window.mkNTCARD336=function(card,hn,an,s,gh,ga){
 const D=window.CARD336C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 المنتخبات: رومانيا 4.25 كارت في الماتش',
  `<table><tr><th>المنتخب</th><th>كروت/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">رومانيا وسان مارينو فوق 4 كروت في الماتش — أعلى من متوسط السامبل (${D.avg}). سان مارينو معروف إنه بيستقبل كتير فبيلعب دفاع متأخر، ورومانيا في مبارياتها الحاسمة نفس الحكاية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المنتخبات: 104 ماتش، 48 منتخب (4+ ماتشات). الكروت = أصفر وأحمر وأصفر تانية من أحداث ESPN.</div>`);
};
window.CARD336D={rows:[["Belarus",17.5,4],["San Marino",16.0,4],["Romania",14.25,4],["Georgia",13.5,4],["Finland",13.5,4]],avg:22.28};
window.mkNTSH336F=function(card,hn,an,s,gh,ga){
 const D=window.CARD336D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 المنتخبات: بيلاروسيا 17.5 خطأ في الماتش',
  `<table><tr><th>المنتخب</th><th>أخطاء/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى 5 منتخبات في الأخطاء كلهم فوق 13.5 خطأ في الماتش، والمتوسط العام ${D.avg} للماتش للفريقين. بيلاروسيا وسان مارينو في القمة — فرق بتدافع كتير فبتوقف اللعب أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المنتخبات: 104 ماتش، 48 منتخب (4+ ماتشات). الأخطاء من أحداث ESPN بعد إزالة المكرر.</div>`);
};
window.CARD336E={corn:[["Armenia",7.75,4],["Switzerland",7.5,4],["Albania",7.0,4],["Republic of Ireland",6.75,4]],off:[["Slovakia",3.75,4],["Portugal",2.75,4],["Italy",2.75,4],["Georgia",2.25,4]]};
window.mkNTCOR336=function(card,hn,an,s,gh,ga){
 const D=window.CARD336E;if(!D)return;
 const rc=D.corn.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 const ro=D.off.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 المنتخبات: أرمينيا 7.75 ركنية وسلوفاكيا 3.75 تسلل',
  `<div style="font-size:13px;line-height:1.9">أكتر ركنيات:</div>`+
  `<table style="margin-top:6px"><tr><th>المنتخب</th><th>ركنيات/ماتش</th><th>ماتشات</th></tr>${rc}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أكتر تسلل:</div>`+
  `<table style="margin-top:6px"><tr><th>المنتخب</th><th>تسلل/ماتش</th><th>ماتشات</th></tr>${ro}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أرمينيا بتاخد 7.75 ركنية في الماتش — أعلى من أي منتخب تاني، وسويسرا 7.5. سلوفاكيا 3.75 تسلل: أعلى بفارق واضح عن البرتغال وإيطاليا (2.75).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المنتخبات: 104 ماتش، 48 منتخب (4+ ماتشات). من أحداث ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkNTSH336','mkNTSOT336','mkNTCARD336','mkNTSH336F','mkNTCOR336');

/* ===== v337: player level across the three European competitions (306 matches, 981 goals) ===== */
window.CARD337A={rows:[["Kylian Mbappé","Real Madrid","الأبطال",7],["Bryan Linssen","NEC Nijmegen","الأوروبي",6],["Ibrahim Adel","FC Nordsjælland","المؤتمر",6],["Luis Suárez","Sporting CP","الأبطال",5],["Tasos Douvikas","Como","الأبطال",5],["Camilo Durán","Celtic","الأوروبي",5]]};
window.mkPLTOP337=function(card,hn,an,s,gh,ga){
 const D=window.CARD337A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td>${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('⚽ أوروبا: مبابي 7 أهداف في 306 ماتش',
  `<table><tr><th>اللاعب</th><th>الفريق</th><th>المسابقة</th><th>أهداف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى هداف في التلات مسابقات كلهم مع بعض: مبابي 7 في الأبطال، ولينسن 6 في الأوروبي، وعادل 6 في المؤتمر. 981 هدف في 306 ماتش، وأعلى هداف سجل 0.7% منهم — يعني مفيش هداف بيسحب المسابقة لوحده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل أوروبا: الأبطال 90 + الأوروبي 108 + المؤتمر 108 = 306 ماتش (13 أكتوبر–11 ديسمبر 2026)، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للاعب.</div>`);
};
window.CARD337B={rows:[["Manuel Akanji","Internazionale","الأبطال"],["Yéremy Pino","Crystal Palace","الأوروبي"],["Radoslaw Murawski","Lech Poznan","الأوروبي"],["Bafodé Diakité","AFC Bournemouth","الأوروبي"],["Oleksandr Romanchuk","Universitatea Craiova","المؤتمر"]]};
window.mkPLAST337=function(card,hn,an,s,gh,ga){
 const D=window.CARD337B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td>${o[2]}</td><td dir="ltr">4</td></tr>`).join('');
 card('⚽ صناعة الأهداف في أوروبا: 5 لاعيبة بـ4 أسيست',
  `<table><tr><th>اللاعب</th><th>الفريق</th><th>المسابقة</th><th>أسيست</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى رقم في الصناعة 4 أسيست — ومن 5 لاعيبة، 3 منهم في الدوري الأوروبي. لاحظ إن المدافعين في القايمة: أكانجي (قلب دفاع إنتر) وديـاكيتي (ظهير بورنموث) — يعني الأسيست مش حكر على المهاجمين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل أوروبا: 306 ماتش (الأبطال + الأوروبي + المؤتمر)، من أحداث ESPN الرسمية. الأسيست المسجل في الحدث الرسمي بس.</div>`);
};
window.CARD337C={rows:[["Ibrahim Adel","FC Nordsjælland","المؤتمر",6,3,9],["Yéremy Pino","Crystal Palace","الأوروبي",3,4,7],["Guilherme Smith","Union St.-Gilloise","الأوروبي",3,3,6]]};
window.mkPLBOTH337=function(card,hn,an,s,gh,ga){
 const D=window.CARD337C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td><td dir="ltr">${o[5]}</td></tr>`).join('');
 card('⚽ عادل 9 مساهمات: 6 أهداف و3 أسيست',
  `<table><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th><th>أسيست</th><th>المجموع</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">3 لاعيبة بس في 306 ماتش عندهم 3 أهداف و3 أسيست على الأقل. إبراهيم عادل أعلى مساهمات (9)، وبعده ييريمي بينو (7). اللاعيبة دول بيشاركوا في نسبة كبيرة من أهداف فرقهم — مش بس بيخلصوا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل أوروبا: 306 ماتش (13 أكتوبر–11 ديسمبر 2026)، من أحداث ESPN الرسمية.</div>`);
};
window.CARD337D={rows:[["Nicolo Tresoldi","Club Brugge","الأبطال",5,10,50],["Donyell Malen","AS Roma","الأبطال",5,11,45],["Camilo Durán","Celtic","الأوروبي",5,11,45],["Niklas Castro","SK Brann","المؤتمر",4,9,44],["Bryan Linssen","NEC Nijmegen","الأوروبي",6,14,43]]};
window.mkPLSHARE337=function(card,hn,an,s,gh,ga){
 const D=window.CARD337D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td><td dir="ltr">${o[5]}%</td></tr>`).join('');
 card('⚽ تريسولدي سجل نص أهداف فريقه',
  `<table><tr><th>اللاعب</th><th>الفريق</th><th>أهدافه</th><th>أهداف الفريق</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تريسولدي سجل 5 من 10 أهداف كلوب بروج في الأبطال (50%)، ومالين 5 من 11 لروما. الفرق دي بتعتمد على لاعب واحد في نص أهدافها — لو اللاعب ده غاب أو اتغطى، الفريق بيبقى شبه مسلوب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل أوروبا: 306 ماتش. النسبة من أهداف الفريق في نفس المسابقة (الأهداف العكسية مش محسوبة للاعب).</div>`);
};
window.CARD337E={n:306,g:981,pl:1252};
window.mkPLTOT337=function(card,hn,an,s,gh,ga){
 const D=window.CARD337E;if(!D)return;
 card('⚽ أوروبا: 981 هدف على 1,252 لاعب',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في التلات مسابقات، <b dir="ltr">${D.g}</b> هدف، اتسجلوا بأسماء <b dir="ltr">${D.pl}</b> لاعب في بيانات ESPN.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">متوسط الهدف لكل لاعب مسجل: 0.78 — يعني أغلب اللاعيبة سجلوا هدف واحد بس في المسابقة. الهجوم في الكؤوس موزع على الفرق كلها، مش على نجم واحد: أعلى هداف 7 أهداف من 981 (0.7%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل أوروبا: الأبطال 90 + الأوروبي 108 + المؤتمر 108 = 306 ماتش (13 أكتوبر–11 ديسمبر 2026). عدد اللاعيبة = صفوف اللاعبين في بيانات الأحداث (لاعب + فريق).</div>`);
};
window.MLNEXT.push('mkPLTOP337','mkPLAST337','mkPLBOTH337','mkPLSHARE337','mkPLTOT337');

/* ===== v338: Boxing Day round — 46 matches, 8 divisions, 125 goals (26 Dec 2025) ===== */
window.CARD338A={n:46,g:125,gpm:2.72,rows:[["الإنجليزي الأول (League One)",12,37,3.08],["السعودي",3,10,3.33],["الإنجليزي التاني (League Two)",12,22,1.83],["التشامبيونشيب",12,27,2.25],["البلجيكي",4,16,4.0],["الإيطالي التاني",1,3,3.0],["الإنجليزي الممتاز",1,1,1.0],["الأسترالي",1,9,9.0]]};
window.mkBXG338=function(card,hn,an,s,gh,ga){
 const D=window.CARD338A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🎁 بوكسينج داي: 46 ماتش و125 هدف في 8 دوريات',
  `<div style="font-size:14px;line-height:1.95">يوم 26 ديسمبر: <b dir="ltr">${D.n}</b> ماتش مكتمل في 8 دوريات، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش، أقل من متوسط الخمسة الكبار (3.0).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أغرب رقم في اليوم: الإنجليزي الأول (League One) سجل 3.08 هدف في الماتش، والدرجة اللي تحته (League Two) 1.83 — نفس البلد ونفس اليوم وبينهم 1.25 هدف. البلجيكي 4 أهداف في الماتش من 4 ماتشات بس، والأسترالي ماتش واحد فيه 9 أهداف سحب رقمه لوحده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل بوكسينج داي: 46 ماتش مكتمل (26 ديسمبر 2025) في 8 دوريات — الإنجليزي الممتاز 1، التشامبيونشيب 12، League One 12، League Two 12، البلجيكي 4، السعودي 3، الإيطالي التاني 1، الأسترالي 1. من نتايج ESPN الرسمية. الرقم تقدير محسوب مش إحصائية رسمية، والدوريات اللي فيها ماتش أو تلاتة أرقامها مش ثابتة.</div>`);
};
window.CARD338B={n:46,g:125,med:44,fh:69,sh:56,fhp:55.2,b:[["0-14",15,12.0],["15-29",30,24.0],["30-44",18,14.4],["45-59",19,15.2],["60-74",16,12.8],["75-89",27,21.6]],late:12,added:9};
window.mkBXT338=function(card,hn,an,s,gh,ga){
 const D=window.CARD338B;if(!D)return;
 const rows=D.b.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🎁 أهداف بوكسينج داي: الشوط الأول أكتر من التاني',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الشوط الأول فيه <b dir="ltr">${D.fh}</b> هدف (<b dir="ltr">${D.fhp}%</b>) والتاني <b dir="ltr">${D.sh}</b> — عكس السامبل الكبير اللي الشوط التاني فيه 59.8%. أعلى ربع ساعة هي 15-29 بـ<b dir="ltr">30</b> هدف (24%)، والوسيط دقيقة <b dir="ltr">${D.med}</b>. <b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85 و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل بوكسينج داي: 46 ماتش، 125 هدف (26 ديسمبر 2025)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية (45 أو 90).</div>`);
};
window.CARD338C={n:46,w:27,d:6,l:7,tot:40,wp:67.5,dp:15.0,lp:17.5,zz:6,htzz:11,htzzp:23.9,htw:20,htn:27,htwp:74.1,cmb:4};
window.mkBXF338=function(card,hn,an,s,gh,ga){
 const D=window.CARD338C;if(!D)return;
 card('🎁 اللي بيسجل الأول في بوكسينج داي بيكسب 67.5%',
  `<table><tr><th>اللي سجل الأول</th><th>ماتشات</th><th>٪</th></tr><tr><td>كسب</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.wp}%</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}%</td></tr><tr><td>خسر</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}%</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.tot}</b> ماتش فيها أهداف، اللي سجل الأول كسب <b dir="ltr">${D.wp}%</b> وخسر <b dir="ltr">${D.lp}%</b> بس. الشوط الأول خلص 0-0 في <b dir="ltr">${D.htzz}</b> ماتش (<b dir="ltr">${D.htzzp}%</b>)، ومتصدر الشوط الأول كسب <b dir="ltr">${D.htw}</b> من <b dir="ltr">${D.htn}</b> (<b dir="ltr">${D.htwp}%</b>). <b dir="ltr">${D.cmb}</b> فرق كانت متأخرة في الشوط الأول وكسبت — منهم Wrexham اللي كان متأخر 1-2 عن شيفيلد يونايتد وخلصها 5-3.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل بوكسينج داي: 46 ماتش (26 ديسمبر 2025)، من نتايج وأحداث ESPN الرسمية. ${D.zz} ماتش خلص 0-0 فمش داخلين في حساب «اللي سجل الأول». الرقم تقدير محسوب.</div>`);
};
window.CARD338D={n:46,shots:1162,sot:404,conv:10.8,sotp:34.8,spg:9.3,per:[["تسديدات",12.6],["على المرمى",4.4],["ركنيات",5.1],["أخطاء",11.4],["إنذارات",2.0],["طرد",0.11]],yc:182,rc:10,pen:11,penshots:14};
window.mkBXS338=function(card,hn,an,s,gh,ga){
 const D=window.CARD338D;if(!D)return;
 const rows=D.per.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🎁 9.3 تسديدة لكل هدف في بوكسينج داي',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.shots}</b> تسديدة في 46 ماتش، <b dir="ltr">${D.sot}</b> على المرمى (<b dir="ltr">${D.sotp}%</b>)، و125 هدف — تحويل <b dir="ltr">${D.conv}%</b>. كل هدف كلف <b dir="ltr">${D.spg}</b> تسديدة.</div>`+
  `<table style="margin-top:8px"><tr><th>لكل فريق في الماتش</th><th>متوسط</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إجمالي اليوم: <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد، و<b dir="ltr">${D.pen}</b> بلنتي من <b dir="ltr">${D.penshots}</b> (78.6%). الأرقام دي على مستوى الفريق في الماتش — 92 حالة فريق-ماتش في السامبل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل بوكسينج داي: 46 ماتش (26 ديسمبر 2025)، إحصاءات الأحداث كاملة عند ESPN لكل ماتشات اليوم ده. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.CARD338E={big:[["Newcastle Jets","4-5","Macarthur FC"],["Wrexham","5-3","Sheffield United"],["Racing Genk","3-5","Club Brugge"],["Burton Albion","5-1","Northampton Town"],["Huddersfield Town","5-0","Port Vale"]],sc:[["1-0",10],["0-0",6],["1-2",6],["1-1",5],["2-1",5]],hg:72,ag:53,hgs:57.6,four:12,zz:6};
window.mkBXB338=function(card,hn,an,s,gh,ga){
 const D=window.CARD338E;if(!D)return;
 const bg=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 const sc=D.sc.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🎁 نيو كاسل جيتس 4-5 وأكبر نتايج بوكسينج داي',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${bg}</table>`+
  `<div style="font-size:13px;line-height:1.9;margin-top:10px">أشهر نتايج اليوم:</div>`+
  `<table style="margin-top:6px"><tr><th>النتيجة</th><th>مرات</th></tr>${sc}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ماتش واحد في أستراليا فيه 9 أهداف (4-5) هو أكبر ماتش في اليوم، و<b dir="ltr">${D.four}</b> ماتش فيه 4 أهداف أو أكتر (26.1%). أهداف الأرض <b dir="ltr">${D.hg}</b> مقابل <b dir="ltr">${D.ag}</b> للضيف (<b dir="ltr">${D.hgs}%</b>)، و<b dir="ltr">${D.zz}</b> ماتش خلص سلبي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل بوكسينج داي: 46 ماتش في 8 دوريات (26 ديسمبر 2025)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.MLNEXT.push('mkBXG338','mkBXT338','mkBXF338','mkBXS338','mkBXB338');

/* ===== v338: dashboard refresh — 13 samples, 1,981 matches, 5,864 goals ===== */
window.CARD329A={tot:1981,goals:5864,gpm:2.96,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["بوكسينج داي 26 ديس",46,2.72],["آسيا وأفريقيا (دوري)",172,2.44]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["آسيا وأفريقيا",172,19,11.0],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:1981,goals:5864,gpm:2.96,n:13};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"]],tot:1981};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.44 في آسيا وأفريقيا — فرق 1.23 هدف في الماتش بين أعلى وأقل مسابقة. بوكسينج داي (2.72) قعد في نص الجدول: يوم كامل من 8 دوريات مش أهداف أكتر من الطبيعي. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274 (1 نوفمبر–14 ديسمبر)، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDZZ329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('📊 الماتشات السلبية: من 13% لصفر',
  `<table><tr><th>السامبل</th><th>0-0</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بوكسينج داي أعلى نسبة سلبي في كل السامبلات: 6 ماتشات 0-0 من 46 (13%) — أعلى من آسيا وأفريقيا (11%) اللي كانت القمة. الأمريكتين 2.5%، وجولات ديسمبر صفر من 36. الفرق بين 13% و2.5% هو الفرق بين دوري بيقفل ودوري بيفتح.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من نتايج ESPN الرسمية. 0-0 = الماتش خلص بلا أهداف من الفريقين.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 1,981 ماتش و5,864 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 13 سامبل (1 نوفمبر–26 ديسمبر 2025). الرقم تقدير محسوب.</div>`);
};

/* ===== v339: 27-28 December round — 53 matches, 9 divisions, 126 goals ===== */
window.CARD339A={n:53,g:126,gpm:2.38,rows:[["الأسترالي",2,9,4.5],["البرتغالي",6,22,3.67],["الاسكتلندي الممتاز",6,15,2.5],["الإنجليزي الممتاز",9,21,2.33],["السعودي",3,7,2.33],["الاسكتلندي التاني",5,11,2.2],["الإيطالي الممتاز",9,19,2.11],["البلجيكي",4,7,1.75],["الإيطالي التاني",9,15,1.67]]};
window.mkR339A=function(card,hn,an,s,gh,ga){
 const D=window.CARD339A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🎯 جولة 27-28 ديسمبر: أهدأ جولة في التطبيق',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 9 دوريات يومي 27 و28 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش، أقل من بوكسينج داي (2.72) ومن الخمسة الكبار (3.0).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المفارقة إن أعلى وأقل دوري في نفس الجولة أوروبيين: البرتغالي 3.67 هدف في الماتش، والإيطالي التاني 1.67 — فرق هدفين كاملين. الإيطالي التاني كمان مفيش فيه ولا فوز للضيف (6 فوز أرض و3 تعادل من 9).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 27-28 ديسمبر: 53 ماتش مكتمل (42 يوم 27 + 11 يوم 28) في 9 دوريات — الإنجليزي الممتاز 9، الإيطالي الممتاز 9، الإيطالي التاني 9، البرتغالي 6، الاسكتلندي الممتاز 6، الاسكتلندي التاني 5، البلجيكي 4، السعودي 3، الأسترالي 2. من نتايج ESPN الرسمية. الرقم تقدير محسوب، والدوريات اللي فيها ماتشين أو تلاتة أرقامها مش ثابتة.</div>`);
};
window.CARD339B={n:53,dr:19,dp:35.8,prev:29.7,sc:[["1-1",10],["0-0",6],["2-2",3]],lg:[["الاسكتلندي التاني",5,4],["البرتغالي",6,3],["الإيطالي التاني",9,3],["البلجيكي",4,2],["الإنجليزي الممتاز",9,2],["الإيطالي الممتاز",9,2],["الاسكتلندي الممتاز",6,2],["السعودي",3,1],["الأسترالي",2,0]]};
window.mkR339B=function(card,hn,an,s,gh,ga){
 const D=window.CARD339B;if(!D)return;
 const sc=D.sc.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 const lg=D.lg.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 19 تعادل من 53: أعلى نسبة تعادل في التطبيق',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.dr}</b> تعادل من <b dir="ltr">${D.n}</b> ماتش — <b dir="ltr">${D.dp}%</b>، أعلى من آسيا وأفريقيا (29.7%) اللي كانت القمة، ومن بوكسينج داي (26.1%).</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة</th><th>مرات</th></tr>${sc}</table>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>تعادل</th></tr>${lg}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-1 أشهر نتيجة في الجولة (10 مرات) و0-0 ست مرات و2-2 تلاتة. الاسكتلندي التاني تعادل في 4 من 5، والبرتغالي في 3 من 6 — منهم براغا 2-2 بنفيكا. الأسترالي هو الوحيد اللي مفيش فيه تعادل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 27-28 ديسمبر: 53 ماتش (27-28 ديسمبر 2025)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض. 53 ماتش سامبل صغير للنسب — التعادل بيرتفع وينخفض من جولة لجولة.</div>`);
};
window.CARD339C={rows:[["Chelsea","1-2","Aston Villa"],["Nottingham Forest","1-2","Manchester City"],["West Ham United","0-1","Fulham"],["Crystal Palace","0-1","Tottenham"],["Lecce","0-3","Como"],["Torino","1-2","Cagliari"],["Pisa","0-2","Juventus"],["Cremonese","0-2","Napoli"],["Atalanta","0-1","Internazionale"]],aw:9,n:18,hp:5,dp:4};
window.mkR339C=function(card,hn,an,s,gh,ga){
 const D=window.CARD339C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🎯 إنجلترا وإيطاليا: الضيف كسب نص الماتشات',
  `<div style="font-size:14px;line-height:1.95">في الإنجليزي والإيطالي الممتاز مع بعض (<b dir="ltr">${D.n}</b> ماتش): الضيف كسب <b dir="ltr">${D.aw}</b>، صاحب الأرض <b dir="ltr">${D.hp}</b>، وتعادل <b dir="ltr">${D.dp}</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الضيف كسب بنتايج مقنعة مش بهدف حظ: كومو 3-0 في ليتشي، يوفنتوس ونابولي 2-0 بره، سيتي وفيلا 2-1. وده عكس فكرة «الأرض بتفرق» — في الجولتين دول الأرض كانت هي اللي بتدافع.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 27-28 ديسمبر: 18 ماتش من الإنجليزي الممتاز (9) والإيطالي الممتاز (9)، 27-28 ديسمبر 2025، من نتايج ESPN الرسمية. 18 ماتش سامبل صغير جدًا للنسب.</div>`);
};
window.CARD339D={n:53,g:126,med:45,bands:[["0-14",18,14.3],["15-29",20,15.9],["30-44",19,15.1],["45-59",29,23.0],["60-74",20,15.9],["75-89",20,15.9]],h1:66,h2:60,late:12,added:13,htzz:16,htzzp:30.2};
window.mkR339D=function(card,hn,an,s,gh,ga){
 const D=window.CARD339D;if(!D)return;
 const rows=D.bands.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🎯 الأهداف بتتكدس في أول ربع ساعة بعد الشوط',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ربع الساعة 45-59 فيه <b dir="ltr">29</b> هدف (23%) — أعلى ربع في الجولة بفارق واضح عن باقي الأرباع (18-20 هدف). الوسيط دقيقة <b dir="ltr">${D.med}</b>، والشوط الأول <b dir="ltr">${D.h1}</b> هدف مقابل <b dir="ltr">${D.h2}</b> في التاني. <b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85 و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">وفي نفس الوقت <b dir="ltr">${D.htzz}</b> ماتش (<b dir="ltr">${D.htzzp}%</b>) خلص الشوط الأول بتاعه 0-0 — يعني الأهداف بتيجي بعد الاستراحة بزخم، أو مش بتيجي خالص.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 27-28 ديسمبر: 53 ماتش، 126 هدف (27-28 ديسمبر 2025)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية.</div>`);
};
window.CARD339E={big:[["Livingston","2-4","Celtic"],["Brentford","4-1","AFC Bournemouth"],["Hibernian","3-2","Heart of Midlothian"],["Estoril","4-1","Alverca"],["FC Famalicao","2-3","Estrela"]],sh:1384,sot:472,conv:9.1,spg:11.0,yc:216,rc:7,pen:7};
window.mkR339E=function(card,hn,an,s,gh,ga){
 const D=window.CARD339E;if(!D)return;
 const rows=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🎯 11 تسديدة لكل هدف وأكبر نتايج الجولة',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px"><b dir="ltr">${D.sh}</b> تسديدة في الجولة، <b dir="ltr">${D.sot}</b> على المرمى (34.1%)، و126 هدف — تحويل <b dir="ltr">${D.conv}%</b>، و<b dir="ltr">${D.spg}</b> تسديدة لكل هدف. ده أسوأ تحويل في السامبلات الكبيرة: بوكسينج داي كان 9.3 تسديدة لكل هدف.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">الجولة كمان كانت أنضف انضباطيًا: <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد في 53 ماتش، و<b dir="ltr">${D.pen}</b> بلنتي كلهم دخلوا. أكبر نتيجة: ليفينجستون 2-4 سيلتيك، وبعدها برينتفورد 4-1 بورنموث وهيبس 3-2 هارتس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 27-28 ديسمبر: 53 ماتش (27-28 ديسمبر 2025)، إحصاءات الأحداث كاملة عند ESPN لكل ماتشات الجولة. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.MLNEXT.push('mkR339A','mkR339B','mkR339C','mkR339D','mkR339E');

/* ===== v339: dashboard refresh — 14 samples, 2,034 matches, 5,990 goals ===== */
window.CARD329A={tot:2034,goals:5990,gpm:2.95,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["بوكسينج داي 26 ديس",46,2.72],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2034,goals:5990,gpm:2.95,n:14};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"]],tot:2034};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. جولة 27-28 دي أهدأ جولة في التطبيق، وبوكسينج داي (2.72) قعد في نص الجدول. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، جولة 27-28 ديسمبر 53. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,034 ماتش و5,990 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 14 سامبل (1 نوفمبر–28 ديسمبر 2025). الرقم تقدير محسوب.</div>`);
};

/* ===== v340: 29-31 December round — 61 matches, 9 divisions, 157 goals ===== */
window.CARD340A={n:61,g:157,gpm:2.57,rows:[["الأسترالي",3,13,4.33],["الإيطالي الممتاز",1,4,4.0],["الإنجليزي الممتاز",6,21,3.5],["الاسكتلندي الممتاز",5,14,2.8],["السعودي",9,25,2.78],["الإنجليزي الأول (League One)",12,29,2.42],["التشامبيونشيب",12,25,2.08],["الإنجليزي التاني (League Two)",12,24,2.0],["البرتغالي",1,2,2.0]],days:[["29 ديسمبر",42,95,2.26],["30 ديسمبر",14,42,3.0],["31 ديسمبر",5,20,4.0]]};
window.mkR340A=function(card,hn,an,s,gh,ga){
 const D=window.CARD340A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 const dy=D.days.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🎆 جولة 29-31 ديسمبر: 61 ماتش و157 هدف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 9 دوريات على تلات أيام، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش، أعلى من جولة 27-28 (2.38) وأقل من بوكسينج داي (2.72).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<table style="margin-top:8px"><tr><th>اليوم</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${dy}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التلات أيام مش زي بعض: 29 ديسمبر 2.26 هدف في الماتش، 30 ديسمبر 3.0، و31 ديسمبر (5 ماتشات بس) 4.0. ليلة رأس السنة كانت أعلى يوم في الأسبوع كله — بس 5 ماتشات سامبل صغير جدًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 29-31 ديسمبر: 61 ماتش مكتمل (42 يوم 29 + 14 يوم 30 + 5 يوم 31) في 9 دوريات — التشامبيونشيب 12، League One 12، League Two 12، السعودي 9، الإنجليزي الممتاز 6، الاسكتلندي 5، الأسترالي 3، الإيطالي الممتاز 1، البرتغالي 1. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD340B={n:61,hw:24,hp:39.3,dr:11,dp:18.0,aw:26,ap:42.6};
window.mkR340B=function(card,hn,an,s,gh,ga){
 const D=window.CARD340B;if(!D)return;
 card('🎆 أول مرة: الضيف بيكسب أكتر من صاحب الأرض',
  `<table><tr><th></th><th>الجولة</th><th>كل السامبلات</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">45.7</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">23.8</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">30.5</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في 61 ماتش: الضيف كسب <b dir="ltr">${D.aw}</b> وصاحب الأرض <b dir="ltr">${D.hw}</b>، وتعادل <b dir="ltr">${D.dr}</b> بس (18%). دي أول جولة في التطبيق الضيف فيها بيكسب أكتر من الأرض، وأقل جولة في التعادل بعد جولات 19-21 ديسمبر (16.7%).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">السعودي هو اللي عمل الفرق: 6 فوز للضيف من 9 ماتشات. والتشامبيونشيب 5-5 بين الأرض والضيف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 29-31 ديسمبر: 61 ماتش (29-31 ديسمبر 2025)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض. 61 ماتش سامبل صغير للنسب — الأرقام دي بتقلب من جولة لجولة.</div>`);
};
window.CARD340C={n:61,g:157,med:49,bands:[["0-14",23,14.6],["15-29",23,14.6],["30-44",20,12.7],["45-59",28,17.8],["60-74",24,15.3],["75-89",39,24.8]],h1:73,h2:84,late:23,added:18};
window.mkR340C=function(card,hn,an,s,gh,ga){
 const D=window.CARD340C;if(!D)return;
 const rows=D.bands.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🎆 39 هدف في آخر ربع ساعة: الجولة بتتفتح متأخر',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آخر ربع ساعة (75-89) فيه <b dir="ltr">39</b> هدف — 24.8% من أهداف الجولة، أعلى ربع بفارق كبير عن باقي الأرباع (20-28). <b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85 و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع. الوسيط دقيقة <b dir="ltr">${D.med}</b>، والشوط التاني <b dir="ltr">${D.h2}</b> هدف مقابل <b dir="ltr">${D.h1}</b> في الأول.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 29-31 ديسمبر: 61 ماتش، 157 هدف (29-31 ديسمبر 2025)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية.</div>`);
};
window.CARD340D={n:61,w:47,wp:79.7,d:9,dp:15.3,l:3,lp:5.1,tot:59,htzz:17,htzzp:27.9,htw:30,htn:36,htwp:83.3,cmb:1};
window.mkR340D=function(card,hn,an,s,gh,ga){
 const D=window.CARD340D;if(!D)return;
 card('🎆 اللي بيسجل الأول كسب 79.7% — أعلى رقم في التطبيق',
  `<table><tr><th>اللي سجل الأول</th><th>ماتشات</th><th>٪</th></tr><tr><td>كسب</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.wp}%</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}%</td></tr><tr><td>خسر</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}%</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.tot}</b> ماتش فيها أهداف، اللي سجل الأول كسب <b dir="ltr">${D.wp}%</b> وخسر <b dir="ltr">${D.lp}%</b> بس — أعلى من بوكسينج داي (67.5%) ومن جولة 27-28 (59.6%). ومتصدر الشوط الأول كسب <b dir="ltr">${D.htw}</b> من <b dir="ltr">${D.htn}</b> (<b dir="ltr">${D.htwp}%</b>)، و<b dir="ltr">${D.cmb}</b> ماتش واحد بس اتعمل فيه ريمونتادا من تأخر في الشوط الأول.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">الشوط الأول خلص 0-0 في <b dir="ltr">${D.htzz}</b> ماتش (<b dir="ltr">${D.htzzp}%</b>) — يعني في أغلب الماتشات كان في هدف قبل الاستراحة، واللي سجله كمّل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 29-31 ديسمبر: 61 ماتش (29-31 ديسمبر 2025)، من نتايج وأحداث ESPN الرسمية. ماتشين خلصوا 0-0 فمش داخلين في حساب «اللي سجل الأول». الرقم تقدير محسوب.</div>`);
};
window.CARD340E={big:[["Melbourne Victory","5-1","Wellington Phoenix"],["Arsenal","4-1","Aston Villa"],["Stockport County","4-2","Doncaster Rovers"],["Blackpool","4-0","Rotherham United"],["Crawley Town","1-3","Bromley"]],sh:1581,sot:495,conv:9.9,spg:10.1,yc:225,rc:8,four:16};
window.mkR340E=function(card,hn,an,s,gh,ga){
 const D=window.CARD340E;if(!D)return;
 const rows=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🎆 ميلبورن 5-1 وأرسنال 4-1 في أكبر نتايج الجولة',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px"><b dir="ltr">${D.four}</b> ماتش من 61 فيهم 4 أهداف أو أكتر (26.2%)، و2-1 و0-1 أشهر نتيجة (8 مرات لكل واحدة). أرسنال 4-1 على أستون فيلا كان أكبر ماتش في الإنجليزي الممتاز الأسبوع ده.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">التسديد: <b dir="ltr">${D.sh}</b> تسديدة، <b dir="ltr">${D.sot}</b> على المرمى (31.3%)، و157 هدف — تحويل <b dir="ltr">${D.conv}%</b> و<b dir="ltr">${D.spg}</b> تسديدة لكل هدف. <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد في 61 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 29-31 ديسمبر: 61 ماتش (29-31 ديسمبر 2025)، إحصاءات الأحداث كاملة عند ESPN. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.MLNEXT.push('mkR340A','mkR340B','mkR340C','mkR340D','mkR340E');

/* ===== v340: dashboard refresh — 15 samples, 2,095 matches, 6,147 goals ===== */
window.CARD329A={tot:2095,goals:6147,gpm:2.93,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["بوكسينج داي 26 ديس",46,2.72],["جولة 29-31 ديس",61,2.57],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["جولة 29-31 ديس",61,39.3],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["جولة 29-31 ديس",61,18.0],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["جولة 29-31 ديس",61,2,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2095,goals:6147,gpm:2.93,n:15};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"],["جولة 29-31 ديسمبر (9 دوريات)",61,"29–31 ديس"]],tot:2095};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. التلات سامبلات الجديدة (بوكسينج داي 2.72، 29-31 ديسمبر 2.57، 27-28 ديسمبر 2.38) كلهم تحت متوسط الخمسة الكبار — أسبوع الأعياد مكانش أهداف أكتر من الطبيعي. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، جولة 27-28 ديسمبر 53، جولة 29-31 ديسمبر 61. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,095 ماتش و6,147 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 15 سامبل (1 نوفمبر–31 ديسمبر 2025). الرقم تقدير محسوب.</div>`);
};

/* ===== v341: New Year round 1-4 January — 148 matches, 14 divisions, 391 goals ===== */
window.CARD341A={n:148,g:391,gpm:2.64,rows:[["الإسباني التاني",11,37,3.36],["السعودي",9,28,3.11],["الإسباني الممتاز",10,31,3.1],["البرتغالي",9,27,3.0],["الفرنسي التاني",8,22,2.75],["التشامبيونشيب",20,54,2.7],["الأسترالي",5,13,2.6],["الفرنسي الممتاز",9,23,2.56],["الإنجليزي التاني (League Two)",14,35,2.5],["الإنجليزي الأول (League One)",20,49,2.45],["الإنجليزي الممتاز",14,34,2.43],["الاسكتلندي الممتاز",6,13,2.17],["الاسكتلندي التاني",3,6,2.0],["الإيطالي الممتاز",10,19,1.9]],days:[["1 يناير",41,87,2.12],["2 يناير",10,30,3.0],["3 يناير",47,127,2.7],["4 يناير",50,147,2.94]]};
window.mkR341A=function(card,hn,an,s,gh,ga){
 const D=window.CARD341A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 const dy=D.days.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🎊 رأس السنة: 148 ماتش و391 هدف في 14 دوري',
  `<div style="font-size:14px;line-height:1.95">أكبر سامبل جولة في التطبيق: <b dir="ltr">${D.n}</b> ماتش في 4 أيام (1-4 يناير)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<table style="margin-top:8px"><tr><th>اليوم</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${dy}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أول يوم في السنة كان أهدأ يوم (2.12)، وبعدها الأرقام طلعت: 3.0 و2.7 و2.94. والأغرب إن الإيطالي الممتاز كان أقل دوري في الأسبوع كله (1.90 هدف في الماتش) — أقل من الاسكتلندي التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل رأس السنة: 148 ماتش مكتمل (41 يوم 1 يناير + 10 يوم 2 + 47 يوم 3 + 50 يوم 4) في 14 دوري — التشامبيونشيب 20، League One 20، eng.1 14، League Two 14، esp.2 11، esp.1 10، ita.1 10، fra.1 9، por.1 9، ksa.1 9، fra.2 8، sco.1 6، aus.1 5، sco.2 3. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD341B={rows:[["الإسباني التاني",11,37,3.36],["الإسباني الممتاز",10,31,3.1],["الفرنسي الممتاز",9,23,2.56],["الإنجليزي الممتاز",14,34,2.43],["الإيطالي الممتاز",10,19,1.9]]};
window.mkR341B=function(card,hn,an,s,gh,ga){
 const D=window.CARD341B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🎊 إسبانيا 3.1 وإيطاليا 1.9 في نفس الأسبوع',
  `<table><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الإسباني التاني 3.36 والإسباني الممتاز 3.10 — أعلى اتنين في السامبل. وفي نفس الأربع أيام الإيطالي الممتاز 1.90: 19 هدف في 10 ماتشات. الفرق بينهم 1.2 هدف في الماتش، والإنجليزي (2.43) قعد في النص.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">في إسبانيا 10 ماتشات في الممتاز فيهم 31 هدف منهم ريال مدريد 5-1 بيتيس، وفي إيطاليا 10 ماتشات فيهم 19 هدف بس — 4 تعادلات و3 فوز للضيف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل رأس السنة: 148 ماتش (1-4 يناير 2026)، من نتايج ESPN الرسمية. الدوريات الخمسة الكبار هنا 52 ماتش بس — الفروق بينهم في أسبوع واحد مش حكم على الدوري كله.</div>`);
};
window.CARD341C={n:148,g:391,med:53,bands:[["0-14",45,11.5],["15-29",53,13.6],["30-44",50,12.8],["45-59",85,21.7],["60-74",62,15.9],["75-89",96,24.6]],h1:163,h2:228,h2p:58.3,late:61,added:46};
window.mkR341C=function(card,hn,an,s,gh,ga){
 const D=window.CARD341C;if(!D)return;
 const rows=D.bands.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🎊 96 هدف في آخر ربع ساعة و61 بعد الدقيقة 85',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آخر ربع ساعة لوحده فيه <b dir="ltr">96</b> هدف من 391 (24.6%)، وربع الساعة الأول بعد الاستراحة (45-59) فيه <b dir="ltr">85</b> (21.7%). <b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85 و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع — يعني في هدف في الوقت بدل الضائع في ماتش من كل 3 تقريبًا.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">الشوط التاني <b dir="ltr">${D.h2}</b> هدف (<b dir="ltr">${D.h2p}%</b>) مقابل <b dir="ltr">${D.h1}</b> في الأول، والوسيط دقيقة <b dir="ltr">${D.med}</b>. ده نفس اتجاه السامبل الكبير (59.8% في الشوط التاني).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل رأس السنة: 148 ماتش، 391 هدف (1-4 يناير 2026)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية.</div>`);
};
window.CARD341D={n:148,w:97,wp:69.8,d:31,dp:22.3,l:11,lp:7.9,tot:139,htzz:47,htzzp:31.8,htw:65,htn:86,htwp:75.6,cmb:4};
window.mkR341D=function(card,hn,an,s,gh,ga){
 const D=window.CARD341D;if(!D)return;
 card('🎊 اللي سجل الأول كسب 69.8% — والتعادل 22.3%',
  `<table><tr><th>اللي سجل الأول</th><th>ماتشات</th><th>٪</th></tr><tr><td>كسب</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.wp}%</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}%</td></tr><tr><td>خسر</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}%</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.tot}</b> ماتش فيها أهداف: اللي سجل الأول كسب <b dir="ltr">${D.wp}%</b>، وتعادل <b dir="ltr">${D.dp}%</b>، وخسر <b dir="ltr">${D.lp}%</b> بس. الشوط الأول خلص 0-0 في <b dir="ltr">${D.htzz}</b> ماتش من 148 (<b dir="ltr">${D.htzzp}%</b>) — أعلى نسبة في السامبلات الكبيرة، ومتصدر الشوط الأول كسب <b dir="ltr">${D.htw}</b> من <b dir="ltr">${D.htn}</b> (<b dir="ltr">${D.htwp}%</b>).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل رأس السنة: 148 ماتش (1-4 يناير 2026)، من نتايج وأحداث ESPN الرسمية. 9 ماتشات خلصوا 0-0 فمش داخلين في حساب «اللي سجل الأول». الرقم تقدير محسوب.</div>`);
};
window.CARD341E={big:[["Lincoln City","5-2","Peterborough United"],["Real Madrid","5-1","Real Betis"],["Port Vale","5-1","Blackpool"],["Bristol City","5-0","Portsmouth"],["Everton","2-4","Brentford"],["Estrela","3-3","Braga"]],sh:3621,sot:1216,conv:10.8,spg:9.3,yc:554,rc:30,zz:9};
window.mkR341E=function(card,hn,an,s,gh,ga){
 const D=window.CARD341E;if(!D)return;
 const rows=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🎊 لينكولن 5-2 وريال مدريد 5-1: أكبر نتايج رأس السنة',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px"><b dir="ltr">${D.sh}</b> تسديدة في السامبل، <b dir="ltr">${D.sot}</b> على المرمى (33.6%)، و391 هدف — تحويل <b dir="ltr">${D.conv}%</b>، و<b dir="ltr">${D.spg}</b> تسديدة لكل هدف. <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد في 148 ماتش (0.2 طرد في الماتش)، و<b dir="ltr">${D.zz}</b> ماتش 0-0.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل رأس السنة: 148 ماتش (1-4 يناير 2026)، إحصاءات الأحداث كاملة عند ESPN. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.MLNEXT.push('mkR341A','mkR341B','mkR341C','mkR341D','mkR341E');

/* ===== v341: dashboard refresh — 16 samples, 2,243 matches, 6,538 goals ===== */
window.CARD329A={tot:2243,goals:6538,gpm:2.91,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["بوكسينج داي 26 ديس",46,2.72],["رأس السنة 1-4 ينا",148,2.64],["جولة 29-31 ديس",61,2.57],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["رأس السنة 1-4 ينا",148,44.6],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["جولة 29-31 ديس",61,39.3],["آسيا وأفريقيا",172,37.2]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["رأس السنة 1-4 ينا",148,27.0],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["جولة 29-31 ديس",61,18.0],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["رأس السنة 1-4 ينا",148,9,6.1],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["جولة 29-31 ديس",61,2,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2243,goals:6538,gpm:2.91,n:16};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"],["جولة 29-31 ديسمبر (9 دوريات)",61,"29–31 ديس"],["رأس السنة (14 دوري)",148,"1–4 ينا"]],tot:2243};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. سامبل رأس السنة (148 ماتش، 2.64) هو أكبر سامبل جولة عندنا، وأقل شوية من متوسط قاعدة البيانات (2.91) — لأن الأسبوع ده فيه دوريات دفاعية زي الإيطالي (1.90). إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، 27-28 ديسمبر 53، 29-31 ديسمبر 61، رأس السنة 148. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,243 ماتش و6,538 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار و148 من رأس السنة هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 16 سامبل (1 نوفمبر 2025–4 يناير 2026). الرقم تقدير محسوب.</div>`);
};

/* ===== v342: 5-8 January round + cross-database team index (2,271 matches, 705 teams) ===== */
window.CARD342A={n:28,g:83,gpm:2.96,hw:8,hp:28.6,dr:10,dp:35.7,aw:10,ap:35.7,rows:[["السعودي",3,13,4.33],["الفرنسي التاني",1,4,4.0],["التشامبيونشيب",1,3,3.0],["الإنجليزي الممتاز",10,29,2.9],["الإيطالي الممتاز",10,29,2.9],["الاسكتلندي الممتاز",1,2,2.0],["الأسترالي",2,3,1.5]],big:["Newcastle United","4-3","Leeds United"]};
window.mkR342A=function(card,hn,an,s,gh,ga){
 const D=window.CARD342A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📅 جولة 5-8 يناير: الأرض أقل من الضيف لأول مرة بفارق كبير',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 7 دوريات (5-8 يناير)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش. الأرض كسبت <b dir="ltr">${D.hw}</b> بس (<b dir="ltr">${D.hp}%</b>)، والضيف <b dir="ltr">${D.aw}</b> (<b dir="ltr">${D.ap}%</b>)، والتعادل <b dir="ltr">${D.dr}</b> (<b dir="ltr">${D.dp}%</b>).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">28.6% فوز للأرض هو أقل نسبة في كل السامبلات (آسيا وأفريقيا كانت 37.2%)، والضيف هنا بيكسب قد التعادل بالظبط. أكبر ماتش: نيو كاسل 4-3 ليدز.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 5-8 يناير: 28 ماتش مكتمل (3 يوم 5 + 6 يوم 6 + 13 يوم 7 + 6 يوم 8) في 7 دوريات — الإنجليزي الممتاز 10، الإيطالي الممتاز 10، السعودي 3، الأسترالي 2، التشامبيونشيب 1، الفرنسي التاني 1، الاسكتلندي 1. من نتايج ESPN الرسمية. 28 ماتش سامبل صغير — النسب دي بتقلب بسرعة.</div>`);
};
window.CARD342B={rows:[["Juventus",16,42,2.62],["Heart of Midlothian",15,36,2.4],["Aston Villa",16,35,2.19],["Como",15,32,2.13],["Atalanta",16,34,2.12],["Celtic",16,33,2.06]],teams:17};
window.mkR342B=function(card,hn,an,s,gh,ga){
 const D=window.CARD342B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📅 يوفنتوس أقوى هجوم في قاعدة البيانات: 2.62 هدف في الماتش',
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>أهداف</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يوفنتوس سجل 42 هدف في 16 ماتش في السامبلات بتاعتنا (2.62 للماتش)، وبعده هارتس 2.4 وكومو 2.13. المقارنة دي على <b dir="ltr">${D.teams}</b> فريق بس — الفرق اللي لعبت 15 ماتش أو أكتر في قاعدة البيانات (2,271 ماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من 16 سامبل في قاعدة البيانات (1 نوفمبر 2025–8 يناير 2026). الفرق اللي لعبت أقل من 15 ماتش مش داخلة — عشان متوسط ماتشين مش دليل. الأرقام من نتايج ESPN الرسمية، والأهداف العكسية مش محسوبة للفريق.</div>`);
};
window.CARD342C={rows:[["Brighton & Hove Albion",17,12,0.71],["Como",15,11,0.73],["Juventus",16,14,0.88],["AC Milan",15,14,0.93],["Arsenal",17,21,1.24],["Sunderland",17,21,1.24]]};
window.mkR342C=function(card,hn,an,s,gh,ga){
 const D=window.CARD342C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📅 برايتون أقوى دفاع: 0.71 هدف في الماتش',
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>استقبل</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">برايتون استقبل 12 هدف في 17 ماتش (0.71)، وكومو 11 في 15 (0.73)، ويوفنتوس 14 في 16 (0.88). يوفنتوس الوحيد اللي في القايمتين مع بعض: تالت أقوى دفاع وأقوى هجوم — عشان كده هو أعلى فريق في نسبة النقاط.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من 16 سامبل (1 نوفمبر 2025–8 يناير 2026)، فرق لعبت 15 ماتش أو أكتر (17 فريق). الأهداف العكسية محسوبة للفريق المستفيد. الرقم تقدير محسوب.</div>`);
};
window.CARD342D={rows:[["Manchester City",16,8,50.0],["Sunderland",17,8,47.1],["Arsenal",17,7,41.2],["Brighton & Hove Albion",17,7,41.2],["Crystal Palace",17,7,41.2]]};
window.mkR342D=function(card,hn,an,s,gh,ga){
 const D=window.CARD342D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}%</td></tr>`).join('');
 card('📅 مانشستر سيتي تعادل في نص ماتشاته',
  `<table><tr><th>الفريق</th><th>ماتشات</th><th>تعادل</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">سيتي تعادل 8 مرات في 16 ماتش (50%) — أعلى نسبة تعادل لأي فريق في قاعدة البيانات، وسندرلاند 8 من 17. أرسنال وبرايتون وكريستال بالاس 7 تعادلات لكل واحد (41.2%). دي فرق بتسيب نقاط في ماتشات المفروض تكسبها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من 16 سامبل (1 نوفمبر 2025–8 يناير 2026)، فرق لعبت 15 ماتش أو أكتر. التعادل = الماتش خلص بنفس الأهداف للفريقين.</div>`);
};
window.CARD342E={rows:[["Juventus",16,11,3,2,2.25,75.0],["Como",15,10,2,3,2.13,71.1],["Arsenal",17,11,3,3,2.0,66.7],["AC Milan",15,10,0,5,2.0,66.7],["Atalanta",16,10,1,5,1.94,64.6],["AFC Bournemouth",17,10,0,7,1.76,58.8]]};
window.mkR342E=function(card,hn,an,s,gh,ga){
 const D=window.CARD342E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td><td dir="ltr">${o[5]}</td><td dir="ltr">${o[6]}%</td></tr>`).join('');
 card('📅 يوفنتوس جمع 75% من النقاط المتاحة',
  `<table><tr><th>الفريق</th><th>لعب</th><th>فاز</th><th>تعادل</th><th>خسر</th><th>نقطة/ماتش</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يوفنتوس 11 فوز و3 تعادل وخسارتين في 16 ماتش = 2.25 نقطة في الماتش (75% من المتاح). كومو 71.1%، وأرسنال وميلان 66.7%. ميلان خسر 5 من 15 — نسبة الفوز عالية بس الخساير كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الجدول محسوب من نتايج السامبلات الـ16 (1 نوفمبر 2025–8 يناير 2026)، لفرق لعبت 15 ماتش أو أكتر. مش جدول رسمي لأي دوري — ماتشات كل فريق جاية من السامبلات اللي فيها فريقه بس.</div>`);
};
window.MLNEXT.push('mkR342A','mkR342B','mkR342C','mkR342D','mkR342E');

/* ===== v342: dashboard refresh — 17 samples, 2,271 matches, 6,621 goals ===== */
window.CARD329A={tot:2271,goals:6621,gpm:2.92,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["جولة 5-8 ينا",28,2.96],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["بوكسينج داي 26 ديس",46,2.72],["رأس السنة 1-4 ينا",148,2.64],["جولة 29-31 ديس",61,2.57],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["رأس السنة 1-4 ينا",148,44.6],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["جولة 29-31 ديس",61,39.3],["آسيا وأفريقيا",172,37.2],["جولة 5-8 ينا",28,28.6]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["جولة 5-8 ينا",28,35.7],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["رأس السنة 1-4 ينا",148,27.0],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["جولة 29-31 ديس",61,18.0],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["جولة 5-8 ينا",28,2,7.1],["رأس السنة 1-4 ينا",148,9,6.1],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["دوري الأبطال",90,3,3.3],["جولة 29-31 ديس",61,2,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2271,goals:6621,gpm:2.92,n:17};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"],["جولة 29-31 ديسمبر (9 دوريات)",61,"29–31 ديس"],["رأس السنة (14 دوري)",148,"1–4 ينا"],["جولة 5-8 يناير (7 دوريات)",28,"5–8 ينا"]],tot:2271};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. رأس السنة (148 ماتش، 2.64) أكبر سامبل جولة عندنا، وجولة 5-8 يناير (2.96) أقرب واحدة لمتوسط الخمسة الكبار. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، جولات 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، 27-28 ديسمبر 53، 29-31 ديسمبر 61، رأس السنة 148، 5-8 يناير 28. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,271 ماتش و6,621 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش، وبأسماء <b dir="ltr">705</b> فريق.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار و148 من رأس السنة هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 17 سامبل (1 نوفمبر 2025–8 يناير 2026). الرقم تقدير محسوب.</div>`);
};

/* ===== v343: 9-12 January round — 102 matches, 15 divisions, 278 goals ===== */
window.CARD343A={n:102,g:278,gpm:2.73,hw:40,hp:39.2,dr:33,dp:32.4,aw:29,ap:28.4,rows:[["الألماني",7,35,5.0],["البرتغالي",2,7,3.5],["الهولندي",8,24,3.0],["الاسكتلندي التاني",3,9,3.0],["السعودي",9,26,2.89],["اليوناني",7,20,2.86],["الإيطالي الممتاز",10,28,2.8],["الإسباني التاني",11,28,2.55],["الإنجليزي الأول (League One)",4,10,2.5],["الأسترالي",6,14,2.33],["الإيطالي التاني",10,23,2.3],["الإسباني الممتاز",8,18,2.25],["الاسكتلندي الممتاز",6,13,2.17],["المكسيكي",9,19,2.11],["الإنجليزي التاني (League Two)",2,4,2.0]]};
window.mkR343A=function(card,hn,an,s,gh,ga){
 const D=window.CARD343A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📅 جولة 9-12 يناير: 102 ماتش في 15 دوري',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش على 4 أيام، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش. الأرض <b dir="ltr">${D.hp}%</b>، التعادل <b dir="ltr">${D.dp}%</b>، الضيف <b dir="ltr">${D.ap}%</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الدوري الألماني طلع أعلى دوري في التطبيق كله: 35 هدف في 7 ماتشات (5.0 للماتش) — بايرن 8-1 فولفسبورج وفرانكفورت 3-3 دورتموند لوحدهم فيهم 15 هدف. وفي نفس الجولة المكسيكي 2.11 والإنجليزي التاني 2.0.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 9-12 يناير: 102 ماتش مكتمل (11 يوم 9 + 56 يوم 10 + 28 يوم 11 + 7 يوم 12) في 15 دوري — الإسباني التاني 11، الإيطالي الممتاز 10، الإيطالي التاني 10، السعودي 9، المكسيكي 9، الهولندي 8، الإسباني الممتاز 8، الألماني 7، اليوناني 7، الأسترالي 6، الاسكتلندي الممتاز 6، League One 4، الاسكتلندي التاني 3، البرتغالي 2، League Two 2. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD343B={big:["Bayern Munich","8-1","VfL Wolfsburg"],n:7,g:35,gpm:5.0,others:[["Eintracht Frankfurt","3-3","Borussia Dortmund"],["PSV Eindhoven","5-1","Excelsior"],["C.D. Nacional","3-3","Santa Clara"]]};
window.mkR343B=function(card,hn,an,s,gh,ga){
 const D=window.CARD343B;if(!D)return;
 const rows=D.others.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('📅 بايرن 8-1: أكبر ماتش في التطبيق',
  `<div style="font-size:15px;line-height:1.95;text-align:center;margin:6px 0"><b dir="ltr">${D.big[0]} ${D.big[1]} ${D.big[2]}</b></div>`+
  `<div style="font-size:13px;line-height:1.95">9 أهداف في ماتش واحد — أكبر ماتش في كل السامبلات (زي إكسلسيور 0-9 توينتي ودندي 0-8 هارتس، بس هنا الاتنين سجلوا). الدوري الألماني في الجولة: <b dir="ltr">${D.n}</b> ماتش و<b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش، أعلى من أي دوري في التطبيق.</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 9-12 يناير: 102 ماتش (9-12 يناير 2026)، من نتايج ESPN الرسمية. 7 ماتشات ألماني سامبل صغير — الرقم 5.0 ممكن يهبط في جولة تانية.</div>`);
};
window.CARD343C={n:102,dr:33,dp:32.4,sc:[["1-1",18],["2-2",9],["0-1",9],["2-0",8],["1-0",8]]};
window.mkR343C=function(card,hn,an,s,gh,ga){
 const D=window.CARD343C;if(!D)return;
 const rows=D.sc.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('📅 33 تعادل في 102 ماتش: 1-1 أشهر نتيجة',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.dr}</b> تعادل من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.dp}%</b>) — تاني أعلى نسبة تعادل بعد جولة 27-28 ديسمبر (35.8%).</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-1 أشهر نتيجة في الجولة (18 مرة) و2-2 تسع مرات — يعني 27 ماتش من 102 خلصوا بتعادل فيه أهداف. و0-0 أربع مرات بس (3.9%). التعادل بالأهداف بقى النتيجة الافتراضية في الأسابيع الأخيرة: 35.8% و32.4% في جولتين ورا بعض.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 9-12 يناير: 102 ماتش (9-12 يناير 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.CARD343D={n:102,g:278,sh:2415,sot:836,sotp:34.6,conv:11.5,spg:8.7,yc:362,rc:18};
window.mkR343D=function(card,hn,an,s,gh,ga){
 const D=window.CARD343D;if(!D)return;
 card('📅 أفضل تحويل في التطبيق: 11.5% من التسديدات دخلت',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.sh}</b> تسديدة، <b dir="ltr">${D.sot}</b> على المرمى (<b dir="ltr">${D.sotp}%</b>)، و<b dir="ltr">${D.g}</b> هدف — تحويل <b dir="ltr">${D.conv}%</b>، و<b dir="ltr">${D.spg}</b> تسديدة لكل هدف.</div>`+
  `<table style="margin-top:8px"><tr><th>الجولة</th><th>تسديدة/هدف</th><th>تحويل٪</th></tr><tr><td>9-12 يناير</td><td dir="ltr">8.7</td><td dir="ltr">11.5</td></tr><tr><td>رأس السنة</td><td dir="ltr">9.3</td><td dir="ltr">10.8</td></tr><tr><td>29-31 ديسمبر</td><td dir="ltr">10.1</td><td dir="ltr">9.9</td></tr><tr><td>27-28 ديسمبر</td><td dir="ltr">11.0</td><td dir="ltr">9.1</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى كفاءة تسديد في السامبلات الكبيرة: كل 8.7 تسديدة بهدف. <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد في 102 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 9-12 يناير: 102 ماتش (9-12 يناير 2026)، إحصاءات الأحداث كاملة عند ESPN. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.CARD343E={n:102,g:278,med:49,bands:[["0-14",44,15.8],["15-29",32,11.5],["30-44",42,15.1],["45-59",55,19.8],["60-74",42,15.1],["75-89",63,22.7]],h1:132,h2:146,late:38,added:31,htzz:32,htzzp:31.4};
window.mkR343E=function(card,hn,an,s,gh,ga){
 const D=window.CARD343E;if(!D)return;
 const rows=D.bands.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📅 63 هدف في آخر ربع ساعة و31 في الوقت بدل الضائع',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آخر ربع ساعة فيه <b dir="ltr">63</b> هدف (22.7%)، و<b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85، و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع — ماتش من كل 3 فيه هدف في الوقت بدل الضائع. الشوط التاني <b dir="ltr">${D.h2}</b> مقابل <b dir="ltr">${D.h1}</b>، والوسيط دقيقة <b dir="ltr">${D.med}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">الشوط الأول خلص 0-0 في <b dir="ltr">${D.htzz}</b> ماتش (<b dir="ltr">${D.htzzp}%</b>) — يعني تلت الماتشات بتفتح بعد الاستراحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 9-12 يناير: 102 ماتش، 278 هدف (9-12 يناير 2026)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية.</div>`);
};
window.MLNEXT.push('mkR343A','mkR343B','mkR343C','mkR343D','mkR343E');

/* ===== v343: dashboard refresh — 18 samples, 2,373 matches, 6,899 goals ===== */
window.CARD329A={tot:2373,goals:6899,gpm:2.91,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["جولة 5-8 ينا",28,2.96],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["جولة 9-12 ينا",102,2.73],["بوكسينج داي 26 ديس",46,2.72],["رأس السنة 1-4 ينا",148,2.64],["جولة 29-31 ديس",61,2.57],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["رأس السنة 1-4 ينا",148,44.6],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["جولة 29-31 ديس",61,39.3],["جولة 9-12 ينا",102,39.2],["آسيا وأفريقيا",172,37.2],["جولة 5-8 ينا",28,28.6]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["جولة 5-8 ينا",28,35.7],["جولة 9-12 ينا",102,32.4],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["رأس السنة 1-4 ينا",148,27.0],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["جولة 29-31 ديس",61,18.0],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["جولة 5-8 ينا",28,2,7.1],["رأس السنة 1-4 ينا",148,9,6.1],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["جولة 9-12 ينا",102,4,3.9],["دوري الأبطال",90,3,3.3],["جولة 29-31 ديس",61,2,3.3],["الأمريكتين",122,3,2.5],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2373,goals:6899,gpm:2.91,n:18};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"],["جولة 29-31 ديسمبر (9 دوريات)",61,"29–31 ديس"],["رأس السنة (14 دوري)",148,"1–4 ينا"],["جولة 5-8 يناير (7 دوريات)",28,"5–8 ينا"],["جولة 9-12 يناير (15 دوري)",102,"9–12 ينا"]],tot:2373};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. جولة 9-12 يناير (102 ماتش، 2.73) قعدت فوق المتوسط شوية، ورأس السنة (148) أكبر سامبل جولة عندنا. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، 27-28 ديسمبر 53، 29-31 ديسمبر 61، رأس السنة 148، 5-8 يناير 28، 9-12 يناير 102. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,373 ماتش و6,899 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار و148 من رأس السنة هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 18 سامبل (1 نوفمبر 2025–12 يناير 2026). الرقم تقدير محسوب.</div>`);
};

/* ===== v344: 13-16 January round — 52 matches, 15 divisions, 151 goals ===== */
window.CARD344A={n:52,g:151,gpm:2.9,hw:26,hp:50.0,dr:8,dp:15.4,aw:18,ap:34.6,rows:[["البلجيكي",1,5,5.0],["التشامبيونشيب",1,5,5.0],["الألماني",9,34,3.78],["الفرنسي الممتاز",2,7,3.5],["السعودي",9,28,3.11],["الأسترالي",2,6,3.0],["البرتغالي",1,3,3.0],["المكسيكي",10,27,2.7],["الإيطالي الممتاز",5,12,2.4],["الفرنسي التاني",5,11,2.2],["الإسباني الممتاز",1,2,2.0],["الإسباني التاني",1,2,2.0],["الألماني التاني",2,4,2.0],["الإيطالي التاني",1,2,2.0],["الاسكتلندي الممتاز",2,3,1.5]]};
window.mkR344A=function(card,hn,an,s,gh,ga){
 const D=window.CARD344A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📅 جولة 13-16 يناير: الأرض كسبت نص الماتشات والتعادل نزل',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 15 دوري، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش. الأرض <b dir="ltr">${D.hw}</b> (<b dir="ltr">${D.hp}%</b>)، التعادل <b dir="ltr">${D.dr}</b> بس (<b dir="ltr">${D.dp}%</b> — أقل نسبة تعادل في التطبيق)، والضيف <b dir="ltr">${D.aw}</b> (<b dir="ltr">${D.ap}%</b>).</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بعد جولتين فيهم 35.8% و32.4% تعادل، الجولة دي نزلت لـ15.4% — 8 تعادلات في 52 ماتش. والأرض رجعت تكسب (50%) بعد ما كانت 28.6% و39.2% في الجولتين اللي فاتوا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 13-16 يناير: 52 ماتش مكتمل (10 يوم 13 + 16 يوم 14 + 3 يوم 15 + 23 يوم 16) في 15 دوري — المكسيكي 10، الألماني 9، السعودي 9، الإيطالي الممتاز 5، الفرنسي التاني 5، الفرنسي الممتاز 2، الألماني التاني 2، الأسترالي 2، الاسكتلندي 2، و8 دوريات بماتش واحد. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD344B={n1:7,g1:35,n2:9,g2:34,n:16,g:69,gpm:4.31};
window.mkR344B=function(card,hn,an,s,gh,ga){
 const D=window.CARD344B;if(!D)return;
 card('📅 الألماني 4.31 هدف في الماتش على جولتين',
  `<div style="font-size:14px;line-height:1.95">الدوري الألماني في السامبلات: <b dir="ltr">${D.n}</b> ماتش و<b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الجولة</th><th>ماتشات</th><th>أهداف</th><th>هدف/ماتش</th></tr><tr><td>9-12 يناير</td><td dir="ltr">${D.n1}</td><td dir="ltr">${D.g1}</td><td dir="ltr">5.0</td></tr><tr><td>13-16 يناير</td><td dir="ltr">${D.n2}</td><td dir="ltr">${D.g2}</td><td dir="ltr">3.78</td></tr><tr><td>المجموع</td><td dir="ltr">${D.n}</td><td dir="ltr">${D.g}</td><td dir="ltr">${D.gpm}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">4.31 هدف في الماتش على 16 ماتش — أعلى من أي دوري في التطبيق بفارق كبير (النرويجي 4.24، الأبطال 3.67). ومن 16 ماتش، 9 فيهم كسبها صاحب الأرض و2 تعادل بس في الجولة الأخيرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">من جولتين بس (9-12 و13-16 يناير 2026) و16 ماتش — سامبل صغير، والرقم ممكن ينزل في الجولات الجاية. من نتايج ESPN الرسمية.</div>`);
};
window.CARD344C={n:52,g:151,med:56,bands:[["0-14",15,9.9],["15-29",18,11.9],["30-44",15,9.9],["45-59",33,21.9],["60-74",22,14.6],["75-89",48,31.8]],h1:58,h2:93,h2p:61.6,late:24,added:16};
window.mkR344C=function(card,hn,an,s,gh,ga){
 const D=window.CARD344C;if(!D)return;
 const rows=D.bands.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📅 تلت الأهداف في آخر ربع ساعة',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آخر ربع ساعة فيه <b dir="ltr">48</b> هدف من 151 (31.8%)، والشوط التاني كله <b dir="ltr">${D.h2}</b> هدف (<b dir="ltr">${D.h2p}%</b>) — أعلى تركيز في أي سامبل عندنا. <b dir="ltr">${D.late}</b> هدف بعد الدقيقة 85 و<b dir="ltr">${D.added}</b> في الوقت بدل الضائع، والوسيط دقيقة <b dir="ltr">${D.med}</b> — يعني نص الأهداف بتتسجل بعد الدقيقة 56.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 13-16 يناير: 52 ماتش، 151 هدف (13-16 يناير 2026)، من أحداث ESPN الرسمية. التوقيت من الدقيقة المسجلة للحدث، وأهداف الوقت بدل الضائع محسوبة على دقيقتها الأساسية.</div>`);
};
window.CARD344D={n:52,g:151,sh:1237,sot:473,sotp:38.2,conv:12.2,spg:8.2,yc:185,rc:9};
window.mkR344D=function(card,hn,an,s,gh,ga){
 const D=window.CARD344D;if(!D)return;
 card('📅 12.2% من التسديدات دخلت: أعلى كفاءة في التطبيق',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.sh}</b> تسديدة، <b dir="ltr">${D.sot}</b> على المرمى (<b dir="ltr">${D.sotp}%</b>)، و<b dir="ltr">${D.g}</b> هدف — تحويل <b dir="ltr">${D.conv}%</b>، و<b dir="ltr">${D.spg}</b> تسديدة لكل هدف.</div>`+
  `<table style="margin-top:8px"><tr><th>الجولة</th><th>تسديدة/هدف</th><th>تحويل٪</th></tr><tr><td>13-16 يناير</td><td dir="ltr">8.2</td><td dir="ltr">12.2</td></tr><tr><td>9-12 يناير</td><td dir="ltr">8.7</td><td dir="ltr">11.5</td></tr><tr><td>رأس السنة</td><td dir="ltr">9.3</td><td dir="ltr">10.8</td></tr><tr><td>29-31 ديسمبر</td><td dir="ltr">10.1</td><td dir="ltr">9.9</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تاني جولة ورا بعض التحويل بيزيد: 11.5% وبعدها 12.2%. و38.2% من التسديدات على المرمى — أعلى نسبة في السامبلات. <b dir="ltr">${D.yc}</b> إنذار و<b dir="ltr">${D.rc}</b> طرد في 52 ماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 13-16 يناير: 52 ماتش (13-16 يناير 2026)، إحصاءات الأحداث كاملة عند ESPN. الأهداف العكسية مش محسوبة كتسديدة. الرقم تقدير محسوب.</div>`);
};
window.CARD344E={big:[["TSG Hoffenheim","5-1","Borussia Mönchengladbach"],["Al Qadsiah","5-0","Al Fayha"],["Werder Bremen","3-3","Eintracht Frankfurt"],["VfB Stuttgart","3-2","Eintracht Frankfurt"],["Al Shabab","3-2","Neom SC"]],away:["Mazatlán FC","1-5","Monterrey"]};
window.mkR344E=function(card,hn,an,s,gh,ga){
 const D=window.CARD344E;if(!D)return;
 const rows=D.big.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('📅 هوفنهايم 5-1 والقادسية 5-0: أكبر نتايج الجولة',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">وفي المكسيك مونتيري كسب 5-1 بره على مازاتلان — أكبر فوز للضيف في الجولة. فرانكفورت استقبل 8 أهداف في ماتشين (3-3 مع فيردر و2-3 في شتوتجارت) — أكتر فريق اتفضح دفاعيًا في الأسبوع.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:6px">16 ماتش من 52 فيهم 4 أهداف أو أكتر (30.8%)، وماتش واحد بس 0-0 (1.9%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جولة 13-16 يناير: 52 ماتش (13-16 يناير 2026)، من نتايج ESPN الرسمية. النتايج من منظور صاحب الأرض.</div>`);
};
window.MLNEXT.push('mkR344A','mkR344B','mkR344C','mkR344D','mkR344E');

/* ===== v344: dashboard refresh — 19 samples, 2,425 matches, 7,050 goals ===== */
window.CARD329A={tot:2425,goals:7050,gpm:2.91,rows:[["دوري الأبطال",90,3.67],["أوروبا الأصغر",248,3.38],["جولات 19-21 ديسمبر",36,3.25],["السعودي",40,3.2],["الدوري الأوروبي",108,3.16],["الخمسة الكبار",274,3.0],["جولة 5-8 ينا",28,2.96],["جولة 13-16 ينا",52,2.9],["الدرجة التانية",497,2.88],["دوري المؤتمر",108,2.87],["آسيا وأفريقيا (قاري)",136,2.79],["المنتخبات",104,2.76],["الأمريكتين",122,2.75],["جولة 9-12 ينا",102,2.73],["بوكسينج داي 26 ديس",46,2.72],["رأس السنة 1-4 ينا",148,2.64],["جولة 29-31 ديس",61,2.57],["آسيا وأفريقيا (دوري)",172,2.44],["جولة 27-28 ديس",53,2.38]]};
window.CARD329B={rows:[["جولات 19-21 ديسمبر",36,52.8],["الأمريكتين",122,52.5],["دوري المؤتمر",108,51.9],["السعودي",40,50.0],["جولة 13-16 ينا",52,50.0],["بوكسينج داي 26 ديس",46,47.8],["دوري الأبطال",90,47.8],["الدرجة التانية",497,45.1],["رأس السنة 1-4 ينا",148,44.6],["الخمسة الكبار",274,43.8],["الدوري الأوروبي",108,40.7],["جولة 27-28 ديس",53,39.6],["جولة 29-31 ديس",61,39.3],["جولة 9-12 ينا",102,39.2],["آسيا وأفريقيا",172,37.2],["جولة 5-8 ينا",28,28.6]]};
window.CARD329C={rows:[["جولة 27-28 ديس",53,35.8],["جولة 5-8 ينا",28,35.7],["جولة 9-12 ينا",102,32.4],["آسيا وأفريقيا",172,29.7],["الدرجة التانية",497,27.2],["رأس السنة 1-4 ينا",148,27.0],["بوكسينج داي 26 ديس",46,26.1],["الخمسة الكبار",274,24.1],["السعودي",40,22.5],["الأمريكتين",122,21.3],["الدوري الأوروبي",108,19.4],["دوري المؤتمر",108,19.4],["جولة 29-31 ديس",61,18.0],["دوري الأبطال",90,17.8],["جولات 19-21 ديسمبر",36,16.7],["جولة 13-16 ينا",52,15.4]]};
window.CARD329D={rows:[["بوكسينج داي 26 ديس",46,6,13.0],["جولة 27-28 ديس",53,6,11.3],["آسيا وأفريقيا",172,19,11.0],["جولة 5-8 ينا",28,2,7.1],["رأس السنة 1-4 ينا",148,9,6.1],["الدرجة التانية",497,29,5.8],["الخمسة الكبار",274,15,5.5],["السعودي",40,2,5.0],["الدوري الأوروبي",108,5,4.6],["دوري المؤتمر",108,5,4.6],["جولة 9-12 ينا",102,4,3.9],["دوري الأبطال",90,3,3.3],["جولة 29-31 ديس",61,2,3.3],["الأمريكتين",122,3,2.5],["جولة 13-16 ينا",52,1,1.9],["جولات 19-21 ديسمبر",36,0,0.0]]};
window.CARD329E={tot:2425,goals:7050,gpm:2.91,n:19};
window.CARD334A={rows:[["الخمسة الكبار",274,"1 نوف–14 ديس"],["دوري أبطال أوروبا",90,"13 أكتوبر–9 ديس"],["الدوري الأوروبي",108,"أكتوبر–11 ديس"],["دوري المؤتمر",108,"أكتوبر–11 ديس"],["جولات 19-21 ديسمبر",36,"19–21 ديس"],["الدرجة التانية (7 دوريات)",497,"1 نوف–21 ديس"],["الدوري السعودي",40,"1 نوف–22 ديس"],["الأمريكتين (3 دوريات)",122,"1 نوف–22 ديس"],["آسيا وأفريقيا (4 دوريات)",172,"1 نوف–22 ديس"],["أوروبا الأصغر (6 دوريات)",248,"1 نوف–22 ديس"],["المنتخبات (دوري الأمم)",104,"1 أكتوبر–22 ديس"],["قاري آسيا وأفريقيا",136,"1 أكتوبر–22 ديس"],["بوكسينج داي (8 دوريات)",46,"26 ديس"],["جولة 27-28 ديسمبر (9 دوريات)",53,"27–28 ديس"],["جولة 29-31 ديسمبر (9 دوريات)",61,"29–31 ديس"],["رأس السنة (14 دوري)",148,"1–4 ينا"],["جولة 5-8 يناير (7 دوريات)",28,"5–8 ينا"],["جولة 9-12 يناير (15 دوري)",102,"9–12 ينا"],["جولة 13-16 يناير (15 دوري)",52,"13–16 ينا"]],tot:2425};
window.mkDBG329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('📊 كل السامبلات: الأهداف جانب بعض',
  `<table><tr><th>السامبل</th><th>ماتشات</th><th>هدف/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من 3.67 في الأبطال لـ2.38 في جولة 27-28 ديسمبر — فرق 1.29 هدف في الماتش بين أعلى وأقل سامبل. جولات يناير كلها فوق 2.7 (2.96 و2.90 و2.73) — الشهر بدأ أعلى من ديسمبر. إجمالي قاعدة البيانات: <b dir="ltr">${D.tot}</b> ماتش و<b dir="ltr">${D.goals}</b> هدف (<b dir="ltr">${D.gpm}</b> في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل سامبل من نتايج ESPN الرسمية: الخمسة الكبار 274، الأبطال 90، الأوروبي 108، المؤتمر 108، 19-21 ديسمبر 36، الدرجة التانية 497، السعودي 40، الأمريكتين 122، آسيا وأفريقيا 172، أوروبا الأصغر 248، المنتخبات 104، قاري آسيا وأفريقيا 136، بوكسينج داي 46، 27-28 ديسمبر 53، 29-31 ديسمبر 61، رأس السنة 148، 5-8 يناير 28، 9-12 يناير 102، 13-16 يناير 52. الأرقام تقديرات محسوبة مش إحصاءات رسمية.</div>`);
};
window.mkDTOT329=function(card,hn,an,s,gh,ga){
 const D=window.CARD329E;if(!D)return;
 card('📊 قاعدة البيانات: 2,425 ماتش و7,050 هدف',
  `<div style="font-size:14px;line-height:1.95">كل السامبلات مع بعض: <b dir="ltr">${D.tot}</b> ماتش مكتمل من <b dir="ltr">${D.n}</b> سامبل، <b dir="ltr">${D.goals}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم ده مش «متوسط كرة القدم»، هو متوسط اللي عندنا: 497 ماتش من الدرجة التانية و274 من الخمسة الكبار و148 من رأس السنة هو اللي بيسحب المتوسط. لو الوزن اتغير، الرقم يتغير — عشان كده كل كارت في التطبيق بيقول سامبله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">إجمالي من نتايج ESPN الرسمية على 19 سامبل (1 نوفمبر 2025–16 يناير 2026). الرقم تقدير محسوب.</div>`);
};
