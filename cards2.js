/* Match Lab: cards added from v304 onward (the main card file match3d.js reached the editor upload limit).
   Register new card functions here by pushing their names into window.MLNEXT. */
window.MLNEXT=window.MLNEXT||[];

/* ===== v304: expanded Champions League sample (72 matches, 4 rounds, 20 Oct - 9 Dec 2026) ===== */
window.CARD304A={n:72,cards:3.71,fouls:21.08,uelc:4.25,uelf:23.68,clc:4.39,clf:24.72,lgc:4.12,lgf:22.4};
window.mkUCLCARD304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304A;if(!D)return;
 card('🏆 الأبطال أخف مسابقة كروت: 3.71 و21.1 خطأ',
  `<table><tr><th></th><th>الأبطال</th><th>الدوريات</th><th>الأوروبي</th><th>المؤتمر</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.lgc}</td><td dir="ltr">${D.uelc}</td><td dir="ltr">${D.clc}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.lgf}</td><td dir="ltr">${D.uelf}</td><td dir="ltr">${D.clf}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأبطال أقل مسابقة في الكروت والأخطاء في الصفحة كلها: 3.71 كارت و21.1 خطأ، مقابل 4.39 و24.7 في المؤتمر. كل ما المسابقة بتبقى أصغر، الفرق بتعوّض بالفاول والكروت أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: <b dir="ltr">72</b> ماتش، 4 جولات (20 أكتوبر–9 ديسمبر 2026)، من أحداث ESPN الرسمية بعد إزالة الأحداث المكررة. رقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD304B={n:72,off:4.04,lg:3.64,cl:3.33,uel:2.99};
window.mkUCLOFF304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304B;if(!D)return;
 card('🏆 الأبطال أعلى تسلل: 4.04 في الماتش',
  `<table><tr><th></th><th>تسلل/ماتش</th></tr><tr><td>الأبطال</td><td dir="ltr">${D.off}</td></tr><tr><td>الدوريات الخمسة</td><td dir="ltr">${D.lg}</td></tr><tr><td>المؤتمر</td><td dir="ltr">${D.cl}</td></tr><tr><td>الأوروبي</td><td dir="ltr">${D.uel}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">خط دفاع عالي ومهاجمين بيلعبوا على آخر مدافع: 4.04 تسلل في الماتش — أعلى من الدوريات المحلية (3.64) بفارق واضح، وأعلى بكتير من الأوروبي (2.99).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق في المؤتمر والأوروبي بتلعب أعمق ومبتجازفش بالخط العالي، فالتسلل بيقل. لو فريقك بيلعب خط عالي في ماتش أوروبي، توقع تسلل أكتر من المعتاد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: <b dir="ltr">72</b> ماتش (20 أكتوبر–9 ديسمبر 2026)، من أحداث ESPN الرسمية.</div>`);
};
window.CARD304C={ucl:0.362,uel:0.32,cl:0.302,lg:0.322,uelsot:837,uclsot:697,clsot:668,lgsot:2550};
window.mkKEFF304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304C;if(!D)return;
 card('🎯 كفاءة التسديد: الأبطال أدق مسابقة',
  `<table><tr><th>المسابقة</th><th>هدف لكل تسديدة على المرمى</th><th>تسديدات على المرمى</th></tr><tr><td>الأبطال</td><td dir="ltr">${D.ucl}</td><td dir="ltr">${D.uclsot}</td></tr><tr><td>الدوريات الخمسة</td><td dir="ltr">${D.lg}</td><td dir="ltr">${D.lgsot}</td></tr><tr><td>الأوروبي</td><td dir="ltr">${D.uel}</td><td dir="ltr">${D.uelsot}</td></tr><tr><td>المؤتمر</td><td dir="ltr">${D.cl}</td><td dir="ltr">${D.clsot}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الأبطال كل 100 تسديدة على المرمى بتدخل 36 هدف، وفي المؤتمر 30 بس. يعني نفس عدد التسديدات بيجيب في الأبطال هدف كل 2.8 تسديدة على المرمى، وفي المؤتمر هدف كل 3.3.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مش معناه إن حراس المؤتمر أحسن — المهاجمين أقل جودة والفرص أقل وضوحًا، فالتسديدة على المرمى بتبقى أصعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من أحداث ESPN الرسمية لكل سامبل: الأبطال 72 ماتش، الدوريات 274، الأوروبي 80، المؤتمر 72. الأهداف العكسية مش محسوبة كتسديدة.</div>`);
};
window.CARD304D={lg:24.1,ucl:20.8,cl:19.4,uel:18.8};
window.mkDRW304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304D;if(!D)return;
 card('⚖️ التعادل أقل في أوروبا: 24% محليًا مقابل 19-21%',
  `<table><tr><th>المسابقة</th><th>تعادل٪</th></tr><tr><td>الدوريات الخمسة (274 ماتش)</td><td dir="ltr">${D.lg}</td></tr><tr><td>الأبطال (72)</td><td dir="ltr">${D.ucl}</td></tr><tr><td>المؤتمر (72)</td><td dir="ltr">${D.cl}</td></tr><tr><td>الأوروبي (80)</td><td dir="ltr">${D.uel}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الدوريات المحلية قريب ربع الماتشات بتخلص تعادل (24.1%)، وفي المسابقات الأوروبية النسبة بتنزل لـ18.8-20.8%. الفرق بتحسب النقاط الأوروبية بفارق أهداف وبتحاول تحسم، وكمان مستوى الفروق بين الفرق بيكبر فالماتش المتكافئ أقل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام: لو بتحلل ماتش أوروبي، التعادل أقل احتمالًا من ماتش محلي بين فريقين متقاربين.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">كل رقم من سامبل منفصل من نتايج ESPN الرسمية. النسب تقديرات محسوبة على السامبلات دي مش إحصائية رسمية.</div>`);
};
window.CARD304E={n:72,dist:[[0,4.2],[1,15.3],[2,13.9],[3,19.4],[4,15.3],[5,15.3],[6,16.7]],five:31.9};
window.mkUCLGD304=function(card,hn,an,s,gh,ga){
 const D=window.CARD304E;if(!D)return;
 const rows=D.dist.map(o=>`<tr><td dir="ltr">${o[0]}${o[0]===6?'+':''}</td><td dir="ltr">${o[1]}%</td></tr>`).join('');
 card('🏆 الأبطال: 32% من ماتشاتهم 5 أهداف أو أكتر',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش أبطال، <b dir="ltr">${D.five}%</b> خلصوا بـ5 أهداف أو أكتر — تلت الماتشات تقريبًا. في الدوريات الخمسة النسبة 17.2% بس.</div>`+
  `<table style="margin-top:8px"><tr><th>أهداف الماتش</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق في المستوى بتعمل ماتشات مفتوحة: فريق كبير ضد فريق صغير بيخلص 4-1 أو 5-1 أكتر من ما بيخلص 1-0. الماتش السلبي (0 هدف) 4.2% بس — 3 ماتشات من 72.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال الموسّع: 72 ماتش (4 جولات، 20 أكتوبر–9 ديسمبر 2026)، من نتايج ESPN الرسمية.</div>`);
};

window.MLNEXT.push('mkUCLCARD304','mkUCLOFF304','mkKEFF304','mkDRW304','mkUCLGD304');
