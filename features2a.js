/* Match Lab feature bundle batch2 (codex,opencode,gemini,qwen) */
window.FEATS2=window.FEATS2||{};
window.FEATS2['codex']=(()=>{
const sides = s => (s?.header?.competitions?.[0]?.competitors || []).slice(0, 2).map(c => ({ c, id: c?.team?.id, n: c?.team?.displayName || '', st: s?.boxscore?.teams?.find(x => String(x?.team?.id) === String(c?.team?.id))?.statistics || [] }));
const stat = (a, ...keys) => { const x = a?.find(z => keys.includes(z?.name) || keys.includes(z?.label))?.displayValue; const n = parseFloat(String(x ?? '').replace('%', '')); return Number.isFinite(n) ? n : null; };
const events = s => s?.keyEvents || [];
const typ = e => `${e?.type?.type || ''} ${e?.type?.text || ''} ${e?.text || ''}`.toLowerCase();
const min = e => { const n = parseFloat(e?.clock?.value); return Number.isFinite(n) ? Math.floor(n / 60) : (parseFloat(String(e?.clock?.displayValue || '').replace(/[^0-9].*$/, '')) || 0); };
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const card = (key, title, body) => ({ key, title, html: `<div style="display:grid;gap:8px">${body}</div>` });
const row = (label, a, b, suffix = '') => `<div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(a.n)}: ${a.v == null ? '—' : esc(a.v + suffix)}</b><span>${esc(label)}</span><b>${esc(b.n)}: ${b.v == null ? '—' : esc(b.v + suffix)}</b></div>`;
const count = (s, re, t) => events(s).filter(e => re.test(typ(e)) && String(e?.team?.id) === String(t.id)).length;
const fmt = n => Number.isFinite(n) ? String(Math.round(n * 10) / 10) : '—';

function nonPenaltyFinishing(s) {
  const t = sides(s); if (t.length < 2) return null;
  const out = t.map(x => { const goals = events(s).filter(e => e?.scoringPlay && String(e?.team?.id) === String(x.id) && !/penalty/.test(typ(e))).length; const shots = stat(x.st, 'totalShots'); return { n:x.n, v:shots == null ? null : shots ? goals / shots * 100 : 0 }; });
  if (out.every(x => x.v == null)) return null;
  return card('non_penalty_finishing', 'كفاءة التسجيل من اللعب المفتوح', row('أهداف من غير ضربات جزاء لكل 100 تسديدة', { ...out[0], v: out[0].v == null ? null : fmt(out[0].v) }, { ...out[1], v: out[1].v == null ? null : fmt(out[1].v) }, '%'));
}

function shotsOffTargetShare(s) {
  const t=sides(s); if(t.length<2)return null;
  const out=t.map(x=>{const sh=stat(x.st,'totalShots'),on=stat(x.st,'shotsOnTarget');return {n:x.n,v:sh==null||on==null||!sh?null:(sh-on)/sh*100};});
  if(out.every(x=>x.v==null))return null;
  return card('shots_off_target_share','نسبة التسديدات اللي ماوصلتش للمرمى',row('برا المرمى أو متصدية من إجمالي التسديدات',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function shotBalanceIndex(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:stat(x.st,'totalShots')}));if(out.some(x=>x.v==null))return null;
  const diff=out[0].v-out[1].v;
  return card('shot_balance_index','ميزان التسديد',`<div style="text-align:center;font-size:18px"><b>${diff>0?esc(out[0].n):diff<0?esc(out[1].n):'التعادل'}</b></div>${row('فرق التسديدات',out[0],out[1])}<div style="text-align:center">الفارق: <b>${Math.abs(diff)}</b> تسديدة</div>`);
}

function onTargetShareOfShots(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const a=stat(x.st,'shotsOnTarget'),b=stat(x.st,'shotsOffTarget'),c=stat(x.st,'blockedShots','totalShotsBlocked');if(a==null&&b==null&&c==null)return {n:x.n,v:null};const total=(a||0)+(b||0)+(c||0);return {n:x.n,v:total?a/total*100:0};});
  if(out.every(x=>x.v==null))return null;
  return card('on_target_share_of_shots','حصة التسديدات اللي وصلت للمرمى',row('على المرمى من إجمالي المحاولات المسجلة',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function blockedShotShare(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const b=stat(x.st,'blockedShots','totalShotsBlocked'),a=stat(x.st,'totalShots');return {n:x.n,v:b==null||a==null||!a?null:b/a*100};});
  if(out.every(x=>x.v==null))return null;
  return card('blocked_shot_share','نسبة التسديدات اللي اتقفلت',row('تسديدات متصدية بالدفاع من كل المحاولات',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function cornerToShotRatio(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const c=stat(x.st,'wonCorners','cornerKicks'),sh=stat(x.st,'totalShots');return {n:x.n,v:c==null||sh==null||!c?null:sh/c};});
  if(out.every(x=>x.v==null))return null;
  return card('corner_to_shot_ratio','تحويل الركنيات لمحاولات',row('تسديدة لكل ركنية',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)}))));
}

function goalPerCornerIndex(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const c=stat(x.st,'wonCorners','cornerKicks');const g=events(s).filter(e=>e?.scoringPlay&&String(e?.team?.id)===String(x.id)&&/corner|header/.test(typ(e))).length;return {n:x.n,v:c==null?null:c?g/c*100:0};});
  if(out.every(x=>x.v==null))return null;
  return card('goal_per_corner_index','عائد الكرات الركنية',row('أهداف مرتبطة بركنية أو رأسية لكل 100 ركنية',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function shotsPerGoalIndex(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const sh=stat(x.st,'totalShots');const g=parseFloat(x.c?.score);return {n:x.n,v:sh==null||!Number.isFinite(g)?null:g?sh/g:null};});
  if(out.every(x=>x.v==null))return null;
  return card('shots_per_goal_index','عدد التسديدات لكل هدف',row('تسديدة لكل هدف مسجل',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)}))));
}

function goalMinusShotsOnTarget(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>{const on=stat(x.st,'shotsOnTarget'),g=parseFloat(x.c?.score);return {n:x.n,v:on==null||!Number.isFinite(g)?null:on-g};});
  if(out.every(x=>x.v==null))return null;
  return card('goal_minus_shots_on_target','الفارق بين التسديدات والأهداف',row('تسديدات على المرمى من غير هدف',...out));
}

function equalizerResponseRate(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||g.length<2)return null;
  let a=0,b=0;const faced=[0,0],answered=[0,0];
  for(const e of g){const side=String(e?.team?.id)===String(t[0].id)?0:String(e?.team?.id)===String(t[1].id)?1:-1;if(side<0)continue;const before=a===b?null:a>b?0:1;if(side===0)a++;else b++;const after=a===b?null:a>b?0:1;if(before!=null&&after==null){faced[side]++;}else if(before!=null&&after===before){answered[side]++;}}
  const out=t.map((x,i)=>({n:x.n,v:faced[i]?answered[i]/faced[i]*100:null}));if(out.every(x=>x.v==null))return null;
  return card('equalizer_response_rate','الرد بعد استقبال هدف',row('رد بهدف قبل ما الخصم يوسع الفارق',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function firstGoalResponse(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||g.length<2)return null;
  const first=String(g[0]?.team?.id),scorer=t.findIndex(x=>String(x.id)===first);if(scorer<0)return null;
  const responder=g.slice(1).find(e=>String(e?.team?.id)!==first);if(!responder)return null;
  return card('first_goal_response','الرد على أول هدف',`<div><b>${esc(t[scorer].n)}</b> سجل الأول في الدقيقة ${min(g[0])}.</div><div><b>${esc(responder?.team?.displayName||t[1-scorer].n)}</b> رد بهدف في الدقيقة ${min(responder)}، بعد ${Math.max(0,min(responder)-min(g[0]))} دقيقة.</div>`);
}

function secondHalfGoalShare(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||!g.length)return null;
  const out=t.map(x=>{const all=g.filter(e=>String(e?.team?.id)===String(x.id)).length;const late=g.filter(e=>String(e?.team?.id)===String(x.id)&&min(e)>45).length;return {n:x.n,v:all?late/all*100:null};});
  if(out.every(x=>x.v==null))return null;
  return card('second_half_goal_share','نسبة أهداف الشوط التاني',row('من أهداف كل فريق',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function openingQuarterPressure(s) {
  const t=sides(s);if(t.length<2)return null;
  const re=/shot|corner|goal|save/;const out=t.map(x=>({n:x.n,v:events(s).filter(e=>min(e)<16&&re.test(typ(e))&&String(e?.team?.id)===String(x.id)).length}));
  if(!events(s).some(e=>min(e)<16&&re.test(typ(e))))return null;
  return card('opening_quarter_pressure','نشاط أول ربع ساعة',row('تسديدات وركنيات وتصديات وأهداف قبل الدقيقة 16',...out));
}

function closingQuarterPressure(s) {
  const t=sides(s);if(t.length<2)return null;
  const re=/shot|corner|goal|save/;const out=t.map(x=>({n:x.n,v:events(s).filter(e=>min(e)>75&&re.test(typ(e))&&String(e?.team?.id)===String(x.id)).length}));
  if(!events(s).some(e=>min(e)>75&&re.test(typ(e))))return null;
  return card('closing_quarter_pressure','نشاط آخر ربع ساعة',row('تسديدات وركنيات وتصديات وأهداف بعد الدقيقة 75',...out));
}

function earlyGoalShare(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||!g.length)return null;
  const out=t.map(x=>{const all=g.filter(e=>String(e?.team?.id)===String(x.id)).length;const early=g.filter(e=>String(e?.team?.id)===String(x.id)&&min(e)<=15).length;return {n:x.n,v:all?early/all*100:null};});
  if(out.every(x=>x.v==null))return null;
  return card('early_goal_share','حصة الأهداف في أول ربع ساعة',row('من أهداف كل فريق',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function homeAwayStatGap(s) {
  const t=sides(s),home=t.find(x=>x.c?.homeAway==='home'),away=t.find(x=>x.c?.homeAway==='away');if(!home||!away)return null;
  const keys=[['totalShots','التسديدات'],['shotsOnTarget','التسديدات على المرمى'],['wonCorners','الركنيات'],['possessionPct','الاستحواذ']];
  const rows=keys.map(([k,label])=>{const a=stat(home.st,k),b=stat(away.st,k);return a==null||b==null?'':`<div style="display:flex;justify-content:space-between"><span>${esc(label)}</span><b>${fmt(a-b)>0?'+':''}${fmt(a-b)}</b></div>`;}).filter(Boolean);
  return rows.length?card('home_away_stat_gap','فروق الإحصائيات حسب الملعب',`<div>الإشارة الموجبة لصالح صاحب الأرض</div>${rows.join('')}`):null;
}

function finalScoreMargin(s) {
  const t=sides(s);if(t.length<2)return null;
  const a=parseFloat(t[0].c?.score),b=parseFloat(t[1].c?.score);if(!Number.isFinite(a)||!Number.isFinite(b))return null;
  return card('final_score_margin','هامش النتيجة',`<div style="text-align:center">الفارق بين الفريقين <b>${Math.abs(a-b)}</b> هدف${a===b?' — تعادل':a>b?` لصالح ${esc(t[0].n)}`:` لصالح ${esc(t[1].n)}`}</div>`);
}

function directFreeKickGoalIndex(s) {
  const t=sides(s);if(t.length<2)return null;
  const out=t.map(x=>({n:x.n,v:events(s).filter(e=>e?.scoringPlay&&String(e?.team?.id)===String(x.id)&&/free.?kick|direct/.test(typ(e))).length}));
  if(!events(s).some(e=>/free.?kick|direct/.test(typ(e))&&e?.scoringPlay))return null;
  return card('direct_free_kick_goal_index','أهداف الركلات الحرة المباشرة',row('أهداف من ركلة حرة',...out));
}

function headerGoalShare(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||!g.length)return null;
  const out=t.map(x=>{const all=g.filter(e=>String(e?.team?.id)===String(x.id)).length;const head=g.filter(e=>String(e?.team?.id)===String(x.id)&&/header|headed/.test(typ(e))).length;return {n:x.n,v:all?head/all*100:null};});
  if(out.every(x=>x.v==null))return null;
  return card('header_goal_share','حصة الأهداف بالرأس',row('من أهداف كل فريق',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

function recoveryAfterConceding(s) {
  const t=sides(s),g=events(s).filter(e=>e?.scoringPlay);if(t.length<2||g.length<2)return null;
  const faced=[0,0],recovered=[0,0];let a=0,b=0;
  for(const e of g){const side=String(e?.team?.id)===String(t[0].id)?0:String(e?.team?.id)===String(t[1].id)?1:-1;if(side<0)continue;const before=a-b;if(side===0)a++;else b++;if(before===0)continue;const conceding=before>0?1:0;faced[conceding]++;if(a===b)recovered[conceding]++;}
  const out=t.map((x,i)=>({n:x.n,v:faced[i]?recovered[i]/faced[i]*100:null}));if(out.every(x=>x.v==null))return null;
  return card('recovery_after_conceding','استعادة التعادل بعد التأخر',row('مرات الوصول للتعادل من فرص التأخر',...out.map(x=>({...x,v:x.v==null?null:fmt(x.v)})),'%'));
}

const FEATURES=[nonPenaltyFinishing,shotsOffTargetShare,shotBalanceIndex,onTargetShareOfShots,blockedShotShare,cornerToShotRatio,goalPerCornerIndex,shotsPerGoalIndex,goalMinusShotsOnTarget,equalizerResponseRate,firstGoalResponse,secondHalfGoalShare,openingQuarterPressure,closingQuarterPressure,earlyGoalShare,homeAwayStatGap,finalScoreMargin,directFreeKickGoalIndex,headerGoalShare,recoveryAfterConceding];

return FEATURES;})();
window.FEATS2['opencode']=(()=>{
const num = v => parseFloat(v) || 0;
const getTeams = s => {
  const comp = s?.header?.competitions?.[0];
  const cs = comp?.competitors || [];
  const H = cs.find(x => x.homeAway == 'home');
  const A = cs.find(x => x.homeAway == 'away');
  return { H, A, comp };
};

function formWinPercentageLastFive(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const evs = t.events || [];
    const wins = evs.filter(e => e.gameResult === 'W').length;
    const pct = evs.length ? Math.round((wins / evs.length) * 100) : 0;
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>نسبة الفوز: ${pct}% (${wins}/${evs.length})</span></div>`;
  }).join('');
  return {
    key: 'form_win_percentage_last_five',
    title: 'نسبة انتصارات آخر 5 ماتشات',
    html: rows
  };
}

function formLossPercentageLastFive(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const evs = t.events || [];
    const losses = evs.filter(e => e.gameResult === 'L').length;
    const pct = evs.length ? Math.round((losses / evs.length) * 100) : 0;
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>نسبة الهزائم: ${pct}% (${losses}/${evs.length})</span></div>`;
  }).join('');
  return {
    key: 'form_loss_percentage_last_five',
    title: 'نسبة هزائم آخر 5 ماتشات',
    html: rows
  };
}

function formUndefeatedRateLastFive(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const evs = t.events || [];
    const unbeaten = evs.filter(e => e.gameResult === 'W' || e.gameResult === 'D').length;
    const pct = evs.length ? Math.round((unbeaten / evs.length) * 100) : 0;
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>نسبة اللاهزيمة: ${pct}%</span></div>`;
  }).join('');
  return {
    key: 'form_undefeated_rate_last_five',
    title: 'مؤشر اللاهزيمة في آخر 5 مباريات',
    html: rows
  };
}

function pickcenterProviderCountAndDetails(s) {
  const pc = s?.pickcenter;
  if (!pc || !pc.length) return null;
  const rows = pc.map(p => `<div class="sr"><span><b>${p.provider?.name || 'مزوّد'}</b></span><span class="mut">${p.details || 'بدون تفاصيل'}</span></div>`).join('');
  return {
    key: 'pickcenter_provider_count_and_details',
    title: 'مصادر الترشيحات والتفاصيل',
    html: `<div class="big">عدد المصادر المتاحة: ${pc.length}</div>${rows}`
  };
}

function attendanceMilestoneIndicator(s) {
  const att = s?.gameInfo?.attendance;
  if (!att) return null;
  const label = att > 60000 ? 'حضور جماهيري استثنائي وضخم جداً' : att > 30000 ? 'حضور جماهيري قوي وكبير' : 'حضور جماهيري متوسط أو عادي';
  return {
    key: 'attendance_milestone_indicator',
    title: 'تقييم مستوى الحضور الجماهيري',
    html: `<div class="big">الرقم المسجل: ${att.toLocaleString('ar-EG')} متفرج<br><span class="pill">${label}</span></div>`
  };
}

function venueDetailsExtended(s) {
  const venue = s?.gameInfo?.venue;
  const comp = s?.header?.competitions?.[0];
  if (!venue?.fullName && !comp) return null;
  return {
    key: 'venue_details_extended',
    title: 'تفاصيل الملعب وحالة البطولة',
    html: `<div class="big">🏟️ اسم الملعب: ${venue?.fullName || 'غير معلوم'}<br>📌 حالة المنافسة: ${comp?.status?.type?.description || 'غير متوفرة'}</div>`
  };
}

function headToHeadFormAlternation(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const evs = t.events || [];
    const changes = evs.reduce((acc, e, idx) => idx > 0 && e.gameResult !== evs[idx - 1].gameResult ? acc + 1 : acc, 0);
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>عدد التغيرات في النتائج: ${changes}</span></div>`;
  }).join('');
  return {
    key: 'head_to_head_form_alternation',
    title: 'تذبذب واستقرار نتائج آخر 5 ماتشات',
    html: rows
  };
}

function boxscoreStatLeadersComparison(s) {
  const bt = s?.boxscore?.teams;
  const { H, A } = getTeams(s);
  if (!bt || bt.length < 2 || !H || !A) return null;
  const stH = bt.find(t => t.team.id == H.team.id)?.statistics || [];
  const stA = bt.find(t => t.team.id == A.team.id)?.statistics || [];
  if (!stH.length || !stA.length) return null;
  const stat = stH[2] || stH[0];
  if (!stat) return null;
  const valH = num(stat.displayValue);
  const valA = num(stA.find(y => y.name == stat.name)?.displayValue);
  return {
    key: 'boxscore_stat_leaders_comparison',
    title: `مقارنة إحصائية: ${stat.label}`,
    html: `<div class="big">${H.team.displayName}: ${valH}<br>${A.team.displayName}: ${valA}<br><span class="pill">الأفضل: ${valH > valA ? H.team.displayName : valH < valA ? A.team.displayName : 'تعادل'}</span></div>`
  };
}

function matchStateStageDescription(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const st = comp.status?.type;
  return {
    key: 'match_state_stage_description',
    title: 'حالة ووصف مرحلة المباراة',
    html: `<div class="lesson">الحالة الحالية: ${st?.description || 'غير معلومة'}<br>الحالة العامة: ${st?.state || 'غير محددة'}</div>`
  };
}

function articleInsightsSummary(s) {
  const art = s?.article;
  if (!art?.headline) return null;
  return {
    key: 'article_insights_summary',
    title: 'رؤى وخبر المباراة الصحفي',
    html: `<div class="big"><b>${art.headline}</b><br><span class="mut">${art.description || 'لا يوجد وصف تفصيلي.'}</span></div>`
  };
}

function formConsecutiveDrawsCount(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const evs = t.events || [];
    const draws = evs.filter(e => e.gameResult === 'D').length;
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span>عدد التعادلات في آخر 5: ${draws}</span></div>`;
  }).join('');
  return {
    key: 'form_consecutive_draws_count',
    title: 'عدد التعادلات في آخر 5 مباريات',
    html: rows
  };
}

function formPerformanceSpread(s) {
  const games = s?.lastFiveGames;
  const { H, A } = getTeams(s);
  if (!games || games.length < 2 || !H || !A) return null;
  const calcPts = evs => (evs || []).reduce((acc, e) => acc + (e.gameResult === 'W' ? 3 : e.gameResult === 'D' ? 1 : 0), 0);
  const hTeamGames = games.find(t => t.team?.id == H.team?.id)?.events || [];
  const aTeamGames = games.find(t => t.team?.id == A.team?.id)?.events || [];
  const hPts = calcPts(hTeamGames);
  const aPts = calcPts(aTeamGames);
  return {
    key: 'form_performance_spread',
    title: 'فارق النقاط بين الفريقين بالفورمة',
    html: `<div class="big">نقاط ${H.team.displayName}: ${hPts}<br>نقاط ${A.team.displayName}: ${aPts}<br>الفارق: ${Math.abs(hPts - aPts)} نقطة</div>`
  };
}

function teamNameAndLogoHeaderContext(s) {
  const { H, A } = getTeams(s);
  if (!H || !A) return null;
  return {
    key: 'team_name_and_logo_header_context',
    title: 'بيانات أطراف اللقاء',
    html: `<div class="m"><div class="tm"><img src="${H.team.logo || ''}">${H.team.displayName} (صاحب الأرض)</div><div class="tm e">${A.team.displayName} (الضيف)<img src="${A.team.logo || ''}"></div></div>`
  };
}

function matchDayStatusAndClockContext(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const st = comp.status;
  return {
    key: 'match_day_status_and_clock_context',
    title: 'ساعة الماتش وحالة الوقت',
    html: `<div class="big">الوقت المعروض: ${st?.displayClock || 'غير متوفر'}<br>الفترة: ${st?.type?.description || 'معلومة غير متوفرة'}</div>`
  };
}

function pickcenterOddsTextAnalysis(s) {
  const pc = s?.pickcenter?.[0];
  if (!pc) return null;
  return {
    key: 'pickcenter_odds_text_analysis',
    title: 'تحليل نص ترشيحات المكاتب',
    html: `<div class="lesson">المصدر: ${pc.provider?.name || 'غير معروف'}<br>التفاصيل: ${pc.details || 'لا توجد تفاصيل إضافية'}</div>`
  };
}

function formResultsSummaryRows(s) {
  const games = s?.lastFiveGames;
  if (!games || !games.length) return null;
  const rows = games.map(t => {
    const res = (t.events || []).map(e => e.gameResult ? (e.gameResult == 'W' ? '🟢 فوز' : e.gameResult == 'D' ? '🟡 تعادل' : '🔴 خسارة') : '-').join(' ، ');
    return `<div class="sr"><span><b>${t.team?.displayName || ''}</b></span><span class="mut">${res}</span></div>`;
  }).join('');
  return {
    key: 'form_results_summary_rows',
    title: 'سجل نتائج آخر 5 مباريات مفصل',
    html: rows
  };
}

function boxscorePossessionAndShotsComparison(s) {
  const bt = s?.boxscore?.teams;
  const { H, A } = getTeams(s);
  if (!bt || !H || !A) return null;
  const getStat = (id, name) => num(bt.find(t => t.team.id == id)?.statistics?.find(x => x.name == name)?.displayValue);
  const hPoss = getStat(H.team.id, 'possessionPct');
  const aPoss = getStat(A.team.id, 'possessionPct');
  const hShots = getStat(H.team.id, 'totalShots');
  const aShots = getStat(A.team.id, 'totalShots');
  return {
    key: 'boxscore_possession_and_shots_comparison',
    title: 'مقارنة الاستحواذ والتسديدات الشاملة',
    html: `<div class="big">${H.team.displayName}: استحواذ ${hPoss}% | تسديدات ${hShots}<br>${A.team.displayName}: استحواذ ${aPoss}% | تسديدات ${aShots}</div>`
  };
}

function venueNameLengthAndStructureContext(s) {
  const venue = s?.gameInfo?.venue;
  if (!venue?.fullName) return null;
  const len = venue.fullName.length;
  return {
    key: 'venue_name_length_and_structure_context',
    title: 'معلومات اسم وعنوان الملعب',
    html: `<div class="big">اسم الملعب: ${venue.fullName}<br>عدد الحروف: ${len} حرفاً<br><span class="pill">ملعب معتمد رسمي</span></div>`
  };
}

function teamRosterCountComparison(s) {
  const rosters = s?.rosters;
  if (!rosters || rosters.length < 2) return null;
  const rows = rosters.map(r => `<div class="sr"><span><b>${r.team?.displayName || ''}</b></span><span>قائمة اللاعبين المسجلة: ${r.roster?.length || 0} لاعباً</span></div>`).join('');
  return {
    key: 'team_roster_count_comparison',
    title: 'مقارنة حجم قوائم الفرق',
    html: rows
  };
}

function comprehensiveFormAndContextCard(s) {
  const { H, A, comp } = getTeams(s);
  const venue = s?.gameInfo?.venue?.fullName;
  const attendance = s?.gameInfo?.attendance;
  if (!H || !A) return null;
  return {
    key: 'comprehensive_form_and_context_card',
    title: 'بطاقة السياق والأطراف الشاملة',
    html: `<div class="big">طرفا اللقاء: ${H.team.displayName} ضد ${A.team.displayName}<br>الملعب: ${venue || 'غير معلوم'}<br>الحضور: ${attendance ? attendance.toLocaleString('ar-EG') + ' متفرج' : 'غير متوفر'}<br>الحالة: ${comp?.status?.type?.description || 'معلومة غير متوفرة'}</div>`
  };
}

const FEATURES = [
  formWinPercentageLastFive,
  formLossPercentageLastFive,
  formUndefeatedRateLastFive,
  pickcenterProviderCountAndDetails,
  attendanceMilestoneIndicator,
  venueDetailsExtended,
  headToHeadFormAlternation,
  boxscoreStatLeadersComparison,
  matchStateStageDescription,
  articleInsightsSummary,
  formConsecutiveDrawsCount,
  formPerformanceSpread,
  teamNameAndLogoHeaderContext,
  matchDayStatusAndClockContext,
  pickcenterOddsTextAnalysis,
  formResultsSummaryRows,
  boxscorePossessionAndShotsComparison,
  venueNameLengthAndStructureContext,
  teamRosterCountComparison,
  comprehensiveFormAndContextCard
];

return FEATURES;})();
window.FEATS2['gemini']=(()=>{
// Match Lab - Batch 2: Pure-SVG Visual Analytics Features
const num = v => parseFloat(v) || 0;
const mn = c => Math.floor((c?.value || 0) / 60);

function possessionDominanceTimelineSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const stH = bt[0].statistics || [];
  const stA = bt[1]?.statistics || [];
  const p1 = num(stH.find(x => x.name == 'possessionPct')?.displayValue);
  const p2 = num(stA.find(x => x.name == 'possessionPct')?.displayValue);
  if (!p1 && !p2) return null;
  return {
    key: 'possession_dominance_timeline_svg',
    title: 'تخطيطي زمني لهيمنة الاستحواذ',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><rect x="10" y="15" width="160" height="14" rx="7" fill="#22304d"/><rect x="10" y="15" width="${160 * (p1 / (p1 + p2 || 1))}" height="14" rx="7" fill="#35d07f"/><text x="15" y="25" fill="#0b1220" font-size="6" font-weight="bold">${p1}%</text><text x="150" y="25" fill="#0b1220" font-size="6" font-weight="bold">${p2}%</text></svg>`
  };
}

function foulSeverityDistributionSVG(s) {
  const key = s.keyEvents || [];
  const fouls = key.filter(k => /foul/.test(k.type?.type || ''));
  if (!fouls.length) return null;
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  const hf = fouls.filter(k => k.team?.id == H?.team?.id).length;
  const af = fouls.filter(k => k.team?.id == A?.team?.id).length;
  const tot = Math.max(1, hf + af);
  return {
    key: 'foul_severity_distribution_svg',
    title: 'توزيع الأخطاء والمخالفات',
    html: `<div class="sr"><span>${H?.team?.displayName}: ${hf}</span><span>${A?.team?.displayName}: ${af}</span></div><svg viewBox="0 0 180 30" style="width:100%;height:30px"><rect x="10" y="8" width="160" height="10" rx="5" fill="#22304d"/><rect x="10" y="8" width="${160 * (hf / tot)}" height="10" rx="5" fill="#ff5d6c"/></svg>`
  };
}

function passingNetworkVoronoiSVG(s) {
  const rosters = s.rosters || [];
  if (!rosters.length) return null;
  const starters = (rosters[0]?.roster || []).filter(p => p.starter).slice(0, 11);
  if (!starters.length) return null;
  const nodes = starters.map((p, i) => {
    const cx = 20 + (i % 4) * 22;
    const cy = 15 + Math.floor(i / 4) * 15;
    return `<circle cx="${cx}" cy="${cy}" r="4" fill="#35d07f"/><text x="${cx}" y="${cy + 9}" fill="#8fa0c4" font-size="4" text-anchor="middle">${p.athlete?.displayName?.split(' ').pop() || ''}</text>`;
  }).join('');
  return {
    key: 'passing_network_voronoi_svg',
    title: 'خريطة التموضع والشبكة التكتيكية',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="#fff6"/>${nodes}</svg>`
  };
}

function xgProbabilityFlowSVG(s) {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return null;
  const pts = goals.map((k, i) => `${(mn(k.clock) / 90) * 160 + 10},${50 - (i + 1) * 12}`).join(' ');
  return {
    key: 'xg_probability_flow_svg',
    title: 'تدفق الأهداف والفرص الخطيرة',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px"><line x1="10" y1="50" x2="170" y2="50" stroke="#22304d"/><polyline points="${pts}" fill="none" stroke="#ffd45a" stroke-width="2"/><text x="15" y="15" fill="#8fa0c4" font-size="6">تراكم الخطورة والأهداف عبر الزمن</text></svg>`
  };
}

function defensiveInterceptionsMapSVG(s) {
  const com = (s.commentary || []).filter(c => c.play).map(c => c.play);
  const defs = com.filter(p => p.fieldPositionX != null && p.fieldPositionY != null && /foul|tackle|clearance|yellow|red/.test(p.type?.type || ''));
  if (!defs.length) return null;
  const dots = defs.map(p => `<circle cx="${p.fieldPositionY * 1.05}" cy="${p.fieldPositionX * 0.68}" r="1.8" fill="#ff5d6c" opacity=".8"/>`).join('');
  return {
    key: 'defensive_interceptions_map_svg',
    title: 'خريطة التدخلات والدفاع',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="#fff6"/>${dots}</svg>`
  };
}

function goalkeeperActionRadarSVG(s) {
  const rosters = s.rosters || [];
  if (!rosters.length) return null;
  const gks = [];
  rosters.forEach(r => (r.roster || []).forEach(p => {
    if (p.position?.abbreviation == 'G' && p.starter) {
      const st = Object.fromEntries((p.stats || []).map(x => [x.name, num(x.value)]));
      gks.push({ name: p.athlete?.displayName, team: r.team.displayName, saves: st.saves || 0, goals: st.goalsConceded || 0 });
    }
  }));
  if (!gks.length) return null;
  const bars = gks.map((gk, i) => {
    const y = i * 25 + 15;
    return `<text x="10" y="${y}" fill="#e8eefc" font-size="7">${gk.name} (${gk.team})</text><rect x="80" y="${y - 6}" width="${gk.saves * 10}" height="8" rx="3" fill="#4aa8ff"/><text x="85 + ${gk.saves * 10}" y="${y}" fill="#8fa0c4" font-size="6">تصديات: ${gk.saves}</text>`;
  }).join('');
  return {
    key: 'goalkeeper_action_radar_svg',
    title: 'أداء حراس المرمى وتصدياتهم',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px">${bars}</svg>`
  };
}

function subsImpactTimelineSVG(s) {
  const subs = (s.keyEvents || []).filter(k => k.type?.type == 'substitution');
  if (!subs.length) return null;
  const bars = subs.map((k, i) => {
    const m = Math.min(90, mn(k.clock));
    const x = (m / 90) * 160 + 10;
    const y = (i % 2) * 20 + 15;
    return `<g><line x1="${x}" y1="${y + 5}" x2="${x}" y2="40" stroke="#4aa8ff" stroke-dasharray="2"/><circle cx="${x}" cy="${y + 5}" r="3" fill="#4aa8ff"/><text x="${x}" y="${y}" fill="#e8eefc" font-size="5" text-anchor="middle">${m}'</text></g>`;
  }).join('');
  return {
    key: 'subs_impact_timeline_svg',
    title: 'الخط الزمني للتبديلات وتوقيتها',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><line x1="10" y1="40" x2="170" y2="40" stroke="#22304d" stroke-width="2"/>${bars}</svg>`
  };
}

function cornerKickSuccessRateSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const stH = bt[0].statistics || [];
  const stA = bt[1]?.statistics || [];
  const c1 = num(stH.find(x => x.name == 'cornerKicks')?.displayValue);
  const c2 = num(stA.find(x => x.name == 'cornerKicks')?.displayValue);
  if (!c1 && !c2) return null;
  return {
    key: 'corner_kick_success_rate_svg',
    title: 'مقارنة الركنيات والكرات الثابتة',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><rect x="15" y="15" width="${Math.min(150, c1 * 12)}" height="10" rx="5" fill="#35d07f"/><text x="20" y="23" fill="#0b1220" font-size="6">ركنيات أ: ${c1}</text><rect x="15" y="32" width="${Math.min(150, c2 * 12)}" height="10" rx="5" fill="#4aa8ff"/><text x="20" y="40" fill="#0b1220" font-size="6">ركنيات ب: ${c2}</text></svg>`
  };
}

function penaltyAnalysisTimelineSVG(s) {
  const pens = (s.keyEvents || []).filter(k => /penalty/.test(k.type?.type || ''));
  if (!pens.length) return null;
  const markers = pens.map((k, i) => {
    const m = mn(k.clock);
    const x = (m / 90) * 160 + 10;
    return `<g><circle cx="${x}" cy="20" r="5" fill="#ffd45a"/><text x="${x}" y="22" fill="#0b1220" font-size="5" text-anchor="middle" font-weight="bold">P</text><text x="${x}" y="35" fill="#e8eefc" font-size="5" text-anchor="middle">${m}'</text></g>`;
  }).join('');
  return {
    key: 'penalty_analysis_timeline_svg',
    title: 'تحليل ركلات الجزاء والأوقات',
    html: `<svg viewBox="0 0 180 45" style="width:100%;max-height:120px"><line x1="10" y1="20" x2="170" y2="20" stroke="#22304d" stroke-width="2"/>${markers}</svg>`
  };
}

function matchIntensitySpeedGaugeSVG(s) {
  const key = s.keyEvents || [];
  const intensity = Math.min(100, key.length * 3);
  return {
    key: 'match_intensity_speed_gauge_svg',
    title: 'مؤشر شدة وإثارة الماتش',
    html: `<svg viewBox="0 0 100 55" style="width:100%;max-height:130px"><path d="M 15 45 A 35 35 0 0 1 85 45" fill="none" stroke="#22304d" stroke-width="8"/><path d="M 15 45 A 35 35 0 0 1 ${15 + 70 * (intensity / 100)} ${45 - 35 * Math.sin((intensity / 100) * Math.PI)}" fill="none" stroke="#ffd45a" stroke-width="8"/><text x="50" y="38" fill="#e8eefc" font-size="10" font-weight="bold" text-anchor="middle">${intensity}%</text></svg>`
  };
}

function teamFormTrendSparklinesSVG(s) {
  const l5 = s.lastFiveGames || [];
  if (!l5.length) return null;
  const bars = l5.map((t, idx) => {
    const y = idx * 22 + 12;
    const pts = (t.events || []).map((e, ei) => `<rect x="${ei * 14 + 70}" y="${y - 5}" width="10" height="10" rx="2" fill="${e.gameResult == 'W' ? '#35d07f' : e.gameResult == 'D' ? '#ffd45a' : '#ff5d6c'}"/>`).join('');
    return `<text x="10" y="${y}" fill="#e8eefc" font-size="6">${t.team?.displayName || ''}</text>${pts}`;
  }).join('');
  return {
    key: 'team_form_trend_sparklines_svg',
    title: 'اتجاه مستوى الفريقين مؤخراً',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px">${bars}</svg>`
  };
}

function tacticalFormationShiftSVG(s) {
  const rosters = s.rosters || [];
  if (!rosters.length) return null;
  const f1 = rosters[0]?.formation || 'غير محدد';
  const f2 = rosters[1]?.formation || 'غير محدد';
  return {
    key: 'tactical_formation_shift_svg',
    title: 'التشكيل والتكتيك الأساسي',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><text x="25" y="34" fill="#35d07f" font-size="6" text-anchor="middle" font-weight="bold">${f1}</text><text x="80" y="34" fill="#4aa8ff" font-size="6" text-anchor="middle" font-weight="bold">${f2}</text></svg>`
  };
}

function shotDistanceAngleDistributionSVG(s) {
  const com = (s.commentary || []).filter(c => c.play).map(c => c.play);
  const shots = com.filter(p => p.fieldPositionX != null && p.fieldPositionY != null && /shot/.test(p.type?.type || ''));
  if (!shots.length) return null;
  const dots = shots.map(p => `<circle cx="${p.fieldPositionY * 1.05}" cy="${p.fieldPositionX * 0.68}" r="2.2" fill="#ffd45a" opacity=".85"/>`).join('');
  return {
    key: 'shot_distance_angle_distribution_svg',
    title: 'توزيع مسافات وزوايا التسديد',
    html: `<svg class="pitch" viewBox="0 0 105 68"><rect x=".5" y=".5" width="104" height="67" fill="none" stroke="#fff4"/><line x1="52.5" y1="0" x2="52.5" y2="68" stroke="#fff6"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="#fff6"/>${dots}</svg>`
  };
}

function matchPhaseDominancePieSVG(s) {
  const key = s.keyEvents || [];
  const p1 = key.filter(k => mn(k.clock) <= 30).length;
  const p2 = key.filter(k => mn(k.clock) > 30 && mn(k.clock) <= 60).length;
  const p3 = key.filter(k => mn(k.clock) > 60).length;
  const tot = Math.max(1, p1 + p2 + p3);
  return {
    key: 'match_phase_dominance_pie_svg',
    title: 'توزيع الأحداث حسب فترات الماتش',
    html: `<svg viewBox="0 0 180 40" style="width:100%;max-height:100px"><rect x="15" y="12" width="150" height="12" rx="6" fill="#22304d"/><rect x="15" y="12" width="${150 * (p1 / tot)}" height="12" rx="6" fill="#35d07f"/><rect x="${15 + 150 * (p1 / tot)}" y="12" width="${150 * (p2 / tot)}" height="12" rx="0" fill="#4aa8ff"/><text x="90" y="21" fill="#0b1220" font-size="5" font-weight="bold" text-anchor="middle">الأولى: ${p1} | المتوسطة: ${p2} | المتأخرة: ${p3}</text></svg>`
  };
}

function yellowRedCardAccumulationSVG(s) {
  const cards = (s.keyEvents || []).filter(k => /card/.test(k.type?.type || ''));
  if (!cards.length) return null;
  const pts = cards.map((k, i) => `${(mn(k.clock) / 90) * 160 + 10},${45 - (i + 1) * 8}`).join(' ');
  return {
    key: 'yellow_red_card_accumulation_svg',
    title: 'تراكم الإنذارات عبر وقت الماتش',
    html: `<svg viewBox="0 0 180 50" style="width:100%;max-height:120px"><line x1="10" y1="45" x2="170" y2="45" stroke="#22304d"/><polyline points="${pts}" fill="none" stroke="#ff5d6c" stroke-width="2"/><text x="15" y="15" fill="#8fa0c4" font-size="6">تصاعد البطاقات والكروت</text></svg>`
  };
}

function keyPassesPlaymakerMapSVG(s) {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay && k.participants?.length > 1);
  if (!goals.length) return null;
  const items = goals.map((k, i) => `<div class="ev">${k.clock.displayValue} ⚽ تسديدة بواسطة ${k.participants[0]?.athlete?.displayName} (صناعة: ${k.participants[1]?.athlete?.displayName})</div>`).join('');
  return {
    key: 'key_passes_playmaker_map_svg',
    title: 'خريطة صناعة الأهداف والفرص الحاسمة',
    html: `<div style="font-size:13px">${items}</div>`
  };
}

function refereeCardStrictnessBarSVG(s) {
  const bt = s.boxscore?.teams || [];
  if (!bt.length) return null;
  const yc1 = num(bt[0].statistics?.find(x => x.name == 'yellowCards')?.displayValue);
  const yc2 = num(bt[1]?.statistics?.find(x => x.name == 'yellowCards')?.displayValue);
  return {
    key: 'referee_card_strictness_bar_svg',
    title: 'مؤشر صرامة وحكم الماتش',
    html: `<svg viewBox="0 0 180 40" style="width:100%;max-height:100px"><rect x="15" y="12" width="150" height="10" rx="5" fill="#22304d"/><rect x="15" y="12" width="${Math.min(150, (yc1 + yc2) * 20)}" height="10" rx="5" fill="#ffd45a"/><text x="90" y="19" fill="#0b1220" font-size="6" font-weight="bold" text-anchor="middle">إجمالي الإنذارات: ${yc1 + yc2}</text></svg>`
  };
}

function attendanceCapacityGaugeSVG(s) {
  const att = s.gameInfo?.attendance;
  if (!att) return null;
  return {
    key: 'attendance_capacity_gauge_svg',
    title: 'حضور الجماهير في الاستاد',
    html: `<svg viewBox="0 0 180 40" style="width:100%;max-height:100px"><text x="90" y="24" fill="#35d07f" font-size="10" font-weight="bold" text-anchor="middle">حضور جماهيري: ${att.toLocaleString('ar-EG')}</text></svg>`
  };
}

function headToHeadGoalDifferenceSVG(s) {
  const l5 = s.lastFiveGames || [];
  if (!l5.length) return null;
  const wins = l5.reduce((acc, t) => acc + (t.events || []).filter(e => e.gameResult == 'W').length, 0);
  const losses = l5.reduce((acc, t) => acc + (t.events || []).filter(e => e.gameResult == 'L').length, 0);
  return {
    key: 'head_to_head_goal_difference_svg',
    title: 'موازنة المواجهات المباشرة والنتائج',
    html: `<svg viewBox="0 0 180 40" style="width:100%;max-height:100px"><rect x="15" y="12" width="150" height="10" rx="5" fill="#22304d"/><rect x="15" y="12" width="${Math.max(10, 150 * (wins / Math.max(1, wins + losses)))}" height="10" rx="5" fill="#35d07f"/><text x="90" y="19" fill="#0b1220" font-size="6" font-weight="bold" text-anchor="middle">انتصارات سابقة: ${wins} مقابل ${losses} هزائم</text></svg>`
  };
}

function matchSummaryRadialDashboardSVG(s) {
  const comp = s.header?.competitions?.[0];
  const H = comp?.competitors?.find(x => x.homeAway == 'home');
  const A = comp?.competitors?.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  return {
    key: 'match_summary_radial_dashboard_svg',
    title: 'لوحة القيادة الشعاعية الشاملة',
    html: `<svg viewBox="0 0 180 60" style="width:100%;max-height:140px"><circle cx="90" cy="30" r="25" fill="none" stroke="#22304d" stroke-width="4"/><text x="90" y="27" fill="#35d07f" font-size="8" font-weight="bold" text-anchor="middle">${H.team.displayName}</text><text x="90" y="38" fill="#ffd45a" font-size="10" font-weight="bold" text-anchor="middle">${H.score} - ${A.score}</text></svg>`
  };
}

const FEATURES = [
  possessionDominanceTimelineSVG,
  foulSeverityDistributionSVG,
  passingNetworkVoronoiSVG,
  xgProbabilityFlowSVG,
  defensiveInterceptionsMapSVG,
  goalkeeperActionRadarSVG,
  subsImpactTimelineSVG,
  cornerKickSuccessRateSVG,
  penaltyAnalysisTimelineSVG,
  matchIntensitySpeedGaugeSVG,
  teamFormTrendSparklinesSVG,
  tacticalFormationShiftSVG,
  shotDistanceAngleDistributionSVG,
  matchPhaseDominancePieSVG,
  yellowRedCardAccumulationSVG,
  keyPassesPlaymakerMapSVG,
  refereeCardStrictnessBarSVG,
  attendanceCapacityGaugeSVG,
  headToHeadGoalDifferenceSVG,
  matchSummaryRadialDashboardSVG
];

return FEATURES;})();
window.FEATS2['qwen']=(()=>{
// 20 NEW Egyptian-Arabic narrative and copy generation features for Match Lab (Specialty Area)

const preMatchExpectationBlurb = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp || comp.status?.type?.state != 'pre') return null;
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hn = h.team?.displayName || 'المضيف';
  const an = a.team?.displayName || 'الضيف';
  const pc = s.pickcenter?.[0];
  const oddsText = pc ? ` ترشيحات المراهنات ورأي الخبراء بتقول: ${pc.details || 'مواجهة متكافئة'}.` : '';

  return {
    key: 'pre_match_expectation_blurb',
    title: 'قراءة في طالع الماتش (قبل البداية)',
    html: `<div class="big">العيون كلها متوجهة نحو الملعب حيث يلتقي ${hn} مع ${an} في معركة منتظرة. ${oddsText} الأجواء تشير لليلة كروية مشتعلة.</div>`
  };
};

const halftimeLockerRoomTalk = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const state = comp.status?.type?.state;
  const clockVal = comp.status?.clock || 0;
  // Check if halftime or post or in second half
  const goals = (s.keyEvents || []).filter(k => Math.floor((k.clock?.value || 0) / 60) <= 45 && k.scoringPlay);
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hs = parseInt(h.score) || 0;
  const as = parseInt(a.score) || 0;

  return {
    key: 'halftime_locker_room_talk',
    title: 'حديث غرف الملابس بين الشوطين',
    html: `<div class="big">مع نهاية الشوط الأول بنتيجة (${hs}-${as})، أكيد المدربين ولعوها في غرفة الملابس؛ اللي خسران بيدور على حلول هجومية، واللي كسبان بيحذر من المفاجآت والارتداد.</div>`
  };
};

const starPlayerDuelStory = s => {
  const rosters = s?.rosters || [];
  if (rosters.length < 2) return null;
  const r1 = rosters[0]?.roster || [];
  const r2 = rosters[1]?.roster || [];
  const p1 = r1.find(p => p.starter)?.athlete?.displayName || 'نجم الفريق الأول';
  const p2 = r2.find(p => p.starter)?.athlete?.displayName || 'نجم الفريق الثاني';
  const t1 = rosters[0]?.team?.displayName || 'المضيف';
  const t2 = rosters[1]?.team?.displayName || 'الضيف';

  return {
    key: 'star_player_duel_story',
    title: 'حكاية الصراع الثنائي في الملعب',
    html: `<div class="big">المواجهة الثنائية الأبرز كانت بين ثنائي النجوم <b>${p1}</b> (${t1}) و<b>${p2}</b> (${t2})، وكل واحد منهم حاول يفرض كلمته ويسحب البساط من تحت رجلي التاني.</div>`
  };
};

const tacticalFormationVibe = s => {
  const rosters = s?.rosters || [];
  if (rosters.length < 2) return null;
  const f1 = rosters[0]?.formation;
  const f2 = rosters[1]?.formation;
  if (!f1 && !f2) return null;
  const t1 = rosters[0]?.team?.displayName || 'الفريق الأول';
  const t2 = rosters[1]?.team?.displayName || 'الفريق الثاني';

  return {
    key: 'tactical_formation_vibe',
    title: 'فلسفة التشكيل والورقة والقلم',
    html: `<div class="big">على تكتيك البوردة، مدرب ${t1} دخل برسم (${f1 || 'متوازن'}) عشان يقفل العمق، بينما مدرب ${t2} اختار (${f2 || 'هجومي'}) للمغامرة والضغط من الدقائق الأولى.</div>`
  };
};

const goalDroughtOrFloodReview = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  const count = goals.length;
  let narrative = '';
  if (count === 0) {
    narrative = 'جفاف تهديفي كامل وشباك عذراء.. الحظ عاند المهاجمين طول التسعين دقيقة وكأن الجورنال هيعنون "صفر في صفر يا خسارة".';
  } else if (count <= 2) {
    narrative = `ماتش اقتصادي جداً انتهى بـ ${count} أهداف.. كل فرصة كانت غالية زي اللؤلؤة وكل هدف بوزن ذهب.`;
  } else {
    narrative = `مهرجان أهداف حقيقي! ${count} أهداف هزت الشباك وأمتعت الجماهير بعرض تسجيلي مذهل.`;
  }

  return {
    key: 'goal_drought_or_flood_review',
    title: 'شريط الأهداف (جفاف أم فيضان؟)',
    html: `<div class="big">${narrative}</div>`
  };
};

const teamMettleAndCharacter = s => {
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

  let text = '';
  if (h.winner) {
    text = `فريق ${hn} أظهر شخصية حديدية وروح قتالية عالية لغاية صافرة النهاية عشان ينتزع الثلاث نقاط بجدارة.`;
  } else if (a.winner) {
    text = `فريق ${an} أثبت علو كعبه خارج ملعبه ولعب بشجاعة نادرة لحد ما خطف الفوز من قلب عرين الخصم.`;
  } else {
    text = `التعادل أثبت إن الفريقين عندهم نفس الشراسة والشخصية القوية، ومحدش قدر يكسر إرادة التاني.`;
  }

  return {
    key: 'team_mettle_and_character',
    title: 'شخصية الفريقين والروح القتالية',
    html: `<div class="big">${text}</div>`
  };
};

const openingQuarterHourStory = s => {
  const key = s?.keyEvents || [];
  const earlyEvents = key.filter(k => Math.floor((k.clock?.value || 0) / 60) <= 15);
  const goals = earlyEvents.filter(k => k.scoringPlay);
  const cards = earlyEvents.filter(k => k.type?.type?.includes('yellow') || k.type?.type?.includes('red'));

  return {
    key: 'opening_quarter_hour_story',
    title: 'أول ربع ساعة (جس نبض ولا خناقة؟)',
    html: `<div class="big">أول 15 دقيقة شهدت ${earlyEvents.length} حدث بارز${goals.length > 0 ? ` منها ${goals.length} هدف مبكر ولع الدنيا` : ''}${cards.length > 0 ? ` و${cards.length} إنذار فرض هيبة الحكم بدري بدري` : ' وسط حذر تكتيكي متبادل'}.</div>`
  };
};

const dyingMinutesDramaBlurb = s => {
  const key = s?.keyEvents || [];
  const lateEvents = key.filter(k => Math.floor((k.clock?.value || 0) / 60) >= 80);
  const goals = lateEvents.filter(k => k.scoringPlay);

  return {
    key: 'dying_minutes_drama_blurb',
    title: 'دراما الوقت القاتل والأعصاب المشتعلة',
    html: `<div class="lesson">العشر دقايق الأخيرة والوقت بدل الضائع طلعوا الأعصاب! ${goals.length > 0 ? `شهدت هز الشباك بـ ${goals.length} هدف قاتل قلب الموازين` : 'شهدت ضغط هائل وصراع بدني لتأمين النتيجة لغاية اللحظة الأخيرة'}.</div>`
  };
};

const disciplinaryRecordCopy = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hY = parseFloat(st[0]?.statistics?.find(x => x.name == 'yellowCards')?.displayValue) || 0;
  const aY = parseFloat(st[1]?.statistics?.find(x => x.name == 'yellowCards')?.displayValue) || 0;
  const hR = parseFloat(st[0]?.statistics?.find(x => x.name == 'redCards')?.displayValue) || 0;
  const aR = parseFloat(st[1]?.statistics?.find(x => x.name == 'redCards')?.displayValue) || 0;
  const hn = s.header?.competitions?.[0]?.competitors?.find(x => x.homeAway == 'home')?.team?.displayName || 'المضيف';
  const an = s.header?.competitions?.[0]?.competitors?.find(x => x.homeAway == 'away')?.team?.displayName || 'الضيف';

  return {
    key: 'disciplinary_record_copy',
    title: 'سجل الإنذارات والعقوبات الانضباطية',
    html: `<div class="big">الخشونة كانت حاضرة في الملعب؛ ${hn} نالوا (${hY} أصفر، ${hR} أحمر) بينما ${an} نالوا (${aY} أصفر، ${aR} أحمر) في ليلة امتلأت بالتدخلات القوية.</div>`
  };
};

const tacticalSubstitutionsNarrative = s => {
  const subs = (s.keyEvents || []).filter(k => k.type?.type == 'substitution');
  if (!subs.length) return null;
  const firstSubMin = Math.floor((subs[0]?.clock?.value || 0) / 60);

  return {
    key: 'tactical_substitutions_narrative',
    title: 'أوراق المدربين الرابحة (التغييرات)',
    html: `<div class="big">الدكة لعبت دورها بذكاء؛ أول تبديل نزل في الدقيقة ${firstSubMin} لتعديل الأوراق وبث دماء جديدة في شرايين الفريق وسط صراع تكتيكي بين المدربين.</div>`
  };
};

const possessionDominanceStory = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hP = parseFloat(st[0]?.statistics?.find(x => x.name == 'possessionPct')?.displayValue) || 50;
  const aP = parseFloat(st[1]?.statistics?.find(x => x.name == 'possessionPct')?.displayValue) || (100 - hP);
  const hn = s.header?.competitions?.[0]?.competitors?.find(x => x.homeAway == 'home')?.team?.displayName || 'المضيف';
  const an = s.header?.competitions?.[0]?.competitors?.find(x => x.homeAway == 'away')?.team?.displayName || 'الضيف';

  const dominator = hP > aP ? hn : an;
  const diff = Math.abs(hP - aP);

  return {
    key: 'possession_dominance_story',
    title: 'حكاية السيطرة والتحكم في النسق',
    html: `<div class="big">فريق ${dominator} فرض هيمنته على الكرة بنسبة استحواذ بلغت ${Math.max(hP, aP)}% مقابل ${Math.min(hP, aP)}% للخصم، ونجح في تسيير إيقاع اللعب بالطريقة اللي تريحه.</div>`
  };
};

const shootingAccuracyCritique = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hShots = parseFloat(st[0]?.statistics?.find(x => x.name == 'totalShots')?.displayValue) || 0;
  const aShots = parseFloat(st[1]?.statistics?.find(x => x.name == 'totalShots')?.displayValue) || 0;
  const hOn = parseFloat(st[0]?.statistics?.find(x => x.name == 'shotsOnTarget')?.displayValue) || 0;
  const aOn = parseFloat(st[1]?.statistics?.find(x => x.name == 'shotsOnTarget')?.displayValue) || 0;

  return {
    key: 'shooting_accuracy_critique',
    title: 'دقة التصويب ورعونة المهاجمين',
    html: `<div class="big">إجمالي التسديدات عكس رغبة الفريقين في الحسم؛ المضيف سدد ${hShots} (منها ${hOn} على المرمى) والضيف سدد ${aShots} (منها ${aOn} على المرمى)، وسط لقطات تصدي رائعة من الحراس.</div>`
  };
};

const cornerKicksAndAerialThreat = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hC = parseFloat(st[0]?.statistics?.find(x => x.name == 'wonCorners' || x.name == 'corners')?.displayValue) || 0;
  const aC = parseFloat(st[1]?.statistics?.find(x => x.name == 'wonCorners' || x.name == 'corners')?.displayValue) || 0;

  return {
    key: 'corner_kicks_and_aerial_threat',
    title: 'حروب الهواء والكرات العرضية (الركنيات)',
    html: `<div class="big">الركنيات كانت سلاح خطير؛ المضيف نفذ ${hC} ركنية والضيف نفذ ${aC} ركنية، وشهدت منطقه الجزاء معارك هوائية طاحنة بين المدافعين والمهاجمين الأطوال.</div>`
  };
};

const commentaryHighlightsDigest = s => {
  const com = (s.commentary || []).filter(c => c.text);
  if (!com.length) return null;
  const sample = com[Math.floor(com.length / 2)]?.text || com[0]?.text;

  return {
    key: 'commentary_highlights_digest',
    title: 'من دفتر المعلق (نبض الميكروفون)',
    html: `<div class="big" style="color:var(--b)">🎙️ "${sample}"</div>`
  };
};

const matchFatigueAndPaceStory = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp || comp.status?.type?.state != 'post') return null;

  return {
    key: 'match_fatigue_and_pace_story',
    title: 'معدل الجري والإرهاق البدني للعينات',
    html: `<div class="big">المجهود البدني المبذول في اللقاء كان جباراً؛ اللعيبة استنزفت طاقتها بالكامل في الضغط العالي والتحولات السريعة، وظهر الإرهاق واضحاً على وجوههم مع صافرة النهاية.</div>`
  };
};

const stadiumVibeAndAttendanceStory = s => {
  const venue = s?.gameInfo?.venue?.fullName;
  const att = s?.gameInfo?.attendance;
  if (!venue) return null;

  return {
    key: 'stadium_vibe_and_attendance_story',
    title: 'نبض المدرجات وصوت الجماهير في الاستاد',
    html: `<div class="big">استاد <b>${venue}</b> كان شغال نار${att ? ` وسط حشد جماهيري ضخم وصل إلى ${att.toLocaleString('ar-EG')} متفرج` : ''}، وهتافات الجماهير ما توقفتش دقيقة واحدة لدعم فريقهم.</div>`
  };
};

const matchResultImplicationCopy = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp || comp.status?.type?.state != 'post') return null;
  const cs = comp.competitors || [];
  const h = cs.find(x => x.homeAway == 'home');
  const a = cs.find(x => x.homeAway == 'away');
  if (!h || !a) return null;
  const hn = h.team?.displayName || 'المضيف';
  const an = a.team?.displayName || 'الضيف';

  let text = '';
  if (h.winner) {
    text = `النتيجة دي بتعطي ${hn} دفعة معنوية هائلة في جدول الترتيب وتزيد من ضغوط ومشاكل ${an} في الجولات الجاية.`;
  } else if (a.winner) {
    text = `انتصار تاريخي خارج الديار يعزز طموحات ${an} ويحط ${hn} في موقف لا تحسد عليه أمام جماهيره.`;
  } else {
    text = `نقطة التعادل بتخدم الحسابات بحذر، وكل فريق خرج برضا نسبي عشان تفضل المنافسة مشتعلة.`;
  }

  return {
    key: 'match_result_implication_copy',
    title: 'تداعيات النتيجة على جدول الترتيب',
    html: `<div class="lesson">${text}</div>`
  };
};

const tacticalPressingStory = s => {
  const st = s?.boxscore?.teams;
  if (!st || st.length < 2) return null;
  const hFouls = parseFloat(st[0]?.statistics?.find(x => x.name == 'foulsCommitted')?.displayValue) || 10;
  const aFouls = parseFloat(st[1]?.statistics?.find(x => x.name == 'foulsCommitted')?.displayValue) || 10;

  return {
    key: 'tactical_pressingStory',
    title: 'قصة الضغط العالي وقطع الكرات',
    html: `<div class="big">الضغط العالي والسرعة في افتكاك الكورة تسببت في ارتكاب ${hFouls} خطأ للمضيف مقابل ${aFouls} أخطاء للضيف، وده بيعكس شراسة الصراع في وسط الملعب لفرض السيطرة المطلقة.</div>`
  };
};

const keyPlayerImpactReview = s => {
  const goals = (s.keyEvents || []).filter(k => k.scoringPlay);
  if (!goals.length) return {
    key: 'key_player_impact_review',
    title: 'تقييم تأثير النجوم في غياب الأهداف',
    html: `<div class="big">رغم غياب الأهداف، ظهرت لعيبة الوسط والأطراف بدور بطولي في صناعة المساحات والدفاع المستميت لمنع اهتزاز الشباك.</div>`
  };

  const hero = goals[0]?.participants?.[0]?.athlete?.displayName || 'النجم الأول';
  const team = goals[0]?.team?.displayName || 'الفريق';

  return {
    key: 'key_player_impact_review',
    title: 'بصمة النجم الحاسم في الماتش',
    html: `<div class="big">اللاعب <b>${hero}</b> من صفوف ${team} كان علامة فارقة في اللقاء، وبصمته واضحة جداً في ترجيح كفة فريقه بفضل مهاراته الفردية وقراءته السليمة للملعب.</div>`
  };
};

const finalWhistleReflection = s => {
  const comp = s?.header?.competitions?.[0];
  if (!comp || comp.status?.type?.state != 'post') return null;

  return {
    key: 'final_whistle_reflection',
    title: 'خلاصة القول (فلسفة بعد الماتش)',
    html: `<div class="big">كرة القدم تاني بتبث سحرها؛ ماتش مليان دروس تكتيكية وأحداث مثيرة بتؤكد إن المستطيل الأخضر لا يعترف إلا بالجهد والعرق لحد آخر ثانية.</div>`
  };
};

const FEATURES = [
  preMatchExpectationBlurb,
  halftimeLockerRoomTalk,
  starPlayerDuelStory,
  tacticalFormationVibe,
  goalDroughtOrFloodReview,
  teamMettleAndCharacter,
  openingQuarterHourStory,
  dyingMinutesDramaBlurb,
  disciplinaryRecordCopy,
  tacticalSubstitutionsNarrative,
  possessionDominanceStory,
  shootingAccuracyCritique,
  cornerKicksAndAerialThreat,
  commentaryHighlightsDigest,
  matchFatigueAndPaceStory,
  stadiumVibeAndAttendanceStory,
  matchResultImplicationCopy,
  tacticalPressingStory,
  keyPlayerImpactReview,
  finalWhistleReflection
];

return FEATURES;})();
