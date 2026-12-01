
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
    const TAB_KEYS = ['personality','wealth','career','love','social'];
    const COMPAT_TAB_KEYS = ['personality','communication','wealth','romance','marriage','relations','elements','summary'];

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
      const endYear = 2041;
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

    // Month-length data derived from KoreanLunarCalendar (1930–2040).
    const CW_LUNAR_DATA='066a60052700a571595600ada006d4137510074917b1300a930052b1651b0096d00b6a14da400ba400b4902d4b00a9507aab0052d00aad15aaa00db200da413ea100d4a08d9500a96005560657500ad5006d20475500ea500e4a0364e00a9b07ad60056a00b5905bb2007520072504b2b00a4b089ab002ad0056b165a900da900d9204d9500d250ae4d00a56002b606aed006d400da905ed200e9200d260352e00a57089b600b5a006d405769007490069304a970052b00a5b02aae0036a07dd500ba400b4905d5300a950052d1352d00aad09baa005d200da505eaa00d4a00a9504a9d0055600ab502ad6006d20676500ea500e4a0565600c9b0055a0356d00b690bf520075200b2516b0b00a4b004ab052bb0056d';
    function cwLunarMonths(y){if(!Number.isInteger(y)||y<1930||y>2040)return [];const v=parseInt(CW_LUNAR_DATA.slice((y-1930)*5,(y-1929)*5),16),a=[];for(let m=1;m<=12;m++){a.push({m,leap:false,days:29+((v>>(m-1))&1)});if(m===((v>>12)&15))a.push({m,leap:true,days:29+((v>>16)&1)});}return a;}
    function lunarToSolarApprox(y,m,d,leap=false){const ms=cwLunarMonths(y),t=ms.find(x=>x.m===m&&x.leap===leap);if(!t||!Number.isInteger(d)||d<1||d>t.days)return null;let n=d-1;for(let k=1930;k<y;k++)for(const x of cwLunarMonths(k))n+=x.days;for(const x of ms){if(x===t)break;n+=x.days;}const dt=new Date(Date.UTC(1930,0,30)+n*86400000);return {year:dt.getUTCFullYear(),month:dt.getUTCMonth()+1,day:dt.getUTCDate()};}

    function onCalendarTypeChange(prefix){cwUpdateDate(prefix);hideToast();}

    function getResolvedSolarDateFromSelects(y,m,d,radio){const rawYear=Number(document.getElementById(y)?.value),rawMonth=Number(document.getElementById(m)?.value),rawDay=Number(document.getElementById(d)?.value),calType=document.querySelector('input[name="'+radio+'"]:checked')?.value||'solar',leap=!!document.getElementById(y.replace(/Year$/,'')+'Leap')?.checked;const r=calType==='lunar'?lunarToSolarApprox(rawYear,rawMonth,rawDay,leap):{year:rawYear,month:rawMonth,day:rawDay};if(!r||!cwProfile({...r,name:'검증',gender:'male',birthHour:-1})){showToast('생년월일과 윤달 여부를 확인해 주세요.','error');return null;}return {...r,calType,rawYear,rawMonth,rawDay,leap};}
    // Apparent solar longitude, low-precision Meeus approximation, KST.
    function cwSunLongitude(ms){const T=(ms/86400000+2440587.5-2451545)/36525,r=Math.PI/180,L=280.46646+36000.76983*T+0.0003032*T*T,M=(357.52911+35999.05029*T-0.0001537*T*T)*r,C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);return ((L+C-0.00569-0.00478*Math.sin((125.04-1934.136*T)*r))%360+360)%360;}
    function cwTerm(y,m){const target=(285+(m-1)*30)%360;let lo=Date.UTC(y,m-1,1)-86400000,hi=Date.UTC(y,m-1,12);for(let i=0;i<40;i++){const mid=(lo+hi)/2;if((cwSunLongitude(mid)-target+540)%360-180<0)lo=mid;else hi=mid;}return (lo+hi)/2;}
    function cwBirthMs(y,m,d,h){return Date.UTC(y,m-1,d)-9*3600000+(h>=0&&h<=11?(h===0?0.5:h*2+0.5):12)*3600000;}
    function cwKstDate(ms){return new Date(ms+9*3600000).toISOString().slice(0,10);}
    function cwDaeun(a){const t=cwBirthMs(a.year,a.month,a.day,a.birthHour),forward=(a.yearPillar.stem.idx%2===0)===(a.gender==='male'),terms=[];for(let y=a.year-1;y<=a.year+1;y++)for(let m=1;m<=12;m++)terms.push(cwTerm(y,m));const bound=forward?terms.find(x=>x>t):terms.filter(x=>x<=t).pop(),age=Math.abs(bound-t)/86400000/3;let base=0;while(base%10!==a.monthPillar.stem.idx||base%12!==a.monthPillar.branch.idx)base++;return {forward,age,items:Array.from({length:8},(_,i)=>{const n=(base+(forward?1:-1)*(i+1)+60)%60;return {age:age+10*i,stem:STEMS[n%10],branch:BRANCHES[n%12]};})};}

    function getCycleDiffDays(y,m,d){return Math.round((Date.UTC(y,m-1,d)-Date.UTC(2000,0,7))/86400000);}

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

      const birthMs=cwBirthMs(y,m,d,h);
      const effectiveYear=birthMs<cwTerm(y,2)?y-1:y;
      const yearCycleIdx=((effectiveYear-1984)%60+60)%60;
      const yearStemIdx=yearCycleIdx%10,yearBranchIdx=yearCycleIdx%12;
      const monthBranchIdx=(m+(birthMs<cwTerm(y,m)?-1:0))%12;
      const termUncertain=cwKstDate(cwTerm(y,m))===cwKstDate(birthMs);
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
      const displayName = (name || '').trim().replace(/[<>&"']/g,'').slice(0,40) || '회원';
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
        strengthScore,
        termUncertain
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
          if (godEl) godEl.textContent = '미입력';
          if (stemBox) stemBox.innerHTML = `<div class="h-20 sm:h-24 rounded-xl bg-hanji-100/70 border border-dashed border-hanji-300 flex items-center justify-center text-xs text-stone-400">미입력</div>`;
          if (branchBox) branchBox.innerHTML = `<div class="h-20 sm:h-24 rounded-xl bg-hanji-100/70 border border-dashed border-hanji-300 flex items-center justify-center text-xs text-stone-400">미입력</div>`;
          if (metaEl) metaEl.textContent = '미입력';
          return;
        }

        if (godEl && !isDay) godEl.textContent = pillar.tenGod;
        if (stemBox) {
          const sMeta = ELEMENT_META[pillar.stem.element];
          stemBox.innerHTML = `
            <div class="h-20 sm:h-24 rounded-xl border ${sMeta.colorClass} flex flex-col items-center justify-center p-1.5 shadow-2xs">
              <span class="font-myeongri text-2xl sm:text-3xl font-bold leading-none">${pillar.stem.hj}</span>
              <span class="text-xs sm:text-sm font-bold mt-1">${pillar.stem.ko}</span>
              <span class="text-[11px] opacity-80 mt-0.5">${isDay?'본원':pillar.tenGod} · ${sMeta.name}</span>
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
          0: [1, 7], 4: [1, 7], 6: [1, 7], // 갑·무·경: 축, 미
          1: [0, 8], 5: [0, 8], // 을·기: 자, 신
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

    function buildDetailedTabBody(key,a){if(!a)return '';const p=DAY_STEM_PROFILES[a.dayPillar.stem.idx],gs=TEN_GOD_LIST.filter(g=>a.tenGodCounts[g]>0).sort((x,y)=>a.tenGodCounts[y]-a.tenGodCounts[x]),g=gs[0],gp=TEN_GOD_PROFILES[g];const rows={personality:[['기본 기질',p.title],['강점',p.focus],['살펴볼 점',p.caution]],wealth:[['재물 성향',p.wealthStyle],['현실적인 점검','수입과 지출, 목표, 위험 감수 수준을 확인하세요.']],career:[['일간의 상징',p.focus],['십성의 직업 키워드',gp.work]],love:[['관계 표현',p.loveStyle],['살펴볼 점',p.caution]],social:[['관계 키워드',gp.rel],['강점',p.focus]]};return (rows[key]||rows.personality).map(x=>cwBlock(...x)).join('')+cwBlock('풀이 기준','일간의 전통적 상징 및 대표 십성 '+g+' '+a.tenGodCounts[g]+'개를 참고합니다. 실제 성격이나 미래를 확정하지 않습니다.');}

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

    function buildCompatTabBody(key,c){if(!c?.a||!c?.b)return '';const {a,b}=c,ap=DAY_STEM_PROFILES[a.dayPillar.stem.idx],bp=DAY_STEM_PROFILES[b.dayPillar.stem.idx],pair=(title,x,y)=>cwBlock(title,cwEscape(a.name)+' · '+x+'<br>'+cwEscape(b.name)+' · '+y),x=ELEMENT_ORDER.indexOf(a.dayPillar.stem.element),y=ELEMENT_ORDER.indexOf(b.dayPillar.stem.element),rel=x===y?'같은 오행':(Math.abs(x-y)===1||Math.abs(x-y)===4)?'상생 관계':'상극 관계';
    switch(key){
    case 'personality':return pair('기질',ap.title,bp.title)+pair('강점',ap.focus,bp.focus)+cwBlock('일간 관계',rel+' · 전통 명리의 상징이며 실제 성격 유사도를 측정하지 않습니다.');
    case 'communication':return pair('관계 표현',ap.loveStyle,bp.loveStyle)+pair('살펴볼 점',ap.caution,bp.caution)+cwBlock('대화 방법','서로 원하는 것을 직접 확인하고 한 가지 문제씩 이야기하세요.');
    case 'wealth':return pair('재물 성향',ap.wealthStyle,bp.wealthStyle)+cwBlock('공동 재정','생활비와 저축, 투자 원칙을 함께 확인하세요.');
    case 'romance':return pair('애정 표현',ap.loveStyle,bp.loveStyle)+cwBlock('관계 점검','원하는 표현 방식과 개인 시간을 이야기해 보세요.');
    case 'marriage':return pair('각자의 강점',ap.focus,bp.focus)+cwBlock('생활 조율','가사·재정·일정을 함께 정해 보세요. 사주로 결혼의 성패를 예측하지 않습니다.');
    case 'relations':{const rules=[['stem',[[0,5,'갑기합'],[1,6,'을경합'],[2,7,'병신합'],[3,8,'정임합'],[4,9,'무계합']]],['branch',[[0,1,'자축합'],[2,11,'인해합'],[3,10,'묘술합'],[4,9,'진유합'],[5,8,'사신합'],[6,7,'오미합'],[0,6,'자오충'],[1,7,'축미충'],[2,8,'인신충'],[3,9,'묘유충'],[4,10,'진술충'],[5,11,'사해충']]]],matches=[];for(const [i,pa] of a.pillars.entries())for(const [j,pb] of b.pillars.entries())for(const [k,rs] of rules){const z=rs.find(r=>(r[0]===pa[k].idx&&r[1]===pb[k].idx)||(r[1]===pa[k].idx&&r[0]===pb[k].idx));if(z)matches.push(z[2]+' · '+['연주','월주','일주','시주'][i]+' '+pa[k].ko+' / '+['연주','월주','일주','시주'][j]+' '+pb[k].ko);}return cwBlock('확인된 합·충',matches.join('<br>')||'해당 조합 없음')+cwBlock('배우자궁(일지)',a.dayPillar.branch.ko+' · '+b.dayPillar.branch.ko+' / '+a.dayPillar.branchTenGod+' · '+b.dayPillar.branchTenGod)+cwBlock('상호 십성',getTenGod(a.dayPillar.stem.idx,b.dayPillar.stem.idx)+' / '+getTenGod(b.dayPillar.stem.idx,a.dayPillar.stem.idx))+cwBlock('범위','천간합·육합·충만 비교합니다. 합화·삼합·형·파·해의 완전한 판정은 아닙니다.');}
    case 'elements':return cwBars(a,b)+cwBlock('읽는 법','입력된 천간·지지 글자의 개수 비율입니다. 실제 오행의 강약이나 관계의 우열이 아닙니다.');
    default:return pair('강점',ap.focus,bp.focus)+pair('살펴볼 점',ap.caution,bp.caution)+cwBlock('종합','일간은 '+rel+'입니다. 실제 관계는 생활 경험과 소통을 바탕으로 판단하세요.');
    }}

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
      banner.setAttribute('role',type==='error'?'alert':'status');banner.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom));top:auto;z-index:100;width:min(100%,600px);padding-top:0;';
      const dlg=document.querySelector('dialog[open]');if(dlg){let msg=dlg.querySelector('[data-cw-toast]');if(!msg){msg=document.createElement('p');msg.dataset.cwToast='1';msg.setAttribute('role','alert');msg.className='cwh-note';dlg.prepend(msg);}msg.textContent=message;}
    }

    function hideToast() {
      const banner = document.getElementById('toastBanner');
      if (banner) banner.classList.add('hidden');
      document.querySelectorAll('[data-cw-toast]').forEach(n=>n.remove());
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

      if (targetTab && TAB_KEYS.includes(targetTab)) {
        switchTab(targetTab);
      }

      if (scrollTargetId) {
        setTimeout(() => {
          const target=document.getElementById(scrollTargetId);const fold=target?.closest('details');if(fold)fold.open=true;target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function openSingleFromHighlight(sectionKey) {
      const resolved = getResolvedSolarDateFromSelects('singleYear', 'singleMonth', 'singleDay', 'singleCalendarType');
      if (!resolved) return;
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

    function cwResultShareUrl(analysis) {
      const url = new URL('share/result.html', CHEONGWOLDANG_URL);
      const pillar = analysis?.dayPillar;
      if (pillar?.stem?.ko && pillar?.branch?.ko) {
        url.searchParams.set('pillar', pillar.stem.ko + pillar.branch.ko);
      }
      return url.href;
    }

    async function shareWithFriendFromSingle() {
      if (!currentAnalysisData) {
        showToast('먼저 사주 분석을 완료해 주세요.', 'error');
        return;
      }

      const a = currentAnalysisData;
      const title = '청월당 | 내 사주 결과';
      const resultUrl = cwResultShareUrl(a);
      const summary = `[${a.name}님의 청월당 사주]
${a.dayPillar.stem.ko}${a.dayPillar.branch.ko} 일주 · 전통 명리 참고 해석`;
      const shareText = `[청월당 사주] ${a.dayPillar.stem.ko}${a.dayPillar.branch.ko} 일주 · ${DAY_STEM_PROFILES[a.dayPillar.stem.idx].title}\n당신의 사주도 청월당에서 무료로 확인해 보세요!`;

      if (navigator.share) {
        try {
          await navigator.share({
            title,
            text: shareText,
            url: resultUrl
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(`${shareText}
${resultUrl}`);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = `${shareText}
${resultUrl}`;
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

    async function cwCopyText(value){
      try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);return true;}}catch{}
      const el=document.createElement('textarea');el.value=value;el.readOnly=true;el.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(el);
      try{el.select();return document.execCommand('copy')===true;}catch{return false;}finally{el.remove();}
    }
    async function copyShareSummary(mode){
      let value='';
      if(mode==='compat'&&currentCompatData){const {a,b,relationType}=currentCompatData;value='[청월당 궁합] '+a.dayPillar.stem.ko+a.dayPillar.branch.ko+' · '+b.dayPillar.stem.ko+b.dayPillar.branch.ko+' / '+relationType+' (전통 명리 참고 해석)';}
      else if(currentAnalysisData){const a=currentAnalysisData;value='[청월당 사주] '+a.dayPillar.stem.ko+a.dayPillar.branch.ko+' 일주 · '+DAY_STEM_PROFILES[a.dayPillar.stem.idx].title;}
      if(!value){showToast('먼저 분석 결과를 확인해 주세요.','error');return;}
      if(await cwCopyText(value))showToast('결과 요약을 복사했습니다.','info');
      else {const n=document.createElement('textarea');n.value=value;n.readOnly=true;n.setAttribute('aria-label','복사할 결과 요약');n.style.cssText='width:100%;min-height:90px;color:#302a22;background:#fffefa;padding:8px;border:1px solid #886a40;border-radius:8px';const d=document.createElement('dialog');d.className='cwh-dialog';const t=document.createElement('p');t.textContent='자동 복사가 지원되지 않습니다. 아래 내용을 직접 복사해 주세요.';const close=document.createElement('button');close.type='button';close.className='cwh-secondary';close.textContent='닫기';close.onclick=()=>d.close();d.append(t,n,close);document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();n.select();}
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
      const hasYongsin = false;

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
        const safeName = '내사주';
        const link = document.createElement('a');
        link.href = generatedCardDataUrl;
        link.download = `청월당_사주카드_${safeName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('PNG 이미지 저장을 요청했습니다. 다운로드 목록을 확인해 주세요.', 'info');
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

      const safeName = '내사주';
      const fileName = `청월당_사주카드_${safeName}.png`;

      try {
        const res = await fetch(generatedCardDataUrl);
        const blob = await res.blob();
        const file = new File([blob], fileName, { type: 'image/png' });

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: '청월당 만세력 · 내 사주 카드',
            text: '청월당 사주 결과 카드',
            files: [file],
            url: cwResultShareUrl(currentAnalysisData)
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
      if(await cwCopyText(cwResultShareUrl(currentAnalysisData)))showToast('기기 공유 미지원: 이미지 저장 요청 및 사이트 링크 복사 완료.', 'info');
      else showToast('기기 공유 미지원: 이미지 저장을 요청했습니다. 링크 복사는 지원되지 않습니다.', 'info');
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

        // 궁합 B 기본값: 1991년 10월 15일 묘시(3)
        populateYearMonthDay('compatBYear', 'compatBMonth', 'compatBDay', 1991, 10, 15);

        const singleForm = document.getElementById('singleSajuForm');
        if (singleForm) {
          singleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            hideToast();
            const resolved = getResolvedSolarDateFromSelects('singleYear', 'singleMonth', 'singleDay', 'singleCalendarType');
      if (!resolved) return;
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
            window.scrollTo({top:0,behavior:'instant'});
            document.getElementById('singleResultSection')?.dispatchEvent(new Event('cwh:reading-reveal'));
          });
        }

        const compatForm = document.getElementById('compatForm');
        if (compatForm) {
          compatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            hideToast();

            const resA = getResolvedSolarDateFromSelects('compatAYear', 'compatAMonth', 'compatADay', 'compatACalendarType');
            const resB = getResolvedSolarDateFromSelects('compatBYear', 'compatBMonth', 'compatBDay', 'compatBCalendarType');
            if (!resA || !resB) return;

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
              birthHour: Number(document.getElementById('compatBBirthHour')?.value ?? 3)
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
        attachSwipeListeners('compatTabSwipeStage', delta => stepCompatTab(delta));
      } catch (err) {
        console.error('Initialization error:', err);
        showToast('초기 화면을 구성하는 중 오류가 발생했습니다.', 'error');
      }
    });
  

function cwEscape(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function cwBlock(title,body){const tone=/주의|살펴|점검|조율|보완|위험|과열/.test(title)?'amber':/강점|재물|직업|활용|성장/.test(title)?'jade':/성향|기질|일간|성격|관계|사랑|표현/.test(title)?'indigo':'slate';return '<section class="cw-block" data-cw-tone="'+tone+'"><strong>'+title+'</strong><p>'+body+'</p></section>';}
function cwBars(a,b){return '<div class="cw-bars"><div class="cw-pair"><b>'+cwEscape(a.name)+'</b><b>'+cwEscape(b.name)+'</b></div>'+ELEMENT_ORDER.map(k=>{const p=a.elementPercents[k],q=b.elementPercents[k],c={wood:'#34d399',fire:'#fb7185',earth:'#fbbf24',metal:'#cbd5e1',water:'#60a5fa'}[k];return '<div class="cw-line"><span>'+p+'%</span><div class="cw-track cw-left"><i style="width:'+p+'%;background:'+c+'"></i></div><b>'+ELEMENT_META[k].name+'</b><div class="cw-track"><i style="width:'+q+'%;background:'+c+'"></i></div><span>'+q+'%</span></div>';}).join('')+'</div>';}
const cwOldDays=updateDaysSelect;
function cwUpdateDate(p,preferred=null){const y=document.getElementById(p+'Year'),m=document.getElementById(p+'Month'),d=document.getElementById(p+'Day'),l=document.getElementById(p+'Leap');if(!y||!m||!d)return;const lunar=document.querySelector('input[name="'+p+'CalendarType"]:checked')?.value==='lunar',months=cwLunarMonths(Number(y.value)),avail=lunar&&months.some(x=>x.m===Number(m.value)&&x.leap);if(l){l.disabled=!avail;if(!avail)l.checked=false;l.parentElement.hidden=!avail;}if(!lunar){cwOldDays(p+'Year',p+'Month',p+'Day',preferred);return;}const max=months.find(x=>x.m===Number(m.value)&&x.leap===!!l?.checked)?.days||29,prev=Number(preferred??d.value)||1;d.replaceChildren();for(let i=1;i<=max;i++){const opt=document.createElement('option');opt.value=i;opt.textContent=i+'일';opt.selected=i===Math.min(max,prev);d.append(opt);}}
updateDaysSelect=function(y,m,d,p=null){cwUpdateDate(y.replace(/Year$/,''),p);};
const cwOldSingle=renderSingleResult;
renderSingleResult=function(a){cwOldSingle(a);const $=id=>document.getElementById(id),set=(id,v)=>{const n=$(id);if(n)n.innerHTML=v;},p=DAY_STEM_PROFILES[a.dayPillar.stem.idx];
$('resultHeadline').textContent=a.dayPillar.stem.ko+a.dayPillar.branch.ko+' 일주 · '+p.title;
$('resultSubline').textContent='양력 '+a.year+'년 '+a.month+'월 '+a.day+'일 · '+a.hourText+(a.termUncertain?' · 절입 경계일: 참고 결과':'');
set('coreTraitsSummaryBox',cwBlock('한 줄 성향',p.title)+cwBlock('강점',p.focus)+cwBlock('살펴볼 점',p.caution)+'<p class="cw-note">일간의 전통적인 상징을 참고한 해석입니다.</p>');
set('keyAreasSummaryGrid',cwBlock('재물 성향',p.wealthStyle)+cwBlock('직업 성향',p.focus)+cwBlock('연애·관계',p.loveStyle));
const counts=ELEMENT_ORDER.map(k=>a.elementCounts[k]),mx=Math.max(...counts),mn=Math.min(...counts),names=v=>ELEMENT_ORDER.filter(k=>a.elementCounts[k]===v).map(k=>ELEMENT_META[k].name).join(' · ');
set('elementBalanceSummary',cwBlock('가장 많이 나타난 오행',names(mx)+' ('+mx+'개)')+cwBlock('가장 적게 나타난 오행',names(mn)+' ('+mn+'개)')+'<p class="cw-note">단순 글자 개수이며 실제 오행의 세력이나 용신을 의미하지 않습니다.</p>');
set('strengthScoreBadge','참고 분류');set('strengthYongsinBox',cwBlock('신강·신약 간이 분류',a.isStrong?'일간을 돕는 오행의 개수가 상대적으로 많은 편':'일간을 돕는 오행의 개수가 상대적으로 적은 편')+cwBlock('용신','월령·통근·지장간·조후를 종합하는 정밀 계산을 검증한 뒤 제공할 예정입니다.'));
set('yongsinRationaleCard','현재 분류는 일간과 같은 오행 및 일간을 생하는 오행의 단순 개수 기준입니다. 강약이나 용신을 확정하지 않습니다.');
set('tenGodSummary','대표 지장간 한 글자 및 천간을 집계한 참고 분포: '+TEN_GOD_LIST.filter(g=>a.tenGodCounts[g]>0).map(g=>g+' '+a.tenGodCounts[g]+'개').join(' · '));
const du=cwDaeun(a);set('daeunList','<p class="cw-note cw-full">대운 '+(du.forward?'순행':'역행')+' · 첫 대운 약 '+du.age.toFixed(1)+'세. 절기 근사와 시진 대표 시각을 적용한 참고 계산입니다.'+((a.birthHour<0||a.termUncertain)?' 출생시각 불확실성을 고려하세요.':'')+'</p>'+du.items.map(v=>cwBlock('약 '+v.age.toFixed(1)+'세',v.stem.ko+v.branch.ko+' 대운')).join(''));
const k=new Date(Date.now()+9*3600000),i=(getCycleDiffDays(k.getUTCFullYear(),k.getUTCMonth()+1,k.getUTCDate())%60+60)%60;set('dailyFortuneBox',cwBlock('오늘의 일진 (한국시간)',STEMS[i%10].ko+BRANCHES[i%12].ko+' · '+getTenGod(a.dayPillar.stem.idx,i%10))+'<p class="cw-note">오늘의 간지 및 일간 기준 십성입니다. 사건을 예측하지 않습니다.</p>');
const form=$('cwFriendForm');if(form){form.reset();cwUpdateDate('friend');$('cwFriendOutput').replaceChildren();$('cwFriendPanel').hidden=true;$('cwFriendOpen').textContent='친구와 사주 비교하기';$('cwFriendOpen').setAttribute('aria-expanded','false');}
document.querySelectorAll('#singleDetailedSections details').forEach(d=>d.open=false);switchTab('personality');};
const cwOldCompat=renderCompatResult;
renderCompatResult=function(c){cwOldCompat(c);document.getElementById('compatBadge').textContent='전통 명리 관계 비교';document.getElementById('compatMatchHighlightsGrid').innerHTML=cwBlock('두 사람의 일간',ELEMENT_META[c.a.dayPillar.stem.element].name+' · '+ELEMENT_META[c.b.dayPillar.stem.element].name+' / '+c.relationType);document.getElementById('compatScoreBreakdownCard').hidden=true;const n=document.getElementById('cwCompatWarning');if(n)n.textContent='관계의 성패나 성공 확률을 예측하지 않습니다.'+((c.a.termUncertain||c.b.termUncertain)?' 절입 경계일은 원국이 달라질 수 있습니다.':'');switchCompatTab('personality');};
function cwSwitch(keys,key,prefix,ind,area,html){keys.forEach(k=>{const b=document.getElementById(prefix+k);if(b){b.className=(prefix==='compat-tab-'?'compat-tab-btn':'saju-tab-btn')+' py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-semibold border transition text-center leading-tight cursor-pointer break-keep'+(k===key?' cw-active':'');b.setAttribute('aria-pressed',String(k===key));}});const i=document.getElementById(ind),a=document.getElementById(area);if(i)i.textContent=(keys.indexOf(key)+1)+' / '+keys.length;if(a)a.innerHTML=html;}
switchTab=function(k){activeTabKey=TAB_KEYS.includes(k)?k:'personality';cwSwitch(TAB_KEYS,activeTabKey,'tab-','mobileSlideIndicator','tabContentArea',currentAnalysisData?buildDetailedTabBody(activeTabKey,currentAnalysisData):'');};
switchCompatTab=function(k){activeCompatTabKey=COMPAT_TAB_KEYS.includes(k)?k:'personality';cwSwitch(COMPAT_TAB_KEYS,activeCompatTabKey,'compat-tab-','compatMobileSlideIndicator','compatTabContentArea',currentCompatData?buildCompatTabBody(activeCompatTabKey,currentCompatData):'');};
const cwReveal=revealSingleResult;revealSingleResult=function(id,tab){cwReveal(id,tab);const d=id&&document.getElementById(id)?.closest('details');if(d)d.open=true;};
window.addEventListener('DOMContentLoaded',()=>{
const $=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t)n.textContent=t;return n;};
const css=el('style');css.textContent='.cw-block{background:#1e293b!important;color:#f5f2eb!important;border:1px solid #46536a;border-radius:12px;padding:13px;margin:8px 0;overflow-wrap:anywhere}.cw-block strong{color:#e8cc88!important;font-weight:700}.cw-block p{margin-top:6px;font-size:14px;line-height:1.65;color:#f5f2eb!important}.cw-note{font-size:12px;line-height:1.65;color:#cbd5e1!important;margin:8px 0}.cw-full{grid-column:1/-1}.cw-panel{background:#111827!important;color:#f5f2eb!important;border:1px solid #6b624d;border-radius:16px;padding:16px}.cw-panel summary{cursor:pointer;color:#e8cc88;font-weight:700;padding:6px}.cw-panel[open] summary{margin-bottom:12px}.cw-help{display:inline-grid;place-items:center;width:19px;height:19px;flex:none;margin-left:5px;border-radius:50%;background:#596273!important;color:#fff!important;border:1px solid #8993a4;font:bold 12px sans-serif;cursor:pointer;vertical-align:middle}.cw-pop{position:fixed;z-index:99999;width:285px;max-width:calc(100vw - 24px);background:#263449!important;color:#f8fafc!important;border:1px solid #8b98ab;border-radius:12px;padding:14px;font:14px/1.65 sans-serif;box-shadow:0 10px 28px #0008}.cw-gold{display:block;width:100%;padding:13px;border-radius:11px;background:#e8c878!important;color:#172033!important;font-weight:800;border:1px solid #d9a43a;margin-top:12px;cursor:pointer}.cw-panel label{display:block;font-size:13px;margin:8px 0;color:#e8cc88!important}.cw-panel input:not([type=radio]):not([type=checkbox]),.cw-panel select{width:100%;min-width:0;min-height:44px;padding:8px;border:1px solid #64748b;border-radius:9px;background:#1e293b!important;color:#f8fafc!important;font-size:14px}.cw-date{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px}.cw-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;overflow-wrap:anywhere}.cw-line{display:grid;grid-template-columns:42px 1fr 20px 1fr 42px;gap:4px;align-items:center;margin:10px 0;font-size:11px;text-align:center}.cw-track{height:8px;background:#344155;border-radius:8px;display:flex;overflow:hidden}.cw-track i{display:block;height:100%}.cw-left{justify-content:flex-end}.cw-bars{padding:12px;background:#1e293b;border-radius:12px;color:#f5f2eb}.cw-active{background:#e8c878!important;color:#172033!important;border-color:#d9a43a!important}.saju-tab-btn:not(.cw-active),.compat-tab-btn:not(.cw-active){background:#1e293b!important;color:#e2e8f0!important;border-color:#3e4b5d!important;box-shadow:none!important}.saju-tab-btn:focus-visible,.compat-tab-btn:focus-visible{outline:2px solid #e8c878;outline-offset:2px}[hidden]{display:none!important}#yongsinRationaleCard,#singleElementSection .bg-white,#singleStrengthYongsinSection .bg-white{background:#1e293b!important;color:#f5f2eb!important}#cwFriendOutput{margin-top:14px}';document.head.append(css);
function leap(p){const d=$(p+'Day');if(!d)return;const l=el('label');l.hidden=true;l.style.cssText='font-size:13px;color:#e8cc88;margin:8px 0;display:block';const c=el('input');c.type='checkbox';c.id=p+'Leap';c.addEventListener('change',()=>cwUpdateDate(p));l.append(c,' 윤달');d.parentElement.after(l);cwUpdateDate(p);}
['single','compatA','compatB'].forEach(leap);
let pop=null,trigger=null;const close=()=>{pop?.remove();trigger?.setAttribute('aria-expanded','false');pop=null;trigger=null;};document.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&!trigger.contains(e.target))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});window.addEventListener('resize',close);window.addEventListener('scroll',close,true);
function help(host,title,desc){if(!host)return;const b=el('button','?');b.type='button';b.className='cw-help';b.setAttribute('aria-label',title+' 설명');b.setAttribute('aria-expanded','false');host.append(b);b.addEventListener('click',()=>{if(trigger===b){close();return;}close();trigger=b;b.setAttribute('aria-expanded','true');pop=el('div');pop.className='cw-pop';pop.setAttribute('role','note');pop.append(el('strong',title),el('div',desc));document.body.append(pop);const r=b.getBoundingClientRect();pop.style.left=Math.max(12,Math.min(r.left,innerWidth-pop.offsetWidth-12))+'px';pop.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-pop.offsetHeight-8))+'px';});}
const notes={singlePillarSection:['사주 원국','태어난 연·월·일·시의 간지입니다. 일간은 태어난 날의 천간입니다. 출생시간을 모르면 시주는 표시하지 않습니다.'],singleElementSection:['오행 분포','목·화·토·금·수의 단순 글자 개수입니다. 많다고 좋은 것도 적다고 나쁜 것도 아닙니다.'],singleStrengthYongsinSection:['신강·신약과 용신','신강·신약은 일간이 받는 기운의 강약, 용신은 균형에 중요하다고 보는 기운입니다. 현재는 간이 분류이며 정밀 용신은 검증 전까지 확정하지 않습니다.'],singleShinsalSection:['신살·귀인','전통 명리의 상징으로 사건이나 도움을 보장하지 않습니다.'],singleCycleSection:['대운·세운','대운은 약 10년, 세운은 연 단위 간지 흐름입니다. 대운 시작 나이는 절기 근사와 대표 시각 기준입니다.']};Object.entries(notes).forEach(([id,[t,d]])=>help(document.querySelector('#'+id+' h3'),t,d));help($('tenGodGrid')?.previousElementSibling,'십성','일간과 다른 천간·대표 지장간의 오행 및 음양 관계를 열 가지로 나눈 것입니다.');const pillar=$('singlePillarSection');if(pillar)for(const [t,d] of [['천간 십성','일간과 다른 천간의 관계입니다.'],['지지십성·12운성','대표 지장간과 일간의 관계 및 전통적인 기운의 변화 단계입니다.']])help(Array.from(pillar.querySelectorAll('div')).find(x=>x.children.length===0&&x.textContent.trim()===t),t,d);
function tabs(prefix,keys,labels){const grid=$(prefix+keys[0])?.parentElement;document.querySelectorAll('[id^="'+prefix+'"]').forEach(b=>{if(b.tagName!=='BUTTON')return;const k=b.id.slice(prefix.length);if(!keys.includes(k)){b.remove();return;}b.textContent=(keys.indexOf(k)+1)+'. '+labels[k];});if(grid)keys.forEach(k=>{const b=$(prefix+k);if(b)grid.append(b);});}
tabs('tab-',TAB_KEYS,{personality:'기질·성격',wealth:'재물 성향',career:'직업 성향',love:'연애·인연',social:'대인관계'});
tabs('compat-tab-',COMPAT_TAB_KEYS,{personality:'성격·성향',communication:'대화·갈등',wealth:'재물·경제관',romance:'연애·애정',marriage:'결혼·가정',relations:'합·충 관계',elements:'오행 비교',summary:'종합 풀이'});
const grid=$('compat-tab-personality')?.parentElement,h=grid?.previousElementSibling;if(h){const title=h.querySelector('h4'),k=h.querySelector('.section-heading-kicker');if(title){title.textContent='청월당 궁합 상세 분석 (8개 영역)';help(title,'궁합 분석','두 사람의 간지와 전통적 상징을 비교합니다. 실제 관계의 성패를 예측하지 않습니다.');}if(k)k.textContent='두 사람의 차이를 이해하는 전통 명리 참고 풀이';}
const deep=$('singleDeepDiveSection');if(deep){deep.querySelector('h3').textContent='전통 명리 상세 풀이 (5개 영역)';deep.querySelector('.section-heading-kicker').textContent='일간과 십성 참고 해석';}
const details=$('singleDetailedSections');if(details){
for(const id of ['singlePillarSection','singleCoreTraitsSection','singleKeyAreasSection','singleElementSection','singleStrengthYongsinSection','singleDailySection','singleDeepDiveSection','singleShinsalSection','singleCycleSection']){const n=$(id);if(n)details.append(n);}
function fold(id,label){const n=$(id);if(n){const d=el('details');d.className='cw-panel';d.append(el('summary',label));n.before(d);d.append(n);}}fold('singleDeepDiveSection','전문 상세 풀이 더 보기');fold('singleShinsalSection','신살·귀인 더 보기');fold('singleCycleSection','대운·세운 더 보기');fold('sangsaengSanggeukBox','상생·상극 더 보기');
for(const id of ['lifeTurningPointSection','idealPartnerSection','singleAdSlot','compatAdSlot'])if($(id))$(id).hidden=true;
const panel=el('section');panel.className='cw-panel';panel.append(el('h3','나와 친구는 어떻게 다를까?'),el('p','일주·오행과 성향을 나란히 비교해 보세요.'));const open=el('button','친구와 사주 비교하기');open.id='cwFriendOpen';open.type='button';open.className='cw-gold';open.setAttribute('aria-expanded','false');panel.append(open);
const inner=el('div');inner.id='cwFriendPanel';inner.hidden=true;const form=el('form');form.id='cwFriendForm';form.innerHTML='<label for="friendName">이름 또는 별명 (선택)</label><input id="friendName" maxlength="40" placeholder="친구"><label for="friendGender">성별</label><select id="friendGender"><option value="male">남성</option><option value="female">여성</option></select><label>달력 기준</label><label><input type="radio" name="friendCalendarType" value="solar" checked> 양력</label><label><input type="radio" name="friendCalendarType" value="lunar"> 음력</label><label>생년월일</label><div class="cw-date"><select id="friendYear" aria-label="연도"></select><select id="friendMonth" aria-label="월"></select><select id="friendDay" aria-label="일"></select></div><label for="friendBirthHour">태어난 시진</label><select id="friendBirthHour"><option value="-1">시간 모름</option>'+HOUR_LABELS.map((v,i)=>'<option value="'+i+'"'+(i===3?' selected':'')+'>'+v+'</option>').join('')+'</select><button class="cw-gold" type="submit">비교 결과 보기</button>';inner.append(form);const out=el('div');out.id='cwFriendOutput';out.setAttribute('aria-live','polite');inner.append(out);panel.append(inner);details.append(panel);
populateYearMonthDay('friendYear','friendMonth','friendDay',1991,1,1);leap('friend');for(const id of ['friendYear','friendMonth'])$(id).addEventListener('change',()=>cwUpdateDate('friend'));form.querySelectorAll('[name=friendCalendarType]').forEach(n=>n.addEventListener('change',()=>cwUpdateDate('friend')));
open.addEventListener('click',()=>{inner.hidden=!inner.hidden;open.setAttribute('aria-expanded',String(!inner.hidden));open.textContent=inner.hidden?'친구와 사주 비교하기':'비교 입력창 닫기';if(!inner.hidden)$('friendName').focus();});
form.addEventListener('submit',e=>{e.preventDefault();const d=getResolvedSolarDateFromSelects('friendYear','friendMonth','friendDay','friendCalendarType');if(!d||!currentAnalysisData)return;const a=currentAnalysisData,b=analyzeSajuInput({...d,name:$('friendName').value||'친구',gender:$('friendGender').value,birthHour:Number($('friendBirthHour').value)}),ap=DAY_STEM_PROFILES[a.dayPillar.stem.idx],bp=DAY_STEM_PROFILES[b.dayPillar.stem.idx],pair=(t,x,y)=>'<div class="cw-block"><strong>'+t+'</strong><div class="cw-pair"><p>'+x+'</p><p>'+y+'</p></div></div>';out.innerHTML=pair('일주',cwEscape(a.name)+' · '+a.dayPillar.stem.ko+a.dayPillar.branch.ko,cwEscape(b.name)+' · '+b.dayPillar.stem.ko+b.dayPillar.branch.ko)+cwBars(a,b)+pair('성향',ap.title,bp.title)+pair('강점',ap.focus,bp.focus)+pair('재물 성향',ap.wealthStyle,bp.wealthStyle)+pair('관계 성향',ap.loveStyle,bp.loveStyle)+'<p class="cw-note">오행은 입력된 글자 수 기준이며 시주 미입력 시 6글자 기준입니다. 성향은 참고 해석입니다.'+((a.termUncertain||b.termUncertain)?' 절입 경계일은 원국이 달라질 수 있습니다.':'')+'</p>';out.scrollIntoView({behavior:'smooth',block:'nearest'});});
const share=el('section');share.className='cw-panel';share.append(el('h3','내 사주 결과 저장 및 공유'));for(const [label,cb] of [['사주 카드 만들기',openShareCardModal],['친구에게 알려주기',shareWithFriendFromSingle],['결과 요약 복사',()=>copyShareSummary('single')]]){const b=el('button',label);b.type='button';b.className='cw-gold';b.addEventListener('click',cb);share.append(b);}details.append(share);
}
const note=el('p','전통 명리학의 참고 해석이며 과학적으로 검증된 성격·미래 예측이 아닙니다. 음력은 한국 음력 자료(1930–2040년), 연·월주는 한국 표준시와 태양 황경 근사 절기 기준입니다. 시진 대표 시각으로 계산하므로 절입 경계일·자시·출생지 보정에 따라 달라질 수 있습니다.');note.className='cw-note';$('singleResultSection')?.prepend(note);const c=el('p','관계의 성패나 성공 확률을 예측하지 않습니다.');c.id='cwCompatWarning';c.className='cw-note';$('compatResultSection')?.prepend(c);
});

/* CW personal home v1 */
const CW_HOME_KEY='cw.personal.v1';
const CW_RELATIONS=['연인·배우자','친구','가족','직장','기타'];
const CW_TAGS=[['개척','추진','기획'],['유연','적응','조율'],['표현','활력','아이디어'],['집중','통찰','섬세'],['신뢰','안정','책임'],['실속','현실감각','운영'],['결단','원칙','돌파'],['분석','분별','정교함'],['통찰','포용','기획'],['직관','기록','꾸준함']];
function cwProfile(raw){
 if(!raw||typeof raw!=='object')return null;
 const {year:y,month:m,day:d,birthHour:h}=raw;
 if(![y,m,d,h].every(Number.isInteger)||y<1930||y>2041||m<1||m>12||d<1||d>getDaysInMonth(y,m)||h< -1||h>11||!['male','female'].includes(raw.gender))return null;
 if(y===2041&&(m!==1||d>31))return null;
 const name=String(raw.name||'인연').trim().replace(/[<>&"']/g,'').slice(0,40)||'인연';
 return {name,gender:raw.gender,year:y,month:m,day:d,birthHour:h};
}
function cwNewId(){return typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11);}
function cwCleanState(v){
 const empty={self:null,people:[],recent:[],notes:[]};if(!v||typeof v!=='object')return empty;
 const ids=new Set();
 for(const p of Array.isArray(v.people)?v.people.slice(0,150):[]){
  const q=cwProfile(p);if(!q||typeof p.id!=='string'||! /^[A-Za-z0-9_-]{1,80}$/.test(p.id)||ids.has(p.id))continue;
  ids.add(p.id);empty.people.push({...q,id:p.id,relation:CW_RELATIONS.includes(p.relation)?p.relation:'기타',favorite:!!p.favorite});
 }
 empty.self=ids.has(v.self)?v.self:null;
 for(const r of Array.isArray(v.recent)?v.recent.slice(0,30):[])if(r&&ids.has(r.a)&&ids.has(r.b)&&r.a!==r.b)empty.recent.push({a:r.a,b:r.b,relation:CW_RELATIONS.includes(r.relation)?r.relation:'기타'});
 for(const n of Array.isArray(v.notes)?v.notes.slice(0,100):[])if(n&&typeof n.text==='string'&&typeof n.title==='string')empty.notes.push({id:cwNewId(),title:n.title.slice(0,100),text:n.text.slice(0,2000),date:typeof n.date==='string'?n.date.slice(0,10):''});
 return empty;
}
function cwLinkFor(p){const q=cwProfile(p);if(!q)throw Error('invalid profile');return CHEONGWOLDANG_URL+'#connect='+encodeURIComponent(JSON.stringify({v:1,...q,name:'친구'}));}
function cwReadLink(hash){try{if(!hash.startsWith('#connect=')||hash.length>2000)return null;const v=JSON.parse(decodeURIComponent(hash.slice(9)));return v.v===1?cwProfile(v):null;}catch{return null;}}
function cwRelInsight(a,b,relation){
 const x=ELEMENT_ORDER.indexOf(a.dayPillar.stem.element),y=ELEMENT_ORDER.indexOf(b.dayPillar.stem.element),an=ELEMENT_META[ELEMENT_ORDER[x]].name,bn=ELEMENT_META[ELEMENT_ORDER[y]].name;
 const ap=DAY_STEM_PROFILES[a.dayPillar.stem.idx],bp=DAY_STEM_PROFILES[b.dayPillar.stem.idx];
 const mode=x===y?'same':(x+1)%5===y?'ab':(y+1)%5===x?'ba':'control';
 const head=mode==='same'?'비슷한 기운을 나누는 인연':mode==='control'?'서로 다른 기준을 살펴보는 인연':'서로의 기운을 이어 주는 인연';
 const explain=mode==='same'?'두 일간이 모두 '+an+'에 해당합니다. 전통 명리에서는 비슷한 기운으로 읽지만 실제 성격이 같다는 뜻은 아닙니다.':mode==='control'?an+'과 '+bn+'은 전통 오행의 상극 관계입니다. 차이를 조율하는 상징으로 참고할 수 있으며 나쁜 관계라는 뜻은 아닙니다.':(mode==='ab'?an+'에서 '+bn:bn+'에서 '+an)+'으로 이어지는 상생 관계입니다. 전통적으로 서로 돕는 흐름을 상징하며 실제 관계의 성공을 보장하지 않습니다.';
 const advice={'연인·배우자':'각자가 편안하게 느끼는 애정 표현, 혼자만의 시간, 생활비 기준을 이야기해 보세요.','친구':'함께 즐기는 활동과 서로 존중할 개인 시간을 정해 보세요. 조언이 필요한지 공감이 필요한지 먼저 물어보세요.','가족':'각자의 생활 방식과 부탁의 범위를 확인하고, 기대하는 역할을 당연하게 여기지 마세요.','직장':'업무의 책임 범위, 마감 시점, 의사결정 방식부터 합의하고 피드백은 행동 중심으로 나누세요.','기타':'서로의 기대와 경계를 확인하고, 중요한 결정은 직접 대화해 정하세요.'}[relation]||'서로의 기대와 경계를 직접 확인하세요.';
 const gods=[getTenGod(a.dayPillar.stem.idx,b.dayPillar.stem.idx),getTenGod(b.dayPillar.stem.idx,a.dayPillar.stem.idx)];
 const distinct=ELEMENT_ORDER.filter(k=>a.elementCounts[k]===0&&b.elementCounts[k]>0).map(k=>ELEMENT_META[k].name);
 const reverse=ELEMENT_ORDER.filter(k=>b.elementCounts[k]===0&&a.elementCounts[k]>0).map(k=>ELEMENT_META[k].name);
 return {head,explain,advice,ap,bp,gods,distinct,reverse,mode};
}
window.addEventListener('DOMContentLoaded',()=>{
 const $=id=>document.getElementById(id);
 const E=(tag,cls='',txt='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
 const button=(txt,fn,primary=false)=>{const b=E('button',primary?'cwh-primary':'cwh-secondary',txt);b.type='button';b.addEventListener('click',fn);return b;};
 const title=(txt)=>E('h2','cwh-title',txt),note=(txt)=>E('p','cwh-note',txt);
 const card=()=>E('section','cwh-card'),row=()=>E('div','cwh-row');
 const select=(opts,val)=>{const n=E('select','cwh-field');for(const [v,t] of opts){const o=E('option','',t);o.value=v;n.append(o);}if(val!=null)n.value=val;return n;};
 const field=(label,input)=>{const l=E('label','cwh-label',label);l.append(input);return l;};
 const fmt=p=>{const a=analyzeSajuInput(p);return a.dayPillar.stem.ko+a.dayPillar.branch.ko+'일주';};
 let state;try{state=cwCleanState(JSON.parse(localStorage.getItem(CW_HOME_KEY)||'null'));}catch{state=cwCleanState(null);}
 let relation='연인·배우자',resultRelation='연인·배우자',selectedA='',selectedB='',currentPair=null,view='home',query='',category='전체',scrolls={},activeProfile=null,groupIds=new Set();
 let unlocked=!!(state.people.length||state.notes.length||state.recent.length);
 const get=id=>state.people.find(p=>p.id===id),me=()=>get(state.self);
 function persist(next){try{localStorage.setItem(CW_HOME_KEY,JSON.stringify(next));state=next;return true;}catch{showToast('이 브라우저에 저장할 수 없습니다. 저장 공간이나 개인정보 설정을 확인해 주세요.','error');return false;}}
 function change(fn){const n=JSON.parse(JSON.stringify(state));fn(n);return persist(n);}
 function put(raw,rel,asSelf=false,id=null){const p=cwProfile(raw);if(!p){showToast('유효한 생년월일을 입력해 주세요.','error');return null;}
  const old=get(id)||(!asSelf?state.people.find(x=>x.id!==state.self&&x.name===p.name&&x.gender===p.gender&&x.year===p.year&&x.month===p.month&&x.day===p.day&&x.birthHour===p.birthHour):me());
  const key=old?.id||cwNewId();
  if(!old&&state.people.length>=150){showToast('최대 150명까지 저장할 수 있습니다.','error');return null;}
  if(!change(n=>{const r={...p,id:key,relation:CW_RELATIONS.includes(rel)?rel:(old?.relation||'기타'),favorite:!!old?.favorite};const at=n.people.findIndex(x=>x.id===key);if(at<0)n.people.push(r);else n.people[at]=r;if(asSelf)n.self=key;}))return null;
  return key;
 }
 function record(a,b,r){if(!a||!b||a===b||!get(a)||!get(b))return;change(n=>{n.recent=[{a,b,relation:r},...n.recent.filter(v=>!(v.a===a&&v.b===b&&v.relation===r))].slice(0,30);});}
 function saveNote(t,txt){if(!change(n=>{n.notes=[{id:cwNewId(),title:t.slice(0,100),text:txt.slice(0,2000),date:new Date(Date.now()+32400000).toISOString().slice(0,10)},...n.notes].slice(0,100);}))return false;showToast('나의 기록에 보관했습니다.','info');return true;}
 const css=E('style');css.textContent=
 '.cwh-page{color:#f5f2eb;min-width:0}.cwh-card{padding:18px;background:#172338;border:1px solid #45536a;border-radius:16px;margin:12px 0;overflow-wrap:anywhere}.cwh-card h3,.cwh-title{font-weight:800;color:#f2d590!important;font-size:19px;margin:0 0 8px}.cwh-hero{font-size:38px;color:#f1d48b;line-height:1.2;font-weight:800;letter-spacing:.03em}.cwh-note{font-size:13px;line-height:1.65;color:#cbd5e1!important;margin:6px 0}.cwh-primary,.cwh-secondary{font-weight:700;border-radius:11px;min-height:44px;padding:10px 13px;cursor:pointer;text-align:center;line-height:1.4}.cwh-primary{background:#e8c878!important;color:#172033!important;border:1px solid #d5af62;width:100%;margin:9px 0 0}.cwh-secondary{background:#253249!important;color:#e2e8f0!important;border:1px solid #526179}.cwh-primary:disabled,.cwh-secondary:disabled{opacity:.45;cursor:default}.cwh-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.cwh-row>*{min-width:0}.cwh-grow{flex:1;min-width:0}.cwh-field{display:block;width:100%;min-width:0;min-height:44px;background:#101a2b!important;color:#f5f2eb!important;border:1px solid #64748b;border-radius:10px;padding:8px;font-size:16px;box-sizing:border-box}.cwh-label{display:block;color:#e8c878!important;font-size:13px;margin:10px 0}.cwh-label .cwh-field{margin-top:5px}.cwh-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.cwh-3{grid-template-columns:repeat(3,minmax(0,1fr))}.cwh-nav{position:fixed;bottom:0;left:0;right:0;z-index:40;background:#101827;border-top:1px solid #8c7444;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:4px 5px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 20px #0005}.cwh-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#a9b6c7!important;padding:7px 2px;font-size:12px;min-height:53px;border:0;background:transparent;border-radius:10px}.cwh-nav button[aria-current=page]{color:#f2d590!important;background:#253249}.cwh-nav svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}body header{position:relative!important}#cwhHome,#cwhPeople{scroll-margin-top:10px}.cwh-chip{display:inline-block;border:1px solid #54647a;border-radius:20px;padding:4px 9px;font-size:12px;color:#e8c878;margin:4px}.cwh-dialog{border:1px solid #9b8250;border-radius:16px;background:#111827;color:#f5f2eb;width:min(480px,calc(100% - 24px));max-height:85dvh;overflow:auto;padding:18px;position:fixed;margin:auto;inset:0;z-index:60}.cwh-dialog::backdrop{background:#020617c9}.cwh-dialog h2{margin:0 0 12px}.cwh-person{padding:12px;background:#1e293b;border-radius:12px;border:1px solid #46536a;margin:8px 0}.cwh-person strong{color:#f2d590}.cwh-divider{border-top:1px solid #45536a;margin:16px 0}.cwh-date{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px}.cwh-nav button:focus-visible,.cwh-primary:focus-visible,.cwh-secondary:focus-visible{outline:2px solid #f3d68e;outline-offset:2px}.cwh-map{width:100%;max-width:380px;display:block;margin:auto}.cwh-map text{pointer-events:none}.cwh-map g[role=button]{cursor:pointer}.cwh-map g:focus circle{stroke-width:3}.cwh-section{scroll-margin-top:12px}.cwh-mini{font-size:12px}.cwh-settings summary{cursor:pointer;color:#e8c878;font-weight:700;padding:8px 0}.cwh-bars{display:grid;gap:7px}.cwh-meter{height:7px;background:#344155;border-radius:6px;overflow:hidden}.cwh-meter i{display:block;height:100%}@media(min-width:1100px){.cwh-nav{top:0;bottom:0;right:auto;width:168px;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:12px;border-top:0;border-right:1px solid #8c7444}.cwh-nav button{flex-direction:row;justify-content:flex-start;padding:12px;font-size:14px;gap:10px}body{padding-left:168px!important;padding-bottom:0!important}}';
 css.textContent+="\n/* CW bronze editorial layout */\nbody.cw-bronze{--cw-paper:#E9E5DE;--cw-card:#FFFEFA;--cw-ink:#302920;--cw-muted:#63594C;--cw-accent:#886538;--cw-accent-deep:#664A29;--cw-line:#D5C9B6;--cw-field-line:#A7967E;--cw-soft:#E9DFCE;padding-left:0!important;padding-bottom:0!important}\nhtml body.cw-bronze{background:#E9E5DE!important}\nhtml body.cw-bronze .cwh-mast{position:sticky!important;top:0;z-index:35;background:#F9F6F0!important;border-bottom:1px solid #C9B99F!important;color:#302920!important;box-shadow:0 2px 10px #3029200c}\n.cwh-mast-inner{max-width:64rem;margin:auto;padding:0 18px}.cwh-mast-top{display:flex;align-items:center;justify-content:space-between;min-height:59px;gap:12px}\n.cwh-brand{display:inline-flex;align-items:center;gap:9px;min-height:44px;background:transparent;border:0;cursor:pointer}\nhtml body.cw-bronze .cwh-brand .cwh-moon{display:inline-block!important;width:24px;height:24px;border-radius:50%;background:transparent!important;box-shadow:inset 5px -2px 0 0 #A78045!important;transform:rotate(-17deg);flex:none}\n.cwh-brand-text{font-family:'Gowun Batang',serif;font-weight:700;font-size:23px;color:#302920;letter-spacing:-.04em}.cwh-brand-text small{font-size:12px;font-weight:400;letter-spacing:.08em;color:#80613E;margin-left:3px}\n.cwh-mast-settings{width:44px;height:44px;background:transparent;border:0;display:grid;place-items:center;color:#604C36;cursor:pointer}.cwh-mast-settings svg{width:21px;height:21px}\n.cwh-topnav{display:flex;align-items:stretch;gap:clamp(4px,4vw,28px);overflow-x:auto;scrollbar-width:none}.cwh-topnav::-webkit-scrollbar{display:none}\n.cwh-topnav button{position:relative;flex:1;min-width:max-content;min-height:44px;cursor:pointer;padding:9px 5px 12px;font-size:14px;font-weight:650;white-space:nowrap;color:#655B4F;background:transparent;border:0}\n.cwh-topnav button[aria-current=page]{color:#302920;font-weight:800}.cwh-topnav button[aria-current=page]::after{content:'';height:3px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#806036,#B99558);position:absolute;bottom:0;left:12%;right:12%}\nhtml body.cw-bronze main{padding-top:22px}html body.cw-bronze main :is(section,div,details)[id]{scroll-margin-top:120px}\nhtml body.cw-bronze .cwh-intro{margin:0 2px 20px}.cwh-eyebrow{color:#80613E;font-size:10px;letter-spacing:.15em;font-weight:700;margin:0 0 8px}\nhtml body.cw-bronze .cwh-intro h1{font-family:'Gowun Batang',serif;font-weight:700;font-size:clamp(22px,5.8vw,31px);line-height:1.4;letter-spacing:-.045em}\nhtml body.cw-bronze .cwh-card,html body.cw-bronze main .cw-block,html body.cw-bronze main .cw-panel,html body.cw-bronze main .cw-bars{background:linear-gradient(148deg,#FFFEFB 40%,#F3EEE5 100%)!important;border:1px solid #D5C9B6!important;box-shadow:0 2px 6px #4334210c,inset 0 1px 0 #ffffffbf!important}\nhtml body.cw-bronze main .card-shadow{box-shadow:0 2px 7px #4334210d,inset 0 1px 0 #ffffffbf!important}\nhtml body.cw-bronze main .saju-entry-hero{background:linear-gradient(150deg,#FAF7F0,#E8DDCA)!important}\nhtml body.cw-bronze main #singleResultSection > div[class*=\"from-royal-navy\"],html body.cw-bronze main #compatResultSection > div[class*=\"from-royal-navy\"]{background:linear-gradient(135deg,#FFFDF8,#E9DDC8)!important;border:1px solid #C6B393!important}\nhtml body.cw-bronze .cwh-primary,html body.cw-bronze main button[type=submit],html body.cw-bronze main button.saju-submit-button,html body.cw-bronze main button.cw-gold,html body.cw-bronze #sajuCardModal button[onclick=\"shareSajuCard()\"]{background:linear-gradient(180deg,#B69765 0%,#967445 48%,#75562E 100%)!important;color:#fff!important;border:1px solid #846337!important;box-shadow:inset 0 1px 0 #E3CEAA,0 2px 4px #51381920!important;text-shadow:0 1px 2px #47341f90;font-weight:800}\nhtml body.cw-bronze .cwh-primary:hover,html body.cw-bronze main button[type=submit]:hover{background:linear-gradient(180deg,#A78653,#75562E)!important}\nhtml body.cw-bronze .cwh-secondary{background:#FFFEFA!important;color:#664A29!important}\nhtml body.cw-bronze main .cwh-home-hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(140deg,#28404A 0%,#192F39 65%,#142831 100%)!important;border-color:#4B605F!important;color:#F9F4E9!important;box-shadow:0 5px 12px #192F3926!important;padding:22px 18px}\n.cwh-home-hero::after{content:'';position:absolute;right:17px;top:18px;width:62px;height:62px;border:1px solid #C8AB7250;border-radius:50%;box-shadow:0 0 0 10px #C8AB720a;z-index:-1;pointer-events:none}\nhtml body.cw-bronze main .cwh-home-hero .cwh-title,html body.cw-bronze main .cwh-home-hero h3{color:#F7EBDD!important}\nhtml body.cw-bronze main .cwh-home-hero .cwh-note{color:#D5DDDB!important}\nhtml body.cw-bronze main .cwh-home-hero .cwh-hero{color:#E8CE9C!important;font-family:'Gowun Batang',serif;font-size:46px}\nhtml body.cw-bronze main .cwh-home-hero .cwh-chip{color:#F2DDB3!important;background:#FFFFFF13!important}\nhtml body.cw-bronze main .cwh-home-hero .cwh-secondary{background:#FFFFFF0D!important;border-color:#A9B8B777!important;color:#F7EBDD!important}\n.cwh-quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:17px 0 22px}\n.cwh-quick{position:relative;min-width:0;min-height:120px;border:1px solid #D5C9B6;border-radius:12px;background:linear-gradient(150deg,#FFFEFB,#F3EEE5);box-shadow:0 2px 5px #4334210d;text-align:left;padding:13px 10px 22px;display:flex;flex-direction:column;gap:7px;cursor:pointer;color:#302920}\n.cwh-quick strong{font-size:13px;line-height:1.4;word-break:keep-all}.cwh-quick-symbol{font-family:'Gowun Batang',serif;font-size:23px;line-height:1;color:#886538}.cwh-quick-desc{font-size:11px;line-height:1.4;color:#63594C;word-break:keep-all}.cwh-quick-arrow{position:absolute;right:10px;bottom:3px;color:#886538;font-size:19px}\nhtml body.cw-bronze .cwh-person{background:#F8F4EC!important;border:1px solid #D5C9B6!important}html body.cw-bronze .cwh-card h3,html body.cw-bronze .cwh-title{letter-spacing:-.03em}html body.cw-bronze .cwh-nav{display:none!important}\n@media(min-width:768px){.cwh-mast-inner{padding:0 24px}.cwh-topnav button{flex:0 1 140px}.cwh-quick{min-height:135px;padding:16px 18px 24px}.cwh-quick strong{font-size:16px}.cwh-quick-desc{font-size:13px}.cwh-home-hero::after{width:86px;height:86px;right:35px;top:26px}}\n@media(max-width:350px){.cwh-mast-inner{padding:0 10px}.cwh-topnav button{font-size:13px}.cwh-quick{padding:10px 7px 19px}.cwh-quick strong{font-size:12px}}\n";
 document.head.append(css);
 const main=document.querySelector('main');if(!main)return;
 const oldHeader=document.querySelector('header');
 const home=E('section','cwh-page');home.id='cwhHome';main.prepend(home);
 const people=E('section','cwh-page');people.id='cwhPeople';people.hidden=true;main.append(people);
 const recordsPage=E('section','cwh-page');recordsPage.id='cwhRecords';recordsPage.hidden=true;main.append(recordsPage);
 const mast=E('header','cwh-mast'),mastInner=E('div','cwh-mast-inner'),mastTop=E('div','cwh-mast-top');
 const logo=E('button','cwh-brand');logo.type='button';logo.setAttribute('aria-label','청월당 홈');
 logo.innerHTML='<span class="cwh-moon" aria-hidden="true"></span><span class="cwh-brand-text">청월당 <small>靑月堂</small></span>';
 logo.addEventListener('click',()=>go(unlocked?'home':'single',{top:true}));
 const settingsBtn=E('button','cwh-mast-settings');settingsBtn.type='button';settingsBtn.setAttribute('aria-label','개인정보 및 백업 설정');settingsBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.2 2.2m9.8 9.8 2.2 2.2m0-14.2-2.2 2.2m-9.8 9.8-2.2 2.2"/></svg>';
 settingsBtn.addEventListener('click',()=>{go('home',{top:true});const d=$('cwhSettings');if(d){d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'});}});
 mastTop.append(logo,settingsBtn);
 const nav=E('nav','cwh-topnav');nav.setAttribute('aria-label','청월당 주요 메뉴');
 const navs={},navGroups={};
 for(const [groupKey,label,items] of [['lookup','새로 조회',[['single','개인 사주'],['compat','궁합']]],['archive','보관함',[['people','저장한 인물'],['records','저장한 기록']]]]){
  const group=E('div','cwh-nav-group cwh-nav-'+groupKey),heading=E('span','cwh-nav-group-label',label),actions=E('div','cwh-nav-group-actions');group.setAttribute('role','group');group.setAttribute('aria-label',label);heading.setAttribute('aria-hidden','true');
  for(const [k,t] of items){
   const b=E('button','cwh-group-link',t);b.type='button';b.addEventListener('click',()=>{
    if(k==='single'){newSingleLookup();return;}
    if(k==='compat'){newCompatLookup();return;}
    go(k,{top:view!==k});
   });navs[k]=b;actions.append(b);
  }
  group.append(heading,actions);navGroups[groupKey]=group;nav.append(group);
 }
 mastInner.append(mastTop,nav);mast.append(mastInner);if(oldHeader){oldHeader.before(mast);oldHeader.hidden=true;}else document.body.prepend(mast);
 document.body.classList.add('cw-bronze');
 function syncNavigation(){nav.hidden=!unlocked;settingsBtn.hidden=!unlocked;document.body.classList.toggle('cw-first-visit',!unlocked);}
 function unlockNavigation(){unlocked=true;syncNavigation();}
 syncNavigation();
 const oldMode=switchMode;
 for(const id of ['singleBirthHour','compatABirthHour','compatBBirthHour']){const n=$(id);if(n)n.value='3';}
 for(const id of ['singleName','compatAName','compatBName']){const n=$(id);if(n)n.maxLength=40;}
 function go(k,{top=false}={}){
  if(!['home','single','compat','people','records'].includes(k))return;if(!unlocked&&k!=='single')k='single';
  const welcome=$('cwhWelcome');if(welcome){welcome.hidden=true;document.body.classList.remove('cw-welcome-active');}
  if(view!==k)scrolls[view]=window.scrollY;
  view=k;home.hidden=k!=='home';people.hidden=k!=='people';recordsPage.hidden=k!=='records';if(k==='home')logo.setAttribute('aria-current','page');else logo.removeAttribute('aria-current');
  $('singleModeSection').classList.toggle('hidden',k!=='single');$('compatModeSection').classList.toggle('hidden',k!=='compat');
  Object.entries(navs).forEach(([v,b])=>{if(v===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  navGroups.lookup.classList.toggle('is-current',k==='single'||k==='compat');navGroups.archive.classList.toggle('is-current',k==='people'||k==='records');
  if(k==='home')renderHome();if(k==='people')renderPeople();if(k==='records')renderRecords();if(k==='compat')refreshPicker();
  window.scrollTo({top:top?0:(scrolls[k]||0),behavior:'instant'});
 }
 switchMode=function(mode){go(mode==='compat'?'compat':'single');};
 function resetLookupDate(prefix,day){
  const solar=document.querySelector('input[name="'+prefix+'CalendarType"][value="solar"]');if(solar)solar.checked=true;
  const leap=$(prefix+'Leap');if(leap)leap.checked=false;
  $(prefix+'Name').value='';$(prefix+'Year').value='1991';$(prefix+'Month').value='10';cwUpdateDate(prefix,day);$(prefix+'BirthHour').value='3';
 }
 function newSingleLookup(){
  currentAnalysisData=null;activeProfile=null;generatedCardDataUrl='';
  resetLookupDate('single',8);setSingleGender('male');
  formSingle();$('singleDetailedSections').classList.add('hidden');showWelcome();
 }
 function newCompatLookup(){
  currentCompatData=null;currentPair=null;selectedA='';selectedB='';relation='연인·배우자';manualRelation.value=relation;
  resetLookupDate('compatA',8);resetLookupDate('compatB',15);$('compatAGender').value='male';$('compatBGender').value='female';
  go('compat',{top:true});backToCompatForm();
 }
 function loadSingle(p,navigate=true){
  if(!p)return;activeProfile=p.id||null;fillSingleForm(p);const a=analyzeSajuInput(p);renderSingleResult(a);
  $('singleInputCard').classList.add('hidden');$('singleResultSection').classList.remove('hidden');$('singleDetailedSections').classList.remove('hidden');
  if(navigate)go('single',{top:true});refreshSingleActions(a);
 }
 function fillSingleForm(p){$('singleName').value=p.name;setSingleGender(p.gender);const rad=document.querySelector('input[name="singleCalendarType"][value="solar"]');if(rad)rad.checked=true;$('singleYear').value=p.year;$('singleMonth').value=p.month;cwUpdateDate('single',p.day);$('singleBirthHour').value=p.birthHour;}
 function formSingle(p){activeProfile=null;go('single',{top:true});backToSingleForm();if(p)fillSingleForm(p);}
 const oldBack=backToSingleForm;backToSingleForm=function(){activeProfile=null;oldBack();$('singleResultSection')?.classList.remove('cw-story-mode');const story=$('cwhStory');if(story)story.hidden=true;};
 function savedPersonCard(p,{compact=false}={}){
  const c=E('div','cwh-person'),r=row(),text=E('div','cwh-grow');text.append(E('strong','',p.name+(p.id===state.self?' · 나':'')),note(p.year+'년 '+p.month+'월 '+p.day+'일 · '+fmt(p)+' · '+(p.id===state.self?'기준 인물':p.relation)));r.append(text);if(!compact&&p.id!==state.self){const ordered=state.people.filter(x=>x.id!==state.self),at=ordered.findIndex(x=>x.id===p.id);const controls=E('div','cwh-order-controls');for(const [delta,label,caption] of [[-1,'↑','위로 이동'],[1,'↓','아래로 이동']]){const b=button(label,()=>{const other=ordered[at+delta];if(!other)return;if(change(n=>{const i=n.people.findIndex(x=>x.id===p.id),j=n.people.findIndex(x=>x.id===other.id);if(i>=0&&j>=0)[n.people[i],n.people[j]]=[n.people[j],n.people[i]];}))renderPeople();});b.setAttribute('aria-label',p.name+' '+caption);b.disabled=!ordered[at+delta];controls.append(b);}r.append(controls);}c.append(r);
  const actions=row();actions.append(button('사주 보기',()=>loadSingle(p)));
  if(p.id!==state.self&&me())actions.append(button('나와의 궁합 알아보기',()=>startPair(state.self,p.id,p.relation)));
  if(!compact){actions.append(button('수정',()=>personDialog(p)));if(p.id!==state.self){const del=button('삭제',()=>{if(!confirm(p.name+'의 저장 정보와 관련 궁합 기록을 삭제할까요?'))return;if(change(n=>{n.people=n.people.filter(x=>x.id!==p.id);n.recent=n.recent.filter(x=>x.a!==p.id&&x.b!==p.id);})){groupIds.delete(p.id);if(activeProfile===p.id){activeProfile=null;currentAnalysisData=null;backToSingleForm();}if(currentPair?.includes(p.id)){currentPair=null;currentCompatData=null;backToCompatForm();}renderPeople();}});del.classList.add('cwh-person-delete');actions.append(del);}}
  c.append(actions);return c;
 }
 function renderHome(){
  home.replaceChildren();const p=me(),hero=card();const intro=E('div','cwh-intro');intro.append(E('h1','','오늘도, 나의 이야기를 이어가세요.'),note('나의 사주와 소중한 인연이 머무는 공간'));home.append(intro);hero.classList.add('cwh-home-hero');hero.append(title(p?'나의 청월당':'나의 사주 이야기'));
  if(p){const a=analyzeSajuInput(p),profile=DAY_STEM_PROFILES[a.dayPillar.stem.idx];hero.append(E('p','cwh-note',p.name+'님의 기질'),E('p','cwh-hero',a.dayPillar.stem.hj+a.dayPillar.branch.hj),E('h3','',fmt(p)+' · '+profile.title));for(const t of CW_TAGS[a.dayPillar.stem.idx])hero.append(E('span','cwh-chip','#'+t));hero.append(button('내 사주 다시 보기',()=>loadSingle(p),true));const r=E('div','cwh-home-stats');for(const [value,label] of [[state.people.filter(v=>v.id!==state.self).length,'나의 인연'],[state.notes.length,'보관한 이야기'],[state.recent.length,'궁합 기록']]){const n=E('div');n.append(E('strong','',String(value)),E('span','',label));r.append(n);}hero.append(r);}
  else{hero.append(note('나의 사주를 알아보고, 주변 사람들과의 인연을 하나씩 기록해 보세요. 가입 없이 이용할 수 있습니다.'),button('내 사주 알아보기',()=>formSingle(),true));}
  home.append(hero);
  const quick=E('div','cwh-quick-grid');
  const quickLink=(symbol,label,desc,fn)=>{const b=E('button','cwh-quick');b.type='button';b.append(E('span','cwh-quick-symbol',symbol),E('strong','',label),E('span','cwh-quick-desc',desc),E('span','cwh-quick-arrow','›'));b.addEventListener('click',fn);return b;};
  quick.append(quickLink('日','오늘의 일진','오늘의 기운',()=>{if(p){loadSingle(p);$('singleDailySection')?.scrollIntoView({block:'start',behavior:'smooth'});}else formSingle();}),quickLink('緣','나의 인연','소중한 사람들',()=>go('people',{top:true})),quickLink('記','나의 기록','나만의 보관함',()=>go('records',{top:true})));home.append(quick);
  const next=card();next.append(title('두 사람의 인연'));if(p){const other=state.people.filter(q=>q.id!==p.id).length;next.append(button(other?'저장한 인연과 궁합 보기':'새로운 인연 추가하기',()=>other?openPicker():personDialog(),true));}else next.append(button('궁합 알아보기',()=>go('compat',{top:true})));home.append(next);
  if(state.recent.length){const c=card();c.append(title('이어서 알아보기'));for(const r of state.recent.slice(0,3)){const a=get(r.a),b=get(r.b);if(a&&b)c.append(button(a.name+' · '+b.name+'  |  '+r.relation,()=>startPair(a.id,b.id,r.relation)));}home.append(c);}
  if(state.notes.length){const c=card();c.append(title('나의 기록'),note(state.notes[0].title+' · '+state.notes[0].date),button('기록 보관함 열기',()=>go('records',{top:true})));home.append(c);}
  const settings=E('details','cwh-card cwh-settings');settings.id='cwhSettings';settings.append(E('summary','','설정 · 개인정보 및 백업'),note('사주와 기록은 이 브라우저에만 저장합니다. 다른 기기와 자동 동기화되지 않으며 브라우저 데이터를 지우면 사라질 수 있습니다. 백업 파일에는 생년월일이 포함됩니다.'));
  settings.append(button('백업 파일 저장',()=>{const a=E('a');const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));a.href=url;a.download='cheongwoldang-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}));
  const file=E('input','cwh-field');file.type='file';file.accept='.json,application/json';file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f||f.size>500000)throw Error();const x=JSON.parse(await f.text());if(x.version!==1||!Array.isArray(x.people))throw Error();const n=cwCleanState(x);if(x.people.length!==n.people.length||!Array.isArray(x.notes)||!Array.isArray(x.recent)||x.notes.length!==n.notes.length||x.recent.length!==n.recent.length||(x.self!=null&&n.self!==x.self))throw Error();if(confirm('현재 저장된 인연과 기록을 백업 파일의 내용으로 교체할까요?')){if(persist(n)){currentAnalysisData=null;currentCompatData=null;activeProfile=null;currentPair=null;groupIds.clear();selectedA='';selectedB='';backToSingleForm();backToCompatForm();document.querySelector('dialog[data-cw-restore]')?.close();unlockNavigation();go('home',{top:true});showToast('백업을 복원했습니다.','info');}}}catch{showToast('올바른 청월당 백업 파일을 선택해 주세요.','error');}finally{file.value='';}});
  settings.append(field('백업 복원',file),button('저장 정보 전체 삭제',()=>{if(confirm('이 브라우저의 모든 청월당 저장 정보를 삭제할까요?')){try{localStorage.removeItem(CW_HOME_KEY);state=cwCleanState(null);currentAnalysisData=null;currentCompatData=null;currentPair=null;activeProfile=null;groupIds.clear();selectedA='';selectedB='';generatedCardDataUrl='';$('singleName').value='';$('compatAName').value='';$('compatBName').value='';for(const id of ['singleBirthHour','compatABirthHour','compatBBirthHour'])$(id).value='3';backToSingleForm();backToCompatForm();unlocked=false;syncNavigation();document.querySelector('input[name="singleCalendarType"][value="solar"]').checked=true;sy.value='1991';sm.value='10';cwUpdateDate('single',8);sd.value='8';$('singleBirthHour').value='3';setSingleGender('male');go('single',{top:true});}catch{showToast('삭제에 실패했습니다.','error');}}}));home.append(settings);
 }
 function renderPeople(){
  people.replaceChildren();people.append(title('저장한 인물'),note('저장한 나와 주변 사람의 사주를 다시 볼 수 있습니다.'));
  const self=card();self.append(title('내 사주'));const p=me();
  if(p){self.append(E('strong','cwh-self-name',p.name),note(p.year+'년 '+p.month+'월 '+p.day+'일 · '+fmt(p)),button('내 사주 보기',()=>loadSingle(p),true),Object.assign(button('내 정보 수정',()=>personDialog(p)),{style:'margin-top:8px'}));}
  else self.append(note('아직 본인 사주가 저장되지 않았습니다.'),button('내 사주 등록하기',newSingleLookup,true));
  people.append(self);
  const list=card();list.append(title('나의 인연'),button('＋ 인연 추가하기',()=>personDialog(),true),note('저장하려는 사람의 동의를 먼저 확인해 주세요.'));
  const ps=state.people.filter(p=>p.id!==state.self);
  if(!ps.length)list.append(note('아직 저장한 인물이 없습니다.'));for(const p of ps)list.append(savedPersonCard(p));people.append(list);
  if(me()&&state.people.length>1)people.append(mapCard());
  if(state.people.length>=3){const c=card();groupIds=new Set([...groupIds].filter(id=>get(id)));c.append(title('세 사람 함께 비교'),note('3명을 선택해 오행과 성향을 한눈에 확인하세요.'));for(const p of state.people){const l=E('label','cwh-row');const chk=E('input');chk.type='checkbox';chk.checked=groupIds.has(p.id);chk.addEventListener('change',()=>{if(chk.checked&&groupIds.size>=3){chk.checked=false;showToast('3명까지 선택할 수 있습니다.','info');return;}if(chk.checked)groupIds.add(p.id);else groupIds.delete(p.id);});l.append(chk,E('span','',p.name+' · '+fmt(p)));c.append(l);}c.append(button('선택한 인물 비교',()=>{const ps=[...groupIds].map(get).filter(Boolean);if(ps.length!==3){showToast('세 사람을 선택해 주세요.','info');return;}groupResult(ps);},true));people.append(c);}
 }
 function renderRecords(){
  recordsPage.replaceChildren();recordsPage.append(title('나의 기록'),note('마음에 든 사주 풀이와 인연의 이야기를 이곳에 보관하세요.'));
  const records=E('section','cwh-card');records.id='cwhNotes';records.append(title('나의 기록 보관함'),note('기록 '+state.notes.length+'개 · 이 브라우저에 저장됩니다.'));
  const memo=E('textarea','cwh-field');memo.placeholder='기억하고 싶은 이야기';memo.maxLength=1000;records.append(memo,button('메모 보관하기',()=>{if(!memo.value.trim()){showToast('보관할 내용을 입력해 주세요.','info');memo.focus();return;}if(saveNote('나의 메모',memo.value.trim()))renderRecords();},true));
  for(const n of state.notes){const c=E('div','cwh-person');c.append(E('strong','',n.title),note(n.date),E('p','cwh-note',n.text),button('삭제',()=>{if(confirm('이 기록을 삭제할까요?')&&change(v=>{v.notes=v.notes.filter(q=>q.id!==n.id);}))renderRecords();}));records.append(c);}if(!state.notes.length)records.append(note('아직 저장된 기록이 없습니다. 사주나 궁합 결과에서 마음에 드는 풀이를 보관해 보세요.'));recordsPage.append(records);
  const next=card();next.append(title('다음 이야기'),button('새 개인 사주 조회',newSingleLookup,true),button('인연과 궁합 알아보기',newCompatLookup));recordsPage.append(next);
 }
 function mapCard(){
  const c=card();c.classList.add('cwh-constellation-card');
  c.append(title('나의 인연 지도'),note('인물을 누르면 나와의 궁합을 알아볼 수 있습니다.'));
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 360 350');svg.setAttribute('class','cwh-constellation');svg.setAttribute('role','group');svg.setAttribute('aria-label','최근 등록한 인연 최대 6명의 관계 지도');
  const ns=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
  const txt=(x,y,value,cls)=>{const t=ns('text',{x,y,'text-anchor':'middle','class':cls});t.textContent=value;return t;};
  const defs=ns('defs');
  const gradient=(id,stops)=>{const g=ns('radialGradient',{id,cx:'40%',cy:'26%',r:'85%'});for(const [offset,color] of stops)g.append(ns('stop',{offset,'stop-color':color}));defs.append(g);};
  gradient('cwMapNight',[['0%','#3a365d'],['55%','#1c294a'],['100%','#10172d']]);
  gradient('cwMapSelf',[['0%','#fff2c4'],['55%','#d8af67'],['100%','#9b6b39']]);
  gradient('cwMapJade',[['0%','#416f76'],['100%','#1b354c']]);
  gradient('cwMapViolet',[['0%','#66518a'],['100%','#302949']]);
  gradient('cwMapBlue',[['0%','#4e6b9b'],['100%','#233353']]);
  svg.append(defs,ns('rect',{x:0,y:0,width:360,height:350,rx:18,fill:'url(#cwMapNight)'}));
  for(let i=0;i<60;i++){const x=12+(i*83%336),y=12+(i*137%326);svg.append(ns('circle',{cx:x,cy:y,r:i%7===0?1.45:.65,fill:i%5===0?'#f5d49e':'#d8d9fc',opacity:i%7===0?.75:.26,'aria-hidden':'true'}));}
  for(const r of [76,112,143])svg.append(ns('circle',{cx:180,cy:175,r,fill:'none',stroke:'#c8b2eb','stroke-opacity':r===112?.32:.13,'stroke-dasharray':r===112?'3 5':'none','aria-hidden':'true'}));
  const ps=state.people.filter(x=>x.id!==state.self).slice(-6),pos=ps.map((p,i)=>{const t=2*Math.PI*i/ps.length-Math.PI/2;return {p,x:180+120*Math.cos(t),y:175+116*Math.sin(t)};});
  for(const {x,y} of pos)svg.append(ns('line',{x1:180,y1:175,x2:x,y2:y,stroke:'#d8b879','stroke-width':1.5,'stroke-opacity':'.68','aria-hidden':'true'}));
  for(const [i,{p,x,y}] of pos.entries()){
   const g=ns('g',{role:'button',tabindex:'0','aria-label':p.name+' · 나와의 궁합 알아보기','class':'cwh-constellation-person'});
   const tip=ns('title');tip.textContent=p.name+' · '+p.relation;g.append(tip,ns('circle',{cx:x,cy:y,r:38,fill:'#bba2f1',opacity:.12}),ns('circle',{cx:x,cy:y,r:33,fill:'url(#'+['cwMapJade','cwMapViolet','cwMapBlue'][i%3]+')',stroke:'#d6c1a4','stroke-width':1.2,'class':'cwh-constellation-node'}),ns('circle',{cx:x,cy:y,r:29,fill:'none',stroke:'#fff','stroke-opacity':'.18'}));
   const chars=Array.from(p.name),label=chars.length>8?chars.slice(0,7).join('')+'…':p.name;
   const name=txt(x,y-2,label,'cwh-constellation-name');if(chars.length>4){name.setAttribute('textLength','56');name.setAttribute('lengthAdjust','spacingAndGlyphs');}
   g.append(name,txt(x,y+15,p.relation,'cwh-constellation-relation'));
   const click=()=>startPair(state.self,p.id,p.relation);g.addEventListener('click',click);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();click();}});svg.append(g);
  }
  svg.append(ns('circle',{cx:180,cy:175,r:49,fill:'#f6d18b',opacity:.10}),ns('circle',{cx:180,cy:175,r:43,fill:'none',stroke:'#eac98a','stroke-opacity':'.7','stroke-dasharray':'2 4'}),ns('circle',{cx:180,cy:175,r:36,fill:'url(#cwMapSelf)',stroke:'#ffe6ab','stroke-width':1.5}),txt(180,181,'나','cwh-constellation-self'));
  c.append(svg,note('최근 등록한 인연 최대 6명 · 위치는 관계의 우열이나 친밀도를 뜻하지 않습니다.'));return c;
 }
 function groupResult(ps){const d=dialog('세 사람의 오행 비교');const as=ps.map(analyzeSajuInput),colors=['#e8c878','#60a5fa','#f472b6'];for(const [i,p] of ps.entries())d.append(E('p','cwh-note',p.name+' · '+fmt(p)+' · '+DAY_STEM_PROFILES[as[i].dayPillar.stem.idx].title));for(const k of ELEMENT_ORDER){const c=card();c.append(E('strong','',ELEMENT_META[k].name));for(const [i,a] of as.entries()){const m=E('div','cwh-meter'),bar=E('i');bar.style.width=a.elementPercents[k]+'%';bar.style.background=colors[i];m.append(bar);c.append(note(ps[i].name+' '+a.elementPercents[k]+'%'),m);}d.append(c);}d.append(note('입력된 글자의 개수 비율이며 우열이나 실제 기운의 강도를 나타내지 않습니다.'));showDialog(d);}
 function dialog(t){const d=E('dialog','cwh-dialog');const r=row();r.append(E('h2','cwh-title cwh-grow',t),button('닫기',()=>d.close()));d.append(r);d.addEventListener('close',()=>d.remove());document.body.append(d);return d;}
 function showDialog(d){if(typeof d.showModal==='function')d.showModal();else{d.setAttribute('open','');d.querySelector('button')?.addEventListener('click',()=>d.remove());}}
 function personDialog(p=null,imported=false){hideToast();const d=dialog(imported?'친구의 사주 연결':p?'인연 수정':'새로운 인연 등록');if(imported)d.append(note('상대가 공유한 생년월일·출생 시진입니다. 저장은 선택 사항입니다.'));
  const form=E('form');const name=E('input','cwh-field');name.placeholder='이름 또는 별명';name.maxLength=40;name.required=true;name.value=p?.name||'';
  const gender=select([['male','남성'],['female','여성']],p?.gender||'male'),rel=select(CW_RELATIONS.map(t=>[t,t]),p?.relation||'친구');
  const cal=select([['solar','양력'],['lunar','음력']], 'solar');
  const year=select(Array.from({length:112},(_,i)=>[String(2041-i),(2041-i)+'년']),String(p?.year||1991)),month=select(Array.from({length:12},(_,i)=>[String(i+1),(i+1)+'월']),String(p?.month||1)),day=select([]);
  const leap=E('input');leap.type='checkbox';const leapLabel=E('label','cwh-label');leapLabel.append(leap,' 윤달');leapLabel.hidden=true;
  function dates(pref){const y=+year.value,m=+month.value,ms=cal.value==='lunar'?cwLunarMonths(y):[];leapLabel.hidden=!ms.some(x=>x.m===m&&x.leap);if(leapLabel.hidden)leap.checked=false;const max=cal.value==='lunar'?(ms.find(x=>x.m===m&&x.leap===leap.checked)?.days||29):getDaysInMonth(y,m);const prev=Number(pref||day.value||1);day.replaceChildren();for(let i=1;i<=max;i++){const o=E('option','',i+'일');o.value=i;day.append(o);}day.value=String(Math.min(max,prev));}
  const dateRow=E('div','cwh-date');dateRow.append(year,month,day);year.setAttribute('aria-label','출생 연도');month.setAttribute('aria-label','출생 월');day.setAttribute('aria-label','출생 일');
  [year,month,cal,leap].forEach(n=>n.addEventListener('change',()=>dates()));dates(p?.day);
  const hour=select([['-1','시간 모름'],...HOUR_LABELS.map((v,i)=>[String(i),v])],String(p?.birthHour??3));
  const asSelf=p?.id===state.self&&!!state.self;
  form.append(field('이름 또는 별명',name),field('성별',gender),field('관계',rel),field('달력 기준',cal),dateRow,leapLabel,field('출생시간',hour),note('사주 정보는 이 기기의 브라우저에 보관합니다.'));
  const save=E('button','cwh-primary',imported?'내 인연에 저장하기':'저장하기');save.type='submit';form.append(save);
  form.addEventListener('submit',e=>{e.preventDefault();const y=+year.value,m=+month.value,dd=+day.value,r=cal.value==='lunar'?lunarToSolarApprox(y,m,dd,leap.checked):{year:y,month:m,day:dd};const q=cwProfile({...r,name:name.value,gender:gender.value,birthHour:+hour.value});if(!q){showToast('지원하는 날짜인지 확인해 주세요.','error');return;}const key=put(q,rel.value,asSelf,p?.id||null);if(!key)return;d.close();if(p?.id&&activeProfile===key){currentAnalysisData=null;activeProfile=null;generatedCardDataUrl='';backToSingleForm();}if(p?.id&&currentPair?.includes(key)){currentPair=null;currentCompatData=null;backToCompatForm();}if(imported&&me())startPair(state.self,key,rel.value);else{go('people',{top:true});showToast('인연을 저장했습니다.','info');}});
  d.append(form);if(p?.id)d.append(button('이 인연 삭제',()=>{if(!confirm(p.name+'의 저장 정보와 관련 궁합 기록을 삭제할까요?'))return;if(change(n=>{n.people=n.people.filter(x=>x.id!==p.id);n.recent=n.recent.filter(x=>x.a!==p.id&&x.b!==p.id);if(n.self===p.id)n.self=null;})){groupIds.delete(p.id);if(activeProfile===p.id){activeProfile=null;currentAnalysisData=null;backToSingleForm();}if(currentPair?.includes(p.id)){currentPair=null;currentCompatData=null;backToCompatForm();}d.close();go('people',{top:true});}}));
  if(imported){if(me())d.append(button('저장하지 않고 나와의 궁합 알아보기',()=>{d.close();currentPair=null;relation=rel.value;manualRelation.value=relation;go('compat',{top:true});renderCompatResult(analyzeCompatibility(analyzeSajuInput(me()),analyzeSajuInput(p)));$('compatInputCard').classList.add('hidden');$('compatResultSection').classList.remove('hidden');}));d.append(button('저장하지 않고 사주 보기',()=>{d.close();loadSingle(p);}));}
  showDialog(d);
 }
 const picker=card();picker.id='cwhPicker';const oldForm=$('compatForm');oldForm.after(picker);
 const manualRelation=select(CW_RELATIONS.map(t=>[t,t]),relation);oldForm.prepend(field('어떤 관계인가요?',manualRelation));manualRelation.addEventListener('change',()=>{relation=manualRelation.value;});
 function openPicker(){go('compat',{top:true});backToCompatForm();refreshPicker();picker.scrollIntoView({block:'start'});}
 function refreshPicker(){picker.replaceChildren();picker.append(title('저장한 인연으로 궁합 보기'),note('이미 등록한 사람이라면 생년월일을 다시 입력하지 않아도 됩니다.'));if(state.people.length<2){picker.append(button('인연 등록하기',()=>personDialog()));return;}
  const options=[['','인물 선택'],...state.people.map(p=>[p.id,p.name+(p.id===state.self?' · 나':'')+' · '+fmt(p)])];const a=select(options,get(selectedA)?selectedA:(state.self||state.people[0].id)),b=select(options,get(selectedB)?selectedB:''),r=select(CW_RELATIONS.map(t=>[t,t]),relation);a.setAttribute('aria-label','첫 번째 인물');b.setAttribute('aria-label','두 번째 인물');
  selectedA=a.value;selectedB=b.value;const both=E('div','cwh-grid');both.append(field('첫 번째 사람',a),field('두 번째 사람',b));picker.append(both,field('관계',r));const launch=button('두 사람의 궁합 알아보기',()=>startPair(a.value,b.value,r.value),true);
  function sync(){selectedA=a.value;selectedB=b.value;relation=r.value;launch.disabled=!a.value||!b.value||a.value===b.value;}
  a.addEventListener('change',sync);b.addEventListener('change',()=>{const p=get(b.value);if(p&&a.value===state.self)r.value=p.relation;sync();});r.addEventListener('change',sync);picker.append(launch,note('또는 위에서 직접 입력해 궁합을 볼 수 있습니다.'));sync();
 }
 function startPair(id1,id2,r){const a=get(id1),b=get(id2);if(!a||!b||id1===id2){showToast('서로 다른 두 사람을 선택해 주세요.','info');return;}relation=r;manualRelation.value=r;selectedA=id1;selectedB=id2;currentPair=[id1,id2];go('compat',{top:true});renderCompatResult(analyzeCompatibility(analyzeSajuInput(a),analyzeSajuInput(b)));$('compatInputCard').classList.add('hidden');$('compatResultSection').classList.remove('hidden');record(id1,id2,r);}
 oldForm.addEventListener('submit',()=>{currentPair=null;relation=manualRelation.value;},{capture:true});
 const oldSingleForm=$('singleSajuForm');oldSingleForm.addEventListener('submit',e=>{activeProfile=null;if(!['male','female'].includes($('singleGender').value)){e.preventDefault();e.stopImmediatePropagation();showToast('성별을 선택해 주세요.','error');$('singleGenderMaleBtn').focus();}},{capture:true});
 const singleActions=E('div','cwh-save-strip');singleActions.id='cwhSingleActions';$('singleResultSection').prepend(singleActions);
 const oldFriend=$('cwFriendOpen')?.closest('section');if(oldFriend)oldFriend.hidden=true;
 const detail=$('singleDetailedSections');const core=$('singleCoreTraitsSection');if(core)detail.prepend(core);const oldShare=Array.from(detail.children).find(n=>n.tagName==='SECTION'&&n.querySelector('h3')?.textContent==='내 사주 결과 저장 및 공유');if(oldShare)oldShare.hidden=true;
 const singleEnd=card();detail.append(singleEnd);
 function refreshSingleActions(a){
  singleActions.replaceChildren();singleEnd.replaceChildren();const p=cwProfile(a);if(!p)return;
  const stored=get(activeProfile);
  const saveLabel=E('span','cwh-save-label',stored?'✓ 저장된 사주':'이 사주를 기억해 둘까요?');singleActions.append(saveLabel);
  if(!stored){
   const save=button('내 사주로 저장',()=>{if(me()&&!confirm('기존 내 사주를 이 결과로 교체할까요?'))return;const id=put(p,'기타',true);if(id){activeProfile=id;unlockNavigation();refreshSingleActions(a);showToast('내 사주를 저장했습니다.','info');}});
   save.classList.add('cwh-save-link');singleActions.append(save);
   const otherSave=button('나의 인연에 저장',()=>personDialog({...p,relation:'친구'}));otherSave.classList.add('cwh-save-link');singleActions.append(otherSave);
  }else if(stored.id!==state.self&&me()){const b=button('나와의 궁합 알아보기',()=>startPair(state.self,stored.id,stored.relation));b.classList.add('cwh-save-link');singleActions.append(b);}
  singleEnd.append(title('이 이야기를 간직하고 싶다면'),button('나의 사주 카드 만들기',openShareCardModal,true));
  const rr=row();rr.append(button('핵심 풀이 보관',()=>saveNote(a.name+' · '+fmt(p),DAY_STEM_PROFILES[a.dayPillar.stem.idx].title+'\n'+DAY_STEM_PROFILES[a.dayPillar.stem.idx].focus)),button('오늘의 일진 보관',()=>saveNote(a.name+' · 오늘의 일진',$('dailyFortuneBox').innerText)),button('내 사주 결과 공유하기',shareWithFriendFromSingle));singleEnd.append(rr);
  singleEnd.append(button('나의 기록 보관함',()=>go('records',{top:true})),button('다음으로 궁합 보기 →',()=>openPicker(),true));
 }
 async function shareLink(p){if(!confirm('궁합 링크에는 양력 생년월일, 성별, 출생 시진이 포함되며 링크를 가진 누구나 읽을 수 있습니다. 이름은 친구로 바뀝니다. 본인 또는 동의한 상대의 정보만 공유해 주세요. 계속할까요?'))return;const link=cwLinkFor(p);try{if(navigator.share){await navigator.share({title:'청월당 · 우리 궁합',text:'나와의 궁합을 알아보세요.',url:link});return;}if(navigator.clipboard){await navigator.clipboard.writeText(link);showToast('궁합 링크를 복사했습니다.','info');return;}}catch(e){if(e.name==='AbortError')return;}const d=dialog('궁합 링크 복사');const inp=E('input','cwh-field');inp.readOnly=true;inp.value=link;d.append(inp,note('링크를 길게 눌러 복사하세요.'));showDialog(d);inp.select();}

 // The same original form is used for onboarding and subsequent edits.
 const input=$('singleInputCard'),inputHero=input.querySelector('.saju-entry-hero');
 if(inputHero)inputHero.hidden=true;
 const inputTitle=input.querySelector('.section-heading-title');if(inputTitle){inputTitle.textContent='나의 이야기, 첫 번째 조각';const label=inputTitle.previousElementSibling;if(label)label.hidden=true;const desc=inputTitle.nextElementSibling;if(desc)desc.textContent='생년월일과 시간을 선택해 주세요.';}
 const disclaimer=input.querySelector('p.text-stone-300');if(disclaimer)disclaimer.textContent='무료 · 회원가입 없이 이용 · 전통 명리 참고 해석';
 const submit=oldSingleForm.querySelector('button[type=submit]');if(submit)submit.textContent='나의 이야기 펼치기 ✧';
 for(const id of ['landingHighlightCards','singleInputAdSlot','singleAdSlot','compatAdSlot'])if($(id))$(id).hidden=true;
 const sy=$('singleYear'),sm=$('singleMonth'),sd=$('singleDay');
 function placeholder(n,t){if(!n.querySelector('option[value=""]')){const o=E('option','',t);o.value='';o.disabled=true;n.prepend(o);}n.required=true;}
 placeholder(sy,'연도');placeholder(sm,'월');placeholder(sd,'일');
 const prevDates=cwUpdateDate;
 cwUpdateDate=function(p,preferred=null){if(p!=='single')return prevDates(p,preferred);const before=preferred??sd.value;prevDates(p,preferred);placeholder(sd,'일');if(!sy.value||!sm.value||before===''||before===null)sd.value='';};
 const genderButtons=[$('singleGenderMaleBtn'),$('singleGenderFemaleBtn')];
 const prevGender=setSingleGender;setSingleGender=function(g){prevGender(g);genderButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(g===(i?'female':'male'))));};
 if(!unlocked){document.querySelector('input[name="singleCalendarType"][value="solar"]').checked=true;sy.value='1991';sm.value='10';cwUpdateDate('single',8);sd.value='8';$('singleBirthHour').value='3';setSingleGender('male');}
 else setSingleGender($('singleGender').value);
 const restoreLink=button('기존 기록 복원',()=>{
  renderHome();const node=$('cwhSettings');if(!node)return;const d=dialog('기존 기록 복원');d.dataset.cwRestore='1';node.open=true;node.classList.add('cwh-restore-only');d.append(node);showDialog(d);
 });restoreLink.className='cwh-restore-link';input.append(restoreLink);
 // Preserve the original detailed results; reveal them only after the short story or by request.
 const story=card();story.id='cwhStory';story.classList.add('cwh-story');story.hidden=true;singleActions.after(story);
 let storyData=null,chapter=0;
 const chapters=[
 ['personality','나도 몰랐던 나의 기질','나는 돈을 어떻게 대할까?'],
 ['wealth','나는 어떤 방식으로 돈을 대할까?','나에게 어울리는 일은?'],
 ['career','내 능력을 발휘하기 좋은 환경은?','나는 어떤 인연에 끌릴까?'],
 ['love','나의 관계 표현 방식은?','사람들과 나는 어떤 모습일까?'],
 ['social','다른 사람과 지낼 때의 나','나의 전체 이야기 보기']
 ];
 function finishStory(scroll=true){unlockNavigation();story.hidden=true;$('singleResultSection').classList.remove('cw-story-mode');detail.classList.remove('hidden');if(scroll)core?.scrollIntoView({block:'start',behavior:'smooth'});}
 function renderStory(){
  if(!storyData)return;story.replaceChildren();const a=storyData,p=DAY_STEM_PROFILES[a.dayPillar.stem.idx],item=chapters[chapter];
  const top=row();top.append(E('span','cwh-story-kicker','나의 '+(chapter+1)+'번째 이야기'),E('span','cwh-story-number',(chapter+1)+' / '+chapters.length));story.append(top);
  const head=E('div','cwh-story-hero');head.append(E('p','cwh-story-kicker',item[1]));
  if(chapter===0)head.append(E('p','cwh-hero',a.dayPillar.stem.hj+a.dayPillar.branch.hj),E('p','cwh-note',fmt(a)),E('h2','',p.title));
  else head.append(E('h2','',item[1]));
  story.append(head);
  const content=E('div','cwh-story-content');content.innerHTML=buildDetailedTabBody(item[0],a);
  // The original basis note remains available in the detailed tabs.
  const blocks=content.querySelectorAll('.cw-block');if(blocks.length>1&&blocks[blocks.length-1].querySelector('strong')?.textContent==='풀이 기준')blocks[blocks.length-1].remove();
  story.append(content,note('전통 명리학의 참고 풀이입니다.'));
  const dots=E('div','cwh-story-dots');dots.setAttribute('aria-label','현재 '+(chapter+1)+'번째 이야기');for(let i=0;i<chapters.length;i++){const dot=E('span',i===chapter?'active':'');dots.append(dot);}story.append(dots);
  const advance=delta=>{if(chapter+delta>=chapters.length){finishStory();return;}chapter=Math.max(0,Math.min(chapters.length-1,chapter+delta));renderStory();story.scrollIntoView({block:'start',behavior:'smooth'});};
  story.append(button(item[2]+' →',()=>advance(1),true));const secondary=row();secondary.classList.add('cwh-story-secondary');
  if(chapter>0)secondary.append(button('← 이전 이야기',()=>advance(-1)));
  secondary.append(button('전체 풀이 한 번에 보기',()=>finishStory()),button('입력 수정',()=>backToSingleForm()));story.append(secondary);
  story.onkeydown=e=>{if(e.target!==story)return;if(e.key==='ArrowRight'){e.preventDefault();advance(1);}else if(e.key==='ArrowLeft'&&chapter>0){e.preventDefault();advance(-1);}};
  story.tabIndex=0;
 }
 let touch=null;story.addEventListener('touchstart',e=>{const t=e.touches[0];touch=e.touches.length===1?[t.clientX,t.clientY]:null;},{passive:true});
 story.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1];touch=null;if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.3)return;if(dx<0&&chapter<chapters.length-1)chapter++;else if(dx>0&&chapter>0)chapter--;else return;renderStory();},{passive:true});
 story.addEventListener('touchcancel',()=>{touch=null;});
 function startStory(a){storyData=a;chapter=0;$('singleResultSection').classList.add('cw-story-mode');story.hidden=false;renderStory();}
 const sectionNames={singleCoreTraitsSection:'나도 몰랐던 나의 기질',singlePillarSection:'사주 원국표',singleElementSection:'나의 오행',singleStrengthYongsinSection:'나의 기운 (신강·신약)',singleKeyAreasSection:'돈, 일, 인연에 관한 나의 이야기',singleDailySection:'오늘의 일진',singleDeepDiveSection:'자세한 성향 풀이',singleShinsalSection:'신살·귀인',singleCycleSection:'인생의 흐름 (대운·세운)'};
 for(const [id,label] of Object.entries(sectionNames)){const n=$(id),h=n?.querySelector('h3');if(!h)continue;const help=h.querySelector('.cw-help');h.replaceChildren(document.createTextNode(label));if(help)h.append(help);const kicker=n.querySelector('.section-heading-kicker');if(kicker)kicker.hidden=true;}
 for(const [id,label] of [['singleDeepDiveSection','자세한 성향 풀이'],['singleCycleSection','인생의 흐름 (대운·세운)'],['singleShinsalSection','신살·귀인']]){const d=$(id)?.closest('details');const summary=d?.querySelector('summary');if(summary)summary.textContent=label;}
 // Scope visual adjustments to the initialized, bronze layout.
 const guideCss=E('style');guideCss.textContent=
 'html body.cw-bronze.cw-first-visit .cwh-mast-top{justify-content:center;min-height:68px}html body.cw-bronze.cw-first-visit main{max-width:36rem;padding-top:12px}html body.cw-bronze.cw-first-visit #singleInputCard{padding:22px 18px!important;background:#FFFEFA!important;box-shadow:0 2px 8px #4334210b!important}html body.cw-bronze #singleInputCard .section-heading-title{font-size:clamp(22px,5vw,28px);letter-spacing:-.04em;line-height:1.4}html body.cw-bronze #singleInputCard #singleSajuForm{margin-top:20px}html body.cw-bronze .cwh-restore-link{display:block;margin:20px auto 0;padding:8px;background:none;border:0;color:#6E6255;font-size:12px;text-decoration:underline;cursor:pointer}html body.cw-bronze:not(.cw-first-visit) .cwh-restore-link{display:none!important}html body.cw-bronze .cwh-restore-only>button{display:none!important}html body.cw-bronze .cwh-home-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:18px}html body.cw-bronze .cwh-home-stats div{border-top:1px solid #ffffff32;padding:12px 4px 0;display:flex;flex-direction:column;text-align:center}html body.cw-bronze .cwh-home-stats strong{font-size:23px;color:#F3D9A4}html body.cw-bronze .cwh-home-stats span{font-size:12px;color:#E1E4E0}html body.cw-bronze #singleResultSection.cw-story-mode>:not(#cwhStory):not(#cwhSingleActions){display:none!important}html body.cw-bronze .cwh-story{max-width:44rem;margin:0 auto!important;padding:18px!important}html body.cw-bronze .cwh-story>.cwh-row:first-child{justify-content:space-between;margin:0 0 12px}html body.cw-bronze .cwh-story-kicker,html body.cw-bronze .cwh-story-number{font-size:12px;font-weight:700;color:#886538}html body.cw-bronze .cwh-story-hero{background:linear-gradient(145deg,#28404A,#192F39);border-radius:13px;padding:23px 16px;margin-bottom:16px;text-align:center;color:#F7EBDD}html body.cw-bronze .cwh-story-hero .cwh-story-kicker,html body.cw-bronze .cwh-story-hero .cwh-hero{color:#E8CE9C!important}html body.cw-bronze .cwh-story-hero .cwh-hero{font-family:Gowun Batang,serif;font-size:48px;margin-top:8px}html body.cw-bronze .cwh-story-hero .cwh-note{color:#D5DDDB!important}html body.cw-bronze .cwh-story-hero h2{font-size:23px;font-weight:700;color:#F7EBDD!important;margin:7px 0}html body.cw-bronze .cwh-story-content .cw-block{box-shadow:none!important;margin:8px 0;padding:14px!important}html body.cw-bronze .cwh-story-dots{display:flex;justify-content:center;gap:6px;margin:16px 0 12px}html body.cw-bronze .cwh-story-dots span{background:#CFC5B6;width:6px;height:6px;border-radius:9px}html body.cw-bronze .cwh-story-dots span.active{background:#886538;width:20px}html body.cw-bronze .cwh-story-secondary{justify-content:center;gap:8px;margin:8px 0 0}html body.cw-bronze .cwh-story-secondary button{background:transparent!important;border:0!important;min-height:42px;font-size:12px;padding:7px 9px;text-decoration:underline}';
 document.head.append(guideCss);
 const readingCss=E('style');readingCss.textContent="html body.cw-bronze #singleResultSection>#cwhSingleActions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;position:relative;padding:4px 2px;margin:0 0 8px!important;color:#63594c;font-size:12px;min-height:40px}\nhtml body.cw-bronze .cwh-save-label{margin-right:auto;color:#63594c}html body.cw-bronze .cwh-save-strip .cwh-save-link{padding:5px 10px!important;min-height:34px!important;font-size:12px!important;background:transparent!important;border:1px solid #b6a78f!important;border-radius:8px;color:#664a29!important;font-weight:600!important}\n.cwh-save-more summary{cursor:pointer;padding:7px 3px;color:#63594c}.cwh-save-more[open]{flex-basis:100%;text-align:right}.cwh-save-more .cwh-secondary{font-size:12px}\nhtml body.cw-bronze main .cwh-main-result{background:linear-gradient(140deg,#28404a,#192f39)!important;border:1px solid #4b605f!important;box-shadow:0 3px 9px #192f3920!important;margin-top:4px!important}\nhtml body.cw-bronze main .cwh-main-result #resultHeadline{color:#fff8eb!important;font-size:clamp(22px,5.7vw,32px);line-height:1.4;letter-spacing:-.035em}html body.cw-bronze main .cwh-main-result #resultTitleBadge{color:#ead4aa!important;background:#ffffff12!important;border-color:#c8ab7260!important}html body.cw-bronze main .cwh-main-result #resultSubline{color:#e1e6e2!important}html body.cw-bronze main .cwh-main-result button{color:#e8d4aa!important;background:transparent!important;border:1px solid #c8ab7277!important;font-size:12px}\nhtml body.cw-bronze main .cwh-main-result .cwh-chip{color:#ead4aa!important;background:#ffffff13!important;border:1px solid #c8ab7240!important}\n.cwh-result-tags{display:flex;gap:3px;flex-wrap:wrap;margin-top:9px}\nhtml body.cw-bronze .cwh-reading-cue{width:100%;display:flex;flex-direction:column;align-items:center;gap:0;min-height:44px;padding:5px 0;margin:6px 0 8px!important;background:transparent;border:0;color:#6e6255;font-size:12px;cursor:pointer}.cwh-cue-arrow{font-size:24px;color:#886538;line-height:1}.cwh-preview{margin:0 0 12px;color:#63594c;font-size:12px}.cwh-preview-kicker{font-size:11px;letter-spacing:.08em;color:#886538;font-weight:700;margin:0 0 4px}\nhtml body.cw-bronze #singleDetailedSections{margin-top:0!important}html body.cw-bronze .cwh-method{padding:12px;font-size:12px;color:#63594c}.cwh-method summary{cursor:pointer;text-decoration:underline}\n.cwh-reaction,.cwh-daily-prompt{border-top:1px solid #d5c9b6;padding-top:14px;margin-top:14px}.cwh-reaction .cwh-row{gap:6px}.cwh-reaction .cwh-secondary{font-size:12px;min-height:44px}html body.cw-bronze .cwh-reaction button[aria-pressed=true]{background:#e9dfce!important;border-color:#886538!important;color:#493621!important}\n.cwh-compare-tags{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}.cwh-compare-tile{padding:12px 8px;border:1px solid #d5c9b6;border-radius:11px;background:#f8f4ec;text-align:center;min-width:0;overflow-wrap:anywhere}.cwh-compare-pillar{display:block;font-size:28px;font-weight:700;color:#493621;margin:4px 0}.cwh-compare-tile .cwh-chip{font-size:11px;margin:2px;padding:3px 6px}\nhtml body.cw-bronze [hidden]{display:none!important}\n";document.head.append(readingCss);
 const result=$('singleResultSection'),headline=$('resultHeadline'),resultHero=headline.closest('.card-shadow');
 const method=result.querySelector(':scope > .cw-note');
 if(method){const methodBox=E('details','cwh-method');methodBox.append(E('summary','','풀이 기준 및 참고사항'),method);detail.append(methodBox);}
 const cue=E('button','cwh-reading-cue');cue.type='button';cue.append(E('span','','나의 이야기는 아래로 이어집니다'),E('span','cwh-cue-arrow','⌄'));cue.addEventListener('click',()=>core?.scrollIntoView({block:'start',behavior:'smooth'}));if(resultHero)resultHero.after(cue);
 const preview=E('div','cwh-preview');preview.append(E('p','cwh-preview-kicker','첫 번째 이야기'),E('p','','나의 성향 · 재물 · 직업 · 인연'));core?.prepend(preview);
 const reactions=['나와 많이 비슷해요','어느 정도 맞아요','조금 달라요'];
 function reactionCard(a){
  const n=E('div','cwh-reaction');n.append(E('strong','','이 풀이, 실제 나와 얼마나 비슷한가요?'),note('스스로 느낀 점을 남겨보세요. 정답은 없습니다.'));
  const r=row(),msg=E('p','cwh-note');msg.setAttribute('aria-live','polite');const options=[];
  for(const [i,t] of reactions.entries()){const b=button(t,()=>{options.forEach((v,j)=>v.setAttribute('aria-pressed',String(i===j)));msg.textContent=['공감되는 부분을 기억해 보세요.','비슷한 점과 다른 점을 떠올려 보세요.','나만의 경험이 더 중요합니다.'][i];save.hidden=false;save.dataset.choice=String(i);});b.setAttribute('aria-pressed','false');options.push(b);r.append(b);}
  const save=button('이 느낌을 나의 기록에 남기기',()=>{const i=Number(save.dataset.choice);if(!reactions[i])return;if(saveNote(a.name+' · '+fmt(a)+' 성향에 대한 나의 생각',reactions[i])){save.hidden=true;msg.textContent='나의 기록에 보관했습니다.';}});save.hidden=true;
  n.append(r,msg,save);return n;
 }
 const dailyQuestions=['오늘 내가 중요하게 생각하는 것은 무엇인가요?','오늘 고마웠던 사람은 누구인가요?','오늘 나를 기분 좋게 만든 일은 무엇인가요?','오늘 집중하고 싶은 한 가지는 무엇인가요?','오늘 나를 위해 해주고 싶은 일은 무엇인가요?','오늘 배운 점은 무엇인가요?','오늘 기억하고 싶은 순간은 무엇인가요?'];
 function dailyPrompt(a){const n=E('div','cwh-daily-prompt');const k=Math.floor((Date.now()+32400000)/86400000),question=dailyQuestions[k%dailyQuestions.length];n.append(E('strong','','오늘 나에게 묻는 질문'),note(question));const b=button('오늘의 생각 기록하기',()=>{const d=dialog('오늘의 이야기');const memo=E('textarea','cwh-field');memo.placeholder='나의 생각';memo.maxLength=1000;d.append(note(question),memo,button('기록하기',()=>{if(!memo.value.trim()){showToast('내용을 입력해 주세요.','info');return;}if(saveNote(a.name+' · 오늘의 질문',question+'\n'+memo.value.trim()))d.close();},true));showDialog(d);});n.append(b);return n;}
 const oldRenderSingle=renderSingleResult;
 renderSingleResult=function(a){generatedCardDataUrl='';oldRenderSingle(a);refreshSingleActions(a);story.hidden=true;result.classList.remove('cw-story-mode');unlockNavigation();
  core?.querySelector('.cwh-reaction')?.remove();core?.append(reactionCard(a));
  const daily=$('singleDailySection');daily?.querySelector('.cwh-daily-prompt')?.remove();daily?.append(dailyPrompt(a));
  const p=DAY_STEM_PROFILES[a.dayPillar.stem.idx];if(resultHero){resultHero.classList.add('cwh-main-result');let tags=resultHero.querySelector('.cwh-result-tags');if(!tags){tags=E('div','cwh-result-tags');headline.parentElement.append(tags);}tags.replaceChildren(...CW_TAGS[a.dayPillar.stem.idx].map(t=>E('span','cwh-chip','#'+t)));const badge=$('resultTitleBadge');if(badge)badge.textContent='나의 타고난 모습';}
 };
 const prevReveal=revealSingleResult;revealSingleResult=function(id,tab){if(id&&$('singleResultSection').classList.contains('cw-story-mode'))finishStory(false);prevReveal(id,tab);};

 const oldBuild=buildCompatTabBody;
 buildCompatTabBody=function(k,c){const base=oldBuild(k,c);if(!c?.a||!c?.b)return base;const x=cwRelInsight(c.a,c.b,resultRelation),a=cwEscape(c.a.name),b=cwEscape(c.b.name);
  if(k==='relations')return base+cwBlock('합과 충을 읽는 방법','천간합·육합은 결합과 교류를, 충은 변화와 긴장을 상징합니다. 어느 하나만으로 좋고 나쁜 인연을 판단하지 않습니다. 원국 전체의 맥락이 필요합니다.');
  if(k==='elements')return base+cwBlock('서로에게만 있는 오행',a+'에게 없는 오행 중 '+b+'에게 있는 것: '+(x.distinct.join(' · ')||'없음')+'<br>'+b+'에게 없는 오행 중 '+a+'에게 있는 것: '+(x.reverse.join(' · ')||'없음')+'<br>개수 차이일 뿐 실제 용신이나 상호 보완 여부를 확정하지 않습니다.');
  if(k==='personality')return base+cwBlock('어떤 차이가 있나요?',x.explain)+cwBlock('상대의 관점',a+' 기준 '+x.gods[0]+' · '+TEN_GOD_PROFILES[x.gods[0]]?.trait+'<br>'+b+' 기준 '+x.gods[1]+' · '+TEN_GOD_PROFILES[x.gods[1]]?.trait);
  if(k==='communication'||k==='summary')return base+cwBlock(resultRelation+' 관계 조언',x.advice);
  return base;
 };
 const compatOverview=card();$('compatMatchHighlightsGrid').after(compatOverview);const compatEnd=card();$('compatResultSection').append(compatEnd);
 const baseCompat=renderCompatResult;
 renderCompatResult=function(c){resultRelation=relation;baseCompat(c);const x=cwRelInsight(c.a,c.b,resultRelation);const h=$('compatHeadline');h.textContent=c.a.name+' · '+c.b.name+' | '+relation;
  compatOverview.replaceChildren();compatOverview.append(title(x.head),note(x.explain));
  const strengths=E('div','cwh-grid');for(const [p,q] of [[c.a,x.ap],[c.b,x.bp]]){const n=E('div','cwh-person');n.append(E('strong','',p.name),note(q.focus),note('살펴볼 점: '+q.caution));strengths.append(n);}compatOverview.append(strengths,note(relation+' · '+x.advice));const contrast=E('div','cwh-compare-tags');for(const person of [c.a,c.b]){const tile=E('div','cwh-compare-tile');tile.append(E('strong','',person.name),E('span','cwh-compare-pillar',person.dayPillar.stem.hj+person.dayPillar.branch.hj));for(const tag of CW_TAGS[person.dayPillar.stem.idx])tile.append(E('span','cwh-chip','#'+tag));contrast.append(tile);}compatOverview.append(E('h3','','우리는 어떤 점이 다를까?'),contrast);
  compatOverview.append(button('이 관계의 핵심 풀이 보관',()=>saveNote(c.a.name+' · '+c.b.name+' ('+resultRelation+')',x.head+'\n'+x.explain+'\n'+x.advice)));
  const tabs=$('compat-tab-personality')?.parentElement;const custom=relation!=='연인·배우자';const rb=$('compat-tab-romance'),mb=$('compat-tab-marriage');if(rb)rb.hidden=custom;if(mb)mb.hidden=custom;const visible=COMPAT_TAB_KEYS.filter(k=>!$('compat-tab-'+k)?.hidden);visible.forEach((k,i)=>{const n=$('compat-tab-'+k);if(n)n.textContent=(i+1)+'. '+n.textContent.replace(/^\d+\.\s*/, '');});
  compatEnd.replaceChildren();compatEnd.append(title('다른 인연도 알아볼까요?'));
  if(!currentPair){compatEnd.append(note('직접 입력한 두 사람을 각각 저장할 수 있습니다. 상대방의 동의를 확인해 주세요.'));for(const p of [c.a,c.b])compatEnd.append(button(p.name+' 인연에 저장',()=>personDialog({...cwProfile(p),relation}))); }
  compatEnd.append(button('다른 사람과 궁합 보기',()=>openPicker(),true),button('저장한 인물 보기',()=>go('people',{top:true})));switchCompatTab('personality');
 };
 // For non-romantic relationships skip hidden tabs when swiping.
 const oldStep=stepCompatTab;stepCompatTab=function(delta){const keys=COMPAT_TAB_KEYS.filter(k=>!$('compat-tab-'+k)?.hidden);const i=keys.indexOf(activeCompatTabKey);switchCompatTab(keys[(Math.max(i,0)+delta+keys.length)%keys.length]);};
 const oldSwitchCompat=switchCompatTab;switchCompatTab=function(k){if($('compat-tab-'+k)?.hidden)k='personality';oldSwitchCompat(k);const keys=COMPAT_TAB_KEYS.filter(v=>!$('compat-tab-'+v)?.hidden),ind=$('compatMobileSlideIndicator');if(ind)ind.textContent=(keys.indexOf(activeCompatTabKey)+1)+' / '+keys.length;};
 // Identity card: no name, date, time, gender, score or unverified yongsin.
 renderSajuShareCardCanvas=async function(a){
  const canvas=E('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');if(!c)throw Error('canvas');
  const w=1080,mid=540;const bg=c.createLinearGradient(0,0,0,1350);bg.addColorStop(0,'#0b1220');bg.addColorStop(1,'#23334e');c.fillStyle=bg;c.fillRect(0,0,w,1350);
  c.strokeStyle='#c5a56b';c.lineWidth=3;c.strokeRect(45,45,990,1260);c.strokeRect(60,60,960,1230);
  c.textAlign='center';c.textBaseline='middle';const text=(t,y,size,color='#f4deb0',font='sans-serif')=>{c.fillStyle=color;c.font='700 '+size+'px '+font;c.fillText(t,mid,y,890);};
  text('靑 月 堂',155,46,'#e8c878','serif');text('나의 타고난 기질',230,29,'#cbd5e1');for(const r of [185,205,231]){c.beginPath();c.arc(mid,510,r,0,Math.PI*2);c.strokeStyle=r===205?'#e8c878':'#73664b';c.stroke();}
  for(let i=0;i<12;i++){const t=i*Math.PI/6;c.beginPath();c.arc(mid+248*Math.cos(t),510+248*Math.sin(t),4,0,Math.PI*2);c.fillStyle='#e8c878';c.fill();}
  text(a.dayPillar.stem.hj+a.dayPillar.branch.hj,505,142,'#e8c878','serif');text(a.dayPillar.stem.ko+a.dayPillar.branch.ko+' 일주',625,34);const p=DAY_STEM_PROFILES[a.dayPillar.stem.idx];text(p.title,830,47);
  const tags=CW_TAGS[a.dayPillar.stem.idx];text(tags.map(t=>'#'+t).join('    '),930,35,'#e8c878');text('나와 당신은 어떤 인연일까요?',1080,38);text('청월당 만세력 · 전통 명리 참고 해석',1180,27,'#cbd5e1');text('cheongwoldang-saju.vercel.app',1230,24,'#cbd5e1');return canvas.toDataURL('image/png');
 };
 // CW Celestial Welcome — native SVG and CSS, no external artwork or runtime dependencies.
 const welcome=E('section','cwh-welcome');welcome.id='cwhWelcome';welcome.hidden=true;welcome.setAttribute('aria-labelledby','cwhWelcomeTitle');
 const sky=E('div','cwh-welcome-sky');sky.setAttribute('aria-hidden','true');
 const stars=Array.from({length:44},(_,i)=>{const x=(i*83+19)%397,y=(i*127+23)%393,r=i%7===0?1.7:.8;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(i%3===0?'#f6d69a':'#b5c4f1')+'" opacity="'+(0.35+(i%5)*.13)+'"/>';}).join('');
 const fragments=Array.from({length:10},(_,i)=>{const angle=i*Math.PI*2/10,dx=Math.round(Math.cos(angle)*(105+i%3*22)),dy=Math.round(Math.sin(angle)*(105+i%3*22));const x=200+Math.cos(angle)*66,y=183+Math.sin(angle)*87;return '<g class="cwh-fate-fragment" style="--dx:'+dx+'px;--dy:'+dy+'px;--delay:'+(i*.075).toFixed(2)+'s"><path d="M'+x.toFixed(1)+' '+(y-8).toFixed(1)+'l5 8-5 8-5-8Z" fill="#edc98b" stroke="#ffe8b8" stroke-width=".6"/></g>';}).join('');
 sky.innerHTML='<svg viewBox="0 0 400 375" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true"><defs>'+
 '<radialGradient id="cwhAura"><stop stop-color="#f1ca79" stop-opacity=".25"/><stop offset=".48" stop-color="#7b85d9" stop-opacity=".14"/><stop offset="1" stop-color="#32365e" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="cwhCardFace" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#26375f"/><stop offset=".55" stop-color="#131f3e"/><stop offset="1" stop-color="#30234b"/></linearGradient>'+
 '<linearGradient id="cwhMetal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0bd"/><stop offset=".45" stop-color="#c89c58"/><stop offset=".72" stop-color="#f4dba4"/><stop offset="1" stop-color="#8b6338"/></linearGradient>'+
 '<radialGradient id="cwhMoon"><stop stop-color="#fff7d4"/><stop offset=".68" stop-color="#e9c98a"/><stop offset="1" stop-color="#b1874a"/></radialGradient>'+
 '<mask id="cwhCrescent"><rect width="400" height="375" fill="white"/><circle cx="213" cy="154" r="41" fill="black"/></mask>'+
 '</defs>'+stars+'<circle cx="200" cy="183" r="174" fill="url(#cwhAura)"/>'+
 '<g class="cwh-fate-orbit" stroke="#d9bb86" fill="none"><circle cx="200" cy="183" r="147" opacity=".35" stroke-dasharray="2 8"/><circle cx="200" cy="183" r="132" opacity=".46" stroke-width=".7"/><circle cx="200" cy="183" r="118" opacity=".25"/><path d="M200 36l6 10-6 10-6-10Z M200 310l6 10-6 10-6-10Z M53 183l10-6 10 6-10 6Z M327 183l10-6 10 6-10 6Z" fill="#e4c389"/><path d="M96 79L304 287M304 79L96 287" opacity=".14"/></g>'+
 '<ellipse cx="200" cy="183" rx="169" ry="55" transform="rotate(-27 200 183)" stroke="#d9bb86" stroke-opacity=".36" fill="none"/>'+
 '<g class="cwh-fate-card"><g transform="rotate(-15 200 183)"><rect x="145" y="90" width="110" height="186" rx="11" fill="#14223c" stroke="#ac8c63"/><rect x="151" y="96" width="98" height="174" rx="7" fill="none" stroke="#b89b6940"/></g>'+
 '<g transform="rotate(15 200 183)"><rect x="145" y="90" width="110" height="186" rx="11" fill="#222344" stroke="#ac8c63"/><rect x="151" y="96" width="98" height="174" rx="7" fill="none" stroke="#b89b6940"/></g>'+
 '<rect x="139" y="82" width="122" height="202" rx="12" fill="url(#cwhCardFace)" stroke="url(#cwhMetal)" stroke-width="1.8"/><rect x="146" y="89" width="108" height="188" rx="8" fill="none" stroke="#d9ba79" stroke-opacity=".6"/>'+
 '<path d="M151 112V96h16m82 16V96h-16m-82 158v16h16m82-16v16h-16" fill="none" stroke="#e8cb8d" stroke-width="1.2"/>'+
 '<circle cx="200" cy="164" r="45" stroke="#c3a16c" stroke-opacity=".5" stroke-dasharray="2 4" fill="none"/><circle cx="200" cy="164" r="32" fill="url(#cwhMoon)" mask="url(#cwhCrescent)"/>'+
 '<path d="M218 137v16m-8-8h16M177 187v10m-5-5h10" stroke="#ffe9b9" stroke-width="1.2"/><path d="M172 215h56M184 258h32" stroke="#c49d64" stroke-opacity=".7"/>'+
 '<text x="200" y="245" text-anchor="middle" fill="#f3d69c" font-family="serif" font-size="23" letter-spacing="3">命</text></g>'+fragments+
 '<path d="M15 337Q95 287 157 340T385 328M0 350Q80 318 154 353T400 345M24 361Q125 338 219 369T393 357" fill="none" stroke="#a9a6d4" stroke-opacity=".18" stroke-width="1.1"/></svg>';
 const brand=E('p','cwh-welcome-brand','靑 月 堂');const brandSub=E('p','cwh-welcome-brand-sub','청월당 · 사주 만세력');
 const heading=E('h1','cwh-welcome-heading');heading.id='cwhWelcomeTitle';heading.append(document.createTextNode('수많은 운명의 조각,'),E('br'),document.createTextNode('그 속에 숨겨진 당신.'));
 const subtitle=E('p','cwh-welcome-subtitle','당신의 이야기는 어떤 모습일까요?');
 const begin=E('button','cwh-welcome-start','내 사주 알아보기 ✧');begin.type='button';
 const caption=E('p','cwh-welcome-caption','무료 · 회원가입 없이 시작');
 const restoreWelcome=E('button','cwh-welcome-restore','기존 기록 복원');restoreWelcome.type='button';restoreWelcome.addEventListener('click',()=>restoreLink.click());
 const siteShare=E('button','cwh-welcome-share','친구에게 청월당 알려주기');siteShare.type='button';
 siteShare.addEventListener('click',async()=>{const url='https://cheongwoldang-saju.vercel.app/',title='청월당 | 무료 사주·궁합·만세력',text='회원가입 없이 무료로 사주와 궁합, 만세력을 확인해 보세요.';try{if(navigator.share){await navigator.share({title,text,url});return;}}catch(e){if(e.name==='AbortError')return;}try{if(navigator.clipboard){await navigator.clipboard.writeText(url);showToast('청월당 사이트 링크를 복사했습니다.','info');return;}}catch(e){}window.prompt('청월당 사이트 링크를 복사하세요.',url);});
 const copy=E('div','cwh-welcome-copy');copy.append(heading,subtitle,begin,caption,siteShare,restoreWelcome);
 const networkEntry=E('button','cwh-network-entry','나의 인연 보기');networkEntry.type='button';networkEntry.hidden=true;networkEntry.addEventListener('click',()=>go('people',{top:true}));welcome.append(networkEntry,brand,brandSub,sky,copy);main.prepend(welcome);
 const celestialCss=E('style');celestialCss.textContent="\nhtml body.cw-bronze{background:radial-gradient(ellipse at 85% 0%,#dcd7f0 0,transparent 44%),radial-gradient(ellipse at 5% 35%,#d2e3ed 0,transparent 47%),linear-gradient(155deg,#eef2f8,#dce3f1 70%,#d8d4e9)!important;background-attachment:fixed!important}\nhtml body.cw-bronze .cwh-mast{background:linear-gradient(115deg,#111b31,#25223e)!important;border-bottom:1px solid #a38b6355!important;box-shadow:0 3px 14px #111b3128!important}\nhtml body.cw-bronze .cwh-brand-text{color:#f5e6c5!important}html body.cw-bronze .cwh-brand-text small,html body.cw-bronze .cwh-mast-settings{color:#e2c38b!important}html body.cw-bronze .cwh-topnav button{color:#d5d9e6!important}html body.cw-bronze .cwh-topnav button[aria-current=page]{color:#ffe7b4!important}\nhtml body.cw-bronze.cw-welcome-active{background:radial-gradient(ellipse at 52% 27%,#30365b 0,transparent 43%),radial-gradient(ellipse at 0% 60%,#212948 0,transparent 55%),linear-gradient(150deg,#0a1228 0%,#151b36 52%,#20172f 100%)!important;min-height:100vh;min-height:100svh}\nhtml body.cw-bronze.cw-welcome-active .cwh-mast{display:none!important}\nhtml body.cw-bronze.cw-welcome-active main{max-width:100%!important;width:100%!important;padding:0!important;margin:0!important;overflow:visible!important;flex:1!important}\nhtml body.cw-bronze.cw-welcome-active main>#cwhWelcome{margin:0!important}\nhtml body.cw-bronze.cw-welcome-active footer{background:transparent!important;border:0!important;color:#aeb3c8!important;font-size:10px;padding:12px 16px!important;position:relative}\nhtml body.cw-bronze.cw-welcome-active footer p{color:#b9bed0!important}\nhtml body.cw-bronze .cwh-welcome{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:calc(100vh - 84px);min-height:calc(100svh - 84px);padding:clamp(24px,4vh,48px) 22px 25px!important;overflow:hidden;box-sizing:border-box;color:#f6e8cb}\n.cwh-welcome::before{content:'';pointer-events:none;position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 42%,#9683d01a,transparent 55%);opacity:.8}\nhtml body.cw-bronze .cwh-welcome .cwh-welcome-brand{font-family:'Gowun Batang',serif;font-size:clamp(22px,5vw,30px);letter-spacing:.22em;color:#ebca91!important;font-weight:700;margin:0!important;line-height:1.4}\nhtml body.cw-bronze .cwh-welcome .cwh-welcome-brand-sub{font-size:11px;letter-spacing:.17em;color:#b9bfd4!important;margin:5px 0 0!important}\n.cwh-welcome-sky{width:min(100%,390px,43svh);max-width:390px;min-width:min(100%,235px);margin:0 auto;pointer-events:none;position:relative}\n.cwh-welcome-sky svg{width:100%;height:auto;display:block;overflow:visible}\n.cwh-fate-orbit{transform-origin:200px 183px;animation:cwhOrbit 48s linear infinite}\n.cwh-fate-card{transform-origin:200px 183px;animation:cwhCardAppear 1.2s cubic-bezier(.2,.72,.24,1) both,cwhFloat 5s 1.2s ease-in-out infinite}\n.cwh-fate-fragment{animation:cwhGather 1.5s var(--delay) cubic-bezier(.2,.72,.24,1) both}\n.cwh-welcome-copy{width:min(100%,420px);animation:cwhCopyIn .65s .25s ease-out both;position:relative}\nhtml body.cw-bronze .cwh-welcome .cwh-welcome-heading{font-family:'Gowun Batang',serif;font-size:clamp(24px,6.7vw,39px)!important;line-height:1.48;letter-spacing:-.055em;font-weight:700;color:#ffedc9!important;margin:0!important;text-shadow:0 3px 22px #e5bb6a24;word-break:keep-all}\nhtml body.cw-bronze .cwh-welcome .cwh-welcome-subtitle{font-size:clamp(14px,3.5vw,17px);color:#c6cce0!important;margin:12px 0 25px!important;line-height:1.65;word-break:keep-all}\nhtml body.cw-bronze .cwh-welcome button.cwh-welcome-start{position:relative;display:block;width:100%;min-height:56px;border:1px solid #f3d7a0!important;border-radius:13px;background:linear-gradient(110deg,#896237,#c29b5b 50%,#956b3b)!important;color:#fff8e9!important;font-size:18px;font-weight:750;letter-spacing:-.025em;box-shadow:0 0 26px #e2ba7040,inset 0 1px 1px #fff2c6a0!important;overflow:hidden;cursor:pointer}\n.cwh-welcome-start::after{content:'';position:absolute;inset:-25% auto -25% -35%;width:30%;transform:skewX(-23deg);background:linear-gradient(90deg,transparent,#fff4d14a,transparent);animation:cwhShine 5s 1.5s ease-in-out infinite;pointer-events:none}\n.cwh-welcome-start:active{transform:scale(.985)}.cwh-welcome button:focus-visible{outline:2px solid #f5e4b9!important;outline-offset:4px}\nhtml body.cw-bronze .cwh-welcome .cwh-welcome-caption{font-size:12px;color:#bfc5d8!important;margin:12px 0 0!important}\nhtml body.cw-bronze .cwh-welcome button.cwh-welcome-restore{font-size:11px;color:#aab3ce!important;background:none!important;min-height:44px;padding:8px;border:0!important;text-decoration:underline;cursor:pointer;margin-top:3px}\n@keyframes cwhOrbit{to{transform:rotate(360deg)}}\n@keyframes cwhCardAppear{from{opacity:.2;transform:translateY(12px) scale(.84)}to{opacity:1;transform:translateY(0) scale(1)}}\n@keyframes cwhFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes cwhGather{0%{transform:translate(var(--dx),var(--dy));opacity:0}22%{opacity:1}75%{opacity:1}100%{transform:translate(0,0);opacity:.7}}\n@keyframes cwhCopyIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}\n@keyframes cwhShine{0%,25%{left:-35%}55%,100%{left:130%}}\n@media(max-height:690px){html body.cw-bronze .cwh-welcome{padding:16px 18px!important}.cwh-welcome-sky{width:min(100%,275px,40svh)}html body.cw-bronze .cwh-welcome .cwh-welcome-subtitle{margin:8px 0 17px!important}}\n@media(prefers-reduced-motion:reduce){.cwh-welcome *, .cwh-welcome *::after{animation:none!important;transition:none!important}}\n";document.head.append(celestialCss);
 function showWelcome(){go('single',{top:true});networkEntry.hidden=!state.people.length;welcome.hidden=false;document.body.classList.add('cw-welcome-active');$('singleModeSection').classList.add('hidden');window.scrollTo(0,0);}
 begin.addEventListener('click',()=>{go('single',{top:true});backToSingleForm();firstTitle.focus({preventScroll:true});});

 // Two-step celestial input, preserving the original form and calculation controls.
 const identityFields=$('singleName').parentElement.parentElement;
 const dateFields=sy.parentElement.parentElement.parentElement;
 const dateSelects=sy.parentElement, calendarLine=dateSelects.previousElementSibling;
 const hour=$('singleBirthHour'), hourWrap=hour.parentElement, leapControl=$('singleLeap'), leapLabel=leapControl?.parentElement;
 const dateParent=dateSelects.parentElement, nameField=$('singleName'), nameLabel=nameField.previousElementSibling;
 const originalSubmit=submit.parentElement, oldHeading=inputTitle?.parentElement;
 if(!identityFields||!dateFields||!calendarLine||!hourWrap||!originalSubmit||!oldSingleForm.contains(dateFields))throw Error('Single form layout changed');
 let inputStep=0;
 const stepHeader=E('div','cwh-journey-header'), backStep=E('button','cwh-journey-back','‹');backStep.type='button';backStep.setAttribute('aria-label','이전 화면');
 const stepCounter=E('span','cwh-journey-counter','1 / 2'), headerBrand=E('span','cwh-journey-brand','☾ 청월당');
 stepHeader.append(backStep,headerBrand,stepCounter);
 const progress=E('div','cwh-journey-progress');const progressBars=[E('span'),E('span')];progress.append(...progressBars);
 const first=E('section','cwh-journey-step cwh-identity-step'),second=E('section','cwh-journey-step cwh-date-step');
 const symbol=E('div','cwh-identity-symbol');symbol.setAttribute('aria-hidden','true');
 symbol.innerHTML='<svg viewBox="0 0 280 144" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="cwIdentityAura"><stop stop-color="#bea1fb" stop-opacity=".32"/><stop offset="1" stop-color="#bea1fb" stop-opacity="0"/></radialGradient></defs><circle cx="140" cy="72" r="70" fill="url(#cwIdentityAura)"/><g fill="none" stroke="#dbbd86"><circle cx="140" cy="72" r="60" stroke-opacity=".25" stroke-dasharray="2 6"/><circle cx="140" cy="72" r="44" stroke-opacity=".48"/><path d="M140 15L176 72L140 129L104 72Z" fill="#d9b97c0c"/><path d="M22 72h66m104 0h66" stroke-opacity=".24"/><path d="M49 31v10m-5-5h10m182 60v10m-5-5h10" stroke-opacity=".6"/></g><text x="140" y="84" text-anchor="middle" font-family="serif" font-size="32" fill="#ffdfa1" id="cwhIdentityGlyph">命</text></svg>';
 const firstTitle=E('h2','cwh-journey-title','당신이라는 이야기의 시작'),secondTitle=E('h2','cwh-journey-title','당신의 운명의 조각');
 firstTitle.tabIndex=-1;secondTitle.tabIndex=-1;
 const intro=E('p','cwh-journey-sub','어떤 이름으로 기억할까요?');
 nameField.placeholder='이름 또는 별명 (선택)';nameField.autocomplete='off';if(nameLabel)nameLabel.hidden=true;
 identityFields.className='cwh-identity-fields';
 const genderLabel=genderButtons[0].parentElement.previousElementSibling;if(genderLabel)genderLabel.hidden=true;
 for(const [i,b] of genderButtons.entries()){const glyph=E('span','cwh-gender-glyph',i?'陰':'陽'),label=E('span','cwh-gender-label',i?'여성':'남성');b.replaceChildren(glyph,label);}
 const nextStep=E('button','cwh-journey-next','다음 이야기 →');nextStep.type='button';
 first.append(symbol,firstTitle,intro,identityFields,nextStep);
 // Keep the original native selects as source of truth for dates.
 dateSelects.hidden=true;calendarLine.className='cwh-calendar-line';
 calendarLine.firstElementChild.hidden=true;
 const radios=Array.from(oldSingleForm.querySelectorAll('input[name="singleCalendarType"]'));
 for(const r of radios){r.parentElement.lastElementChild.textContent=r.value==='solar'?'양력':'음력';}
 const wheelWrap=E('div','cwh-year-wrap'),wheel=E('div','cwh-year-wheel');wheel.tabIndex=0;wheel.setAttribute('role','listbox');wheel.setAttribute('aria-label','연도 선택, 위아래로 스크롤');
 const years=Array.from(sy.options).map(o=>Number(o.value)).filter(v=>v>=1930&&v<=2041).sort((a,b)=>a-b);
 const yearRows=new Map();
 const yearHint=E('p','cwh-year-hint','위아래로 움직여 연도 선택');
 const monthRow=E('div','cwh-month-row');monthRow.setAttribute('role','group');monthRow.setAttribute('aria-label','월 선택');
 const dayGrid=E('div','cwh-day-grid');dayGrid.setAttribute('role','group');dayGrid.setAttribute('aria-label','일 선택');
 const monthButtons=[],dayButtons=[];
 let syncingWheel=false,scrollFrame=0;
 function lunarSelected(){return radios.some(r=>r.checked&&r.value==='lunar');}
 function updateYearUI(move=false){
  const y=Number(sy.value);let index=years.indexOf(y);
  if(index<0)return;
  for(const [v,b] of yearRows){b.setAttribute('aria-selected',String(v===y));b.setAttribute('aria-disabled',String(lunarSelected()&&v===2041));}
  wheel.setAttribute('aria-activedescendant','cwhYear'+y);
  if(move&&wheel.clientHeight>0){syncingWheel=true;wheel.scrollTop=index*28;requestAnimationFrame(()=>{syncingWheel=false;});}
 }
 function setYearValue(y,move=true){y=Math.max(1930,Math.min(lunarSelected()?2040:2041,y));if(Number(sy.value)!==y){sy.value=String(y);cwUpdateDate('single',Number(sd.value)||1);}updateYearUI(move);}
 for(const y of years){const b=E('div','cwh-year-row',String(y));b.id='cwhYear'+y;b.setAttribute('role','option');b.addEventListener('click',()=>setYearValue(y));yearRows.set(y,b);wheel.append(b);}
 wheel.addEventListener('scroll',()=>{if(syncingWheel||!wheel.clientHeight)return;if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;if(syncingWheel||!wheel.clientHeight)return;const index=Math.max(0,Math.min(years.length-1,Math.round(wheel.scrollTop/28)));if(years[index]!==Number(sy.value))setYearValue(years[index],false);});},{passive:true});
 wheel.addEventListener('keydown',e=>{const delta={ArrowUp:-1,ArrowDown:1,PageUp:-10,PageDown:10}[e.key];if(delta!==undefined){e.preventDefault();setYearValue(Number(sy.value)+delta);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();setYearValue(e.key==='Home'?1930:2041);}});
 wheelWrap.append(wheel,yearHint);
 for(let m=1;m<=12;m++){const b=E('button','cwh-month-number',String(m));b.type='button';b.setAttribute('aria-label',m+'월');b.addEventListener('click',()=>{sm.value=String(m);cwUpdateDate('single',Number(sd.value)||1);});monthButtons.push(b);monthRow.append(b);}
 for(let d=1;d<=31;d++){const b=E('button','cwh-day-number',String(d));b.type='button';b.setAttribute('aria-label',d+'일');b.addEventListener('click',()=>{sd.value=String(d);syncCalendar();});dayButtons.push(b);dayGrid.append(b);}
 const summary=E('p','cwh-date-summary');summary.setAttribute('aria-live','polite');
 function syncCalendar(move=false){
  updateYearUI(move);
  const valid=new Set(Array.from(sd.options).map(o=>Number(o.value)).filter(v=>v>0));
  monthButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(Number(sm.value)===i+1)));
  dayButtons.forEach((b,i)=>{b.hidden=!valid.has(i+1);b.setAttribute('aria-pressed',String(Number(sd.value)===i+1));});
  summary.textContent=(lunarSelected()?'음력':'양력')+' '+sy.value+'. '+String(sm.value).padStart(2,'0')+'. '+String(sd.value).padStart(2,'0')+(leapControl?.checked?' · 윤달':'');
 }
 const previousCalendarUpdate=cwUpdateDate;
 cwUpdateDate=function(p,preferred=null){if(p==='single'&&lunarSelected()&&Number(sy.value)>2040)sy.value='2040';previousCalendarUpdate(p,preferred);if(p==='single')syncCalendar();};
 radios.forEach(r=>r.addEventListener('change',()=>{cwUpdateDate('single',Number(sd.value)||1);updateYearUI(true);}));
 const directDate=E('div','cwh-date-controls');directDate.append(calendarLine,wheelWrap,monthRow);if(leapLabel)directDate.append(leapLabel);directDate.append(dayGrid,summary);
 hourWrap.className='cwh-hour-wrap';hourWrap.firstElementChild.textContent='출생 시간';
 for(const o of hour.options)o.textContent=o.textContent.replace(/ \([^)]*\)/g,'');
 // Move the original controls, preserving IDs, inline handlers and form listeners.
 second.append(secondTitle,directDate,hourWrap,originalSubmit);second.append(dateSelects);
 if(oldHeading)oldHeading.hidden=true;if(disclaimer)disclaimer.hidden=true;
 dateFields.remove();oldSingleForm.replaceChildren(stepHeader,progress,first,second);
 input.classList.add('cwh-celestial-input');
 const formCaption=E('p','cwh-journey-caption','무료 · 회원가입 없이 이용');oldSingleForm.append(formCaption);
 function refreshIdentity(){const v=nameField.value.trim(),glyph=symbol.querySelector('#cwhIdentityGlyph');if(glyph)glyph.textContent=v?Array.from(v)[0]:'命';secondTitle.textContent=(v?v+'님의':'당신의')+' 운명의 조각';symbol.classList.toggle('has-name',!!v);}
 nameField.addEventListener('input',refreshIdentity);
 function showInputStep(step,focus=false){
  inputStep=step;first.hidden=step!==0;second.hidden=step!==1;stepCounter.textContent=(step+1)+' / 2';
  progressBars.forEach((b,i)=>b.classList.toggle('active',i<=step));backStep.hidden=step===0&&unlocked;
  backStep.setAttribute('aria-label',step===1?'이름과 성별로 돌아가기':'첫 화면으로 돌아가기');
  refreshIdentity();if(step===1){cwUpdateDate('single',Number(sd.value)||1);updateYearUI(true);requestAnimationFrame(()=>{if(inputStep===1&&!second.hidden)updateYearUI(true);});}
  if(focus){window.scrollTo({top:0,behavior:'instant'});(step===0?firstTitle:secondTitle).focus({preventScroll:true});}
 }
 nextStep.addEventListener('click',()=>{nameField.blur();showInputStep(1,true);});
 backStep.addEventListener('click',()=>{if(inputStep===1)showInputStep(0,true);else showWelcome();});
 oldSingleForm.addEventListener('submit',e=>{if(inputStep===0){e.preventDefault();e.stopImmediatePropagation();showInputStep(1,true);}},{capture:true});
 nameField.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();showInputStep(1,true);}});
 const previousInputBack=backToSingleForm;backToSingleForm=function(){previousInputBack();showInputStep(0);};
 showInputStep(0);
 const journeyCss=E('style');journeyCss.textContent="\nhtml body.cw-bronze:has(#singleModeSection:not(.hidden) #singleInputCard:not(.hidden)):not(.cw-welcome-active){background:radial-gradient(ellipse at 50% 22%,#303355 0,transparent 48%),radial-gradient(ellipse at 90% 85%,#302444 0,transparent 52%),linear-gradient(155deg,#10182e,#17172c 70%,#211b35)!important;background-attachment:fixed!important}\nhtml body.cw-bronze.cw-first-visit:has(#singleModeSection:not(.hidden) #singleInputCard:not(.hidden)) .cwh-mast{display:none!important}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input{max-width:470px;margin:0 auto!important;padding:14px 18px 10px!important;background:transparent!important;border:0!important;box-shadow:none!important;color:#e3d9ef!important}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm{margin:0!important;display:flex;flex-direction:column;gap:10px}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm>*{margin:0!important}\n.cwh-journey-header{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;min-height:40px;text-align:center}\nhtml body.cw-bronze .cwh-journey-brand{color:#e4c68e!important;font-size:16px;font-family:'Gowun Batang',serif;letter-spacing:.07em}\nhtml body.cw-bronze .cwh-journey-counter{color:#aaa7c1!important;font-size:12px;white-space:nowrap}\nhtml body.cw-bronze #singleInputCard .cwh-journey-back{background:transparent!important;border:0!important;color:#dfbf8b!important;width:44px;min-height:40px;font-size:30px;line-height:1;cursor:pointer;grid-column:1}\n.cwh-journey-brand{grid-column:2}.cwh-journey-counter{grid-column:3}\n.cwh-journey-progress{display:flex;gap:6px;margin:0 0 8px!important}.cwh-journey-progress span{height:2px;background:#77748d40;border-radius:2px;flex:1}.cwh-journey-progress span.active{background:#e6c389;box-shadow:0 0 8px #e9bd7845}\n.cwh-journey-step{display:flex;flex-direction:column;gap:12px;animation:cwhJourneyIn .24s ease-out both}\nhtml body.cw-bronze #singleInputCard .cwh-journey-title{font-family:'Gowun Batang',serif;font-weight:700;font-size:clamp(23px,6vw,29px)!important;line-height:1.4;color:#f7e6c9!important;letter-spacing:-.045em;text-align:center;margin:2px 0!important;word-break:keep-all;overflow-wrap:anywhere}\nhtml body.cw-bronze #singleInputCard .cwh-journey-sub{color:#b7b5c9!important;text-align:center;font-size:13px;margin:0!important}\n.cwh-identity-symbol{width:min(100%,300px);margin:6px auto 0;transition:filter .25s}.cwh-identity-symbol svg{width:100%;display:block}.cwh-identity-symbol.has-name{filter:drop-shadow(0 0 9px #c3a1f27a)}\n.cwh-identity-fields{display:flex;flex-direction:column;gap:16px}\nhtml body.cw-bronze main #singleInputCard #singleName{display:block;width:100%;font-size:17px;padding:13px 10px;background:#ffffff07!important;border:0!important;border-bottom:1px solid #d6b77975!important;color:#f7e6c9!important;border-radius:6px!important;text-align:center;box-shadow:none!important}\nhtml body.cw-bronze main #singleInputCard #singleName::placeholder{color:#a9a5ba!important;font-size:14px}\nhtml body.cw-bronze main #singleInputCard :is(#singleGenderMaleBtn,#singleGenderFemaleBtn){display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:88px;border-radius:14px!important;background:#ffffff06!important;color:#b5b6cb!important;border:1px solid #8d8ba74d!important;box-shadow:none!important;text-shadow:none!important}\nhtml body.cw-bronze main #singleInputCard :is(#singleGenderMaleBtn,#singleGenderFemaleBtn)[aria-pressed=true]{background:linear-gradient(145deg,#d4b67e1c,#ad8af21a)!important;border-color:#e4c184!important;color:#ffe2a8!important;box-shadow:0 0 15px #d9bd7730!important}\n.cwh-gender-glyph{font-family:'Gowun Batang',serif;font-size:29px;line-height:1.1}.cwh-gender-label{font-size:14px}\nhtml body.cw-bronze main #singleInputCard .cwh-journey-next,html body.cw-bronze main #singleInputCard button[type=submit]{min-height:50px;border-radius:12px!important;background:linear-gradient(110deg,#92703e,#b38d53 55%,#96713f)!important;color:#fff4dd!important;font-size:16px!important;font-weight:750;border:1px solid #e2c38a!important;box-shadow:0 0 18px #cba56724!important;cursor:pointer}\n.cwh-identity-step{padding-top:8px}.cwh-identity-step .cwh-journey-next{margin-top:6px}\n.cwh-date-controls{display:flex;flex-direction:column;gap:7px}\n.cwh-calendar-line{display:flex;justify-content:center;align-items:center;margin:0!important}\n.cwh-calendar-line>div{display:flex;gap:20px}\nhtml body.cw-bronze main #singleInputCard .cwh-calendar-line label{position:relative;cursor:pointer;min-height:32px;padding:5px 9px;color:#b6b3c9!important;display:flex;align-items:center;justify-content:center}\n.cwh-calendar-line input{position:absolute!important;opacity:0;width:100%;height:100%;inset:0;cursor:pointer}\nhtml body.cw-bronze main #singleInputCard .cwh-calendar-line label:has(input:checked){color:#f8d99e!important;border-bottom:1px solid #e3c283;font-weight:700}\n.cwh-calendar-line label:has(input:focus-visible){outline:2px solid #e4c58d;outline-offset:2px}\n.cwh-year-wrap{text-align:center;position:relative;margin:0 auto;width:min(100%,220px)}\n.cwh-year-wrap::before,.cwh-year-wrap::after{content:'';position:absolute;top:42px;width:30%;height:1px;background:linear-gradient(90deg,transparent,#e9c48d70);pointer-events:none;z-index:1}.cwh-year-wrap::before{left:0}.cwh-year-wrap::after{right:0;transform:rotate(180deg)}\n.cwh-year-wheel{height:84px;box-sizing:border-box;padding:28px 0;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y;outline:none;mask-image:linear-gradient(transparent,#000 16%,#000 84%,transparent)}\n.cwh-year-wheel::-webkit-scrollbar{display:none}.cwh-year-wheel:focus-visible{outline:1px solid #d7b77c}\nhtml body.cw-bronze .cwh-year-row{height:28px;line-height:28px;scroll-snap-align:center;scroll-snap-stop:normal;font-size:14px;color:#9d9db7!important;font-variant-numeric:tabular-nums;cursor:pointer;user-select:none}\nhtml body.cw-bronze .cwh-year-row[aria-selected=true]{font-size:25px;font-weight:650;letter-spacing:.05em;color:#ffe4ae!important;text-shadow:0 0 12px #e6bc7888}\nhtml body.cw-bronze .cwh-year-row[aria-disabled=true]{opacity:.35}\nhtml body.cw-bronze #singleInputCard .cwh-year-hint{font-size:10px;color:#aaa6bf!important;margin:3px 0 0!important}\n.cwh-month-row{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0;align-items:center;min-height:44px;margin-top:3px}\nhtml body.cw-bronze main #singleInputCard button.cwh-month-number{position:relative;min-width:0;min-height:44px;padding:0!important;margin:0!important;background:transparent!important;border:0!important;box-shadow:none!important;color:#a3a9c2!important;font-size:clamp(12px,3.6vw,16px);line-height:1;font-variant-numeric:tabular-nums;cursor:pointer;transition:font-size .16s,color .16s,text-shadow .16s}\nhtml body.cw-bronze main #singleInputCard button.cwh-month-number[aria-pressed=true]{color:#f4ddff!important;font-size:clamp(19px,5.6vw,25px);font-weight:750;text-shadow:0 0 5px #d2a5ff,0 0 15px #a578ff,0 0 23px #a578ff}\n.cwh-month-number[aria-pressed=true]::after{content:'';position:absolute;bottom:3px;left:50%;width:3px;height:3px;border-radius:50%;background:#e3bcff;box-shadow:0 0 7px #ca99ff;transform:translateX(-50%)}\n.cwh-day-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;border-top:1px solid #b7a1da26;padding-top:8px}\nhtml body.cw-bronze main #singleInputCard button.cwh-day-number{width:100%;min-height:35px;padding:0!important;border-radius:50%!important;background:transparent!important;border:1px solid transparent!important;box-shadow:none!important;color:#b2b4cb!important;font-size:15px;font-variant-numeric:tabular-nums;cursor:pointer}\nhtml body.cw-bronze main #singleInputCard button.cwh-day-number[aria-pressed=true]{background:#bd8ef322!important;border-color:#c6a4f0!important;color:#f4ddff!important;font-weight:700;text-shadow:0 0 8px #d4adff;box-shadow:inset 0 0 10px #b586f01a!important}\nhtml body.cw-bronze main #singleInputCard .cwh-date-summary{color:#e4c68e!important;text-align:center;font-size:13px;margin:2px 0!important;font-variant-numeric:tabular-nums}\nhtml body.cw-bronze main #singleInputCard label:has(#singleLeap){color:#f1d3a0!important;font-size:12px!important;text-align:center;margin:0!important}\n.cwh-hour-wrap{display:flex;align-items:center;gap:10px;margin:2px 0!important}\nhtml body.cw-bronze main #singleInputCard .cwh-hour-wrap label{color:#b7b5c9!important;font-size:12px;white-space:nowrap;margin:0!important}\nhtml body.cw-bronze main #singleInputCard #singleBirthHour{flex:1;width:0;min-width:0;min-height:42px;background:#202239!important;border:1px solid #aaa0c24d!important;color:#e8dff4!important;border-radius:9px!important;font-size:14px!important;color-scheme:dark}\nhtml body.cw-bronze #singleInputCard .cwh-journey-caption{font-size:11px;color:#a7a4ba!important;text-align:center;margin-top:3px!important}\nhtml body.cw-bronze #singleInputCard .cwh-restore-link{color:#aaa6c0!important;margin:3px auto!important}\nhtml body.cw-bronze:has(#singleModeSection:not(.hidden) #singleInputCard:not(.hidden)):not(.cw-welcome-active) footer{background:transparent!important;border:0!important;color:#a7a5ba!important;font-size:10px!important;padding:10px 12px!important}\nhtml body.cw-bronze:has(#singleModeSection:not(.hidden) #singleInputCard:not(.hidden)) footer p{color:#aaa7bd!important}\n.cwh-journey-step button:focus-visible{outline:2px solid #e9c88f!important;outline-offset:2px}\n@keyframes cwhJourneyIn{from{opacity:.5;transform:translateY(5px)}to{opacity:1;transform:none}}\n@media(max-width:350px){html body.cw-bronze main #singleInputCard.cwh-celestial-input{padding:10px 9px!important}.cwh-day-grid{gap:1px}.cwh-journey-step{gap:8px}}\n@media(prefers-reduced-motion:reduce){.cwh-journey-step,.cwh-journey-step *{animation:none!important;transition:none!important}}\n";document.head.append(journeyCss);


 // Cinematic reading reveal: opt-in only after the new-reading form succeeds.
 const readingRevealCss=E('style');readingRevealCss.textContent="\n.cwh-reveal-veil{position:fixed;inset:0;z-index:1000;pointer-events:none;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,#474162 0%,#182239 42%,#111a2e 85%);animation:cwh-veil-out 2480ms cubic-bezier(.25,.6,.35,1) both}\n.cwh-reveal-veil .cwh-reveal-orbit{position:absolute;width:132px;height:132px;border:1px solid #f4d69b88;border-radius:50%;box-shadow:0 0 36px #e9c27b36;animation:cwh-orbit-close 1760ms ease-out both}\n.cwh-reveal-veil .cwh-reveal-orbit::after{content:\"\";position:absolute;inset:12px;border:1px dashed #e8c68c88;border-radius:50%}\n.cwh-reveal-veil .cwh-reveal-piece{position:absolute;left:50%;top:50%;width:12px;height:12px;background:#ffe4ae;box-shadow:0 0 16px #ffd68d;border-radius:2px;animation:cwh-piece-gather 1800ms cubic-bezier(.2,.7,.2,1) both}\n#singleResultSection.cwh-reading-reveal .cwh-main-result{animation:cwh-card-arrive 480ms 1840ms cubic-bezier(.2,.7,.25,1) both}\n#singleResultSection.cwh-reading-reveal #resultTitleBadge{position:relative;overflow:hidden;animation:cwh-ink-reveal 560ms 2320ms ease-out both}\n#singleResultSection.cwh-reading-reveal #resultTitleBadge::after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,#e5c389,#fff1ce);pointer-events:none;animation:cwh-color-slide 680ms 2320ms cubic-bezier(.65,0,.3,1) both}\n#singleResultSection.cwh-reading-reveal #resultHeadline{animation:cwh-ink-reveal 1040ms 2480ms cubic-bezier(.25,.6,.3,1) both}\n#singleResultSection.cwh-reading-reveal #resultSubline,#singleResultSection.cwh-reading-reveal .cwh-result-tags{animation:cwh-card-arrive 560ms 3520ms ease-out both}\n@keyframes cwh-veil-out{0%{opacity:1}72%{opacity:1}100%{opacity:0;visibility:hidden}}\n@keyframes cwh-orbit-close{0%{opacity:0;transform:scale(1.6) rotate(-25deg)}30%{opacity:1}100%{opacity:.8;transform:scale(.55) rotate(20deg)}}\n@keyframes cwh-piece-gather{0%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(45deg) scale(.55)}20%{opacity:1}80%{opacity:1}100%{opacity:.2;transform:translate(-50%,-50%) rotate(45deg) scale(.25)}}\n@keyframes cwh-card-arrive{0%{opacity:0;transform:translateY(9px)}100%{opacity:1;transform:none}}\n@keyframes cwh-ink-reveal{0%{opacity:0;clip-path:inset(0 100% 0 0)}12%{opacity:1}100%{opacity:1;clip-path:inset(0 0 0 0)}}\n@keyframes cwh-color-slide{0%{transform:translateX(-101%)}48%{transform:translateX(0)}100%{transform:translateX(101%)}}\n@media(prefers-reduced-motion:reduce){.cwh-reveal-veil{display:none!important}#singleResultSection.cwh-reading-reveal .cwh-main-result,#singleResultSection.cwh-reading-reveal #resultTitleBadge,#singleResultSection.cwh-reading-reveal #resultHeadline,#singleResultSection.cwh-reading-reveal #resultSubline,#singleResultSection.cwh-reading-reveal .cwh-result-tags{animation:none!important}#singleResultSection.cwh-reading-reveal #resultTitleBadge::after{display:none}}\n";document.head.append(readingRevealCss);
 let readingVeil=null,readingRevealTimer=null;
 function clearReadingReveal(){
  if(readingRevealTimer!==null){clearTimeout(readingRevealTimer);readingRevealTimer=null;}
  readingVeil?.remove();readingVeil=null;result.classList.remove('cwh-reading-reveal');
 }
 result.addEventListener('cwh:reading-reveal',()=>{
  clearReadingReveal();
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
  readingVeil=E('div','cwh-reveal-veil');readingVeil.setAttribute('aria-hidden','true');
  readingVeil.append(E('div','cwh-reveal-orbit'));
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,dist=i%2===0?112:82,p=E('span','cwh-reveal-piece');
   p.style.setProperty('--dx',Math.round(Math.cos(a)*dist)+'px');
   p.style.setProperty('--dy',Math.round(Math.sin(a)*dist)+'px');
   readingVeil.append(p);
  }
  document.body.append(readingVeil);
  result.classList.add('cwh-reading-reveal');
  readingRevealTimer=setTimeout(clearReadingReveal,4200);
 });
 const previousMotionBack=backToSingleForm;backToSingleForm=function(){clearReadingReveal();previousMotionBack();};

 // Contrast repair: remove old gradient utility selectors from dedicated result heroes.
 const compatHero=$('compatHeadline')?.closest('.card-shadow');
 for(const hero of [resultHero,compatHero]){if(!hero)continue;hero.classList.add('cwh-main-result');for(const c of [...hero.classList])if(/^(bg-gradient-|from-royal-|via-royal-|to-slate-|text-hanji-)/.test(c))hero.classList.remove(c);}
 const contrastCss=E('style');contrastCss.textContent="\n/* Explicit paired surfaces: no legacy light-theme override may separate ink from background. */\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result {\n  background:linear-gradient(145deg,#23394b,#172738)!important;\n  color:#fff5df!important;border:1px solid #647484!important;\n  box-shadow:0 3px 10px #17273825!important;\n}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result #resultHeadline,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result #compatHeadline {\n color:#fff5df!important;text-shadow:none!important;\n}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result #resultSubline,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result #compatSubline {\n color:#dce5ed!important;\n}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result #resultTitleBadge,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result #compatBadge,\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result .cwh-chip {\n background:#30475a!important;color:#ffe5af!important;border:1px solid #8e9ba6!important;\n}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result button,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result button {\n background:#30475a!important;color:#fff0cf!important;border:1px solid #8e9ba6!important;text-shadow:none!important;\n}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result button:hover,\nhtml body.cw-bronze main #compatModeSection #compatResultSection > .cwh-main-result button:hover {\n background:#40576a!important;color:#fff5df!important;\n}\n/* Result detail surfaces are light; legacy pale utility text is not suitable. */\nhtml body.cw-bronze main :is(#singleDetailedSections,#compatResultSection) :is(.text-white,.text-hanji-50,[class~=\"text-hanji-200/85\"],[class~=\"text-hanji-200/75\"]):not(.cw-active):not(.cwh-primary):not(.bg-royal-navy):not(button):not(#compatHeadline):not(#compatSubline) {\n color:#302a22!important;\n}\nhtml body.cw-bronze main :is(#singleDetailedSections,#compatResultSection) :is(.cw-note,.cwh-note,.text-stone-400,.text-stone-500,.text-stone-300) {color:#59534b!important;}\nhtml body.cw-bronze main :is(#singleDetailedSections,#compatResultSection) :is(.cw-active,.cwh-primary,button.bg-royal-navy) {background:#74542e!important;color:#fff!important;border-color:#74542e!important;text-shadow:none!important;}\nhtml body.cw-bronze main .cwh-primary,html body.cw-bronze main button[type=submit],\nhtml body.cw-bronze main button.saju-submit-button,html body.cw-bronze main button.cw-gold {\n background:linear-gradient(180deg,#805e35,#674a29)!important;color:#fff!important;border-color:#674a29!important;text-shadow:none!important;\n}\nhtml body.cw-bronze main .cwh-primary:hover,html body.cw-bronze main button[type=submit]:hover {background:#624627!important;color:#fff!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm :is(.cwh-journey-next,button[type=submit]) {background:linear-gradient(115deg,#c9a46b,#f0d59f 50%,#c9a46b)!important;color:#30241a!important;border-color:#f3d7a0!important;text-shadow:none!important;}\nhtml body.cw-bronze .cwh-welcome button.cwh-welcome-start {background:linear-gradient(115deg,#c9a46b,#f0d59f 50%,#c9a46b)!important;color:#30241a!important;text-shadow:none!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm #singleName {background:#20283e!important;color:#fff1dc!important;color-scheme:dark!important;border-bottom-color:#ab9674!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm #singleName::placeholder {color:#b9bed0!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm #singleBirthHour {background:#20283e!important;color:#fff1dc!important;color-scheme:dark!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm :is(#singleGenderMaleBtn,#singleGenderFemaleBtn) {background:#20283e!important;color:#d1d5e3!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm :is(#singleGenderMaleBtn,#singleGenderFemaleBtn)[aria-pressed=true] {background:#40364c!important;color:#ffe4b1!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm .cwh-month-number {color:#bfc6dc!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm .cwh-month-number[aria-pressed=true] {color:#f6e0ff!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm .cwh-day-number {color:#c4c8dc!important;}\nhtml body.cw-bronze main #singleInputCard.cwh-celestial-input #singleSajuForm .cwh-day-number[aria-pressed=true] {color:#f6e0ff!important;background:#3b3150!important;}\nhtml body.cw-bronze .cwh-year-row {color:#b9bdd1!important;}\nhtml body.cw-bronze .cwh-year-row[aria-selected=true] {color:#ffe4ae!important;}\nhtml body.cw-bronze #sajuCardModal #sajuCardRenderingNotice {color:#f1eee7!important;background:#141d30!important;}\nhtml body.cw-bronze #sajuCardModal button[onclick=\"shareSajuCard()\"] {background:#74542e!important;color:#fff!important;text-shadow:none!important;}\nhtml body.cw-bronze main #singleResultSection > #cwhSingleActions {margin-top:0!important;}\nhtml body.cw-bronze main #singleResultSection > .cwh-main-result {margin-top:8px!important;}\nhtml body.cw-bronze main .cwh-reading-cue {color:#514b43!important;}\n";document.head.append(contrastCss);
 const entryPolish=E('style');entryPolish.textContent="html body.cw-bronze:has(#singleModeSection:not(.hidden) #singleInputCard:not(.hidden)) .cwh-mast{display:none!important}\nhtml body.cw-bronze .cwh-network-entry{position:absolute;right:16px;top:16px;z-index:3;padding:8px 12px;border:1px solid #bba47788;border-radius:7px;background:#252b46;color:#f5e6c5;font-size:12px}\nhtml body.cw-bronze .cwh-network-entry[hidden]{display:none!important}\nhtml body.cw-bronze main #singleResultSection .cw-block[data-cw-tone],html body.cw-bronze main #singleDetailedSections .cw-block[data-cw-tone],html body.cw-bronze main #compatResultSection .cw-block[data-cw-tone]{background:linear-gradient(148deg,var(--entry-a),var(--entry-b))!important}\nhtml body.cw-bronze main .cw-block[data-cw-tone=indigo]{--entry-a:#eef0f8;--entry-b:#dce3f2}\nhtml body.cw-bronze main .cw-block[data-cw-tone=jade]{--entry-a:#edf5ee;--entry-b:#dcebe1}\nhtml body.cw-bronze main .cw-block[data-cw-tone=amber]{--entry-a:#fbf3e4;--entry-b:#f1e2c7}\nhtml body.cw-bronze main .cw-block[data-cw-tone=slate]{--entry-a:#eef3f7;--entry-b:#dce7ef}\nhtml body.cw-bronze main #compatInputCard{background:linear-gradient(145deg,#19233b,#29213d)!important;color:#f2e8d8!important;border-color:#776781!important}\nhtml body.cw-bronze main #compatInputCard .section-heading-title,html body.cw-bronze main #compatInputCard .section-heading-kicker,html body.cw-bronze main #compatInputCard>div:first-child p{color:#f0dfbb!important}\nhtml body.cw-bronze main #compatForm>div.grid>div{background:linear-gradient(145deg,#f7f3ee,#e9e5f0)!important;border-color:#b9aec7!important}\nhtml body.cw-bronze main #compatForm>div.grid>div:nth-child(2){background:linear-gradient(145deg,#faf3e8,#efe2d5)!important}\nhtml body.cw-bronze main #compatForm>label{color:#f0dfbb!important}\n";document.head.append(entryPolish);
 const peoplePolish=E('style');peoplePolish.textContent="html body.cw-bronze #cwhPeople .cwh-primary{background:#f2eadb!important;color:#59472e!important;border:1px solid #d4c5ad!important;box-shadow:none!important}\nhtml body.cw-bronze #cwhPeople .cwh-self-name,html body.cw-bronze #cwhPeople .cwh-person .cwh-grow strong{font-size:18px;font-weight:750;color:#302b26!important}\n.cwh-order-controls{display:flex;gap:4px;flex-shrink:0}\nhtml body.cw-bronze #cwhPeople .cwh-order-controls button{min-width:32px;min-height:34px;padding:3px 7px!important}\nhtml body.cw-bronze #cwhPeople .cwh-person-delete{color:#8a4c46!important;background:#fbf5f1!important;border-color:#ddc9c1!important}\nhtml body.cw-bronze #cwhSingleActions{display:flex;flex-wrap:wrap;gap:6px}\nhtml body.cw-bronze #cwhSingleActions .cwh-save-label{flex:1 0 100%}\nhtml body.cw-bronze #cwhSingleActions .cwh-save-link{flex:1 1 0;white-space:nowrap;min-width:0;text-align:center;font-size:12px;padding:7px 3px!important}\nhtml body.cw-bronze #elementDistributionBars .bg-emerald-500{background:linear-gradient(150deg,#2C7355,#164D38)!important}\nhtml body.cw-bronze #elementDistributionBars .bg-rose-500{background:linear-gradient(150deg,#A43B4B,#762638)!important}\nhtml body.cw-bronze #elementDistributionBars .bg-amber-500{background:linear-gradient(150deg,#E8C566,#CFA040)!important}\nhtml body.cw-bronze #elementDistributionBars .bg-slate-500{background:linear-gradient(150deg,#F0F3F8,#BFCAD8)!important}\nhtml body.cw-bronze #elementDistributionBars .bg-blue-500{background:linear-gradient(150deg,#325E90,#192F58)!important}\nhtml body.cw-bronze #singlePillarSection .grid-cols-5{gap:5px!important}\nhtml body.cw-bronze #singlePillarSection .grid-cols-5>div:first-child{gap:8px!important}\nhtml body.cw-bronze #singlePillarSection .grid-cols-5>div:first-child>div{font-size:clamp(9px,2.8vw,12px)!important;line-height:1.2;word-break:keep-all;text-align:center;padding:2px!important;flex-direction:column;gap:2px}\nhtml body.cw-bronze #singlePillarSection .grid-cols-5>div:first-child .cw-help{margin:0!important;width:15px!important;height:15px!important;min-width:15px!important;min-height:15px!important;font-size:10px!important;padding:0!important}\nhtml body.cw-bronze #singlePillarSection [id$=StemTenGod],html body.cw-bronze #singlePillarSection [id$=Meta]{font-size:clamp(9px,2.8vw,12px)!important;word-break:keep-all}\nhtml body.cw-bronze #singlePillarSection [class*=pillar-cell-] span:last-child{font-size:clamp(9px,2.65vw,12px)!important;white-space:nowrap;letter-spacing:-.04em}\n";document.head.append(peoplePolish);
 const pillarLabels=$('singlePillarSection')?.querySelector('.grid-cols-5')?.firstElementChild;if(pillarLabels){for(const [idx,label] of [[1,'천간 십성'],[4,'12운성·신살']]){const cell=pillarLabels.children[idx];if(cell){const help=cell.querySelector('.cw-help');cell.replaceChildren(document.createTextNode(label));if(help)cell.append(help);}}}
 // Respect explicit storage and no-login navigation.
 refreshPicker();go('single',{top:true});if(!cwReadLink(location.hash))showWelcome();
 function receiveLink(){const imported=cwReadLink(location.hash);if(imported){unlockNavigation();if(!welcome.hidden)go('single',{top:true});history.replaceState(null,'',location.pathname+location.search);personDialog(imported,true);}else if(location.hash.startsWith('#connect=')){showToast('연결 링크를 읽을 수 없습니다.','error');}}receiveLink();window.addEventListener('hashchange',receiveLink);
});
