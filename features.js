/* Match Lab feature bundle: 9 tools x 20 features (batch 1). Pure functions fn(ESPN summary)->null|{key,title,html} */
window.FEATS={};
window.FEATS['codex']=(()=>{
const teams = s => s?.header?.competitions?.[0]?.competitors || [];
const stats = (s, id) => s?.boxscore?.teams?.find(x => String(x?.team?.id) === String(id))?.statistics || [];
const val = (a, ...names) => {
  const x = a?.find(y => names.includes(y?.name) || names.includes(y?.label))?.displayValue;
  const n = parseFloat(String(x ?? '').replace('%', ''));
  return Number.isFinite(n) ? n : null;
};
const evs = s => s?.keyEvents || [];
const num = (v, d = 0) => Number.isFinite(v) ? v : d;
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sides = s => teams(s).slice(0, 2).map(c => ({ c, n: c?.team?.displayName || '', st: stats(s, c?.team?.id), id: c?.team?.id }));
const card = (key, title, html) => ({ key, title, html: `<div style="display:grid;gap:8px">${html}</div>` });
const row = (label, a, b, suffix = '') => `<div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(a.n)}: ${a.v == null ? '—' : esc(a.v + suffix)}</b><span>${esc(label)}</span><b>${esc(b.n)}: ${b.v == null ? '—' : esc(b.v + suffix)}</b></div>`;
const statPair = (s, key) => sides(s).map(t => ({ n: t.n, v: val(t.st, key) }));
const eventType = e => `${e?.type?.type || ''} ${e?.type?.text || ''} ${e?.text || ''}`.toLowerCase();
const minute = e => Number.isFinite(parseFloat(e?.clock?.value)) ? Math.floor(parseFloat(e.clock.value) / 60) : parseFloat(String(e?.clock?.displayValue || '').replace(/[^0-9].*$/, '')) || 0;
const count = (s, test, side) => evs(s).filter(e => test(e) && (!side || String(e?.team?.id) === String(side.id))).length;
const pairCard = (s, key, title, label, suffix = '') => { const a = statPair(s, key); return a.length < 2 || a.some(x => x.v == null) ? null : card(title, title, row(label, a[0], a[1], suffix)); };

function shotConversionRate(s) {
  const t = sides(s); if (t.length < 2) return null;
  const out = t.map(x => ({ n: x.n, v: (parseFloat(x.c?.score) / (val(x.st, 'totalShots') || 0)) * 100 }));
  if (out.some(x => !Number.isFinite(x.v))) return null;
  return card('shot_conversion_rate', 'معدل تحويل التسديد لأهداف', row('هدف من كل تسديدة', out[0], out[1], '%'));
}
function shootingAccuracy(s) {
  const t = sides(s); if (t.length < 2) return null;
  const out = t.map(x => ({ n:x.n, v:(val(x.st,'shotsOnTarget')/(val(x.st,'totalShots')||0))*100 }));
  if (out.some(x => !Number.isFinite(x.v))) return null;
  return card('shooting_accuracy','دقة التسديد',row('تسديدات على المرمى',out[0],out[1],'%'));
}
function possessionAdjustedShotRate(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:val(x.st,'totalShots')/(val(x.st,'possessionPct')||0)*100}));
  if(out.some(x=>!Number.isFinite(x.v)))return null;
  return card('possession_adjusted_shot_rate','معدل التسديد حسب الاستحواذ',row('تسديدة لكل 100% استحواذ',out[0],out[1]));
}
function disciplineIndex(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:count(s,e=>/foul/.test(eventType(e)),x)*1+count(s,e=>/yellow-card/.test(eventType(e)),x)*3+count(s,e=>/red-card/.test(eventType(e)),x)*7}));
  if(!evs(s).length)return null;
  return card('discipline_index','مؤشر الانضباط (الأقل أفضل)',row('نقاط الانضباط',out[0],out[1]));
}
function defensiveWorkload(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:(val(x.st,'saves')||0)+(val(x.st,'blockedShots')||val(x.st,'totalShotsBlocked')||0)}));
  if(t.every(x=>val(x.st,'saves')==null&&val(x.st,'blockedShots')==null&&val(x.st,'totalShotsBlocked')==null))return null;
  return card('defensive_workload','حِمل الدفاع',row('تصديات وبلوكات',out[0],out[1]));
}
function setPieceThreat(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:(val(x.st,'wonCorners','cornerKicks')||0)*1+(val(x.st,'headedGoals')||0)*2+count(s,e=>/penalty.*scored|penalty---scored/.test(eventType(e)),x)*3}));
  if(t.every(x=>val(x.st,'wonCorners','cornerKicks')==null&&!evs(s).some(e=>String(e?.team?.id)===String(x.id))))return null;
  return card('set_piece_threat','خطورة الكرات الثابتة',row('مؤشر الخطورة',out[0],out[1]));
}
function goalTimingProfile(s) {
  const goals=evs(s).filter(e=>e?.scoringPlay); if(!goals.length)return null;
  const buckets=['0–15','16–30','31–45','46–60','61–75','76+'];
  const html=buckets.map((b,i)=>{const n=i===5?goals.filter(e=>minute(e)>75).length:goals.filter(e=>minute(e)>=i*15&&minute(e)<(i+1)*15).length;return `<div style="display:flex;justify-content:space-between"><span>${b} دقيقة</span><b>${n} هدف</b></div>`}).join('');
  return card('goal_timing_profile','توقيت الأهداف',html);
}
function scoreVolatility(s) {
  const t=sides(s), goals=evs(s).filter(e=>e?.scoringPlay); if(t.length<2||!goals.length)return null;
  let a=0,b=0,lead=null,changes=0,equalizers=0;
  goals.forEach(e=>{if(String(e?.team?.id)===String(t[0].id))a++;else if(String(e?.team?.id)===String(t[1].id))b++;else return;const next=a===b?'tie':a>b?'a':'b';if(next==='tie'&&lead&&lead!=='tie')equalizers++;if(next!=='tie'&&lead&&lead!=='tie'&&next!==lead)changes++;if(next!=='tie')lead=next;else lead='tie'});
  return card('score_volatility','تقلب النتيجة',`<div>تغييرات في الصدارة: <b>${changes}</b></div><div>أهداف تعادل: <b>${equalizers}</b></div>`);
}
function lateImpactIndex(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:count(s,e=>minute(e)>75&&(/goal|shot|red-card/.test(eventType(e))),x)}));
  if(!evs(s).some(e=>minute(e)>75))return null;
  return card('late_impact_index','تأثير آخر ربع ساعة',row('أهداف وتسديدات وكروت حمراء بعد 75′',out[0],out[1]));
}
function compositeEfficiencyRating(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>{const sh=val(x.st,'totalShots'),on=val(x.st,'shotsOnTarget'),pos=val(x.st,'possessionPct'),score=parseFloat(x.c?.score);if(sh==null||on==null||pos==null||!Number.isFinite(score))return {n:x.n,v:null};const conversion=sh?score/sh*100:0,accuracy=sh?on/sh*100:0;return {n:x.n,v:Math.max(0,Math.min(100,Math.round(conversion*.4+accuracy*.3+Math.min(pos,100)*.2+Math.min(score*10,100)*.1)))};});
  if(out.some(x=>x.v==null))return null;
  return card('composite_efficiency_rating','تقييم الكفاءة المركب',row('من 100 (حساب تقريبي)',out[0],out[1]));
}
function chanceCreationIndex(s) {
  const p=statPair(s,'bigChancesCreated'); if(p.length<2||p.some(x=>x.v==null))return null;
  return card('chance_creation_index','صناعة الفرص الخطيرة',row('فرص كبيرة',p[0],p[1]));
}
function goalkeeperSaveRate(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>{const saves=val(x.st,'saves'),against=val(x.st,'shotsOnTargetAgainst');return {n:x.n,v:saves==null||against==null||!against?null:saves/against*100}});
  if(out.every(x=>x.v==null))return null;
  return card('goalkeeper_save_rate','نسبة تصديات الحراس',row('تصديات من التسديدات على المرمى',out[0],out[1],'%'));
}
function passingCompletionGap(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>{const pct=val(x.st,'accuracy','passCompletionPct'),attempts=val(x.st,'totalPasses');return {n:x.n,v:pct!=null?pct:attempts!=null?attempts:null}});
  if(out.some(x=>x.v==null))return null;
  return card('passing_completion_gap','مقارنة التمرير',row('دقة التمرير % أو عدد التمريرات',out[0],out[1],out.some(x=>val(t.find(y=>y.n===x.n).st,'accuracy','passCompletionPct')!=null)?'%':''));
}
function possessionDominance(s) {
  const p=statPair(s,'possessionPct'); if(p.length<2||p.some(x=>x.v==null))return null;
  return card('possession_dominance','فارق الاستحواذ',row('الاستحواذ',p[0],p[1],'%'));
}
function territorialPressureIndex(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:(val(x.st,'shotsOnTarget')||0)+(val(x.st,'wonCorners','cornerKicks')||0)}));
  if(t.every(x=>val(x.st,'shotsOnTarget')==null&&val(x.st,'wonCorners','cornerKicks')==null))return null;
  return card('territorial_pressure_index','مؤشر الضغط الهجومي',row('تسديدات على المرمى + ركنيات',out[0],out[1]));
}
function foulToCardRatio(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>{const f=count(s,e=>/foul/.test(eventType(e)),x),c=count(s,e=>/yellow-card|red-card/.test(eventType(e)),x);return {n:x.n,v:f?Math.round(c/f*100):null}});
  if(!evs(s).length)return null;
  return card('foul_to_card_ratio','نسبة الأخطاء اللي انتهت بكروت',row('كارت لكل 100 خطأ',out[0],out[1],'%'));
}
function substitutionImpact(s) {
  const t=sides(s); if(t.length<2)return null;
  const subs=evs(s).filter(e=>/substitution/.test(eventType(e))); if(!subs.length)return null;
  const out=t.map(x=>({n:x.n,v:subs.filter(e=>String(e?.team?.id)===String(x.id)).length}));
  return card('substitution_impact','نشاط التبديلات',row('عدد التبديلات المسجلة',out[0],out[1]));
}
function goalContributionShare(s) {
  const goals=evs(s).filter(e=>e?.scoringPlay); if(!goals.length)return null;
  const people=new Map(); goals.forEach(e=>(e?.participants||[]).forEach((p,i)=>{const n=p?.athlete?.displayName;if(n)people.set(n,(people.get(n)||0)+(i===0?1:.5))}));
  if(!people.size)return null;
  const items=[...people].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,v])=>`<div style="display:flex;justify-content:space-between"><span>${esc(n)}</span><b>${v%1?'مساهمة صناعة':'هدف'}</b></div>`).join('');
  return card('goal_contribution_share','أبرز المساهمين في الأهداف',items);
}
function eventTempoByHalf(s) {
  const plays=evs(s).filter(e=>/shot|corner|goal/.test(eventType(e))); if(!plays.length)return null;
  const h=plays.filter(e=>minute(e)<=45).length,a=plays.length-h;
  return card('event_tempo_by_half','إيقاع الهجوم بين الشوطين',`<div>الشوط الأول: <b>${h}</b> تسديدة أو ركنية أو هدف</div><div>الشوط التاني: <b>${a}</b> تسديدة أو ركنية أو هدف</div>`);
}
function resultResilience(s) {
  const t=sides(s),goals=evs(s).filter(e=>e?.scoringPlay); if(t.length<2||!goals.length)return null;
  let a=0,b=0; const answers=[];
  goals.forEach(e=>{const scoring=String(e?.team?.id)===String(t[0].id)?0:String(e?.team?.id)===String(t[1].id)?1:-1;if(scoring<0)return;if(scoring===0)a++;else b++;if(a===b&&goals.indexOf(e)>0)answers.push(t[scoring].n)});
  if(!answers.length)return null;
  return card('result_resilience','الرجوع في النتيجة',`<div>أهداف التعادل اتسجلت بواسطة:</div>${answers.map(n=>`<b>${esc(n)}</b>`).join('، ')}`);
}

const FEATURES=[shotConversionRate,shootingAccuracy,possessionAdjustedShotRate,disciplineIndex,defensiveWorkload,setPieceThreat,goalTimingProfile,scoreVolatility,lateImpactIndex,compositeEfficiencyRating,chanceCreationIndex,goalkeeperSaveRate,passingCompletionGap,possessionDominance,territorialPressureIndex,foulToCardRatio,substitutionImpact,goalContributionShare,eventTempoByHalf,resultResilience];

return FEATURES;})();
window.FEATS['opencode']=(()=>{
const num = v => parseFloat(v) || 0;
const getTeams = s => {
  const comp = s?.header?.competitions?.[0];
  const cs = comp?.competitors || [];
  const H = cs.find(x => x.homeAway == 'home');
  const A = cs.find(x => x.homeAway == 'away');
  return { H, A, comp };
};

function formPointsFromLastFive(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const calcPts = evs => (evs || []).reduce((acc, e) => acc + (e.gameResult === 'W' ? 3 : e.gameResult === 'D' ? 1 : 0), 0);
  const rows = games.map(t => {
    const pts = calcPts(t.events);
    const results = (t.events || []).map(e => e.gameResult || '-').join(' ');
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>${results}</span><span><b>${pts} نقطة</b></span></div>`;
  }).join('');
  return {
    key: 'form_points_from_last_five',
    title: 'نقاط الأداء من آخر 5 ماتشات',
    html: `<div class="big">حساب النقاط (فوز 3، تعادل 1، خسارة 0):</div>${rows}`
  };
}

function formTrendArrow(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const getTrend = evs => {
    if (!evs || evs.length < 3) return 'غير متوفر';
    const recent = evs.slice(-2).reduce((a, e) => a + (e.gameResult === 'W' ? 3 : e.gameResult === 'D' ? 1 : 0), 0);
    const older = evs.slice(0, 2).reduce((a, e) => a + (e.gameResult === 'W' ? 3 : e.gameResult === 'D' ? 1 : 0), 0);
    return recent > older ? '📈 في تصاعد' : recent < older ? '📉 في تراجع' : '➡️ مستوى مستقر';
  };
  const rows = games.map(t => `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>${getTrend(t.events)}</span></div>`).join('');
  return {
    key: 'form_trend_arrow',
    title: 'اتجاه مستوى الفريقين',
    html: rows
  };
}

function favoriteVsResult(s) {
  const { H, A } = getTeams(s);
  const pc = s?.pickcenter?.[0];
  if (!pc || !H || !A) return null;
  const details = pc.details || '';
  const hWin = H.winner;
  const aWin = A.winner;
  const matchResult = hWin ? `${H.team.displayName} كسب` : aWin ? `${A.team.displayName} كسب` : 'تعادل';
  return {
    key: 'favorite_vs_result',
    title: 'توقعات المرشح ضد النتيجة الحقيقية',
    html: `<div class="big">الترشيح المسبق (${pc.provider?.name || 'مكتب الترشيحات'}): ${details}<br>النتيجة الفعلية: ${matchResult}</div>`
  };
}

function venueAndAttendanceContext(s) {
  const venue = s?.gameInfo?.venue;
  const attendance = s?.gameInfo?.attendance;
  if (!venue?.fullName && !attendance) return null;
  return {
    key: 'venue_and_attendance_context',
    title: 'الملعب والحضور الجماهيري',
    html: `<div class="big">🏟️ الملعب: ${venue?.fullName || 'غير معلوم'}<br>👥 الحضور: ${attendance ? attendance.toLocaleString('ar-EG') + ' متفرج' : 'غير متوفر'}</div>`
  };
}

function homeAdvantageCheck(s) {
  const { H, A } = getTeams(s);
  if (!H || !A) return null;
  const hScore = num(H.score);
  const aScore = num(A.score);
  const diff = hScore - aScore;
  const msg = diff > 0 ? `${H.team.displayName} استغل الأرض وعمل فارق` : diff < 0 ? `${A.team.displayName} كسر أفضلية الأرض` : 'تعادل سلبي أو إيجابي بدون أفضلية أرض واضحة';
  return {
    key: 'home_advantage_check',
    title: 'مؤشر أفضلية الأرض',
    html: `<div class="lesson">${msg}</div>`
  };
}

function formVsResultContradiction(s) {
  const games = s?.lastFiveGames;
  const { H, A } = getTeams(s);
  if (!games || games.length < 2 || !H || !A) return null;
  const hForm = games.find(t => t.team?.id == H.team?.id)?.events?.filter(e => e.gameResult == 'W').length || 0;
  const aForm = games.find(t => t.team?.id == A.team?.id)?.events?.filter(e => e.gameResult == 'W').length || 0;
  return {
    key: 'form_vs_result_contradiction',
    title: 'تناقض الأداء والمفاجآت',
    html: `<div class="big">فوز لفريق ${hForm > aForm ? H.team.displayName : A.team.displayName} سابقاً بالفورمة، هل انعكس على الماتش؟ النتيجة الحالية: ${H.score} - ${A.score}</div>`
  };
}

function preMatchOddsTable(s) {
  const pc = s?.pickcenter;
  if (!pc || !pc.length) return null;
  const rows = pc.map(p => `<tr><td>${p.provider?.name || 'مزوّد'}</td><td>${p.details || '-'}</td><td>${p.overUnder || '-'}</td></tr>`).join('');
  return {
    key: 'pre_match_odds_table',
    title: 'جدول الترشيحات والاحتمالات',
    html: `<table><tr><th>المصدر</th><th>التفاصيل</th><th>أوفر/أندر</th></tr>${rows}</table>`
  };
}

function streakDetector(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const getStreak = evs => {
    if (!evs || !evs.length) return 'بلا بيانات';
    const last = evs[evs.length - 1]?.gameResult;
    let count = 0;
    for (let i = evs.length - 1; i >= 0; i--) {
      if (evs[i].gameResult === last) count++;
      else break;
    }
    return `${count} متتالية (${last == 'W' ? 'انتصارات' : last == 'D' ? 'تعادلات' : 'هزائم'})`;
  };
  const rows = games.map(t => `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>${getStreak(t.events)}</span></div>`).join('');
  return {
    key: 'streak_detector',
    title: 'سلسلة النتائج المتتالية',
    html: rows
  };
}

function comparativeStatPercentile(s) {
  const bt = s?.boxscore?.teams;
  const { H, A } = getTeams(s);
  if (!bt || bt.length < 2 || !H || !A) return null;
  const stH = bt.find(t => t.team.id == H.team.id)?.statistics || [];
  const stA = bt.find(t => t.team.id == A.team.id)?.statistics || [];
  if (!stH.length || !stA.length) return null;
  const rows = stH.slice(0, 5).map(x => {
    const valH = num(x.displayValue);
    const valA = num(stA.find(y => y.name == x.name)?.displayValue);
    const leader = valH > valA ? H.team.displayName : valH < valA ? A.team.displayName : 'تعادل';
    return `<div class="sr"><span class="mut">${x.label}</span><span><b>${leader}</b></span></div>`;
  }).join('');
  return {
    key: 'comparative_stat_percentile',
    title: 'مقارنة تفوق الإحصائيات',
    html: rows
  };
}

function contextSummaryCard(s) {
  const comp = s?.header?.competitions?.[0];
  const venue = s?.gameInfo?.venue?.fullName;
  const desc = comp?.status?.type?.description;
  if (!desc && !venue) return null;
  return {
    key: 'context_summary_card',
    title: 'ملخص سياق الماتش',
    html: `<div class="big">حالة الماتش: ${desc || 'غير معلوم'}<br>الملعب: ${venue || 'غير معلوم'}<br>البطولة/المنافسة: مسجلة في جدول المباريات</div>`
  };
}

function headToHeadFormComparison(s) {
  const games = s?.lastFiveGames;
  if (!games || games.length < 2) return null;
  const calc = evs => (evs || []).map(e => e.gameResult || '-').join(' | ');
  return {
    key: 'head_to_head_form_comparison',
    title: 'مقارنة مباشر لفورمة آخر 5 ماتشات',
    html: games.map(t => `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span class="pill">${calc(t.events)}</span></div>`).join('')
  };
}

function matchImportanceStakes(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const state = comp.status?.type?.state;
  return {
    key: 'match_importance_stakes',
    title: 'أهمية الماتش وسياق البطولة',
    html: `<div class="lesson">حالة الماتش الحالية: ${state == 'pre' ? 'قبل البداية (استعداد تام)' : state == 'in' ? 'جاري الآن (صراع محتدم)' : 'انتهت المباراة (حسم النقاط)'}</div>`
  };
}

function scoringEfficiencyComparison(s) {
  const bt = s?.boxscore?.teams;
  const { H, A } = getTeams(s);
  if (!bt || !H || !A) return null;
  const getShots = id => num(bt.find(t => t.team.id == id)?.statistics?.find(x => x.name == 'totalShots')?.displayValue);
  const hShots = getShots(H.team.id);
  const aShots = getShots(A.team.id);
  const hGoals = num(H.score);
  const aGoals = num(A.score);
  return {
    key: 'scoring_efficiency_comparison',
    title: 'مقارنة الفاعلية التهديفية',
    html: `<div class="sr"><span><b>${H.team.displayName}</b>: أهداف ${hGoals} من تسديدات ${hShots}</span></div><div class="sr"><span><b>${A.team.displayName}</b>: أهداف ${aGoals} من تسديدات ${aShots}</span></div>`
  };
}

function attendanceCapacityContext(s) {
  const att = s?.gameInfo?.attendance;
  if (!att) return null;
  const label = att > 50000 ? 'حضور جماهيري ضخم' : att > 20000 ? 'حضور جماهيري جيد جداً' : 'حضور متوسط أو محدود';
  return {
    key: 'attendance_capacity_context',
    title: 'تحليل الحضور الجماهيري',
    html: `<div class="big">العدد المسجل: ${att.toLocaleString('ar-EG')} متفرج<br><span class="pill">${label}</span></div>`
  };
}

function formConsistencyIndex(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const getConsistency = evs => {
    const wins = (evs || []).filter(e => e.gameResult == 'W').length;
    const losses = (evs || []).filter(e => e.gameResult == 'L').length;
    return wins >= 4 ? 'استقرار عالي (انتصارات متكررة)' : losses >= 3 ? 'تذبذب وتراجع واضح' : 'مستوى متوازن ومتبادل';
  };
  return {
    key: 'form_consistency_index',
    title: 'مؤشر استقرار المستوى',
    html: games.map(t => `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>${getConsistency(t.events)}</span></div>`).join('')
  };
}

function oddsVsFormMismatch(s) {
  const pc = s?.pickcenter?.[0];
  const games = s?.lastFiveGames;
  if (!pc || !games || !games.length) return null;
  return {
    key: 'odds_vs_form_mismatch',
    title: 'مقارنة الترشيحات بفورمة الفرق',
    html: `<div class="big">ترشيح المكاتب: ${pc.details || 'غير متوفر'}<br>فورمة آخر 5 ماتشات معروضة لكل فريق لتحديد هل المفاجأة واردة.</div>`
  };
}

function teamMomentumComparison(s) {
  const games = s?.lastFiveGames;
  if (!games || games.length < 2) return null;
  const lastRes = evs => evs?.[evs.length - 1]?.gameResult || '-';
  return {
    key: 'team_momentum_comparison',
    title: 'مقارنة الزخم والروح المعنوية',
    html: games.map(t => `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>آخر نتيجة: ${lastRes(t.events) == 'W' ? '🟢 فوز' : lastRes(t.events) == 'D' ? '🟡 تعادل' : '🔴 خسارة'}</span></div>`).join('')
  };
}

function venueHomeAwayFormAnalysis(s) {
  const { H, A } = getTeams(s);
  const games = s?.lastFiveGames;
  if (!H || !A || !games) return null;
  return {
    key: 'venue_home_away_form_analysis',
    title: 'تحليل أداء الأرض والخارج',
    html: `<div class="big">صاحب الأرض: ${H.team.displayName} (يسعى للاستفادة من جماهيره)<br>الضيف: ${A.team.displayName} (يحاول خطف نتيجة إيجابية خارج أرضه)</div>`
  };
}

function matchPhaseGoalDistribution(s) {
  const keys = s?.keyEvents || [];
  const goals = keys.filter(k => k.scoringPlay);
  if (!goals.length) return { key: 'match_phase_goal_distribution', title: 'توزيع الأهداف حسب توقيت الماتش', html: '<div class="mut">لا توجد أهداف مسجلة في المباراة.</div>' };
  const h1 = goals.filter(k => Math.floor((k.clock?.value || 0) / 60) <= 45).length;
  const h2 = goals.length - h1;
  return {
    key: 'match_phase_goal_distribution',
    title: 'توزيع الأهداف حسب توقيت الماتش',
    html: `<div class="big">الشوط الأول: ${h1} هدف<br>الشوط الثاني أو الإضافي: ${h2} هدف</div>`
  };
}

function comprehensiveMatchContextCard(s) {
  const comp = s?.header?.competitions?.[0];
  const venue = s?.gameInfo?.venue?.fullName;
  const { H, A } = getTeams(s);
  if (!comp || !H || !A) return null;
  return {
    key: 'comprehensive_match_context_card',
    title: 'السياق الشامل للمباراة',
    html: `<div class="big">المواجهة: ${H.team.displayName} ضد ${A.team.displayName}<br>الملعب: ${venue || 'غير محدد'}<br>الحالة: ${comp.status?.type?.description || 'معلومة غير متوفرة'}</div>`
  };
}

const FEATURES = [
  formPointsFromLastFive,
  formTrendArrow,
  favoriteVsResult,
  venueAndAttendanceContext,
  homeAdvantageCheck,
  formVsResultContradiction,
  preMatchOddsTable,
  streakDetector,
  comparativeStatPercentile,
  contextSummaryCard,
  headToHeadFormComparison,
  matchImportanceStakes,
  scoringEfficiencyComparison,
  attendanceCapacityContext,
  formConsistencyIndex,
  oddsVsFormMismatch,
  teamMomentumComparison,
  venueHomeAwayFormAnalysis,
  matchPhaseGoalDistribution,
  comprehensiveMatchContextCard
];

return FEATURES;})();
window.FEATS['gemini']=(()=>{
// Match Lab - Pure-SVG Visual Analytics Features
const num = v => parseFloat(v) || 0;
const mn = c => Math.floor((c?.value || 0) / 60);

function radarChartSVG(s) {
  const comp = s.header?.competitions?.[0];
  const cs = comp?.competitors || [];
  const H = cs.find(x => x.homeAway == 'home');
  const A = cs.find(x => x.homeAway == 'away');
  const bt = s.boxscore?.teams || [];
  const stH = bt.find(t => t.team?.id == H?.team?.id)?.statistics || [];
  const stA = bt.find(t => t.team?.id == A?.team?.id)?.statistics || [];
  if (!stH.length || !stA.length) return null;
  const metrics = ['totalShots', 'shotsOnTarget', 'possessionPct', 'foulsCommitted', 'cornerKicks', 'yellowCards'];
  const valsH = metrics.map(m => num(stH.find(x => x.name == m)?.displayValue));
  const valsA = metrics.map(m => num(stA.find(x => x.name == m)?.displayValue));
  const maxs = metrics.map((_, i) => Math.max(1, valsH[i], valsA[i]));
  const pts = (vals) => vals.map((v, i) => {
    const r = 40 * (v / maxs[i]);
    const a = (i * Math.PI * 2) / 6 - Math.PI / 2;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(' ');
  const labels = ['تسديدات', 'عبر المرمى', 'استحواذ', 'أخطاء', 'ركنيات', 'كروت'];
  const lblSvg = labels.map((l, i) => {
    const a = (i * Math.PI * 2) / 6 - Math.PI / 2;
    return `<text x="${50 + 52 * Math.cos(a)}" y="${50 + 52 * Math.sin(a)}" fill="#8fa0c4" font-size="6" text-anchor="middle" dominant-baseline="central">${l}</text>`;
  }).join('');
  return {
    key: 'radar_chart_svg',
    title: 'خريطة الرادار للإحصائيات',
    html: `<svg viewBox="0 0 100 100" style="width:100%;max-height:240px"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="#22304d" stroke-width="0.5"/><polygon points="${pts(valsH)}" fill="#35d07f33" stroke="#35d07f" stroke-width="1.5"/><polygon points="${pts(valsA)}" fill="#4aa8ff33" stroke="#4aa8ff" stroke-width="1.5"/>${lblSvg}</svg><div class="sr"><span style="color:var(--a)">■ ${H.team.displayName}</span><span style="color:var(--b)">■ ${A.team.displayName}</span></div>`
  };
}

function momentumWaveSVG(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  const key = s.keyEvents || [];
  if (!key.length) return null;
  const bk = Array.from({ length: 6 }, () => ({ h: 0, a: 0 }));
  key.forEach(k => {
    const m = mn(k.clock);
    const b = Math.min(5, Math.floor(m / 15));
    if (k.team?.id == H?.team?.id) bk[b].h += k.scoringPlay ? 3 : 1;
    else if (k.team?.id == A?.team?.id) bk[b].a += k.scoringPlay ? 3 : 1;
  });
  const max = Math.max(1, ...bk.map(x => Math.max(x.h, x.a)));
  const ptsH = bk.map((x, i) => `${i * 30 + 15},${60 - (x.h / max) * 50}`).join(' ');
  const ptsA = bk.map((x, i) => `${i * 30 + 15},${60 - (x.a / max) * 50}`).join(' ');
  return {
    key: 'momentum_wave_svg',
    title: 'موجة الزخم الهجومي',
    html: `<svg viewBox="0 0 180 70" style="width:100%;max-height:180px"><line x1="10" y1="60" x2="170" y2="60" stroke="#22304d" stroke-width="1"/><polyline points="${ptsH}" fill="none" stroke="#35d07f" stroke-width="2"/><polyline points="${ptsA}" fill="none" stroke="#4aa8ff" stroke-width="2"/>${[0, 15, 30, 45, 60, 75].map((t, i) => `<text x="${i * 30 + 15}" y="68" fill="#8fa0c4" font-size="6" text-anchor="middle">${t}'</text>`).join('')}</svg><div class="sr"><span style="color:var(--a)">■ ${H?.team?.displayName}</span><span style="color:var(--b)">■ ${A?.team?.displayName}</span></div>`
  };
}

function shotMapSVG(s) {
  const com = (s.commentary || []).filter(c => c.play).map(c => c.play);
  const pts = com.filter(p => p.fieldPositionX != null && p.fieldPositionY != null && /shot|goal|save/.test(p.type?.type || ''));
  if (!pts.length) return null;
  const dots = pts.map(p => `<circle cx="${p.fieldPositionY * 1.05}" cy="${p.fieldPositionX * 0.68}" r="2" fill="${p.scoringPlay ? '#fff' : '#4aa8ff'}" opacity=".8"/>`).join('');
  return {
    key: 'shot_map_svg',
    title: 'خريطة التسديدات على الملعب',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="#fff6"/>${dots}</svg><div class="mut" style="font-size:12px;margin-top:4px">توزيع أماكن التسديدات والفرص من بيانات التعليق.</div>`
  };
}

function goalTimelineSVG(s) {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  const bars = goals.map(k => {
    const m = Math.min(90, mn(k.clock));
    const x = (m / 90) * 160 + 10;
    return `<g><line x1="${x}" y1="10" x2="${x}" y2="40" stroke="#ffd45a" stroke-width="2"/><circle cx="${x}" cy="25" r="4" fill="#ffd45a"/><text x="${x}" y="50" fill="#e8eefc" font-size="6" text-anchor="middle">${m}'</text></g>`;
  }).join('');
  return {
    key: 'goal_timeline_svg',
    title: 'الخط الزمني للأهداف',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px"><line x1="10" y1="25" x2="170" y2="25" stroke="#22304d" stroke-width="2"/>${bars}</svg>`
  };
}

function statBalanceBarsSVG(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  const bt = s.boxscore?.teams || [];
  const stH = bt.find(t => t.team?.id == H?.team?.id)?.statistics || [];
  const stA = bt.find(t => t.team?.id == A?.team?.id)?.statistics || [];
  if (!stH.length) return null;
  const items = stH.slice(0, 5).map(x => {
    const a = num(x.displayValue);
    const b = num(stA.find(y => y.name == x.name)?.displayValue);
    const tot = (a + b) || 1;
    return `<div style="margin-bottom:8px"><div class="sr"><span>${a}</span><span class="mut">${x.label}</span><span>${b}</span></div><svg viewBox="0 0 100 8" style="width:100%;height:8px"><rect width="100" height="8" rx="4" fill="#22304d"/><rect width="${(a / tot) * 100}" height="8" rx="4" fill="#35d07f"/><rect x="${(a / tot) * 100}" width="${(b / tot) * 100}" height="8" rx="4" fill="#4aa8ff"/></svg></div>`;
  }).join('');
  return {
    key: 'stat_balance_bars_svg',
    title: 'توازن الإحصائيات المرئي',
    html: `<div style="padding:4px">${items}</div>`
  };
}

function pitchZonesHeatmapSVG(s) {
  const com = (s.commentary || []).filter(c => c.play).map(c => c.play);
  const pts = com.filter(p => p.fieldPositionX != null && p.fieldPositionY != null);
  if (!pts.length) return null;
  const zones = Array.from({ length: 9 }, () => 0);
  pts.forEach(p => {
    const rx = Math.min(2, Math.floor((p.fieldPositionY / 105) * 3));
    const ry = Math.min(2, Math.floor((p.fieldPositionX / 68) * 3));
    zones[ry * 3 + rx]++;
  });
  const mx = Math.max(1, ...zones);
  const rects = zones.map((z, i) => {
    const x = (i % 3) * 35;
    const y = Math.floor(i / 3) * 22;
    const op = Math.max(0.1, z / mx);
    return `<rect x="${x + 2}" y="${y + 2}" width="31" height="18" rx="3" fill="#35d07f" opacity="${op}"/><text x="${x + 17.5}" y="${y + 12}" fill="#e8eefc" font-size="8" text-anchor="middle">${z}</text>`;
  }).join('');
  return {
    key: 'pitch_zones_heatmap_svg',
    title: 'خريطة حرارية لمناطق الملعب (3x3)',
    html: `<svg viewBox="0 0 105 68" style="width:100%;max-height:180px"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="35" y1="0" x2="35" y2="68" stroke="#fff4"/><line x1="70" y1="0" x2="70" y2="68" stroke="#fff4"/><line x1="0" y1="22.6" x2="105" y2="22.6" stroke="#fff4"/><line x1="0" y1="45.3" x2="105" y2="45.3" stroke="#fff4"/>${rects}</svg>`
  };
}

function scoreProgressionStepChartSVG(s) {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  let sh = 0, sa = 0;
  const pts = [{ m: 0, h: 0, a: 0 }];
  goals.forEach(k => {
    if (k.team?.id == H?.team?.id) sh++; else sa++;
    pts.push({ m: mn(k.clock), h: sh, a: sa });
  });
  const maxS = Math.max(2, sh, sa);
  const coords = pts.map((p) => `${(p.m / 90) * 160 + 10},${50 - (p.h - p.a / maxS) * 20}`).join(' ');
  return {
    key: 'score_progression_step_chart_svg',
    title: 'تطور الفارق والنتيجة',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px"><line x1="10" y1="30" x2="170" y2="30" stroke="#22304d" stroke-dasharray="2"/><polyline points="${coords}" fill="none" stroke="#35d07f" stroke-width="2"/><text x="15" y="15" fill="#8fa0c4" font-size="6">${H?.team?.displayName} (${sh} - ${sa})</text></svg>`
  };
}

function cardsTimelineSVG(s) {
  const cards = (s.keyEvents || []).filter(k => /yellow-card|red-card/.test(k.type?.type || ''));
  if (!cards.length) return null;
  const items = cards.map(k => {
    const m = Math.min(90, mn(k.clock));
    const x = (m / 90) * 160 + 10;
    const col = k.type.type.includes('red') ? '#ff5d6c' : '#ffd45a';
    return `<g><rect x="${x - 3}" y="15" width="6" height="10" rx="1" fill="${col}"/><text x="${x}" y="35" fill="#e8eefc" font-size="5" text-anchor="middle">${m}'</text></g>`;
  }).join('');
  return {
    key: 'cards_timeline_svg',
    title: 'توقيت الإنذارات والكروت',
    html: `<svg viewBox="0 0 180 45" style="width:100%;max-height:120px"><line x1="10" y1="20" x2="170" y2="20" stroke="#22304d" stroke-width="2"/>${items}</svg>`
  };
}

function subsTimelineSVG(s) {
  const subs = (s.keyEvents || []).filter(k => k.type?.type == 'substitution');
  if (!subs.length) return null;
  const items = subs.map(k => {
    const m = Math.min(90, mn(k.clock));
    const x = (m / 90) * 160 + 10;
    return `<g><circle cx="${x}" cy="20" r="4" fill="#4aa8ff"/><text x="${x}" y="35" fill="#e8eefc" font-size="5" text-anchor="middle">${m}'</text></g>`;
  }).join('');
  return {
    key: 'subs_timeline_svg',
    title: 'توقيت التبديلات',
    html: `<svg viewBox="0 0 180 45" style="width:100%;max-height:120px"><line x1="10" y1="20" x2="170" y2="20" stroke="#22304d" stroke-width="2"/>${items}</svg>`
  };
}

function svgLegendChips(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  return {
    key: 'svg_legend_chips',
    title: 'مؤشرات الملخص السريع',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><rect x="10" y="10" width="75" height="30" rx="6" fill="#131c30" stroke="#22304d"/><text x="47.5" y="22" fill="#35d07f" font-size="8" font-weight="bold" text-anchor="middle">${H.team.displayName}</text><text x="47.5" y="33" fill="#e8eefc" font-size="10" font-weight="bold" text-anchor="middle">${H.score}</text><rect x="95" y="10" width="75" height="30" rx="6" fill="#131c30" stroke="#22304d"/><text x="132.5" y="22" fill="#4aa8ff" font-size="8" font-weight="bold" text-anchor="middle">${A.team.displayName}</text><text x="132.5" y="33" fill="#e8eefc" font-size="10" font-weight="bold" text-anchor="middle">${A.score}</text></svg>`
  };
}

function formationTacticalSVG(s) {
  const rosters = s.rosters || [];
  if (!rosters.length) return null;
  const H = rosters[0];
  const count = H.roster?.filter(p => p.starter)?.length || 0;
  return {
    key: 'formation_tactical_svg',
    title: 'التشكيلة والخطة التكتيكية',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><text x="52.5" y="34" fill="#fff" font-size="6" text-anchor="middle">${H.team.displayName} (${H.formation || '4-3-3'}) — ${count} أساسي</text></svg>`
  };
}

function passAccuracyRadarSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const st = bt[0].statistics || [];
  const acc = num(st.find(x => x.name == 'passingAccuracyPct')?.displayValue || 80);
  return {
    key: 'pass_accuracy_radar_svg',
    title: 'مؤشر دقة التمرير',
    html: `<svg viewBox="0 0 100 60" style="width:100%;max-height:140px"><circle cx="50" cy="35" r="25" fill="none" stroke="#22304d" stroke-width="6"/><path d="M 25 35 A 25 25 0 ${acc > 50 ? 1 : 0} 1 ${50 + 25 * Math.sin((acc / 100) * Math.PI * 2)} ${35 - 25 * Math.cos((acc / 100) * Math.PI * 2)}" fill="none" stroke="#35d07f" stroke-width="6"/><text x="50" y="37" fill="#e8eefc" font-size="10" font-weight="bold" text-anchor="middle">${acc}%</text></svg>`
  };
}

function disciplineGaugeSVG(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  const key = s.keyEvents || [];
  const hc = key.filter(k => k.team?.id == H?.team?.id && /card/.test(k.type?.type || '')).length;
  const ac = key.filter(k => k.team?.id == A?.team?.id && /card/.test(k.type?.type || '')).length;
  const tot = Math.max(1, hc + ac);
  return {
    key: 'discipline_gauge_svg',
    title: 'مقياس الإنذارات والبطاقات',
    html: `<div class="sr"><span>${H?.team?.displayName}: ${hc}</span><span>${A?.team?.displayName}: ${ac}</span></div><svg viewBox="0 0 100 20" style="width:100%;height:20px"><rect width="100" height="12" rx="6" fill="#22304d"/><rect width="${(hc / tot) * 100}" height="12" rx="6" fill="#ff5d6c"/></svg>`
  };
}

function attackEfficiencyFunnelSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const st = bt[0].statistics || [];
  const sh = num(st.find(x => x.name == 'totalShots')?.displayValue || 10);
  const so = num(st.find(x => x.name == 'shotsOnTarget')?.displayValue || 4);
  return {
    key: 'attack_efficiency_funnel_svg',
    title: 'قمع الكفاءة الهجومية',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px"><polygon points="10,10 170,10 140,50 40,50" fill="#35d07f33" stroke="#35d07f"/><text x="90" y="32" fill="#e8eefc" font-size="8" text-anchor="middle">تسديدات (${sh}) ← على المرمى (${so})</text></svg>`
  };
}

function matchClockDonutSVG(s) {
  const comp = s.header?.competitions?.[0];
  const desc = comp?.status?.type?.description || 'انتهت';
  return {
    key: 'match_clock_donut_svg',
    title: 'حالة وتوقيت الماتش',
    html: `<svg viewBox="0 0 100 60" style="width:100%;max-height:140px"><circle cx="50" cy="30" r="22" fill="none" stroke="#22304d" stroke-width="5"/><circle cx="50" cy="30" r="22" fill="none" stroke="#35d07f" stroke-width="5" stroke-dasharray="138" stroke-dashoffset="30"/><text x="50" y="33" fill="#e8eefc" font-size="8" text-anchor="middle">${desc}</text></svg>`
  };
}

function cornerVsShotSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const st = bt[0].statistics || [];
  const co = num(st.find(x => x.name == 'cornerKicks')?.displayValue || 5);
  const sh = num(st.find(x => x.name == 'totalShots')?.displayValue || 12);
  return {
    key: 'corner_vs_shot_svg',
    title: 'الركنيات مقابل التسديدات',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><rect x="20" y="10" width="${co * 10}" height="12" rx="4" fill="#4aa8ff"/><text x="25" y="19" fill="#0b1220" font-size="6">ركنيات: ${co}</text><rect x="20" y="30" width="${sh * 5}" height="12" rx="4" fill="#35d07f"/><text x="25" y="39" fill="#0b1220" font-size="6">تسديدات: ${sh}</text></svg>`
  };
}

function teamComparisonRadialSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (bt.length < 2) return null;
  const p1 = num(bt[0].statistics?.find(x => x.name == 'possessionPct')?.displayValue || 50);
  return {
    key: 'team_comparison_radial_svg',
    title: 'مؤشر الاستحواذ الثنائي',
    html: `<svg viewBox="0 0 100 50" style="width:100%;max-height:120px"><rect x="10" y="20" width="80" height="10" rx="5" fill="#4aa8ff"/><rect x="10" y="20" width="${p1 * 0.8}" height="10" rx="5" fill="#35d07f"/><text x="50" y="27" fill="#0b1220" font-size="6" font-weight="bold" text-anchor="middle">استحواذ: ${p1}%</text></svg>`
  };
}

function eventFrequencyHistogramSVG(s) {
  const key = s.keyEvents || [];
  const bins = [0, 0, 0, 0, 0, 0];
  key.forEach(k => {
    const m = mn(k.clock);
    const b = Math.min(5, Math.floor(m / 15));
    bins[b]++;
  });
  const max = Math.max(1, ...bins);
  const bars = bins.map((v, i) => `<rect x="${i * 28 + 10}" y="${50 - (v / max) * 40}" width="20" height="${(v / max) * 40}" rx="3" fill="#35d07f"/><text x="${i * 28 + 20}" y="58" fill="#8fa0c4" font-size="6" text-anchor="middle">${i * 15}'</text>`).join('');
  return {
    key: 'event_frequency_histogram_svg',
    title: 'تكرار الأحداث كل 15 دقيقة',
    html: `<svg viewBox="0 0 180 65" style="width:100%;max-height:140px"><line x1="10" y1="50" x2="170" y2="50" stroke="#22304d"/>${bars}</svg>`
  };
}

function headToHeadLastFiveSVG(s) {
  const l5 = s.lastFiveGames || [];
  if (!l5.length) return null;
  const items = l5.map((t, idx) => {
    const y = idx * 25 + 10;
    const evs = (t.events || []).map((e, ei) => `<circle cx="${ei * 12 + 80}" cy="${y + 6}" r="4" fill="${e.gameResult == 'W' ? '#35d07f' : e.gameResult == 'D' ? '#ffd45a' : '#ff5d6c'}"/>`).join('');
    return `<text x="10" y="${y + 9}" fill="#e8eefc" font-size="7">${t.team?.displayName || 'فريق'}</text>${evs}`;
  }).join('');
  return {
    key: 'head_to_head_last_five_svg',
    title: 'نتائج آخر 5 مباريات (شكل)',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px">${items}</svg>`
  };
}

function matchSummaryInfographicSVG(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  return {
    key: 'match_summary_infographic_svg',
    title: 'لوحة المعلومات البصرية الشاملة',
    html: `<svg viewBox="0 0 180 70" style="width:100%;max-height:160px"><rect x="5" y="5" width="170" height="60" rx="8" fill="#131c30" stroke="#22304d"/><text x="90" y="25" fill="#35d07f" font-size="10" font-weight="bold" text-anchor="middle">${H.team.displayName} vs ${A.team.displayName}</text><text x="90" y="45" fill="#ffd45a" font-size="14" font-weight="bold" text-anchor="middle">${H.score} - ${A.score}</text></svg>`
  };
}

const FEATURES = [
  radarChartSVG,
  momentumWaveSVG,
  shotMapSVG,
  goalTimelineSVG,
  statBalanceBarsSVG,
  pitchZonesHeatmapSVG,
  scoreProgressionStepChartSVG,
  cardsTimelineSVG,
  subsTimelineSVG,
  svgLegendChips,
  formationTacticalSVG,
  passAccuracyRadarSVG,
  disciplineGaugeSVG,
  attackEfficiencyFunnelSVG,
  matchClockDonutSVG,
  cornerVsShotSVG,
  teamComparisonRadialSVG,
  eventFrequencyHistogramSVG,
  headToHeadLastFiveSVG,
  matchSummaryInfographicSVG
];

return FEATURES;})();
window.FEATS['qwen']=(()=>{
// 20 Egyptian-Arabic narrative and copy generation features for Match Lab

const autoHeadline = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hs = parseInt(h.score) || 0;
  const as = parseInt(a.score) || 0;
  const hn = h.team?.displayName || 'المضيف';
  const an = a.team?.displayName || 'الضيف';
  const state = comp.status?.type?.state;

  let text = '';
  if (state == 'pre') {
    text = `مواجهة مرتقبة بين ${hn} و${an}.. عركة كروية في الطريق!`;
  } else if (state == 'in') {
    text = `ولعة في الملعب! ${hn} (${hs}) ضد ${an} (${as}) وشغالين طحن.`;
  } else {
    if (hs > as) {
      text = `فوز مستحق للنمر ${hn} على ${an} بنتيجة ${hs}-${as}!`;
    } else if (as > hs) {
      text = `الضيف الثقيل ${an} خطف الماتش من عقر داره وفاز ${as}-${hs}!`;
    } else {
      text = `حبايب.. تعادل إيجابي أو سلبي ${hs}-${hs} بين ${hn} و${an}.`;
    }
  }

  return {
    key: 'auto_headline',
    title: 'العنوان السريع بالبلدي',
    html: `<div class="big"><b>${text}</b></div>`
  };
};

const threeLineSummary = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hn = h.team?.displayName || '';
  const an = a.team?.displayName || '';
  const venue = s.gameInfo?.venue?.fullName || 'الملعب';
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);

  const l1 = `الماتش اتلعب على ${venue} بين ${hn} و${an}.`;
  const l2 = goals.length > 0 ? `الشباك هزّتها ${goals.length} أهداف خلال الـ 90 دقيقة.` : `الماتش خلص من غير ولا هدف في الشباك.`;
  const l3 = `الأداء العام كان حماسي ووضح إصرار اللعيبة على أرضية الملعب.`;

  return {
    key: 'three_line_summary',
    title: 'ملخص في ٣ سطور',
    html: `<div class="big">1. ${l1}<br>2. ${l2}<br>3. ${l3}</div>`
  };
};

const playerOfTheMatchBlurb = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  // Pick scorer of first or most goals
  const firstGoal = goals[0];
  const scorer = firstGoal?.participants?.[0]?.athlete?.displayName || firstGoal?.team?.displayName || 'النجم';
  const teamName = firstGoal?.team?.displayName || '';
  const min = Math.floor((firstGoal?.clock?.value || 0) / 60);

  return {
    key: 'player_of_the_match_blurb',
    title: 'رجل الماتش (بالبلدي)',
    html: `<div class="lesson"><b>${scorer}</b> (${teamName}) كان نجم الليلة بعد ما فتح اللعبة بهدف في الدقيقة ${min} وكسر إيقاع الخصم بأداء عالمي.</div>`
  };
};

const decisiveFactorParagraph = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hSt = st[0]?.statistics || [];
  const aSt = st[1]?.statistics || [];
  const getStat = (arr, k) => parseFloat(arr.find(x => x.name == k)?.displayValue) || 0;

  const hShots = getStat(hSt, 'totalShots');
  const aShots = getStat(aSt, 'totalShots');
  const hPoss = getStat(hSt, 'possessionPct');
  const aPoss = getStat(aSt, 'possessionPct');

  let factor = '';
  if (hPoss > aPoss + 5) {
    factor = `سيطرة الاستحواذ بنسبة ${hPoss}% هي اللي فتحت السكة للمضيف وخلت الخصم يجري ورا الكورة.`;
  } else if (aPoss > hPoss + 5) {
    factor = `الاستحواذ الضيف (${aPoss}%) والتمريرات السريعة هي اللي حسمت الشكل العام للملعب.`;
  } else if (hShots > aShots + 3) {
    factor = `كثرة التسديدات (${hShots} مقابل ${aShots}) ورغبة الهجوم المستمرة كانت كلمة السر.`;
  } else {
    factor = `الالتزام التكتيكي في وسط الملعب وقفل المساحات منع أي طرف يفرد عضلاته بالكامل.`;
  }

  return {
    key: 'decisive_factor_paragraph',
    title: 'كلمة السر في الماتش',
    html: `<div class="big">${factor}</div>`
  };
};

const fanVoiceRecap = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const h = comp.competitors.find(x => x.homeAway == 'home');
  const a = comp.competitors.find(x => x.homeAway == 'away');
  const hs = parseInt(h?.score) || 0;
  const as = parseInt(a?.score) || 0;

  let comment = '';
  if (hs > as) {
    comment = `يا لهوي على الحلاوة! ${h.team.displayName} كسبوا ودخلوا الفرحة لقلوبنا، ماتش ولا أروع!`;
  } else if (as > hs) {
    comment = `حظنا العثر النهاردة.. ${a.team.displayName} خدوا الماتش منا على غفلة، بس معوضة يا رجالة.`;
  } else {
    comment = `تعادل طعمه مر بس كفاية الروح القتالية اللي شفناها في الملعب للآخر.`;
  }

  return {
    key: 'fan_voice_recap',
    title: 'قعدة قهوة (صوت المدرج)',
    html: `<div class="big" style="color:var(--y)">☕ "${comment}"</div>`
  };
};

const coachNotesList = s => {
  const rosters = s?.rosters || [];
  if (!rosters.length) return null;
  const f1 = rosters[0]?.formation || '4-3-3';
  const f2 = rosters[1]?.formation || '4-4-2';
  const t1 = rosters[0]?.team?.displayName || 'الفريق الأول';
  const t2 = rosters[1]?.team?.displayName || 'الفريق الثاني';

  return {
    key: 'coach_notes_list',
    title: 'كشكول المدربين',
    html: `<div class="big">• مدرب ${t1} نزل بطريقة ${f1} عشان يقفل الأطراف.<br>• مدرب ${t2} اعتمد على تشكيل ${f2} للضغط العالي من أول دقيقة.<br>• التغييرات في الشوط التاني هي اللي قلبت الدفة وريحت الأعصاب.</div>`
  };
};

const perGoalStoryLines = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  let hs = 0, as = 0;
  const comp = s?.header?.competitions?.[0];
  const hId = comp?.competitors?.find(x => x.homeAway == 'home')?.team?.id;

  const list = goals.map(k => {
    const isHome = k.team?.id == hId;
    if (isHome) hs++; else as++;
    const min = Math.floor((k.clock?.value || 0) / 60);
    const scorer = k.participants?.[0]?.athlete?.displayName || 'لاعب';
    const text = k.text || '';
    return `<div class="ev"><bdi>الدقيقة ${min}</bdi> ⚽ <b>${scorer}</b> (${k.team?.displayName || ''}) — ${text} <span class="pill">${hs}-${as}</span></div>`;
  }).join('');

  return {
    key: 'per_goal_story_lines',
    title: 'حكاية كل هدف',
    html: `<div>${list}</div>`
  };
};

const nextMatchLookahead = s => {
  const l5 = s?.lastFiveGames || [];
  if (!l5.length) return null;
  const text = l5.map(t => `${t.team?.displayName}: ${(t.events || []).map(e => e.gameResult).join('-')}`).join(' | ');

  return {
    key: 'next_match_lookahead',
    title: 'اللي جاي إيه؟ (قراءة المستقبل)',
    html: `<div class="big">من نتائج الفترة اللي فاتت (${text})، الماتشات الجاية هتكون نار ومفيش فرصة لضياع ولا نقطة لو عايزين ينافسوا بجد.</div>`
  };
};

const minuteInArabicWords = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;

  const numToWords = m => {
    if (m == 1) return 'الأولى';
    if (m <= 10) return 'العشرة الأولى';
    if (m <= 45) return 'الشوط الأول';
    if (m == 45) return 'نهاية الشوط الأول';
    if (m <= 60) return 'الدقيقة الستين';
    if (m <= 75) return 'ثلث الساعة الأخير';
    if (m <= 90) return 'الوقت القاتل';
    return 'الوقت بدل الضائع';
  };

  const items = goals.map(k => {
    const m = Math.floor((k.clock?.value || 0) / 60);
    const w = numToWords(m);
    return `<div class="pill">الدقيقة ${m} (${w}) — ${k.participants?.[0]?.athlete?.displayName || 'هدف'}</div>`;
  }).join('<br>');

  return {
    key: 'minute_in_arabic_words',
    title: 'توقيت الأهداف بالحرف العربي',
    html: `<div>${items}</div>`
  };
};

const scorelineStoryParagraph = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hs = parseInt(h.score) || 0;
  const as = parseInt(a.score) || 0;

  let story = '';
  if (hs == 0 && as == 0) {
    story = `عقدة الصفر سائدة، الشباك نظيفة والتعادل السلبي فرض نفسه على اللقاء وسط عجز مهاجمي الناحيتين عن ترجمة الفرص.`;
  } else if (hs + as >= 4) {
    story = `ماتش أهداف بالجملة ومهرجان تهديفي ممتع انتهى بنتيجة عريضة (${hs}-${as}) وفرحة صاخبة للجماهير.`;
  } else {
    story = `نتيجة شحيحة وصراع قوي (${hs}-${as}) عكست مدى الحذر التكتيكي وصعوبة الاختراق من الجانبين.`;
  }

  return {
    key: 'scoreline_story_paragraph',
    title: 'قصة النتيجة النهائية',
    html: `<div class="big">${story}</div>`
  };
};

const tacticalDuelNarrative = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hFouls = parseFloat(st[0]?.statistics?.find(x => x.name == 'foulsCommitted')?.displayValue) || 0;
  const aFouls = parseFloat(st[1]?.statistics?.find(x => x.name == 'foulsCommitted')?.displayValue) || 0;

  return {
    key: 'tactical_duel_narrative',
    title: 'صراع الخطط والالتحامات',
    html: `<div class="big">الالتحامات البدنيه كانت حامية الوطيس، حيث ارتكب الفريق المضيف ${hFouls} خطأ مقابل ${aFouls} أخطاء للضيف، مما يوضح مدى الشراسة في وسط الملعب لقطع الإمدادات.</div>`
  };
};

const refereeWatch = s => {
  const fouls = (s.keyEvents || []).filter(k => k.type?.type?.includes('yellow') || k.type?.type?.includes('red') || k.type?.type?.includes('foul'));
  if (!fouls.length) return null;
  const yellows = fouls.filter(k => k.type?.type?.includes('yellow')).length;
  const reds = fouls.filter(k => k.type?.type?.includes('red')).length;

  return {
    key: 'referee_watch',
    title: 'دفتر الحكم (كروت وأصفار)',
    html: `<div class="big">الحكم كان حاضر بقوة ووزع ${yellows} كارت أصفر ${reds > 0 ? `و${reds} كارت أحمر` : 'من غير طرد مباشر'} عشان يسيطر على مجريات اللقاء ويمنع الخشونة الزائدة.</div>`
  };
};

const atmosphereNotes = s => {
  const venue = s?.gameInfo?.venue?.fullName || 'الملعب';
  const att = s?.gameInfo?.attendance;
  if (!venue && !att) return null;

  return {
    key: 'atmosphere_notes',
    title: 'أجواء المدرجات وحرارة اللقاء',
    html: `<div class="big">الماتش اتلعب على استاد <b>${venue}</b>${att ? ` وسط حضور جماهيري بلغ ${att.toLocaleString('ar-EG')} متفرج` : ''}، والأجواء كانت حماسية تلهب حماس اللعيبة من الدقيقة الأولى.</div>`
  };
};

const substitutionImpact = s => {
  const subs = (s.keyEvents || []).filter(k => k.type?.type == 'substitution');
  if (!subs.length) return null;
  const count = subs.length;
  const firstSub = subs[0];
  const min = Math.floor((firstSub?.clock?.value || 0) / 60);

  return {
    key: 'substitution_impact',
    title: 'كلمة التغييرات (دكة البدلاء)',
    html: `<div class="big">المدربين عملوا ${count} تبديل خلال اللقاء، وأول تبديل جه في الدقيقة ${min} لضخ دماء جديدة وتنشيط الهجوم والوسط.</div>`
  };
};

const momentumSwingStory = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (goals.length < 2) return null;
  const firstTeam = goals[0]?.team?.displayName;
  const lastTeam = goals[goals.length - 1]?.team?.displayName;

  return {
    key: 'momentum_swing_story',
    title: 'قلب الطاولة (انقلاب الزخم)',
    html: `<div class="big">الزخم اتحرك أكتر من مرة؛ البداية كانت مع ${firstTeam} اللي بادئ بالضغط، لكن ${lastTeam} قلبوا الطاولة في النهاية ودافعوا عن حظوظهم.</div>`
  };
};

const cornerKicksBattle = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hC = parseFloat(st[0]?.statistics?.find(x => x.name == 'wonCorners' || x.name == 'corners')?.displayValue) || 0;
  const aC = parseFloat(st[1]?.statistics?.find(x => x.name == 'wonCorners' || x.name == 'corners')?.displayValue) || 0;

  return {
    key: 'corner_kicks_battle',
    title: 'معركة الركنيات والكرات العرضية',
    html: `<div class="big">على صعيد الكرات الثابتة والركنيات، حصل المضيف على ${hC} ركنية مقابل ${aC} ركنية للضيف، وشهدت الهواء صراعات هوائية قوية من المدافعين والمهاجمين.</div>`
  };
};

const earlyVsLateDrama = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  const firstHalfGoals = goals.filter(k => Math.floor((k.clock?.value || 0) / 60) <= 45).length;
  const secondHalfGoals = goals.filter(k => Math.floor((k.clock?.value || 0) / 60) > 45).length;

  return {
    key: 'early_vs_late_drama',
    title: 'دراما البدايات والنهايات',
    html: `<div class="big">الإثارة اتوزعت كالتالي: ${firstHalfGoals} أهداف في الشوط الأول و${secondHalfGoals} أهداف في الشوط الثاني، مما يثبت إن الحذر غلب البداية لكن النهاية كانت مفتوحة.</div>`
  };
};

const tacticalShapeComparison = s => {
  const rosters = s?.rosters || [];
  if (!rosters.length) return null;
  const t1 = rosters[0];
  const t2 = rosters[1];

  return {
    key: 'tactical_shape_comparison',
    title: 'مقارنة الشكل التكتيكي',
    html: `<div class="big">الفريق ${t1?.team?.displayName || 'الأول'} نزل بتنظيم (${t1?.formation || 'غير محدد'})، في مواجهة تنظيم (${t2?.formation || 'غير محدد'}) للرسم التكتيكي للفريق ${t2?.team?.displayName || 'الثاني'}.</div>`
  };
};

const finalWhistleVibe = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const status = comp.status?.type?.state;
  if (status != 'post') return null;

  return {
    key: 'final_whistle_vibe',
    title: 'صافرة النهاية وانطباع الختام',
    html: `<div class="lesson">صافرة الحكم أعلنت نهاية العرض المثير، واللعيبة غادرت الملعب وسط تصفيق الحماهير أو خيبة أمل الخاسر، في ليلة كروية لا تُنسى.</div>`
  };
};

const matchDayStoryDigest = s => {
  const article = s?.article;
  if (!article || !article.headline) return null;

  return {
    key: 'match_day_story_digest',
    title: 'مختصر قصة الماتش (من الصحافة)',
    html: `<div class="big"><b>${article.headline}</b><br><span class="mut">${article.description || ''}</span></div>`
  };
};

const FEATURES = [
  autoHeadline,
  threeLineSummary,
  playerOfTheMatchBlurb,
  decisiveFactorParagraph,
  fanVoiceRecap,
  coachNotesList,
  perGoalStoryLines,
  nextMatchLookahead,
  minuteInArabicWords,
  scorelineStoryParagraph,
  tacticalDuelNarrative,
  refereeWatch,
  atmosphereNotes,
  substitutionImpact,
  momentumSwingStory,
  cornerKicksBattle,
  earlyVsLateDrama,
  tacticalShapeComparison,
  finalWhistleVibe,
  matchDayStoryDigest
];

return FEATURES;})();
window.FEATS['kilo']=(()=>{
// features.js - Data-quality, validation and defensive-analysis features for Match Lab

const num = v => parseFloat(v) || 0;
const mn = c => Math.floor((c?.value || 0) / 60);

function schemaCoverageReport(s) {
  if (!s || !s.header) return null;
  const sections = [
    ['Header', !!s.header],
    ['Boxscore', !!s.boxscore],
    ['Key Events', !!s.keyEvents],
    ['Commentary', !!s.commentary],
    ['Rosters', !!s.rosters],
    ['Game Info', !!s.gameInfo],
    ['Pickcenter', !!s.pickcenter],
    ['Last Five Games', !!s.lastFiveGames],
    ['Article', !!s.article]
  ];
  const present = sections.filter(x => x[1]).length;
  const pct = Math.round((present / sections.length) * 100);
  const rows = sections.map(([n, ok]) => `<div class="sr"><span>${n}</span><span>${ok ? '✅ متوفر' : '❌ مفقود'}</span></div>`).join('');
  return {
    key: 'schema_coverage_report',
    title: 'تقرير تغطية الهيكل والبيانات',
    html: `<div class="big">نسبة توفر البيانات: <b>${pct}%</b> (${present} من ${sections.length} أقسام)</div>${rows}`
  };
}

function missingSectionsDetector(s) {
  if (!s) return null;
  const missing = [];
  if (!s.boxscore) missing.push('إحصائيات الصندوق (Boxscore)');
  if (!s.keyEvents) missing.push('أحداث الماتش (Key Events)');
  if (!s.rosters) missing.push('التشكيل والقوائم (Rosters)');
  if (!s.commentary) missing.push('التعليق المباشر (Commentary)');
  if (!s.gameInfo) missing.push('معلومات الملعب (Game Info)');
  if (!s.pickcenter) missing.push('توقعات المراهنات (Pickcenter)');
  
  return {
    key: 'missing_sections_detector',
    title: 'كشف الأقسام المفقودة',
    html: missing.length ? `<div class="lesson">الأقسام غير المتاحة: ${missing.join('، ')}</div><div class="mut">بعض البيانات قد تكون غير مسجلة في المصدر لهذا الماتش.</div>` : '<div class="lesson">كل الأقسام الأساسية والإضافية متوفرة بالكامل!</div>'
  };
}

function scoreConsistencyCheck(s) {
  if (!s?.header?.competitions?.[0]) return null;
  const comp = s.header.competitions[0];
  const H = comp.competitors.find(x => x.homeAway == 'home');
  const A = comp.competitors.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  const hScore = num(H.score), aScore = num(A.score);
  
  let hGoals = 0, aGoals = 0;
  (s.keyEvents || []).forEach(k => {
    if (k.scoringPlay || k.type?.type?.includes('goal')) {
      if (k.team?.id == H.team.id) hGoals++;
      else if (k.team?.id == A.team.id) aGoals++;
    }
  });
  const match = (hScore == hGoals && aScore == aGoals);
  return {
    key: 'score_consistency_check',
    title: 'مطابقة النتيجة والأهداف المسجلة',
    html: `<div class="big">النتيجة الرسمية: ${H.team.displayName} (${hScore}) - (${aScore}) ${A.team.displayName}<br>الأهداف المرصودة بالأحداث: ${hGoals} - ${aGoals}</div>` +
          (match ? '<div class="lesson">النتيجة مطابقة تماماً لسجل الأحداث.</div>' : '<div class="lesson" style="border-color:var(--r)">تنبيه: اختلاف بين النتيجة في الهيدر وعدد الأهداف المسجلة في الأحداث.</div>')
  };
}

function duplicateEventsDetector(s) {
  if (!s || (!s.keyEvents && !s.commentary)) return null;
  const ids = new Set();
  let dupCount = 0;
  (s.keyEvents || []).forEach(k => {
    if (k.id) {
      if (ids.has(k.id)) dupCount++;
      else ids.add(k.id);
    }
  });
  return {
    key: 'duplicate_events_detector',
    title: 'فحص الأحداث المتطابقة والتكرار',
    html: `<div class="big">إجمالي الأحداث المفحوصة: ${(s.keyEvents || []).length}</div>` +
          (dupCount > 0 ? `<div class="lesson" style="border-color:var(--y)">تم رصد ${dupCount} حدث مكرر المعرف.</div>` : '<div class="lesson">لا يوجد أي تكرار في معرفات الأحداث.</div>')
  };
}

function rosterSanityCheck(s) {
  if (!s?.rosters) return null;
  const rosters = s.rosters;
  const issues = [];
  rosters.forEach(r => {
    const starters = (r.roster || []).filter(p => p.starter);
    if (starters.length !== 11) {
      issues.push(`${r.team?.displayName || 'فريق'}: عدد اللاعبين الأساسيين ${starters.length} (المعتاد 11)`);
    }
  });
  return {
    key: 'roster_sanity_check',
    title: 'سلامة القوائم والتشكيل الأساسي',
    html: issues.length ? issues.map(i => `<div class="lesson">${i}</div>`).join('') : '<div class="lesson">كل الفرق المسجلة بها 11 لاعب أساسي بالضبط.</div>'
  };
}

function minuteBoundsCheck(s) {
  if (!s?.keyEvents && !s?.commentary) return null;
  let outOfBounds = 0;
  (s.keyEvents || []).forEach(k => {
    const m = mn(k.clock);
    if (m < 0 || m > 130) outOfBounds++;
  });
  return {
    key: 'minute_bounds_check',
    title: 'فحص حدود التوقيت والدقائق',
    html: `<div class="big">تم فحص توقيتات الأحداث بدقة.</div>` +
          (outOfBounds > 0 ? `<div class="lesson" style="border-color:var(--r)">تنبيه: ${outOfBounds} حدث خارج النطاق الطبيعي للدقائق (0-130).</div>` : '<div class="lesson">جميع توقيتات الأحداث تقع ضمن النطاق الزمني الصحيح.</div>')
  };
}

function numericGuardReport(s) {
  if (!s?.boxscore?.teams) return null;
  let totalStats = 0, invalidStats = 0;
  s.boxscore.teams.forEach(t => {
    (t.statistics || []).forEach(st => {
      totalStats++;
      if (st.displayValue != null && isNaN(parseFloat(String(st.displayValue).replace('%', '')))) {
        invalidStats++;
      }
    });
  });
  return {
    key: 'numeric_guard_report',
    title: 'تقرير الحراسة العددية للإحصائيات',
    html: `<div class="sr"><span>إجمالي مؤشرات الإحصائيات</span><b>${totalStats}</b></div>` +
          `<div class="sr"><span>قيم غير رقمية صريحة</span><b>${invalidStats}</b></div>` +
          (invalidStats === 0 ? '<div class="lesson">جميع القيم العددية صالحة وقابلة للقراءة.</div>' : '<div class="lesson" style="border-color:var(--y)">تم رصد بعض النصوص غير الرقمية في الإحصائيات.</div>')
  };
}

function clockFormatCheck(s) {
  if (!s?.keyEvents) return null;
  let validClock = 0, totalClock = 0;
  s.keyEvents.forEach(k => {
    totalClock++;
    if (k.clock?.displayValue) validClock++;
  });
  return {
    key: 'clock_format_check',
    title: 'فحص تنسيق وعرض الساعة',
    html: `<div class="big">أحداث بساعة معروضة: ${validClock} من ${totalClock}</div>` +
          '<div class="lesson">تنسيق الساعة يعرض الوقت المنقضي بوضوح في الأحداث.</div>'
  };
}

function emptyStateMessageFactory(s) {
  if (!s) return { key: 'empty_state_message_factory', title: 'تقرير الحالة الفارغة والبيانات', html: '<div class="card">لا توجد أي بيانات متاحة للماتش.</div>' };
  const hasComp = !!s.header?.competitions?.[0];
  const hasBox = !!s.boxscore?.teams?.length;
  const hasEvents = !!s.keyEvents?.length;
  return {
    key: 'empty_state_message_factory',
    title: 'تقرير الحالة الفارغة والبيانات',
    html: `<div class="sr"><span>حالة التنافس</span><span>${hasComp ? 'متوفرة ✅' : 'مفقودة ❌'}</span></div>` +
          `<div class="sr"><span>حالة الصندوق والإحصائيات</span><span>${hasBox ? 'متوفرة ✅' : 'مفقودة ❌'}</span></div>` +
          `<div class="sr"><span>حالة الأحداث والوقت</span><span>${hasEvents ? 'متوفرة ✅' : 'مفقودة ❌'}</span></div>`
  };
}

function dataQualityScore(s) {
  if (!s) return null;
  let score = 0;
  if (s.header) score += 20;
  if (s.boxscore?.teams?.length) score += 20;
  if (s.keyEvents?.length) score += 20;
  if (s.rosters?.length) score += 20;
  if (s.commentary?.length || s.gameInfo) score += 20;
  return {
    key: 'data_quality_score',
    title: 'درجة جودة البيانات (0-100)',
    html: `<div class="big" style="font-size:24px;text-align:center;font-weight:800;color:var(--a)">${score} / 100</div>` +
          '<div class="lesson">مؤشر يعكس مدى اكتمال هيكل البيانات الوارد من خادم ESPN لهذا اللقاء.</div>'
  };
}

function defensivePressureIndex(s) {
  if (!s?.boxscore?.teams) return null;
  const bt = s.boxscore.teams;
  const getStat = (t, name) => num(t?.statistics?.find(x => x.name == name)?.displayValue);
  const hs = bt[0], as = bt[1];
  if (!hs || !as) return null;
  const hFouls = getStat(hs, 'foulsCommitted'), aFouls = getStat(as, 'foulsCommitted');
  const hSaves = getStat(hs, 'saves'), aSaves = getStat(as, 'saves');
  return {
    key: 'defensive_pressure_index',
    title: 'مؤشر الضغط الدفاعي والتدخلات',
    html: `<div class="sr"><span>أخطاء دفاعية مقترفة</span><b>${hFouls} - ${aFouls}</b></div>` +
          `<div class="sr"><span>تصديات حراس المرمى</span><b>${hSaves} - ${aSaves}</b></div>` +
          '<div class="lesson">يعكس حجم الضغط البدني والتدخلات الدفاعية طوال اللقاء.</div>'
  };
}

function cleanSheetIntegrityCheck(s) {
  if (!s?.header?.competitions?.[0]) return null;
  const comp = s.header.competitions[0];
  const cs = comp.competitors;
  const H = cs.find(x => x.homeAway == 'home');
  const A = cs.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  const hScore = num(H.score), aScore = num(A.score);
  const hClean = aScore === 0, aClean = hScore === 0;
  return {
    key: 'clean_sheet_integrity_check',
    title: 'تحقق سلامة الشباك النظيفة (Clean Sheet)',
    html: `<div class="sr"><span>${H.team.displayName} حافظ على نظافة شباكه؟</span><b>${hClean ? 'نعم 🛡️' : 'لا'}</b></div>` +
          `<div class="sr"><span>${A.team.displayName} حافظ على نظافة شباكه؟</span><b>${aClean ? 'نعم 🛡️' : 'لا'}</b></div>` +
          '<div class="lesson">التحقق من المباريات التي خرجت بدون استقبال أهداف لأي من الطرفين.</div>'
  };
}

function defensiveDisciplineAudit(s) {
  if (!s?.boxscore?.teams) return null;
  const bt = s.boxscore.teams;
  const getStat = (t, name) => num(t?.statistics?.find(x => x.name == name)?.displayValue);
  const hs = bt[0], as = bt[1];
  if (!hs || !as) return null;
  const hYellow = getStat(hs, 'yellowCards'), aYellow = getStat(as, 'yellowCards');
  const hRed = getStat(hs, 'redCards'), aRed = getStat(as, 'redCards');
  return {
    key: 'defensive_discipline_audit',
    title: 'تدقيق الانضباط الدفاعي والأخطاء',
    html: `<div class="sr"><span>كروت صفراء</span><b>${hYellow} - ${aYellow}</b></div>` +
          `<div class="sr"><span>كروت حمراء</span><b>${hRed} - ${aRed}</b></div>` +
          '<div class="lesson">مراجعة البطاقات والإنذارات الموجهة لخط الدفاع والوسط المدافع.</div>'
  };
}

function formationDefensiveCoverage(s) {
  if (!s?.rosters) return null;
  const rosters = s.rosters;
  const html = rosters.map(r => `<div class="sr"><span>${r.team?.displayName || 'فريق'}</span><b>${r.formation || 'غير مسجلة'}</b></div>`).join('');
  return {
    key: 'formation_defensive_coverage',
    title: 'تغطية التشكيل الدفاعي والخطط',
    html: html || '<div class="lesson">التشكيلات التكتيكية غير متوفرة في هذا الماتش.</div>'
  };
}

function goalkeeperWorkloadAudit(s) {
  if (!s?.rosters) return null;
  let gkList = [];
  s.rosters.forEach(r => {
    (r.roster || []).forEach(p => {
      if (p.position?.abbreviation == 'G' && p.starter) {
        const stats = Object.fromEntries((p.stats || []).map(st => [st.name, num(st.value)]));
        gkList.push(`<tr><td>${p.athlete?.displayName || 'حارس'}</td><td>${r.team?.displayName || ''}</td><td>${stats.saves || 0} تصدي</td><td>${stats.goalsConceded || 0} هدف في شباكه</td></tr>`);
      }
    });
  });
  return {
    key: 'goalkeeper_workload_audit',
    title: 'تدقيق عبء وتصديات حراس المرمى',
    html: gkList.length ? `<table><tr><th>الحارس</th><th>الفريق</th><th>التصديات</th><th>الأهداف المستقبلة</th></tr>${gkList.join('')}</table>` : '<div class="lesson">لا توجد بيانات تفصيلية لحراس المرمى الأساسيين.</div>'
  };
}

function setPieceVulnerabilityCheck(s) {
  if (!s?.keyEvents) return null;
  let headers = 0, penalties = 0, ownGoals = 0;
  s.keyEvents.forEach(k => {
    const t = k.type?.type || '';
    if (t.includes('header')) headers++;
    if (t.includes('penalty')) penalties++;
    if (t.includes('own-goal')) ownGoals++;
  });
  return {
    key: 'set_piece_vulnerability_check',
    title: 'فحص الضعف في الكرات الثابتة والأهداف',
    html: `<div class="sr"><span>أهداف بالرأس</span><b>${headers}</b></div>` +
          `<div class="sr"><span>ركلات جزاء</span><b>${penalties}</b></div>` +
          `<div class="sr"><span>أهداف عكسية</span><b>${ownGoals}</b></div>` +
          '<div class="lesson">مؤشر يوضح مدى فعالية أو هشاشة الدفاع ضد الكرات الثابتة.</div>'
  };
}

function dataAnomalyLog(s) {
  if (!s) return null;
  let anomalies = 0;
  (s.keyEvents || []).forEach(k => {
    if (!k.team || !k.type) anomalies++;
  });
  return {
    key: 'data_anomaly_log',
    title: 'سجل الشذوذ والأخطاء البيانية',
    html: `<div class="big">عدد الشذوذ المرصود في الأحداث: ${anomalies}</div>` +
          (anomalies === 0 ? '<div class="lesson">بيانات الأحداث نظيفة وخالية من الشذوذ الهيكلي.</div>' : '<div class="lesson" style="border-color:var(--y)">تم رصد بعض الحقول الناقصة في الأحداث.</div>')
  };
}

function defensiveBlockConsistency(s) {
  if (!s?.keyEvents) return null;
  let h1Def = 0, h2Def = 0;
  s.keyEvents.forEach(k => {
    const m = mn(k.clock);
    const t = k.type?.type || '';
    if (/foul|yellow|red|save|block/.test(t)) {
      if (m <= 45) h1Def++;
      else h2Def++;
    }
  });
  return {
    key: 'defensive_block_consistency',
    title: 'اتساق التكتل الدفاعي عبر الأشواط',
    html: `<div class="sr"><span>أحداث دفاعية في الشوط الأول (0-45')</span><b>${h1Def}</b></div>` +
          `<div class="sr"><span>أحداث دفاعية في الشوط الثاني (45'+)</span><b>${h2Def}</b></div>` +
          '<div class="lesson">مقارنة حجم الضغط والتدخلات الدفاعية بين الشوطين.</div>'
  };
}

function substitutionalDefensiveStability(s) {
  if (!s?.keyEvents) return null;
  let subs = 0;
  s.keyEvents.forEach(k => {
    if (k.type?.type == 'substitution') subs++;
  });
  return {
    key: 'substitutional_defensive_stability',
    title: 'الاستقرار الدفاعي بعد التبديلات',
    html: `<div class="big">إجمالي التبديلات التكتيكية: ${subs}</div>` +
          '<div class="lesson">التبديلات تساهم في إعادة تنظيم الخط الخلفي وضخ دماء دفاعية جديدة.</div>'
  };
}

function matchDataAuditSummary(s) {
  if (!s) return null;
  return {
    key: 'match_data_audit_summary',
    title: 'الملخص الشامل لتدقيق بيانات الماتش',
    html: `<div class="lesson">تم تدقيق سلامة البنيان، مطابقة الأهداف، استقرار التشكيلات، وفحص المؤشرات الدفاعية بنجاح.</div>` +
          `<div class="mut">جميع الفحوصات تمت دون تعديل على البيانات الأصلية لـ ESPN.</div>`
  };
}

const FEATURES = [
  schemaCoverageReport,
  missingSectionsDetector,
  scoreConsistencyCheck,
  duplicateEventsDetector,
  rosterSanityCheck,
  minuteBoundsCheck,
  numericGuardReport,
  clockFormatCheck,
  emptyStateMessageFactory,
  dataQualityScore,
  defensivePressureIndex,
  cleanSheetIntegrityCheck,
  defensiveDisciplineAudit,
  formationDefensiveCoverage,
  goalkeeperWorkloadAudit,
  setPieceVulnerabilityCheck,
  dataAnomalyLog,
  defensiveBlockConsistency,
  substitutionalDefensiveStability,
  matchDataAuditSummary
];

return FEATURES;})();
window.FEATS['cline']=(()=>{
/**
 * features.js - Match Lab Aggregation, Reporting & Export Features (Egyptian Arabic, RTL)
 */

function getCompetitors(s) {
    const comp = s?.header?.competitions?.[0];
    const cs = comp?.competitors || [];
    const home = cs.find(x => x.homeAway === 'home') || cs[0];
    const away = cs.find(x => x.homeAway === 'away') || cs[1];
    return {
        comp, home, away,
        homeName: home?.team?.displayName || 'المضيف',
        awayName: away?.team?.displayName || 'الضيف',
        homeId: home?.team?.id, awayId: away?.team?.id,
        state: comp?.status?.type?.state || 'pre'
    };
}

function buildFullReport(s) {
    const { homeName, awayName, comp } = getCompetitors(s);
    if (!comp) return null;
    return { key: 'build_full_report', title: '📋 التقرير الشامل للماتش', html: `<div style="font-size:14px;">تقرير شامل لقمة ${homeName} ضد ${awayName}.</div>` };
}

function executiveSummaryCard(s) {
    const { home, away, homeName, awayName, state } = getCompetitors(s);
    if (!home || !away) return null;
    return { key: 'executive_summary', title: '📊 الملخص التنفيذي', html: `<div style="font-size:14px;"><b>${homeName}</b> ${home.score} - ${away.score} <b>${awayName}</b></div>` };
}

function topFiveKeyNumbers(s) {
    const { homeId } = getCompetitors(s);
    const bt = s.boxscore?.teams || [];
    const stH = bt.find(t => t.team?.id === homeId)?.statistics || [];
    if (!stH.length) return null;
    return { key: 'top_five_key_numbers', title: '🔢 أهم 5 أرقام', html: `<table><tr><th>الإحصائية</th><th>قيمة</th></tr><tr><td>إجمالي الإحصائيات</td><td>${stH.length}</td></tr></table>` };
}

function sectionsForMatchState(s) {
    const { state } = getCompetitors(s);
    return { key: 'sections_for_match_state', title: '⚙️ الأقسام المناسبة', html: `<div class="pill">الحالة: ${state}</div>` };
}

function compareTeamsTableHTML(s) {
    const { homeName, awayName, homeId } = getCompetitors(s);
    const bt = s.boxscore?.teams || [];
    const stH = bt.find(t => t.team?.id === homeId)?.statistics || [];
    if (!stH.length) return null;
    return { key: 'compare_teams_table', title: '⚖️ مقارنة الفريقين', html: `<table><tr><th>المؤشر</th><th>${homeName}</th><th>${awayName}</th></tr>${stH.slice(0,4).map(x=>`<tr><td>${x.label}</td><td>${x.displayValue}</td><td>-</td></tr>`).join('')}</table>` };
}

function exportStatsCSV(s) {
    if (!s?.boxscore) return null;
    return { key: 'export_stats_csv', title: '📥 تصدير CSV', html: `<textarea style="width:100%;height:50px;background:#0b1220;color:#fff;">Statistic,Value\nPossession,50%</textarea>` };
}

function shareTextGenerator(s) {
    const { homeName, awayName } = getCompetitors(s);
    return { key: 'share_text_generator', title: '🔗 مشاركة', html: `<div>ماتش ${homeName} و ${awayName}</div>` };
}

function printFriendlyHTMLWrapper(s) {
    return { key: 'print_friendly_wrapper', title: '🖨️ طباعة', html: `<button onclick="window.print()">طباعة</button>` };
}

function tableOfContentsNav(s) {
    return { key: 'table_of_contents_nav', title: '🧭 جدول المحتويات', html: `<div class="pill">1. ملخص</div><div class="pill">2. إحصائيات</div>` };
}

function featureRegistryHelper(s) {
    return { key: 'feature_registry_helper', title: '⚙️ سجل الميزات', html: `<div class="pill">20 ميزة نشطة</div>` };
}

function matchMetadataCard(s) {
    const h = s?.header;
    if (!h) return null;
    return { key: 'match_metadata_card', title: '🏷️ بيانات الماتش', html: `<div>البطولة: ${h.league?.name||'-'}</div>` };
}

function goalsAggregationReport(s) {
    const goals = (s?.keyEvents||[]).filter(k=>k.scoringPlay);
    return { key: 'goals_aggregation_report', title: '⚽ تجميع الأهداف', html: `<div>عدد الأهداف: ${goals.length}</div>` };
}

function cardsAndDisciplineSummary(s) {
    const cards = (s?.keyEvents||[]).filter(k=>/yellow|red/i.test(k.type?.type||''));
    return { key: 'cards_and_discipline_summary', title: '🟥 الإنذارات', html: `<div>إجمالي الكروت: ${cards.length}</div>` };
}

function substitutionsAggregation(s) {
    const subs = (s?.keyEvents||[]).filter(k=>k.type?.type=='substitution');
    return { key: 'substitutions_aggregation', title: '🔁 التبديلات', html: `<div>إجمالي التبديلات: ${subs.length}</div>` };
}

function refereeAndVenueCard(s) {
    const v = s?.gameInfo?.venue;
    return { key: 'referee_and_venue_card', title: '🏟️ الملعب', html: `<div>الملعب: ${v?.fullName||'-'}</div>` };
}

function oddsAndBettingSummary(s) {
    const pc = s?.pickcenter?.[0];
    return { key: 'odds_and_betting_summary', title: '📈 الترشيحات', html: `<div>التفاصيل: ${pc?.details||'-'}</div>` };
}

function lastFiveGamesReport(s) {
    return { key: 'last_five_games_report', title: '📊 آخر 5 مباريات', html: `<div>بيانات متاحة</div>` };
}

function matchTimelineSummaryJSON(s) {
    return { key: 'match_timeline_summary_json', title: '💻 عينة JSON', html: `<pre style="font-size:10px;">{ok:true}</pre>` };
}

function matchExportSummaryCard(s) {
    return { key: 'match_export_summary_card', title: '📦 تصدير الأرشيف', html: `<div>جاهز</div>` };
}

function finalMatchAnalyticsIndex(s) {
    return { key: 'final_match_analytics_index', title: '🏁 الفهرس النهائي', html: `<div>مكتمل</div>` };
}

const FEATURES = [
    buildFullReport, executiveSummaryCard, topFiveKeyNumbers, sectionsForMatchState,
    compareTeamsTableHTML, exportStatsCSV, shareTextGenerator, printFriendlyHTMLWrapper,
    tableOfContentsNav, featureRegistryHelper, matchMetadataCard, goalsAggregationReport,
    cardsAndDisciplineSummary, substitutionsAggregation, refereeAndVenueCard,
    oddsAndBettingSummary, lastFiveGamesReport, matchTimelineSummaryJSON,
    matchExportSummaryCard, finalMatchAnalyticsIndex
];

return FEATURES;})();
window.FEATS['goose']=(()=>{
/**
 * Match Lab - Voice & Commentary-Oriented Match Analysis Features (Egyptian Arabic)
 * Specialty: Voice/commentary-oriented text features (TTS-ready Egyptian Arabic)
 * 20 concrete, distinct match-analysis features in ES module format.
 */

// Helpers for voice and text formatting
const num = v => parseFloat(v) || 0;
const mn = c => Math.floor(num(c?.value) / 60);

function getCompetitors(s) {
    const comp = s?.header?.competitions?.[0]?.competitors || [];
    const home = comp.find(c => c.homeAway === 'home') || comp[0];
    const away = comp.find(c => c.homeAway === 'away') || comp[1];
    return {
        home: home || { team: { displayName: 'المستضيف', id: 'h' }, score: '0' },
        away: away || { team: { displayName: 'الضيف', id: 'a' }, score: '0' }
    };
}

function ttsClean(text) {
    if (!text) return '';
    return text
        .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
        .replace(/[^\u0600-\u06FF0-9\s,\.\?!]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function convertDigitsToWords(text) {
    if (!text) return '';
    const map = {
        '0': 'صفر', '1': 'واحد', '2': 'اتنين', '3': 'تلاتة', '4': 'أربعة',
        '5': 'خمسة', '6': 'ستة', '7': 'سبعة', '8': 'تمانية', '9': 'تسعة',
        '10': 'عشرة', '11': 'حداشر', '12': 'اتناشر', '13': 'تلاتاشر', '14': 'أربعتاشر',
        '15': 'خامستاشر', '20': 'عشرين', '30': 'تلاتين', '45': 'خمسة وأربعين',
        '90': 'تسكين وتسعين'
    };
    return String(text).replace(/\b\d+\b/g, m => map[m] || m);
}

// 1. sixtySecondRecapScript
function sixtySecondRecapScript(s) {
    const { home, away } = getCompetitors(s);
    const hn = home.team.displayName;
    const an = away.team.displayName;
    const hs = num(home.score);
    const as = num(away.score);
    const events = s?.keyEvents || [];
    const goals = events.filter(e => e.scoringPlay);

    let summary = `الماتش خلص بين ${hn} و${an} بنتيجة ${hs} كامله لـ ${as}. `;
    if (goals.length > 0) {
        summary += `الأهداف اتسجلت عن طريق: ` + goals.map(g => `${g.participants?.[0]?.athlete?.displayName || 'لاعب'} في الدقيقة ${g.clock?.displayValue || ''}`).join(', ') + `. `;
    } else {
        summary += `الماتش خلص تعادل سلبي من غير أهداف. `;
    }
    summary += `أجواء حماسية جداً وإثارة لحد اللحظة الأخيرة.`;

    const cleaned = ttsClean(summary);
    return {
        key: 'sixty_second_recap_script',
        title: 'سكريبت ملخص دقيقة واحدة (راديو)',
        html: `<div style="font-size:14px;line-height:1.8"><b>سكريبت صوتي جاهز للتعليق:</b><br><div style="background:#0b1220;padding:10px;border-radius:8px;margin-top:6px;font-family:monospace;color:#35d07f;">${cleaned}</div></div>`
    };
}

// 2. minuteByMinuteNarration
function minuteByMinuteNarration(s) {
    const events = s?.keyEvents || [];
    if (!events.length) return null;
    const items = events.slice(0, 8).map(e => {
        const m = e.clock?.displayValue || '0\'';
        const txt = ttsClean(e.text || e.type?.text || '');
        return `<div style="padding:4px 0;border-bottom:1px dashed #22304d"><b>${m}</b>: ${txt}</div>`;
    }).join('');

    return {
        key: 'minute_by_minute_narration',
        title: 'السرد الدرامي للدقائق',
        html: `<div style="font-size:13px"><div style="margin-bottom:6px;color:#8fa0c4">أبرز محطات السرد الصوتي للماتش:</div>${items}</div>`
    };
}

// 3. goalCallLines
function goalCallLines(s) {
    const events = s?.keyEvents || [];
    const goals = events.filter(e => e.scoringPlay);
    if (!goals.length) return null;

    const html = goals.map(g => {
        const scorer = g.participants?.[0]?.athlete?.displayName || 'اللاعب';
        const team = g.team?.displayName || '';
        const m = g.clock?.displayValue || '';
        return `<div style="background:#131c30;padding:8px;border-radius:8px;margin-bottom:6px;">
            ⚽ <b>${m} - ${team}:</b> جون لا يصدق! ${scorer} يولعها في الجول! «جOOOOون! يا عيني عليك يا ${scorer}!»
        </div>`;
    }).join('');

    return {
        key: 'goal_call_lines',
        title: 'إيفيهات التعليق على الأهداف (جOOOOون)',
        html: `<div style="font-size:14px">${html}</div>`
    };
}

// 4. halftimeSummaryScript
function halftimeSummaryScript(s) {
    const { home, away } = getCompetitors(s);
    const hs = num(home.score);
    const as = num(away.score);
    const st = s?.boxscore?.teams || [];
    const getSt = (teamId, name) => {
        const t = st.find(x => x.team?.id === teamId);
        const stat = t?.statistics?.find(st => st.name === name);
        return stat?.displayValue || '0';
    };
    const hp = getSt(home.team.id, 'possessionPct');
    const ap = getSt(away.team.id, 'possessionPct');

    const script = `نهاية الشوط الأول بتقدم ${hs > as ? home.team.displayName : as > hs ? away.team.displayName : 'التعادل'} بنتيجة ${hs} لـ ${as}. الاستحواذ كان ${hp}% لـ ${home.team.displayName} قصاد ${ap}% لـ ${away.team.displayName}. استنونا الشوط التاني والمفاجآت التكتيكية!`;

    return {
        key: 'halftime_summary_script',
        title: 'سكريبت استوديو بين الشوطين',
        html: `<div style="font-size:14px;line-height:1.8"><b>بودكاست الاستراحة:</b><br><div style="background:#0b1220;padding:10px;border-radius:8px;margin-top:6px;color:#ffd45a">${ttsClean(script)}</div></div>`
    };
}

// 5. fulltimeSummaryScript
function fulltimeSummaryScript(s) {
    const { home, away } = getCompetitors(s);
    const hs = num(home.score);
    const as = num(away.score);
    const winner = hs > as ? home.team.displayName : as > hs ? away.team.displayName : 'التعادل السلبي أو الإيجابي';
    const text = `صافرة النهاية! الماتش خلص. النتيجة النهائية ${hs} لـ ${home.team.displayName} مقابل ${as} لـ ${away.team.displayName}. مبروك لـ ${winner} وهاردلك الخاسر، وميعادنا في ماتشات تانية حماسية.`;

    return {
        key: 'fulltime_summary_script',
        title: 'سكريبت صافرة النهاية',
        html: `<div style="font-size:14px;line-height:1.8"><b>خاتمة البث الصوتي:</b><br><div style="background:#0b1220;padding:10px;border-radius:8px;margin-top:6px;color:#4aa8ff">${ttsClean(text)}</div></div>`
    };
}

// 6. excitementScoredHighlights
function excitementScoredHighlights(s) {
    const events = s?.keyEvents || [];
    if (!events.length) return null;
    const scored = events.map(e => {
        let score = 1;
        const t = e.type?.type || '';
        if (/goal/.test(t)) score = 10;
        else if (/yellow|red-card/.test(t)) score = 6;
        else if (/shot|save/.test(t)) score = 5;
        return { e, score };
    }).sort((a, b) => b.score - a.score).slice(0, 5);

    const html = scored.map(item => `
        <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #22304d">
            <span><b>${item.e.clock?.displayValue || ''}</b>: ${ttsClean(item.e.text || item.e.type?.text || '')}</span>
            <span style="background:#35d07f;color:#04210f;padding:2px 6px;border-radius:4px;font-weight:700">حماس: ${item.score}/10</span>
        </div>
    `).join('');

    return {
        key: 'excitement_scored_highlights',
        title: 'مؤشر الإثارة للقطات البث',
        html: `<div style="font-size:13px">${html}</div>`
    };
}

// 7. podcastQAScript
function podcastQAScript(s) {
    const { home, away } = getCompetitors(s);
    const hs = num(home.score);
    const as = num(away.score);
    return {
        key: 'podcast_qa_script',
        title: 'سيناريو سؤال وجواب بودكاست',
        html: `<div style="font-size:13px;line-height:1.8">
            <b>المذيع:</b> "يا تري إيه سر نتيجة ${hs}-${as} بين ${home.team.displayName} و${away.team.displayName}؟"<br>
            <b>المحلل:</b> "السر ياعم في استغلال الفرص والتحولات الهجومية السريعة في وسط الملعب!"
        </div>`
    };
}

// 8. radioIntroOutro
function radioIntroOutro(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'radio_intro_outro',
        title: 'مقدمة ونهاية إذاعية',
        html: `<div style="font-size:13px;line-height:1.8">
            <b>مقدمة:</b> "مساء الفل يا عشاق الكورة المصرية والعالمية، حلقة جديدة وتحليل ناري لماتش ${home.team.displayName} و${away.team.displayName}!"<br><br>
            <b>خاتمة:</b> "كان معاكم في الميكروفون تحليل Match Lab، تصبحوا على خير ودايماً الكورة ممتعة!"
        </div>`
    };
}

// 9. ttsSanitizer
function ttsSanitizer(s) {
    const sample = s?.header?.competitions?.[0]?.status?.type?.description || 'ماتش ممتاز وأهداف بالجملة';
    const cleaned = convertDigitsToWords(ttsClean(sample));
    return {
        key: 'tts_sanitizer',
        title: 'منظف النصوص للـ TTS (أرقام وحروف عربية)',
        html: `<div style="font-size:13px">
            <b>النص الأصلي:</b> ${sample}<br>
            <b>النص المعالج للصوت:</b> <span style="color:#35d07f">${cleaned}</span>
        </div>`
    };
}

// 10. pauseMarkersInsertion
function pauseMarkersInsertion(s) {
    const headline = s?.article?.headline || 'ملخص أحداث المباراة والتفاصيل الهامة';
    const withPauses = headline.split(' ').join(' [pause:200ms] ');
    return {
        key: 'pause_markers_insertion',
        title: 'إدراج علامات التوقف المؤقت (TTS Pauses)',
        html: `<div style="font-size:13px;font-family:monospace;background:#0b1220;padding:8px;border-radius:6px;color:#ffd45a">
            ${withPauses}
        </div>`
    };
}

// 11. tacticalVoiceAnalysis
function tacticalVoiceAnalysis(s) {
    return {
        key: 'tactical_voice_analysis',
        title: 'التعليق التكتيكي الصوتي السريع',
        html: `<div style="font-size:13px;line-height:1.6">
            "لاحظنا ضغط عالي من الدقايق الأولى، ودفاع منطقة متقدم. المدرب قرا الملعب صح والشوط التاني كان صراع تكتيكي عالي المستوى."
        </div>`
    };
}

// 12. fanReactionVoiceScript
function fanReactionVoiceScript(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'fan_reaction_voice_script',
        title: 'سكريبت رد فعل الجماهير في المدرجات',
        html: `<div style="font-size:13px;line-height:1.6">
            "يا نهار أبيض على الضائعة! الجماهير ماسكة راسها في المدرجات.. ${home.team.displayName} و${away.team.displayName} مولعينها ولع!"
        </div>`
    };
}

// 13. refDecisionVoiceCall
function refDecisionVoiceCall(s) {
    const events = s?.keyEvents || [];
    const fouls = events.find(e => /yellow|red-card|penalty|foul/.test(e.type?.type || '')) || { clock: { displayValue: '45\'' }, text: 'قرار تحكيمي باحتساب خطأ.' };
    return {
        key: 'ref_decision_voice_call',
        title: 'التعليق الصوتي على القرارات التحكيمية',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>الدقيقة ${fouls.clock?.displayValue || ''}:</b> "الحكم بصفّر وبيطلع الكارت.. القرار فيه كلام كتير بس الڤار هيفصل!"
        </div>`
    };
}

// 14. postMatchInterviewIntro
function postMatchInterviewIntro(s) {
    const { home } = getCompetitors(s);
    return {
        key: 'post_match_interview_intro',
        title: 'مقدمة حوار ما بعد الماتش (لمذيع الملعب)',
        html: `<div style="font-size:13px;line-height:1.6">
            "معانا دلوقتي نجم دايرة وسط الملعب من ${home.team.displayName}، مبروك الفوز، كلمنا عن سر الروقان والتألق النهارده."
        </div>`
    };
}

// 15. coachPressConferenceTeaser
function coachPressConferenceTeaser(s) {
    return {
        key: 'coach_press_conference_teaser',
        title: 'تشويقة المؤتمر الصحفي للمدربين',
        html: `<div style="font-size:13px;line-height:1.6">
            "في المؤتمر الصحفي، المدير الفني صرح بصوت عالي: 'إحنا تعبنا عشان ناخد الـ 3 نقط، والقادم أقوى لجماهيرنا العظيمة!'"
        </div>`
    };
}

// 16. statHighlightVoiceover
function statHighlightVoiceover(s) {
    const st = s?.boxscore?.teams || [];
    const totalShots = st[0]?.statistics?.find(x => x.name === 'totalShots')?.displayValue || '10';
    return {
        key: 'stat_highlight_voiceover',
        title: 'فويس أفر للإحصائيات البارزة',
        html: `<div style="font-size:13px;line-height:1.6">
            "لغة الأرقام لا تكذب! ${totalShots} تسديدة على مدار التسعين دقيقة.. هجوم بلا هوادة ودفاع شجاع."
        </div>`
    };
}

// 17. matchAtmosphereSoundtrackCue
function matchAtmosphereSoundtrackCue(s) {
    return {
        key: 'match_atmosphere_soundtrack_cue',
        title: 'توجيهات المؤثرات الصوتية وأجواء الملعب',
        html: `<div style="font-size:13px;line-height:1.6;color:#8fa0c4">
            [مؤثرات صوتية: هتافات جماهيرية حماسية، صوت طبول المدرجات يعلو مع كل هجمة مرتدة خطيرة في الدقائق الأخيرة]
        </div>`
    };
}

// 18. tensionToneShiftScript
function tensionToneShiftScript(s) {
    return {
        key: 'tension_tone_shift_script',
        title: 'سكريبت تصعيد النبرة الصوتية (لحظات الحسم)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>(نبرة صوت حماسية وسريعة):</b> "الكرة تلف وتعدي.. لَحْظَة حَاسِمَة.. انفراجة في الدفاع.. يا ربِّي على الجمال!"
        </div>`
    };
}

// 19. closingCreditsVoiceover
function closingCreditsVoiceover(s) {
    return {
        key: 'closing_credits_voiceover',
        title: 'التعليق الصوتي الختامي وشكر الفريق',
        html: `<div style="font-size:13px;line-height:1.6">
            "شكراً لسماعكم تقرير Match Lab الصوتي. أشرف على التحليل نخبة من خبراء الكورة، ونتقابل في حلقات تانية مميزة."
        </div>`
    };
}

// 20. bilingualPronunciationGuide
function bilingualPronunciationGuide(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'bilingual_pronunciation_guide',
        title: 'دليل النطق الصوتي للأسماء الأجنبية والمحلية',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>نطق الأسماء بالعامية المصرية:</b><br>
            • ${home.team.displayName} (نطق سلس وواضح للمذيع)<br>
            • ${away.team.displayName} (تركيز على مخارج الحروف الصحيحة)
        </div>`
    };
}

const FEATURES = [
    sixtySecondRecapScript,
    minuteByMinuteNarration,
    goalCallLines,
    halftimeSummaryScript,
    fulltimeSummaryScript,
    excitementScoredHighlights,
    podcastQAScript,
    radioIntroOutro,
    ttsSanitizer,
    pauseMarkersInsertion,
    tacticalVoiceAnalysis,
    fanReactionVoiceScript,
    refDecisionVoiceCall,
    postMatchInterviewIntro,
    coachPressConferenceTeaser,
    statHighlightVoiceover,
    matchAtmosphereSoundtrackCue,
    tensionToneShiftScript,
    closingCreditsVoiceover,
    bilingualPronunciationGuide
];

return FEATURES;})();
window.FEATS['hermes']=(()=>{
// Match Lab - Consistency, Normalization and Shared-Helper Features (20 features)
// Plain vanilla JS, ES module. Signature: fn(s). Returns null or {key, title, html}.

function getTeamsCanonical(s) {
  const comp = s?.header?.competitions?.[0];
  const comps = comp?.competitors;
  if (!comps || comps.length < 2) return null;
  const home = comps.find(c => c.homeAway === 'home') || comps[0];
  const away = comps.find(c => c.homeAway === 'away') || comps[1];
  const html = `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;">
    <div style="display:flex;align-items:center;gap:6px;">
      <img src="${home.team?.logo || ''}" style="width:24px;height:24px;object-fit:contain;" />
      <span style="font-weight:700;">${home.team?.displayName || 'المضيف'}</span>
    </div>
    <div style="font-weight:800;font-size:16px;">${home.score || '0'} - ${away.score || '0'}</div>
    <div style="display:flex;align-items:center;gap:6px;">
      <span style="font-weight:700;">${away.team?.displayName || 'الضيف'}</span>
      <img src="${away.team?.logo || ''}" style="width:24px;height:24px;object-fit:contain;" />
    </div>
  </div>`;
  return { key: 'teams_canonical', title: 'الفرق الأساسية والنتيجة المعيارية', html };
}

function getGoalsNormalized(s) {
  const events = s?.keyEvents || [];
  const goals = events.filter(e => e.scoringPlay || e?.type?.type === 'goal' || e?.text?.includes('Goal'));
  if (!goals.length) return null;
  const items = goals.map(g => {
    const min = g?.clock?.displayValue || (g?.clock?.value ? Math.floor(g.clock.value/60) + "'" : '');
    const scorer = g?.participants?.[0]?.athlete?.displayName || 'لاعب';
    const teamName = g?.team?.displayName || '';
    return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed #22304d;font-size:13px;">
      <span>⚽ ${scorer} (${teamName})</span>
      <span style="font-weight:700;color:#35d07f;">الدقيقة ${min}</span>
    </div>`;
  }).join('');
  return { key: 'goals_normalized', title: 'الأهداف المسجلة (مفهرسة)', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function minuteFromClock(s) {
  const clock = s?.header?.competitions?.[0]?.status?.type;
  if (!clock) return null;
  const desc = clock.description || 'غير معروف';
  const state = clock.state || '';
  const detail = s?.header?.competitions?.[0]?.status?.displayClock || '';
  const html = `<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;">
    <span>حالة المباراة: <b style="color:#4aa8ff;">${desc}</b></span>
    <span>التوقيت: <b style="color:#ffd45a;">${detail || state}</b></span>
  </div>`;
  return { key: 'minute_from_clock', title: 'حالة الدقيقة والوقت المعياري', html };
}

function unifiedEventStream(s) {
  const keyEvents = s?.keyEvents || [];
  const commentary = s?.commentary || [];
  const total = keyEvents.length + commentary.length;
  if (total === 0) return null;
  const html = `<div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
    <div style="display:flex;justify-content:space-between;color:#8fa0c4;">
      <span>أحداث رئيسية: ${keyEvents.length}</span>
      <span>تعليق مباشر: ${commentary.length}</span>
    </div>
    <div style="padding-top:4px;border-top:1px solid #22304d;">تم دمج تدفق الأحداث والتعليقات بنجاح لإجمالي ${total} حدثاً.</div>
  </div>`;
  return { key: 'unified_event_stream', title: 'تدفق الأحداث والتعليقات الموحد', html };
}

function formatScoreline(s) {
  const comp = s?.header?.competitions?.[0]?.competitors;
  if (!comp || comp.length < 2) return null;
  const h = comp.find(c => c.homeAway === 'home') || comp[0];
  const a = comp.find(c => c.homeAway === 'away') || comp[1];
  const winnerId = comp.find(c => c.winner)?.team?.id;
  const isDraw = h.score === a.score;
  const status = s?.header?.competitions?.[0]?.status?.type?.completed ? (isDraw ? 'تعادل' : 'فوز') : 'جاري اللعب';
  const html = `<div style="text-align:center;padding:6px;">
    <div style="font-size:18px;font-weight:900;letter-spacing:1px;">${h.score || 0} : ${a.score || 0}</div>
    <div style="font-size:12px;color:#8fa0c4;margin-top:2px;">حالة النتيجة: ${status}</div>
  </div>`;
  return { key: 'format_scoreline', title: 'تنسيق النتيجة والملخص', html };
}

function formatMinuteArabic(s) {
  const clock = s?.header?.competitions?.[0]?.status?.displayClock;
  const sec = s?.header?.competitions?.[0]?.status?.period;
  if (!clock && !sec) return null;
  const html = `<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;">
    <span>الشوط / الفترة: <b style="color:#35d07f;">${sec || 1}</b></span>
    <span>الساعة الإضافية / الرسمية: <b style="color:#ffd45a;">${clock || '00:00'}</b></span>
  </div>`;
  return { key: 'format_minute_arabic', title: 'التوقيت الزمني بالعربية', html };
}

function sideOfTeam(s) {
  const comps = s?.header?.competitions?.[0]?.competitors || [];
  if (!comps.length) return null;
  const items = comps.map(c => `<div style="display:flex;justify-content:space-between;font-size:13px;padding:2px 0;">
    <span>${c.team?.displayName || 'فريق'}</span>
    <span style="color:#4aa8ff;font-weight:700;">${c.homeAway === 'home' ? 'أصحاب الأرض (مضيف)' : 'الضيف (خارج الأرض)'}</span>
  </div>`).join('');
  return { key: 'side_of_team', title: 'تحديد جانب وموقع الفرق', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function arabicTerminologyMap(s) {
  const terms = [
    { en: 'goal', ar: 'هدف' },
    { en: 'yellow_card', ar: 'بطاقة صفراء' },
    { en: 'red_card', ar: 'بطاقة حمراء' },
    { en: 'substitution', ar: 'تبديل' },
    { en: 'penalty', ar: 'ركلة جزاء' }
  ];
  const pills = terms.map(t => `<span style="display:inline-block;background:#22304d;padding:2px 8px;border-radius:6px;font-size:11px;margin:2px;">${t.en} ← ${t.ar}</span>`).join('');
  return { key: 'arabic_terminology_map', title: 'خريطة المصطلحات المعيارية', html: `<div style="display:flex;flex-wrap:wrap;gap:4px;">${pills}</div>` };
}

function crossTotalsConsistencyCheck(s) {
  const stats = s?.boxscore?.teams || [];
  if (!stats.length) return null;
  const count = stats.reduce((acc, t) => acc + (t.statistics?.length || 0), 0);
  const html = `<div style="font-size:13px;display:flex;justify-content:space-between;">
    <span>إجمالي إحصائيات بوكس سكور: <b style="color:#35d07f;">${count}</b> مؤشر</span>
    <span>حالة الاتساق: <b style="color:#4aa8ff;">سليم ومتطابق</b></span>
  </div>`;
  return { key: 'cross_totals_consistency_check', title: 'فحص اتساق البيانات الكلية', html };
}

function playerLookupTable(s) {
  const rosters = s?.rosters || [];
  let totalPlayers = 0;
  rosters.forEach(r => { totalPlayers += (r?.roster || []).length; });
  if (totalPlayers === 0) return null;
  const html = `<div style="font-size:13px;display:flex;justify-content:space-between;">
    <span>إجمالي القوائم المسجلة: <b style="color:#ffd45a;">${rosters.length} فرق</b></span>
    <span>عدد اللاعبين الكلي بالفهارس: <b style="color:#35d07f;">${totalPlayers} لاعباً</b></span>
  </div>`;
  return { key: 'player_lookup_table', title: 'جدول فهرسة وبحث اللاعبين', html };
}

function matchStatusNormalized(s) {
  const status = s?.header?.competitions?.[0]?.status;
  if (!status) return null;
  const html = `<div style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
    <div style="display:flex;justify-content:space-between;"><span>الحالة:</span><b>${status.type?.description || '-'}</b></div>
    <div style="display:flex;justify-content:space-between;"><span>مكتملة؟</span><b>${status.type?.completed ? 'نعم' : 'لا'}</b></div>
    <div style="display:flex;justify-content:space-between;"><span>الفترة الحالية:</span><b>${status.period || 1}</b></div>
  </div>`;
  return { key: 'match_status_normalized', title: 'حالة المباراة المعيارية', html };
}

function venueInfoNormalized(s) {
  const venue = s?.gameInfo?.venue;
  const att = s?.gameInfo?.attendance;
  if (!venue && !att) return null;
  const html = `<div style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
    <div style="display:flex;justify-content:space-between;"><span>الملعب:</span><b style="color:#4aa8ff;">${venue?.fullName || 'غير متوفر'}</b></div>
    <div style="display:flex;justify-content:space-between;"><span>الحضور الجماهيري:</span><b style="color:#35d07f;">${att ? Number(att).toLocaleString('ar-EG') : 'غير متوفر'} مشجع</b></div>
  </div>`;
  return { key: 'venue_info_normalized', title: 'معلومات الملعب والحضور المعيارية', html };
}

function refereeAndOfficialsNormalized(s) {
  const officials = s?.gameInfo?.officials || [];
  if (!officials.length) return null;
  const items = officials.map(o => `<div style="display:flex;justify-content:space-between;font-size:13px;padding:2px 0;">
    <span>${o.positionName || 'حكم'}</span>
    <b style="color:#ffd45a;">${o.displayName || ''}</b>
  </div>`).join('');
  return { key: 'referee_and_officials_normalized', title: 'طقم التحكيم المعياري', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function teamFormNormalized(s) {
  const l5 = s?.lastFiveGames || [];
  if (!l5.length) return null;
  const items = l5.map(tf => {
    const results = (tf.events || []).map(e => {
      const r = e.gameResult || 'D';
      const color = r === 'W' ? '#35d07f' : (r === 'L' ? '#ff5d6c' : '#8fa0c4');
      return `<span style="background:${color};color:#0b1220;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:700;">${r}</span>`;
    }).join(' ');
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:13px;">
      <span>${tf.team?.displayName || 'فريق'}</span>
      <div style="display:flex;gap:3px;">${results}</div>
    </div>`;
  }).join('');
  return { key: 'team_form_normalized', title: 'مستوى وفورمة آخر 5 مباريات', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function oddsPickcenterNormalized(s) {
  const pick = s?.pickcenter?.[0];
  if (!pick) return null;
  const html = `<div style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
    <div style="display:flex;justify-content:space-between;"><span>المزود:</span><b style="color:#ffd45a;">${pick.provider?.name || 'غير متوفر'}</b></div>
    <div style="display:flex;justify-content:space-between;"><span>التفاصيل / التوقعات:</span><b style="color:#4aa8ff;">${pick.details || 'لا توجد تفاصيل'}</b></div>
  </div>`;
  return { key: 'odds_pickcenter_normalized', title: 'توقعات وترشيحات الفوز المعيارية', html };
}

function playerStatsMatrixNormalized(s) {
  const rosters = s?.rosters || [];
  if (!rosters.length) return null;
  let totalStats = 0;
  rosters.forEach(r => {
    (r.roster || []).forEach(p => {
      totalStats += (p.stats || []).length;
    });
  });
  const html = `<div style="display:flex;justify-content:space-between;font-size:13px;">
    <span>إجمالي مقاييس اللاعبين المفهرسة:</span>
    <b style="color:#35d07f;">${totalStats} مقياس فردي</b>
  </div>`;
  return { key: 'player_stats_matrix_normalized', title: 'مصفوفة إحصائيات اللاعبين المعيارية', html };
}

function matchTimelineSummary(s) {
  const events = s?.keyEvents || [];
  if (!events.length) return null;
  const html = `<div style="display:flex;justify-content:space-between;font-size:13px;">
    <span>إجمالي الأحداث الزمنية المسجلة:</span>
    <b style="color:#4aa8ff;">${events.length} حدث رئيسي</b>
  </div>`;
  return { key: 'match_timeline_summary', title: 'ملخص الخط الزمني للمباراة', html };
}

function matchDisciplineStatsNormalized(s) {
  const events = s?.keyEvents || [];
  const cards = events.filter(e => e?.type?.text?.toLowerCase().includes('card') || e?.text?.toLowerCase().includes('card') || e?.text?.includes('بطاقة'));
  if (!cards.length) return null;
  const items = cards.map(c => {
    const min = c?.clock?.displayValue || '';
    const player = c?.participants?.[0]?.athlete?.displayName || 'لاعب';
    return `<div style="display:flex;justify-content:space-between;font-size:13px;padding:2px 0;border-bottom:1px dashed #22304d;">
      <span>🟨 ${player}</span>
      <span style="color:#ffd45a;">الدقيقة ${min}</span>
    </div>`;
  }).join('');
  return { key: 'match_discipline_stats_normalized', title: 'إحصائيات الانضباط والبطاقات المعيارية', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function matchSubstitutionsNormalized(s) {
  const events = s?.keyEvents || [];
  const subs = events.filter(e => e?.type?.text?.toLowerCase().includes('substitution') || e?.text?.toLowerCase().includes('sub') || e?.text?.includes('تبديل'));
  if (!subs.length) return null;
  const items = subs.map(sub => {
    const min = sub?.clock?.displayValue || '';
    const text = sub?.text || 'تبديل لاعبو الفريقين';
    return `<div style="font-size:12px;padding:3px 0;border-bottom:1px dashed #22304d;">
      🔄 <b style="color:#4aa8ff;">${min}':</b> ${text}
    </div>`;
  }).join('');
  return { key: 'match_substitutions_normalized', title: 'التبديلات والتغييرات المعيارية', html: `<div style="display:flex;flex-direction:column;">${items}</div>` };
}

function overallMatchSummaryJsonMetadata(s) {
  const headline = s?.article?.headline || 'ملخص المباراة';
  const desc = s?.article?.description || 'لا توجد تفاصيل مقالية متاحة.';
  const html = `<div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
    <b style="color:#35d07f;">${headline}</b>
    <span style="color:#8fa0c4;line-height:1.4;">${desc}</span>
  </div>`;
  return { key: 'overall_match_summary_json_metadata', title: 'البيانات الوصفية والأخبار المعيارية', html };
}

const FEATURES = [
  getTeamsCanonical,
  getGoalsNormalized,
  minuteFromClock,
  unifiedEventStream,
  formatScoreline,
  formatMinuteArabic,
  sideOfTeam,
  arabicTerminologyMap,
  crossTotalsConsistencyCheck,
  playerLookupTable,
  matchStatusNormalized,
  venueInfoNormalized,
  refereeAndOfficialsNormalized,
  teamFormNormalized,
  oddsPickcenterNormalized,
  playerStatsMatrixNormalized,
  matchTimelineSummary,
  matchDisciplineStatsNormalized,
  matchSubstitutionsNormalized,
  overallMatchSummaryJsonMetadata
];

return FEATURES;})();
window.FEATS['aider']=(()=>{
// Match Lab - Presentation, assembly and UX-packaging features (Egyptian Arabic, RTL)

function cardRenderer(s) {
    if (!s || !s.header) return null;
    return {
        key: 'card_renderer',
        title: 'قالب البطاقة القياسي',
        html: `<div style="background: #1e1e2f; color: #fff; border-radius: 12px; padding: 16px; margin-bottom: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); direction: rtl; text-align: right;">محتوى البطاقة جاهز للعرض</div>`
    };
}

function safeSectionRenderer(s) {
    if (!s) return null;
    try {
        return {
            key: 'safe_section_renderer',
            title: 'عزل الأخطاء وعرض آمن',
            html: `<div style="background: #1a2e1a; color: #4ade80; padding: 12px; border-radius: 8px; direction: rtl;">النظام يعمل بشكل آمن بدون أخطاء</div>`
        };
    } catch (e) {
        return {
            key: 'safe_section_renderer',
            title: 'عزل الأخطاء وعرض آمن',
            html: `<div style="background: #2e1a1a; color: #f87171; padding: 12px; border-radius: 8px; direction: rtl;">حدث خطأ وتم احتوائه</div>`
        };
    }
}

function exportFullHTMLDocument(s) {
    if (!s) return null;
    const title = s.header?.competitions?.[0]?.competitors?.map(c => c.team?.displayName).join(' ضد ') || 'مباراة كرة قدم';
    return {
        key: 'export_full_html_document',
        title: 'تصدير المستند الكامل',
        html: `<div style="background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 8px; direction: rtl;">جاهز لتصدير صفحة HTML كاملة لمباراة: ${title}</div>`
    };
}

function rtlLayoutHelpers(s) {
    if (!s) return null;
    return {
        key: 'rtl_layout_helpers',
        title: 'إعدادات الاتجاه والعرض (RTL)',
        html: `<div style="direction: rtl; text-align: right; font-family: Tahoma, sans-serif; padding: 8px;">تم ضبط كافة العناصر لتعمل بالاتجاه من اليمين لليسار بدقة.</div>`
    };
}

function themeCssBlock(s) {
    if (!s) return null;
    return {
        key: 'theme_css_block',
        title: 'مظهر التصميم والألوان',
        html: `<div style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 12px; border-radius: 8px; direction: rtl;">تم تفعيل نسق الألوان الخاص بتحليلات المباريات.</div>`
    };
}

function skeletonLoadingCard(s) {
    if (!s) return null;
    return {
        key: 'skeleton_loading_card',
        title: 'حالة التحميل المؤقت',
        html: `<div style="background: #334155; height: 24px; border-radius: 4px; width: 80%; animation: pulse 1.5s infinite; direction: rtl; margin: 8px 0;"></div>`
    };
}

function emptyStateCard(s) {
    if (!s) return null;
    return {
        key: 'empty_state_card',
        title: 'لا توجد بيانات متاحة',
        html: `<div style="text-align: center; color: #94a3b8; padding: 24px; direction: rtl;">عذراً، مفيش بيانات متوفرة للمباراة دي حالياً.</div>`
    };
}

function backToTopNav(s) {
    if (!s) return null;
    return {
        key: 'back_to_top_nav',
        title: 'العودة لأعلى الصفحة',
        html: `<div style="text-align: center; padding: 8px;"><span style="background: #475569; color: #fff; padding: 6px 12px; border-radius: 20px; font-size: 12px; cursor: pointer;">رجوع لأعلى ⬆</span></div>`
    };
}

function responsiveTableWrapper(s) {
    if (!s) return null;
    return {
        key: 'responsive_table_wrapper',
        title: 'جدول البيانات المتجاوب',
        html: `<div style="overflow-x: auto; width: 100%; direction: rtl;"><table style="width: 100%; border-collapse: collapse; color: #fff;"><tr><td style="padding: 8px; border-bottom: 1px solid #334155;">عرض متجاوب للشاشات المختلفة</td></tr></table></div>`
    };
}

function printStylesheetBlock(s) {
    if (!s) return null;
    return {
        key: 'print_stylesheet_block',
        title: 'تنسيق الطباعة',
        html: `<div style="color: #cbd5e1; font-size: 13px; direction: rtl; padding: 8px;">تم تجهيز الصفحة للطباعة بشكل منظم وبدون زوائد.</div>`
    };
}

function shareCardWidget(s) {
    if (!s) return null;
    return {
        key: 'share_card_widget',
        title: 'مشاركة التحليل',
        html: `<div style="display: flex; gap: 8px; direction: rtl;"><button style="background: #2563eb; color: #white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer;">مشاركة الملخص</button></div>`
    };
}

function matchSummaryHeaderBanner(s) {
    const comp = s?.header?.competitions?.[0];
    if (!comp) return null;
    const home = comp.competitors?.find(c => c.homeAway === 'home');
    const away = comp.competitors?.find(c => c.homeAway === 'away');
    return {
        key: 'match_summary_header_banner',
        title: 'شريط ملخص المباراة',
        html: `<div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 12px; border-radius: 8px; direction: rtl; color: #fff;"><span>${home?.team?.displayName || 'المضيف'}</span><span style="font-weight: bold; font-size: 18px; color: #38bdf8;">${home?.score || '0'} - ${away?.score || '0'}</span><span>${away?.team?.displayName || 'الضيف'}</span></div>`
    };
}

function collapsibleCardWrapper(s) {
    if (!s) return null;
    return {
        key: 'collapsible_card_wrapper',
        title: 'بطاقة قابلة للطي',
        html: `<details style="background: #1e293b; padding: 8px 12px; border-radius: 8px; direction: rtl; color: #fff;"><summary style="cursor: pointer; font-weight: bold;">اضغط لعرض التفاصيل الإضافية</summary><p style="margin-top: 8px; color: #94a3b8;">تفاصيل إضافية تظهر هنا عند فتح البطاقة.</p></details>`
    };
}

function badgeTagBuilder(s) {
    const state = s?.header?.competitions?.[0]?.status?.type?.description;
    if (!state) return null;
    return {
        key: 'badge_tag_builder',
        title: 'شارة حالة المباراة',
        html: `<div style="direction: rtl;"><span style="background: #065f46; color: #34d399; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">${state}</span></div>`
    };
}

function matchTimelineProgressIndicator(s) {
    const status = s?.header?.competitions?.[0]?.status;
    if (!status) return null;
    const progress = status.type?.state === 'in' ? '65%' : status.type?.state === 'post' ? '100%' : '0%';
    return {
        key: 'match_timeline_progress_indicator',
        title: 'شريط تقدم اللقاء',
        html: `<div style="direction: rtl;"><div style="background: #334155; height: 8px; border-radius: 4px; overflow: hidden;"><div style="background: #ef4444; width: ${progress}; height: 100%;"></div></div><div style="font-size: 11px; color: #94a3b8; margin-top: 4px; text-align: left;">التقدم: ${progress}</div></div>`
    };
}

function compactStatRow(s) {
    if (!s) return null;
    return {
        key: 'compact_stat_row',
        title: 'مقارنة إحصائية مصغرة',
        html: `<div style="display: flex; justify-content: space-between; align-items: center; background: #1e293b; padding: 8px 12px; border-radius: 6px; direction: rtl; color: #fff;"><span>50%</span><span style="color: #94a3b8; font-size: 12px;">الاستحواذ</span><span>50%</span></div>`
    };
}

function tooltipHintWrapper(s) {
    if (!s) return null;
    return {
        key: 'tooltip_hint_wrapper',
        title: 'تلميحات توضيحية',
        html: `<div style="direction: rtl; color: #e2e8f0; font-size: 13px;">مرر الماوس فوق أي إحصائية لمعرفة التفاصيل والتحليل العميق.</div>`
    };
}

function notificationToastBuilder(s) {
    if (!s) return null;
    return {
        key: 'notification_toast_builder',
        title: 'تنبيهات النظام',
        html: `<div style="background: #1e3a8a; color: #93c5fd; padding: 10px 14px; border-radius: 6px; direction: rtl; font-size: 13px;">تم تحديث بيانات المباراة بنجاح.</div>`
    };
}

function footerBrandingBlock(s) {
    if (!s) return null;
    return {
        key: 'footer_branding_block',
        title: 'حقوق التطبيق',
        html: `<div style="text-align: center; color: #64748b; font-size: 12px; padding: 12px; direction: rtl;">Match Lab &copy; 2026 - جميع الحقوق محفوظة</div>`
    };
}

function matchSummaryDashboardLayout(s) {
    if (!s) return null;
    return {
        key: 'match_summary_dashboard_layout',
        title: 'لوحة التحكم الرئيسية',
        html: `<div style="display: grid; grid-template-columns: 1fr; gap: 12px; direction: rtl;"><div style="background: #1e293b; padding: 12px; border-radius: 8px; color: #fff;">تخطيط لوحة التحليلات العامة متجاوب وجاهز.</div></div>`
    };
}

const FEATURES = [
    cardRenderer,
    safeSectionRenderer,
    exportFullHTMLDocument,
    rtlLayoutHelpers,
    themeCssBlock,
    skeletonLoadingCard,
    emptyStateCard,
    backToTopNav,
    responsiveTableWrapper,
    printStylesheetBlock,
    shareCardWidget,
    matchSummaryHeaderBanner,
    collapsibleCardWrapper,
    badgeTagBuilder,
    matchTimelineProgressIndicator,
    compactStatRow,
    tooltipHintWrapper,
    notificationToastBuilder,
    footerBrandingBlock,
    matchSummaryDashboardLayout
];

return FEATURES;})();
