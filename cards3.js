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
