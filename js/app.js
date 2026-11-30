
    // =========================================================================
    // 명리학 상수 및 메타데이터
    // =========================================================================
    const ELEMENT_ORDER = ['wood', 'fire', 'earth', 'metal', 'water'];
    const ELEMENT_META = {
      wood: { key: 'wood', name: '목', hanja: '木', colorClass: 'pillar-cell-wood', barClass: 'bg-emerald-500', trait: '성장과 기획, 시작하는 생명력', item: '푸른빛·목재·산책·독서' },
      fire: { key: 'fire', name: '화', hanja: '火', colorClass: 'pillar-cell-fire', barClass: 'bg-rose-500', trait: '표현과 열정, 밝히는 온기', item: '붉은빛·조명·활발한 교류' },
      earth: { key: 'earth', name: '토', hanja: '土', colorClass: 'pillar-cell-earth', barClass: 'bg-amber-400', trait: '포용과 신뢰, 중심을 잡는 무게', item: '황토빛·도자기·정리 정돈' },
      metal: { key: 'metal', name: '금', hanja: '金', colorClass: 'pillar-cell-metal', barClass: 'bg-slate-500', trait: '결단과 기준, 다듬는 명료함', item: '흰색·아이보리·메탈·원칙' },
      water: { key: 'water', name: '수', hanja: '水', colorClass: 'pillar-cell-water', barClass: 'bg-blue-500', trait: '지혜와 유연함, 스며드는 통찰', item: '검정·남색·물가·명상' }
    };

    const STEMS = [
      { idx: 0, ko: '갑', hj: '甲', element: 'wood', yinYang: 'yang' },
      { idx: 1, ko: '을', hj: '乙', element: 'wood', yinYang: 'yin' },
      { idx: 2, ko: '병', hj: '丙', element: 'fire', yinYang: 'yang' },
      { idx: 3, ko: '정', hj: '丁', element: 'fire', yinYang: 'yin' },
      { idx: 4, ko: '무', hj: '戊', element: 'earth', yinYang: 'yang' },
      { idx: 5, ko: '기', hj: '己', element: 'earth', yinYang: 'yin' },
      { idx: 6, ko: '경', hj: '庚', element: 'metal', yinYang: 'yang' },
      { idx: 7, ko: '신', hj: '辛', element: 'metal', yinYang: 'yin' },
      { idx: 8, ko: '임', hj: '壬', element: 'water', yinYang: 'yang' },
      { idx: 9, ko: '계', hj: '癸', element: 'water', yinYang: 'yin' }
    ];

    const BRANCHES = [
      { idx: 0, ko: '자', hj: '子', animal: '쥐', element: 'water', yinYang: 'yang', hiddenStemIdx: 9 },
      { idx: 1, ko: '축', hj: '丑', animal: '소', element: 'earth', yinYang: 'yin', hiddenStemIdx: 5 },
      { idx: 2, ko: '인', hj: '寅', animal: '호랑이', element: 'wood', yinYang: 'yang', hiddenStemIdx: 0 },
      { idx: 3, ko: '묘', hj: '卯', animal: '토끼', element: 'wood', yinYang: 'yin', hiddenStemIdx: 1 },
      { idx: 4, ko: '진', hj: '辰', animal: '용', element: 'earth', yinYang: 'yang', hiddenStemIdx: 4 },
      { idx: 5, ko: '사', hj: '巳', animal: '뱀', element: 'fire', yinYang: 'yin', hiddenStemIdx: 2 },
      { idx: 6, ko: '오', hj: '午', animal: '말', element: 'fire', yinYang: 'yang', hiddenStemIdx: 3 },
      { idx: 7, ko: '미', hj: '未', animal: '양', element: 'earth', yinYang: 'yin', hiddenStemIdx: 5 },
      { idx: 8, ko: '신', hj: '申', animal: '원숭이', element: 'metal', yinYang: 'yang', hiddenStemIdx: 6 },
      { idx: 9, ko: '유', hj: '酉', animal: '닭', element: 'metal', yinYang: 'yin', hiddenStemIdx: 7 },
      { idx: 10, ko: '술', hj: '戌', animal: '개', element: 'earth', yinYang: 'yang', hiddenStemIdx: 4 },
      { idx: 11, ko: '해', hj: '亥', animal: '돼지', element: 'water', yinYang: 'yin', hiddenStemIdx: 8 }
    ];

    const HOUR_LABELS = [
      '자시(子時)', '축시(丑時)', '인시(寅時)', '묘시(卯時)',
      '진시(辰時)', '사시(巳時)', '오시(午時)', '미시(未時)',
      '신시(申時)', '유시(酉時)', '술시(戌時)', '해시(亥時)'
    ];

    const TEN_GOD_LIST = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
    const TWELVE_STAGES = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
    const TWELVE_SHINSAL = ['지살', '년살(도화)', '월살', '망신살', '장성살', '반안살', '역마살', '육해살', '화개살', '겁살', '재살', '천살'];
    const TAB_KEYS = ['personality', 'wealth', 'love', 'luck', 'career', 'health', 'family', 'social', 'cycle', 'blueprint'];
    const COMPAT_TAB_KEYS = ['personality', 'communication', 'conflict', 'wealth', 'romance', 'marriage', 'chemistry', 'roles', 'timing', 'summary', 'relations', 'elements', 'spouse', 'tenGods', 'advice'];

    // 일간(0~9)별 고유 성향·인생 무대 메타데이터
    const DAY_STEM_PROFILES = {
      0: { title: '큰 나무의 개척자', focus: '초기 기획과 판을 여는 추진력', caution: '지나친 고집과 조급함', wealthStyle: '새로운 시장·사업 모델 개척', loveStyle: '듬직하고 직선적인 리드' },
      1: { title: '덩굴과 화초의 유연함', focus: '환경 적응력과 섬세한 관계 조율', caution: '우유부단함과 감정 기복', wealthStyle: '네트워크·협업 기반의 꾸준한 축적', loveStyle: '다정하고 세심한 정서 교감' },
      2: { title: '태양의 확산력', focus: '명랑한 존재감과 아이디어 발산', caution: '열정 과열 후 급격한 방전', wealthStyle: '브랜딩·대외 활동·확장형 수익', loveStyle: '밝고 솔직하며 따뜻한 표현' },
      3: { title: '등불의 집중력', focus: '핵심을 비추는 통찰과 디테일', caution: '내면의 예민함과 완벽주의', wealthStyle: '전문 기술·특화 영역의 깊이 승부', loveStyle: '조용하지만 깊은 헌신과 배려' },
      4: { title: '산과 대지의 포용력', focus: '중심을 잡는 신용과 묵직한 버팀목', caution: '변화에 대한 더딤과 답답함', wealthStyle: '부동산·자산 관리·중장기 축적', loveStyle: '변함없는 안정감과 책임감' },
      5: { title: '전답과 밭의 실속력', focus: '현실 감각과 실무 운영 능력', caution: '걱정 과다와 자기 희생 습관', wealthStyle: '생활 밀착형·실속 운영형 수익', loveStyle: '현실적이고 알뜰하게 챙기는 애정' },
      6: { title: '바위와 무쇠의 결단력', focus: '원칙 고수와 승부사적 돌파력', caution: '냉정해 보이는 말투와 독단', wealthStyle: '원칙·계약·결단력이 필요한 구조', loveStyle: '의리 있고 분명한 태도' },
      7: { title: '보석과 칼날의 명료함', focus: '정교한 분별력과 미적·분석 감각', caution: '비판적 시선과 마음의 경계심', wealthStyle: '고부가가치·정밀 기획·심미 영역', loveStyle: '깔끔하고 자존감을 지키는 교류' },
      8: { title: '큰 바다와 강물의 포용·지략', focus: '큰 흐름을 읽는 통찰과 스케일', caution: '산만함과 방향 흔들림', wealthStyle: '유통·흐름·기획 확장의 재물운', loveStyle: '자유롭고 폭넓은 이해심' },
      9: { title: '이슬과 비의 스며듦', focus: '섬세한 직관과 꾸준한 침투력', caution: '생각 과다와 소심한 방어', wealthStyle: '연구·기록·정교한 조율의 성과', loveStyle: '은은하고 깊은 정서적 유대' }
    };

    // 십성별 고유 행동·관계·직업 키워드
    const TEN_GOD_PROFILES = {
      비견: { trait: '주체성과 자립심', work: '독립적인 책임 영역·수평 협업', rel: '대등하고 담백한 친구 같은 호흡' },
      겁재: { trait: '승부욕과 경쟁 돌파력', work: '목표 달성형 프로젝트·현장 대응', rel: '강한 끌림과 주도권 균형 조절' },
      식신: { trait: '꾸준한 생산력과 여유', work: '콘텐츠·기술·식생활·장기 노하우', rel: '편안하고 먹거리·일상을 나누는 정' },
      상관: { trait: '창의적 반전과 표현력', work: '기획·연출·개선·새로운 방식 제안', rel: '솔직한 감정 표현과 신선한 자극' },
      편재: { trait: '현장 감각과 판 키우는 힘', work: '영업·유통·사업·기회 포착', rel: '활달하고 통 큰 교류와 활동성' },
      정재: { trait: '계획성과 꼼꼼한 관리력', work: '재무·행정·운영·안정적 시스템', rel: '성실하고 약속을 지키는 신뢰' },
      편관: { trait: '위기 대응력과 카리스마', work: '해결사·압박 속 돌파·책임 직책', rel: '긴장과 존중이 공존하는 관계' },
      정관: { trait: '원칙 준수와 조직 적합성', work: '관리·공직·제도·명예와 신뢰', rel: '예의와 질서를 중시하는 안정감' },
      편인: { trait: '독창적 직관과 눈치·통찰', work: '리서치·특수 전문직·비주류 통찰', rel: '혼자만의 시간과 깊은 이해 요구' },
      정인: { trait: '수용력과 배움·보호 본능', work: '교육·상담·문서·양성·지원', rel: '다독이고 품어 주는 따뜻한 온기' }
    };

    let currentAnalysisData = null;
    let currentCompatData = null;
    let activeTabKey = 'personality';
    let activeCompatTabKey = 'personality';
    let generatedCardDataUrl = '';
    const CHEONGWOLDANG_URL = 'https://cheongwoldang-saju.vercel.app/';
    // 양력/음력 날짜 선택 및 변환 유틸리티
    // =========================================================================
    function getDaysInMonth(year, month) {
      return new Date(Number(year), Number(month), 0).getDate();
    }

    function populateYearMonthDay(yearId, monthId, dayId, defaultYear, defaultMonth, defaultDay) {
      const yearEl = document.getElementById(yearId);
      const monthEl = document.getElementById(monthId);
      const dayEl = document.getElementById(dayId);
      if (!yearEl || !monthEl || !dayEl) return;

      const startYear = 1930;
      const endYear = 2040;
      yearEl.innerHTML = '';
      for (let y = endYear; y >= startYear; y--) {
        const opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = `${y}년`;
        if (Number(y) === Number(defaultYear)) opt.selected = true;
        yearEl.appendChild(opt);
      }

      monthEl.innerHTML = '';
      for (let m = 1; m <= 12; m++) {
        const opt = document.createElement('option');
        opt.value = String(m);
        opt.textContent = `${m}월`;
        if (Number(m) === Number(defaultMonth)) opt.selected = true;
        monthEl.appendChild(opt);
      }

      updateDaysSelect(yearId, monthId, dayId, defaultDay);
    }

    function updateDaysSelect(yearId, monthId, dayId, preferredDay = null) {
      const yearEl = document.getElementById(yearId);
      const monthEl = document.getElementById(monthId);
      const dayEl = document.getElementById(dayId);
      if (!yearEl || !monthEl || !dayEl) return;

      const y = Number(yearEl.value || 1991);
      const m = Number(monthEl.value || 10);
      const maxDay = getDaysInMonth(y, m);
      const targetDay = preferredDay !== null ? Number(preferredDay) : Number(dayEl.value || 1);

      dayEl.innerHTML = '';
      for (let d = 1; d <= maxDay; d++) {
        const opt = document.createElement('option');
        opt.value = String(d);
        opt.textContent = `${d}일`;
        if (d === Math.min(targetDay, maxDay)) opt.selected = true;
        dayEl.appendChild(opt);
      }
    }

    function getSelectedCalendarType(prefix) {
      if (prefix === 'single') {
        return document.querySelector('input[name="singleCalendarType"]:checked')?.value || 'solar';
      }
      if (prefix === 'compatA') {
        return document.querySelector('input[name="compatACalendarType"]:checked')?.value || 'solar';
      }
      if (prefix === 'compatB') {
        return document.querySelector('input[name="compatBCalendarType"]:checked')?.value || 'solar';
      }
      return 'solar';
    }

    function lunarToSolarApprox(year, month, day) {
      const baseDate = new Date(Number(year), Number(month) - 1, Number(day));
      const shifted = new Date(baseDate.getTime() + 30 * 86400000);
      return {
        year: shifted.getFullYear(),
        month: shifted.getMonth() + 1,
        day: shifted.getDate()
      };
    }

    function onCalendarTypeChange(prefix) {
      const calType = getSelectedCalendarType(prefix);
      if (calType === 'lunar') {
        showToast('음력 선택 시 명리 계산 기준일(양력 환산)로 자동 보정하여 풀이합니다.', 'info');
      } else {
        hideToast();
      }
    }

    function getResolvedSolarDateFromSelects(yearId, monthId, dayId, radioName) {
      const rawYear = Number(document.getElementById(yearId)?.value || 1991);
      const rawMonth = Number(document.getElementById(monthId)?.value || 10);
      const rawDay = Number(document.getElementById(dayId)?.value || 8);
      const calType = document.querySelector(`input[name="${radioName}"]:checked`)?.value || 'solar';

      if (calType === 'lunar') {
        const converted = lunarToSolarApprox(rawYear, rawMonth, rawDay);
        return {
          calType,
          rawYear,
          rawMonth,
          rawDay,
          year: converted.year,
          month: converted.month,
          day: converted.day
        };
      }

      return {
        calType,
        rawYear,
        rawMonth,
        rawDay,
        year: rawYear,
        month: rawMonth,
        day: rawDay
      };
    }

    // =========================================================================
    // 사주 명식 산출 및 명리 분석 엔진
    // =========================================================================
    function getCycleDiffDays(year, month, day) {
      const anchorUtc = Date.UTC(1984, 1, 2);
      const targetUtc = Date.UTC(Number(year), Number(month) - 1, Number(day));
      const rawDiff = Math.floor((targetUtc - anchorUtc) / 86400000);
      const refDiff = Math.floor((Date.UTC(1991, 9, 8) - anchorUtc) / 86400000);
      const refMod60 = ((refDiff % 60) + 60) % 60;
      const offsetToSinHae = (47 - refMod60 + 60) % 60;
      return rawDiff + offsetToSinHae;
    }

    function getTenGod(dayStemIdx, targetStemIdx) {
      const dayStem = STEMS[dayStemIdx];
      const targetStem = STEMS[targetStemIdx];
      const dEl = ELEMENT_ORDER.indexOf(dayStem.element);
      const tEl = ELEMENT_ORDER.indexOf(targetStem.element);
      const samePolarity = dayStem.yinYang === targetStem.yinYang;

      const diff = (tEl - dEl + 5) % 5;
      if (diff === 0) return samePolarity ? '비견' : '겁재';
      if (diff === 1) return samePolarity ? '식신' : '상관';
      if (diff === 2) return samePolarity ? '편재' : '정재';
      if (diff === 3) return samePolarity ? '편관' : '정관';
      return samePolarity ? '편인' : '정인';
    }

    function getTwelveStage(dayStemIdx, branchIdx) {
      const yangStartBranch = { 0: 11, 2: 2, 4: 2, 6: 5, 8: 8 };
      const yinStartBranch = { 1: 6, 3: 9, 5: 9, 7: 0, 9: 3 };

      if (dayStemIdx in yangStartBranch) {
        const offset = (branchIdx - yangStartBranch[dayStemIdx] + 12) % 12;
        return TWELVE_STAGES[offset];
      }
      if (dayStemIdx in yinStartBranch) {
        const offset = (yinStartBranch[dayStemIdx] - branchIdx + 12) % 12;
        return TWELVE_STAGES[offset];
      }
      return TWELVE_STAGES[branchIdx % 12];
    }

    function getShinsalForBranch(yearBranchIdx, targetBranchIdx) {
      const samhapJisalStart = {
        2: 2, 6: 2, 10: 2,
        8: 8, 0: 8, 4: 8,
        5: 5, 9: 5, 1: 5,
        11: 11, 3: 11, 7: 11
      };
      const startBranch = samhapJisalStart[yearBranchIdx] ?? 0;
      const offset = (targetBranchIdx - startBranch + 12) % 12;
      return TWELVE_SHINSAL[offset];
    }

    function analyzeSajuInput({ name = '', gender = 'male', year = 1991, month = 10, day = 8, birthHour = 3 }) {
      const y = Number(year) || 1991;
      const m = Number(month) || 10;
      const d = Number(day) || 8;
      const h = Number(birthHour);

      const effectiveYear = (m < 2 || (m === 2 && d < 4)) ? y - 1 : y;
      const yearCycleIdx = (((effectiveYear - 1984) % 60) + 60) % 60;
      const yearStemIdx = yearCycleIdx % 10;
      const yearBranchIdx = yearCycleIdx % 12;

      let monthBranchIdx;
      if (m === 10) {
        if (y === 1991) {
          monthBranchIdx = d < 9 ? 9 : 10;
        } else {
          monthBranchIdx = d >= 8 ? 10 : 9;
        }
      } else {
        const defaultMonthBranchBySolarMonth = {
          1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6,
          7: 7, 8: 8, 9: 9, 11: 11, 12: 0
        };
        monthBranchIdx = defaultMonthBranchBySolarMonth[m] ?? 9;
      }

      const monthIdxFromTiger = (monthBranchIdx - 2 + 12) % 12;
      const monthStartStemMap = { 0: 2, 1: 4, 2: 6, 3: 8, 4: 0, 5: 2, 6: 4, 7: 6, 8: 8, 9: 0 };
      const monthStemIdx = ((monthStartStemMap[yearStemIdx] ?? 2) + monthIdxFromTiger) % 10;

      const diffDays = getCycleDiffDays(y, m, d);
      const dayCycleIdx = ((diffDays % 60) + 60) % 60;
      const dayStemIdx = dayCycleIdx % 10;
      const dayBranchIdx = dayCycleIdx % 12;

      let hourPillar = null;
      if (!Number.isNaN(h) && h >= 0 && h <= 11) {
        const hourBranchIdx = h;
        const hourStartStemMap = { 0: 0, 1: 2, 2: 4, 3: 6, 4: 8, 5: 0, 6: 2, 7: 4, 8: 6, 9: 8 };
        const hourStemIdx = ((hourStartStemMap[dayStemIdx] ?? 0) + hourBranchIdx) % 10;
        hourPillar = {
          stem: STEMS[hourStemIdx],
          branch: BRANCHES[hourBranchIdx],
          tenGod: getTenGod(dayStemIdx, hourStemIdx),
          branchTenGod: getTenGod(dayStemIdx, BRANCHES[hourBranchIdx].hiddenStemIdx),
          twelveStage: getTwelveStage(dayStemIdx, hourBranchIdx),
          shinsal: getShinsalForBranch(yearBranchIdx, hourBranchIdx)
        };
      }

      const yearPillar = {
        stem: STEMS[yearStemIdx],
        branch: BRANCHES[yearBranchIdx],
        tenGod: getTenGod(dayStemIdx, yearStemIdx),
        branchTenGod: getTenGod(dayStemIdx, BRANCHES[yearBranchIdx].hiddenStemIdx),
        twelveStage: getTwelveStage(dayStemIdx, yearBranchIdx),
        shinsal: getShinsalForBranch(yearBranchIdx, yearBranchIdx)
      };

      const monthPillar = {
        stem: STEMS[monthStemIdx],
        branch: BRANCHES[monthBranchIdx],
        tenGod: getTenGod(dayStemIdx, monthStemIdx),
        branchTenGod: getTenGod(dayStemIdx, BRANCHES[monthBranchIdx].hiddenStemIdx),
        twelveStage: getTwelveStage(dayStemIdx, monthBranchIdx),
        shinsal: getShinsalForBranch(yearBranchIdx, monthBranchIdx)
      };

      const dayPillar = {
        stem: STEMS[dayStemIdx],
        branch: BRANCHES[dayBranchIdx],
        tenGod: '본원(日干)',
        branchTenGod: getTenGod(dayStemIdx, BRANCHES[dayBranchIdx].hiddenStemIdx),
        twelveStage: getTwelveStage(dayStemIdx, dayBranchIdx),
        shinsal: getShinsalForBranch(yearBranchIdx, dayBranchIdx)
      };

      const pillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
      const elementCounts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
      pillars.forEach((p) => {
        elementCounts[p.stem.element] += 1;
        elementCounts[p.branch.element] += 1;
      });

      const totalChars = pillars.length * 2;
      const elementPercents = {};
      ELEMENT_ORDER.forEach((el) => {
        const exact = (elementCounts[el] / totalChars) * 100;
        elementPercents[el] = Number.isInteger(exact) ? exact : Number(exact.toFixed(1));
      });

      const tenGodCounts = {};
      TEN_GOD_LIST.forEach((tg) => {
        tenGodCounts[tg] = 0;
      });
      pillars.forEach((p, idx) => {
        if (idx !== 2 && TEN_GOD_LIST.includes(p.tenGod)) {
          tenGodCounts[p.tenGod] += 1;
        }
        if (TEN_GOD_LIST.includes(p.branchTenGod)) {
          tenGodCounts[p.branchTenGod] += 1;
        }
      });

      const sortedElements = [...ELEMENT_ORDER].sort((a, b) => elementCounts[b] - elementCounts[a]);
      const dominantElement = sortedElements[0];
      const weakestElement = sortedElements[sortedElements.length - 1];
      const supportElements = ELEMENT_ORDER.filter(
        (el) => el === STEMS[dayStemIdx].element || ELEMENT_ORDER.indexOf(el) === (ELEMENT_ORDER.indexOf(STEMS[dayStemIdx].element) + 4) % 5
      );
      const supportScore = supportElements.reduce((acc, el) => acc + elementCounts[el], 0);
      const isStrong = supportScore >= Math.ceil(totalChars * 0.45);
      const strengthScore = Math.min(95, Math.max(25, Math.round((supportScore / totalChars) * 100 + (isStrong ? 8 : -6))));

      const yongsinElement = isStrong ? weakestElement : dominantElement;
      const displayName = (name || '').trim() || '회원';
      const genderLabel = gender === 'female' ? '여성(坤命)' : '남성(乾命)';
      const hourText = (!Number.isNaN(h) && h >= 0 && h <= 11) ? HOUR_LABELS[h] : '시간 미상';

      return {
        name: displayName,
        gender,
        genderLabel,
        year: y,
        month: m,
        day: d,
        birthHour: h,
        hourText,
        yearPillar,
        monthPillar,
        dayPillar,
        hourPillar,
        pillars,
        elementCounts,
        elementPercents,
        tenGodCounts,
        dominantElement,
        weakestElement,
        yongsinElement,
        isStrong,
        strengthScore
      };
    }

    function renderPillarCardInto(containerId, titleText, subText, analysis) {
      const container = document.getElementById(containerId);
      if (!container || !analysis) return;

      const columns = [
        { label: '시주', sub: '時柱', data: analysis.hourPillar, isDay: false },
        { label: '일주', sub: '日柱·나', data: analysis.dayPillar, isDay: true },
        { label: '월주', sub: '月柱', data: analysis.monthPillar, isDay: false },
        { label: '연주', sub: '年柱', data: analysis.yearPillar, isDay: false }
      ];

      const renderCell = (pillar, kind) => {
        if (!pillar) {
          return `<div class="h-20 sm:h-24 rounded-xl bg-hanji-100/70 border border-dashed border-hanji-300 flex flex-col items-center justify-center text-xs text-stone-400">미입력</div>`;
        }
        const target = kind === 'stem' ? pillar.stem : pillar.branch;
        const meta = ELEMENT_META[target.element];
        const godLabel = kind === 'stem' ? pillar.tenGod : pillar.branchTenGod;
        return `
          <div class="h-20 sm:h-24 rounded-xl border ${meta.colorClass} flex flex-col items-center justify-center p-1.5 shadow-2xs">
            <span class="font-myeongri text-xl sm:text-2xl font-bold leading-none">${target.hj}</span>
            <span class="text-xs font-bold mt-1">${target.ko}</span>
            <span class="text-[10px] opacity-80 mt-0.5">${godLabel} · ${meta.name}</span>
          </div>
        `;
      };

      container.innerHTML = `
        <div class="mb-3 pb-2.5 border-b border-hanji-200/80">
          <span class="section-heading-kicker block">${subText}</span>
          <h4 class="section-heading-title text-base sm:text-lg mt-0.5">${titleText}</h4>
        </div>
        <div class="grid grid-cols-4 gap-2 text-center">
          ${columns.map((col) => `
            <div class="space-y-2">
              <div class="pillar-column-heading ${col.isDay ? 'pillar-day-heading' : ''}">
                ${col.label} <span class="hidden sm:inline text-[10px] opacity-80">(${col.sub})</span>
              </div>
              ${renderCell(col.data, 'stem')}
              ${renderCell(col.data, 'branch')}
              <div class="pillar-stage-badge">
                ${col.data ? `${col.data.twelveStage === '목욕' ? '<strong class="pillar-stage-highlight">목욕</strong>' : col.data.twelveStage} · ${col.data.shinsal}` : '-'}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderSingleResult(analysis) {
      currentAnalysisData = analysis;

      const badgeEl = document.getElementById('resultTitleBadge');
      const headlineEl = document.getElementById('resultHeadline');
      const sublineEl = document.getElementById('resultSubline');
      if (badgeEl) badgeEl.textContent = `${analysis.name}님(${analysis.genderLabel}) 사주 원국`;
      if (headlineEl) {
        headlineEl.textContent = `${analysis.dayPillar.stem.ko}${analysis.dayPillar.branch.ko}(${analysis.dayPillar.stem.hj}${analysis.dayPillar.branch.hj}) 일주 · ${analysis.strengthScore}점 ${analysis.isStrong ? '신강' : '신약'} 균형 명식`;
      }
      if (sublineEl) {
        sublineEl.textContent = `양력 ${analysis.year}년 ${analysis.month}월 ${analysis.day}일 · ${analysis.hourText} · 중심 기운 ${ELEMENT_META[analysis.dominantElement].name}(${ELEMENT_META[analysis.dominantElement].hanja}) · 균형 용신 ${ELEMENT_META[analysis.yongsinElement].name}(${ELEMENT_META[analysis.yongsinElement].hanja})`;
      }

      const setPillarSlot = (prefix, pillar, isDay) => {
        const godEl = document.getElementById(`${prefix}StemTenGod`);
        const stemBox = document.getElementById(`${prefix}StemBox`);
        const branchBox = document.getElementById(`${prefix}BranchBox`);
        const metaEl = document.getElementById(`${prefix}Meta`);

        if (!pillar) {
          if (godEl) godEl.textContent = '-';
          if (stemBox) stemBox.innerHTML = `<div class="h-20 sm:h-24 rounded-xl bg-hanji-100/70 border border-dashed border-hanji-300 flex items-center justify-center text-xs text-stone-400">미입력</div>`;
          if (branchBox) branchBox.innerHTML = `<div class="h-20 sm:h-24 rounded-xl bg-hanji-100/70 border border-dashed border-hanji-300 flex items-center justify-center text-xs text-stone-400">미입력</div>`;
          if (metaEl) metaEl.textContent = '-';
          return;
        }

        if (godEl && !isDay) godEl.textContent = pillar.tenGod;
        if (stemBox) {
          const sMeta = ELEMENT_META[pillar.stem.element];
          stemBox.innerHTML = `
            <div class="h-20 sm:h-24 rounded-xl border ${sMeta.colorClass} flex flex-col items-center justify-center p-1.5 shadow-2xs">
              <span class="font-myeongri text-2xl sm:text-3xl font-bold leading-none">${pillar.stem.hj}</span>
              <span class="text-xs sm:text-sm font-bold mt-1">${pillar.stem.ko}</span>
              <span class="text-[11px] opacity-80 mt-0.5">${pillar.tenGod} · ${sMeta.name}</span>
            </div>
          `;
        }
        if (branchBox) {
          const bMeta = ELEMENT_META[pillar.branch.element];
          branchBox.innerHTML = `
            <div class="h-20 sm:h-24 rounded-xl border ${bMeta.colorClass} flex flex-col items-center justify-center p-1.5 shadow-2xs">
              <span class="font-myeongri text-2xl sm:text-3xl font-bold leading-none">${pillar.branch.hj}</span>
              <span class="text-xs sm:text-sm font-bold mt-1">${pillar.branch.ko}</span>
              <span class="text-[11px] opacity-80 mt-0.5">${pillar.branchTenGod} · ${bMeta.name}</span>
            </div>
          `;
        }
        if (metaEl) {
          metaEl.innerHTML = `
            <span class="font-bold text-stone-800">${pillar.twelveStage}</span>
            <span class="text-[10px] text-amber-900/80">${pillar.shinsal}</span>
          `;
        }
      };

      setPillarSlot('singleHour', analysis.hourPillar, false);
      setPillarSlot('singleDay', analysis.dayPillar, true);
      setPillarSlot('singleMonth', analysis.monthPillar, false);
      setPillarSlot('singleYear', analysis.yearPillar, false);

      // 2. 핵심 성향 요약 렌더링
      const coreTraitsBox = document.getElementById('coreTraitsSummaryBox');
      if (coreTraitsBox) {
        const stemProf = DAY_STEM_PROFILES[analysis.dayPillar.stem.idx] || DAY_STEM_PROFILES[0];
        const topGods = [...TEN_GOD_LIST].sort((a, b) => (analysis.tenGodCounts[b] || 0) - (analysis.tenGodCounts[a] || 0));
        const tg1 = topGods[0] || '비견';
        const tg2 = topGods[1] || '정재';
        const tgProf1 = TEN_GOD_PROFILES[tg1] || TEN_GOD_PROFILES.비견;
        const tgProf2 = TEN_GOD_PROFILES[tg2] || TEN_GOD_PROFILES.정재;
        const domMeta = ELEMENT_META[analysis.dominantElement] || ELEMENT_META.wood;
        const weakMeta = ELEMENT_META[analysis.weakestElement] || ELEMENT_META.water;
        const yongMeta = ELEMENT_META[analysis.yongsinElement] || ELEMENT_META.water;
        const topGodSummary = topGods.slice(0, 3).map((god) => `
          <span class="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-950">${god} <span class="text-amber-700">${analysis.tenGodCounts[god] || 0}</span></span>
        `).join('');
        const strengthDescription = analysis.isStrong
          ? '자기 주도성과 추진력을 발휘하기 좋은 구조로 해석합니다. 다만 힘을 한 방향으로 과하게 몰기보다 주변 흐름과 균형을 맞추는 것이 중요합니다.'
          : '주변의 도움과 환경의 뒷받침을 활용할 때 역량이 잘 살아나는 구조로 해석합니다. 혼자 모든 것을 감당하기보다 협력과 회복의 여지를 두는 편이 좋습니다.';
        coreTraitsBox.innerHTML = `
          <div class="rounded-2xl border border-amber-200 bg-gradient-to-br from-white to-[#fbf7ed] p-4 sm:p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-950">${analysis.dayPillar.stem.ko}${analysis.dayPillar.branch.ko} 일주 · ${stemProf.title}</span>
              <span class="rounded-full bg-royal-navy px-3 py-1 text-xs font-bold text-white">${analysis.strengthScore}점 · ${analysis.isStrong ? '신강' : '신약'} 경향</span>
            </div>
            <p class="mt-3 text-sm sm:text-[15px] leading-7 text-stone-800">
              당신의 중심 기질은 <strong>${stemProf.title}</strong>입니다. 특히 <strong>${stemProf.focus}</strong>이 강점으로 드러날 수 있으며, ${tg1}과 ${tg2}의 십성 기운이 함께 나타납니다. 반면 <strong>${stemProf.caution}</strong>은 중요한 선택에서 한 번 더 살펴볼 지점입니다.
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl border border-hanji-200 bg-white p-4">
              <div class="text-xs font-extrabold tracking-wide text-amber-900">PERSONALITY · 타고난 성향</div>
              <p class="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700">${stemProf.focus}을 바탕으로 상황을 파악하고 움직이는 성향으로 풀이합니다. 강점이 지나치게 발휘되면 ${stemProf.caution}으로 이어질 수 있어 균형이 중요합니다.</p>
            </div>
            <div class="rounded-xl border border-hanji-200 bg-white p-4">
              <div class="text-xs font-extrabold tracking-wide text-amber-900">WEALTH · 재물 스타일</div>
              <p class="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700">${stemProf.wealthStyle}에 강점을 발휘하기 쉬운 기질로 해석합니다. 큰 수익을 단정하기보다 본인에게 맞는 방식과 지속 가능한 관리 습관을 찾는 것이 핵심입니다.</p>
            </div>
            <div class="rounded-xl border border-hanji-200 bg-white p-4">
              <div class="text-xs font-extrabold tracking-wide text-amber-900">RELATIONSHIP · 연애·대인관계</div>
              <p class="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700">${stemProf.loveStyle}이 관계에서 드러날 수 있습니다. 상대와 표현 방식이 다를 때는 마음을 추측하기보다 말로 확인하는 태도가 도움이 됩니다.</p>
            </div>
            <div class="rounded-xl border border-hanji-200 bg-white p-4">
              <div class="text-xs font-extrabold tracking-wide text-amber-900">BALANCE · 오행의 균형</div>
              <p class="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700">원국에서는 ${domMeta.name} 기운이 상대적으로 두드러지고 ${weakMeta.name} 기운이 적게 나타납니다. 균형을 살피는 기준으로 ${yongMeta.name} 기운을 참고합니다.</p>
            </div>
          </div>
          <div class="rounded-xl border border-hanji-200 bg-white p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <strong class="text-sm text-stone-900">주요 십성 분포</strong>
              <span class="text-[10px] text-stone-500">원국에 나타난 개수 기준</span>
            </div>
            <div class="mt-3 flex flex-wrap gap-2">${topGodSummary}</div>
            <p class="mt-3 text-xs leading-relaxed text-stone-600">${tg1}은 ${tgProf1.trait}의 상징으로, ${tg2}는 ${tgProf2.trait}의 상징으로 풀이합니다. ${strengthDescription}</p>
          </div>
          <p class="px-1 text-[11px] leading-relaxed text-stone-500">이 요약은 입력된 사주 원국의 구성 요소를 쉽게 이해하도록 정리한 참고 해석입니다. 실제 삶의 결과나 재물·관계의 성패를 확정하는 예언은 아닙니다.</p>
        `;
      }

      const barsEl = document.getElementById('elementDistributionBars');
      if (barsEl) {
        barsEl.innerHTML = ELEMENT_ORDER.map((el) => {
          const meta = ELEMENT_META[el];
          const count = analysis.elementCounts[el];
          const pct = analysis.elementPercents[el];
          return `
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-bold text-stone-700">
                <span>${meta.name}(${meta.hanja}) · ${meta.trait}</span>
                <span>${count}개 (${pct}%)</span>
              </div>
              <div class="w-full h-2.5 rounded-full bg-hanji-200 overflow-hidden">
                <div class="h-full rounded-full ${meta.barClass} transition-all duration-500" style="width: ${Math.min(100, pct)}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }

      const balanceEl = document.getElementById('elementBalanceSummary');
      if (balanceEl) {
        const domMeta = ELEMENT_META[analysis.dominantElement];
        const weakMeta = ELEMENT_META[analysis.weakestElement];
        const yongMeta = ELEMENT_META[analysis.yongsinElement];
        balanceEl.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white border border-hanji-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
            원국에서 가장 두드러진 기운은 <strong>${domMeta.name}(${domMeta.hanja})</strong>이며, 보완이 필요한 기운은 <strong>${weakMeta.name}(${weakMeta.hanja})</strong>입니다. 일상에서는 <strong>${yongMeta.name}(${yongMeta.hanja})</strong> 기운(${yongMeta.item})을 가까이하면 흐름이 한결 부드러워집니다.
          </div>
        `;
      }

      const sangBox = document.getElementById('sangsaengSanggeukBox');
      if (sangBox) {
        const dayEl = analysis.dayPillar.stem.element;
        const dayElIdx = ELEMENT_ORDER.indexOf(dayEl);
        const generatesEl = ELEMENT_ORDER[(dayElIdx + 1) % 5];
        const generatedByEl = ELEMENT_ORDER[(dayElIdx + 4) % 5];
        const controlsEl = ELEMENT_ORDER[(dayElIdx + 2) % 5];
        const controlledByEl = ELEMENT_ORDER[(dayElIdx + 3) % 5];

        sangBox.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-white border border-hanji-200">
              <span class="text-xs font-bold text-emerald-800 block mb-1">상생(相生) · 나를 돕고 내가 키우는 기운</span>
              <p class="text-xs text-stone-600 leading-relaxed">
                <strong>${ELEMENT_META[generatedByEl].name}(${ELEMENT_META[generatedByEl].hanja})</strong>이 나의 <strong>${ELEMENT_META[dayEl].name}(${ELEMENT_META[dayEl].hanja})</strong>를 생조하고, 나는 <strong>${ELEMENT_META[generatesEl].name}(${ELEMENT_META[generatesEl].hanja})</strong>을 길러내는 순환 구조입니다.
              </p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-hanji-200">
              <span class="text-xs font-bold text-rose-800 block mb-1">상극(相剋) · 다듬고 성취를 만드는 기운</span>
              <p class="text-xs text-stone-600 leading-relaxed">
                <strong>${ELEMENT_META[controlledByEl].name}(${ELEMENT_META[controlledByEl].hanja})</strong>의 절제와 <strong>${ELEMENT_META[controlsEl].name}(${ELEMENT_META[controlsEl].hanja})</strong>을 다루는 추진력이 함께 작용해 현실 성취의 결을 만듭니다.
              </p>
            </div>
          </div>
        `;
      }

      const strengthBadge = document.getElementById('strengthScoreBadge');
      if (strengthBadge) {
        strengthBadge.textContent = `${analysis.strengthScore}점 · ${analysis.isStrong ? '신강(身强) 성향' : '신약(身弱) 성향'}`;
      }
      const strengthBox = document.getElementById('strengthYongsinBox');
      if (strengthBox) {
        const yMeta = ELEMENT_META[analysis.yongsinElement];
        strengthBox.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white border border-hanji-200 leading-relaxed">
            일간 <strong>${analysis.dayPillar.stem.ko}(${analysis.dayPillar.stem.hj})</strong>의 자생력과 주변 기운을 합산한 결과 <strong>${analysis.strengthScore}점</strong>으로 나타났습니다. 균형 용신은 <strong>${yMeta.name}(${yMeta.hanja})</strong>이며, <strong>${yMeta.trait}</strong>을 의식할 때 삶의 중심이 안정됩니다.
          </div>
        `;
      }

      const rationaleCard = document.getElementById('yongsinRationaleCard');
      if (rationaleCard) {
        const dayStem = analysis.dayPillar.stem;
        const monthBranch = analysis.monthPillar.branch;
        const yMeta = ELEMENT_META[analysis.yongsinElement];
        const dMeta = ELEMENT_META[analysis.dominantElement];
        const wMeta = ELEMENT_META[analysis.weakestElement];
        const dayElIdx = ELEMENT_ORDER.indexOf(dayStem.element);
        const genByEl = ELEMENT_ORDER[(dayElIdx + 4) % 5];
        const genToEl = ELEMENT_ORDER[(dayElIdx + 1) % 5];
        const ctrlToEl = ELEMENT_ORDER[(dayElIdx + 2) % 5];
        const ctrlByEl = ELEMENT_ORDER[(dayElIdx + 3) % 5];

        const seasonText = [2, 3, 4].includes(monthBranch.idx)
          ? '봄(木) 계절의 월령으로 생장 기운이 살아나는 시기'
          : [5, 6, 7].includes(monthBranch.idx)
            ? '여름(火) 계절의 월령으로 열기와 발산력이 높아지는 시기'
            : [8, 9, 10].includes(monthBranch.idx)
              ? '가을(金) 계절의 월령으로 결실·정리·수렴 기운이 짙은 시기'
              : '겨울(水) 계절의 월령으로 한기와 응축 기운이 작용하는 시기';

        rationaleCard.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-hanji-200">
            <div>
              <span class="text-[11px] font-bold tracking-wider uppercase text-amber-900 block">판단 근거 · RATIONALE</span>
              <h4 class="font-myeongri text-base sm:text-lg font-bold text-royal-navy mt-0.5">
                용신 <span class="text-emerald-300">${yMeta.name}(${yMeta.hanja})</span> 도출 근거
              </h4>
            </div>
            <span class="self-start sm:self-auto px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
              ${analysis.isStrong ? `신강(${analysis.strengthScore}점) → 설기·극제·조절` : `신약(${analysis.strengthScore}점) → 생조·부축·균형`}
            </span>
          </div>
          <ul class="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed list-disc pl-5">
            <li>
              <strong class="text-stone-900">일간의 강약:</strong> 일간 ${dayStem.ko}(${dayStem.hj}) 기준 신강·신약 점수는 <strong>${analysis.strengthScore}점(${analysis.isStrong ? '신강' : '신약'})</strong>으로 판정되었습니다.
            </li>
            <li>
              <strong class="text-stone-900">월령과 계절적 특성:</strong> 월지 ${monthBranch.ko}(${monthBranch.hj})는 <strong>${seasonText}</strong>에 해당하여 원국의 온도·습도·기운 세기에 직접적인 기준이 됩니다.
            </li>
            <li>
              <strong class="text-stone-900">오행의 생극제화 관계:</strong> 나를 돕는 인성 ${ELEMENT_META[genByEl].name}(${ELEMENT_META[genByEl].hanja}), 내가 생하는 식상 ${ELEMENT_META[genToEl].name}(${ELEMENT_META[genToEl].hanja}), 내가 다스리는 재성 ${ELEMENT_META[ctrlToEl].name}(${ELEMENT_META[ctrlToEl].hanja}), 나를 제어하는 관성 ${ELEMENT_META[ctrlByEl].name}(${ELEMENT_META[ctrlByEl].hanja})의 순환 구조를 반영했습니다.
            </li>
            <li>
              <strong class="text-stone-900">조후와 전체 원국의 균형:</strong> 최다 오행 <strong>${dMeta.name}(${dMeta.hanja}, ${analysis.elementCounts[analysis.dominantElement]}개)</strong>과 최소 오행 <strong>${wMeta.name}(${wMeta.hanja}, ${analysis.elementCounts[analysis.weakestElement]}개)</strong>의 편차를 보완할 핵심 기운으로 <strong>${yMeta.name}(${yMeta.hanja})</strong>을 선정했습니다.
            </li>
          </ul>
          <div class="p-3.5 rounded-xl bg-hanji-100 border border-hanji-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <strong class="text-amber-900">해석 요약:</strong> ${analysis.isStrong
              ? `${dayStem.ko}(${dayStem.hj}) 일간의 힘이 충분히 받쳐지는 구조이므로, 넘치는 ${dMeta.name}(${dMeta.hanja}) 기운을 다듬고 부족한 ${wMeta.name}(${wMeta.hanja}) 결을 살리는 ${yMeta.name}(${yMeta.hanja})(${yMeta.trait})이 균형점 역할을 합니다.`
              : `${dayStem.ko}(${dayStem.hj}) 일간이 홀로 과중한 흐름을 감당하기보다 ${yMeta.name}(${yMeta.hanja})(${yMeta.trait})의 기운을 보충할 때 원국의 순환이 안정되고 판단력이 선명해집니다.`}
          </div>
        `;
      }

      const tenGodGrid = document.getElementById('tenGodGrid');
      if (tenGodGrid) {
        const countsArr = TEN_GOD_LIST.map((tg) => analysis.tenGodCounts[tg] || 0);
        const maxCount = Math.max(...countsArr);

        tenGodGrid.innerHTML = TEN_GOD_LIST.map((tg) => {
          const cnt = analysis.tenGodCounts[tg] || 0;
          const isTop = maxCount > 0 && cnt === maxCount;

          if (isTop) {
            return `
              <div class="relative p-2.5 rounded-xl bg-amber-100 border-2 border-amber-400 text-center shadow-sm ring-2 ring-amber-400/25">
                <span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500 text-royal-navy mb-1">최다</span>
                <div class="text-xs font-bold text-amber-900">${tg}</div>
                <div class="text-sm font-extrabold text-royal-navy mt-0.5">${cnt}개</div>
              </div>
            `;
          }

          return `
            <div class="p-2.5 rounded-xl bg-white border border-hanji-200 text-center">
              <div class="text-xs font-bold text-stone-700">${tg}</div>
              <div class="text-sm font-bold text-royal-navy mt-0.5">${cnt}개</div>
            </div>
          `;
        }).join('');
      }
      const tenGodSummary = document.getElementById('tenGodSummary');
      if (tenGodSummary) {
        const topGods = [...TEN_GOD_LIST].sort((a, b) => (analysis.tenGodCounts[b] || 0) - (analysis.tenGodCounts[a] || 0)).slice(0, 2);
        tenGodSummary.textContent = `원국에서 두드러진 십성은 '${topGods[0]}'과 '${topGods[1]}'입니다. 주체성과 관계 조율, 현실 실행력이 각 기둥의 자리에서 서로 보완하며 작동합니다.`;
      }

      // 5. 재물·직업·연애 핵심 요약 렌더링
      const keyAreasGrid = document.getElementById('keyAreasSummaryGrid');
      if (keyAreasGrid) {
        const stemProf = DAY_STEM_PROFILES[analysis.dayPillar.stem.idx] || DAY_STEM_PROFILES[0];
        const topGod = [...TEN_GOD_LIST].sort((a, b) => (analysis.tenGodCounts[b] || 0) - (analysis.tenGodCounts[a] || 0))[0] || '정재';
        const godProf = TEN_GOD_PROFILES[topGod] || TEN_GOD_PROFILES.정재;
        keyAreasGrid.innerHTML = `
          <div class="p-4 rounded-xl bg-white border border-hanji-200 space-y-1.5">
            <span class="text-xs font-bold text-amber-900 block">재물운 핵심</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              <strong>${stemProf.wealthStyle}</strong>에 강점이 있으며, ${godProf.work} 영역에서 실력을 축적할 때 재물 흐름이 안정됩니다.
            </p>
          </div>
          <div class="p-4 rounded-xl bg-white border border-hanji-200 space-y-1.5">
            <span class="text-xs font-bold text-amber-900 block">직업운 핵심</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              <strong>${godProf.work}</strong>의 결이 살아나는 역할에서 두각을 나타내며, ${stemProf.focus}을 발휘할 때 성과가 커집니다.
            </p>
          </div>
          <div class="p-4 rounded-xl bg-white border border-hanji-200 space-y-1.5">
            <span class="text-xs font-bold text-amber-900 block">연애운 핵심</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              <strong>${stemProf.loveStyle}</strong>을 지녔으며, ${godProf.rel}처럼 서로의 호흡과 진심을 존중할 때 인연이 깊어집니다.
            </p>
          </div>
        `;
      }

      const dailyBox = document.getElementById('dailyFortuneBox');
      if (dailyBox) {
        const today = new Date();
        const tDiff = getCycleDiffDays(today.getFullYear(), today.getMonth() + 1, today.getDate());
        const tCycle = ((tDiff % 60) + 60) % 60;
        const todayStem = STEMS[tCycle % 10];
        const todayBranch = BRANCHES[tCycle % 12];
        const todayGod = getTenGod(analysis.dayPillar.stem.idx, todayStem.idx);

        dailyBox.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white border border-hanji-200 leading-relaxed">
            오늘 일진은 <strong>${todayStem.ko}${todayBranch.ko}(${todayStem.hj}${todayBranch.hj})일</strong>이며, 내 일간 기준 <strong>${todayGod}</strong>의 기운이 흐릅니다. 서두르기보다 우선순위를 정해 차분히 마무리할 때 좋은 결과가 따릅니다.
          </div>
        `;
      }

      const shinsalBox = document.getElementById('shinsalBox');
      if (shinsalBox) {
        const items = analysis.pillars.map((p) => {
          const label = p === analysis.yearPillar ? '연주' : p === analysis.monthPillar ? '월주' : p === analysis.dayPillar ? '일주' : '시주';
          return `<span class="px-2.5 py-1 rounded-lg bg-hanji-100 border border-hanji-200 text-xs font-semibold text-stone-800">${label}(${p.branch.ko}): ${p.twelveStage} · ${p.shinsal}</span>`;
        });
        // 일간 기준 천을귀인: 해당 귀인 지지가 원국 지지에 있는지 확인
        const nobleBranchesByStem = {
          0: [1, 7], 5: [1, 7], 6: [1, 7], // 갑·무·경: 축, 미
          1: [0, 8], 4: [0, 8], // 을·기: 자, 신
          2: [9, 11], 3: [9, 11], // 병·정: 유, 해
          7: [2, 6], // 신: 인, 오
          8: [5, 3], 9: [5, 3] // 임·계: 사, 묘
        };
        const nobleIdxs = nobleBranchesByStem[analysis.dayPillar.stem.idx] || [];
        const foundNobles = analysis.pillars.filter(p => nobleIdxs.includes(p.branch.idx));
        const nobleNames = nobleIdxs.map(idx => BRANCHES[idx].ko + '(' + BRANCHES[idx].hj + ')');
        const nobleText = foundNobles.length
          ? foundNobles.map(p => {
              const label = p === analysis.yearPillar ? '연지' : p === analysis.monthPillar ? '월지' : p === analysis.dayPillar ? '일지' : '시지';
              return label + ' ' + p.branch.ko + '(' + p.branch.hj + ')';
            }).join(', ')
          : '원국에서 확인되지 않음';
        shinsalBox.innerHTML = `
          <div class="flex flex-wrap gap-2">${items.join('')}</div>
          <div class="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
            <div class="text-sm font-bold text-amber-900">천을귀인</div>
            <div class="text-xs text-stone-700 mt-1">일간 기준 귀인 지지: ${nobleNames.join(', ')}</div>
            <div class="text-sm font-semibold text-stone-800 mt-1">${nobleText}</div>
            <p class="text-xs text-stone-600 leading-relaxed mt-2">천을귀인은 전통 명리에서 도움과 보호, 어려움 속 조력의 상징으로 풀이합니다. 이 표시는 일간 기준 천을귀인 지지가 원국에 있는지를 단순 확인한 것이며, 학파별 적용 기준이나 해석은 다를 수 있습니다.</p>
          </div>
          <p class="text-xs text-stone-600 leading-relaxed mt-2">
            12운성과 12신살은 기운이 발현되는 방식과 환경적 포인트를 보여줍니다. 자신의 강점인 신살은 적극 활용하고, 과열되기 쉬운 기운은 호흡을 늦추어 다스리세요.
          </p>
        `;
      }

      const daeunList = document.getElementById('daeunList');
      if (daeunList) {
        const startAge = 3;
        const currentAge = new Date().getFullYear() - Number(analysis.year) + 1;
        const currentDaeunIdx = Math.floor((currentAge - startAge) / 10);
        const baseCycle = ((analysis.yearPillar.stem.idx * 6 + analysis.yearPillar.branch.idx) % 60 + 60) % 60;
        daeunList.innerHTML = Array.from({ length: 8 }, (_, idx) => {
          const cIdx = (baseCycle + idx + 1) % 60;
          const st = STEMS[cIdx % 10];
          const br = BRANCHES[cIdx % 12];
          const ageFrom = startAge + idx * 10;
          const isCurrent = idx === currentDaeunIdx;
          return `
            <div class="p-2.5 rounded-xl text-center border-2 shadow-sm ${isCurrent ? 'bg-royal-navy border-amber-400 ring-2 ring-amber-300/50' : 'bg-white border-slate-300'}">
              ${isCurrent ? '<div class="text-[10px] font-extrabold text-amber-300 mb-1">현재 대운</div>' : ''}
              <div class="text-[11px] font-bold ${isCurrent ? 'text-amber-100' : 'text-stone-700'}">${ageFrom}~${ageFrom + 9}세</div>
              <div class="font-myeongri text-base font-bold mt-0.5 ${isCurrent ? 'text-white' : 'text-royal-navy'}">${st.hj}${br.hj}</div>
              <div class="text-xs font-semibold ${isCurrent ? 'text-amber-200' : 'text-slate-700'}">${st.ko}${br.ko}대운</div>
            </div>
          `;
        }).join('');
      }

      const seunList = document.getElementById('seunList');
      if (seunList) {
        const baseYear = new Date().getFullYear();
        seunList.innerHTML = Array.from({ length: 5 }, (_, idx) => {
          const targetY = baseYear + idx;
          const yIdx = (((targetY - 1984) % 60) + 60) % 60;
          const st = STEMS[yIdx % 10];
          const br = BRANCHES[yIdx % 12];
          const isCurrent = idx === 0;
          return `
            <div class="p-2.5 rounded-xl border-2 shadow-sm flex items-center justify-between text-xs ${isCurrent ? 'bg-royal-navy border-amber-400 ring-2 ring-amber-300/50' : 'bg-white border-slate-300'}">
              <span class="font-bold ${isCurrent ? 'text-amber-100' : 'text-stone-700'}">${targetY}년 ${isCurrent ? '<span class="text-[10px] text-amber-300 ml-1">현재</span>' : ''}</span>
              <span class="font-myeongri font-bold ${isCurrent ? 'text-white' : 'text-royal-navy'}">${st.ko}${br.ko}(${st.hj}${br.hj})</span>
            </div>
          `;
        }).join('');
      }
      // 흥미 요소: 다음 대운 전환점 미리보기
      const transitionBox = document.getElementById('lifeTurningPointBox');
      if (transitionBox) {
        const startAge = 3;
        const currentAge = new Date().getFullYear() - Number(analysis.year) + 1;
        const nextAge = startAge + (Math.max(0, Math.floor((currentAge - startAge) / 10)) + 1) * 10;
        const yearsLeft = Math.max(0, nextAge - currentAge);
        const transitionYear = Number(analysis.year) + nextAge - 1;
        transitionBox.innerHTML = `
          <div class="rounded-2xl border border-amber-300 bg-gradient-to-br from-[#17243A] to-[#293B58] p-4 sm:p-5 text-white shadow-sm">
            <div class="text-xs font-bold tracking-wide text-amber-200">NEXT LIFE CYCLE · 대운 미리보기</div>
            <div class="mt-2 text-xl sm:text-2xl font-bold">${nextAge}세 전후, 새로운 대운 구간</div>
            <p class="mt-2 text-sm leading-relaxed text-slate-100">현재 표시 기준으로 약 ${yearsLeft}년 후인 ${transitionYear}년 무렵 다음 10년 주기로 넘어가는 시점입니다.</p>
            <div class="mt-3 rounded-xl bg-white/10 p-3 text-xs leading-relaxed text-slate-200">대운의 전환은 삶의 흐름을 돌아보는 참고 지표입니다. 실제 시작 시점은 출생 시각·절기와 순행/역행 계산에 따라 달라질 수 있습니다.</div>
          </div>`;
      }

      // 흥미 요소: 나와 잘 맞는 사람의 성향 미리보기
      const partnerBox = document.getElementById('idealPartnerTraitsBox');
      if (partnerBox) {
        const partnerTraits = {
          wood: ['함께 성장하려는 마음이 있는 사람', '새로운 시도를 응원하고 대화를 통해 방향을 찾는 사람', '자율성과 배려를 함께 존중하는 사람'],
          fire: ['표현이 따뜻하고 반응을 잘 나누는 사람', '관계에 활력을 더하되 감정 기복을 조절할 줄 아는 사람', '서로의 열정을 건강하게 응원하는 사람'],
          earth: ['약속과 신뢰를 꾸준히 지키는 사람', '생활 리듬이 안정적이고 현실 감각이 있는 사람', '서두르지 않고 관계를 차근차근 쌓는 사람'],
          metal: ['기준이 분명하고 말과 행동이 일치하는 사람', '서로의 경계와 독립성을 존중하는 사람', '솔직하게 의견을 나누되 표현은 부드러운 사람'],
          water: ['상대의 이야기를 잘 듣고 공감하는 사람', '유연하게 상황을 바라보며 여유를 주는 사람', '깊은 대화와 정서적 교감을 소중히 여기는 사람']
        };
        const elementName = (ELEMENT_META[analysis.yongsinElement] || ELEMENT_META.water).name;
        const traits = partnerTraits[analysis.yongsinElement] || partnerTraits.water;
        partnerBox.innerHTML = `
          <div class="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-sm">
            <div class="text-xs font-bold tracking-wide text-amber-800">YOUR RELATIONSHIP MATCH</div>
            <h4 class="mt-1 text-lg font-bold text-royal-navy">나와 좋은 균형을 만들어 줄 사람</h4>
            <p class="mt-1 text-xs leading-relaxed text-stone-600">용신으로 보는 ${elementName} 기운의 상징을 바탕으로 정리한 관계 성향입니다.</p>
            <ul class="mt-3 space-y-2">${traits.map((trait, index) => `<li class="flex gap-2 text-sm text-stone-800"><span class="font-bold text-amber-700">${index + 1}.</span><span>${trait}</span></li>`).join('')}</ul>
            <p class="mt-3 text-[11px] leading-relaxed text-stone-500">특정 오행의 사람과 반드시 잘 맞는다는 뜻은 아닙니다. 실제 궁합은 두 사람의 사주 전체와 관계 경험을 함께 살펴야 합니다.</p>
          </div>`;
      }

      switchTab(activeTabKey || 'personality');
    }

    function formatOvalHeading(headingText) {
      const cleanText = String(headingText || '').replace(/^\[|\]$/g, '').trim();
      return `<span class="deep-dive-pill" style="display:inline-block;padding:6px 16px;margin-bottom:12px;border-radius:9999px;background-color:#FEF3C7;border:1px solid #FCD34D;color:#451A03;font-size:13px;font-weight:700;line-height:1.4;">${cleanText}</span>`;
    }

    function buildDetailedTabBody(tabKey, analysis) {
      try {
        if (!analysis) return '';
        const dayStem = analysis.dayPillar.stem;
        const dayBranch = analysis.dayPillar.branch;
        const iljuKo = `${dayStem.ko}${dayBranch.ko}`;
        const iljuHj = `${dayStem.hj}${dayBranch.hj}`;
        const dayStemProfile = DAY_STEM_PROFILES[dayStem.idx] || DAY_STEM_PROFILES[0];
        const domMeta = ELEMENT_META[analysis.dominantElement] || ELEMENT_META.wood;
        const weakMeta = ELEMENT_META[analysis.weakestElement] || ELEMENT_META.water;
        const yongMeta = ELEMENT_META[analysis.yongsinElement] || ELEMENT_META.water;
        const isFemale = analysis.gender === 'female';

        const sortedGods = [...TEN_GOD_LIST].sort((a, b) => (analysis.tenGodCounts[b] || 0) - (analysis.tenGodCounts[a] || 0));
        const topGod1 = sortedGods[0] || '비견';
        const topGod2 = sortedGods[1] || '정재';
        const god1 = TEN_GOD_PROFILES[topGod1] || TEN_GOD_PROFILES.비견;
        const god2 = TEN_GOD_PROFILES[topGod2] || TEN_GOD_PROFILES.정재;

        const pStyle = 'margin-top:0;margin-bottom:0;font-size:15px;line-height:1.88;color:#292524;';
        const makeSection = (title, sentences, isFirst = false) => {
          const secStyle = isFirst ? 'margin-top:0;margin-bottom:28px;' : 'margin-top:28px;margin-bottom:28px;';
          const joined = sentences.map((s) => String(s || '').trim()).filter(Boolean).join(' ');
          return `<section class="deep-dive-section" style="${secStyle}">${formatOvalHeading(title)}<div><p class="deep-dive-p" style="${pStyle}">${joined}</p></div></section>`;
        };

        const strengthModality = analysis.isStrong
          ? `${iljuKo}의 자생력과 ${domMeta.name}(${domMeta.hanja}) 기운이 앞장서는 구조라 직접 판을 짜고 결단할 때 운이 트입니다.`
          : `${iljuKo}의 호흡에 ${weakMeta.name}(${weakMeta.hanja}) 보완과 ${yongMeta.name}(${yongMeta.hanja}) 균형이 맞물릴 때, 혼자 짊어지지 않고 좋은 판을 엮어 내며 힘이 붙습니다.`;

        const cycleArcByStem = {
          0: `초년엔 거친 바람 속에서도 뿌리를 내리고, 중년엔 ${god1.work} 무대에서 판을 키우며, 말년엔 ${yongMeta.name}(${yongMeta.hanja})의 여유로 중심을 잡는 흐름입니다.`,
          1: `초년엔 환경 변화 속에서 눈치와 적응력을 익히고, 중년엔 ${topGod1}·${topGod2} 인맥과 실속을 엮으며, 말년엔 아껴 둔 정과 복록을 누리는 궤적입니다.`,
          2: `초년엔 호기심과 이동수로 경험을 넓히고, 중년엔 ${dayStemProfile.focus}을 앞세워 존재감을 세우며, 말년엔 뜨거운 열기를 식히고 덕망을 쌓는 흐름입니다.`,
          3: `초년엔 깊은 생각과 소수의 인연으로 내공을 다지고, 중년엔 ${god1.work} 전문성으로 승부하며, 말년엔 품격과 안온함을 지키는 사주입니다.`,
          4: `초년엔 묵직하게 기본기를 다지고, 중년엔 ${dayStemProfile.wealthStyle}로 터전을 넓히며, 말년엔 든든한 신용과 자산 위에서 평안을 누립니다.`,
          5: `초년엔 성실하게 몫을 해내며 현실 감각을 키우고, 중년엔 ${topGod2}의 운영력으로 실속을 챙기며, 말년엔 일상의 여유를 되찾는 흐름입니다.`,
          6: `초년엔 부딪히며 원칙과 뚝심을 세우고, 중년엔 ${dayStemProfile.focus}으로 승부수를 띄우며, 말년엔 날카로움을 덜어내고 큰 어른으로 자리 잡습니다.`,
          7: `초년엔 섬세한 감각과 기준을 다듬고, 중년엔 ${god1.work}·${god2.work} 안목으로 가치를 올리며, 말년엔 품위 있는 여백을 누리는 흐름입니다.`,
          8: `초년엔 넓은 시야와 이동을 겪으며 판을 읽고, 중년엔 ${dayStemProfile.wealthStyle}로 스케일을 키우며, 말년엔 흐르는 물처럼 자유로운 노년을 맞습니다.`,
          9: `초년엔 깊은 직관과 내면의 성장을 쌓고, 중년엔 ${god1.trait}으로 신뢰를 얻으며, 말년엔 고요하고 단단한 평온함에 이르는 흐름입니다.`
        };

        const STEM_NARRATIVES = {
          0: {
            core: `거목(甲木)의 기상을 품고 태어나 남의 그늘 아래 머물기보다 스스로 판을 열고 우두머리로 서야 직성이 풀리는 명식입니다. 겉으로는 투박하고 직선적으로 보일 수 있으나 속마음은 누구보다 여리고 의리가 깊어, 한 번 내 사람이라 여기면 끝까지 책임을 지려는 기질이 강합니다.`,
            shadow: `꺾일지언정 굽히지 않는 자존심 때문에 돌아가면 쉬울 길을 굳이 정면 돌파하다가 남모르는 시련을 자초하곤 합니다. 하지만 그 모진 바람을 견뎌낸 뿌리가 결국 큰 그릇을 빚어내니, 일찍 고생한 만큼 중년 이후의 무게감이 남다릅니다.`,
            wealth: `남 밑에서 시키는 일만 반복하는 구조에서는 재물 그릇이 커지지 않으며, 기획·개척·사업·조직의 핵심 축을 맡을 때 큰돈의 물꼬가 트입니다. 초기에는 자금 흐름이 들쭉날쭉할 수 있으나 30대 후반을 넘기며 자신만의 영역이 잡히면 재산이 묵직하게 불어납니다.`,
            love: `연애에서는 밀당이나 계산을 싫어하고 마음이 가면 직진하는 듬직한 스타일입니다. 다만 상대방의 세세한 감정 변화를 놓치고 내 방식대로만 이끌려 할 때 서운함이 쌓이니, 다정한 말 한마디가 인연의 온도를 결정짓습니다.`,
            early: `초년운에서는 가정의 울타리보다 일찍부터 스스로 앞길을 개척해야 하는 독립심이 먼저 깨어납니다. 10대~20대 초반에는 진로나 학업에서 시행착오를 겪더라도, 20대 중후반에 평생의 방향을 결정지을 귀한 경험과 인연을 만나게 됩니다.`,
            mid: `중년운(30대~50대 중반)은 사회성이 폭발적으로 확장되며 본격적으로 이름값을 세우는 시기입니다. 30대 초중반에 직업을 바꾸거나 새로운 판에 뛰어드는 전환점을 겪은 뒤, 40대 후반과 50대 초반에 걸쳐 인생의 가장 큰 성취와 재물운을 거머쥐는 흐름입니다.`,
            late: `말년운(50대 후반 이후)에는 날카롭던 승부욕이 한결 누그러지며 주변 사람들이 조언을 구하러 찾아오는 어른의 자리에 앉게 됩니다. 경제적인 기반이 안정되어 일에 쫓기기보다 여유롭게 삶을 누리는 유유자적한 말년이 펼쳐집니다.`
          },
          1: {
            core: `화초와 덩굴(乙木)처럼 어떤 척박한 환경에서도 끝내 뿌리를 내리고 살아남는 질긴 생명력을 지닌 사주입니다. 겉으로는 부드럽고 상냥해 보여 주변 사람들이 쉽게 다가오지만, 내면에는 누구도 꺾지 못하는 치밀한 계산과 현실 감각이 살아 있습니다.`,
            shadow: `주변의 눈치를 살피고 관계를 원만히 지키려다 보니 정작 내 속마음을 삭이며 혼자 앓는 날이 많습니다. 남의 부탁을 거절하지 못해 떠안은 짐 때문에 정작 내 것을 놓치는 순간만 경계한다면, 바람이 불어도 부러지지 않는 유연함이 최고의 무기가 됩니다.`,
            wealth: `한방의 투기보다는 사람과 정보, 네트워크를 엮어 꾸준히 실속을 챙기는 데 탁월한 재주가 있습니다. 중개·기획·콘텐츠·교육·협업 분야에서 여러 갈래의 수익 파이프를 만들어 내며, 티 나지 않게 알짜 자산을 모으는 알부자 명식입니다.`,
            love: `사랑에 빠지면 상대의 취향과 기분까지 세심하게 챙기는 다정한 연인입니다. 그러나 서운한 감정을 바로 말하지 않고 마음속에 차곡차곡 쌓아 두었다가 한순간에 마음을 닫아버리는 경향이 있어, 솔직한 표현이 인연을 지키는 열쇠가 됩니다.`,
            early: `초년운에는 환경의 변화나 이동이 잦아 일찍부터 사람 마음을 읽는 눈치가 발달합니다. 20대 초반까지는 흔들림이 있으나 사회에 발을 들이면서 적응력이 빛을 발하고, 20대 후반에 평생을 함께할 지인이나 멘토를 얻게 됩니다.`,
            mid: `중년운에는 대인관계의 폭이 넓어지면서 주변의 도움과 협업으로 큰 성과를 만들어 냅니다. 40대 초반 한 차례 선택의 기로에서 갈등이 찾아오지만, 현실적인 실리를 택하는 결단을 내리면서 40대 후반부터 재물과 명예가 동시에 안정됩니다.`,
            late: `말년운에는 그동안 베풀고 가꾸어 온 인연들이 든든한 울타리가 되어 외롭지 않은 노년을 맞이합니다. 자녀와 가정의 평안 속에서 취미와 여행을 즐기며 마음 편히 지내는 복록이 따릅니다.`
          },
          2: {
            core: `하늘에 뜬 태양(丙火)처럼 숨기려 해도 존재감이 드러나고, 어두운 곳을 환하게 밝히는 열정과 추진력을 타고났습니다. 뒤끝이 없고 솔직담백하며, 한 번 마음이 동하면 주저 없이 몸부터 움직이는 호방한 기질의 소유자입니다.`,
            shadow: `열정이 한꺼번에 타오르는 만큼 관심사가 식거나 체력이 방전되는 속도도 빠른 편입니다. 감정이 앞선 말 한마디로 다 된 밥에 재를 뿌리거나, 남의 일에 지나치게 오지랖을 부리다 손해를 보는 일만 줄이면 사방에서 귀인이 모여듭니다.`,
            wealth: `돈을 움켜쥐고 아끼기보다 크게 벌어서 크게 쓰는 스케일을 지녔습니다. 대중을 상대하는 일, 브랜딩, 방송·강의, 영업, 유통처럼 얼굴과 이름을 알리는 무대에서 재물운이 폭발하며, 현금 회전이 빠른 사업 구조에서 큰돈을 만집니다.`,
            love: `사랑할 때 밀고 당기는 법 없이 온 마음을 다해 표현하는 뜨거운 연애 스타일입니다. 금방 불타오르는 만큼 상대의 미지근한 반응에 쉽게 상처받기도 하므로, 감정의 온도가 비슷하고 리액션이 좋은 상대를 만날 때 최고의 궁합을 이룹니다.`,
            early: `초년운에는 호기심이 왕성해 한곳에 가만히 앉아 있기보다 여러 분야를 기웃거리며 경험을 쌓습니다. 학업 성적과 무관하게 20대부터 남들보다 빠른 사회 경험과 대외 활동으로 두각을 나타내기 시작합니다.`,
            mid: `중년운에는 사회적인 무대가 넓어지며 책임과 권한이 동시에 커집니다. 30대 중반에 한 번의 큰 이동이나 독립을 거친 뒤, 40대 중후반에 그동안 뿌려 놓은 인맥과 역량이 결실을 맺어 인생의 황금기를 맞이합니다.`,
            late: `말년운에는 젊은 시절의 조급함이 사라지고 따뜻한 덕망을 갖춘 어른으로 존경받습니다. 재정적인 여유와 함께 사람들과 어울리며 활기차고 당당한 노년을 보내는 운세입니다.`
          },
          3: {
            core: `어둠 속을 비추는 등불과 용광로(丁火)처럼 겉은 고요하고 온화해 보이지만 속에는 뜨거운 집중력과 예리한 통찰을 품은 명식입니다. 남들이 대충 지나치는 디테일을 정확히 짚어내며, 한 분야에 파고들면 끝장을 보는 집념이 있습니다.`,
            shadow: `생각이 깊고 감수성이 예민한 탓에 사소한 말에도 밤잠을 설칠 만큼 혼자 고민을 키우는 경향이 있습니다. 완벽하게 준비되지 않으면 시작조차 망설이는 완벽주의만 내려놓는다면, 결정적인 순간에 판세를 뒤집는 승부사로 빛납니다.`,
            wealth: `넓게 벌리는 사업보다 남들이 흉내 내지 못하는 전문 기술, 연구, 디자인, 컨설팅, 금융·기획처럼 깊이로 승부하는 분야에서 높은 부가가치를 올립니다. 한 번 자리 잡으면 쉽게 흔들리지 않는 알찬 재물 복을 지녔습니다.`,
            love: `겉으로 화려한 이벤트를 하기보다 상대가 필요로 하는 것을 조용히 챙겨 주는 헌신적이고 깊은 사랑을 합니다. 다만 속마음을 잘 드러내지 않아 상대가 오해할 수 있으며, 한 번 신뢰가 깨지면 미련 없이 돌아서는 단호함도 함께 지녔습니다.`,
            early: `초년운에는 내면의 세계가 깊어 또래보다 조숙하다는 이야기를 들으며 자랍니다. 여러 친구를 두루 사귀기보다 마음이 통하는 소수의 깊은 인연을 맺으며, 20대 중반 이후 전문성을 찾으면서 진가가 드러납니다.`,
            mid: `중년운에는 쌓아 온 실력과 안목이 인정받아 조직의 핵심 브레인이나 독립 전문가로 우뚝 섭니다. 40대 초반 한 차례 판단의 기로에서 신중함을 발휘하면, 40대 후반부터 50대까지 흔들림 없는 재물과 지위를 누립니다.`,
            late: `말년운에는 예리하던 신경이 한결 편안해지며 지적·문화적 여유를 즐기는 삶이 펼쳐집니다. 경제적 안정은 물론 주변의 신뢰 속에 품위 있고 안온한 노년을 맞이합니다.`
          },
          4: {
            core: `거대한 태산(戊土)처럼 묵직한 신용과 포용력을 지녀, 주변 사람들이 힘든 일이 생기면 가장 먼저 기대고 싶어 하는 버팀목 같은 사주입니다. 가벼운 농담이나 잔꾀를 싫어하며, 한 번 약속한 일은 어떤 손해를 보더라도 지켜내는 뚝심이 있습니다.`,
            shadow: `변화를 싫어하고 자기 방식을 고수하려는 고집이 강해, 시대의 흐름이 바뀌는데도 한자리에 버티고 서 있다가 기회를 놓치는 경우가 생깁니다. 남의 속사정을 다 받아주느라 정작 내 속이 곪아가는 줄 모르는 우직함만 덜어내면 천하를 품을 그릇입니다.`,
            wealth: `단기 시세차익이나 유행 타는 일보다 부동산, 토지, 중장기 투자, 플랫폼·관리 사업처럼 시간이 지날수록 가치가 쌓이는 재물과 인연이 깊습니다. 젊은 시절에는 모이는 속도가 더뎌 보여도 중년 이후 묵직한 자산을 형성합니다.`,
            love: `연애 초기에는 표현이 서툴고 무뚝뚝해 보일 수 있으나, 시간이 흐를수록 변치 않는 한결같음으로 상대를 안심시키는 타입입니다. 가벼운 만남보다 결혼과 미래를 전제로 한 진지한 관계에서 진가가 발휘됩니다.`,
            early: `초년운에는 집안의 기대나 책임을 일찍부터 의식하며 성실하게 기본기를 다집니다. 20대에는 남들보다 조금 늦게 빛을 보는 듯 느껴질 수 있으나, 그 시간들이 훗날 무너지지 않는 단단한 토대가 됩니다.`,
            mid: `중년운(30대~50대)에 접어들며 그동안 쌓아 온 신용이 큰 재물과 직책으로 돌아옵니다. 30대 후반~40대 초반에 주거와 직업의 큰 기반을 다지고, 40대 후반부터는 주도권을 쥐고 사업을 확장하거나 조직을 이끄는 운입니다.`,
            late: `말년운에는 재산과 가정의 안정이 뚜렷해져 큰 걱정 없이 평안한 노후를 보냅니다. 자식과 후배들에게 든든한 울타리가 되어 주며 존경과 복록을 함께 누리는 말년입니다.`
          },
          5: {
            core: `기름진 전답과 정원(己土)처럼 실속 있고 현실적인 감각이 뛰어나며, 사람을 편안하게 품어 주는 따뜻한 생활력을 타고났습니다. 겉치레보다 내실을 중시하고, 주어진 환경 속에서 어떻게든 결과를 만들어 내는 성실한 실무형 인재입니다.`,
            shadow: `매사를 꼼꼼하게 챙기려다 보니 걱정이 꼬리를 물고, 가까운 사람들에게 잔소리나 희생으로 마음을 표현하다가 오히려 서운함을 듣는 일이 생깁니다. 남을 챙기는 만큼 나 자신을 먼저 대접할 때 인생의 운기가 크게 트입니다.`,
            wealth: `큰 모험을 하기보다 꾸준한 현금 흐름과 알뜰한 자산 관리로 부를 일구는 타입입니다. 교육, 부동산 임대, 유통, 요식·생활 서비스, 행정·재무 분야에서 탁월한 수완을 발휘하며, 불황에도 흔들리지 않는 생활 기반을 구축합니다.`,
            love: `화려한 말보다 따뜻한 밥 한 끼, 세심한 배려로 사랑을 증명하는 현실적이고 다정한 연인입니다. 상대에게 헌신적인 만큼 내가 쏟은 정성에 비해 상대의 반응이 무딜 때 깊은 외로움을 느끼므로, 내 바람을 분명히 요구하는 태도가 필요합니다.`,
            early: `초년운에는 부모나 주변 환경에 순응하며 성실하게 제 몫을 해내는 편입니다. 20대 중반 이후 사회생활을 하면서 꼼꼼함과 성실성을 인정받아 주변의 신뢰를 얻기 시작합니다.`,
            mid: `중년운에는 가정과 일터 양쪽에서 중추적인 역할을 맡으며 바쁘게 움직입니다. 40대 초반 한 차례 환경 변화나 이직·창업의 계기를 겪은 뒤, 40대 후반부터 실속 있는 재산 증식과 안정된 생활 궤도에 올라섭니다.`,
            late: `말년운에는 일에 대한 부담을 내려놓고 가족들과 오붓하게 일상을 즐기는 평온한 시기가 찾아옵니다. 재정적인 안정 속에 마음이 한결 너그러워져 여유로운 노년을 보냅니다.`
          },
          6: {
            core: `단단한 바위와 무쇠(庚金)처럼 옳고 그름이 분명하고, 한 번 결단하면 뒤를 돌아보지 않는 강인한 추진력을 지닌 명식입니다. 위기 상황일수록 냉철하게 중심을 잡으며, 불의나 비효율을 참지 못하는 개혁가적 기질이 살아 있습니다.`,
            shadow: `원칙과 기준이 너무 칼같아서 본의 아니게 날카로운 말투로 주변 사람들에게 상처를 주거나 고립을 자초하는 순간이 있습니다. 무쇠가 불을 만나 명검이 되듯, 강인함에 부드러운 배려 한 스푼이 더해질 때 비로소 세상을 호령하는 큰 인물이 됩니다.`,
            wealth: `명확한 성과 보상 체계, 금융, 법무, 기술·엔지니어링, 제조, 조직 관리 분야에서 큰 재물을 이룹니다. 애매한 동업보다 권한과 책임이 분명한 구조에서 수익이 극대화되며, 결단력 있는 투자로 큰 몫을 챙기는 힘이 있습니다.`,
            love: `겉으로는 무심하고 쿨해 보이지만 내 사람에게는 누구보다 의리가 깊고 책임감이 강한 타입입니다. 감정적인 호소보다 행동과 약속으로 신뢰를 보여 주며, 자존심을 건드리지 않고 존중해 주는 상대를 만날 때 깊은 애정을 쏟습니다.`,
            early: `초년운에는 승부욕과 독립심이 강해 또래보다 일찍 세상의 냉혹함과 현실을 깨닫습니다. 20대에는 부딪히며 깨지는 시행착오를 겪더라도, 그 과정이 훗날 누구도 넘볼 수 없는 단단한 내공이 됩니다.`,
            mid: `중년운에는 결단력과 실행력이 빛을 발하며 조직의 핵심 리더나 독자적인 사업가로 자리매김합니다. 40대 중반에 한 번의 큰 승부수를 던져 성공의 발판을 마련하고, 50대 초반까지 재물과 명예가 가파르게 상승합니다.`,
            late: `말년운에는 날카롭던 칼날이 거두어지고 묵직한 연륜과 여유를 갖춘 어른으로 살아갑니다. 경제적 기반이 확고하여 아랫사람들의 존경을 받으며 당당한 노후를 누립니다.`
          },
          7: {
            core: `제련된 보석과 예리한 조각칼(辛金)처럼 섬세한 심미안과 정교한 분석력을 타고난 사주입니다. 남들이 보지 못하는 허점을 단번에 꿰뚫어 보며, 자존심이 강하고 깔끔해 어디서나 자기만의 품격과 기준을 지키는 사람입니다.`,
            shadow: `스스로에게도 엄격하고 타인에게도 기준이 높다 보니 마음의 경계심이 쉽게 풀리지 않고 예민해지는 날이 많습니다. 지금까지 삶이 순탄치 않았던 것은 부족해서가 아니라 보석이 빛을 내기 위해 다듬어지는 과정이었으니, 스스로를 다그치기보다 믿어 줄 때 운의 문이 활짝 열립니다.`,
            wealth: `박리다매보다 고부가가치 전문직, 디자인·미용·패션, 정밀 기획, 의료·컨설팅, 금융 분석처럼 남다른 안목이 필요한 영역에서 큰돈을 법니다. 소수 정예의 고객이나 핵심 프로젝트를 통해 알차고 품격 있는 부를 쌓습니다.`,
            love: `아무에게나 쉽게 마음을 열지 않지만, 한 번 기준을 통과한 사람에게는 세심하고 지적인 매력을 아낌없이 보여 줍니다. 무례하거나 자기 관리를 소홀히 하는 상대에게는 정이 순식간에 식으므로, 서로의 품격을 지켜 주는 대등한 관계에서 오래 행복합니다.`,
            early: `초년운에는 감수성과 자존심이 강해 내면의 갈등이 많으나, 일찍부터 자신만의 취향과 재능을 발견합니다. 20대 후반에 접어들며 섬세한 실력을 인정받아 사회적인 발판을 마련하게 됩니다.`,
            mid: `중년운에는 남다른 전문성과 안목이 빛을 발하며 업계에서 이름 있는 전문가로 자리 잡습니다. 40대 초반 인간관계와 진로의 정리를 한 차례 거친 뒤, 40대 후반부터 50대까지 경제적 안정과 사회적 인정을 동시에 거머쥡니다.`,
            late: `말년운에는 예민하던 긴장감이 풀리고 삶이 한결 부드럽고 온화해집니다. 경제적 여유 속에서 취향에 맞는 문화생활과 여행을 즐기며 품위 있는 말년을 보냅니다.`
          },
          8: {
            core: `끝없이 흐르는 큰 바다와 대하(壬水)처럼 스케일이 크고 지혜로우며, 어떤 환경에서도 막히면 돌아가고 고이면 넘쳐흐르는 유연한 지략가입니다. 총명하고 임기응변에 능해 큰 판의 흐름을 읽는 눈이 남다릅니다.`,
            shadow: `생각이 많고 관심사가 넓어 한 곳에 뿌리를 내리기까지 시간이 걸리며, 속마음을 좀처럼 드러내지 않아 주변에서 속을 알 수 없다는 말을 듣기도 합니다. 목표 하나를 정해 끝까지 밀고 나가는 뚝심만 더해진다면 물이 바다를 이루듯 거대한 성취를 이룹니다.`,
            wealth: `유통, 무역, IT·플랫폼, 기획, 교육, 컨설팅, 해외·이동 관련 분야에서 재물운이 크게 열립니다. 고정된 월급보다 흐름을 타고 확장되는 구조에서 큰돈을 만지며, 중년 이후 재물의 규모가 남다르게 커집니다.`,
            love: `구속과 집착을 가장 답답해하며, 대화가 통하고 지적 호기심을 자극하는 자유로운 연애를 선호합니다. 상대의 단점까지 넓게 이해하는 포용력이 있으나, 마음이 식으면 파도처럼 조용히 멀어지는 기질도 함께 지녔습니다.`,
            early: `초년운에는 호기심이 많고 이동수가 있어 한곳에 머물기보다 다양한 세상과 사람을 경험합니다. 20대에는 방황처럼 보였던 경험들이 20대 후반을 지나며 모두 값진 자산으로 연결됩니다.`,
            mid: `중년운에는 넓은 시야와 인맥이 본격적으로 돈을 벌어다 주는 시기가 찾아옵니다. 30대 후반~40대 초반에 새로운 분야로 확장하거나 독립하여 큰 성취를 이루고, 40대 후반부터는 재물과 명성이 크게 일어납니다.`,
            late: `말년운에는 깊고 넓은 지혜로 주변 사람들을 이끄는 스승이나 조언자의 역할을 하게 됩니다. 경제적인 풍요와 함께 자유롭게 여행하고 삶을 즐기는 유유자적한 말년입니다.`
          },
          9: {
            core: `조용히 스며드는 봄비와 이슬(癸水)처럼 섬세한 직관과 뛰어난 공감 능력을 지닌 명식입니다. 겉으로 요란하게 드러내지 않으면서도 사람의 마음을 읽고 상황을 유리하게 이끄는 부드러운 카리스마와 지혜가 있습니다.`,
            shadow: `머릿속으로 시뮬레이션을 너무 많이 돌리다 보니 시작도 전에 걱정부터 앞서거나, 감정의 기복이 내면으로 파고들어 혼자 지치는 때가 있습니다. 작은 물방울이 바위를 뚫듯 당신의 꾸준함은 이미 강력한 무기이니, 생각을 멈추고 한 걸음 내딛는 순간 운명이 빠르게 움직입니다.`,
            wealth: `기획, 연구, 심리·상담, 교육, 작가·콘텐츠, 재무·세무, 특수 전문직처럼 섬세한 두뇌와 직관을 쓰는 분야에서 꾸준하고 알찬 재물을 모읍니다. 요행을 바라지 않고 실력을 쌓아 30대 중반 이후 안정적인 부를 일구는 타입입니다.`,
            love: `상대의 작은 표정 변화까지 알아채는 다정하고 로맨틱한 연애를 합니다. 정서적 교감과 대화가 무엇보다 중요하며, 거칠고 무신경한 상대보다 내 마음을 세심하게 헤아려 주는 따뜻한 사람을 만날 때 깊은 행복을 느낍니다.`,
            early: `초년운에는 감수성이 풍부하고 생각이 깊어 내면의 성장이 빠르게 이루어집니다. 20대에는 주변 환경에 영향을 받기 쉬우나, 20대 후반에 자신만의 확고한 가치관과 전문 영역을 세우게 됩니다.`,
            mid: `중년운에는 섬세한 통찰력과 성실함이 빛을 발하며 주변의 두터운 신임을 얻습니다. 40대 초반 한 차례 진로나 환경의 변화를 겪은 뒤, 40대 후반부터 50대까지 경제적 안정과 평온한 성취를 누립니다.`,
            late: `말년운에는 복잡하던 고민이 걷히고 마음이 한결 가벼워지며 평안한 노후를 맞이합니다. 가정의 화목과 경제적 안정 속에서 여유롭게 일상을 누리는 복된 말년입니다.`
          }
        };

        const stemStory = STEM_NARRATIVES[dayStem.idx] || STEM_NARRATIVES[0];
        const strengthText = analysis.isStrong
          ? `원국 전체의 기운이 일간을 단단히 받쳐 주는 신강(身强, ${analysis.strengthScore}점) 명식이라 남에게 의지하기보다 스스로 결정하고 밀어붙일 때 운이 살아납니다.`
          : `주변 환경과 기운의 흐름을 민감하게 받아들이는 신약(身弱, ${analysis.strengthScore}점) 명식이라 무리하게 혼자 짊어지기보다 좋은 동료·시스템과 호흡을 맞출 때 훨씬 큰 힘을 발휘합니다.`;

        const elementBalanceInsight = `사주 여덟 글자 중 ${domMeta.name}(${domMeta.hanja}) 기운이 가장 강하게 자리 잡고 ${weakMeta.name}(${weakMeta.hanja}) 기운이 부족한 구조를 띠고 있습니다. ${domMeta.trait}이 남들보다 탁월하게 발휘되는 반면, ${weakMeta.name}(${weakMeta.hanja})의 기운이 비어 있어 ${dayStemProfile.caution}이 나타날 때 균형이 흔들리곤 합니다. 이 원국의 열쇠가 되는 용신은 ${yongMeta.name}(${yongMeta.hanja})이므로, ${yongMeta.trait}이 살아나는 환경(${yongMeta.item})을 가까이 둘 때 막혔던 운의 물꼬가 시원하게 트입니다.`;

        const strengthArc = analysis.isStrong
          ? `스스로 판을 세우고 주도하는 ${iljuKo}(${iljuHj})의 추진력이 30~40대 중년에 가장 크게 빛나며`
          : `단단한 기준과 ${topGod1}의 호흡을 다진 뒤 중년 이후에야 진짜 결실의 판이 열리는 ${iljuKo}(${iljuHj})의 흐름으로`;
        const yongsinFinish = analysis.yongsinElement === 'water' || analysis.yongsinElement === 'wood'
          ? `${yongMeta.name}(${yongMeta.hanja}) 기운이 뻗어 나갈 때 인생의 계절이 한층 넓게 트입니다.`
          : `${yongMeta.name}(${yongMeta.hanja}) 기운이 중심을 잡아 줄 때 쌓아 둔 내공이 단단한 성과로 이어집니다.`;

        const tabConfig = {
          personality: [
            makeSection('1. 타고난 기질과 내면의 본질', [
              `${analysis.name}님은 ${iljuKo}(${iljuHj}) 일주를 중심으로 태어나, ${stemStory.core}`,
              `${strengthText}`,
              `사회적 얼굴인 월주에 '${analysis.monthPillar.tenGod}', 뿌리인 연주에 '${analysis.yearPillar.tenGod}'이 자리하고 원국 전반에 '${topGod1}'과 '${topGod2}'의 기운이 짙게 배어 있어, 평상시에는 ${god1.trait}으로 중심을 잡다가도 결정적인 순간에는 ${god2.trait}이 발동해 남다른 승부 근성과 분별력을 발휘합니다.`
            ], true),
            makeSection('2. 시련 극복의 힘과 오행 기운의 작동 방식', [
              `${stemStory.shadow}`,
              `형충과 변화의 바람을 겪으면서도 쉽게 무너지지 않는 이유는 일주 자체에 내재된 자생력 때문이며, 시련을 겪을수록 오히려 판단력이 단단해지는 대기만성형 기질을 품고 있습니다.`,
              `${elementBalanceInsight}`
            ]),
            makeSection('3. 기질·성격 핵심 요약과 방향', [
              `${iljuKo}(${iljuHj}) 일주 명식은 '${dayStemProfile.title}'의 기상을 지닌 사주로, ${dayStemProfile.focus}이 인생을 이끄는 가장 강력한 무기입니다.`,
              `남의 시선이나 속도에 휘둘려 스스로를 다그치기보다, 강인한 기준 위에 ${yongMeta.name}(${yongMeta.hanja})의 유연함을 더할 때 비로소 흔들리지 않는 인생의 황금기가 열립니다.`
            ])
          ],
          wealth: [
            makeSection('1. 재물 그릇의 크기와 돈이 모이는 구조', [
              `${stemStory.wealth}`,
              `원국에서 '${topGod1}'과 '${topGod2}'의 기운이 재물의 흐름을 주도하므로, 단순한 반복 노동보다 ${god1.work} 및 ${god2.work} 영역에서 자신의 가치를 높일 때 소득의 단위가 달라집니다.`,
              `${dayStemProfile.wealthStyle}에 최적화된 명식이라 조직에 몸담더라도 실무자보다 기획·총괄·전문직처럼 권한과 전문성이 보장되는 자리에서 연봉과 인센티브가 크게 상승합니다.`
            ], true),
            makeSection('2. 돈을 벌고 지키는 패턴과 시기별 전환점', [
              `${analysis.isStrong ? '스스로 주도권을 쥐고 판을 설계할 때는 큰 수익을 만들어 내지만, 주변의 부추김에 휩쓸려 무리하게 판을 키우면 한 번에 자금이 묶일 수 있습니다.' : '실속과 안정성을 챙기는 감각이 뛰어나 큰 손실은 피하는 편이나, 결정적인 승부처에서 지나치게 망설이다 좋은 기회를 남에게 넘겨주는 일이 생깁니다.'}`,
              `특히 ${domMeta.name}(${domMeta.hanja}) 기운이 과열되는 시기에는 감정적인 지출이나 체면치레성 소비가 늘어나므로 문서와 숫자를 먼저 확인하는 습관이 재산을 지킵니다.`,
              `20대~30대 초반까지는 돈을 모으기보다 실력과 인맥이라는 무형 자산을 쌓는 시기이며, 30대 후반을 기점으로 돈이 돈을 부르는 구조가 잡혀 40대 중후반에는 묵직한 자산으로 결실을 맺습니다.`
            ]),
            makeSection('3. 재물·적성 핵심 요약과 방향', [
              `${iljuKo} 일주의 재물운은 단기 요행이 아닌 '${dayStemProfile.wealthStyle}'에서 나옵니다.`,
              `${god1.work} 분야에서 전문성을 세우고 균형 용신인 ${yongMeta.name}(${yongMeta.hanja}) 기운을 생활과 일의 구조에 살릴 때 재물 활동의 참고 방향으로 해석할 수 있습니다.`
            ])
          ],
          love: [
            makeSection('1. 연애 본능과 마음이 끌리는 이성상', [
              `${stemStory.love}`,
              `사주에 '${topGod1}'과 '${topGod2}'의 기운이 강하게 작용하여 연애에서도 ${god1.rel}과 ${god2.rel}을 추구합니다.`,
              `겉모습이 화려한 사람보다 대화가 막힘없이 통하고 내 삶의 기준을 존중해 주는 상대를 만날 때 깊은 애정이 싹트며, 일찍 불타오르는 풋사랑보다 가치관과 생활 리듬이 무르익은 뒤에 만나는 인연이 훨씬 단단하고 오래갑니다.`
            ], true),
            makeSection('2. 반복되는 갈등의 원인과 배우자복의 결', [
              `${isFemale ? '여성(坤命) 명식에서 일주와 십성의 호흡을 보면, 상대에게 의지하고 싶으면서도 동시에 내 자존심과 영역을 지키려는 마음이 공존합니다.' : '남성(乾命) 명식에서 일주와 십성의 호흡을 보면, 내 사람을 책임지려는 마음이 큰 만큼 내 방식대로 관계를 이끌려는 주도성이 강하게 나타납니다.'}`,
              `갈등이 생길 때는 사랑이 식어서가 아니라 ${dayStemProfile.caution} 때문에 속마음과 다른 말이나 침묵이 먼저 나가면서 오해가 깊어지는 경우가 많습니다.`,
              `서로의 일과 개인 시간을 존중하면서도 힘든 날 기댈 수 있는 동반자형 배우자와 인연이 깊어, 결혼 후 함께 생활 기반을 키워 가는 복이 따릅니다.`
            ]),
            makeSection('3. 연애·인연 핵심 요약과 방향', [
              `${dayStemProfile.loveStyle}의 매력을 지닌 사주로, 신뢰와 대화가 뒷받침될 때 가장 깊고 따뜻한 사랑을 이룹니다.`,
              `상대의 행동을 혼자 해석해 단정 짓기보다 서운한 지점을 부드러운 언어로 바로 표현할 때 평생을 함께할 귀한 인연이 곁에 오래 머뭅니다.`
            ])
          ],
          luck: [
            makeSection('1. 막힌 운을 뚫어 주는 핵심 용신과 공간 개운', [
              `${analysis.name}님의 원국에서 기운의 균형을 잡아 주는 핵심 열쇠는 ${yongMeta.name}(${yongMeta.hanja}) 기운입니다.`,
              `원국에 ${domMeta.name}(${domMeta.hanja})이 치우치고 ${weakMeta.name}(${weakMeta.hanja})이 부족해 답답함이 생길 때마다 ${yongMeta.trait}을 보충해 주면 꼬였던 일들이 의외로 쉽게 풀려나갑니다.`,
              `실생활에서는 ${yongMeta.item}과 연관된 색감·소재·활동을 가까이 두고, 집이나 책상 주변의 묵은 물건을 비워 공기를 환기하는 것만으로도 정체된 기운이 순환하며 새로운 기회가 들어올 자리가 열립니다.`
            ], true),
            makeSection('2. 인간관계와 타이밍을 타는 운용 전략', [
              `운이 상승하는 시기에는 반드시 사람을 통해 좋은 소식이 들어오므로, ${dayStemProfile.caution}이 올라올 때마다 한 박자 숨을 고르고 감사와 인정을 먼저 건네는 태도가 곁에 있던 사람을 든든한 귀인으로 바꿉니다.`,
              `기운이 뻗어 나가는 상승기에는 주저하지 말고 실행에 옮겨 결실을 거두고, 기운이 잠기는 조정기에는 억지로 판을 벌리기보다 배움과 체력 비축에 집중하는 것이 좋습니다.`,
              `비움과 채움의 리듬을 정확히 탈 때 인생의 운의 파도가 가장 높게 솟구칩니다.`
            ]),
            makeSection('3. 개운법 핵심 요약과 방향', [
              `균형 용신 ${yongMeta.name}(${yongMeta.hanja})의 기운(${yongMeta.item})을 일상에 들이고, 묵은 습관과 불필요한 긴장을 비워 내는 것이 전통적으로 제안되는 참고 방식입니다.`,
              `소통의 문을 열고 흐름에 몸을 실을 때 당신의 계절은 가장 찬란하게 피어납니다.`
            ])
          ],
          career: [
            makeSection('1. 타고난 직업적 무기와 조직·독립의 적합성', [
              `${analysis.name}님은 '${topGod1}'과 '${topGod2}'의 역량이 결합되어 ${god1.work} 및 ${god2.work} 분야에서 남다른 경쟁력을 발휘합니다.`,
              `시키는 일만 수동적으로 처리하기보다 일의 전체 맥락을 파악하고 개선점을 찾아낼 때 능력을 인정받습니다.`,
              `${analysis.isStrong ? '조직 안에서도 독립적인 권한이 주어지는 팀장·기획자·전문직이나 자기 사업을 운영할 때 역량이 100% 발휘되며, 간섭이 심하고 수직적인 환경에서는 답답함을 느껴 이직이나 독립을 결심하기 쉽습니다.' : '체계와 목표가 분명한 조직, 혹은 든든한 파트너와 역할을 나누는 구조에서 안정적으로 큰 성과를 내며, 전문 자격이나 기술을 확보해 두면 나이가 들수록 몸값이 높아집니다.'}`
            ], true),
            makeSection('2. 커리어 도약의 결정적 시기와 대인 전략', [
              `30대 초중반에는 직무나 환경이 한 차례 바뀌면서 진짜 내 적성을 찾아가는 과정을 겪고, 40대에 접어들면서 그동안 쌓아 온 실력과 평판이 직책과 명예로 보상받습니다.`,
              `중요한 이동수는 감정적인 퇴사가 아니라 다음 자리가 준비된 상태에서 움직일 때 대길하며, 일 처리가 깔끔한 만큼 주변 동료들에게 다소 차갑다는 인상을 줄 수 있으니 성과에 대한 공을 나누고 소통을 부드럽게 이어 가는 것이 유리합니다.`,
              `윗사람의 신임과 아랫사람의 지지가 동시에 모일 때 조직의 핵심 축으로 자리매김합니다.`
            ]),
            makeSection('3. 직업·관운 핵심 요약과 방향', [
              `${dayStemProfile.focus}과 ${god1.work} 역량이 직업운을 지탱하는 가장 단단한 기둥입니다.`,
              `남들과 같은 길로 경쟁하기보다 나만의 전문성을 무기로 삼아 중년 이후 확실한 자기 이름 석 자를 세우게 됩니다.`
            ])
          ],
          health: [
            makeSection('1. 사주 오행으로 읽는 체질과 에너지 소모 패턴', [
              `원국에 ${domMeta.name}(${domMeta.hanja}) 기운이 강하게 뭉쳐 있고 ${weakMeta.name}(${weakMeta.hanja}) 기운이 약한 편이라, 체력이 떨어질 때 특정 부위로 피로가 집중되는 체질입니다.`,
              `겉으로는 씩씩해 보여도 속으로 긴장을 놓지 못해 에너지를 과소모하는 경향이 있으며, 업무나 인간관계에서 스트레스가 쌓이면 가장 먼저 수면의 질이 떨어지거나 소화기·신경계·근육의 뻐근함으로 신호가 옵니다.`,
              `큰 병보다 만성 피로와 예민함이 누적되는 것을 경계해야 하며 몸이 보내는 작은 경고등을 놓치지 않는 세심함이 필요합니다.`
            ], true),
            makeSection('2. 몸과 마음의 열기를 식히는 회복 루틴과 관리법', [
              `균형 용신인 ${yongMeta.name}(${yongMeta.hanja}) 기운을 살려 호흡을 깊게 내쉬는 유산소 운동, 산책, 반신욕, 규칙적인 수분 섭취를 생활화하면 뭉쳤던 기혈이 빠르게 풀립니다.`,
              `밤늦게까지 생각을 이어 가는 습관을 줄이는 것만으로도 컨디션이 놀라울 만큼 회복됩니다.`,
              `30대까지는 체력을 믿고 무리하기 쉬우나 40대 이후부터는 생활 리듬의 불규칙함이 곧바로 체력 저하로 이어지므로, 일과 휴식의 경계를 분명히 긋는 습관이 중·말년의 활력을 좌우합니다.`
            ]),
            makeSection('3. 건강·체질 핵심 요약과 방향', [
              `${domMeta.name}(${domMeta.hanja})의 과열을 식히고 ${yongMeta.name}(${yongMeta.hanja}) 기운으로 일상의 리듬을 채우는 것이 건강 관리의 핵심입니다.`,
              `충분한 숙면과 규칙적인 이완 루틴이 평생 흔들리지 않는 체력과 맑은 정신을 지켜 줍니다.`
            ])
          ],
          family: [
            makeSection('1. 원국에 나타난 부모덕과 어린 시절의 공기', [
              `조상과 부모의 자리를 뜻하는 연주에 '${analysis.yearPillar.tenGod}', 성장기를 뜻하는 월주에 '${analysis.monthPillar.tenGod}'이 자리하고 있습니다.`,
              `물질적으로 아주 부족하거나 넘치기보다, 일찍부터 스스로 판단하고 책임져야 하는 분위기 속에서 내면의 독립심이 자라난 명식입니다.`,
              `평소에는 표현이 무뚝뚝하거나 각자의 생활에 집중하는 듯 보여도, 집안에 중요한 일이나 위기가 닥치면 결국 중심에 서서 해결사 역할을 맡게 되는 묵직한 책임감을 지녔습니다.`
            ], true),
            makeSection('2. 가까울수록 생기는 갈등과 거리 조절의 지혜', [
              `가족이라는 이유로 기대치가 높아지거나 말투가 직설적으로 나가면서 서로에게 서운함을 남기는 경우가 종종 생깁니다.`,
              `적당한 심리적·물리적 거리를 유지하며 서로의 독립된 삶을 인정할 때 오히려 부모·형제·배우자와의 정이 더욱 깊고 애틋하게 유지됩니다.`,
              `가정 안에서는 옳고 그름을 따지는 논리보다 따뜻한 공감 한마디와 작은 안부가 집안의 기운을 편안하게 안정시키는 열쇠가 됩니다.`
            ]),
            makeSection('3. 가정·부모덕 핵심 요약과 방향', [
              `스스로의 힘으로 가정을 일으키고 지키는 든든한 기둥 같은 명식입니다.`,
              `부드러운 말투와 적정한 거리 조절을 실천할 때 가족 모두의 평안과 화목이 오래도록 이어집니다.`
            ])
          ],
          social: [
            makeSection('1. 대인관계의 색깔과 인생에 나타나는 귀인의 모습', [
              `${analysis.name}님은 겉치레로 수많은 사람을 만나기보다, 한 번 인연을 맺으면 진심과 신용으로 오래 이어 가는 깊이 있는 대인관계를 추구합니다.`,
              `'${topGod1}'과 '${topGod2}'의 기운이 어우러져 ${god1.rel}과 ${god2.rel}을 자연스럽게 만들어 내며, 이 사주에서 귀인은 멀리 있는 화려한 인물이 아니라 당신의 성실함과 일관된 태도를 묵묵히 지켜보던 선배·동료·전문가의 모습으로 찾아옵니다.`,
              `혼자 끙끙 앓지 않고 신뢰할 수 있는 사람에게 조언을 구할 때 뜻밖의 해결책과 귀한 기회가 연결됩니다.`
            ], true),
            makeSection('2. 인연이 멀어지는 함정과 인맥을 넓히는 소통법', [
              `상대의 무례함이나 약속 어김을 속으로만 삭이다가 한순간에 마음의 셔터를 내려버리는 단호함이 있어, 때로는 관계가 너무 빠르게 정리되기도 합니다.`,
              `또한 ${dayStemProfile.caution}이 작동할 때는 상대의 호의마저 경계하며 스스로 외로움을 자초할 수 있으니 마음의 문을 조금 여유롭게 열어 두는 것이 좋습니다.`,
              `이해관계가 없는 자리에서도 가볍게 안부를 건네고 작은 도움에도 고마움을 분명히 표현할 때 주변에 좋은 사람들이 오래 남습니다.`
            ]),
            makeSection('3. 대인·귀인운 핵심 요약과 방향', [
              `변치 않는 신용과 진정성이 귀인을 부르는 가장 강력한 무기입니다.`,
              `마음의 벽을 조금만 낮추고 먼저 손을 내밀 때 인생을 함께할 든든한 조력자들이 곁을 채워 줍니다.`
            ])
          ],
          cycle: [
            makeSection('1. 초년운 (10대 ~ 20대 후반) · 뿌리를 내리는 시기', [
              `${stemStory.early}`,
              `이 시기에 겪는 크고 작은 시행착오는 훗날 흔들리지 않는 자기 기준을 세우기 위한 밑거름으로 작동하며, 20대 후반을 지나며 비로소 나에게 맞는 무대의 윤곽이 선명해집니다.`
            ], true),
            makeSection('2. 중년운 (30대 ~ 50대 중반) · 판을 키우고 결실을 맺는 시기', [
              `${stemStory.mid}`,
              `10년마다 바뀌는 대운과 매년 들어오는 세운에서 균형 용신인 ${yongMeta.name}(${yongMeta.hanja}) 기운을 만날 때는 일과 재물의 확장 가능성을 상징하며, 반대로 기운이 부딪히는 해에는 새로운 확장보다 기존 자산을 지키고 내실을 다지는 수비 전략이 참고할 만한 생활 원칙입니다.`
            ]),
            makeSection('3. 말년운 (50대 후반 이후)과 대운·세운 핵심 요약', [
              `${stemStory.late}`,
              `${cycleArcByStem[dayStem.idx] || cycleArcByStem[0]} ${strengthArc} ${yongsinFinish} 특히 '${topGod2}' 기운이 맞물리는 시기에 역할과 무대가 확장되며, ${weakMeta.name}(${weakMeta.hanja}) 기운이 채워지는 해에는 정체되었던 일의 해법이 시원하게 열립니다.`
            ])
          ],
          blueprint: [
            makeSection('1. 당신이라는 사람의 사주 총론과 빛나는 강점', [
              `${analysis.name}님은 ${iljuKo}(${iljuHj}) 일주에 '${dayStemProfile.title}'의 기상을 품고 태어난 명식입니다.`,
              `지금까지 삶의 고비마다 쉽게 꺾이지 않고 버텨 온 힘은 당신이 부족해서가 아니라, 그만큼 큰 그릇을 빚어내기 위한 단련의 과정이었습니다.`,
              `원국에서 빛나는 ${dayStemProfile.focus}과 '${topGod1}'·'${topGod2}'의 역량은 어떤 환경에서도 스스로 길을 찾아내는 생존력과 분별력의 원천이며, 남의 속도에 휘둘리지 않고 걸어온 발자취가 곧 가장 단단한 경쟁력이 됩니다.`
            ], true),
            makeSection('2. 더 큰 도약을 위해 비워낼 것과 앞으로의 황금기', [
              `이제는 혼자 모든 짐을 짊어지려는 긴장과 ${dayStemProfile.caution}을 조금씩 내려놓을 때입니다.`,
              `부족한 ${weakMeta.name}(${weakMeta.hanja}) 기운과 용신 ${yongMeta.name}(${yongMeta.hanja})의 유연함을 삶에 들이면, 꽉 막혔던 흙을 뚫고 나오는 새싹처럼 운의 흐름이 한결 부드럽고 넓어집니다.`,
              `당신의 계절은 아직 끝나지 않았으며 오히려 지금까지 다져 온 내공이 본격적으로 꽃망울을 터뜨릴 준비를 마쳤으니, ${strengthModality} 당신의 이름 석 자로 세상에 당당히 설 때 재물과 인연, 명예가 어우러지는 황금기를 맞이하게 됩니다.`
            ]),
            makeSection('3. 인생총평 핵심 요약과 방향', [
              `${iljuKo}(${iljuHj}) 일주의 단단한 본질 위에 ${yongMeta.name}(${yongMeta.hanja})의 균형이 더해질 때 당신의 인생은 비로소 완성됩니다.`,
              `스스로를 믿고 나아가는 길 위에 늘 든든한 운의 바람이 함께할 것입니다.`
            ])
          ]
        };

        const sections = tabConfig[tabKey] || tabConfig.personality;
        return sections.join('');
      } catch (err) {
        console.error('buildDetailedTabBody error:', err);
        return `<p class="text-sm text-stone-700 leading-8">상세 풀이를 불러오는 중 문제가 발생했습니다. 다시 시도해 주세요.</p>`;
      }
    }

    function switchTab(tabKey) {
      activeTabKey = TAB_KEYS.includes(tabKey) ? tabKey : 'personality';
      const tabTitles = {
        personality: '1. 기질·성격 심층 풀이',
        wealth: '2. 재물·적성 심층 풀이',
        love: '3. 연애·인연 심층 풀이',
        luck: '4. 개운법 심층 풀이',
        career: '5. 직업·관운 심층 풀이',
        health: '6. 건강·체질 심층 풀이',
        family: '7. 가정·부모덕 심층 풀이',
        social: '8. 대인·귀인운 심층 풀이',
        cycle: '9. 대운·세운 흐름 심층 풀이',
        blueprint: '10. 인생총평 심층 풀이'
      };

      TAB_KEYS.forEach((key) => {
        const btn = document.getElementById(`tab-${key}`);
        if (!btn) return;
        if (key === activeTabKey) {
          btn.className = 'saju-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-b from-royal-navy to-royal-indigo text-amber-100 border border-amber-400/45 shadow-md transition text-center leading-tight cursor-pointer break-keep';
        } else {
          btn.className = 'saju-tab-btn py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-sm font-semibold bg-white/95 hover:bg-amber-50/90 text-stone-700 hover:text-stone-950 border border-hanji-300 hover:border-amber-400 shadow-xs transition text-center leading-tight cursor-pointer break-keep';
        }
      });

      const indicator = document.getElementById('mobileSlideIndicator');
      if (indicator) {
        indicator.textContent = `${TAB_KEYS.indexOf(activeTabKey) + 1} / ${TAB_KEYS.length}`;
      }

      const area = document.getElementById('tabContentArea');
      if (!area || !currentAnalysisData) return;

      const bodyHtml = buildDetailedTabBody(activeTabKey, currentAnalysisData);
      area.innerHTML = `
        <div class="pb-3 border-b border-hanji-200 flex items-center justify-between gap-2">
          <h4 class="font-myeongri text-lg sm:text-xl font-bold text-royal-navy">${tabTitles[activeTabKey]}</h4>
          <span class="text-xs font-semibold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
            ${currentAnalysisData.dayPillar.stem.ko}${currentAnalysisData.dayPillar.branch.ko} 일주 기준
          </span>
        </div>
        <div class="space-y-3">${bodyHtml}</div>
      `;
    }

    function stepSingleTab(delta) {
      const idx = TAB_KEYS.indexOf(activeTabKey);
      const nextIdx = (idx + delta + TAB_KEYS.length) % TAB_KEYS.length;
      switchTab(TAB_KEYS[nextIdx]);
      const stage = document.getElementById('tabContentArea');
      if (stage) {
        stage.classList.remove('slide-anim-next', 'slide-anim-prev');
        void stage.offsetWidth;
        stage.classList.add(delta >= 0 ? 'slide-anim-next' : 'slide-anim-prev');
      }
    }

    // =========================================================================
    // 궁합 분석 엔진 및 10탭 렌더링
    // =========================================================================
    function analyzeCompatibility(a, b) {
      const aEl = a.dayPillar.stem.element;
      const bEl = b.dayPillar.stem.element;
      const aElIdx = ELEMENT_ORDER.indexOf(aEl);
      const bElIdx = ELEMENT_ORDER.indexOf(bEl);

      // 1) 성향 조화 (일간 오행 생극 + 음양 조화)
      let harmonyScore = 76;
      let harmonyBasis = '일간 오행 비교 기준';
      if (aEl === bEl) {
        harmonyScore += 10;
        harmonyBasis = `두 분 모두 ${ELEMENT_META[aEl].name}(${ELEMENT_META[aEl].hanja}) 일간으로 기본 기질의 결이 닮음`;
      } else if ((aElIdx + 1) % 5 === bElIdx || (bElIdx + 1) % 5 === aElIdx) {
        harmonyScore += 14;
        harmonyBasis = `${ELEMENT_META[aEl].name}(${ELEMENT_META[aEl].hanja})와 ${ELEMENT_META[bEl].name}(${ELEMENT_META[bEl].hanja})가 상생(相生)으로 서로를 돕는 구조`;
      } else if ((aElIdx + 2) % 5 === bElIdx || (bElIdx + 2) % 5 === aElIdx) {
        harmonyScore -= 6;
        harmonyBasis = `${ELEMENT_META[aEl].name}(${ELEMENT_META[aEl].hanja})와 ${ELEMENT_META[bEl].name}(${ELEMENT_META[bEl].hanja})가 상극(相剋) 관계로 기준 조율이 필요함`;
      } else {
        harmonyScore += 5;
        harmonyBasis = `${ELEMENT_META[aEl].name}(${ELEMENT_META[aEl].hanja})와 ${ELEMENT_META[bEl].name}(${ELEMENT_META[bEl].hanja})가 균형을 맞추는 관계`;
      }
      if (a.dayPillar.stem.yinYang !== b.dayPillar.stem.yinYang) {
        harmonyScore += 4;
        harmonyBasis += ' · 음양(陰陽) 교차로 상호 보완 가점(+4점)';
      } else {
        harmonyBasis += ' · 동성 음양으로 직선적 호흡(+0점)';
      }
      harmonyScore = Math.min(98, Math.max(55, harmonyScore));

      // 2) 대화와 소통 (십성 분포 유사도 + 오행 순환)
      const sharedTenGods = TEN_GOD_LIST.filter(
        (tg) => (a.tenGodCounts[tg] || 0) > 0 && (b.tenGodCounts[tg] || 0) > 0
      );
      let commScore = 72 + Math.min(18, sharedTenGods.length * 3);
      if ((aElIdx + 1) % 5 === bElIdx || (bElIdx + 1) % 5 === aElIdx) commScore += 5;
      commScore = Math.min(96, Math.max(55, commScore));
      const commBasis = sharedTenGods.length > 0
        ? `공통 십성(${sharedTenGods.slice(0, 3).join(', ')}) ${sharedTenGods.length}개 보유 기준 산출`
        : '공통 십성 비중이 적어 관점 차이를 설명하는 대화가 중요함';

      // 3) 생활 방식 (일지 12지지 간격 + 월령 계절 차)
      const branchDiff = Math.abs(a.dayPillar.branch.idx - b.dayPillar.branch.idx);
      const minBranchGap = Math.min(branchDiff, 12 - branchDiff);
      let lifestyleScore = 78;
      let lifestyleBasis = `일지(${a.dayPillar.branch.ko}·${b.dayPillar.branch.ko}) 지지 간격 ${minBranchGap}칸 기준`;
      if (minBranchGap === 6) {
        lifestyleScore -= 10;
        lifestyleBasis = `일지(${a.dayPillar.branch.ko}·${b.dayPillar.branch.ko})가 충(沖) 위치로 생활 리듬 조율이 필요함(-10점)`;
      } else if (minBranchGap === 1) {
        lifestyleScore += 8;
        lifestyleBasis = `일지(${a.dayPillar.branch.ko}·${b.dayPillar.branch.ko})가 인접해 일상 템포가 맞물리기 쉬움(+8점)`;
      } else if (minBranchGap === 4) {
        lifestyleScore += 6;
        lifestyleBasis = `일지(${a.dayPillar.branch.ko}·${b.dayPillar.branch.ko})가 삼합 결에 가까워 방향성이 통함(+6점)`;
      }
      if (a.monthPillar.branch.element === b.monthPillar.branch.element) {
        lifestyleScore += 4;
        lifestyleBasis += ' · 같은 계절 오행 월령(+4점)';
      }
      lifestyleScore = Math.min(96, Math.max(55, lifestyleScore));

      // 4) 갈등과 보완 (상대 약점 오행을 채워주는 보완성)
      const aFillsB = a.elementCounts[b.weakestElement] > 0 || a.yongsinElement === b.yongsinElement;
      const bFillsA = b.elementCounts[a.weakestElement] > 0 || a.yongsinElement === b.yongsinElement;
      let conflictBalanceScore = 74;
      if (aFillsB) conflictBalanceScore += 7;
      if (bFillsA) conflictBalanceScore += 7;
      if (minBranchGap === 6) conflictBalanceScore -= 5;
      conflictBalanceScore = Math.min(96, Math.max(55, conflictBalanceScore));
      const conflictBasis = `${a.name}님의 ${ELEMENT_META[b.weakestElement].name} 기운(${a.elementCounts[b.weakestElement]}개)과 ${b.name}님의 ${ELEMENT_META[a.weakestElement].name} 기운(${b.elementCounts[a.weakestElement]}개) 보완도 기준`;

      // 종합 궁합 지수: 4개 세부 지표의 가중 평균(반올림)
      const score = Math.round(
        harmonyScore * 0.3 +
        commScore * 0.25 +
        lifestyleScore * 0.2 +
        conflictBalanceScore * 0.25
      );

      let relationType = '균형·조율 인연';
      if (aEl === bEl) {
        relationType = '동질·공감 호흡';
      } else if ((aElIdx + 1) % 5 === bElIdx || (bElIdx + 1) % 5 === aElIdx) {
        relationType = '상생·보완 인연';
      } else if ((aElIdx + 2) % 5 === bElIdx || (bElIdx + 2) % 5 === aElIdx) {
        relationType = '긴장·조율 인연';
      }

      const gradeLabel = score >= 88 ? '천생연분 조화' : score >= 78 ? '좋은 호흡과 균형' : '서로 맞추어 가는 인연';

      return {
        a,
        b,
        score,
        gradeLabel,
        relationType,
        subScores: {
          harmony: { label: '성향 조화', weight: '30%', score: harmonyScore, basis: harmonyBasis },
          communication: { label: '대화와 소통', weight: '25%', score: commScore, basis: commBasis },
          lifestyle: { label: '생활 방식', weight: '20%', score: lifestyleScore, basis: lifestyleBasis },
          conflictBalance: { label: '갈등과 보완', weight: '25%', score: conflictBalanceScore, basis: conflictBasis }
        }
      };
    }

    function buildCompatTabBody(tabKey, compat) {
      try {
        if (!compat || !compat.a || !compat.b) return '';
        const a = compat.a;
        const b = compat.b;
        const aDay = `${a.dayPillar.stem.ko}${a.dayPillar.branch.ko}`;
        const bDay = `${b.dayPillar.stem.ko}${b.dayPillar.branch.ko}`;
        const aProf = DAY_STEM_PROFILES[a.dayPillar.stem.idx] || DAY_STEM_PROFILES[6];
        const bProf = DAY_STEM_PROFILES[b.dayPillar.stem.idx] || DAY_STEM_PROFILES[4];
        const aMeta = ELEMENT_META[a.dayPillar.stem.element] || ELEMENT_META.metal;
        const bMeta = ELEMENT_META[b.dayPillar.stem.element] || ELEMENT_META.earth;
        const aTopGod = [...TEN_GOD_LIST].sort((x, y) => (b.tenGodCounts[y] || 0) - (b.tenGodCounts[x] || 0))[0] || '정재';
        const bTopGod = [...TEN_GOD_LIST].sort((x, y) => (a.tenGodCounts[y] || 0) - (a.tenGodCounts[x] || 0))[0] || '비견';
        const pStyle = 'margin-top:0;margin-bottom:0;font-size:15px;line-height:1.85;color:#292524;';

        const makeSection = (title, paragraphs, isFirst = false) => {
          const secStyle = isFirst
            ? 'margin-top:0;margin-bottom:28px;'
            : 'margin-top:28px;margin-bottom:28px;';
          const joinedBody = paragraphs
            .map((text) => String(text || '').trim())
            .filter(Boolean)
            .join(' ');
          return `<section class="deep-dive-section" style="${secStyle}">${formatOvalHeading(title)}<div><p class="deep-dive-p" style="${pStyle}">${joinedBody}</p></div></section>`;
        };

        const bodies = {
          personality: [
            makeSection('1. 두 사람의 기본 성향과 상호 보완점', [
              `${a.name}님(${aDay} 일주 · ${aMeta.name} 기운, ${aProf.focus})과 ${b.name}님(${bDay} 일주 · ${bMeta.name} 기운, ${bProf.focus})의 궁합 지수는 ${compat.score}점(${compat.gradeLabel})으로, ${compat.relationType}의 흐름을 보입니다.`,
              `각자 살아온 기준과 호흡이 다르기 때문에 처음 마주했을 때 신선함과 대비가 느껴지며, ${a.name}님이 ${aMeta.name}(${aMeta.trait})의 결로 방향을 잡을 때 ${b.name}님은 ${bMeta.name}(${bMeta.trait})의 결로 현실적인 균형을 잡는 구도가 만들어집니다.`,
              `한쪽이 치우칠 때 다른 한쪽의 기질이 자연스러운 완충 역할을 하면서 관계의 중심이 단단하게 잡힙니다.`
            ], true),
            makeSection('2. 다름이 만드는 시너지와 조심해야 할 성향 충돌', [
              `${a.name}님의 ${aProf.title} 기질과 ${b.name}님의 ${bProf.title} 기질은 세상을 바라보는 각도가 다르기 때문에 서로 놓치기 쉬운 지점을 짚어 줄 수 있습니다.`,
              `상대를 내 템포로 끌어당기기보다 다른 기질에서 나오는 시야를 활용할 때 시너지가 커지지만, ${aProf.caution}과 ${bProf.caution}이 동시에 켜지는 순간에는 주도권 다툼이나 섭섭함이 먼저 앞설 수 있습니다.`,
              `피로가 쌓인 날에는 상대의 말을 단정 짓기보다 한 박자 쉬어 가는 여유가 관계를 지켜 줍니다.`
            ]),
            makeSection('3. 성향·호흡 궁합 핵심 요약', [
              `${aDay}와 ${bDay}의 다른 결을 틀림이 아닌 역할 분담으로 풀어 갈 때 ${compat.score}점(${compat.gradeLabel})의 인연이 더욱 단단해집니다.`,
              `편안한 공기 속에서 서로의 본모습을 보여 줄 수 있는 관계로 가꾸어 가세요.`
            ])
          ],
          communication: [
            makeSection('1. 대화 스타일의 차이와 마음이 통하는 순간', [
              `${a.name}님(${aProf.focus})과 ${b.name}님(${bProf.focus})은 정보를 받아들이고 표현하는 방식에서 각기 다른 색깔을 지닙니다.`,
              `결론과 실행을 먼저 짚는 결와 감정·배경의 맥락부터 나누는 결이 만나면, 중간 과정이 충분히 공유될 때 오해가 크게 줄어듭니다.`,
              `일과 성과 이야기뿐 아니라 오늘 느낀 감정이나 사소한 일상이 가볍게 오갈 때 두 분 사이의 정서적 거리가 빠르게 좁혀집니다.`
            ], true),
            makeSection('2. 서운함이 쌓이는 지점과 대화가 풀리는 호흡', [
              `바쁨으로 답이 늦어지거나 속마음이 태도로만 전해질 때 상대는 이유를 알지 못한 채 거리를 느끼게 되므로, 작은 불편함이 쌓이기 전에 담백하게 꺼내지는 대화가 관계의 흐름을 맑게 유지합니다.`,
              `과거의 일을 되짚기보다 지금 눈앞의 한 가지 주제에 초점이 모일 때 이야기가 앞으로 나아갑니다.`,
              `감정의 열기가 가라앉은 뒤 차분하게 이어지는 경청의 시간 속에서 두 사람의 신뢰는 훨씬 선명하게 깊어집니다.`
            ]),
            makeSection('3. 대화·소통 궁합 핵심 요약', [
              `${a.name}님과 ${b.name}님 사이에서는 맥락의 공유와 차분한 경청이 대화의 물꼬를 틉니다.`,
              `미루지 않고 오가는 솔직한 한마디가 두 사람의 관계를 단단하게 묶어 줍니다.`
            ])
          ],
          conflict: [
            makeSection('1. 갈등이 생기는 지점과 두 사람의 반응 패턴', [
              `${a.name}님과 ${b.name}님의 갈등은 대부분 가치관의 우열보다 생활 템포, 우선순위, 그리고 ${aProf.caution}·${bProf.caution}의 차이에서 비롯됩니다.`,
              `${aMeta.name} 기운과 ${bMeta.name} 기운이 맞부딪칠 때는 각자 지키고 싶은 원칙을 내려놓기 어려워 긴장이 생길 수 있습니다.`,
              `이때 한쪽은 문제를 바로 짚고 정리하려 하고 다른 한쪽은 숨을 고르며 거리를 두려 할 수 있으므로, 서로의 방어 기제를 이해하면 불필요한 상처 주는 말을 크게 줄일 수 있습니다.`
            ], true),
            makeSection('2. 관계가 다시 풀리는 전환점과 합의의 기술', [
              `승패를 가리기보다 두 사람이 다시 편안해지는 쪽으로 마음이 기울 때 갈등의 문턱이 낮아집니다.`,
              `사과와 감사의 표현이 자연스럽게 오갈 때 갈등의 골이 깊어지지 않으며, 갈등이 지나간 뒤 불편했던 지점을 짧게 짚고 다음의 호흡을 맞춰 두는 과정에서 관계의 내성이 생깁니다.`,
              `일상의 작은 배려가 겹칠수록 큰 다툼으로 번지는 일은 자연스럽게 줄어듭니다.`
            ]),
            makeSection('3. 갈등·화해법 핵심 요약', [
              `원칙의 대립보다 관계의 편안함이 살아날 때 갈등의 매듭이 풀립니다.`,
              `${aDay}와 ${bDay}가 서로의 진정 속도를 존중하는 호흡을 익힐 때 다툼 뒤에도 금세 본래의 온기로 돌아옵니다.`
            ])
          ],
          wealth: [
            makeSection('1. 두 사람의 금전 감각과 공동 재정 흐름', [
              `${a.name}님(${aProf.wealthStyle})과 ${b.name}님(${bProf.wealthStyle})은 재물을 바라보는 시선에서 서로 다른 강점을 지닙니다.`,
              `서로의 금전 감각을 탓하기보다 장점을 결합할 때 재물 관리의 시너지가 생기며, 생활비와 저축, 미래 준비의 방향이 초기에 공유될 때 관계 속 금전 긴장이 줄어듭니다.`,
              `함께 그리는 목표가 뚜렷할수록 소비와 축적의 기준도 자연스럽게 맞춰집니다.`
            ], true),
            makeSection('2. 금전 변수를 막고 함께 자산을 쌓는 리듬', [
              `감정의 기복이 커진 상태에서의 충동 지출이나 무리한 투자·보증은 두 사람의 안정감을 흔드는 요인이 되므로, 큰 금전 움직임은 충분한 상의와 합의가 뒷받침될 때 안전하게 이어집니다.`,
              `수입과 지출, 저축의 흐름을 주기적으로 함께 살피고 작은 성취를 나누는 과정에서 공동의 기준이 굳어집니다.`,
              `현실적인 예산과 합이 맞물릴 때 두 분의 재정 기반은 시간이 갈수록 탄탄해집니다.`
            ]),
            makeSection('3. 재물·경제관 궁합 핵심 요약', [
              `${aProf.wealthStyle}과 ${bProf.wealthStyle}의 강점을 역할 분담으로 엮는 것이 재물 궁합의 핵심입니다.`,
              `투명하게 기준을 공유하고 함께 자산을 설계할 때 두 분의 살림살이가 더욱 단단해집니다.`
            ])
          ],
          romance: [
            makeSection('1. 설렘과 애정이 피어나는 호흡과 표현 방식', [
              `두 분의 애정 흐름은 ${compat.gradeLabel}(${compat.score}점)의 바탕 위에서 ${aProf.loveStyle}과 ${bProf.loveStyle}이 어우러질 때 더욱 살아납니다.`,
              `익숙함 속에서도 작은 이벤트나 따뜻한 말 한마디가 설렘을 이어 가는 불씨가 되며, 애정을 표현하는 방식의 차이를 알아차릴 때 상대가 전하는 마음의 결이 선명하게 읽힙니다.`,
              `말과 행동의 온도가 일치할 때 연애의 신뢰감이 깊어집니다.`
            ], true),
            makeSection('2. 거리가 생기는 순간과 설렘의 온도를 지키는 비결', [
              `일상의 바쁨이나 외부 피로가 쌓여 무심해질 때 서운함이 조용히 자리 잡는 경향이 있으므로, 짧은 안부와 다정한 시선이 꾸준히 이어질 때 관계의 온기가 유지됩니다.`,
              `새로운 공간을 함께 걷거나 같은 취미를 나누며 쌓인 추억이 두 사람만의 정서적 자산을 만듭니다.`,
              `서로를 당연한 배경으로만 두지 않는 세심한 마음이 연애의 생기를 오래도록 지켜 줍니다.`
            ]),
            makeSection('3. 애정·설렘 궁합 핵심 요약', [
              `${a.name}님의 ${aProf.loveStyle}과 ${b.name}님의 ${bProf.loveStyle}이 서로를 향한 배려로 이어질 때 설렘이 오래갑니다.`,
              `바쁜 일상 속에서도 다정한 관심이 이어질 때 두 분의 사랑은 한층 깊어집니다.`
            ])
          ],
          marriage: [
            makeSection('1. 결혼 생활의 현실적인 토대와 생활 리듬 조율', [
              `결혼과 가정은 일상생활의 반복 속에서 맞춰 가는 과정으로, ${aDay} 일주와 ${bDay} 일주의 조합은 ${compat.relationType}의 결 속에서 각자의 생활 습관과 책임감을 어떻게 조율하느냐에 따라 분위기가 달라집니다.`,
              `현실적인 가사·일정·휴식 배분을 함께 설계할 때 결혼 생활의 안정감이 높아집니다.`,
              `자라 온 환경과 가족 문화의 차이가 드러날 때 두 사람만의 새로운 일상을 만들어 가는 과정이 시작되며, 주말과 휴일의 리듬이 맞물릴 때 일상의 피로도가 한결 가벼워집니다.`
            ], true),
            makeSection('2. 배우자 관계에서 살아나는 동반자 의식과 안정감', [
              `서로의 빈틈을 메워 주는 동반자 의식과, 지칠 때 기댈 수 있는 심리적 안정감이 결혼 생활의 큰 축이 됩니다.`,
              `존중과 예의의 결이 유지될수록 세월이 흘러도 관계가 단단하며, 중요한 사안을 함께 나누고 일상의 작은 고마움을 주고받는 흐름 속에서 가정의 온도가 안정됩니다.`,
              `각자의 개인 시간과 호흡이 존중될 때 부부 관계의 균형이 오래 유지됩니다.`
            ]),
            makeSection('3. 결혼·가정운 핵심 요약', [
              `${aDay}와 ${bDay}가 현실적인 역할 분담과 서로에 대한 존중을 세울 때 결혼운이 빛납니다.`,
              `두 사람만의 건강한 생활 리듬이 자리 잡을수록 가정의 온기와 안정감이 오래갑니다.`
            ])
          ],
          chemistry: [
            makeSection('1. 신체적·정서적 끌림과 호흡이 맞물리는 조건', [
              `두 분 사이의 끌림과 호흡은 ${aMeta.name}(${aMeta.hanja})와 ${bMeta.name}(${bMeta.hanja})의 기운이 만나 만들어 내는 고유한 온도와 리듬에서 비롯됩니다.`,
              `정서적 안정감과 신뢰가 바탕이 될 때 친밀감과 편안함이 한층 깊어지며, 서로의 컨디션과 감정의 속도가 무리 없이 어우러질 때 자연스러운 호흡이 만들어집니다.`,
              `말없이 통하는 순간과 대화를 통해 맞춰 가는 순간이 조화롭게 어우러집니다.`
            ], true),
            makeSection('2. 긴장이 풀리고 친밀감이 깊어지는 관계의 온도', [
              `눈치나 과도한 긴장 대신 편안하고 안전한 공기가 흐를 때 친밀감이 깊어집니다.`,
              `일상에서의 다정한 스킨십과 따뜻한 태도가 마음의 거리를 좁히며, 상대의 컨디션과 피로도를 살피며 재촉하지 않는 호흡이 더해질 때 신뢰가 단단해집니다.`,
              `서로의 마음을 아끼는 세심한 태도가 가장 깊은 연결을 완성합니다.`
            ]),
            makeSection('3. 속궁합·결 핵심 요약', [
              `${aMeta.name}(${aMeta.hanja})와 ${bMeta.name}(${bMeta.hanja})가 만드는 정서적 신뢰와 편안한 호흡이 두 분의 친밀감을 키웁니다.`,
              `서로의 리듬이 존중될 때 가장 자연스럽고 깊은 조화가 펼쳐집니다.`
            ])
          ],
          roles: [
            makeSection('1. 두 사람이 함께할 때의 역할 분담과 운영 시너지', [
              `${a.name}님(${aProf.focus})과 ${b.name}님(${bProf.focus})은 각자 잘하는 영역이 다르기 때문에 역할을 나누면 부담을 줄이고 성과를 높일 수 있습니다.`,
              `계획·추진·조율·점검 등 각자의 강점에 맞는 역할을 자연스럽게 맡아 보세요.`,
              `한쪽이 방향과 아이디어를 열고 다른 한쪽이 현실적인 실행과 마무리를 다듬을 때 균형이 잡히며, 신뢰를 바탕으로 각자의 영역이 존중될 때 속도와 완성도가 함께 올라갑니다.`
            ], true),
            makeSection('2. 역할 불균형을 막고 협력을 살리는 구조', [
              `책임이나 일정, 일상의 짐이 한쪽에 치우칠 때 서운함과 피로가 쌓이는 양상이 나타나므로, 부담의 정도를 함께 살피고 고마움을 나누는 과정이 균형을 바로잡습니다.`,
              `목표와 책임의 경계가 분명할수록 둘이 함께할 때의 추진력과 시너지가 커집니다.`,
              `경쟁보다 협력의 호흡이 살아날 때 두 사람의 강점이 온전히 발휘됩니다.`
            ]),
            makeSection('3. 역할·시너지 핵심 요약', [
              `${aTopGod}과 ${bTopGod}의 결이 살아나는 역할 분담이 두 분의 시너지를 만듭니다.`,
              `부담이 한쪽에 쏠리지 않도록 호흡을 맞추어 갈 때 함께 이루는 힘은 더욱 커집니다.`
            ])
          ],
          timing: [
            makeSection('1. 인연과 흐름이 맞물리는 결정의 타이밍', [
              `관계 역시 각자의 대운과 세운, 그리고 일상 컨디션의 타이밍에 따라 깊어지는 속도가 달라집니다.`,
              `서로 여유가 있고 마음이 열려 있을 때 중요한 약속이나 계획을 잡으면 흐름이 훨씬 부드럽습니다.`,
              `이사, 동업, 결혼 준비, 큰 지출 같은 사안은 마음이 들뜨거나 지친 날보다 차분히 의견이 모이는 시기에 흐름이 순조로우며, 개인의 일정이 흔들리는 시기에는 속도보다 호흡을 맞추는 시간이 앞섭니다.`
            ], true),
            makeSection('2. 계절과 주기에 따른 성숙과 좋은 타이밍의 토대', [
              `시간이 흐르면서 관계의 결도 설렘의 초기에서 깊은 신뢰와 동행으로 성숙해 갑니다.`,
              `그 시기에 맞는 대화와 배려가 자연스럽게 더해지며 관계의 형태가 다듬어집니다.`,
              `평소 쌓인 신뢰와 대화의 결이 단단할수록 중요한 국면에서도 망설임 없이 호흡을 맞출 수 있으며, 서두르기보다 흐름의 결을 읽는 여유가 좋은 순간을 불러옵니다.`
            ]),
            makeSection('3. 운의 타이밍 핵심 요약', [
              `${a.name}님과 ${b.name}님의 마음과 상황이 차분히 맞물리는 시기에 중요한 결정을 내릴 때 흐름이 순조롭습니다.`,
              `평소 쌓아 둔 신뢰와 대화가 결정적인 타이밍에 든든한 발판이 됩니다.`
            ])
          ],
          summary: [
            makeSection('1. 두 사람 궁합의 종합적인 결', [
              `${a.name}님(${aDay} 일주)과 ${b.name}님(${bDay} 일주)의 궁합은 ${compat.score}점(${compat.gradeLabel})으로, ${compat.relationType}의 흐름 속에서 서로를 비추고 보완할 수 있는 인연입니다.`,
              `완벽하게 똑같아서가 아니라, 다름을 이해하고 조율해 가는 과정에서 깊이가 생깁니다.`,
              `${aProf.title}과 ${bProf.title}의 기질이 제 역할을 할 때 두 분의 관계는 더욱 풍요롭고 든든해집니다.`
            ], true),
            makeSection('2. 오래 이어지는 관계의 뿌리와 방향', [
              `오해가 생길 때 대화로 풀어가고 작은 고마움을 나누는 습관이 관계의 온도를 지탱합니다.`,
              `서로의 다름을 품는 태도가 긴 시간을 함께할 수 있는 단단한 뿌리가 됩니다.`,
              `타고난 점수 이상의 깊이는 함께 만들어 가는 일상의 호흡과 다정함에서 완성되며, 서로의 결을 아끼며 걸어가는 발걸음마다 두 분만의 따뜻한 이야기가 쌓입니다.`
            ]),
            makeSection('3. 궁합 총평 핵심 요약', [
              `${compat.score}점(${compat.gradeLabel})으로 이어진 ${aDay}와 ${bDay}의 인연은 서로의 다름을 이해하고 소통할 때 더욱 깊어집니다.`,
              `함께 조율하고 아끼는 마음이 두 분의 관계를 온전히 완성합니다.`
            ])
          ]
        };

        const aPillars = a.pillars || [a.yearPillar, a.monthPillar, a.dayPillar, a.hourPillar].filter(Boolean);
        const bPillars = b.pillars || [b.yearPillar, b.monthPillar, b.dayPillar, b.hourPillar].filter(Boolean);
        const stemPairs = [[0,5,'갑기합'],[1,6,'을경합'],[2,7,'병신합'],[3,8,'정임합'],[4,9,'무계합']];
        const sixCombines = [[0,1,'자축합'],[2,11,'인해합'],[3,10,'묘술합'],[4,9,'진유합'],[5,8,'사신합'],[6,7,'오미합']];
        const clashes = [[0,6,'자오충'],[1,7,'축미충'],[2,8,'인신충'],[3,9,'묘유충'],[4,10,'진술충'],[5,11,'사해충']];
        const branchRelations = [];
        aPillars.forEach((pa, ai) => bPillars.forEach((pb, bi) => {
          const si = stemPairs.find(x => (x[0]===pa.stem.idx && x[1]===pb.stem.idx) || (x[1]===pa.stem.idx && x[0]===pb.stem.idx));
          const br = sixCombines.find(x => (x[0]===pa.branch.idx && x[1]===pb.branch.idx) || (x[1]===pa.branch.idx && x[0]===pb.branch.idx));
          const cl = clashes.find(x => (x[0]===pa.branch.idx && x[1]===pb.branch.idx) || (x[1]===pa.branch.idx && x[0]===pb.branch.idx));
          if(si) branchRelations.push({type:'천간합',name:si[2],a:pa.stem.ko+pa.branch.ko,b:pb.stem.ko+pb.branch.ko});
          if(br) branchRelations.push({type:'지지 육합',name:br[2],a:pa.stem.ko+pa.branch.ko,b:pb.stem.ko+pb.branch.ko});
          if(cl) branchRelations.push({type:'지지충',name:cl[2],a:pa.stem.ko+pa.branch.ko,b:pb.stem.ko+pb.branch.ko});
        }));
        const relationRows = branchRelations.length
          ? branchRelations.map(r => `<div class="p-3 rounded-xl bg-white border border-hanji-200"><b class="text-amber-900">${r.name} · ${r.type}</b><p class="text-sm text-stone-700 mt-1">A의 ${r.a}와 B의 ${r.b} 사이에서 확인됩니다.</p></div>`).join('')
          : '<p class="text-sm text-stone-600">현재 계산된 네 기둥 사이에서 천간합·지지 육합·정충 조합이 확인되지 않았습니다. 합이나 충이 없다는 것이 궁합이 나쁘거나 좋다는 뜻은 아닙니다.</p>';
        const elementNames = {wood:'목(木)',fire:'화(火)',earth:'토(土)',metal:'금(金)',water:'수(水)'};
        const aWeak = elementNames[a.weakestElement], bWeak = elementNames[b.weakestElement];
        const aNeed = elementNames[a.yongsinElement], bNeed = elementNames[b.yongsinElement];
        const elementCards = ELEMENT_ORDER.map(el => {
          const av=a.elementCounts[el]||0, bv=b.elementCounts[el]||0;
          return `<div class="p-3 rounded-xl bg-white border border-hanji-200"><div class="font-bold text-stone-800">${elementNames[el]}</div><div class="text-sm text-stone-600 mt-1">A ${av} · B ${bv}</div><div class="h-2 bg-stone-100 rounded-full mt-2 overflow-hidden"><div class="h-full bg-amber-500" style="width:${Math.max(0,Math.min(100,av/8*100))}%"></div></div><div class="h-2 bg-stone-100 rounded-full mt-1 overflow-hidden"><div class="h-full bg-indigo-500" style="width:${Math.max(0,Math.min(100,bv/8*100))}%"></div></div></div>`;
        }).join('');
        const aSpouse = a.dayPillar.branch, bSpouse = b.dayPillar.branch;
        const aTen = a.dayPillar.branchTenGod, bTen = b.dayPillar.branchTenGod;
        const newBodies = {
          relations: [
            makeSection('1. 천간합·지지 육합·충의 실제 조합', [
              branchRelations.length ? `두 사람의 연주·월주·일주·시주를 교차 비교했을 때 총 ${branchRelations.length}개의 합·충 관계가 확인됩니다.` : '현재 비교한 기둥에서는 대표적인 천간합·지지 육합·정충이 확인되지 않았습니다.',
              '합은 서로 끌리거나 결합하는 상징으로, 충은 변화와 자극·의견 차이를 상징하는 전통 명리 해석입니다. 어느 한쪽만으로 관계의 성패를 판단하지 않습니다.'
            ], true),
            makeSection('2. 발견된 관계와 해석의 균형', [
              branchRelations.length ? branchRelations.map(r=>`${r.name}(${r.type})이 ${r.a}와 ${r.b} 사이에서 나타납니다.`).join(' ') : '합·충이 적더라도 성향과 생활 방식이 잘 맞을 수 있습니다. 다른 오행과 일지, 실제 관계 경험을 함께 살펴야 합니다.',
              '이번 결과는 현재 사이트가 산출한 네 기둥의 글자 조합을 기준으로 한 1차 비교이며, 삼합·방합·형·파·해와 합화 조건까지 모두 판정한 완전한 명식 분석은 아닙니다.'
            ])
          ],
          elements: [
            makeSection('1. 두 사람의 오행 분포 비교', [
              `A의 가장 약한 오행은 ${aWeak}, 용신으로 표시된 오행은 ${aNeed}입니다. B의 가장 약한 오행은 ${bWeak}, 용신으로 표시된 오행은 ${bNeed}입니다.`,
              '아래 분포는 각 명식의 천간과 지지를 같은 비중으로 세어 단순 비교한 값입니다. 지장간의 세력이나 계절의 왕쇠를 반영한 정밀한 오행 강약과는 차이가 있습니다.'
            ], true),
            makeSection('2. 서로에게 보완이 될 수 있는 부분', [
              `A가 필요로 하는 ${aNeed} 기운을 B가 얼마나 가지고 있는지, B가 필요로 하는 ${bNeed} 기운을 A가 얼마나 가지고 있는지 함께 살펴보세요.`,
              '오행이 많다고 무조건 좋은 것은 아니며, 각자의 용신과 전체 명식의 균형에 따라 의미가 달라집니다.'
            ])
          ],
          spouse: [
            makeSection('1. 배우자궁으로 보는 관계의 기본 자리', [
              `A의 일지는 ${aSpouse.ko}(${aSpouse.hj})이고, B의 일지는 ${bSpouse.ko}(${bSpouse.hj})입니다. 전통 명리에서 일지는 배우자궁으로 불리며 친밀한 관계에서의 생활 감각과 내면의 반응을 살피는 자리입니다.`,
              `A의 일지 지장간 기준 십성은 ${aTen}, B는 ${bTen}으로 계산됩니다. 이는 각자의 일간을 기준으로 배우자궁 안의 기운을 읽는 참고 요소입니다.`
            ], true),
            makeSection('2. 일지 관계를 현실의 언어로 읽기', [
              `두 사람의 일지 조합은 ${aSpouse.ko}와 ${bSpouse.ko}입니다. 일지 하나만으로 결혼 성패나 배우자 성격을 단정하지 않고, 전체 명식과 실제 생활 습관을 함께 살펴야 합니다.`,
              '서로가 편안함을 느끼는 생활 리듬, 개인 시간, 돈과 집안일의 기준을 대화로 확인하는 것이 가장 현실적인 궁합 점검입니다.'
            ])
          ],
          tenGods: [
            makeSection('1. 서로의 일간 기준으로 본 상대의 천간 십성', [
              `A의 일간 ${a.dayPillar.stem.ko}을 기준으로 B의 일간 ${b.dayPillar.stem.ko}은 ${getTenGod(a.dayPillar.stem.idx,b.dayPillar.stem.idx)}에 해당합니다. 반대로 B의 일간을 기준으로 A의 일간은 ${getTenGod(b.dayPillar.stem.idx,a.dayPillar.stem.idx)}입니다.`,
              '십성은 상대방의 실제 인격을 규정하는 이름이 아니라, 나의 일간과 상대 기운의 오행·음양 관계를 설명하는 명리 용어입니다.'
            ], true),
            makeSection('2. 관계에서 나타날 수 있는 상호작용', [
              `A가 B를 바라보는 십성은 ${getTenGod(a.dayPillar.stem.idx,b.dayPillar.stem.idx)}, B가 A를 바라보는 십성은 ${getTenGod(b.dayPillar.stem.idx,a.dayPillar.stem.idx)}입니다. 서로에게 부여되는 십성의 방향이 다를 수 있다는 점이 핵심입니다.`,
              '실제 관계에서는 한 가지 십성보다 각자의 전체 십성 분포와 배우자궁, 대화 습관을 함께 해석해야 균형 잡힌 풀이가 됩니다.'
            ])
          ],
          advice: [
            makeSection('1. 두 명식에서 읽는 관계의 강점', [
              `A의 일간 오행은 ${elementNames[a.dayPillar.stem.element]}, B의 일간 오행은 ${elementNames[b.dayPillar.stem.element]}입니다. 서로의 차이를 이해하면 한쪽이 놓치는 관점을 다른 쪽이 보완할 여지가 있습니다.`,
              `A의 강점 키워드는 ${aProf.focus}, B의 강점 키워드는 ${bProf.focus}입니다. 각자의 장점을 역할로 나누고 인정하는 방식이 관계의 자산이 될 수 있습니다.`
            ], true),
            makeSection('2. 조심할 수 있는 상황과 실천 조언', [
              `A는 ${aProf.caution}, B는 ${bProf.caution}이 관계에서 과해지지 않도록 살피는 것이 좋습니다.`,
              '서로의 말을 추측하기보다 확인하고, 갈등이 생기면 한 번에 한 가지 주제만 다루며, 돈·가사·시간 배분은 미리 합의해 두세요. 사주 결과는 참고 자료이며 실제 관계를 대신 판단하지 않습니다.'
            ])
          ]
        };
        Object.assign(bodies, newBodies);
        const sections = bodies[tabKey] || bodies.personality;
        return sections.join('');
      } catch (err) {
        console.error('buildCompatTabBody error:', err);
        return `<p class="text-sm text-stone-700 leading-8">궁합 상세 풀이를 불러오는 중 문제가 발생했습니다. 다시 시도해 주세요.</p>`;
      }
    }

    function switchCompatTab(tabKey) {
      activeCompatTabKey = COMPAT_TAB_KEYS.includes(tabKey) ? tabKey : 'personality';
      const tabTitles = {
        personality: '1. 성향·호흡 심층 풀이',
        communication: '2. 대화·소통 심층 풀이',
        conflict: '3. 갈등·화해법 심층 풀이',
        wealth: '4. 재물·경제관 심층 풀이',
        romance: '5. 애정·설렘 심층 풀이',
        marriage: '6. 결혼·가정운 심층 풀이',
        chemistry: '7. 속궁합·결 심층 풀이',
        roles: '8. 역할·시너지 심층 풀이',
        timing: '9. 운의 타이밍 심층 풀이',
        summary: '10. 궁합 총평 심층 풀이',
        relations: '11. 합·충 관계 분석', elements: '12. 오행 상호 보완', spouse: '13. 배우자궁 분석', tenGods: '14. 십성 상호작용', advice: '15. 관계 강점·주의점'
      };

      COMPAT_TAB_KEYS.forEach((key) => {
        const btn = document.getElementById(`compat-tab-${key}`);
        if (!btn) return;
        if (key === activeCompatTabKey) {
          btn.className = 'compat-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-b from-royal-navy to-royal-indigo text-amber-100 border border-amber-400/45 shadow-md transition text-center leading-tight cursor-pointer break-keep';
        } else {
          btn.className = 'compat-tab-btn py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-sm font-semibold bg-white/95 hover:bg-amber-50/90 text-stone-700 hover:text-stone-950 border border-hanji-300 hover:border-amber-400 shadow-xs transition text-center leading-tight cursor-pointer break-keep';
        }
      });

      const indicator = document.getElementById('compatMobileSlideIndicator');
      if (indicator) {
        indicator.textContent = `${COMPAT_TAB_KEYS.indexOf(activeCompatTabKey) + 1} / ${COMPAT_TAB_KEYS.length}`;
      }

      const area = document.getElementById('compatTabContentArea');
      if (!area || !currentCompatData) return;

      const bodyHtml = buildCompatTabBody(activeCompatTabKey, currentCompatData);
      area.innerHTML = `
        <div class="pb-3 border-b border-hanji-200 flex items-center justify-between gap-2">
          <h4 class="font-myeongri text-lg sm:text-xl font-bold text-royal-navy">${tabTitles[activeCompatTabKey]}</h4>
          <span class="text-xs font-semibold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
            궁합 ${currentCompatData.score}점
          </span>
        </div>
        <div class="space-y-3">${bodyHtml}</div>
      `;
    }

    function stepCompatTab(delta) {
      const idx = COMPAT_TAB_KEYS.indexOf(activeCompatTabKey);
      const nextIdx = (idx + delta + COMPAT_TAB_KEYS.length) % COMPAT_TAB_KEYS.length;
      switchCompatTab(COMPAT_TAB_KEYS[nextIdx]);
      const stage = document.getElementById('compatTabContentArea');
      if (stage) {
        stage.classList.remove('slide-anim-next', 'slide-anim-prev');
        void stage.offsetWidth;
        stage.classList.add(delta >= 0 ? 'slide-anim-next' : 'slide-anim-prev');
      }
    }

    function renderCompatResult(compat) {
      currentCompatData = compat;
      const { a, b, score, gradeLabel, relationType } = compat;

      const badgeEl = document.getElementById('compatBadge');
      const headlineEl = document.getElementById('compatHeadline');
      const sublineEl = document.getElementById('compatSubline');
      if (badgeEl) badgeEl.textContent = `궁합 지수 · ${score}점 (${gradeLabel})`;
      if (headlineEl) {
        headlineEl.textContent = `${a.name}님(${a.dayPillar.stem.ko}${a.dayPillar.branch.ko} 일주) & ${b.name}님(${b.dayPillar.stem.ko}${b.dayPillar.branch.ko} 일주) · ${relationType}`;
      }
      if (sublineEl) {
        sublineEl.textContent = `${a.name}님(${a.year}.${a.month}.${a.day} · ${a.hourText}) · ${b.name}님(${b.year}.${b.month}.${b.day} · ${b.hourText})`;
      }

      renderPillarCardInto(
        'compatAPillarCard',
        `${a.name}님(${a.genderLabel}) 사주 원국`,
        `첫 번째 분(A) · ${a.year}년 ${a.month}월 ${a.day}일 · ${a.hourText}`,
        a
      );
      renderPillarCardInto(
        'compatBPillarCard',
        `${b.name}님(${b.genderLabel}) 사주 원국`,
        `두 번째 분(B) · ${b.year}년 ${b.month}월 ${b.day}일 · ${b.hourText}`,
        b
      );

      const highlightsGrid = document.getElementById('compatMatchHighlightsGrid');
      if (highlightsGrid) {
        const aElMeta = ELEMENT_META[a.dayPillar.stem.element];
        const bElMeta = ELEMENT_META[b.dayPillar.stem.element];
        highlightsGrid.innerHTML = `
          <div class="p-4 rounded-2xl bg-hanji-50 border border-hanji-200 card-shadow">
            <span class="text-xs font-bold text-amber-900 block mb-1">① 일간 기운 조합</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              ${a.name}님의 <strong>${aElMeta.name}(${aElMeta.hanja})</strong>과 ${b.name}님의 <strong>${bElMeta.name}(${bElMeta.hanja})</strong>가 만나 <strong>${relationType}</strong>을 이룹니다.
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-hanji-50 border border-hanji-200 card-shadow">
            <span class="text-xs font-bold text-amber-900 block mb-1">② 관계 호흡 점수</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              종합 궁합 지수 <strong>${score}점(${gradeLabel})</strong>으로, 서로의 성향 차이를 조율할수록 안정감이 커집니다.
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-hanji-50 border border-hanji-200 card-shadow">
            <span class="text-xs font-bold text-amber-900 block mb-1">③ 함께 키울 시너지</span>
            <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
              각자의 강점을 존중하고 솔직한 대화를 이어 갈 때 일상과 미래 계획이 한결 수월해집니다.
            </p>
          </div>
        `;
      }

      const breakdownCard = document.getElementById('compatScoreBreakdownCard');
      if (breakdownCard && compat.subScores) {
        const items = [
          compat.subScores.harmony,
          compat.subScores.communication,
          compat.subScores.lifestyle,
          compat.subScores.conflictBalance
        ];
        breakdownCard.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-hanji-200">
            <div>
              <span class="section-heading-kicker block">SCORE BREAKDOWN &amp; CRITERIA</span>
              <h4 class="section-heading-title text-lg sm:text-xl mt-0.5">
                두 사람의 궁합 지수 <span class="text-emerald-300">${score}점</span> <span class="text-xs sm:text-sm font-normal text-stone-400">(4개 명리 지표 가중 산출)</span>
              </h4>
            </div>
            <span class="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
              ${gradeLabel} · ${relationType}
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            ${items.map((item) => `
              <div class="p-4 rounded-xl bg-white border border-hanji-200 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-stone-700">${item.label}</span>
                  <span class="text-[11px] font-semibold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">반영 ${item.weight}</span>
                </div>
                <div class="text-2xl font-bold text-emerald-300">${item.score}점</div>
                <p class="text-xs text-stone-600 leading-relaxed">${item.basis}</p>
              </div>
            `).join('')}
          </div>
          <p class="text-xs text-stone-500 leading-relaxed pt-1">
            * 산출 기준: 종합 점수는 일간 오행·음양(30%), 공통 십성·순환(25%), 일지 간격·계절 월령(20%), 상대 취약 오행 보완도(25%)를 명리 규칙에 따라 계산한 결과이며, 실제 관계의 깊이는 대화와 배려로 달라집니다.
          </p>
        `;
      }

      switchCompatTab(activeCompatTabKey || 'personality');
    }

    // =========================================================================
    // 화면 전환, 스와이프, 토스트 및 공유 유틸리티
    // =========================================================================
    function showToast(message, type = 'info') {
      const banner = document.getElementById('toastBanner');
      const inner = document.getElementById('toastInner');
      const textEl = document.getElementById('toastText');
      if (!banner || !inner || !textEl) return;

      textEl.textContent = message;
      inner.className = type === 'error'
        ? 'rounded-xl px-4 py-3 text-sm font-medium border flex items-center justify-between gap-3 bg-rose-50 border-rose-300 text-rose-900'
        : 'rounded-xl px-4 py-3 text-sm font-medium border flex items-center justify-between gap-3 bg-amber-50 border-amber-300 text-amber-950';
      banner.classList.remove('hidden');
    }

    function hideToast() {
      const banner = document.getElementById('toastBanner');
      if (banner) banner.classList.add('hidden');
    }

    function switchMode(mode) {
      const singleSec = document.getElementById('singleModeSection');
      const compatSec = document.getElementById('compatModeSection');
      const navSingle = document.getElementById('navSingleBtn');
      const navCompat = document.getElementById('navCompatBtn');

      if (mode === 'compat') {
        if (singleSec) singleSec.classList.add('hidden');
        if (compatSec) compatSec.classList.remove('hidden');
        if (navCompat) {
          navCompat.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-500 text-royal-navy shadow transition cursor-pointer';
        }
        if (navSingle) {
          navSingle.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-amber-100/85 hover:text-amber-200 transition cursor-pointer';
        }
      } else {
        if (compatSec) compatSec.classList.add('hidden');
        if (singleSec) singleSec.classList.remove('hidden');
        if (navSingle) {
          navSingle.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-500 text-royal-navy shadow transition cursor-pointer';
        }
        if (navCompat) {
          navCompat.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-amber-100/85 hover:text-amber-200 transition cursor-pointer';
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setSingleGender(gender) {
      const hiddenInput = document.getElementById('singleGender');
      const maleBtn = document.getElementById('singleGenderMaleBtn');
      const femaleBtn = document.getElementById('singleGenderFemaleBtn');
      if (hiddenInput) hiddenInput.value = gender === 'female' ? 'female' : 'male';

      if (gender === 'female') {
        if (femaleBtn) femaleBtn.className = 'py-2.5 px-3 rounded-xl text-sm font-bold bg-royal-navy text-amber-100 border border-royal-navy shadow-xs transition cursor-pointer';
        if (maleBtn) maleBtn.className = 'py-2.5 px-3 rounded-xl text-sm font-semibold bg-white text-stone-700 border border-hanji-300 hover:border-amber-400 transition cursor-pointer';
      } else {
        if (maleBtn) maleBtn.className = 'py-2.5 px-3 rounded-xl text-sm font-bold bg-royal-navy text-amber-100 border border-royal-navy shadow-xs transition cursor-pointer';
        if (femaleBtn) femaleBtn.className = 'py-2.5 px-3 rounded-xl text-sm font-semibold bg-white text-stone-700 border border-hanji-300 hover:border-amber-400 transition cursor-pointer';
      }
    }

    function revealSingleResult(scrollTargetId = null, targetTab = null) {
      const inputCard = document.getElementById('singleInputCard');
      const resultSec = document.getElementById('singleResultSection');
      const detailSec = document.getElementById('singleDetailedSections');

      if (inputCard) inputCard.classList.add('hidden');
      if (resultSec) {
        resultSec.classList.remove('hidden');
        resultSec.classList.remove('result-page-enter');
        void resultSec.offsetWidth;
        resultSec.classList.add('result-page-enter');
      }
      if (detailSec) detailSec.classList.remove('hidden');

      if (targetTab) {
        switchTab(targetTab);
      }

      if (scrollTargetId) {
        setTimeout(() => {
          document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function openSingleFromHighlight(sectionKey) {
      const resolved = getResolvedSolarDateFromSelects('singleYear', 'singleMonth', 'singleDay', 'singleCalendarType');
      const name = document.getElementById('singleName')?.value || '';
      const gender = document.getElementById('singleGender')?.value || 'male';
      const birthHour = Number(document.getElementById('singleBirthHour')?.value ?? 3);

      const analysis = analyzeSajuInput({
        name,
        gender,
        year: resolved.year,
        month: resolved.month,
        day: resolved.day,
        birthHour
      });
      renderSingleResult(analysis);

      if (sectionKey === 'daily') {
        revealSingleResult('singleDailySection', 'luck');
      } else if (sectionKey === 'shinsal') {
        revealSingleResult('singleShinsalSection', 'personality');
      } else if (sectionKey === 'cycle') {
        revealSingleResult('singleCycleSection', 'cycle');
      } else {
        revealSingleResult(null, 'personality');
      }
    }

    function backToSingleForm() {
      const inputCard = document.getElementById('singleInputCard');
      const resultSec = document.getElementById('singleResultSection');
      if (resultSec) resultSec.classList.add('hidden');
      if (inputCard) inputCard.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function backToCompatForm() {
      const inputCard = document.getElementById('compatInputCard');
      const resultSec = document.getElementById('compatResultSection');
      if (resultSec) resultSec.classList.add('hidden');
      if (inputCard) inputCard.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function shareWithFriendFromSingle() {
      if (!currentAnalysisData) {
        showToast('먼저 사주 분석을 완료해 주세요.', 'error');
        return;
      }

      const a = currentAnalysisData;
      const title = '청월당 만세력 · 내 사주 결과';
      const summary = `[${a.name}님의 청월당 사주]
${a.dayPillar.stem.ko}${a.dayPillar.branch.ko} 일주 · ${a.strengthScore}점 · 용신 ${ELEMENT_META[a.yongsinElement].name}(${ELEMENT_META[a.yongsinElement].hanja})`;
      const shareText = `${summary}
내 사주도 청월당에서 확인해 보세요!`;

      if (navigator.share) {
        try {
          await navigator.share({
            title,
            text: shareText,
            url: CHEONGWOLDANG_URL
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(`${shareText}
${CHEONGWOLDANG_URL}`);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = `${shareText}
${CHEONGWOLDANG_URL}`;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          document.body.appendChild(textarea);
          textarea.select();
          const copied = document.execCommand('copy');
          document.body.removeChild(textarea);
          if (!copied) throw new Error('copy failed');
        }
        showToast('공유 기능을 지원하지 않아 공유 문구와 링크를 복사했습니다.', 'info');
      } catch (err) {
        showToast('공유를 열거나 링크를 복사하지 못했습니다. 사이트 주소를 직접 전달해 주세요.', 'error');
      }
    }

    function copyShareSummary(mode) {
      let summaryText = '';
      if (mode === 'compat' && currentCompatData) {
        const { a, b, score, gradeLabel, relationType } = currentCompatData;
        summaryText = `[청월당 만세력 궁합] ${a.name}(${a.dayPillar.stem.ko}${a.dayPillar.branch.ko}) & ${b.name}(${b.dayPillar.stem.ko}${b.dayPillar.branch.ko}) · ${score}점(${gradeLabel}) · ${relationType}`;
      } else if (currentAnalysisData) {
        const a = currentAnalysisData;
        summaryText = `[청월당 만세력 사주] ${a.name}님(${a.genderLabel}) · ${a.dayPillar.stem.ko}${a.dayPillar.branch.ko} 일주 · ${a.strengthScore}점 · 용신 ${ELEMENT_META[a.yongsinElement].name}(${ELEMENT_META[a.yongsinElement].hanja})`;
      }

      if (!summaryText) return;

      try {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('결과 요약이 클립보드에 복사되었습니다.', 'info');
      } catch (err) {
        showToast('복사 중 문제가 발생했습니다.', 'error');
      }
    }

    // =========================================================================
    // 사주 결과 이미지 카드(1080x1350 PNG) 생성·미리보기·저장·공유
    // =========================================================================
    function drawRoundedRectPath(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function wrapCanvasLines(ctx, text, maxWidth, maxLines = 2) {
      const clean = String(text || '').trim();
      if (!clean) return [];
      const lines = [];
      let current = '';

      for (const ch of clean) {
        const candidate = current + ch;
        if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
          lines.push(current);
          current = ch;
          if (lines.length >= maxLines) break;
        } else {
          current = candidate;
        }
      }

      if (lines.length < maxLines && current) {
        lines.push(current);
      } else if (lines.length === maxLines && current.length > 0) {
        let last = lines[maxLines - 1];
        while (last.length > 1 && ctx.measureText(last + '…').width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines[maxLines - 1] = `${last}…`;
      }

      return lines;
    }

    async function renderSajuShareCardCanvas(analysis) {
      const width = 1080;
      const height = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context unavailable');

      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch (_) {
          // 폰트 준비 실패 시 기본 시스템 폰트로 폴백
        }
      }

      // 1. 밤하늘 & 금빛 배경
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#090D16');
      bgGrad.addColorStop(0.5, '#10182B');
      bgGrad.addColorStop(1, '#0B111E');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const radialAura = ctx.createRadialGradient(width / 2, 340, 40, width / 2, 340, 560);
      radialAura.addColorStop(0, 'rgba(229, 193, 88, 0.16)');
      radialAura.addColorStop(1, 'rgba(11, 16, 29, 0)');
      ctx.fillStyle = radialAura;
      ctx.fillRect(0, 0, width, height);

      // 2. 절제된 전통 원반·문양 장식
      ctx.save();
      ctx.strokeStyle = 'rgba(229, 193, 88, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(width / 2, 675, 430, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([8, 12]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width / 2, 675, 392, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI / 4) * i;
        const x1 = width / 2 + Math.cos(angle) * 392;
        const y1 = 675 + Math.sin(angle) * 392;
        const x2 = width / 2 + Math.cos(angle) * 430;
        const y2 = 675 + Math.sin(angle) * 430;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.restore();

      // 외곽 고급 프레임
      drawRoundedRectPath(ctx, 44, 44, width - 88, height - 88, 36);
      ctx.fillStyle = 'rgba(16, 24, 42, 0.72)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(229, 193, 88, 0.34)';
      ctx.stroke();

      // 3. 청월당 로고 및 브랜드명
      const logoGrad = ctx.createLinearGradient(92, 92, 164, 164);
      logoGrad.addColorStop(0, '#E5C158');
      logoGrad.addColorStop(1, '#B45309');
      drawRoundedRectPath(ctx, 92, 92, 72, 72, 18);
      ctx.fillStyle = logoGrad;
      ctx.fill();

      ctx.fillStyle = '#101828';
      ctx.font = '700 38px "Gowun Batang", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('命', 128, 130);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#FDF8EC';
      ctx.font = '700 34px "Gowun Batang", serif';
      ctx.fillText('청월당 만세력', 184, 124);

      ctx.fillStyle = '#E5C158';
      ctx.font = '500 20px "Noto Sans KR", sans-serif';
      ctx.fillText('CHEONGWOLDANG · 사주 명리 카드', 184, 156);

      // 구분선
      ctx.strokeStyle = 'rgba(229, 193, 88, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(92, 198);
      ctx.lineTo(width - 92, 198);
      ctx.stroke();

      // 4. 사용자 일간 & 5. 용신 카드 영역
      const dayStem = analysis.dayPillar && analysis.dayPillar.stem;
      const dayBranch = analysis.dayPillar && analysis.dayPillar.branch;
      const yongElement = analysis.yongsinElement && ELEMENT_META[analysis.yongsinElement];
      const hasIlgan = Boolean(dayStem && dayStem.ko && dayStem.hj);
      const hasYongsin = Boolean(yongElement);

      let nextY = 236;

      if (hasIlgan || hasYongsin) {
        const cardGap = 24;
        const singleW = hasIlgan && hasYongsin ? (width - 184 - cardGap) / 2 : width - 184;
        const boxH = 220;

        if (hasIlgan) {
          drawRoundedRectPath(ctx, 92, nextY, singleW, boxH, 24);
          ctx.fillStyle = 'rgba(23, 33, 56, 0.9)';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = 'rgba(229, 193, 88, 0.28)';
          ctx.stroke();

          ctx.fillStyle = '#E5C158';
          ctx.font = '700 18px "Noto Sans KR", sans-serif';
          ctx.fillText(`${analysis.name}님의 일간 (日干)`, 124, nextY + 46);

          const ilganLabel = dayBranch && dayBranch.ko
            ? `${dayStem.ko}${dayBranch.ko}일주 · ${dayStem.ko}(${dayStem.hj})`
            : `${dayStem.ko}(${dayStem.hj})일간`;
          ctx.fillStyle = '#FDF8EC';
          ctx.font = '700 42px "Gowun Batang", serif';
          ctx.fillText(ilganLabel, 124, nextY + 112);

          const stemMeta = ELEMENT_META[dayStem.element];
          ctx.fillStyle = '#CBD5E1';
          ctx.font = '400 22px "Noto Sans KR", sans-serif';
          ctx.fillText(stemMeta ? `${stemMeta.name}(${stemMeta.hanja}) 기운 · ${analysis.genderLabel}` : analysis.genderLabel, 124, nextY + 166);
        }

        if (hasYongsin) {
          const yongX = hasIlgan ? 92 + singleW + cardGap : 92;
          drawRoundedRectPath(ctx, yongX, nextY, singleW, boxH, 24);
          ctx.fillStyle = 'rgba(23, 33, 56, 0.9)';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = 'rgba(229, 193, 88, 0.28)';
          ctx.stroke();

          ctx.fillStyle = '#E5C158';
          ctx.font = '700 18px "Noto Sans KR", sans-serif';
          ctx.fillText('균형 용신 (用神)', yongX + 32, nextY + 46);

          ctx.fillStyle = '#6EE7B7';
          ctx.font = '700 44px "Gowun Batang", serif';
          ctx.fillText(`${yongElement.name}(${yongElement.hanja})`, yongX + 32, nextY + 112);

          ctx.fillStyle = '#CBD5E1';
          ctx.font = '400 22px "Noto Sans KR", sans-serif';
          const yongLines = wrapCanvasLines(ctx, yongElement.trait, singleW - 64, 1);
          ctx.fillText(yongLines[0] || '', yongX + 32, nextY + 166);
        }

        nextY += boxH + 28;
      }

      // 6. 핵심 사주 성향 한 줄 요약
      const stemProfile = hasIlgan ? (DAY_STEM_PROFILES[dayStem.idx] || DAY_STEM_PROFILES[0]) : null;
      const oneLineSummary = stemProfile
        ? `${stemProfile.title}의 결을 지닌 명식으로, ${stemProfile.focus}이 중심을 잡습니다.`
        : '';

      if (oneLineSummary) {
        const summaryH = 156;
        drawRoundedRectPath(ctx, 92, nextY, width - 184, summaryH, 24);
        ctx.fillStyle = 'rgba(27, 38, 62, 0.85)';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(229, 193, 88, 0.24)';
        ctx.stroke();

        ctx.fillStyle = '#FCD34D';
        ctx.font = '700 18px "Noto Sans KR", sans-serif';
        ctx.fillText('핵심 사주 성향 한 줄 요약', 124, nextY + 44);

        ctx.fillStyle = '#F5F2EB';
        ctx.font = '500 26px "Noto Sans KR", sans-serif';
        const lines = wrapCanvasLines(ctx, oneLineSummary, width - 248, 2);
        lines.forEach((line, idx) => {
          ctx.fillText(line, 124, nextY + 90 + idx * 38);
        });

        nextY += summaryH + 28;
      }

      // 7. 오행 분포 (목·화·토·금·수)
      if (analysis.elementCounts && analysis.elementPercents) {
        const elemBoxH = 408;
        drawRoundedRectPath(ctx, 92, nextY, width - 184, elemBoxH, 24);
        ctx.fillStyle = 'rgba(20, 29, 49, 0.9)';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(229, 193, 88, 0.24)';
        ctx.stroke();

        ctx.fillStyle = '#E5C158';
        ctx.font = '700 18px "Noto Sans KR", sans-serif';
        ctx.fillText('오행 분포 · 五行 (목·화·토·금·수)', 124, nextY + 46);

        const barPalette = {
          wood: { fill: '#34D399', text: '#A7F3D0' },
          fire: { fill: '#FB7185', text: '#FECDD3' },
          earth: { fill: '#FBBF24', text: '#FDE68A' },
          metal: { fill: '#CBD5E1', text: '#F1F5F9' },
          water: { fill: '#60A5FA', text: '#BFDBFE' }
        };

        ELEMENT_ORDER.forEach((elKey, idx) => {
          const meta = ELEMENT_META[elKey];
          const count = analysis.elementCounts[elKey] ?? 0;
          const pct = analysis.elementPercents[elKey] ?? 0;
          const rowY = nextY + 86 + idx * 60;
          const palette = barPalette[elKey] || { fill: '#E5C158', text: '#F5F2EB' };

          ctx.fillStyle = palette.text;
          ctx.font = '700 24px "Noto Sans KR", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(`${meta.name}(${meta.hanja})`, 124, rowY + 18);

          const trackX = 258;
          const trackW = 528;
          const trackH = 18;
          drawRoundedRectPath(ctx, trackX, rowY + 3, trackW, trackH, 9);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.fill();

          const fillW = Math.max(0, Math.min(trackW, (trackW * Number(pct || 0)) / 100));
          if (fillW > 0) {
            drawRoundedRectPath(ctx, trackX, rowY + 3, fillW, trackH, 9);
            ctx.fillStyle = palette.fill;
            ctx.fill();
          }

          ctx.fillStyle = '#F5F2EB';
          ctx.font = '600 22px "Noto Sans KR", sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(`${count}개 (${pct}%)`, width - 124, rowY + 19);
        });
      }

      // 8. 하단 청월당 사이트 주소
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E5C158';
      ctx.font = '600 22px "Noto Sans KR", sans-serif';
      ctx.fillText(CHEONGWOLDANG_URL, width / 2, height - 88);

      return canvas.toDataURL('image/png');
    }

    async function openShareCardModal() {
      if (!currentAnalysisData) {
        showToast('먼저 사주 풀이를 조회해 주세요.', 'error');
        return;
      }

      const modal = document.getElementById('sajuCardModal');
      const imgEl = document.getElementById('sajuCardPreviewImg');
      const noticeEl = document.getElementById('sajuCardRenderingNotice');
      if (!modal) return;

      modal.classList.remove('hidden');
      if (imgEl) imgEl.classList.add('hidden');
      if (noticeEl) {
        noticeEl.classList.remove('hidden');
        noticeEl.textContent = '사주 카드를 생성하고 있습니다...';
      }

      try {
        generatedCardDataUrl = await renderSajuShareCardCanvas(currentAnalysisData);
        if (imgEl) {
          imgEl.src = generatedCardDataUrl;
          imgEl.classList.remove('hidden');
        }
        if (noticeEl) noticeEl.classList.add('hidden');
      } catch (err) {
        console.error('openShareCardModal error:', err);
        if (noticeEl) noticeEl.textContent = '이미지 카드를 생성하는 중 문제가 발생했습니다.';
        showToast('이미지 카드 생성 중 문제가 발생했습니다.', 'error');
      }
    }

    function closeShareCardModal() {
      const modal = document.getElementById('sajuCardModal');
      if (modal) modal.classList.add('hidden');
    }

    function downloadSajuCardPng() {
      if (!generatedCardDataUrl) {
        showToast('저장할 이미지 카드가 아직 준비되지 않았습니다.', 'error');
        return;
      }

      try {
        const safeName = (currentAnalysisData && currentAnalysisData.name) ? currentAnalysisData.name : '청월당';
        const link = document.createElement('a');
        link.href = generatedCardDataUrl;
        link.download = `청월당_사주카드_${safeName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('PNG 이미지 카드가 저장되었습니다.', 'info');
      } catch (err) {
        showToast('PNG 저장 중 문제가 발생했습니다.', 'error');
      }
    }

    function copySiteLinkFallback() {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = CHEONGWOLDANG_URL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch (_) {
        // 링크 복사 실패 시에도 다운로드 안내로 이어짐
      }
    }

    async function shareSajuCard() {
      if (!generatedCardDataUrl) {
        await openShareCardModal();
        if (!generatedCardDataUrl) return;
      }

      const safeName = (currentAnalysisData && currentAnalysisData.name) ? currentAnalysisData.name : '청월당';
      const fileName = `청월당_사주카드_${safeName}.png`;

      try {
        const res = await fetch(generatedCardDataUrl);
        const blob = await res.blob();
        const file = new File([blob], fileName, { type: 'image/png' });

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: '청월당 만세력 · 내 사주 카드',
            text: `${safeName}님의 사주 결과 카드`,
            files: [file],
            url: CHEONGWOLDANG_URL
          });
          showToast('공유 메뉴가 열렸습니다.', 'info');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
      }

      downloadSajuCardPng();
      copySiteLinkFallback();
      showToast('기기 공유가 지원되지 않아 PNG 이미지를 저장하고 청월당 링크를 복사했습니다.', 'info');
    }

    function attachSwipeListeners(stageId, onSwipeStep) {
      const stage = document.getElementById(stageId);
      if (!stage) return;

      let startX = 0;
      let startY = 0;
      let tracking = false;

      stage.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      }, { passive: true });

      stage.addEventListener('touchend', (e) => {
        if (!tracking) return;
        tracking = false;
        const touch = e.changedTouches && e.changedTouches[0];
        if (!touch) return;

        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          onSwipeStep(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    // =========================================================================
    // 초기 날짜 세팅 및 폼 이벤트 바인딩
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      try {
        // 개인 사주 기본값: 1991년 10월 8일 묘시(3)
        populateYearMonthDay('singleYear', 'singleMonth', 'singleDay', 1991, 10, 8);

        // 궁합 A 기본값: 1991년 10월 8일 묘시(3)
        populateYearMonthDay('compatAYear', 'compatAMonth', 'compatADay', 1991, 10, 8);

        // 궁합 B 기본값: 1991년 10월 15일 진시(4)
        populateYearMonthDay('compatBYear', 'compatBMonth', 'compatBDay', 1991, 10, 15);

        const singleForm = document.getElementById('singleSajuForm');
        if (singleForm) {
          singleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            hideToast();
            const resolved = getResolvedSolarDateFromSelects('singleYear', 'singleMonth', 'singleDay', 'singleCalendarType');
            const name = document.getElementById('singleName')?.value || '';
            const gender = document.getElementById('singleGender')?.value || 'male';
            const birthHour = Number(document.getElementById('singleBirthHour')?.value ?? 3);

            const analysis = analyzeSajuInput({
              name,
              gender,
              year: resolved.year,
              month: resolved.month,
              day: resolved.day,
              birthHour
            });
            renderSingleResult(analysis);
            revealSingleResult(null, 'personality');
          });
        }

        const compatForm = document.getElementById('compatForm');
        if (compatForm) {
          compatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            hideToast();

            const resA = getResolvedSolarDateFromSelects('compatAYear', 'compatAMonth', 'compatADay', 'compatACalendarType');
            const resB = getResolvedSolarDateFromSelects('compatBYear', 'compatBMonth', 'compatBDay', 'compatBCalendarType');

            const analysisA = analyzeSajuInput({
              name: document.getElementById('compatAName')?.value || '첫 번째 분',
              gender: document.getElementById('compatAGender')?.value || 'male',
              year: resA.year,
              month: resA.month,
              day: resA.day,
              birthHour: Number(document.getElementById('compatABirthHour')?.value ?? 3)
            });

            const analysisB = analyzeSajuInput({
              name: document.getElementById('compatBName')?.value || '두 번째 분',
              gender: document.getElementById('compatBGender')?.value || 'female',
              year: resB.year,
              month: resB.month,
              day: resB.day,
              birthHour: Number(document.getElementById('compatBBirthHour')?.value ?? 4)
            });

            const compat = analyzeCompatibility(analysisA, analysisB);
            renderCompatResult(compat);

            const inputCard = document.getElementById('compatInputCard');
            const resultSec = document.getElementById('compatResultSection');
            if (inputCard) inputCard.classList.add('hidden');
            if (resultSec) {
              resultSec.classList.remove('hidden');
              resultSec.classList.remove('result-page-enter');
              void resultSec.offsetWidth;
              resultSec.classList.add('result-page-enter');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }

        attachSwipeListeners('sajuTabSwipeStage', stepSingleTab);
        attachSwipeListeners('compatTabSwipeStage', stepCompatTab);
      } catch (err) {
        console.error('Initialization error:', err);
        showToast('초기 화면을 구성하는 중 오류가 발생했습니다.', 'error');
      }
    });
  
/* Plain-language help and compact friend comparison. */
window.addEventListener('DOMContentLoaded', () => {
  const el = (tag, text) => { const n=document.createElement(tag); if(text) n.textContent=text; return n; };
  const style=el('style');
  style.textContent='.cw-help{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#e5e7eb!important;color:#374151!important;border:1px solid #9ca3af;font:bold 14px sans-serif;flex:none;cursor:pointer}.cw-pop{position:fixed;z-index:9999;width:min(290px,calc(100vw - 24px));padding:14px;background:#fff!important;color:#292524!important;border:1px solid #a8a29e;border-radius:12px;box-shadow:0 8px 24px #0004;font:14px/1.6 sans-serif}.cw-panel{background:#fff!important;color:#292524!important;padding:16px;border:1px solid #d6d3d1;border-radius:14px;margin:12px 0}.cw-panel *{color:#292524!important}.cw-panel summary{cursor:pointer;font-weight:bold}.cw-panel button{border:1px solid #78716c;border-radius:8px;padding:8px 12px;background:#f5f5f4!important}.cw-panel table{width:100%;table-layout:fixed;font-size:13px}.cw-panel td,.cw-panel th{padding:7px 3px;overflow-wrap:anywhere;border-bottom:1px solid #e7e5e4}.cw-panel input{width:100%;border:1px solid #a8a29e;padding:8px;border-radius:8px;background:white!important}';
  document.head.append(style);
  let pop=null, trigger=null;
  function closeHelp(){if(pop)pop.remove();if(trigger)trigger.setAttribute('aria-expanded','false');pop=null;trigger=null;}
  document.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&!trigger.contains(e.target))closeHelp();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeHelp();});
  window.addEventListener('resize',closeHelp);window.addEventListener('scroll',closeHelp,true);
  const help=(host,label,description)=>{if(!host)return;const b=el('button','?');b.type='button';b.className='cw-help';b.setAttribute('aria-label',label+' 설명');b.setAttribute('aria-expanded','false');host.append(' ',b);b.addEventListener('click',()=>{if(trigger===b){closeHelp();return;}closeHelp();trigger=b;b.setAttribute('aria-expanded','true');pop=el('div',description);pop.className='cw-pop';pop.setAttribute('role','note');document.body.append(pop);const r=b.getBoundingClientRect();pop.style.left=Math.max(12,Math.min(r.left,innerWidth-pop.offsetWidth-12))+'px';pop.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-pop.offsetHeight-8))+'px';});};
  const notes={singlePillarSection:['사주 원국','태어난 연·월·일·시를 간지로 표현한 표입니다. 일간은 태어난 날의 천간이며 십성은 일간과 다른 기운의 관계, 십이운성은 기운의 변화 단계를 뜻합니다.'],singleElementSection:['오행','목·화·토·금·수의 분포입니다. 이 사이트의 개수는 천간과 지지를 단순 집계한 값으로 실제 강약과 다를 수 있습니다.'],singleStrengthYongsinSection:['신강·신약 및 용신','신강·신약은 일간이 받는 기운의 강약, 용신은 명식의 균형을 돕는 기운을 뜻합니다. 현재 점수와 용신은 사이트 자체 간이 규칙이며 학파마다 다를 수 있습니다.'],singleShinsalSection:['신살과 귀인','간지 조합에 붙이는 전통적 상징입니다. 실제 사건이나 도움을 보장하지 않습니다.'],singleCycleSection:['대운과 세운','대운은 약 10년 단위, 세운은 연 단위의 전통적 운 흐름입니다. 현재 대운 시작 나이는 간이 가정이며 정밀 절기 계산이 아닙니다.']};
  Object.entries(notes).forEach(([id,[label,desc]])=>help(document.querySelector('#'+id+' h3'),label,desc));
  for(const [id,label] of [['singleDeepDiveSection','전문 상세 풀이 더 보기'],['singleShinsalSection','신살·귀인 더 보기'],['singleCycleSection','대운·세운 더 보기']]){
    const node=document.getElementById(id);if(!node)continue;const d=el('details');d.className='cw-panel';d.append(el('summary',label));node.before(d);d.append(node);d.addEventListener('toggle',()=>{if(!d.open)closeHelp();});
  }
  const disclaimer=el('p','청월당은 전통 명리학의 참고용 해석을 제공합니다. 현재 연주·월주는 간이 날짜 기준이며 절기 경계에서 오차가 날 수 있습니다. 성향·운세·점수는 과학적으로 검증된 예측이 아닙니다.');
  disclaimer.className='cw-panel';document.getElementById('singleResultSection')?.prepend(disclaimer);
  const compatNote=el('p','궁합 점수는 청월당 자체 규칙으로 계산한 참고 지표이며 실제 관계의 성공 확률이 아닙니다.');
  compatNote.className='cw-panel';document.getElementById('compatResultSection')?.prepend(compatNote);
  const panel=el('section');panel.className='cw-panel';panel.append(el('h3','친구와 사주 비교하기'),el('p','내 사주 결과와 친구의 양력 생년월일을 비교합니다. 친구의 출생시간은 미입력으로 처리합니다.'));
  const date=el('input');date.type='date';date.setAttribute('aria-label','친구 양력 생년월일');date.min='1900-01-01';date.max=new Date().toISOString().slice(0,10);
  const button=el('button','비교하기');button.type='button';const out=el('div');out.setAttribute('aria-live','polite');panel.append(date,button,out);
  document.getElementById('singleCoreTraitsSection')?.after(panel);
  button.addEventListener('click',()=>{out.replaceChildren();if(!currentAnalysisData||!date.value||!date.checkValidity()){out.textContent='내 사주를 먼저 분석하고 친구의 생년월일을 입력해 주세요.';return;}const [year,month,day]=date.value.split('-').map(Number);const a=currentAnalysisData,b=analyzeSajuInput({year,month,day,birthHour:-1});const t=el('table');const row=(values,header=false)=>{const tr=el('tr');values.forEach(v=>tr.append(el(header?'th':'td',String(v))));t.append(tr);};row(['항목','나','친구'],true);row(['일주',a.dayPillar.stem.ko+a.dayPillar.branch.ko,b.dayPillar.stem.ko+b.dayPillar.branch.ko]);for(const k of ELEMENT_ORDER){const pct=x=>Math.round(100*x.elementCounts[k]/x.pillars.length/2)+'%';row([ELEMENT_META[k].name,pct(a),pct(b)]);}const ap=DAY_STEM_PROFILES[a.dayPillar.stem.idx],bp=DAY_STEM_PROFILES[b.dayPillar.stem.idx];row(['성향',ap.title,bp.title]);row(['강점',ap.focus,bp.focus]);row(['재물 성향',ap.wealthStyle,bp.wealthStyle]);out.append(t,el('p','오행 비율은 입력된 글자만 기준으로 계산합니다. 성향은 일간의 전통적 상징이며 실제 능력이나 재산을 평가하지 않습니다.'));});
});
