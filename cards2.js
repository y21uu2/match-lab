/* Match Lab: cards added from v304 onward (the main card file match3d.js reached the editor upload limit).
   Register new card functions here by pushing their names into window.MLNEXT. */
window.MLNEXT=window.MLNEXT||[];

/* ===== v304: expanded Champions League sample (72 matches, 4 rounds, 20 Oct - 9 Dec 2026) ===== */
window.CARD304A={n:90,cards:3.71,fouls:21.31,uelc:4.10,uelf:23.79,clc:4.24,clf:24.56,lgc:4.12,lgf:22.4};
window.mkUCLCARD304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304A;if(!D)return;
 card('🏆 الأبطال أخف مسابقة كروت: 3.71 و21.3 خطأ',
  `<table><tr><th></th><th>الأبطال</th><th>الدوريات</th><th>الأوروبي</th><th>المؤتمر</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.lgc}</td><td dir="ltr">${D.uelc}</td><td dir="ltr">${D.clc}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.lgf}</td><td dir="ltr">${D.uelf}</td><td dir="ltr">${D.clf}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأبطال أقل مسابقة في الكروت والأخطاء في الصفحة كلها: 3.71 كارت و21.3 خطأ، مقابل 4.24 و24.6 في المؤتمر. كل ما المسابقة بتبقى أصغر، الفرق بتعوّض بالفاول والكروت أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: <b dir="ltr">90</b> ماتش، 5 جولات (13 أكتوبر–9 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة الأحداث المكررة. رقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD304B={n:90,off:4.14,lg:3.64,cl:3.33,uel:2.99};
window.mkUCLOFF304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304B;if(!D)return;
 card('🏆 الأبطال أعلى تسلل: 4.14 في الماتش',
  `<table><tr><th></th><th>تسلل/ماتش</th></tr><tr><td>الأبطال</td><td dir="ltr">${D.off}</td></tr><tr><td>الدوريات الخمسة</td><td dir="ltr">${D.lg}</td></tr><tr><td>المؤتمر</td><td dir="ltr">${D.cl}</td></tr><tr><td>الأوروبي</td><td dir="ltr">${D.uel}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">خط دفاع عالي ومهاجمين بيلعبوا على آخر مدافع: 4.14 تسلل في الماتش — أعلى من الدوريات المحلية (3.64) بفارق واضح، وأعلى بكتير من الأوروبي (2.99).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق في المؤتمر والأوروبي بتلعب أعمق ومبتجازفش بالخط العالي، فالتسلل بيقل. لو فريقك بيلعب خط عالي في ماتش أوروبي، توقع تسلل أكتر من المعتاد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: <b dir="ltr">90</b> ماتش (13 أكتوبر–9 ديسمبر 2026)، من أحداث ESPN الرسمية.</div>`);
};
window.CARD304C={ucl:0.365,uel:0.313,cl:0.307,lg:0.322,uelsot:1091,uclsot:904,clsot:1009,lgsot:2550};
window.mkKEFF304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304C;if(!D)return;
 card('🎯 كفاءة التسديد: الأبطال أدق مسابقة',
  `<table><tr><th>المسابقة</th><th>هدف لكل تسديدة على المرمى</th><th>تسديدات على المرمى</th></tr><tr><td>الأبطال</td><td dir="ltr">${D.ucl}</td><td dir="ltr">${D.uclsot}</td></tr><tr><td>الدوريات الخمسة</td><td dir="ltr">${D.lg}</td><td dir="ltr">${D.lgsot}</td></tr><tr><td>الأوروبي</td><td dir="ltr">${D.uel}</td><td dir="ltr">${D.uelsot}</td></tr><tr><td>المؤتمر</td><td dir="ltr">${D.cl}</td><td dir="ltr">${D.clsot}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الأبطال كل 100 تسديدة على المرمى بتدخل 36.5 هدف، وفي المؤتمر 31 بس. يعني نفس عدد التسديدات بيجيب في الأبطال هدف كل 2.8 تسديدة على المرمى، وفي المؤتمر هدف كل 3.3.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مش معناه إن حراس المؤتمر أحسن — المهاجمين أقل جودة والفرص أقل وضوحًا، فالتسديدة على المرمى بتبقى أصعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من أحداث ESPN الرسمية لكل سامبل: الأبطال 90 ماتش، الدوريات 274، الأوروبي 108، المؤتمر 108. الأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.CARD304D={lg:24.1,ucl:17.8,cl:19.4,uel:19.4};
window.mkDRW304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304D;if(!D)return;
 card('⚖️ التعادل أقل في أوروبا: 24% محليًا مقابل 19-21%',
  `<table><tr><th>المسابقة</th><th>تعادل٪</th></tr><tr><td>الدوريات الخمسة (274 ماتش)</td><td dir="ltr">${D.lg}</td></tr><tr><td>الأبطال (90)</td><td dir="ltr">${D.ucl}</td></tr><tr><td>المؤتمر (108)</td><td dir="ltr">${D.cl}</td></tr><tr><td>الأوروبي (108)</td><td dir="ltr">${D.uel}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الدوريات المحلية قريب ربع الماتشات بتخلص تعادل (24.1%)، وفي المسابقات الأوروبية النسبة بتنزل لـ17.8-19.4%. الفرق بتحسب النقاط الأوروبية بفارق أهداف وبتحاول تحسم، وكمان مستوى الفروق بين الفرق بيكبر فالماتش المتكافئ أقل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام: لو بتحلل ماتش أوروبي، التعادل أقل احتمالًا من ماتش محلي بين فريقين متقاربين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل رقم من سامبل منفصل من نتايج ESPN الرسمية. النسب تقديرات محسوبة على السامبلات دي مش إحصائية رسمية.</div>`);
};
window.CARD304E={n:90,dist:[[0,3.3],[1,14.4],[2,14.4],[3,17.8],[4,14.4],[5,15.6],[6,20.0]],five:35.6};
window.mkUCLGD304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304E;if(!D)return;
 const rows=D.dist.map(o=>`<tr><td dir="ltr">${o[0]}${o[0]===6?'+':''}</td><td dir="ltr">${o[1]}%</td></tr>`).join('');
 card('🏆 الأبطال: 36% من ماتشاتهم 5 أهداف أو أكتر',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش أبطال، <b dir="ltr">${D.five}%</b> خلصوا بـ5 أهداف أو أكتر — تلت الماتشات تقريبًا. في الدوريات الخمسة النسبة 17.2% بس.</div>`+
  `<table style="margin-top:8px"><tr><th>أهداف الماتش</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق في المستوى بتعمل ماتشات مفتوحة: فريق كبير ضد فريق صغير بيخلص 4-1 أو 5-1 أكتر من ما بيخلص 1-0. الماتش السلبي (0 هدف) 3.3% بس — 3 ماتشات من 90.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: 90 ماتش (5 جولات، 13 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};

window.MLNEXT.push('mkUCLCARD304','mkUCLOFF304','mkKEFF304','mkDRW304','mkUCLGD304');

/* ===== v305: full-season European samples (Conference 108 matches, Europa 108) ===== */
window.CARD305A={rows:[["AGF",3,6,0.5],["Brighton & Hove Albion",3,6,0.5],["Sint-Truidense",3,6,0.5],["AS Monaco",5,6,0.83],["FC Twente",5,6,0.83],["KAA Gent",5,6,0.83]],worst:[["Lincoln Red Imps",18,6,3.0],["Kauno Zalgiris",17,6,2.83],["KuPS Kuopio",16,6,2.67]]};
window.mkCLDEF305=function(card,hn,an,s,gh,ga){
 const D=window.CARD305A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥉 دفاع المؤتمر: 3 فرق استقبلوا 3 أهداف في 6',
  `<div style="font-size:13px;line-height:1.9">أفضل 6 دفاعات في سامبل المؤتمر (108 ماتش، 6 جولات، 5 ماتشات على الأقل للفريق).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استقبل</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">AGF وبرايتون وسينت ترودنز استقبلوا 3 أهداف بس في 6 ماتشات — نص هدف في الماتش. وفي القاع: لينكولن ريد إمبس 18 هدف (3.0 في الماتش) بعد خسارتهم 6-0 من موناكو.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 108 ماتش (15 أكتوبر–17 ديسمبر 2026)، من نتايج ESPN. الأرقام تقدير محسوب على 6 ماتشات للفريق، مش إحصائية رسمية.</div>`);
};
window.CARD305B={rows:[["Bayer Leverkusen",1,6,0.17],["Ferencvaros",5,6,0.83],["AFC Bournemouth",6,6,1.0],["AZ Alkmaar",6,6,1.0],["Juventus",6,6,1.0],["Olympiacos",6,6,1.0]],worst:[["Ararat-Armenia",19,6,3.17],["Lech Poznan",15,6,2.5]]};
window.mkUELDEF305=function(card,hn,an,s,gh,ga){
 const D=window.CARD305B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥈 دفاع الأوروبي: ليفركوزن هدف واحد في 6 ماتشات',
  `<div style="font-size:13px;line-height:1.9">أفضل 6 دفاعات في سامبل الدوري الأوروبي (108 ماتش، 6 جولات، 5 ماتشات على الأقل).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استقبل</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">باير ليفركوزن استقبل هدف واحد في 6 ماتشات — رقم نادر في سامبل 108 ماتش. فرينتسفاروش 5، وبعده 4 فرق بـ6. في القاع أرارات-أرمينيا 19 هدف (3.17 في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 108 ماتش (16 سبتمبر–10 ديسمبر 2026)، من نتايج ESPN. الرقم على 6 ماتشات للفريق، فممكن يتغير مع جولة زيادة.</div>`);
};
window.CARD305C={rows:[["AS Monaco",18,6,3.0],["Atalanta",17,6,2.83],["FC Nordsjælland",15,6,2.5],["Ajax Amsterdam",14,6,2.33],["FC Lugano",14,6,2.33],["Panathinaikos",13,6,2.17]]};
window.mkCLATT305=function(card,hn,an,s,gh,ga){
 const D=window.CARD305C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥉 هجوم المؤتمر: موناكو 18 هدف في 6',
  `<div style="font-size:13px;line-height:1.9">أقوى 6 هجمات في سامبل المؤتمر (108 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">موناكو 3 أهداف في الماتش، وأتالانتا 2.83، ونورشيلاند 2.5. الفرق الكبيرة اللي بتنزل المؤتمر بتسجل بغزارة — وده سبب إن أعلى نسبة فوز للضيف في ماتشات معينة بتظهر، رغم إن الأرض كسبانة 51.9% في المتوسط.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 108 ماتش (15 أكتوبر–17 ديسمبر 2026)، من نتايج ESPN.</div>`);
};
window.CARD305D={rows:[["Juventus",20,6,3.33],["Benfica",19,6,3.17],["AFC Bournemouth",15,6,2.5],["Bayer Leverkusen",14,6,2.33],["NEC Nijmegen",14,6,2.33],["Union St.-Gilloise",14,6,2.33]]};
window.mkUELATT305=function(card,hn,an,s,gh,ga){
 const D=window.CARD305D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥈 هجوم الأوروبي: يوفنتوس 20 وبنفيكا 19',
  `<div style="font-size:13px;line-height:1.9">أقوى 6 هجمات في سامبل الدوري الأوروبي (108 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يوفنتوس 3.33 هدف في الماتش وبنفيكا 3.17 — أعلى من أي فريق في المؤتمر (موناكو 3.0). يوفنتوس عندها 5-0 على نيميخن وبنفيكا 6-1 على OFI كريت، فالرقم مبني على ماتشات مفتوحة كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 108 ماتش (16 سبتمبر–10 ديسمبر 2026)، من نتايج ESPN. الأهداف العكسية مش محسوبة للفريق.</div>`);
};
window.CARD305E={n:108,rounds:[[1,53,2.94],[2,54,3.0],[3,42,2.33],[4,55,3.06],[5,51,2.83],[6,55,3.06]],uelLast:3.94,uelAvg:3.16};
window.mkCLRND305=function(card,hn,an,s,gh,ga){
 const D=window.CARD305E;if(!D)return;
 const rows=D.rounds.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🥉 المؤتمر جولة بجولة: الأهداف ثابتة تقريبًا',
  `<table><tr><th>الجولة</th><th>أهداف</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المؤتمر مستقر: بين 2.33 و3.06 هدف في الماتش من جولة لجولة، ومفيش اتجاه واضح. عكس الأوروبي اللي الجولة الأخيرة فيه طلعت 3.94 هدف في الماتش (مقابل 3.16 متوسط السامبل) — الجولة الأخيرة في الأوروبي بتتفتح لأن الترتيب بيتحسم.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام: متبنيش توقع على «الجولة الأخيرة فيها أهداف أكتر» في المؤتمر — الرقم ثابت، وفي الأوروبي بس اللي بيتحرك.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 108 ماتش في 6 جولات، من نتايج ESPN. الجولة = 18 ماتش، فالفارق بين 2.33 و3.06 ممكن يكون ضوضاء مش اتجاه.</div>`);
};
window.MLNEXT.push('mkCLDEF305','mkUELDEF305','mkCLATT305','mkUELATT305','mkCLRND305');

/* ===== v306: team-level cards from the full-season European samples ===== */
window.CARD306A={rows:[["Atlético Madrid",4,5,0.8],["Real Betis",4,5,0.8],["Shakhtar Donetsk",4,5,0.8],["Borussia Dortmund",5,5,1.0]],worst:[["Lens",17,5,3.4],["Slovan Bratislava",16,5,3.2],["AEK Athens",15,5,3.0]]};
window.mkUCLDEF306=function(card,hn,an,s,gh,ga){
 const D=window.CARD306A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏆 دفاع الأبطال: أتلتيكو وبيتيس وشاختار 0.8',
  `<div style="font-size:13px;line-height:1.9">أفضل دفاعات سامبل الأبطال (90 ماتش، 5 ماتشات لكل فريق).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استقبل</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أتلتيكو وبيتيس وشاختار استقبلوا 4 أهداف في 5 ماتشات. وفي القاع: لانس 17 هدف في 5 (3.4 في الماتش) — نفس فريق الـ1-9 اللي خسرها من كومو.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش (5 جولات، 13 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN. 5 ماتشات للفريق سامبل صغير، فالترتيب تقديري.</div>`);
};
window.CARD306B={rows:[["Real Madrid",20,5,4.0],["Paris Saint-Germain",17,5,3.4],["Liverpool",16,5,3.2],["Como",16,5,3.2],["Barcelona",15,5,3.0]]};
window.mkUCLATT306=function(card,hn,an,s,gh,ga){
 const D=window.CARD306B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏆 هجوم الأبطال: ريال مدريد 20 في 5',
  `<div style="font-size:13px;line-height:1.9">أقوى هجمات سامبل الأبطال (90 ماتش، 5 ماتشات لكل فريق).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ريال مدريد 4 أهداف في الماتش — أعلى متوسط في أي سامبل على الصفحة. سان جيرمان 3.4 (17 هدف) وليفربول وكومو 3.2. كومو عندها أقوى دفاع وأقوى هجوم تاني في نفس الوقت، وده اللي بيفسر نتيجة 1-9.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش (13 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN. الأهداف العكسية مش محسوبة للفريق.</div>`);
};
window.CARD306C={n:36,perfect:[["Real Madrid",5,5,0,0]],rows:[["Real Madrid",5,0,0,5],["Barcelona",4,0,1,5],["Internazionale",3,0,2,5],["Club Brugge",3,0,2,5]]};
window.mkUCLPERF306=function(card,hn,an,s,gh,ga){
 const D=window.CARD306C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🏆 ريال مدريد الفريق الوحيد بـ5 انتصارات من 5',
  `<div style="font-size:13px;line-height:1.9">في 36 فريق في سامبل الأبطال (90 ماتش)، ريال مدريد هو الوحيد اللي كسب كل ماتشاته الخمسة.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>فوز</th><th>تعادل</th><th>خسارة</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">وبعده برشلونة بـ4 انتصارات وخسارة، وإنتر وكلوب بروج 3 انتصارات وخسارتين. مفيش فريق تاني كامل العلامة — في مسابقة بتحسم على فارق أهداف وبتجمع فرق من مستويات مختلفة، ده رقم صعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش، 5 جولات، من نتايج ESPN. كل فريق لعب 5 ماتشات بس، فالترتيب بيتغير بسرعة.</div>`);
};
window.CARD306D={rows:[["Benfica",5,1,0],["Bayer Leverkusen",5,1,0],["AFC Bournemouth",5,1,0],["AZ Alkmaar",4,2,0]]};
window.mkUELTOP6_306=function(card,hn,an,s,gh,ga){
 const D=window.CARD306D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥈 الأوروبي: 3 فرق كسبوا 5 من 6',
  `<div style="font-size:13px;line-height:1.9">أفضل سجلات سامبل الدوري الأوروبي (108 ماتش، 6 ماتشات لكل فريق).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>فوز</th><th>تعادل</th><th>خسارة</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بنفيكا وليفركوزن وبورنموث 5 انتصارات وتعادل، وأز ألكمار 4 وتعادلين من غير خسارة. ليفركوزن استقبل هدف واحد في الستة (كارت الدفاع)، وبنفيكا سجل 19 — أحسن فريقين في السامبل من ناحيتين مختلفتين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 108 ماتش (6 جولات، 16 سبتمبر–10 ديسمبر 2026)، من نتايج ESPN.</div>`);
};
window.CARD306E={rows:[["AGF","المؤتمر",6,6],["FC Thun","المؤتمر",6,6],["Jablonec","المؤتمر",6,6],["Ararat-Armenia","الأوروبي",6,6],["Dinamo Zagreb","الأوروبي",6,6],["RB Salzburg","الأوروبي",6,6]]};
window.mkCLCONS306=function(card,hn,an,s,gh,ga){
 const D=window.CARD306E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥉 فرق سجلت في كل ماتشاتها الستة',
  `<div style="font-size:13px;line-height:1.9">في المؤتمر والأوروبي (108 ماتش لكل مسابقة)، الفرق دي سجلت في كل ماتش لعبتها:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>المسابقة</th><th>أهداف</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أرارات-أرمينيا سجلت في الستة كلهم واستقبلت 19 هدف (أسوأ دفاع) — فريق بيلعب مفتوح دايمًا. وفي الأوروبي 6 فرق تانية عملوا نفس الحاجة، منهم ليش بوزنان وسيلتا فيجو.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبلات: المؤتمر 108 ماتش والأوروبي 108 ماتش (6 جولات)، من نتايج ESPN. كل فريق لعب 6 ماتشات، فـ«كل ماتشاته» = 6.</div>`);
};
window.MLNEXT.push('mkUCLDEF306','mkUCLATT306','mkUCLPERF306','mkUELTOP6_306','mkCLCONS306');

/* ===== v307: comebacks, blown leads and goal clusters from the 274-match league sample ===== */
window.CARD307A={n:274,cb:33,pct:12.0,first:69};
window.mkCMB307=function(card,hn,an,s,gh,ga){
 const D=window.CARD307A;if(!D)return;
 card('⚡ الريمونتادا: 12% بس من الماتشات',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.cb}</b> ماتش (<b dir="ltr">${D.pct}%</b>) الفريق اللي استقبل الهدف الأول هو اللي كسب في الآخر.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">والناحية التانية: اللي سجل الأول كسب 69%. يعني التقدم المبكر مش ضمان، بس القاعدة إنه يكفي — والريمونتادا استثناء بيحصل مرة كل 8 ماتشات تقريبًا.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام العملي: لو فريقك استقبل هدف بدري، الاحتمال الأكبر إنه ميكسبش — بس 12% مش صفر، وده اللي بيخلي الماتش يستاهل المتابعة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر. الهدف الأول محسوب من ترتيب الأهداف بالدقيقة. الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD307B={rows:[["Deportivo",2],["Racing Santander",2],["Barcelona",2],["Fiorentina",2],["Eintracht Frankfurt",2],["Bayer Leverkusen",2]]};
window.mkCMBT307=function(card,hn,an,s,gh,ga){
 const D=window.CARD307B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('⚡ أكتر فرق عملت ريمونتادا: 6 فرق بـ2',
  `<div style="font-size:13px;line-height:1.9">مين أكتر فريق كسب بعد ما استقبل الأول في سامبل الـ274 ماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>ريمونتادا</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ديبورتيفو وراسينج سانتاندير وبرشلونة وفيورنتينا وآينتراخت وليفركوزن — كل واحد مرتين. الرقم مش كبير، والفارق بين فريقين في العمود ده ممكن يكون ماتش واحد، فمتبنيش عليه حكم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD307C={rows:[["Manchester City",3],["Borussia Mönchengladbach",3],["Newcastle United",2],["Aston Villa",2],["Fulham",2],["Chelsea",2]]};
window.mkBLOWN307=function(card,hn,an,s,gh,ga){
 const D=window.CARD307C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('💔 أكتر فريق ضيّع تقدمه: سيتي وبلادباخ 3',
  `<div style="font-size:13px;line-height:1.9">الفرق اللي كانت متقدمة في الماتش ومسابتش الفوز (تعادل أو خسارة):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مانشستر سيتي وبوروسيا مونشنغلادباخ 3 مرات لكل واحد في 6-7 ماتشات — رقم عالي لفريق بيمسك الكورة. واللي بعدهم 4 فرق بـ2. في المقابل اللي بيسجل الأول بيكسب 69%، فالفشل في الحفاظ على التقدم هو الاستثناء اللي بيفرق في الترتيب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. «تقدم» = الفريق كان قدام في أي لحظة من الماتش.</div>`);
};
window.CARD307D={pairs:81,goals:793,pct:10.2,ex:"مانشستر يونايتد 4-4 أستون فيلا — هدفين في نفس الدقيقة"};
window.mkCLUST307=function(card,hn,an,s,gh,ga){
 const D=window.CARD307D;if(!D)return;
 card('🔥 هدفين في 5 دقايق: 10% من الأهداف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.pairs}</b> مرة في السامبل هدف جاي في خلال 5 دقايق من الهدف اللي قبله — من <b dir="ltr">${D.goals}</b> هدف، يعني <b dir="ltr">${D.pct}%</b> من الأهداف بتفتح الباب للي بعده بسرعة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أقرب مثال: ${D.ex}. لما فريق يستقبل، أول 5 دقايق بعده هي أخطر فترة في الماتش — التركيز بيروح والتشكيل لسه مش اتعدل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عمليًا: لو فريقك سجل، أحسن وقت يضغط فيه هو 5 دقايق بعده، ولو استقبل، أحسن وقت يهدي فيه هو نفس الـ5 دقايق.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. الأهداف من أحداث ESPN الرسمية (793 هدف مسجّل للاعبين، الأهداف العكسية مش محسوبة).</div>`);
};
window.CARD307E={n:274,two:2,pct:0.7};
window.mkLEADCH307=function(card,hn,an,s,gh,ga){
 const D=window.CARD307E;if(!D)return;
 card('🔄 التقدم مابيتقلبش مرتين: ماتشين بس في 274',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.two}</b> ماتش بس (<b dir="ltr">${D.pct}%</b>) فيهم التقدم اتقلب مرتين — فريق تقدم، التاني قلب، والأول رجع قلب تاني.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الماتش اللي بيتقلب مرة، أغلب الوقت بيفضل في إيد اللي قلبه. الفريق اللي بيرجع في النتيجة نادرًا ما يحتاج يرجع تاني — وده متسق مع إن اللي بيسجل الأول بيكسب 69%.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. «قلب التقدم» = تغيّر الفريق المتقدم في نتيجة الماتش.</div>`);
};
window.MLNEXT.push('mkCMB307','mkCMBT307','mkBLOWN307','mkCLUST307','mkLEADCH307');

/* ===== v308: card discipline by team and player across the three European samples ===== */
window.CARD308A={rows:[["FC Porto",20,5,4.0],["Club Brugge",15,5,3.0],["VfB Stuttgart",15,5,3.0],["Como",14,5,2.8],["Sporting CP",13,5,2.6]]};
window.mkUCLCARDS308=function(card,hn,an,s,gh,ga){
 const D=window.CARD308A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏆 كروت الأبطال: بورتو 20 كارت في 5',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق بتاخد كروت في سامبل الأبطال (90 ماتش، 5 ماتشات لكل فريق).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كروت</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بورتو 4 كروت في الماتش — أعلى من متوسط المسابقة (3.71) بفارق واضح، وبروج وشتوتغارت 3.0 لكل ماتش. الأرقام محسوبة من كروت اللاعبين، فكارت واحد ممكن يتحسب لاتنين لو اتنقلوا لنفس اللاعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش (13 أكتوبر–9 ديسمبر 2026)، من أحداث ESPN الرسمية. 5 ماتشات للفريق سامبل صغير.</div>`);
};
window.CARD308B={rows:[["Ararat-Armenia",19,6,3.17],["Torreense",18,6,3.0],["Benfica",16,6,2.67],["Real Sociedad",16,6,2.67],["Sparta Prague",15,6,2.5]]};
window.mkUELCARDS308=function(card,hn,an,s,gh,ga){
 const D=window.CARD308B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥈 كروت الأوروبي: أرارات-أرمينيا 19 في 6',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق بتاخد كروت في سامبل الدوري الأوروبي (108 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كروت</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أرارات-أرمينيا 3.17 كارت في الماتش — نفس الفريق اللي استقبل 19 هدف وسجل في كل ماتشاته. فريق بيلعب مفتوح وخشن. بنفيكا 16 رغم إنه من أقوى الفرق، وده بيفرق في الأدوار الإقصائية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 108 ماتش (16 سبتمبر–10 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر.</div>`);
};
window.CARD308C={rows:[["Iberia 1999",21,6,3.5],["Red Star Belgrade",18,6,3.0],["Hajduk Split",17,6,2.83],["CSKA Sofia",16,6,2.67],["FC Lugano",16,6,2.67]]};
window.mkCLCARDS308=function(card,hn,an,s,gh,ga){
 const D=window.CARD308C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🥉 كروت المؤتمر: إيبيريا 1999 21 كارت',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق بتاخد كروت في سامبل المؤتمر (108 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كروت</th><th>ماتشات</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إيبيريا 1999 (جورجيا) 21 كارت في 6 ماتشات = 3.5 في الماتش، وريد ستار 18. الفرق الصغيرة في المؤتمر بتعوّض فارق المستوى بالاحتكاك، والمؤتمر أعلى مسابقة في الكروت (4.24 في الماتش).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 108 ماتش (15 أكتوبر–17 ديسمبر 2026)، من أحداث ESPN الرسمية.</div>`);
};
window.CARD308D={rows:[["Yéremy Pino","Crystal Palace",4],["Radoslaw Murawski","Lech Poznan",4],["Bafodé Diakité","AFC Bournemouth",4],["Artemijus Tutyskinas","NK Celje",4],["Oleksandr Romanchuk","Universitatea Craiova",4]],n:288};
window.mkTOPCARDS308=function(card,hn,an,s,gh,ga){
 const D=window.CARD308D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 أكثر لاعب بياخد كروت في أوروبا: 4',
  `<div style="font-size:13px;line-height:1.9">في المسابقات الأوروبية التلاتة مع بعض (288 ماتش)، أعلى رصيد كروت للاعب واحد 4.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>كروت</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">خمسة لاعبين وصلوا 4 كروت، وكلهم من فرق متوسطة أو صغيرة — مفيش نجم كبير في القايمة. الفرق الكبيرة بتدير الماتشات بهدوء أكتر، واللاعب اللي بياخد 4 كروت في 6 ماتشات بيلعب على الحافة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبلات مجمّعة: الأبطال 72 + الأوروبي 108 + المؤتمر 108 = 288 ماتش، من أحداث ESPN الرسمية. الكروت الصفراء والحمراء والصفراء التانية محسوبة.</div>`);
};
window.CARD308E={players:1201,one:622,two:185,three:48,four:8,zero:338,tot:1168};
window.mkCARDIST308=function(card,hn,an,s,gh,ga){
 const D=window.CARD308E;if(!D)return;
 card('📊 الكروت بتتوزع إزاي: نص اللاعبين بكارت واحد',
  `<table><tr><th>كروت اللاعب في السامبل</th><th>عدد اللاعبين</th></tr><tr><td dir="ltr">0</td><td dir="ltr">${D.zero}</td></tr><tr><td dir="ltr">1</td><td dir="ltr">${D.one}</td></tr><tr><td dir="ltr">2</td><td dir="ltr">${D.two}</td></tr><tr><td dir="ltr">3</td><td dir="ltr">${D.three}</td></tr><tr><td dir="ltr">4</td><td dir="ltr">${D.four}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.players}</b> لاعب ظهروا في الـ288 ماتش، <b dir="ltr">${D.one}</b> (52%) أخدوا كارت واحد بس، و<b dir="ltr">${D.three+D.four}</b> بس وصلوا 3 كروت أو أكتر. إجمالي الكروت <b dir="ltr">${D.tot}</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الإنذار التاني هو اللي بيقلب الماتش: أغلب اللاعبين بيقفوا عند كارت واحد، واللي بيوصل للتالت بيبقى عادةً مدافع أو لاعب ارتكاز في ماتش متوتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبلات مجمّعة: 288 ماتش أوروبي (أبطال 72، أوروبي 108، مؤتمر 108)، من أحداث ESPN الرسمية. اللاعبين اللي دخلوا بدلاء محسوبين لو أخدوا كارت.</div>`);
};
window.MLNEXT.push('mkUCLCARDS308','mkUELCARDS308','mkCLCARDS308','mkTOPCARDS308','mkCARDIST308');

/* ===== v309: the 19 December round (17 completed matches, 5 leagues) ===== */
window.CARD309A={n:17,g:57,gpm:3.35,base:3.0};
window.mkRNDG309=function(card,hn,an,s,gh,ga){
 const D=window.CARD309A;if(!D)return;
 card('⚽ جولة 19 ديسمبر: 3.35 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95">أول جولة كاملة بعد السامبل الكبير: <b dir="ltr">${D.n}</b> ماتش و<b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش مقابل <b dir="ltr">${D.base}</b> في سامبل الـ274 ماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الجولة كانت أعلى من المتوسط بحوالي نص هدف. في 17 ماتش، ماتشين زيادة فيهم هدفين بيحركوا المتوسط كله — فده مش اتجاه، ده فرق طبيعي بين جولة وجولة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام: لو شفت رقم جولة واحدة بعيد عن المتوسط، مترميش السامبل كله — الجولة الواحدة ضوضاء، والـ274 أقرب للحقيقة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 17 ماتش مكتمل من 19 ديسمبر 2026 (إنجليزي 5، إسباني 4، ألماني 5، إيطالي 3؛ الدوري الفرنسي مفيش له ماتشات). من نتايج ESPN الرسمية. الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD309B={n:17,hw:9,dr:4,aw:4,hp:52.9,dp:23.5,ap:23.5,base:43.8};
window.mkRNDH309=function(card,hn,an,s,gh,ga){
 const D=window.CARD309B;if(!D)return;
 card('🏠 الأرض كسبت 9 من 17 في الجولة',
  `<table><tr><th></th><th>ماتشات</th><th>٪</th></tr><tr><td>فوز صاحب الأرض</td><td dir="ltr">${D.hw}</td><td dir="ltr">${D.hp}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.dr}</td><td dir="ltr">${D.dp}</td></tr><tr><td>فوز الضيف</td><td dir="ltr">${D.aw}</td><td dir="ltr">${D.ap}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">52.9% للأرض في الجولة مقابل 43.8% في سامبل الـ274 — بس الفرق هنا 9 ماتشات مقابل 120، فمتبنيش عليه. التعادل 23.5% قريب من متوسط السامبل (24.1%)، والضيف أقل (23.5% مقابل 32.1%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 17 ماتش من 19 ديسمبر 2026، من نتايج ESPN. 17 ماتش سامبل صغير جدًا للنسب.</div>`);
};
window.CARD309C={n:17,cards:4.88,fouls:20.94,cbase:4.12,fbase:22.4};
window.mkRNDC309=function(card,hn,an,s,gh,ga){
 const D=window.CARD309C;if(!D)return;
 const r1=(D.fouls/D.cards).toFixed(1), r2=(D.fbase/D.cbase).toFixed(1);
 card('🟨 الجولة: كارت كل 4.3 خطأ',
  `<table><tr><th></th><th>الجولة</th><th>سامبل 274</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.cbase}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.fbase}</td></tr><tr><td>خطأ لكل كارت</td><td dir="ltr">${r1}</td><td dir="ltr">${r2}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كروت أكتر (4.88 مقابل 4.12) على أخطاء أقل (20.9 مقابل 22.4): الحكام طلعوا كارت كل 4.3 خطأ في الجولة، مقابل 5.4 في السامبل. يعني الانضباط كان أقل والتحكيم أشد — أو ببساطة الجولة فيها ماتشات متوترة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 17 ماتش من 19 ديسمبر 2026، من أحداث ESPN الرسمية بعد إزالة المكرر. الكروت الصفراء والحمراء والصفراء التانية محسوبة.</div>`);
};
window.CARD309D={rows:[["Sevilla","4-0","Racing Santander"],["Brentford","1-4","Newcastle United"],["Leeds United","3-0","Fulham"],["Barcelona","3-0","Real Sociedad"]]};
window.mkRNDBIG309=function(card,hn,an,s,gh,ga){
 const D=window.CARD309D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🔥 أكبر نتايج جولة 19 ديسمبر',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إشبيلية 4-0 على راسينج سانتاندير أكبر نتيجة في الجولة، ونيوكاسل 4-1 بره أرضه في برينتفورد — أكبر فوز للضيف. ليدز وبرشلونة 3-0. مفيش نتيجة زي 1-9 كومو في الأبطال؛ الدوريات المحلية بتقفل أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 17 ماتش من 19 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD309E={n:17,shots:30.0,sot:10.59,bshots:29.0,bsot:9.3};
window.mkRNDS309=function(card,hn,an,s,gh,ga){
 const D=window.CARD309E;if(!D)return;
 card('🎯 الجولة كانت هجومية: 30 تسديدة للماتش',
  `<div style="font-size:14px;line-height:1.95">متوسط التسديد في الجولة <b dir="ltr">${D.shots}</b> للماتش و<b dir="ltr">${D.sot}</b> على المرمى — أعلى من سامبل الـ274 (<b dir="ltr">${D.bshots}</b> و<b dir="ltr">${D.bsot}</b>).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تسديدة زيادة وهدف زيادة على المرمى في المتوسط، وده متسق مع 3.35 هدف في الماتش. الجولة كانت مفتوحة فعلًا، مش بس الحظ في الأهداف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولة: 17 ماتش من 19 ديسمبر 2026. التسديدات من أحداث ESPN الرسمية (على المرمى وبرا ومتصدية)، والأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.MLNEXT.push('mkRNDG309','mkRNDH309','mkRNDC309','mkRNDBIG309','mkRNDS309');

/* ===== v310: scoreline distribution from the 274-match league sample ===== */
window.CARD310A={n:274,rows:[[ "1-1",29,10.6],["2-0",25,9.1],["2-1",24,8.8],["1-2",22,8.0],["0-1",20,7.3],["1-0",19,6.9],["3-1",15,5.5],["0-0",15,5.5]]};
window.mkSCORE310=function(card,hn,an,s,gh,ga){
 const D=window.CARD310A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📋 أشهر النتايج: 1-1 في 10.6% من الماتشات',
  `<table><tr><th>النتيجة</th><th>ماتشات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.n}</b> ماتش، أشهر نتيجة 1-1 (29 ماتش)، وبعدها 2-0 و2-1. الـ8 نتايج دي لوحدها بتغطي <b dir="ltr">62%</b> من كل الماتشات — يعني لو بتوقع نتيجة، دي أول 8 أرقام تفكر فيهم.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الملاحظة الأهم: النتايج الضيقة (فارق هدف أو تعادل) هي الأغلب، والنتايج الكبيرة نادرة. التوقع بـ3-0 أو 4-1 بيديك إحساس إنه ممكن، لكنه بيحصل أقل من مرة كل 10 ماتشات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من نتايج ESPN الرسمية. النسب تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD310B={n:274,zz:15,pct:5.5,draws:66,dpct:24.1};
window.mkZZ310=function(card,hn,an,s,gh,ga){
 const D=window.CARD310B;if(!D)return;
 card('😴 0-0: 15 ماتش من 274 (5.5%)',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.zz}</b> ماتش خلصوا 0-0 — <b dir="ltr">${D.pct}%</b> بس. والتعادلات كلها <b dir="ltr">${D.draws}</b> (<b dir="ltr">${D.dpct}%</b>)، يعني تلت التعادلات تقريبًا سلبية والباقي فيه أهداف.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني لو بتتفرج على ماتش متوقع يكون مقفول، الاحتمال الأكبر إنه يخلص 1-1 (10.6%) مش 0-0. الماتش السلبي بيحصل مرة كل 18 ماتش تقريبًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD310C={cases:106,won:87,pct:82.1,c4:48,w4:41,p4:85.4};
window.mkTHREE310=function(card,hn,an,s,gh,ga){
 const D=window.CARD310C;if(!D)return;
 card('⚽ اللي بيسجل 3+ بيكسب 82%',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.cases}</b> حالة فريق سجل 3 أهداف أو أكتر (من 548 مشاركة فريق)، الفريق كسب <b dir="ltr">${D.won}</b> — <b dir="ltr">${D.pct}%</b>. ولو سجل 4+ (<b dir="ltr">${D.c4}</b> حالة) النسبة تطلع <b dir="ltr">${D.p4}%</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الـ18% اللي مكسبوش: 19 حالة بين تعادل وخسارة — ماتشات الفريق سجل 3 وبرضه ماخدش الثلاث نقاط. في الدوريات المحلية ده نادر، بس بيحصل لما الفريقين يفتحوا (3-3، 4-3).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (548 مشاركة فريق)، من أحداث ESPN الرسمية. الأهداف العكسية محسوبة لصالح الفريق المستفيد في النتيجة.</div>`);
};
window.CARD310D={n:274,m1:98,pct:35.8};
window.mkMARG310=function(card,hn,an,s,gh,ga){
 const D=window.CARD310D;if(!D)return;
 card('📏 الفوز بفارق هدف: 36% من الماتشات',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.m1}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) خلصوا بفارق هدف واحد — أكتر من تلت الماتشات.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مع التعادل (24.1%)، يعني حوالي 60% من الماتشات بتتحسم بفارق هدف أو تتعادل. عشان كده الهدف المتأخر بيفرق أكتر من أي حاجة تانية: هدف واحد بيحوّل تعادل لفوز.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من نتايج ESPN الرسمية.</div>`);
};
window.CARD310E={rows:[["الإنجليزي","1-1",8],["الإسباني","1-1",8],["الإيطالي","1-0",7],["الألماني","3-1 و2-1",5],["الفرنسي","2-0",7]]};
window.mkLEAGSC310=function(card,hn,an,s,gh,ga){
 const D=window.CARD310E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🗺️ أشهر نتيجة في كل دوري',
  `<table><tr><th>الدوري</th><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الإنجليزي والإسباني 1-1، الإيطالي 1-0 (دفاع أولًا)، الفرنسي 2-0، والألماني مختلف: 3-1 و2-1 — أهداف أكتر. الألماني هو أعلى دوري في الأهداف (3.47 للماتش) والإيطالي أقفلهم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (بين 46 و59 ماتش لكل دوري)، من نتايج ESPN الرسمية. كل دوري على حدة سامبل أصغر، فالترتيب تقديري.</div>`);
};
window.MLNEXT.push('mkSCORE310','mkZZ310','mkTHREE310','mkMARG310','mkLEAGSC310');

/* ===== v311: scorelines, draws and margins across the three European samples (288 matches) ===== */
window.CARD311A={n:306,rows:[["1-1",27,8.8],["1-0",26,8.5],["2-0",25,8.2],["2-1",23,7.5],["1-2",18,5.9],["0-1",17,5.6],["2-2",15,4.9],["3-1",13,4.2]]};
window.mkEUSC311=function(card,hn,an,s,gh,ga){
 const D=window.CARD311A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📋 أشهر نتايج أوروبا: 1-1 برضه الأول',
  `<table><tr><th>النتيجة</th><th>ماتشات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في <b dir="ltr">${D.n}</b> ماتش أوروبي، 1-1 أشهر نتيجة (8.8%)، وبعدها 1-0 و2-0 و2-1. الفرق عن الدوريات المحلية إن 1-0 بيطلع أكتر (8.5% مقابل 6.9%) و2-2 بيبان (4.9%) — المسابقات الأوروبية بتفتح في نص الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبلات مجمّعة: الأبطال 90 + الأوروبي 108 + المؤتمر 108 = 306 ماتش، من نتايج ESPN الرسمية. النسب تقدير محسوب.</div>`);
};
window.CARD311B={n:306,zz:13,zp:4.2,dr:58,dp:19.0,lgz:5.5,lgd:24.1};
window.mkEUZZ311=function(card,hn,an,s,gh,ga){
 const D=window.CARD311B;if(!D)return;
 card('😴 أوروبا أقل تعادل وأقل 0-0 من الدوريات',
  `<table><tr><th></th><th>أوروبا (306)</th><th>الدوريات (274)</th></tr><tr><td>0-0</td><td dir="ltr">${D.zp}%</td><td dir="ltr">${D.lgz}%</td></tr><tr><td>تعادل</td><td dir="ltr">${D.dp}%</td><td dir="ltr">${D.lgd}%</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px"><b dir="ltr">${D.zz}</b> ماتش 0-0 بس في الـ306 (<b dir="ltr">${D.zp}%</b>)، والتعادل كله 19.0% مقابل 24.1% في الدوريات. المسابقات الأوروبية بتحسم أكتر لأن الفرق بتحسب فارق الأهداف — ومفيش فيها «نقطة كفاية» زي الدوري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">أوروبا: 306 ماتش (أبطال 90، أوروبي 108، مؤتمر 108)؛ الدوريات: 274 ماتش. كل الأرقام من نتايج ESPN الرسمية.</div>`);
};
window.CARD311C={cases:139,won:127,pct:91.4,lg:82.1};
window.mkEU3G311=function(card,hn,an,s,gh,ga){
 const D=window.CARD311C;if(!D)return;
 card('⚽ في أوروبا: اللي بيسجل 3+ بيكسب 91%',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.cases}</b> حالة فريق سجل 3 أهداف أو أكتر في ماتش أوروبي، الفريق كسب <b dir="ltr">${D.won}</b> — <b dir="ltr">${D.pct}%</b>. في الدوريات المحلية نفس الحالة بتدي <b dir="ltr">${D.lg}%</b> بس.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق 9 نقاط: في أوروبا الفريق اللي بياخد الماتش بيسيبه محسوم، وفي الدوريات بيحصل إنه يسجل 3 ويتعادل أو يخسر (ماتشات 3-3 و4-3).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">أوروبا: 306 ماتش (612 مشاركة فريق)، الدوريات: 274 ماتش. من أحداث ESPN الرسمية.</div>`);
};
window.CARD311D={n:306,m1:111,pct:36.3,lgn:274,lgm:98,lgp:35.8};
window.mkEUMARG311=function(card,hn,an,s,gh,ga){
 const D=window.CARD311D;if(!D)return;
 card('📏 الفارق هدف: 36.3% في أوروبا و35.8% محليًا',
  `<div style="font-size:14px;line-height:1.95">في أوروبا <b dir="ltr">${D.m1}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) خلصوا بفارق هدف واحد، وفي الدوريات <b dir="ltr">${D.lgm}</b> من <b dir="ltr">${D.lgn}</b> (<b dir="ltr">${D.lgp}%</b>).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم شبه متطابق رغم إن الأوروبي فيه نتايج كبيرة زي 9-1 و6-0. السبب: الماتشات الكبيرة بتبان في العين، بس عددها صغير — أغلب الماتشات في أي مسابقة بتتحسم بفارق هدف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">أوروبا 306 ماتش، الدوريات 274 ماتش، من نتايج ESPN الرسمية.</div>`);
};
window.CARD311E={n:33,rows:[["Como","9-1","Lens"],["Paris Saint-Germain","6-0","Villarreal"],["Real Sociedad","6-0","Lillestrom"],["Riga FC","6-0","Borac Banja Luka"],["Ajax Amsterdam","6-1","FC Midtjylland"]]};
window.mkEUAWAY311=function(card,hn,an,s,gh,ga){
 const D=window.CARD311E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('✈️ 33 فوز للضيف بفارق 3+ في أوروبا',
  `<div style="font-size:13px;line-height:1.9">أكبر 5 انتصارات بره الأرض في الـ288 ماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>النتيجة</th><th>الخاسر</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كومو 9-1 في لانس، وسان جيرمان وريال سوسيداد وريجا كلهم 6-0 بره. 33 فوز بفارق 3+ للضيف من 306 ماتش — تقريبًا ماتش من كل 9، أغلبها فرق كبيرة ضد فرق صغيرة في المؤتمر والأوروبي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">أوروبا: 306 ماتش (أبطال 90، أوروبي 108، مؤتمر 108)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkEUSC311','mkEUZZ311','mkEU3G311','mkEUMARG311','mkEUAWAY311');

/* ===== v312: team-level late-game and timing cards from the 274-match league sample ===== */
window.CARD312A={rows:[["Chelsea",6],["Aston Villa",6],["Barcelona",6],["Bayer Leverkusen",6],["Brentford",5],["Sevilla",5]]};
window.mkLATESC312=function(card,hn,an,s,gh,ga){
 const D=window.CARD312A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('⏱️ مين بيسجل بعد الدقيقة 75: 4 فرق بـ6',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق سجلت في آخر ربع ساعة في سامبل الـ274 ماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف بعد 75</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تشيلسي وأستون فيلا وبرشلونة وليفركوزن 6 أهداف لكل واحد في آخر ربع ساعة — يعني هدف متأخر كل ماتش تقريبًا. ده النوع اللي بيحوّل تعادل لفوز في الدقيقة 85.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للفريق.</div>`);
};
window.CARD312B={rows:[["Crystal Palace",8],["Borussia Mönchengladbach",7],["1. FC Union Berlin",6],["Málaga",5],["Angers",5]]};
window.mkLATEC312=function(card,hn,an,s,gh,ga){
 const D=window.CARD312B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('💔 مين بيستقبل بعد 75: كريستال بالاس 8',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق استقبلت أهداف في آخر ربع ساعة:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استقبل بعد 75</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كريستال بالاس 8 أهداف متأخرة في 6-7 ماتشات، وبلادباخ 7. الرقم ده بيفسر جزء من «ضيّع تقدمه» — بلادباخ في القايمة هناك كمان بـ3 مرات. الفريق اللي بيستقبل متأخر بيخسر نقاط مش بيستحقها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD312C={fast:[["Manchester United",34.3,6],["Bologna",40.9,5],["Napoli",42.2,6],["Cagliari",42.6,6],["Bayern Munich",42.6,5]],slow:[["SC Freiburg",69.9,5],["Everton",69.1,7],["Real Madrid",68.4,7]]};
window.mkSUB312=function(card,hn,an,s,gh,ga){
 const D=window.CARD312C;if(!D)return;
 const rows=D.fast.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🔁 أسرع فريق بيبدل: مان يونايتد عند 34',
  `<div style="font-size:13px;line-height:1.9">متوسط دقيقة أول تبديل لكل فريق (5 ماتشات على الأقل):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أول تبديل (د)</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مان يونايتد بيبدل أول تبديل قبل الدقيقة 35 في المتوسط، وبعده بولونيا ونابولي وكالياري وبايرن (41-43). في الطرف التاني: فريبورج 70 وإيفرتون 69 وريال مدريد 68 — مدربين بيسيبوا التشكيلة لحد آخر ربع ساعة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. التبديلات اللي في الاستراحة بتتحسب بدقيقة 45.</div>`);
};
window.CARD312D={rows:[["Liverpool",6.14,7],["SC Paderborn 07",6.0,5],["Levante",6.0,5],["Internazionale",5.4,5],["Stade Rennais",5.2,5],["Manchester United",5.17,6]]};
window.mkSH15_312=function(card,hn,an,s,gh,ga){
 const D=window.CARD312D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 التسديد في آخر ربع ساعة: ليفربول 6.1',
  `<div style="font-size:13px;line-height:1.9">متوسط تسديدات الفريق في آخر 15 دقيقة (الدقيقة 75-90):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديد/آخر ربع</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ليفربول 6.1 تسديدة في آخر ربع ساعة — أعلى رقم في السامبل، وبعده بادربورن وليفانتي 6.0. دي أرقام الفرق اللي بتضغط للآخر، واللي بتخلي أهدافها المتأخرة مش صدفة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (التسديدات مقسومة على 6 أرباع ربع ساعة).</div>`);
};
window.CARD312E={rows:[["Frosinone",2.4,6],["Paris Saint-Germain",4.0,5],["Bologna",4.3,5],["Manchester United",4.3,6],["TSG Hoffenheim",4.4,5],["Brighton & Hove Albion",4.9,6]]};
window.mkFIRSTSH312=function(card,hn,an,s,gh,ga){
 const D=window.CARD312E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⚡ أسرع أول تسديدة: فروزينوني بعد 2.4 دقيقة',
  `<div style="font-size:13px;line-height:1.9">متوسط دقيقة أول تسديدة للفريق في الماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أول تسديدة (د)</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فروزينوني بيبدأ الماتش بتسديدة بعد دقيقتين ونص، وسان جيرمان بعد 4. المتوسط العام في السامبل 4.7 دقيقة، فالفرق دي بتدخل الماتش جاهزة من أول دقيقة — وده أول مؤشر على إن الفريق جاي يهجم مش يستنى.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. الأرقام لكل فريق على 5-7 ماتشات.</div>`);
};
window.MLNEXT.push('mkLATESC312','mkLATEC312','mkSUB312','mkSH15_312','mkFIRSTSH312');

/* ===== v313: half-time state and one-goal results from the 274-match league sample ===== */
window.CARD313A={cases:174,w:130,wp:74.7,d:27,dp:15.5,l:17,lp:9.8};
window.mkHTLEAD313=function(card,hn,an,s,gh,ga){
 const D=window.CARD313A;if(!D)return;
 card('🕐 متقدم في الاستراحة: 75% فوز',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.cases}</b> ماتش كان فيه فريق متقدم في الاستراحة، الفريق ده كسب <b dir="ltr">${D.w}</b> (<b dir="ltr">${D.wp}%</b>)، تعادل <b dir="ltr">${D.d}</b>، وخسر <b dir="ltr">${D.l}</b> بس.</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة النهائية للمتقدم</th><th>ماتشات</th><th>٪</th></tr><tr><td>فوز</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.wp}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}</td></tr><tr><td>خسارة</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التقدم في الاستراحة أقوى مؤشر من التقدم في أي وقت تاني — أعلى من «اللي بيسجل الأول» (69%). السبب إن الفريق المتقدم بيقدر يعدّل خطته في الاستراحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. الحالة من أحداث ESPN الرسمية (أهداف الشوط الأول). الرقم تقدير محسوب.</div>`);
};
window.CARD313B={cases:174,w:17,pct:9.8,d:27,dp:15.5};
window.mkHTBEH313=function(card,hn,an,s,gh,ga){
 const D=window.CARD313B;if(!D)return;
 card('🕐 متأخر في الاستراحة: بيرجع في 10% بس',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.cases}</b> ماتش كان فيه فريق متأخر في الاستراحة، الفريق ده كسب <b dir="ltr">${D.w}</b> بس (<b dir="ltr">${D.pct}%</b>)، وتعادل <b dir="ltr">${D.d}</b> (<b dir="ltr">${D.dp}%</b>).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الريمونتادا بعد الاستراحة بتحصل مرة كل 10 ماتشات تقريبًا — أقل من الريمونتادا العامة (12%) لأن الفريق اللي ورا بيبقى عنده 45 دقيقة بس. لو فريقك متأخر في الاستراحة، الاحتمال الأكبر إنه يخسر أو يعادل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD313C={n:100,level:39,lp:39.0,dec:61,dp:61.0};
window.mkHTLEVEL313=function(card,hn,an,s,gh,ga){
 const D=window.CARD313C;if(!D)return;
 card('🕐 متعادل في الاستراحة: 61% بتحسم في التاني',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش خلص الشوط الأول متعادل، <b dir="ltr">${D.dec}</b> ماتش (<b dir="ltr">${D.dp}%</b>) خلصوا بفايز، و<b dir="ltr">${D.level}</b> بس (<b dir="ltr">${D.lp}%</b>) فضلوا تعادل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني 0-0 أو 1-1 في الاستراحة مش معناه ماتش ميت: أغلب الحالات بتتحسم في الشوط التاني. والفرق اللي بتعدّل في الاستراحة هي اللي بتكسب الحالات دي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. الحالة محسوبة على نتيجة الشوط الأول (أهداف الدقيقة 45 أو أقل).</div>`);
};
window.CARD313D={rows:[["Fulham",4],["Aston Villa",4],["Manchester City",4],["Arsenal",4],["Espanyol",4]]};
window.mkDRAWT313=function(card,hn,an,s,gh,ga){
 const D=window.CARD313D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🤝 أكتر فريق بيتعادل: 5 فرق بـ4',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق جمعت تعادلات في السامبل (من 6-7 ماتشات لكل فريق):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تعادلات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فولهام وأستون فيلا ومانشستر سيتي وأرسنال وإسبانيول — 4 تعادلات لكل واحد، يعني أكتر من نص ماتشاتهم. سيتي وأرسنال في القايمة دي مش لأنهم دفاعيين، بالعكس: فرق كبيرة بتلاقي خصوم بتقفل، فبتخلص 1-1 كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD313E={loss:[["Crystal Palace",3],["Málaga",3],["Atlético Madrid",3],["Lecce",3],["1. FC Union Berlin",3]],win:[["Barcelona",3],["Lazio",3],["AC Milan",3],["Borussia Dortmund",3],["Marseille",3]]};
window.mkMARGTEAM313=function(card,hn,an,s,gh,ga){
 const D=window.CARD313E;if(!D)return;
 const l=D.loss.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 const w=D.win.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('😤 مين بيخسر ومين بيكسب بفارق هدف',
  `<div style="font-size:13px;line-height:1.9">الفرق اللي خسرت بفارق هدف 3 مرات (فوق) واللي كسبت بفارق هدف 3 مرات (تحت):</div>`+
  `<table style="margin-top:8px"><tr><th>خسر بفارق هدف</th><th>مرات</th></tr>${l}</table>`+
  `<table style="margin-top:6px"><tr><th>كسب بفارق هدف</th><th>مرات</th></tr>${w}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كريستال بالاس ومالقة وأتلتيكو وليتشي ويونيون برلين خسروا 3 ماتشات بفارق هدف — نقطة الفارق بينهم وبين منطقة أمان. وبرشلونة ولاتسيو وميلان ودورتموند ومارسيليا كسبوا 3 بفارق هدف: الفرق اللي بتعرف تحسم الماتشات الضيقة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من نتايج ESPN الرسمية. 6-7 ماتشات لكل فريق.</div>`);
};
window.MLNEXT.push('mkHTLEAD313','mkHTBEH313','mkHTLEVEL313','mkDRAWT313','mkMARGTEAM313');

/* ===== v314: the 19-20 December rounds (32 completed matches, 4 leagues) ===== */
window.CARD314A={n:34,g:112,gpm:3.29,base:3.0,hw:18,hp:52.9,dp:17.6,ap:29.4,bh:43.8,bd:24.1,ba:32.1};
window.mkR2G314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314A;if(!D)return;
 card('⚽ جولات 19-21 ديسمبر: 3.29 هدف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش في 19 و20 و21 ديسمبر، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش مقابل <b dir="ltr">${D.base}</b> في سامبل الـ274.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>الجولتين</th><th>سامبل 274</th></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.hp}</td><td dir="ltr">${D.bh}</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.dp}</td><td dir="ltr">${D.bd}</td></tr><tr><td>فوز الضيف٪</td><td dir="ltr">${D.ap}</td><td dir="ltr">${D.ba}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق مش في الأهداف بس — الأرض كسبت <b dir="ltr">${D.hw}</b> من <b dir="ltr">${D.n}</b> (52.9% مقابل 43.8%)، والتعادل نزل لـ17.6%. تلات جولات مش كفاية للحكم على اتجاه، بس النسبة لسه أعلى من السامبل الكبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش مكتمل (17 من 19 ديسمبر + 15 من 20 ديسمبر + 2 من 21 ديسمبر) في 4 دوريات — الدوري الفرنسي مفيش له ماتشات في الفترة دي. من نتايج ESPN الرسمية. الرقم تقدير محسوب.</div>`);
};
window.CARD314B={n:34,cards:4.79,fouls:21.18,cbase:4.12,fbase:22.4};
window.mkR2C314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314B;if(!D)return;
 card('🟨 الجولات: 4.79 كارت على 21.2 خطأ',
  `<table><tr><th></th><th>الجولتين</th><th>سامبل 274</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.cbase}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.fbase}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى كروت (4.79 مقابل 4.12) على أخطاء أقل (21.2 مقابل 22.4) — نفس نمط جولة 19 ديسمبر لوحدها. الحكام بيطلعوا كروت أسرع في الجولات المتوترة، والجولتين دول فيهم ماتشات قمة كتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش (19-21 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة المكرر.</div>`);
};
window.CARD314C={n:34,zz:0,bs:5.5,open:100.0};
window.mkR2ZZ314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314C;if(!D)return;
 card('😴 صفر 0-0 في 34 ماتش',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش في الجولتين، مفيش ولا ماتش 0-0 — مقابل <b dir="ltr">${D.bs}%</b> في سامبل الـ274 (15 ماتش من 274).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">احتمال إن 34 ماتش تعدي من غير 0-0 لو الاحتمال 5.5% هو حوالي 15% — يعني ممكن يحصل، بس مش مستحيل. ومع 3.28 هدف في الماتش، الجولتين كانوا مفتوحين فعلًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش (19-21 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD314D={n:34,shots:28.82,sot:10.47,bshots:29.0,bsot:9.3,h2:57.4};
window.mkR2S314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314D;if(!D)return;
 card('🎯 الجولتين: تسديد أقل وهدف أكتر',
  `<table><tr><th></th><th>الجولتين</th><th>سامبل 274</th></tr><tr><td>تسديدات/ماتش</td><td dir="ltr">${D.shots}</td><td dir="ltr">${D.bshots}</td></tr><tr><td>على المرمى</td><td dir="ltr">${D.sot}</td><td dir="ltr">${D.bsot}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التسديد أقل شوية (28.8 مقابل 29) بس على المرمى أكتر (10.4 مقابل 9.3) — يعني التسديد كان أدق مش أكتر. وده اللي بيفسر 3.28 هدف: كل 3.2 تسديدة على المرمى دخلت هدف، مقابل 3.5 في السامبل. و<b dir="ltr">57.4%</b> من أهداف الجولات جت في الشوط التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.CARD314E={rows:[["1. FC Union Berlin","1-5","TSG Hoffenheim"],["Brighton & Hove Albion","4-0","Ipswich Town"],["Sevilla","4-0","Racing Santander"],["Brentford","1-4","Newcastle United"],["Leeds United","3-0","Fulham"],["Sassuolo","4-1","Parma"]]};
window.mkR2BIG314=function(card,hn,an,s,gh,ga){
 const D=window.CARD314E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🔥 أكبر نتايج الجولتين: هوفنهايم 5-1',
  `<table><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هوفنهايم كسب 5-1 بره أرضه في برلين — أكبر نتيجة في الجولتين وأكبر فوز للضيف. برايتون وإشبيلية 4-0 على أرضهم، ونيوكاسل 4-1 في برينتفورد، وساسولو 4-1 بارما.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش (19-21 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkR2G314','mkR2C314','mkR2ZZ314','mkR2S314','mkR2BIG314');

/* ===== v315: goal timing and first-half goals from the 274-match league sample ===== */
window.CARD315A={b:[[0,109,13.7],[15,116,14.6],[30,116,14.6],[45,140,17.7],[60,130,16.4],[75,182,23.0]],tot:793};
window.mkGOALB315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315A;if(!D)return;
 const rows=D.b.map(o=>`<tr><td dir="ltr">${o[0]}-${o[0]+15}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('📊 أهداف السامبل على أرباع الساعة',
  `<table><tr><th>الدقيقة</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.tot}</b> هدف، الربع الأخير (75-90) فيه <b dir="ltr">23%</b> — أعلى ربع بفارق واضح. أول تلت الماتش (0-45) فيه 42.9%، والتاني 57.1%.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التوزيع مش خط مستقيم: بين 15 و45 الأهداف ثابتة (14.6%)، وبعد الدقيقة 60 بيبدأ الصعود. عشان كده أي توقع مبني على «الشوط الأول هادي» لازم ياخد باله إن آخر ربع هو اللي بيحسم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة في الأرباع.</div>`);
};
window.CARD315B={rows:[["Internazionale",1.2,5],["Frosinone",1.0,6],["Atlético Madrid",1.0,6],["Aston Villa",1.0,6],["Marseille",0.83,6],["Brentford",0.83,6]]};
window.mkFIRST30_315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⏱️ أسرع هجوم: إنتر هدف كل 25 دقيقة',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في أول 30 دقيقة (متوسط لكل ماتش، 5 ماتشات على الأقل):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف/ماتش (أول 30)</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إنتر 1.2 هدف في أول نص ساعة — يعني بتسجل بدري في أغلب ماتشاتها. فروزينوني وأتلتيكو وأستون فيلا 1.0. الفرق دي بتفرض إيقاعها من الأول، والخصم بيلاقي نفسه ورا من بدري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (أهداف مقسومة على 6 أرباع لكل فريق).</div>`);
};
window.CARD315C={rows:[["Real Madrid",0.86,7],["Valencia",0.67,6],["Paris FC",0.67,6],["Juventus",0.67,6],["Nice",0.6,5],["Lille",0.6,5]]};
window.mk6075_315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⏱️ ربع الساعة الحاسم: ريال مدريد 0.86',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق بين الدقيقة 60 و75 (متوسط لكل ماتش):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف/ماتش (60-75)</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ريال مدريد 0.86 هدف في الربع ده في 7 ماتشات — أعلى رقم في السامبل. ده الربع اللي المدربين بيعملوا فيه التبديلات (الدقيقة المتوسطة 72)، فالفريق اللي عنده بدلاء بيغيّروا الماتش بيستفيد هنا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. الفرق الصغيرة في القايمة على 5-6 ماتشات بس.</div>`);
};
window.CARD315D={n:274,c:38,pct:13.9,ex:[["Manchester United","4-4","Aston Villa",4],["Coventry City","3-2","Crystal Palace",4],["Racing Santander","0-3","Real Madrid",3]]};
window.mkFH3_315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315D;if(!D)return;
 const rows=D.ex.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🏟️ 38 ماتش فيهم 3 أهداف في الشوط الأول',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.c}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) كان فيهم 3 أهداف أو أكتر في الشوط الأول لوحده.</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th><th>أهداف الشوط الأول</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مان يونايتد 4-4 أستون فيلا كان فيهم 4 أهداف في الشوط الأول — ماتش كامل في 45 دقيقة. لما تشوف شوط أول فيه 3 أهداف، التوقع الأغلب إن الماتش يخلص مفتوح، بس مش دايمًا: بعض الحالات بتقفل في التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (أهداف الدقيقة 45 أو أقل).</div>`);
};
window.CARD315E={n:34,rows:[["2-1",5],["1-1",3],["2-2",3],["3-2",3],["0-2",3],["3-0",2]]};
window.mkR2SC315=function(card,hn,an,s,gh,ga){
 const D=window.CARD315E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('📋 أشهر نتايج جولات 19-21 ديسمبر',
  `<table><tr><th>النتيجة</th><th>مرات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">2-1 أشهر نتيجة في الـ34 ماتش (5 مرات)، وبعدها 1-1 و2-2 و3-2 و0-2 (3 لكل واحدة). لاحظ 2-2 و3-2 — الجولات دي كانت مفتوحة، وده متسق مع 3.29 هدف في الماتش و<strong>صفر 0-0</strong>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الجولات: 34 ماتش (19-21 ديسمبر 2026، 4 دوريات)، من نتايج ESPN الرسمية. 34 ماتش سامبل صغير للنسب.</div>`);
};
window.MLNEXT.push('mkGOALB315','mkFIRST30_315','mk6075_315','mkFH3_315','mkR2SC315');

/* ===== v316: consistency and half-time records per team ===== */
window.CARD316A={rows:[["Arsenal",7,7],["Real Madrid",7,7],["Manchester City",6,6],["Crystal Palace",6,6],["Atlético Madrid",6,6],["Barcelona",6,6],["Lazio",6,6],["Eintracht Frankfurt",6,6]]};
window.mkALLSC316=function(card,hn,an,s,gh,ga){
 const D=window.CARD316A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⚽ أرسنال وريال مدريد سجلوا في كل ماتشاتهم',
  `<div style="font-size:13px;line-height:1.9">فرق سجلت في كل ماتش لعبته (5 ماتشات على الأقل):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>ماتشات سجل فيها</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أرسنال وريال مدريد 7 من 7، وبعدهما 6 فرق 6 من 6. دي الفرق اللي مضمونة إنها بتخلق فرصة حقيقية كل ماتش — حتى في ماتشات خسرتها. الرقم مفيد لو بتفكر في «الفريق بيسجل ولا لأ» بدل نتيجة الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من نتايج ESPN الرسمية. 6-7 ماتشات لكل فريق.</div>`);
};
window.CARD316B={rows:[["Getafe",5,6],["Brighton & Hove Albion",4,6],["Elche",4,6],["Rayo Vallecano",4,6],["Venezia",4,6],["Liverpool",3,7]]};
window.mkBLANK316=function(card,hn,an,s,gh,ga){
 const D=window.CARD316B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🚫 جيتافي خرج صفر في 5 من 6',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق خرجت من ماتشاتها من غير هدف:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>ماتشات بلا هدف</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">جيتافي 5 من 6 — أعلى رقم في السامبل، وده متسق مع إنها أقل فريق أهدافًا (كارت تاني في الصفحة). برايتون وإلتشي ورايو وفينيسيا 4 من 6، وليفربول 3 من 7 رغم إنه من أقوى الهجمات — التسجيل مش دايما بيرتبط بقوة الفريق.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من نتايج ESPN الرسمية. الأهداف العكسية محسوبة لصالح الفريق المستفيد.</div>`);
};
window.CARD316C={rows:[["Paris Saint-Germain",5,5],["Barcelona",4,6],["Marseille",4,6],["Arsenal",3,7],["Liverpool",3,7],["Tottenham Hotspur",3,6]]};
window.mkHTL316=function(card,hn,an,s,gh,ga){
 const D=window.CARD316C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🕐 باريس سان جيرمان متقدم في الاستراحة كل ماتش',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق كانت متقدمة في الاستراحة:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>متقدم في الاستراحة</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">سان جيرمان متقدم في 5 من 5 — كل ماتشاته. وبرشلونة ومارسيليا 4 من 6. الفرق دي بتدخل الاستراحة وهي قدام، وده بيرفع احتمال فوزها لأن المتقدم في الاستراحة بيكسب 75% (كارت تاني في الصفحة).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (نتيجة الشوط الأول من أهداف الدقيقة 45 أو أقل).</div>`);
};
window.CARD316D={rows:[["Ipswich Town",6,6],["Manchester United",4,6],["Málaga",4,5],["Lecce",4,6],["Mainz",4,5],["Manchester City",3,6]]};
window.mkHTD316=function(card,hn,an,s,gh,ga){
 const D=window.CARD316D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🕐 إبسويتش متأخر في الاستراحة في 6 من 6',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق كانت متأخرة في الاستراحة:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>متأخر في الاستراحة</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إبسويتش متأخر في كل ماتشاته الستة — الفريق اللي بيدخل الاستراحة ورا دايمًا. مان يونايتد 4 من 6، ومانشستر سيتي 3 من 6 رغم إنه من أقوى الفرق — سيتي بيسجل بدري بس بيستقبل بدري كمان في ماتشات معينة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD316E={rows:[["SC Freiburg",5,1,0,6],["AS Monaco",5,0,1,6],["Trabzonspor",4,0,2,6],["FC Twente",4,0,2,6],["FC Lugano",4,1,1,6]]};
window.mkCLREC316=function(card,hn,an,s,gh,ga){
 const D=window.CARD316E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td></tr>`).join('');
 card('🏆 أفضل سجلات المؤتمر: فريبورج 5 فوز وتعادل',
  `<table><tr><th>الفريق</th><th>فوز</th><th>تعادل</th><th>خسارة</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فريبورج 5 انتصارات وتعادل (16 نقطة من 18)، وموناكو 5 انتصارات وتعادل من غير خسارة. الفريقين في القمة رغم إن فريبورج مش من أقوى الهجمات (موناكو سجل 18 هدف وفريبورج أقل بكتير) — فريبورج بيكسب بالدفاع والنتيجة الضيقة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 108 ماتش (6 جولات، 15 أكتوبر–17 ديسمبر 2026)، من نتايج ESPN الرسمية. 6 ماتشات لكل فريق.</div>`);
};
window.MLNEXT.push('mkALLSC316','mkBLANK316','mkHTL316','mkHTD316','mkCLREC316');

/* ===== v317: half-time scorelines and first/second-half scoring per team ===== */
window.CARD317A={n:274,rows:[["0-0",62,22.6],["1-0",55,20.1],["0-1",51,18.6],["1-1",36,13.1],["2-0",18,6.6],["0-2",14,5.1]]};
window.mkHTSC317=function(card,hn,an,s,gh,ga){
 const D=window.CARD317A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td dir="ltr">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}%</td></tr>`).join('');
 card('🕐 نتيجة الشوط الأول الأشهر: 0-0',
  `<div style="font-size:13px;line-height:1.9">توزيع نتايج الاستراحة في سامبل الـ274 ماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الاستراحة</th><th>ماتشات</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أشهر نتيجة في الاستراحة 0-0 (62 ماتش، 22.6%) — يعني في ماتش من كل 4 تقريبًا مفيش أهداف في الشوط الأول. بعدها 1-0 و0-1 (20.1% و18.6%): هدف واحد هو الحالة الأكثر شيوعًا.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">والنتيجة دي مش نهائية: 61% من الماتشات اللي بتنتهي 0-0 في الاستراحة بتحسم في الشوط التاني (كارت تاني في الصفحة).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة.</div>`);
};
window.CARD317B={cases:49,w:43,pct:87.8};
window.mkHT2L317=function(card,hn,an,s,gh,ga){
 const D=window.CARD317B;if(!D)return;
 card('🕐 متقدم بـ2+ في الاستراحة: 88% فوز',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.cases}</b> ماتش كان فيه فريق متقدم بهدفين أو أكتر في الاستراحة، الفريق ده كسب <b dir="ltr">${D.w}</b> — <b dir="ltr">${D.pct}%</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى من التقدم بهدف واحد في الاستراحة (75%). الفارق بسيط في الأرقام (13 نقطة) بس معناه كبير: التقدم بهدفين في الاستراحة بيقفل الماتش تقريبًا، والتقدم بهدف واحد بيسيب باب للريمونتادا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD317C={rows:[["Internazionale",1.8,5],["Marseille",1.5,6],["Atlético Madrid",1.5,6],["Paris Saint-Germain",1.4,5],["FC Augsburg",1.4,5],["Barcelona",1.33,6]]};
window.mkFHTOP317=function(card,hn,an,s,gh,ga){
 const D=window.CARD317C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⚽ إنتر بيسجل 1.8 في الشوط الأول',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في الشوط الأول (متوسط لكل ماتش، 5 ماتشات على الأقل):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف الشوط الأول/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إنتر 1.8 هدف في الشوط الأول — أعلى رقم في السامبل، يعني بتوصل للاستراحة متقدمة في أغلب ماتشاتها. مارسيليا وأتلتيكو 1.5، وسان جيرمان وأوغسبورغ 1.4.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (أهداف الدقيقة 45 أو أقل).</div>`);
};
window.CARD317D={rows:[["Bayer Leverkusen",2.2,5],["Barcelona",2.17,6],["Real Madrid",1.86,7],["Aston Villa",1.83,6],["Real Betis",1.8,5],["Juventus",1.67,6]]};
window.mkSHTOP317=function(card,hn,an,s,gh,ga){
 const D=window.CARD317D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⚽ ليفركوزن بيسجل 2.2 في الشوط التاني',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في الشوط التاني (متوسط لكل ماتش):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف الشوط التاني/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ليفركوزن 2.2 وبرشلونة 2.17 — أكتر من هدفين في الشوط التاني لكل ماتش. دي الفرق اللي بتفتح بعد الاستراحة، وده بيرفع قيمة متابعة الشوط التاني في ماتشاتهم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (أهداف الدقيقة 46+).</div>`);
};
window.CARD317E={up:[["Bayer Leverkusen",0.6,2.2,1.6,5],["Real Betis",0.2,1.8,1.6,5],["Juventus",0.33,1.67,1.33,6],["Real Madrid",0.86,1.86,1.0,7]],down:[["Marseille",1.5,0.33,-1.17,6],["Paris Saint-Germain",1.4,0.4,-1.0,5],["Atlético Madrid",1.5,0.83,-0.67,6]]};
window.mkHALFDIFF317=function(card,hn,an,s,gh,ga){
 const D=window.CARD317E;if(!D)return;
 const u=D.up.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">+${o[3]}</td></tr>`).join('');
 const dn=D.down.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('⚖️ مين بيكبر في التاني ومين بيقفل',
  `<div style="font-size:13px;line-height:1.9">فرق بتسجل أكتر في الشوط التاني (فوق) وفرق بتسجل أكتر في الأول (تحت):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>الشوط الأول</th><th>الشوط التاني</th><th>الفرق</th></tr>${u}${dn}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ليفركوزن وريال بيتيس +1.6 هدف لكل ماتش في التاني، وريال مدريد +1.0 — فرق بتحسن شغلها بعد الاستراحة. في المقابل مارسيليا (-1.17) وسان جيرمان (-1.0) وأتلتيكو (-0.67) بيسجلوا في الأول وبيهدوا في التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (5-7 ماتشات لكل فريق)، من أحداث ESPN الرسمية. الفروق الفردية على سامبل صغير.</div>`);
};
window.MLNEXT.push('mkHTSC317','mkHT2L317','mkFHTOP317','mkSHTOP317','mkHALFDIFF317');

/* ===== v318: clean sheets, scoring 2+, and the first quarter after half-time ===== */
window.CARD318A={rows:[["Real Madrid",4,7],["Brest",4,6],["Paris Saint-Germain",4,5],["Leeds United",3,6],["Brighton & Hove Albion",3,6],["Sunderland",3,6]]};
window.mkCS318=function(card,hn,an,s,gh,ga){
 const D=window.CARD318A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🧱 أكتر فريق حافظ على نظافة شباكه',
  `<div style="font-size:13px;line-height:1.9">أكتر كلين شيت في سامبل الـ274 ماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كلين شيت</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ريال مدريد وبريست وسان جيرمان 4 كلين شيت. ريال مدريد في 7 ماتشات (57%)، وبريست وسان جيرمان 4 من 5 و6 — أرقام عالية لفريقين مش من المرشحين دايمًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من نتايج ESPN الرسمية. 5-7 ماتشات لكل فريق.</div>`);
};
window.CARD318B={rows:[["Fulham",6],["Crystal Palace",6],["Ipswich Town",6],["Manchester United",6],["Racing Santander",6],["Torino",6],["Fiorentina",6]]};
window.mkCS0_318=function(card,hn,an,s,gh,ga){
 const D=window.CARD318B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🧱 7 فرق ماعندهاش ولا كلين شيت',
  `<div style="font-size:13px;line-height:1.9">فرق استقبلت في كل ماتشاتها في السامبل:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">7 فرق استقبلت في كل ماتش لعبتها (6 ماتشات لكل واحد). مان يونايتد وفولهام وبالاس وإبسويتش وراسينج وتورينو وفيورنتينا — كلهم بيدخلوا الماتش وعارفين إنهم هيستقبلوا. ده مؤشر مباشر على مشكلة دفاعية مش على سوء حظ.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من نتايج ESPN الرسمية.</div>`);
};
window.CARD318C={cases:233,w:169,wp:72.5,d:44,dp:18.9,l:20,lp:8.6};
window.mkSC2_318=function(card,hn,an,s,gh,ga){
 const D=window.CARD318C;if(!D)return;
 card('⚽ سجل هدفين أو أكتر: 72.5% فوز',
  `<table><tr><th>النتيجة</th><th>ماتشات</th><th>٪</th></tr><tr><td>فوز</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.wp}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}</td></tr><tr><td>خسارة</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في <b dir="ltr">${D.cases}</b> حالة فريق سجل هدفين أو أكتر، كسب <b dir="ltr">${D.w}</b> (<b dir="ltr">${D.wp}%</b>). و<b dir="ltr">${D.l}</b> حالة سجل هدفين وخسر برضه — ماتشات مفتوحة زي 2-3 و2-4.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (548 مشاركة فريق)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD318D={rows:[["RB Leipzig",1.0,5],["Barcelona",0.83,6],["Real Betis",0.8,5],["Internazionale",0.8,5],["Bayer Leverkusen",0.8,5],["Manchester City",0.67,6]]};
window.mk4560_318=function(card,hn,an,s,gh,ga){
 const D=window.CARD318D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🕐 أول ربع بعد الاستراحة: لايبزيغ 1.0',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق بين الدقيقة 45 و60 (متوسط لكل ماتش):</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف/ماتش (45-60)</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">لايبزيغ هدف كامل في أول ربع بعد الاستراحة — أعلى رقم في السامبل. برشلونة وريال بيتيس وإنتر وليفركوزن 0.8. دي الفرق اللي بتخرج من الاستراحة بضغط مباشر، وده بيرفع قيمة متابعة أول 15 دقيقة في الشوط التاني في ماتشاتهم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية (أهداف مقسومة على 6 أرباع).</div>`);
};
window.CARD318E={four:3,three:12,two:30,one:29,teams:74};
window.mkCSDIST318=function(card,hn,an,s,gh,ga){
 const D=window.CARD318E;if(!D)return;
 card('📊 توزيع الكلين شيت: نص الفرق بـ1 أو 2',
  `<table><tr><th>كلين شيت في السامبل</th><th>عدد الفرق</th></tr><tr><td dir="ltr">4</td><td dir="ltr">${D.four}</td></tr><tr><td dir="ltr">3</td><td dir="ltr">${D.three}</td></tr><tr><td dir="ltr">2</td><td dir="ltr">${D.two}</td></tr><tr><td dir="ltr">1</td><td dir="ltr">${D.one}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.teams}</b> فريق، <b dir="ltr">${D.two+D.one}</b> عندهم 1 أو 2 كلين شيت بس. الكلين شيت مش صفة ثابتة للفريق في 6 ماتشات — بيعتمد على الخصم والظروف، عشان كده الترتيب الفردي في القايمة بيتغير بسرعة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من نتايج ESPN الرسمية. 7 فرق عندها صفر (كارت تاني في الصفحة).</div>`);
};
window.MLNEXT.push('mkCS318','mkCS0_318','mkSC2_318','mk4560_318','mkCSDIST318');

/* ===== v319: very early goals from the 274-match league sample ===== */
window.CARD319A={n:274,c:35,pct:12.8};
window.mkFIRST5_319=function(card,hn,an,s,gh,ga){
 const D=window.CARD319A;if(!D)return;
 card('⚡ 35 ماتش فيهم هدف في أول 5 دقايق',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.c}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) كان فيهم هدف في أول 5 دقايق — يعني ماتش من كل 8 تقريبًا.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الهدف المبكر بيغيّر خطة الفريقين فورًا: اللي ورا بيفتح، واللي قدام بيدافع أعمق. الأرقام في السامبل بتقول إن الفريق اللي سجل الأول كسب 69%، فالهدف في أول 5 دقايق بيدّي أفضلية من أول دقيقة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عمليًا: لو بتتابع ماتش، أول 5 دقايق مش مضيعة وقت — فيهم 12.8% من احتمالات إن الماتش يتفتح بدري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة. الرقم تقدير محسوب.</div>`);
};
window.CARD319B={n:274,c:65,pct:23.7};
window.mkFIRST10_319=function(card,hn,an,s,gh,ga){
 const D=window.CARD319B;if(!D)return;
 card('⚡ 24% من الماتشات فيها هدف في أول 10 دقايق',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.c}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) فيهم هدف في أول 10 دقايق — قريب من ماتش من كل 4.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بين أول 5 وأول 10 دقايق في 30 ماتش فرق (35 → 65): يعني نص الأهداف المبكرة بتيجي بين الدقيقة 5 و10. الماتش مش بيفتح من أول صافرة — بيفتح بعد ما الفريقين ياخدوا نفس واحد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD319C={rows:[["Marseille",3],["Nottingham Forest",2],["Aston Villa",2],["Villarreal",2],["Atlético Madrid",2],["Frosinone",2]]};
window.mkEARLYT319=function(card,hn,an,s,gh,ga){
 const D=window.CARD319C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('⚡ مارسيليا أسرع فريق: 3 أهداف في أول 5 دقايق',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في أول 5 دقايق من الماتش:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف (0-5)</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مارسيليا 3 أهداف في أول 5 دقايق في 6 ماتشات — فريق بيدخل الماتش بقوة من أول لمسة. بعده 5 فرق بهدفين لكل واحد، منهم أتلتيكو وفياريال ونوتنغهام وفروزينوني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. 5-7 ماتشات لكل فريق.</div>`);
};
window.CARD319D={rows:[["Atlético Madrid",5],["Liverpool",3],["Newcastle United",3],["Villarreal",3],["Frosinone",3],["Marseille",3]]};
window.mkFIRST10T319=function(card,hn,an,s,gh,ga){
 const D=window.CARD319D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('⚡ أتلتيكو مدريد 5 أهداف في أول 10 دقايق',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في أول 10 دقايق:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف (0-10)</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أتلتيكو 5 أهداف في 6 ماتشات — أعلى رقم في السامبل، وده متسق مع إنه بيسجل 1.5 هدف في الشوط الأول. ليفربول ونيوكاسل وفياريال وفروزينوني ومارسيليا 3 لكل واحد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD319E={g45:5,tot:793,pct:0.6};
window.mkG45_319=function(card,hn,an,s,gh,ga){
 const D=window.CARD319E;if(!D)return;
 card('⏱️ الوقت بدل الضائع للشوط الأول: 5 أهداف بس',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g45}</b> أهداف بس في الدقيقة 45+ من <b dir="ltr">${D.tot}</b> هدف — <b dir="ltr">${D.pct}%</b> من أهداف السامبل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الدقيقة 45+ مش خطيرة زي ما بيتقال: 5 أهداف في 274 ماتش. الوقت بدل الضائع للشوط التاني مختلف تمامًا — الدقيقة 90+ فيها أهداف أكتر بكتير (كارت تاني في الصفحة). السبب إن الفريقين بيدخلوا الاستراحة وهم عارفين إن الشوط خلص، والتعب لسه مأثرش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة.</div>`);
};
window.MLNEXT.push('mkFIRST5_319','mkFIRST10_319','mkEARLYT319','mkFIRST10T319','mkG45_319');

/* ===== v320: card timing by half and per team (274-match league sample) ===== */
window.CARD320A={tot:1128,early:62,ep:5.5,late:410,lp:36.3};
window.mkCARD15_320=function(card,hn,an,s,gh,ga){
 const D=window.CARD320A;if(!D)return;
 card('🟨 أول 15 دقيقة: 5.5% بس من الكروت',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.tot}</b> كارت في السامبل، <b dir="ltr">${D.early}</b> بس في أول 15 دقيقة (<b dir="ltr">${D.ep}%</b>)، و<b dir="ltr">${D.late}</b> في آخر 15 دقيقة (<b dir="ltr">${D.lp}%</b>).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الكارت في أول ربع ساعة نادر 6 مرات ونص أكتر من الكارت في آخر ربع ساعة. الحكام بيسيبوا اللاعبين يلعبوا في البداية، والإنذارات بتيجي لما الماتش يسخن أو النتيجة تتقلب.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عمليًا: لو بتراهن على «كارت في أول 15 دقيقة»، الاحتمال ضعيف جدًا — 62 كارت في 274 ماتش يعني ماتش من كل 4-5 بس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش (1 نوفمبر–14 ديسمبر 2026)، من أحداث ESPN الرسمية. الكروت الصفراء والحمراء والصفراء التانية محسوبة.</div>`);
};
window.CARD320B={rows:[["Fulham",9],["Hull City",8],["Newcastle United",7],["Osasuna",7],["Parma",7],["1. FC Union Berlin",7]]};
window.mkCARD1H_320=function(card,hn,an,s,gh,ga){
 const D=window.CARD320B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🟨 فولهام 9 كروت في الشوط الأول',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق بتاخد كروت قبل الاستراحة:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كروت الشوط الأول</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فولهام 9 كروت في الشوط الأول من 6 ماتشات — كارت ونص قبل الاستراحة في المتوسط. هال سيتي 8، وبعده 4 فرق بـ7. الفرق دي بتدخل الماتش بخشونة من الأول، والحكم بيضطر ينذر بدري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. 5-7 ماتشات لكل فريق.</div>`);
};
window.CARD320C={rows:[["Getafe",15],["Alavés",15],["Newcastle United",14],["FC Cologne",14],["Liverpool",13],["Real Sociedad",13]]};
window.mkCARD2H_320=function(card,hn,an,s,gh,ga){
 const D=window.CARD320C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🟨 جيتافي وألافيس 15 كارت في الشوط التاني',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق بتاخد كروت بعد الاستراحة:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كروت الشوط التاني</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">جيتافي وألافيس 15 كارت لكل واحد في الشوط التاني — 2.5 كارت في كل شوط تاني. نيوكاسل وكولونيا 14. لاحظ إن فولهام (9 كروت في الأول) مش موجود هنا، ونيوكاسل الوحيد اللي في القايمتين: فريق بياخد كروت على مدار الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية.</div>`);
};
window.CARD320D={n:274,m:47,pct:17.2,rows:[["Getafe",3],["Newcastle United",2],["Valencia",2],["Real Madrid",2],["Cagliari",2],["Parma",2]]};
window.mkREDT_320=function(card,hn,an,s,gh,ga){
 const D=window.CARD320D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🟥 47 ماتش فيه طرد: 17% من السامبل',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.m}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) كان فيه كارت أحمر أو أصفر تاني — ماتش من كل 6 تقريبًا.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>طرد</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">جيتافي 3 حالات طرد في 6 ماتشات — أعلى رقم في السامبل، ونيوكاسل وبلنسية وريال مدريد وكالياري وبارما حالتين لكل واحد. الطرد بيغيّر الماتش أكتر من أي حاجة تانية، والفريق اللي بيلعب بعشرة بيكسب نسبة أقل بكتير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. الطرد = كارت أحمر مباشر أو أصفر تاني.</div>`);
};
window.CARD320E={n:274,one:0,two:0};
window.mkCARDSUM320=function(card,hn,an,s,gh,ga){
 const D=window.CARD320A;if(!D)return;
 card('📊 توزيع الكروت على الماتش: 36% في آخر ربع',
  `<table><tr><th>فترة الماتش</th><th>كروت</th><th>٪</th></tr><tr><td>0-15</td><td dir="ltr">${D.early}</td><td dir="ltr">${D.ep}</td></tr><tr><td>16-74</td><td dir="ltr">${D.tot-D.early-D.late}</td><td dir="ltr">${(100*(D.tot-D.early-D.late)/D.tot).toFixed(1)}</td></tr><tr><td>75-90+</td><td dir="ltr">${D.late}</td><td dir="ltr">${D.lp}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الكروت بتتوزع على الماتش بشكل غير متساوي: أول ربع ساعة 5.5%، والنص الكبير من الماتش 58.2%، وآخر ربع ساعة 36.3%. يعني تلت الكروت بتيجي في آخر 15 دقيقة — نفس الفترة اللي فيها أعلى نسبة أهداف (23%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الدوريات الخمسة: 274 ماتش، من أحداث ESPN الرسمية. إجمالي الكروت ${D.tot}.</div>`);
};
window.MLNEXT.push('mkCARD15_320','mkCARD1H_320','mkCARD2H_320','mkREDT_320','mkCARDSUM320');

/* ===== v321: expanded Champions League sample (90 matches, 5 rounds) ===== */
window.CARD321A={rows:[["Sabah FK",5,5],["Arsenal",5,5],["Galatasaray",5,5],["Barcelona",5,5],["Internazionale",5,5],["RB Leipzig",5,5],["Bayern Munich",5,5],["Napoli",5,5]]};
window.mkUCLALL321=function(card,hn,an,s,gh,ga){
 const D=window.CARD321A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🏆 8 فرق سجلت في كل ماتشاتها في الأبطال',
  `<table><tr><th>الفريق</th><th>سجل في</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">8 فرق من 36 سجلت في كل ماتشاتها الخمسة، منهم أرسنال وبرشلونة وبايرن وإنتر ونابولي — وسبح FK المفاجأة. الرقم في مسابقة بتحسم على فارق أهداف مهم: الفريق اللي بيسجل كل ماتش بيضمن نقطة على الأقل في الغالب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش (5 جولات، 13 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN الرسمية. الأهداف العكسية محسوبة للفريق المستفيد.</div>`);
};
window.CARD321B={rows:[["Slovan Bratislava",5,5],["Shakhtar Donetsk",3,5],["Feyenoord Rotterdam",3,5],["VfB Stuttgart",3,5],["Lens",2,5]]};
window.mkUCLBLANK321=function(card,hn,an,s,gh,ga){
 const D=window.CARD321B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🏆 سلوفان براتيسلافا خرج صفر في 5 من 5',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق خرجت من ماتشاتها من غير هدف في الأبطال:</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>ماتشات بلا هدف</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">سلوفان براتيسلافا ماسجلش في ولا ماتش من الخمسة — وفي نفس الوقت استقبل 16 هدف. شاختار وفيينورد وشتوتغارت 3 من 5. الفرق دي بتخلص جولاتها بأسوأ سجل هجومي في السامبل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش، 5 جولات، من نتايج ESPN الرسمية.</div>`);
};
window.CARD321C={rows:[["14 أكتوبر",46,5.11],["4 نوفمبر",44,4.89],["20 أكتوبر",40,4.44],["8 ديسمبر",35,3.89],["21 أكتوبر",34,3.78],["13 أكتوبر",32,3.56],["3 نوفمبر",26,2.89],["9 ديسمبر",26,2.89],["25 نوفمبر",25,2.78],["24 نوفمبر",22,2.44]],avg:3.67};
window.mkUCLRND321=function(card,hn,an,s,gh,ga){
 const D=window.CARD321C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td>${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🏆 الأبطال جولة بجولة: من 2.44 لـ5.11 هدف',
  `<table><tr><th>يوم الماتشات</th><th>أهداف</th><th>لكل ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كل يوم فيه 9 ماتشات. أعلى يوم 14 أكتوبر بـ5.11 هدف في الماتش، وأقل يوم 24 نوفمبر بـ2.44 — فرق أكتر من الضعف. المتوسط العام <b dir="ltr">${D.avg}</b>.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش، 5 جولات (10 أيام ماتشات)، من نتايج ESPN الرسمية. 9 ماتشات في اليوم سامبل صغير، فالأرقام اليومية متقلبة.</div>`);
};
window.CARD321D={n:90,zz:3,pct:3.3};
window.mkUCLZZ321=function(card,hn,an,s,gh,ga){
 const D=window.CARD321D;if(!D)return;
 card('🏆 الأبطال: 3 ماتشات 0-0 من 90',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.zz}</b> ماتشات بس من <b dir="ltr">${D.n}</b> خلصوا 0-0 في الأبطال — <b dir="ltr">${D.pct}%</b>. مقابل 5.5% في الدوريات المحلية.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأبطال أقل المسابقات ماتشات سلبية: الفرق بتحسب فارق الأهداف، وفيه فرق كبيرة بتقابل فرق صغيرة فالماتش بيفتح. لو بتتفرج على ماتش أبطال متوقع يكون مقفول، الاحتمال الأكبر إنه يخلص بأهداف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش (13 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};
window.CARD321E={n:90,c:18,pct:20.0};
window.mkUCL6G321=function(card,hn,an,s,gh,ga){
 const D=window.CARD321E;if(!D)return;
 card('🏆 الأبطال: 20% من الماتشات 6 أهداف أو أكتر',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.c}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) فيهم 6 أهداف أو أكتر — ماتش من كل 5.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مع إن 35.6% من الماتشات 5 أهداف أو أكتر، الفئة الأكبر في السامبل هي 6+ (20%) — يعني الماتشات المفتوحة مش استثناء في الأبطال، هي القاعدة. ده أعلى من الدوريات المحلية بفارق كبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 90 ماتش، من نتايج ESPN الرسمية.</div>`);
};
window.MLNEXT.push('mkUCLALL321','mkUCLBLANK321','mkUCLRND321','mkUCLZZ321','mkUCL6G321');
