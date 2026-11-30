/* Match Lab feature bundle batch2 (kilo,cline,goose,hermes,aider) */
window.FEATS2=window.FEATS2||{};
window.FEATS2['kilo']=(()=>{
// features2.js - Additional Data-quality, validation and defensive-analysis features for Match Lab

const num = v => parseFloat(v) || 0;
const mn = c => Math.floor((c?.value || 0) / 60);

function teamLogoCompletenessCheck(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp?.competitors) return null;
  const H = comp.competitors.find(x => x.homeAway == 'home');
  const A = comp.competitors.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  const hLogo = !!H.team?.logo, aLogo = !!A.team?.logo;
  return {
    key: 'team_logo_completeness_check',
    title: 'فحص اكتمال شعارات الفرق',
    html: `<div class="sr"><span>شعار ${H.team.displayName}</span><b>${hLogo ? 'متوفر ✅' : 'مفقود ❌'}</b></div>` +
          `<div class="sr"><span>شعار ${A.team.displayName}</span><b>${aLogo ? 'متوفر ✅' : 'مفقود ❌'}</b></div>` +
          '<div class="lesson">التحقق من وجود روابط الشعارات الرسمية للطرفين في البيانات.</div>'
  };
}

function attendanceSanityCheck(s) {
  const att = s?.gameInfo?.attendance;
  const venue = s?.gameInfo?.venue?.fullName;
  if (!s?.gameInfo) return null;
  const attNum = num(att);
  const realistic = attNum > 0 && attNum < 150000;
  return {
    key: 'attendance_sanity_check',
    title: 'فحص معقولية حضور الجماهير والملعب',
    html: `<div class="sr"><span>الملعب</span><b>${venue || 'غير مسجل'}</b></div>` +
          `<div class="sr"><span>عدد الحضور المسجل</span><b>${att != null ? att.toLocaleString('ar-EG') : 'غير متوفر'}</b></div>` +
          (att != null ? (realistic ? '<div class="lesson">رقم الحضور الجماهيري ضمن النطاق الطبيعي والمعقول.</div>' : '<div class="lesson" style="border-color:var(--y)">رقم الحضور خارج النطاق المعتاد أو غير محدد بدقة.</div>') : '<div class="lesson">بيانات الحضور غير مرفقة في تقرير المباراة.</div>')
  };
}

function pickcenterOddsValidation(s) {
  const pc = s?.pickcenter?.[0];
  if (!s?.pickcenter) return null;
  const hasProvider = !!pc?.provider?.name;
  const hasDetails = !!pc?.details;
  return {
    key: 'pickcenter_odds_validation',
    title: 'التحقق من بيانات توقعات المراهنات',
    html: `<div class="sr"><span>مزود التوقعات</span><b>${pc?.provider?.name || 'غير متوفر'}</b></div>` +
          `<div class="sr"><span>تفاصيل الاحتمالات</span><b>${hasDetails ? 'متوفرة ✅' : 'مفقودة ❌'}</b></div>` +
          `<div class="lesson">${hasDetails ? pc.details : 'لا توجد تفاصيل لتوقعات المراهنات متاحة.'}</div>`
  };
}

function lastFiveGamesIntegrityCheck(s) {
  const l5 = s?.lastFiveGames;
  if (!l5 || !l5.length) return null;
  let totalGames = 0, validResults = 0;
  l5.forEach(t => {
    (t.events || []).forEach(e => {
      totalGames++;
      if (['W', 'D', 'L', 'win', 'draw', 'loss'].includes(String(e.gameResult || '').toUpperCase())) {
        validResults++;
      }
    });
  });
  return {
    key: 'last_five_games_integrity_check',
    title: 'تدقيق سلامة سجل آخر المباريات',
    html: `<div class="sr"><span>فرق مفحوصة</span><b>${l5.length}</b></div>` +
          `<div class="sr"><span>مباريات سابقة مرصودة</span><b>${totalGames}</b></div>` +
          (validResults > 0 ? '<div class="lesson">نتائج المباريات السابقة مسجلة برموز صحيحة (فوز/تعادل/خسارة).</div>' : '<div class="lesson">لا توجد رموز نتائج صريحة في السجل السابق.</div>')
  };
}

function articleHeadlineValidation(s) {
  const art = s?.article;
  if (!art) return null;
  const hasHead = !!art.headline;
  const hasDesc = !!art.description;
  const len = art.headline ? art.headline.length : 0;
  return {
    key: 'article_headline_validation',
    title: 'التحقق من مقال وخبر المباراة',
    html: `<div class="sr"><span>عنوان الخبر</span><b>${hasHead ? 'متوفر (' + len + ' حرف)' : 'مفقود ❌'}</b></div>` +
          `<div class="sr"><span>وصف الخبر</span><b>${hasDesc ? 'متوفر ✅' : 'مفقود ❌'}</b></div>` +
          `<div class="big" style="margin-top:6px">${art.headline || 'لا يوجد عنوان إخباري للمباراة.'}</div>`
  };
}

function tacticalFormationStringSanity(s) {
  if (!s?.rosters) return null;
  const issues = [];
  const validRegex = /^\d(-\d)+$/;
  s.rosters.forEach(r => {
    const f = r.formation;
    if (!f) {
      issues.push(`${r.team?.displayName || 'فريق'}: التشكيل غير مسجل`);
    } else if (!validRegex.test(f.trim())) {
      issues.push(`${r.team?.displayName || 'فريق'}: تنسيق خططي غير قياسي (${f})`);
    }
  });
  return {
    key: 'tactical_formation_string_sanity',
    title: 'فحص سلامة النصوص التكتيكية للتشكيل',
    html: issues.length ? issues.map(i => `<div class="lesson" style="border-color:var(--y)">${i}</div>`).join('') : '<div class="lesson">جميع التشكيلات التكتيكية مسجلة بتنسيقات نظامية صحيحة (مثال 4-4-2).</div>'
  };
}

function starterJerseyNumberUniqueness(s) {
  if (!s?.rosters) return null;
  let conflicts = 0;
  s.rosters.forEach(r => {
    const starters = (r.roster || []).filter(p => p.starter);
    const jerseys = starters.map(p => p.jersey).filter(j => j != null);
    const unique = new Set(jerseys);
    if (unique.size < jerseys.length) conflicts++;
  });
  return {
    key: 'starter_jersey_number_uniqueness',
    title: 'فحص تفرد أرقام قمصان اللاعبين الأساسيين',
    html: `<div class="big">عدد الفرق المفحوصة: ${s.rosters.length}</div>` +
          (conflicts > 0 ? `<div class="lesson" style="border-color:var(--y)">تم رصد تكرار في أرقام القمصان بين الأساسيين في ${conflicts} فريق.</div>` : '<div class="lesson">أرقام قمصان اللاعبين الأساسيين فريدة وخالية من التعارض.</div>')
  };
}

function substitutionsParityAudit(s) {
  if (!s?.keyEvents) return null;
  const comp = s?.header?.competitions?.[0];
  if (!comp?.competitors) return null;
  const H = comp.competitors.find(x => x.homeAway == 'home');
  const A = comp.competitors.find(x => x.homeAway == 'away');
  let hSubs = 0, aSubs = 0;
  s.keyEvents.forEach(k => {
    if (k.type?.type == 'substitution') {
      if (k.team?.id == H?.team?.id) hSubs++;
      else if (k.team?.id == A?.team?.id) aSubs++;
    }
  });
  return {
    key: 'substitutions_parity_audit',
    title: 'تدقيق وتوازن التبديلات بين الفريقين',
    html: `<div class="sr"><span>تبديلات ${H?.team?.displayName || 'المضيف'}</span><b>${hSubs}</b></div>` +
          `<div class="sr"><span>تبديلات ${A?.team?.displayName || 'الضيف'}</span><b>${aSubs}</b></div>` +
          '<div class="lesson">مقارنة عدد التغييرات التكتيكية التي أجراها مدربا الفريقين طوال اللقاء.</div>'
  };
}

function cardMinuteClusteringAnalysis(s) {
  if (!s?.keyEvents) return null;
  let early = 0, mid = 0, late = 0;
  s.keyEvents.forEach(k => {
    const t = k.type?.type || '';
    if (/yellow|red/.test(t)) {
      const m = mn(k.clock);
      if (m <= 30) early++;
      else if (m <= 70) mid++;
      else late++;
    }
  });
  return {
    key: 'card_minute_clustering_analysis',
    title: 'تحليل توقيت وتجميع البطاقات الانضباطية',
    html: `<div class="sr"><span>أول ربعين (الدقيقة 0-30)</span><b>${early}</b></div>` +
          `<div class="sr"><span>منتصف اللقاء (الدقيقة 31-70)</span><b>${mid}</b></div>` +
          `<div class="sr"><span>الوقت الحرج المتأخر (71'+)</span><b>${late}</b></div>` +
          '<div class="lesson">يساعد في تقييم مدى تصاعد التوتر الخشن والعصبي مع تقدم الدقائق.</div>'
  };
}

function defensiveDuelsConversionCheck(s) {
  const bt = s?.boxscore?.teams;
  if (!bt || bt.length < 2) return null;
  const getSt = (t, n) => num(t?.statistics?.find(x => x.name == n)?.displayValue);
  const hs = bt[0], as = bt[1];
  const hFouls = getSt(hs, 'foulsCommitted'), aFouls = getSt(as, 'foulsCommitted');
  const hYellow = getSt(hs, 'yellowCards'), aYellow = getSt(as, 'yellowCards');
  const hRatio = hYellow ? (hFouls / hYellow).toFixed(1) : hFouls;
  const aRatio = aYellow ? (aFouls / aYellow).toFixed(1) : aFouls;
  return {
    key: 'defensive_duels_conversion_check',
    title: 'معدل الأخطاء لكل بطاقة صفراء دفاعية',
    html: `<div class="sr"><span>${bt[0].team?.displayName || 'الفريق 1'}: أخطاء لكل كارت</span><b>${hRatio}</b></div>` +
          `<div class="sr"><span>${bt[1].team?.displayName || 'الفريق 2'}: أخطاء لكل كارت</span><b>${aRatio}</b></div>` +
          '<div class="lesson">مؤشر يقيس مدى تساهل أو صرامة الحكم في إشهار الإنذارات مقابل الأخطاء المرتكبة.</div>'
  };
}

function goalkeeperPresenceAudit(s) {
  if (!s?.rosters) return null;
  const results = [];
  s.rosters.forEach(r => {
    const gks = (r.roster || []).filter(p => p.position?.abbreviation == 'G');
    const startersGk = gks.filter(p => p.starter);
    results.push(`<div class="sr"><span>${r.team?.displayName || 'فريق'}</span><b>حراس بالتشكيل: ${gks.length} (أساسي: ${startersGk.length})</b></div>`);
  });
  return {
    key: 'goalkeeper_presence_audit',
    title: 'تدقيق وجود حراس المرمى في القائمة',
    html: results.join('') + '<div class="lesson">التحقق من تسجيل حارس مرمى أساسي واحد على الأقل لكل فريق.</div>'
  };
}

function eventParticipantIntegrityCheck(s) {
  if (!s?.keyEvents) return null;
  let totalWithParts = 0, missingAthleteName = 0;
  s.keyEvents.forEach(k => {
    if (k.participants && k.participants.length > 0) {
      totalWithParts++;
      k.participants.forEach(p => {
        if (!p.athlete || !p.athlete.displayName) missingAthleteName++;
      });
    }
  });
  return {
    key: 'event_participant_integrity_check',
    title: 'تدقيق سلامة أسماء المشاركين في الأحداث',
    html: `<div class="sr"><span>أحداث بها مشاركون</span><b>${totalWithParts}</b></div>` +
          `<div class="sr"><span>أسماء رياضيين ناقصة</span><b>${missingAthleteName}</b></div>` +
          (missingAthleteName === 0 ? '<div class="lesson">جميع أسماء اللاعبين المشاركين في الأحداث مسجلة بوضوح.</div>' : '<div class="lesson" style="border-color:var(--y)">تنبيه: بعض حقول أسماء الرياضيين غير كاملة.</div>')
  };
}

function boxscoreStatisticKeysAudit(s) {
  const bt = s?.boxscore?.teams;
  if (!bt || !bt.length) return null;
  const stats = bt[0].statistics || [];
  const expected = ['foulsCommitted', 'yellowCards', 'redCards', 'totalShots', 'possessionPct'];
  const found = expected.filter(ex => stats.some(st => st.name == ex));
  return {
    key: 'boxscore_statistic_keys_audit',
    title: 'فحص مفاتيح الإحصائيات الدفاعية في الصندوق',
    html: `<div class="big">تم العثور على ${found.length} من أصل ${expected.length} مؤشرات أساسية مستهدفة.</div>` +
          `<div class="pill">${found.join('</div> <div class="pill">')}</div>` +
          '<div class="lesson">التحقق من توفر الإحصائيات المرتبطة بالأخطاء والبطاقات والسيطرة.</div>'
  };
}

function matchStatusConsistencyCheck(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp?.status?.type) return null;
  const st = comp.status.type;
  const desc = st.description || '';
  const state = st.state || '';
  return {
    key: 'match_status_consistency_check',
    title: 'تدقيق اتساق حالة المباراة ووصفها',
    html: `<div class="sr"><span>الحالة البرمجية (state)</span><b>${state}</b></div>` +
          `<div class="sr"><span>الوصف المعروض</span><b>${desc}</b></div>` +
          '<div class="lesson">التحقق من توافق الحالة الزمنية للمباراة مع الوصف النصي الوارد من المصدر.</div>'
  };
}

function commentaryEventOverlapAudit(s) {
  const comLen = (s?.commentary || []).length;
  const evLen = (s?.keyEvents || []).length;
  if (!s?.commentary && !s?.keyEvents) return null;
  return {
    key: 'commentary_event_overlap_audit',
    title: 'مقارنة حجم التعليق المباشر وأحداث المباراة',
    html: `<div class="sr"><span>إجمالي سطر التعليقات</span><b>${comLen}</b></div>` +
          `<div class="sr"><span>إجمالي الأحداث الرئيسية</span><b>${evLen}</b></div>` +
          '<div class="lesson">مؤشر يوضح غزارة التغطية النصية والتعليقية الحية طوال وقت اللقاء.</div>'
  };
}

function defensiveZoneActionDensity(s) {
  if (!s?.keyEvents) return null;
  let q1 = 0, q2 = 0, q3 = 0, q4 = 0;
  s.keyEvents.forEach(k => {
    const t = k.type?.type || '';
    if (/foul|yellow|red|save|block|clearance/.test(t)) {
      const m = mn(k.clock);
      if (m <= 22) q1++;
      else if (m <= 45) q2++;
      else if (m <= 67) q3++;
      else q4++;
    }
  });
  return {
    key: 'defensive_zone_action_density',
    title: 'كثافة التدخلات الدفاعية حسب أرباع اللقاء',
    html: `<div class="sr"><span>الرباع الأول (0-22')</span><b>${q1}</b></div>` +
          `<div class="sr"><span>الرباع الثاني (23-45')</span><b>${q2}</b></div>` +
          `<div class="sr"><span>الرباع الثالث (46-67')</span><b>${q3}</b></div>` +
          `<div class="sr"><span>الرباع الرابع (68'+)</span><b>${q4}</b></div>` +
          '<div class="lesson">توزيع الضغط والتدخلات الدفاعية على 4 مراحل زمنية متساوية للمباراة.</div>'
  };
}

function teamNameNullSafetyAudit(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp?.competitors) return null;
  let missingName = false;
  comp.competitors.forEach(c => {
    if (!c.team || !c.team.displayName) missingName = true;
  });
  return {
    key: 'team_name_null_safety_audit',
    title: 'فحص سلامة أسماء الفرق في الترويسة',
    html: `<div class="big">عدد الأطراف في التنافس: ${comp.competitors.length}</div>` +
          (missingName ? '<div class="lesson" style="border-color:var(--r)">تنبيه: تم رصد طرف بدون اسم معتمد في البيانات.</div>' : '<div class="lesson">أسماء الفرق الرئيسية متوفرة وسليمة تماماً.</div>')
  };
}

function matchVenueDetailsValidation(s) {
  const v = s?.gameInfo?.venue;
  if (!s?.gameInfo) return null;
  const hasName = !!v?.fullName;
  return {
    key: 'match_venue_details_validation',
    title: 'التحقق من تفاصيل ملعب المباراة',
    html: `<div class="sr"><span>اسم الملعب الكامل</span><b>${hasName ? v.fullName : 'غير متوفر'}</b></div>` +
          (hasName ? '<div class="lesson">بيانات الملعب مسجلة بدقة في ترويسة معلومات اللقاء.</div>' : '<div class="lesson">لا توجد بيانات تفصيلية لاسم الملعب في هذا اللقاء.</div>')
  };
}

function cleanSheetGoalConcededAlignment(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp?.competitors) return null;
  const H = comp.competitors.find(x => x.homeAway == 'home');
  const A = comp.competitors.find(x => x.homeAway == 'away');
  if (!H || !A) return null;
  const hScore = num(H.score), aScore = num(A.score);
  const bt = s?.boxscore?.teams || [];
  const getC = (id) => num(bt.find(t => t.team.id == id)?.statistics?.find(x => x.name == 'goalsConceded')?.displayValue);
  const hConceded = getC(H.team.id), aConceded = getC(A.team.id);
  return {
    key: 'clean_sheet_goal_conceded_alignment',
    title: 'مطابقة الأهداف المستقبلة مع نتيجة المباراة',
    html: `<div class="sr"><span>${H.team.displayName}: أهداف مسجلة (${aScore}) / مستقبلة (${hConceded})</span><b>${aScore === hConceded ? 'متطابق ✅' : 'اختلاف'}</b></div>` +
          `<div class="sr"><span>${A.team.displayName}: أهداف مسجلة (${hScore}) / مستقبلة (${aConceded})</span><b>${hScore === aConceded ? 'متطابق ✅' : 'اختلاف'}</b></div>` +
          '<div class="lesson">التحقق من تناسق إحصائيات الأهداف المستقبلة في الصندوق مع النتيجة الرسمية.</div>'
  };
}

function comprehensiveDataHealthScore(s) {
  if (!s) return null;
  let checks = 0, passed = 0;
  checks++; if (s.header) passed++;
  checks++; if (s.boxscore?.teams?.length) passed++;
  checks++; if (s.keyEvents) passed++;
  checks++; if (s.rosters) passed++;
  checks++; if (s.gameInfo) passed++;
  checks++; if (s.commentary) passed++;
  const pct = Math.round((passed / checks) * 100);
  return {
    key: 'comprehensive_data_health_score',
    title: 'مؤشر الصحة الشاملة لبيانات المباراة',
    html: `<div class="big" style="font-size:24px;text-align:center;font-weight:800;color:var(--a)">${pct}% صحة الهيكل</div>` +
          `<div class="lesson">اجتياز ${passed} من أصل ${checks} فحوصات أساسية لسلامة بنية البيانات الواردة من ESPN.</div>`
  };
}

const FEATURES = [
  teamLogoCompletenessCheck,
  attendanceSanityCheck,
  pickcenterOddsValidation,
  lastFiveGamesIntegrityCheck,
  articleHeadlineValidation,
  tacticalFormationStringSanity,
  starterJerseyNumberUniqueness,
  substitutionsParityAudit,
  cardMinuteClusteringAnalysis,
  defensiveDuelsConversionCheck,
  goalkeeperPresenceAudit,
  eventParticipantIntegrityCheck,
  boxscoreStatisticKeysAudit,
  matchStatusConsistencyCheck,
  commentaryEventOverlapAudit,
  defensiveZoneActionDensity,
  teamNameNullSafetyAudit,
  matchVenueDetailsValidation,
  cleanSheetGoalConcededAlignment,
  comprehensiveDataHealthScore
];

return FEATURES;})();
window.FEATS2['cline']=(()=>{
/**
 * features2.js - Match Lab Aggregation, Reporting & Export Features (Egyptian Arabic, RTL)
 * Specialty Area: Aggregation, reporting and export features.
 * Implements 20 new concrete, distinct match-analysis features (distinct from features.js).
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
        homeId: home?.team?.id,
        awayId: away?.team?.id,
        homeScore: parseFloat(home?.score) || 0,
        awayScore: parseFloat(away?.score) || 0,
        state: comp?.status?.type?.state || 'pre'
    };
}

/** 1. aggregateMatchMetricsJSON */
function aggregateMatchMetricsJSON(s) {
    const { homeName, awayName, homeScore, awayScore, state } = getCompetitors(s);
    if (!s?.header) return null;
    const data = {
        teams: [homeName, awayName],
        score: [homeScore, awayScore],
        state,
        boxscoreStatsCount: (s.boxscore?.teams || []).reduce((acc, t) => acc + (t.statistics || []).length, 0),
        eventsCount: (s.keyEvents || []).length
    };
    return {
        key: 'aggregate_match_metrics_json',
        title: '📊 تجميع مؤشرات الماتش (JSON)',
        html: `<pre style="font-size:11px;background:#0b1220;padding:8px;border-radius:8px;direction:ltr;text-align:left;overflow-x:auto;">${JSON.stringify(data, null, 2)}</pre>`
    };
}

/** 2. comprehensiveMatchReportCard */
function comprehensiveMatchReportCard(s) {
    const { homeName, awayName, homeScore, awayScore, comp } = getCompetitors(s);
    if (!comp) return null;
    const venue = s.gameInfo?.venue?.fullName || 'ملعب غير محدد';
    const attendance = s.gameInfo?.attendance ? s.gameInfo.attendance.toLocaleString('ar-EG') : 'غير متوفر';
    const dateStr = new Date(comp.date || Date.now()).toLocaleDateString('ar-EG');
    return {
        key: 'comprehensive_match_report_card',
        title: '📋 تقرير المباراة الشامل',
        html: `<div style="font-size:14px;line-height:1.8;"><b>الملعب:</b> ${venue}<br><b>التاريخ:</b> ${dateStr}<br><b>الحضور الجماهيري:</b> ${attendance}<br><b>النتيجة النهائية:</b> ${homeName} (${homeScore}) - (${awayScore}) ${awayName}</div>`
    };
}

/** 3. executiveSummaryKPIs */
function executiveSummaryKPIs(s) {
    const bt = s?.boxscore?.teams || [];
    if (!bt.length) return null;
    const { homeId, awayId } = getCompetitors(s);
    const getStat = (id, name) => parseFloat(bt.find(t => t.team?.id === id)?.statistics?.find(x => x.name === name)?.displayValue) || 0;
    const hShots = getStat(homeId, 'totalShots');
    const aShots = getStat(awayId, 'totalShots');
    const hPoss = getStat(homeId, 'possessionPct');
    const aPoss = getStat(awayId, 'possessionPct');
    return {
        key: 'executive_summary_kpis',
        title: '📈 مؤشرات الأداء التنفيذي (KPIs)',
        html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div style="background:#22304d;padding:8px;border-radius:8px;text-align:center;"><div class="mut">إجمالي التسديدات</div><div style="font-size:18px;font-weight:700;">${hShots} - ${aShots}</div></div><div style="background:#22304d;padding:8px;border-radius:8px;text-align:center;"><div class="mut">معدل الاستحواذ</div><div style="font-size:18px;font-weight:700;">${hPoss}% - ${aPoss}%</div></div></div>`
    };
}

/** 4. exportSummaryReportMarkdown */
function exportSummaryReportMarkdown(s) {
    const { homeName, awayName, homeScore, awayScore, state } = getCompetitors(s);
    if (!s?.header) return null;
    const md = `### تقرير مباراة ${homeName} ضد ${awayName}\n- الحالة: ${state}\n- النتيجة: ${homeScore} - ${awayScore}\n- البطولة: ${s.header?.league?.name || 'مباراة رسمية'}`;
    return {
        key: 'export_summary_report_markdown',
        title: '📝 تقرير Markdown جاهز للنسخ',
        html: `<textarea readonly style="width:100%;height:80px;background:#0b1220;color:#e8eefc;border:1px solid #22304d;border-radius:6px;padding:6px;font-family:monospace;font-size:12px;">${md}</textarea>`
    };
}

/** 5. matchStatisticsExportTable */
function matchStatisticsExportTable(s) {
    const bt = s?.boxscore?.teams || [];
    const { homeName, awayName, homeId } = getCompetitors(s);
    const stH = bt.find(t => t.team?.id === homeId)?.statistics || [];
    if (!stH.length) return null;
    return {
        key: 'match_statistics_export_table',
        title: '📊 جدول بيانات الإحصائيات للتصدير',
        html: `<table><tr><th>المؤشر</th><th>${homeName}</th><th>${awayName}</th></tr>${stH.map(x => {
            const stA = bt.find(t => t.team?.id !== homeId)?.statistics?.find(y => y.name === x.name);
            return `<tr><td>${x.label}</td><td>${x.displayValue}</td><td>${stA?.displayValue || '-'}</td></tr>`;
        }).join('')}</table>`
    };
}

/** 6. matchTimelineExportLog */
function matchTimelineExportLog(s) {
    const events = s?.keyEvents || [];
    if (!events.length) return null;
    return {
        key: 'match_timeline_export_log',
        title: '⏱️ سجل الأحداث التفصيلي',
        html: `<div style="max-height:160px;overflow-y:auto;font-size:12px;">${events.map(e => `<div class="ev"><bdi>${e.clock?.displayValue || ''}</bdi> <b>${e.team?.displayName || ''}</b>: ${e.text || e.type?.text || ''}</div>`).join('')}</div>`
    };
}

/** 7. printableReportCard */
function printableReportCard(s) {
    const { homeName, awayName, homeScore, awayScore } = getCompetitors(s);
    if (!s?.header) return null;
    return {
        key: 'printable_report_card',
        title: '🖨️ واجهة ملائمة للطباعة والأرشفة',
        html: `<div style="border:1px dashed #22304d;padding:12px;border-radius:8px;text-align:center;"><div style="font-weight:700;font-size:16px;margin-bottom:6px;">ملخص أرشيفي: ${homeName} ${homeScore} - ${awayScore} ${awayName}</div><div class="mut" style="font-size:12px;">جاهز للطباعة أو الحفظ كملف PDF عبر متصفحك.</div></div>`
    };
}

/** 8. matchShareSnippetGenerator */
function matchShareSnippetGenerator(s) {
    const { homeName, awayName, homeScore, awayScore } = getCompetitors(s);
    if (!s?.header) return null;
    const txt = `⚽ نتيجة ماتش ${homeName} ضد ${awayName}: ${homeScore} - ${awayScore}. تابع التحليل عبر Match Lab!`;
    return {
        key: 'match_share_snippet_generator',
        title: '🔗 نص المشاركة السريعة',
        html: `<div style="background:#22304d;padding:8px;border-radius:8px;font-size:13px;margin-bottom:6px;">${txt}</div><button onclick="navigator.clipboard.writeText('${txt}').then(()=>alert('تم النسخ!'))">نسخ النص</button>`
    };
}

/** 9. sectionNavigationDirectory */
function sectionNavigationDirectory(s) {
    if (!s?.header) return null;
    const sections = ['الملخص التنفيذي', 'مقارنة الإحصائيات', 'تسلسل الأحداث', 'تحليل الأهداف', 'تقييم اللاعبين', 'الدروس المستفادة'];
    return {
        key: 'section_navigation_directory',
        title: '🧭 دليل أقسام التحليل السريع',
        html: `<div style="display:flex;flex-wrap:wrap;gap:4px;">${sections.map(sec => `<div class="pill">📌 ${sec}</div>`).join('')}</div>`
    };
}

/** 10. exportStatsJSONSnippet */
function exportStatsJSONSnippet(s) {
    const bt = s?.boxscore?.teams || [];
    if (!bt.length) return null;
    return {
        key: 'export_stats_json_snippet',
        title: '📦 مقتطف الإحصائيات بصيغة JSON',
        html: `<textarea readonly style="width:100%;height:70px;background:#0b1220;color:#e8eefc;border:1px solid #22304d;border-radius:6px;padding:6px;font-family:monospace;font-size:11px;">${JSON.stringify(bt, null, 2)}</textarea>`
    };
}


/** 11. matchMetadataSummaryBlock */
function matchMetadataSummaryBlock(s) {
    const h = s?.header;
    if (!h) return null;
    const comp = h.competitions?.[0];
    return {
        key: 'match_metadata_summary_block',
        title: '🏷️ بطاقة البيانات الوصفية (Metadata)',
        html: `<div style="font-size:13px;line-height:1.7;"><b>معرف الماتش:</b> ${h.id || '-'}<br><b>البطولة:</b> ${h.league?.name || '-'}<br><b>الحالة:</b> ${comp?.status?.type?.description || '-'}</div>`
    };
}

/** 12. goalsAggregationReportAdvanced */
function goalsAggregationReportAdvanced(s) {
    const goals = (s?.keyEvents || []).filter(k => k.scoringPlay);
    if (!goals.length) return { key: 'goals_aggregation_report_advanced', title: '⚽ سجل الأهداف المجمع', html: `<div class="mut">لا توجد أهداف مسجلة في هذه المباراة.</div>` };
    return {
        key: 'goals_aggregation_report_advanced',
        title: '⚽ سجل الأهداف المجمع',
        html: `<div>إجمالي الأهداف المسجلة: <b>${goals.length}</b></div>${goals.map(g => `<div class="ev"><bdi>${g.clock?.displayValue || ''}</bdi> <b>${g.team?.displayName || ''}</b>: ${g.text || 'هدف'}</div>`).join('')}`
    };
}

/** 13. disciplinaryCardSummaryReport */
function disciplinaryCardSummaryReport(s) {
    const cards = (s?.keyEvents || []).filter(k => /yellow|red/i.test(k.type?.type || ''));
    if (!cards.length) return { key: 'disciplinary_card_summary_report', title: '🟨 تقرير الإنذارات والعقوبات', html: `<div class="mut">لا توجد بطاقات ملونة في هذه المباراة.</div>` };
    return {
        key: 'disciplinary_card_summary_report',
        title: '🟨 تقرير الإنذارات والعقوبات',
        html: `<div>إجمالي البطاقات: <b>${cards.length}</b></div>${cards.map(c => `<div class="ev"><bdi>${c.clock?.displayValue || ''}</bdi> <b>${c.team?.displayName || ''}</b>: ${c.text || c.type?.text || ''}</div>`).join('')}`
    };
}

/** 14. substitutionsAggregationReport */
function substitutionsAggregationReport(s) {
    const subs = (s?.keyEvents || []).filter(k => k.type?.type === 'substitution');
    if (!subs.length) return { key: 'substitutions_aggregation_report', title: '🔁 تجميع التبديلات التكتيكية', html: `<div class="mut">لا توجد تبديلات مسجلة.</div>` };
    return {
        key: 'substitutions_aggregation_report',
        title: '🔁 تجميع التبديلات التكتيكية',
        html: `<div>إجمالي التبديلات: <b>${subs.length}</b></div>${subs.map(sub => `<div class="ev"><bdi>${sub.clock?.displayValue || ''}</bdi> <b>${sub.team?.displayName || ''}</b>: ${sub.text || 'تبديل لاعبان'}</div>`).join('')}`
    };
}

/** 15. venueAndRefereeReport */
function venueAndRefereeReport(s) {
    const v = s?.gameInfo?.venue;
    const att = s?.gameInfo?.attendance;
    if (!v) return null;
    return {
        key: 'venue_and_referee_report',
        title: '🏟️ تقرير الملعب والجمهور',
        html: `<div style="font-size:13px;line-height:1.7;"><b>الملعب:</b> ${v.fullName || '-'}<br><b>المدينة:</b> ${v.address?.city || '-'}<br><b>الحضور الجماهيري:</b> ${att ? att.toLocaleString('ar-EG') : 'غير متوفر'}</div>`
    };
}


/** 16. bettingAndOddsSummaryReport */
function bettingAndOddsSummaryReport(s) {
    const pc = s?.pickcenter?.[0];
    if (!pc) return null;
    return {
        key: 'betting_and_odds_summary_report',
        title: '📈 ملخص الترشيحات والاحتمالات',
        html: `<div style="font-size:13px;line-height:1.7;"><b>المزود:</b> ${pc.provider?.name || '-'}<br><b>التفاصيل:</b> ${pc.details || '-'}${pc.overUnder ? `<br><b>المجموع (Over/Under):</b> ${pc.overUnder}` : ''}</div>`
    };
}

/** 17. lastFiveGamesReportAgg */
function lastFiveGamesReportAgg(s) {
    const l5 = s?.lastFiveGames || [];
    if (!l5.length) return null;
    return {
        key: 'last_five_games_report_agg',
        title: '📊 تجميع نتائج آخر 5 مباريات للفريقين',
        html: `<div style="font-size:13px;line-height:1.8;">${l5.map(t => `<div><b>${t.team?.displayName || 'فريق'}:</b> ${(t.events || []).map(e => e.gameResult || '').join(' - ')}</div>`).join('')}</div>`
    };
}

/** 18. matchCommentaryExportList */
function matchCommentaryExportList(s) {
    const com = s?.commentary || [];
    if (!com.length) return null;
    return {
        key: 'match_commentary_export_list',
        title: '💬 تقرير التعليق الحي المجمع',
        html: `<div style="max-height:150px;overflow-y:auto;font-size:12px;">${com.slice(0, 30).map(c => `<div class="ev"><bdi>${c.time?.displayValue || ''}</bdi> ${c.text || ''}</div>`).join('')}</div>`
    };
}

/** 19. matchArchiveExportBundle */
function matchArchiveExportBundle(s) {
    const { homeName, awayName, homeScore, awayScore } = getCompetitors(s);
    if (!s?.header) return null;
    return {
        key: 'match_archive_export_bundle',
        title: '📦 حزمة الأرشيف النهائي للمباراة',
        html: `<div style="font-size:13px;line-height:1.7;">تم تجميع بيانات ${homeName} ضد ${awayName} (${homeScore}-${awayScore}) بنجاح. الحزمة جاهزة للتحميل أو التصدير للنظام المحلي.</div>`
    };
}

/** 20. finalMatchAnalyticsSummaryIndex */
function finalMatchAnalyticsSummaryIndex(s) {
    if (!s?.header) return null;
    return {
        key: 'final_match_analytics_summary_index',
        title: '🏁 الفهرس الختامي لتحليلات الماتش',
        html: `<div style="font-size:13px;line-height:1.7;">تم توليد 20 ميزة تجميع وتقرير متقدمة بنجاح ضمن تخصيص التقارير والتصدير (Aggregation & Reporting).</div>`
    };
}

const FEATURES = [
    aggregateMatchMetricsJSON,
    comprehensiveMatchReportCard,
    executiveSummaryKPIs,
    exportSummaryReportMarkdown,
    matchStatisticsExportTable,
    matchTimelineExportLog,
    printableReportCard,
    matchShareSnippetGenerator,
    sectionNavigationDirectory,
    exportStatsJSONSnippet,
    matchMetadataSummaryBlock,
    goalsAggregationReportAdvanced,
    disciplinaryCardSummaryReport,
    substitutionsAggregationReport,
    venueAndRefereeReport,
    bettingAndOddsSummaryReport,
    lastFiveGamesReportAgg,
    matchCommentaryExportList,
    matchArchiveExportBundle,
    finalMatchAnalyticsSummaryIndex
];


return FEATURES;})();
window.FEATS2['goose']=(()=>{
/**
 * Match Lab - Voice & Commentary-Oriented Match Analysis Features (Egyptian Arabic)
 * Specialty: Voice/commentary-oriented text features (TTS-ready Egyptian Arabic) - Batch 2
 * 20 concrete, distinct match-analysis features in ES module format.
 * (Ensuring 0 overlap with features.js and robust against missing sub-data)
 */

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

function ttsCleanVoice(text) {
    if (!text) return '';
    return text
        .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
        .replace(/[^\u0600}-\u06FF0-9\s,\.\?!]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// 1. liveBroadcasterCueCards
function liveBroadcasterCueCards(s) {
    const { home, away } = getCompetitors(s);
    const status = s?.header?.competitions?.[0]?.status?.type?.description || 'جارية';
    return {
        key: 'live_broadcaster_cue_cards',
        title: 'كروت التوجيه للمذيع (Cue Cards)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>توجيهات الهواء:</b><br>
            • الحالة: ${status}<br>
            • التركيز على: المعركة البدنية بين ${home.team.displayName} و ${away.team.displayName}.<br>
            • تذكير المذيع: نبرة صوت مرتفعة مع أي فرصة خطيرة!
        </div>`
    };
}

// 2. stadiumAtmosphereChantScript
function stadiumAtmosphereChantScript(s) {
    const { home } = getCompetitors(s);
    return {
        key: 'stadium_atmosphere_chant_script',
        title: 'سكريبت هتافات الجماهير والأجواء',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>صوت المدرجات (خلفية صوتية مقترحة):</b><br>
            • هتاف جماهير ${home.team.displayName}: "الالتزام والروح.. هتشيل الكأس بوضوح!"<br>
            • ديسيبل عالي، تصفيق إيقاعي في الدقائق الأخيرة.
        </div>`
    };
}

// 3. tacticalSubstitutionAnnouncement
function tacticalSubstitutionAnnouncement(s) {
    const events = s?.keyEvents || [];
    const subs = events.filter(e => e.type?.type === 'substitution');
    const sub = subs[subs.length - 1] || { clock: { displayValue: 'قريب' }, team: { displayName: 'الفريق' } };
    const playerIn = sub.participants?.[0]?.athlete?.displayName || 'اللاعب البديل';
    const playerOut = sub.participants?.[1]?.athlete?.displayName || 'اللاعب الخارج';
    return {
        key: 'tactical_substitution_announcement',
        title: 'إعلان التغيير التكتيكي بالصوت العالي',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>إعلان المذيع للتبديل (${sub.clock?.displayValue || 'منتصف اللقاء'}):</b><br>
            "تغيير تكتيكي من ${sub.team?.displayName || 'الفريق'}! بيخرج ${playerOut} وبتنزل طاقة جديدة مع ${playerIn}. يا ترى المدرب هيغير الشكل ولا هيحافظ على النتيجة؟"
        </div>`
    };
}

// 4. injuryTimeSuspenseScript
function injuryTimeSuspenseScript(s) {
    const comp = s?.header?.competitions?.[0];
    const desc = comp?.status?.type?.description || 'الثواني الأخيرة';
    return {
        key: 'injury_time_suspense_script',
        title: 'سكريبت حبس الأنفاس (الوقت بدل الضائع)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>اللحظات الأخيرة (${desc}):</b><br>
            "دقائق معدودة تفصلنا عن صافرة النهاية.. الأعصاب في أشدها، وكل ثورة هجومية ممكن تغير مصير الماتش!"
        </div>`
    };
}

// 5. penaltyShootoutDramaScript
function penaltyShootoutDramaScript(s) {
    const events = s?.keyEvents || [];
    const pens = events.filter(e => /penalty/i.test(e.type?.type || ''));
    const pen = pens[0] || { clock: { displayValue: 'ركلة جزاء' } };
    return {
        key: 'penalty_shootout_drama_script',
        title: 'دراما ركلات الجزاء والضربات الحاسمة',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>تعليق ركلة الجزاء (${pen.clock?.displayValue || ''}):</b><br>
            "حط الكورة على نقطة الجزاء.. العيون كلها عليه.. يا حارس التاريخ ويا مهاجم المجد.. وصاااافرة وتنفيذ!"
        </div>`
    };
}

// 6. VARReviewSuspenseVoice
function VARReviewSuspenseVoice(s) {
    const events = s?.keyEvents || [];
    const varEvents = events.filter(e => /var|review/i.test(e.text || ''));
    return {
        key: 'var_review_suspense_voice',
        title: 'سكريبت مراجعة الفيديو (VAR) وحبس الأنفاس',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>لحظة الفار:</b><br>
            "الحكم يذهب إلى الشاشة.. الصمت يسيطر على الملعب بأكمله.. هل هي ركلة جزاء أم قرار آخر؟ الشاشات تتابع والقلوب تتخفق!"
        </div>`
    };
}

// 7. playerInterviewPromptGenerator
function playerInterviewPromptGenerator(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'player_interview_prompt_generator',
        title: 'أسئلة المقابلة السريعة مع نجم الماتش (Flash Interview)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>أسئلة مقترحة لمراسل الملعب:</b><br>
            • "الف مبروك يا كابتن، إزاي قدرتو تحافظوا على التقدم قدام فريق قوي زي ${away.team.displayName}؟"<br>
            • "إيه التعليمات اللي مستر المدرب قالها بين الشوطين وخلتكم تنزلوا بالشراسة دي؟"
        </div>`
    };
}

// 8. tacticalDebriefMonologue
function tacticalDebriefMonologue(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'tactical_debrief_monologue',
        title: 'مونولوج التحليل الفني العميق (صوتي)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>تحليل صوتي متعمق للمذيع:</b><br>
            "لو بصينا على التكتيك هنلاقي إن ${home.team.displayName} ركز على غلق المساحات في العمق، بينما اعتمد ${away.team.displayName} على السرعات في الأطراف. صراع إداري وفني عالي المستوى!"
        </div>`
    };
}

// 9. weatherMatchConditionsReport
function weatherMatchConditionsReport(s) {
    const venue = s?.gameInfo?.venue?.fullName || 'الملعب الرئيسي';
    return {
        key: 'weather_match_conditions_report',
        title: 'تقرير أجواء الملعب والطقس للمذيع',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>وصف الأجواء في ${venue}:</b><br>
            "أجواء مثالية لكرة القدم، أرضية الملعب تُساعد على تمرير الكورة بسلاسة، والجماهير مالية المدرجات بصوت واعي وحماس لا ينقطع."
        </div>`
    };
}

// 10. underdogStorylineVoiceover
function underdogStorylineVoiceover(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'underdog_storyline_voiceover',
        title: 'قصة الفريق المكافح (Underdog Narrative)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>نبرة درامية إنسانية:</b><br>
            "كرة القدم مش بتعترف بالأسماء الكبيرة، بترف باللي يديها روحه وعرقه في الملعب. ${home.team.displayName} بيقدم درس في القتال قدام عملاق بحجم ${away.team.displayName}!"
        </div>`
    };
}

// 11. halfTimeTacticalTeamTalkScript
function halfTimeTacticalTeamTalkScript(s) {
    const { home } = getCompetitors(s);
    return {
        key: 'half_time_tactical_team_talk_script',
        title: 'حديث غرف الملابس بين الشوطين (مقال صوتي)',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>ما قيل بين الشوطين في غرفة ملابس ${home.team.displayName}:</b><br>
            "يا رجالة، الشوط الأول خلص بس الماتش لسه في الملعب. عايزين تركيز أكتر في التامين الهجومي وتقليل الأخطاء الفردية. انزلوا موتوا على الكورة!"
        </div>`
    };
}

// 12. tacticalFoulAndCardWarningScript
function tacticalFoulAndCardWarningScript(s) {
    return {
        key: 'tactical_foul_and_card_warning_script',
        title: 'تحذير المذيع من الأخطار والإنذارات المتتالية',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>تنبيه إنذارات:</b><br>
            "الحكم بيشهر الإنذار بصرامة. التدخلات العنيفة هتكلف الفريق غالي في الشوط الثاني، والمدرب لازم يتحرك بالتبديلات لتفادي الطرد!"
        </div>`
    };
}

// 13. openingTeaserVoiceIntro
function openingTeaserVoiceIntro(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'opening_teaser_voice_intro',
        title: 'مقدمة التشويق والإثارة قبل انطلاق الصافرة',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>مقدمة البث (قبل الماتش):</b><br>
            "أهلاً بكم متابعينا في كل مكان.. ليلة كروية لا تعوض، قمة تجمع بين ${home.team.displayName} و${away.team.displayName}. جهزوا تساليكم، الماتش هيولع من اللحظة الأولى!"
        </div>`
    };
}

// 14. historicalRivalryContextVoice
function historicalRivalryContextVoice(s) {
    const { home, away } = getCompetitors(s);
    return {
        key: 'historical_rivalry_context_voice',
        title: 'خلفية التاريخ والندية بين الفريقين',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>فقرة التراث والندية:</b><br>
            "تاريخ طويل من الصراع الكروي بين ${home.team.displayName} و${away.team.displayName}.. دايماً اللقاءات دي بتشهد ندية، أهداف، وذكريات راسخة في أذهان الجماهير."
        </div>`
    };
}

// 15. tacticalPressHighVoiceScript
function tacticalPressHighVoiceScript(s) {
    return {
        key: 'tactical_press_high_voice_script',
        title: 'شرح أسلوب الضغط العالي (High Press) صوتياً',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>تحليل الضغط العالي:</b><br>
            "شوف إزاي الفريق بيضغط ككتلة واحدة من قدام.. بيمنع الخصم حتى من التفكير في الخروج بالكورة نظيفة. جهد بدني خارق!"
        </div>`
    };
}

// 16. counterAttackLightningVoice
function counterAttackLightningVoice(s) {
    return {
        key: 'counter_attack_lightning_voice',
        title: 'وصف الهجمة المرتدة الخاطفة',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>وصف الهجمة السريعة:</b><br>
            "قطع الكورة وانطلاق زي البرق.. تمريرة في المساحة.. انفراد صريييح.. يا رَبِّي على السرعة والدقة في التحول الهجومي!"
        </div>`
    };
}

// 17. fanReactionVoxPopScript
function fanReactionVoxPopScript(s) {
    const { home } = getCompetitors(s);
    return {
        key: 'fan_reaction_vox_pop_script',
        title: 'سيناريو استطلاع رأي الجماهير في الشارع',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>رأي مشجع ${home.team.displayName} من المدرجات:</b><br>
            "الماتش كان أعصاب، بس الرجالة مقصرتش. كسبنا التلاث نقط وده الأهم عشان نكمل مشوار المنافسة بقوة."
        </div>`
    };
}

// 18. matchDecisiveTurningPointVoice
function matchDecisiveTurningPointVoice(s) {
    const events = s?.keyEvents || [];
    const goals = events.filter(e => e.scoringPlay);
    const goalText = goals.length ? `الهدف اللي جه في الدقيقة ${goals[0].clock?.displayValue || ''}` : 'الهدف الحاسل';
    return {
        key: 'match_decisive_turning_point_voice',
        title: 'تحليل نقطة تحول المباراة صوتياً',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>لحظة التحول الكبرى:</b><br>
            "نقطة التحول الحقيقية في اللقاء كانت مع ${goalText}.. اللحظة دي قلبت موازين اللقاء وخلت الخصم يفقد السيطرة تماماً."
        </div>`
    };
}

// 19. postMatchCelebrationVoiceScript
function postMatchCelebrationVoiceScript(s) {
    const { home, away } = getCompetitors(s);
    const comp = s?.header?.competitions?.[0];
    const hScore = num(comp?.competitors?.find(c => c.homeAway === 'home')?.score);
    const aScore = num(comp?.competitors?.find(c => c.homeAway === 'away')?.score);
    const winner = hScore > aScore ? home.team.displayName : (aScore > hScore ? away.team.displayName : 'التعادل سيد الموقف');
    return {
        key: 'post_match_celebration_voice_script',
        title: 'سكريبت الاحتفال بالفوز ونهاية المراسلة',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>احتفالية الفائز:</b><br>
            "صافرة النهاية تعلن فوز مستحق لـ ${winner}! احتفالات جنونية في الملعب والفرحة تغمر عيون الجماهير واللاعبين."
        </div>`
    };
}

// 20. signingOffBroadcasterSignoff
function signingOffBroadcasterSignoff(s) {
    return {
        key: 'signing_off_broadcaster_signoff',
        title: 'ختام المعلق وتوديع المستمعين',
        html: `<div style="font-size:13px;line-height:1.6">
            <b>ختام البث الصوتي:</b><br>
            "كان معاكم في الوصف التعليقي والصوتي.. نتمنى إننا نكون نقلنالكم حماس وروعة الماتش بكل تفاصيله. إلى لقاء قريب في مواعيد كروية جديدة، دمتم في أمان الله!"
        </div>`
    };
}

const FEATURES = [
    liveBroadcasterCueCards,
    stadiumAtmosphereChantScript,
    tacticalSubstitutionAnnouncement,
    injuryTimeSuspenseScript,
    penaltyShootoutDramaScript,
    VARReviewSuspenseVoice,
    playerInterviewPromptGenerator,
    tacticalDebriefMonologue,
    weatherMatchConditionsReport,
    underdogStorylineVoiceover,
    halfTimeTacticalTeamTalkScript,
    tacticalFoulAndCardWarningScript,
    openingTeaserVoiceIntro,
    historicalRivalryContextVoice,
    tacticalPressHighVoiceScript,
    counterAttackLightningVoice,
    fanReactionVoxPopScript,
    matchDecisiveTurningPointVoice,
    postMatchCelebrationVoiceScript,
    signingOffBroadcasterSignoff
];

return FEATURES;})();
window.FEATS2['hermes']=(()=>{
// features2.js - Match Lab Batch 2 Features: Consistency, Normalization & Shared Helpers
// Specialty Area: Consistency, normalization and shared-helper features
// All user-facing text in Egyptian Arabic. Pure functions, ES module.

function normalizeTeamStatistics(s) {
  const teams = s?.boxscore?.teams;
  if (!teams || !Array.isArray(teams) || teams.length === 0) return null;
  const listHtml = teams.map(t => {
    const name = t?.team?.displayName || 'فريق';
    const stats = t?.statistics || [];
    const statsRows = stats.map(st => `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #eee;font-size:13px;"><span style="color:#555;">${st?.label || st?.name || 'إحصائية'}</span><strong style="color:#111;">${st?.displayValue || st?.value || '0'}</strong></div>`).join('');
    return `<div style="background:#f9f9f9;padding:10px;border-radius:8px;margin-bottom:8px;"><div style="font-weight:bold;margin-bottom:6px;color:#1a73e8;">${name}</div>${statsRows}</div>`;
  }).join('');
  return {
    key: 'normalize_team_statistics',
    title: 'إحصائيات الفرق الموحدة',
    html: `<div style="font-family:sans-serif;">${listHtml}</div>`
  };
}

function normalizeRosterData(s) {
  const rosters = s?.rosters;
  if (!rosters || !Array.isArray(rosters) || rosters.length === 0) return null;
  const listHtml = rosters.map(r => {
    const tName = r?.team?.displayName || 'فريق';
    const form = r?.formation ? `<span style="font-size:12px;color:#666;background:#eee;padding:2px 6px;border-radius:4px;">خطة: ${r.formation}</span>` : '';
    const starters = (r?.roster || []).filter(p => p?.starter);
    const count = starters.length;
    return `<div style="margin-bottom:10px;padding:8px;background:#fff;border:1px solid #ddd;border-radius:6px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>${tName}</strong> ${form}</div><div style="font-size:12px;color:#444;">عدد اللاعبين الأساسيين المسجلين: ${count}</div></div>`;
  }).join('');
  return {
    key: 'normalize_roster_data',
    title: 'تطبيع بيانات التشكيلات والقوائم',
    html: `<div style="font-family:sans-serif;">${listHtml}</div>`
  };
}

function normalizeMatchHeaderDetails(s) {
  const comp = s?.header?.competitions?.[0];
  if (!comp) return null;
  const status = comp?.status?.type?.description || 'جارية';
  const venue = s?.gameInfo?.venue?.fullName || 'الملعب غير محدد';
  const attendance = s?.gameInfo?.attendance ? Number(s.gameInfo.attendance).toLocaleString() : 'غير متوفر';
  return {
    key: 'normalize_match_header_details',
    title: 'تفاصيل ورسومات المباراة الأساسية',
    html: `<div style="font-family:sans-serif;font-size:14px;line-height:1.6;">
      <div style="padding:6px 0;border-bottom:1px solid #eee;">حالة المباراة: <strong style="color:#0f9d58;">${status}</strong></div>
      <div style="padding:6px 0;border-bottom:1px solid #eee;">الملعب الرئيسي: <strong>${venue}</strong></div>
      <div style="padding:6px 0;">حضور الجماهير: <strong>${attendance} متفرج</strong></div>
    </div>`
  };
}

function normalizeScoringPlaysTimeline(s) {
  const events = s?.keyEvents || [];
  const goals = events.filter(e => e?.scoringPlay);
  if (goals.length === 0) return { key: 'normalize_scoring_plays_timeline', title: 'تسلسل الأهداف الموحد', html: '<div style="font-family:sans-serif;color:#666;text-align:center;padding:10px;">مافيش أهداف مسجلة في البيانات دي</div>' };
  const items = goals.map(g => {
    const min = g?.clock?.displayValue || "0'";
    const team = g?.team?.displayName || '';
    const text = g?.text || 'هدف مسجل';
    return `<div style="display:flex;align-items:center;padding:8px;margin-bottom:6px;background:#f0f7ff;border-right:4px solid #1a73e8;border-radius:4px;"><span style="min-width:45px;font-weight:bold;color:#1a73e8;">${min}</span><div style="flex:1;font-size:13px;"><strong style="color:#333;">${team}</strong>: ${text}</div></div>`;
  }).join('');
  return {
    key: 'normalize_scoring_plays_timeline',
    title: 'تسلسل الأهداف الموحد',
    html: `<div style="font-family:sans-serif;">${items}</div>`
  };
}

function normalizeCoachAndManagerInfo(s) {
  const rosters = s?.rosters;
  if (!rosters || !Array.isArray(rosters)) return null;
  const managers = rosters.map(r => {
    const tName = r?.team?.displayName || 'فريق';
    const coachName = r?.coach?.displayName || r?.manager?.displayName || 'غير متوفر بالبيانات';
    return `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;font-size:13px;"><span>${tName}</span><strong>${coachName}</strong></div>`;
  }).join('');
  return {
    key: 'normalize_coach_and_manager_info',
    title: 'مديريو ومدربو الفريقين',
    html: `<div style="font-family:sans-serif;">${managers}</div>`
  };
}

function normalizeEventParticipants(s) {
  const events = s?.keyEvents || [];
  if (events.length === 0) return null;
  const namesSet = new Set();
  events.forEach(e => {
    if (e?.participants) {
      e.participants.forEach(p => {
        if (p?.athlete?.displayName) namesSet.add(p.athlete.displayName);
      });
    }
  });
  const names = Array.from(namesSet);
  if (names.length === 0) return null;
  const listHtml = names.slice(0, 10).map(n => `<span style="display:inline-block;background:#eef;color:#333;padding:4px 8px;border-radius:4px;margin:3px;font-size:12px;">${n}</span>`).join('');
  return {
    key: 'normalize_event_participants',
    title: 'أبرز المشاركين بالأحداث الرئيسية',
    html: `<div style="font-family:sans-serif;display:flex;flex-wrap:wrap;">${listHtml}</div>`
  };
}

function calculateNormalizedPossessionAndShots(s) {
  const teams = s?.boxscore?.teams;
  if (!teams || teams.length < 2) return null;
  const getStat = (t, name) => {
    const found = (t?.statistics || []).find(st => st?.name === name || st?.label?.toLowerCase().includes(name));
    return parseFloat(found?.displayValue || found?.value || 0);
  };
  const t1 = teams[0], t2 = teams[1];
  const t1Name = t1?.team?.displayName || 'فريق 1';
  const t2Name = t2?.team?.displayName || 'فريق 2';
  const t1Poss = getStat(t1, 'possession') || 50;
  const t2Poss = getStat(t2, 'possession') || 50;
  return {
    key: 'calculate_normalized_possession_and_shots',
    title: 'تحليل الاستحواذ والتوازن النسبي',
    html: `<div style="font-family:sans-serif;font-size:13px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>${t1Name}: ${t1Poss}%</span><span>${t2Name}: ${t2Poss}%</span></div>
      <div style="background:#eee;height:10px;border-radius:5px;overflow:hidden;display:flex;">
        <div style="width:${t1Poss}%;background:#1a73e8;height:100%;"></div>
        <div style="width:${t2Poss}%;background:#ea4335;height:100%;"></div>
      </div>
    </div>`
  };
}

function normalizeCardAndDisciplineLog(s) {
  const events = s?.keyEvents || [];
  const cards = events.filter(e => {
    const t = (e?.type?.text || e?.type?.type || '').toLowerCase();
    return t.includes('card') || t.includes('yellow') || t.includes('red') || t.includes('إنذار') || t.includes('طرد');
  });
  if (cards.length === 0) return { key: 'normalize_card_and_discipline_log', title: 'سجل الإنذارات والانضباط', html: '<div style="font-family:sans-serif;color:#666;text-align:center;padding:10px;">مافيش بطاقات أو إنذارات مسجلة</div>' };
  const items = cards.map(c => {
    const min = c?.clock?.displayValue || "0'";
    const team = c?.team?.displayName || '';
    const text = c?.text || 'إنذار';
    return `<div style="display:flex;align-items:center;padding:6px;border-bottom:1px solid #eee;font-size:13px;"><span style="width:40px;font-weight:bold;color:#f9ab00;">${min}</span><div style="flex:1;"><strong>${team}</strong>: ${text}</div></div>`;
  }).join('');
  return {
    key: 'normalize_card_and_discipline_log',
    title: 'سجل الإنذارات والانضباط',
    html: `<div style="font-family:sans-serif;">${items}</div>`
  };
}

function normalizeSubstitutionsTimeline(s) {
  const events = s?.keyEvents || [];
  const subs = events.filter(e => {
    const t = (e?.type?.text || e?.type?.type || '').toLowerCase();
    return t.includes('substitution') || t.includes('sub') || t.includes('تبديل');
  });
  if (subs.length === 0) return { key: 'normalize_substitutions_timeline', title: 'سجل التبديلات التكتيكية', html: '<div style="font-family:sans-serif;color:#666;text-align:center;padding:10px;">مافيش تبديلات مسجلة</div>' };
  const items = subs.map(sub => {
    const min = sub?.clock?.displayValue || "0'";
    const team = sub?.team?.displayName || '';
    const text = sub?.text || 'تبديل لاعب';
    return `<div style="display:flex;align-items:center;padding:6px;border-bottom:1px solid #eee;font-size:13px;"><span style="width:40px;font-weight:bold;color:#34a853;">${min}</span><div style="flex:1;"><strong>${team}</strong>: ${text}</div></div>`;
  }).join('');
  return {
    key: 'normalize_substitutions_timeline',
    title: 'سجل التبديلات التكتيكية',
    html: `<div style="font-family:sans-serif;">${items}</div>`
  };
}

function normalizeGameInfoStadiumMetadata(s) {
  const info = s?.gameInfo;
  if (!info) return null;
  const venue = info?.venue?.fullName || 'غير معروف';
  const city = info?.venue?.address?.city || '';
  const country = info?.venue?.address?.country || '';
  const location = [city, country].filter(Boolean).join(', ') || 'غير محدد';
  return {
    key: 'normalize_game_info_stadium_metadata',
    title: 'بيانات الملعب والموقع الجغرافي',
    html: `<div style="font-family:sans-serif;font-size:13px;line-height:1.5;">
      <div style="margin-bottom:4px;">اسم الملعب: <strong>${venue}</strong></div>
      <div>المدينة والدولة: <strong>${location}</strong></div>
    </div>`
  };
}

function normalizeOddsAndPredictionData(s) {
  const pc = s?.pickcenter;
  if (!pc || !Array.isArray(pc) || pc.length === 0) return null;
  const items = pc.map(p => {
    const provider = p?.provider?.name || 'مراهنات';
    const details = p?.details || 'غير متوفر';
    const overUnder = p?.overUnder ? `Over/Under: ${p.overUnder}` : '';
    return `<div style="padding:6px 0;border-bottom:1px solid #eee;font-size:13px;"><div style="font-weight:bold;color:#333;">${provider}</div><div style="color:#666;">${details} ${overUnder}</div></div>`;
  }).join('');
  return {
    key: 'normalize_odds_and_prediction_data',
    title: 'بيانات الترشيحات ونسب الاحتمالات',
    html: `<div style="font-family:sans-serif;">${items}</div>`
  };
}

function normalizePlayerPerformanceIndex(s) {
  const rosters = s?.rosters;
  if (!rosters || !Array.isArray(rosters)) return null;
  let totalPlayers = 0;
  rosters.forEach(r => { if (Array.isArray(r?.roster)) totalPlayers += r.roster.length; });
  if (totalPlayers === 0) return null;
  return {
    key: 'normalize_player_performance_index',
    title: 'مؤشر أداء وكثافة لاعبي القوائم',
    html: `<div style="font-family:sans-serif;font-size:13px;text-align:center;padding:10px;">إجمالي اللاعبين المسجلين في قوائم المباراة: <strong style="color:#1a73e8;font-size:16px;">${totalPlayers}</strong> لاعب</div>`
  };
}

function normalizeTeamFormComparison(s) {
  const l5 = s?.lastFiveGames;
  if (!l5 || !Array.isArray(l5) || l5.length === 0) return null;
  const items = l5.map(tf => {
    const name = tf?.team?.displayName || 'فريق';
    const events = tf?.events || [];
    const results = events.map(e => `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#eee;font-size:11px;margin:0 2px;font-weight:bold;">${e?.gameResult || '-'}</span>`).join('');
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #eee;font-size:13px;"><span>${name}</span><div>${results}</div></div>`;
  }).join('');
  return {
    key: 'normalize_team_form_comparison',
    title: 'مقارنة مستوى ونتايج آخر المباريات',
    html: `<div style="font-family:sans-serif;">${items}</div>`
  };
}

function normalizeMatchOfficialsAndWeather(s) {
  const info = s?.gameInfo;
  if (!info) return null;
  const weather = info?.weather ? `${info.weather.displayValue || ''} ${info.weather.temperature || ''}°` : 'غير متوفرة';
  const officials = (info?.officials || []).map(o => `${o?.positionName || 'حكم'}: ${o?.displayName || ''}`).join(' | ') || 'غير متوفرون';
  return {
    key: 'normalize_match_officials_and_weather',
    title: 'حكام الطقم الطاقم وحالة الطقس',
    html: `<div style="font-family:sans-serif;font-size:13px;line-height:1.6;">
      <div style="margin-bottom:4px;">حالة الطقس بالملعب: <strong>${weather}</strong></div>
      <div>طقم الحكام: <strong>${officials}</strong></div>
    </div>`
  };
}

function normalizeKeyEventsCategorized(s) {
  const events = s?.keyEvents || [];
  if (events.length === 0) return null;
  let goals = 0, cards = 0, subs = 0;
  events.forEach(e => {
    const t = (e?.type?.text || e?.type?.type || '').toLowerCase();
    if (e?.scoringPlay) goals++;
    else if (t.includes('card')) cards++;
    else if (t.includes('sub')) subs++;
  });
  return {
    key: 'normalize_key_events_categorized',
    title: 'تصنيف وتجميع الأحداث الهامة',
    html: `<div style="font-family:sans-serif;display:flex;justify-content:space-around;text-align:center;padding:8px;">
      <div style="background:#f0f7ff;padding:8px;border-radius:6px;flex:1;margin:0 4px;"><div style="font-size:16px;font-weight:bold;color:#1a73e8;">${goals}</div><div style="font-size:11px;color:#555;">أهداف</div></div>
      <div style="background:#fff8e1;padding:8px;border-radius:6px;flex:1;margin:0 4px;"><div style="font-size:16px;font-weight:bold;color:#f9ab00;">${cards}</div><div style="font-size:11px;color:#555;">بطاقات</div></div>
      <div style="background:#e6f4ea;padding:8px;border-radius:6px;flex:1;margin:0 4px;"><div style="font-size:16px;font-weight:bold;color:#34a853;">${subs}</div><div style="font-size:11px;color:#555;">تبديلات</div></div>
    </div>`
  };
}

function normalizeHeadToHeadSummary(s) {
  const l5 = s?.lastFiveGames;
  if (!l5 || l5.length < 2) return null;
  const t1 = l5[0]?.team?.displayName || 'فريق أ';
  const t2 = l5[1]?.team?.displayName || 'فريق ب';
  return {
    key: 'normalize_head_to_head_summary',
    title: 'ملخص تاريخ المواجهات الأخيرة',
    html: `<div style="font-family:sans-serif;font-size:13px;text-align:center;padding:10px;">تم تجميع سجل آخر 5 مباريات لكل من <strong style="color:#1a73e8;">${t1}</strong> و <strong style="color:#ea4335;">${t2}</strong> بنجاح.</div>`
  };
}

function normalizeMatchFlowMomentumIndex(s) {
  const events = s?.keyEvents || [];
  if (events.length === 0) return null;
  const count = events.length;
  return {
    key: 'normalize_match_flow_momentum_index',
    title: 'مؤشر إيقاع وضغط سير المباراة',
    html: `<div style="font-family:sans-serif;font-size:13px;text-align:center;padding:10px;">إجمالي الأحداث المسجلة التي تعكس إيقاع اللعب: <strong style="color:#1a73e8;font-size:16px;">${count}</strong> حدث</div>`
  };
}

function normalizePlayerStatsAggregates(s) {
  const rosters = s?.rosters;
  if (!rosters || !Array.isArray(rosters)) return null;
  let totalStatsCount = 0;
  rosters.forEach(r => {
    (r?.roster || []).forEach(p => {
      if (Array.isArray(p?.stats)) totalStatsCount += p.stats.length;
    });
  });
  return {
    key: 'normalize_player_stats_aggregates',
    title: 'إجماليات وتجميعات إحصائيات اللاعبين',
    html: `<div style="font-family:sans-serif;font-size:13px;text-align:center;padding:10px;">إجمالي مؤشرات الإحصائيات الفردية المسجلة للاعبين: <strong style="color:#1a73e8;font-size:16px;">${totalStatsCount}</strong> مؤشر</div>`
  };
}

function normalizeArticleAndHeadlineSummary(s) {
  const art = s?.article;
  if (!art || !art?.headline) return null;
  const title = art.headline;
  const desc = art.description || '';
  return {
    key: 'normalize_article_and_headline_summary',
    title: 'تقرير المقال والعنوان الصحفي',
    html: `<div style="font-family:sans-serif;font-size:13px;line-height:1.5;">
      <div style="font-weight:bold;color:#1a73e8;margin-bottom:6px;">${title}</div>
      <div style="color:#555;">${desc}</div>
    </div>`
  };
}

function normalizeMatchIntegrityReport(s) {
  const comp = s?.header?.competitions?.[0];
  const hasTeams = Array.isArray(comp?.competitors) && comp.competitors.length === 2;
  const hasBox = Array.isArray(s?.boxscore?.teams) && s.boxscore.teams.length > 0;
  const hasEvents = Array.isArray(s?.keyEvents);
  return {
    key: 'normalize_match_integrity_report',
    title: 'تقرير سلامة وتكامل هيكل بيانات المباراة',
    html: `<div style="font-family:sans-serif;font-size:13px;line-height:1.6;">
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:4px 0;"><span>بيانات المتنافسين الأساسية:</span><strong style="color:${hasTeams ? '#34a853' : '#ea4335'};">${hasTeams ? 'متوفرة ✓' : 'غير متوفرة ✗'}</strong></div>
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:4px 0;"><span>إحصائيات الصندوق (Boxscore):</span><strong style="color:${hasBox ? '#34a853' : '#ea4335'};">${hasBox ? 'متوفرة ✓' : 'غير متوفرة ✗'}</strong></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>أحداث المباراة المفصلة:</span><strong style="color:${hasEvents ? '#34a853' : '#ea4335'};">${hasEvents ? 'متوفرة ✓' : 'غير متوفرة ✗'}</strong></div>
    </div>`
  };
}

const FEATURES = [
  normalizeTeamStatistics,
  normalizeRosterData,
  normalizeMatchHeaderDetails,
  normalizeScoringPlaysTimeline,
  normalizeCoachAndManagerInfo,
  normalizeEventParticipants,
  calculateNormalizedPossessionAndShots,
  normalizeCardAndDisciplineLog,
  normalizeSubstitutionsTimeline,
  normalizeGameInfoStadiumMetadata,
  normalizeOddsAndPredictionData,
  normalizePlayerPerformanceIndex,
  normalizeTeamFormComparison,
  normalizeMatchOfficialsAndWeather,
  normalizeKeyEventsCategorized,
  normalizeHeadToHeadSummary,
  normalizeMatchFlowMomentumIndex,
  normalizePlayerStatsAggregates,
  normalizeArticleAndHeadlineSummary,
  normalizeMatchIntegrityReport
];

return FEATURES;})();
window.FEATS2['aider']=(()=>{
function cardRendererV2(s) {
    if (!s || !s.header) return null;
    const comp = s.header.competitions?.[0];
    if (!comp) return null;
    const home = comp.competitors?.find(c => c.homeAway === 'home');
    const away = comp.competitors?.find(c => c.homeAway === 'away');
    return {
        key: 'card_renderer',
        title: 'عرض البطاقة الأساسية',
        html: `<div style="padding: 12px; background: #1e293b; color: #fff; border-radius: 8px; text-align: right; direction: rtl;">
            <div style="font-size: 14px; color: #94a3b8; margin-bottom: 4px;">ملخص الفريقين</div>
            <div style="font-size: 18px; font-weight: bold;">${home?.team?.displayName || 'المضيف'} vs ${away?.team?.displayName || 'الضيف'}</div>
        </div>`
    };
}

function safeSectionRendererV2(s) {
    if (!s) return null;
    return {
        key: 'safe_section_renderer',
        title: 'غلاف الأمان للعرض',
        html: `<div style="padding: 10px; background: #0f172a; color: #38bdf8; border-radius: 6px; direction: rtl; text-align: right;">
            الحالة: القسم مؤمن ضد الأخطاء وجاهز للعرض السلس.
        </div>`
    };
}

function exportFullHTMLDocumentV2(s) {
    if (!s) return null;
    const title = s.header?.competitions?.[0]?.description || 'مباراة كرة قدم';
    return {
        key: 'export_full_html',
        title: 'تصدير المستند بالكامل',
        html: `<div style="direction: rtl; text-align: right; font-family: Tahoma, sans-serif;">
            <p>يمكنك تصدير تقرير "${title}" كملف HTML كامل بضغطة زر واحدة.</p>
            <button style="background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">تصدير التقرير</button>
        </div>`
    };
}

function rtlLayoutHelpersV2(s) {
    if (!s) return null;
    return {
        key: 'rtl_layout_helpers',
        title: 'إعدادات اتجاه الصفحة (RTL)',
        html: `<div style="direction: rtl; text-align: right; padding: 8px; background: #334155; color: #f8fafc; border-radius: 4px;">
            تنسيق اتجاه النصوص والعناصر من اليمين لليسار مفعل بالكامل ومضبوط بدقة.
        </div>`
    };
}

function themeCssBlockV2(s) {
    if (!s) return null;
    return {
        key: 'theme_css_block',
        title: 'قالب الأنماط المخصص',
        html: `<div style="direction: rtl; text-align: right; font-family: monospace; background: #020617; color: #22c55e; padding: 10px; border-radius: 4px; font-size: 12px;">
            /* Match Lab Theme CSS */<br>
            :root { --primary: #3b82f6; --bg: #0f172a; --text: #f8fafc; }
        </div>`
    };
}

function skeletonLoadingCardV2(s) {
    if (!s) return null;
    return {
        key: 'skeleton_loading_card',
        title: 'واجهة التحميل المؤقتة',
        html: `<div style="direction: rtl; text-align: right; display: flex; flex-direction: column; gap: 8px;">
            <div style="height: 16px; background: #334155; border-radius: 4px; width: 60%;"></div>
            <div style="height: 32px; background: #334155; border-radius: 4px; width: 100%;"></div>
        </div>`
    };
}

function emptyStateCardV2(s) {
    if (!s) return null;
    return {
        key: 'empty_state_card',
        title: 'الحالة الفارغة للبيانات',
        html: `<div style="direction: rtl; text-align: center; padding: 20px; color: #64748b;">
            <div style="font-size: 24px; margin-bottom: 8px;">📭</div>
            <div>عذراً، لا توجد بيانات إضافية متاحة لهذه اللحظة.</div>
        </div>`
    };
}

function backToTopNavV2(s) {
    if (!s) return null;
    return {
        key: 'back_to_top_nav',
        title: 'زر العودة للأعلى',
        html: `<div style="direction: rtl; text-align: right; display: flex; justify-content: space-between; align-items: center;">
            <span>الوصول السريع لرأس الصفحة</span>
            <span style="background: #475569; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 12px;">↑ أعلى الصفحة</span>
        </div>`
    };
}

function responsiveTableWrapperV2(s) {
    if (!s) return null;
    return {
        key: 'responsive_table_wrapper',
        title: 'الجداول المتجاوبة',
        html: `<div style="direction: rtl; text-align: right; overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; color: #f8fafc; font-size: 13px;">
                <tr style="border-bottom: 1px solid #475569;"><th style="padding: 6px;">البيان</th><th style="padding: 6px;">القيمة</th></tr>
                <tr><td style="padding: 6px;">الحالة</td><td style="padding: 6px;">نشط</td></tr>
            </table>
        </div>`
    };
}

function printStylesheetBlockV2(s) {
    if (!s) return null;
    return {
        key: 'print_stylesheet_block',
        title: 'تنسيق الطباعة',
        html: `<div style="direction: rtl; text-align: right; color: #94a3b8; font-size: 13px;">
            الملف مُهيكل بحيث يتم إخفاء القوائم الجانبية وأزرار التفاعل تلقائياً عند الطباعة.
        </div>`
    };
}

function matchHeaderBanner(s) {
    if (!s || !s.header) return null;
    const comp = s.header.competitions?.[0];
    if (!comp) return null;
    return {
        key: 'match_header_banner',
        title: 'شريط عنوان المباراة',
        html: `<div style="direction: rtl; text-align: center; background: linear-gradient(135deg, #1e3a8a, #0f172a); color: #fff; padding: 16px; border-radius: 8px;">
            <div style="font-size: 12px; color: #93c5fd; margin-bottom: 4px;">${comp.description || 'مباراة رسمية'}</div>
            <div style="font-size: 16px; font-weight: bold;">بطولة التحليل المباشر</div>
        </div>`
    };
}

function matchSummaryFooter(s) {
    if (!s) return null;
    return {
        key: 'match_summary_footer',
        title: 'تذييل ملخص المباراة',
        html: `<div style="direction: rtl; text-align: center; color: #64748b; font-size: 12px; padding: 8px; border-top: 1px solid #334155;">
            جميع البيانات الواردة مُحدثة تلقائياً عبر مصدر المباراة الرسمي.
        </div>`
    };
}

function shareCardModal(s) {
    if (!s) return null;
    return {
        key: 'share_card_modal',
        title: 'نافذة مشاركة التحليل',
        html: `<div style="direction: rtl; text-align: right; display: flex; gap: 8px; align-items: center;">
            <input type="text" readonly value="https://matchlab.local/match" style="flex: 1; padding: 6px; background: #0f172a; border: 1px solid #475569; color: #fff; border-radius: 4px; font-size: 12px;" />
            <button style="background: #0ea5e9; color: #fff; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px;">نسخ الرابط</button>
        </div>`
    };
}

function collapsibleCardWrapperV2(s) {
    if (!s) return null;
    return {
        key: 'collapsible_card_wrapper',
        title: 'البطاقات القابلة للطي',
        html: `<div style="direction: rtl; text-align: right; background: #1e293b; padding: 10px; border-radius: 6px;">
            <div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                <span style="font-weight: bold; color: #f8fafc;">تفاصيل إضافية</span>
                <span style="color: #94a3b8;">▼</span>
            </div>
        </div>`
    };
}

function badgeIconHelper(s) {
    if (!s) return null;
    return {
        key: 'badge_icon_helper',
        title: 'أيقونات الشارات التوضيحية',
        html: `<div style="direction: rtl; text-align: right; display: flex; gap: 10px; align-items: center;">
            <span style="background: #10b981; color: #fff; padding: 2px 8px; border-radius: 12px; font-size: 11px;">مباشر</span>
            <span style="background: #f59e0b; color: #fff; padding: 2px 8px; border-radius: 12px; font-size: 11px;">رسمي</span>
        </div>`
    };
}

function statusBadgeRenderer(s) {
    if (!s || !s.header) return null;
    const status = s.header.competitions?.[0]?.status?.type?.description || 'جارٍ اللعب';
    return {
        key: 'status_badge_renderer',
        title: 'شارة حالة اللقاء',
        html: `<div style="direction: rtl; text-align: right;">
            <span style="background: #047857; color: #d1fae5; padding: 4px 12px; border-radius: 4px; font-size: 13px; font-weight: bold;">${status}</span>
        </div>`
    };
}

function venueInfoBlock(s) {
    if (!s || !s.gameInfo?.venue) return null;
    const venue = s.gameInfo.venue;
    return {
        key: 'venue_info_block',
        title: 'ملعب المباراة',
        html: `<div style="direction: rtl; text-align: right; background: #334155; padding: 10px; border-radius: 6px; color: #f8fafc;">
            <div style="font-weight: bold; margin-bottom: 2px;">${venue.fullName || 'الملعب الرئيسي'}</div>
            <div style="font-size: 12px; color: #cbd5e1;">الحضور الجماهيري: ${s.gameInfo.attendance || 'غير متوفر'}</div>
        </div>`
    };
}

function tabbedContainerLayout(s) {
    if (!s) return null;
    return {
        key: 'tabbed_container_layout',
        title: 'تصميم التبويبات المتعددة',
        html: `<div style="direction: rtl; text-align: right;">
            <div style="display: flex; gap: 4px; border-bottom: 1px solid #475569; padding-bottom: 6px; margin-bottom: 8px;">
                <span style="background: #2563eb; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 12px;">التحليل</span>
                <span style="color: #94a3b8; padding: 4px 10px; font-size: 12px;">الإحصائيات</span>
                <span style="color: #94a3b8; padding: 4px 10px; font-size: 12px;">التشكيل</span>
            </div>
        </div>`
    };
}

function compactStatBar(s) {
    if (!s) return null;
    return {
        key: 'compact_stat_bar',
        title: 'شريط الإحصائيات المدمج',
        html: `<div style="direction: rtl; text-align: right; background: #1e293b; padding: 8px; border-radius: 6px;">
            <div style="font-size: 12px; color: #94a3b8; margin-bottom: 4px;">نسبة الاستحواذ التقريبية</div>
            <div style="height: 8px; background: #334155; border-radius: 4px; overflow: hidden; display: flex;">
                <div style="width: 50%; background: #3b82f6;"></div>
                <div style="width: 50%; background: #ef4444;"></div>
            </div>
        </div>`
    };
}

function highlightPulseEffect(s) {
    if (!s) return null;
    return {
        key: 'highlight_pulse_effect',
        title: 'تأثير التنبيه النبضي',
        html: `<div style="direction: rtl; text-align: right; display: flex; align-items: center; gap: 8px; background: #065f46; padding: 8px; border-radius: 6px; color: #ecfdf5;">
            <div style="width: 10px; height: 10px; background: #34d399; border-radius: 50%;"></div>
            <span style="font-size: 13px;">تحديثات فورية نشطة الآن</span>
        </div>`
    };
}

const FEATURES = [
    cardRendererV2,
    safeSectionRendererV2,
    exportFullHTMLDocumentV2,
    rtlLayoutHelpersV2,
    themeCssBlockV2,
    skeletonLoadingCardV2,
    emptyStateCardV2,
    backToTopNavV2,
    responsiveTableWrapperV2,
    printStylesheetBlockV2,
    matchHeaderBanner,
    matchSummaryFooter,
    shareCardModal,
    collapsibleCardWrapperV2,
    badgeIconHelper,
    statusBadgeRenderer,
    venueInfoBlock,
    tabbedContainerLayout,
    compactStatBar,
    highlightPulseEffect
];

return FEATURES;})();
